// Platform switcher for the 6 Blood target platforms
const PLATFORMS = {
  windows: {
    status: 'Verified Locally',
    badgeClass: '',
    backend: 'Win32 · Direct3D 12 · DirectWrite',
    title: 'Windows (x86_64-pc-windows-msvc)',
    desc: 'Experimental native backend in Blood v0.0.30. Requires LLVM (Clang 16+ / lld-link) and Visual Studio C++ Build Tools (Windows SDK + MSVC CRT libs).',
    label: 'PowerShell (VS Developer Shell)',
    cmd: `# In Developer PowerShell for VS (or after Enter-VsDevShell):\ncd tools\\ui-showcase\nblood test\nblood build -o ui-showcase.exe\n.\\ui-showcase.exe`,
  },
  macos: {
    status: 'CI Matrix Ready',
    badgeClass: 'ci',
    backend: 'Cocoa · Metal · CoreText',
    title: 'macOS (arm64-apple-darwin)',
    desc: 'Full native desktop support including window frost effects and screen reader integration. Requires Xcode Command Line Tools 16.3+.',
    label: 'macOS shell',
    cmd: `cd tools/ui-showcase\nblood test\nblood build -o ui-showcase\n./ui-showcase`,
  },
  linux: {
    status: 'CI Matrix Ready',
    badgeClass: 'ci',
    backend: 'Wayland / XCB · wgpu-native (Vulkan) · HarfBuzz',
    title: 'Linux (x86_64 / arm64)',
    desc: 'Uses wgpu-native v29 with Vulkan plus Wayland/XCB, xkbcommon, FreeType, HarfBuzz, and Fontconfig. Headless tests work without GPU libraries.',
    label: 'Linux shell',
    cmd: `cd tools/ui-showcase\nblood test\nblood build -o ui-showcase\n./ui-showcase`,
  },
  wasm: {
    status: 'Live Above',
    badgeClass: '',
    backend: 'wasm32 · Zero-Import Surface · JS WebGPU/Canvas2D Host',
    title: 'WebAssembly (Browser)',
    desc: 'The live embed above is compiled from the exact same tools/ui-showcase/ui_showcase.blood source using pkg/ui/web (zero Wasm imports).',
    label: 'Build wasm32 module',
    cmd: `cd tools/ui-showcase\nblood build --emit cdylib --target wasm32-unknown-unknown -o ..\\..\\site\\wasm\\surface.wasm`,
  },
  ios: {
    status: 'ui.ios.Surface',
    badgeClass: 'ci',
    backend: 'UIKit · Metal · CoreText',
    title: 'iOS (arm64-apple-ios)',
    desc: 'Uses the same ui.App<Msg> code driven by ui.ios.Surface<Msg> inside a thin Xcode host wrapper built on macOS.',
    label: 'macOS + Xcode host',
    cmd: `# Requires macOS with Xcode & iOS SDK\nblood build --target aarch64-apple-ios --emit staticlib -o libui_showcase.a\n# Link libui_showcase.a into your Xcode ui.ios.Surface host`,
  },
  android: {
    status: 'ui.android Vulkan',
    badgeClass: 'exp',
    backend: 'ANativeActivity / BloodView · Vulkan 1.1 · JNI Text',
    title: 'Android (arm64-v8a · API 28+)',
    desc: 'Blood v0.0.30 includes pkg/ui/android (pure-Blood Surface + C23 Vulkan 1.1 renderer and BloodView Java shim) linked as a cdylib.',
    label: 'Android NDK host',
    cmd: `# Compile as cdylib for ANativeActivity / BloodView\nblood build --target aarch64-linux-android --emit cdylib -o libapp.so\n# Package with pkg/ui/android/host + java/org/bloodlang/ui/*.java`,
  },
};

const platStatus = document.getElementById('plat-status');
const platBackend = document.getElementById('plat-backend');
const platTitle = document.getElementById('plat-title');
const platDesc = document.getElementById('plat-desc');
const platCmdLabel = document.getElementById('plat-cmd-label');
const platCmd = document.getElementById('plat-cmd');
const copyBtn = document.getElementById('copy-cmd-btn');

function setPlatform(key) {
  const p = PLATFORMS[key];
  if (!p) return;
  platStatus.textContent = p.status;
  platStatus.className = `status-badge ${p.badgeClass}`.trim();
  platBackend.textContent = p.backend;
  platTitle.textContent = p.title;
  platDesc.textContent = p.desc;
  platCmdLabel.textContent = p.label;
  platCmd.textContent = p.cmd;
  copyBtn.textContent = 'Copy';
}

