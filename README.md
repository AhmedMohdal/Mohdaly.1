# Mohdaly for Glass

Native Windows app (WebView2) for glass cutting layouts, stock, Securit orders, clients, factory account and receivables.
Each release lives in its own folder, numbered in ascending order. Older folders are never changed.

To install a version: open its folder, run `Setup.bat` on the PC (Windows 10/11, internet once). Re-running a newer
version's Setup updates the app and keeps all data. Details: `vN/README.txt`.

## Versions

| Folder | Date | Summary |
|---|---|---|
| [v1](v1/) | 2026-11-29 | First upload (app build 15). Accountant gets the warehouse page without prices; advanced cutting settings open to every role on every PC. Auto sheet rotation (swap length/width) when it lowers waste, best-layout card with lowest waste %, remaining pieces listed smallest to largest. Stock-cut layouts stay saved and editable, usable remnants return to stock automatically. Day filter next to month/year. Insert a row in the middle in factory edit mode. Redesigned login screen. |
| [v2](v2/) | 2026-11-29 | App build 16. Machine lock removed: every permission depends only on the logged-in role (Admin / Manager / Accountant). Data files and .mgbak backups use one portable encrypted format (restore on any PC); existing data converts automatically on first start. |
| [v3](v3/) | 2026-11-29 | App build 17. Vodafone Cash shop wallet: optional 1% transfer fee (off by default), fee column and totals, top Edit button with instant recalculation, every edit logged in the activity log (user, old/new values, 1% fee change). |
| [v4](v4/) | 2026-11-29 | App build 18. Dual OCR: Gemini API (online, structured fields) with automatic fallback to RapidOCR on ONNX Runtime (offline) and Windows OCR, manual engine switch, engine/reason indicator, stop button, manual-entry fallback; Admin key/model settings. |
| [v5](v5/) | 2026-11-29 | App build 19. Fix RapidOCR runtime error (Setup source garbled by PowerShell 5.1 ANSI read; now pure ASCII), exact OCR error shown in tooltip / details / activity log / Admin; sketch reader returns outer panel sizes only (holes, hinges, window cut-outs ignored; largest side on slanted panels; qty from 'عدد N'), 12/12 on sample sheets. |
| [v6](v6/) | 2026-11-29 | App build 20. Sketch reader no longer needs red sizes: largest width and largest length per drawn piece by position; window cut-outs extracted as their own billed rows (panel quantity, marked shubbak); merged border sizes split; Gemini instructions updated. |
| [v7](v7/) | 2026-11-29 | App build 21. Gemini removed (offline RapidOCR, Windows OCR, manual entry); takkaya numbers and narrow strips read correctly (13/13 sample sheets); glass type from the glass cell (never drilling size); clean client names only; OCR diagnostics on Save & Backup with retry and per-page isolation; New/Reset resets the order form. |
| [v8](v8/) | 2026-11-30 | App build 22. Statement/invoice PDF import (payments, extra lines, dm unit, total rows excluded, new column order with notes); sketch red preference and vertical sizes; factory carry input, top note lines, card clean-up, Accountant payment lock; order form top New; documentation updated. |
| [v9](v9/) | 2026-11-30 | App build 23. Imported statements post to the client account in one step (glass, extra lines, previous balance, payments with dates, also in Receivables; no duplicates on re-post); factory account notes column and full normal rows for the top new-row form and the insert row. |
| [v10](v10/) | 2026-11-30 | App build 24. Client-page 1% Vodafone Cash fee (Receivables keeps the full amount, client credited amount minus 1%); wallet edit mode edits received amounts in sync with the client account; Excel account statements for every client and the factory, rewritten after every change; factory payments for the Accountant; amount messages fixed. |
| [v11](v11/) | 2026-11-30 | App build 25. Keyboard shortcuts (Ctrl+S with confirmation on orders, Ctrl+N, Ctrl+F, Ctrl+K, Esc); global search for clients, orders, piece codes and pages; side-by-side sketch review with click-to-correct (width / length / ignore); window qty follows its panel; opt-in correction examples saved locally. |
| [v12](v12/) | 2026-11-30 | App build 26. Chrome skin (default) with the classic gold look as an option; bundled Alexandria font. |
| [v13](v13/) | 2026-12-01 | App build 27 - archive and other-clients pages, move orders, better image review |
| [v14](v14/) | 2026-12-01 | App build 28 - form clears after save, New without dialog, archive after receiving |
| [v15](v15/) | 2026-12-01 | App build 29 - text rows (item + qty + amount) in orders and client accounts |
| [v16](v16/) | 2026-12-01 | App build 30 - auto order number, archived numbers reused, label size fix |
| [v17](v17/) | 2026-12-01 | App build 31 - PDF saved straight to the PDF folder, no save dialog |
| [v18](v18/) | 2026-12-01 | App build 32 - statement totals in the table, carried balance box, text rows in file review |
| [v19](v19/) | 2026-12-01 | App build 33 - remember user name on login (password never saved) |
| [v20](v20/) | 2026-12-01 | App build 34 - last user name always remembered on login |
| [v21](v21/) | 2026-12-01 | App build 35 - remnants return automatically with the cut, labels button in the remnants card |
| [v22](v22/) | 2026-12-01 | App build 36 - new piece label design, default label and normal printers |
| [v23](v23/) | 2026-12-01 | App build 37 - label: order number row, date on every size |
| [v24](v24/) | 2026-12-01 | App build 38 - QR code per piece on labels |
| [v25](v25/) | 2026-12-01 | App build 39 - stress-test fixes: archived number reuse order, faster labels |
| [v26](v26/) | 2026-12-01 | App build 40 - new other-clients group Saber |
| [v27](v27/) | 2026-12-01 | App build 41 - reopen on last page, restart and force restart |
| [v28](v28/) | 2026-12-01 | App build 42 - sketch reader fixes (short panels, hinge tokens), tested with the real OCR engine |
| [v29](v29/) | 2026-12-01 | App build 43 - counters fix, labels from quick cut, perimeter linear metre, cut input checks |
| [v30](v30/) | 2026-12-01 | App build 44 - passwords stored as hashes only, admin sets any password |
| [v31](v31/) | 2026-12-01 | App build 45 - sketch reader 22/22 on real sheets (outside qty, nearest edge, red OCR pass), admin password view back |
| [v32](v32/) | 2026-12-02 | App build 46 - host on .NET 10 (classic fallback), sketch reader 39/40 on real sheets, reading corrections auto-saved |
| [v33](v33/) | 2026-12-02 | App build 46 (complete) - includes the ready-made .NET 10 host files missing from v32 |
| [v34](v34/) | 2026-12-02 | App build 47 - Accountant can type the factory carried-forward amount |
| [v35](v35/) | 2026-12-02 | App build 48 - factory account running ledger (carried first, dated payments, balance) |
| [v36](v36/) | 2026-12-02 | App build 48 - same app as v35, release notes and docs updated |
| [v37](v37/) | 2026-12-02 | App build 48 - factory account running ledger (release notes and docs corrected) |
| [v38](v38/) | 2026-12-02 | Build 49: sketch reader fixes from 20 resent sheets (red pass keeps longer number, red qty digit, width rescue, وسكرتة = agra) |
| [v39](v39/) | 2026-12-02 | Build 50: last 2 closed invoices on client page, orders on closed invoices editable with balance cascade, order view print/PDF |
| [v40](v40/) | 2026-12-02 | Build 51: order client change no longer double-charges; sketch reader fixes (37/40 real sheets); full-app QA suite |
| [v41](v41/) | 2026-12-02 | Dimensions list reads images, new client + list to order (shop/other/archive); other-client orders from inside skip the factory; reader 51/55 real sheets |
| [v42](v42/) | 2026-12-02 | Numbers-only boxes; dimensions list per-piece pricing and per-piece rows without sizes |
| [v43](v43/) | 2026-12-03 | Ruled-table images (statements, size lists) read row by row in the dimensions import |
| [v44](v44/) | 2026-12-03 | Factory account: hand-typed carried amount always flagged with the automatic amount, back-to-automatic button, confirm on typing |
| [v45](v45/) | 2026-12-03 | Save and Backup: order numbers page (print, PDF, view) |
| [v46](v46/) | 2026-12-03 | Factory total = balance; Vodafone wallet +1% box; daily backup on first opening, no cache cleanup |
| [v47](v47/) | 2026-12-03 | Wallet edit mode: green +1% on every payment row, hint removed, fee box labelled |
| [v48](v48/) | 2026-12-03 | Vodafone 1%: client credited amount minus 1%, wallet full amount; green +1% only in wallet edit; rows renamed to statement line |
| [v49](v49/) | 2026-12-03 | Wallet: green +1% and red -1% per payment in edit mode; typed wallet carry for every role |
| [v50](v50/) | 2026-12-03 | Payment receipts; order print and PDF on the order form and orders list |
| [v51](v51/) | 2026-12-04 | App look kept after restart; leftover sizes drawn on cutting sheets |
| [v52](v52/) | 2026-12-04 | Review page and dimensions list: editable cells shown as boxes with an edit hint |
| [v53](v53/) | 2026-12-04 | Review statement: payments table editable (date, amount, description, delete, add) |
| [v54](v54/) | 2026-12-04 | Table reader: 9 real statements and quotes read exactly (small tables, metres, carried balance, payment check) |
| [v55](v55/) | 2026-12-04 | Table reader: 11 real statements exact (footer, extra lines, one re-read call, dates, types, carried box) |
| [v56](v56/) | 2026-12-08 | Several glass factories (mandatory type + factory per order, own accounts/prices/receiving/Excel), cut-to-order card, unified/variable sizes, animated 2D cutting page |
| [v57](v57/) | 2026-12-09 | Print / PDF: choose portrait or landscape every time (Enter keeps the usual one) |
| [v58](v58/) | 2026-12-09 | Accountant permissions page for Manager / Admin (pages, commands, prices) |
| [v59](v59/) | 2026-12-09 | v70: per-page accountant permissions table (open/money/add/edit/delete/pay/print/Excel + specials, All per row), money hidden per page on screen/print/PDF, app restarts after permission changes, fix: simultaneous saves of the same record no longer lose one (stress test) |
| [v60](v60/) | 2026-12-10 | Labels: long client / glass type / note no longer push the rows and the barcode off the label (text shrinks to fit on screen, print and PDF) |
| [v61](v61/) | 2026-12-10 | Formal Arabic wording across the whole app (about 140 texts); random-data stress QA |
| [v62](v62/) | 2026-12-13 | New role Manager (view only): Manager pages and amounts, no add/edit/delete/payments/closing/backups (hidden, refused at the command and at the save); Permissions page with Accountant / view-only switch |
| [v63](v63/) | 2026-12-13 | Permissions on every page: dash cells become switches (edit/delete/post on cutting, stock edit, order re-save, client payments, receiving edit/delete/print, manual debt, accessories edit, Excel on every page); one permissions row per factory |
| [v64](v64/) | 2026-12-13 | Close confirmation: the close button asks before closing (app box with Close / Back, Enter and Esc stay; Windows box as fallback; no question on Windows shutdown or self-restart) |
| [v65](v65/) | 2026-12-15 | Accessories: the same item (description, brand, color, price) is one row, adding it again raises its quantity; equal rows entered before are joined |
| [v66](v66/) | 2026-12-17 | Order pictures saved in the client folder; remove an invoice (asks first about the client account, factory and payments, PDF saved before); remove old closed invoices in bulk; order delete asks about the factory; labels open as a preview and printing confirms |
| [v67](v67/) | 2026-12-18 | Removing an invoice removes all its orders; remove several invoices at once; close several clients' invoices at once; permissions page: accessories stock for the Accountant and allowed tabs per page |
| [v68](v68/) | 2026-12-18 | Build 80: PDFs are saved one at a time (month archive + closing an invoice no longer hang removals) |

## Adding a release

Run from the repository root (PowerShell):

```powershell
.\release.ps1 -Source "E:\projects\workshop\Num 19\Mohdaly-for-Glass-Setup" -Summary "What changed"
```

It copies the package into the next free `vN/` folder (never overwriting an existing one), adds a row to the table
above, commits, and pushes to `origin main`.
