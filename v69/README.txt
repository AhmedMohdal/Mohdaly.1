Mohdaly for Glass v81 - native Windows app (Windows 10/11), same on every PC; access is decided by the user role only

SET UP / UPDATE (each PC; internet needed once)
 1. Double-click Setup.bat (no admin needed). It downloads Microsoft's signed WebView2 components once, builds the app on
    this PC. Re-running Setup on a PC that already has the app updates it and KEEPS all data.
 2. Open "Mohdaly for Glass" from the Desktop or Start menu. First login: Admin (the password you specified).

WHAT'S NEW IN v81
 - Setup is now one file with a window: Mohdaly-for-Glass-Setup.exe. Open it, press «تثبيت» (or «تحديث»), then «فتح البرنامج».
   No admin rights, no black window and no internet: .NET 10 and the offline drawing reader are inside. Updating saves and closes
   the running program first and KEEPS all data. It can be removed from Windows «Installed apps»; the data stays.
   (Setup.bat still works: 32-bit Windows, or a copy taken from GitHub.)
 - Screen zoom: the «− 100% +» buttons at the top, Ctrl + mouse wheel, or Ctrl +  /  Ctrl -  /  Ctrl 0 (normal size), from 50% to
   200%. Each PC keeps its own size. Printing and PDF files keep their normal size.

WHAT'S NEW IN v80
 - Fix: two PDFs saved at the same moment (the month archive that starts after the Manager logs in, and closing or removing an
   invoice) could leave the first one waiting for ever; removals then answered «busy» until the program was restarted.
   PDFs are now saved one at a time.
 - The other copies (aluminum, No OCR, Pro, Lite, SQL) got builds 78 + 79 too.

WHAT'S NEW IN v79
 - Removing an invoice removes all its orders, also the pieces not received yet: nothing is left waiting at «استلام المصنع».
   The factory account changes only for the orders ticked in the factory question; a row kept there keeps its order number.
   Deleting one order and keeping it in the factory account works the same way.
 - «☑ إزالة أكثر من فاتورة» in the client account: tick several invoices, answer the questions once; each gets its own PDF.
 - «🔒 قفل أكثر من فاتورة» on the clients list and on Receivables: tick several clients and close their open invoices together,
   each exactly like «قفل الفاتورة», with its PDF. Closing one invoice is unchanged.
 - Permissions page, as in the other copies: «مخزن الإكسسوارات» can be opened for the Accountant (closed by default), and under
   Orders, Clients (shop / other / archive), Factory receiving, Factory and Receivables the Manager chooses the tabs he sees.

WHAT'S NEW IN v78
 - The drawings of an order are saved as pictures in the client's folder when the order is saved, named by the order number
   (1250.jpg, 1250-2.jpg): <client>\<client> - <invoice start date>. «📎 الرسمة» in the order and in the client account opens them.
   The folder goes to «الفواتير المنتهية» when the invoice is closed, with its PDF. The pictures are not stored in the app data.
 - «🗑 إزالة» on every invoice, open or closed. The window lists first what the invoice touches (carried balance, payments, received
   pieces), then asks: does it change the client account and receivables? the factory account (which orders)? are the payments
   returned? The balance before and after is shown. Nothing changes unless it was answered with yes.
 - A PDF of the invoice, its orders and whatever is removed is saved first, without asking. If it cannot be saved, nothing is removed.
   Finished invoices go to «الفواتير المنتهية», cancelled ones to «الفواتير المحذوفة».
 - «🗑 إزالة الفواتير القديمة»: every closed invoice up to a month, one client or all, from the records only. No balance changes.
 - Deleting an order asks whether it also leaves the factory account.
 - Permissions page: new switch «يزيل الفواتير» (Accountant: on, view-only manager: off). Every removal is in the activity log.

WHAT'S NEW IN v77
 - Cutting pages: «ملصقات القطع» opens at once, as a preview. Nothing is saved and nothing leaves the stock by opening it or by going
   back. Printing the labels (label printer, system print window or PDF) confirms the job: the order is saved if its number is
   new, the layout is kept, the sheets leave the stock, usable pieces go back to it, and the barcodes are added. This happens once; a
   second print is only a print. Before, the press itself took the sheets and could stay for seconds with nothing on the screen.
 - «غير صالحة» is written instead of «قصاصة».
 - Smallest usable size (length x width), in the remaining pieces card: smaller pieces are «غير صالحة» and do not go back to the stock.
   It starts at 60 x 60 cm, the size that was already being returned. The Manager and Admin change it; others only see it.
 - Two savings of the same data at the same moment (two PCs, or two quick presses) could lose one of them without a message. Every save
   is now checked against the data it was made from and repeated on the new data when someone else saved first.
 - A long list of labels opens at once (2,000 labels in under a second; before, the program stopped answering).

WHAT'S NEW IN v76
 - Accessories store: adding an item that is already there (same description, brand and color, same price) raises the quantity of
   its row instead of making a second row; a note shows the new quantity. A different price or color stays a row of its own.
   Equal rows entered before are joined by themselves when the Manager opens the page (quantities added, prices and log kept).

WHAT'S NEW IN v75
 - Pressing ✕ (or Alt+F4) now asks «هل تريد إغلاق البرنامج؟» with «إغلاق» / «رجوع»; Enter and Esc keep the program open.
   No question when Windows shuts down or restarts, or when the program restarts itself. If the screen is frozen, a second ✕
   after 3 seconds shows the same question in a Windows box. Work is still saved before closing, as before.

WHAT'S NEW IN v74
 - Page «🔐 الصلاحيات»: every «—» that means something is now a switch: quick cut / cut from stock edit + delete,
   «✔ التحويل والترحيل» on cut from stock, stock edit, saving an opened order (= edit), client payments, factory receiving
   edit / delete (✕ cancels the receipt of a piece) / print + PDF, receivables add (new card «➕ مديونية يدوية» posts a line to
   the client account), accessories edit, and Excel on every page (new «📊 Excel» button, file saved in the backup folder\Excel).
 - Several factories: the factory row splits into one row per factory (a new factory follows the main one until changed);
   the factory picker shows each user only the factories open to him.
 - What already worked stays allowed for the Accountant; Excel and receiving delete / print start closed until the Manager opens them.

WHAT'S NEW IN v73
 - New role «مدير (عرض فقط)» (Manager, view only): Admin page → add user → choose it in the role list. He opens the
   Manager's pages and sees amounts, prints and exports, but cannot add, edit, delete, record payments, close invoices,
   archive or back up. Blocked buttons are hidden, refused at the command and refused again at the save itself.
 - The page «🔐 الصلاحيات» (was «صلاحيات المحاسب») has a switch «المحاسب» / «مدير (عرض فقط)». The view-only table
   opens single commands per page if needed («↺ رجوع لعرض فقط» puts everything back). Applies on his PCs within 15 s.

WHAT'S NEW IN v72
 - Wording: every message, label and button that was in colloquial Egyptian is now in formal Arabic (about 140 texts:
   activation, permissions, custody book, factories, orders, aluminum). Data values (glass types, names) are unchanged.

WHAT'S NEW IN v71
 - Labels: a long client name, glass type or note no longer pushes the rows and the barcode off the label;
   the text shrinks just enough to fit (screen, print and PDF).

WHAT'S NEW IN v70
 - "🔐 صلاحيات المحاسب" is now one table: every Accountant page in a row; for each page the Manager
   chooses: opens it, sees money, add, edit, delete, pay / collect, print / PDF, Excel, plus page specials
   (change factory prices, close invoices, backups, month archive). "-" = the page has no such thing.
   "كله" at the end of a row turns the whole page on / off; "✅ افتح كله" opens everything.
 - Money off on a page: amounts show as "••••" on screen, in print and in PDF; meters and counts stay.
   The Accountant can still add rows in the supplier account: the price comes from the factory price list.
 - After the Manager changes permissions, his app restarts by itself when he leaves the page (or press
   "🔄 إعادة التشغيل دلوقتي"); every Accountant PC restarts by itself within 15 seconds, drafts saved first.
 - Defaults as before; old switches (for example "delete" off) move into every page row by themselves.
 - Fix found by the new stress test (hundreds of random orders, random clicks): two saves of the same record
   at the same moment on one PC (double click, auto-save during a save) could lose one of them. They now
   wait for each other.

