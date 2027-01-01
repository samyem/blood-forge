# Blood Voxel 3D (`tools/voxel-3d`)

A real-time **1,024-voxel 3D simulation** written in pure Blood, compiled to a **zero-import WebAssembly module (`voxel3d.wasm`)**, and rendered in the browser via a thin **WebGL2 instanced renderer** (`site/demos/voxel-3d/`).

## Build & Test

```powershell
cd tools\voxel-3d
blood check
blood test
blood build --emit cdylib --target wasm32-unknown-unknown -o ..\..\site\demos\voxel-3d\voxel3d.wasm
```
