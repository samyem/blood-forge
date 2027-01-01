// Interactive preview state (mirrors tools/ui-showcase)
const state = {
  tab: 'overview',
  dark: true,
  count: 0,
  animating: true,
  phase: 0,
};

const previewApp = document.getElementById('preview-app');
const statusEl = document.getElementById('preview-status');
const counterEl = document.getElementById('counter-value');
const themeToggle = document.getElementById('theme-toggle');

function updateStatus() {
  const tabLabel = state.tab[0].toUpperCase() + state.tab.slice(1);
  const themeLabel = state.dark ? 'Dark' : 'Light';
  statusEl.textContent = `Tab: ${tabLabel} · Count: ${state.count} · ${themeLabel}`;
  counterEl.textContent = String(state.count);
  previewApp.dataset.theme = state.dark ? 'dark' : 'light';
}

document.querySelectorAll('.seg-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.tab = btn.dataset.tab;
    document.querySelectorAll('.seg-btn').forEach((b) => {
      const active = b === btn;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
    });
    document.querySelectorAll('.tab-panel').forEach((panel) => {
      panel.classList.toggle('active', panel.dataset.panel === state.tab);
    });
    updateStatus();
  });
});

themeToggle.addEventListener('change', () => {
  state.dark = themeToggle.checked;
  updateStatus();
});

document.getElementById('btn-inc').addEventListener('click', () => {
  state.count += 1;
  updateStatus();
});

document.getElementById('btn-dec').addEventListener('click', () => {
  state.count -= 1;
  updateStatus();
});

document.getElementById('btn-reset').addEventListener('click', () => {
  state.count = 0;
  updateStatus();
});

// Additional widgets: indeterminate checkbox, text input, slider/progress/meter, toast, dialog
const chkIndet = document.getElementById('chk-indet');
if (chkIndet) chkIndet.indeterminate = true;

const demoInput = document.getElementById('demo-input');
const demoEcho = document.getElementById('demo-echo');
if (demoInput && demoEcho) {
  demoInput.addEventListener('input', () => {
    demoEcho.textContent = demoInput.value || '(empty)';
  });
}

let progressPct = 45;
const demoSlider = document.getElementById('demo-slider');
const sliderReadout = document.getElementById('slider-readout');
const progReadout = document.getElementById('prog-readout');
const progFill = document.getElementById('prog-fill');
const meterFill = document.getElementById('meter-fill');

function setProgress(pct) {
  progressPct = Math.max(0, Math.min(100, Math.round(pct)));
  if (demoSlider) demoSlider.value = String(progressPct);
  if (sliderReadout) sliderReadout.textContent = `${progressPct}%`;
  if (progReadout) progReadout.textContent = `${progressPct}%`;
  if (progFill) progFill.style.width = `${progressPct}%`;
  if (meterFill) {
    meterFill.style.width = `${progressPct}%`;
    meterFill.classList.toggle('warn', progressPct >= 65 && progressPct < 85);
    meterFill.classList.toggle('danger', progressPct >= 85);
  }
}

if (demoSlider) demoSlider.addEventListener('input', () => setProgress(Number(demoSlider.value)));
const progDown = document.getElementById('btn-prog-down');
const progUp = document.getElementById('btn-prog-up');
if (progDown) progDown.addEventListener('click', () => setProgress(progressPct - 10));
if (progUp) progUp.addEventListener('click', () => setProgress(progressPct + 10));
setProgress(45);

const btnToast = document.getElementById('btn-toast');
const demoToast = document.getElementById('demo-toast');
let toastTimer;
if (btnToast && demoToast) {
  btnToast.addEventListener('click', () => {
    demoToast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { demoToast.hidden = true; }, 2200);
  });
}

const btnDialog = document.getElementById('btn-dialog');
const demoDialog = document.getElementById('demo-dialog');
const closeDialog = () => { if (demoDialog) demoDialog.hidden = true; };
if (btnDialog && demoDialog) btnDialog.addEventListener('click', () => { demoDialog.hidden = false; });
const btnDialogClose = document.getElementById('btn-dialog-close');
const btnDialogOk = document.getElementById('btn-dialog-ok');
if (btnDialogClose) btnDialogClose.addEventListener('click', closeDialog);
if (btnDialogOk) btnDialogOk.addEventListener('click', closeDialog);
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeDialog(); });

// Canvas preview
const canvas = document.getElementById('showcase-canvas');
const ctx = canvas.getContext('2d');

function drawCanvas() {
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  const fg = state.dark ? 'rgba(255,255,255,0.08)' : 'rgba(17,24,39,0.08)';
  ctx.strokeStyle = fg;
  ctx.lineWidth = 1;
  for (let x = 0; x < w; x += 40) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
  }
  for (let y = 0; y < h; y += 40) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
  }

  // Sine wave
  ctx.beginPath();
  ctx.strokeStyle = '#e11d48';
  ctx.lineWidth = 3;
  for (let x = 0; x <= w; x += 4) {
    const y = h / 2 + Math.sin(x * 0.02 + state.phase) * 52;
    if (x === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();

  // Secondary wave
  ctx.beginPath();
  ctx.strokeStyle = '#60a5fa';
  ctx.lineWidth = 2;
  for (let x = 0; x <= w; x += 4) {
    const y = h / 2 + Math.cos(x * 0.015 - state.phase * 0.8) * 36;
    if (x === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();

  // Geometric nodes
  for (let i = 0; i < 6; i++) {
    const px = 80 + i * 104;
    const py = h / 2 + Math.sin(px * 0.02 + state.phase) * 52;
    ctx.beginPath();
    ctx.fillStyle = state.dark ? '#fff' : '#111827';
    ctx.arc(px, py, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  if (state.animating) state.phase += 0.035;
  requestAnimationFrame(drawCanvas);
}

document.getElementById('btn-animate').addEventListener('click', () => {
  state.animating = !state.animating;
});

drawCanvas();
updateStatus();

// Platform switcher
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
    status: 'ui.web Adapter',
    badgeClass: 'exp',
    backend: 'wasm32 · Zero-Import Surface · JS Canvas/A11y Host',
    title: 'WebAssembly (Browser)',
    desc: 'Blood v0.0.30 ships pkg/ui/web (Surface<Msg> + js/host.js, window.js, render.js) with a growable 12-plane frame snapshot and zero Wasm imports.',
    label: 'Build wasm32 module',
    cmd: `cd tools/ui-showcase\n# Add ui.web surface exports, then compile:\nblood build --target wasm32-unknown-unknown --release -o ../site/ui-showcase.wasm`,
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

setPlatform('windows');