WHAT'S NEW IN v69
 - New page for the Manager and the Admin: "🔐 صلاحيات المحاسب". Tick / untick what the Accountant may do:
   * the pages he sees (any of his pages; at least one stays on),
   * the commands: delete, change saved records, payments / receipts / discounts, close invoices & archive the month,
     the carried-forward balance, print & PDF, Excel export, backups & save folders,
   * prices: off = as before (no prices); on = he sees prices like the Manager.
   Every change saves itself, goes to the activity log, and applies to every Accountant account on every PC (from
   the next page he opens; prices from his next login). A blocked command is hidden AND refused if reached another
   way. "↺ رجوع للوضع الأصلي" puts everything back. Nothing changes until you untick something.

WHAT'S NEW IN v68
 - Print / PDF: every print and PDF now asks «طولي (عمودي) / عرضي (بالعرض)». The page's usual choice is
   already selected, so Enter prints as before; ← → switches, Esc cancels. Before, the page size was fixed in the
   page itself, so the print window would not let you switch to landscape. Works with the print window, the
   default printer (Storage page) and the PDF button. Storage page → «اتجاه الطباعة والـ PDF»:
   «اسألني كل مرة» (default) or «تلقائي من غير سؤال». Labels and the automatic month archive PDF are unchanged.

WHAT'S NEW IN v67
 - Several factories: الحساب المصنع → "🏭 المصانع" (Manager / Admin): add, rename, stop, delete (only an empty factory).
   Everything that was there before is "المصنع 1" (named after the old label line); rename it as you like.
 - Orders: two mandatory fields — النوع (سيكوريت / خام) and المصنع. The order is not saved until both are chosen
   (the missing one turns red). خام = cut from your own stock, goes to no factory. Old orders open as سيكوريت / المصنع 1.
   One order number for everything (0-7000 as before); the factory name shows next to the number and on the label.
 - Factory account: choose the factory at the top; each factory has its own month, carried amount, payments, ledger,
   print / PDF and prices (a new factory starts with a copy of المصنع 1's prices). "كل المصانع" = summary table.
 - Receiving: scan as before; every piece shows its factory, the day / remaining totals are split per factory.
   Raw orders are not received ("أوردر خام — مش من مصنع").
 - Excel: one workbook per factory; monthly archive PDF and the data clean-up are per factory too.
 - Cutting page (قص سريع / قص من المخزون): new card "تحويل القطع لأوردر" under the result. Pick «أجرة» (then the
   factory, mandatory) or «خام», untick sizes you keep out, press "تحويل وترحيل": an order is saved with the private
   order number and the order name as client. أجرة = securit بالأجرة → client account + that factory's account;
   خام → client account only. The card then shows "اتحوّل — أوردر N" (no second conversion for that number).
 - Glass cutting: every size row has «موحد / متغير». موحد = the layout's order and client; متغير opens a line for
   another order number + client + سيكوريت/خام (+ factory). "تحويل وترحيل" makes one order per number.
 - GLASS CUTTING PAGE (2D), new look: the result opens with a utilization ring and a strip of every sheet
   (click one to jump to it). Each sheet is drawn with animation: pieces drop in, the saw lines are drawn cut by
   cut, a glass shine passes, offcuts fade in and returned offcuts glow. Hover a piece (or its chip under the sheet):
   the same size lights up on every sheet, with its number, size and - for a «متغير» row - its order and client.
   "▶ عرض التقطيع" plays it again. The animation plays once per new result (each sheet when you scroll to it),
   never in print / PDF / image, and is off when Windows "show animations" is off.

WHAT'S NEW IN v66
 - Statement / quote images, now tested on 11 real ones (3 new: خضر ابو كسا، ابو عمر يوسف، محمد رجب):
   all 11 read with the right sizes, quantities, amounts, payments, previous balance and extra lines.
   * the bottom total row is never counted again, even when "الإجمالي" is misread or not labelled
     (the glass total and the payments were doubled on some statements);
   * extra lines under the table (عود ديل، فرش اسود، طبة، جرار...) are all read, yellow rows too,
     and a "قديم" line is the previous balance even when misread ("تنيم");
   * empty or half-read rows, type cells and the "الباقي" box are read again in ONE extra OCR call,
     and the text above the table (client, date, carried box) is read inside the first call:
     1-2 OCR calls per statement instead of up to 6;
   * the statement date above the table is read; payment dates like 7/23/2026, "27 سبتمبر", 9-29
     are understood; the "اسم العملية" column is kept as the row note;
   * glass types: junk read by OCR is no longer taken as a type; a table with one type fills every row;
     a type no longer spreads into a different block after an empty row;
   * a carried-balance box with no number stays empty; "2,964" in that box is read as 2,964.
 - Types or dates the photo does not show clearly can still come out empty: fill them on the review page.

WHAT'S NEW IN v65
 - Statement / price-quote images (كشف حساب، عرض سعر), tested on 9 real ones: all 9 read with the right
   sizes, quantities, prices, amounts, payments (الواصل) and previous balance.
   * small tables of one or two rows (عرض سعر) and sizes in metres are read;
   * a table cut at the edge of the photo keeps its last column;
   * the length / width / qty / price / amount columns are found from the numbers in any unit
     (cm, m, mm), even when the header is hard to read;
   * "مترحل" / "مترحل قديم" / "رصيد سابق" (a row in the table or a box above it) becomes the previous balance;
   * a payment read with one wrong digit is corrected from the "الواصل" total at the bottom;
   * an amount pushed into the next column or stuck to the price ("3501250") is put back;
   * a missing quantity is worked out from the amount; a half-read glass type takes the type of its block;
   * the client name above the table is read;
   * the table's bottom (total) row was cut off before; it is read now.
 - Glass types that the photo does not show clearly may still come out empty: fill them on the review page.

WHAT'S NEW IN v64
 - File review statement box: the "الواصل" (payments) table is now editable. Correct the date, amount
   or description of any payment, delete a wrong one with the X, or add one with "+ إضافة واصل".
   The paid total and the remaining amount follow at once, and posting to the client account uses
   the corrected payments (an empty or 0 amount is not posted).

WHAT'S NEW IN v63
 - File review page (مراجعة بيانات الملف) and Dimensions list: every editable cell (type, length, width,
   qty, price, notes) now looks like a box with a border, in both looks, with the line
   "اضغط على أي خانة في الجدول لتعديلها". The cells were always editable, but in the Classic (gold)
   look they had no border and looked like plain text.

WHAT'S NEW IN v62
 - "شكل البرنامج" (Chrome / Classic gold) is kept after closing the app. The app wipes its browser
   memory at every start, so the choice is now saved in the app data.
 - Cutting drawings: every leftover piece now shows its size on the sheet: across when it fits,
   along a narrow strip (turned 90 degrees), and with a smaller font when the piece is small.

WHAT'S NEW IN v61
 - Payment receipt ("إيصال استلام نقدية"): print or PDF a receipt for any payment, separate from the
   account statement. Client page: new card "إيصالات الدفع" (last 15 payments, "عرض الكل" for the rest).
   Receivables "حركات التحصيل": a receipt button on every row. The receipt shows the receipt number,
   date and time, client, amount (and the transferred amount / 1% fee when used), payment method,
   the client's current balance, who received it, and two signature lines.
 - Orders: "طباعة الأمر" and "PDF الأمر" on the order form (new or saved; it prints what is on the
   screen) and print / PDF on every row of the orders list.

WHAT'S NEW IN v60
 - Wallet (فودافون كاش حساب المحل) edit mode: every client payment row has both boxes again:
   green "+1%" adds the difference to the wallet, red "-1%" takes 1% of the payment out of the wallet
   (its own expense line). Neither changes the client account; ticking one removes the other; a
   changed payment amount re-computes them.
 - The wallet's "مُرحّل من الشهور السابقة" can be typed in edit mode by every role that opens
   Receivables, the Accountant included. A typed amount replaces the automatic one for that month
   (later months build on it), is always flagged with the automatic amount beside it, asks first
   when it differs, and "رجوع للحساب التلقائي" removes it.

WHAT'S NEW IN v59
 - Vodafone Cash 1%: on the client page, "رسوم تحويل 1%" credits the client amount - 1% (2,000 -> 1,980)
   and the shop wallet gets the full amount (2,000); the wallet no longer deducts that 1%.
   Wallet expenses keep their own 1% fee box.
 - The green "+1%" is only in the wallet edit mode now (removed from the client page and Receivables).
   The red box is no longer shown on client payment rows in the wallet.
 - "كلام عادي (بند + عدد + مبلغ)" rows are now called "بيان".

WHAT'S NEW IN v58
 - Wallet (فودافون كاش حساب المحل) edit mode: the long orange explanation is removed.
 - Every received payment row in edit mode has the green "+1%" box: tick it to add the transfer
   difference (amount / 0.99 - amount) to the wallet as its own line, untick to remove it. The client
   account does not change. Use it to correct a payment recorded before v57.
 - Changing a payment amount in edit mode re-computes its +1% line.
 - The red box is now labelled "رسوم 1%" (fee deducted from the wallet), so the two are not mixed up.

WHAT'S NEW IN v57
 - Factory account: the table total is now the balance (carried from previous months + this month's
   rows - payments). The month's orders total is shown in a smaller row under it.
 - Vodafone Cash (shop wallet) payments: new green box "+1% للمحفظة" on the client page and on
   Receivables. The client is credited the amount you type (e.g. 9,900); the wallet gets what the
   client actually sent (9,900 / 0.99 = 10,000). The difference (100) is its own wallet line, so
   it never changes the client account. Ticking it unticks the old "رسوم تحويل 1%" box and back.
 - Backups: a full backup on the first opening of the program every day, named by date and time
   (the last 30 are kept). The cache is never cleared any more. The old "every N days" settings
   on the Admin page are hidden.

WHAT'S NEW IN v56
 - Save & Backup page: new "أرقام الأوامر" page. It lists every order that took a private order number
   (shop clients, other clients, archive), sorted by number, with client, date, category, pieces, m²
   (and the amount for Manager / Admin). Search by number or client, month filter, print and PDF.
   "عرض" opens the order in the Orders page.

WHAT'S NEW IN v55
 - Factory account: a carried-forward amount typed by hand for a month replaces the automatic one
   (previous months' total minus payments). Before, this showed only in edit mode, so a typed amount
   could silently hide the real balance. Now:
   * the "مُرحّل من الشهور السابقة" card and the ledger's first row always say "مكتوب يدويًا" and show the
     automatic amount next to it;
   * a button "رجوع للحساب التلقائي" removes the typed amount (asks first, written to the audit log);
   * typing an amount different from the automatic one asks first and shows both numbers;
   * print / PDF mark the carried row "(يدوي)".

WHAT'S NEW IN v54
 - Dimensions list import: a photo / screenshot of a ruled table (كشف حساب, size list) is now read.
   Before, OCR read the whole page at once and merged the number columns, so nothing came out.
   Now the table lines are found and removed, every row is read separately (still one OCR call),
   and each number goes to its own cell. The columns are recognised from the numbers themselves
   (amount = length x width x qty x price), so a hard-to-read header does not matter. Type cells
   that OCR half-read are filled from the same block. Test statement: 13 of 13 rows exact.
 - A scanned PDF of such a table is read the same way when the normal reading finds nothing.
 - Sketch sheets are not affected (none of the 55 test sheets is taken for a table).

WHAT'S NEW IN v53
 - Number boxes (sizes, qty, prices) take numbers only. Letters typed there are removed at once with a
   message; before, they were accepted and the row silently disappeared on save.
 - Dimensions list: new column "التسعير" per row: "بالمتر" (price per m², as before) or "بالقطعة" (price per
   piece: row total = price x qty). A per-piece row may have no sizes at all (printing, fitting, delivery...).
   Such rows are kept in totals, saved lists, client sheets, print / PDF and "أمر جديد من القائمة"
   (a per-piece row without sizes becomes a plain-text order row). They are not sent to cutting, and only
   rows with sizes count in the pieces / m² totals.

WHAT'S NEW IN v52
 - Dimensions list: "استيراد PDF / صورة" now reads photos / screenshots too (several at once), with the same
   sketch reader as orders (sizes, qty, client, glass type). PDFs that hold a drawing are read the same way.
 - Dimensions list: the client box has "➕ عميل جديد…" (new client, with the similar-name check), and the
   chosen client stays selected.
 - Dimensions list: new button "أمر جديد من القائمة" opens the sizes as a new order and asks who they are for:
   shop client, other client (then the group) or archive. Prices and glass type are carried over.
 - Other-client orders: tick "من جوا المحل — لا يُضاف لحساب المصنع" for glass cut inside the shop. The order
   is then not added to the factory account and not listed in factory receiving. Untick and save to send it
   to the factory again. Moving such an order to the shop clients sends it to the factory.
 - Sketch reader, tested on 55 real sheets (51 read exactly):
   * a short piece stacked on another (a top window over a door) is found even when it is drawn very low;
   * a top window between two taller panels is read when it has its own red sizes;
   * a lone red digit in a panel is its qty when that makes the total equal "عدد القطع";
   * a narrow panel with a shelf ladder drawn inside is one panel; the black spacing numbers are not its width.

WHAT'S NEW IN v51
 - Fix: changing the client of a saved order now removes it from the old client's account (before, it stayed
   on the old client too and was charged twice). If the order is on a closed invoice of the old client, the
   change is refused with a message.
 - Sketch reader, tested on 40 real sheets (37 read exactly):
   * a number right under "تخريم / خرم" in the drawing is a hole size, not a glass size;
   * a door width written just above an inner window goes to the door, the window keeps its own width;
   * "عدد القطع" in the header is read even when OCR returns it as "القط";
   * a qty read with an extra digit ("عدد 4" read as 43) is corrected from the header piece count;
   * a single panel with its "عدد N" written far to the side gets that quantity.

WHAT'S NEW IN v50
 - Client page: "الكشوفات المفتوحة" is replaced by the client's last 2 closed invoices (view / print / PDF).
   The old open-sheets table only shows if the client still has open sheets.
 - An order on a closed invoice can be edited normally. The invoice line is updated there and the
   difference carries automatically into the carried balance of every later invoice and the current one.
   The order page shows a note with the closed invoice number; the edit is written to the audit log.
 - Order view in the client page has Print and PDF buttons.

WHAT'S NEW IN v49
 - Sketch reader, tested on 20 new real sheets (13 -> 17 read exactly):
   * a red size split by the second (red) reading, e.g. 246.5 read as 246 + 5, keeps the full number;
   * "عدد 2" inside a panel takes the red digit (one sheet gave quantity 5);
   * a red width pushed down by a hinge is read instead of an estimate;
   * a black arrow / hole number is no longer taken as the width when a red width is on the panel edge;
   * a note with "وسكرتة" (أجرة تخريم وسكرتة) ticks أجرة when the OCR reads it.

WHAT'S NEW IN v48
 - Factory account as a running ledger: "مُرحّل من الشهور السابقة" is the first row of the table, payments to the
   factory are rows inside the table at their date, and print / PDF has "المدفوع" and "الرصيد" (running balance)
   columns ending with "الباقي للمصنع".

WHAT'S NEW IN v47
 - Factory account: the Accountant can now type the carried-forward amount (مُرحّل من الشهور السابقة) too:
   choose the month -> "تعديل" -> type it in the card (empty = automatic). Every change is logged.

WHAT'S NEW IN v46
 - The Windows part of the app now runs on Microsoft .NET 10 (latest LTS). Setup uses the ready-made .NET 10 app
   (host
et10). If the PC has no .NET 10, Setup installs it for this user from Microsoft (signed installer, about
   80 MB, no admin). Without internet / on 32-bit Windows it builds the classic version as before. Data files are
   the same (tested both ways: data written by one opens in the other).
 - Sketch reading, tested with the real OCR engine on 40 real sheets (39/40 exact):
   * a panel with a dimension-arrow chain inside (35-35-35...) was not found as a panel - fixed;
   * a panel split by a lock/handle connector line is one panel again;
   * a centred number near the bottom of a narrow panel is its width;
   * a size written between two panels goes to the panel that has none;
   * numbers written with "مم" (holes, thickness: "تخريم 15مم") are never glass sizes;
   * a red number read by the red-ink pass replaces the first pass reading at the same spot.
 - Reading corrections are kept automatically (on by default): page image + what was read + your correction, in
   the backups folder -> "أمثلة القراءة" (this PC only). Fixed: this never worked in the app before (the image
   could not be read inside the app), and corrections made right before "حفظ وترحيل" were lost.

WHAT'S NEW IN v45 (sketch reading: 22 real sheets tested with the real OCR engine - 14/22 before, 22/22 now)
 - "عدد 2" written beside / under / above a panel (often with an arrow) is now that panel's quantity.
 - A size is matched to the nearest edge: a number close to the top/bottom edge is a width even when it is not
   centred (slanted pieces, 151/153), one close to a side is a length (narrow panels).
 - The "هذا الأوردر هام جداً" banner box and the box formed between two panels by a hole line are not glass pieces.
 - The millimetre rule ignores estimated sizes (one estimate made a whole sheet /10).
 - Second OCR pass on the red ink: red sizes the first pass missed or misread (red 20 read as letters) are found.
   Reading a page takes a few seconds longer.
 - Admin page: passwords are visible to the Admin again, as before v44.

WHAT'S NEW IN v44
 - Security: user passwords are kept only as salted hashes. The plain copy and the "show password" button on the
   Admin page are removed; old plain copies are deleted automatically at the first start. The Admin can still set
   a new password for any user (box next to the user name).

WHAT'S NEW IN v43
 - Labels in quick cut: "ملصقات القطع" no longer says "احسب خطة تقطيع أولاً" for a layout that was calculated while
   typing - it saves the layout and opens the labels.
 - Order rows in "م طولي (محيط)": measure = (length x 2 + width x 2) per piece x quantity.
 - FIX (important): saving a cutting layout reset the counters file, so the order serial (used in the piece
   barcodes) could start again from 1 and archived order numbers were forgotten. The counters are kept now, and
   the serial never goes below the highest one already used.
 - Cutting checks on "احسب التقطيع": invalid sizes (0, negative, under 1 cm), more than 2000 pieces in a row (only
   2000 are cut - now said clearly), a sheet row with quantity 0.
 - Small cutting jobs finish faster (about 0.5 s instead of 2.5 s for up to 12 pieces).
 - The daily summary banner shows at the bottom of the window (it covered the top buttons).
 - "m²" shows after the number in the cutting result lines.

WHAT'S NEW IN v42 (sketch reading fixes, tested with the real OCR engine on real sheets)
 - Short wide panels: the width written inside near the bottom (e.g. 102 / 88 / 122 under the hinges) was taken
   as "middle of the panel" and ignored, so the width was estimated (230). It is now read as the width.
 - A hinge circle + offset glued to the size by OCR ("O270" = hinge 2 + size 70) is split, so the size 70 is
   found (before: the hinge 10 became the length). The review panel shows 70 as a clickable number too.
 - Black hinge / hole numbers no longer mark a row orange when the sheet has red sizes.
 - A lone letter in the client name read from the sheet ("رمضان ا الفيومي") is removed.

WHAT'S NEW IN v41
 - The app reopens on the page you left (per user on this PC): after login you are back on the same page
   (orders sub-page, clients tab / other-clients group / selected client). Locked pages still ask for the password.
 - Restart: الحفظ والنسخ -> "🔄 إعادة تشغيل البرنامج": "إعادة تشغيل (بعد الحفظ)" saves open work, closes and reopens;
   "إغلاق بقوة وإعادة تشغيل" closes at once and reopens. If the page is frozen, right-click the window title bar
   (or Alt+Space): the same two items are there and work even when the page does not respond.

WHAT'S NEW IN v40
 - New other-clients group "عملاء صابر": in the order category bar (عميل آخر), in العملاء -> عملاء أخرى and in the
   move / execute choices. Same rules as the other groups: factory account yes, receivables / client accounts no.

WHAT'S NEW IN v39 (after a stress test: ~2,200 orders, 150 clients, moves, archive, deletes)
 - Order numbers from the archive: the number of the order you archived LAST is given to the next order first
   (before: the oldest archived number). Numbers from before the 7000 -> 0 restart are never reused.
 - Labels: big orders open about twice as fast (600 labels: 3.8 s -> 2 s; printing reuses the prepared QR codes).

WHAT'S NEW IN v38
 - Piece labels get a QR code for each piece (same code as the barcode, so receiving / cut scanning works the same).
   Labels page -> "الكود:" QR / باركود / الاتنين (default: both, saved per PC). QR needs a 2D (imager) scanner;
   a normal laser scanner reads only the barcode, so keep "الاتنين" or "باركود" with one of those.
   QR library: payload\qrcode.js (qrcode-generator, MIT license, works offline).

WHAT'S NEW IN v37
 - Piece label: the number moved from the top badge into the table as "رقم الأوردر" (6-1). The date (and notes)
   now show on every label size; small sizes (7x5, 10x5) shrink the text instead of hiding rows.

WHAT'S NEW IN v36
 - New piece label: dark-to-gold wave header with the logo, company name and "مصنع بيراميدز للزجاج والسيكوريت",
   piece number as order-piece (6-1 = order 6, piece 1), and a table: العميل, المقاس, نوع الزجاج, التاريخ,
   ملاحظات (notes only when the row has one). Small labels (e.g. 10x5) show client, size and type only.
 - الحفظ والنسخ -> "🖨 الطابعات (لهذا الجهاز)": pick the label printer and the normal printer once; printing then
   goes straight to them with no print window ("اختيار عند الطباعة" keeps the Windows dialog). Saved per PC.

WHAT'S NEW IN v35
 - Cut from stock, "إرجاع البقايا الكبيرة إلى المخزن": no more ↩ per piece. Remnants return to stock automatically
   with the cut. While the result is only a preview (calculated as you type) the card shows one button
   "✂ تقطيع وترحيل" (deducts the sheets + returns the remnants); after cutting it shows "✓ تم إرجاعها".
   The card also has "🏷 ملصقات القطع" (the same button stays at the top of the results).

WHAT'S NEW IN v34
 - Login: no "remember" box any more - the last user name on this PC is always filled in and the cursor waits in
   the password box. The password is never saved.

WHAT'S NEW IN v33
 - Login: "تذكر اسم المستخدم (بدون كلمة المرور)". Ticked, the user name is filled in on this PC next time and the
   cursor waits in the password box. The password is never saved. Untick it and log in to forget the name.
   Kept when Setup updates the app.

WHAT'S NEW IN v32
 - File review (مراجعة بيانات الملف) PDF / print: the totals are rows of the table (extras, old balance,
   المترحل, إجمالي الحساب, الواصل) ending with a big highlighted "الباقي" row - no more one-line summary.
 - New box "المترحل (رصيد مُرحّل)" in بيانات الكشف: added to the account total and الباقي; "ترحيل لحساب العميل"
   posts it as its own line (updated, never doubled; removed when the box is emptied).
 - "+ إضافة صف" there asks: 📐 مقاسات or ✏️ كلام عادي. A text row (item, qty, price, total, note) goes to
   "سطور إضافية", counts in the totals, prints in the PDF and posts to the client account. ✕ removes it.
   Typing in those rows no longer jumps out of the box.

WHAT'S NEW IN v31
 - PDF buttons save the file straight into the PDF folder you chose (الحفظ والنسخ -> مجلد ملفات PDF) with no
   save window; a short note shows where it was saved. The file is named after the document + date/time
   (a number is added instead of overwriting). No folder chosen -> Documents\Mohdaly PDF.

WHAT'S NEW IN v30
 - Order number is filled automatically on every new order (you can still type another one).
   Archive orders take no number. When an order is moved to the archive its number is given to the next new
   order first; after that the numbering continues from the highest number.
 - Client on the sketch: when it is the same as a saved client (also with different spaces) it is filled
   automatically; a similar name still asks you.
 - Label printer fix: the label size (10x10, 5x5, ...) is now really sent to the label printer (before, the
   printer could use its own default paper size). Set the same label size in the printer driver once
   (Printers -> the label printer -> Printing preferences -> paper/stock size) and calibrate the gap.

WHAT'S NEW IN v29
 - Order form "+ إضافة صف" asks: 📐 مقاسات or ✏️ كلام عادي. A text row has an item description, qty and amount
   (qty x amount). It is added to the client total (under إضافات المحل) but never to the factory account or labels.
 - Client account -> manual lines: "كلام عادي (بند + عدد + مبلغ)" now has a qty box (line = qty x amount).
 - The explanation line under the order category bar was removed.

WHAT'S NEW IN v28
 - "حفظ وترحيل": after a successful save the order form is cleared for the next order. A green bar keeps the
   last saved order one click away (👁 فتح / 🏷 ملصقات القطع).
 - "جديد" (in the form, at the bottom and "جديد / إعادة ضبط" at the top) on the orders page now just clears
   the form - no question / backup message. Saved orders are never touched.
 - "للأرشيف" is now available for every order in a client account, even when the factory already received
   pieces (the question tells you how many; the receiving record is kept). Closed invoices still block the move.

WHAT'S NEW IN v27
 - Order category above the upload box: عملاء المحل (default) / أرشيف / عميل آخر.
   * أرشيف: sizes not confirmed yet. Saved in العملاء -> الأرشيف only; NOT in the factory account or receivables.
     From there: تعديل (edit from the start), تنفيذ (posts at once to shop clients or other clients), حذف.
   * عميل آخر (choose: عملاء محمد احمد / عملاء محمد نبيل / عملاء أخرى): added to the factory account only,
     never to receivables or shop client accounts. Listed in العملاء -> عملاء أخرى (3 groups).
 - Move a saved order: from a shop client's orders (or the order form) -> للأرشيف (removed from the factory account,
   client account and receivables) or -> عميل آخر (removed from client account and receivables, stays in the factory).
   From عملاء أخرى: back to shop clients, change group, or to the archive. Every move is logged.
 - Image review: opens on any row (also rows typed by hand), one-click 👁 per row and an always-visible review button,
   page switcher, bigger view (⤢), ✕ hides it only until you open it again (or upload again).
   "➕ قطعة ناقصة": adds a missed piece - click a number for the width, another for the length.
 - After reading sketches: an alert when the client name on the image looks like a saved client
   (add to that client, or ignore).

