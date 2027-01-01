# blood.forge

**Live site:** https://samyem.github.io/blood-forge/

A community tech resource website and collection of **5 open-source tools** built with the [Blood](https://blood-lang.org/) programming language (`v0.0.30`).

## Tools & Layout

| Path | Description | Targets |
| --- | --- | --- |
| `site/` | Zero-dependency static website hosting live Blood WebAssembly demos | GitHub Pages |
| `tools/ui-showcase/` | Cross-Platform UI Showcase (`pkg/ui` + `ui.kit` + `ui.web`) | Win/Mac/Linux/WASM/iOS/Android |
| `tools/voxel-3d/` | Real-time 1,024-voxel 3D simulation + WebGL2 instanced renderer | WASM + WebGL2 |
| `tools/data-inspector/` | Structured dataset & table inspector (`pkg/ui` + `ui.kit` + `ui.web`) | Win/Mac/Linux/WASM |
| `tools/http-studio/` | Minimal API workbench (`pkg/ui` + `ui.kit` + `ui.web`) | Win/Mac/Linux/WASM |
| `tools/vscode-blood-lsp/` | VS Code & Antigravity extension wrapping `blood lsp` | VS Code / Antigravity |
| `.github/workflows/build.yml` | Cross-platform CI matrix (Windows, macOS, Linux) + GitHub Pages deploy | GitHub Actions |

## Preview the website locally

```powershell
npx --yes serve site
```

## Build & test any Blood tool (Windows PowerShell)

From **Developer PowerShell for VS** (or after `Enter-VsDevShell`):

```powershell
cd tools\ui-showcase
blood test
blood build -o ui-showcase.exe
blood build --emit cdylib --target wasm32-unknown-unknown -o ..\..\site\wasm\surface.wasm
```

## macOS / Linux

```sh
cd tools/ui-showcase
blood test
blood build -o ui-showcase
```
