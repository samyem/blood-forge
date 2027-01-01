# blood.forge

**Live site:** https://samyem.github.io/blood-forge/

A community tech resource website and collection of open-source **native + WebAssembly** tools built with the [Blood](https://blood-lang.org/) programming language (`v0.0.30`).

## Layout

| Path | Description |
| --- | --- |
| `site/` | Zero-dependency static HTML/CSS/JS resource website (`index.html`, `styles.css`, `app.js`) |
| `tools/ui-showcase/` | Tool #1: Cross-Platform UI Showcase app (`pkg/ui` + `ui.app`) with headless unit tests |
| `.github/workflows/build.yml` | Cross-platform CI matrix (Windows, macOS, Linux) + GitHub Pages deploy job for `site/` |

## Preview the website locally

Open `site/index.html` directly in a browser, or serve it locally:

```powershell
# Using Node/npx (or Python if installed)
npx --yes serve site
```

## Build & test Tool #1 (`tools/ui-showcase`)

### Windows (PowerShell)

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

### macOS / Linux

```sh
cd tools/ui-showcase
blood test
blood build -o ui-showcase
./ui-showcase
```

See [tools/ui-showcase/README.md](tools/ui-showcase/README.md) for all 6 targets (**Windows**, **macOS**, **Linux**, **WebAssembly**, **iOS**, and **Android**).