WHAT'S NEW IN v26
 - New look "Chrome": silver background with soft moving colours, glass cards, shiny rainbow buttons, new font
   (Alexandria, works offline). The old gold look is still there: الحفظ والنسخ -> شكل البرنامج -> الكلاسيكي.

WHAT'S NEW IN v25
 - Keyboard: Ctrl+S save (on أوامر السيكوريت it asks first, because "حفظ وترحيل" posts to the client and factory
   accounts), Ctrl+N new, Ctrl+F the page's search box, Ctrl+K search everything, Esc closes any open window.
 - Ctrl+K: one box for a client name, an order number, a piece code / label barcode or a page name -> opens it.
 - Sketch upload: clicking into a row opens "المراجعة على الصورة": the page with the row's rectangle, the length
   (green) and width (red) it was read from, and every number as a box. Click a number -> عرض / طول / تجاهل.
 - A window row's quantity follows its panel until you change the window quantity by hand.
 - Optional (الحفظ والنسخ -> diagnostics): "حفظ التصحيحات كأمثلة اختبار" saves each corrected page (image + correct
   values) in the backups folder -> أمثلة القراءة, on this PC only.

WHAT'S NEW IN v24
 - Factory account: "دفعة للمصنع" can be added by the Accountant too.
 - Money forms say "أدخل المبلغ (الدفعة)" instead of "أدخل الطول والعرض".
 - Client page -> payment: with فودافون كاش a "رسوم تحويل 1%" box appears. Example: type 1500 -> المديونيات records 1500,
   the client's الواصل gets 1485 (1500 - 15); a live line shows the credited amount. The Receivables form is unchanged.
 - فودافون كاش حساب المحل -> تعديل: the amount of a received payment can be edited (and its 1%); the client account
   follows. The 1% box was removed from the add-expense form.
 - Excel statements updated automatically after every change: each client in <client-invoices folder>\<client>\
   "كشف حساب <client>.xlsx" and the factory in <backups folder>\حساب المصنع\"حساب المصنع.xlsx" (one sheet per month).
   الحفظ والنسخ -> "ملفات الإكسل" shows the last update and "تحديث كل الملفات الآن". A file open in Excel is updated
   once it is closed.

