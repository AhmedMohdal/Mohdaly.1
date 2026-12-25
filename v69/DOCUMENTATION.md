# Mohdaly for Glass — Project Documentation

App build **80** (GitHub release folder `v68/`). This document describes the system as it is today: architecture, data, the OCR pipeline, how glass sketches and dimension sheets are read, order entry and billing, the main workflows, the release/setup process, and known limitations.

> Language note: the user interface is Arabic-first (right-to-left) with an English toggle. Arabic UI labels are quoted as they appear in the app so they can be found on screen.

---

## 1. Architecture

### 1.1 Overview

Mohdaly for Glass is a native Windows desktop app (Windows 10/11). It is a single window that hosts a web UI in Microsoft **WebView2**. There is no web server, browser or internet dependency at run time.

```
Setup.bat ─► setup.ps1 ─► builds MohdalyGlass.exe (C#, compiled on the PC)
                          ├─ app.dat        packed UI files (payload/*)
                          ├─ ocr\           offline OCR runtime + models
                          └─ d_*.dat …      encrypted data files

MohdalyGlass.exe
  ├─ WinForms window + WebView2 control (dark olive/brown/gold title bar)
  ├─ serves the UI from app.dat at https://app.mohdaly.local/ (virtual host, CSP locked)
  ├─ data API:  GET/POST https://app.mohdaly.local/<store>  ->  d_<store>.dat (encrypted)
  ├─ OCR API:   POST /ocr  (RapidOCR -> Windows OCR), POST /ocr-status
  └─ host features: PDF export/print, label printing, backups, folder picker, notifications
```

### 1.2 Source files (package folder)

