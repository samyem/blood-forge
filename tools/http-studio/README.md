# Blood HTTP Studio (`tools/http-studio`)

Minimal native + WebAssembly API workbench built with Blood `pkg/ui`, `ui.kit`, and `ui.web`.

## Build & Test

```powershell
cd tools\http-studio
blood check
blood test
blood build -o http-studio.exe
blood build --emit cdylib --target wasm32-unknown-unknown -o ..\..\site\demos\http-studio\surface.wasm
```
