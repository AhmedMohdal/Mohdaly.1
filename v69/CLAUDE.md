# Mohdaly for Glass — Claude context (auto-loaded, keep short)

Working copy of the shop app (since 2026-12-06): `E:\projects\workshop\Num 23++\Mohdaly-for-Glass-Setup`. The old `Num 20\Mohdaly-for-Glass-Setup` is no longer edited.

Windows desktop app: C# WinForms + WebView2 host (`host/Host.cs`, shipped ready-made for .NET 10 in `host/net10/`, Setup falls back to building it on .NET Framework); UI = `payload/index.html` + `payload/app.js` (~400 KB, Arabic RTL first). Current app build: **81** (GitHub folder `v69/`).

**Full details: `DOCUMENTATION.md`.** Do not read it whole — open only the section needed:
§1 architecture/data/roles · §2 OCR pipeline · §3 sketch + table reading rules · §4 orders/billing · §5 UI features · §6 setup + releases · §7 limitations · §8 dev notes.

## Token rules
- Never read `app.js`, `index.html` or `setup.ps1` whole. Use `grep -n -o '.\{0,120\}<name>.\{0,120\}'` and `sed -n 'A,Bp' | cut -c1-N` (lines are very long).
- Check `DOCUMENTATION.md` section before exploring code.

## Hard rules
- `app.js` is layered: each build appends `/* ===== vNN: … ===== */`; wrap old functions (`const _f=f; f=function(){_f(); …}`), don't rewrite. Insert new layers **before** the final bootstrap IIFE `(async()=>{const cv=n=>`. `const` arrow functions cannot be wrapped.
- After JS edits: `node --check payload/app.js`.
- After any change to `host/Host.cs`: `dotnet publish host/MohdalyGlass.csproj -c Release -o host/net10`, delete `host/net10/*.pdb`, `host/bin`, `host/obj` (keep every other published file: the .deps.json lists them). `Host.cs` must also still build as C# 5 on .NET Framework (fallback), and stay pure ASCII like `setup.ps1`.
- `setup.ps1` must stay **pure ASCII** (PS 5.1 reads BOM-less files as ANSI → garbled C#). Non-ASCII in C# → `\uXXXX`. Don't write `\uXXXX` via the Write tool (it unescapes); build such text with a script using `chr(92)`.
- Host C# = C# 5 (CodeDom, .NET 4.x): no `$"…"`, no `=>` members, no `?.`, no `out var`.
- Keep intact: speed, Enter keyboard flow, role isolation (`RT`, `isAdmin()`, `canPrice()`, `isMgr()`), auto-save (`dbSet`/`rmw`/`saveDraft`/`wip`), custom save paths, monthly closing + balance-only rollover, `.bak` safe writes, `X-Rev` locking, `audit(...)` on every edit.
- Roles: Accountant (no prices) / Manager / Manager view-only (`viewer`, build 73) / Admin. Access by role only, never by machine.
- `app.js` is built by `E:\projects\Mohdaly-Aluminum\_dev\glass\build_glass.py --apply` (base + layer files): put new layers there (e.g. `glass/v81g.js`), never by hand.
- OCR is offline only: RapidOCR → Windows OCR → manual entry. No online/Gemini engine.
- Sketch reader: sizes by position, largest width + largest length; ignore "تكاية"-labelled numbers, values < 5, qty tokens; narrow strip → inside numbers are lengths; inner rectangle = window row (panel qty). Glass type 3–19 mm only (never التخريم). Client filled only if it matches a saved client.

## Release (every finished change)
1. Update `README.txt` ("WHAT'S NEW IN vNN" + first line build number).
2. From `E:\projects\workshop\Num 20\Mohdaly.1`:
   `.\release.ps1 -Source "E:\projects\workshop\Num 23++\Mohdaly-for-Glass-Setup" -Summary "…" -NoPush`
   then amend the commit with the Co-Authored-By line and `git push origin main` (retry if github.com:443 times out).
3. Never edit existing `vN/` folders. Repo is public: no data/keys.

## QA kit
Local only: `E:\projects\workshop\Num 20\qa-local\` (mock host with real OCR, 40-sheet regression `regress.js`, steps in its README). Run it before releasing reader changes.

## One-file Setup
After every finished change (README + host published): `python E:\projects\Mohdaly-Aluminum\_dev\installer\build_setup.py shop` -> `E:\projects\Mohdaly-Installers\Mohdaly-for-Glass-Setup.exe`. Details: DOCUMENTATION §4.95.