| File | Role |
|---|---|
| `Setup.bat` | Starts `setup.ps1` (no admin rights needed). |
| `setup.ps1` | Installs WebView2 parts, downloads the OCR engine, installs the .NET 10 host (or builds the classic one), packs `payload\` into `app.dat`, creates shortcuts. **Must stay pure ASCII** (see §8.4). |
| `host/Host.cs` | C# source of the Windows host (one file). Builds on .NET 10 (`host/MohdalyGlass.csproj`, `#if NET` for System.Text.Json) and on .NET Framework 4.x via CodeDom (C# 5, Setup fallback). Pure ASCII. |
| `host/net10/` | Ready-made .NET 10 build (framework-dependent, win-x64, ~2 MB). `AppHostDotNetSearch=AppRelative;Global`: uses `<app>\dotnet` (per-user runtime installed by Setup with Microsoft's signed `dotnet-install.ps1`, base + desktop runtime) or the machine runtime. |
| `ocr.ps1` | Windows built-in OCR (backup engine), called by the host per page. |
| `Install-Arabic-OCR.bat` | Adds the Arabic language for Windows OCR (admin, Windows Update). |
| `payload/index.html` | UI shell, all CSS, embedded logo images. |
| `payload/app.js` | All UI logic (~400 KB, single file, plain JavaScript). |
| `payload/pdf.js`, `pdf.worker.js` | PDF.js for reading PDFs (text layer + page rendering). |
| `payload/qrcode.js` | QR code generator (qrcode-generator by Kazuhiko Arase, MIT) for piece labels (build 38). Loaded before `app.js`. |
| `payload/icon.png`, `assets/mohdaly-logo.ico` | App icon. |
| `assets/webview2/`, `assets/ocr/` | Optional offline-install files (see §8.2). |
| `README.txt` | User-facing change log per build ("WHAT'S NEW IN vNN"). |

### 1.3 `app.js` structure

`app.js` grows by **layers**. Each build appends a block (`/* ===== vNN: … ===== */`) that adds translations, state and functions, and **wraps** earlier functions instead of rewriting them:

```js
const _renderOut15 = renderOut;
renderOut = function () { _renderOut15(); /* add the new behaviour */ };
```

Rules that follow from this design:

- Functions called by name (`function foo(){}` or `foo = function…`) can be wrapped; `const` arrow functions cannot.
- A new layer must be inserted **before** the final bootstrap IIFE (`(async()=>{const cv=n=>…})()`), which loads settings/core/users and shows the login screen.
- `ACT` is the global click-action table: `data-act="name"` on a button calls `ACT.name(dataset, button)`.
- Translations live in `L.ar` / `L.en` and are read with `t("key")`.

### 1.4 Data storage

- Each store is one file `d_<name>.dat` (plus `history.dat`, `settings.dat`, `inventory.dat`) in `%LOCALAPPDATA%\MohdalyForGlass`.
- Files are written safely: temp file → flush → swap, with the previous copy kept as `.bak` and used automatically if the main file is damaged (power cuts).
- Format since build 16: portable `MGP1` (AES-256-CBC + HMAC-SHA256, key derived per store). The same data opens on any PC running this version. Older DPAPI (PC-bound) files are read on their own PC and rewritten portable at start-up.
- Optimistic locking: every read returns `X-Rev`; a write with an outdated revision gets HTTP 409 and the UI shows the "data changed, reload" banner.
- In a normal browser (no host) the UI falls back to `localStorage` (used only for development/testing).

Main stores (`dbGet`/`dbSet`/`rmw` names):

| Area | Stores |
|---|---|
| Users & settings | `users`, `uidx`, `core`, `settings`, `printers` |
| Cutting | `u_<user>_hist` (layouts), `u_<user>_cut` (last stock deduction), `u_<user>_jbak`, `u_<user>_wip` (unsaved work), `dims` |
| Stock | `inv` (glass sheets), `prices`, `acc`, `acclog` (accessories), `lows` |
| Securit orders | `sorders`, `u_<user>_odraft`, `ctr` (order numbers), `cutscan`, `frecv` (factory receiving), `sarch` (archived orders, build 27) |
| Clients & money | `clients`, `cidx`, per-client files, `cdone`, `colls` (payments), `vfexp` (wallet expenses), `cprice` (client prices) |
| Factory | `facacc`, `facpay`, `facpr`, `fprice`, `factory` |
| Logs & admin | `audit`, `notif`, `nseen`, `dsum`, `bk`, `march` (monthly archive), `cleanlog`, `ocrlog` (OCR diagnostics) |

### 1.5 Roles and access

Access depends **only on the role of the logged-in user**, the same on every PC. There are no machine-bound permission checks. The page table `RT` defines which pages each role sees:

| Role | Pages |
|---|---|
| Accountant (المحاسب) | Quick cut, Cut from stock, Warehouse (**no prices**), Dimensions list, Securit orders, Clients, Factory receiving, Factory account, Receivables, Securit accessories, Save & Backup |
| Manager | All Accountant pages with prices, plus Accessories warehouse, Reports, Notifications, Activity & audit |
| Admin | Everything, plus the Admin page (users, core settings, restore, wipe, data clean-up) |
| Manager (view only) `viewer` (build 73) | The Manager's pages without «الصلاحيات» / Admin, with amounts; no add / edit / delete / pay / close / archive / backup (§4.18) |

Build 73 (v81g): role «مدير (عرض فقط)» (`viewer`), set on the same page (§4.18).
Build 69 (v75): the Manager / Admin can narrow or widen the Accountant's pages, commands and prices on the «صلاحيات المحاسب» page (§4.13).

- `canPrice()` is false for the Accountant: price columns, values and price fields are hidden.
- Sensitive pages (Factory account, Receivables) ask for the user's own password again each time they are opened (`unlocked`).
- Factory payments (دفعة للمصنع) can be added by every role that opens the Factory account page, the Accountant included; the carried-forward amount too (build 47; before: Manager / Admin only).
- Carried-forward amount (`faccarry[ym]`, build 22): a typed value replaces the automatic carry for that month, and later months build on it. Build 55 (layer v58): when the shown month has a typed value, the card / ledger / print say «يدوي» with the automatic value (`fcAuto58`: the month computed without its own typed value); «رجوع للحساب التلقائي» deletes it (confirm + audit «factory carry»); typing a value more than 0.5 away from the automatic one asks first.
- Monthly archive / clean-up / wipe are restricted to Manager/Admin or Admin as described in the README.
- Every change is written to the activity log (`audit`) with the user and old → new values.
- Passwords: PBKDF2 hash + salt for login, plus a plain copy (`pw`) that only the Admin page shows (build 44 removed it, build 45 restored it at the owner's request). Copies deleted by build 44 come back only when the Admin sets the password again.

---

## 2. OCR pipeline (offline only)

Since build 21 there is **no online engine**. All reading happens on the PC.

```
page image (canvas, ≤ 2200 px long side)
   │  PNG
   ▼
POST /ocr  ──►  RapidOCR (ONNX Runtime)  ── ok ─►  word boxes
                   │ exception: retry once in the engine
                   │ fails / missing / empty
                   ▼
                Windows OCR (ocr.ps1)     ── ok ─►  word boxes
                   │ fails
                   ▼
           {"ok":false, why, err}  ──►  manual entry (cursor in the first empty size cell)
```

### 2.1 RapidOCR (primary)

- Runtime: Microsoft ONNX Runtime **1.20.1** (`ocr\onnxruntime.dll`), called directly through its C API from C# (`RapidOcr` class in `setup.ps1`). C-API function indices are pinned for API version 20.
- Models (`ocr\`):
  - `det.onnx`: PaddleOCR **PP-OCRv4** text detection (DBNet), from the RapidOCR author (SWHL/RapidOCR).
  - `ar_rec.onnx` + `ar_dict.txt`: Arabic recognition **PP-OCRv3** (no v4 Arabic model exists), from `monkt/paddleocr-onnx`.
  - `en_rec.onnx` + `en_dict.txt`: English recognition **PP-OCRv5 mobile**, same source.
- Detection: image resized (min side ≥ 736, max side ≤ 1920, multiples of 32), probability map → threshold 0.3 → connected components → box score ≥ 0.5 → expanded boxes (unclip 1.6).
- Vertical numbers (written along a side) come out as a column of short boxes. These are joined and read rotated ±90°, keeping the more confident reading.
- Recognition: every box is read by **both** models (height 48, CTC greedy decode):
  - A clean English number wins, unless the Arabic reading contains a real word (≥ 2 Arabic letters). Then both are merged, e.g. `2 عدد`.
  - A single stray Arabic letter (e.g. `و7` for `97`) loses to the English number.
  - When the Arabic reading wins but dropped a number the English model saw, the number is added back.
  - Arabic output is reordered like PaddleOCR's `pred_reverse`. Spaces and colons at run edges are fixed, and numbers are separated from Arabic words (`3قطع` → `3 قطع`).
- Each detected line is split into word boxes (right-to-left for Arabic) because the sketch reader works on words.
- Safety: the engine refuses to load when `msvcp140.dll` is older than **14.40**, because ONNX Runtime 1.20 can crash the process with an old Visual C++ runtime.
- Recovery: a start failure is retried after 20 s, or at once with "إعادة فحص المحرك". A runtime exception on a page is retried once before Windows OCR is used.
- Speed: model load ≈ 0.4 s (warmed in the background when the diagnostics card or status is requested); ≈ 1–2 s per page.

### 2.2 Windows OCR (backup)

`ocr.ps1` runs Windows.Media.Ocr with the Arabic engine (if installed) and the English engine. It returns ASCII-escaped JSON so Arabic survives the console code page. It is slower (≈ 1–2 s plus PowerShell start) and weaker on digits than RapidOCR.

### 2.3 Host responses

- `POST /ocr` → `{"ok":true,"engine":"rapid"|"win","why":"…","err":"…","langs":[…],"items":[{s,x,y,w,h,l,n,c}]}` or `{"ok":false,"why":"rapid-error+win","err":"<.NET exception text>"}`.
- `POST /ocr-status` (body `reset` = re-check) → `{"rapid":bool,"rapidErr":"…","rapidLast":"<time> <last runtime error>","win":bool}`.

### 2.4 Diagnostics (الحفظ والنسخ → "تشخيص قراءة الرسومات (OCR)")

- Engine status (RapidOCR / Windows OCR ready or not) and the exact start error.
- Last RapidOCR runtime error with date and time.
- Page-by-page history (last 400 pages, store `ocrlog`): time, user, file / page, engine used, reason for fallback, exact error text, duration.
- Filter "الأخطاء فقط", button "إعادة فحص المحرك", "مسح السجل" (Admin only).
- Every error is also written to the activity log as `ocr error`; each batch adds an `ocr engines` summary.
- The order form shows only a short result toast and points here when pages failed.

### 2.5 Batch processing

- One upload can contain many images and PDF pages (tested with 26 pages).
- **Each page is isolated** (`try/catch` per page): a damaged file or a failing page is logged and skipped. It never stops the batch and never carries state into the next page.
- PDF pages with a real text layer (≥ 20 characters) are read from the text layer without OCR.
- "⏹ إيقاف القراءة" stops reading. The form stays usable during reading, and anything typed meanwhile is kept.

---

## 3. Reading rules

### 3.1 Glass sketches (Securit orders upload)

Reference format: a purple header table, then one drawn rectangle per glass piece.

**Header table** (`readHeader`, labels in one row, values under them):

| Label | Field | Rule |
|---|---|---|
| الفرع | branch | informational |
| اسم العميل | client | see §3.3 |
| التاريخ | date | converted to ISO date if it parses |
| نوع الزجاج | glass type | thickness **3–19 mm** + colour, see §3.2 |
| التخليع | fitting | added to notes |
| التخريم | drilling size | added to notes; **never** used as glass type |
| عدد القطع | piece count | checked against the pieces found (mismatch → rows marked, toast) |
| ملحوظة | notes | order notes (only when the notes field is empty) |

The word **أجرة** anywhere on the sheet marks the order as Agra.

**Pieces** (`findRects` + `readPieces`):

1. Rectangles are detected from long horizontal/vertical dark line segments.
   - A rectangle that holds two or more rectangles, or spans more than 80 % of the page, is treated as a page frame and dropped.
   - A panel holding one inner rectangle is kept.
2. A rectangle drawn **inside** a panel is a **window / cut-out (شباك)**. It becomes its own row (see §4.3).
3. Numbers are assigned by **position** (colour is not required):
   - **Width**: a number above or below the rectangle (outside, within ~1.9 text heights), or just inside its top/bottom edge and roughly centred.
   - **Length**: a number beside the left/right edge, inside near the edge or just outside it.
   - Numbers outside every panel go to the nearest panel edge.
   - **Narrow strips** (width < 2.6 × the number's width, or < 22 % of the height): every number inside counts as a length, except one right on the top/bottom edge.
   - **Vertically written numbers** (text running along a vertical arrow, e.g. `64`, `78` inside a transom or a short wide panel) are always lengths, wherever they sit in the panel.
   - Numbers in the middle of a panel are not sizes.
   - Build 45: inside a panel the axis follows the nearest edge — closer to the top/bottom edge (within 1.6 text heights and at most 0.6 × the distance to a side) → width; otherwise the old centred-band rule applies only when the top/bottom edge is not farther than a side.
   - Exception (build 42): a number centred horizontally (30–70 %) within 1.6 text heights of the top or bottom edge is the width, even when the panel is so short that it sits near the middle (e.g. 102 under the hinge marks of a 70-high panel).
   - Hinge circle + offset glued to a size by OCR (`O270`, `o2 70`) is split by `hingeSplit`: the circle and the single offset digit are dropped, the size keeps the right part of the box.
   - Arrow characters stuck to a number by OCR (`64→`, `←207`) are removed before reading.
4. When a piece has several widths or lengths (slanted / trapezoid pieces, a size on both sides), the **largest width and largest length** are used (bounding size).
   - When the sheet writes sizes in **red**, red candidates win on that axis (black hole/hinge offsets such as 101, 172, 138.5 never beat a red 64).
   - Without red (black-and-white sheets), the largest candidate wins; hole, hinge and offset numbers are usually smaller.
5. Excluded from sizes:
   - numbers below 5 (hole diameters like 2.5, 3, 4);
   - numbers pointed at by **"تكاية …"** labels (supports, locks, hinges; zone ≈ 1.5 label widths left, 2.5 right, 6.5 text heights below the label), e.g. 221 / 101;
   - quantity numbers.
   - When an axis has red candidates, only the red ones count for the "more than two candidates" mark (black hinge / hole offsets do not mark the row).
6. **Quantity**: `عدد N` inside a panel (either order, merged or separate tokens), `xN`, `×N`, or `N قطعة`. Default 1. Build 45: an `عدد N` outside every panel (not the header «عدد القطع») goes to the nearest panel within 8 text heights.
7. A size missing on one axis is estimated from the drawn proportions (rounded to 5) and the row is marked.
8. A row is **marked for review** (orange) when:
   - a size is estimated or missing;
   - more than two candidates were found on one axis;
   - the result contradicts the drawing (drawn clearly taller than wide but length < width, or the reverse).
9. Units: when every value is large (> 650) the sheet is taken as millimetres and divided by 10.
   A sketch date is used only when its year is between 2015 and next year (stray numbers like `2.50 / 20` never become a date).
10. Two sizes either side of a panel border read as one token (`217.5217.5`) are split.
11. **Sheets without drawn rectangles** fall back to the table/free-text reader (§3.4).
12. Build 45: rectangles wider than 85 % of the page (banners) and boxes squeezed between two taller panels (hole connector lines) are dropped; the mm rule ignores estimated sizes.
13. Build 45, red-ink pass: `ocrOff` runs a second OCR on a red-only copy of the page (red = R>140, R−G>70, R−B>70) when it has enough red; red words are added where nothing was read, and a red number replaces an overlapping first-pass word that has no digits.
14. Build 49 (layer v51): a red number no longer replaces an overlapping first-pass number with more digits (red "246"+"5" over "246.5"); red-pass words are tagged `rp` and a red «عدد N» digit wins over a first-pass one; a panel with no width read takes a red centred number in its top / bottom third (`p.est`), and a black width loses to a red centred number on the top / bottom edge; «سكرتة» in the words sets `hdr.agra`. Known misses: sizes half-hidden under the header row, big red «أجرة» never read by OCR.
15. Build 51 (layer v53): a number stacked right under / over a «تخريم / خرم» word inside the drawing area is a hole size (header-row words ignored); an inner window whose width token sits above it inside its door hands it to the door when the door has no width; header count label also matches «القط»; when the header count is known and Σqty differs, a 2-digit qty whose first digit makes Σ match is corrected ("43" → 4); a single panel takes an «عدد N» found anywhere outside it. Known misses (40-sheet set): s27 / n13 (sizes under the header), p15 (arched pieces), big red «أجرة» (n17, p14, p19).
16. Build 52 (layer v55b/c): `findRects` also returns a rectangle 5–10 % of the page high when a parallel line runs just outside its top or bottom edge (two glass pieces stacked, e.g. a top window over a door) and it does not overlap a found rectangle; a v47 «gap box» (between two taller panels) is kept as a piece when it has a red number inside and a red number above it (width = above, length = largest inside, flagged); when the header count is known and Σqty is short, a lone red digit 2–9 inside a qty-1 panel becomes its qty only if the sum then equals the header count; a narrow panel (3–20 % of the page wide) with ≥3 short rungs inside is one panel (`ladder`) and its inner boxes are dropped, and its width / length must come from red text (black spacing numbers are cleared and the piece flagged). Known misses (55-sheet set): s27, n13, p15, «أجرة» (n17, p14, p19), q12 (ladder width «20» not read by OCR; its «عدد 2» goes to the neighbour panel).

Field mapping: **length (الطول) = side number**, **width (العرض) = top/bottom number**.

**Side-by-side review and click-to-correct** (Securit order upload):
- Every row read from a sketch keeps its rectangle (`bx`), the number tokens chosen for length / width (`lt`, `wt`) and all candidates (`cl`, `cw`), normalised to the page (0–1). Each page keeps all its number tokens (`pgTok`, session only; not saved in the draft).
- Focusing a row's cell opens the **"المراجعة على الصورة"** panel (bottom-left): the page image, the row's rectangle (gold), the chosen length (green) and width (red), and every number on the page as a clickable box.
- Clicking a number opens **عرض / طول / تجاهل**: set the row's width or length to that number, or ignore it (if it was the chosen value, the next-largest remaining candidate is used; with none, the cell is emptied and marked). Every correction is logged (`sketch correction`).
- ✕ turns the panel off (setting `sbs`), "👁 المراجعة على الصورة" turns it on again. Page images live only for the session (large images are not saved in the draft), so the panel works right after the upload.
- **Window quantity**: a window row is linked to its panel (`rid` / `wof`) and follows the panel's quantity until the window quantity is changed by hand (`wq`).

### 3.2 Glass type

- The thickness is taken from the glass-type cell first. Only **3–19 mm** counts as glass thickness, so a drilling size such as 25 mm is never used.
- A match preceded by تخريم / ثقب / خرم is skipped.
- Inside the glass-type cell a tight `10مم` read as `10 م` is accepted.
- Colour (شفاف, فاميه, رمادي, برونز, …) found right after the thickness and add-ons (خطوط, لوجو, سادة, طباعة) are appended. Example: `10 مم شفاف`.
- Pricing treats `X مم شفاف` and `X مم` as the same glass (clear is the base price), so the fuller type does not drop to the default rate.
- The order's glass type is filled only when the field is empty.

### 3.3 Client name

- Cleaned: digits removed and label words rejected. It needs ≥ 3 letters, fewer than 3 digits in the raw text, and ≤ 50 characters. Values like `118` are never accepted.
- Filled into **العميل** only when it matches a saved client exactly (by normalised name).
- Otherwise it is shown as a hint next to the field ("اسم من الرسمة (اختياري): استخدام «…»"), with up to 3 similar saved clients to pick. The field stays empty until the user chooses.
- When several sketch pages name different clients, a mismatch warning is shown.

### 3.4 Dimension sheets, tables and statements (PDF import / text pages)

Used by "استيراد PDF" (Dimensions list / cutting) and by order pages without drawings:

- Text-layer PDFs are read directly; scanned PDFs (< 30 characters of text) go through OCR (first 6 pages).
- `parseSheet` groups words into lines.
  - A line with at least two of the column keywords for length (طول), width (عرض) and quantity (عدد) is taken as the header. Following rows are read by column position; unknown columns are kept as named extras.
  - Rows without a header use the free-text pattern (e.g. `120 x 80 x 2`).
- **Total rows are never pieces**: a row whose description is "الإجمالي", "إجمالي العدد", "الإجمالي الكلي", "المجموع" or "total" is dropped (statement files keep it only as a check value).
- The unit is guessed per file: > 650 → mm, ≤ 6 → m, otherwise cm. It can be changed on the review page.
- Results open on the **review page** (مراجعة بيانات الملف): include/exclude rows, edit cells, set the unit, then cut directly or send to the Dimensions list. OCR-read rows are marked for checking.
- Build 52 (layer v55): the same import takes **images** (one or several) and PDFs that hold a sketch: each page goes through OCR + `sketchParse` (the order reader); pieces become review rows in cm with the header glass type, flagged when estimated; a page without a drawing is read as a table (`parseSheet`). The client from the header names the list, and on «إرسال إلى قائمة المقاسات» a matching saved client is selected.
- Build 54 (layer v57): an image with a ruled table (`gridOf57`: ≥ 6 evenly spaced lines ≥ 30 % of the width, ≥ 4 vertical lines over half the table) skips the sketch reader. `gridRead57` erases the lines, stacks the row strips (60 px white gap, ×0.7 when the canvas is > 1400 px) and runs one single-pass OCR (`_ocrOff47`, no red pass), maps each word back to its row / column cell, names the header cells loosely (`TBLH57`), then lets the numbers decide: the column set where amount ≈ a × b × qty × price / 10⁴ on most rows becomes length (larger median) / width / qty / price / amount, a column ≈ a × b × qty / 100 is the area; the most textual column is the type, and half-read type cells take the repeated type of their block (blocks end at an empty row). The cells are rebuilt as a text page and go through `parseSheet` (statement box included). Scanned PDFs get the same pass when the normal one finds no sizes. Test: `qa-local/tables/t01_wahsh.jpg` 13/13 rows.
- Build 65 (layer v68): `gridOf57` keeps the table's last line (v57 dropped it, losing the total row), adds a column up to the long lines' end when the table is cut, and finds **small tables** (two long lines + ≥ 5 vertical lines between them, ≥ 18 % of the page high; rows then come from word lines). `gridRead68` (replaces `gridRead57`): blank top / bottom rows re-read from a black-on-white ×2 copy; a column split at an empty stripe used by ≥ 2 rows on both sides; text above the table read once for the client and «مترحل / قديم / رصيد سابق» + number. `tblInterp68`: amount ≈ a × b × qty × price ÷ k for k ∈ {10⁴, 1, 10⁶, 100}, sizes never an all-integer ≤ 5 column, price ≥ 5, ties by an area column, price = header column or the largest of the three; amount / price glued cells split by the known prices, misplaced amounts moved back, lost leading digits restored, missing qty from amount; a row whose only number is the invoice total is dropped; one wrong payment digit fixed from the footer «الواصل» total; carried rows / box → «رصيد سابق (قديم)»; a frame found from vertical lines only must have agreeing numbers. Test set `qa-local/tables/` + `tables.js` (8 images, t01–t08) — all exact.
- Build 66 (layers v69 + v70): v69 (`gridRead69` / `tblInterp69`): a misread «الإجمالي» or an unlabelled last row whose numbers are the column sums is the footer (`foot69`); «قديم / مترحل» rows kept without a type column; every wordless / half-read row, empty type cells and the «الباقي» box re-read in one extra OCR call (×2, black/white); the text above the table is stacked into the first OCR call (client, `stmt.date`, carried box); `snapType69` snaps types to known ones; «اسم العملية» → row note; `dmyIso` understands month-first dates, «27 سبتمبر» and «9-29» (statement year). v70: OCR junk in type cells emptied (`validType70`); a type carries past an empty row only when the table has one type; a single-type table fills all empty types; extra lines without words dropped; «قديم»-like labels (lev ≤ 2) → previous balance; carried box value ≥ 10 and within 25 % of the page width from its label; a stray backspace in the thousands-separator regex of the carried box (v68/v69) fixed. Test set: `qa-local/tables/` t01–t12 (11 images) — all exact.

**Client statements / invoices** (a header that also has money columns). Column names are matched loosely; PDF text quirks such as `اإلجمالي` / `األمتار` are handled.

| Column in the file | Meaning in the app |
|---|---|
| إجمالي الأمتار / الأمتار / المساحة | area (shown re-calculated in m² from the sizes and unit) |
| سعر المتر / السعر | price per m² (editable) |
| الإجمالي / القيمة / المبلغ | line amount (kept from the file; recalculated when the price is edited) |
| ملاحظات / ملحوظة | notes (editable) |
| الواصل / المدفوع | **payment** → statement box, not a table column |
| التاريخ | payment date of that payment |
| الباقي / المتبقي | remaining on the sheet (shown for comparison) |

- Money is read with thousands separators and signs (`1,622` = 1622, `-12,898` = −12898).
- **Unit from the money**: amount ≈ price × area × qty, so the sheet's unit is inferred (mm / cm / **dm** / m). Example: `21 × 7.8` with 990/m² and 1,622 → decimetres (1.64 m²). The review page offers a `dm` unit.
- Mirrored glass types from PDFs are fixed (`ممشفاف10` → `10 مم شفاف`).
- Rows **without sizes** but with a description and an amount / price / qty are **extra lines** (e.g. حفر, مفصلة منطبق, عود بو أسود). A line named قديم / رصيد سابق is the **previous balance**.
- Review table column order: type · length · width · qty · **إجمالي الأمتار · سعر المتر · الإجمالي · ملاحظات** (no الباقي / payment-date columns).
- Under the table, the **statement box** shows the extra lines (include/exclude, edit qty / price / amount / notes), the payments (الواصل with dates), and the totals: glass total, extras total, previous balance, total paid, **remaining (calculated)**, and the sheet's own الباقي.
- PDF / print of the review page uses the same columns and adds the statement box.
- "إرسال إلى قائمة المقاسات" sends the glass rows with their **price per m²**.
- **"ترحيل لحساب العميل"** (in the statement box): pick a saved client (or a new one, with similar-name check) and the whole statement is posted to the client account in one step:
  - one line for the glass (`stmt`, total of the included rows, with the sizes / prices as items),
  - one line per included extra line (`extra`) and the previous balance (`old`, "رصيد سابق (قديم)"),
  - every الواصل as a client payment dated from the sheet (today when the sheet has no date), also listed in المديونيات (`colls`).
  - Posting again updates the same lines and payments (shared reference), so nothing is doubled; lines removed from the statement are removed again. Posting is refused when the client invoice holding these lines is already closed.

---

## 4. Order entry and billing (أوامر السيكوريت)

### 4.1 Order form

- Header: private order number (whole numbers 0–7000, cycling, no duplicates in a cycle; "use next number" button), client, date, default glass type (quick buttons خطوط / لوجو / سادة / طباعة), Agra, notes, special m² price for this invoice.
- Items table: glass type (optional per row), length, width, quantity, unit (m² / linear m / piece), price. The window badge "🪟 شباك" marks cut-out rows.
- **Keyboard flow**: Enter moves to the next cell; Enter on the last cell of a filled row adds a new row and focuses it.
- Waterjet (linear metres) and openings (per opening) tables; shop extras (client only).
- Upload box: click or drag images / PDFs (many at once, reorder in the picker); thumbnails with full-screen zoom viewer; a ✕ per page removes it (with or without its rows).
- Draft auto-saved per user (`odraft`). "جديد" at the **top of the order form** (and the header "جديد / إعادة ضبط") clears the order form like the bottom "جديد" (asks first when something is entered; saved orders are untouched).
- Removing an uploaded page image never changes the header fields (client, date, default glass type, notes, Agra, special price, order number).

### 4.2 Billing

For each item (`itemCalc`):

- area = length × width / 10 000 (m²); measure = area × qty (m²), length × qty (linear m) or qty (pieces);
- rate = row price, else the invoice's special rate, else the client price table for the row/order glass type (`cGlass`: base glass price + add-on price, e.g. 10 مم 1100 + خطوط 200 = 1300);
- unit `m` (م طولي, build 43) = perimeter: (length × 2 + width × 2) / 100 × qty;
- amount = measure × rate; shop extras are added per unit for the client only.

Order total = glass + extras + waterjet + openings.

- The **factory side** always uses the base glass price (factory prices page), never shop extras.
- Agra orders: client price for the client, Agra cost for the factory.
- Saving an order posts to the client account, the factory account and the factory pending balance.

### 4.3 Window cut-outs in billing

A window (inner rectangle) found on a sketch becomes its own row:

- with its own width × length;
- with the **same quantity as its panel**;
- with the order's glass type (same rate);
- marked "🪟 شباك".

It is counted in pieces, area and the customer total. Example: a sheet marked "8 + 2 شباك" gives 8 panel rows + 2 window rows = 10 pieces.

### 4.4 Client payments and the 1 % Vodafone Cash fee

- Client page → account → "إضافة واصل": amount + payment method. With **فودافون كاش** (shop account or other) a **"رسوم تحويل 1%"** box appears (off by default).
- With the box ticked, the amount typed (e.g. 1,500) is what Receivables (المديونيات / `colls`) records, and the client is credited **amount − 1 %** (1,485) in الواصل. The payment keeps `gross` and `fee`, and a live line shows "الواصل في الحساب: 1,485".
- The Receivables page payment form is unchanged (no fee option there).
- In the shop wallet (فودافون كاش حساب المحل) **edit mode**, a received payment's **amount** and its 1 % fee can be edited; the change follows into the client account payment (net = amount − fee) and the Excel statement.
- Money forms show "أدخل المبلغ (الدفعة)" when the amount is missing. The wallet's add-expense form has no 1 % box (fees are set per payment, or in edit mode).

### 4.5 Excel account statements (auto-updated)

- Every saved change to a client account (`saveClientFile`) or to the factory account (`facacc`, `facpr`, `facpay`, `faccarry`) schedules an Excel export (≈ 2 s debounce):
  - client: `<client-invoices folder>\<client>\كشف حساب <client>.xlsx` — invoices with carried balance, lines, payments (with fee notes), discount, running balance and totals;
  - factory: `<backups folder>\حساب المصنع\حساب المصنع.xlsx` — one sheet per month: carried amount, rows (date, name, type, pieces, m², price, total, notes), month total, paid, remaining, and the month's payments.
- The page builds a real `.xlsx` (Office Open XML, right-to-left sheets, store-only zip with CRC-32); the host route `POST /file-save?k=ar|bk&r=<root>&d=<folder>&f=<file.xlsx>` writes it (temp file + replace). Only `.xlsx` names are accepted; folder and file names are sanitised.
- If the file is open in Excel it cannot be replaced: the app shows "ملف Excel مفتوح…" (at most every 10 min), logs `excel locked`, and retries every minute (up to 10 times).
- الحفظ والنسخ → "ملفات الإكسل (كشوف الحساب)": last update time and "تحديث كل الملفات الآن" (rebuilds every client and the factory workbook).

### 4.6 Correction examples (opt-in)

- الحفظ والنسخ → diagnostics card → **"حفظ التصحيحات كأمثلة اختبار"** (off by default, per PC).
- When on, correcting a sketch row (manual edit of length / width / qty, or click-to-correct) saves, after 2.5 s, the page image and the expected rows to `<backups folder>\أمثلة القراءة\<yyyymmdd-hhmmss>-<page>\` (`page.jpg`, `expected.json` with file name, time, user and rows: w, l, q, window, fixed). The files stay on that PC (never uploaded); they are meant for testing reader changes on real cases.

### 4.7 Clients, invoices and monthly closing

- Client account: total, received, shop-owner discount, remaining.
- Closing an invoice locks it; the remainder rolls over as the opening balance of the next invoice; a PDF is archived under the client's folder.
- Build 50 (layer v52): an order on a closed invoice is editable (`ordLockedOf` returns false). `postClientLine` updates the line inside the closed invoice and adds the difference to that invoice's `carry` and to every later invoice's `open` (and `carry` when closed); audit "closed invoice edit". Archived invoice PDFs are not regenerated (the monthly archive makes fresh ones). Moving such an order to archive / other clients is still blocked.
- Client page shows the last 2 closed invoices (`lastInvHTML`); the open-sheets table only when open sheets exist.
- Build 51 (layer v54): saving an existing order with a different client removes its line from the old client's open invoices (audit "order client change"); refused (`oClMoveLocked`) when the line is on a closed invoice of the old client. Found by the full-app QA suite (`qa-localppqa.js`, 232 checks: pages × roles, orders / accounts / factory money paths, receiving, labels, users, warehouse, optimiser).
- **Monthly closing**: on a new month every client's invoice closes automatically and only the remaining balance opens the new month (balance-only rollover).
- Build 57 (layer v60): `maintenance()` makes one full backup per day on the first login of the day (`bk.day`, any role; host names it `yyyyMMdd-HHmmss` and keeps the last 30) and never calls `maint` (no WebView2 cache / temp cleanup; OCR temp images are already deleted after each page). Wallet «+1% للمحفظة» (`vf_shop` only): the client payment is the typed amount; an extra `colls` line `{cid:"",p1:true,p1Of,p1Ts,amt: amount÷0.99 − amount}` adds the difference to the wallet / payment-method totals only. Factory table footer: money cell = `facMonth(ym).rem` (all types), «منها أوامر الشهر» row below.
- Build 58 (layer v61): wallet edit mode shows a green «+1%» box on every client payment row (not on `p1` lines): ticking adds the `p1` line for that payment (`p1Ts` = payment `ts`), unticking deletes it (audit «wallet +1% removed»); an amount edited in edit mode re-computes its `p1` line after 0.9 s. The orange edit hint is removed.
- Build 59 (layer v62): `vfFee(x)` returns 0 for client collections (objects with `cid`), so a payment with «رسوم تحويل 1%» enters the wallet in full while the client is credited amount − 1%; wallet expenses keep their fee. The green «+1%» boxes on the client page / Receivables forms are hidden (only wallet edit mode has it); the red fee box is removed from client rows in wallet edit mode. Labels `rowTxt` / `manExt` = «بيان».
- Build 60 (layer v63): wallet edit mode red «−1%» per client payment adds a wallet expense `{m1Ts: payment ts, amt: 1%}` (client untouched; green and red replace each other; amount edits re-compute it). Wallet carry: `vfcarry[ym]` typed in edit mode (any role with Receivables); the open amount, running balances and wallet total are shifted by `typed − automatic` of the latest typed month ≤ the shown month (`vcDelta`), flagged «يدوي» with the automatic value, confirm when different, audit «wallet carry», «رجوع للحساب التلقائي».
- Build 61 (layer v64): `rcOut(p,pdf)` prints a receipt (number `yyyymmdd-HHMMSS` from the payment time, client, amount, gross / 1% fee, method, current open-invoice balance, received by, signatures); client page card «إيصالات الدفع» lists the client's payments from all invoices; Receivables movements rows get a receipt button (row matched by time + client). `ordPrintObj(o,pdf)` renders any order (also an unsaved form, through a temporary `sord` entry) with `oViewHTML` and prints / PDFs it; buttons on the order form and on each orders-list row.
- Build 62 (layer v65): the host deletes `webview-data` (the WebView2 profile, so `localStorage`) at every start; the app look is therefore also saved as `uiskin` `{v}` in the app data and applied at load. `sheetSvg` adds a label to every leftover that the old rule skipped: font = the larger of the across / along (rotated −90°) fit, min 0.3 × base, `direction="ltr"`.
- Build 63 (layer v66): `renderRev` / `renderDim` mark their tables `editg`; CSS gives those inputs a border, light background and focus ring in both looks, plus the hint «اضغط على أي خانة في الجدول لتعديلها».
- Build 64 (layer v67): `stBoxHTML` payments section replaced by an editable table (`data-stp`, fields `date` dd/mm/yyyy, `amt`, `of`), delete (`stpdel`) and add (`stpadd`); each change re-renders the review page (totals follow) and is audited («review payment edit / delete»).
- Monthly archive (first Admin/Manager login of a month): full backup + PDFs (factory account, receivables, orders, closed invoices) in `<backups>\<yyyy-mm …>\`.
- Data clean-up (Admin, password): chosen closed month, backup + PDFs first, balances unchanged (history becomes one "رصيد مُرحّل" line).

### 4.8 Order categories: shop / archive / other clients (build 27)

- Order form bar above the upload box (new orders only): `ordF.cat` = `""` shop (default) · `"arch"` archive · `"oth"` other client with `ordF.grp` = `ma` (عملاء محمد احمد) / `mn` (عملاء محمد نبيل) / `sb` (عملاء صابر, build 40) / `ot` (عملاء أخرى).
- **Archive**: `ordSave` → `archSave` writes the order to store **`sarch`** only (no number needed, no client line, no factory rows). Clients page → 🗄 الأرشيف: تعديل (loads it into the form with `archId`; saving as archive updates it), تنفيذ (choose shop / other → number from `nextOrdNo()` if empty → normal save; entry removed from `sarch` on success), حذف (password-free, logged).
- **Other client**: saved to `sorders` with `cat:"oth"`; `postFactory` runs as usual, `postClientLine` / `pickClient` are bypassed (flag `OTH27`), so no client account line and nothing in Receivables (`cidx`). Clients page → 👥 عملاء أخرى lists them per group. Shop client order lists hide `cat:"oth"` orders.
- **Moves** (`ordMove(id,to)`): shop → oth (client line removed, factory kept) · shop/oth → arch (client line and factory rows removed; `frecv` removed only when nothing was received, otherwise kept and the question shows the count; record copied to `sarch`) · oth → shop (client line posted via `pickClient`) · oth → oth (change group). Refused when the client invoice holding the line is closed. All logged (`order move`).
- Build 28: a successful save clears the form (`ordLast` bar: open / labels); "جديد" on the orders page clears without a dialog (`ordClear`).
- Build 29 text rows: "+ إضافة صف" asks sizes / text. A text item (`txt:true`, `desc`, `q`, `pr`) counts as qty × amount in `ex` (shop extras), never in pieces, area or factory rows. On save they move to `o.tx` = [{d,q,pr}] (added to `ordTot`); `txIn()` puts them back into `items` when the form renders. Client account manual text line has a qty box (`mn_q2`).
- Build 30 numbers: a new non-archive form gets `no` automatically (`noAuto`, cleared when typed). `nextNo2()` = first number in `ctr.free` not taken in its cycle, else highest number of the current cycle + 1. `ordMove(...,"arch")` adds the number to `ctr.free`; saving a new order removes it. If an auto number was taken meanwhile, save picks the next one silently.
- A saved order's category changes only through the move buttons (shown in the order form and the client's order list).


- Build 52 (layer v55): an other-client order can be marked «من جوا المحل» (`o.nofac`, checkbox in the category bar, also on a saved order). `facRowsOf` returns nothing for it, so saving removes its factory rows; `drawFrcRem` (factory receiving remaining) skips it. Unticking and saving posts it to the factory again; moving it to the shop clears the flag and posts it. Audit «order inside (no factory)» / «order to factory».

---

### 4.9 Several factories (build 67, layer v71)
- Store `facs` = `{seq, list:[{id:"f1"…,name,off}]}`; missing store = one factory `f1` named `L.ar.lbFac`. Add / rename / stop: Manager + Admin (`canPrice()`); delete only when no `facacc` / `facpay` / `sorders` row uses it; a new factory's prices = copy of f1's.
- Orders: `o.kind` = `"sec"|"raw"` (mandatory) and `o.fid` (mandatory for sec; not for an other-client «من جوا» order). `normOrd` makes saved pre-v71 orders sec / f1. Raw orders: `facRowsOf` → `[]`, not in receiving (scan refused), label line «خام». Archive saves need neither; executing an archived order needs both. A stopped factory is not offered on new orders but stays on its own orders.
- `facacc` / `facpay` rows carry `fid` (missing = f1). On the factory page only (`mode==="fac"`), `dbGet` / `rmw` / `dbSet` see the selected factory (`FAC71.cur`, `"*"` = all) and merge writes back; everywhere else they see every row. `faccarry` and `fprice` are per factory: f1 keeps the old keys, others `faccarry@fN` / `fprice@fN`. Frozen row prices (`facpr`) use the row's own factory prices (`FAC71.prices`).
- Factory page: selector + «كل المصانع» summary (`#facAllT`, one row per factory, total row). Prices tab: one factory only.
- Receiving: cards per factory (day and remaining), factory badge per row.
- Excel: one workbook per factory (`حساب المصنع.xlsx` while f1 keeps its default name, else `حساب المصنع - <name>.xlsx`). Monthly archive / clean-up PDFs: one per factory. Clean-up writes one carried row per factory.
- Tests: `qa-local\mfacqa.js` (`MFQ.run(["registry","store","order","page","recv","side"])`, `load` alone).

 - Cutting page card `#cut71` (layer v71 part 7): «أجرة» (kind sec, `agra:true`, factory mandatory) or «خام» (kind raw); rows = `st.panels` with a tick each; number = `ordNo`, client = `jobName`, type = `gType`. Saves through `ordSave` (client line; factory rows for أجرة), keeps the user's order draft, marks the layout (`res.sec71` / hist entry `sec71`, valid only while the number is unchanged).

### 4.11 Glass cutting page look (build 67, layer v73; no v72 in this app)
- Screen only (never `sheetSvg(..,exp=true)` used by PNG / PDF; print hides it): `sheetSvg` wrapper tags each `g.pn` with `data-pid` (= panel row, `st.panels[pid-1]`) + `data-k` (index in `placed`), adds saw lines `line.g73c` (unique inner piece edges, ≤ 160 pieces per sheet), a glass gradient and a shine sweep, classes `g73r` / `g73re` on offcut / returned-offcut rects.
- `renderOut` wrapper `g73Mount`: hero card `#g73h` (ring = Σ piece area ÷ Σ sheet area, sheets, pieces, waste, returned offcuts, thumbnails `.g73t` → scroll + flash), legend chips get `data-pid`, button `g73replay`. Hover → `.g73hl` on every copy + `#g73tip`.
- Animation clock `G73` {res, t0, ss[sheet]}: a new `st.res` starts it; a redraw of the same result seeks every animation to the elapsed time (`getAnimations().currentTime`), after 4.5 s it is drawn still (`.g73x`); a sheet starts when it scrolls into view (IntersectionObserver, `.g73w` = paused).
- index.html kills every animation (`body *{animation:none!important;transition:none!important}`, speed). `g73Boost` re-adds only the animation / transition declarations of this layer's rules under `html:not(#z73a):not(#z73b):not(#z73c)` with `!important`; inline delays carry `!important`. Reduced motion → none.
- Tests: `qa-local\g73qa.js` (`G73Q.run()`: drawings, hero, hover, redraw / replay, real computed animations, roles, 25 random jobs, 250-piece redraw time).

### 4.12 Print / PDF orientation (layer v74)
- Every A4 document sets `#pgcss` = `@page{size:A4 portrait|landscape}`; a page that sets its size locks the print dialog's layout, and the PDF / default-printer paths took the program's fixed choice. v74 wraps `window.print` (outside v37's default-printer wrapper, so `dprint|…` carries the choice) and `chrome.webview.postMessage` for `pdf|portrait|…` / `pdf|landscape|…`: `oriAsk74(suggestion)` shows `#ori74` (suggestion focused; Enter / click = choose, arrows / Tab = switch, Esc / outside = cancel; other keys blocked while open), then `#pgcss` (and `--pmh` for cut layouts) is set to the choice and the document is printed / sent. Print: the `pa` class is put back for the print and removed again if the caller had already ended the document.
- Not asked: labels (`lbp`, own size), `pdf|size:…`, `pdfarch|…` (month archive), `pdfsave|…`. Setting `settings.oriMode` (`ask` default / `auto`, per PC) on the Storage page under the printers (`#oriMode`).
- Tests: `qa-local\cmdqa.js` (`CMDQ.run(["ori"])` 26 checks; `crawl` = every command on every page for every role, prints checked for orientation and content).
### 4.13 Accountant permissions (layer v75)
- Page `prm` («🔐 صلاحيات المحاسب», Manager + Admin, before `adm`). Shared key `perms75` = `{pg:{page:0}, a:{group:0}, price:0|1}`; only switched-off items are stored, so an empty / missing / broken value = everything as before. Saved with `rmw` (X-Rev), every change `audit("accountant permissions", "<item>: allowed → blocked")`.
- Pages: `PG75` = the Accountant's pages when v75 loads; `RT.accountant` is rebuilt in place at login (`startSession` wrapper loads `perms75` first) and on page changes (`go` wrapper, at most every 4 s). At least one page always stays. `setMode` / `go` refuse a closed page; a session that starts on one moves to the first open page.
- Commands: `G75` groups of `ACT` names (`print` = every ACT whose name has print/pdf, + `png`). For an Accountant a blocked group is hidden by CSS (`#perm75css`), refused at `ACT[k]` (wrapped), refused by a capture-phase click listener, and `window.print` is refused. Carried balance boxes `#fcarry` / `#vcarry` become read-only.
- Prices: `canPrice` is a `const` arrow, so its one line was changed in the base: `me.role!=="accountant"||window.PERM75.cur.price`. `isMgr()` is unchanged (prices on ≠ manager rights).
- Tests: `qa-local\prmqa.js` (`PRMQ.run()` 37 checks; `PRMQ.run(["crawl"])` = every command as a restricted Accountant: no JS error, no blocked command reachable).

### 4.14 Per-page accountant permissions (layer v77, build 70)
- `perms75` gains `p:{page:{kind:0|1}}`; kinds = `open`(stored in `pg`) `money add edit del pay print excel` + specials `SP77` (fac `facpr`, cl/rcv `close`, stg `bk` `arch`). `CELLS77` lists which kinds each page has (others = no switch = allowed).
- `PERM75.norm` wrapped: keeps `p`, moves old v75 `a` groups into every page row (`carry`→edit, `close`→close+arch, `backup`→bk) and empties `a`, so v75's own checks go quiet.
- `KM77` = command → kind; `blk77(k)` decides by the current `mode` (bk/arch always by `stg`, price-list commands need money + fac `facpr`). Refused in ACT, on click (capture), on the custody-book Enter paths, carry boxes, `window.print` and `chrome.webview.postMessage("pdf|…")`; `css77()` hides them.
- Money: build.py patches `canPrice()` to `PERM77.money(mode)` (default: legacy `price`, but `fac`/`rcv` on). Pages with a money cell also get `mask77` (MutationObserver on body → `#pageView` + `#printArea`): table columns whose header matches `MRX77` and numbers next to the currency become «••••»; filled inputs there become read-only password boxes.
- `renderPrm75` replaced by the table (`data-p77` / `data-p77all`, capture change listener, `rmw`, `audit`); `ACT.p77open` = everything on. QA: `qa-local/prm77qa.js` (`P77Q.run()`, runs instead of `PRMQ` main).
- Restart: `RS77` — the Manager's app restarts (`restart77` → host «restart», drafts flushed) when he leaves `prm` after a change or presses «p77rs»; Accountant PCs compare the stored permissions with the ones they logged in with every 15 s and on every page change and restart when they differ. QA sets `window.RS77_OFF`.

### 4.15 Save queue per key (layer v78)
- `rmw` wrapped: calls for the same key on the same PC run one after another (found by `qa-local/stressqa.js`: 30 parallel locked writes kept 1). X-Rev between PCs unchanged.

### 4.16 Labels fit (layer v80)
- `renderLbl` wrapped: after drawing, each label whose `.lbx` overflows gets `zoom` on `.ltb` (step 0.05, min 0.5); the value is kept on the label item (`_z79`) and `labHTML` adds it, so print / PDF match the screen.

### 4.17 Formal Arabic wording (build step)
- `_dev/fusha.py` (in E:\projects\Mohdaly-Aluminum) holds colloquial → formal pairs; `build.py`, `glass/build_glass.py` and `glass/apply_orig.py` apply them to the built app.js, `fusha_static.py` to index.html / license.html. Add new pairs there, never edit app.js by hand. Only on-screen text — never data values.

### 4.18 View-only manager (layer v81g, build 73)
- Source: `E:\projects\Mohdaly-Aluminum\_dev\glass\v81g.js`, added by `glass/build_glass.py --apply` after v80 (with the `roleName` base line: `viewer` → `rView`). Never edit app.js by hand.
- Role `viewer`: `RT.viewer` = `RT.manager` without `prm` / `adm`; `isMgr()` is true for him (manager views, bell, banners), `canPrice()` true.
- `perms81` = `{pg:{page:0}, p:{page:{kind:0|1}}}`, only changes from the default are stored; default (`DEF81`): open / print / excel on, add / edit / del / pay and specials (fac `facpr`, cl / rcv `close`, stg `bk` `arch`) off. Columns per page = `cells77(m)` without money (`CELLS81` for rep / aud / ntf).
- Refused three ways: `css81` hides `[data-act]` of blocked `KM77` commands; `ACT` + capture click refuse them (`blk81`, same kind rules as `blk77`); `store.set` / `rmw` refuse any key except `FREE81` (audit, settings, bk, notif, logs, uiskin) and his own `u_<id>_*` keys when the current page has no write kind allowed (`wr81`); `conflict()` stays quiet after a refusal.
- Page «الصلاحيات» (`tPrm` renamed): `renderPrm75` wrapped, switch `.p81sw` (`p81acc` / `p81vw`); viewer table `render81` (`data-v81` / `data-v81all`, `rmw("perms81")`, audit «view-only permissions»), `p81open`, `p81reset`. Viewer PCs reload `perms81` on page change (every 4 s at most) and every 15 s; no restart.
- QA: `qa-local/vw81qa.js` (`VWQ.run()`, 110 checks: every page, every write command, direct saves, data unchanged, permissions page, a closed page).

### 4.19 Permissions on every page (layer v82g, build 74)
- Source `E:\projects\Mohdaly-Aluminum\_dev\glass\v82g.js` (after v81g; aluminum copies add `glass/v82a.js`: alc edit + Excel, alw Excel). Built into every copy: shop (`build_glass.py`), NoOCR / Pro / Lite (`apply_orig.py`, which now also adds v77 + v81g), aluminum (`build.py`), SQL (`_dev/patch_js.py` puts SQL1 **before** v81g).
- `CELLS77` widened (q / c edit del excel, c special `post` = `cutconv`, inv edit, ord edit, cl pay, frc add edit del print excel — no money, rcv add, acr edit, Excel on every page with a table). `KM77` += cutconv post, frctog edit, frcnext add, frcdel82 del, frcpr82 / frcpdf82 print, rcvman82 add, pgxl excel.
- Defaults: things that already worked stay allowed; `NEW82` (Excel on every page except stg / ohd, frc del, frc print) are closed for the Accountant and stored as `1` when opened (`set77` / `PERM75.norm` wrapped). Viewer defaults unchanged (`VWD82` empty: opening a page for him also opens saves from it).
- Non-command edits are checked too: cutting rows (`#sheetRows` / `#panelRows`: typing in a filled row = edit, in an empty one = add, `[data-del]` = del), stock grid `[data-g=inv]` = edit, `osave` on an opened order (`ordF.id`) = edit (button hidden).
- New: ✕ on the received list (`frcDel82`, audit «recv remove»), print / PDF of it (`docOf("frc82")`), card «➕ مديونية يدوية» on receivables (`postClientLine` ext line, audit «manual debt»), «📊 Excel» (`pgXl82`: visible tables of the page → `xlsxBlob` → `xlSave(…,"bk",backupDir,"Excel",…)`, audit «excel export»).
- Several factories: key `fac` = main factory (`f1`), others `fac~<id>` in `pg` / `p` of perms75 and perms81 (explicit 0 / 1; unset = like `fac`). Runtime checks with no explicit store map `fac` to the current factory (`FAC71.cur`; «*» = all must allow). `fx82rows` clones the factory row per factory in both tables; `fsel82` removes closed factories (and «*») from the picker.
- QA: `qa-local/perm82qa.js` (`P82.run()`, 52 checks); `prm77qa.js` updated for the new defaults.

### 4.20 Close confirmation (layer v83c + Host.cs, build 75)
- `Host.cs OnClosing`: when `e.CloseReason == UserClosing` (✕, Alt+F4, taskbar close) and not `RestartRequested` / already confirmed, it cancels and calls `AskClose()`: `ExecuteScriptAsync("window.askClose83?(window.askClose83(),'1'):'0'")`. `"1"` = the app shows its own box and answers with the web message `close-yes` / `close-no`; otherwise (page without the layer, e.g. the Pro / Lite activation page) `NativeAsk()` shows a Windows Yes / No box (default No, RTL). A second ✕ after 3 s with no answer from a frozen page also opens `NativeAsk()`. Windows shutdown, Task Manager, raw `WM_CLOSE` and the self-restart keep closing without a question; `closeOk` / flush path unchanged.
- `glass/v83c.js` (all copies, after v82g / v82a): `askClose83()` reuses `askConfirm` (`#dlg`), relabels «رجوع» and focuses it (Enter / Esc = stay); `cq83` prevents a second box.
- Host.cs patch is the same in all 11 copies (`E:\projects\Mohdaly-Aluminum\_dev\glass\host83.py <Host.cs...>`; the pre-change files are in `_dev\glass\host-pre83`); each `host/net10` republished, C# 5 build checked.

### 4.21 Accessories: equal items are one row (layer v84g, build 76)
- `glass/v84g.js` (all copies, after v83c): `accAdd` looks for a row with the same `key86` (description + brand + color, normalized) and the same or a missing price, raises its quantity (audit «acc add») and shows the new quantity; otherwise it adds a row as before.
- `join86()` (Manager / Admin, on opening `acm`): joins equal rows entered before; a row joins only when purchase price and selling price (`accsell`) are equal or missing. Moves `prices.acc`, `accsell` and `acclog.item` to the kept row, audit «acc join».
- QA: `qa-local/accqa.js` (`ACQ.run()`, 14 checks).

### 4.90 Labels = preview, printing = confirm; smallest usable size (layer `v98g` + `v97g`)
- `ACT.lblopen` opens the labels at once from `st.res` (waits for a running calculation, recalculates when the sizes changed). `pointerdown/up` repeats a press lost by a redraw of the button.
- `lblPrint` / `lblPdf` are wrapped: the first one runs `CF98.*` (`cut` glass) and prints only when it succeeded. One confirmation per layout (`done98`, `key98`); `nextOrder` calls in flight are shared.
- One limit: `core.retMin` x `core.retLong` (cm, short x long side, default 60 x 60). `okRem98(x)` is the only test for «صالحة»: drawing, list, `commitCut` candidates and `remRet`. Inputs `#mnL98` / `#mnW98`, Manager and Admin only, audited.
- `store.get` waits for a running write of the same file, and a write carries the `X-Rev` of the read it was made from; `saveClientFile` is queued per client; `fit79` measures each label layout once.
- QA: `qa-local/alv98.js` (`V98.run()`), `qa-local/sv98.js` (`SV98.run()`: two PCs saving at the same moment + 2,000 labels).
### 4.91 Order pictures on disk (layer `v99g` + Host.cs, build 78)
- `IM99` writes each page picture with `POST file-save` (`n=1`: never overwrites) to `<client>/<client> - <invoice start>/<order no>.jpg`; order field `imf={d,o,p:[{id,f}]}`, invoice field `fd` = folder. Failed pictures are retried every 30 s. `file-load` (jpg only) and `file-move` (inside the invoices folder, never overwrites or deletes) are the other two host calls.
- Saving, changing the number or the client, moving and deleting an order move its pictures. Closing moves the folder to `الفواتير المنتهية` and puts the PDF in it (`settle99` does it after login for month-closed invoices). Other folders: `أوامر بدون فاتورة`, `صور محذوفة`.
- `invDir99(A,v,name)` gives a folder name not used by another invoice nor by a removed one (`A.rmd`).
- QA: `qa-local/im99qa.js` (`IM99Q.run()`, mock host started with `-Files <folder>`).

### 4.92 Removing invoices (layer `v100g`, build 78)
- `rmInfo100` (what the invoice touches) → `rmAsk100` (window) → `rmRun100(I,{acct,pays,refs})`. Order of work: folder to its final place, PDF (+ factory / wallet PDF, + raw `.json`), client file (refused when the invoice changed since the window opened), orders and factory, wallet, audit.
- `acct:0` = records only: the invoice leaves `A.invs`; an open one is closed first. `acct:1` = cancelled: the difference goes through `open` / `carry` of the later invoices; payments stay as client credit unless `pays:1`, which also removes the `colls` row with its ±1 % lines.
- `A.gone=[{no,mo,open,m:{ym:amt},recv,disc}]`: totals of removed invoices. The `updCidx` wrapper adds them, so old months of Receivables stay right. `A.lastNo` keeps the numbering, `A.rmd` the folder names used.
- Orders: factory rows removed only for `refs`. Received or factory-free orders leave `sorders` (their `cy` is written first); not received yet → stay with `setl` (receiving only, locked); cancelled but kept at the factory → `cat:"oth"`, `cxl`.
- `rmOldRun100(list)` = bulk, records only. `ordDelete` is rewritten: factory question, PDF first, received orders allowed. Permission key `invrm` (pages `cl`), checked by `canRm100()` inside the action too.
- QA: `qa-local/rm100qa.js` (`RM100Q.run()`, `.ui()`, `.perms()`, `.rand(n,seed)` = random work against a separate ledger).

### 4.93 Several invoices, all orders leave, permission tabs (layer `v101g`, build 79)
- `rmOrders100` wrapper: every order of a removed invoice leaves `sorders` / `frecv`; factory rows leave only for the ticked orders, the others get `ono` / `ocl` (order number, client). Build-78 `setl` orders leave after a Manager / Admin login (`setl101`).
- `rmMany101(cid)`: list → one `rmAsk100` window for all (`I.multi`, effects per invoice) → `rmRun100` per invoice, newest first, each read again before it runs.
- `closeMany101()`: open invoices with entries of all clients, ticked ones closed like `acClose` (`close101`), `archiveInvoice` awaited one by one. Right = «close» (`KM77.clmulti`).
- Permissions as v85 of the aluminum copies: `perms75.x85={pg:{acm:1},tb:{page:{tab:0}}}`; `OPT85=["acm"]`; `TB85` = ord / cl (`cltab`) / frc / fac / rcv; one tab must stay open. QA: `rm100qa.js` `RM100Q.v101()`.
### 4.94 PDFs one at a time (layer `v102g`, build 80; all copies)
- `archPdf` keeps one waiting answer (`archWait`). A second call while one waits replaced it, so the first never returned and the month archive kept `archBusy` (removals: «busy») until restart. The wrapper queues every call. The other copies get `v99g`…`v102g` through `_dev/glass/port101.py` (pictures off in NoOCR / Lite, part 4 of `v101g` left out in the aluminum copies).

### 4.95 Screen zoom + one-file Setup (layer `v103g`, `host103.py`, `_dev/installer`; all copies, 2026-12-23)
- **Zoom:** the page posts `zoom|in`, `zoom|out`, `zoom|0`, `zoom|?`; `ZoomTo` in Host.cs sets `web.ZoomFactor` (steps 50-200 %), keeps it in `zoom.txt` in the data folder (per PC) and answers `zoom|<percent>`. `IsZoomControlEnabled` stays off: the page handles Ctrl + wheel itself, so the drawing viewer keeps its own wheel zoom. PDFs were compared at 50 / 100 / 175 %: identical except the time printed on them. Label text fitting (`fit79`) may choose one step smaller (0.95) below 100 %.
- **Setup:** `python E:\projects\Mohdaly-Aluminum\_dev\installer\build_setup.py [shop]` (after `dotnet publish` and the README edit) makes `E:\projects\Mohdaly-Installers\Mohdaly-for-Glass-Setup.exe`. Inside: host\net10, app.dat, .NET 10 Desktop Runtime, the reader files (SHA-256 pinned) and the VC++ DLLs next to onnxruntime.dll. It unpacks into `_new` first, asks the running program to save and close (WM_QUERYENDSESSION; stopped only after 10 s), then swaps the files. `installed.txt` lists the program files; Uninstall.exe removes only those. WebView2 Runtime is downloaded from Microsoft only where it is missing.
- **Test:** `X-Setup.exe /test DIR` installs into DIR only (no registry, no real shortcuts). setup.ps1 is unchanged and stays as the fallback; the exe is not on GitHub (`*.exe` is ignored there).

## 5. UI and workflow features

| Area | Highlights |
|---|---|
| Login | Dark olive/brown/gold card, logo, language button in the card; 5 failed attempts → 30 s lock. The last user name (build 34, always; build 33 had a checkbox) is saved in the per-PC `settings` store (`ruser`), fills it and focuses the password; the password is never stored. |
| PDF export | Message `pdf\|<orient or size:WxH>\|<kind>\|<folder>\|<name>` → host `ExportPdf` writes `<folder>\<name> yyyy-MM-dd HHmm.pdf` (never overwrites: `-2`, `-3`…) with no dialog; folder = `core.pdfDir`, else Documents\Mohdaly PDF. Replies `pdf-ok` then `pdfpath\|<path>` (toast). `<name>` is added in JS (v31) from the label title or the print header `#printArea .ph .pc span`. |
| Default printers | Storage page card (build 36): `settings.lblPrinter` (labels, host `lprint`) and `settings.docPrinter` (all other prints). `window.print()` is wrapped: with a doc printer set and `body.pa` active (not `lbp`), it posts `dprint\|<printer>\|<portrait/landscape from #pgcss>`; host `PrintDoc` → `PrintAsync`; the print area is held until `dprint-ok/fail`. |
| Last page / restart | Build 41: `settings.lastPage[username]` = {m, os (orders sub-page), ct/cg/cc (clients tab, group, client)}, saved (debounced, only when changed) on page changes and restored after login (not for labels / review / notifications). Restart: page posts `restart` (graceful: normal close path with flush, then `Main` releases the mutex and starts `--restart`) or `restart-force` (start `--restart`, `Environment.Exit`). Title-bar system menu items `SC_RESTART` / `SC_FORCERESTART` call the same host code, so they work when the page is frozen. A `--restart` copy waits up to 30 s for the single-instance mutex. |
| Label printing | Host `PrintLabels` (WebView2 `PrintAsync`) sets `MediaSize = Custom` + `PageWidth/PageHeight` (inches) + zero margins (build 30; without Custom the size was ignored). The driver must also list the label size (custom stock) and be calibrated for gap / black mark; a size the driver does not support falls back to its default. |
| Quick cut / Cut from stock | Guillotine optimiser with time-boxed random restarts. Options: kerf, smallest reusable remnant, piece rotation, **automatic sheet rotation** (swap L/W when it lowers waste). "Best layout" card with the lowest waste % and the variants tried. Remaining pieces listed smallest → largest. Labels with barcodes, scan to mark cut. |
| Stock cut saving | A layout is saved on Optimize, "حفظ التفصيل", print, PDF, image, labels or client invoice. Usable remnants (≥ "أقل ضلع للبقايا المُرجعة") return to stock automatically. Saved layouts can be reopened and edited in place; the deduction and returned remnants are updated, with no double deduction. "تراجع عن الخصم" undoes both. |
| Warehouse (إدارة المخزن) | Sheets by type and size; prices hidden for the Accountant; low-stock alerts. |
| Dimensions list | Sheets of sizes per client, send to cutting, finalize to client sheet. The "الإجمالي الكلي" total row appears only once a row has both sizes. Import PDF / image; client box with «➕ عميل جديد…»; «أمر جديد من القائمة» opens the rows as a new order for a shop client / other client / archive (build 52). Column «التسعير» per row: بالمتر / بالقطعة (`r.u="pc"`: line = price × qty); a per-piece row may have no sizes and is then kept everywhere except cutting, and counts only in money totals (build 53, layer v56). |
| Factory receiving | Scan or type a piece code or order number; Enter confirms; received / remaining views by day. |
| Factory account | Month / year / **day** filters. Cards: month m², **مُرحّل من الشهور السابقة**, paid this month, remaining, Agra m², 10 mm m², and other types above 10 m² (a single 10 mm type is not shown twice; the monthly sales card was removed). Table columns: date, operation / client, type, pieces, m², price / m², total, **ملاحظات** (notes, editable in edit mode, included in print / PDF). Edit mode (✏️ "وضع التعديل"): orange overridden values; the **new-row form** sits **above** the table and works like a normal row — date, name, type, pieces, m², price / m², total (optional), notes; Enter moves through the fields and saves on the last one. A row with type / pieces / m² / price is saved as a regular (manual) glass row, an amount alone as a settlement, a note alone as a note line; the new row is **pinned to the top**. ➕ inserts the same full row after any row. Every role that opens the page (Accountant included, build 47) can type the **carried-forward amount** for the month in edit mode (empty = automatic; later months continue from it; every change logged). **Factory payments**: Manager/Admin only — the Accountant sees a 🔒 note. Print / PDF (password). |
| Receivables (المديونيات) | Balances, collections, payment-method ledgers, day filter. **فودافون كاش حساب المحل**: optional **1 % transfer fee** per entry (off by default), fee column and totals, top "تعديل" edit mode with instant recalculation; every change logged (user, old → new, fee change). |
| Save & Backup (الحفظ والنسخ) | Save locations, backups (folder + single `.mgbak` file), monthly archive, OCR diagnostics (§2.4). «أرقام الأوامر» sub-page (build 56, layer v59, `stgSub="nums"`): `sorders` + `sarch` with a non-empty `no`, sorted by number (`onNum`), search / month filter, print + PDF (`docOf("onums")`), «عرض» → `ordOpen` / `archOpen`; amounts only when `canPrice()`. |
| Safety | Step-by-step auto-save of the cutting screen (`wip`), offered for recovery after a power cut ("استعادته" / "تجاهل"). |
| Filters | Month/year lists only show months that exist in the records; day filter on orders, factory account and payment ledgers. |
| Notifications | Manager/Admin bell + Windows notifications (low stock, Accountant actions, daily summary). |
| App look (skin) | Default **Chrome** skin (v26): silver gradient background with two slowly drifting soft colour glows, glass cards / sidebar / header, iridescent pill buttons and active tab with a moving sheen, Alexandria font (bundled offline: `payload/alexandria-ar.woff2`, `alexandria-la.woff2`, SIL OFL in `alexandria-OFL.txt`). The previous gold look stays available: الحفظ والنسخ → **شكل البرنامج** → «الكلاسيكي (دهبي)». Stored per PC in `localStorage` key `mgui_skin` (`html.classic`). CSS lives in the `/* v26: chrome skin */` block of `index.html` (selectors `html:not(.classic) …`). Only cheap animations (transform on 2 background layers + sheen on primary buttons) are re-enabled; the global animation-off rule still applies everywhere else for speed. Host serves `.woff2` as `font/woff2`. |
| Number boxes | Every `inputmode=decimal/numeric` box removes letters as they are typed (toast «اكتب أرقام فقط»); Arabic digits, `.` `,` `،` `٫` and a leading `-` are kept (build 53). |
| Keyboard | Enter flow in tables; **Ctrl+S** save on the page (orders ask first: "حفظ وترحيل" posts to client + factory; cutting saves the layout / optimises; dimensions list saves), **Ctrl+N** = the page's "جديد", **Ctrl+F** = the page's search box (or global search), **Ctrl+K** = search everything, **Esc** closes the open window (search, menus, insert row, notification banner, review panel, dialogs). Arabic keyboard letters for the same keys work too. |
| Global search (Ctrl+K) | One box: client names (fuzzy), order numbers, piece codes / label barcodes and page names; ↑↓ + Enter opens the client statement, the order, factory receiving for the piece, or the page. Only pages the user's role may open are offered. |

---

## 6. Release and setup structure

### 6.1 Install / update on a PC

1. Copy the release folder (e.g. `v7\`) to the PC and run `Setup.bat` (no admin). Re-running Setup on a PC that has the app **updates it and keeps all data**.
2. Setup does the following:
   - clears the "downloaded" mark on the package files;
   - installs the WebView2 Runtime if missing, then downloads the Microsoft-signed WebView2 .NET parts (nuget.org, or `assets\webview2\*.nupkg`);
   - downloads the OCR models (≈ 22 MB, **SHA-256 pinned**) and ONNX Runtime 1.20.1 from nuget.org (≈ 110 MB download, 12 MB kept; **Microsoft signature + SHA-256** checked). It caches them, so later runs don't download again;
   - installs the Visual C++ runtime (one UAC prompt) when `msvcp140.dll` is missing or older than 14.40;
   - compiles `MohdalyGlass.exe`, writes `app.dat` (`MGA1` + packed `payload\`) and creates the Desktop / Start-menu shortcuts.
3. If any OCR step fails, the app still works with Windows OCR.

Offline PCs: put `det.onnx`, `ar_rec.onnx`, `ar_dict.txt`, `en_rec.onnx`, `en_dict.txt` and `microsoft.ml.onnxruntime.1.20.1.nupkg` in `assets\ocr\` before running Setup.

### 6.2 GitHub versioned releases

- Repository: `https://github.com/AhmedMohdal/Mohdaly.1.git` (public); local clone `E:\projects\workshop\Num 19\Mohdaly.1`.
- Each release is a new ascending folder `v1/`, `v2/`, …; existing folders are never changed. The root `README.md` lists each folder with its date and summary.
- Release command (from the repo root):

  ```powershell
  .\release.ps1 -Source "E:\projects\workshop\Num 19\Mohdaly-for-Glass-Setup" -Summary "What changed"
  ```

  It pulls first, refuses `.ps1` files with non-ASCII characters (without BOM), copies the package to the next `vN/`, adds the README row, commits and pushes.
- `.gitignore` keeps data (`*.dat`, `*.mgbak`, backups), secrets, build output (`*.exe`, `*.dll`, `*.nupkg`, `*.zip`) and caches out of the repository.

### 6.3 Version mapping

| GitHub folder | App build | Main content |
|---|---|---|
| v1 | 15 | Warehouse for Accountant, cutting improvements, saved/editable stock cuts, day filter, insert row, login redesign |
| v2 | 16 | Role-only permissions, portable data format |
| v3 | 17 | Vodafone Cash wallet 1 % fee + edit mode |
| v4 | 18 | Dual OCR (online + offline) |
| v5 | 19 | RapidOCR runtime fix, outer panel sizes |
| v6 | 20 | Colour-free sizes, windows as billed pieces |
| v7 | 21 | Online OCR removed, takkaya/strip fixes, glass type and client fixes, OCR diagnostics, New/Reset fix |
| v8 | 22 | Statement/invoice import (payments, extra lines, dm unit, total rows), sketch red preference + vertical sizes, factory carry input / top lines / card clean-up, order top "جديد" |
| v9 | 23 | Statement posting to the client account (glass, extras, old balance, payments → also Receivables), factory full new rows + notes column |
| v10 | 24 | Client 1 % Vodafone Cash fee, wallet payment-amount editing synced to the client, auto-updated Excel statements (clients + factory), factory payments for the Accountant, amount messages |
| v11 | 25 | Keyboard shortcuts (Ctrl+S/N/F/K, Esc), global search, side-by-side sketch review with click-to-correct, window qty linked to its panel, opt-in correction examples |
| v12 | 26 | Chrome skin (default) with the classic gold look as an option; bundled Alexandria font |
| v13 | 27 | Order categories (shop / archive / other clients in 3 groups), archive + other-clients pages, moving orders between them, review panel for every row + add missed piece + page switcher, similar-client alert after reading |
| v14 | 28 | Form clears after a successful save (last-saved bar: open / labels), "جديد" clears with no dialog, archive allowed after factory receiving |
| v15 | 29 | Text rows (item + qty + amount) in orders and client accounts; category hint removed |
| v16 | 30 | Auto order number + archived numbers reused (`ctr.free`), compact-name client auto-link, label print `MediaSize = Custom` |
| v17 | 31 | PDF export without a save dialog: straight into the PDF folder, named after the document, "saved" note |
| v18 | 32 | File review: totals as table rows ending with "الباقي", manual المترحل (`rev.stmt.carry`, posted as `<ref>:carry`), "+ إضافة صف" sizes / text (text = statement extra line, delete = hidden `del`) |
| v19 | 33 | Login "remember user name" (per PC, `settings.ruser`; password never stored) |
| v20 | 34 | Login: remember box removed — last user name always remembered |
| v21 | 35 | Cut from stock remnants card: auto-return status, one "تقطيع وترحيل" button (`cutsave`) for a preview result, labels button |
| v22 | 36 | New piece label (wave header, logo, factory line, `order-piece` number, client/size/type/date/notes table); default label + normal printers per PC (`settings.lblPrinter`, `settings.docPrinter`, host `dprint`) |
| v23 | 37 | Label: number as table row "رقم الأوردر", date/notes on every size, `.cmp`/`.xs` shrink for short labels |
| v24 | 38 | QR code per piece on labels (`payload/qrcode.js`, MIT), switch QR / barcode / both (`settings.lblCode`) |
| v25 | 39 | Stress-test fixes: `nextNo2` newest freed number first + current cycle only; labels: logo via CSS `--logo-mark`, QR SVG run-merged + cached (`QRC`) |
| v26 | 40 | Other-clients group `sb` (عملاء صابر) |
| v27 | 41 | Reopen on last page (`settings.lastPage[user]`), restart / force restart (page card + title-bar menu, host `--restart`) |
| v28 | 42 | Sketch reader: centred number near top/bottom edge of short panels = width; `hingeSplit` ("O270" → 70); red sizes: black offsets don't mark rows; lone letters dropped from client name |
| v29 | 43 | `nextOrder` keeps other `ctr` fields (was wiping `sorder`/`free`); `nextSn` ≥ max used sn; labels from a preview layout save it first; unit `m` = perimeter; cut input checks; time box by job size; banner at bottom |
| v30 | 44 | Passwords hash-only (no plain `pw`, no show button; migrated on load); Admin sets any password | (reverted in build 45)
| v31 | 45 | Reader: outside "عدد N" → nearest panel; nearest-edge axis rule; banner / gap boxes dropped; mm rule ignores estimates; red-ink second OCR pass; Admin password view restored |
| v32 | 46 | Host on .NET 10 (`host/Host.cs` + prebuilt `host/net10`, per-user runtime, classic fallback); reader: divider rule .92, split-panel merge, narrow-panel bottom width, between-panel rebalance, «مم» numbers dropped, red pass overrides; reading corrections auto-saved (CSP `data:` fetch fix) |
| v33 | 46 | Same as v32 plus the ready-made `host/net10` binaries (the release repo ignored `*.exe`/`*.dll`; `.gitignore` now allows `v*/host/net10/**`). v32 alone falls back to the classic build. |
| v34 | 47 | Factory carried-forward amount editable by the Accountant |
| v35 | 48 | Factory account ledger: carried row first, dated payment rows, print/PDF paid + running balance columns (`facLedger`). Its README still said build 47. |
| v36 | 48 | Same as v35 (README still stale). |
| v37 | 48 | Same app as v35 with the release notes / docs updated. |
| v38 | 49 | Reader (20 resent sheets, 13 to 17 exact): red pass keeps a longer first-pass number, red «عدد N» wins inside a panel, width rescue (hinge-pushed red width; red edge width beats black label), «وسكرتة» = أجرة |
| v39 | 50 | Client page: last 2 closed invoices instead of open sheets; orders on closed invoices editable (difference cascades through later invoices' carry / opening balance); order view print + PDF |
| v40 | 51 | Order moved to another client leaves the old client's account (double-charge fix); reader: hole-label rule, inner-window width hand-back, «القط» header count, qty digit check vs header count, single-panel far «عدد N» (37/40 real sheets) |
| v41 | 52 | Dimensions list: image import (sketch reader), new client in the client box, «أمر جديد من القائمة» (shop / other / archive); other-client «من جوا» orders skip the factory; reader: short stacked pieces, gap box with own red sizes, lone red qty digit vs header count, ladder panel (51/55 real sheets) |
| v42 | 53 | Numbers-only boxes; Dimensions list per-row pricing (per m² / per piece), per-piece rows without sizes (totals, lists, client sheets, print, list → order as text rows) |
| v43 | 54 | Ruled-table images (statements / size lists) read row by row: grid found + erased, row strips stacked into one OCR call, words to cells, columns named by the numbers (amount = l × w × qty × price / 10⁴), type cells repaired per block |
| v44 | 55 | Factory account: hand-typed carried amount always flagged (card, ledger, print) with the automatic amount beside it, «رجوع للحساب التلقائي», confirm when typing a value that differs from the automatic one |
| v45 | 56 | Save & Backup → «أرقام الأوامر»: numbered orders (shop / other / archive) sorted by number, search + month filter, print / PDF, «عرض» opens the order |
| v46 | 57 | Factory table total = balance (carried + month − paid); Vodafone shop wallet «+1% للمحفظة» (client credited the typed amount, wallet gets amount ÷ 0.99 via a separate `p1` collection line); daily backup on first opening, no cache cleanup |
| v47 | 58 | Wallet edit mode: hint removed, green «+1%» per received payment (adds / removes its `p1` line, amount edits re-compute it), red box labelled «رسوم 1%» |
| v48 | 59 | Client 1% fee: client credited amount − 1%, wallet keeps the full amount (`vfFee` = 0 for collections); green +1% only in wallet edit mode; «كلام عادي» → «بيان» |
| v49 | 60 | Wallet edit mode: green +1% and red −1% (wallet-only `vfexp` line, `m1Ts`) per payment; typed wallet carry `vfcarry[ym]` (all roles with Receivables, flagged, confirm, back to automatic) |
| v50 | 61 | Payment receipts (client page card + Receivables movements rows), order print / PDF on the order form and the orders list |
| v51 | 62 | App look saved in app data (`uiskin`); every leftover piece labelled on the sheet drawing (rotated / smaller font when needed) |
| v52 | 63 | Review page + Dimensions list: editable cells drawn as boxes (`table.editg`) with an edit hint |
| v53 | 64 | Review statement box: payments (الواصل) editable — date / amount / description, delete, add |
| v54 | 65 | Table reader (9 real statements / quotes, all exact): small tables + metres, cut tables, unit-free column roles, carried balance (row or box), payment digit check vs footer, amount / qty repair, client above the table, last line kept |
| v55 | 66 | Table reader (11 real statements, all exact): footer never double-counted, extra lines incl. yellow rows, fuzzy «قديم», one re-read OCR call, date above the table, payment date forms, «اسم العملية» notes, junk types dropped, single-type fill, carried-box fixes |
| v62 | 73 | Role «مدير (عرض فقط)» (view-only manager); «الصلاحيات» page with Accountant / view-only switch (§4.18) |
| v66 | 78 | Order pictures saved in the client folder; removing invoices (one / old ones in bulk); build 77: labels preview (§4.90, §4.91, §4.92) |
| v67 | 79 | Removing an invoice removes all its orders; remove several invoices; close several invoices; permission tabs and optional accessories page (§4.93) |
| v68 | 80 | PDFs saved one at a time (month archive + closing an invoice no longer hang `archBusy`) (§4.94) |
| v69 | 81 | Screen zoom; one-file graphical Setup for every edition (§4.95) |
| v65 | 76 | Accessories: the same item is one row, quantity added (§4.21) |
| v64 | 75 | Close confirmation: ✕ asks «هل تريد إغلاق البرنامج؟» (§4.20) |
| v63 | 74 | Permissions on every page: «—» cells become switches, receiving delete / print, manual debt, Excel on every page, one row per factory (§4.19) |

---

## 7. Known edge cases and limitations

- **Hole numbers near panel edges.** Sizes are chosen by position plus "largest wins". A hole/hinge number written near a panel edge that is *larger* than the real size on that axis would be picked. Such rows are not always marked, so always check the review table.
- **"تكاية" labels.** The exclusion only works when RapidOCR reads the word تكاية. If the label is not recognised, the offset numbers fall back to "largest wins", which normally still keeps the outer size.
- **OCR misreads.** RapidOCR can misread digits on faint or grey scans (tests: 13/13 sheets exact in colour; 11/12 on black-and-white copies). Windows OCR misreads more digits (9/12 on the same set).
- **Slanted panels** are reported as their bounding size (largest width × largest length), not as trapezoids.
- **Small numbers squeezed between arrows** (e.g. `↔10↔` on a narrow strip) may not be read by RapidOCR. The width is then estimated from the drawing and the row is marked orange — correct it by hand.
- **Red preference** only helps when the sheet uses red for outer sizes; on black-only sheets a large black offset near an edge can still win.
- **Excel statements** are rewritten whole on each change (they are reports, not an input): edits made inside the Excel file are overwritten by the next change in the app.
- **Wallet ↔ client sync** finds the client payment by its link id (`pid`, new payments) or, for older payments, by time (± 10 s) and amount; a payment inside a closed client invoice is not changed.
- **Statement import**: the unit is inferred from amounts only when price and amount columns exist; otherwise the size-based guess is used (check the unit selector). Posting a statement uses today's date for the glass / extra lines (the sheet's own dates are kept only for payments); a statement posted into a month that is later closed cannot be re-posted.
- **Handwritten sketches** without clear straight rectangles may fall back to the table reader or need manual entry.
- **Window quantities** follow the panel quantity; a window present on only some copies of a panel must be corrected by hand.
- **Client names** misread by OCR are offered, never auto-filled, unless they match a saved client exactly. A new client needs one click or typing.
- **Header table layout.** The reader expects labels in one row with values underneath. Other layouts use the free-text fallback, which is less reliable.
- **Units.** mm is assumed only when every value is > 650; mixed-unit sheets need checking.
- **Old backups.** `.mgbak` files made before build 16 open only on the PC that made them.
- **Data portability.** Since build 16, data files are not tied to the PC. Anyone who copies the data folder and has this app can read it, so protect the Windows account and the backup folders.
- **Public repository.** `app.js` contains the PBKDF2 hash of the initial Admin password. Change the Admin password after Setup on every PC.
- **ONNX Runtime download** is ≈ 110 MB on first Setup per PC (only 12 MB kept).
- **Encoding rule.** `setup.ps1` is read by Windows PowerShell 5.1 as ANSI when it has no BOM. Any non-ASCII character in it (including inside the C# source) gets garbled; this caused the build-18 RapidOCR failure. Keep it ASCII and use `\uXXXX` escapes (enforced by `release.ps1`).

---

## 8. Developer notes

### 8.1 Adding a feature

1. Add a new layer block before the bootstrap IIFE in `app.js` (or edit an existing block when replacing behaviour).
2. Wrap, don't rewrite: keep role checks (`isAdmin()`, `canPrice()`, `isMgr()`, `allowed(page)`), auto-save calls (`saveDraft`, `dbSet`, `rmw`) and `audit(...)` on every change.
3. Check syntax with `node --check payload/app.js`.
4. Host (C#) changes go inside the `$cs` here-string in `setup.ps1`. C# 5 only (CodeDom on .NET Framework 4.x): no `$"…"` strings, `=>` members, `?.` or `out var`.

### 8.2 Testing approach used

- **UI tests**: headless Chrome via the DevTools protocol, with a small mock host that serves the payload and the data store, runs the real RapidOCR engine for `/ocr`, and maps `app.mohdaly.local` to localhost so the app runs in host mode.
- **Sketch reader regression set**: 13 real order sheets with expected panel sizes, plus grey-scale copies.
- **Host build test**: compile the `$cs` block exactly as Windows PowerShell 5.1 reads `setup.ps1` (default encoding), then call engine methods through reflection.

### 8.2.1 Stress test (build 39)

Harness: isolated copy of `payload/` + an in-memory `store` (real data untouched); orders go through the real `ordSave` path.
Load: 150 clients, ~2,200 orders (75 % shop / 12 % other / 13 % archive, 1–12 rows, text rows, agra, numbering crossing 7000 → 0), 120 moves, 40 archive executions, 25 deletes, triple-click saves.
Checked after each phase: archive never in `facacc`/`sorders`; factory pieces and m² = order; one client line per shop order with the right amount, none for other clients; Receivables (`cidx`) total = shop totals; no duplicate number in a cycle; saved total = recomputed total; cut optimizer (254 pcs): all placed, inside sheet, no overlap. All passed.
Timings (browser, in-memory): save 16 ms at 0 orders → ~115 ms at 2,200 (whole `sorders`/`facacc` JSON rewritten per save; real disk adds encryption + write); orders list 122 ms; largest client 222 ms; factory account 0.6–1.4 s (4.4 k rows); receivables 216 ms; 600 labels 2 s; cut 254 pcs 3.7 s.

### 8.2.2 Sketch reader test with the real OCR engine (build 42)

`mockhost.ps1` (test only, not shipped) compiles the `$cs` block as a library, creates the form object without a window, and answers `POST /ocr` with the app's own `RunOcrChain` (RapidOCR from `%LOCALAPPDATA%\MohdalyForGlass\ocr`); it also serves a copy of `payload/` (with `HOST` forced on for port 8767) and keeps the data store in memory. The upload pipeline (`batchUpload`) then runs unchanged in the browser pane. Regression sheets (41 since build 46, 40 expected-size sets — 39 exact; 22 since build 45: 19 × اسلام محمد, سيد الفيومي, رمضان الفيومي, أحمد صلاتو; kept outside the repo): سيد الفيومي (70×102, 70×88, 70×122 — short wide panels, hinge marks, `O270`) and رمضان الفيومي (220×60, 215×60, 220×90). Both read exactly, no rows marked. Add new sheets with their expected rows to the set before changing the reader.

### 8.2.4 .NET 10 host checks (build 46)

- Encryption: data sealed by the classic host opens in the .NET 10 host and the other way round (same AES-256-CBC + HMAC).
- OCR: `RunOcrChain` on the same image gives the same 107 words in both hosts (JSON differs only in `<` escaping).
- Sandboxed Setup (own LOCALAPPDATA, no shortcuts): .NET 10 path, classic path (`MOHDALY_CLASSIC=1`) and a per-user runtime in `<app>\dotnet` (resolved app-relative, confirmed with `COREHOST_TRACE`). An incomplete `<app>\dotnet` is deleted by Setup (it would stop .NET from falling back to the machine runtime).
- End to end in the running .NET 10 app via `WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS=--remote-debugging-port=…`: storage round trip, 5 orders → factory + client lines, real OCR upload, PDF straight to the folder, restart (new process, data kept), reading-example files written.

### 8.2.3 Version names

GitHub folder `vNN` (release count), app build (README first line / CLAUDE.md) and the `/* ===== vNN: … */` layer labels inside `app.js` are three different counters. The layer label is only a code marker; the build number is what the user sees.

### 8.3 Do not break

Speed (single window, cached OCR models), the keyboard Enter flow, role and factory isolation, step-by-step auto-save and power-cut recovery, custom save paths (backups / invoices / PDF exports), monthly closing with balance-only rollover, the safe-write `.bak` scheme, optimistic locking (`X-Rev`), and the activity log on every edit.
