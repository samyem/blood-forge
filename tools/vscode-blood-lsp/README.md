# Blood LSP Extension for VS Code & Antigravity IDE (`tools/vscode-blood-lsp`)

A zero-dependency extension wrapping Blood's built-in `blood lsp` stdio language server plus TextMate syntax highlighting and `blood check` / `blood test` commands.

## Features

- Live diagnostics (`textDocument/publishDiagnostics`)
- Hover documentation (`textDocument/hover`)
- Go to definition (`textDocument/definition`)
- Commands: **Blood: Run Check**, **Blood: Run Tests**, **Blood: Restart Language Server**

## Package & Install

```powershell
cd tools\vscode-blood-lsp
npx --yes @vscode/vsce package --no-dependencies
# Antigravity IDE:
antigravity-ide --install-extension blood-lsp-0.1.0.vsix
# Or VS Code:
code --install-extension blood-lsp-0.1.0.vsix
```
