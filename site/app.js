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
