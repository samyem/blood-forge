# Blood Data Inspector (`tools/data-inspector`)

Cross-platform structured table & dataset viewer built with Blood `pkg/ui`, `ui.kit`, and `ui.web` (compiles to both native desktop executables and `surface.wasm`).

## Build & Test

```powershell
cd tools\data-inspector
blood check
blood test
blood build -o data-inspector.exe
blood build --emit cdylib --target wasm32-unknown-unknown -o ..\..\site\demos\data-inspector\surface.wasm
```