document.querySelectorAll('.plat-tab').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.plat-tab').forEach((b) => b.classList.toggle('active', b === btn));
    setPlatform(btn.dataset.platform);
  });
});

copyBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(platCmd.textContent);
    copyBtn.textContent = 'Copied!';
    setTimeout(() => { copyBtn.textContent = 'Copy'; }, 1400);
  } catch {
    copyBtn.textContent = 'Select & copy';
  }
});

setPlatform('wasm');

// Showcase source code viewer (mirrors tools/ui-showcase)
const SHOWCASE_SRC = {
  ui: `namespace ui_showcase

@derive(Copy, Eq)
pub enum Tab { Overview, Inputs, Feedback, Canvas }

@derive(Copy, Eq)
pub enum Msg {
    SelectTab(Tab)
    ToggleTheme
    Inc
    Dec
    Reset
    ToggleCheckA
    SelectProfile(Profile)
    ProgressDown
    ProgressUp
    Noop
}

fn draw(s: State, mut v: ui.View<Msg>) {
    let tok: ui.tokens.Theme = if s.dark { .Dark } else { .Light }
    let t = if s.dark { ui.Theme.dark() } else { ui.Theme.light() }
    let root = v.style(ui.Style { bg: .Some(t.bg), pad: ui.Insets.all(24.0) })
    let card = v.style(ui.Style { bg: .Some(t.surface), pad: ui.Insets.all(16.0), radius: 10.0 })

    v.col("root", ui.Box { h: .Fill, gap: 16.0, style: root }) { mut v =>
        v.row("toolbar", ui.Box { gap: 8.0, align: .Center, justify: .SpaceBetween }) { mut v =>
            // 4 tab buttons + Dark mode switch
            ui.kit.switch(mut v, "theme_switch", "Dark mode", s.dark, Msg.ToggleTheme, tok)
        }
        v.col("body", ui.Box { h: .Fill, gap: 14.0, style: card }) { mut v =>
            match s.tab {
                .Overview => { /* buttons, 6 badge tones, kbd chips */ }
                .Inputs   => { /* counter, checkboxes, radio_row */ }
                .Feedback => { /* progress_bar, meter, spinner */ }
                .Canvas   => { /* v.canvas: quad_bezier, line, ring, arc */ }
            }
        }
    }
}

pub fn main() -> u8 {
    provide { ui.WindowHost } {
        ui.app.run("Blood UI Showcase", 760.0, 560.0, State {}, draw, on)
    }
}`,
  web: `// Thin WebAssembly export wrapper binding ui_showcase to ui.web.Surface
namespace ui_showcase

struct WebState {
    model: State
    surface: ui.web.Surface<Msg>
}

fn on_web(mut s: State, move msg: Msg, move cmds: ui.Cmds<Msg>) -> ui.Cmds<Msg> {
    on(mut s, move msg, mut cmds)
    move cmds
}

@export("open_surface")
pub fn open_surface(width: f32, height: f32, reduced: bool) -> u64 {
    std.hot.box_new<WebState>(WebState {
        model: State {}
        surface: ui.web.Surface.open<Msg>(width, height, reduced)
    })
}

@export("step_surface")
pub fn step_surface(
    handle: u64, now_ns: u64, kind: u32, mods: u32, a: i32, b: i32, mut header: [u32],
) -> u32 {
    let .Some(s) = std.hot.try_box_take<WebState>(handle) else { return 0u32 }
    defer { std.hot.box_put<WebState>(handle, move s) }
    let h = s.surface.step_with(mut s.model, now_ns, kind, mods, a, b, draw, on_web)
    ui.web.write_header(h, mut header)
}`,
};

const srcCodeEl = document.getElementById('showcase-source-code');
const copySrcBtn = document.getElementById('copy-showcase-src');
if (srcCodeEl) {
  const setSrc = (k) => {
    srcCodeEl.textContent = SHOWCASE_SRC[k] || SHOWCASE_SRC.ui;
    document.querySelectorAll('.source-tab').forEach((b) => b.classList.toggle('active', b.dataset.src === k));
  };
  document.querySelectorAll('.source-tab').forEach((b) => {
    b.addEventListener('click', () => setSrc(b.dataset.src));
  });
  if (copySrcBtn) {
    copySrcBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(srcCodeEl.textContent);
        copySrcBtn.textContent = 'Copied!';
        setTimeout(() => { copySrcBtn.textContent = 'Copy'; }, 1200);
      } catch {
        copySrcBtn.textContent = 'Select & copy';
      }
    });
  }
  setSrc('ui');
}
