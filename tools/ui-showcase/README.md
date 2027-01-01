# Blood UI Showcase (`tools/ui-showcase`)

A cross-platform native + WebAssembly starter app built with Blood's `pkg/ui` and `ui.app`.

## Features

- Interactive tabs (`Overview`, `Controls`, `Canvas`)
- Dark / Light theme toggle via `ui.kit.switch`
- Stateful counter (`+1`, `-1`, `Reset`)
- Vector canvas drawing demo (`v.canvas`)
- Headless unit tests (`ui.Scene.open`, `ui.FakeShell`, `ui.OutlineText`)

## Build & Run by Platform

### Windows (Win32 + Direct3D 12 + DirectWrite)

Requires LLVM (`clang.exe`, `lld-link.exe`) and Visual Studio C++ Build Tools (Windows SDK + MSVC CRT).

From **Developer PowerShell for VS**:

```powershell
cd tools\ui-showcase
blood test
blood build -o ui-showcase.exe
.\ui-showcase.exe
```

Or from a regular PowerShell window using `Enter-VsDevShell`:

```powershell
Import-Module "C:\Program Files (x86)\Microsoft Visual Studio\2019\BuildTools\Common7\Tools\Microsoft.VisualStudio.DevShell.dll"
Enter-VsDevShell -VsInstallPath "C:\Program Files (x86)\Microsoft Visual Studio\2019\BuildTools" -DevCmdArguments "-arch=x64"
cd tools\ui-showcase
blood test; blood build -o ui-showcase.exe; .\ui-showcase.exe
```

### macOS (Cocoa + Metal)

Requires Xcode Command Line Tools 16.3+.

```sh
cd tools/ui-showcase
blood test
blood build -o ui-showcase
./ui-showcase
```

### Linux (Wayland/XCB + wgpu-native/Vulkan)

Requires Clang 19+, Vulkan driver, `wgpu-native` v29, and development packages for Wayland, XCB, xkbcommon, FreeType, HarfBuzz, and Fontconfig. Headless tests run without GPU libraries.

```sh
cd tools/ui-showcase
blood test
blood build -o ui-showcase
./ui-showcase
```

### WebAssembly (`ui.web`)

Blood `v0.0.30` includes `pkg/ui/web` (`ui.web.Surface<Msg>` + `js/host.js`, `window.js`, `render.js`) for a zero-import browser surface. Wire `open_surface` / `read_surface_*` exports against `ui.web.Surface<Msg>` and compile with `--target wasm32-unknown-unknown`.

### iOS (`ui.ios.Surface`)

Build the same `ui.App<Msg>` as a static library on macOS (`--target aarch64-apple-ios --emit staticlib`) and host it with `ui.ios.Surface<Msg>` inside Xcode.

### Android (`ui.android` Vulkan)

Blood `v0.0.30` includes `pkg/ui/android` (pure-Blood `Surface` + C23 Vulkan 1.1 renderer + `BloodView` Java shim) for API 28+. Build as a `cdylib` (`--target aarch64-linux-android --emit cdylib`).
