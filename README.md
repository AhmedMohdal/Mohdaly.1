# Mohdaly for Glass

Native Windows app (WebView2) for glass cutting layouts, stock, Securit orders, clients, factory account and receivables.
Only the latest release is kept here.

To install a version: open its folder, run `Setup.bat` on the PC (Windows 10/11, internet once). Re-running a newer
version's Setup updates the app and keeps all data. Details: `vN/README.txt`.

## Versions

| Folder | Date | Summary |
|---|---|---|
| [v69](v69/) | 2026-12-23 | Build 81: screen zoom (buttons, Ctrl + wheel, Ctrl + / - / 0), kept per PC; one-file graphical Setup described in the README |

## Adding a release

Run from the repository root (PowerShell):

```powershell
.\release.ps1 -Source "E:\projects\workshop\Num 19\Mohdaly-for-Glass-Setup" -Summary "What changed"
```

It copies the package into the next free `vN/` folder (never overwriting an existing one), adds a row to the table
above, commits, and pushes to `origin main`.