WHAT'S NEW IN v23
 - Statement import -> "ترحيل لحساب العميل": choose the client and the whole statement is posted to the client account
   in one step: the glass (one line), every extra line (حفر، مفصلة ...), the previous balance (قديم) and every الواصل
   as a payment with its date (also shown in المديونيات). Posting again updates the same lines and payments instead
   of adding them twice.
 - Factory account: new column "ملاحظات" (editable in edit mode, printed in PDF). The new-row form at the top and the
   ➕ insert row are now full rows like the normal ones: date, name, type, pieces, m², price / m², total (optional)
   and notes (Enter moves to the next field and saves on the last). A row with sizes is a normal glass row; an amount
   alone is a settlement; a note alone is a note line.

WHAT'S NEW IN v22
 - Order form: "جديد" button at the top of the form (same as the bottom one). Removing an uploaded page image never
   changes client, date, default glass type, notes, Agra or the order number.
 - PDF import of client statements / invoices (review page "مراجعة بيانات الملف"):
   * "الإجمالي" / "إجمالي العدد" total rows are no longer taken as glass pieces (plain dimension sheets too).
   * Columns: النوع · الطول · العرض · العدد · إجمالي الأمتار · سعر المتر · الإجمالي · ملاحظات (no الباقي / تاريخ الدفعة columns).
   * الواصل (with its date) and الباقي go to a statement box under the table, with extra lines (حفر، مفصلة منطبق،
     عود بو أسود ...), the previous balance (قديم) and totals: glass, extras, paid, remaining (calculated) and the
     sheet's own الباقي. PDF / print include it.
   * Amounts with thousands separators are read correctly (1,622); the size unit is inferred from the amounts
     (new "dm" unit), mirrored types fixed (ممشفاف10 -> 10 مم شفاف). Sending to the dimensions list keeps the price/m².
 - Dimensions list: the "الإجمالي الكلي" row shows only once a row has both sizes.
 - Sketches: red sizes win over black hole / hinge offsets when the sheet uses red; vertically written sizes (64, 78)
   are lengths; arrows stuck to numbers (64→) are removed; impossible sketch dates are ignored.
   14 real sheets read exactly (a "↔10↔" strip width that OCR cannot read is estimated and marked for review).
 - Factory account: one 10 mm card only (no duplicate "10 مم شفاف"), the monthly sales card removed; in edit mode
   Manager / Admin can type "مُرحّل من الشهور السابقة" (empty = automatic, later months follow); the new-line form
   (note / settlement, amount optional) is above the table and the new line is shown at the top; factory payments
   stay Manager / Admin only (the Accountant sees a lock note).
 - DOCUMENTATION.md updated.

