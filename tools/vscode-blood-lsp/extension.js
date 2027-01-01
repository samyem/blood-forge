'use strict';

const cp = require('node:child_process');
const vscode = require('vscode');

class BloodLspClient {
  constructor(command, output, diagnostics) {
    this.command = command;
    this.output = output;
    this.diagnostics = diagnostics;
    this.proc = null;
    this.nextId = 1;
    this.pending = new Map();
    this.buffer = Buffer.alloc(0);
    this.ready = false;
  }

  start(rootUri) {
    this.stop();
    this.proc = cp.spawn(this.command, ['lsp'], { stdio: ['pipe', 'pipe', 'pipe'] });
    this.proc.stdout.on('data', (chunk) => this._onData(chunk));
    this.proc.stderr.on('data', (chunk) => this.output.append(chunk.toString()));
    this.proc.on('exit', (code) => {
      this.output.appendLine(`[blood-lsp] exited with code ${code}`);
      this.ready = false;
    });
    this.proc.on('error', (err) => {
      this.output.appendLine(`[blood-lsp] failed to start: ${err.message}`);
    });
    return this.request('initialize', {
      processId: process.pid,
      rootUri,
      capabilities: {
        textDocument: {
          hover: { contentFormat: ['markdown', 'plaintext'] },
          definition: {},
          documentSymbol: {},
        },
      },
    }).then(() => {
      this.notify('initialized', {});
      this.ready = true;
    }).catch((err) => {
      this.output.appendLine(`[blood-lsp] initialize failed: ${err.message}`);
    });
  }

  stop() {
    if (this.proc) {
      try { this.notify('shutdown', null); } catch {}
      try { this.proc.kill(); } catch {}
      this.proc = null;
    }
    this.pending.clear();
    this.buffer = Buffer.alloc(0);
    this.ready = false;
  }

  _send(msg) {
    if (!this.proc || !this.proc.stdin.writable) return;
    const body = Buffer.from(JSON.stringify(msg), 'utf8');
    const header = Buffer.from(`Content-Length: ${body.length}\r\n\r\n`, 'ascii');
    this.proc.stdin.write(Buffer.concat([header, body]));
  }

  notify(method, params) {
    this._send({ jsonrpc: '2.0', method, params });
  }

  request(method, params) {
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this._send({ jsonrpc: '2.0', id, method, params });
    });
  }

  _onData(chunk) {
    this.buffer = Buffer.concat([this.buffer, chunk]);
    while (true) {
      const sep = this.buffer.indexOf('\r\n\r\n');
      if (sep === -1) return;
      const hdr = this.buffer.slice(0, sep).toString('ascii');
      const match = /Content-Length:\s*(\d+)/i.exec(hdr);
      if (!match) return;
      const len = Number(match[1]);
      if (this.buffer.length < sep + 4 + len) return;
      const body = this.buffer.slice(sep + 4, sep + 4 + len).toString('utf8');
      this.buffer = this.buffer.slice(sep + 4 + len);
      try {
        this._handle(JSON.parse(body));
      } catch (err) {
        this.output.appendLine(`[blood-lsp] parse error: ${err.message}`);
      }
    }
  }

  _handle(msg) {
    if (msg.id != null && this.pending.has(msg.id)) {
      const { resolve, reject } = this.pending.get(msg.id);
      this.pending.delete(msg.id);
      if (msg.error) reject(new Error(msg.error.message || 'LSP error'));
      else resolve(msg.result);
      return;
    }
    if (msg.method === 'textDocument/publishDiagnostics' && msg.params) {
      const uri = vscode.Uri.parse(msg.params.uri);
      const list = (msg.params.diagnostics || []).map((d) => {
        const range = new vscode.Range(
          d.range.start.line, d.range.start.character,
          d.range.end.line, d.range.end.character,
        );
        const sev = d.severity === 2 ? vscode.DiagnosticSeverity.Warning
          : d.severity === 3 ? vscode.DiagnosticSeverity.Information
          : vscode.DiagnosticSeverity.Error;
        return new vscode.Diagnostic(range, d.message, sev);
      });
      this.diagnostics.set(uri, list);
    }
  }
}

function runInTerminal(cmd, label) {
  const term = vscode.window.createTerminal(`Blood: ${label}`);
  term.show();
  term.sendText(cmd);
}

function activate(context) {
  const output = vscode.window.createOutputChannel('Blood LSP');
  const diagnostics = vscode.languages.createDiagnosticCollection('blood');
  const cfg = () => vscode.workspace.getConfiguration('blood');
  let client = null;

  const startClient = () => {
    if (client) client.stop();
    if (!cfg().get('enableLsp', true)) return;
    const exe = cfg().get('executablePath', 'blood');
    client = new BloodLspClient(exe, output, diagnostics);
    const root = vscode.workspace.workspaceFolders?.[0]?.uri?.toString() || null;
    client.start(root);
  };

  startClient();

  context.subscriptions.push(
    output,
    diagnostics,
    vscode.commands.registerCommand('blood.restartLsp', startClient),
    vscode.commands.registerCommand('blood.check', () => runInTerminal(`${cfg().get('executablePath', 'blood')} check`, 'Check')),
    vscode.commands.registerCommand('blood.test', () => runInTerminal(`${cfg().get('executablePath', 'blood')} test`, 'Test')),
    vscode.workspace.onDidOpenTextDocument((doc) => {
      if (doc.languageId === 'blood' && client?.ready) {
        client.notify('textDocument/didOpen', {
          textDocument: { uri: doc.uri.toString(), languageId: 'blood', version: doc.version, text: doc.getText() },
        });
      }
    }),
    vscode.workspace.onDidChangeTextDocument((e) => {
      if (e.document.languageId === 'blood' && client?.ready) {
        client.notify('textDocument/didChange', {
          textDocument: { uri: e.document.uri.toString(), version: e.document.version },
          contentChanges: [{ text: e.document.getText() }],
        });
      }
    }),
    vscode.workspace.onDidCloseTextDocument((doc) => {
      if (doc.languageId === 'blood' && client?.ready) {
        client.notify('textDocument/didClose', { textDocument: { uri: doc.uri.toString() } });
      }
    }),
    vscode.languages.registerHoverProvider('blood', {
      async provideHover(doc, pos) {
        if (!client?.ready) return null;
        const res = await client.request('textDocument/hover', {
          textDocument: { uri: doc.uri.toString() },
          position: { line: pos.line, character: pos.character },
        });
        if (!res?.contents) return null;
        const text = typeof res.contents === 'string' ? res.contents : res.contents.value || '';
        return text ? new vscode.Hover(new vscode.MarkdownString(text)) : null;
      },
    }),
    vscode.languages.registerDefinitionProvider('blood', {
      async provideDefinition(doc, pos) {
        if (!client?.ready) return null;
        const res = await client.request('textDocument/definition', {
          textDocument: { uri: doc.uri.toString() },
          position: { line: pos.line, character: pos.character },
        });
        if (!res) return null;
        const items = Array.isArray(res) ? res : [res];
        return items.map((l) => new vscode.Location(
          vscode.Uri.parse(l.uri),
          new vscode.Range(l.range.start.line, l.range.start.character, l.range.end.line, l.range.end.character),
        ));
      },
    }),
  );
}

function deactivate() {}

module.exports = { activate, deactivate };