WHAT'S NEW IN v21
 - Online reading (Gemini) removed completely: no API key, no online/offline selector, no "Gemini key" messages. A Gemini
   key saved by v18-v20 is deleted from the data folder at start-up. Sketches are read offline only:
   RapidOCR -> Windows OCR (inside the app) -> manual entry.
 - Narrow strips / "تكاية" labels: numbers pointed at by "تكاية ..." labels (supports, locks, hinges, e.g. 221 / 101)
   are never panel sizes, and every number inside a narrow strip counts as a length, so a 10 cm strip reads 10 x 239.
   A piece whose read sizes contradict its drawn shape (tall drawing, length < width) is marked for review.
   Tested on 13 real sheets: 13/13 exact.
 - Glass type comes from the glass-type cell with its colour (e.g. "10 مم شفاف"), never from التخريم (e.g. 25 مم):
   only 3-19 mm counts as glass thickness. "10 مم شفاف" uses the same price as "10 مم".
 - Client: numbers or sizes are never put in العميل. A clean name read from the sketch fills the field only when it
   matches a saved client; otherwise it is offered as a button ("استخدام «...»") next to the field.
 - Reading diagnostics moved to الحفظ والنسخ -> "تشخيص قراءة الرسومات (OCR)": engine status, last RapidOCR error,
   page-by-page history (time, user, file / page, engine, reason, exact error, duration), "الأخطاء فقط",
   "إعادة فحص المحرك", "مسح السجل" (Admin). The order form only shows a short result message.
 - Recovery: a failed page is retried once at once; a RapidOCR start failure is tried again after 20 s (or at once with
   "إعادة فحص المحرك"); each page is handled on its own, so one bad page or file never stops a batch (tested: 26
   pages incl. one damaged file -> 25 read, the damaged one logged).
 - Top "جديد / إعادة ضبط" now resets the page in use: on أوامر السيكوريت it clears the order form (asks first when
   something is entered; saved orders are not touched); cutting pages, dimensions list and the review page as before.
WHAT'S NEW IN v20
 - Sketch reader: colour is no longer needed. Each drawn rectangle is a piece; every number above / below it is a
   width, every number beside its left / right edge (inside near the edge or just outside) is a length, and the
   LARGEST width and LARGEST length are taken (bounding size; slanted pieces; hole / hinge offsets are smaller).
   Tested on 12 real sheets: 12/12 exact in colour, 11/12 after converting them to black and white (one OCR misread).
 - Window cut-outs (a rectangle drawn inside a panel, شباك) are now extracted as their own rows with their own width,
   length and the quantity of their panel, marked "🪟 شباك", and counted in the customer total (same glass type / rate).
   Example: "8 + 2 شباك" sheet -> 8 panels + 2 window rows = 10 pieces.
 - Two sizes written either side of a panel border and read as one token (e.g. 217.5217.5) are split.
 - Gemini instructions updated the same way (any colour, largest width / length, windows as separate rows with
   window = true and the panel's quantity).
WHAT'S NEW IN v19
 - Fix: the offline engine (RapidOCR) failed on every page and the app fell back to Windows OCR. Error was
   "ArgumentException: parsing "[O?-U?]" - [x-y] range in reverse order": Arabic characters in Setup's program source
   were garbled by Windows PowerShell 5.1 (file without BOM read as ANSI). Setup is now pure ASCII (\uXXXX escapes);
   the Gemini instructions were garbled the same way and are fixed too.
 - The exact RapidOCR error is now shown: tooltip (ⓘ) and "تفاصيل الخطأ" under the engine line after an upload, an
   "ocr error" entry in النشاط والمراجعة, and "آخر خطأ في RapidOCR" on the Admin page.
 - Sketch reader: only the OUTER size of each panel (width above/below, length beside it). Red sizes on a sheet are
   the panel sizes; black hole / hinge / offset sizes are ignored; a window cut-out drawn inside a panel and its sizes
   are ignored (the panel is kept); slanted panels take the largest width and the largest length; "عدد N" inside a
   panel is its quantity. Tested on 12 real sheets: 12/12 exact with RapidOCR (Windows OCR backup: 9/12, it misreads
   some digits). Sheets without red sizes use the earlier reader.
 - RapidOCR reads boxes like "2 عدد" and "97" correctly (number + Arabic word merged; one stray letter ignored).
 - The Gemini instructions describe the same sheet format (red outer sizes, ignore black / cut-out sizes, largest
   side on slanted panels, عدد N).

WHAT'S NEW IN v18
 - Dual OCR for sketches (أوامر السيكوريت upload) and scanned PDF dimension lists:
   1. Online (primary): Google Gemini API, model gemini-2.5-flash (changeable), structured answer: rows (length cm,
      width cm, qty, unsure), client, date, glass type + add-ons (خطوط / لوجو / سادة / طباعة), أجرة, notes, piece count.
      Called from the Windows app itself (15 s limit); the web page never sees the key.
   2. Offline: RapidOCR (PaddleOCR PP-OCRv4 text detection + Arabic PP-OCRv3 and English PP-OCRv5 recognition) on
      Microsoft ONNX Runtime 1.20.1, then Windows OCR as a backup.
   3. If everything fails: the cursor goes to the first empty size cell for typing (Enter flow unchanged).
 - Automatic switching: no key / no internet / quota or rate limit / timeout / error -> offline. Choice next to the
   upload box: "تلقائي" (default), "أونلاين فقط", "أوفلاين فقط" (saved per user). After each upload a line shows which
   engine read the pages and why it switched; "⏹ إيقاف القراءة" stops reading without blocking the form.
 - Admin page -> "قراءة الرسومات (OCR)": Gemini API key (stored encrypted in the app data, never in the app files or on
   GitHub), model name, "اختبار الاتصال", engine status. Privacy: online mode sends sketch images to Google.
 - Setup (internet once): downloads the OCR models (~22 MB, SHA-256 pinned) and the ONNX Runtime package from
   nuget.org (~110 MB download, 12 MB kept, Microsoft signature + SHA-256 checked). It also installs the Microsoft
   Visual C++ runtime if it is missing or older than 14.40 (Windows asks for permission once). Offline PCs: put
   det.onnx, ar_rec.onnx, ar_dict.txt, en_rec.onnx, en_dict.txt and microsoft.ml.onnxruntime.1.20.1.nupkg in
   assets\ocr\ before running Setup. If any of this is missing, the app still works with Windows OCR.

WHAT'S NEW IN v17
 - المديونيات -> طرق الدفع -> "فودافون كاش حساب المحل":
   * "رسوم تحويل 1%" tick box (off by default) when adding an expense: 1% of the amount is taken from the wallet too.
   * New column "رسوم 1%", a "رسوم التحويل (الشهر)" card and a fee total; the running balance and "الإجمالي في المحفظة"
     include the fees. The month clean-up carry keeps the same wallet balance.
   * "تعديل" button at the top: edit mode for the sheet. Change the date, description, amount or 1% fee of any expense,
     or switch the 1% fee on/off for a received payment; balances and fees are recalculated at once. (A received
     amount itself is still changed from the client account.)
   * Every change is written to "النشاط والمراجعة" with the user, the old -> new value and the old -> new 1% fee.

WHAT'S NEW IN v16
 - No machine lock any more. Every permission and page is decided only by the role of the user who logs in
   (Admin / Manager / Accountant), so the app behaves the same on every computer.
 - Data files, backup folders and .mgbak backup files now use one portable encrypted format: a backup made on one PC
   can be restored on any PC running this version. The installed app folder can also be copied to another PC.
 - Existing data is converted automatically the first time v16 starts on each PC (nothing to do; nothing is lost).
   Old-format .mgbak files made by an older version still open only on the PC that made them: run the new Setup on
   that PC first, then make a new backup file there.
 - Note: the data is no longer tied to the PC's Windows key. Anyone who can copy the data folder and has this app can
   read it, so protect the Windows account and the backup folders.

WHAT'S NEW IN v15
 - إدارة المخزن: the Accountant now has the warehouse page (add, edit, delete sheets, print / PDF) with no price or value
   columns. Advanced cutting settings (cut thickness, smallest reusable remnant, piece rotation, sheet rotation) are open
   to every role on every PC; a role change or a fresh Setup on another PC no longer locks them. Setup also clears the
   Windows "downloaded" mark from a package copied from another PC.
 - Cutting: new switch "تدوير اللوح تلقائياً" (Advanced): the sheet is also tried with length and width swapped and that
   layout is used only when it wastes less (sheets marked "↻ اللوح مُدار"). A "أفضل ترتيب للقص" card shows the lowest
   waste % and every variant tried (normal / rotated pieces / rotated sheet). "القطع المتبقية من الألواح" lists every
   remaining piece from smallest to largest with its size, area, sheet and status.
 - تفصيل من المخزن: a layout is saved when you press احسب, "حفظ التفصيل", print, PDF, image, labels or the client
   invoice. Remnants with both sides >= "أقل ضلع للبقايا المُرجعة" go back to stock automatically and are offered for the
   next cuts. Open a saved layout from the history, change it and press احسب: the same layout, its stock deduction and
   its returned remnants are updated (no double deduction). "تراجع عن الخصم" also takes the returned remnants back.
 - Day filter next to month / year: orders list, factory account (rows and payments, print included), receivables
   collections and payment-method ledgers.
 - Factory account edit mode (وضع التعديل): ➕ on any row inserts a new row right after it (same date), not only at the end.
 - Login screen redesigned: dark olive / brown / gold card, sharp logo with gold ring, name and tagline, language button
   inside the card.

WHAT'S NEW IN v14
 - Month / year filters (orders, factory account, receivables, client statement, monthly archive) list only the
   months and years that exist in the records, with "هذا الشهر" for a quick jump. Factory receiving has a day list
   built from the receiving records ("اليوم" first). Date fields used for entering data keep the calendar.
 - Closed months stay inside the app after they are archived to the computer. Automatic trimming was removed
   (payments list, activity log, accessories log, saved dimension lists, label-scan records).
 - الحفظ والنسخ -> "تنظيف البيانات القديمة" (Admin only, password): choose a closed month and what to remove
   (closed invoices, finished orders, factory entries, payments & wallet entries, logs). A full backup is taken and
   PDFs are saved in each month's folder first; only what was saved is removed. Balances do not change: factory and
   wallet history up to that month become one "رصيد مُرحّل" line.
 - Orders: Accountant, Manager and Admin can all create, edit and now delete an order (only while its invoice is
   open and no pieces were received from the factory).

WHAT'S NEW IN v13
 - المديونيات: the Accountant now has the page (unlocked with the Accountant's own password, like the Manager):
   balances, collections, payment-method sheets, recording a client payment directly on the page, and adding,
   editing (✎) or deleting expenses in "فودافون كاش حساب المحل" (the wallet total updates).
 - استلام المصنع: type or scan the order number alone -> the whole order is shown (pieces / received / remaining);
   Enter again (or the button) confirms receipt of all remaining pieces. Piece codes and labels work as before.
 - العملاء: a second click closes what is open (the selected client and its statement, an order view, a closed sheet).
 - Example texts removed from the screens (pricing works exactly the same).
 - Order numbers: whole numbers 0 to 7000. After 7000 the numbering starts again from 0; a number cannot be reused
   inside the same round (the app offers to open the existing order instead). The order form shows the next number.
   Piece numbers stay "order - piece" in the same order as the rows of the order/invoice; label barcodes use the
   app's internal serial, so they never clash between rounds.

WHAT'S NEW IN v12
 - Monthly archive: at the start of each month (first Admin/Manager login) the previous month is saved inside the
   backups folder as:
     <backups>\2026-11 نوفمبر 2026\
        Mohdaly-Backup-....mgbak                    (full encrypted backup)
        حساب المصنع\حساب المصنع - 2026-11.pdf
        المديونيات\المديونيات - 2026-11.pdf
        الأوامر\الأوامر - 2026-11.pdf
        العملاء\<اسم العميل>\الفواتير المنتهية\<اسم العميل> - <تاريخ الانتهاء>.pdf
   Admin/Manager can also re-save any month from "الحفظ والنسخ" (it replaces that month's files).
   A manually closed invoice is saved in <invoices folder>\<اسم العميل>\الفواتير المنتهية\<اسم العميل> - <التاريخ>.pdf
 - New page "الحفظ والنسخ" (Accountant, Manager, Admin): save locations (backups / invoices / PDF exports), the backups
   list, "back up now" and the monthly archive folders. Restore, wipe and user management stay on the Admin page only.
 - "الكشوفات المنتهية" tab removed (closed sheets stay available under each client).
 - "عملاء السيكوريت" is now "العملاء": search/pick a client to see the full account statement and all the client's orders.
   Orders open there in view-only mode; editing is done from the Orders page only ("فتح في صفحة الأمر").
 - تفصيل من المخزن: a new card adds the cut sizes to a client account (existing client, similar-name suggestion, or a new
   client). The Accountant can enter the price per m² or per size; line totals and the grand total are calculated.
   "PDF فاتورة" / print gives an invoice-style table (logo, client, date, sizes, counts, m², prices, total).

WHAT'S NEW IN v11
 - Factory account statement (كشف حساب المصنع): rows run oldest -> newest. Each order's waterjet metres, openings and
   other add-ons are listed right under it. The "تعديل" button opens edit mode: pieces, m², price, total and add-on
   amounts become editable (edited values are marked orange, ↺ returns a row to automatic), and a settlement line
   (تسوية: + or - amount with a note) can be added. Every edit is written to the audit log.
 - Enter in data-entry tables (order items, waterjet, openings, extras, dimensions) moves to the next cell; on the last
   cell of a filled row it adds a new row and puts the cursor in it.
 - Client payments: "طريقة الدفع" list (نقدي / فودافون كاش حساب المحل / فودافون كاش آخر / إنستا باي / شيك) instead of the note.
   المديونيات -> "حسب طريقة الدفع": total per method and a ledger per method. The shop Vodafone Cash sheet has
   expenses (مصروف) that reduce "الإجمالي في المحفظة", with a running balance and carry-in from earlier months.
 - Prices: new type "طباعة"; a price table for add-on types (خطوط / لوجو / سادة / طباعة). The add-on price is added to
   the base glass price automatically (10 مم 1100 + خطوط 200 = 1300 per m²). The order form shows the rate used and has
   "سعر متر خاص لهذه الفاتورة" to override the rate for that invoice only (saved prices do not change).
   The factory side keeps using the base glass price.
 - Admin: wipe has an option "حذف حسابات المستخدمين الآخرين" (unticked = all accounts kept; ticked = only Admin accounts kept).
 - Power-cut safety: the cutting screen's inputs are saved every step; after an unexpected shutdown you are offered
   "استعادته" or "تجاهل" at login.
 - Admin -> folders: choose the folders for backups, client invoices archive and PDF exports (📁 button opens a folder
   picker; each folder is checked for write access before saving). PDF save dialogs open in the chosen folder.

WHAT'S NEW IN v10.2
 - Admin page (Admin only) -> "Data & backups":
   * Create backup file: saves one .mgbak file in Documents\MohdalyBackups (encrypted; from v16 it opens on any PC).
   * Upload & restore: choose a .mgbak file; a safety backup is taken first, then the data is replaced exactly.
   * Wipe all data: step 1 take a backup now; step 2 (within 15 minutes) type the phrase + your password and confirm.
     User accounts and core settings are kept so you can log in again.
 - The shop-extras explanation line is removed (the add-on pricing itself is unchanged).

WHAT'S NEW IN v10.1
 - Closed invoices (الفواتير المغلقة): each row has View (items, payments, discount, remaining), Print and PDF.
 - The Accountant can add new Securit accessories from the accessories page (no edit, delete or prices).
 - The window title bar uses the app's dark brown/gold colours (Windows 11; Windows 10 shows a dark title bar).

WHAT'S NEW IN v10
 - Sketches: thickness is shown as "10 مم" (+ خطوط / لوجو / سادة when written). Each page image has a ✕ to remove it
   (with or without the rows read from it). A red warning appears when the client name differs between uploaded images.
 - Clients: a name close to an existing client (ignoring numbers, - / . and spaces) is never added silently; you choose
   "add to the existing client" or "create a new client".
 - Order form: the piece-options block is removed; no row is ever excluded. Glass-type quick buttons: خطوط / لوجو / سادة only.
   Waterjet is split into "م طولي" (price per metre) and "الفتحات" (price per opening); factory: per metre / per opening.
 - Cut from inventory: shows the main sheet size; when other sizes in stock fit the work you are asked
   "استخدامها" or "الاكتفاء باللوح".
 - Monthly closing: on a new month each client's invoice closes automatically and only the remaining balance opens the
   new month; the factory page shows the balance carried from previous months + this month. Month/Year filters on
   factory, client statement, receivables and saved orders (default: current month).

WHAT'S NEW IN v9
 - Upload: click the upload box to open the file picker window (add, reorder, remove, then "Read & fill"), or drag files straight onto it.
   Glass type is written the shop way (10مم -> 10 مللي) plus any description on the sketch (شفاف / خطوط / لوجو ...);
   quick buttons add a description. The client statement now shows the glass type of each order.
 - Order form: glass pieces first; piece options (الدوبل / الشطف / الخرزان / السملي / ثقب) in their own section lower down.
   The pricing block for processes is removed. Shop extras are added to the client's meter rate (500 + 200 = 700);
   the factory keeps the base glass rate. Waterjet: per meter or per opening only. The small-pieces section is removed
   (remnants returned to inventory are used automatically when cutting from stock).
 - Price tables (client and factory): add, rename or delete any row; Enter moves to the next cell, Enter on the last cell adds a row.
 - Factory section: Print and Export PDF work again (still password protected). Dashboard cards: Agra meters, 10 mm meters,
   and every glass type above 10 m² this month; click a card to filter.
 - Factory receiving: two tabs. "ما تم استلامه" opens on today's date with pieces/area received; scan or type 400-1,
   Enter = check, Enter again = confirm. "المتبقي في المصنع" shows pieces and m² still at the factory and the open orders.
 - Invoice header shows the logo and a correct date. Receivables page renamed "المديونيات والمستحقات الخارجية".
 - Manager: a red/blue banner appears at the top as soon as an alert arrives (low stock, Accountant actions, daily summary).

WHAT'S NEW IN v8
 - Sketch reader: uploaded sketches are read automatically. Each drawn rectangle = one piece; the number on its side = length,
   the number above/below it = width; hole/cutout callouts inside or beside a piece are ignored; "x2" inside a piece = quantity.
   The header table (اسم العميل / التاريخ / نوع الزجاج / عدد القطع / ملحوظة / التخليع) fills client, the sketch's own date,
   glass type, notes, and checks the piece count. The word أجرة anywhere marks the order as Agra.
 - Arabic OCR fix: Arabic text from Windows OCR is no longer damaged on its way into the app (re-run Setup to install the fix).
   If Windows has no Arabic OCR language, run Install-Arabic-OCR.bat once (asks for admin, uses Windows Update).
 - Click a page image to open it full screen inside the app: zoom (+ / - / wheel / double-click), drag to pan, arrows for next page.

WHAT'S NEW IN v7
 - Securit orders: drag & drop many images / PDF pages at once. The sketch header is read for client name, the ORIGINAL date
   on the sketch, glass thickness/type (e.g. 10mm) and the word Agra (أجرة); length, width and quantity are kept apart.
   Unsure rows are highlighted - always review before saving.
 - Factory receiving: scan a label OR type the code (e.g. 400-1). Enter = show the piece (size, glass, client),
   Enter again = confirm receipt. Already-received pieces are warned.
 - Factory section has two tabs: Factory account and Factory prices. Inside the locked section the Accountant can see
   and update factory prices; new factory records take these prices automatically and records still without a price are filled.
   Factory payments are still entered by the Manager/Admin. Shop extras never reach the factory record.

FROM v6
 - Cutting: every plan numbers its pieces 1,2,3... (left->right, top->bottom, sheet by sheet; restarts at 1 for each plan).
   Optional private order no. + glass type -> "Piece labels" button: label shows "Order 400 - Piece 5", L x W, glass type, barcode.
   Label sizes 10x10, 5x5, 10x5, 7x5 or custom. Pick a dedicated label printer once (saved on this PC); reports still use the normal printer.
   Scan a label with a USB barcode scanner (keyboard mode, Enter suffix) -> piece marked "Cut" (green), duplicates warned (orange).
 - Small pieces (offcuts): enter them under the pieces list; they are used first to save full sheets, unless the piece fits
   inside a full sheet that is being cut anyway.
 - Securit orders: private order no. (never written to the factory account), batch upload of many images/PDF pages as one order,
   hole/cutout rows ignored, unit per row (m2 / linear m / piece), Double / Bevel / Kharazan / Samli, Waterjet (client price per m,
   factory by meter / opening / m2), shop extras (client only), Agra orders (client price for the client, Agra cost for the factory).
   Saving posts to: client account + factory account + factory pending balance. Similar client names are flagged.
 - Client account: Total account / Received / Shop owner discount / Remaining. Closing an invoice locks it; any remainder rolls
   over as the opening balance of the next invoice. A PDF copy goes to Documents\MohdalyClients\<client> (folder set by Admin).
 - Factory (password re-entry each time, no print/PDF): Date, Operation name, Type, Pieces, Total meters, Meter price, Total;
   filters; this month's meters / paid / remaining / sales. Prices hidden from the Accountant.
 - Factory receiving: scan or tick pieces, save received batches, see what is still held at the factory.
 - Receivables (Manager/Admin, password re-entry): money outside per client and collection movements.
 - Manager notifications (bell + Windows notification), low-stock alerts (glass + Securit warehouse), daily summary at a set time.
 - Safety: every save is written to a temp file, flushed to disk, then swapped in (previous copy kept as .bak and used if the
   main file is damaged by a power cut). Full backup every 14 days, cache cleanup every 10 days (both adjustable by Admin).

DATA in C:\Users\<you>\AppData\Local\MohdalyForGlass (encrypted, portable between PCs from v16). Backups: Documents\MohdalyBackups.
