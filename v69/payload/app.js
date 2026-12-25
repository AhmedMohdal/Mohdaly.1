
(()=>{const L=document.getElementById&&document.getElementById("launch");if(!L)return;const end=()=>{if(L.parentNode)L.parentNode.removeChild(L)};L.classList.add("go");L.addEventListener("animationend",e=>{if(e.target===L)end()});setTimeout(end,4500)})();
const L={en:{app:"Mohdaly for Glass",tag:"Smart glass cutting layouts, less waste",tQ:"Quick cutting",tInv:"Inventory",tCut:"Cut from inventory",sheets:"Stock sheets",panels:"Panels you need",len:"Length (cm)",wid:"Width (cm)",qty:"Qty",addSheet:"+ Add sheet size",addPanel:"+ Add panel",opt:"Optimize",adv:"Advanced",kerf:"Cut thickness (cm)",minrem:"Smallest reusable remnant (cm)",rot:"Allow rotating panels",keys:"Enter: add row · Ctrl+Enter: optimize",newB:"New / Reset",hist:"History",clearH:"Clear history",restore:"Restore",histEmpty:"Your jobs will appear here as a conversation.",searchH:"Search name, type, size, date…",jobPh:"Job / customer name (optional)",noMatch:"No matching entries.",ren:"Rename",shS:"sheets",pcsS:"pcs",need:"Sheets needed",util:"Utilization",waste:"Waste",usedA:"Used area",wasteA:"Waste area",stock:"stock",rem:"Reusable remnants",png:"Save image",pdf:"PDF",print:"Print",again:"Try another layout",sheet:"Sheet",used:"Used",unfit:"These panels don’t fit any sheet: ",empty:"Enter your sizes, then press Optimize.",noin:"Add at least one sheet and one panel.",unl:"∞",busy:"Working…",off:"Offcuts",pcs:(u,n)=>`Pieces used: ${u} of ${n} total`,gType:"Glass type",addStock:"Add to stock",add:"Add",total:"Total",invGrid:"Stock",tp:"Type",area:"Area (m²)",pick:"Choose a glass type",avail:"Available in stock",noStock:"No stock for this type. Add glass in Inventory first.",noTypes:"No glass in inventory yet. Add stock in the Inventory tab.",cutNote:"Optimize cuts these panels and deducts the used sheets from the inventory.",dedT:s=>`Deducted from inventory: ${s}`,undo:"Undo deduction",undone:"Deduction undone.",lockType:"Press New / Reset to start another job before changing the glass type.",better:(a,b)=>`Better layout found: waste ${a}% → ${b}%`,noBetter:a=>`No better layout found. Waste stays ${a}%.`,alt:a=>`Alternative layout (waste ${a}%).`,pdfOk:"PDF saved",pdfFail:"PDF was not saved",pdfBrowser:"Opening the print dialog (save as PDF there).",phType:"Glass type",defType:"Glass",invBad:"Enter length and width.",invEmpty:"No stock yet. Add your first sheet above."},
ar:{app:"Mohdaly for Glass",tag:"خطط قص ذكية بأقل هدر",tQ:"قص سريع",tInv:"إدارة المخزن",tCut:"تفصيل من المخزن",sheets:"ألواح الزجاج الخام",panels:"القطع المطلوبة",len:"الطول (سم)",wid:"العرض (سم)",qty:"العدد",addSheet:"+ إضافة مقاس لوح",addPanel:"+ إضافة قطعة",opt:"احسب التقطيع",adv:"إعدادات متقدمة",kerf:"سماكة القطع (سم)",minrem:"أصغر بقايا صالحة (سم)",rot:"السماح بتدوير القطع",keys:"Enter: إضافة صف · Ctrl+Enter: احسب",newB:"جديد / إعادة ضبط",hist:"السجل",clearH:"مسح السجل",restore:"استرجاع",histEmpty:"ستظهر مهامك هنا كمحادثة.",searchH:"ابحث بالاسم أو النوع أو المقاس أو التاريخ…",jobPh:"اسم الطلب أو العميل (اختياري)",noMatch:"لا توجد نتائج مطابقة.",ren:"إعادة تسمية",shS:"ألواح",pcsS:"قطعة",need:"ألواح مطلوبة",util:"نسبة الاستخدام",waste:"نسبة الهدر",usedA:"المساحة المستخدمة",wasteA:"مساحة الهدر",stock:"المخزون",rem:"بقايا صالحة",png:"حفظ صورة",pdf:"PDF",print:"طباعة",again:"جرّب تخطيطاً آخر",sheet:"لوح",used:"مستخدم",unfit:"هذه القطع لا تناسب أي لوح: ",empty:"أدخل المقاسات ثم اضغط «احسب التقطيع».",noin:"أضف لوحاً وقطعة واحدة على الأقل.",unl:"∞",busy:"جارٍ الحساب…",off:"القصاصات",pcs:(u,n)=>`القطع المستخدمة: ${u} من ${n} إجمالاً`,gType:"نوع الزجاج",addStock:"إضافة إلى المخزن",add:"إضافة",total:"الإجمالي",invGrid:"المخزن",tp:"النوع",area:"المساحة (م²)",pick:"اختر نوع الزجاج",avail:"المتوفر في المخزن",noStock:"لا يوجد مخزون لهذا النوع. أضف زجاجاً في إدارة المخزن أولاً.",noTypes:"لا يوجد زجاج في المخزن بعد. أضف مخزوناً من تبويب إدارة المخزن.",cutNote:"عند الضغط على «احسب التقطيع» يتم تفصيل القطع وخصم الألواح المستخدمة من المخزن.",dedT:s=>`تم الخصم من المخزن: ${s}`,undo:"تراجع عن الخصم",undone:"تم التراجع عن الخصم.",lockType:"اضغط «جديد / إعادة ضبط» لبدء مهمة أخرى قبل تغيير نوع الزجاج.",better:(a,b)=>`تخطيط أفضل: الهدر ${a}% ← ${b}%`,noBetter:a=>`لا يوجد تخطيط أفضل. يبقى الهدر ${a}%.`,alt:a=>`تخطيط بديل (الهدر ${a}%).`,pdfOk:"تم حفظ ملف PDF",pdfFail:"لم يتم حفظ ملف PDF",pdfBrowser:"سيتم فتح نافذة الطباعة (احفظ كـ PDF منها).",phType:"نوع الزجاج",defType:"زجاج",invBad:"أدخل الطول والعرض.",invEmpty:"لا يوجد مخزون بعد. أضف أول لوح من الأعلى."}};
Object.assign(L.en,{loginT:"Sign in",user:"Username",pass:"Password",signin:"Sign in",badLogin:"Wrong username or password.",locked:s=>`Too many attempts. Try again in ${s}s.`,logout:"Switch user / Log out",rAdmin:"Admin",rManager:"Manager",rAcc:"Accountant",
tDim:"Dimensions list",tAccR:"Securit Accessories",tAccM:"Accessories warehouse",tAdm:"Admin",loading:"Loading…",
company:"Company name",currency:"Currency",meter:"Measure basis",mArea:"Area (m²)",mPer:"Perimeter (m)",coreT:"Core settings",save:"Save",saved:"Saved.",
dimT:"Dimensions list",dimName:"List name / customer",type:"Glass type",pcM:"Per piece",totM:"Total",unitP:"Price",pcP:"Piece price",lineT:"Line total",grand:"Grand total",totQ:"Total quantity",addRow:"+ Add row",importPdf:"Import PDF",toCut:"Send to cutting",saveList:"Save list",clr:"Clear",savedLists:"Saved lists",load:"Open",del:"Delete",
pm2:"Price per m² (sheets)",matCost:"Material cost",priceS:"Price / sheet",valT:"Total value",
aQty:"Quantity",aDesc:"Description",aBrand:"Brand",aColor:"Color",all:"All",srch:"Search…",pull:"Pull",pullQ:"Quantity",pullOk:"Confirm",pulled:(n,r)=>`Pulled ${n}. Remaining: ${r}`,noStockQ:"Not enough stock for this quantity.",logT:"Pull log",atT:"Date & time",byT:"By",itemT:"Item",accAdd:"Add item",accRO:"Quick search (read-only)",accNone:"No items.",
usersT:"Users",addUser:"Add user",role:"Role",delU:"Delete",chPw:"Change password",newPw:"New password",showPw:"Show",hidePw:"Hide",dataBy:"Data by user",auditT:"Audit trail",noData:"No data.",cby:"Created by",pwSet:"(set at install)",uExists:"Username already exists.",uNeed:"Enter username and password.",lastAdmin:"You cannot delete yourself or the last admin.",
revT:"Review parsed sheet",revFile:"File",unit:"Unit",inc:"Use",conf:"Confirm & cut",toDims:"Send to dimensions list",cancel:"Cancel",scanMsg:"This PDF looks scanned (no text layer). Text recognition (OCR) is not built into this version, so the page images are shown for manual entry.",parsedN:n=>`${n} items read`,chk:"Check",sheetNeed:"Enter the stock sheet size (length × width) to cut.",multiType:"Several glass types found; cutting here ignores the type.",pdfErr:"Could not read this PDF.",pdfDesk:"PDF import works in the desktop app.",pages:"Page images",noPerm:"Not allowed for your role.",exportPdf:"PDF",usedBy:"Entered by"});
Object.assign(L.ar,{loginT:"تسجيل الدخول",user:"اسم المستخدم",pass:"كلمة المرور",signin:"دخول",badLogin:"اسم المستخدم أو كلمة المرور غير صحيحة.",locked:s=>`محاولات كثيرة. حاول بعد ${s} ثانية.`,logout:"تبديل المستخدم / خروج",rAdmin:"الآدمن",rManager:"المدير",rAcc:"المحاسب",
tDim:"قائمة المقاسات",tAccR:"إكسسوارات سيكوريت",tAccM:"مخزن الإكسسوارات",tAdm:"الإدارة",loading:"جارٍ التحميل…",
company:"اسم الشركة",currency:"العملة",meter:"أساس القياس",mArea:"المساحة (م²)",mPer:"المحيط (م)",coreT:"الإعدادات الأساسية",save:"حفظ",saved:"تم الحفظ.",
dimT:"قائمة المقاسات",dimName:"اسم القائمة / العميل",type:"نوع الزجاج",pcM:"للقطعة",totM:"الإجمالي",unitP:"السعر",pcP:"سعر القطعة",lineT:"إجمالي البند",grand:"الإجمالي الكلي",totQ:"إجمالي العدد",addRow:"+ إضافة صف",importPdf:"استيراد PDF",toCut:"إرسال إلى التقطيع",saveList:"حفظ القائمة",clr:"مسح",savedLists:"القوائم المحفوظة",load:"فتح",del:"حذف",
pm2:"سعر المتر المربع (الألواح)",matCost:"تكلفة الخامات",priceS:"سعر اللوح",valT:"إجمالي القيمة",
aQty:"العدد",aDesc:"البيان",aBrand:"الماركة",aColor:"اللون",all:"الكل",srch:"بحث…",pull:"سحب",pullQ:"الكمية",pullOk:"تأكيد",pulled:(n,r)=>`تم سحب ${n}. المتبقي: ${r}`,noStockQ:"الكمية غير متوفرة في المخزن.",logT:"سجل السحب",atT:"التاريخ والوقت",byT:"بواسطة",itemT:"الصنف",accAdd:"إضافة صنف",accRO:"بحث سريع (للقراءة فقط)",accNone:"لا توجد أصناف.",
usersT:"المستخدمون",addUser:"إضافة مستخدم",role:"الصلاحية",delU:"حذف",chPw:"تغيير كلمة المرور",newPw:"كلمة مرور جديدة",showPw:"إظهار",hidePw:"إخفاء",dataBy:"البيانات حسب المستخدم",auditT:"سجل العمليات",noData:"لا توجد بيانات.",cby:"أنشأه",pwSet:"(حُددت عند التثبيت)",uExists:"اسم المستخدم موجود بالفعل.",uNeed:"أدخل اسم المستخدم وكلمة المرور.",lastAdmin:"لا يمكنك حذف نفسك أو آخر آدمن.",
revT:"مراجعة بيانات الملف",revFile:"الملف",unit:"الوحدة",inc:"استخدام",conf:"تأكيد وتقطيع",toDims:"إرسال إلى قائمة المقاسات",cancel:"إلغاء",scanMsg:"هذا الملف يبدو ممسوحاً ضوئياً (بدون طبقة نصية). التعرّف على النص (OCR) غير مضمّن في هذا الإصدار، لذلك تُعرض صور الصفحات للإدخال اليدوي.",parsedN:n=>`تمت قراءة ${n} بند`,chk:"راجع",sheetNeed:"أدخل مقاس اللوح الخام (الطول × العرض) للتقطيع.",multiType:"تم العثور على أنواع زجاج متعددة؛ التقطيع هنا يتجاهل النوع.",pdfErr:"تعذّرت قراءة هذا الملف.",pdfDesk:"استيراد PDF يعمل في نسخة سطح المكتب.",pages:"صور الصفحات",noPerm:"غير مسموح لصلاحيتك.",exportPdf:"PDF",usedBy:"أدخله"});
Object.assign(L.en,{rows:"rows"});Object.assign(L.ar,{rows:"صفوف"});
Object.assign(L.en,{tCl:"Securit Clients",tDone:"Completed sheets",tFac:"Securit Factory",tRep:"Reports",tAud:"Activity & audit",hello:n=>`Welcome, ${n}`,confirmOk:"Confirm",resetQ:"Start a new job? Current inputs and results will be cleared (an automatic backup is saved first).",resetOk:"Backup & reset",jbRestore:"Restore last backup",delQ:n=>`Delete "${n}"? This cannot be undone.`,
selSheet:"Select the stock sheet size(s) to cut from.",multiWarn:"Notice: several sizes exist for this glass type. Tick the sheets you want to use in this cut.",zeroTag:"out of stock",zeroWarn:"This plan relies on sheets with zero stock:",shp:"Sheet price override (optional)",
partial:"partial results",capT:"Not enough sheets in stock.",capMsg:(n,k)=>`${n} piece(s) could not be placed. About ${k} more sheet(s) are needed. Cost and waste below are partial.`,nofitMsg:n=>`${n} piece(s) do not fit any sheet size:`,suggMsg:(p,s,a,b)=>`Piece ${p} does not fit. Closest sheet ${s}: reduce length by ${a} cm and width by ${b} cm, or use a larger sheet.`,
ign:n=>`${n} row(s) with blank or zero size were ignored.`,wasteExp:(a,p,s)=>`Waste ${a} m² (${p}%) = the part of the ${s} m² of sheets that is not used by pieces (offcuts and saw kerf).`,rotInfo:(a,b,p)=>`Rotation tested: rotated layout ${a}% waste vs normal ${b}% → ${p==="rot"?"rotated":"normal"} layout used.`,
retT:"Return remnants to inventory",retNote:m=>`Remnants with both sides ≥ ${m} cm can be returned as new sheets.`,retOk:s=>`Returned ${s} cm to inventory.`,orderId:"Order no.",
impCut:"Import from Cut from inventory",noCut:"No pieces found in Cut from inventory.",client:"Client",pickClient:"Choose a client first.",toClient:"Save to client sheet",finLock:"Finalize & lock",finQ:"Finalize and lock this sheet? It will no longer be editable.",sheetLocked:"This sheet is locked.",
addClient:"Add client",clientName:"Client name",openSheets:"Open sheets",noClients:"No clients yet.",closedAt:"Closed",closedBy:"Closed by",reopen:"Reopen",view:"View",back:"Back",status:"Status",sNew:"New",sWip:"In progress",sDone:"Done",facT:"Securit Factory",facNote:"Workspace ready to expand: production queue, stages and tasks will be added here.",facRef:"Order / client",facAdd:"Add entry",
pToday:"Today",p7:"Last 7 days",p30:"Last 30 days",pAll:"All time",repOrders:"Cutting orders",repPieces:"Pieces cut",repWaste:"Overall waste rate",repToday:"Today's output",repTopGlass:"Most consumed glass types (sheets)",repTopAcc:"Most pulled accessories",
bkT:"Backups",bkNow:"Backup now",bkFolder:"Backup folder (blank = Documents\\MohdalyBackups)",bkOk:"Backup saved.",bkFail:"Backup failed.",bkRestoreQ:"Restore this backup? Current data will be replaced and the app will reload.",bkRestored:"Restored. Reloading…",files:"files",bkDesk:"Backups work in the desktop app.",
digits:"Digits",dWest:"Western (0-9)",dAr:"Arabic (٠-٩)",retMin:"Min. remnant side to return (cm)",cflt:"Data was changed in another window or device. Reload to continue safely.",reload:"Reload",ocrRun:"Reading scanned pages with Windows OCR…",ocrNote:"Text was read by Windows OCR. Please review every row.",menu:"Menu",
shpT:"Sheet price override"});
Object.assign(L.ar,{tCl:"عملاء السيكوريت",tDone:"الكشوفات المنتهية",tFac:"مصنع السيكوريت",tRep:"التقارير",tAud:"النشاط والمراجعة",hello:n=>`أهلاً، ${n}`,confirmOk:"تأكيد",resetQ:"بدء مهمة جديدة؟ سيتم مسح المدخلات والنتائج الحالية (مع حفظ نسخة احتياطية تلقائياً).",resetOk:"نسخ احتياطي وإعادة ضبط",jbRestore:"استرجاع آخر نسخة",delQ:n=>`حذف "${n}"؟ لا يمكن التراجع.`,
selSheet:"اختر مقاس (مقاسات) الألواح المطلوب القص منها.",multiWarn:"تنبيه: تم العثور على أبعاد متعددة لنفس النوع. يرجى تفعيل الألواح التي ترغب في استخدامها في عملية القص.",zeroTag:"الكمية صفر",zeroWarn:"هذه الخطة تعتمد على ألواح كميتها صفر في المخزن:",shp:"تعديل سعر اللوح (اختياري)",
partial:"نتائج جزئية",capT:"عدد الألواح في المخزن غير كافٍ.",capMsg:(n,k)=>`تعذّر وضع ${n} قطعة. يلزم حوالي ${k} لوح إضافي. التكلفة والهدر أدناه نتائج جزئية.`,nofitMsg:n=>`${n} قطعة لا تدخل في أي مقاس لوح:`,suggMsg:(p,s,a,b)=>`القطعة ${p} لا تدخل. أقرب لوح ${s}: قلّل الطول ${a} سم والعرض ${b} سم، أو استخدم لوحاً أكبر.`,
ign:n=>`تم تجاهل ${n} صف بمقاس فارغ أو صفر.`,wasteExp:(a,p,s)=>`الهدر ${a} م² (${p}٪) هو الجزء غير المستخدم من ${s} م² ألواح (بقايا وفاصل القص).`,rotInfo:(a,b,p)=>`تم اختبار التدوير: هدر ${a}% مع التدوير مقابل ${b}% بدونه ← تم اعتماد التخطيط ${p==="rot"?"المُدوَّر":"العادي"}.`,
retT:"إرجاع البقايا الكبيرة إلى المخزن",retNote:m=>`يمكن إرجاع البقايا التي كل ضلع فيها ≥ ${m} سم كلوح جديد.`,retOk:s=>`تم إرجاع ${s} سم إلى المخزن.`,orderId:"رقم الأمر",
impCut:"استيراد من تفصيل من المخزن",noCut:"لا توجد قطع في تفصيل من المخزن.",client:"العميل",pickClient:"اختر العميل أولاً.",toClient:"حفظ في كشف العميل",finLock:"إنهاء وقفل",finQ:"إنهاء وقفل هذا الكشف؟ لن يمكن تعديله بعد ذلك.",sheetLocked:"هذا الكشف مقفل.",
addClient:"إضافة عميل",clientName:"اسم العميل",openSheets:"الكشوفات المفتوحة",noClients:"لا يوجد عملاء بعد.",closedAt:"وقت الإغلاق",closedBy:"أغلقه",reopen:"إعادة فتح",view:"عرض",back:"رجوع",status:"الحالة",sNew:"جديد",sWip:"قيد التنفيذ",sDone:"تم",
facT:"مصنع السيكوريت",facNote:"مساحة عمل جاهزة للتوسّع: ستُضاف هنا قائمة الإنتاج والمراحل والمهام.",facRef:"الأمر / العميل",facAdd:"إضافة سجل",
pToday:"اليوم",p7:"آخر 7 أيام",p30:"آخر 30 يوماً",pAll:"الكل",repOrders:"أوامر التقطيع",repPieces:"القطع المقطوعة",repWaste:"نسبة الهدر الإجمالية",repToday:"إنتاج اليوم",repTopGlass:"أكثر أنواع الزجاج استهلاكاً (ألواح)",repTopAcc:"أكثر الإكسسوارات سحباً",
bkT:"النسخ الاحتياطي",bkNow:"نسخ احتياطي الآن",bkFolder:"مجلد النسخ (فارغ = المستندات\\MohdalyBackups)",bkOk:"تم حفظ النسخة.",bkFail:"فشل النسخ الاحتياطي.",bkRestoreQ:"استرجاع هذه النسخة؟ سيتم استبدال البيانات الحالية وإعادة تحميل البرنامج.",bkRestored:"تم الاسترجاع. جارٍ إعادة التحميل…",files:"ملفات",bkDesk:"النسخ الاحتياطي يعمل في نسخة سطح المكتب.",
digits:"الأرقام",dWest:"غربية (0-9)",dAr:"عربية (٠-٩)",retMin:"أقل ضلع للبقايا المُرجعة (سم)",cflt:"تم تغيير البيانات من نافذة أو جهاز آخر. أعد التحميل للمتابعة بأمان.",reload:"إعادة تحميل",ocrRun:"جارٍ قراءة الصفحات الممسوحة بـ OCR ويندوز…",ocrNote:"تمت قراءة النص بواسطة OCR ويندوز. يرجى مراجعة كل صف.",menu:"القائمة",
shpT:"تعديل سعر اللوح"});

let lang="ar",mode="q",stMode="q",tm,runId=0,hist=[],active=-1,inv=[],cutType="",lastDeduct=null,ddTypes=[],afType="",hq="",renaming=-1,jobName="",jobEntry=null,
 me=null,users=[],prices={acc:{},inv:{}},acc=[],accLog=[],accF={brand:"",color:"",q:""},accPull=null,dim={name:"",rows:[],lists:[]},rev=null,navBusy=false,logoSrc="",logoW="",MS={};
let clients=[],cdone=[],cl={sub:"list",cur:null,data:null,view:null,q:""},fac=[],selSheets=new Set(),retDone=new Set(),revs={},wq={},cfl=false,jbak=[],repP="1",renaming2=0;
const ADMIN_SEED={"salt":"IP8mBoe0cjFGrKjn1WyS2Q==","hash":"wOcBVNF5ze0CMg1rIaZBz4KCo2XvnP/f+Z5CAb/zwSA="};
const st={sheets:[{w:"",h:"",q:""}],panels:[{w:"",h:"",q:1}],res:null,msg:"",pm2:0,shp:0};
const core={company:"Mohdaly for Glass",currency:"EGP",meter:"area",kerf:.3,minrem:30,rot:true,sswap:true,digits:"western",retMin:60,backupDir:""},settings={lang:"ar",sbc:false};
const $=s=>document.querySelector(s),t=k=>L[lang][k]!==undefined?L[lang][k]:L.en[k],esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const ND=s=>String(s).replace(/[٠-٩]/g,c=>c.charCodeAt(0)-1632).replace(/[۰-۹]/g,c=>c.charCodeAt(0)-1776).replace(/٫/g,".").replace(/[,،]/g,".").replace(/\s/g,"");
const n0=v=>{if(typeof v==="number")return isFinite(v)?v:0;const x=parseFloat(ND(v));return isFinite(x)?x:0},num=v=>n0(v)>0,mm=v=>Math.max(1,Math.round(n0(v)*10));
const D=s=>core.digits==="arabic"?String(s).replace(/\d/g,d=>"٠١٢٣٤٥٦٧٨٩"[d]):String(s);
const m2=v=>D((v/1e6).toFixed(2)),cm=v=>D(+(v/10).toFixed(1)),a2=(w,h,q)=>D((w*h*q/1e4).toFixed(2));
const fmt=(v,d=2)=>D(Number(v).toLocaleString("en-US",{minimumFractionDigits:d,maximumFractionDigits:d}));
const dtf=ts=>new Date(ts).toLocaleString(lang==="ar"?(core.digits==="arabic"?"ar-EG":"ar-EG-u-nu-latn"):"en-GB"),ymd=ts=>new Date(ts||Date.now()).toISOString().slice(0,10);
const uidn=()=>"u"+Date.now().toString(36)+Math.random().toString(36).slice(2,7),hue=id=>(((+id||1)-1)*47+195)%360;
const isAdmin=()=>!!me&&me.role==="admin",canPrice=()=>!!me&&(me.role!=="accountant"||(window.PERM77?window.PERM77.cp(mode):!!(window.PERM75&&window.PERM75.cur.price))),uk=n=>"u_"+me.id+"_"+n;
const roleName=r=>t(r==="admin"?"rAdmin":r==="manager"?"rManager":r==="viewer"?"rView":"rAcc");
const HOST=location.hostname==="app.mohdaly.local";
const store={async get(k){try{if(HOST){const r=await fetch(k,{cache:"no-store"});revs[k]=r.headers.get("X-Rev")||"0";return r.ok?await r.text():""}return localStorage.getItem("mg_"+k)||""}catch(e){return""}},
 set(k,v,quiet){wq[k]=(wq[k]||Promise.resolve()).then(async()=>{try{if(HOST){const h={};if(revs[k]!==undefined)h["X-Rev"]=revs[k];const r=await fetch(k,{method:"POST",body:v,headers:h});if(r.status===409){if(!quiet)conflict();return false}if(!r.ok){if(!quiet)toast(t("saveFail"));return false}revs[k]=r.headers.get("X-Rev")||revs[k];return true}localStorage.setItem("mg_"+k,v);return true}catch(e){return false}});return wq[k]}};
function conflict(){if(cfl)return;cfl=true;$("#cflt").hidden=false}
async function hostPost(path,body){try{const r=await fetch(path,{method:"POST",body:body||""});return await r.json()}catch(e){return null}}
const dbT={};
async function dbGet(k,def){try{const tx=await store.get(k);if(!tx)return def;const v=JSON.parse(tx);return Array.isArray(def)===Array.isArray(v)&&typeof v==="object"?v:def}catch(e){return def}}
const dbP={};let invF=null;
function dbSet(k,v,now){clearTimeout(dbT[k]);const f=()=>{delete dbP[k];store.set(k,JSON.stringify(v))};if(now){delete dbP[k];f()}else{dbP[k]=f;dbT[k]=setTimeout(f,150)}}
function flushPending(){Object.keys(dbP).forEach(k=>{clearTimeout(dbT[k]);const f=dbP[k];if(f)f()});if(invF){clearTimeout(invT);const f=invF;invF=null;f()}if(typeof auP!=="undefined"&&auP.length)flushAudit()}
let auP=[],auT;function audit(act,d){auP.push({ts:new Date().toISOString(),by:me?me.username:"-",act,d:String(d||"").slice(0,220)});clearTimeout(auT);auT=setTimeout(flushAudit,40)}
async function flushAudit(){clearTimeout(auT);for(let i=0;i<4&&auP.length;i++){const cur=await dbGet("audit",[]),take=auP.slice(),a=cur.concat(take);if(await store.set("audit",JSON.stringify(a),true)){auP.splice(0,take.length);return}}if(auP.length)conflict()}
async function nextOrder(){for(let i=0;i<6;i++){const c=await dbGet("ctr",{}),n=n0(c.order)+1;c.order=n;if(await store.set("ctr",JSON.stringify(c),true))return"ORD-"+String(n).padStart(5,"0")}return"ORD-"+Date.now().toString(36).toUpperCase()}
let dlgRes=null;function askConfirm(msg,ok){return new Promise(res=>{dlgRes=res;$("#dmsg").textContent=msg;$("#dyes").textContent=ok||t("confirmOk");$("#dno").textContent=t("cancel");$("#dlg").hidden=false;$("#dyes").focus()})}
function dlgDone(v){$("#dlg").hidden=true;if(dlgRes){const r=dlgRes;dlgRes=null;r(v)}}
let toastT;function toast(m){const e=$("#toast");e.textContent=m;e.classList.add("show");clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove("show"),3800)}

/* ---------- crypto / users ---------- */
const b64e=u=>btoa(String.fromCharCode(...u)),b64d=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function pbk(pw,salt){const k=await crypto.subtle.importKey("raw",new TextEncoder().encode(pw),"PBKDF2",false,["deriveBits"]);
 return b64e(new Uint8Array(await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:b64d(salt),iterations:120000},k,256)))}
const ceq=(a,b)=>{if(a.length!==b.length)return false;let d=0;for(let i=0;i<a.length;i++)d|=a.charCodeAt(i)^b.charCodeAt(i);return d===0};
const saveUsers=()=>{dbSet("users",users,true);dbSet("uidx",users.map(u=>({id:u.id,username:u.username,role:u.role})),true)};
async function loadUsers(){users=await dbGet("users",[]);if(!users.some(u=>u.role==="admin")){users.push({id:"admin",username:"Admin",role:"admin",salt:ADMIN_SEED.salt,hash:ADMIN_SEED.hash,pw:"",cby:"setup",cts:new Date().toISOString()});saveUsers()}}
async function loadCore(){const c=await dbGet("core",{});Object.keys(core).forEach(k=>{if(c[k]!==undefined)core[k]=c[k]});core.kerf=n0(core.kerf);core.minrem=n0(core.minrem);core.retMin=n0(core.retMin)||60;if(core.digits!=="arabic")core.digits="western"}
const saveCore=()=>dbSet("core",core);
function applyCore(){$("#kerf").value=core.kerf;$("#minrem").value=core.minrem;$("#rot").checked=!!core.rot;const sw=$("#sswap");if(sw)sw.checked=core.sswap!==false;["#kerf","#minrem","#rot","#sswap"].forEach(s=>{const e=$(s);if(e)e.disabled=false})}
const fails={};
async function login(name,pw){const key=name.trim().toLowerCase(),f=fails[key]||{n:0,until:0};
 if(Date.now()<f.until)return{err:t("locked")(Math.ceil((f.until-Date.now())/1000))};
 const u=users.find(x=>x.username.toLowerCase()===key),h=await pbk(pw,u?u.salt:"AAAAAAAAAAAAAAAAAAAAAA==");
 if(!u||!ceq(h,u.hash)){f.n++;if(f.n>=5){f.until=Date.now()+30000;f.n=0}fails[key]=f;return{err:t("badLogin")}}
 fails[key]={n:0,until:0};await startSession(u);return{ok:1}}
function resetWork(){st.sheets=[{w:"",h:"",q:""}];st.panels=[{w:"",h:"",q:1}];st.res=null;st.msg="";st.pm2=0;stMode="q";jobName="";jobEntry=null;lastDeduct=null;cutType="";active=-1;hq="";renaming=-1;accF={brand:"",color:"",q:""};accPull=null;MS={};selSheets=new Set();retDone=new Set();cl={sub:"list",cur:null,data:null,view:null,q:""};
 for(const s of["#jobName","#hq","#pm2"]){const e=$(s);if(e)e.value=""}}
async function startSession(u){me={id:u.id,username:u.username,role:u.role};if(me.role!=="admin")users=[];
 resetWork();prices={acc:{},inv:{}};if(canPrice()){const p=await dbGet("prices",{});prices={acc:p.acc||{},inv:p.inv||{}}}
 await Promise.all([loadInv(),loadAcc()]);
 if(isAdmin()&&!(await store.get(uk("hist")))){const old=await store.get("hist");if(old)store.set(uk("hist"),old)}
 await loadHist();await loadDims();await loadClients();await loadFac();{const c=await dbGet(uk("cut"),{});lastDeduct=c&&c.map?c:null;jbak=await dbGet(uk("jbak"),[])}
 if(isAdmin())saveUsers();
 mode="q";applyCore();$("#login").hidden=true;document.body.classList.remove("locked");renderAll();audit("login",roleName(me.role));dailyBackup();
 const m=$("#mark");m.classList.remove("replay");void m.offsetWidth;m.classList.add("replay")}
async function logout(){if(!me)return;audit("logout","");await flushAudit();hist=[];inv=[];acc=[];accLog=[];prices={acc:{},inv:{}};dim={name:"",rows:[],lists:[]};rev=null;resetWork();users=[];await loadUsers();
 me=null;mode="q";document.body.classList.add("locked");$("#login").hidden=false;renderAll();$("#lu").focus()}
async function submitLogin(){const u=$("#lu").value,p=$("#lp").value,e=$("#lerr");e.textContent="";if(!u||!p){e.textContent=t("uNeed");return}
 $("#lgo").disabled=true;const r=await login(u,p);$("#lgo").disabled=false;if(r.err){e.textContent=r.err;$("#lp").value="";return}$("#lp").value="";$("#lu").value=""}

/* ---------- settings (language) ---------- */
const saveSettings=()=>store.set("settings",JSON.stringify(settings));
async function loadSettings(){try{const tx=await store.get("settings");if(tx){const s=JSON.parse(tx);if(s.lang==="en"||s.lang==="ar")settings.lang=s.lang;settings.sbc=!!s.sbc}}catch(e){}lang=settings.lang}

/* ---------- layout / navigation ---------- */
const TD={q:["✂","tQ"],c:["📦","tCut"],dim:["📐","tDim"],cl:["👥","tCl"],fac:["🏭","tFac"],inv:["🗃","tInv"],acr:["🔩","tAccR"],acm:["🏬","tAccM"],rep:["📊","tRep"],aud:["🕵","tAud"],adm:["🛡","tAdm"]};
const RT={accountant:["q","c","dim","cl","fac","acr"],manager:["q","c","dim","cl","fac","inv","acr","acm","rep","aud"],admin:["q","c","dim","cl","fac","inv","acr","acm","rep","aud","adm"]};
const PAGES=["dim","acr","acm","adm","rev","cl","fac","rep","aud"],allowed=m=>m==="rev"||(!!me&&RT[me.role].includes(m));
function applyLang(){document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";
 document.querySelectorAll("[data-t]").forEach(e=>e.textContent=t(e.dataset.t));
 document.querySelectorAll("[data-ph]").forEach(e=>e.placeholder=t(e.dataset.ph));
 $("#lang").textContent=lang==="ar"?"English":"العربية";$("#llang").textContent=lang==="ar"?"English":"العربية";$("#new").textContent="⟲ "+t("newB");$("#hnew").textContent="⟲ "+t("newB");
 $("#logout").textContent=t("logout");renderAll()}
function renderAll(){layout();renderRows();renderType();renderInv();renderPage();renderOut();renderHist()}
function layout(){const b=document.body;[...b.classList].forEach(c=>{if(c.startsWith("m-"))b.classList.remove(c)});b.classList.add("m-"+mode);b.classList.toggle("sbc",!!settings.sbc);
 $("#tabs").innerHTML=me?RT[me.role].map(m=>`<button data-mode="${m}" class="${m===mode?"on":""}" title="${esc(t(TD[m][1]))}"><span class="ic">${TD[m][0]}</span><span class="lb">${t(TD[m][1])}</span></button>`).join(""):"";
 $("#hello").textContent=me?t("hello")(me.username):"";$("#who").textContent=me?roleName(me.role):"";
 const cutM=mode==="q"||mode==="c";$("#inpCol").hidden=!cutM;$("#out").hidden=!cutM;$("#invView").hidden=mode!=="inv";$("#pageView").hidden=!PAGES.includes(mode);
 $("#sheetsCard").hidden=mode!=="q";$("#typeCard").hidden=mode!=="c";$("#pm2row").hidden=!(mode==="q"&&canPrice())}
function setMode(m){if(m===mode)return;clearTimeout(tm);runId++;setIdle();jobEntry=null;
 if((m==="q"||m==="c")&&stMode!==m){MS[stMode]={sheets:st.sheets,panels:st.panels,res:st.res};const x=MS[m]||{};
  st.sheets=x.sheets||[{w:"",h:"",q:""}];st.panels=x.panels||[{w:"",h:"",q:1}];st.res=x.res||null;st.msg="";stMode=m}
 mode=m;closeDD();renderAll();if(m==="q"||m==="c")auto()}
function go(m,cb){if(!allowed(m)||(m===mode&&!cb))return;setMode(m);if(cb)cb()}

/* ---------- input rows (cutting) ---------- */
function rows(l){return st[l].map((r,i)=>`<div class="row${l==="panels"?" p":""}">${l==="panels"?`<span class="no">${i+1}</span>`:""}${["w","h","q"].map(k=>`<input type="text" inputmode="decimal" inputmode="${k==="q"?"numeric":"decimal"}" min="0" step="${k==="q"?1:"any"}" data-l="${l}" data-i="${i}" data-k="${k}" value="${r[k]}" ${k==="q"&&l==="sheets"?`placeholder="${t("unl")}"`:""} aria-label="${t(k==="w"?"len":k==="h"?"wid":"qty")}">`).join("")}<button class="x" data-del="${l}:${i}" aria-label="×">✕</button></div>`).join("")}
function renderRows(){$("#sheetRows").innerHTML=rows("sheets");$("#panelRows").innerHTML=rows("panels")}
function addRow(l){st[l].push({w:"",h:"",q:l==="panels"?1:""});renderRows();document.querySelector(l==="panels"?"#panelRows":"#sheetRows").lastElementChild.classList.add("in");
 const a=document.querySelectorAll(`[data-l="${l}"]`);a[a.length-3].focus()}
const auto=()=>{clearTimeout(tm);tm=setTimeout(()=>optimize("auto"),450)};
const closeDD=()=>{const d=$("#dd");if(d)d.classList.remove("open")};
/* ---------- Guillotine packing engine ---------- */
const fitScore=(f,w,h,m)=>m===0?Math.min(f.w-w,f.h-h)*1e4+Math.max(f.w-w,f.h-h):m===1?f.w*f.h:Math.max(f.w-w,f.h-h)*1e4+Math.min(f.w-w,f.h-h);
function pack(types,items,k,rot,cfg){
 const sheets=[],un=[],used=types.map(()=>0);
 const find=(s,it)=>{let b=null;for(let fi=0;fi<s.free.length;fi++){const f=s.free[fi];for(let r=0;r<(rot?2:1);r++){const w=(r?it.h:it.w)+k,h=(r?it.w:it.h)+k;if(w<=f.w&&h<=f.h){const sc=fitScore(f,w,h,cfg.fit);if(!b||sc<b.sc)b={s,fi,r,w,h,sc}}}}return b};
 for(const it of items){
  let best=null;
  for(const s of sheets){const c=find(s,it);if(c&&(!best||c.sc<best.sc))best=c}
  if(!best){let pick=null;
   types.forEach((ty,ti)=>{if(ty.q!=null&&used[ti]>=ty.q)return;const ok=(it.w<=ty.w&&it.h<=ty.h)||(rot&&it.h<=ty.w&&it.w<=ty.h);if(!ok)return;const a=ty.w*ty.h;if(pick===null||(cfg.big?a>types[pick].w*types[pick].h:a<types[pick].w*types[pick].h))pick=ti});
   if(pick===null){un.push(it);continue}
   used[pick]++;const ty=types[pick];const s={ty:pick,W:ty.w,H:ty.h,placed:[],free:[{x:0,y:0,w:ty.w+k,h:ty.h+k}]};sheets.push(s);best=find(s,it)}
  const{s,fi,r,w,h}=best,f=s.free.splice(fi,1)[0];
  s.placed.push({x:f.x,y:f.y,w:w-k,h:h-k,key:it.key,id:it.id,ow:it.w,oh:it.h,rot:r});
  const lw=f.w-w,lh=f.h-h,R=cfg.split;
  const horiz=R===0?f.w<f.h:R===1?f.w>=f.h:R===2?true:R===3?false:R===4?lw<lh:lw>=lh;
  const a=horiz?{x:f.x+w,y:f.y,w:lw,h:h}:{x:f.x+w,y:f.y,w:lw,h:f.h};
  const b=horiz?{x:f.x,y:f.y+h,w:f.w,h:lh}:{x:f.x,y:f.y+h,w:w,h:lh};
  for(const n of[a,b])if(n.w>0&&n.h>0)s.free.push(n)}
 return{sheets,un}}
const frags=s=>(s.free||[]).map(f=>({x:f.x,y:f.y,w:Math.min(f.w,s.W-f.x),h:Math.min(f.h,s.H-f.y)})).filter(f=>f.w>0&&f.h>0);
const stockOf=sol=>sol.sheets.reduce((a,s)=>a+s.W*s.H,0);
function scoreOf(sol,goal){const S=stockOf(sol)||1;let sq=0,n=0;sol.sheets.forEach(s=>frags(s).forEach(f=>{sq+=(f.w*f.h)**2;n++}));
 const sec=goal==="cuts"?n*.0005:(1-sq/(S*S))*({remnants:.05}[goal]||.002);return S+sol.un.length*1e12+S*sec}
function solve(types,items,o,goal,ms){let best=null,it=0;const t0=performance.now();
 const keys=[x=>x.w*x.h,x=>Math.max(x.w,x.h),x=>x.w,x=>x.h];
 while(it<12||performance.now()-t0<ms){
  const kf=keys[it%4],noise=it<12?0:Math.random()*.35;
  const arr=items.map(x=>({x,v:kf(x)*(1+(Math.random()-.5)*noise)})).sort((a,b)=>b.v-a.v).map(a=>a.x);
  const cfg={fit:it<12?it%3:Math.floor(Math.random()*3),split:it<12?it%6:Math.floor(Math.random()*6),big:Math.random()<.3};
  const sol=pack(types,arr,o.kerf,o.rot,cfg);sol.score=scoreOf(sol,goal);
  if(!best||sol.score<best.score)best=sol;it++}
 return best}
async function solveA(types,items,o,goal,ms,my){let best=null,it=0;const t0=performance.now(),keys=[x=>x.w*x.h,x=>Math.max(x.w,x.h),x=>x.w,x=>x.h];
 while(it<12||performance.now()-t0<ms){const sl=performance.now();
  while((it<12||performance.now()-t0<ms)&&performance.now()-sl<30){
   const kf=keys[it%4],noise=it<12?0:Math.random()*.35,arr=items.map(x=>({x,v:kf(x)*(1+(Math.random()-.5)*noise)})).sort((a,b)=>b.v-a.v).map(a=>a.x),
    cfg={fit:it<12?it%3:Math.floor(Math.random()*3),split:it<12?it%6:Math.floor(Math.random()*6),big:Math.random()<.3},sol=pack(types,arr,o.kerf,o.rot,cfg);sol.score=scoreOf(sol,goal);
   if(!best||sol.score<best.score)best=sol;it++}
  await new Promise(r=>setTimeout(r,0));if(my!==undefined&&my!==runId)return null}
 return best}

/* ---------- optimize ---------- */
const sigOf=(ty,it,o)=>JSON.stringify([ty,it.length,it.reduce((a,x)=>a+x.w*3+x.h,0),o.kerf,o.rot,o.minRem,!!o.sw]);
const placedArea=sol=>sol.sheets.reduce((a,s)=>a+s.placed.reduce((b,p)=>b+p.w*p.h,0),0);
const wasteOf=sol=>(100-placedArea(sol)/(stockOf(sol)||1)*100).toFixed(1);
const offcuts=(s,minRem)=>frags(s).filter(f=>f.w>=1&&f.h>=1).map(f=>({x:f.x,y:f.y,w:f.w,h:f.h,re:okRem98(f)})).sort((a,b)=>b.w*b.h-a.w*a.h);
const stockOfType=()=>inv.filter(x=>x.type===cutType&&n0(x.w)>0&&n0(x.h)>0);
function autoSel(){const a=stockOfType();if(a.length===1)selSheets=new Set([a[0].id]);else selSheets=new Set([...selSheets].filter(id=>a.some(x=>x.id===id)))}
function availList(){const back=lastDeduct?lastDeduct.map:{};
 return stockOfType().filter(x=>selSheets.has(x.id)).map(x=>{const q=Math.max(0,Math.floor(n0(x.qty))+(back[x.id]||0)-retBack(x.id));return{id:x.id,w:n0(x.w),h:n0(x.h),q,zero:q<=0}})}
const curTypes=()=>mode==="c"?availList().map(x=>({w:mm(x.w),h:mm(x.h),q:x.zero?null:x.q,id:x.id,zero:x.zero})):st.sheets.filter(s=>num(s.w)&&num(s.h)).map(s=>({w:mm(s.w),h:mm(s.h),q:num(s.q)?Math.floor(n0(s.q)):null}));
const mkSnap=()=>JSON.stringify([mode==="c"?[]:st.sheets,st.panels,$("#kerf").value,$("#minrem").value,$("#rot").checked,cutType]);
function setIdle(){$("#go").disabled=false;$("#go").classList.remove("busy");$("#out").classList.remove("busy");$("#go").firstChild.textContent=t("opt")}
const pieceFit=(types,it,rot)=>types.some(ty=>(it.w<=ty.w&&it.h<=ty.h)||(rot&&it.h<=ty.w&&it.w<=ty.h));
function suggest(types,it,rot){let best=null;types.forEach(ty=>{[[it.w,it.h]].concat(rot?[[it.h,it.w]]:[]).forEach(([w,h])=>{const dw=Math.max(0,w-ty.w),dh=Math.max(0,h-ty.h),c=dw+dh;if(!best||c<best.c)best={c,dw,dh,ty}})});return best}
function optimize(kind){
 const quick=kind==="auto",again=kind==="again";if(!quick)clearTimeout(tm);const my=++runId;if(mode==="c")autoSel();const types=curTypes(),items=[];let ignored=0;
 st.panels.forEach((p,pi)=>{if(num(p.w)&&num(p.h)){for(let i=0;i<Math.min(Math.floor(n0(p.q))||1,2000);i++)items.push({w:mm(p.w),h:mm(p.h),key:String(pi+1),id:pi+1})}else if(String(p.w).trim()!==""||String(p.h).trim()!=="")ignored++});
 if(!types.length||!items.length){st.res=null;st.msg=quick?"":mode==="c"?(!cutType?t("pick"):!types.length?(stockOfType().length>1?t("selSheet"):t("noStock")):t("noin")):t("noin");renderOut();return}
 const snap=mkSnap();
 $("#go").disabled=true;$("#go").classList.add("busy");$("#out").classList.add("busy");$("#out").dataset.busy=t("busy");$("#go").firstChild.textContent=t("busy");
 setTimeout(async()=>{
  if(my!==runId)return;
  const o={kerf:Math.round(Math.max(0,n0($("#kerf").value))*10),rot:$("#rot").checked,sw:!$("#sswap")||$("#sswap").checked,minRem:Math.round(Math.max(0,n0($("#minrem").value))*10)};
  const sg=sigOf(types,items,o)+JSON.stringify(offTypesOf()),prev=st.res,same=!!(prev&&prev.sig===sg),ms0=again?2600:quick?700:1600,ms=items.length<=12?Math.min(ms0,again?900:450):items.length<=40?Math.min(ms0,again?1600:900):ms0;   // v44: small jobs do not need the full search time
  let sol,rotInfo=null,kept=false;
  if(o.rot){const a=await solveA(types,items,o,"waste",ms*.6,my),b=await solveA(types,items,{...o,rot:false},"waste",ms*.4,my);if(!a||!b)return;sol=b.score<=a.score?b:a;rotInfo={rot:+wasteOf(a),norm:+wasteOf(b),pick:sol===b?"norm":"rot"}}else{sol=await solveA(types,items,o,"waste",ms,my);if(!sol)return}
  let vars=rotInfo?[{k:"norm",w:rotInfo.norm},{k:"rot",w:rotInfo.rot}]:[{k:"norm",w:+wasteOf(sol)}],vk=rotInfo?rotInfo.pick:"norm";
  if(o.sw&&types.some(ty=>ty.w!==ty.h)){const t2=types.map(ty=>({...ty,w:ty.h,h:ty.w})),c=await solveA(t2,items,o,"waste",ms*.5,my);if(!c)return;vars.push({k:"swap",w:+wasteOf(c)});if(c.score<sol.score){c.sheets.forEach(s=>{s.sw=true});sol=c;vk="swap"}}
  sol=await offOpt(sol,types,items,o,my);if(!sol)return;
  if(same){const ps=scoreOf(prev.sol,"waste");if(again?ps<sol.score:ps<=sol.score){sol=prev.sol;kept=true;rotInfo=prev.rotInfo||rotInfo;vk=prev.vk||vk;vars=prev.vars||vars}}
  sol.sheets.forEach(s=>{s.rem=offcuts(s,o.minRem)});
  const info={ignored,cap:0,nofit:0,extra:0,sugg:[],zeroUse:[]};
  if(sol.un.length){const nf=sol.un.filter(u=>!pieceFit(types,u,o.rot)),cp=sol.un.filter(u=>pieceFit(types,u,o.rot));info.nofit=nf.length;info.cap=cp.length;const seen=new Set();
   nf.forEach(u=>{const k=u.w+"x"+u.h;if(seen.has(k))return;seen.add(k);const s=suggest(types,u,o.rot);if(s)info.sugg.push({w:u.w,h:u.h,sw:s.ty.w,sh:s.ty.h,dw:s.dw,dh:s.dh})});
   if(cp.length){const unl=types.filter(ty=>!ty.off).map(ty=>({...ty,q:null})),s2=await solveA(unl,items.filter(x=>pieceFit(types,x,o.rot)),o,"waste",250,my);if(!s2)return;info.extra=Math.max(1,s2.sheets.length-sol.sheets.filter(s=>!(types[s.ty]||{}).off).length)}}
  if(mode==="c"){const z={};sol.sheets.forEach(s=>{const ty=types[s.ty];if(ty&&ty.zero)z[ty.id]=(z[ty.id]||0)+1});info.zeroUse=Object.keys(z).map(id=>({id,n:z[id]}))}
  const wOld=same?+wasteOf(prev.sol):null;
  st.res={sol,o,sig:sg,types,snap,total:items.length,info,rotInfo,vars,vk,stamp:Date.now()};st.msg="";
  if(mode==="c"&&!quick)commitCut(sol,types);
  setIdle();renderOut();renderType();
  if(again){const w=+wasteOf(sol);toast(kept?t("noBetter")(w):wOld!=null&&w<wOld?t("better")(wOld,w):t("alt")(w))}
  if(!quick)addHist();else if(active!==-1){active=-1;renderHist()}
  if(!quick&&!again&&innerWidth<900)$("#out").scrollIntoView({behavior:"smooth"})},40)}

/* ---------- inventory deduction (cut-from-inventory mode): one deduction per plan, exact undo ---------- */
const saveCut=()=>dbSet(uk("cut"),lastDeduct||{});
function refund(){if(!lastDeduct)return;Object.keys(lastDeduct.map).forEach(id=>{const it=inv.find(x=>x.id===id);if(it)it.qty=n0(it.qty)+lastDeduct.map[id]});lastDeduct=null;saveCut()}
function commitCut(sol,types){refund();const used={},map={};sol.sheets.forEach(s=>{const id=types[s.ty].id;used[id]=(used[id]||0)+1});
 Object.keys(used).forEach(id=>{const it=inv.find(x=>x.id===id);if(!it)return;const have=Math.max(0,Math.floor(n0(it.qty))),take=Math.min(have,used[id]);it.qty=have-take;if(take)map[id]=take;it.by=me.username;it.ts=new Date().toISOString()});
 lastDeduct={map,type:cutType,ts:new Date().toISOString()};saveCut();saveInv();audit("cut deduct",`${cutType} ${dedText()}`);renderInv();toast(t("dedT")(dedText()))}
const dedText=()=>lastDeduct?Object.keys(lastDeduct.map).map(id=>{const it=inv.find(x=>x.id===id);return it?`${cm(mm(it.w))}×${cm(mm(it.h))} ×${D(lastDeduct.map[id])}`:""}).filter(Boolean).join(", "):"";
function undoCut(){if(!lastDeduct)return;const tx=dedText();refund();saveInv();audit("cut undo",tx);renderInv();renderType();renderOut();toast(t("undone"))}
async function askReset(){const dirty=st.res||st.panels.some(p=>String(p.w).trim()||String(p.h).trim())||st.sheets.some(s=>String(s.w).trim()||String(s.h).trim());
 if(dirty){if(!(await askConfirm(t("resetQ"),t("resetOk"))))return;jbak.unshift({ts:new Date().toISOString(),mode:stMode,sheets:st.sheets,panels:st.panels,job:jobName,type:cutType});if(jbak.length>20)jbak.pop();dbSet(uk("jbak"),jbak,true);audit("job backup + reset",jobName||"")}
 resetAll()}
function jbRestore(){const b=jbak[0];if(!b)return;if(mode!==b.mode&&(b.mode==="q"||b.mode==="c"))setMode(b.mode);st.sheets=b.sheets;st.panels=b.panels;jobName=b.job||"";$("#jobName").value=jobName;if(b.type)cutType=b.type;st.res=null;audit("job backup restore",jobName);renderAll();auto()}

/* ---------- History (compact storage) ---------- */
function mkEntry(ts,m,inp,res,name,oid){const sol=res.sol,S=stockOf(sol)||1,P=placedArea(sol),pc=sol.sheets.reduce((a,s)=>a+s.placed.length,0);
 return{ts,mode:m,inp,res,name:name||"",oid:oid||"",n:sol.sheets.length,wp:((S-P)/S*100).toFixed(1),up:(P/S*100).toFixed(1),pc,tot:res.total||pc+sol.un.length}}
const packH=e=>{const s=e.res.sol,i=e.inp;return{t:e.ts,m:e.mode,n:e.name||undefined,o:e.oid||undefined,on:e.on||undefined,gt:e.gt||undefined,p:e.res.total,i:[i[0].map(o=>[o.w,o.h,o.q]),i[1].map(o=>[o.w,o.h,o.q]),i[2],i[3],i[4]?1:0,i[5]||""],
 s:s.sheets.map(x=>[x.ty,x.W,x.H,x.placed.map(q=>[q.x,q.y,q.w,q.h,q.id,q.rot?1:0]),x.rem.map(r=>[r.x,r.y,r.w,r.h,r.re?1:0]),x.sw?1:0]),u:s.un.map(q=>[q.w,q.h,q.id]),d:e.ded||undefined,cc:e.cc||undefined,vk:e.res.vk||undefined,vr:e.res.vars||undefined}};
function unpackH(c){const[sh,pn,k,m,ro,ty]=c.i,inp=[sh.map(a=>({w:a[0],h:a[1],q:a[2]})),pn.map(a=>({w:a[0],h:a[1],q:a[2]})),k,m,!!ro,ty],
 dim=id=>{const p=pn[id-1]||[0,0];return[mm(p[0]),mm(p[1])]};
 const sheets=c.s.map(a=>({ty:a[0],W:a[1],H:a[2],free:[],placed:a[3].map(q=>{const d=dim(q[4]);return{x:q[0],y:q[1],w:q[2],h:q[3],id:q[4],key:String(q[4]),ow:d[0],oh:d[1],rot:q[5]}}),rem:a[4].map(r=>({x:r[0],y:r[1],w:r[2],h:r[3],re:!!r[4]})),sw:!!a[5]}));
 const res={sol:{sheets,un:c.u.map(a=>({w:a[0],h:a[1],id:a[2],key:String(a[2])}))},o:null,sig:"",types:[],snap:"",total:c.p,vk:c.vk||"",vars:c.vr||null};
 const e=mkEntry(c.t,c.m,inp,res,c.n,c.o);e.on=c.on||"";e.ded=c.d||null;e.cc=c.cc||null;e.gt=c.gt||"";res.oid=c.o||"";res.on=e.on;res.gt=e.gt;return e}
function saveHist(){let a=hist.slice(-50).map(packH),tx=JSON.stringify(a);while(tx.length>1.2e6&&a.length>1){a.shift();tx=JSON.stringify(a)}store.set(uk("hist"),tx)}
async function loadHist(){let a=[];try{const tx=await store.get(uk("hist"));a=(tx?JSON.parse(tx):[]).filter(c=>c&&Array.isArray(c.i)&&Array.isArray(c.s)).slice(-50).map(unpackH)}catch(e){a=[]}
 const cur=hist;hist=a.concat(cur);if(active>=0)active+=a.length;renderHist()}
let sht;const saveHistSoon=()=>{clearTimeout(sht);sht=setTimeout(saveHist,500)};
function addHist(){const r=st.res;if(!r)return;const inp=JSON.parse(r.snap),last=hist[hist.length-1];
 if(last&&last.res.sig===r.sig&&last.res.snap===r.snap){hist[hist.length-1]=mkEntry(last.ts,last.mode,last.inp,r,last.name,last.oid);r.oid=last.oid;jobEntry=hist[hist.length-1];active=hist.length-1;renderHist();saveHist();return}
 const ne=mkEntry(Date.now(),mode,inp,r,jobName.trim().slice(0,60));hist.push(ne);jobEntry=ne;nextOrder().then(id=>{ne.oid=id;if(st.res===r){r.oid=id;renderOut()}renderHist();saveHist()});if(hist.length>50)hist.shift();active=hist.length-1;renderHist();saveHist()}
const norm=s=>String(s).toLowerCase().replace(/[٠-٩]/g,c=>c.charCodeAt(0)-1632).replace(/[۰-۹]/g,c=>c.charCodeAt(0)-1776).replace(/[xX*]/g,"×").replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/[\u064B-\u0652\u0640]/g,"");
function histText(e){const[sh,pn,,,,ty]=e.inp,d=new Date(n0(e.ts)),dims=a=>a.filter(x=>n0(x.w)&&n0(x.h)).map(x=>n0(x.w)+"×"+n0(x.h)).join(" ");
 return norm([e.name,ty,e.mode==="c"?t("tCut"):t("tQ"),dims(sh),dims(pn),d.toLocaleDateString("en-GB"),d.getDate()+"/"+(d.getMonth()+1),d.toLocaleDateString("ar-EG"),d.toISOString().slice(0,10),d.toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"}),e.pc+" "+e.tot].join(" | "))}
function tfmt(ts){const d=new Date(n0(ts)),loc=lang==="ar"?(core.digits==="arabic"?"ar-EG":"ar-EG-u-nu-latn"):"en-GB",hm=d.toLocaleTimeString(loc,{hour:"2-digit",minute:"2-digit"});
 return d.toDateString()===new Date().toDateString()?hm:d.toLocaleDateString(loc,{day:"2-digit",month:"2-digit"})+" "+hm}
function autoName(e){const sh=e.inp[0],ty=e.inp[5];if(e.mode==="c")return ty||t("tCut");const s=sh.find(x=>n0(x.w)&&n0(x.h));return s?n0(s.w)+"×"+n0(s.h)+" cm":t("tQ")}
function renderHist(){const l=$("#hlist");if(!l)return;$("#hclear").hidden=!hist.length;$("#hjb").hidden=!jbak.length;$("#hq").hidden=!hist.length;
 if(!hist.length){l.innerHTML=`<p class="hint">${t("histEmpty")}</p>`;return}
 const toks=norm(hq.trim()).split(/\s+/).filter(Boolean),list=hist.map((e,i)=>[e,i]).filter(([e])=>!toks.length||toks.every(k=>histText(e).includes(k)));
 if(!list.length){l.innerHTML=`<p class="hint">${t("noMatch")}</p>`;return}
 l.innerHTML=`<div class="chat">${list.map(([e,i])=>`<div class="ent${i===active?" act":""}" data-ent="${i}" role="button" tabindex="0"><div class="et">${renaming===i?`<input class="rn" data-i="${i}" maxlength="60" value="${esc(e.name||"")}" placeholder="${esc(autoName(e))}">`:`<b class="nm">${e.oid?`<span class="oid">${D(e.oid.replace(/\D/g,"").replace(/^0+/,"")||"0")}#</span> `:""}${e.mode==="c"?"📦 ":""}${esc(e.name||autoName(e))}</b>`}<span class="tmx">${tfmt(e.ts)}</span></div><div class="es">${D(e.n)} ${t("shS")} · ${D(e.pc)}/${D(e.tot)} ${t("pcsS")} · ${D(e.wp)}% ${t("waste")}${e.mode==="c"&&e.name&&e.inp[5]?" · "+esc(e.inp[5]):""}</div><button class="pen" data-i="${i}" aria-label="${t("ren")}">✎</button></div>`).join("")}</div>`;
 const c=l.querySelector(".chat");if(c&&active>=hist.length-1&&!toks.length)c.scrollTop=c.scrollHeight;
 const rn=l.querySelector(".rn");if(rn){rn.focus();rn.select()}}
const renameStart=i=>{renaming=i;renderHist()};
function renameCommit(i,v){if(renaming!==i)return;renaming=-1;const e=hist[i];if(e){e.name=String(v).trim().slice(0,60);if(e===jobEntry){jobName=e.name;$("#jobName").value=e.name}saveHist()}renderHist()}
function setJobName(v){jobName=v;if(jobEntry&&hist.includes(jobEntry)){jobEntry.name=v.trim().slice(0,60);renderHist();saveHistSoon()}}
function restore(i){const e=hist[i];if(!e)return;clearTimeout(tm);runId++;setIdle();renaming=-1;
 if(e.mode!==mode)setMode(e.mode);const[sh,pn,k,m,ro,ty]=e.inp;
 st.sheets=sh.length?sh.map(s=>({w:n0(s.w)||"",h:n0(s.h)||"",q:n0(s.q)||""})):[{w:"",h:"",q:""}];
 st.panels=pn.map(p=>({w:n0(p.w)||"",h:n0(p.h)||"",q:n0(p.q)||1}));if(e.mode==="c"){cutType=ty||"";lastDeduct=null}
 jobName=e.name||"";jobEntry=e;$("#jobName").value=jobName;
 {$("#kerf").value=n0(k);$("#minrem").value=n0(m);$("#rot").checked=!!ro}st.res=e.res;st.msg="";active=i;renderAll();
 if(innerWidth<900)$("#out").scrollIntoView({behavior:"smooth"})}
function resetAll(){clearTimeout(tm);runId++;setIdle();lastDeduct=null;saveCut();selSheets=new Set();retDone=new Set();renaming=-1;jobEntry=null;jobName="";$("#jobName").value="";st.sheets=[{w:"",h:"",q:""}];st.panels=[{w:"",h:"",q:1}];st.res=null;st.msg="";active=-1;
 applyCore();renderAll();
 const f=document.querySelector("[data-l]");if(f&&innerWidth>=900)f.focus()}
function clearHist(){hist=[];active=-1;renaming=-1;hq="";$("#hq").value="";renderHist();saveHist()}

/* ---------- Glass inventory ---------- */
let invT;const saveInv=()=>{const snap=JSON.stringify(inv.map(x=>[x.id,x.type,x.w,x.h,x.qty,x.by||"",x.ts||""]));clearTimeout(invT);invF=()=>store.set("inv",snap);invT=setTimeout(()=>{const f=invF;invF=null;if(f)f()},120)};
const savePrices=()=>{if(canPrice())dbSet("prices",prices)};
async function loadInv(){const a=await dbGet("inv",[]);inv=a.filter(r=>Array.isArray(r)&&r.length>=5).map(r=>({id:String(r[0]),type:String(r[1]),w:n0(r[2]),h:n0(r[3]),qty:n0(r[4]),by:r[5]||"",ts:r[6]||""}))}
function invTypes(){const m={};inv.forEach(x=>{(m[x.type]=m[x.type]||{type:x.type,sheets:0}).sheets+=Math.max(0,Math.floor(n0(x.qty)))});return Object.values(m)}
const typeOpts=()=>invTypes().map(x=>`<option value="${esc(x.type)}">`).join("");
function renderInv(){const v=$("#invView");if(!v||!me||mode!=="inv")return;const pr=canPrice();
 const rs=inv.map((x,i)=>{const c=f=>`data-inv="${esc(x.id)}" data-g="inv" data-f="${f}"`,pv=prices.inv[x.id];return`<tr class="${n0(x.qty)<=0?"zero":""}"><td class="n">${i+1}</td><td><input ${c("type")} list="typeList" value="${esc(x.type)}"></td><td><input type="text" inputmode="decimal" step="any" min="0" inputmode="decimal" ${c("w")} value="${x.w}"></td><td><input type="text" inputmode="decimal" step="any" min="0" inputmode="decimal" ${c("h")} value="${x.h}"></td><td><input type="text" inputmode="decimal" step="1" min="0" inputmode="numeric" ${c("qty")} value="${x.qty}"></td><td class="a">${a2(x.w,x.h,x.qty)}</td>${pr?`<td><input type="text" inputmode="decimal" step="any" min="0" inputmode="decimal" ${c("price")} value="${pv===undefined?"":pv}"></td><td class="a2">${fmt(n0(pv)*n0(x.qty))}</td>`:""}<td class="no-print x1"><button class="x" data-act="invdel" data-id="${esc(x.id)}" aria-label="×">✕</button></td></tr>`}).join("");
 v.innerHTML=`<div class="card no-print"><h2>${t("addStock")}</h2><div class="af"><input type="text" id="af_type" data-af="type" list="typeList" placeholder="${t("phType")}" value="${esc(afType)}"><input type="text" inputmode="decimal" step="any" min="0" inputmode="decimal" id="af_w" data-af="w" placeholder="${t("len")}"><input type="text" inputmode="decimal" step="any" min="0" inputmode="decimal" id="af_h" data-af="h" placeholder="${t("wid")}"><input type="text" inputmode="decimal" step="1" min="1" inputmode="numeric" id="af_q" data-af="q" value="1" aria-label="${t("qty")}">${pr?`<input type="text" inputmode="decimal" step="any" min="0" id="af_p" data-af="p" placeholder="${t("priceS")}">`:""}<button class="ghost add" data-act="invadd">+ ${t("add")}</button></div></div>
 <div class="card"><div class="hh no-print"><h2>${t("invGrid")}</h2><div class="hb"><button class="ghost" data-act="invpdf">📄 ${t("pdf")}</button><button class="ghost" data-act="invprint">🖨 ${t("print")}</button></div></div>
 <div class="gridw"><table class="grid"><thead><tr><th>#</th><th>${t("tp")}</th><th>${t("len")}</th><th>${t("wid")}</th><th>${t("qty")}</th><th>${t("area")}</th>${pr?`<th>${t("priceS")}</th><th>${t("valT")}</th>`:""}<th class="no-print"></th></tr></thead><tbody>${rs||`<tr><td colspan="${pr?9:7}" class="empty">${t("invEmpty")}</td></tr>`}</tbody>
 <tfoot><tr><td colspan="4">${t("total")}</td><td id="tq"></td><td id="ta"></td>${pr?`<td></td><td id="tv"></td>`:""}<td class="no-print"></td></tr></tfoot></table></div><datalist id="typeList">${typeOpts()}</datalist></div>`;updInvTotals()}
function updInvTotals(){const q=$("#tq"),a=$("#ta"),v=$("#tv");if(!q||!a)return;q.textContent=inv.reduce((s,x)=>s+Math.floor(n0(x.qty)),0);a.textContent=inv.reduce((s,x)=>s+n0(x.w)*n0(x.h)*n0(x.qty)/1e4,0).toFixed(2);if(v)v.textContent=fmt(inv.reduce((s,x)=>s+n0(prices.inv[x.id])*n0(x.qty),0))}
function invAdd(){const g=f=>$("#af_"+f).value,type=g("type").trim()||t("defType"),w=n0(g("w")),h=n0(g("h")),qr=g("q").trim(),q=qr===""?1:Math.max(0,Math.floor(n0(qr)));
 if(!(w>0&&h>0)){toast(t("invBad"));$("#af_w").focus();return}
 const ex=inv.find(x=>x.type===type&&x.w===w&&x.h===h);let id;if(ex){ex.qty=n0(ex.qty)+q;id=ex.id}else{id=uidn();inv.push({id,type,w,h,qty:q,by:me.username,ts:new Date().toISOString()})}
 if(canPrice()&&$("#af_p")&&n0($("#af_p").value)>0){prices.inv[id]=n0($("#af_p").value);savePrices()}
 afType=type;saveInv();audit("inv add",`${type} ${w}x${h} x${q}`);renderInv();renderType();$("#af_w").focus()}
function invEdit(el){const it=inv.find(x=>x.id===el.dataset.inv);if(!it)return;const f=el.dataset.f;
 if(f==="price"){if(!canPrice())return;prices.inv[it.id]=n0(el.value);savePrices()}
 else{if(f==="type")it.type=el.value.trim()||t("defType");else it[f]=f==="qty"?Math.max(0,Math.floor(n0(el.value))):n0(el.value);it.by=me.username;it.ts=new Date().toISOString();saveInv()}
 const tr=el.closest("tr");if(tr){tr.querySelector(".a").textContent=a2(it.w,it.h,it.qty);const a2c=tr.querySelector(".a2");if(a2c)a2c.textContent=fmt(n0(prices.inv[it.id])*n0(it.qty))}
 updInvTotals();const dl=$("#typeList");if(dl)dl.innerHTML=typeOpts()}
async function invDel(id,b){const it=inv.find(x=>x.id===id);if(!it)return;if(!(await askConfirm(t("delQ")(`${it.type} ${cm(mm(it.w))}×${cm(mm(it.h))}`),t("del"))))return;
 inv=inv.filter(x=>x.id!==id);delete prices.inv[id];savePrices();saveInv();audit("inv delete",`${it.type} ${it.w}x${it.h} (qty ${it.qty})`);renderInv();renderType()}

/* ---------- Dimensions list ---------- */
const unitLbl=()=>core.meter==="perimeter"?"m":"m²",meas=r=>core.meter==="perimeter"?2*(n0(r.l)+n0(r.w))/100:n0(r.l)*n0(r.w)/1e4;
const dimPrice=()=>!!me,dimBlank=()=>({type:"",l:"",w:"",q:1,price:""});
function dimTot(){let q=0,m=0,p=0;dim.rows.forEach(r=>{const k=Math.floor(n0(r.q)),x=meas(r);q+=k;m+=x*k;p+=x*n0(r.price)*k});return{q,m,p}}
function dimCells(r){const x=meas(r),k=Math.floor(n0(r.q));return{pc:x,tot:x*k,pp:x*n0(r.price),lt:x*n0(r.price)*k}}
async function loadDims(){dim={name:"",rows:[dimBlank()],lists:await dbGet(uk("dims"),[]),ref:null}}
const saveLists=()=>dbSet(uk("dims"),dim.lists);
function renderDim(){const v=$("#pageView"),pr=dimPrice(),u=unitLbl();if(!dim.rows.length)dim.rows.push(dimBlank());
 const rs=dim.rows.map((r,i)=>{const c=f=>`data-dr="${i}" data-g="dim" data-f="${f}"`,k=dimCells(r);return`<tr><td class="n">${i+1}</td><td><input type="text" ${c("type")} value="${esc(r.type)}"></td><td><input type="text" inputmode="decimal" step="any" min="0" ${c("l")} value="${r.l}"></td><td><input type="text" inputmode="decimal" step="any" min="0" ${c("w")} value="${r.w}"></td><td><input type="text" inputmode="decimal" step="1" min="0" ${c("q")} value="${r.q}"></td><td class="a c-pc">${fmt(k.pc,3)}</td><td class="a c-tot">${fmt(k.tot)}</td>${pr?`<td><input type="text" inputmode="decimal" step="any" min="0" ${c("price")} value="${r.price}"></td><td class="a c-pp">${fmt(k.pp)}</td><td class="a c-lt">${fmt(k.lt)}</td>`:""}<td class="x1 no-print"><button class="x" data-act="dimrowdel" data-i="${i}" aria-label="×">✕</button></td></tr>`}).join("");
 const T=dimTot(),ls=dim.lists.map((l,i)=>`<div class="ent2"><b>${esc(l.name||"—")}</b><span class="es">${l.rows.length} ${t("rows")} · ${dtf(l.ts)}</span><span class="bt"><button class="ghost" data-act="dimload" data-i="${i}">${t("load")}</button><button class="x" data-act="dimlistdel" data-i="${i}" aria-label="×">✕</button></span></div>`).join("");
 v.innerHTML=`<div class="card no-print"><h2>${t("dimT")}</h2><div class="tb"><input type="text" id="dimName" class="grow" data-ph="dimName" placeholder="${t("dimName")}" value="${esc(dim.name)}"><button class="ghost" data-act="dimadd">${t("addRow")}</button><button class="ghost" data-act="dimimport">📄 ${t("importPdf")}</button><button class="ghost" data-act="dimcut">⇦ ${t("impCut")}</button><select id="dimClient"><option value="">${t("client")}…</option>${clients.map(c=>`<option value="${esc(c.id)}"${dim.ref&&dim.ref.cid===c.id?" selected":""}>${esc(c.name)}</option>`).join("")}</select><button class="ghost" data-act="dimtocl">🗂 ${t("toClient")}</button><button class="ghost" data-act="dimfin">🔒 ${t("finLock")}</button><button class="ghost" data-act="dimsave">💾 ${t("saveList")}</button><button class="ghost" data-act="dimsend">✂ ${t("toCut")}</button><button class="ghost" data-act="dimclear">${t("clr")}</button></div></div>
 <div class="card"><div class="hh no-print"><h2>${t("dimT")}</h2><div class="hb"><button class="ghost" data-act="dimpdf">📄 ${t("pdf")}</button><button class="ghost" data-act="dimprint">🖨 ${t("print")}</button></div></div>
 <div class="gridw"><table class="grid" id="dimTbl"><thead><tr><th>#</th><th>${t("type")}</th><th>${t("len")}</th><th>${t("wid")}</th><th>${t("qty")}</th><th>${t("pcM")} (${u})</th><th>${t("totM")} (${u})</th>${pr?`<th>${t("unitP")}/${u}</th><th>${t("pcP")}</th><th>${t("lineT")}</th>`:""}<th class="no-print"></th></tr></thead><tbody>${rs}</tbody>
 <tfoot><tr><td colspan="4">${t("grand")}</td><td id="dtq">${T.q}</td><td></td><td id="dtm">${fmt(T.m)}</td>${pr?`<td></td><td></td><td id="dtp">${fmt(T.p)} ${esc(core.currency)}</td>`:""}<td class="no-print"></td></tr></tfoot></table></div></div>
 ${dim.lists.length?`<div class="card no-print"><h2>${t("savedLists")}</h2>${ls}</div>`:""}`}
function dimEdit(el){const r=dim.rows[+el.dataset.dr];if(!r)return;const f=el.dataset.f;r[f]=f==="type"?el.value:f==="q"?Math.max(0,Math.floor(n0(el.value))):(el.value===""?"":n0(el.value));
 const tr=el.closest("tr"),k=dimCells(r);tr.querySelector(".c-pc").textContent=fmt(k.pc,3);tr.querySelector(".c-tot").textContent=fmt(k.tot);const pp=tr.querySelector(".c-pp");if(pp){pp.textContent=fmt(k.pp);tr.querySelector(".c-lt").textContent=fmt(k.lt)}
 const T=dimTot();$("#dtq").textContent=T.q;$("#dtm").textContent=fmt(T.m);const dp=$("#dtp");if(dp)dp.textContent=fmt(T.p)+" "+core.currency}
function cleanRows(rows){return rows.filter(r=>n0(r.l)>0&&n0(r.w)>0).map(r=>{const o={type:r.type||"",l:n0(r.l),w:n0(r.w),q:Math.max(1,Math.floor(n0(r.q))||1)};if(dimPrice()&&r.price!==""&&r.price!==undefined)o.price=n0(r.price);return o})}
function dimSave(){const rows=cleanRows(dim.rows);if(!rows.length)return;dim.lists.unshift({id:uidn(),name:dim.name.trim(),rows,ts:new Date().toISOString(),by:me.username});saveLists();audit("dims save",`${dim.name||"-"} (${rows.length})`);toast(t("saved"));renderDim()}
function loadPanelsToQ(rows,name){if(stMode!=="q"){MS[stMode]={sheets:st.sheets,panels:st.panels,res:st.res};const x=MS.q||{};st.sheets=x.sheets||[{w:"",h:"",q:""}];st.res=null;stMode="q"}
 st.panels=rows.map(r=>({w:r.l,h:r.w,q:r.q}));if(!st.panels.length)st.panels=[{w:"",h:"",q:1}];st.res=null;jobName=name||"";jobEntry=null;$("#jobName").value=jobName}

/* ---------- Securit accessories ---------- */
async function loadAcc(){acc=(await dbGet("acc",[])).filter(a=>a&&a.id);accLog=await dbGet("acclog",[])}
const saveAcc=()=>dbSet("acc",acc);
function accFiltered(){const q=norm(accF.q||"");return acc.filter(a=>(!accF.brand||a.brand===accF.brand)&&(!accF.color||a.color===accF.color)&&(!q||norm([a.desc,a.brand,a.color,a.qty].join(" ")).includes(q)))}
function chipsHTML(){const mk=(kind,vals,cur)=>`<div class="chips2"><b>${t(kind==="brand"?"aBrand":"aColor")}:</b><button class="chp${cur?"":" on"}" data-act="accf" data-k="${kind}" data-v="">${t("all")}</button>${vals.map(v=>`<button class="chp${cur===v?" on":""}" data-act="accf" data-k="${kind}" data-v="${esc(v)}">${esc(v)}</button>`).join("")}</div>`;
 return mk("brand",[...new Set(acc.map(a=>a.brand).filter(Boolean))].sort(),accF.brand)+mk("color",[...new Set(acc.map(a=>a.color).filter(Boolean))].sort(),accF.color)}
const pullForm=a=>`<span class="pf"><input type="text" inputmode="decimal" id="pq" min="1" max="${a.qty}" value="1" aria-label="${t("pullQ")}"><button class="ghost ok" data-act="accpullok" data-id="${esc(a.id)}">✓ ${t("pullOk")}</button><button class="x" data-act="accpullno" aria-label="×">✕</button></span>`;
function accTotals(list){const pr=canPrice();return{q:list.reduce((s,a)=>s+n0(a.qty),0),v:pr?list.reduce((s,a)=>s+n0(a.qty)*n0(prices.acc[a.id]),0):0}}
function renderAccRows(){const body=$("#acBody");if(!body)return;const ro=mode==="acr",pr=canPrice(),list=accFiltered(),T=accTotals(list);$("#acChips").innerHTML=chipsHTML();
 const cs=ro?5+(pr?1:0):6+(pr?2:0);
 const rs=list.map(a=>{const c=f=>`data-ac="${esc(a.id)}" data-g="acm" data-f="${f}"`,pv=prices.acc[a.id];
  const pullTd=`<td class="x1 no-print">${accPull===a.id?pullForm(a):`<button class="ghost pl2" data-act="accpull" data-id="${esc(a.id)}">⬇ ${t("pull")}</button>`}</td>`;
  return ro?`<tr><td class="a">${a.qty}</td><td>${esc(a.desc)}</td><td>${esc(a.brand)}</td><td>${esc(a.color)}</td>${pr?`<td class="a">${pv===undefined?"":fmt(pv)}</td>`:""}${pullTd}</tr>`
  :`<tr><td><input type="text" inputmode="decimal" step="1" min="0" ${c("qty")} value="${a.qty}"></td><td><input type="text" ${c("desc")} value="${esc(a.desc)}"></td><td><input type="text" list="brandList" ${c("brand")} value="${esc(a.brand)}"></td><td><input type="text" list="colorList" ${c("color")} value="${esc(a.color)}"></td>${pr?`<td><input type="text" inputmode="decimal" step="any" min="0" ${c("price")} value="${pv===undefined?"":pv}"></td><td class="a2">${fmt(n0(pv)*n0(a.qty))}</td>`:""}${pullTd.replace('x1 no-print','x1 no-print')}<td class="x1 no-print"><button class="x" data-act="accdel" data-id="${esc(a.id)}" aria-label="×">✕</button></td></tr>`}).join("");
 body.innerHTML=`<div class="gridw"><table class="grid${ro?" big2":""}"><thead><tr><th>${t("aQty")}</th><th>${t("aDesc")}</th><th>${t("aBrand")}</th><th>${t("aColor")}</th>${pr?`<th>${t("unitP")}</th>${ro?"":`<th>${t("valT")}</th>`}`:""}<th class="no-print"></th>${ro?"":`<th class="no-print"></th>`}</tr></thead><tbody>${rs||`<tr><td colspan="${cs}" class="empty">${t("accNone")}</td></tr>`}</tbody>
 <tfoot><tr><td>${T.q}</td><td colspan="${ro?(pr?3:2):3}">${t("total")}</td>${pr&&!ro?`<td></td><td>${fmt(T.v)} ${esc(core.currency)}</td>`:""}<td class="no-print"></td>${ro?"":`<td class="no-print"></td>`}</tr></tfoot></table></div>
 <datalist id="brandList">${[...new Set(acc.map(a=>a.brand).filter(Boolean))].map(b=>`<option value="${esc(b)}">`).join("")}</datalist><datalist id="colorList">${[...new Set(acc.map(a=>a.color).filter(Boolean))].map(b=>`<option value="${esc(b)}">`).join("")}</datalist>`;
 const pq=$("#pq");if(pq){pq.focus();pq.select()}}
function renderAcc(){const v=$("#pageView"),ro=mode==="acr",pr=canPrice();
 const logRows=accLog.slice(-60).reverse().map(l=>`<tr><td>${dtf(l.ts)}</td><td>${esc(l.desc)}</td><td>${esc(l.brand)}</td><td>${esc(l.color)}</td><td class="a">${l.qty}</td><td>${esc(l.by)}</td></tr>`).join("");
 v.innerHTML=`${ro?"":`<div class="card no-print"><h2>${t("accAdd")}</h2><div class="af2"><input type="text" inputmode="decimal" step="1" min="1" id="ad_qty" data-ad="qty" value="1" aria-label="${t("aQty")}" placeholder="${t("aQty")}"><input type="text" id="ad_desc" data-ad="desc" placeholder="${t("aDesc")}"><input type="text" id="ad_brand" data-ad="brand" list="brandList" placeholder="${t("aBrand")}"><input type="text" id="ad_color" data-ad="color" list="colorList" placeholder="${t("aColor")}">${pr?`<input type="text" inputmode="decimal" step="any" min="0" id="ad_price" data-ad="price" placeholder="${t("unitP")}">`:""}<button class="ghost add" data-act="accadd">+ ${t("add")}</button></div></div>`}
 <div class="card"><div class="hh no-print"><h2>${t(ro?"accRO":"tAccM")}</h2><div class="hb"><button class="ghost" data-act="accpdf">📄 ${t("pdf")}</button><button class="ghost" data-act="accprint">🖨 ${t("print")}</button></div></div>
 <input type="search" id="aq" class="${ro?"bigsearch":"hsearch"} no-print" placeholder="${t("srch")}" value="${esc(accF.q)}"><div id="acChips" class="no-print"></div><div id="acBody"></div></div>
 ${ro?"":`<div class="card"><h2>${t("logT")}</h2><div class="gridw"><table class="grid"><thead><tr><th>${t("atT")}</th><th>${t("itemT")}</th><th>${t("aBrand")}</th><th>${t("aColor")}</th><th>${t("aQty")}</th><th>${t("byT")}</th></tr></thead><tbody>${logRows||`<tr><td colspan="6" class="empty">${t("noData")}</td></tr>`}</tbody></table></div></div>`}`;renderAccRows()}
function accAdd(){const g=f=>$("#ad_"+f)?$("#ad_"+f).value:"",desc=g("desc").trim(),qty=Math.floor(n0(g("qty")));if(!desc||qty<1){toast(t("invBad"));$("#ad_desc").focus();return}
 const a={id:uidn(),qty,desc,brand:g("brand").trim(),color:g("color").trim(),by:me.username,ts:new Date().toISOString()};acc.push(a);if(canPrice()&&n0(g("price"))>0){prices.acc[a.id]=n0(g("price"));savePrices()}
 saveAcc();audit("acc add",`${desc} x${qty}`);renderAcc();$("#ad_desc").focus()}
function accEdit(el){const a=acc.find(x=>x.id===el.dataset.ac);if(!a)return;const f=el.dataset.f;
 if(f==="price"){if(!canPrice())return;prices.acc[a.id]=n0(el.value);savePrices()}else{a[f]=f==="qty"?Math.max(0,Math.floor(n0(el.value))):el.value;a.uby=me.username;a.uts=new Date().toISOString();saveAcc()}
 const tr=el.closest("tr"),c=tr&&tr.querySelector(".a2");if(c)c.textContent=fmt(n0(prices.acc[a.id])*n0(a.qty))}
function accPullOk(id){const a=acc.find(x=>x.id===id),q=Math.floor(n0($("#pq").value));if(!a||q<1)return;if(q>n0(a.qty)){toast(t("noStockQ"));return}
 a.qty=n0(a.qty)-q;accLog.push({id:uidn(),item:a.id,desc:a.desc,brand:a.brand,color:a.color,qty:q,by:me.username,ts:new Date().toISOString()});
 saveAcc();dbSet("acclog",accLog);audit("acc pull",`${a.desc} x${q}`);accPull=null;toast(t("pulled")(q,a.qty));if(mode==="acm")renderAcc();else renderAccRows()}
async function accDel(id){const a=acc.find(x=>x.id===id);if(!a||!(await askConfirm(t("delQ")(a.desc),t("del"))))return;acc=acc.filter(x=>x.id!==id);delete prices.acc[id];savePrices();saveAcc();audit("acc delete",a.desc);renderAccRows()}

/* ---------- Admin ---------- */
const pwShown=new Set(),dt=dtf;
function renderAdm(){const v=$("#pageView");if(!isAdmin())return;
 const ur=users.map(u=>`<tr><td><b>${esc(u.username)}</b></td><td>${roleName(u.role)}</td><td class="pwc">${u.pw?(pwShown.has(u.id)?`<code>${esc(u.pw)}</code>`:"••••••••"):`<i>${t("pwSet")}</i>`} ${u.pw?`<button class="x" data-act="usrshow" data-id="${esc(u.id)}">${t(pwShown.has(u.id)?"hidePw":"showPw")}</button>`:""}</td><td class="es">${esc(u.cby||"")} ${u.cts?dt(u.cts):""}</td><td><span class="pf"><input type="text" id="np_${esc(u.id)}" placeholder="${t("newPw")}" autocomplete="off"><button class="ghost" data-act="usrpw" data-id="${esc(u.id)}">${t("chPw")}</button><button class="x" data-act="usrdel" data-id="${esc(u.id)}" aria-label="${t("delU")}">✕</button></span></td></tr>`).join("");
 v.innerHTML=`<div class="card"><h2>${t("usersT")}</h2><div class="gridw"><table class="grid"><thead><tr><th>${t("user")}</th><th>${t("role")}</th><th>${t("pass")}</th><th>${t("cby")}</th><th></th></tr></thead><tbody>${ur}</tbody></table></div>
  <h3>${t("addUser")}</h3><div class="af2"><input type="text" id="nu_name" placeholder="${t("user")}" autocomplete="off"><input type="text" id="nu_pw" placeholder="${t("pass")}" autocomplete="off"><select id="nu_role"><option value="accountant">${t("rAcc")}</option><option value="manager">${t("rManager")}</option><option value="admin">${t("rAdmin")}</option></select><button class="ghost add" data-act="usradd">+ ${t("add")}</button></div><div id="uerr" class="es"></div></div>
 <div class="card"><h2>${t("coreT")}</h2><div class="af2"><label class="lbl">${t("company")}<input type="text" id="co_name" value="${esc(core.company)}"></label><label class="lbl">${t("currency")}<input type="text" id="co_cur" value="${esc(core.currency)}"></label><label class="lbl">${t("meter")}<select id="co_met"><option value="area"${core.meter==="area"?" selected":""}>${t("mArea")}</option><option value="perimeter"${core.meter==="perimeter"?" selected":""}>${t("mPer")}</option></select></label><label class="lbl">${t("digits")}<select id="co_dig"><option value="western"${core.digits!=="arabic"?" selected":""}>${t("dWest")}</option><option value="arabic"${core.digits==="arabic"?" selected":""}>${t("dAr")}</option></select></label><label class="lbl">${t("retMin")}<input type="text" id="co_ret" value="${core.retMin}"></label><label class="lbl">${t("bkFolder")}<input type="text" id="co_bk" value="${esc(core.backupDir)}" dir="ltr"></label><button class="ghost add" data-act="coresave">${t("save")}</button></div></div>
 <div class="card"><h2>${t("bkT")}</h2><div class="tb"><button class="ghost" data-act="bknow">💾 ${t("bkNow")}</button></div><div id="bklist"></div></div>`;admBackups()}
async function admBackups(){const el=$("#bklist");if(!el)return;if(!HOST){el.innerHTML=`<p class="hint">${t("bkDesk")}</p>`;return}
 const r=await hostPost("backup-list",core.backupDir||""),L=(r&&r.list)||[];
 el.innerHTML=L.length?L.slice().reverse().map(s=>{const[n,f]=s.split("|"),d=n.slice(0,4)+"-"+n.slice(4,6)+"-"+n.slice(6,8)+" "+n.slice(9,11)+":"+n.slice(11,13)+":"+n.slice(13,15);return`<div class="ent2"><b>${D(d)}</b><span class="es">${D(f)} ${t("files")}</span><button class="ghost" data-act="bkrestore" data-n="${esc(n)}">↩ ${t("restore")}</button></div>`}).join(""):`<p class="hint">${t("noData")}</p>`}
async function backupNow(){return await hostPost("backup-now",core.backupDir||"")}
async function bkNow(){const r=await backupNow();if(r&&r.ok){audit("backup manual",r.name);toast(t("bkOk"));admBackups()}else toast(t("bkFail"))}
async function bkRestore(n){if(!(await askConfirm(t("bkRestoreQ"),t("restore"))))return;audit("backup restore",n);await flushAudit();const r=await hostPost("backup-restore",(core.backupDir||"")+"\n"+n);if(r&&r.ok){toast(t("bkRestored"));setTimeout(()=>location.reload(),1200)}else toast(t("bkFail"))}
async function dailyBackup(){if(!HOST||!(isAdmin()||me.role==="manager"))return;const b=await dbGet("bk",{}),today=ymd();if(b.last===today)return;const r=await backupNow();if(r&&r.ok){b.last=today;dbSet("bk",b,true);audit("backup auto",r.name)}}
/* ----- activity & audit (Manager + Admin, read-only) ----- */
let auditAll=[];
async function renderAud(){const v=$("#pageView");v.innerHTML=`<div class="card"><h2>${t("dataBy")}</h2><div id="udata"><p class="hint">…</p></div></div><div class="card"><h2>${t("auditT")}</h2><input type="search" id="auq" class="hsearch" placeholder="${t("srch")}"><div id="audit"></div></div>`;fillAud()}
async function fillAud(){const ux=await dbGet("uidx",[]),au=await dbGet("audit",[]),pulls=await dbGet("acclog",[]);auditAll=au;const parts=[];
 for(const u of ux){const[h,d]=await Promise.all([dbGet("u_"+u.id+"_hist",[]),dbGet("u_"+u.id+"_dims",[])]);
  const hr=h.slice().reverse().map(c=>`<tr><td>${dt(c.t)}</td><td>${esc(c.o||"")}</td><td>${esc(c.n||"—")}</td><td>${c.m==="c"?t("tCut"):t("tQ")}</td><td>${D((c.s||[]).length)}</td><td>${D(c.p||"")}</td></tr>`).join(""),
  dr=d.map(l=>{const T=sheetTot(l.rows),pr=canPrice();return`<tr><td>${dt(l.ts)}</td><td>${esc(l.name||"—")}</td><td>${D((l.rows||[]).length)}</td><td>${D(T.q)}</td><td>${fmt(T.m)}</td><td>${pr&&T.p?fmt(T.p):""}</td></tr>`}).join(""),
  pr=pulls.filter(x=>x.by===u.username).slice(-40).reverse().map(x=>`<tr><td>${dt(x.ts)}</td><td>${esc(x.desc)}</td><td>${esc(x.brand)}</td><td>${esc(x.color)}</td><td>${D(x.qty)}</td></tr>`).join(""),
  ar=au.filter(x=>x.by===u.username).slice(-60).reverse().map(x=>`<tr><td>${dt(x.ts)}</td><td>${esc(x.act)}</td><td>${esc(x.d)}</td></tr>`).join("");
  parts.push(`<details class="ud"><summary><b>${esc(u.username)}</b> · ${roleName(u.role)} · ${D(h.length)} / ${D(d.length)} / ${D(pulls.filter(x=>x.by===u.username).length)}</summary>
  <h4>${t("hist")}</h4><table class="grid"><thead><tr><th>${t("atT")}</th><th>${t("orderId")}</th><th>${t("dimName")}</th><th>·</th><th>${t("sheets")}</th><th>${t("pcsS")}</th></tr></thead><tbody>${hr||`<tr><td colspan="6" class="empty">${t("noData")}</td></tr>`}</tbody></table>
  <h4>${t("savedLists")}</h4><table class="grid"><thead><tr><th>${t("atT")}</th><th>${t("dimName")}</th><th>${t("rows")}</th><th>${t("qty")}</th><th>${t("totM")}</th><th>${t("grand")}</th></tr></thead><tbody>${dr||`<tr><td colspan="6" class="empty">${t("noData")}</td></tr>`}</tbody></table>
  <h4>${t("logT")}</h4><table class="grid"><thead><tr><th>${t("atT")}</th><th>${t("aDesc")}</th><th>${t("aBrand")}</th><th>${t("aColor")}</th><th>${t("aQty")}</th></tr></thead><tbody>${pr||`<tr><td colspan="5" class="empty">${t("noData")}</td></tr>`}</tbody></table>
  <h4>${t("auditT")}</h4><table class="grid"><tbody>${ar||`<tr><td class="empty">${t("noData")}</td></tr>`}</tbody></table></details>`)}
 const ud=$("#udata");if(ud)ud.innerHTML=parts.join("");renderAudit()}
function renderAudit(){const e=$("#audit");if(!e)return;const q=norm(($("#auq")||{value:""}).value),a=auditAll.filter(x=>!q||norm(x.by+" "+x.act+" "+x.d+" "+x.ts).includes(q)).slice(-300).reverse();
 e.innerHTML=`<div class="gridw"><table class="grid"><thead><tr><th>${t("atT")}</th><th>${t("byT")}</th><th>·</th><th></th></tr></thead><tbody>${a.map(x=>`<tr><td>${dt(x.ts)}</td><td>${esc(x.by)}</td><td>${esc(x.act)}</td><td>${esc(x.d)}</td></tr>`).join("")||`<tr><td colspan="4" class="empty">${t("noData")}</td></tr>`}</tbody></table></div>`}
/* ----- reports ----- */
async function renderRep(){const v=$("#pageView");v.innerHTML=`<div class="card"><h2>${t("tRep")}</h2><select id="repP"><option value="1">${t("pToday")}</option><option value="7">${t("p7")}</option><option value="30">${t("p30")}</option><option value="0">${t("pAll")}</option></select></div><div id="repBody"><p class="hint">…</p></div>`;$("#repP").value=repP;fillRep()}
async function fillRep(){const ux=await dbGet("uidx",[]),since=repP==="0"?0:Date.now()-(+repP)*864e5,t0=new Date().setHours(0,0,0,0);
 let ord=0,pcs=0,stock=0,used=0,tO=0,tP=0,tU=0;const types={};
 for(const u of ux){const h=await dbGet("u_"+u.id+"_hist",[]);h.forEach(c=>{const ts=n0(c.t);if(ts<since&&!(ts>=t0))return;let S=0,P=0,pc=0;(c.s||[]).forEach(x=>{S+=x[1]*x[2];x[3].forEach(q=>{P+=q[2]*q[3];pc++})});
  if(ts>=since){ord++;pcs+=pc;stock+=S;used+=P;if(c.m==="c"&&c.i&&c.i[5])types[c.i[5]]=(types[c.i[5]]||0)+(c.s||[]).length}if(ts>=t0){tO++;tP+=pc;tU+=P}})}
 const pm={};(await dbGet("acclog",[])).forEach(l=>{if(Date.parse(l.ts)>=since){const k=[l.desc,l.brand,l.color].filter(Boolean).join(" · ");pm[k]=(pm[k]||0)+n0(l.qty)}});
 const top=o=>Object.entries(o).sort((a,b)=>b[1]-a[1]).slice(0,8).map(([k,n])=>`<tr><td>${esc(k)}</td><td class="a">${D(n)}</td></tr>`).join("")||`<tr><td colspan="2" class="empty">${t("noData")}</td></tr>`;
 const e=$("#repBody");if(!e)return;
 e.innerHTML=`<div class="card"><div class="stats"><div class="st"><b>${D(ord)}</b><span>${t("repOrders")}</span></div><div class="st"><b>${D(pcs)}</b><span>${t("repPieces")}</span></div><div class="st w"><b>${stock?D(((stock-used)/stock*100).toFixed(1)):D("0.0")}<small> %</small></b><span>${t("repWaste")}</span></div><div class="st g"><b>${D(tO)}</b><span>${t("repToday")} · ${t("repOrders")}</span></div><div class="st"><b>${D(tP)}</b><span>${t("repToday")} · ${t("repPieces")}</span></div><div class="st"><b>${m2(tU)}<small> ${D("m²")}</small></b><span>${t("repToday")} · ${t("usedA")}</span></div></div></div>
 <div class="card"><h2>${t("repTopGlass")}</h2><table class="grid"><tbody>${top(types)}</tbody></table></div><div class="card"><h2>${t("repTopAcc")}</h2><table class="grid"><tbody>${top(pm)}</tbody></table></div>`}
/* ----- Securit factory (ready-to-expand scaffold) ----- */
async function loadFac(){fac=await dbGet("factory",[])}
const saveFac=()=>dbSet("factory",fac),FST=["new","wip","done"],FSL={new:"sNew",wip:"sWip",done:"sDone"};
function renderFac(){const v=$("#pageView");
 v.innerHTML=`<div class="card"><h2>🏭 ${t("facT")}</h2><p class="hint">${t("facNote")}</p><div class="af2"><input type="text" id="fc_ref" placeholder="${t("facRef")}"><input type="text" id="fc_note" placeholder="${t("aDesc")}"><button class="ghost add" data-act="facadd">+ ${t("facAdd")}</button></div></div>
 <div class="card"><div class="gridw"><table class="grid"><thead><tr><th>${t("atT")}</th><th>${t("facRef")}</th><th>${t("aDesc")}</th><th>${t("status")}</th><th>${t("byT")}</th></tr></thead><tbody>${fac.slice().reverse().map(f=>`<tr><td>${dt(f.uts||f.ts)}</td><td>${esc(f.ref)}</td><td>${esc(f.note)}</td><td><select data-fs="${esc(f.id)}">${FST.map(s=>`<option value="${s}"${f.status===s?" selected":""}>${t(FSL[s])}</option>`).join("")}</select></td><td>${esc(f.uby||f.by)}</td></tr>`).join("")||`<tr><td colspan="5" class="empty">${t("noData")}</td></tr>`}</tbody></table></div></div>`}
function facAdd(){const ref=$("#fc_ref").value.trim(),note=$("#fc_note").value.trim();if(!ref&&!note)return;fac.push({id:uidn(),ref,note,status:"new",by:me.username,ts:new Date().toISOString()});saveFac();audit("factory add",`${ref} ${note}`);renderFac()}
/* ----- Securit clients + completed sheets ----- */
async function loadClients(){clients=await dbGet("clients",[]);cdone=await dbGet("cdone",[])}
const ckey=id=>"client_"+id,cData=async id=>await dbGet(ckey(id),{sheets:[]});
function sheetTot(rows){let q=0,m=0,p=0;(rows||[]).forEach(r=>{const k=n0(r.q),x=meas(r);q+=k;m+=x*k;p+=x*n0(r.price)*k});return{q,m,p}}
function renderCl(){const v=$("#pageView");
 v.innerHTML=`<div class="subtabs no-print"><button class="${cl.sub==="list"?"on":""}" data-act="clsub" data-v="list">👥 ${t("tCl")}</button><button class="${cl.sub==="done"?"on":""}" data-act="clsub" data-v="done">✔ ${t("tDone")}</button></div>
 ${cl.sub==="list"?`<div class="card no-print"><div class="tb"><input type="text" id="clName" class="grow" placeholder="${t("clientName")}"><button class="ghost" data-act="cladd">+ ${t("addClient")}</button></div></div>`:""}
 <div class="card no-print"><input type="search" id="clq" class="hsearch" placeholder="${t("srch")}" value="${esc(cl.q)}"></div><div id="clBody"></div>`;renderClBody()}
function renderClBody(){const b=$("#clBody");if(!b)return;const q=norm(cl.q||"");
 if(cl.sub==="done"){const list=cdone.slice().sort((a,c)=>c.closedAt.localeCompare(a.closedAt)).filter(x=>!q||norm([x.client,x.name,x.date,x.closedBy].join(" ")).includes(q));
  b.innerHTML=`<div class="card"><h2>${t("tDone")}</h2><div class="gridw"><table class="grid"><thead><tr><th>${t("atT")}</th><th>${t("client")}</th><th>${t("dimName")}</th><th>${t("qty")}</th><th>${t("totM")}</th><th>${t("closedBy")}</th><th class="no-print"></th></tr></thead><tbody>${list.map(x=>`<tr><td>${D(x.date)}</td><td>${esc(x.client)}</td><td>${esc(x.name)}</td><td>${D(x.qty)}</td><td>${fmt(x.meters)}</td><td>${esc(x.closedBy)} <span class="es">${dtf(x.closedAt)}</span></td><td class="no-print"><button class="ghost" data-act="clview" data-c="${esc(x.cid)}" data-id="${esc(x.sid)}">${t("view")}</button></td></tr>`).join("")||`<tr><td colspan="7" class="empty">${t("noData")}</td></tr>`}</tbody></table></div></div>${cl.view?clViewHTML():""}`;return}
 const list=clients.filter(c=>!q||norm(c.name).includes(q));
 b.innerHTML=`<div class="card"><div class="chips2">${list.map(c=>`<button class="chp${cl.cur===c.id?" on":""}" data-act="clselect" data-id="${esc(c.id)}">${esc(c.name)}</button>`).join("")||`<span class="hint">${t("noClients")}</span>`}</div></div>${cl.cur?clSheetsHTML():""}`}
function clSheetsHTML(){const c=clients.find(x=>x.id===cl.cur),d=cl.data;if(!c||!d)return`<p class="hint">…</p>`;const open=d.sheets.filter(s=>s.status!=="closed");
 return`<div class="card"><h2>${esc(c.name)} — ${t("openSheets")}</h2><div class="gridw"><table class="grid"><thead><tr><th>${t("dimName")}</th><th>${t("atT")}</th><th>${t("rows")}</th><th>${t("byT")}</th><th></th></tr></thead><tbody>${open.map(s=>`<tr><td>${esc(s.name)}</td><td>${dtf(s.uts||s.ts)}</td><td>${D((s.rows||[]).length)}</td><td>${esc(s.uby||s.by)}</td><td><span class="pf"><button class="ghost" data-act="clopen" data-id="${esc(s.id)}">${t("load")}</button><button class="ghost" data-act="clfin" data-id="${esc(s.id)}">🔒 ${t("finLock")}</button><button class="x" data-act="cldel" data-id="${esc(s.id)}" aria-label="${t("del")}">✕</button></span></td></tr>`).join("")||`<tr><td colspan="5" class="empty">${t("noData")}</td></tr>`}</tbody></table></div></div>`}
function sheetRowsTable(rows,pr){const u=unitLbl(),T=sheetTot(rows);
 return`<div class="gridw"><table class="grid"><thead><tr><th>#</th><th>${t("type")}</th><th>${t("len")}</th><th>${t("wid")}</th><th>${t("qty")}</th><th>${t("pcM")} (${u})</th><th>${t("totM")} (${u})</th>${pr?`<th>${t("unitP")}/${u}</th><th>${t("pcP")}</th><th>${t("lineT")}</th>`:""}</tr></thead><tbody>${rows.map((r,i)=>{const k=dimCells(r);return`<tr><td class="n">${D(i+1)}</td><td>${esc(r.type)}</td><td>${D(r.l)}</td><td>${D(r.w)}</td><td>${D(r.q)}</td><td class="a">${fmt(k.pc,3)}</td><td class="a">${fmt(k.tot)}</td>${pr?`<td class="a">${r.price===undefined||r.price===""?"":fmt(r.price)}</td><td class="a">${fmt(k.pp)}</td><td class="a">${fmt(k.lt)}</td>`:""}</tr>`}).join("")}</tbody><tfoot><tr><td colspan="4">${t("grand")}</td><td>${D(T.q)}</td><td></td><td>${fmt(T.m)}</td>${pr?`<td></td><td></td><td>${fmt(T.p)} ${esc(core.currency)}</td>`:""}</tr></tfoot></table></div>`}
function clViewHTML(){const V=cl.view;if(!V||!V.sheet)return"";const s=V.sheet;
 return`<div class="card"><div class="hh no-print"><h2>🔒 ${esc(V.client)} — ${esc(s.name)}</h2><div class="hb"><button class="ghost" data-act="clpdf">📄 ${t("pdf")}</button><button class="ghost" data-act="clprint">🖨 ${t("print")}</button>${canPrice()?`<button class="ghost" data-act="clreopen">${t("reopen")}</button>`:""}<button class="ghost" data-act="clviewclose">${t("back")}</button></div></div><p class="es">${t("closedBy")}: ${esc(s.closedBy||"")} · ${dtf(s.closedAt)}</p>${sheetRowsTable(s.rows||[],canPrice())}</div>`}
async function clSelect(id){cl.cur=id;cl.data=null;renderClBody();cl.data=await cData(id);renderClBody()}
async function clAdd(){const n=$("#clName").value.trim();if(!n)return;if(clients.some(c=>c.name.toLowerCase()===n.toLowerCase())){toast(t("uExists"));return}
 const c={id:uidn(),name:n,ts:new Date().toISOString(),by:me.username};clients.push(c);dbSet("clients",clients,true);audit("client add",n);$("#clName").value="";clSelect(c.id)}
async function clView(cid,sid){const d=await cData(cid),c=clients.find(x=>x.id===cid);cl.view={cid,sid,sheet:d.sheets.find(x=>x.id===sid),client:c?c.name:""};renderClBody()}
async function finalizeSheet(cid,sid){const c=clients.find(x=>x.id===cid),d=await cData(cid),s=d.sheets.find(x=>x.id===sid);if(!s||s.status==="closed")return;
 if(!(await askConfirm(t("finQ"),t("finLock"))))return;const T=sheetTot(s.rows);s.status="closed";s.closedAt=new Date().toISOString();s.closedBy=me.username;s.qty=T.q;s.meters=+T.m.toFixed(3);
 await store.set(ckey(cid),JSON.stringify(d));cdone.push({cid,client:c?c.name:"",sid,name:s.name,date:ymd(s.closedAt),closedAt:s.closedAt,closedBy:me.username,qty:T.q,meters:s.meters});dbSet("cdone",cdone,true);
 audit("sheet close",`${c?c.name:cid} / ${s.name}`);toast(t("saved"));if(cl.cur===cid)cl.data=d;if(dim.ref&&dim.ref.sid===sid)dim.ref=null;if(mode==="cl")renderCl();else if(mode==="dim")renderDim()}
async function reopenSheet(cid,sid){if(!canPrice())return;const d=await cData(cid),s=d.sheets.find(x=>x.id===sid);if(!s||!(await askConfirm(t("reopen")+"?",t("reopen"))))return;
 s.status="open";delete s.closedAt;delete s.closedBy;await store.set(ckey(cid),JSON.stringify(d));cdone=cdone.filter(x=>x.sid!==sid);dbSet("cdone",cdone,true);audit("sheet reopen",s.name);cl.view=null;if(cl.cur===cid)cl.data=d;renderCl()}
async function delSheet(sid){const d=cl.data,s=d&&d.sheets.find(x=>x.id===sid);if(!s||s.status==="closed")return;if(!(await askConfirm(t("delQ")(s.name),t("del"))))return;
 d.sheets=d.sheets.filter(x=>x.id!==sid);await store.set(ckey(cl.cur),JSON.stringify(d));audit("client sheet delete",s.name);renderClBody()}
function openSheetInDims(sid){const s=cl.data&&cl.data.sheets.find(x=>x.id===sid);if(!s||s.status==="closed")return;dim.rows=(s.rows||[]).map(r=>({type:r.type,l:r.l,w:r.w,q:r.q,price:dimPrice()&&r.price!==undefined?r.price:""}));dim.name=s.name;dim.ref={cid:cl.cur,sid};go("dim")}
async function dimToClient(final){const cid=$("#dimClient").value;if(!cid){toast(t("pickClient"));return}const rows=cleanRows(dim.rows);if(!rows.length)return;
 const c=clients.find(x=>x.id===cid),d=await cData(cid);let s=dim.ref&&dim.ref.cid===cid?d.sheets.find(x=>x.id===dim.ref.sid):null;
 if(s&&s.status==="closed"){toast(t("sheetLocked"));return}
 if(!s){s={id:uidn(),name:dim.name.trim()||ymd(),ts:new Date().toISOString(),by:me.username,status:"open"};d.sheets.unshift(s)}
 s.rows=rows;if(dim.name.trim())s.name=dim.name.trim();s.uby=me.username;s.uts=new Date().toISOString();dim.ref={cid,sid:s.id};
 await store.set(ckey(cid),JSON.stringify(d));audit("client sheet save",`${c?c.name:cid} / ${s.name} (${rows.length})`);if(final)await finalizeSheet(cid,s.id);else{toast(t("saved"));renderDim()}}
function dimFromCut(){const src=stMode==="c"?st.panels:(MS.c&&MS.c.panels)||[],rows=src.filter(p=>num(p.w)&&num(p.h)).map(p=>({type:cutType,l:n0(p.w),w:n0(p.h),q:Math.max(1,Math.floor(n0(p.q))||1),price:""}));
 if(!rows.length){toast(t("noCut"));return}dim.rows=rows;if(!dim.name)dim.name=jobName||"";audit("dims import cut",String(rows.length));renderDim()}
async function usrAdd(){const n=$("#nu_name").value.trim(),p=$("#nu_pw").value,r=$("#nu_role").value,e=$("#uerr");e.textContent="";if(!n||!p){e.textContent=t("uNeed");return}
 if(users.some(u=>u.username.toLowerCase()===n.toLowerCase())){e.textContent=t("uExists");return}
 const salt=b64e(crypto.getRandomValues(new Uint8Array(16)));users.push({id:uidn(),username:n,role:r,salt,hash:await pbk(p,salt),pw:p,cby:me.username,cts:new Date().toISOString()});saveUsers();audit("user add",`${n} (${r})`);renderAdm()}
async function usrPw(id){const u=users.find(x=>x.id===id),p=$("#np_"+id).value;if(!u||!p)return;u.salt=b64e(crypto.getRandomValues(new Uint8Array(16)));u.hash=await pbk(p,u.salt);u.pw=p;saveUsers();audit("user password",u.username);toast(t("saved"));renderAdm()}
function usrDel(id){const u=users.find(x=>x.id===id);if(!u||u.id===me.id||(u.role==="admin"&&users.filter(x=>x.role==="admin").length<2)){toast(t("lastAdmin"));return}users=users.filter(x=>x.id!==id);saveUsers();audit("user delete",u.username);renderAdm()}
function coreSave(){core.company=$("#co_name").value.trim()||"Mohdaly for Glass";core.currency=$("#co_cur").value.trim()||"EGP";core.meter=$("#co_met").value;core.digits=$("#co_dig").value==="arabic"?"arabic":"western";core.retMin=n0($("#co_ret").value)||60;core.backupDir=$("#co_bk").value.trim();
 saveCore();audit("core settings",`${core.company} ${core.currency} ${core.meter} ${core.digits} ret=${core.retMin}`);toast(t("saved"));document.title=core.company;renderAll()}

/* ---------- PDF import + review ---------- */
const DIG=s=>String(s).replace(/[٠-٩]/g,c=>c.charCodeAt(0)-1632).replace(/[۰-۹]/g,c=>c.charCodeAt(0)-1776).replace(/٫/g,".").replace(/،/g,",");
const KW={l:/length|طول/i,w:/width|عرض/i,q:/qty|quantity|عدد|كمية|pcs/i,t:/type|glass|نوع|زجاج|بيان|description/i,n:/^(no\.?|#|م|مسلسل|رقم)$/i};
const numOf=s=>{const x=DIG(s).trim().replace(/,/g,".");return /^\d+(\.\d+)?$/.test(x)?parseFloat(x):null};
const ARPF=/[\uFB50-\uFDFF\uFE70-\uFEFF]/;
function cellStr(parts){const raw=parts.map(p=>p.s).join("");
 if(ARPF.test(raw))return parts.slice().reverse().map(p=>ARPF.test(p.s)?[...p.s].reverse().join("").normalize("NFKC"):p.s).join("");
 let o="";parts.forEach((p,i)=>{if(i&&p.x-(parts[i-1].x+parts[i-1].w)>.8)o+=" ";o+=p.s});return o}
function pdfLines(items,tol){tol=tol||3.5;const a=items.slice().sort((p,q)=>q.y-p.y||p.x-q.x),rows=[];
 a.forEach(it=>{const r=rows.find(r=>Math.abs(r.y-it.y)<tol);if(r)r.c.push(it);else rows.push({y:it.y,c:[it]})});
 return rows.map(r=>{r.c.sort((p,q)=>p.x-q.x);const gs=[];r.c.forEach(it=>{const g=gs[gs.length-1];if(g&&it.x-(g.x+g.w)<tol+.5){g.parts.push(it);g.w=it.x+it.w-g.x}else gs.push({x:it.x,w:it.w,parts:[it]})});
  return gs.map(g=>({x:g.x,w:g.w,s:cellStr(g.parts)}))})}
function fromHeader(cells,hdr){const r={type:"",l:"",w:"",q:"",extra:{},flag:false},ty=[];
 cells.forEach(c=>{const m=DIG(c.s).match(/^(\d+(?:[.,]\d+)?)\s*[xX×*]\s*(\d+(?:[.,]\d+)?)$/);
  if(m){r.l=parseFloat(m[1].replace(",","."));r.w=parseFloat(m[2].replace(",","."));return}
  const cx=c.x+c.w/2,h=hdr.reduce((b,h)=>Math.abs(h.x-cx)<Math.abs(b.x-cx)?h:b,hdr[0]),v=numOf(c.s);
  if(v!==null&&(h.k==="l"||h.k==="w"||h.k==="q")){if(r[h.k]==="")r[h.k]=v;else r.flag=true}
  else if(v!==null&&h.k==="n"){}
  else if(h.k==="x")r.extra[h.name]=(r.extra[h.name]?r.extra[h.name]+" ":"")+c.s;
  else ty.push(c.s)});
 r.type=ty.join(" ");if(!(r.l>0&&r.w>0))return null;if(!(r.q>0)){r.q=1;r.flag=true}return r}
function fromFree(cells){const keep=[];let d=DIG(cells.map(c=>c.s).join(" ")).replace(/(\d{1,2}(?:[.,]\d)?)\s*(?:mm|م\.?م|مم|مللي|ملي|ميلي|ملم)(?![\p{L}])/giu,m0=>{keep.push(m0);return" ¤"+String.fromCharCode(97+keep.length-1)+"¤ "});
 const r={type:"",l:"",w:"",q:"",extra:{},flag:false},f=x=>parseFloat(String(x).replace(",",".")),N="(\\d+(?:[.,]\\d+)?)",X="\\s*[xX×*]\\s*";let rest="";
 const m3=d.match(new RegExp(N+X+N+X+N));
 if(m3){const a=[f(m3[1]),f(m3[2]),f(m3[3])],sm=i=>Number.isInteger(a[i])&&a[i]<=60;
  if(sm(2)&&!sm(0)&&!sm(1)){r.l=a[0];r.w=a[1];r.q=a[2]}else if(sm(0)&&!sm(1)&&!sm(2)){r.q=a[0];r.l=a[1];r.w=a[2]}else{r.l=a[0];r.w=a[1];r.q=a[2];r.flag=true}
  rest=d.slice(0,m3.index)+" "+d.slice(m3.index+m3[0].length)}
 else{const m=d.match(new RegExp(N+X+N));
  if(m){r.l=f(m[1]);r.w=f(m[2]);rest=d.slice(0,m.index)+" "+d.slice(m.index+m[0].length);
   const q=rest.match(/(\d+)\s*(?:pcs?|قطعة|قطع|عدد)|(?:qty|عدد|كمية|العدد)\s*[:=]?\s*(\d+)|=\s*(\d+)\s*$/i);
   if(q){r.q=parseInt(q[1]||q[2]||q[3]);rest=rest.replace(q[0]," ")}
   else{const body=rest.replace(/^\s*\d+\s*[).\-:]\s*/,""),ints=body.match(/(?<![\d.,])\d{1,3}(?![\d.,])/g)||[];if(ints.length)r.q=parseInt(ints[ints.length-1]);if(ints.length!==1)r.flag=true;if(ints.length===1)rest=body.replace(new RegExp("(?<![\\d.,])"+ints[0]+"(?![\\d.,])")," ")}}
  else{const nums=cells.map(c=>numOf(c.s)).filter(v=>v!==null);if(nums.length<3)return null;let a=nums.slice();if(a.length>=4&&Number.isInteger(a[0])&&a[0]<500)a=a.slice(1);
   r.l=a[0];r.w=a[1];r.q=a[2];if(a.length>3||!Number.isInteger(r.q))r.flag=true;r.type=cells.filter(c=>numOf(c.s)===null).map(c=>c.s).join(" ");if(!(r.l>0&&r.w>0))return null;if(!(r.q>0)){r.q=1;r.flag=true}return r}}
 r.type=rest.replace(/^\s*\d+\s*[).\-:]\s*/,"").replace(/\s[-–—|,;:]+\s/g," ").replace(/^[\s\-–—|,;:()]+|[\s\-–—|,;:()]+$/g,"").replace(/¤([a-z])¤/g,(m0,c)=>keep[c.charCodeAt(0)-97]||"").replace(/\s+/g," ").trim();
 if(!(r.l>0&&r.w>0))return null;if(!(r.q>0)||!Number.isInteger(r.q)){r.q=Math.max(1,Math.round(n0(r.q))||1);r.flag=true}return r}
function parseSheet(pages){const out=[],extraCols=[];let hdr=null;
 pages.forEach(pg=>pdfLines(pg.items,pg.tol).forEach(cells=>{const keys=cells.map(c=>Object.keys(KW).find(k=>KW[k].test(DIG(c.s).trim())));
  if(keys.filter(k=>k==="l"||k==="w"||k==="q").length>=2){hdr=cells.map((c,i)=>({x:c.x+c.w/2,k:keys[i]||"x",name:c.s}));hdr.forEach(h=>{if(h.k==="x"&&!extraCols.includes(h.name))extraCols.push(h.name)});return}
  const r=hdr?(fromHeader(cells,hdr)||fromFree(cells)):fromFree(cells);if(r)out.push(r)}));
 return{rows:out,extraCols}}
const guessUnit=rows=>{const mx=Math.max(0,...rows.map(r=>Math.max(n0(r.l),n0(r.w))));return mx>650?"mm":(mx>0&&mx<=6?"m":"cm")};
let pdfMod=null;async function pdfLib(){if(pdfMod)return pdfMod;const m=await import("./pdf.js");m.GlobalWorkerOptions.workerSrc="pdf.worker.js";return pdfMod=m}
async function importPdf(file){let P;try{P=await pdfLib()}catch(e){toast(t("pdfDesk"));return}
 try{const doc=await P.getDocument({data:await file.arrayBuffer()}).promise,pages=[],imgs=[];let chars=0;
  for(let n=1;n<=doc.numPages;n++){const pg=await doc.getPage(n),tc=await pg.getTextContent(),items=tc.items.filter(i=>i.str&&i.str.trim()).map(i=>({s:i.str.trim(),x:i.transform[4],y:i.transform[5],w:i.width||0}));chars+=items.reduce((a,i)=>a+i.s.length,0);pages.push({items});
   if(n<=6){const vp=pg.getViewport({scale:.9}),c=document.createElement("canvas");c.width=vp.width;c.height=vp.height;await pg.render({canvasContext:c.getContext("2d"),viewport:vp}).promise;imgs.push(c.toDataURL("image/jpeg",.6))}}
  const scanned=chars<30;let res=scanned?{rows:[],extraCols:[]}:parseSheet(pages),ocr=false;
  if(scanned&&HOST){toast(t("ocrRun"));ocrBegin();const op=[];for(let n=1;n<=Math.min(doc.numPages,6);n++){const pg=await doc.getPage(n),vp=pg.getViewport({scale:2}),c=document.createElement("canvas");c.width=vp.width;c.height=vp.height;await pg.render({canvasContext:c.getContext("2d"),viewport:vp}).promise;
    const o=await ocrAny(c,{f:file.name,p:n});if(o&&o.words)op.push(toPdfPage(o.words,vp.height))}
   if(op.length){const r2=parseSheet(op);if(r2.rows.length){res=r2;ocr=true}}}
  rev={name:file.name,rows:res.rows.map(r=>({...r,inc:true,flag:r.flag||ocr})),extraCols:res.extraCols,stmt:res.stmt||null,unit:(res.stmt&&res.stmt.unit)||guessUnit(res.rows),scanned:scanned&&!ocr,ocr,imgs,sw:"",sh:""};if(!rev.rows.length)rev.rows.push({type:"",l:"",w:"",q:1,extra:{},flag:false,inc:true});
  if(scanned&&HOST)ocrEnd();audit("pdf import",`${file.name} (${res.rows.length})`);go("rev")}catch(e){toast(t("pdfErr"))}}
function renderRev(){const v=$("#pageView");if(!rev){v.innerHTML="";return}const R=rev;
 const rs=R.rows.map((r,i)=>{const c=f=>`data-rv="${i}" data-g="rev" data-f="${f}"`;return`<tr class="${r.flag?"flag":""}"><td><input type="checkbox" ${c("inc")} ${r.inc?"checked":""}></td><td class="n">${i+1}</td><td><input type="text" ${c("type")} value="${esc(r.type)}"></td><td><input type="text" inputmode="decimal" step="any" ${c("l")} value="${r.l}"></td><td><input type="text" inputmode="decimal" step="any" ${c("w")} value="${r.w}"></td><td><input type="text" inputmode="decimal" step="1" ${c("q")} value="${r.q}"></td>${R.extraCols.map(k=>`<td><input type="text" data-rv="${i}" data-g="rev" data-f="x:${esc(k)}" value="${esc(r.extra[k]||"")}"></td>`).join("")}<td class="es">${r.flag?"⚠ "+t("chk"):""}</td><td class="x1 no-print"><button class="x" data-act="revdel" data-i="${i}" aria-label="×">✕</button></td></tr>`}).join("");
 v.innerHTML=`<div class="card no-print"><h2>${t("revT")}</h2><div class="tb"><span class="chip">${t("revFile")}: ${esc(R.name)}</span><span class="chip">${t("parsedN")(R.rows.filter(r=>n0(r.l)>0).length)}</span><label class="lbl inl">${t("unit")}<select id="rvunit"><option value="mm"${R.unit==="mm"?" selected":""}>mm</option><option value="cm"${R.unit==="cm"?" selected":""}>cm</option><option value="m"${R.unit==="m"?" selected":""}>m</option></select></label>
  <label class="lbl inl">${t("sheets")} (cm)<span class="pf"><input type="text" inputmode="decimal" id="rvsw" step="any" placeholder="${t("len")}" value="${R.sw}"><input type="text" inputmode="decimal" id="rvsh" step="any" placeholder="${t("wid")}" value="${R.sh}"></span></label></div>
  ${R.scanned?`<p class="warn">${t("scanMsg")}</p>`:""}${R.ocr?`<p class="warn">${t("ocrNote")}</p>`:""}
  <div class="tb"><button class="big sm" data-act="revconfirm">✂ ${t("conf")}</button><button class="ghost" data-act="revadd">${t("addRow")}</button><button class="ghost" data-act="revdims">${t("toDims")}</button><button class="ghost" data-act="revpdf">📄 ${t("pdf")}</button><button class="ghost" data-act="revcancel">${t("cancel")}</button></div></div>
 <div class="card"><div class="gridw"><table class="grid"><thead><tr><th>${t("inc")}</th><th>#</th><th>${t("type")}</th><th>${t("len")}</th><th>${t("wid")}</th><th>${t("qty")}</th>${R.extraCols.map(k=>`<th>${esc(k)}</th>`).join("")}<th></th><th class="no-print"></th></tr></thead><tbody>${rs}</tbody></table></div></div>
 ${R.imgs.length?`<details class="card no-print"${R.scanned?" open":""}><summary>${t("pages")} (${R.imgs.length})</summary>${R.imgs.map(s=>`<img class="pgimg" src="${s}" alt="">`).join("")}</details>`:""}`}
function revEdit(el){const r=rev.rows[+el.dataset.rv],f=el.dataset.f;if(!r)return;if(f==="inc")r.inc=el.checked;else if(f.startsWith("x:"))r.extra[f.slice(2)]=el.value;else if(f==="type")r.type=el.value;else r[f]=el.value===""?"":n0(el.value)}
function revConfirm(){const f=revF(),rows=rev.rows.filter(r=>r.inc&&n0(r.l)>0&&n0(r.w)>0).map(r=>({type:r.type,l:+(n0(r.l)*f).toFixed(2),w:+(n0(r.w)*f).toFixed(2),q:Math.max(1,Math.floor(n0(r.q))||1)}));if(!rows.length)return;
 const sw=n0(rev.sw),sh=n0(rev.sh),have=(MS.q&&MS.q.sheets||(stMode==="q"?st.sheets:[])).some(s=>num(s.w)&&num(s.h));
 if(!(sw>0&&sh>0)&&!have){toast(t("sheetNeed"));$("#rvsw").focus();return}
 loadPanelsToQ(rows,rev.name.replace(/\.pdf$/i,""));if(sw>0&&sh>0)st.sheets=[{w:sw,h:sh,q:""}];
 if(new Set(rows.map(r=>r.type).filter(Boolean)).size>1)toast(t("multiType"));
 audit("pdf confirm",`${rev.name} (${rows.length})`);go("q",()=>{clearTimeout(tm);optimize("waste")})}
function renderPage(){if(!me)return;const f={dim:renderDim,acr:renderAcc,acm:renderAcc,adm:renderAdm,rev:renderRev,cl:renderCl,fac:renderFac,rep:renderRep,aud:renderAud}[mode];if(f)f()}

/* ---------- Print / PDF documents ---------- */
function phead(title){return`<div class="ph"><img src="${logoW||logoSrc}" alt=""><div class="pc"><b>${esc(core.company)}</b><span>${esc(title)}</span></div><div class="pm">${dtf(Date.now())}<br>${esc(me?me.username:"")}</div></div>`}
function ptable(heads,rows,foot){return`<table class="pt"><thead><tr>${heads.map(h=>`<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join("")}</tr>`).join("")}</tbody>${foot?`<tfoot>${foot}</tfoot>`:""}</table>`}
function docOf(kind){const pr=canPrice(),u=unitLbl(),cur=esc(core.currency);
 if(kind==="dims"){const pd=dimPrice(),T=dimTot(),H=["#",t("type"),t("len"),t("wid"),t("qty"),`${t("pcM")} (${u})`,`${t("totM")} (${u})`].concat(pd?[`${t("unitP")}/${u}`,t("pcP"),t("lineT")]:[]);
  const R=dim.rows.filter(r=>n0(r.l)>0||n0(r.w)>0).map((r,i)=>{const k=dimCells(r);return[D(i+1),esc(r.type),D(r.l),D(r.w),D(r.q),fmt(k.pc,3),fmt(k.tot)].concat(pd?[r.price===""?"":fmt(r.price),fmt(k.pp),fmt(k.lt)]:[])});
  return{title:t("dimT")+(dim.name?" — "+dim.name:""),cols:H.length,html:ptable(H,R,`<tr><td colspan="4">${t("grand")}</td><td>${D(T.q)}</td><td></td><td>${fmt(T.m)}</td>${pd?`<td></td><td></td><td>${fmt(T.p)} ${cur}</td>`:""}</tr>`)}}
 if(kind==="csheet"&&cl.view&&cl.view.sheet){const s=cl.view.sheet,rows=s.rows||[],T=sheetTot(rows),H=["#",t("type"),t("len"),t("wid"),t("qty"),`${t("pcM")} (${u})`,`${t("totM")} (${u})`].concat(pr?[`${t("unitP")}/${u}`,t("pcP"),t("lineT")]:[]);
  const R=rows.map((r,i)=>{const k=dimCells(r);return[D(i+1),esc(r.type),D(r.l),D(r.w),D(r.q),fmt(k.pc,3),fmt(k.tot)].concat(pr?[r.price===undefined||r.price===""?"":fmt(r.price),fmt(k.pp),fmt(k.lt)]:[])});
  return{title:`${cl.view.client} — ${s.name}`,cols:H.length,html:ptable(H,R,`<tr><td colspan="4">${t("grand")}</td><td>${D(T.q)}</td><td></td><td>${fmt(T.m)}</td>${pr?`<td></td><td></td><td>${fmt(T.p)} ${cur}</td>`:""}</tr>`)}}
 if(kind==="inv"){const H=["#",t("tp"),t("len"),t("wid"),t("qty"),t("area")].concat(pr?[t("priceS"),t("valT")]:[]);
  const R=inv.map((x,i)=>[i+1,esc(x.type),x.w,x.h,x.qty,a2(x.w,x.h,x.qty)].concat(pr?[prices.inv[x.id]===undefined?"":fmt(prices.inv[x.id]),fmt(n0(prices.inv[x.id])*n0(x.qty))]:[]));
  const q=inv.reduce((s,x)=>s+n0(x.qty),0),a=inv.reduce((s,x)=>s+n0(x.w)*n0(x.h)*n0(x.qty)/1e4,0),v=inv.reduce((s,x)=>s+n0(prices.inv[x.id])*n0(x.qty),0);
  return{title:t("tInv"),cols:H.length,html:ptable(H,R,`<tr><td colspan="4">${t("total")}</td><td>${q}</td><td>${a.toFixed(2)}</td>${pr?`<td></td><td>${fmt(v)} ${cur}</td>`:""}</tr>`)}}
 if(kind==="acc"){const list=accFiltered(),T=accTotals(list),H=[t("aQty"),t("aDesc"),t("aBrand"),t("aColor")].concat(pr?[t("unitP"),t("valT")]:[]);
  const R=list.map(a=>[a.qty,esc(a.desc),esc(a.brand),esc(a.color)].concat(pr?[prices.acc[a.id]===undefined?"":fmt(prices.acc[a.id]),fmt(n0(prices.acc[a.id])*n0(a.qty))]:[]));
  return{title:t("tAccM")+(accF.brand||accF.color?" — "+[accF.brand,accF.color].filter(Boolean).join(" / "):""),cols:H.length,html:ptable(H,R,`<tr><td>${T.q}</td><td colspan="3">${t("total")}</td>${pr?`<td></td><td>${fmt(T.v)} ${cur}</td>`:""}</tr>`)}}
 if(kind==="rev"&&rev){const f=revF(),H=["#",t("type"),t("len")+" (cm)",t("wid")+" (cm)",t("qty")].concat(rev.extraCols),rows=rev.rows.filter(r=>r.inc&&n0(r.l)>0&&n0(r.w)>0);
  return{title:t("revT")+" — "+rev.name,cols:H.length,html:ptable(H,rows.map((r,i)=>[i+1,esc(r.type),+(n0(r.l)*f).toFixed(2),+(n0(r.w)*f).toFixed(2),r.q].concat(rev.extraCols.map(k=>esc(r.extra[k]||"")))),`<tr><td colspan="4">${t("totQ")}</td><td>${rows.reduce((s,r)=>s+n0(r.q),0)}</td>${rev.extraCols.map(()=>"<td></td>").join("")}</tr>`)}}
 return null}
const defKind=()=>({q:"cut",c:"cut",dim:"dims",inv:"inv",acr:"acc",acm:"acc",rev:"rev",cl:"csheet"}[mode]||"cut");
function prepDoc(kind){let o="portrait";
 if(kind==="cut"){const sh=st.res?st.res.sol.sheets:[];o=sh.length&&sh.filter(x=>x.W>=x.H).length>=sh.length/2?"landscape":"portrait";document.body.style.setProperty("--pmh",o==="landscape"?"112mm":"172mm");
  $("#printHead").innerHTML=phead((mode==="c"?t("tCut")+(cutType?" · "+cutType:""):t("tQ"))+(jobName?" — "+jobName:""));document.body.classList.remove("pa")}
 else{const d=docOf(kind);if(!d)return o;o=d.cols>7?"landscape":"portrait";$("#printArea").innerHTML=phead(d.title)+d.html;document.body.classList.add("pa")}
 $("#pgcss").textContent=`@page{size:A4 ${o};margin:0}`;return o}
const endDoc=()=>document.body.classList.remove("pa");
function printNow(kind){kind=typeof kind==="string"?kind:defKind();prepDoc(kind);window.print();endDoc()}
function exportPDF(kind){kind=typeof kind==="string"?kind:defKind();const o=prepDoc(kind);
 if(window.chrome&&window.chrome.webview){window.chrome.webview.postMessage("pdf|"+o+"|"+kind);setTimeout(endDoc,30000)}else{toast(t("pdfBrowser"));window.print();endDoc()}}
if(window.chrome&&window.chrome.webview)window.chrome.webview.addEventListener("message",e=>{if(e.data==="pdf-ok"||e.data==="pdf-fail"){endDoc();toast(t(e.data==="pdf-ok"?"pdfOk":"pdfFail"))}});
/* ---------- Cut-from-inventory type picker ---------- */
function renderType(){if(!$("#typeCard"))return;ddTypes=invTypes().filter(x=>x.sheets>0);
 $("#ddb").innerHTML=`<span>${cutType?esc(cutType):t("pick")}</span><i>▾</i>`;
 $("#ddl").innerHTML=ddTypes.map((x,i)=>`<li role="option" data-ti="${i}"><span>${esc(x.type)}</span><b>${D(x.sheets)}</b></li>`).join("")||`<li class="none">${t("noTypes")}</li>`;
 const all=cutType?stockOfType():[];
 $("#avail").innerHTML=(cutType?(all.length>1?`<div class="alert orange">⚠ ${t("multiWarn")}</div>`:"")+`<div class="av"><div class="avh">${t("avail")}</div><div class="szl">${all.map(x=>{const q=Math.max(0,Math.floor(n0(x.qty))),sel=selSheets.has(x.id)||all.length===1;return`<label class="sz${sel?" on":""}${q<=0?" zero":""}"><input type="checkbox" data-sel="${esc(x.id)}" ${sel?"checked":""} ${all.length===1?"disabled":""}><span class="szn">${cm(mm(x.w))}×${cm(mm(x.h))} cm</span><b>×${D(q)}</b>${q<=0?`<i class="zt">${t("zeroTag")}</i>`:""}</label>`}).join("")||`<p class="hint">${t("noStock")}</p>`}</div></div>`:"")+`<p class="hint">${t("cutNote")}</p>`;
 $("#shprow").hidden=!(canPrice()&&cutType);
 $("#cutinfo").innerHTML=lastDeduct?`<div class="ded"><span>📦 ${t("dedT")(dedText())}</span><button class="ghost" data-act="undo">${t("undo")}</button></div>`:""}
function pickType(i){const x=ddTypes[i];if(!x)return;if(lastDeduct){toast(t("lockType"));closeDD();return}
 cutType=x.type;st.res=null;st.msg="";selSheets=new Set();autoSel();closeDD();renderType();renderOut();auto()}

/* ---------- Rendering ---------- */
function sheetSvg(s,i,exp){
 const W=s.W,H=s.H,M=Math.max(W,H),fs=M*.016,mg=fs*3.2,pad=exp?fs*4:0,sw=M*.0018,df=fs*.95,vb=[-mg,-mg-pad,W+mg+fs,H+mg+pad+fs];
 const fits=(x,sz,len)=>String(x).length*.62*sz<=len,used=s.placed.reduce((a,p)=>a+p.w*p.h,0);
 const ln=(a,b,c,d)=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="#5b7184" stroke-width="${sw}"/>`;
 const tx=(x,y,sz,txt,fill,wt,rot)=>`<text x="${x}" y="${y}" ${rot?`transform="rotate(-90 ${x} ${y})" `:""}text-anchor="middle" dominant-baseline="central" font-size="${sz}" font-weight="${wt}" fill="${fill}">${txt}</text>`;
 let o=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.join(" ")}" ${exp?`width="1600" height="${Math.round(1600*vb[3]/vb[2])}"`:'style="display:block;width:100%;height:auto"'} font-family="Inter,Cairo,Arial,sans-serif"><defs><pattern id="hz" width="${fs}" height="${fs}" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="${fs}" stroke="#aebfcb" stroke-width="${fs*.14}"/></pattern></defs><rect x="${vb[0]}" y="${vb[1]}" width="${vb[2]}" height="${vb[3]}" fill="#fff"/>`;
 if(exp)o+=`<text x="${-mg+fs}" y="${-mg-pad*.45}" dominant-baseline="central" font-size="${pad*.42}" font-weight="700" fill="#12222b">${t("sheet")} ${i+1} — ${cm(W)}×${cm(H)} cm — ${(used/(W*H)*100).toFixed(1)}%</text>`;
 const ty=-mg*.5,lx=-mg*.5;
 o+=ln(0,ty,W,ty)+ln(0,ty-fs*.4,0,ty+fs*.4)+ln(W,ty-fs*.4,W,ty+fs*.4)+ln(lx,0,lx,H)+ln(lx-fs*.4,0,lx+fs*.4,0)+ln(lx-fs*.4,H,lx+fs*.4,H);
 o+=tx(W/2,ty-fs*.9,fs*1.2,cm(W),"#33485a",700)+tx(lx-fs*.9,H/2,fs*1.2,cm(H),"#33485a",700,true);
 o+=`<rect width="${W}" height="${H}" fill="#f1f5f8" stroke="#4a6073" stroke-width="${sw*1.6}"/>`;
 (s.rem||[]).forEach(r=>{o+=`<rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" fill="url(#hz)" stroke="${r.re?"#8a6508":"#9fb2c0"}" stroke-width="${r.re?sw*1.4:sw}" stroke-dasharray="${fs*.4} ${fs*.3}"/>`;
  const l=cm(r.w)+"×"+cm(r.h);if(r.h>df*2&&fits(l,df,r.w-df))o+=tx(r.x+r.w/2,r.y+r.h/2,df,l,"#46596a",600)});
 s.placed.forEach((p,k)=>{
  const nf=Math.min(fs*2.2,p.w*.5,p.h*.5),cx=p.x+p.w/2,cy=p.y+p.h/2,pw=cm(p.w),ph=cm(p.h),lbl=pw+"×"+ph;
  const top=p.h>=nf+df*3.4&&fits(pw,df,p.w-df),left=p.w>=nf+df*3.4&&fits(ph,df,p.h-df),num=nf>=fs*.8;
  o+=`<g class="pn" style="animation-delay:${Math.min(k*22,700)}ms"><rect x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}" fill="${p.done?"#bfe6cc":`hsl(${hue(p.id)},60%,80%)`}" stroke="#16324a" stroke-width="${sw}"/>`;
  if(num)o+=tx(cx,cy,nf,D(p.seq||p.id),"#0b1e2d",800);if(p.done){const z=Math.min(p.w,p.h);o+=tx(p.x+z*.2,p.y+z*.2,z*.28,"✓","#13734a",900)}
  if(top)o+=tx(cx,p.y+df*1.3,df,pw,"#1d3a52",600);
  if(left)o+=tx(p.x+df*1.3,cy,df,ph,"#1d3a52",600,true);
  if(num&&!top&&!left&&p.h>=nf+df*3&&fits(lbl,df,p.w-df))o+=tx(cx,cy+nf*.6+df*.9,df,lbl,"#1d3a52",600);
  o+="</g>"});
 return o+"</svg>"}
const rng=a=>{a=a.slice().sort((x,y)=>x-y);const o=[];for(let i=0;i<a.length;){let j=i;while(j+1<a.length&&a[j+1]===a[j]+1)j++;o.push(j>i?a[i]+"–"+a[j]:String(a[i]));i=j+1}return o.join(",")};
const retKey=(r,si,ri)=>`${r.stamp}:${si}:${ri}`;
function remRet(si,ri){const r=st.res;if(!r)return;const x=r.sol.sheets[si].rem[ri],w=+(x.w/10).toFixed(1),h=+(x.h/10).toFixed(1),key=retKey(r,si,ri);if(retDone.has(key))return;
 const ex=inv.find(i=>i.type===cutType&&i.w===w&&i.h===h);if(ex){ex.qty=n0(ex.qty)+1;ex.by=me.username;ex.ts=new Date().toISOString()}else inv.push({id:uidn(),type:cutType,w,h,qty:1,by:me.username,ts:new Date().toISOString()});
 retDone.add(key);saveInv();audit("remnant return",`${cutType} ${w}x${h} ${r.oid||""}`);renderInv();renderType();renderOut();toast(t("retOk")(D(w+"×"+h)))}
function renderOut(){const out=$("#out"),r=st.res;
 if(!r){out.innerHTML=`<div class="card empty"><div class="hero"></div><p>${esc(st.msg)||(mode==="c"?(cutType?t("cutNote"):t("pick")):t("empty"))}</p></div>`;return}
 let n=0;const d=()=>"",sol=r.sol,S=stockOf(sol),P=placedArea(sol),pc=v=>S>0?D((v/S*100).toFixed(1)):D("0.0");
 const info=r.info||{cap:0,nofit:0,extra:0,sugg:[],zeroUse:[],ignored:0},partial=info.cap>0||info.nofit>0,pt=partial?` <small class="pt2">(${t("partial")})</small>`:"";
 const rem=sol.sheets.flatMap(s=>s.rem||[]).filter(x=>x.re),remA=rem.reduce((a,x)=>a+x.w*x.h,0),groups={};
 sol.sheets.forEach(s=>{const k=cm(s.W)+"×"+cm(s.H);groups[k]=(groups[k]||0)+1});
 const placed=sol.sheets.reduce((a,s)=>a+s.placed.length,0),total=r.total||placed+sol.un.length;
 let cost=null;if(canPrice()){if(mode==="c"&&r.types&&r.types.length){const ov=n0(st.shp);let c=0,ok=false;sol.sheets.forEach(s=>{const p=ov>0?ov:n0(prices.inv[(r.types[s.ty]||{}).id]);if(p){c+=p;ok=true}});if(ok)cost=fmt(c)}else if(mode==="q"&&n0(st.pm2)>0)cost=fmt(S/1e6*n0(st.pm2))}
 const tile=(c,v,u,l,sub,ex)=>`<div class="st ${c}"><b>${v}${u?`<small> ${u}</small>`:""}</b><span>${l}${sub?" · "+sub:""}</span>${ex?`<em>${ex}</em>`:""}</div>`;
 const ban=[];
 if(info.cap>0)ban.push(`<div class="alert red"><b>⛔ ${t("capT")}</b> ${t("capMsg")(D(info.cap),D(info.extra))}</div>`);
 if(info.nofit>0)ban.push(`<div class="alert red"><b>⛔</b> ${t("nofitMsg")(D(info.nofit))}<ul>${info.sugg.map(s=>`<li>${t("suggMsg")(cm(s.w)+"×"+cm(s.h),cm(s.sw)+"×"+cm(s.sh),cm(s.dw),cm(s.dh))}</li>`).join("")}</ul></div>`);
 if(info.zeroUse&&info.zeroUse.length)ban.push(`<div class="alert orange"><b>⚠</b> ${t("zeroWarn")} ${info.zeroUse.map(z=>{const it=inv.find(x=>x.id===z.id);return it?`${cm(mm(it.w))}×${cm(mm(it.h))} ×${D(z.n)}`:""}).join(", ")}</div>`);
 if(info.ignored)ban.push(`<div class="alert yellow">${t("ign")(D(info.ignored))}</div>`);
 const cand=[];if(mode==="c")sol.sheets.forEach((s,si)=>(s.rem||[]).forEach((x,ri)=>{if(okRem98(x))cand.push({si,ri,x})}));
 out.innerHTML=`${ban.join("")}
 <div class="card"><div class="stats">${tile("",D(sol.sheets.length),"",t("need"),Object.entries(groups).map(([k,c])=>D(c)+"× "+k+" cm").join(", "),t("pcs")(D(placed),D(total)))}
  ${tile("",m2(P),D("m²"),t("usedA"))}${tile("w",m2(S-P),D("m²"),t("wasteA")+pt)}${tile("w",pc(S-P),"%",t("waste")+pt)}${tile("g",pc(P),"%",t("util"))}${cost!==null?tile("",cost,esc(core.currency),t("matCost")+pt):""}</div>
  <p class="hint">${t("wasteExp")(m2(S-P),pc(S-P),m2(S))}</p>${r.rotInfo?`<p class="hint">${t("rotInfo")(D(r.rotInfo.rot),D(r.rotInfo.norm),r.rotInfo.pick)}</p>`:""}
  <p class="hint">${t("rem")}: ${D(rem.length)} · ${m2(remA)} ${D("m²")} — ${t("stock")}: ${m2(S)} ${D("m²")}${r.oid?` — ${t("orderId")}: <b>${D(r.oid)}</b>`:""}</p></div>
 ${mode==="c"&&lastDeduct?`<div class="card ded no-print"><span>📦 ${t("dedT")(dedText())}</span><button class="ghost" data-act="undo">${t("undo")}</button></div>`:""}
 <div class="card no-print"><div class="ex"><button class="ghost" data-act="png">🖼 ${t("png")}</button><button class="ghost" data-act="pdf">📄 ${t("pdf")}</button><button class="ghost" data-act="print">🖨 ${t("print")}</button><button class="ghost again" data-act="again">↻ ${t("again")}</button></div></div>
 ${sol.sheets.map((s,i)=>{const used=s.placed.reduce((a,p)=>a+p.w*p.h,0),A=s.W*s.H,g={};
  s.placed.forEach(p=>{const q=(g[p.id]=g[p.id]||{id:p.id,w:p.ow,h:p.oh,n:0,s:[]});q.n++;q.s.push(p.seq||0)});
  return`<div class="card sheetc"><div class="shh"><b>${t("sheet")} ${D(i+1)}</b><div class="pills"><span class="pill">${cm(s.W)} × ${cm(s.H)} cm</span><span class="pill ok">${t("used")} ${D((used/A*100).toFixed(1))}%</span><span class="pill wa">${t("waste")} ${D(((A-used)/A*100).toFixed(1))}%</span></div></div><div class="sv">${sheetSvg(s,i,false)}</div>
  <div class="pl">${Object.values(g).sort((a,b)=>a.id-b.id).map(x=>`<span><i style="background:hsl(${hue(x.id)},60%,80%)"></i><b>${D(rng(x.s))}</b> ${cm(x.w)}×${cm(x.h)} ×${D(x.n)}</span>`).join("")}</div>
  ${(s.rem||[]).length?`<div class="pl off"><b class="offh">${t("off")} (${D(s.rem.length)}):</b>${remAsc(s.rem).map(x=>`<span class="${x.re?"re":""}">${cm(x.w)} × ${cm(x.h)} ${t("cmU")}</span>`).join("")}</div>`:""}</div>`}).join("")}
 ${cand.length?`<div class="card no-print"><h2>${t("retT")}</h2><p class="hint">${t("retNote")(D(core.retMin))}</p><div class="pl">${cand.slice().sort((a,b)=>a.x.w*a.x.h-b.x.w*b.x.h).map(c=>{const dn=retDone.has(retKey(r,c.si,c.ri));return`<button class="ghost" data-act="remret" data-si="${c.si}" data-ri="${c.ri}" ${dn?"disabled":""}>${dn?"✓":"↩"} ${t("sheet")} ${D(c.si+1)}: ${cm(c.x.w)}×${cm(c.x.h)}</button>`}).join("")}</div></div>`:""}`}
async function exportPNG(){
 const sh=st.res.sol.sheets,W=1600,imgs=[];let H=0;
 for(let i=0;i<sh.length;i++){const svg=sheetSvg(sh[i],i,true),hh=+svg.match(/height="(\d+)"/)[1];
  const im=new Image();await new Promise(ok=>{im.onload=ok;im.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg)});imgs.push([im,hh]);H+=hh+20}
 const c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,W,H);
 let y=0;imgs.forEach(([im,hh])=>{x.drawImage(im,0,y,W,hh);y+=hh+20});
 c.toBlob(b=>{const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="glass-cutting-plan.png";document.body.appendChild(a);a.click();a.remove()})}

/* ---------- events ---------- */
const ACT={addsheet:()=>addRow("sheets"),addpanel:()=>addRow("panels"),new:()=>askReset(),jbrestore:()=>jbRestore(),clearh:()=>clearHist(),png:()=>exportPNG(),pdf:()=>exportPDF(),print:()=>printNow(),
 again:()=>optimize("again"),undo:()=>undoCut(),invadd:()=>invAdd(),invpdf:()=>exportPDF("inv"),invprint:()=>printNow("inv"),ddtoggle:()=>$("#dd").classList.toggle("open"),invdel:(d,b)=>invDel(d.id,b),
 dimadd:()=>{dim.rows.push(dimBlank());renderDim()},dimimport:()=>$("#pdfIn").click(),dimsave:()=>dimSave(),dimsend:()=>{const r=cleanRows(dim.rows);if(!r.length)return;loadPanelsToQ(r,dim.name.trim());go("q")},
 dimclear:()=>{dim.rows=[dimBlank()];dim.name="";dim.ref=null;renderDim()},dimpdf:()=>exportPDF("dims"),dimprint:()=>printNow("dims"),
 dimrowdel:d=>{dim.rows.splice(+d.i,1);renderDim()},dimload:d=>{const l=dim.lists[+d.i];if(!l)return;dim.name=l.name;dim.ref=null;dim.rows=l.rows.map(r=>({type:r.type,l:r.l,w:r.w,q:r.q,price:dimPrice()&&r.price!==undefined?r.price:""}));renderDim()},
 dimcut:()=>dimFromCut(),dimtocl:()=>dimToClient(false),dimfin:()=>dimToClient(true),
 clsub:d=>{cl.sub=d.v;cl.view=null;renderCl()},cladd:()=>clAdd(),clselect:d=>clSelect(d.id),clview:d=>clView(d.c,d.id),clviewclose:()=>{cl.view=null;renderClBody()},clfin:d=>finalizeSheet(cl.cur,d.id),clopen:d=>openSheetInDims(d.id),cldel:d=>delSheet(d.id),clreopen:()=>reopenSheet(cl.view.cid,cl.view.sheet.id),clpdf:()=>exportPDF("csheet"),clprint:()=>printNow("csheet"),
 facadd:()=>facAdd(),remret:d=>remRet(+d.si,+d.ri),bknow:()=>bkNow(),bkrestore:d=>bkRestore(d.n),
 dimlistdel:d=>{dim.lists.splice(+d.i,1);saveLists();renderDim()},
 accadd:()=>accAdd(),accdel:d=>accDel(d.id),accpull:d=>{accPull=d.id;renderAccRows()},accpullok:d=>accPullOk(d.id),accpullno:()=>{accPull=null;renderAccRows()},
 accf:d=>{accF[d.k]=d.v;renderAccRows()},accpdf:()=>exportPDF("acc"),accprint:()=>printNow("acc"),
 usradd:()=>usrAdd(),usrdel:d=>usrDel(d.id),usrpw:d=>usrPw(d.id),usrshow:d=>{pwShown.has(d.id)?pwShown.delete(d.id):pwShown.add(d.id);renderAdm()},coresave:()=>coreSave(),
 revconfirm:()=>revConfirm(),revadd:()=>{rev.rows.push({type:"",l:"",w:"",q:1,extra:{},flag:false,inc:true});renderRev()},revdel:d=>{rev.rows.splice(+d.i,1);renderRev()},
 revdims:()=>{const f=revF();dim.rows=rev.rows.filter(r=>r.inc&&n0(r.l)>0&&n0(r.w)>0).map(r=>({type:r.type,l:+(n0(r.l)*f).toFixed(2),w:+(n0(r.w)*f).toFixed(2),q:r.q,price:r.rate!==undefined&&r.rate!==""?r.rate:""}));dim.name=rev.name.replace(/\.pdf$/i,"");go("dim")},
 revpdf:()=>exportPDF("rev"),revcancel:()=>{rev=null;go("q")},logout:()=>logout()};
document.addEventListener("input",e=>{const el=e.target,d=el.dataset,id=el.id;
 if(d.l){jobEntry=null;st[d.l][d.i][d.k]=el.value===""?"":n0(el.value);auto()}
 else if(d.inv!=null)invEdit(el);else if(d.dr!=null)dimEdit(el);else if(d.ac!=null)accEdit(el);else if(d.rv!=null)revEdit(el);
 else if(d.af==="type")afType=el.value;
 else if(id==="hq"){hq=el.value;renderHist()}else if(id==="jobName")setJobName(el.value);
 else if(id==="aq"){accF.q=el.value;renderAccRows()}else if(id==="auq")renderAudit();
 else if(id==="dimName")dim.name=el.value;
 else if(id==="pm2"){st.pm2=n0(el.value);if(st.res)renderOut()}else if(id==="shp"){st.shp=n0(el.value);if(st.res)renderOut()}
 else if(id==="clq"){cl.q=el.value;renderClBody()}
 else if(id==="kerf"||id==="minrem"||id==="rot"||id==="sswap"){jobEntry=null;core.kerf=n0($("#kerf").value);core.minrem=n0($("#minrem").value);core.rot=$("#rot").checked;const sw=$("#sswap");if(sw)core.sswap=sw.checked;saveCore();auto()}});
document.addEventListener("focusin",e=>{const el=e.target;if(el.dataset&&el.tagName==="INPUT")el.dataset.old=el.value});
function editCtx(el){const d=el.dataset,id=el.id;
 if(d.l)return`${d.l==="panels"?"panel":"sheet"} #${+d.i+1} ${d.k}`;if(d.dr!=null)return`dims row ${+d.dr+1} ${d.f}`;
 if(d.inv!=null){const a=inv.find(x=>x.id===d.inv);return`inventory ${a?a.type+" "+a.w+"x"+a.h:""} ${d.f}`}
 if(d.ac!=null){const a=acc.find(x=>x.id===d.ac);return`accessory ${a?a.desc:""} ${d.f}`}
 if(d.rv!=null)return`review row ${+d.rv+1} ${d.f}`;return{jobName:"order name",kerf:"kerf",minrem:"min remnant",pm2:"price m2",shp:"sheet price override",dimName:"list name",rvsw:"review sheet W",rvsh:"review sheet H"}[id]||""}
document.addEventListener("change",e=>{const el=e.target,d=el.dataset;
 if(el.tagName==="INPUT"&&d&&d.old!==undefined&&d.old!==el.value){const c=editCtx(el);if(c&&me)audit("edit",`${c}: ${d.old||"∅"} → ${el.value||"∅"}`)}
 if(el.id==="rvunit")rev.unit=el.value;else if(el.id==="rvsw")rev.sw=el.value;else if(el.id==="rvsh")rev.sh=el.value;
 else if(d.sel!=null){if(selSheets.has(d.sel))selSheets.delete(d.sel);else selSheets.add(d.sel);renderType();auto()}
 else if(d.fs!=null){const f=fac.find(x=>x.id===d.fs);if(f){const o=f.status;f.status=el.value;f.uby=me.username;f.uts=new Date().toISOString();saveFac();audit("factory status",`${f.ref}: ${o} → ${f.status}`)}}
 else if(el.id==="repP"){repP=el.value;fillRep()}
 else if(el.id==="pdfIn"&&el.files[0]){importPdf(el.files[0]);el.value=""}});
document.addEventListener("click",e=>{
 const pen=e.target.closest(".pen");if(pen){renameStart(+pen.dataset.i);return}
 const en=e.target.closest(".ent");if(en){if(!e.target.closest(".rn"))restore(+en.dataset.ent);return}
 const li=e.target.closest(".ddl li[data-ti]");if(li){pickType(+li.dataset.ti);return}
 if(!e.target.closest(".dd"))closeDD();
 const b=e.target.closest("button");if(!b)return;const d=b.dataset;
 if(d.mode){go(d.mode);return}
 if(d.del){const[l,i]=d.del.split(":"),row=b.closest(".row");if(row.classList.contains("leaving"))return;row.classList.add("leaving");
  setTimeout(()=>{st[l].splice(+i,1);if(!st[l].length)st[l].push({w:"",h:"",q:l==="panels"?1:""});renderRows();auto()},220);return}
 if(d.act&&ACT[d.act])ACT[d.act](d,b)});
document.addEventListener("keydown",e=>{
 if(e.key==="Escape"){closeDD();if(!$("#dlg").hidden)dlgDone(false)}
 const d=e.target.dataset,id=e.target.id;
 if(e.key==="Enter"&&(id==="lu"||id==="lp")){e.preventDefault();submitLogin();return}
 if(e.key==="Enter"&&(e.ctrlKey||e.metaKey)){e.preventDefault();if(mode==="q"||mode==="c")optimize("waste");return}
 if(e.target.classList&&e.target.classList.contains("rn")){if(e.key==="Enter"){e.preventDefault();renameCommit(+d.i,e.target.value)}else if(e.key==="Escape"){renaming=-1;renderHist()}return}
 if(e.key==="Enter"&&e.target.classList&&e.target.classList.contains("ent")){e.preventDefault();restore(+d.ent);return}
 if(e.key==="Enter"&&d.l){e.preventDefault();const a=[...document.querySelectorAll(`[data-l="${d.l}"]`)],i=a.indexOf(e.target);i===a.length-1?addRow(d.l):a[i+1].focus();return}
 if(e.key==="Enter"&&d.af){e.preventDefault();const a=[...document.querySelectorAll("[data-af]")],i=a.indexOf(e.target);i===a.length-1?invAdd():a[i+1].focus();return}
 if(e.key==="Enter"&&d.ad){e.preventDefault();const a=[...document.querySelectorAll("[data-ad]")],i=a.indexOf(e.target);i===a.length-1?accAdd():a[i+1].focus();return}
 if(e.key==="Enter"&&id==="pq"){e.preventDefault();const b=document.querySelector('[data-act="accpullok"]');if(b)accPullOk(b.dataset.id);return}
 if(e.key==="Enter"&&d.g&&d.f){e.preventDefault();const a=[...document.querySelectorAll(`[data-g="${d.g}"][data-f="${d.f}"]`)],i=a.indexOf(e.target);if(a[i+1])a[i+1].focus()}});
window.flushAll=()=>{flushPending();return new Promise(r=>setTimeout(r,40)).then(()=>Promise.all(Object.values(wq))).then(()=>true,()=>true)};addEventListener("pagehide",flushPending);document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden")flushPending()});
document.addEventListener("focusout",e=>{if(e.target.classList&&e.target.classList.contains("rn"))renameCommit(+e.target.dataset.i,e.target.value)});
$("#go").onclick=()=>optimize("waste");$("#new").onclick=()=>askReset();$("#dyes").onclick=()=>dlgDone(true);$("#dno").onclick=()=>dlgDone(false);$("#cfl-r").onclick=()=>location.reload();$("#sbtn").onclick=()=>{settings.sbc=!settings.sbc;saveSettings();layout()};$("#logout").onclick=()=>logout();$("#lgo").onclick=()=>submitLogin();
$("#lang").onclick=()=>{lang=lang==="ar"?"en":"ar";settings.lang=lang;saveSettings();applyLang()};$("#llang").onclick=$("#lang").onclick;
$("#mark").onclick=()=>{const m=$("#mark");m.classList.remove("replay");void m.offsetWidth;m.classList.add("replay")};

/* ======================= v6: labels, scanning, small pieces, Securit orders, accounts, factory, notifications ======================= */
Object.assign(L.en,{payMethod:"Payment method",pm_cash:"Cash",pm_vf_shop:"Vodafone Cash (shop account)",pm_vf_other:"Vodafone Cash (other)",pm_instapay:"InstaPay",pm_cheque:"Cheque",pm_none:"Not specified",rcvBal:"Balances",rcvPMT:"Payment methods",walletT:"Total in wallet",walletIn:"Incoming",walletOut:"Expenses",expB:"Expense",expAdd:"Add wallet expense",balT:"Balance",pmAll:"All-time total",pmCount:"Payments this month",
editB:"Edit",editOn:"Editing — click to finish",editHint:"Edit mode: correct pieces, meters, meter price or the total of any line (clear a field to go back to the automatic value), or add a settlement line. Every change is logged.",adjT:"Settlement",adjAdd:"Settlement line",autoCalc:"Back to automatic calculation",
addT:"Add-on rates per m² (added to the base glass rate)",prOv:"Special meter price for this invoice",prOvHint:"Overrides the meter rate for this order only; saved prices are not changed.",rateL:"Meter rate",
foldT:"Save locations",fBk:"Backups folder",fArch:"Invoices folder (client archive)",fPdf:"PDF exports folder",pickB:"Choose…",fBad:p=>`Cannot write to this folder: ${p}`,fHint:"Leave empty for the default folder in Documents. The folder must be writable; backups keep the newest 30 copies in the chosen folder.",
wipeUsers:"Also delete the other user accounts (only the Admin account stays)",wipKeep:"Unsaved work from the last session was recovered after an unexpected shutdown.",wipRestore:"Restore it",wipDrop:"Discard",dataT:"Data & backups (Admin only)",bkFileB:"Create backup file",bkFileOk:p=>`Backup file saved: ${p}`,bkUpB:"Upload & restore a backup file",bkUpHint:"Choose a .mgbak file made by this app on any PC. A safety backup of the current data is taken first.",bkUpQ:n=>`Restore the backup file "${n}"? All current data will be replaced by the file's contents (a safety backup is taken first).`,bkUpOk:n=>`Backup restored (${n} files). Reloading…`,bkUpBad:"This is not a valid backup file.",bkUpMachine:"This is an old-format backup made on another PC by an older version; run the new Setup on that PC, then make a new backup file there.",
wipeT:"Wipe all data",wipeHint:"Deletes all orders, clients, accounts, factory records, inventory, history, logs and notifications. User accounts, core settings and the PC lock are kept so you can log in again.",wipeStep1:"1) Take a backup now",wipeBkOk:n=>`Backup taken: ${n}. You have 15 minutes to wipe.`,wipeStep2:"2) Type the phrase and your password, then wipe",wipePhrase:"wipe all data",wipeB:"Wipe all data now",wipeQ:"Last confirmation: wipe ALL application data now? This cannot be undone except by restoring the backup.",wipeNeedBk:"Take a backup first (step 1).",wipeBadPhrase:"Type the phrase exactly.",wipeOld:"The backup is older than 15 minutes. Take a new backup.",wipeDone:n=>`All data wiped (${n} files). Reloading…`,desktopOnly:"This works in the Windows app.",viewB:"View",hideB:"Hide",monthL:"Month",yearL:"Year",thisMonth:"This month",kMm:"Total meters (month)",carryIn:"Carried from previous months",kPaidM:"Paid to factory (month)",kSalesM:"Total sales (month)",perOpen:"opening",pWjCo:"Client price / opening",addWo:"+ Add openings line",
cMis:"Client name does not match between the uploaded images",cLinked:n=>`Linked to existing client: ${n}`,pgRm:"Remove this page",pgRmQ:"Remove this page image?",pgRmQ1:"Remove this page image?",pgRmRows:"Remove the image and the rows read from it",pgRmOnly:"Remove the image only (keep rows)",
simAsk:n=>`"${n}" looks like an existing client. Add this order to the existing client, or create a new client?`,useEx:n=>`Add to existing client: ${n}`,newCl:n=>`Create a new client: ${n}`,monthClose:"Month-end closing",noMonth:"No invoices in this month.",carried:"carried to next month",
rcvTotM:"Outstanding at the end of the month",collM:"Collected this month",mainSz:"Sheet size",cmU:"cm",othAvail:(n,l)=>`${n} other suitable size(s) are available in stock for this work: ${l}. Use them?`,othYes:"Use them",othNo:"No, sheet only",othUsed:n=>`Using ${n} other suitable size(s) from stock.`,othShow:n=>`${n} other suitable size(s) in stock — show`,noPrice:x=>`No client price for: ${x}. Pick the full glass type (e.g. lines / logo / plain) or add it in Prices.`,glassBlk:"Glass pieces",exHint:"",exPr:"Added to meter rate",optT:"Piece options (Double / Bevel / Kharazan / Samli / Hole)",dimsT:"Size",anyType:"* any other type",enterNav:"Enter moves to the next cell; Enter on the last cell adds a new row.",pdfExp:"Export PDF",
agraM:"Agra meters",tenM:"10 mm meters",dashHint:"Click a card to filter the table. Any glass type above 10 m² this month appears here automatically.",frcGotT:"Received",frcRemT:"Remaining at the factory",gotPcs:"Pieces received",gotM2:"Area received",remPcs:"Pieces at the factory",remM2:"Area at the factory",remOrd:"Open orders",today:"Today",
pickT:"Choose order images / PDFs",pickAdd:"Add files",pickRead:"Read & fill automatically",pickEmpty:"No files chosen yet. Drop files here or press Add files.",banView:"Open notifications",banMore:n=>`+${n} more`,dropHere:"Drag & drop the order images / PDFs here, or click to choose",fromSketch:"Read from the sketch:",agraFound:"The sketch says Agra (أجرة) — marked as an Agra order.",facAcc:"Factory account",facPr:"Factory prices",facPrHint:"Base cost rates used for every new factory record. Records with no price yet are filled automatically when you save.",facPrSaved:n=>`Factory prices saved. ${n} record(s) without a price were filled.`,rcvHint:"Scan a label or type a piece code — or type the order number alone to receive the whole order. Enter = check, Enter again = confirm receipt.",rcvCheck:"Check this piece, then press Enter again to confirm receipt.",rcvAlready:t2=>`Already received ${t2}`,rcvNotFound:"No piece with this code.",rcvConfirmB:"Confirm receipt",saveFail:"Could not save to disk. Check free space, then try again.",tFrcS:"Factory receiving",tRcvS:"Receivables",tOrd:"Securit orders",tFrc:"Factory receiving & tracking",tRcv:"Receivables & outstanding balances",tNtf:"Notifications",
ordNo:"Private order no.",ordNoPh:"Order no. (shop only, optional)",gtypePh:"Glass type (for labels)",lblB:"Piece labels",lblT:"Piece labels",lblSize:"Label size (cm)",custom:"Custom",lblPrinter:"Label printer",sysDlg:"(choose when printing)",
lblPrint:"Print to label printer",lblPdf:"Labels to PDF",lblSys:"Print (choose printer)",lblNone:"Run a cutting plan first.",piece:"Piece",order:"Order",lblPrinted:"Sent to the label printer.",lblPrintFail:"Label printing failed.",
scanPh:"Scan a label barcode here…",scanOk:(p,d)=>`✔ Cut: piece ${p} (${d})`,scanDup:(p,ts,by)=>`⚠ Already scanned: piece ${p} at ${ts} by ${by}`,scanBad:"✖ Unknown barcode",scanProg:(a,b)=>`Cut ${a} of ${b}`,cutDone:"Cut",
rcvOk:(p,o)=>`✔ Received: piece ${p} of order ${o}`,rcvDup:(p,ts)=>`⚠ Piece ${p} was already received (${ts})`,
offT:"Available small pieces (offcuts)",offHint:"Small pieces are used first to save full sheets. If a piece fits better inside a full sheet being cut anyway, it is placed there instead.",addOff:"+ Add small piece",
offInfo:(u,s,m)=>`Small pieces used: ${u}. Full sheets saved: ${s}. Pieces moved into full-sheet layouts (better overall waste): ${m}.`,offPill:"small piece",offNone:"Small pieces were not used: all pieces fit inside the full sheets being cut without needing an extra sheet, so the small pieces stay in stock.",
oNew:"New order",oList:"Saved orders",oPrices:"Prices",oDate:"Date",oClient:"Client",oType:"Default glass type",agra:"Subcontract (Agra) order",agraHint:"Client sees normal glass at client price; the factory account records the reduced Agra cost.",
upB:"Upload order images / PDFs (batch)",upHint:"Select all images or PDF pages of one order at once (20+ pages supported). They are read in order and grouped as one order for review.",upRun:(a,b)=>`Reading page ${a} of ${b}…`,upDone:(n,p)=>`${n} rows read from ${p} page(s). Review every row before saving.`,
uM2:"m²",uM:"m (linear)",uPc:"piece",unitCol:"Unit",pDbl:"Double",pBev:"Bevel",pKhz:"Kharazan",pSml:"Samli",hole:"Hole/cutout",holeHint:"Rows marked as hole/cutout are ignored in area and piece counts.",
measCol:"Measure",prCol:"Unit price",amtCol:"Amount",wjT:"Waterjet cutouts / openings",wjM:"Linear meters",wjN:"Openings",wjBasis:"Factory basis",bM:"per meter",bOpen:"per opening",bDim:"by dimensions (m²)",addWj:"+ Add waterjet line",
exT:"Shop extras (client only)",exName:"Item",exSand:"Sandblasting",exLogo:"Logo",exDraw:"Drawing",addEx:"+ Add extra",
sPcs:"Pieces",sM2:"Total m²",sGlass:"Glass",sProc:"Processes",sWj:"Waterjet",sEx:"Shop extras",sTot:"Order total (client)",
oSave:"Save & post",oSaved:"Order saved and posted to the client account, factory account and factory pending balance.",oNeedNo:"Enter the order number.",oNeedCl:"Choose or type the client.",oNeedRow:"Add at least one piece.",oLocked:"This order is on a closed invoice and is locked.",oDupNo:n=>`Order number ${n} already exists. Open it instead?`,oOpen:"Open",oClear:"New",
simT:"Similar client names exist:",simUse:"Use",simQ:(n,s)=>`A similar client already exists: "${s}". Add "${n}" anyway?`,addAnyway:"Add anyway",
cpT:"Client prices",fpT:"Factory price",pGlass:"Glass price per m² by type",pProc:"Processes",basis:"Basis",bM2:"m²",bLm:"linear m (perimeter)",pWj:"Waterjet",pWjC:"Client price / m",pWjM:"Factory / m",pWjO:"Factory / opening",pWjD:"Factory / m²",pAgra:"Agra factory price / m²",pDef:"Default",pEx:"Shop extras default prices",
acctT:"Client account",invNo:"Invoice",openBal:"Previous balance",lineD:"Description",value:"Value",totAcc:"Total account",recv:"Received",ownDisc:"Shop owner discount",remain:"Remaining",addPay:"Add received amount",note:"Note",
invClose:"Close invoice",invCloseQ:(r)=>`Close this invoice? ${r>0?`The remaining ${r} will roll over as the opening balance of the next invoice.`:"It will be locked."}`,invClosed:"Invoice closed and locked.",invRoll:r=>`Opening balance rolled over: ${r}`,closedInv:"Closed invoices",
manT:"Manual entry on client account",manDims:"Manual dimensions",manExt:"External transaction",linkFac:"Also post to factory account",addLine:"Add",amount:"Amount",archB:"Save to client folder",archOk:p=>`Saved: ${p}`,archDesk:"Saving to the client folder works in the desktop app.",
facLockT:"This section is protected",facLockM:"Enter your login password to continue.",unlock:"Unlock",facCol:{d:"Date",n:"Operation / client name",t:"Glass type",p:"Pieces",m:"Total meters",mp:"Meter price",tot:"Total price"},
fFilterN:"Filter by operation name",fFilterT:"All glass types",kM:"Total meters (this month)",kPaid:"Paid to factory (this month)",kRem:"Remaining for factory",kSales:"Total sales (this month)",facPay:"Payment to factory",facNoPrint:"Printing and PDF export are disabled in the Factory section.",
frcT:"Factory receiving & tracking",frcExp:"Expected",frcGot:"Received",frcRem:"Remaining at factory",frcBatch:"Batches",frcSave:"Save received batch",frcCount:"Receive next N pieces",frcCur:"Current batch",frcHeld:(p,m)=>`At the factory: ${p} pieces · ${m} m²`,frcPick:"Pick an order",frcAll:"All received",bNo:"Batch",bCum:"Cumulative",bRem:"Remaining after",
rcvT:"Receivables & outstanding balances",rcvTot:"Total money outside",rcvColl:"Collection movements",
ntfT:"Notifications",ntfLow:"Low stock",ntfSum:"Daily summary",ntfNone:"No notifications.",lowG:(t,w,h,q)=>`Glass low: ${t} ${w}×${h} — ${q} left`,lowA:(d,q)=>`Securit warehouse low: ${d} — ${q} left`,
setT:"Notifications & maintenance",sumTime:"Daily summary time",lowGlass:"Low-stock alert: glass sheets ≤",lowAcc:"Low-stock alert: Securit items ≤",bkDays:"Full backup every (days)",cleanDays:"Cache cleanup every (days)",archDir:"Client archive folder (blank = Documents\\MohdalyClients)",
sumH:d=>`Daily summary — ${d}`,sumAct:"Accountant activity",sumKey:"Key events",sumLow:"Stock shortages",sumNone:"Nothing recorded.",maintDone:"Maintenance done."});
Object.assign(L.ar,{payMethod:"طريقة الدفع",pm_cash:"نقدي",pm_vf_shop:"فودافون كاش حساب المحل",pm_vf_other:"فودافون كاش آخر",pm_instapay:"إنستا باي",pm_cheque:"شيك",pm_none:"غير محدد",rcvBal:"الأرصدة",rcvPMT:"طرق الدفع",walletT:"الإجمالي في المحفظة",walletIn:"وارد",walletOut:"المصروفات",expB:"مصروف",expAdd:"إضافة مصروف من المحفظة",balT:"الرصيد",pmAll:"الإجمالي الكلي",pmCount:"عدد الدفعات هذا الشهر",
editB:"تعديل",editOn:"وضع التعديل — اضغط للإنهاء",editHint:"وضع التعديل: صحّح عدد القطع أو الأمتار أو سعر المتر أو إجمالي أي سطر (امسح الخانة للرجوع للحساب التلقائي)، أو أضف سطر تسوية. كل تعديل يُسجَّل.",adjT:"تسوية",adjAdd:"سطر تسوية",autoCalc:"الرجوع للحساب التلقائي",
addT:"أسعار الإضافات على المتر (تُضاف على سعر الزجاج الأساسي)",prOv:"سعر متر خاص لهذه الفاتورة",prOvHint:"يغيّر سعر المتر لهذا الأمر فقط، ولا يغيّر الأسعار المحفوظة.",rateL:"سعر المتر",
foldT:"أماكن الحفظ",fBk:"مجلد النسخ الاحتياطية",fArch:"مجلد الفواتير (أرشيف العملاء)",fPdf:"مجلد ملفات PDF",pickB:"اختيار…",fBad:p=>`لا يمكن الكتابة في هذا المجلد: ${p}`,fHint:"اتركه فارغاً لاستخدام المجلد الافتراضي في «المستندات». يجب أن يكون المجلد قابلاً للكتابة، ويُحتفظ بأحدث 30 نسخة احتياطية في المجلد المختار.",
wipeUsers:"حذف حسابات المستخدمين الآخرين أيضاً (مع الإبقاء على حساب المدير العام فقط)",wipKeep:"تم العثور على عمل غير محفوظ من الجلسة السابقة (انقطاع مفاجئ).",wipRestore:"استعادته",wipDrop:"تجاهل",dataT:"البيانات والنسخ الاحتياطي (للآدمن فقط)",bkFileB:"إنشاء ملف نسخة احتياطية",bkFileOk:p=>`تم حفظ ملف النسخة الاحتياطية: ${p}`,bkUpB:"رفع ملف نسخة احتياطية واستعادته",bkUpHint:"اختر ملف ‎.mgbak‎ أنشأه البرنامج على أي جهاز. يتم أخذ نسخة أمان من البيانات الحالية أولاً.",bkUpQ:n=>`استعادة ملف النسخة «${n}»؟ سيتم استبدال كل البيانات الحالية بمحتوى الملف (مع أخذ نسخة أمان أولاً).`,bkUpOk:n=>`تمت الاستعادة (${n} ملف). جارٍ إعادة التحميل…`,bkUpBad:"هذا ليس ملف نسخة احتياطية صالحاً.",bkUpMachine:"هذه نسخة بالصيغة القديمة من جهاز آخر (إصدار أقدم)؛ شغّل الإعداد الجديد على ذلك الجهاز ثم أنشئ ملف نسخة جديداً منه.",
wipeT:"مسح كل البيانات",wipeHint:"يمسح كل الأوامر والعملاء والحسابات وسجلات المصنع والمخزون والسجل والتنبيهات. حسابات المستخدمين والإعدادات الأساسية وقفل الجهاز تبقى حتى تتمكن من الدخول مرة أخرى.",wipeStep1:"1) أخذ نسخة احتياطية الآن",wipeBkOk:n=>`تم أخذ النسخة: ${n}. أمامك 15 دقيقة لإتمام المسح.`,wipeStep2:"2) اكتب العبارة وكلمة المرور ثم امسح",wipePhrase:"مسح كل البيانات",wipeB:"مسح كل البيانات الآن",wipeQ:"تأكيد أخير: مسح كل بيانات البرنامج الآن؟ لا يمكن التراجع إلا باستعادة النسخة الاحتياطية.",wipeNeedBk:"خذ نسخة احتياطية أولاً (الخطوة 1).",wipeBadPhrase:"اكتب العبارة كما هي تماماً.",wipeOld:"النسخة أقدم من 15 دقيقة. خذ نسخة جديدة.",wipeDone:n=>`تم مسح كل البيانات (${n} ملف). جارٍ إعادة التحميل…`,desktopOnly:"هذه الميزة تعمل في برنامج الويندوز.",viewB:"عرض",hideB:"إخفاء",monthL:"الشهر",yearL:"السنة",thisMonth:"الشهر الحالي",kMm:"إجمالي الأمتار (الشهر)",carryIn:"مُرحّل من الشهور السابقة",kPaidM:"المدفوع للمصنع (الشهر)",kSalesM:"إجمالي المبيعات (الشهر)",perOpen:"فتحة",pWjCo:"سعر الفتحة للعميل",addWo:"+ إضافة سطر فتحات",
cMis:"اسم العميل غير مطابق بين الصور المرفوعة",cLinked:n=>`تم الربط بعميل موجود: ${n}`,pgRm:"حذف هذه الصفحة",pgRmQ:"حذف صورة هذه الصفحة؟",pgRmQ1:"حذف صورة هذه الصفحة؟",pgRmRows:"حذف الصورة والصفوف المقروءة منها",pgRmOnly:"حذف الصورة فقط (الإبقاء على الصفوف)",
simAsk:n=>`«${n}» يشبه عميلاً موجوداً. هل تضيف الأمر على حساب العميل الموجود أم تنشئ حساب عميل جديد؟`,useEx:n=>`إضافة على حساب العميل الموجود: ${n}`,newCl:n=>`إنشاء حساب عميل جديد: ${n}`,monthClose:"إقفال آخر الشهر",noMonth:"لا توجد فواتير في هذا الشهر.",carried:"مُرحّل للشهر التالي",
rcvTotM:"المستحق في نهاية الشهر",collM:"المُحصّل خلال الشهر",mainSz:"مقاس اللوح",cmU:"سم",othAvail:(n,l)=>`يوجد في المخزن ${n} مقاس آخر مناسب لهذا الشغل: ${l}. هل تريد استخدامها؟`,othYes:"استخدامها",othNo:"عدم الاستخدام / الاكتفاء باللوح",othUsed:n=>`يتم استخدام ${n} مقاس آخر مناسب من المخزن.`,othShow:n=>`يوجد ${n} مقاس آخر مناسب في المخزن — عرض`,noPrice:x=>`لا يوجد سعر عميل للنوع: ${x}. اختر النوع بالكامل (مثل خطوط / لوجو / سادة) أو أضف سعره في «الأسعار».`,glassBlk:"قطع الزجاج",exHint:"",exPr:"يُضاف على سعر المتر",optT:"خيارات القطع (الدوبل / الشطف / الخرزان / السملي / ثقب)",dimsT:"المقاس",anyType:"* أي نوع آخر",enterNav:"Enter ينقلك للخانة التالية، و Enter في آخر خانة يضيف صفاً جديداً.",pdfExp:"تصدير PDF",
agraM:"أمتار الأجرة",tenM:"أمتار 10 مم",dashHint:"اضغط على أي بطاقة لتصفية الجدول. أي نوع زجاج يتخطى 10 م² في الشهر المختار يظهر هنا تلقائياً.",frcGotT:"ما تم استلامه",frcRemT:"المتبقي في المصنع",gotPcs:"القطع المستلمة",gotM2:"المساحة المستلمة",remPcs:"القطع الموجودة في المصنع",remM2:"المساحة الموجودة في المصنع",remOrd:"أوامر مفتوحة",today:"اليوم",
pickT:"اختيار صور / ملفات الأمر",pickAdd:"إضافة ملفات",pickRead:"قراءة وتعبئة تلقائية",pickEmpty:"لم يتم اختيار ملفات بعد. اسحب الملفات هنا أو اضغط «إضافة ملفات».",banView:"عرض التنبيهات",banMore:n=>`+${n} أخرى`,dropHere:"اسحب صور / ملفات الأمر وأفلتها هنا، أو اضغط للاختيار",fromSketch:"تمت قراءته من الاسكتش:",agraFound:"الاسكتش مكتوب عليه «أجرة» — تم تعليم الأمر كأمر بالأجرة.",facAcc:"حساب المصنع",facPr:"أسعار المصنع",facPrHint:"أسعار التكلفة الأساسية المستخدمة في كل سجل جديد للمصنع. السجلات التي ليس لها سعر بعد تُملأ تلقائياً عند الحفظ.",facPrSaved:n=>`تم حفظ أسعار المصنع. تم ملء ${n} سجل بدون سعر.`,rcvHint:"امسح الملصق أو اكتب كود القطعة، أو اكتب رقم الأمر وحده لاستلام الأمر بالكامل. Enter = مراجعة، Enter مرة ثانية = تأكيد الاستلام.",rcvCheck:"راجع بيانات القطعة ثم اضغط Enter مرة ثانية لتأكيد الاستلام.",rcvAlready:t2=>`مستلمة من قبل ${t2}`,rcvNotFound:"لا توجد قطعة بهذا الكود.",rcvConfirmB:"تأكيد الاستلام",saveFail:"تعذّر الحفظ على القرص. تأكد من المساحة الفارغة ثم حاول مرة أخرى.",tFrcS:"استلام المصنع",tRcvS:"المديونيات",tOrd:"أوامر السيكوريت",tFrc:"صفحة استلام ومتابعة المصنع",tRcv:"المديونيات والمستحقات الخارجية",tNtf:"التنبيهات",
ordNo:"رقم الأمر الخاص",ordNoPh:"رقم الأمر (للمحل فقط، اختياري)",gtypePh:"نوع الزجاج (للملصقات)",lblB:"ملصقات القطع",lblT:"ملصقات القطع",lblSize:"مقاس الملصق (سم)",custom:"مخصص",lblPrinter:"طابعة الملصقات",sysDlg:"(اختيار عند الطباعة)",
lblPrint:"طباعة على طابعة الملصقات",lblPdf:"الملصقات PDF",lblSys:"طباعة (اختيار الطابعة)",lblNone:"احسب خطة تقطيع أولاً.",piece:"قطعة",order:"أمر",lblPrinted:"تم الإرسال إلى طابعة الملصقات.",lblPrintFail:"فشلت طباعة الملصقات.",
scanPh:"امسح باركود الملصق هنا…",scanOk:(p,d)=>`✔ تم التقطيع: قطعة ${p} (${d})`,scanDup:(p,ts,by)=>`⚠ مكرر: القطعة ${p} سبق مسحها ${ts} بواسطة ${by}`,scanBad:"✖ باركود غير معروف",scanProg:(a,b)=>`تم تقطيع ${a} من ${b}`,cutDone:"تم التقطيع",
rcvOk:(p,o)=>`✔ تم الاستلام: قطعة ${p} من أمر ${o}`,rcvDup:(p,ts)=>`⚠ القطعة ${p} مستلمة من قبل (${ts})`,
offT:"قطع صغيرة متاحة (بواقي)",offHint:"تُستخدم القطع الصغيرة أولاً لتوفير الألواح الكاملة. وإذا كانت القطعة تدخل بشكل أفضل في لوح كامل سيتم قصه أصلاً، توضع فيه بدلاً من البواقي.",addOff:"+ إضافة قطعة صغيرة",
offInfo:(u,s,m)=>`قطع صغيرة مستخدمة: ${u}. ألواح كاملة تم توفيرها: ${s}. قطع نُقلت إلى اللوح الكامل لتقليل الهدر: ${m}.`,offPill:"قطعة صغيرة",offNone:"لم تُستخدم القطع الصغيرة: كل القطع تدخل في الألواح الكاملة التي سيتم قصها دون الحاجة للوح إضافي، فتبقى القطع الصغيرة في المخزن.",
oNew:"أمر جديد",oList:"الأوامر المحفوظة",oPrices:"الأسعار",oDate:"التاريخ",oClient:"العميل",oType:"نوع الزجاج الافتراضي",agra:"أمر بالأجرة",agraHint:"يظهر للعميل كزجاج عادي بسعر العميل، ويُسجَّل في حساب المصنع بتكلفة الأجرة المخفّضة.",
upB:"رفع صور / ملفات الأمر (دفعة واحدة)",upHint:"اختر كل صور أو صفحات PDF الخاصة بأمر واحد مرة واحدة (يدعم أكثر من 20 صفحة). تُقرأ بالترتيب وتُجمع كأمر واحد للمراجعة.",upRun:(a,b)=>`جارٍ قراءة صفحة ${a} من ${b}…`,upDone:(n,p)=>`تمت قراءة ${n} صف من ${p} صفحة. راجع كل الصفوف قبل الحفظ.`,
uM2:"م²",uM:"م طولي",uPc:"بالقطعة",unitCol:"الوحدة",pDbl:"الدوبل",pBev:"الشطف",pKhz:"الخرزان",pSml:"السملي",hole:"ثقب / تفريغ",holeHint:"الصفوف المعلّمة كثقب أو تفريغ يتم تجاهلها في حساب المساحة وعدد القطع.",
measCol:"الكمية",prCol:"سعر الوحدة",amtCol:"القيمة",wjT:"التخليع بالواتر جيت",wjM:"م طولي",wjN:"الفتحات",wjBasis:"حساب المصنع",bM:"بالمتر",bOpen:"بالفتحة",bDim:"بالمقاس (م²)",addWj:"+ إضافة سطر واتر جيت",
exT:"إضافات المحل (للعميل فقط)",exName:"البند",exSand:"الصنفرة",exLogo:"اللوجو",exDraw:"الرسم",addEx:"+ إضافة",
sPcs:"عدد القطع",sM2:"إجمالي الأمتار",sGlass:"الزجاج",sProc:"العمليات",sWj:"الواتر جيت",sEx:"إضافات المحل",sTot:"إجمالي الأمر للعميل",
oSave:"حفظ وترحيل",oSaved:"تم حفظ الأمر وترحيله إلى حساب العميل وحساب المصنع ورصيد الشغل في المصنع.",oNeedNo:"أدخل رقم الأمر.",oNeedCl:"اختر أو اكتب اسم العميل.",oNeedRow:"أضف قطعة واحدة على الأقل.",oLocked:"هذا الأمر على فاتورة مغلقة ولا يمكن تعديله.",oDupNo:n=>`رقم الأمر ${n} موجود بالفعل. هل تريد فتحه؟`,oOpen:"فتح",oClear:"جديد",
simT:"يوجد عملاء بأسماء مشابهة:",simUse:"استخدم",simQ:(n,s)=>`يوجد عميل باسم مشابه: «${s}». هل تريد إضافة «${n}» على أي حال؟`,addAnyway:"إضافة على أي حال",
cpT:"أسعار العميل",fpT:"سعر المصنع",pGlass:"سعر المتر حسب نوع الزجاج",pProc:"العمليات",basis:"طريقة الحساب",bM2:"م²",bLm:"م طولي (المحيط)",pWj:"الواتر جيت",pWjC:"سعر المتر للعميل",pWjM:"المصنع / متر",pWjO:"المصنع / فتحة",pWjD:"المصنع / م²",pAgra:"سعر الأجرة للمصنع / م²",pDef:"افتراضي",pEx:"أسعار إضافات المحل الافتراضية",
acctT:"حساب العميل",invNo:"فاتورة",openBal:"رصيد سابق",lineD:"البيان",value:"القيمة",totAcc:"إجمالي الحساب",recv:"الواصل",ownDisc:"خصم صاحب المحل",remain:"الباقي",addPay:"إضافة مبلغ واصل",note:"ملاحظة",
invClose:"إغلاق الفاتورة",invCloseQ:(r)=>`إغلاق هذه الفاتورة؟ ${r>0?`سيتم ترحيل الباقي ${r} كرصيد افتتاحي في بداية الفاتورة القادمة.`:"سيتم قفلها."}`,invClosed:"تم إغلاق الفاتورة وقفلها.",invRoll:r=>`رصيد مُرحّل من الفاتورة السابقة: ${r}`,closedInv:"الفواتير المغلقة",
manT:"إضافة يدوية على حساب العميل",manDims:"مقاسات يدوية",manExt:"حركة مالية خارجية",linkFac:"ترحيل أيضاً إلى حساب المصنع",addLine:"إضافة",amount:"المبلغ",archB:"حفظ في مجلد العميل",archOk:p=>`تم الحفظ: ${p}`,archDesk:"الحفظ في مجلد العميل يعمل في برنامج الويندوز.",
facLockT:"هذا القسم محمي",facLockM:"أدخل كلمة مرور حسابك للمتابعة.",unlock:"فتح",facCol:{d:"التاريخ",n:"اسم العملية / العميل",t:"النوع",p:"عدد القطع",m:"إجمالي كمية الأمتار",mp:"سعر المتر",tot:"إجمالي السعر"},
fFilterN:"تصفية باسم العملية",fFilterT:"كل أنواع الزجاج",kM:"إجمالي الأمتار",kPaid:"المدفوع للمصنع (الشهر الحالي)",kRem:"الباقي للمصنع",kSales:"إجمالي المبيعات (الشهر الحالي)",facPay:"دفعة للمصنع",facNoPrint:"الطباعة والتصدير PDF معطلة داخل قسم المصنع.",
frcT:"استلام ومتابعة المصنع",frcExp:"المطلوب",frcGot:"المستلم",frcRem:"الباقي في المصنع",frcBatch:"دفعات الاستلام",frcSave:"حفظ دفعة الاستلام",frcCount:"استلام عدد القطع التالية",frcCur:"الدفعة الحالية",frcHeld:(p,m)=>`موجود في المصنع: ${p} قطعة · ${m} م²`,frcPick:"اختر أمراً",frcAll:"تم استلام الكل",bNo:"الدفعة",bCum:"الإجمالي التراكمي",bRem:"الباقي بعدها",
rcvT:"المديونيات والمستحقات الخارجية",rcvTot:"إجمالي المستحقات الخارجية",rcvColl:"حركات التحصيل",
ntfT:"التنبيهات",ntfLow:"نقص المخزون",ntfSum:"الملخص اليومي",ntfNone:"لا توجد تنبيهات.",lowG:(t,w,h,q)=>`نقص في مخزن الزجاج: ${t} ${w}×${h} — المتبقي ${q}`,lowA:(d,q)=>`نقص في مخزن السيكوريت: ${d} — المتبقي ${q}`,
setT:"التنبيهات والصيانة",sumTime:"وقت الملخص اليومي",lowGlass:"تنبيه نقص الزجاج: عدد الألواح ≤",lowAcc:"تنبيه نقص السيكوريت: الكمية ≤",bkDays:"نسخة احتياطية كاملة كل (يوم)",cleanDays:"تنظيف الكاش كل (يوم)",archDir:"مجلد أرشيف العملاء (فارغ = المستندات\\MohdalyClients)",
sumH:d=>`الملخص اليومي — ${d}`,sumAct:"نشاط المحاسب",sumKey:"أهم الأحداث",sumLow:"نواقص المخزون",sumNone:"لا يوجد شيء مسجّل.",maintDone:"تمت الصيانة."});

Object.assign(core,{pdfDir:"",sumTime:"19:00",lowGlass:2,lowAcc:5,bkDays:14,cleanDays:10,archiveDir:""});
Object.assign(settings,{lblW:10,lblH:10,lblPrinter:""});
Object.assign(st,{offs:[{w:"",h:"",q:""}]});
TD.ord=["🧾","tOrd"];TD.frc=["📥","tFrcS"];TD.rcv=["💰","tRcvS"];TD.ntf=["🔔","tNtf"];
RT.accountant=["q","c","dim","ord","cl","frc","fac","acr"];
RT.manager=["q","c","dim","ord","cl","frc","fac","rcv","inv","acr","acm","rep","ntf","aud"];
RT.admin=RT.manager.concat(["adm"]);
PAGES.push("ord","frc","rcv","ntf","lbl");
let frcPend=null,ordNo="",gType="",meCred=null,unlocked={},lbl=null,cutscan={},sord=[],cprice={glass:{},proc:{},wj:0,ex:{}},fprice={glass:{},agra:{},proc:{},wjm:0,wjo:0,wjd:0,glassDef:0,agraDef:0},
 ordF=null,ordSub="new",ordQ="",facF={n:"",t:""},facacc=[],facpr={},facpay=[],frecv={},frcCur=null,cidx={},ntfList=[],ntfSeen=0,ntfTimer=null,acctF={kind:"dims",link:false,ym:"",view:0};
const MONTHS={ar:["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"],en:["January","February","March","April","May","June","July","August","September","October","November","December"]};
const lym=()=>{const d=new Date();return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}`},ymOf=x=>String(x||"").slice(0,7),ymLbl=ym=>`${MONTHS[lang][+ym.slice(5,7)-1]} ${D(ym.slice(0,4))}`;
function ymPick(id,ym,years){const y0=+lym().slice(0,4),ys=[...new Set([y0,y0-1,...(years||[]).map(Number).filter(Boolean)])].sort((a,b)=>b-a);
 return`<span class="ymp" data-ym="${id}"><select data-ymm="${id}" aria-label="${t("monthL")}">${MONTHS[lang].map((m,i)=>`<option value="${String(i+1).padStart(2,"0")}"${ym.slice(5,7)===String(i+1).padStart(2,"0")?" selected":""}>${m}</option>`).join("")}</select><select data-ymy="${id}" aria-label="${t("yearL")}">${ys.map(y=>`<option${String(y)===ym.slice(0,4)?" selected":""}>${y}</option>`).join("")}</select>${ym!==lym()?`<button class="ghost sm2" data-act="ymnow" data-v="${id}">${t("thisMonth")}</button>`:""}</span>`}
const PMETH=["cash","vf_shop","vf_other","instapay","cheque"],pmOf=x=>x&&PMETH.includes(x.method)?x.method:"none";
const PROCS=["dbl","bev","khz","sml"],PL={dbl:"pDbl",bev:"pBev",khz:"pKhz",sml:"pSml"};
const isMgr=()=>!!me&&me.role!=="accountant",curMonth=()=>ymd().slice(0,7);

/* ---------- generic read-modify-write on shared keys (never overwrites another window's change) ---------- */
async function rmw(key,def,fn){for(let i=0;i<6;i++){const cur=await dbGet(key,def),nv=fn(cur);if(nv===undefined)return cur;if(await store.set(key,JSON.stringify(nv),true))return nv}conflict();return null}

/* ---------- settings (per PC) ---------- */
loadSettings=async function(){try{const tx=await store.get("settings");if(tx){const s=JSON.parse(tx);if(s.lang==="en"||s.lang==="ar")settings.lang=s.lang;settings.sbc=!!s.sbc;
 if(n0(s.lblW)>0)settings.lblW=n0(s.lblW);if(n0(s.lblH)>0)settings.lblH=n0(s.lblH);settings.lblPrinter=String(s.lblPrinter||"")}}catch(e){}lang=settings.lang};

/* ---------- session hooks ---------- */
const _startSession=startSession;
startSession=async function(u){meCred={salt:u.salt,hash:u.hash};unlocked={};rcvYM="";ordYM="";rcvSub="bal";rcvPM="cash";ntfList=[];ntfSeen=0;hideBanner();frcPend=null;facSub="acc";frcSub="got";frcDate="";frcCur=null;prc=null;prf=null;ordSub="new";ordQ="";facF={n:"",t:"",ag:false,ym:"",edit:false};acctF={kind:"dims",link:false,ym:"",view:0};ordNo="";gType="";lbl=null;ordF=null;frcCur=null;
 await _startSession(u);await Promise.all([loadPrices2(),loadSord(),loadNtfSeen()]);cutscan=await dbGet("cutscan",{});{const dr=await dbGet(uk("odraft"),{});if(dr&&Array.isArray(dr.items)&&dr.items.length)ordF=normOrd(dr)}renderAll();startNtf();maintenance()};
const _logout=logout;logout=async function(){stopNtf();{const pv=$("#pageView");if(pv)pv.innerHTML=""}wipeBk=null;meCred=null;unlocked={};ordF=null;sord=[];facacc=[];facpr={};facpay=[];cidx={};fprice={glass:{},agra:{},proc:{},wjm:0,wjo:0,wjd:0,glassDef:0,agraDef:0};await _logout()};
const _setMode=setMode;setMode=function(m){if(m!==mode)delete unlocked[mode];_setMode(m)};
const _resetAll=resetAll;resetAll=function(){ordNo="";gType="";st.offs=[{w:"",h:"",q:""}];_resetAll();const a=$("#ordNo"),b=$("#gtype");if(a)a.value="";if(b)b.value=""};
const _layout=layout;layout=function(){_layout();const c=$("#offCard");if(c)c.hidden=!(mode==="q"||mode==="c");const g=$("#gtype");if(g){g.hidden=mode!=="q";const dl=$("#gtList");if(dl)dl.innerHTML=typeOpts()}
 const b=$("#bell");if(b){b.hidden=!isMgr();updBell()}};
const _renderRows=renderRows;renderRows=function(){_renderRows();const o=$("#offRows");if(o)o.innerHTML=rows("offs")};

/* ---------- audit hook: notifications for Accountant actions + low stock ---------- */
const NACT=/^(order|client|sheet|invoice|pay|disc|factory|fac |inv |cut |remnant|acc |recv|manual|edit)/;
const _audit=audit;audit=function(act,d){_audit(act,d);if(!me)return;
 if(me.role==="accountant"&&NACT.test(act)&&!(act==="edit"&&!/^(inventory|accessory)/.test(String(d))))notify("acc",act,d);
 if(/^(inv |cut |remnant|acc |edit|order)/.test(act))lowCheck()};
let ntP=[],ntT;function notify(k,act,d){ntP.push({id:uidn(),ts:new Date().toISOString(),by:me?me.username:"-",k,act,d:String(d||"").slice(0,240)});clearTimeout(ntT);ntT=setTimeout(flushNtf,60)}
async function flushNtf(){if(!ntP.length)return;const take=ntP.slice();const r=await rmw("notif",[],a=>{a=a.concat(take);if(a.length>1500)a.splice(0,a.length-1500);return a});if(r){ntP.splice(0,take.length);ntfList=r;updBell();const lw=take.filter(x=>x.k==="low");if(lw.length&&isMgr()&&mode!=="ntf")showBanner(lw)}}
const _flushPending=flushPending;flushPending=function(){_flushPending();if(ntP.length)flushNtf()};
let lowT;function lowCheck(){clearTimeout(lowT);lowT=setTimeout(async()=>{const now=[];
 inv.forEach(x=>{if(Math.floor(n0(x.qty))<=core.lowGlass)now.push({key:"g:"+x.id,msg:t("lowG")(x.type,D(x.w),D(x.h),D(Math.floor(n0(x.qty))))})});
 acc.forEach(a=>{if(n0(a.qty)<=core.lowAcc)now.push({key:"a:"+a.id,msg:t("lowA")(a.desc,D(n0(a.qty)))})});
 let fresh=[];await rmw("lows",{},o=>{const keys=new Set(now.map(x=>x.key));Object.keys(o).forEach(k=>{if(!keys.has(k))delete o[k]});fresh=now.filter(x=>!o[x.key]);fresh.forEach(x=>o[x.key]=ymd());return fresh.length||Object.keys(o).length!==keys.size?o:undefined});
 fresh.forEach(x=>notify("low","low stock",x.msg))},300)}
async function loadNtfSeen(){const s=await dbGet(uk("nseen"),{});ntfSeen=n0(s.ts)}
function updBell(){const b=$("#bell");if(!b||!isMgr())return;const n=ntfList.filter(x=>Date.parse(x.ts)>ntfSeen&&x.by!==me.username).length;b.innerHTML=`🔔${n?`<i>${D(n)}</i>`:""}`}
async function pollNtf(){if(!me)return;if(mode==="q"||mode==="c"||mode==="lbl"){const cs=await dbGet("cutscan",{});if(JSON.stringify(cs)!==JSON.stringify(cutscan)){cutscan=cs;if(mode==="lbl")renderLbl();else if(st.res)renderOut()}}const before=ntfList.length?Date.parse(ntfList[ntfList.length-1].ts):0;ntfList=await dbGet("notif",[]);
 if(isMgr()){const nw=ntfList.filter(x=>Date.parse(x.ts)>Math.max(before,ntfSeen)&&(x.by!==me.username||x.k!=="acc"));if(nw.length&&mode!=="ntf")showBanner(nw);if(before&&nw.length&&window.chrome&&window.chrome.webview){const x=nw[nw.length-1];window.chrome.webview.postMessage("notify|"+(x.k==="low"?t("ntfLow"):x.k==="sum"?t("ntfSum"):x.by).replace(/\|/g," ")+"|"+(x.k==="acc"?x.act+": ":"")+String(x.d).replace(/\|/g," ").slice(0,200))}
  updBell();if(mode==="ntf")renderNtf()}
 dailySummary()}
function startNtf(){stopNtf();pollNtf();ntfTimer=setInterval(pollNtf,20000)}
function stopNtf(){clearInterval(ntfTimer);ntfTimer=null}
function renderNtf(){hideBanner();const v=$("#pageView");const a=ntfList.slice().reverse().slice(0,400);
 v.innerHTML=`<div class="card"><div class="hh"><h2>🔔 ${t("ntfT")}</h2></div><div class="gridw"><table class="grid"><thead><tr><th>${t("atT")}</th><th>${t("byT")}</th><th>·</th><th></th></tr></thead><tbody>${a.map(x=>`<tr class="${Date.parse(x.ts)>ntfSeen?"unr":""} k-${x.k}"><td>${dt(x.ts)}</td><td>${esc(x.k==="low"?"⚠ "+t("ntfLow"):x.k==="sum"?"🗓 "+t("ntfSum"):x.by)}</td><td>${esc(x.k==="acc"?x.act:"")}</td><td>${x.k==="sum"?`<details><summary>${esc(x.act)}</summary><div class="sumb">${x.html||esc(x.d)}</div></details>`:esc(x.d)}</td></tr>`).join("")||`<tr><td colspan="4" class="empty">${t("ntfNone")}</td></tr>`}</tbody></table></div></div>`;
 const last=ntfList.length?Date.parse(ntfList[ntfList.length-1].ts):0;if(last>ntfSeen){ntfSeen=last;dbSet(uk("nseen"),{ts:last});setTimeout(updBell,0)}}

/* ---------- scheduled daily summary ---------- */
let sumBusy=false;
async function dailySummary(){if(sumBusy||!me)return;const[hh,mi]=String(core.sumTime||"19:00").split(":").map(n0),now=new Date(),due=new Date(now);due.setHours(hh,mi,0,0);if(now<due)return;
 const day=ymd(now);sumBusy=true;try{const s=await dbGet("dsum",{});if(s.last===day)return;
  const t0=new Date(now).setHours(0,0,0,0),au=(await dbGet("audit",[])).filter(x=>Date.parse(x.ts)>=t0),ux=await dbGet("uidx",[]),accs=new Set(ux.filter(u=>u.role==="accountant").map(u=>u.username));
  const byAct={};au.filter(x=>accs.has(x.by)&&x.act!=="login"&&x.act!=="logout").forEach(x=>{const k=x.by+" · "+x.act;byAct[k]=(byAct[k]||0)+1});
  const key=au.filter(x=>/^(order save|invoice close|pay add|disc|factory|cut deduct|inv delete|recv batch|backup)/.test(x.act)).slice(-40);
  const lows=[];inv.forEach(x=>{if(Math.floor(n0(x.qty))<=core.lowGlass)lows.push(t("lowG")(x.type,D(x.w),D(x.h),D(Math.floor(n0(x.qty)))))});acc.forEach(a=>{if(n0(a.qty)<=core.lowAcc)lows.push(t("lowA")(a.desc,D(n0(a.qty))))});
  const li=a=>a.length?`<ul>${a.map(x=>`<li>${x}</li>`).join("")}</ul>`:`<p>${t("sumNone")}</p>`;
  const html=`<h4>${t("sumAct")}</h4>${li(Object.entries(byAct).map(([k,n])=>`${esc(k)}: <b>${D(n)}</b>`))}<h4>${t("sumKey")}</h4>${li(key.map(x=>`${esc(new Date(x.ts).toTimeString().slice(0,5))} — ${esc(x.by)} — ${esc(x.act)} ${esc(x.d)}`))}<h4>${t("sumLow")}</h4>${li(lows.map(esc))}`;
  const ok=await rmw("dsum",{},o=>{if(o.last===day)return undefined;o.last=day;o.list=(o.list||[]).concat([{date:day,html}]).slice(-60);return o});
  if(ok&&ok.last===day){ntP.push({id:uidn(),ts:new Date().toISOString(),by:"system",k:"sum",act:t("sumH")(day),d:`${Object.values(byAct).reduce((a,b)=>a+b,0)} / ${key.length} / ${lows.length}`,html});flushNtf()}}finally{sumBusy=false}}

/* ---------- maintenance: 14-day full backup, 10-day cache cleanup ---------- */
dailyBackup=async function(){};
async function maintenance(){if(!HOST||!me)return;const b=await dbGet("bk",{}),days=d=>d?(Date.now()-Date.parse(d))/864e5:1e9;let ch=false;
 if(days(b.full||b.last)>=Math.max(1,n0(core.bkDays)||14)){const r=await backupNow();if(r&&r.ok){b.full=ymd();ch=true;audit("backup auto",r.name)}}
 if(days(b.clean)>=Math.max(1,n0(core.cleanDays)||10)){const r=await hostPost("maint","");
  b.clean=ymd();ch=true;audit("maintenance cleanup",r&&r.ok?`${r.files||0} temp files`:"js only")}
 if(ch)dbSet("bk",b,true)}

/* ---------- cutting: private order no, glass type, piece sequence ---------- */
function seqPlan(sol){let n=0;sol.sheets.forEach(s=>s.placed.slice().sort((a,b)=>a.y-b.y||a.x-b.x).forEach(p=>p.seq=++n));return n}
const planNo=r=>r&&r.oid?n0(String(r.oid).replace(/\D/g,"")):0;
const _addHist=addHist;addHist=function(){_addHist();const e=hist[hist.length-1];if(e&&st.res&&e.res===st.res||e&&jobEntry===e){e.on=ordNo;e.gt=gType;st.res.on=ordNo;st.res.gt=gType;saveHistSoon()}};
const _restore=restore;restore=function(i){const e=hist[i];_restore(i);if(!e)return;if(st.res===e.res){e.res.oid=e.res.oid||e.oid;e.res.on=e.on||"";e.res.gt=e.gt||""}ordNo=e.on||"";gType=e.gt||"";const a=$("#ordNo"),b=$("#gtype");if(a)a.value=ordNo;if(b)b.value=gType};
const _renderOut=renderOut;renderOut=function(){const r=st.res;if(r){seqPlan(r.sol);const pn=planNo(r),cs=pn&&cutscan[pn];r.sol.sheets.forEach(s=>s.placed.forEach(p=>p.done=!!(cs&&cs.cut&&cs.cut[p.seq])))}
 _renderOut();if(!r)return;const out=$("#out"),ty=r.types||[],oi=r.sol.offInfo;
 out.querySelectorAll(".sheetc").forEach((c,i)=>{const s=r.sol.sheets[i];if(s&&(s.off||(ty[s.ty]&&ty[s.ty].off))){const p=c.querySelector(".pills");if(p)p.insertAdjacentHTML("afterbegin",`<span class="pill off2">✂ ${t("offPill")}</span>`)}});
 const ex=out.querySelector(".ex");if(ex)ex.insertAdjacentHTML("afterbegin",`<button class="ghost" data-act="lblopen">🏷 ${t("lblB")}</button>`);
 const pn=planNo(r),cs=pn&&cutscan[pn],done=cs&&cs.cut?Object.keys(cs.cut).length:0,tot=r.sol.sheets.reduce((a,s)=>a+s.placed.length,0);
 const first=out.querySelector(".card:not(.alert)");let extra="";
 if(oi&&oi.used)extra+=`<p class="hint offi">✂ ${t("offInfo")(D(oi.used),D(oi.saved),D(oi.moved))}</p>`;else if(oi)extra+=`<p class="hint offi">✂ ${t("offNone")}</p>`;
 if(r.on||ordNo)extra+=`<p class="hint">${t("ordNo")}: <b>${esc(r.on||ordNo)}</b></p>`;
 if(done)extra+=`<p class="hint scanp">✔ ${t("scanProg")(D(done),D(tot))}</p>`;
 if(first&&extra)first.insertAdjacentHTML("beforeend",extra)};

/* ---------- small pieces (offcuts) optimizer ---------- */
function offTypesOf(){return[];return(st.offs||[]).filter(r=>num(r.w)&&num(r.h)&&num(r.q)).map(r=>({w:mm(r.w),h:mm(r.h),q:Math.floor(n0(r.q)),off:true}))}
async function solveOff(types,items,o,ms,my){const isOff=ti=>types[ti].off;let best=null,it=0;const t0=performance.now(),keys=[x=>x.w*x.h,x=>Math.max(x.w,x.h),x=>x.w,x=>x.h];
 const sc=sol=>{let F=0,O=0;sol.sheets.forEach(s=>{if(isOff(s.ty))O+=s.W*s.H;else F+=s.W*s.H});return sol.un.length*1e15+F+O*1e-3};
 while(it<12||performance.now()-t0<ms){const sl=performance.now();
  while((it<12||performance.now()-t0<ms)&&performance.now()-sl<30){const kf=keys[it%4],noise=it<12?0:Math.random()*.35,arr=items.map(x=>({x,v:kf(x)*(1+(Math.random()-.5)*noise)})).sort((a,b)=>b.v-a.v).map(a=>a.x),
   cfg={fit:it<12?it%3:Math.floor(Math.random()*3),split:it<12?it%6:Math.floor(Math.random()*6),big:it<12?false:Math.random()<.15},sol=pack(types,arr,o.kerf,o.rot,cfg);sol.score=sc(sol);if(!best||sol.score<best.score)best=sol;it++}
  await new Promise(r=>setTimeout(r,0));if(my!==undefined&&my!==runId)return null}
 return best}
async function offOpt(full,types,items,o,my){const offs=offTypesOf();if(!offs.length)return full;const base=types.length;offs.forEach(x=>types.push(x));
 const isOff=s=>s.ty>=base,FA=sol=>sol.sheets.filter(s=>!isOff(s)).reduce((a,s)=>a+s.W*s.H,0),FN=sol=>sol.sheets.filter(s=>!isOff(s)).length;
 let A=await solveOff(types,items,o,900,my);if(!A)return null;
 if(A.un.length>full.un.length||(A.un.length===full.un.length&&FA(A)>=FA(full))){full.offInfo={used:0,saved:0,moved:A.sheets.filter(isOff).reduce((a,s)=>a+s.placed.length,0)};full.score=scoreOf(full,"waste");return full}
 // override pass: pieces on a small piece go back into the full-sheet layout when that does not need an extra full sheet
 let moved=0;const fullTy=types.slice(0,base);
 const offS=A.sheets.filter(isOff).sort((a,b)=>a.placed.reduce((s,p)=>s+p.w*p.h,0)/(a.W*a.H)-b.placed.reduce((s,p)=>s+p.w*p.h,0)/(b.W*b.H));
 for(const os of offS){const fs=A.sheets.filter(s=>!isOff(s)),cnt=fullTy.map((ty,i)=>fs.filter(s=>s.ty===i).length),lim=fullTy.map((ty,i)=>({...ty,q:cnt[i]}));
  const its=fs.concat([os]).flatMap(s=>s.placed.map(p=>({w:p.ow,h:p.oh,key:p.key,id:p.id})));const s2=await solveA(lim,its,o,"waste",160,my);if(!s2)return null;
  if(!s2.un.length&&FA(s2)<=FA(A)){moved+=os.placed.length;A={sheets:s2.sheets.concat(A.sheets.filter(s=>isOff(s)&&s!==os)),un:A.un}}}
 A.sheets.forEach(s=>{if(isOff(s))s.off=true});
 A.sheets.sort((a,b)=>(a.off?1:0)-(b.off?1:0));A.offInfo={used:A.sheets.filter(s=>s.off).length,saved:Math.max(0,FN(full)-FN(A)),moved};A.score=scoreOf(A,"waste");return A}

/* ---------- Code 128 (set C, digits only: safe with Arabic keyboard layouts) ---------- */
const C128="212222 222122 222221 121223 121322 131222 122213 122312 132212 221213 221312 231212 112232 122132 122231 113222 123122 123221 223211 221132 221231 213212 223112 312131 311222 321122 321221 312212 322112 322211 212123 212321 232121 111323 131123 131321 112313 132113 132311 211313 231113 231311 112133 112331 132131 113123 113321 133121 313121 211331 231131 213113 213311 213131 311123 311321 331121 312113 312311 332111 314111 221411 431111 111224 111422 121124 121421 141122 141221 112214 112412 122114 122411 142112 142211 241211 221114 413111 241112 134111 111242 121142 121241 114212 124112 124211 411212 421112 421211 212141 214121 412121 111143 111341 131141 114113 114311 411113 411311 113141 114131 311141 411131 211412 211214 211232".split(" ");
function bcSvg(code){code=String(code);if(code.length%2)code="0"+code;const v=[105];for(let i=0;i<code.length;i+=2)v.push(+code.substr(i,2));let ck=105;for(let i=1;i<v.length;i++)ck+=i*v[i];v.push(ck%103);
 const pat=v.map(x=>C128[x]).join("")+"2331112";let x=10,r="";for(let i=0;i<pat.length;i++){const w=+pat[i];if(i%2===0)r+=`M${x} 0h${w}v40h-${w}z`;x+=w}
 return`<svg class="bc" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${x+10} 40" preserveAspectRatio="none" shape-rendering="crispEdges"><rect width="${x+10}" height="40" fill="#fff"/><path d="${r}" fill="#000"/></svg>`}
const pad=(n,k)=>String(Math.max(0,Math.floor(n))).padStart(k,"0");
const cutCode=(pn,seq)=>"21"+pad(pn,6)+pad(seq,4),ordCode=(sn,seq)=>"31"+pad(sn,6)+pad(seq,4);

/* ---------- labels ---------- */
function cutLabels(){const r=st.res;if(!r)return null;const pn=planNo(r);seqPlan(r.sol);const ty=(mode==="c"||stMode==="c")?cutType:(r.gt||gType),on=r.on||ordNo,L2=[];
 r.sol.sheets.forEach((s,si)=>s.placed.forEach(p=>L2.push({seq:p.seq,l:cm(p.ow),w:cm(p.oh),type:ty,ord:on,sheet:si+1,code:pn?cutCode(pn,p.seq):""})));L2.sort((a,b)=>a.seq-b.seq);L2.forEach(x=>x.total=L2.length);
 return{kind:"cut",pn,title:(jobName||"")+(on?` · ${t("order")} ${on}`:""),list:L2}}
function ordLabels(o){const L2=[];let n=0;(o.items||[]).forEach(it=>{if(it.hole)return;const q=Math.max(0,Math.floor(n0(it.q)));for(let i=0;i<q;i++){n++;L2.push({seq:n,l:D(n0(it.l)),w:D(n0(it.w)),type:it.type||o.gtype||"",ord:o.no,code:ordCode(o.sn,n)})}});L2.forEach(x=>x.total=n);
 return{kind:"ord",oid:o.id,sn:o.sn,title:`${o.client} · ${t("order")} ${o.no}`,list:L2}}
async function regPlan(L2){if(!L2||L2.kind!=="cut"||!L2.pn)return;const meta={n:L2.list.length,name:jobName||"",type:L2.list[0]?L2.list[0].type:"",ts:new Date().toISOString(),pcs:L2.list.map(x=>[x.seq,x.l,x.w])};
 cutscan=await rmw("cutscan",{},o=>{const c=o[L2.pn]||{cut:{}};if(c.n===meta.n&&c.pcs)return undefined;o[L2.pn]=Object.assign(c,meta);return o})||cutscan}
function labHTML(x){const W=settings.lblW,H=settings.lblH,k=Math.max(.35,Math.min(W/10,H/7));
 return`<div class="lab" style="width:${W}cm;height:${H}cm;--k:${k.toFixed(3)}"><div class="l1">${esc(core.company)}</div><div class="l2">${x.ord?`${t("order")} ${esc(D(x.ord))} - `:""}${t("piece")} ${D(x.seq)}<small> / ${D(x.total)}</small></div><div class="l3">${x.l} × ${x.w}</div><div class="l4">${esc(x.type||"")}</div>${x.code?`<div class="l5">${bcSvg(x.code)}</div><div class="l6">${x.code}</div>`:""}</div>`}
function openLabels(src){lbl=src;if(src)regPlan(src);if(mode==="lbl")renderLbl();else setMode("lbl")}
function lblDone(x){if(!lbl)return null;if(lbl.kind==="cut"){const c=cutscan[lbl.pn];return c&&c.cut&&c.cut[x.seq]}const r=frecv[lbl.oid];return r&&recvMap(r)[x.seq]}
function renderLbl(){const v=$("#pageView");if(!lbl||!lbl.list.length){v.innerHTML=`<div class="card"><p class="hint">${t("lblNone")}</p></div>`;return}
 const pre=[[10,10],[5,5],[10,5],[7,5]],isPre=pre.some(p=>p[0]===settings.lblW&&p[1]===settings.lblH),done=lbl.list.filter(lblDone).length;
 v.innerHTML=`<div class="card no-print"><div class="hh"><h2>🏷 ${t("lblT")} — ${esc(lbl.title||"")}</h2><div class="hb"><button class="ghost" data-act="lblback">${t("back")}</button></div></div>
 <div class="tb"><span class="lbl inl">${t("lblSize")}</span>${pre.map(p=>`<button class="chp${p[0]===settings.lblW&&p[1]===settings.lblH?" on":""}" data-act="lblsz" data-w="${p[0]}" data-h="${p[1]}">${D(p[0])}×${D(p[1])}</button>`).join("")}
  <span class="pf"><input type="text" inputmode="decimal" id="lbw" value="${settings.lblW}" aria-label="W"><input type="text" inputmode="decimal" id="lbh" value="${settings.lblH}" aria-label="H"></span>${isPre?"":`<span class="chip">${t("custom")}</span>`}</div>
 <div class="tb"><label class="lbl inl">${t("lblPrinter")}<select id="lbp"><option value="">${t("sysDlg")}</option>${settings.lblPrinter?`<option selected>${esc(settings.lblPrinter)}</option>`:""}</select></label>
  <button class="big sm" data-act="lblprint">🖨 ${t("lblPrint")}</button><button class="ghost" data-act="lblpdf">📄 ${t("lblPdf")}</button><button class="ghost" data-act="lblsys">${t("lblSys")}</button></div>
 <div class="scanw"><input type="text" id="scanIn" class="bigsearch" placeholder="${t("scanPh")}" autocomplete="off"><b class="scanp">${lbl.kind==="cut"?t("scanProg")(D(done),D(lbl.list.length)):`${t("frcGot")}: ${D(done)} / ${D(lbl.list.length)}`}</b></div></div>
 <div class="card"><div class="labs">${lbl.list.map(x=>`<div class="labw${lblDone(x)?" dn":""}">${labHTML(x)}</div>`).join("")}</div></div>`;
 fillPrinters();const s=$("#scanIn");if(s)s.focus()}
let prnList=null;async function fillPrinters(){const sel=$("#lbp");if(!sel||!HOST)return;if(!prnList){try{prnList=JSON.parse(await store.get("printers")||"[]")}catch(e){prnList=[]}}
 sel.innerHTML=`<option value="">${t("sysDlg")}</option>`+prnList.map(p=>`<option${p===settings.lblPrinter?" selected":""}>${esc(p)}</option>`).join("")}
function prepLabels(){$("#printArea").innerHTML=lbl.list.map(labHTML).join("");document.body.classList.add("pa","lbp");$("#pgcss").textContent=`@page{size:${settings.lblW}cm ${settings.lblH}cm;margin:0}`}
const endLbl=()=>document.body.classList.remove("pa","lbp");
function lblPrint(sys){if(!lbl)return;prepLabels();audit("labels print",`${lbl.title} (${lbl.list.length})`);
 if(!sys&&settings.lblPrinter&&window.chrome&&window.chrome.webview){window.chrome.webview.postMessage(`lprint|${settings.lblPrinter.replace(/\|/g,"")}|${settings.lblW}|${settings.lblH}`);setTimeout(endLbl,30000)}
 else{window.print();endLbl()}}
function lblPdf(){if(!lbl)return;prepLabels();if(window.chrome&&window.chrome.webview){window.chrome.webview.postMessage(`pdf|size:${settings.lblW}x${settings.lblH}|lbl|${core.pdfDir||""}`);setTimeout(endLbl,30000)}else{toast(t("pdfBrowser"));window.print();endLbl()}}
if(window.chrome&&window.chrome.webview)window.chrome.webview.addEventListener("message",e=>{const m=String(e.data||"");
 if(m==="lprint-ok"||m==="lprint-fail"){endLbl();toast(t(m==="lprint-ok"?"lblPrinted":"lblPrintFail"))}
 else if(m==="pdf-ok"||m==="pdf-fail")endLbl();
 else if(m.startsWith("pdfsave-ok|")){endDoc();toast(t("archOk")(m.slice(11)))}else if(m==="pdfsave-fail"){endDoc();toast(t("pdfFail"))}});

/* ---------- barcode scanning (scanner = fast keyboard + Enter) ---------- */
let kb="",kbT=0;
function beep(ok){try{const A=window.AudioContext||window.webkitAudioContext;if(!A)return;const c=beep.c||(beep.c=new A()),o=c.createOscillator(),g=c.createGain();o.frequency.value=ok?1250:330;g.gain.value=.08;o.connect(g);g.connect(c.destination);o.start();o.stop(c.currentTime+(ok?.09:.3))}catch(e){}}
function scanFb(cls,msg){let f=$("#scanfb");if(!f){f=document.createElement("div");f.id="scanfb";f.className="no-print";document.body.appendChild(f)}f.className="no-print "+cls;f.textContent=msg;f.hidden=false;clearTimeout(scanFb.t);scanFb.t=setTimeout(()=>f.hidden=true,3500);beep(cls==="ok")}
async function handleScan(raw){const c=ND(raw).replace(/\D/g,"");if(!me)return;
 if(c.length===12&&c.startsWith("21")){const pn=+c.slice(2,8),seq=+c.slice(8);let res=null;
  cutscan=await rmw("cutscan",{},o=>{const p=o[pn];if(!p||!(seq>=1&&seq<=n0(p.n))){res={bad:1};return undefined}p.cut=p.cut||{};if(p.cut[seq]){res={dup:p.cut[seq]};return undefined}p.cut[seq]=[new Date().toISOString(),me.username];res={ok:p};return o})||cutscan;
  if(!res||res.bad)return scanFb("bad",t("scanBad"));const p=cutscan[pn],pc=(p.pcs||[]).find(x=>x[0]===seq),dd=pc?`${pc[1]}×${pc[2]}`:"";
  if(res.dup)scanFb("dup",t("scanDup")(D(seq),dtf(res.dup[0]),res.dup[1]));else{scanFb("ok",t("scanOk")(D(seq),dd)+" — "+t("scanProg")(D(Object.keys(p.cut).length),D(p.n)));audit("cut scan",`${pn} #${seq}`)}
  if(mode==="lbl")renderLbl();else if(mode==="q"||mode==="c")renderOut();return}
 if(c.length===12&&c.startsWith("31")){if(mode!=="frc"){frcSub="got";frcCur=null;go("frc")}return frcEnter(c)}
 scanFb("bad",t("scanBad"))}
document.addEventListener("keydown",e=>{const el=e.target,now=performance.now();
 if(el&&el.id==="scanIn"){if(e.key==="Enter"){e.preventDefault();const v=el.value;el.value="";if(mode==="frc")frcEnter(v);else if(v.trim())handleScan(v)}return}
 const typing=el&&(el.tagName==="INPUT"||el.tagName==="TEXTAREA"||el.tagName==="SELECT");if(typing)return;
 if(e.key==="Enter"){if(kb.length>=10&&now-kbT<80){e.preventDefault();handleScan(kb)}kb="";return}
 if(e.key.length===1){if(now-kbT>80)kb="";kb+=e.key;kbT=now}},true);

/* ---------- prices (client prices shared; factory prices Manager/Admin only) ---------- */
async function loadPrices2(){const c=await dbGet("cprice",{});cprice={glass:c.glass||{},add:c.add||{},proc:c.proc||{},wj:n0(c.wj),wjo:n0(c.wjo),ex:c.ex||{},basis:c.basis||{}};
 {const f=await dbGet("fprice",{});fprice={glass:f.glass||{},agra:f.agra||{},proc:f.proc||{},wjm:n0(f.wjm),wjo:n0(f.wjo),wjd:n0(f.wjd),glassDef:n0(f.glassDef),agraDef:n0(f.agraDef)}}}
const procBasis=k=>(cprice.basis&&cprice.basis[k])||(k==="dbl"?"m2":"lm");
const ADDS=()=>[...new Set(Object.keys(cprice.add||{}).concat(typeof GDESC!=="undefined"?GDESC:[]))].filter(Boolean).sort((a,b)=>b.length-a.length);
const addOf=ty=>{const s0=String(ty||"").trim();return ADDS().find(a=>s0===a||s0.endsWith(" "+a))||""};
function baseOf(map,base){const has=k=>map[k]!==undefined&&map[k]!=="";if(has(base))return n0(map[base]);if(has(base+" شفاف"))return n0(map[base+" شفاف"]);
 const gk=gkey(base).replace(/\s*شفاف$/,"");if(!gk)return null;const k=Object.keys(map).find(k=>has(k)&&k!=="*"&&gkey(k).replace(/\s*شفاف$/,"")===gk);return k?n0(map[k]):null}
function priceParts(ty){const s0=String(ty||"").trim(),a=addOf(s0),base=a?s0.slice(0,s0.length-a.length).trim():s0,bp=baseOf(cprice.glass,base),ap=a&&cprice.add&&cprice.add[a]!==undefined&&cprice.add[a]!==""?n0(cprice.add[a]):0;return{base,a,bp,ap}}
const cGlass=ty=>{const s0=String(ty||"").trim(),p=priceParts(s0),ex=cprice.glass[s0]!==undefined&&cprice.glass[s0]!=="";if(p.a&&p.bp!==null)return p.bp+p.ap;if(ex)return n0(cprice.glass[s0]);if(p.bp!==null)return p.bp+p.ap;return n0(cprice.glass["*"])+p.ap};
function savePrices2(){dbSet("cprice",cprice,true);audit("client prices update","")}

/* ---------- Securit orders ---------- */
async function loadSord(){sord=(await dbGet("sorders",[])).map(normOrd);frecv=await dbGet("frecv",{})}
function normOrd(o){if(!o)return o;(o.items||[]).forEach(it=>{it.hole=false});o.wo=o.wo||[];(o.wj||[]).forEach(x=>{if(n0(x.n)>0){o.wo.push({n:n0(x.n),pr:""});x.n=""}});o.wj=(o.wj||[]).filter(x=>n0(x.m)>0||x.m==="").map(x=>({m:x.m,pr:x.pr===undefined?"":x.pr}));o.ex=o.ex||[];return o}
const oBlank=()=>({id:"",sn:0,no:"",cid:"",client:"",date:ymd(),gtype:"",agra:false,items:[iBlank()],wj:[],wo:[],ex:[],files:[],note:"",pg:[]}),iBlank=()=>({type:"",l:"",w:"",q:1,unit:"m2",pr:"",proc:[],hole:false});
const HOLE=/ثقب|ثقوب|خرم|خروم|فتح[ةه]|تفريغ|تخليع|hole|cut-?out|Ø|⌀|قطر/i;
const exAdd=o=>(o.ex||[]).reduce((a,x)=>a+n0(x.pr),0);
function itemCalc(it,o){const l=n0(it.l),w=n0(it.w),q=Math.max(0,Math.floor(n0(it.q))),a=l*w/1e4;
 if(it.hole||!(l>0&&w>0))return{pcs:0,area:0,meas:0,pr:0,amt:0,ex:0,proc:0,pm:{}};
 const meas=it.unit==="m"?l/100*q:it.unit==="pc"?q:a*q,pr=it.pr!==""&&it.pr!=null?n0(it.pr):o.prOv!==""&&o.prOv!=null&&n0(o.prOv)>0?n0(o.prOv):cGlass(it.type||o.gtype),add=it.unit==="pc"?0:exAdd(o);
 return{pcs:q,area:a*q,meas,pr,amt:meas*pr,ex:meas*add,proc:0,pm:{}}}
const woCalc=x=>{const n=Math.max(0,Math.floor(n0(x.n))),pr=x.pr===""||x.pr==null?n0(cprice.wjo):n0(x.pr);return{n,pr,amt:n*pr}};
function wjCalc(x){const m=n0(x.m),pr=x.pr===""||x.pr==null?n0(cprice.wj):n0(x.pr);return{m,pr,amt:m*pr}}
function ordTot(o){const T={pcs:0,area:0,glass:0,proc:0,wj:0,ex:0,tot:0,add:exAdd(o)};(o.items||[]).forEach(it=>{const c=itemCalc(it,o);T.pcs+=c.pcs;T.area+=c.area;T.glass+=c.amt;T.ex+=c.ex});
 (o.wj||[]).forEach(x=>T.wj+=wjCalc(x).amt);(o.wo||[]).forEach(x=>T.wj+=woCalc(x).amt);T.tot=T.glass+T.ex+T.wj;return T}
const ordPieces=o=>(o.items||[]).reduce((a,it)=>a+(it.hole||!(n0(it.l)>0&&n0(it.w)>0)?0:Math.max(0,Math.floor(n0(it.q)))),0);
function nameKey(s){return norm(s).replace(/[ؤ]/g,"و").replace(/[ئ]/g,"ي").replace(/[^\p{L}]/gu,"")}
function lev(a,b){if(a===b)return 0;const m=a.length,n=b.length;if(!m||!n)return m||n;let p=Array.from({length:n+1},(_,i)=>i);for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[n]}
function similarClients(name,exceptId){const k=nameKey(name);if(k.length<3)return[];return clients.filter(c=>c.id!==exceptId&&c.name.trim()!==name.trim()).filter(c=>{const k2=nameKey(c.name);if(!k2)return false;if(k2===k)return true;const d=lev(k,k2),L2=Math.max(k.length,k2.length);return L2>=4&&d<=(L2>=10?2:1)||(k.length>=4&&(k2.includes(k)||k.includes(k2))&&Math.abs(k.length-k2.length)<=3)})}
clAdd=async function(){const n=$("#clName").value.trim();if(!n)return;const ex=clients.find(c=>c.name.toLowerCase()===n.toLowerCase());if(ex){toast(t("uExists"));clSelect(ex.id);return}
 const c=await pickClient(n);if(!c)return;$("#clName").value="";clSelect(c.id)};
async function pickClient(n){const eq=clients.filter(c=>nameKey(c.name)===nameKey(n)),sim=(eq.length?eq:similarClients(n)).slice(0,4);if(!sim.length)return newClient(n);
 const k=await choose(t("simAsk")(n),sim.map(c=>t("useEx")(c.name)).concat([t("newCl")(n)]));if(k<0)return null;if(k<sim.length){audit("client matched",`${n} → ${sim[k].name}`);return sim[k]}return newClient(n)}
async function newClient(n){const c={id:uidn(),name:n,ts:new Date().toISOString(),by:me.username};const r=await rmw("clients",[],a=>{if(a.some(x=>x.name.toLowerCase()===n.toLowerCase()))return undefined;a.push(c);return a});clients=r||clients;
 const ex=clients.find(x=>x.name.toLowerCase()===n.toLowerCase());if(ex&&ex.id===c.id)audit("client add",n);return ex||c}

function renderOrd(){const v=$("#pageView");if(!ordF)ordF=oBlank();
 v.innerHTML=`<div class="subtabs no-print"><button class="${ordSub==="new"?"on":""}" data-act="osub" data-v="new">🧾 ${ordF.id?esc(t("order")+" "+ordF.no):t("oNew")}</button><button class="${ordSub==="list"?"on":""}" data-act="osub" data-v="list">📚 ${t("oList")}</button><button class="${ordSub==="pr"?"on":""}" data-act="osub" data-v="pr">💲 ${t("oPrices")}</button></div><div id="ordBody"></div>`;
 ({new:renderOrdForm,list:renderOrdList,pr:renderOrdPrices})[ordSub]()}
function ordLockedOf(o){return !!(o&&o.id&&o.locked)}
function renderOrdForm(){const b=$("#ordBody"),o=ordF,lk=ordLockedOf(o),dis=lk?" disabled":"",T=ordTot(o);
 const sim=o.client?similarClients(o.client,o.cid):[],add=exAdd(o);
 const iRows=o.items.map((it,i)=>{const c=f=>`data-oi="${i}" data-f="${f}"${dis}`,k=itemCalc(it,o),u=it.unit==="m"?t("uM"):it.unit==="pc"?t("uPc"):t("uM2");
  return`<tr data-i="${i}" class="${it.flag?"flag":""}"><td class="n">${D(i+1)}</td><td><input type="text" list="gtList2" ${c("type")} value="${esc(it.type)}" placeholder="${esc(o.gtype)}"></td><td><input type="text" inputmode="decimal" ${c("l")} value="${it.l}"></td><td><input type="text" inputmode="decimal" ${c("w")} value="${it.w}"></td><td><input type="text" inputmode="decimal" ${c("q")} value="${it.q}"></td>
  <td><select ${c("unit")}><option value="m2"${it.unit==="m2"?" selected":""}>${t("uM2")}</option><option value="m"${it.unit==="m"?" selected":""}>${t("uM")}</option><option value="pc"${it.unit==="pc"?" selected":""}>${t("uPc")}</option></select></td>
  <td class="a">${it.hole?"—":fmt(k.meas,2)+" "+u}</td><td><input type="text" inputmode="decimal" ${c("pr")} value="${it.pr}" placeholder="${fmt(n0(o.prOv)>0?n0(o.prOv):cGlass(it.type||o.gtype))}"></td><td class="a">${it.hole?"—":fmt(k.amt+k.ex)}</td><td class="no-print">${lk?"":`<button class="x" data-act="oirow" data-i="${i}">✕</button>`}</td></tr>`}).join("");
 const wRows=o.wj.map((x,i)=>{const c=f=>`data-ow="${i}" data-f="${f}"${dis}`,k=wjCalc(x);return`<tr><td><input type="text" inputmode="decimal" ${c("m")} value="${x.m}"></td><td><input type="text" inputmode="decimal" ${c("pr")} value="${x.pr}" placeholder="${fmt(cprice.wj)}"></td><td class="a">${fmt(k.amt)}</td><td>${lk?"":`<button class="x" data-act="owrow" data-i="${i}">✕</button>`}</td></tr>`}).join("");
 const oRows=(o.wo||[]).map((x,i)=>{const c=f=>`data-oo="${i}" data-f="${f}"${dis}`,k=woCalc(x);return`<tr><td><input type="text" inputmode="numeric" ${c("n")} value="${x.n}"></td><td><input type="text" inputmode="decimal" ${c("pr")} value="${x.pr}" placeholder="${fmt(cprice.wjo)}"></td><td class="a">${fmt(k.amt)}</td><td>${lk?"":`<button class="x" data-act="oorow" data-i="${i}">✕</button>`}</td></tr>`}).join("");
 const eRows=o.ex.map((x,i)=>{const c=f=>`data-oe="${i}" data-f="${f}"${dis}`;return`<tr><td><input type="text" list="exList" ${c("name")} value="${esc(x.name)}"></td><td><input type="text" inputmode="decimal" ${c("pr")} value="${x.pr}"></td><td class="a">+${fmt(n0(x.pr))} / ${t("uM2")}</td><td>${lk?"":`<button class="x" data-act="oerow" data-i="${i}">✕</button>`}</td></tr>`}).join("");
 const types=[...new Set(invTypes().map(x=>x.type).concat(Object.keys(cprice.glass).filter(k=>k!=="*")))];
 b.innerHTML=`${lk?`<div class="alert orange">🔒 ${t("oLocked")}</div>`:""}<div class="card"><div class="af2 ohead"><label class="lbl">${t("ordNo")} *<input type="text" data-of="no" value="${esc(o.no)}"${dis}></label>
  <label class="lbl">${t("oClient")} *<input type="text" data-of="client" list="clList2" value="${esc(o.client)}" autocomplete="off"${dis}></label><label class="lbl">${t("oDate")}<input type="date" data-of="date" value="${esc(o.date)}"${dis}></label>
  <label class="lbl">${t("oType")}<input type="text" data-of="gtype" list="gtList2" value="${esc(o.gtype)}"${dis}><span class="gchips">${lk?"":GDESC.map(w=>`<button class="chp" data-act="gdesc" data-v="${esc(w)}">${esc(w)}</button>`).join("")}</span></label><label class="lbl chkl"><input type="checkbox" data-of="agra" ${o.agra?"checked":""}${dis}> ${t("agra")}</label><label class="lbl" title="${t("prOvHint")}">${t("prOv")}<input type="text" inputmode="decimal" data-of="prOv" value="${esc(o.prOv||"")}" placeholder="—"${dis}></label></div>
  ${o.cmis&&o.cmis.length>1?`<div class="alert red">⚠ ${t("cMis")}: ${o.cmis.map(esc).join(" ≠ ")}</div>`:""}${o.cLinked?`<p class="hint">🔗 ${t("cLinked")(esc(o.cLinked))}</p>`:""}
  ${sim.length?`<div class="alert orange">⚠ ${t("simT")} ${sim.map(c=>`<button class="chp" data-act="osim" data-id="${esc(c.id)}">${t("simUse")}: ${esc(c.name)}</button>`).join(" ")}</div>`:""}
  ${o.agra?`<p class="hint">${t("agraHint")}</p>`:""}
  ${lk?"":`<div class="dropz" data-act="opick" role="button" tabindex="0"><b>📎 ${t("upB")}</b><span>${t("dropHere")}</span><small>${t("upHint")}</small></div><div id="upProg" class="hint"></div>`}${o.sk?`<p class="hint skh">📄 ${t("fromSketch")} ${[o.sk.client,o.sk.date,o.sk.thk].filter(Boolean).map(esc).join(" · ")}${o.sk.agra?` · <b>${t("agra")}</b>`:""}</p>`:""}
  ${o.files&&o.files.length?`<p class="hint">📎 ${o.files.map(esc).join(" · ")}</p>`:""}${o.imgs&&o.imgs.length?`<details class="no-print"><summary>${t("pages")} (${D(o.imgs.length)})</summary><div class="thumbs">${o.imgs.map((s,i)=>`<div class="thw"><img class="pgimg" src="${s}" alt="" data-vi="${i}">${lk?"":`<button class="x thx" data-act="pgrm" data-i="${i}" title="${t("pgRm")}" aria-label="${t("pgRm")}">✕</button>`}</div>`).join("")}</div></details>`:""}</div>
 <div class="card"><h2>${t("glassBlk")}</h2><div class="gridw"><table class="grid otbl" id="oItems"><thead><tr><th>#</th><th>${t("type")}</th><th>${t("len")}</th><th>${t("wid")}</th><th>${t("qty")}</th><th>${t("unitCol")}</th><th>${t("measCol")}</th><th>${t("prCol")}</th><th>${t("amtCol")}</th><th></th></tr></thead><tbody>${iRows}</tbody></table></div>
  <p class="hint ratel" id="rateHint">${rateLine(o)}</p>${lk?"":`<button class="link" data-act="oiadd">${t("addRow")}</button>`}${(()=>{const miss=[...new Set(o.items.filter(it=>n0(it.l)>0&&n0(it.w)>0&&(it.pr===""||it.pr==null)&&!(n0(o.prOv)>0)&&!cGlass(it.type||o.gtype)).map(it=>it.type||o.gtype||"—"))];return miss.length?`<p class="alert orange">⚠ ${t("noPrice")(miss.map(esc).join("، "))}</p>`:""})()}</div>
 <div class="card"><h2>${t("wjT")}</h2><div class="wjsplit"><div><h4>📏 ${t("wjM")}</h4><div class="gridw"><table class="grid" id="oWj"><thead><tr><th>${t("wjM")}</th><th>${t("pWjC")}</th><th>${t("amtCol")}</th><th></th></tr></thead><tbody>${wRows||`<tr><td colspan="4" class="empty">—</td></tr>`}</tbody></table></div>${lk?"":`<button class="link" data-act="owadd">${t("addWj")}</button>`}</div>
  <div><h4>⭕ ${t("wjN")}</h4><div class="gridw"><table class="grid" id="oWo"><thead><tr><th>${t("wjN")}</th><th>${t("pWjCo")}</th><th>${t("amtCol")}</th><th></th></tr></thead><tbody>${oRows||`<tr><td colspan="4" class="empty">—</td></tr>`}</tbody></table></div>${lk?"":`<button class="link" data-act="ooadd">${t("addWo")}</button>`}</div></div></div>
 <div class="card"><h2>${t("exT")}</h2><div class="gridw"><table class="grid" id="oEx"><thead><tr><th>${t("exName")}</th><th>${t("exPr")}</th><th>${t("amtCol")}</th><th></th></tr></thead><tbody>${eRows||`<tr><td colspan="4" class="empty">—</td></tr>`}</tbody></table></div>${lk?"":`<button class="link" data-act="oeadd">${t("addEx")}</button>`}</div>
 <div class="card"><div class="stats" id="oStats">${ordStatsHTML(T)}</div>
  <div class="tb">${lk?"":`<button class="big sm" data-act="osave">💾 ${t("oSave")}</button>`}<button class="ghost" data-act="olbl"${o.id?"":" disabled"}>🏷 ${t("lblB")}</button><button class="ghost" data-act="onew">⟲ ${t("oClear")}</button></div></div>
 <datalist id="gtList2">${types.map(x=>`<option value="${esc(x)}">`).join("")}</datalist><datalist id="clList2">${clients.map(c=>`<option value="${esc(c.name)}">`).join("")}</datalist><datalist id="exList">${["exSand","exLogo","exDraw"].map(k=>`<option value="${esc(t(k))}">`).join("")}${Object.keys(cprice.ex).map(k=>`<option value="${esc(k)}">`).join("")}</datalist>
 <input type="file" id="oFiles" multiple accept="image/*,application/pdf,.pdf" hidden>`}
function rateLine(o){const ty=String(o.gtype||"").trim();if(n0(o.prOv)>0)return`💲 ${t("rateL")}: <b>${fmt(n0(o.prOv))}</b> — ${t("prOv")}`;if(!ty)return"";const p=priceParts(ty),add=exAdd(o);
 const parts=p.a&&p.bp!==null?`${esc(p.base)} ${fmt(p.bp)} + ${esc(p.a)} ${fmt(p.ap)}`:`${esc(ty)} ${fmt(cGlass(ty))}`;return`💲 ${t("rateL")}: ${parts}${add?` + ${t("sEx")} ${fmt(add)}`:""} = <b>${fmt(cGlass(ty)+add)}</b> / ${t("uM2")}`}
function ordStatsHTML(T){const cur=esc(core.currency),tile=(v,l,c)=>`<div class="st ${c||""}"><b>${v}</b><span>${l}</span></div>`;
 return tile(D(T.pcs),t("sPcs"))+tile(fmt(T.area),t("sM2"))+tile(fmt(T.glass),t("sGlass"))+tile(fmt(T.ex)+(T.add?` <small>(+${fmt(T.add)}/${t("uM2")})</small>`:""),t("sEx"))+tile(fmt(T.wj),t("sWj"))+tile(fmt(T.tot)+` <small>${cur}</small>`,t("sTot"),"g")}
function updOrdStats(){const s=$("#oStats");if(s&&ordF)s.innerHTML=ordStatsHTML(ordTot(ordF))}
let odT;function saveDraft(){clearTimeout(odT);odT=setTimeout(()=>{if(me&&ordF)dbSet(uk("odraft"),Object.assign({},ordF,{imgs:undefined,full:undefined,pg:undefined,pgTok:undefined}))},200)}
function ordEdit(el){const o=ordF;if(!o||ordLockedOf(o))return;const d=el.dataset;
 if(d.of!=null){o[d.of]=el.type==="checkbox"?el.checked:el.value;if(d.of==="date")o.dateSet=true;if(d.of==="client"){const c=clients.find(x=>x.name.trim()===el.value.trim());o.cid=c?c.id:""}}
 else if(d.oi!=null){const it=o.items[+d.oi];if(!it)return;if(d.f.startsWith("p:")){const k=d.f.slice(2);it.proc=(it.proc||[]).filter(x=>x!==k);if(el.checked)it.proc.push(k)}else if(d.f==="hole")it.hole=el.checked;else if(d.f==="type"||d.f==="unit")it[d.f]=el.value;else it[d.f]=el.value===""?"":n0(el.value)}
 else if(d.ow!=null){const x=o.wj[+d.ow];if(!x)return;x[d.f]=el.value===""?"":n0(el.value)}
 else if(d.oo!=null){const x=(o.wo||[])[+d.oo];if(!x)return;x[d.f]=el.value===""?"":n0(el.value)}
 else if(d.oe!=null){const x=o.ex[+d.oe];if(!x)return;if(d.f==="name"){x.name=el.value;if((x.pr===""||x.pr==null)&&cprice.ex[el.value]!==undefined&&cprice.ex[el.value]!==""){x.pr=n0(cprice.ex[el.value]);const pi=el.closest("tr")&&el.closest("tr").querySelector("[data-f=pr]");if(pi)pi.value=x.pr}}else x[d.f]=el.value===""?"":n0(el.value)}
 saveDraft()}
function ordRefreshRow(el){if(!ordF)return;const o=ordF;
 document.querySelectorAll("#oItems tbody tr[data-i]").forEach(tr=>{const it=o.items[+tr.dataset.i];if(!it)return;const k=itemCalc(it,o),u=it.unit==="m"?t("uM"):it.unit==="pc"?t("uPc"):t("uM2"),c=tr.querySelectorAll("td.a");tr.classList.toggle("hole",!!it.hole);if(c[0])c[0].textContent=it.hole?"—":fmt(k.meas,2)+" "+u;if(c[1])c[1].textContent=it.hole?"—":fmt(k.amt+k.ex)});
 document.querySelectorAll("#oWj tbody tr").forEach((tr,i)=>{const x=o.wj[i],c=tr.querySelector("td.a");if(x&&c)c.textContent=fmt(wjCalc(x).amt)});
 document.querySelectorAll("#oWo tbody tr").forEach((tr,i)=>{const x=(o.wo||[])[i],c=tr.querySelector("td.a");if(x&&c)c.textContent=fmt(woCalc(x).amt)});
 document.querySelectorAll("#oEx tbody tr").forEach((tr,i)=>{const x=o.ex[i],c=tr.querySelector("td.a");if(x&&c)c.textContent=`+${fmt(n0(x.pr))} / ${t("uM2")}`});
 const rh=$("#rateHint");if(rh)rh.innerHTML=rateLine(o);updOrdStats()}
async function ordSave(){const o=ordF;if(!o||ordLockedOf(o))return;o.no=String(o.no||"").trim();o.client=String(o.client||"").trim();
 if(!o.no){toast(t("oNeedNo"));return}if(!o.client){toast(t("oNeedCl"));return}
 const items=o.items.filter(it=>n0(it.l)>0&&n0(it.w)>0);if(!items.some(it=>!it.hole)){toast(t("oNeedRow"));return}
 await loadSord();const dup=ordDup(o);if(dup){if(await askConfirm(t("oDupNo")(o.no),t("oOpen"))){ordOpen(dup.id)}return}
 let c=clients.find(x=>x.id===o.cid)||clients.find(x=>x.name.trim()===o.client);
 if(!c){c=await pickClient(o.client);if(!c)return}
 o.cid=c.id;o.client=c.name;o.items=items.map(it=>({type:it.type||"",l:n0(it.l),w:n0(it.w),q:Math.max(1,Math.floor(n0(it.q))||1),unit:it.unit||"m2",pr:it.pr===""?"":n0(it.pr),proc:(it.proc||[]).slice(),hole:!!it.hole}));
 o.wj=(o.wj||[]).filter(x=>n0(x.m)>0).map(x=>({m:n0(x.m),pr:x.pr===""?"":n0(x.pr)}));o.wo=(o.wo||[]).filter(x=>n0(x.n)>0).map(x=>({n:Math.floor(n0(x.n)),pr:x.pr===""?"":n0(x.pr)}));o.ex=o.ex.filter(x=>String(x.name||"").trim()&&n0(x.pr)>0).map(x=>({name:x.name,pr:n0(x.pr)}));
 const isNew=!o.id;if(isNew){o.id=uidn();o.ts=new Date().toISOString();o.by=me.username;o.sn=await nextSn()}o.uby=me.username;o.uts=new Date().toISOString();
 const T=ordTot(o);o.pcs=T.pcs;o.m2=+T.area.toFixed(4);o.ctot=+T.tot.toFixed(2);
 // 1) client account (invoice line)  2) factory account rows (no private order no.)  3) factory pending balance (orders + receiving)
 const ok=await postClientLine(c.id,{ref:o.id,kind:"order",date:o.date,desc:`${t("order")} ${o.no} — ${[...new Set(o.items.filter(it=>!it.hole).map(it=>it.type||o.gtype).filter(Boolean))].join("، ")||"—"} — ${D(o.pcs)} ${t("piece")} · ${fmt(o.m2)} ${t("uM2")}`,amt:o.ctot});
 if(!ok){toast(t("oLocked"));if(isNew){o.id="";o.sn=0}return}
 const clean=Object.assign({},o);["imgs","full","pg","dateSet","noAr","cmis","cLinked","sk"].forEach(k=>delete clean[k]);
 const r=await rmw("sorders",[],a=>{const i=a.findIndex(x=>x.id===o.id);if(i>=0)a[i]=clean;else a.push(clean);return a});if(r)sord=r;
 await postFactory(o);audit(isNew?"order save":"order edit",`${o.no} / ${o.client} — ${o.pcs} pcs, ${fmt(o.m2)} m², ${fmt(o.ctot)}`);
 dbSet(uk("odraft"),{},true);toast(t("oSaved"));renderOrd()}
async function nextSn(){for(let i=0;i<6;i++){const c=await dbGet("ctr",{}),n=n0(c.sorder)+1;c.sorder=n;if(await store.set("ctr",JSON.stringify(c),true))return n}return Date.now()%1e6}
function facRowsOf(o){const rows=[],g={};(o.items||[]).forEach(it=>{const k=itemCalc(it,o);if(!k.pcs)return;const ty=it.type||o.gtype||"";(g[ty]=g[ty]||{pcs:0,m:0});g[ty].pcs+=k.pcs;g[ty].m+=k.area});
 Object.entries(g).forEach(([ty,x])=>rows.push({kind:"glass",type:ty,pcs:x.pcs,m:+x.m.toFixed(4),agra:!!o.agra}));
 {const m=(o.wj||[]).reduce((a,x)=>a+n0(x.m),0),n=(o.wo||[]).reduce((a,x)=>a+Math.max(0,Math.floor(n0(x.n))),0);if(m>0)rows.push({kind:"wj",type:"wj",pcs:0,m:+m.toFixed(3),basis:"m"});if(n>0)rows.push({kind:"wjo",type:"wjo",pcs:n,m:0})}
 return rows.map(r=>Object.assign(r,{id:uidn(),oid:o.id,date:o.date,name:o.client,by:me.username,ts:new Date().toISOString()}))}
async function postFactory(o){const rows=facRowsOf(o);const r=await rmw("facacc",[],a=>a.filter(x=>x.oid!==o.id).concat(rows));if(r)facacc=r;facpr=await dbGet("facpr",{});await freezeFacPrices()}
function facDefMp(r){if(r.kind==="adj")return 0;if(r.kind==="glass"){const ty=String(r.type||"").trim(),a=addOf(ty),base=a?ty.slice(0,ty.length-a.length).trim():ty;if(r.agra){const x=fprice.agra[ty];if(x!==undefined&&x!=="")return n0(x);const b=baseOf(fprice.agra,base);return b!==null?b:n0(fprice.agraDef)}const g=fprice.glass[ty];if(g!==undefined&&g!=="")return n0(g);const b=baseOf(fprice.glass,base);return b!==null?b:n0(fprice.glassDef)}
 if(r.kind==="proc")return n0(fprice.proc[r.k]);if(r.kind==="wjo")return n0(fprice.wjo);if(r.kind==="wj"){const m=n0(r.m)||1;return r.basis==="open"?n0(r.pcs)*n0(fprice.wjo)/m:r.basis==="dim"?n0(r.dimA)*n0(fprice.wjd)/m:n0(fprice.wjm)}return 0}
async function freezeFacPrices(){if(!me)return;const miss=facacc.filter(r=>!facpr[r.id]);if(!miss.length)return;const r=await rmw("facpr",{},o=>{let ch=false;facacc.forEach(x=>{if(!o[x.id]){o[x.id]={mp:+facDefMp(x).toFixed(4),auto:true};ch=true}});return ch?o:undefined});if(r)facpr=r}
const facTypeName=r=>r.kind==="proc"?t(PL[r.k]||"pProc"):r.kind==="wj"?t("wjT")+" — "+t("wjM"):r.kind==="wjo"?t("wjT")+" — "+t("wjN"):r.type;
const fo=r=>facpr[r.id]||{},facM=r=>{const o=fo(r);return o.m!==undefined&&o.m!==""?n0(o.m):n0(r.m)},facPcs=r=>{const o=fo(r);return o.pcs!==undefined&&o.pcs!==""?n0(o.pcs):n0(r.pcs)};
const facTot=r=>{if(r.kind==="adj")return n0(r.amt);const o=fo(r);if(o.tot!==undefined&&o.tot!=="")return n0(o.tot);return r.kind==="wjo"?facPcs(r)*facMp(r):facM(r)*facMp(r)};
function ordOpen(id){const o=sord.find(x=>x.id===id);if(!o)return;ordF=normOrd(JSON.parse(JSON.stringify(o)));if(!ordF.items.length)ordF.items=[iBlank()];ordSub="new";checkLock(ordF).then(()=>{if(mode==="ord")renderOrd()});if(mode!=="ord")go("ord");else renderOrd()}
async function checkLock(o){if(!o.id||!o.cid)return;const d=await cData(o.cid),A=acctOf(d);o.locked=A.invs.some(v=>v.status==="closed"&&v.lines.some(l=>l.ref===o.id))}
let ordYM="";
function renderOrdList(){const b=$("#ordBody"),q=norm(ordQ),ym=ordYM||lym();const list=sord.slice().reverse().filter(o=>ymOf(o.date)===ym&&dayOk("ord",o.date)&&(!q||norm([o.no,o.client,o.date,o.gtype].join(" ")).includes(q)));
 b.innerHTML=`<div class="card"><div class="tb">${ymPick("ord",ym,sord.map(o=>ymOf(o.date)))}<input type="search" id="ordq" class="hsearch grow" placeholder="${t("srch")}" value="${esc(ordQ)}"></div><div class="gridw"><table class="grid"><thead><tr><th>${t("ordNo")}</th><th>${t("oClient")}</th><th>${t("oDate")}</th><th>${t("sPcs")}</th><th>${t("sM2")}</th><th>${t("sTot")}</th><th>${t("frcGot")}</th><th></th></tr></thead><tbody>${list.map(o=>{const g=recvCount(o);return`<tr><td><b>${esc(D(o.no))}</b>${o.agra?` <span class="chip">${t("agra")}</span>`:""}</td><td>${esc(o.client)}</td><td>${D(o.date)}</td><td class="a">${D(o.pcs)}</td><td class="a">${fmt(o.m2)}</td><td class="a">${fmt(o.ctot)}</td><td class="a">${D(g)} / ${D(o.pcs)}</td><td><button class="ghost" data-act="oopen" data-id="${esc(o.id)}">${t("oOpen")}</button></td></tr>`}).join("")||`<tr><td colspan="8" class="empty">${t("noData")}</td></tr>`}</tbody></table></div></div>`}
/* price tables: any row can be added, renamed or removed; "*" = any other type */
let prc=null,prf=null;
const rowsOf=(m,f)=>Object.entries(m||{}).filter(([k,v])=>v!==""&&v!=null||k).map(([k,v])=>({k,v:v===""||v==null?"":n0(v),...(f?f(k):{})}));
function prcInit(){prc={g:rowsOf(cprice.glass),ex:rowsOf(cprice.ex),add:rowsOf(cprice.add)};if(!prc.add.length)prc.add=["خطوط","لوجو","سادة","طباعة"].map(k=>({k,v:""}));if(!prc.g.length)prc.g.push({k:"",v:""});if(!prc.ex.length)prc.ex.push({k:"",v:""})}
function prfInit(){const keys=[...new Set(Object.keys(fprice.glass).concat(Object.keys(fprice.agra)))];prf={g:keys.map(k=>({k,v:fprice.glass[k]===undefined?"":fprice.glass[k],a:fprice.agra[k]===undefined?"":fprice.agra[k]}))};
 if(n0(fprice.glassDef)||n0(fprice.agraDef))prf.g.unshift({k:"*",v:n0(fprice.glassDef)||"",a:n0(fprice.agraDef)||""});if(!prf.g.length)prf.g.push({k:"",v:"",a:""})}
const kLbl=k=>k==="*"?t("anyType"):k;
function prTable(list,id,cols){return`<div class="gridw"><table class="grid ptbl" data-l="${id}"><thead><tr>${cols.map(c=>`<th>${c[1]}</th>`).join("")}<th></th></tr></thead><tbody>${list.map((r,i)=>`<tr>${cols.map(([f])=>
 `<td><input type="text" ${f==="k"?`list="ptList" class="pk"`:`inputmode="decimal"`} data-pr="${id}" data-i="${i}" data-f="${f}" value="${esc(f==="k"?kLbl(r.k):r[f])}"></td>`).join("")}<td><button class="x" data-act="prdel" data-l="${id}" data-i="${i}" title="${t("del")}">✕</button></td></tr>`).join("")}</tbody></table></div>
 <button class="link" data-act="pradd" data-l="${id}">${t("addRow")}</button>`}
const ptList=()=>`<datalist id="ptList">${[...new Set(invTypes().map(x=>x.type).concat(sord.flatMap(o=>[o.gtype].concat((o.items||[]).map(i=>i.type)))).filter(Boolean))].map(x=>`<option value="${esc(x)}">`).join("")}</datalist>`;
function renderOrdPrices(){const b=$("#ordBody");if(!prc)prcInit();
 b.innerHTML=`<div class="card"><h2>${t("cpT")} — ${t("pGlass")}</h2>${prTable(prc.g,"cg",[["k",t("type")],["v",`${t("cpT")} / ${t("uM2")}`]])}</div>
 <div class="card"><h2>${t("addT")}</h2>${prTable(prc.add,"ca",[["k",t("type")],["v",`+ ${t("cpT")} / ${t("uM2")}`]])}</div>
 <div class="card"><h2>${t("pEx")}</h2>${prTable(prc.ex,"ce",[["k",t("exName")],["v",t("exPr")]])}</div>
 <div class="card"><h2>${t("pWj")}</h2><div class="af2 pnav"><label class="lbl">${t("pWjC")}<input type="text" inputmode="decimal" data-pg="cw" value="${cprice.wj||""}"></label><label class="lbl">${t("pWjCo")}<input type="text" inputmode="decimal" data-pg="cwo" value="${cprice.wjo||""}"></label></div>
 <div class="tb"><button class="big sm" data-act="psave">💾 ${t("save")}</button></div></div>${ptList()}<p class="hint">⏎ ${t("enterNav")}</p>`}
function priceEdit(el){if(!me)return;const g=el.dataset.pg,v=n0(el.value),F={cw:()=>cprice.wj=v,cwo:()=>cprice.wjo=v,fwm:()=>fprice.wjm=v,fwo:()=>fprice.wjo=v};if(F[g])F[g]()}
function prEdit(el){const d=el.dataset,L2=d.pr==="cg"?prc.g:d.pr==="ce"?prc.ex:d.pr==="ca"?prc.add:prf.g,r=L2&&L2[+d.i];if(!r)return;if(d.f==="k"){const v=el.value.trim();r.k=v===t("anyType")?"*":v}else r[d.f]=el.value===""?"":n0(el.value)}
const prList=l=>l==="cg"?prc.g:l==="ce"?prc.ex:l==="ca"?prc.add:prf.g;
function prRerender(l,focusRow){if(l==="fg")drawFacPrices();else renderOrdPrices();if(focusRow!=null){const i=$(`[data-pr="${l}"][data-i="${focusRow}"][data-f="k"]`);if(i)i.focus()}}
const toMap=(list,f)=>{const m={};list.forEach(r=>{const k=String(r.k||"").trim();if(k&&r[f]!==""&&r[f]!=null)m[k]=n0(r[f])});return m};
function savePrices2(){if(prc){cprice.glass=toMap(prc.g,"v");cprice.ex=toMap(prc.ex,"v");cprice.add=toMap(prc.add,"v")}dbSet("cprice",cprice,true);audit("client prices update",JSON.stringify(cprice.glass).slice(0,160));prcInit()}
/* Enter moves to the next price cell; Enter on the last cell adds a new row */
document.addEventListener("keydown",e=>{if(e.key!=="Enter"||e.shiftKey||e.ctrlKey)return;const el=e.target;if(!el||el.tagName!=="INPUT"||!el.closest||!el.closest(".ptbl,.pnav"))return;e.preventDefault();
 const all=[...document.querySelectorAll("#pageView .ptbl input:not([disabled]),#pageView .pnav input:not([disabled])")],i=all.indexOf(el),tb=el.closest(".ptbl");
 if(tb){const ins=[...tb.querySelectorAll("input")];if(ins.indexOf(el)===ins.length-1){const l=tb.dataset.l;prEdit(el);prList(l).push(l==="fg"?{k:"",v:"",a:""}:{k:"",v:""});prRerender(l,prList(l).length-1);return}}
 const nx=all[i+1];if(nx){nx.focus();if(nx.select)nx.select()}},true);

/* ---------- batch upload (images + multi-page PDFs) as one order ---------- */
async function imgToCanvas(file){const url=URL.createObjectURL(file);try{const im=new Image();await new Promise((ok,no)=>{im.onload=ok;im.onerror=no;im.src=url});const s=Math.min(1,2400/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext("2d").drawImage(im,0,0,c.width,c.height);return c}finally{URL.revokeObjectURL(url)}}
async function ocrCanvas(c){if(!HOST)return null;const blob=await new Promise(r=>c.toBlob(r,"image/png")),j=await hostPost("ocr",blob);if(!(j&&j.ok&&j.items))return null;return{tol:10,items:j.items.map(i=>({s:String(i.s).trim(),x:i.x,y:c.height-i.y-i.h/2,w:i.w})).filter(i=>i.s)}}
const THK=/(\d{1,2}(?:[.,]\d)?)\s*(?:mm|م\.?م|مم|مللي|ملي|ميلي|ملم)(?![\p{L}])/iu,COLW=/(شفاف|فاميه|فيميه|رمادي|بني|برونز|برونزي|أخضر|اخضر|أزرق|ازرق|مرآة|مرايا|سيكوريت|ساندبلاست|clear|grey|gray|bronze|green|blue|mirror|tinted|frosted)/i;
function sketchInfo(pages){const o={client:"",date:"",iso:"",thk:"",agra:false},lines=[];pages.forEach(pg=>pdfLines(pg.items,pg.tol).forEach(cells=>lines.push(cells.map(c=>c.s).join(" "))));
 const dateIn=l=>{const d=DIG(l),m=d.match(/(\d{4})\s*[\/\-.]\s*(\d{1,2})\s*[\/\-.]\s*(\d{1,2})|(\d{1,2})\s*[\/\-.]\s*(\d{1,2})\s*[\/\-.]\s*(\d{2,4})(?!\d)/);if(!m)return null;let y,mo,da;
  if(m[1]){y=+m[1];mo=+m[2];da=+m[3]}else{da=+m[4];mo=+m[5];y=+m[6];if(y<100)y+=2000}return mo>=1&&mo<=12&&da>=1&&da<=31&&y>=2000&&y<=2100?{iso:`${y}-${pad(mo,2)}-${pad(da,2)}`,raw:l.slice(0,200).match(/[\d٠-٩]{1,4}\s*[\/\-.]\s*[\d٠-٩]{1,2}\s*[\/\-.]\s*[\d٠-٩]{1,4}/)?.[0]||m[0]}:null};
 for(const l of lines.filter(l=>/تاريخ|التاريخ|date/i.test(l)).concat(lines)){const r=dateIn(l);if(r){o.iso=r.iso;o.date=r.raw;break}}
 for(const l of lines){const m=l.match(/(?:اسم\s*العميل|العميل|السيد|السادة|المطلوب\s*ل|مطلوب\s*ل|client|customer)\s*(?:\/|:|：|-|ـ)?\s*(.+)$/i);
  if(m){const v=m[1].split(/\s(?:التاريخ|تاريخ|date|تليفون|موبايل|ت\s*:|phone|tel|رقم)/i)[0].replace(/^[\s:：\-–—|ـ]+|[\s:：\-–—|ـ]+$/g,"").trim();if(v&&!/^[\d\s\/\-.]+$/.test(DIG(v))){o.client=v.slice(0,60);break}}}
 for(const l of lines){const m=l.match(THK);if(m){const c=l.match(COLW);o.thk=(m[0]+(c?" "+c[0]:"")).trim();break}}
 o.agra=lines.some(l=>/(?:^|[^\p{L}])(?:[بو]?ال)?[أاإ]جر[ةه](?![\p{L}])|\bagra\b/iu.test(l));return o}
async function batchUpload(files){if(!ordF||!files.length)return;const set=s=>{const pr=$("#upProg");if(pr)pr.textContent=s};const all=[...files].sort((a,b)=>a.name.localeCompare(b.name,undefined,{numeric:true}));
 const pages=[],imgs=[];let total=0,done=0;let P=null;
 const jobs=[];for(const f of all){if(/pdf$/i.test(f.type)||/\.pdf$/i.test(f.name)){try{P=P||await pdfLib();const doc=await P.getDocument({data:await f.arrayBuffer()}).promise;for(let n=1;n<=doc.numPages;n++)jobs.push({doc,n,name:f.name})}catch(e){toast(t("pdfErr"))}}else if(/^image\//.test(f.type)||/\.(png|jpe?g|bmp|gif|webp|tiff?)$/i.test(f.name))jobs.push({img:f,name:f.name})}
 total=jobs.length;let ocrUsed=false;
 for(const j of jobs){done++;set(t("upRun")(D(done),D(total)));
  if(j.doc){const pg=await j.doc.getPage(j.n),tc=await pg.getTextContent(),items=tc.items.filter(i=>i.str&&i.str.trim()).map(i=>({s:i.str.trim(),x:i.transform[4],y:i.transform[5],w:i.width||0}));
   const vp=pg.getViewport({scale:.45}),c=document.createElement("canvas");c.width=vp.width;c.height=vp.height;await pg.render({canvasContext:c.getContext("2d"),viewport:vp}).promise;if(imgs.length<60)imgs.push(c.toDataURL("image/jpeg",.55));
   if(items.reduce((a,i)=>a+i.s.length,0)>=30)pages.push({items,f:j.name});
   else{const v2=pg.getViewport({scale:2}),c2=document.createElement("canvas");c2.width=v2.width;c2.height=v2.height;await pg.render({canvasContext:c2.getContext("2d"),viewport:v2}).promise;const o=await ocrCanvas(c2);if(o){o.f=j.name;pages.push(o);ocrUsed=true}}}
  else{const c=await imgToCanvas(j.img);const th=document.createElement("canvas"),s=Math.min(1,500/c.width);th.width=c.width*s;th.height=c.height*s;th.getContext("2d").drawImage(c,0,0,th.width,th.height);if(imgs.length<60)imgs.push(th.toDataURL("image/jpeg",.55));const o=await ocrCanvas(c);if(o){o.f=j.name;pages.push(o);ocrUsed=true}}}
 const groups=[];pages.forEach(pg=>{const g=groups.find(x=>x.f===pg.f);if(g)g.p.push(pg);else groups.push({f:pg.f,p:[pg]})});
 const rows=groups.flatMap(g=>{const res=parseSheet(g.p),u=(res.stmt&&res.stmt.unit)||guessUnit(res.rows),f=u==="mm"?.1:u==="m"?100:u==="dm"?10:1;return res.rows.map(r=>{const tx=[r.type].concat(Object.values(r.extra||{})).join(" ");return{type:String(r.type||"").replace(HOLE,"").trim(),l:+(n0(r.l)*f).toFixed(2),w:+(n0(r.w)*f).toFixed(2),q:Math.max(1,Math.floor(n0(r.q))||1),unit:"m2",pr:"",proc:[],hole:HOLE.test(tx),flag:!!r.flag||ocrUsed}})});
 const sk=sketchInfo(pages);if(sk.client&&!String(ordF.client||"").trim()){ordF.client=sk.client;const c=clients.find(x=>nameKey(x.name)===nameKey(sk.client));ordF.cid=c?c.id:"";if(c)ordF.client=c.name}
 if(sk.iso&&!ordF.dateSet)ordF.date=sk.iso;if(sk.thk&&!String(ordF.gtype||"").trim())ordF.gtype=sk.thk;if(sk.agra&&!ordF.agra){ordF.agra=true;toast(t("agraFound"))}
 if(sk.client||sk.date||sk.thk||sk.agra)ordF.sk={client:sk.client,date:sk.date,thk:sk.thk,agra:sk.agra};
 ordF.items=ordF.items.filter(it=>n0(it.l)>0||n0(it.w)>0).concat(rows);if(!ordF.items.length)ordF.items=[iBlank()];ordF.files=(ordF.files||[]).concat(all.map(f=>f.name)).slice(-80);ordF.imgs=(ordF.imgs||[]).concat(imgs).slice(-60);
 audit("order upload",`${all.length} files / ${total} pages → ${rows.length} rows`);saveDraft();renderOrd();set(t("upDone")(D(rows.length),D(total)));if(!HOST&&!rows.length)toast(t("scanMsg"))}

/* ---------- client account: invoices, received, owner discount, close + rollover ---------- */
const newInv=(A,open)=>({id:uidn(),no:A.invs.reduce((m,x)=>Math.max(m,n0(x.no)),n0(A.lastNo))+1,open:+n0(open).toFixed(2),lines:[],pays:[],disc:0,status:"open",ts:new Date().toISOString(),mo:lym()});
const invMo=v=>v.mo||ymOf(v.ts)||lym();
function acctOf(d){if(!d.acct)d.acct={invs:[]};const A=d.acct;if(!A.invs.length)A.invs.push(newInv(A,0));
 const v=A.invs.find(x=>x.status==="open");if(v&&invMo(v)<lym()){if(!v.lines.length&&!v.pays.length&&!n0(v.disc))v.mo=lym();
  else{const T=invTot(v);v.mo=invMo(v);v.status="closed";v.auto=true;v.closedAt=new Date().toISOString();v.closedBy=t("monthClose");v.carry=T.rem;A.invs.push(newInv(A,T.rem))}}
 return A}
const openInv=A=>A.invs.find(v=>v.status==="open")||(A.invs.push(newInv(A,0)),A.invs[A.invs.length-1]);
function invTot(v){const L2=v.lines.reduce((a,l)=>a+n0(l.amt),0),R=v.pays.reduce((a,p)=>a+n0(p.amt),0),tot=n0(v.open)+L2;return{lines:L2,tot,recv:R,disc:n0(v.disc),rem:+(tot-R-n0(v.disc)).toFixed(2)}}
async function saveClientFile(cid,fn){for(let i=0;i<6;i++){const d=await dbGet(ckey(cid),{sheets:[]});if(!d.sheets)d.sheets=[];acctOf(d);const r=fn(d);if(r===false)return null;if(await store.set(ckey(cid),JSON.stringify(d),true)){await updCidx(cid,d);if(cl.cur===cid)cl.data=d;return d}}conflict();return null}
async function updCidx(cid,d){const c=clients.find(x=>x.id===cid),A=acctOf(d),v=openInv(A),T=invTot(v),m={},mr={},mc={};A.invs.forEach(iv=>{iv.lines.forEach(l=>{const k=String(l.date||l.ts||"").slice(0,7);m[k]=(m[k]||0)+n0(l.amt)});const t2=invTot(iv),k=invMo(iv);mr[k]=t2.rem;mc[k]=(mc[k]||0)+t2.recv});
 const e={name:c?c.name:"",tot:T.tot,recv:T.recv,disc:T.disc,rem:T.rem,inv:v.no,upd:new Date().toISOString(),m,mr,mc};const r=await rmw("cidx",{},o=>{o[cid]=e;return o});if(r)cidx=r}
async function postClientLine(cid,line){let blocked=false;const d=await saveClientFile(cid,d=>{const A=acctOf(d);const where=A.invs.find(v=>v.lines.some(l=>l.ref&&l.ref===line.ref));
  if(where&&where.status==="closed"){blocked=true;return false}const v=where||openInv(A),i=v.lines.findIndex(l=>l.ref&&l.ref===line.ref),L2=Object.assign({id:uidn(),ts:new Date().toISOString(),by:me.username},line);if(i>=0){L2.id=v.lines[i].id;v.lines[i]=L2}else v.lines.push(L2)});
 return !blocked&&!!d}
function acctHTML(){const c=clients.find(x=>x.id===cl.cur),d=cl.data;if(!c||!d)return`<p class="hint">…</p>`;const A=acctOf(d),ym=acctF.ym||lym();if(ym!==lym())return acctPastHTML(c,A,ym);const v=openInv(A),T=invTot(v),cur=esc(core.currency),mg=isMgr();
 const lines=v.lines.map(l=>`<tr><td>${D(l.date||ymd(l.ts))}</td><td>${esc(l.desc)}${l.fac?` <span class="chip">🏭</span>`:""}</td><td class="a">${fmt(l.amt)}</td><td>${esc(l.by)}</td><td class="no-print">${l.kind!=="order"?`<button class="x" data-act="acdel" data-id="${esc(l.id)}">✕</button>`:""}</td></tr>`).join("");
 const pays=v.pays.map(p=>`<tr><td>${dtf(p.ts)}</td><td>${esc(p.note||"")}</td><td class="a">${fmt(p.amt)}</td><td>${esc(p.by)}</td></tr>`).join("");
 const closed=A.invs.filter(x=>x.status==="closed"&&invMo(x)===ym).slice().reverse().map(x=>{const t2=invTot(x),op=acctF.view===x.no;return`<tr class="${op?"opn":""}"><td>${D(x.no)}</td><td>${dtf(x.closedAt)}</td><td>${esc(x.closedBy)}</td><td class="a">${fmt(t2.tot)}</td><td class="a">${fmt(t2.recv)}</td><td class="a">${fmt(t2.disc)}</td><td class="a">${fmt(t2.rem)}</td>
  <td class="no-print acts"><button class="ghost sm2" data-act="acview" data-no="${x.no}" aria-expanded="${op}">👁 ${t(op?"hideB":"viewB")}</button><button class="ghost sm2" data-act="acprintn" data-no="${x.no}">🖨 ${t("print")}</button><button class="ghost sm2" data-act="acpdfn" data-no="${x.no}">📄 PDF</button></td></tr>${op?`<tr class="invd"><td colspan="8">${invDetailHTML(x)}</td></tr>`:""}`}).join("");
 return`<div class="card"><div class="hh"><h2>💼 ${t("acctT")} — ${esc(c.name)} · ${t("invNo")} ${D(v.no)} · ${ymLbl(ym)}</h2><div class="hb no-print">${ymPick("acct",ym,A.invs.map(x=>invMo(x)).concat(A.invs.flatMap(v=>v.lines.map(l=>ymOf(l.date||l.ts)))))}<button class="ghost" data-act="acprint">🖨 ${t("print")}</button><button class="ghost" data-act="acarch">📁 ${t("archB")}</button></div></div>
 ${n0(v.open)?`<p class="hint">${t("invRoll")(fmt(v.open))}</p>`:""}
 <div class="gridw"><table class="grid"><thead><tr><th>${t("oDate")}</th><th>${t("lineD")}</th><th>${t("value")}</th><th>${t("byT")}</th><th class="no-print"></th></tr></thead><tbody>${n0(v.open)?`<tr class="ob"><td></td><td>${t("openBal")}</td><td class="a">${fmt(v.open)}</td><td></td><td class="no-print"></td></tr>`:""}${lines||`<tr><td colspan="5" class="empty">${t("noData")}</td></tr>`}</tbody></table></div>
 <div class="stats acst"><div class="st"><b>${fmt(T.tot)}</b><span>${t("totAcc")}</span></div><div class="st g"><b>${fmt(T.recv)}</b><span>${t("recv")}</span></div><div class="st"><b>${fmt(T.disc)}</b><span>${t("ownDisc")}</span></div><div class="st w"><b>${fmt(T.rem)} <small>${cur}</small></b><span>${t("remain")}</span></div></div>
 <div class="af2 no-print"><input type="text" inputmode="decimal" id="payAmt" placeholder="${t("addPay")}"><select id="payM" aria-label="${t("payMethod")}">${PMETH.map(m=>`<option value="${m}">${t("pm_"+m)}</option>`).join("")}</select><button class="ghost add" data-act="acpay">+ ${t("recv")}</button>
  <label class="lbl inl">${t("ownDisc")}<input type="text" inputmode="decimal" id="discAmt" value="${T.disc||""}"></label><button class="ghost" data-act="acdisc">✓</button><button class="big sm" data-act="acclose">🔒 ${t("invClose")}</button></div>
 ${pays?`<h4>${t("recv")}</h4><table class="grid"><tbody>${pays}</tbody></table>`:""}</div>
 <div class="card no-print"><h2>${t("manT")}</h2><div class="subtabs"><button class="${acctF.kind==="dims"?"on":""}" data-act="ackind" data-v="dims">📐 ${t("manDims")}</button><button class="${acctF.kind==="ext"?"on":""}" data-act="ackind" data-v="ext">💵 ${t("manExt")}</button></div>
 ${acctF.kind==="dims"?`<div class="af2"><input type="text" id="mn_type" list="gtList4" placeholder="${t("type")}"><input type="text" inputmode="decimal" id="mn_l" placeholder="${t("len")}"><input type="text" inputmode="decimal" id="mn_w" placeholder="${t("wid")}"><input type="text" inputmode="decimal" id="mn_q" value="1" placeholder="${t("qty")}"><input type="text" inputmode="decimal" id="mn_p" placeholder="${t("prCol")} / ${t("uM2")}"><label class="lbl chkl"><input type="checkbox" id="mn_fac"> ${t("linkFac")}</label><button class="ghost add" data-act="acman">+ ${t("addLine")}</button></div><datalist id="gtList4">${invTypes().map(x=>`<option value="${esc(x.type)}">`).join("")}</datalist>`
 :`<div class="af2"><input type="text" id="mn_desc" class="grow" placeholder="${t("lineD")}"><input type="text" inputmode="decimal" id="mn_amt" placeholder="${t("amount")}"><button class="ghost add" data-act="acman">+ ${t("addLine")}</button></div>`}</div>
 ${closed?`<div class="card"><h2>🔒 ${t("closedInv")}</h2><div class="gridw"><table class="grid"><thead><tr><th>${t("invNo")}</th><th>${t("closedAt")}</th><th>${t("closedBy")}</th><th>${t("totAcc")}</th><th>${t("recv")}</th><th>${t("ownDisc")}</th><th>${t("remain")}</th><th class="no-print"></th></tr></thead><tbody>${closed}</tbody></table></div></div>`:""}`}
function invDetailHTML(v){const T=invTot(v),cur=esc(core.currency);
 return`<div class="invbox"><h4>${t("invNo")} ${D(v.no)} · ${ymLbl(invMo(v))}${v.status==="closed"?` · 🔒 ${esc(v.closedBy||"")} ${dtf(v.closedAt)}`:""}</h4>
 <table class="grid"><thead><tr><th>${t("oDate")}</th><th>${t("lineD")}</th><th>${t("value")}</th><th>${t("byT")}</th></tr></thead><tbody>${n0(v.open)?`<tr class="ob"><td></td><td>${t("openBal")}</td><td class="a">${fmt(v.open)}</td><td></td></tr>`:""}${v.lines.map(l=>`<tr><td>${D(l.date||ymd(l.ts))}</td><td>${esc(l.desc)}</td><td class="a">${fmt(l.amt)}</td><td>${esc(l.by)}</td></tr>`).join("")||`<tr><td colspan="4" class="empty">${t("noData")}</td></tr>`}</tbody></table>
 <h4>${t("recv")}</h4><table class="grid"><tbody>${v.pays.map(p=>`<tr><td>${dtf(p.ts)}</td><td>${esc(p.note||"")}</td><td class="a">${fmt(p.amt)}</td><td>${esc(p.by)}</td></tr>`).join("")||`<tr><td class="empty">${t("noData")}</td></tr>`}</tbody></table>
 <div class="stats acst"><div class="st"><b>${fmt(T.tot)}</b><span>${t("totAcc")}</span></div><div class="st g"><b>${fmt(T.recv)}</b><span>${t("recv")}</span></div><div class="st"><b>${fmt(T.disc)}</b><span>${t("ownDisc")}</span></div><div class="st w"><b>${fmt(T.rem)} <small>${cur}</small></b><span>${t("remain")}</span></div></div></div>`}
async function acPay(){const a=n0($("#payAmt").value),method=$("#payM").value||"cash",note=t("pm_"+method);if(!(a>0))return;const cid=cl.cur,c=clients.find(x=>x.id===cid);
 const d=await saveClientFile(cid,d=>{openInv(acctOf(d)).pays.push({id:uidn(),ts:new Date().toISOString(),amt:a,method,note,by:me.username})});if(!d)return;
 rmw("colls",[],x=>{x.push({ts:new Date().toISOString(),cid,client:c?c.name:"",amt:a,method,note,by:me.username});return x});audit("pay add",`${c?c.name:cid}: ${fmt(a)} — ${note}`);renderClBody()}
async function acDisc(){const a=Math.max(0,n0($("#discAmt").value)),cid=cl.cur,c=clients.find(x=>x.id===cid);const d=await saveClientFile(cid,d=>{openInv(acctOf(d)).disc=a});if(d){audit("disc set",`${c?c.name:cid}: ${fmt(a)}`);renderClBody()}}
async function acClose(){const cid=cl.cur,c=clients.find(x=>x.id===cid),d0=cl.data;if(!d0)return;const v0=openInv(acctOf(d0)),T0=invTot(v0);
 if(!(await askConfirm(t("invCloseQ")(fmt(T0.rem)),t("invClose"))))return;let T=null,no=0;
 const d=await saveClientFile(cid,d=>{const A=acctOf(d),v=openInv(A);T=invTot(v);no=v.no;v.status="closed";v.closedAt=new Date().toISOString();v.closedBy=me.username;v.carry=T.rem;
  A.invs.push(newInv(A,T.rem))});
 if(!d)return;audit("invoice close",`${c?c.name:cid} #${no}: ${t("totAcc")} ${fmt(T.tot)} / ${t("recv")} ${fmt(T.recv)} / ${t("ownDisc")} ${fmt(T.disc)} / ${t("remain")} ${fmt(T.rem)}`);toast(t("invClosed"));
 sord.forEach(o=>{if(o.cid===cid)o.locked=true});archiveInvoice(cid,no,true);renderClBody()}
async function acMan(){const cid=cl.cur,c=clients.find(x=>x.id===cid);let line;
 if(acctF.kind==="dims"){const ty=$("#mn_type").value.trim(),l=n0($("#mn_l").value),w=n0($("#mn_w").value),q=Math.max(1,Math.floor(n0($("#mn_q").value))||1),p=n0($("#mn_p").value),fac=$("#mn_fac").checked;if(!(l>0&&w>0))return;
  const area=l*w/1e4*q;line={kind:"dims",date:ymd(),desc:`${ty} ${D(l)}×${D(w)} ×${D(q)} = ${fmt(area)} ${t("uM2")}`,amt:+(area*p).toFixed(2),fac,ref:"m"+uidn()};
  if(fac){const row={id:uidn(),oid:line.ref,kind:"glass",type:ty,pcs:q,m:+area.toFixed(4),agra:false,date:ymd(),name:c?c.name:"",by:me.username,ts:new Date().toISOString(),src:"manual"};const r=await rmw("facacc",[],a=>a.concat([row]));if(r)facacc=r;audit("factory manual",`${row.name} ${ty} ${fmt(area)} m²`)}}
 else{const desc=$("#mn_desc").value.trim(),a=n0($("#mn_amt").value);if(!desc||!a)return;line={kind:"ext",date:ymd(),desc,amt:a,ref:"x"+uidn()}}
 if(await postClientLine(cid,line)){audit("manual line",`${c?c.name:cid}: ${line.desc} = ${fmt(line.amt)}`);renderClBody()}}
async function acDel(id){const cid=cl.cur;let L2=null;const v0=cl.data&&openInv(acctOf(cl.data)),l0=v0&&v0.lines.find(l=>l.id===id);if(!l0||!(await askConfirm(t("delQ")(l0.desc),t("del"))))return;const d=await saveClientFile(cid,d=>{const v=openInv(acctOf(d)),i=v.lines.findIndex(l=>l.id===id&&l.kind!=="order");if(i<0)return false;L2=v.lines.splice(i,1)[0]});
 if(d&&L2){if(L2.fac){const r=await rmw("facacc",[],a=>a.filter(x=>x.oid!==L2.ref));if(r)facacc=r}audit("manual line delete",L2.desc);renderClBody()}}
function acctPastHTML(c,A,ym){const cur=esc(core.currency),list=A.invs.filter(x=>invMo(x)===ym);
 const head=`<div class="card"><div class="hh"><h2>💼 ${t("acctT")} — ${esc(c.name)} · ${ymLbl(ym)}</h2><div class="hb no-print">${ymPick("acct",ym,A.invs.map(x=>invMo(x)).concat(A.invs.flatMap(v=>v.lines.map(l=>ymOf(l.date||l.ts)))))}</div></div>${list.length?"":`<p class="hint">${t("noMonth")}</p>`}</div>`;
 return head+list.map(v=>{const T=invTot(v);return`<div class="card"><div class="hh"><h2>${v.status==="closed"?"🔒":"📂"} ${t("invNo")} ${D(v.no)}${v.status==="closed"?` · ${esc(v.closedBy||"")} ${dtf(v.closedAt)}`:""}</h2><div class="hb no-print"><button class="ghost" data-act="acprintn" data-no="${v.no}">🖨 ${t("print")}</button></div></div>
 <div class="gridw"><table class="grid"><thead><tr><th>${t("oDate")}</th><th>${t("lineD")}</th><th>${t("value")}</th><th>${t("byT")}</th></tr></thead><tbody>${n0(v.open)?`<tr class="ob"><td></td><td>${t("openBal")}</td><td class="a">${fmt(v.open)}</td><td></td></tr>`:""}${v.lines.map(l=>`<tr><td>${D(l.date||ymd(l.ts))}</td><td>${esc(l.desc)}</td><td class="a">${fmt(l.amt)}</td><td>${esc(l.by)}</td></tr>`).join("")}</tbody></table></div>
 <div class="stats acst"><div class="st"><b>${fmt(T.tot)}</b><span>${t("totAcc")}</span></div><div class="st g"><b>${fmt(T.recv)}</b><span>${t("recv")}</span></div><div class="st"><b>${fmt(T.disc)}</b><span>${t("ownDisc")}</span></div><div class="st w"><b>${fmt(T.rem)} <small>${cur}</small></b><span>${t("remain")}${v.status==="closed"?" — "+t("carried"):""}</span></div></div></div>`}).join("")}
function acctDoc(cid,invNo){const c=clients.find(x=>x.id===cid),d=cl.data;if(!c||!d)return null;const A=acctOf(d),v=(invNo&&A.invs.find(x=>x.no===invNo))||openInv(A),T=invTot(v),cur=esc(core.currency);
 const R=[];if(n0(v.open))R.push(["",t("openBal"),fmt(v.open)]);v.lines.forEach(l=>R.push([D(l.date||ymd(l.ts)),esc(l.desc),fmt(l.amt)]));
 return{title:`${t("acctT")} — ${c.name} · ${t("invNo")} ${D(v.no)}${v.status==="closed"?" 🔒 "+dtf(v.closedAt)+" · "+esc(v.closedBy):""}`,cols:3,html:ptable([t("oDate"),t("lineD"),t("value")],R,
  `<tr><td colspan="2">${t("totAcc")}</td><td>${fmt(T.tot)} ${cur}</td></tr><tr><td colspan="2">${t("recv")}</td><td>${fmt(T.recv)}</td></tr><tr><td colspan="2">${t("ownDisc")}</td><td>${fmt(T.disc)}</td></tr><tr><td colspan="2">${t("remain")}</td><td>${fmt(T.rem)} ${cur}</td></tr>`)+(v.pays.length?`<h3 class="pth">${t("recv")}</h3>`+ptable([t("atT"),t("note"),t("value")],v.pays.map(p=>[dtf(p.ts),esc(p.note||""),fmt(p.amt)])):"")}}
async function acPdf(no){const d=acctDoc(cl.cur,no);if(!d)return;$("#printArea").innerHTML=phead(d.title)+d.html;document.body.classList.add("pa");$("#pgcss").textContent="@page{size:A4 portrait;margin:0}";await imgsReady();audit("invoice pdf",d.title);
 if(window.chrome&&window.chrome.webview){window.chrome.webview.postMessage("pdf|portrait|inv|"+(core.pdfDir||""));setTimeout(endDoc,30000)}else{toast(t("pdfBrowser"));window.print();endDoc()}}
async function acPrint(no){const d=acctDoc(cl.cur,no);if(!d)return;$("#printArea").innerHTML=phead(d.title)+d.html;document.body.classList.add("pa");$("#pgcss").textContent="@page{size:A4 portrait;margin:0}";await imgsReady();window.print();endDoc()}
async function archiveInvoice(cid,no,silent){const d=acctDoc(cid,no),c=clients.find(x=>x.id===cid);if(!d||!c)return;if(!(window.chrome&&window.chrome.webview)){if(!silent)toast(t("archDesk"));return}
 $("#printArea").innerHTML=phead(d.title)+d.html;document.body.classList.add("pa");$("#pgcss").textContent="@page{size:A4 portrait;margin:0}";
 await imgsReady();const f=`${t("invNo")}-${no||"current"}-${ymd()}`.replace(/[\\/:*?"<>|]/g,"-");window.chrome.webview.postMessage(`pdfsave|${(core.archiveDir||"").replace(/\|/g,"")}|${c.name.replace(/\|/g," ")}|${f}`);setTimeout(endDoc,30000)}
const _renderCl=renderCl;renderCl=function(){_renderCl();const s=$("#pageView .subtabs");if(s)s.insertAdjacentHTML("beforeend",`<button class="${cl.sub==="acct"?"on":""}" data-act="clsub" data-v="acct">💼 ${t("acctT")}</button>`);
};
const _renderClBody=renderClBody;renderClBody=function(){if(cl.sub!=="acct")return _renderClBody();if(cl.cur&&cl.data&&cl.data.acct){const v=cl.data.acct.invs.find(x=>x.status==="open");if(v&&invMo(v)<lym()&&(v.lines.length||v.pays.length)){const cid=cl.cur;saveClientFile(cid,()=>{}).then(()=>{if(cl.cur===cid&&cl.sub==="acct")renderClBody()});return}}const b=$("#clBody");if(!b)return;const q=norm(cl.q||""),list=clients.filter(c=>!q||norm(c.name).includes(q));
 b.innerHTML=`<div class="card"><div class="chips2">${list.map(c=>`<button class="chp${cl.cur===c.id?" on":""}" data-act="clselect" data-id="${esc(c.id)}">${esc(c.name)}</button>`).join("")||`<span class="hint">${t("noClients")}</span>`}</div></div>${cl.cur?acctHTML():""}`};

/* ---------- password re-lock for Factory + Receivables ---------- */
const LOCKED=["fac","rcv"];
function lockHTML(){return`<div class="card lockc"><h2>🔒 ${t("facLockT")}</h2><p>${t("facLockM")}</p><div class="tb"><input type="password" id="ulpw" autocomplete="off" placeholder="${t("pass")}"><button class="big sm" data-act="unlock">${t("unlock")}</button></div><div id="ulerr" role="alert"></div></div>`}
let ulFail=0,ulUntil=0;async function doUnlock(){const p=$("#ulpw").value;if(!p||!meCred)return;if(Date.now()<ulUntil){$("#ulerr").textContent=t("locked")(Math.ceil((ulUntil-Date.now())/1000));return}
 const h=await pbk(p,meCred.salt);if(!ceq(h,meCred.hash)){ulFail++;if(ulFail>=5){ulUntil=Date.now()+30000;ulFail=0}$("#ulerr").textContent=t("badLogin");$("#ulpw").value="";audit("unlock fail",mode);return}
 ulFail=0;unlocked[mode]=true;audit("unlock",mode);renderPage()}
const _renderPage=renderPage;renderPage=function(){if(!me)return;if(LOCKED.includes(mode)&&!unlocked[mode]){$("#pageView").innerHTML=lockHTML();const p=$("#ulpw");if(p)setTimeout(()=>p.focus(),0);return}
 const f={ord:renderOrd,frc:renderFrc,rcv:renderRcv,ntf:renderNtf,lbl:renderLbl,fac:renderFac2}[mode];if(f)return f();_rp0()};const _rp0=_renderPage;

/* ---------- Factory account (locked, no print/PDF) ---------- */
async function loadFacAll(){facacc=await dbGet("facacc",[]);facpr=await dbGet("facpr",{});facpay=await dbGet("facpay",[]);await loadPrices2();await freezeFacPrices();cidx=await dbGet("cidx",{})}
function facMp(r){const p=facpr[r.id];return p&&p.mp!==undefined?n0(p.mp):facDefMp(r)}
function renderFac2(){const v=$("#pageView");v.innerHTML=`<div class="card"><p class="hint">…</p></div>`;loadFacAll().then(()=>{if(mode==="fac"&&unlocked.fac)drawFac()})}
let facSub="acc";
const gkey=s=>norm(DIG(String(s||""))).replace(/(\d)\s*(?:مم|ملم|مللي|ملي|ميلي|mm|م\.م)(?![\p{L}])/giu,"$1 مللي").replace(/\s+/g," ").trim();
const is10=s=>/(^|[^\d.])10 مللي/.test(gkey(s));
function facFiltered(){const q=norm(facF.n),ft=gkey(facF.t),ym=facF.ym||lym();return facacc.filter(r=>ymOf(r.date)===ym&&dayOk("fac",r.date)&&(!q||norm(r.name).includes(q))&&(!ft||gkey(facTypeName(r)).includes(ft))&&(!facF.ag||r.agra)).slice().sort((a,b)=>String(a.date).localeCompare(String(b.date))||facSk(a)-facSk(b)).sort((a,b)=>(b.pin?1:0)-(a.pin?1:0))}
function facGroups(rows){const g=[],by={};rows.forEach(r=>{const k=r.oid&&r.src!=="manual"?r.oid:r.id;if(!by[k]){by[k]={k,rows:[]};g.push(by[k])}by[k].rows.push(r)});
 g.forEach(x=>{x.rows.sort((a,b)=>(a.kind==="glass"?0:1)-(b.kind==="glass"?0:1))});return g}
function facMonth(ym){const before=r=>ymOf(r.date)<ym,inM=r=>ymOf(r.date)===ym;const carry=facacc.filter(before).reduce((a,r)=>a+facTot(r),0)-facpay.filter(before).reduce((a,p)=>a+n0(p.amt),0);
 const tot=facacc.filter(inM).reduce((a,r)=>a+facTot(r),0),paid=facpay.filter(inM).reduce((a,p)=>a+n0(p.amt),0);return{carry,tot,paid,rem:carry+tot-paid}}
function facDash(mRows){const gl=mRows.filter(r=>r.kind==="glass"),sum=f=>gl.filter(f).reduce((a,r)=>a+facM(r),0),by={};
 gl.forEach(r=>{const k=gkey(r.type);if(!k)return;(by[k]=by[k]||{name:r.type,m:0}).m+=facM(r)});const n10=Object.values(by).filter(x=>is10(x.name)).length,big=Object.values(by).filter(x=>x.m>10&&!(n10<2&&is10(x.name))).sort((a,b)=>b.m-a.m);
 const card=(label,m,act,v,on)=>`<button class="st tcard${on?" on":""}" data-act="${act}" data-v="${esc(v)}"><b>${fmt(m)} <small>${t("uM2")}</small></b><span>${esc(label)}</span></button>`;
 return`<div class="stats tdash">${card(t("agraM"),sum(r=>r.agra),"facag","",facF.ag)}${card(t("tenM"),sum(r=>is10(r.type)),"facft","10 مم",gkey(facF.t)==="10 مللي")}${big.map(x=>card(x.name,x.m,"facft",x.name,facF.t&&gkey(facF.t)===gkey(x.name))).join("")}</div><p class="hint">${t("dashHint")}</p>`}
function facDoc(){const rows=facFiltered(),C=t("facCol"),cur=esc(core.currency),gl=rows.filter(r=>r.kind==="glass"),ym=facF.ym||lym(),M=facMonth(ym);
 const f=[ymLbl(ym)+(YD.fac?" — "+D(YD.fac):""),facF.n&&`${t("fFilterN")}: ${facF.n}`,facF.t&&`${t("type")}: ${facF.t}`,facF.ag&&t("agra")].filter(Boolean).join(" · ");const R2=[];
 facGroups(rows).forEach(g=>g.rows.forEach((r,i)=>R2.push([i?"":D(r.date),i?"":esc(r.name),(i?"↳ ":"")+esc(facTypeName(r)||"—")+(r.agra?` (${t("agra")})`:""),r.kind==="adj"?"":D(facPcs(r)),r.kind==="wjo"||r.kind==="adj"?"—":fmt(facM(r)),r.kind==="adj"?"":fmt(facMp(r)),fmt(facTot(r))])));
 return{title:`${t("facAcc")} — ${f}`,html:ptable([C.d,C.n,C.t,C.p,C.m,C.mp,C.tot],R2,
  `<tr><td colspan="3">${t("total")} (${t("sGlass")})</td><td>${D(gl.reduce((a,r)=>a+facPcs(r),0))}</td><td>${fmt(gl.reduce((a,r)=>a+facM(r),0))}</td><td></td><td>${fmt(rows.reduce((a,r)=>a+facTot(r),0))} ${cur}</td></tr>
   <tr><td colspan="6">${t("carryIn")}</td><td>${fmt(M.carry)}</td></tr><tr><td colspan="6">${t("kPaidM")}</td><td>${fmt(M.paid)}</td></tr><tr><td colspan="6">${t("kRem")}</td><td>${fmt(M.rem)} ${cur}</td></tr>`)}}
async function imgsReady(){const im=[...document.querySelectorAll("#printArea img,#printHead img")];await Promise.all(im.map(i=>i.complete&&i.naturalWidth?Promise.resolve():(i.decode?i.decode().catch(()=>{}):new Promise(r=>{i.onload=i.onerror=r}))))}
async function facOut(pdf){const d=facDoc();$("#printArea").innerHTML=phead(d.title)+d.html;document.body.classList.add("pa");$("#pgcss").textContent="@page{size:A4 portrait;margin:0}";await imgsReady();audit(pdf?"factory pdf":"factory print",d.title);
 if(pdf&&window.chrome&&window.chrome.webview){window.chrome.webview.postMessage("pdf|portrait|fac|"+(core.pdfDir||""));setTimeout(endDoc,30000)}else{if(pdf)toast(t("pdfBrowser"));window.print();endDoc()}}
function drawFac(){if(facSub==="pr")return drawFacPrices();const v=$("#pageView"),pm=!!me,ym=facF.ym||lym();const types=[...new Set(facacc.map(facTypeName))].sort();
 const rows=facFiltered(),mRows=facacc.filter(r=>ymOf(r.date)===ym),M=facMonth(ym),kM=mRows.filter(r=>r.kind==="glass").reduce((a,r)=>a+facM(r),0),ed=!!facF.edit,sales=Object.values(cidx).reduce((a,c)=>a+n0((c.m||{})[ym]),0);
 const C=t("facCol"),cur=esc(core.currency),gl=rows.filter(r=>r.kind==="glass"),sum=gl.reduce((a,r)=>a+facM(r),0),sumP=gl.reduce((a,r)=>a+facPcs(r),0),sumT=rows.reduce((a,r)=>a+facTot(r),0),years=[...new Set(facacc.map(r=>ymOf(r.date)).concat(facpay.map(p=>ymOf(p.date||lymd(p.ts)))))];
 const pays=facpay.filter(p=>ymOf(p.date)===ym&&dayOk("fac",p.date));
 v.innerHTML=`${facTabs()}<div class="card"><div class="hh"><h2>🏭 ${t("facT")} — ${ymLbl(ym)}</h2><div class="hb">${ymPick("fac",ym,years)}<button class="${ed?"big sm":"ghost"} edtg" data-act="facedit" aria-pressed="${ed}">✏️ ${t(ed?"editOn":"editB")}</button><button class="ghost" data-act="facprint">🖨 ${t("print")}</button><button class="ghost" data-act="facpdf">📄 ${t("pdfExp")}</button></div></div>
 <div class="stats kpi5"><div class="st"><b>${fmt(kM)} <small>${t("uM2")}</small></b><span>${t("kMm")}</span></div><div class="st"><b>${fmt(M.carry)} <small>${cur}</small></b><span>${t("carryIn")}</span></div><div class="st g"><b>${fmt(M.paid)} <small>${cur}</small></b><span>${t("kPaidM")}</span></div><div class="st w"><b>${fmt(M.rem)} <small>${cur}</small></b><span>${t("kRem")}</span></div></div>
 ${facDash(mRows)}</div>
 <div class="card"><div class="tb"><input type="search" id="ffn" class="grow" placeholder="${t("fFilterN")}" value="${esc(facF.n)}"><select id="fft"><option value="">${t("fFilterT")}</option>${facF.t&&!types.includes(facF.t)?`<option selected>${esc(facF.t)}</option>`:""}${types.map(x=>`<option${facF.t===x?" selected":""}>${esc(x)}</option>`).join("")}</select>${facF.ag?`<button class="chp on" data-act="facag">${t("agra")} ✕</button>`:""}</div>
 ${ed?`<div class="alert orange">✏️ ${t("editHint")}</div>`:""}
 <div class="gridw"><table class="grid fstm${ed?" editing":""}"><thead><tr><th>${C.d}</th><th>${C.n}</th><th>${C.t}</th><th>${C.p}</th><th>${C.m}</th><th>${C.mp}</th><th>${C.tot}</th>${ed?"<th></th>":""}</tr></thead><tbody>${facGroups(rows).map(g=>g.rows.map((r,i)=>{const o=fo(r),adj=r.kind==="adj",ov=k=>o[k]!==undefined&&o[k]!=="";
  const inp=(f,v,cls)=>`<input type="text" inputmode="decimal" class="fe${cls?" "+cls:""}" data-fe="${esc(r.id)}" data-f="${f}" value="${v}">`;
  return`<tr class="${i?"subr":"parr"}${adj?" adjr":""}"><td>${i?"":D(r.date)}</td><td>${i?"":esc(r.name)+(r.src==="manual"?" ✍":"")}</td><td>${i?"↳ ":""}${esc(facTypeName(r)||"—")}${r.agra?` <span class="chip">${t("agra")}</span>`:""}</td>
  <td class="a">${adj?"":ed?inp("pcs",facPcs(r),ov("pcs")?"ovr":""):D(facPcs(r))}</td><td class="a">${adj||r.kind==="wjo"?"—":ed?inp("m",+facM(r).toFixed(3),ov("m")?"ovr":""):fmt(facM(r))}</td>
  <td class="a">${adj?"":ed?inp("mp",+facMp(r).toFixed(2))+(r.kind==="wjo"?` <small>/ ${t("perOpen")}</small>`:""):fmt(facMp(r))+(r.kind==="wjo"?` <small>/ ${t("perOpen")}</small>`:"")}</td>
  <td class="a ft">${ed?inp(adj?"amt":"tot",+facTot(r).toFixed(2),ov("tot")||adj?"ovr":""):fmt(facTot(r))}</td>${ed?`<td>${adj?`<button class="x" data-act="facadjdel" data-id="${esc(r.id)}">✕</button>`:ov("tot")||ov("m")||ov("pcs")?`<button class="ghost sm2" data-act="facreset" data-id="${esc(r.id)}" title="${t("autoCalc")}">↺</button>`:""}</td>`:""}</tr>`}).join("")).join("")||`<tr><td colspan="${ed?8:7}" class="empty">${t("noData")}</td></tr>`}</tbody>
 <tfoot><tr><td colspan="3">${t("total")} (${t("sGlass")})</td><td>${D(sumP)}</td><td>${fmt(sum)} ${t("uM2")}</td><td></td><td>${fmt(sumT)} ${cur}</td>${ed?"<td></td>":""}</tr></tfoot></table></div>
 ${ed?`<div class="af2 adjf"><b>${t("adjAdd")}</b><input type="date" id="adjD" value="${ym===lym()?lymd():ym+"-01"}"><input type="text" id="adjN" class="grow" placeholder="${t("lineD")}"><input type="text" inputmode="decimal" id="adjA" placeholder="${t("amount")} (+ / −)"><button class="ghost add" data-act="facadj">+ ${t("addLine")}</button></div>`:""}</div>
 <div class="card"><h2>${t("facPay")} — ${ymLbl(ym)}</h2>${pm?`<div class="af2"><input type="date" id="fpd" value="${ym===lym()?lymd():ym+"-01"}"><input type="text" inputmode="decimal" id="fpa" placeholder="${t("amount")}"><input type="text" id="fpn" placeholder="${t("note")}"><button class="ghost add" data-act="facpay">+ ${t("facPay")}</button></div>`:""}
 <table class="grid"><tbody>${pays.slice().reverse().map(p=>`<tr><td>${D(p.date)}</td><td class="a">${fmt(p.amt)}</td><td>${esc(p.note||"")}</td><td>${esc(p.by)}</td></tr>`).join("")||`<tr><td class="empty">${t("noData")}</td></tr>`}</tbody></table></div>
 ${fac.length?`<details class="card"><summary>${t("facRef")} (${D(fac.length)})</summary><table class="grid"><tbody>${fac.slice().reverse().map(f=>`<tr><td>${dt(f.uts||f.ts)}</td><td>${esc(f.ref)}</td><td>${esc(f.note)}</td><td>${esc(f.by)}</td></tr>`).join("")}</tbody></table></details>`:""}`}
const facTabs=()=>`<div class="subtabs"><button class="${facSub==="acc"?"on":""}" data-act="facsub" data-v="acc">🏭 ${t("facAcc")}</button><button class="${facSub==="pr"?"on":""}" data-act="facsub" data-v="pr">💲 ${t("facPr")}</button></div>`;
function drawFacPrices(){const v=$("#pageView");if(!prf)prfInit();
 v.innerHTML=`${facTabs()}<div class="card"><h2>💲 ${t("facPr")}</h2><p class="hint">${t("facPrHint")}</p>${prTable(prf.g,"fg",[["k",t("type")],["v",`${t("fpT")} / ${t("uM2")}`],["a",t("pAgra")]])}</div>
 <div class="card"><h2>${t("pWj")}</h2><div class="af2 pnav"><label class="lbl">${t("pWjM")}<input type="text" inputmode="decimal" data-pg="fwm" value="${fprice.wjm||""}"></label><label class="lbl">${t("pWjO")}<input type="text" inputmode="decimal" data-pg="fwo" value="${fprice.wjo||""}"></label></div>
 <div class="tb"><button class="big sm" data-act="facprsave">💾 ${t("save")}</button></div></div>${ptList()}<p class="hint">⏎ ${t("enterNav")}</p>`}
async function facPrSave(){if(prf){const def=prf.g.find(r=>r.k==="*");fprice.glassDef=def?n0(def.v):0;fprice.agraDef=def?n0(def.a):0;const rest=prf.g.filter(r=>r.k!=="*");fprice.glass=toMap(rest,"v");fprice.agra=toMap(rest,"a")}await rmw("fprice",{},()=>fprice);prfInit();let n=0;
 const r=await rmw("facpr",{},o=>{n=0;facacc.forEach(x=>{const c=o[x.id];if(!c||(c.auto&&!n0(c.mp))){const mp=+facDefMp(x).toFixed(4);if(mp){o[x.id]={mp,auto:true};n++}}});return n?o:undefined});if(r)facpr=r;
 audit("factory prices update",`glass ${JSON.stringify(fprice.glass).slice(0,120)} / filled ${n}`);toast(t("facPrSaved")(D(n)))}
async function facPayAdd(){if(!me)return;const a=n0($("#fpa").value);if(!(a>0)){toast(t("amtBad"));return}const p={id:uidn(),date:$("#fpd").value||ymd(),amt:a,note:$("#fpn").value.trim(),by:me.username,ts:new Date().toISOString()};const r=await rmw("facpay",[],x=>x.concat([p]));if(r)facpay=r;audit("factory payment",`${fmt(a)} ${p.note}`);drawFac()}
async function facFeEdit(el){if(!me||!facF.edit)return;const id=el.dataset.fe,f=el.dataset.f,raw=el.value.trim(),row=facacc.find(x=>x.id===id);if(!row)return;
 if(f==="amt"){const v=n0(raw);const r=await rmw("facacc",[],a=>{const x=a.find(y=>y.id===id);if(!x)return undefined;x.amt=v;x.uby=me.username;x.uts=new Date().toISOString();return a});if(r)facacc=r}
 else{const r=await rmw("facpr",{},o=>{const c=o[id]||{mp:+facDefMp(row).toFixed(4)};if(raw===""&&f!=="mp")delete c[f];else c[f]=n0(raw);c.by=me.username;c.ts=new Date().toISOString();o[id]=c;return o});if(r)facpr=r}
 audit("factory edit",`${row.name} · ${facTypeName(row)} · ${f}: ${el.dataset.old||"∅"} → ${raw||"auto"}`);drawFac()}
async function facAdjAdd(){if(!facF.edit)return;const a=n0($("#adjA").value),nm=$("#adjN").value.trim();if(!a||!nm){toast(t("amtDescBad"));return}
 const row={id:uidn(),oid:"",kind:"adj",type:t("adjT"),pcs:0,m:0,amt:a,date:$("#adjD").value||lymd(),name:nm,by:me.username,ts:new Date().toISOString(),src:"manual"};const r=await rmw("facacc",[],x=>x.concat([row]));if(r)facacc=r;audit("factory adjustment",`${nm}: ${fmt(a)}`);drawFac()}
async function facAdjDel(id){const row=facacc.find(x=>x.id===id&&x.kind==="adj");if(!row||!(await askConfirm(t("delQ")(row.name),t("del"))))return;const r=await rmw("facacc",[],x=>x.filter(y=>y.id!==id));if(r)facacc=r;audit("factory adjustment delete",row.name);drawFac()}
async function facReset(id){const r=await rmw("facpr",{},o=>{const c=o[id];if(!c)return undefined;delete c.tot;delete c.m;delete c.pcs;return o});if(r)facpr=r;audit("factory edit","reset "+id);drawFac()}
async function facMpEdit(el){if(!me)return;const id=el.dataset.fp,v=n0(el.value);const r=await rmw("facpr",{},o=>{o[id]={mp:v,by:me.username,ts:new Date().toISOString()};return o});if(r)facpr=r;const row=facacc.find(x=>x.id===id);const c=el.closest("tr").querySelector(".ft");if(c&&row)c.textContent=fmt(facTot(row))}
printNow=async function(kind){if(mode==="fac")return facOut(false);kind=typeof kind==="string"?kind:defKind();prepDoc(kind);await imgsReady();window.print();endDoc()};
exportPDF=async function(kind){if(mode==="fac")return facOut(true);kind=typeof kind==="string"?kind:defKind();const o=prepDoc(kind);await imgsReady();if(window.chrome&&window.chrome.webview){window.chrome.webview.postMessage("pdf|"+o+"|"+kind+"|"+(core.pdfDir||""));setTimeout(endDoc,30000)}else{toast(t("pdfBrowser"));window.print();endDoc()}};

/* ---------- Factory receiving & tracking ---------- */
function recvMap(r){const m={};(r.batches||[]).forEach(b=>b.pieces.forEach(p=>m[p]=b.ts));(r.cur||[]).forEach(p=>m[p]=m[p]||(r.curTs||{})[p]||new Date().toISOString());return m}
const recvCount=o=>{const r=frecv[o.id];return r?Object.keys(recvMap(r)).filter(k=>+k<=ordPieces(o)).length:0};
async function recvMark(o,seqs){const dup=[];const r=await rmw("frecv",{},x=>{const e=x[o.id]||{batches:[],cur:[],curTs:{}};const m=recvMap(e);let ch=false;seqs.forEach(s=>{if(m[s])dup.push(m[s]);else{e.cur.push(s);e.curTs=e.curTs||{};e.curTs[s]=new Date().toISOString();e.curBy=e.curBy||{};e.curBy[s]=me.username;ch=true}});x[o.id]=e;return ch?x:undefined});
 if(r)frecv=r;if(seqs.length>dup.length)audit("recv scan",`${o.no}: ${seqs.length-dup.length}`);return{dup}}
async function frcLookup(v){if(!sord.length)await loadSord();const c=ND(v),dg=c.replace(/\D/g,"");let o=null,seq=0;
 if(/^31\d{10}$/.test(dg)&&!/[-\/]/.test(c)){o=sord.find(x=>x.sn===+dg.slice(2,8));seq=+dg.slice(8)}
 else{const m=c.match(/^(.+?)[-\/\\_*](\d+)$/)||String(v).trim().match(/^(.+?)\s+(\d+)$/);if(m){const no=ND(m[1]).toLowerCase();o=ordByNo(no);seq=+ND(m[2])}}
 if(!o||!(seq>=1&&seq<=ordPieces(o)))return null;const pc=pieceList(o)[seq-1],got=recvMap(frecv[o.id]||{})[seq];return{o,seq,pc,got,raw:v}}
async function frcEnter(v){v=String(v||"").trim();if(!v){if(frcPend)return frcConfirm();return}
 const p=await frcLookup(v);frcPend=p;if(!p){frcInfo();scanFb("bad",t("rcvNotFound"));return}frcInfo();beep(true)}
function frcInfo(){const e=$("#frcInfo");if(!e)return;const p=frcPend;if(!p){e.innerHTML="";return}
 e.innerHTML=`<div class="frci ${p.got?"dup":""}"><b class="big2">${t("order")} ${esc(D(p.o.no))} - ${t("piece")} ${D(p.seq)}</b><span class="dims">${D(p.pc.l)} × ${D(p.pc.w)}</span><span>${esc(p.pc.type||"")}</span><span>${esc(p.o.client)}</span>
 ${p.got?`<p class="warn">⚠ ${t("rcvAlready")(dtf(p.got))}</p>`:`<p class="hint">${t("rcvCheck")}</p><button class="big sm" data-act="frcconf">✔ ${t("rcvConfirmB")}</button>`}</div>`}
async function frcConfirm(){const p=frcPend;if(!p)return;frcPend=null;const r=await recvMark(p.o,[p.seq]);
 if(r.dup.length)scanFb("dup",t("rcvDup")(D(p.seq),dtf(r.dup[0])));else scanFb("ok",t("rcvOk")(D(p.seq),D(p.o.no)));if(mode==="frc")drawFrc()}
async function recvSaveBatch(o){let n=0;const r=await rmw("frecv",{},x=>{const e=x[o.id];if(!e||!e.cur||!e.cur.length)return undefined;n=e.cur.length;e.batches.push({ts:new Date().toISOString(),by:me.username,pieces:e.cur.slice().sort((a,b)=>a-b)});e.cur=[];e.curTs={};return x});
 if(r){frecv=r;audit("recv batch",`${o.no} / ${o.client}: ${n} ${t("piece")}`);toast(t("saved"))}renderFrc()}
async function recvNext(o,n){const m=recvMap(frecv[o.id]||{}),want=[];for(let s=1;s<=ordPieces(o)&&want.length<n;s++)if(!m[s])want.push(s);if(want.length)await recvMark(o,want);renderFrc()}
function pieceList(o){const L2=[];let n=0;(o.items||[]).forEach(it=>{if(it.hole)return;const q=Math.max(0,Math.floor(n0(it.q)));for(let i=0;i<q;i++)L2.push({seq:++n,l:n0(it.l),w:n0(it.w),type:it.type||o.gtype||"",a:n0(it.l)*n0(it.w)/1e4})});return L2}
function renderFrc(){const v=$("#pageView");if(!v.querySelector(".pgrid,#scanIn"))v.innerHTML=`<p class="hint">…</p>`;loadSord().then(()=>{if(mode==="frc")drawFrc()})}
let frcSub="got",frcDate="";
const lymd=ts=>{const d=ts?new Date(ts):new Date();return`${d.getFullYear()}-${pad(d.getMonth()+1,2)}-${pad(d.getDate(),2)}`};
function recvLog(){const L2=[];sord.forEach(o=>{const e=frecv[o.id];if(!e)return;const pl=pieceList(o);(e.batches||[]).forEach(b=>b.pieces.forEach(p=>L2.push({o,seq:p,ts:b.ts,by:b.by,pc:pl[p-1]})));
 (e.cur||[]).forEach(p=>L2.push({o,seq:p,ts:(e.curTs||{})[p]||"",by:(e.curBy||{})[p]||"",pc:pl[p-1]}))});return L2}
const frcTabs=()=>`<div class="subtabs"><button class="${frcSub==="got"?"on":""}" data-act="frcsub" data-v="got">✅ ${t("frcGotT")}</button><button class="${frcSub==="rem"?"on":""}" data-act="frcsub" data-v="rem">🏭 ${t("frcRemT")}</button></div>`;
function drawFrc(){if(frcSub==="rem")return drawFrcRem();if(!frcDate)frcDate=lymd();const v=$("#pageView"),day=frcDate,list=recvLog().filter(x=>x.ts&&lymd(x.ts)===day).sort((a,b)=>String(b.ts).localeCompare(String(a.ts))),area=list.reduce((a,x)=>a+(x.pc?x.pc.a:0),0);
 v.innerHTML=`${frcTabs()}<div class="card"><h2>✅ ${t("frcGotT")}</h2><p class="hint">${t("rcvHint")}</p><div class="scanw"><input type="text" id="scanIn" class="bigsearch" placeholder="${t("scanPh3")}" autocomplete="off"></div><div id="frcInfo"></div></div>
 <div class="card"><div class="tb"><label class="lbl inl">${t("oDate")}<input type="date" id="frcD" value="${esc(day)}"></label>${day!==lymd()?`<button class="ghost" data-act="frctoday">${t("today")}</button>`:""}</div>
 <div class="stats frcst"><div class="st g"><b>${D(list.length)}</b><span>${t("gotPcs")}</span></div><div class="st"><b>${fmt(area)} <small>${t("uM2")}</small></b><span>${t("gotM2")}</span></div></div>
 <div class="gridw"><table class="grid"><thead><tr><th>${t("atT")}</th><th>${t("ordNo")}</th><th>${t("oClient")}</th><th>${t("piece")}</th><th>${t("dimsT")}</th><th>${t("type")}</th><th>${t("byT")}</th></tr></thead><tbody>${list.map(x=>`<tr><td>${x.ts?esc(new Date(x.ts).toTimeString().slice(0,5)):""}</td><td><b>${esc(D(x.o.no))}</b></td><td>${esc(x.o.client)}</td><td>${D(x.seq)}</td><td class="dimc">${x.pc?`${D(x.pc.l)} × ${D(x.pc.w)}`:""}</td><td>${esc(x.pc?x.pc.type:"")}</td><td>${esc(x.by||"")}</td></tr>`).join("")||`<tr><td colspan="7" class="empty">${t("noData")}</td></tr>`}</tbody></table></div></div>`;
 frcInfo();const si=$("#scanIn");if(si)si.focus()}
function drawFrcRem(){const v=$("#pageView"),open=sord.filter(o=>recvCount(o)<ordPieces(o)),held=open.reduce((a,o)=>{const m=recvMap(frecv[o.id]||{});pieceList(o).forEach(p=>{if(!m[p.seq]){a.p++;a.m+=p.a}});return a},{p:0,m:0});
 const o=frcCur&&sord.find(x=>x.id===frcCur);let det="";
 if(o){const e=frecv[o.id]||{batches:[],cur:[]},m=recvMap(e),pl=pieceList(o),tot=pl.length;let cum=0;
  const bt=(e.batches||[]).map((b,i)=>{cum+=b.pieces.length;return`<tr><td>${D(i+1)}</td><td>${dtf(b.ts)}</td><td>${esc(b.by)}</td><td class="a">${D(b.pieces.length)}</td><td class="a">${D(cum)}</td><td class="a">${D(tot-cum)}</td></tr>`}).join("");
  det=`<div class="card"><div class="hh"><h2>📥 ${t("order")} ${esc(D(o.no))} — ${esc(o.client)}</h2><div class="hb"><button class="ghost" data-act="frclbl">🏷 ${t("lblB")}</button><button class="ghost" data-act="frcback">${t("back")}</button></div></div>
  <div class="stats"><div class="st"><b>${D(tot)}</b><span>${t("frcExp")}</span></div><div class="st g"><b>${D(Object.keys(m).length)}</b><span>${t("frcGot")}</span></div><div class="st w"><b>${D(tot-Object.keys(m).length)}</b><span>${t("frcRem")}</span></div><div class="st"><b>${D((e.cur||[]).length)}</b><span>${t("frcCur")}</span></div></div>
  <p class="hint">${t("rcvHint")}</p><div class="scanw"><input type="text" id="scanIn" class="bigsearch" placeholder="${t("scanPh3")}" autocomplete="off"></div><div id="frcInfo"></div>
  <div class="tb"><input type="text" inputmode="decimal" id="frcN" placeholder="${t("frcCount")}"><button class="ghost" data-act="frcnext">+</button><button class="big sm" data-act="frcsave"${(e.cur||[]).length?"":" disabled"}>💾 ${t("frcSave")}</button></div>
  <div class="pgrid">${pl.map(p=>{const st2=(e.cur||[]).includes(p.seq)?"cur":m[p.seq]?"got":"";return`<button class="pc ${st2}" data-act="frctog" data-s="${p.seq}" title="${esc(p.type)}"><b>${t("order")} ${esc(D(o.no))} - ${t("piece")} ${D(p.seq)}</b><span>${D(p.l)}×${D(p.w)}</span></button>`}).join("")}</div>
  <h4>${t("frcBatch")}</h4><table class="grid"><thead><tr><th>${t("bNo")}</th><th>${t("atT")}</th><th>${t("byT")}</th><th>${t("frcGot")}</th><th>${t("bCum")}</th><th>${t("bRem")}</th></tr></thead><tbody>${bt||`<tr><td colspan="6" class="empty">${t("noData")}</td></tr>`}</tbody></table></div>`}
 v.innerHTML=`${frcTabs()}<div class="card"><h2>🏭 ${t("frcRemT")}</h2><div class="stats frcst"><div class="st w"><b>${D(held.p)}</b><span>${t("remPcs")}</span></div><div class="st"><b>${fmt(held.m)} <small>${t("uM2")}</small></b><span>${t("remM2")}</span></div><div class="st"><b>${D(open.length)}</b><span>${t("remOrd")}</span></div></div>
 <div class="gridw"><table class="grid"><thead><tr><th>${t("ordNo")}</th><th>${t("oClient")}</th><th>${t("oDate")}</th><th>${t("frcExp")}</th><th>${t("frcGot")}</th><th>${t("frcRem")}</th><th></th></tr></thead><tbody>${open.slice().reverse().map(x=>{const g=recvCount(x),n=ordPieces(x);return`<tr class="${g>=n?"okr":""}"><td><b>${esc(D(x.no))}</b></td><td>${esc(x.client)}</td><td>${D(x.date)}</td><td class="a">${D(n)}</td><td class="a">${D(g)}</td><td class="a">${g>=n?"✔ "+t("frcAll"):D(n-g)}</td><td><button class="ghost" data-act="frcopen" data-id="${esc(x.id)}">${t("oOpen")}</button></td></tr>`}).join("")||`<tr><td colspan="7" class="empty">${t("noData")}</td></tr>`}</tbody></table></div></div>${det}`;
 frcInfo();const s=$("#scanIn");if(s)s.focus()}
async function frcToggle(seq){const o=sord.find(x=>x.id===frcCur);if(!o)return;const e=frecv[o.id]||{batches:[],cur:[]};
 if((e.cur||[]).includes(seq)){const r=await rmw("frecv",{},x=>{const y=x[o.id];if(!y)return undefined;y.cur=y.cur.filter(s=>s!==seq);if(y.curTs)delete y.curTs[seq];return x});if(r)frecv=r}
 else await recvMark(o,[seq]);drawFrc()}

/* ---------- Receivables (Manager/Admin, locked) ---------- */
let rcvYM="",rcvSub="bal",rcvPM="cash";
const rcvTabs=()=>`<div class="subtabs"><button class="${rcvSub==="bal"?"on":""}" data-act="rcvsub" data-v="bal">💰 ${t("rcvBal")}</button><button class="${rcvSub==="pm"?"on":""}" data-act="rcvsub" data-v="pm">💳 ${t("rcvPMT")}</button></div>`;
async function renderRcv(){const v=$("#pageView");v.innerHTML=`<p class="hint">…</p>`;const[ci,co]=await Promise.all([dbGet("cidx",{}),dbGet("colls",[])]);cidx=ci;YDL.rcv=co.map(x=>lymd(x.ts));if(mode!=="rcv")return;if(rcvSub==="pm")return renderRcvPM(co);
 const ym=rcvYM||lym(),now=ym===lym(),cur=esc(core.currency),bal=c=>now?n0(c.rem):(c.mr&&c.mr[ym]!==undefined?n0(c.mr[ym]):null);
 const rows=Object.entries(ci).map(([id,c])=>({id,...c,b:bal(c)})).filter(c=>c.b!==null&&c.b!==0).sort((a,b)=>b.b-a.b),out=rows.reduce((a,c)=>a+Math.max(0,c.b),0);
 const coll=co.filter(x=>ymOf(lymd(x.ts))===ym),collT=coll.reduce((a,x)=>a+n0(x.amt),0),years=co.map(x=>ymOf(lymd(x.ts))).concat(Object.values(cidx).flatMap(c=>Object.keys(c.mr||{}).concat(Object.keys(c.m||{}))),typeof vf!=="undefined"?vf.map(e=>ymOf(e.date)):[]);
 v.innerHTML=`${rcvTabs()}<div class="card"><div class="hh"><h2>💰 ${t("rcvT")} — ${ymLbl(ym)}</h2><div class="hb">${ymPick("rcv",ym,years)}</div></div>
 <div class="stats"><div class="st w"><b>${fmt(out)} <small>${cur}</small></b><span>${now?t("rcvTot"):t("rcvTotM")}</span></div><div class="st g"><b>${fmt(collT)} <small>${cur}</small></b><span>${t("collM")}</span></div><div class="st"><b>${D(rows.filter(r=>r.b>0).length)}</b><span>${t("tCl")}</span></div></div>
 <div class="gridw"><table class="grid"><thead><tr><th>${t("oClient")}</th>${now?`<th>${t("invNo")}</th><th>${t("totAcc")}</th><th>${t("recv")}</th><th>${t("ownDisc")}</th>`:""}<th>${t("remain")}</th>${now?`<th>${t("atT")}</th>`:""}</tr></thead><tbody>${rows.map(c=>`<tr><td><button class="link2" data-act="rcvcl" data-id="${esc(c.id)}">${esc(c.name)}</button></td>${now?`<td>${D(c.inv)}</td><td class="a">${fmt(c.tot)}</td><td class="a">${fmt(c.recv)}</td><td class="a">${fmt(c.disc)}</td>`:""}<td class="a"><b>${fmt(c.b)}</b></td>${now?`<td>${dtf(c.upd)}</td>`:""}</tr>`).join("")||`<tr><td colspan="7" class="empty">${t("noData")}</td></tr>`}</tbody><tfoot><tr><td colspan="${now?5:1}">${now?t("rcvTot"):t("rcvTotM")}</td><td>${fmt(out)} ${cur}</td>${now?"<td></td>":""}</tr></tfoot></table></div></div>
 <div class="card"><h2>${t("rcvColl")} — ${ymLbl(ym)}</h2><table class="grid"><thead><tr><th>${t("atT")}</th><th>${t("oClient")}</th><th>${t("recv")}</th><th>${t("payMethod")}</th><th>${t("byT")}</th></tr></thead><tbody>${coll.filter(x=>dayOk("rcv",lymd(x.ts))).slice().reverse().map(x=>`<tr><td>${dtf(x.ts)}</td><td>${esc(x.client)}</td><td class="a">${fmt(x.amt)}</td><td>${esc(pmOf(x)==="none"?(x.note||t("pm_none")):t("pm_"+pmOf(x)))}</td><td>${esc(x.by)}</td></tr>`).join("")||`<tr><td colspan="5" class="empty">${t("noData")}</td></tr>`}</tbody></table></div>`}

async function renderRcvPM(co){const v=$("#pageView"),ym=rcvYM||lym(),cur=esc(core.currency),vf=await dbGet("vfexp",[]),inM=x=>ymOf(lymd(x.ts||x.date))===ym;
 YDL.rcv=co.map(x=>lymd(x.ts)).concat(vf.map(e=>e.date));const ms=PMETH.concat(co.some(x=>pmOf(x)==="none")?["none"]:[]),mt=m=>co.filter(x=>pmOf(x)===m&&inM(x)).reduce((a,x)=>a+n0(x.amt),0),sel=ms.includes(rcvPM)?rcvPM:"cash";
 const list=co.filter(x=>pmOf(x)===sel&&inM(x)&&dayOk("rcv",lymd(x.ts))).sort((a,b)=>String(a.ts).localeCompare(String(b.ts))),allT=co.filter(x=>pmOf(x)===sel).reduce((a,x)=>a+n0(x.amt),0),years=co.map(x=>ymOf(lymd(x.ts))).concat(Object.values(cidx).flatMap(c=>Object.keys(c.mr||{}).concat(Object.keys(c.m||{}))),typeof vf!=="undefined"?vf.map(e=>ymOf(e.date)):[]);
 let body="";
 if(sel==="vf_shop"){const ev=co.filter(x=>pmOf(x)==="vf_shop").map(x=>({ts:x.ts,d:lymd(x.ts),desc:`${t("recv")} — ${x.client}`,inA:n0(x.amt),out:0,fee:vfFee(x),fee1:!!x.fee1,ck:x.carry?"":vfKey(x),by:x.by})).concat(vf.map(e=>({ts:e.ts,d:e.date,desc:e.desc,inA:0,out:n0(e.amt),fee:vfFee(e),fee1:!!e.fee1,by:e.by,id:e.id}))).sort((a,b)=>String(a.d).localeCompare(String(b.d))||String(a.ts).localeCompare(String(b.ts)));
  const open=ev.filter(e=>ymOf(e.d)<ym).reduce((a,e)=>a+e.inA-e.out-e.fee,0),mev=ev.filter(e=>ymOf(e.d)===ym),wallet=ev.reduce((a,e)=>a+e.inA-e.out-e.fee,0),inS=mev.reduce((a,e)=>a+e.inA,0),outS=mev.reduce((a,e)=>a+e.out,0),feeS=mev.reduce((a,e)=>a+e.fee,0),ed=vfEdAll;let run=open;
  body=`<div class="stats"><div class="st g"><b>${fmt(wallet)} <small>${cur}</small></b><span>${t("walletT")}</span></div><div class="st"><b>${fmt(inS)}</b><span>${t("walletIn")}</span></div><div class="st w"><b>${fmt(outS)}</b><span>${t("walletOut")}</span></div><div class="st w"><b>${fmt(feeS)}</b><span>${t("vfFeeS")}</span></div><div class="st"><b>${fmt(open)}</b><span>${t("carryIn")}</span></div></div>${ed?`<div class="alert orange no-print">✏️ ${t("vfEdHint")}</div>`:""}
  <div class="af2 no-print"><b>${t("expAdd")}</b><input type="date" id="vfD" value="${ym===lym()?lymd():ym+"-01"}"><input type="text" inputmode="decimal" id="vfA" placeholder="${t("amount")}"><input type="text" id="vfN" class="grow" placeholder="${t("lineD")}"><button class="ghost add" data-act="vfadd">+ ${t("expB")}</button></div>
  <div class="gridw"><table class="grid vfl${ed?" vfed":""}"><thead><tr><th>${t("oDate")}</th><th>${t("lineD")}</th><th>${t("walletIn")}</th><th>${t("expB")}</th><th>${t("vfFeeC")}</th><th>${t("balT")}</th><th>${t("byT")}</th><th class="no-print"></th></tr></thead><tbody>
  <tr class="ob"><td></td><td>${t("carryIn")}</td><td></td><td></td><td></td><td class="a">${fmt(open)}</td><td></td><td class="no-print"></td></tr>${mev.map(e=>{run+=e.inA-e.out-e.fee;if(!dayOk("rcv",e.d))return"";const fx=e.id?`data-vfx="${esc(e.id)}"`:e.ck?`data-vfc="${esc(e.ck)}"`:"",fck=fx?`<label class="chkl vff"><input type="checkbox" ${fx} data-f="fee1"${e.fee1?" checked":""}> 1%</label>`:"";
   if(ed&&e.id)return`<tr class="vfr"><td><input type="date" ${fx} data-f="date" value="${esc(e.d)}"></td><td><input type="text" ${fx} data-f="desc" value="${esc(e.desc)}"></td><td></td><td><input type="text" inputmode="decimal" ${fx} data-f="amt" value="${e.out}"></td><td class="a">${fck} ${e.fee?fmt(e.fee):""}</td><td class="a"><b>${fmt(run)}</b></td><td>${esc(e.by||"")}</td><td class="no-print"><button class="x" data-act="vfdel" data-id="${esc(e.id)}">✕</button></td></tr>`;
   return`<tr><td>${D(e.d)}</td><td>${esc(e.desc)}</td><td class="a">${ed&&e.ck?`<input type="text" inputmode="decimal" ${fx} data-f="amt" value="${e.inA}">`:e.inA?fmt(e.inA):""}</td><td class="a neg">${e.out?fmt(e.out):""}</td><td class="a neg">${ed&&fck?fck+" ":""}${e.fee?fmt(e.fee):""}</td><td class="a"><b>${fmt(run)}</b></td><td>${esc(e.by||"")}</td><td class="no-print">${e.id?`<button class="x" data-act="vfdel" data-id="${esc(e.id)}">✕</button>`:""}</td></tr>`}).join("")}</tbody>
  <tfoot><tr><td colspan="2">${t("walletT")}</td><td>${fmt(inS)}</td><td>${fmt(outS)}</td><td>${fmt(feeS)}</td><td>${fmt(wallet)} ${cur}</td><td colspan="2"></td></tr></tfoot></table></div>`}
 else body=`<div class="stats"><div class="st g"><b>${fmt(mt(sel))} <small>${cur}</small></b><span>${t("collM")}</span></div><div class="st"><b>${fmt(allT)} <small>${cur}</small></b><span>${t("pmAll")}</span></div><div class="st"><b>${D(list.length)}</b><span>${t("pmCount")}</span></div></div>
  <div class="gridw"><table class="grid"><thead><tr><th>${t("atT")}</th><th>${t("oClient")}</th><th>${t("recv")}</th><th>${t("byT")}</th></tr></thead><tbody>${list.map(x=>`<tr><td>${dtf(x.ts)}</td><td>${esc(x.client)}</td><td class="a">${fmt(x.amt)}</td><td>${esc(x.by)}</td></tr>`).join("")||`<tr><td colspan="4" class="empty">${t("noData")}</td></tr>`}</tbody>
  <tfoot><tr><td colspan="2">${t("total")}</td><td>${fmt(list.reduce((a,x)=>a+n0(x.amt),0))} ${cur}</td><td></td></tr></tfoot></table></div>`;
 v.innerHTML=`${rcvTabs()}<div class="card"><div class="hh"><h2>💳 ${t("rcvPMT")} — ${ymLbl(ym)}</h2><div class="hb">${ymPick("rcv",ym,years)}</div></div>
 <div class="stats pmc">${ms.map(m=>`<button class="st tcard${m===sel?" on":""}" data-act="rcvpm" data-v="${m}"><b>${fmt(mt(m))}</b><span>${t("pm_"+m)}</span></button>`).join("")}</div></div>
 <div class="card"><div class="hh"><h2>${t("pm_"+sel)}</h2>${sel==="vf_shop"?`<div class="hb no-print"><button class="${vfEdAll?"big sm":"ghost"} edtg" data-act="vfedall" aria-pressed="${vfEdAll}">✏️ ${t(vfEdAll?"vfEdOn":"vfEdB")}</button></div>`:""}</div>${body}</div>`}
async function vfAdd(){const a=n0($("#vfA").value),desc=$("#vfN").value.trim();if(!(a>0)||!desc){toast(t("amtDescBad"));return}const f1=!!($("#vfF")&&$("#vfF").checked),e={id:uidn(),date:$("#vfD").value||lymd(),amt:a,desc,by:me.username,ts:new Date().toISOString()};if(f1)e.fee1=true;
 await rmw("vfexp",[],x=>x.concat([e]));audit("wallet expense",`${desc}: ${fmt(a)}${f1?` + ${t("vfFeeL")} ${fmt(vfFee(e))}`:""}`);renderRcv()}
async function vfDel(id){const vf=await dbGet("vfexp",[]),e=vf.find(x=>x.id===id);if(!e||!(await askConfirm(t("delQ")(e.desc),t("del"))))return;await rmw("vfexp",[],x=>x.filter(y=>y.id!==id));audit("wallet expense delete",`${e.desc}: ${fmt(e.amt)}`);renderRcv()}
/* ---------- Admin: notification + maintenance settings ---------- */
const _renderAdm=renderAdm;renderAdm=function(){_renderAdm();const v=$("#pageView");if(!isAdmin()||!v)return;v.insertAdjacentHTML("beforeend",`<div class="card"><h2>${t("setT")}</h2><div class="af2">
 <label class="lbl">${t("sumTime")}<input type="time" id="cs_sum" value="${esc(core.sumTime)}"></label><label class="lbl">${t("lowGlass")}<input type="text" inputmode="decimal" id="cs_lg" value="${core.lowGlass}"></label><label class="lbl">${t("lowAcc")}<input type="text" inputmode="decimal" id="cs_la" value="${core.lowAcc}"></label>
 <label class="lbl">${t("bkDays")}<input type="text" inputmode="decimal" id="cs_bk" value="${core.bkDays}"></label><label class="lbl">${t("cleanDays")}<input type="text" inputmode="decimal" id="cs_cl" value="${core.cleanDays}"></label><label class="lbl grow">${t("archDir")}<input type="text" id="cs_ar" value="${esc(core.archiveDir)}"></label>
 <button class="big sm" data-act="cssave">💾 ${t("save")}</button></div></div>`)};
function csSave(){core.sumTime=$("#cs_sum").value||"19:00";core.lowGlass=Math.max(0,n0($("#cs_lg").value));core.lowAcc=Math.max(0,n0($("#cs_la").value));core.bkDays=Math.max(1,Math.floor(n0($("#cs_bk").value))||14);core.cleanDays=Math.max(1,Math.floor(n0($("#cs_cl").value))||10);core.archiveDir=$("#cs_ar").value.trim();
 saveCore();audit("core settings",`summary ${core.sumTime} low ${core.lowGlass}/${core.lowAcc} backup ${core.bkDays}d clean ${core.cleanDays}d`);toast(t("saved"))}

/* ---------- events for the new screens ---------- */
Object.assign(ACT,{bellgo:()=>go("ntf"),lblopen:(d,b,n)=>{const s=cutLabels();if(!s||!s.pn){n=n||0;if(st.res&&!st.res.oid&&hist.some(e=>e.res===st.res)&&n<10){setTimeout(()=>ACT.lblopen(d,b,n+1),400)}else toast(t("lblNone"));return}openLabels(s)},
 lblback:()=>{const k=lbl&&lbl.kind;lbl=null;_setMode(k==="ord"?(frcCur?"frc":"ord"):stMode)},lblsz:d=>{settings.lblW=+d.w;settings.lblH=+d.h;saveSettings();renderLbl()},lblprint:()=>lblPrint(false),lblsys:()=>lblPrint(true),lblpdf:()=>lblPdf(),
 addoff:()=>{st.offs.push({w:"",h:"",q:""});renderRows();const a=document.querySelectorAll('[data-l="offs"][data-k="w"]');if(a.length)a[a.length-1].focus()},
 osub:d=>{ordSub=d.v;if(d.v==="pr")prcInit();if(d.v==="list")loadSord().then(()=>{if(mode==="ord"&&ordSub==="list")renderOrd()});renderOrd()},oiadd:()=>{ordF.items.push(iBlank());saveDraft();renderOrd()},oirow:d=>{ordF.items.splice(+d.i,1);if(!ordF.items.length)ordF.items.push(iBlank());saveDraft();renderOrd()},
 owadd:()=>{ordF.wj.push({m:"",pr:""});renderOrd()},ooadd:()=>{(ordF.wo=ordF.wo||[]).push({n:"",pr:""});renderOrd()},oorow:d=>{ordF.wo.splice(+d.i,1);saveDraft();renderOrd()},pgrm:d=>pgRemove(+d.i),owrow:d=>{ordF.wj.splice(+d.i,1);saveDraft();renderOrd()},oeadd:()=>{ordF.ex.push({name:"",pr:""});renderOrd()},oerow:d=>{ordF.ex.splice(+d.i,1);saveDraft();renderOrd()},
 osave:()=>ordSave(),onew:()=>{ordF=oBlank();dbSet(uk("odraft"),{},true);renderOrd()},oopen:d=>ordOpen(d.id),olbl:()=>{if(ordF&&ordF.id){const o=sord.find(x=>x.id===ordF.id);if(o)openLabels(ordLabels(o))}},
 oup:()=>$("#oFiles").click(),opick:()=>openPicker(),gdesc:d=>{if(!ordF)return;const base=String(ordF.gtype||"").replace(new RegExp("\\s*("+GDESC.join("|")+")\\s*$"),"").trim();ordF.gtype=(base+" "+d.v).trim();saveDraft();renderOrd()},banview:()=>{hideBanner();go("ntf")},banx:()=>hideBanner(),osim:d=>{const c=clients.find(x=>x.id===d.id);if(c&&ordF){ordF.client=c.name;ordF.cid=c.id;saveDraft();renderOrd()}},
 psave:()=>{savePrices2();toast(t("saved"));renderOrdPrices()},
 pradd:d=>{prList(d.l).push(d.l==="fg"?{k:"",v:"",a:""}:{k:"",v:""});prRerender(d.l,prList(d.l).length-1)},prdel:d=>{prList(d.l).splice(+d.i,1);prRerender(d.l)},
 acpay:()=>acPay(),acdisc:()=>acDisc(),acclose:()=>acClose(),acman:()=>acMan(),acdel:d=>acDel(d.id),ackind:d=>{acctF.kind=d.v;renderClBody()},acprint:()=>acPrint(),acarch:()=>archiveInvoice(cl.cur,0,false),
 unlock:()=>doUnlock(),rcvsub:d=>{rcvSub=d.v;renderRcv()},rcvpm:d=>{rcvPM=d.v;renderRcv()},vfadd:()=>vfAdd(),vfdel:d=>vfDel(d.id),ymnow:d=>setYM(d.v,lym()),acprintn:d=>acPrint(+d.no),acpdfn:d=>acPdf(+d.no),acview:d=>{acctF.view=acctF.view===+d.no?0:+d.no;renderClBody()},othon:()=>{useOthers[cutType]=true;autoSel();renderType();auto()},othoff:()=>{useOthers[cutType]=false;autoSel();renderType();auto()},facpay:()=>facPayAdd(),frcconf:()=>frcConfirm(),facprint:()=>facOut(false),facedit:()=>{facF.edit=!facF.edit;audit("factory edit mode",facF.edit?"on":"off");drawFac()},facadj:()=>facAdjAdd(),facadjdel:d=>facAdjDel(d.id),facreset:d=>facReset(d.id),facpdf:()=>facOut(true),facft:d=>{facF.t=gkey(facF.t)===gkey(d.v)?"":d.v;drawFac()},facag:()=>{facF.ag=!facF.ag;drawFac()},facsub:d=>{facSub=d.v;if(d.v==="pr")prfInit();drawFac()},facprsave:()=>facPrSave(),

 frcsub:d=>{frcSub=d.v;frcCur=null;drawFrc()},frctoday:()=>{frcDate=lymd();drawFrc()},frcopen:d=>{frcCur=d.id;frcSub="rem";drawFrc()},frcback:()=>{frcCur=null;drawFrc()},frcsave:()=>{const o=sord.find(x=>x.id===frcCur);if(o)recvSaveBatch(o)},frcnext:()=>{const o=sord.find(x=>x.id===frcCur),n=Math.floor(n0($("#frcN").value));if(o&&n>0)recvNext(o,n)},
 frctog:d=>frcToggle(+d.s),frclbl:()=>{const o=sord.find(x=>x.id===frcCur);if(o)openLabels(ordLabels(o))},
 rcvcl:d=>{cl.sub="acct";go("cl");clSelect(d.id)},cssave:()=>csSave()});
document.addEventListener("input",e=>{const el=e.target,d=el.dataset,id=el.id;
 if(id==="ordNo")ordNo=el.value;else if(id==="gtype")gType=el.value;
 else if(d.of!=null||d.oi!=null||d.ow!=null||d.oo!=null||d.oe!=null){ordEdit(el);if(d.of==="client"){clearTimeout(ordEdit.t);ordEdit.t=setTimeout(()=>{const sim=similarClients(ordF.client,ordF.cid),box=$("#ordBody .alert.orange");if(sim.length||box)renderOrd()},500)}else ordRefreshRow(el)}
 else if(d.pg!=null)priceEdit(el);else if(d.pr!=null)prEdit(el);else if(id==="ordq"){ordQ=el.value;renderOrdList()}else if(id==="ffn"){facF.n=el.value;clearTimeout(drawFac.t);drawFac.t=setTimeout(()=>{drawFac();const f=$("#ffn");if(f){f.focus();f.setSelectionRange(f.value.length,f.value.length)}},250)}
 else if(id==="lbw"||id==="lbh"){const w=n0($("#lbw").value),h=n0($("#lbh").value);if(w>=2&&h>=2&&w<=30&&h<=30){settings.lblW=w;settings.lblH=h;saveSettings();clearTimeout(renderLbl.t);renderLbl.t=setTimeout(renderLbl,500)}}});
function setYM(id,ym){if(id==="fac"){facF.ym=ym;drawFac()}else if(id==="acct"){acctF.ym=ym;renderClBody()}else if(id==="rcv"){rcvYM=ym;renderRcv()}else if(id==="ord"){ordYM=ym;renderOrdList()}}
document.addEventListener("change",e=>{const el=e.target;if(el.dataset&&(el.dataset.ymm||el.dataset.ymy)){const id=el.dataset.ymm||el.dataset.ymy,box=el.closest(".ymp");setYM(id,`${box.querySelector("[data-ymy]").value}-${box.querySelector("[data-ymm]").value}`)}});
document.addEventListener("change",e=>{const el=e.target,d=el.dataset,id=el.id;
 if((d.of!=null||d.oi!=null||d.ow!=null||d.oo!=null||d.oe!=null)&&me){if(el.tagName!=="INPUT"||el.type==="checkbox"){ordEdit(el);if(d.f==="unit"||d.f==="hole"||(d.f||"").startsWith("p:")||d.of==="agra")renderOrd();else ordRefreshRow(el)}
  const nm=d.of!=null?`order ${ordF&&ordF.no} ${d.of}`:d.oi!=null?`order ${ordF&&ordF.no} row ${+d.oi+1} ${d.f}`:d.ow!=null?`order ${ordF&&ordF.no} waterjet ${+d.ow+1} ${d.f}`:d.oo!=null?`order ${ordF&&ordF.no} openings ${+d.oo+1} ${d.f}`:`order ${ordF&&ordF.no} extra ${+d.oe+1} ${d.f}`;audit("edit",`${nm}: ${el.type==="checkbox"?el.checked:(d.old||"∅")+" → "+(el.value||"∅")}`)}
 else if(d.pg!=null&&el.tagName==="SELECT")priceEdit(el);
 else if(d.fp!=null)facMpEdit(el);else if(d.fe!=null)facFeEdit(el);else if(id==="fft"){facF.t=el.value;drawFac()}else if(id==="frcD"){frcDate=el.value||lymd();drawFrc()}
 else if(id==="lbp"){settings.lblPrinter=el.value;saveSettings()}
 else if(id==="oFiles"&&el.files.length){batchUpload(el.files);el.value=""}
 else if(id==="ordNo"||id==="gtype"){if(me&&d.old!==el.value)audit("edit",`${id==="ordNo"?"private order no":"glass type"}: ${d.old||"∅"} → ${el.value||"∅"}`)}});
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.id==="ulpw"){e.preventDefault();doUnlock()}else if(e.key==="Enter"&&(e.target.id==="payAmt"||e.target.id==="payNote")){e.preventDefault();acPay()}});

document.addEventListener("dragover",e=>{e.preventDefault();const z=$(".dropz");if(z&&mode==="ord")z.classList.add("hov")});
document.addEventListener("dragleave",e=>{const z=$(".dropz");if(z&&!e.relatedTarget)z.classList.remove("hov")});
document.addEventListener("drop",e=>{e.preventDefault();const z=$(".dropz");if(z)z.classList.remove("hov");const fl=e.dataTransfer&&e.dataTransfer.files;if(!fl||!fl.length)return;const pm=$("#pickM");if(pm&&!pm.hidden){pickAdd(fl);return}if(mode==="ord"&&ordSub==="new"&&ordF&&!ordLockedOf(ordF))batchUpload(fl)});

/* ======================= v8: sketch reader (rectangles + dimension labels + header table), OCR merge, image viewer ======================= */
Object.assign(L.en,{noteL:"Notes",skPieces:n=>`${n} piece(s) found in the drawing`,skCount:(a,b)=>`The sketch says ${a} pieces but ${b} were found in the drawing — check the rows.`,skEst:"estimated from the drawing proportions — check",
 noArOcr:"Arabic text recognition is not installed in Windows, so Arabic words (client name, Agra) cannot be read. Run Install-Arabic-OCR.bat from the setup folder once.",vFit:"Fit",vClose:"Close",ocrFail:"Windows OCR could not read this image."});
Object.assign(L.ar,{noteL:"ملاحظات",skPieces:n=>`تم العثور على ${n} قطعة في الرسم`,skCount:(a,b)=>`الاسكتش مكتوب فيه ${a} قطعة لكن تم العثور على ${b} في الرسم — راجع الصفوف.`,skEst:"محسوب تقريبياً من نسب الرسم — راجعه",
 noArOcr:"التعرف على النص العربي غير مثبت في ويندوز، لذلك لا يمكن قراءة الكلمات العربية (اسم العميل، أجرة). شغّل الملف Install-Arabic-OCR.bat من مجلد الإعداد مرة واحدة.",vFit:"ملء الشاشة",vClose:"إغلاق",ocrFail:"تعذّر على OCR ويندوز قراءة هذه الصورة."});

const isNumTok=s=>/^[\d٠-٩۰-۹]+(?:[.,٫][\d٠-٩۰-۹]+)?$/.test(String(s).trim().replace(/^[\s()[\]{}:;|'"«»\-–—]+|[\s()[\]{}:;|'"«»\-–—]+$/g,""));
const tokNum=s=>{const x=String(s).trim().replace(/^[\s()[\]{}:;|'"«»\-–—]+|[\s()[\]{}:;|'"«»\-–—]+$/g,"");return isNumTok(x)?parseFloat(ND(x)):null};
const hasAr=s=>/[؀-ۿﭐ-﷿ﹰ-﻿]/.test(s);

/* ---- merge Arabic + English OCR passes (Arabic for words, English fills digits it missed) ---- */
function mergeOcr(items){const ar=items.filter(i=>i.l==="ar"),other=items.filter(i=>i.l!=="ar");if(!ar.length)return items.slice();
 const iou=(a,b)=>{const x=Math.max(0,Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x)),y=Math.max(0,Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y)),I=x*y;return I/Math.max(1,a.w*a.h+b.w*b.h-I)};
 const out=ar.slice();other.forEach(e=>{const ov=out.map((a,k)=>[k,iou(a,e)]).filter(p=>p[1]>.25);if(!ov.length){out.push(e);return}
  if(isNumTok(e.s))ov.forEach(([k])=>{if(!isNumTok(out[k].s)&&!hasAr(out[k].s))out[k]=e})});return out}

/* ---- line detection on the page image ---- */
function lineSegs(cv){const W=cv.width,H=cv.height,d=cv.getContext("2d",{willReadFrequently:true}).getImageData(0,0,W,H).data,dk=new Uint8Array(W*H);
 for(let i=0,p=0;i<W*H;i++,p+=4)dk[i]=d[p]<120&&d[p+1]<120&&d[p+2]<120?1:0;
 const gapH=Math.max(3,Math.round(W*.004)),gapV=Math.max(3,Math.round(H*.004)),minH=Math.max(40,W*.045),minV=Math.max(40,H*.06),raw=[[],[]];
 for(let y=0;y<H;y++){let s=-1,l=-1;const o=y*W;for(let x=0;x<=W;x++){if(x<W&&dk[o+x]){if(s<0)s=x;l=x}else if(s>=0&&(x===W||x-l>gapH)){if(l-s>=minH)raw[0].push({p:y,a:s,b:l});s=-1}}}
 for(let x=0;x<W;x++){let s=-1,l=-1;for(let y=0;y<=H;y++){if(y<H&&dk[y*W+x]){if(s<0)s=y;l=y}else if(s>=0&&(y===H||y-l>gapV)){if(l-s>=minV)raw[1].push({p:x,a:s,b:l});s=-1}}}
 const merge=list=>{const out=[];list.sort((u,v)=>u.p-v.p).forEach(g=>{const m=out.find(o=>g.p-o.p1<=2&&Math.min(o.b,g.b)-Math.max(o.a,g.a)>=.6*Math.min(o.b-o.a,g.b-g.a));
  if(m){m.p1=g.p;m.a=Math.min(m.a,g.a);m.b=Math.max(m.b,g.b)}else out.push({p0:g.p,p1:g.p,a:g.a,b:g.b})});out.forEach(o=>o.c=(o.p0+o.p1)/2);return out};
 return{W,H,hs:merge(raw[0]),vs:merge(raw[1]),dk}}
function findRects(S){const{W,H,hs,vs}=S,tol=Math.max(6,W*.006),R=[];const V=vs.slice().sort((a,b)=>a.c-b.c);
 for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){const A=V[i],B=V[j];if(B.c-A.c<W*.04)continue;const yT=Math.max(A.a,B.a)-tol,yB=Math.min(A.b,B.b)+tol;if(yB-yT<H*.1)continue;
  const hl=hs.filter(h=>h.a<=A.c+tol&&h.b>=B.c-tol&&h.c>=yT&&h.c<=yB).sort((a,b)=>a.c-b.c);
  for(let k=0;k+1<hl.length;k++){const T=hl[k],Bo=hl[k+1],h=Bo.c-T.c;if(h<H*.1)continue;
   const cov=v=>Math.min(v.b,Bo.c)-Math.max(v.a,T.c);if(cov(A)<.9*h||cov(B)<.9*h)continue;
   if(V.some(v=>v.c>A.c+tol&&v.c<B.c-tol&&cov(v)>=.92*h))continue;   // v48: was .6 — dimension arrow chains inside a panel rejected the panel
   if(!R.some(r=>Math.abs(r.x0-A.c)<tol&&Math.abs(r.x1-B.c)<tol&&Math.abs(r.y0-T.c)<tol&&Math.abs(r.y1-Bo.c)<tol))R.push({x0:A.c,x1:B.c,y0:T.c,y1:Bo.c})}}
 // drop outer frames: a rectangle holding two or more rectangles, or spanning most of the page.
 // A panel holding one window cut-out is kept (the cut-out itself is ignored when sizes are read).
 const inR=r=>R.filter(o=>o!==r&&o.x0>=r.x0-tol&&o.x1<=r.x1+tol&&o.y0>=r.y0-tol&&o.y1<=r.y1+tol&&(o.x1-o.x0)*(o.y1-o.y0)<.9*(r.x1-r.x0)*(r.y1-r.y0));
 return R.filter(r=>{const n=inR(r).length;return !n||(n===1&&r.x1-r.x0<.8*W&&r.y1-r.y0<.8*H)})}
function redFrac(cv,w){try{const x=Math.max(0,w.x|0),y=Math.max(0,w.y|0),ww=Math.max(1,Math.min(cv.width-x,w.w|0)),hh=Math.max(1,Math.min(cv.height-y,w.h|0)),d=cv.getContext("2d",{willReadFrequently:true}).getImageData(x,y,ww,hh).data;let ink=0,red=0;
 for(let p=0;p<d.length;p+=4){const r=d[p],g=d[p+1],b=d[p+2];if(r+g+b<600){ink++;if(r>140&&g<110&&b<110)red++}}return ink?red/ink:0}catch(e){return 0}}

/* ---- header table: labels in one row, values under each label ---- */
const HLBL=[["client",/العميل|عميل|client|customer/],["date",/التاريخ|تاريخ|date/],["gtype",/الزجاج|زجاج|السمك|thickness|glass/],["count",/القطع|عددالقطع|pieces|qty/],["note",/ملحوظ|ملاحظ|note/],["wj",/التخليع/],["hole",/التخريم/],["branch",/الفرع/]];
function readHeader(words,S){const W=S?S.W:2000;const nw=words.map(w=>({...w,n:norm(String(w.s).normalize("NFKC")).replace(/\s+/g,""),cx:w.x+w.w/2,cy:w.y+w.h/2}));
 const hits=[];nw.forEach(w=>{const k=HLBL.find(([,re])=>re.test(w.n));if(k)hits.push({k:k[0],w})});if(!hits.length)return{};
 const rows=[];hits.forEach(h=>{const r=rows.find(r=>Math.abs(r.cy-h.w.cy)<Math.max(h.w.h,r.h)*.7);if(r){r.list.push(h)}else rows.push({cy:h.w.cy,h:h.w.h,list:[h]})});
 const row=rows.filter(r=>new Set(r.list.map(h=>h.k)).size>=2).sort((a,b)=>new Set(b.list.map(h=>h.k)).size-new Set(a.list.map(h=>h.k)).size||a.cy-b.cy)[0];if(!row)return{};
 const lbls=[];row.list.forEach(h=>{if(!lbls.some(l=>l.k===h.k))lbls.push(h)});const used=new Set(row.list.map(h=>h.w));
 const lineWords=nw.filter(w=>Math.abs(w.cy-row.cy)<row.h*.7);lineWords.forEach(w=>used.add(w));const sorted=lbls.slice().sort((a,b)=>a.w.cx-b.w.cx),out={};
 sorted.forEach((h,i)=>{const cx=h.w.cx;let L2=i>0?(sorted[i-1].w.cx+cx)/2:-1e9,R2=i<sorted.length-1?(sorted[i+1].w.cx+cx)/2:1e9;
  if(S){const vv=S.vs.filter(v=>v.a<=h.w.cy+h.w.h&&v.b>=h.w.cy);const l=vv.filter(v=>v.c<h.w.x).sort((a,b)=>b.c-a.c)[0],r=vv.filter(v=>v.c>h.w.x+h.w.w).sort((a,b)=>a.c-b.c)[0];if(l)L2=Math.max(L2,l.c);if(r)R2=Math.min(R2,r.c)}
  const cand=nw.filter(w=>!used.has(w)&&w.cx>L2&&w.cx<R2&&w.cy>row.cy+row.h*.6&&w.cy<row.cy+row.h*4.5).sort((a,b)=>a.cy-b.cy);if(!cand.length)return;
  const first=cand[0],line=cand.filter(w=>Math.abs(w.cy-first.cy)<Math.max(w.h,first.h)*.7),ar=line.some(w=>hasAr(w.s));
  const val=line.sort((a,b)=>ar?b.cx-a.cx:a.cx-b.cx).map(w=>String(w.s).normalize("NFKC").trim()).join(" ").replace(/\s+/g," ").replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu,"").trim();if(val)out[h.k]=val});
 return out}

/* ---- dimension labels → rectangles ---- */
function readPieces(cv,S,rects,words){const nums=words.map((w,i)=>({i,v:tokNum(w.s),cx:w.x+w.w/2,cy:w.y+w.h/2,h:Math.max(4,w.h),w}))
  .filter(t=>t.v!==null&&t.v>0);nums.forEach(t=>t.red=redFrac(cv,t.w));
 const inside=(t,r)=>t.cx>r.x0&&t.cx<r.x1&&t.cy>r.y0&&t.cy<r.y1,cands=[];
 rects.forEach((r,ri)=>{const w=r.x1-r.x0,h=r.y1-r.y0,xm=(r.x0+r.x1)/2,ym=(r.y0+r.y1)/2;
  nums.forEach(t=>{if(rects.some((o,oi)=>oi!==ri&&inside(t,o)))return;const th=t.h,big=(t.red>.3?1.6:1)*th*(t.v<10?.3:1);
   const add=(axis,dist)=>cands.push({ri,axis,t,sc:big/(1+dist/(th*1.5))});
   const oh=Math.min(Math.max(.12*h,1.5*th),.3*h),ow=Math.min(Math.max(.12*w,1.5*th),.3*w),ih=Math.max(.2*h,3*th),iw=Math.max(.25*w,3*th);
   if(Math.abs(t.cx-xm)<=.35*w){if(t.cy>=r.y1-ih&&t.cy<=r.y1+oh)add("w",Math.abs(t.cy-r.y1));if(t.cy>=r.y0-oh&&t.cy<=r.y0+ih)add("w",Math.abs(t.cy-r.y0)+th*.5)}
   if(Math.abs(t.cy-ym)<=.35*h&&t.cy>r.y0-oh&&t.cy<r.y1+oh){if(t.cx>=r.x0-ow&&t.cx<=r.x0+iw)add("l",Math.abs(t.cx-r.x0));if(t.cx>=r.x1-iw&&t.cx<=r.x1+ow)add("l",Math.abs(t.cx-r.x1))}})});
 cands.sort((a,b)=>b.sc-a.sc);const got=rects.map(()=>({})),usedT=new Set();
 cands.forEach(c=>{if(usedT.has(c.t.i)||got[c.ri][c.axis])return;got[c.ri][c.axis]=c.t;usedT.add(c.t.i)});
 return rects.map((r,ri)=>{const g=got[ri],pw=r.x1-r.x0,ph=r.y1-r.y0;let l=g.l?g.l.v:null,w=g.w?g.w.v:null,est=false;
  if(l&&!w){w=Math.round(l*pw/ph/5)*5||1;est=true}else if(w&&!l){l=Math.round(w*ph/pw/5)*5||1;est=true}
  const qt=words.find(x=>{const cx=x.x+x.w/2,cy=x.y+x.h/2;return cx>r.x0&&cx<r.x1&&cy>r.y0&&cy<r.y1&&/^[x×*]\s*[\d٠-٩]+$|^[\d٠-٩]+\s*(قطع|قطعة|pcs)$/i.test(String(x.s).trim())}),
   q=qt?parseInt(ND(String(qt.s).replace(/\D/g,"")))||1:1;
  return{l,w,q,est,flag:est||!l||!w,box:r}})}

/* ---- one page / image → header fields + pieces (or null when it is not a drawing) ---- */
function sketchParse(cv,words){const S=lineSegs(cv),rects=findRects(S).sort((a,b)=>(a.y0-b.y0)>Math.min(a.y1-a.y0,b.y1-b.y0)*.5?1:(b.y0-a.y0)>Math.min(a.y1-a.y0,b.y1-b.y0)*.5?-1:a.x0-b.x0);
 const hdr=readHeader(words,S),all=words.map(w=>String(w.s).normalize("NFKC")).join(" "),nall=norm(all).replace(/\s+/g," ");
 hdr.agra=/(^|[^؀-ۿ])(?:[بو]?ال)?اجر[هة](?![؀-ۿ])/.test(nall)||/\bagra\b/i.test(all);
 if(words.length){const si=sketchInfo([toPdfPage(words,cv.height)]);if(!hdr.client&&si.client)hdr.client=si.client;if(!hdr.date&&si.date)hdr.date=si.date;if(!hdr.gtype&&si.thk)hdr.gtype=si.thk}
 if(!hdr.gtype){const m=all.match(THK);if(m)hdr.gtype=m[0]}
 hdr.gtype=fullType(hdr.gtype||"",[hdr.gtype,hdr.note,all].join(" "));
 let pieces=rects.length?readPieces(cv,S,rects,words):[];if(!pieces.some(p=>p.l||p.w))pieces=[];pieces.forEach(p=>{if(!p.l&&!p.w){p.l="";p.w="";p.flag=true}});
 return{hdr,pieces,rects:rects.length}}

/* ---- OCR call returning raw word boxes (top-left origin) ---- */
async function ocrRaw(c){if(!HOST)return null;const blob=await new Promise(r=>c.toBlob(r,"image/png")),j=await hostPost("ocr",blob);if(!(j&&j.ok&&Array.isArray(j.items)))return null;
 return{langs:j.langs||[],words:mergeOcr(j.items.map(i=>({s:String(i.s||"").trim(),x:+i.x,y:+i.y,w:+i.w,h:+i.h,l:i.l||"",n:i.n||0})).filter(i=>i.s))}}
function toPdfPage(words,H){return{tol:10,items:words.map(i=>({s:i.s,x:i.x,y:H-i.y-i.h/2,w:i.w}))}}
async function pageCanvas(pg,scale){const vp=pg.getViewport({scale}),c=document.createElement("canvas");c.width=Math.round(vp.width);c.height=Math.round(vp.height);const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);await pg.render({canvasContext:x,viewport:vp}).promise;return{c,vp}}
async function imgCanvas(file){const url=URL.createObjectURL(file);try{const im=new Image();await new Promise((ok,no)=>{im.onload=ok;im.onerror=no;im.src=url});
 const M=Math.max(im.width,im.height),s=Math.min(2.5,Math.max(.3,2200/M)),c=document.createElement("canvas");c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.imageSmoothingQuality="high";x.drawImage(im,0,0,c.width,c.height);return c}finally{URL.revokeObjectURL(url)}}
const shot=(c,max,q)=>{const s=Math.min(1,max/Math.max(c.width,c.height)),t=document.createElement("canvas");t.width=Math.round(c.width*s);t.height=Math.round(c.height*s);t.getContext("2d").drawImage(c,0,0,t.width,t.height);return t.toDataURL("image/jpeg",q)};

/* ---- the upload pipeline ---- */
batchUpload=async function(files,keep){if(!ordF||!files.length)return;const set=s=>{const p=$("#upProg");if(p)p.textContent=s};const t0=performance.now();
 const all=keep?[...files]:[...files].sort((a,b)=>a.name.localeCompare(b.name,undefined,{numeric:true})),jobs=[];let P=null;
 for(const f of all){if(/pdf$/i.test(f.type)||/\.pdf$/i.test(f.name)){try{P=P||await pdfLib();const doc=await P.getDocument({data:await f.arrayBuffer()}).promise;for(let n=1;n<=doc.numPages;n++)jobs.push({doc,n,name:f.name})}catch(e){toast(t("pdfErr"))}}
  else if(/^image\//.test(f.type)||/\.(png|jpe?g|bmp|gif|webp|tiff?)$/i.test(f.name))jobs.push({img:f,name:f.name})}
 const rows=[],imgs=[],full=[],pgs=[],hdr={},textPages=[],seenCl=[];let done=0,ocrUsed=false,noAr=false,ocrBad=0,cnt=0,found=0;
 for(const j of jobs){done++;set(t("upRun")(D(done),D(jobs.length)));try{let c,words=[];
  if(j.doc){const pg=await j.doc.getPage(j.n),r=await pageCanvas(pg,2);c=r.c;const tc=await pg.getTextContent();
   const items=tc.items.filter(i=>i.str&&i.str.trim());if(items.reduce((a,i)=>a+i.str.trim().length,0)>=20){words=items.map(i=>{const p=r.vp.convertToViewportPoint(i.transform[4],i.transform[5]),fh=Math.hypot(i.transform[2],i.transform[3])*2;let s=i.str.trim();if(ARPF.test(s))s=[...s].reverse().join("").normalize("NFKC");return{s,x:p[0],y:p[1]-fh,w:(i.width||0)*2,h:fh}})}
   else{const o=await ocrAny(c,{f:j.name,p:j.n||1});if(o&&o.words){words=o.words;ocrUsed=true;if(!(o.langs||[]).includes("ar"))noAr=true}else if(HOST)ocrBad++}}
  else{c=await imgCanvas(j.img);const o=await ocrAny(c,{f:j.name,p:j.n||1});if(o&&o.words){words=o.words;ocrUsed=true;if(!(o.langs||[]).includes("ar"))noAr=true}else if(HOST)ocrBad++}
  const pid="pg"+uidn();if(imgs.length<60){imgs.push(shot(c,520,.6));full.push(shot(c,2000,.85));pgs.push({id:pid,name:j.name})}
  const sk=sketchParse(c,words);sbsPage(pid,c,words);Object.entries(sk.hdr).forEach(([k,v])=>{if(v&&!hdr[k])hdr[k]=v});if(cleanClient(sk.hdr.client))seenCl.push(cleanClient(sk.hdr.client));
  if(sk.pieces.length){found+=sk.pieces.length;sk.pieces.forEach(p=>rows.push(Object.assign({type:"",l:p.l||"",w:p.w||"",q:p.q,unit:"m2",pr:"",proc:[],hole:false,flag:p.flag,est:p.est,src:pid},p.win?{win:true}:{},sbsMeta(p,c,pid))))}
  else if(words.length)textPages.push({name:j.name,page:toPdfPage(words,c.height),pid})}catch(e){ocrPageErr(j,e)}}
 // pages without a drawing → table / free-text rows (old parser), unit guessed per file
 const groups=[];textPages.forEach(tp=>{const g=groups.find(x=>x.f===tp.name);if(g)g.p.push(tp.page);else groups.push({f:tp.name,p:[tp.page]})});
 const tp0={};textPages.forEach(tp=>{if(!tp0[tp.name])tp0[tp.name]=tp.pid});groups.forEach(g=>{const res=parseSheet(g.p),u=(res.stmt&&res.stmt.unit)||guessUnit(res.rows),f=u==="mm"?.1:u==="m"?100:u==="dm"?10:1;res.rows.forEach(r=>{const tx=[r.type].concat(Object.values(r.extra||{})).join(" ");rows.push({type:String(r.type||"").trim(),l:+(n0(r.l)*f).toFixed(2),w:+(n0(r.w)*f).toFixed(2),q:Math.max(1,Math.floor(n0(r.q))||1),unit:"m2",pr:"",proc:[],hole:false,flag:!!r.flag||ocrUsed,src:tp0[g.f]||""})});
  const si=sketchInfo(g.p);["client","thk","agra"].forEach(k=>{if(si[k]&&!hdr[k==="thk"?"gtype":k])hdr[k==="thk"?"gtype":k]=si[k]});if(si.iso&&!hdr.date)hdr.date=si.date});
 // sketch units: millimetres when every value is large
 const mx=Math.max(0,...rows.filter(r=>!r.est).map(r=>Math.max(n0(r.l),n0(r.w))));if(found&&mx>650)rows.forEach(r=>{if(r.l)r.l=+(n0(r.l)/10).toFixed(1);if(r.w)r.w=+(n0(r.w)/10).toFixed(1)});
 // header → form fields (never overwrite what the user already typed)
 const dIso=hdr.date?(()=>{const m=DIG(hdr.date).match(/(\d{4})\s*[\/\-.]\s*(\d{1,2})\s*[\/\-.]\s*(\d{1,2})|(\d{1,2})\s*[\/\-.]\s*(\d{1,2})\s*[\/\-.]\s*(\d{2,4})/);if(!m)return"";let y,mo,da;if(m[1]){y=+m[1];mo=+m[2];da=+m[3]}else{da=+m[4];mo=+m[5];y=+m[6];if(y<100)y+=2000}return mo>=1&&mo<=12&&da>=1&&da<=31&&y>=2015&&y<=new Date().getFullYear()+1?`${y}-${pad(mo,2)}-${pad(da,2)}`:""})():"";
 {const ks=[...new Map(seenCl.concat(String(ordF.client||"").trim()?[ordF.client]:[]).map(n=>[nameKey(n),n])).values()];ordF.cmis=ks.length>1?ks:[]}
 {const nm=cleanClient(hdr.client);if(nm&&!String(ordF.client||"").trim()){const c=clients.find(x=>nameKey(x.name)===nameKey(nm));if(c){ordF.client=c.name;ordF.cid=c.id;ordF.cLinked=c.name!==nm?`${nm} → ${c.name}`:"";ordF.cHint=""}else ordF.cHint=nm}}
 if(dIso&&!ordF.dateSet)ordF.date=dIso;if(hdr.gtype&&!String(ordF.gtype||"").trim())ordF.gtype=hdr.gtype;if(hdr.agra&&!ordF.agra){ordF.agra=true;toast(t("agraFound"))}
 const nt=[hdr.note,hdr.wj?`${t("wjT")}: ${hdr.wj}`:"",hdr.hole?`${t("hole")}: ${hdr.hole}`:""].filter(Boolean).join(" — ");if(nt&&!String(ordF.note||"").trim())ordF.note=nt;
 const hc=hdr.count?Math.floor(tokNum(hdr.count)||0):0,pcs=rows.reduce((a,r)=>a+r.q,0);
 if(hc>1&&rows.length===1&&found===1){rows[0].q=hc}else if(hc&&found&&hc!==pcs){rows.forEach(r=>r.flag=true);toast(t("skCount")(D(hc),D(pcs)))}
 ordF.sk={client:hdr.client||"",date:hdr.date||"",thk:hdr.gtype||"",agra:!!hdr.agra,count:hc||"",found};
 ordF.items=ordF.items.filter(it=>n0(it.l)>0||n0(it.w)>0).concat(rows);if(!ordF.items.length)ordF.items=[iBlank()];
 ordF.files=(ordF.files||[]).concat(all.map(f=>f.name)).slice(-80);ordF.imgs=(ordF.imgs||[]).concat(imgs).slice(-60);ordF.full=(ordF.full||[]).concat(full).slice(-60);ordF.pg=(ordF.pg||[]).concat(pgs).slice(-60);ordF.noAr=noAr;
 audit("order upload",`${all.length} files / ${jobs.length} pages → ${rows.length} rows (${found} from drawings) ${Math.round(performance.now()-t0)} ms`);saveDraft();renderOrd();
 set(t("upDone")(D(rows.length),D(jobs.length))+(found?" · "+t("skPieces")(D(found)):""));if(noAr)toast(t("noArOcr"));else if(ocrBad)toast(t("ocrFail"))};

/* ---- order form additions: notes field, estimate marks, Arabic-OCR warning ---- */
const _renderOrdForm=renderOrdForm;renderOrdForm=function(){_renderOrdForm();const o=ordF;if(!o)return;const b=$("#ordBody");if(!b)return;
 const head=b.querySelector(".ohead");if(head&&!b.querySelector("[data-of=note]"))head.insertAdjacentHTML("afterend",`<label class="lbl onote">${t("noteL")}<input type="text" data-of="note" value="${esc(o.note||"")}"${ordLockedOf(o)?" disabled":""}></label>`);
 if(o.noAr){const z=b.querySelector("#upProg");if(z)z.insertAdjacentHTML("afterend",`<div class="alert orange">⚠ ${t("noArOcr")}</div>`)}
 b.querySelectorAll(".otbl tbody tr").forEach((tr,i)=>{const it=o.items[i];if(it&&it.est){tr.classList.add("flag");tr.title=t("skEst")}});
 b.querySelectorAll(".thumbs img").forEach((im,i)=>{im.dataset.vi=i;im.tabIndex=0;im.setAttribute("role","button")});const d=b.querySelector("details.no-print");if(d&&o.imgs&&o.imgs.length)d.open=true};

/* ---- image viewer with zoom (inside the app window) ---- */
let vw={list:[],i:0,z:1};
function openViewer(list,i){vw={list,i,z:0};let v=$("#viewer");if(!v){v=document.createElement("div");v.id="viewer";v.className="no-print";document.body.appendChild(v)}v.hidden=false;drawViewer()}
function drawViewer(){const v=$("#viewer");if(!v)return;const src=vw.list[vw.i];
 v.innerHTML=`<div class="vbar"><button class="ghost" data-vact="prev"${vw.list.length>1?"":" disabled"}>‹</button><span>${D(vw.i+1)} / ${D(vw.list.length)}</span><button class="ghost" data-vact="next"${vw.list.length>1?"":" disabled"}>›</button>
 <button class="ghost" data-vact="out">−</button><button class="ghost" data-vact="in">+</button><button class="ghost" data-vact="fit">${t("vFit")}</button><button class="ghost" data-vact="one">100%</button><button class="big sm" data-vact="close">✕ ${t("vClose")}</button></div>
 <div class="vbox"><img src="${src}" alt="" draggable="false"></div>`;applyZoom()}
function applyZoom(){const im=$("#viewer img");if(!im)return;if(!vw.z){im.style.width="";im.style.maxWidth="100%";im.style.maxHeight="100%";im.classList.add("fit")}else{im.classList.remove("fit");im.style.maxWidth="none";im.style.maxHeight="none";im.style.width=(im.naturalWidth*vw.z||0)+"px"}}
function zoomBy(f){const im=$("#viewer img");if(!im)return;const cur=vw.z||(im.clientWidth/(im.naturalWidth||1));vw.z=Math.max(.1,Math.min(6,cur*f));applyZoom()}
document.addEventListener("click",e=>{const im=e.target.closest&&e.target.closest(".thumbs img,.pgimg");if(im&&!e.target.closest("#viewer")){const box=im.closest(".thumbs,details,.card");
  const list=ordF&&ordF.full&&mode==="ord"&&im.dataset.vi!=null?ordF.full:[...(box||document).querySelectorAll("img.pgimg")].map(x=>x.src),i=im.dataset.vi!=null?+im.dataset.vi:Math.max(0,[...(box||document).querySelectorAll("img.pgimg")].indexOf(im));openViewer(list,Math.min(i,list.length-1));return}
 const b=e.target.closest&&e.target.closest("[data-vact]");if(!b)return;const a=b.dataset.vact;
 if(a==="close")$("#viewer").hidden=true;else if(a==="in")zoomBy(1.25);else if(a==="out")zoomBy(.8);else if(a==="fit"){vw.z=0;applyZoom()}else if(a==="one"){vw.z=1;applyZoom()}
 else if(a==="next"){vw.i=(vw.i+1)%vw.list.length;drawViewer()}else if(a==="prev"){vw.i=(vw.i-1+vw.list.length)%vw.list.length;drawViewer()}});
document.addEventListener("dblclick",e=>{if(e.target.closest&&e.target.closest("#viewer .vbox img")){vw.z?(vw.z=0,applyZoom()):zoomBy(1.6)}});
document.addEventListener("wheel",e=>{if(e.target.closest&&e.target.closest("#viewer .vbox")&&(e.ctrlKey||!vw.z)){e.preventDefault();zoomBy(e.deltaY<0?1.15:.87)}},{passive:false});
let vdrag=null;document.addEventListener("mousedown",e=>{const bx=e.target.closest&&e.target.closest("#viewer .vbox");if(bx&&vw.z){vdrag={x:e.clientX,y:e.clientY,l:bx.scrollLeft,t:bx.scrollTop,bx};e.preventDefault()}});
document.addEventListener("mousemove",e=>{if(vdrag){vdrag.bx.scrollLeft=vdrag.l-(e.clientX-vdrag.x);vdrag.bx.scrollTop=vdrag.t-(e.clientY-vdrag.y)}});document.addEventListener("mouseup",()=>vdrag=null);
document.addEventListener("keydown",e=>{const v=$("#viewer");if(!v||v.hidden)return;if(e.key==="Escape"){v.hidden=true;e.stopPropagation()}else if(e.key==="ArrowLeft"||e.key==="ArrowRight"){const b=$(`[data-vact=${(e.key==="ArrowLeft")===(lang==="ar")?"next":"prev"}]`);if(b)b.click()}else if(e.key==="+"||e.key==="=")zoomBy(1.25);else if(e.key==="-")zoomBy(.8)},true);

/* ---- full glass type: thickness written the shop way + descriptor found on the sketch (never invented) ---- */
const GDESC=["خطوط","لوجو","سادة","طباعة"];
const DESC_RE=/(خطوط|مخطط|لوجو|logo|سادة|سادا|سادَة|plain|striped|lines|طباعة|طباعه|print)/i,DESC_MAP={"طباعه":"طباعة","print":"طباعة","مخطط":"خطوط","logo":"لوجو","سادا":"سادة","سادَة":"سادة","plain":"سادة","striped":"خطوط","lines":"خطوط"};
function fullType(g,ctx){const m=String(g||"").match(THK)||String(ctx||"").match(THK);if(!m)return String(g||"").trim();const n=ND(m[1]).replace(",",".");
 const d=String(g||"").match(DESC_RE)||String(ctx||"").match(DESC_RE),w=d?(DESC_MAP[d[1].toLowerCase()]||d[1]):"";return(n+" مم"+(w?" "+w:"")).trim()}

/* ---- file picker window (inside the app): add, reorder, remove, then read ---- */
let pickF=[];
function openPicker(){pickF.forEach(f=>f.url&&URL.revokeObjectURL(f.url));pickF=[];drawPicker()}
function pickAdd(list){[...list].forEach(f=>{if(/pdf$/i.test(f.type)||/\.pdf$/i.test(f.name)||/^image\//.test(f.type)||/\.(png|jpe?g|bmp|gif|webp|tiff?)$/i.test(f.name))pickF.push({file:f,url:/^image\//.test(f.type)?URL.createObjectURL(f):""})});drawPicker()}
function closePicker(){const m=$("#pickM");if(m)m.hidden=true}
function drawPicker(){let m=$("#pickM");if(!m){m=document.createElement("div");m.id="pickM";m.className="no-print";document.body.appendChild(m)}m.hidden=false;
 m.innerHTML=`<div class="pbox" role="dialog" aria-modal="true"><div class="hh"><h2>📎 ${t("pickT")}</h2><button class="x" data-pkm="close" aria-label="${t("cancel")}">✕</button></div>
 <div class="dropz pdz" data-pkm="add"><b>${t("dropHere")}</b><small>${t("upHint")}</small></div>
 <div class="plist">${pickF.length?pickF.map((f,i)=>`<div class="pf2"><span class="pn">${D(i+1)}</span>${f.url?`<img src="${f.url}" alt="">`:`<span class="pdfi">PDF</span>`}<span class="nm">${esc(f.file.name)}</span><button class="ghost sm2" data-pkm="up" data-i="${i}"${i?"":" disabled"}>▲</button><button class="ghost sm2" data-pkm="down" data-i="${i}"${i<pickF.length-1?"":" disabled"}>▼</button><button class="x" data-pkm="rm" data-i="${i}">✕</button></div>`).join(""):`<p class="hint">${t("pickEmpty")}</p>`}</div>
 <div class="tb"><button class="ghost" data-pkm="add">+ ${t("pickAdd")}</button><button class="big sm" data-pkm="read"${pickF.length?"":" disabled"}>⚡ ${t("pickRead")}</button><button class="ghost" data-pkm="close">${t("cancel")}</button></div></div>
 <input type="file" id="pickIn" multiple accept="image/*,application/pdf,.pdf" hidden>`}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-pkm]");if(!b)return;const a=b.dataset.pkm,i=+b.dataset.i;
 if(a==="close")closePicker();else if(a==="add")$("#pickIn").click();else if(a==="rm"){const f=pickF.splice(i,1)[0];if(f&&f.url)URL.revokeObjectURL(f.url);drawPicker()}
 else if(a==="up"&&i>0){[pickF[i-1],pickF[i]]=[pickF[i],pickF[i-1]];drawPicker()}else if(a==="down"&&i<pickF.length-1){[pickF[i+1],pickF[i]]=[pickF[i],pickF[i+1]];drawPicker()}
 else if(a==="read"&&pickF.length){const fl=pickF.map(f=>f.file);closePicker();batchUpload(fl,true)}});
document.addEventListener("change",e=>{if(e.target.id==="pickIn"&&e.target.files.length){pickAdd(e.target.files);e.target.value=""}});
document.addEventListener("keydown",e=>{const m=$("#pickM");if(e.key==="Escape"&&m&&!m.hidden){closePicker();e.stopPropagation()}},true);

/* ---- Manager alert banner at the top of the screen ---- */
function showBanner(items){if(!isMgr()||!items||!items.length)return;let b=$("#ntfBan");if(!b){b=document.createElement("div");b.id="ntfBan";document.body.appendChild(b)}
 const x=items[items.length-1],low=items.some(i=>i.k==="low");b.className="no-print"+(low?" low":"");b.hidden=false;b.setAttribute("role","alert");
 b.innerHTML=`<span class="bi">${low?"⚠":"🔔"}</span><div class="bt"><b>${esc(x.k==="low"?t("ntfLow"):x.k==="sum"?t("ntfSum"):x.by+" · "+x.act)}</b><span>${esc(x.k==="sum"?x.act:x.d)}</span>${items.length>1?`<small>${t("banMore")(D(items.length-1))}</small>`:""}</div><button class="big sm" data-act="banview">${t("banView")}</button><button class="x" data-act="banx" aria-label="${t("vClose")}">✕</button>`}
function hideBanner(){const b=$("#ntfBan");if(b)b.hidden=true}
/* the upload area is a box, not a button: open the picker on click or Enter/Space */
document.addEventListener("click",e=>{const z=e.target.closest&&e.target.closest(".dropz[data-act]");if(z&&!e.target.closest("button")&&ACT[z.dataset.act])ACT[z.dataset.act](z.dataset,z)});
document.addEventListener("keydown",e=>{const z=e.target.closest&&e.target.closest(".dropz[data-act]");if(z&&(e.key==="Enter"||e.key===" ")){e.preventDefault();if(ACT[z.dataset.act])ACT[z.dataset.act](z.dataset,z)}});

/* ---- generic choice dialog (inside the app window) ---- */
function choose(msg,opts){return new Promise(res=>{let m=$("#chM");if(!m){m=document.createElement("div");m.id="chM";document.body.appendChild(m)}m.className="no-print";m.hidden=false;
 m.innerHTML=`<div class="pbox" role="dialog" aria-modal="true"><p class="chq">${esc(msg)}</p><div class="chb">${opts.map((o,i)=>`<button class="${i===0?"big sm":"ghost"}" data-ch="${i}">${esc(o)}</button>`).join("")}<button class="ghost" data-ch="-1">${t("cancel")}</button></div></div>`;
 const done=k=>{m.hidden=true;m.removeEventListener("click",h);document.removeEventListener("keydown",kh,true);res(k)},h=e=>{const b=e.target.closest("[data-ch]");if(b)done(+b.dataset.ch)},kh=e=>{if(e.key==="Escape"){e.stopPropagation();done(-1)}};
 m.addEventListener("click",h);document.addEventListener("keydown",kh,true);const f=m.querySelector("[data-ch]");if(f)f.focus()})}

/* ---- remove an uploaded page image (optionally with the rows read from it) ---- */
async function pgRemove(i){const o=ordF;if(!o||!o.imgs||!o.imgs[i]||ordLockedOf(o))return;const pg=(o.pg||[])[i],has=!!(pg&&o.items.some(it=>it.src===pg.id));
 const k=has?await choose(t("pgRmQ"),[t("pgRmRows"),t("pgRmOnly")]):await choose(t("pgRmQ1"),[t("pgRm")]);if(k<0)return;
 let removed=0;if(has&&k===0){const before=o.items.length;o.items=o.items.filter(it=>it.src!==pg.id);removed=before-o.items.length;if(!o.items.length)o.items=[iBlank()]}
 o.imgs.splice(i,1);if(o.full)o.full.splice(i,1);if(o.pg)o.pg.splice(i,1);if(pg&&!(o.pg||[]).some(x=>x.name===pg.name))o.files=(o.files||[]).filter(f=>f!==pg.name);
 audit("order page remove",`${pg?pg.name:"#"+(i+1)}${removed?` (+${removed} rows)`:""}`);saveDraft();renderOrd()}

/* ---- stock: show the main sheet size; other suitable sizes only on request ---- */
let useOthers={},othOff={};
const mainOf=a=>a.slice().sort((x,y)=>(Math.floor(n0(y.qty))>0)-(Math.floor(n0(x.qty))>0)||n0(y.w)*n0(y.h)-n0(x.w)*n0(x.h)||n0(y.qty)-n0(x.qty))[0];
function suitable(a,main){const its=st.panels.filter(p=>num(p.w)&&num(p.h)).map(p=>({w:mm(p.w),h:mm(p.h)})),rot=$("#rot")?$("#rot").checked:true;
 return a.filter(x=>x!==main&&Math.floor(n0(x.qty))>0&&(its.length?Math.floor(n0(x.qty))-retBack(x.id)>0&&its.some(it=>pieceFit([{w:mm(x.w),h:mm(x.h)}],it,rot)):false))}
autoSel=function(){const a=stockOfType(),m=mainOf(a);if(!m){selSheets=new Set();return}const s2=new Set([m.id]);if(useOthers[cutType]===true)suitable(a,m).forEach(x=>{if(!(othOff[cutType]||new Set()).has(x.id))s2.add(x.id)});selSheets=s2};
const _renderType=renderType;renderType=function(){_renderType();if(!cutType)return;const box=$("#avail");if(!box)return;const a=stockOfType(),m=mainOf(a);if(!m)return;
 const sug=suitable(a,m),on=useOthers[cutType],q=x=>Math.max(0,Math.floor(n0(x.qty))),lab=x=>`${cm(mm(x.w))}×${cm(mm(x.h))} ${t("cmU")}`;
 if(on===true){let ch=false;sug.forEach(x=>{if(!selSheets.has(x.id)&&!(othOff[cutType]||new Set()).has(x.id)){selSheets.add(x.id);ch=true}});[...selSheets].forEach(id=>{if(id!==m.id&&!sug.some(x=>x.id===id)){selSheets.delete(id);ch=true}});if(ch)setTimeout(auto,0)}
 box.innerHTML=`<div class="av"><div class="avh">${t("avail")}</div><div class="mainsz${q(m)<=0?" zero":""}"><span>${t("mainSz")}</span><b>${cm(mm(m.w))}×${cm(mm(m.h))}</b><span>${t("cmU")}</span><i>× ${D(q(m))}</i>${q(m)<=0?`<i class="zt">${t("zeroTag")}</i>`:""}</div></div>
 ${sug.length?(on===true?`<div class="alert green2">✅ ${t("othUsed")(D(sug.length))} <button class="ghost sm2" data-act="othoff">${t("othNo")}</button></div><div class="szl">${sug.map(x=>{const sel=selSheets.has(x.id);return`<label class="sz${sel?" on":""}"><input type="checkbox" data-sel="${esc(x.id)}" ${sel?"checked":""}><span class="szn">${lab(x)}</span><b>×${D(q(x))}</b></label>`}).join("")}</div>`
  :on===false?`<button class="link" data-act="othon">💡 ${t("othShow")(D(sug.length))}</button>`
  :`<div class="alert orange othq">💡 ${t("othAvail")(D(sug.length),sug.slice(0,4).map(lab).join("، ")+(sug.length>4?"…":""))}<div class="tb"><button class="big sm" data-act="othon">${t("othYes")}</button><button class="ghost" data-act="othoff">${t("othNo")}</button></div></div>`):""}
 <p class="hint">${t("cutNote")}</p>`};
document.addEventListener("change",e=>{const el=e.target;if(el.dataset&&el.dataset.sel&&cutType){const s2=othOff[cutType]||(othOff[cutType]=new Set());if(el.checked)s2.delete(el.dataset.sel);else s2.add(el.dataset.sel)}});
const _renderOut2=renderOut;renderOut=function(){_renderOut2();if(mode==="c"&&cutType)renderType()};

/* ---- Accountant may add new Securit accessories (from the read-only / pull page); no edit, delete or price ---- */
const _renderAcc=renderAcc;renderAcc=function(){_renderAcc();if(mode!=="acr"||!me||me.role!=="accountant")return;const v=$("#pageView");if(!v||$("#ad_desc"))return;
 v.insertAdjacentHTML("afterbegin",`<div class="card no-print"><h2>${t("accAdd")}</h2><div class="af2"><input type="text" inputmode="decimal" id="ad_qty" data-ad="qty" value="1" aria-label="${t("aQty")}" placeholder="${t("aQty")}"><input type="text" id="ad_desc" data-ad="desc" placeholder="${t("aDesc")}"><input type="text" id="ad_brand" data-ad="brand" list="brandList" placeholder="${t("aBrand")}"><input type="text" id="ad_color" data-ad="color" list="colorList" placeholder="${t("aColor")}"><button class="ghost add" data-act="accadd">+ ${t("add")}</button></div></div>`)};

/* ---- Admin only: backup file, upload & restore, wipe all data (only after a fresh backup) ---- */
let wipeBk=null;
const _renderAdm2=renderAdm;renderAdm=function(){_renderAdm2();const v=$("#pageView");if(!v||!isAdmin())return;const fresh=wipeBk&&Date.now()-wipeBk.at<15*60000;
 v.insertAdjacentHTML("beforeend",`<div class="card dangerc"><h2>🗄 ${t("dataT")}</h2>${HOST?"":`<p class="alert orange">${t("desktopOnly")}</p>`}
 <div class="tb"><button class="ghost" data-act="bkfile">📦 ${t("bkFileB")}</button><button class="ghost" data-act="bkup">⬆ ${t("bkUpB")}</button></div><p class="hint">${t("bkUpHint")}</p><p class="hint" id="bkPath"></p>
 <input type="file" id="bkUpIn" accept=".mgbak" hidden>
 <div class="wipe"><h3>🗑 ${t("wipeT")}</h3><p class="hint">${t("wipeHint")}</p>
  <div class="tb"><button class="ghost" data-act="wipebk">💾 ${t("wipeStep1")}</button>${fresh?`<span class="okt">✔ ${t("wipeBkOk")(esc(wipeBk.name))}</span>`:""}</div>
  <p class="lbl">${t("wipeStep2")}: <b>«${t("wipePhrase")}»</b></p>
  <label class="lbl chkl"><input type="checkbox" id="wipeU"${fresh?"":" disabled"}> ${t("wipeUsers")}</label>
  <div class="tb"><input type="text" id="wipePh" placeholder="${t("wipePhrase")}" autocomplete="off"${fresh?"":" disabled"}><input type="password" id="wipePw" placeholder="${t("pass")}" autocomplete="off"${fresh?"":" disabled"}><button class="big sm danger" data-act="wipego"${fresh?"":" disabled"}>🗑 ${t("wipeB")}</button></div></div></div>`)};
async function bkFile(){if(!isAdmin())return;if(!HOST){toast(t("desktopOnly"));return}const r=await hostPost("backup-file",core.backupDir||"");
 if(r&&r.ok){audit("backup file",r.path);const p=$("#bkPath");if(p)p.textContent=t("bkFileOk")(r.path);toast(t("bkFileOk")(r.path))}else toast(t("bkFail"))}
async function bkUpload(f){if(!isAdmin()||!f)return;if(!HOST){toast(t("desktopOnly"));return}if(!(await askConfirm(t("bkUpQ")(f.name),t("restore"))))return;
 const safe=await backupNow();if(!(safe&&safe.ok)){toast(t("bkFail"));return}audit("backup upload restore",`${f.name} (safety backup ${safe.name})`);await flushAudit();
 let r=null;try{const x=await fetch("backup-upload",{method:"POST",body:await f.arrayBuffer()});r=await x.json()}catch(e){r=null}
 if(r&&r.ok){toast(t("bkUpOk")(D(r.files)));setTimeout(()=>location.reload(),1200)}else toast(r&&r.why==="machine"?t("bkUpMachine"):r&&(r.why==="format"||r.why==="file")?t("bkUpBad"):t("bkFail"))}
async function wipeBackup(){if(!isAdmin())return;if(!HOST){toast(t("desktopOnly"));return}const r=await backupNow();if(r&&r.ok){wipeBk={name:r.name,at:Date.now()};audit("backup before wipe",r.name);renderAdm()}else toast(t("bkFail"))}
async function wipeGo(){if(!isAdmin())return;if(!wipeBk||Date.now()-wipeBk.at>=15*60000){toast(t("wipeNeedBk"));return}
 if(($("#wipePh").value||"").trim()!==t("wipePhrase")){toast(t("wipeBadPhrase"));return}const pw=$("#wipePw").value;if(!pw||!meCred||!ceq(await pbk(pw,meCred.salt),meCred.hash)){toast(t("badLogin"));audit("wipe refused","bad password");return}
 const ku=!!($("#wipeU")&&$("#wipeU").checked);if(!(await askConfirm(t("wipeQ"),t("wipeB"))))return;await flushAudit();flushPending();
 const r=await hostPost("wipe-all",(core.backupDir||"")+"\n"+wipeBk.name);
 if(r&&r.ok){if(ku){users=users.filter(u=>u.role==="admin");await store.set("users",JSON.stringify(users),true);await rmw("uidx",[],a=>a.filter(u=>u.role==="admin"))}
  wipeBk=null;audit("data wipe",`all data wiped after backup ${r.files} files${ku?" + other users":""}`);await flushAudit();toast(t("wipeDone")(D(r.files)));setTimeout(()=>location.reload(),1500)}else toast(r&&r.why==="old"?t("wipeOld"):t("bkFail"))}
Object.assign(ACT,{bkfile:()=>bkFile(),bkup:()=>{const i=$("#bkUpIn");if(i)i.click()},wipebk:()=>wipeBackup(),wipego:()=>wipeGo()});
document.addEventListener("change",e=>{if(e.target.id==="bkUpIn"&&e.target.files.length){const f=e.target.files[0];e.target.value="";bkUpload(f)}});

/* ---- Enter in data-entry tables: next cell, and from the last cell a new row (focus on its first size field) ---- */
const ROWTABLES="#oItems,#oWj,#oWo,#oEx,#dimTbl";
document.addEventListener("keydown",e=>{if(e.key!=="Enter"||e.shiftKey||e.ctrlKey||e.metaKey||e.altKey)return;const el=e.target;if(!el||!el.closest)return;
 const tb=el.closest(ROWTABLES)||(el.dataset&&el.dataset.g==="dim"?el.closest("table"):null);if(!tb||!(el.tagName==="INPUT"||el.tagName==="SELECT")||el.type==="checkbox")return;
 e.preventDefault();e.stopPropagation();const tr=el.closest("tr"),cells=[...tr.querySelectorAll("input:not([type=checkbox]):not([disabled]),select:not([disabled])")],i=cells.indexOf(el);
 if(i>=0&&i<cells.length-1){cells[i+1].focus();if(cells[i+1].select)cells[i+1].select();return}
 const rows=[...tb.querySelectorAll("tbody tr")],ri=rows.indexOf(tr),nx=rows.slice(ri+1).find(r=>r.querySelector("input:not([disabled])"));
 const first=r=>r.querySelector('[data-f="l"]:not([disabled]),[data-f="m"]:not([disabled]),[data-f="n"]:not([disabled]),input:not([disabled])');
 if(nx){const f=first(nx);if(f){f.focus();if(f.select)f.select()}return}
 const filled=cells.some(c=>c.tagName==="INPUT"&&String(c.value).trim()!=="");if(!filled)return;
 if(el.closest("#oItems")){ordF.items.push(iBlank());saveDraft();renderOrd();focusLast("#oItems")}
 else if(el.closest("#oWj")){ordF.wj.push({m:"",pr:""});renderOrd();focusLast("#oWj")}
 else if(el.closest("#oWo")){(ordF.wo=ordF.wo||[]).push({n:"",pr:""});renderOrd();focusLast("#oWo")}
 else if(el.closest("#oEx")){ordF.ex.push({name:"",pr:""});renderOrd();focusLast("#oEx")}
 else{dim.rows.push(dimBlank());renderDim();const f=document.querySelector(`[data-dr="${dim.rows.length-1}"][data-f="l"]`);if(f)f.focus()}},true);
function focusLast(sel){const rows=[...document.querySelectorAll(sel+" tbody tr")],r=rows[rows.length-1];if(!r)return;const f=r.querySelector('[data-f="l"],[data-f="m"],[data-f="n"],[data-f="name"],input');if(f)f.focus()}

/* ---- power-cut safety: the cutting screen's unsaved inputs are saved every step and offered back after a crash ---- */
let wipT;
function wipSave(){if(!me||!(mode==="q"||mode==="c"))return;clearTimeout(wipT);wipT=setTimeout(()=>{const has=st.panels.some(p=>num(p.w)&&num(p.h));
 if(!has){dbSet(uk("wip"),{},true);return}dbSet(uk("wip"),{mode,sheets:st.sheets,panels:st.panels,jobName,ordNo,gType,cutType,ts:new Date().toISOString()},true)},250)}
document.addEventListener("input",e=>{if(e.target.dataset&&e.target.dataset.l||["jobName","ordNo","gtype"].includes(e.target.id))wipSave()});
const _addHistW=addHist;addHist=function(){_addHistW();if(me)dbSet(uk("wip"),{},true)};
const _resetAllW=resetAll;resetAll=function(){_resetAllW();if(me)dbSet(uk("wip"),{},true)};
async function wipOffer(){const w=await dbGet(uk("wip"),{});if(!w||!Array.isArray(w.panels)||!w.panels.some(p=>num(p.w)&&num(p.h)))return;let b=$("#wipBar");if(!b){b=document.createElement("div");b.id="wipBar";b.className="no-print";document.body.appendChild(b)}b.hidden=false;
 b.innerHTML=`<span>💾 ${t("wipKeep")} <small>${dtf(w.ts)}</small></span><button class="big sm" data-act="wipyes">${t("wipRestore")}</button><button class="ghost" data-act="wipno">${t("wipDrop")}</button>`;wipOffer.w=w}
Object.assign(ACT,{wipyes:()=>{const w=wipOffer.w;$("#wipBar").hidden=true;if(!w)return;if(w.mode==="c"&&w.cutType)setMode("c");else setMode("q");st.sheets=w.sheets&&w.sheets.length?w.sheets:st.sheets;st.panels=w.panels;jobName=w.jobName||"";ordNo=w.ordNo||"";gType=w.gType||"";
  const a=$("#jobName"),b=$("#ordNo"),c=$("#gtype");if(a)a.value=jobName;if(b)b.value=ordNo;if(c)c.value=gType;if(w.mode==="c"&&w.cutType){const i=ddTypes.findIndex(x=>x.type===w.cutType);if(i>=0)pickType(i)}renderRows();auto();audit("recover unsaved work",w.ts)},
 wipno:()=>{$("#wipBar").hidden=true;dbSet(uk("wip"),{},true)}});
const _startSessW=startSession;startSession=async function(u){await _startSessW(u);setTimeout(wipOffer,300)};
const _logoutW=logout;logout=async function(){const b=$("#wipBar");if(b)b.hidden=true;await _logoutW()};

/* ---- Admin: choose the folders for backups, invoices and PDF exports ---- */
const _renderAdm3=renderAdm;renderAdm=function(){_renderAdm3();const v=$("#pageView");if(!v||!isAdmin())return;["co_bk","cs_ar"].forEach(id=>{const i=$("#"+id),l=i&&i.closest("label");if(l)l.hidden=true});
 const row=(id,lbl,val)=>`<label class="lbl fold">${lbl}<span class="pf"><input type="text" id="${id}" value="${esc(val||"")}" dir="ltr" placeholder="Documents\\..."><button class="ghost" data-act="pickdir" data-f="${id}">📁 ${t("pickB")}</button></span></label>`;
 const card=`<div class="card"><h2>📂 ${t("foldT")}</h2>${row("fd_bk",t("fBk"),core.backupDir)}${row("fd_ar",t("fArch"),core.archiveDir)}${row("fd_pdf",t("fPdf"),core.pdfDir)}<p class="hint">${t("fHint")}</p><div class="tb"><button class="big sm" data-act="foldsave">💾 ${t("save")}</button></div></div>`;
 const dc=v.querySelector(".dangerc");if(dc)dc.insertAdjacentHTML("beforebegin",card);else v.insertAdjacentHTML("beforeend",card)};
async function foldSave(){if(!isAdmin())return;const vals={backupDir:$("#fd_bk").value.trim(),archiveDir:$("#fd_ar").value.trim(),pdfDir:$("#fd_pdf").value.trim()};
 if(HOST)for(const p of Object.values(vals)){if(!p)continue;const r=await hostPost("dircheck",p);if(!(r&&r.ok)){toast(t("fBad")(p));return}}
 Object.assign(core,vals);const a=$("#co_bk");if(a)a.value=core.backupDir;const b=$("#cs_ar");if(b)b.value=core.archiveDir;saveCore();audit("save folders",JSON.stringify(vals));toast(t("saved"))}
Object.assign(ACT,{foldsave:()=>foldSave(),pickdir:d=>{if(!(window.chrome&&window.chrome.webview)){toast(t("desktopOnly"));return}const i=$("#"+d.f);window.chrome.webview.postMessage(`pickdir|${d.f}|${(i&&i.value||"").replace(/\|/g,"")}`)}});
if(window.chrome&&window.chrome.webview)window.chrome.webview.addEventListener("message",e=>{const m=String(e.data||"");if(m.startsWith("pickdir-ok|")){const p=m.split("|"),i=$("#"+p[1]);if(i){i.value=p.slice(2).join("|");i.focus()}}});

/* ================= v12 ================= */
Object.assign(L.ar,{tCl:"العملاء",tStg:"الحفظ والنسخ",stgFoldNote:"اختر أماكن الحفظ. اترك الخانة فارغة لاستخدام المجلد الافتراضي داخل المستندات.",stgBkT:"النسخ الاحتياطية",bkNowB:"نسخة احتياطية الآن",bkNone:"لا توجد نسخ بعد.",bkFilesN:"عدد الملفات",bkAt:"التاريخ والوقت",
 stgMonT:"أرشيف الشهور",monAuto:"عند بداية كل شهر يُحفظ أرشيف الشهر السابق تلقائيًا داخل مجلد النسخ الاحتياطية: نسخة احتياطية كاملة + ملفات PDF مرتبة حسب الصفحات (حساب المصنع، المديونيات، الأوامر، العملاء ← اسم العميل ← الفواتير المنتهية).",monArchB:"حفظ أرشيف الشهر الآن",monFolder:"المجلد",
 monArchQ:m=>`حفظ أرشيف ${m} الآن؟ (يُستبدل أي أرشيف سابق لنفس الشهر)`,monRun:m=>`⏳ جاري حفظ أرشيف ${m}…`,monOk:(m,n)=>`✔ تم حفظ أرشيف ${m}: ${n} ملف`,monFail:"تعذّر حفظ الأرشيف.",monDoneAt:"آخر حفظ",stgAdminOnly:"استعادة النسخ ومسح البيانات وإدارة المستخدمين متاحة للمدير العام فقط من صفحة الإدارة.",
 clOrdT:"أوامر العميل",oViewB:"عرض",oROnote:"🔒 عرض فقط — تعديل الأمر من صفحة الأمر فقط.",oToOrd:"فتح في صفحة الأمر",oViewClose:"إغلاق",clClosedSh:"الكشوف المغلقة",oStored:"القيمة المسجّلة في الحساب",clPick:"ابحث عن العميل أو اختره لعرض كشف الحساب والأوامر.",
 ccT:"إضافة المقاسات إلى حساب عميل",ccClient:"اسم العميل",ccRate:"سعر المتر",ccAdd:"إضافة إلى حساب العميل",ccUpd:"تحديث في حساب العميل",ccOk:n=>`✔ تمت إضافة المقاسات إلى حساب ${n}`,ccPdf:"PDF فاتورة",ccInv:"فاتورة مقاسات",ccNeedCl:"اكتب اسم العميل أولاً.",ccNeedPr:"أدخل سعر المتر أو سعر كل مقاس.",ccLine:"مقاسات من المخزن",ccClosed:"هذه المقاسات داخل فاتورة مغلقة بالفعل.",ccIn:n=>`مضافة إلى حساب: ${n}`,ccNone:"أدخل المقاسات أولاً.",ccPcM:"م² للقطعة",ccTotM:"إجمالي م²"});
Object.assign(L.en,{tCl:"Clients",tStg:"Storage & backups",stgFoldNote:"Choose where files are saved. Leave a field empty to use the default folder in Documents.",stgBkT:"Backups",bkNowB:"Back up now",bkNone:"No backups yet.",bkFilesN:"Files",bkAt:"Date & time",
 stgMonT:"Monthly archives",monAuto:"At the start of each month the previous month is archived automatically inside the backups folder: a full backup + PDFs organised by page (Factory account, Receivables, Orders, Clients → client name → closed invoices).",monArchB:"Archive month now",monFolder:"Folder",
 monArchQ:m=>`Archive ${m} now? (any earlier archive of this month is replaced)`,monRun:m=>`⏳ Archiving ${m}…`,monOk:(m,n)=>`✔ ${m} archived: ${n} files`,monFail:"Could not save the archive.",monDoneAt:"Last saved",stgAdminOnly:"Restoring backups, wiping data and managing users are Admin-only (Admin page).",
 clOrdT:"Client orders",oViewB:"View",oROnote:"🔒 View only — orders are edited from the Orders page only.",oToOrd:"Open in Orders page",oViewClose:"Close",clClosedSh:"Closed sheets",oStored:"Amount recorded in the account",clPick:"Search for or pick a client to see the account statement and orders.",
 ccT:"Add the sizes to a client account",ccClient:"Client name",ccRate:"Price per m²",ccAdd:"Add to client account",ccUpd:"Update in client account",ccOk:n=>`✔ Sizes added to ${n}'s account`,ccPdf:"Invoice PDF",ccInv:"Sizes invoice",ccNeedCl:"Type the client name first.",ccNeedPr:"Enter the price per m² or a price for each size.",ccLine:"Sizes cut from stock",ccClosed:"These sizes are already in a closed invoice.",ccIn:n=>`Added to account: ${n}`,ccNone:"Enter the sizes first.",ccPcM:"m² / piece",ccTotM:"Total m²"});
TD.stg=["🗂","tStg"];
["accountant","manager","admin"].forEach(r=>{if(!RT[r].includes("stg"))RT[r].push("stg")});
PAGES.push("stg");
const FN={fac:"حساب المصنع",rcv:"المديونيات",cl:"العملاء",ord:"الأوامر",done:"الفواتير المنتهية"};
const fsafe=s=>String(s||"").replace(/[\\/:*?"<>|]/g,"-").replace(/\s+/g," ").trim();
const monFolder=ym=>`${ym} ${MONTHS.ar[+ym.slice(5,7)-1]} ${ym.slice(0,4)}`;
const prevYm=ym=>{let y=+ym.slice(0,4),m=+ym.slice(5,7)-1;if(m<1){m=12;y--}return`${y}-${String(m).padStart(2,"0")}`};

/* ---- silent PDF into a folder tree (host writes it, no dialog) ---- */
let archWait=null,archHooked=false;
function archHook(){if(archHooked||!(window.chrome&&window.chrome.webview))return;archHooked=true;
 window.chrome.webview.addEventListener("message",e=>{const m=String(e.data||"");if(!archWait)return;if(m.startsWith("pdfarch-ok|")){const f=archWait;archWait=null;f(m.slice(11))}else if(m==="pdfarch-fail"){const f=archWait;archWait=null;f(null)}})}
async function archPdf(title,html,orient,kind,root,rel,file,ow){if(!(window.chrome&&window.chrome.webview))return null;archHook();
 $("#printArea").innerHTML=phead(title)+html;document.body.classList.add("pa");$("#pgcss").textContent=`@page{size:A4 ${orient};margin:0}`;await imgsReady();
 const clean=s=>String(s||"").replace(/\|/g," ");
 const r=await new Promise(res=>{const to=setTimeout(()=>{if(archWait===res){archWait=null;res(null)}},60000);archWait=v=>{clearTimeout(to);res(v)};
  window.chrome.webview.postMessage(`pdfarch|${orient}|${kind}|${clean(root)}|${clean(rel)}|${clean(file)}|${ow?"1":"0"}`)});
 endDoc();return r}

/* closed invoice → <archive>\<client>\الفواتير المنتهية\<client> - <closing date>.pdf */
archiveInvoice=async function(cid,no,silent){const c=clients.find(x=>x.id===cid);if(!c)return;if(!(window.chrome&&window.chrome.webview)){if(!silent)toast(t("archDesk"));return}
 const d=cl.cur===cid&&cl.data?cl.data:await cData(cid),A=acctOf(d),v=A.invs.find(x=>x.no===no)||openInv(A),doc=acctDoc(cid,v.no,d);if(!doc)return;
 const nm=fsafe(c.name),p=await archPdf(doc.title,doc.html,"portrait","ar",core.archiveDir||"",`${nm}/${FN.done}`,`${nm} - ${lymd(v.closedAt||Date.now())}`,false);
 if(p){audit("invoice archive",p);if(!silent)toast(t("archOk")(p))}else if(!silent)toast(t("pdfFail"))};
const _acctDoc3=acctDoc;acctDoc=function(cid,invNo,dd){if(!dd)return _acctDoc3(cid,invNo);const keep=cl.data;cl.data=dd;try{return _acctDoc3(cid,invNo)}finally{cl.data=keep}};

/* ---- monthly archive: backup + PDFs per page, inside "<yyyy-mm> <month> <yyyy>" ---- */
let archBusy=false;
function rcvDocFor(ym,co){const cur=esc(core.currency),R=[];let a=0,b=0,c2=0;
 Object.values(cidx).forEach(x=>{const lm=n0(x.m&&x.m[ym]),cm2=n0(x.mc&&x.mc[ym]),rm=x.mr&&x.mr[ym]!==undefined?n0(x.mr[ym]):null;if(!lm&&!cm2&&!rm)return;a+=lm;b+=cm2;c2+=rm||0;R.push([esc(x.name),fmt(lm),fmt(cm2),fmt(rm||0)])});
 R.sort((p,q)=>p[0].localeCompare(q[0],"ar"));const coll=co.filter(x=>ymOf(lymd(x.ts))===ym);
 return{title:`${t("rcvT")} — ${ymLbl(ym)}`,html:ptable([t("oClient"),t("totAcc"),t("recv"),t("remain")],R,`<tr><td>${t("total")}</td><td>${fmt(a)}</td><td>${fmt(b)}</td><td>${fmt(c2)} ${cur}</td></tr>`)+
  (coll.length?`<h3 class="pth">${t("rcvColl")}</h3>`+ptable([t("atT"),t("oClient"),t("payMethod"),t("recv")],coll.map(x=>[dtf(x.ts),esc(x.client),esc(pmOf(x)==="none"?(x.note||t("pm_none")):t("pm_"+pmOf(x))),fmt(x.amt)]),`<tr><td colspan="3">${t("total")}</td><td>${fmt(coll.reduce((s,x)=>s+n0(x.amt),0))} ${cur}</td></tr>`):"")}}
function ordDocFor(ym){const L2=sord.filter(o=>ymOf(o.date)===ym).sort((a,b)=>String(a.date).localeCompare(String(b.date)));
 return{title:`${t("oList")} — ${ymLbl(ym)}`,html:ptable([t("ordNo"),t("oClient"),t("oDate"),t("oType"),t("sPcs"),t("sM2"),t("sTot")],L2.map(o=>[esc(D(o.no)),esc(o.client),D(o.date),esc(o.gtype||""),D(o.pcs),fmt(o.m2),fmt(o.ctot)]),
  `<tr><td colspan="4">${t("total")}</td><td>${D(L2.reduce((a,o)=>a+n0(o.pcs),0))}</td><td>${fmt(L2.reduce((a,o)=>a+n0(o.m2),0))}</td><td>${fmt(L2.reduce((a,o)=>a+n0(o.ctot),0))} ${esc(core.currency)}</td></tr>`)}}
async function monthArchive(ym,manual){if(archBusy)return;if(!HOST||!(window.chrome&&window.chrome.webview)){if(manual)toast(t("desktopOnly"));return}if(!me||me.role==="accountant")return;
 archBusy=true;const lbl=ymLbl(ym),mf=monFolder(ym),root=core.backupDir||"";let n=0,ok=true;toast(t("monRun")(lbl));
 try{await loadClients();await loadSord();cidx=await dbGet("cidx",{});
  if(ym<lym())for(const c of clients){const d=await cData(c.id);const v=d.acct&&d.acct.invs.find(x=>x.status==="open");if(v&&invMo(v)<lym()&&(v.lines.length||v.pays.length||n0(v.disc)))await saveClientFile(c.id,()=>{})}
  cidx=await dbGet("cidx",{});
  const bk=await hostPost("backup-file",root+"\n"+mf);if(bk&&bk.ok)n++;else ok=false;
  for(const c of clients){const d=await cData(c.id);if(!d.acct)continue;const A=acctOf(d),nm=fsafe(c.name),inv=A.invs.filter(v=>v.status==="closed"&&invMo(v)===ym);
   for(const v of inv){const doc=acctDoc(c.id,v.no,d);if(!doc)continue;const f=`${nm} - ${lymd(v.closedAt)}`+(inv.length>1?` - ${t("invNo")} ${v.no}`:"");
    if(await archPdf(doc.title,doc.html,"portrait","bk",root,`${mf}/${FN.cl}/${nm}/${FN.done}`,f,true))n++;else ok=false}}
  const keepF=facF;await loadFacAll();facF={n:"",t:"",ag:false,ym,edit:false};let fd=null;try{fd=facDoc()}finally{facF=keepF}
  if(fd&&await archPdf(fd.title,fd.html,"portrait","bk",root,`${mf}/${FN.fac}`,`${FN.fac} - ${ym}`,true))n++;else ok=false;
  const rd=rcvDocFor(ym,await dbGet("colls",[]));if(await archPdf(rd.title,rd.html,"portrait","bk",root,`${mf}/${FN.rcv}`,`${FN.rcv} - ${ym}`,true))n++;else ok=false;
  const od=ordDocFor(ym);if(await archPdf(od.title,od.html,"portrait","bk",root,`${mf}/${FN.ord}`,`${FN.ord} - ${ym}`,true))n++;else ok=false;
  await rmw("march",{},o=>{o[ym]={at:new Date().toISOString(),by:me.username,files:n,ok};return o});audit("month archive",`${ym} ${mf} files ${n}${ok?"":" (some failed)"}`);
  toast(ok?t("monOk")(lbl,D(n)):t("monFail"))}catch(e){toast(t("monFail"))}finally{archBusy=false}
 if(mode==="stg")renderStg()}
async function monthAuto(){if(!me||me.role==="accountant"||!HOST||!(window.chrome&&window.chrome.webview))return;const ym=prevYm(lym()),done=await dbGet("march",{});if(done[ym])return;
 await loadSord();const ci=await dbGet("cidx",{}),fa=await dbGet("facacc",[]);
 const any=sord.some(o=>ymOf(o.date)<=ym)||fa.some(r=>ymOf(r.date)<=ym)||Object.values(ci).some(x=>Object.keys(x.m||{}).some(k=>k&&k<=ym));
 if(!any){await rmw("march",{},o=>{o[ym]={at:new Date().toISOString(),by:"auto",files:0,ok:true,empty:true};return o});return}
 monthArchive(ym,false)}
const _startSess3=startSession;startSession=async function(u){await _startSess3(u);setTimeout(()=>{monthAuto().catch(()=>{})},4000)};

/* ---- Storage & backups page (Accountant, Manager, Admin) ---- */
let stgYM="";
const _setYM3=setYM;setYM=function(id,ym){if(id==="stg"){stgYM=ym;return}return _setYM3(id,ym)};
async function renderStg(){const v=$("#pageView");if(!v)return;const row=(id,lbl,val)=>`<label class="lbl fold">${lbl}<span class="pf"><input type="text" id="${id}" value="${esc(val||"")}" dir="ltr" placeholder="Documents\\..."><button class="ghost" data-act="pickdir" data-f="${id}">📁 ${t("pickB")}</button></span></label>`;
 const mgr=me&&me.role!=="accountant";
 v.innerHTML=`<div class="card"><h2>📂 ${t("foldT")}</h2><p class="hint">${t("stgFoldNote")}</p>${row("fd_bk",t("fBk"),core.backupDir)}${row("fd_ar",t("fArch"),core.archiveDir)}${row("fd_pdf",t("fPdf"),core.pdfDir)}<div class="tb"><button class="big sm" data-act="foldsave">💾 ${t("save")}</button></div></div>
 <div class="card"><div class="hh"><h2>🗄 ${t("stgBkT")}</h2><div class="hb"><button class="ghost" data-act="stgbk">💾 ${t("bkNowB")}</button></div></div>${HOST?"":`<p class="alert orange">${t("desktopOnly")}</p>`}<div id="stgBk"><p class="hint">…</p></div></div>
 <div class="card"><div class="hh"><h2>🗓 ${t("stgMonT")}</h2>${mgr?`<div class="hb">${ymPick("stg",stgYM||prevYm(lym()),closedYms())}<button class="ghost" data-act="stgmon">📦 ${t("monArchB")}</button></div>`:""}</div><p class="hint">${t("monAuto")}</p><div id="stgMon"><p class="hint">…</p></div></div>
 <p class="hint">ℹ ${t("stgAdminOnly")}</p>`;
 const [bl,ml,done]=await Promise.all([HOST?hostPost("backup-list",core.backupDir||""):null,HOST?hostPost("month-list",core.backupDir||""):null,dbGet("march",{})]);if(mode!=="stg")return;
 const bk=(bl&&bl.list||[]).slice().reverse().slice(0,30).map(s=>{const[nm,c]=String(s).split("|"),w=`${nm.slice(0,4)}-${nm.slice(4,6)}-${nm.slice(6,8)} ${nm.slice(9,11)}:${nm.slice(11,13)}`;return`<tr><td dir="ltr">${D(w)}</td><td class="a">${D(c||0)}</td></tr>`}).join("");
 const b=$("#stgBk");if(b)b.innerHTML=`<div class="gridw"><table class="grid"><thead><tr><th>${t("bkAt")}</th><th>${t("bkFilesN")}</th></tr></thead><tbody>${bk||`<tr><td colspan="2" class="empty">${t("bkNone")}</td></tr>`}</tbody></table></div>`;
 const ms=(ml&&ml.list||[]).slice().reverse(),m=$("#stgMon");
 if(m)m.innerHTML=`${ml&&ml.root?`<p class="hint" dir="ltr">${esc(ml.root)}</p>`:""}<div class="gridw"><table class="grid"><thead><tr><th>${t("monFolder")}</th><th>${t("bkFilesN")}</th><th>${t("monDoneAt")}</th></tr></thead><tbody>${ms.map(x=>{const k=String(x.name).slice(0,7),dn=done[k];return`<tr><td>📁 ${esc(x.name)}</td><td class="a">${D(x.files)}</td><td>${dn?`${dtf(dn.at)} · ${esc(dn.by)}`:""}</td></tr>`}).join("")||`<tr><td colspan="3" class="empty">${t("noData")}</td></tr>`}</tbody></table></div>`}
foldSave=async function(){if(!me||!allowed("stg"))return;const vals={backupDir:$("#fd_bk").value.trim(),archiveDir:$("#fd_ar").value.trim(),pdfDir:$("#fd_pdf").value.trim()};
 if(HOST)for(const p of Object.values(vals)){if(!p)continue;const r=await hostPost("dircheck",p);if(!(r&&r.ok)){toast(t("fBad")(p));return}}
 Object.assign(core,vals);const a=$("#co_bk");if(a)a.value=core.backupDir;const b=$("#cs_ar");if(b)b.value=core.archiveDir;saveCore();audit("save folders",JSON.stringify(vals));toast(t("saved"));if(mode==="stg")renderStg()};
Object.assign(ACT,{stgbk:async()=>{if(!HOST){toast(t("desktopOnly"));return}const r=await backupNow();if(r&&r.ok){audit("backup manual",r.name);toast(t("saved"))}else toast(t("bkFail"));renderStg()},
 stgmon:async()=>{if(!me||me.role==="accountant")return;const ym=stgYM||prevYm(lym());if(!(await askConfirm(t("monArchQ")(ymLbl(ym)),t("monArchB"))))return;monthArchive(ym,true)}});
const _rp3=renderPage;renderPage=function(){if(me&&mode==="stg"){if(!allowed("stg"))return;return renderStg()}return _rp3()};

/* ---- العملاء: one view — pick a client → full statement + all orders (read-only) + open sheets ---- */
cl.sub="acct";
renderCl=function(){cl.sub="acct";const v=$("#pageView");
 v.innerHTML=`<div class="card no-print"><div class="tb"><input type="search" id="clq" class="hsearch grow" placeholder="${t("srch")}" value="${esc(cl.q)}"><input type="text" id="clName" placeholder="${t("clientName")}"><button class="ghost" data-act="cladd">+ ${t("addClient")}</button></div></div><div id="clBody"></div>`;
 renderClBody();loadSord().then(()=>{if(mode==="cl"&&cl.cur)renderClBody()})};
const _renderClBody3=renderClBody;renderClBody=function(){cl.sub="acct";const q=norm(cl.q||""),list=clients.filter(c=>!q||norm(c.name).includes(q));
 if(q&&list.length===1&&cl.cur!==list[0].id){clSelect(list[0].id);return}
 _renderClBody3();const b=$("#clBody");if(!b)return;
 if(!cl.cur){b.insertAdjacentHTML("beforeend",`<p class="hint">${t("clPick")}</p>`);return}
 if(!cl.data)return;b.insertAdjacentHTML("beforeend",clOrdersHTML()+(cl.oview?oViewHTML(cl.oview):"")+clSheetsHTML()+clClosedHTML()+(cl.view?clViewHTML():""));
 if(cl.oview){const e=$("#oView");if(e&&cl.oview.scroll){cl.oview.scroll=false;e.scrollIntoView({block:"start"})}}};
const clOrders=()=>{const c=clients.find(x=>x.id===cl.cur);return sord.filter(o=>o.cid===cl.cur||(!o.cid&&c&&o.client.trim()===c.name.trim())).slice().sort((a,b)=>String(b.date).localeCompare(String(a.date))||String(b.no).localeCompare(String(a.no)))};
function clOrdersHTML(){const L2=clOrders(),A=cl.data&&cl.data.acct,closedRef=new Set();if(A)A.invs.forEach(v=>{if(v.status==="closed")v.lines.forEach(l=>{if(l.ref)closedRef.add(l.ref)})});
 return`<div class="card"><h2>🧾 ${t("clOrdT")} (${D(L2.length)})</h2><div class="gridw"><table class="grid"><thead><tr><th>${t("ordNo")}</th><th>${t("oDate")}</th><th>${t("oType")}</th><th>${t("sPcs")}</th><th>${t("sM2")}</th><th>${t("sTot")}</th><th>${t("frcGot")}</th><th></th></tr></thead><tbody>${L2.map(o=>`<tr class="${cl.oview===o.id||(cl.oview&&cl.oview.id===o.id)?"opn":""}"><td><b>${esc(D(o.no))}</b>${o.agra?` <span class="chip">${t("agra")}</span>`:""}${closedRef.has(o.id)?" 🔒":""}</td><td>${D(o.date)}</td><td>${esc(o.gtype||"")}</td><td class="a">${D(o.pcs)}</td><td class="a">${fmt(o.m2)}</td><td class="a">${fmt(o.ctot)}</td><td class="a">${D(recvCount(o))} / ${D(o.pcs)}</td><td><button class="ghost" data-act="cloview" data-id="${esc(o.id)}">👁 ${t("oViewB")}</button></td></tr>`).join("")||`<tr><td colspan="8" class="empty">${t("noData")}</td></tr>`}</tbody></table></div></div>`}
function oViewHTML(V){const o=sord.find(x=>x.id===V.id);if(!o)return"";const T=ordTot(o),u=it=>it.unit==="m"?t("uM"):it.unit==="pc"?t("uPc"):t("uM2");
 const it=(o.items||[]).filter(x=>n0(x.l)>0&&n0(x.w)>0).map((x,i)=>{const k=itemCalc(x,o);return`<tr><td class="n">${D(i+1)}</td><td>${esc(x.type||o.gtype||"")}</td><td>${D(x.l)}</td><td>${D(x.w)}</td><td>${D(x.q)}</td><td>${u(x)}</td><td class="a">${fmt(k.meas,2)}</td><td class="a">${fmt(k.pr)}</td><td class="a">${fmt(k.amt+k.ex)}</td></tr>`}).join("");
 const wj=(o.wj||[]).filter(x=>n0(x.m)>0).map(x=>{const k=wjCalc(x);return`<tr><td>${t("wjM")}</td><td class="a">${fmt(k.m,2)}</td><td class="a">${fmt(k.pr)}</td><td class="a">${fmt(k.amt)}</td></tr>`}).concat((o.wo||[]).filter(x=>n0(x.n)>0).map(x=>{const k=woCalc(x);return`<tr><td>${t("wjN")}</td><td class="a">${D(k.n)}</td><td class="a">${fmt(k.pr)}</td><td class="a">${fmt(k.amt)}</td></tr>`})).join("");
 const ex=(o.ex||[]).filter(x=>x.name||n0(x.pr)).map(x=>`<span class="chip">${esc(x.name)} +${fmt(n0(x.pr))} / ${t("uM2")}</span>`).join(" ");
 const diff=o.ctot!==undefined&&Math.abs(n0(o.ctot)-T.tot)>0.01;
 return`<div class="card oview" id="oView"><div class="hh"><h2>👁 ${t("order")} ${esc(D(o.no))} — ${esc(o.client)}</h2><div class="hb">${allowed("ord")?`<button class="ghost" data-act="clotoord" data-id="${esc(o.id)}">↗ ${t("oToOrd")}</button>`:""}<button class="ghost" data-act="cloclose">✕ ${t("oViewClose")}</button></div></div>
 <p class="alert orange">${t("oROnote")}</p><p class="hint">${t("oDate")}: <b>${D(o.date)}</b> · ${t("oType")}: <b>${esc(o.gtype||"—")}</b>${o.agra?` · <b>${t("agra")}</b>`:""}${n0(o.prOv)>0?` · ${t("prOv")}: <b>${fmt(n0(o.prOv))}</b>`:""}${o.note?` · ${esc(o.note)}`:""}</p>
 <div class="gridw"><table class="grid ro"><thead><tr><th>#</th><th>${t("type")}</th><th>${t("len")}</th><th>${t("wid")}</th><th>${t("qty")}</th><th>${t("unitCol")}</th><th>${t("measCol")}</th><th>${t("prCol")}</th><th>${t("amtCol")}</th></tr></thead><tbody>${it||`<tr><td colspan="9" class="empty">—</td></tr>`}</tbody></table></div>
 ${wj?`<h4>${t("wjT")}</h4><div class="gridw"><table class="grid ro"><tbody>${wj}</tbody></table></div>`:""}${ex?`<p class="hint">${t("exT")}: ${ex}</p>`:""}
 <div class="stats">${ordStatsHTML(T)}</div>${diff?`<p class="hint">${t("oStored")}: <b>${fmt(o.ctot)} ${esc(core.currency)}</b></p>`:""}</div>`}
function clClosedHTML(){const L2=cdone.filter(x=>x.cid===cl.cur).sort((a,c)=>String(c.closedAt).localeCompare(String(a.closedAt)));if(!L2.length)return"";
 return`<details class="card"><summary><b>🔒 ${t("clClosedSh")} (${D(L2.length)})</b></summary><div class="gridw"><table class="grid"><thead><tr><th>${t("atT")}</th><th>${t("dimName")}</th><th>${t("qty")}</th><th>${t("totM")}</th><th>${t("closedBy")}</th><th></th></tr></thead><tbody>${L2.map(x=>`<tr><td>${D(x.date)}</td><td>${esc(x.name)}</td><td>${D(x.qty)}</td><td>${fmt(x.meters)}</td><td>${esc(x.closedBy)} <span class="es">${dtf(x.closedAt)}</span></td><td><button class="ghost" data-act="clview" data-c="${esc(x.cid)}" data-id="${esc(x.sid)}">${t("view")}</button></td></tr>`).join("")}</tbody></table></div></details>`}
const _clSelect3=clSelect;clSelect=async function(id){if(cl.cur!==id)cl.oview=null;cl.view=null;return _clSelect3(id)};
Object.assign(ACT,{cloview:d=>{cl.oview={id:d.id,scroll:true};renderClBody()},cloclose:()=>{cl.oview=null;renderClBody()},clotoord:d=>ordOpen(d.id),
 clsub:()=>{cl.sub="acct";cl.view=null;renderCl()}});

/* ---- تفصيل من المخزن: assign the cut sizes to a client, price them, invoice PDF ---- */
let cc={client:"",cid:"",rate:"",pr:[],ref:"",posted:""};
const ccRows=()=>st.panels.map((p,i)=>({i,l:n0(p.w),w:n0(p.h),q:Math.max(0,Math.floor(n0(p.q)))})).filter(r=>r.l>0&&r.w>0&&r.q>0);
const ccDefRate=()=>n0(cc.rate)>0?n0(cc.rate):cGlass(cutType);
function ccCalc(){const rate=ccDefRate();let pcs=0,m=0,tot=0;const R=ccRows().map(r=>{const pc=r.l*r.w/1e4,tm=pc*r.q,pr=cc.pr[r.i]!==undefined&&cc.pr[r.i]!==""?n0(cc.pr[r.i]):rate,lt=tm*pr;pcs+=r.q;m+=tm;tot+=lt;return{...r,pc,tm,pr,lt}});return{R,pcs,m,tot:+tot.toFixed(2),rate}}
function ccHTML(){const C=ccCalc(),sim=cc.client?similarClients(cc.client,cc.cid):[],cur=esc(core.currency);
 return`<div class="card no-print ccard" id="ccCard"><h2>🧾 ${t("ccT")}</h2>
 <div class="af2"><label class="lbl">${t("ccClient")} *<input type="text" id="ccCl" list="ccClList" value="${esc(cc.client)}" autocomplete="off"></label><label class="lbl">${t("ccRate")} (${t("uM2")})<input type="text" inputmode="decimal" id="ccRate" value="${esc(cc.rate)}" placeholder="${fmt(cGlass(cutType))}"></label><span class="hint">${esc(cutType)}</span></div>
 <div id="ccSim">${ccSimHTML(sim)}</div>${cc.posted?`<p class="hint okt">✔ ${t("ccIn")(esc(cc.posted))}</p>`:""}
 <div class="gridw"><table class="grid" id="ccTbl"><thead><tr><th>#</th><th>${t("type")}</th><th>${t("len")}</th><th>${t("wid")}</th><th>${t("qty")}</th><th>${t("ccPcM")}</th><th>${t("ccTotM")}</th><th>${t("prCol")}</th><th>${t("amtCol")}</th></tr></thead><tbody>${C.R.map((r,k)=>`<tr><td class="n">${D(k+1)}</td><td>${esc(cutType)}</td><td>${D(r.l)}</td><td>${D(r.w)}</td><td>${D(r.q)}</td><td class="a">${fmt(r.pc,3)}</td><td class="a">${fmt(r.tm)}</td><td><input type="text" inputmode="decimal" data-ccp="${r.i}" value="${esc(cc.pr[r.i]===undefined?"":cc.pr[r.i])}" placeholder="${fmt(C.rate)}"></td><td class="a" id="ccLt${r.i}">${fmt(r.lt)}</td></tr>`).join("")||`<tr><td colspan="9" class="empty">${t("ccNone")}</td></tr>`}</tbody>
 <tfoot><tr><td colspan="4">${t("grand")}</td><td id="ccPcs">${D(C.pcs)}</td><td></td><td id="ccM">${fmt(C.m)}</td><td></td><td id="ccGT">${fmt(C.tot)} ${cur}</td></tr></tfoot></table></div>
 <div class="tb"><button class="big sm" data-act="ccadd">➕ ${cc.posted?t("ccUpd"):t("ccAdd")}</button><button class="ghost" data-act="ccpdf">📄 ${t("ccPdf")}</button><button class="ghost" data-act="ccprint">🖨 ${t("print")}</button></div>
 <datalist id="ccClList">${clients.map(c=>`<option value="${esc(c.name)}">`).join("")}</datalist></div>`}
const ccSimHTML=sim=>sim.length?`<div class="alert orange">⚠ ${t("simT")} ${sim.map(c=>`<button class="chp" data-act="ccsim" data-id="${esc(c.id)}">${t("simUse")}: ${esc(c.name)}</button>`).join(" ")}</div>`:"";
function ccRefresh(){const C=ccCalc(),cur=esc(core.currency);C.R.forEach(r=>{const e=$("#ccLt"+r.i);if(e)e.textContent=fmt(r.lt)});const g=$("#ccGT");if(g)g.textContent=`${fmt(C.tot)} ${core.currency}`;
 document.querySelectorAll("#ccTbl [data-ccp]").forEach(i=>i.placeholder=fmt(C.rate))}
function ccMount(){const out=$("#out"),old=$("#ccCard");if(old)old.remove();if(!out||mode!=="c"||!st.res||!cutType)return;const sh=out.querySelector(".sheetc");if(sh)sh.insertAdjacentHTML("beforebegin",ccHTML());else out.insertAdjacentHTML("beforeend",ccHTML())}
const _renderOut3=renderOut;renderOut=function(){_renderOut3();ccMount()};
document.addEventListener("input",e=>{const el=e.target;if(!el||!el.closest||!el.closest("#ccCard"))return;
 if(el.id==="ccCl"){cc.client=el.value;const c=clients.find(x=>x.name.trim()===cc.client.trim());cc.cid=c?c.id:"";const s=$("#ccSim");if(s)s.innerHTML=ccSimHTML(cc.client?similarClients(cc.client,cc.cid):[])}
 else if(el.id==="ccRate"){cc.rate=el.value;ccRefresh()}else if(el.dataset.ccp!==undefined){cc.pr[+el.dataset.ccp]=el.value;ccRefresh()}});
async function ccAdd(){const C=ccCalc();if(!C.R.length){toast(t("ccNone"));return}const n=String(cc.client||"").trim();if(!n){toast(t("ccNeedCl"));const i=$("#ccCl");if(i)i.focus();return}
 if(C.R.some(r=>!(r.pr>0))){toast(t("ccNeedPr"));return}
 let c=clients.find(x=>x.id===cc.cid)||clients.find(x=>x.name.trim()===n);if(!c){c=await pickClient(n);if(!c)return}cc.cid=c.id;cc.client=c.name;if(!cc.ref)cc.ref="cut:"+uidn();
 const line={ref:cc.ref,kind:"cut",date:ymd(),gtype:cutType,amt:C.tot,desc:`✂ ${t("ccLine")} — ${cutType} — ${D(C.pcs)} ${lang==="ar"?"قطعة":"pcs"} · ${fmt(C.m)} ${t("uM2")}`,items:C.R.map(r=>({l:r.l,w:r.w,q:r.q,pr:r.pr}))};
 const ok=await postClientLine(c.id,line);if(!ok){toast(t("ccClosed"));return}cc.posted=c.name;audit("stock cut to client",`${c.name} ${cutType} ${C.pcs} pcs ${fmt(C.m)} m² ${fmt(C.tot)}`);toast(t("ccOk")(c.name));ccMount()}
function ccDoc(){const C=ccCalc(),cur=esc(core.currency),c=clients.find(x=>x.id===cc.cid);
 const head=`<p class="pth">${t("oClient")}: <b>${esc(c?c.name:cc.client||"—")}</b> · ${t("oDate")}: <b>${D(ymd())}</b> · ${t("type")}: <b>${esc(cutType)}</b></p>`;
 return{title:`${t("ccInv")} — ${c?c.name:cc.client||""}`,html:head+ptable(["#",t("type"),t("len"),t("wid"),t("qty"),t("ccPcM"),t("ccTotM"),t("prCol"),t("amtCol")],C.R.map((r,k)=>[D(k+1),esc(cutType),D(r.l),D(r.w),D(r.q),fmt(r.pc,3),fmt(r.tm),fmt(r.pr),fmt(r.lt)]),
  `<tr><td colspan="4">${t("grand")}</td><td>${D(C.pcs)}</td><td></td><td>${fmt(C.m)}</td><td></td><td>${fmt(C.tot)} ${cur}</td></tr>`)}}
async function ccOut(pdf){const C=ccCalc();if(!C.R.length){toast(t("ccNone"));return}const d=ccDoc();$("#printArea").innerHTML=phead(d.title)+d.html;document.body.classList.add("pa");$("#pgcss").textContent="@page{size:A4 portrait;margin:0}";await imgsReady();audit(pdf?"cut invoice pdf":"cut invoice print",d.title);
 if(pdf&&window.chrome&&window.chrome.webview){window.chrome.webview.postMessage("pdf|portrait|inv|"+(core.pdfDir||""));setTimeout(endDoc,30000)}else{if(pdf)toast(t("pdfBrowser"));window.print();endDoc()}}
Object.assign(ACT,{ccadd:()=>ccAdd(),ccpdf:()=>ccOut(true),ccprint:()=>ccOut(false),ccsim:d=>{const c=clients.find(x=>x.id===d.id);if(!c)return;cc.client=c.name;cc.cid=c.id;audit("client matched",`${c.name}`);ccMount()}});
const _resetAll3=resetAll;resetAll=function(){_resetAll3();cc={client:"",cid:"",rate:"",pr:[],ref:"",posted:""}};
/* folders now live on the Storage page: the Admin page keeps a shortcut only */
const _renderAdm4=renderAdm;renderAdm=function(){_renderAdm4();const i=$("#fd_bk"),c=i&&i.closest(".card");if(c)c.outerHTML=`<div class="card"><h2>📂 ${t("foldT")}</h2><div class="tb"><button class="ghost" data-act="gostg">🗂 ${t("tStg")}</button></div></div>`};
Object.assign(ACT,{gostg:()=>go("stg")});

/* ================= v13 ================= */
Object.assign(L.ar,{scanPh3:"كود القطعة أو رقم الأمر",rcvAllT:"استلام الأمر بالكامل",rcvAllB:n=>`✔ تأكيد استلام الأمر بالكامل (${n} قطعة)`,rcvAllInfo:(a,b,c)=>`عدد القطع ${a} · تم استلام ${b} · المتبقي ${c}`,rcvAllDone:"تم استلام كل قطع هذا الأمر من قبل.",rcvAllOk:(n,no)=>`✔ تم استلام ${n} قطعة — أمر ${no} بالكامل`,
 oNoBad:m=>`رقم الأمر يجب أن يكون رقمًا صحيحًا من 0 إلى ${m}.`,oNextNo:n=>`الرقم التالي: ${n}`,oNoUse:"استخدام الرقم التالي",
 payT:"تسجيل واصل من عميل",payCl:"العميل…",payOk:(n,a)=>`✔ تم تسجيل ${a} من ${n}`,vfEditB:"تعديل",vfSaveB:"حفظ التعديل",vfCancel:"إلغاء"});
Object.assign(L.en,{scanPh3:"Piece code or order number",rcvAllT:"Receive the whole order",rcvAllB:n=>`✔ Confirm receipt of the whole order (${n} pieces)`,rcvAllInfo:(a,b,c)=>`Pieces ${a} · received ${b} · remaining ${c}`,rcvAllDone:"All pieces of this order were already received.",rcvAllOk:(n,no)=>`✔ ${n} pieces received — whole order ${no}`,
 oNoBad:m=>`The order number must be a whole number from 0 to ${m}.`,oNextNo:n=>`Next number: ${n}`,oNoUse:"Use the next number",
 payT:"Record a client payment",payCl:"Client…",payOk:(n,a)=>`✔ ${a} recorded from ${n}`,vfEditB:"Edit",vfSaveB:"Save changes",vfCancel:"Cancel"});

/* 1) Receivables: full access for the Accountant (same password re-lock as the Manager) */
if(!RT.accountant.includes("rcv")){const i=RT.accountant.indexOf("fac");RT.accountant.splice(i>=0?i+1:RT.accountant.length,0,"rcv")}
const _renderRcv4=renderRcv;renderRcv=async function(){await _renderRcv4();if(mode!=="rcv"||rcvSub==="pm")return;const v=$("#pageView"),first=v&&v.querySelector(".card");if(!first)return;
 const opts=clients.slice().sort((a,b)=>a.name.localeCompare(b.name,"ar")).map(c=>`<option value="${esc(c.id)}">${esc(c.name)}</option>`).join("");
 first.insertAdjacentHTML("afterend",`<div class="card no-print"><h2>💵 ${t("payT")}</h2><div class="af2"><select id="rpCl"><option value="">${t("payCl")}</option>${opts}</select><input type="text" inputmode="decimal" id="rpAmt" placeholder="${t("amount")}"><select id="rpM">${PMETH.map(m=>`<option value="${m}">${t("pm_"+m)}</option>`).join("")}</select><button class="ghost add" data-act="rcvpay">+ ${t("recv")}</button></div></div>`)};
async function rcvPay(){const cid=$("#rpCl").value,a=n0($("#rpAmt").value),method=$("#rpM").value||"cash",note=t("pm_"+method),c=clients.find(x=>x.id===cid);if(!c||!(a>0)){toast(t(c?"amtBad":"pickClient"));return}
 const d=await saveClientFile(cid,d=>{openInv(acctOf(d)).pays.push({id:uidn(),ts:new Date().toISOString(),amt:a,method,note,by:me.username})});if(!d)return;
 await rmw("colls",[],x=>{x.push({ts:new Date().toISOString(),cid,client:c.name,amt:a,method,note,by:me.username});return x});audit("pay add",`${c.name}: ${fmt(a)} — ${note} (${t("rcvT")})`);toast(t("payOk")(c.name,fmt(a)));renderRcv()}
/* wallet expenses can be edited as well as added/deleted */
let vfEdit=null;
const _renderRcvPM4=renderRcvPM;renderRcvPM=async function(co){await _renderRcvPM4(co);if(rcvPM!=="vf_shop")return;const vf=await dbGet("vfexp",[]);
 document.querySelectorAll('#pageView [data-act=vfdel]').forEach(b=>{const e=vf.find(x=>x.id===b.dataset.id);if(e)b.insertAdjacentHTML("beforebegin",`<button class="ghost sm2" data-act="vfedit" data-id="${esc(e.id)}" title="${t("vfEditB")}">✎</button> `)});
 if(vfEdit){const e=vf.find(x=>x.id===vfEdit);if(!e){vfEdit=null;return}const D2=$("#vfD"),A2=$("#vfA"),N2=$("#vfN"),b=document.querySelector("[data-act=vfadd]");if(D2)D2.value=e.date;if(A2)A2.value=e.amt;if(N2)N2.value=e.desc;{const F2=$("#vfF");if(F2)F2.checked=!!e.fee1}
  if(b){b.textContent="💾 "+t("vfSaveB");b.insertAdjacentHTML("afterend",`<button class="ghost" data-act="vfcancel">${t("vfCancel")}</button>`)}if(A2)A2.focus()}};
const _vfAdd4=vfAdd;vfAdd=async function(){if(!vfEdit)return _vfAdd4();const id=vfEdit,a=n0($("#vfA").value),desc=$("#vfN").value.trim(),date=$("#vfD").value||lymd();if(!(a>0)||!desc){toast(t("amtDescBad"));return}
 const f1=!!($("#vfF")&&$("#vfF").checked);let old=null;await rmw("vfexp",[],x=>{const e=x.find(y=>y.id===id);if(!e)return undefined;old=Object.assign({},e);Object.assign(e,{amt:a,desc,date,uby:me.username,uts:new Date().toISOString()});if(f1)e.fee1=true;else delete e.fee1;return x});
 vfEdit=null;if(old)audit("wallet expense edit",`${old.date} ${old.desc}: ${fmt(old.amt)}${old.fee1?` (+1% ${fmt(vfFee(old))})`:""} → ${date} ${desc}: ${fmt(a)}${f1?` (+1% ${fmt(vfFee({amt:a,fee1:true}))})`:""}`);renderRcv()};
Object.assign(ACT,{rcvpay:()=>rcvPay(),vfedit:d=>{vfEdit=d.id;renderRcv()},vfcancel:()=>{vfEdit=null;renderRcv()}});

/* 5) order numbers 0–7000, cycling; no duplicates inside the same cycle */
const ONMAX=7000,onNum=s=>{const x=ND(String(s==null?"":s)).trim();return/^\d+$/.test(x)?+x:null};
function ordCyMap(excl){const L2=sord.filter(o=>o.id&&o.id!==excl).slice().sort((a,b)=>(n0(a.sn)-n0(b.sn))||String(a.ts||"").localeCompare(String(b.ts||"")));let cy=0,last=null;const m={};
 L2.forEach(o=>{const n=onNum(o.no);if(o.cy!=null){m[o.id]=o.cy;if(o.cy>cy){cy=o.cy;last=n}else if(o.cy===cy&&n!==null)last=n;return}
  if(n===null){m[o.id]=cy;return}if(last!==null&&n<last-ONMAX/2){cy++;last=n;m[o.id]=cy}else if(last!==null&&n>last+ONMAX/2&&cy>0)m[o.id]=cy-1;else{m[o.id]=cy;last=n}});return{m,cy,last}}
function cyFor(no,S){const n=onNum(no);if(n===null||S.last===null)return S.cy;if(n<S.last-ONMAX/2)return S.cy+1;if(n>S.last+ONMAX/2&&S.cy>0)return S.cy-1;return S.cy}
function ordCyOf(o){if(o.cy!=null)return o.cy;if(o.id&&sord.some(x=>x.id===o.id))return ordCyMap().m[o.id];return cyFor(o.no,ordCyMap(o.id))}
function ordDup(o){const n=onNum(o.no),cy=ordCyOf(o),S=ordCyMap(o.id);return sord.find(x=>x.id!==o.id&&(n!==null?onNum(x.no)===n&&S.m[x.id]===cy:String(x.no).trim()===String(o.no).trim()))||null}
function ordByNo(no){const n=onNum(no),k=ND(String(no)).trim().toLowerCase(),L2=sord.filter(x=>n!==null?onNum(x.no)===n:ND(String(x.no)).toLowerCase()===k);return L2.sort((a,b)=>n0(b.sn)-n0(a.sn)||String(b.ts||"").localeCompare(String(a.ts||"")))[0]||null}
const nextOrdNo=()=>{const S=ordCyMap();return S.last===null?1:(S.last+1)%(ONMAX+1)};
const _ordSave4=ordSave;ordSave=async function(){const o=ordF;if(!o||ordLockedOf(o))return;const raw=String(o.no||"").trim();
 if(raw){const n=onNum(raw);if(n===null||n>ONMAX){toast(t("oNoBad")(D(ONMAX)));const i=$('[data-of=no]');if(i)i.focus();return}o.no=String(n)}
 await loadSord();if(o.cy==null)o.cy=ordCyOf(o);return _ordSave4()};
const _renderOrdForm4=renderOrdForm;renderOrdForm=function(){_renderOrdForm4();const i=$('[data-of=no]');if(!i||ordF.id||ordLockedOf(ordF))return;const n=nextOrdNo();i.placeholder=t("oNextNo")(n);
 if(!String(ordF.no||"").trim()){i.insertAdjacentHTML("afterend",`<button class="link onext" data-act="onext" data-n="${n}">↵ ${t("oNoUse")}: ${D(n)}</button>`)}};
Object.assign(ACT,{onext:d=>{ordF.no=String(d.n);renderOrd()}});

/* 2) factory receiving: the order number alone receives the whole order */
const _frcLookup4=frcLookup;frcLookup=async function(v){const c=ND(String(v||"")).trim();
 if(c&&!/[-\/\\_*\s]/.test(c)&&!/^31\d{10}$/.test(c.replace(/\D/g,""))){if(!sord.length)await loadSord();const o=ordByNo(c);if(!o||!ordPieces(o))return null;const m=recvMap(frecv[o.id]||{}),pl=pieceList(o);return{o,all:true,pl,left:pl.filter(p=>!m[p.seq]).map(p=>p.seq),raw:v}}
 return _frcLookup4(v)};
const _frcInfo4=frcInfo;frcInfo=function(){const p=frcPend;if(!p||!p.all)return _frcInfo4();const e=$("#frcInfo");if(!e)return;const tot=p.pl.length,got=tot-p.left.length;
 e.innerHTML=`<div class="frci ${p.left.length?"":"dup"}"><b class="big2">${t("order")} ${esc(D(p.o.no))} — ${t("rcvAllT")}</b><span>${esc(p.o.client)}</span><span>${t("rcvAllInfo")(D(tot),D(got),D(p.left.length))}</span>
 ${p.left.length?`<p class="hint">${t("rcvCheck")}</p><button class="big sm" data-act="frcconf">${t("rcvAllB")(D(p.left.length))}</button>`:`<p class="warn">⚠ ${t("rcvAllDone")}</p>`}</div>`};
const _frcConfirm4=frcConfirm;frcConfirm=async function(){const p=frcPend;if(!p||!p.all)return _frcConfirm4();frcPend=null;if(!p.left.length){frcInfo();return}
 const r=await recvMark(p.o,p.left),n=p.left.length-r.dup.length;audit("recv whole order",`${p.o.no} / ${p.o.client}: ${n}`);scanFb("ok",t("rcvAllOk")(D(n),D(p.o.no)));if(mode==="frc")drawFrc()};

/* 3) a second click closes what is open: the selected client, an order view, a closed sheet */
let clNoAuto=null;
const _clBody4=renderClBody;renderClBody=function(){if(clNoAuto!==null&&clNoAuto!==norm(cl.q||""))clNoAuto=null;if(clNoAuto!==null&&!cl.cur){const keep=cl.q;cl.q="";try{_clBody4()}finally{cl.q=keep}const q=norm(keep||"");
  const b=$("#clBody .chips2");if(b)b.innerHTML=clients.filter(c=>!q||norm(c.name).includes(q)).map(c=>`<button class="chp" data-act="clselect" data-id="${esc(c.id)}">${esc(c.name)}</button>`).join("")||`<span class="hint">${t("noClients")}</span>`;return}
 return _clBody4()};
Object.assign(ACT,{clselect:d=>{if(cl.cur===d.id){cl.cur=null;cl.data=null;cl.oview=null;cl.view=null;acctF.view=0;clNoAuto=norm(cl.q||"");renderClBody();return}clNoAuto=null;clSelect(d.id)},
 cloview:d=>{cl.oview=cl.oview&&cl.oview.id===d.id?null:{id:d.id,scroll:true};renderClBody()},
 clview:d=>{if(cl.view&&cl.view.sid===d.id){cl.view=null;renderClBody();return}clView(d.c,d.id)}});

/* ================= v14 ================= */
Object.assign(L.ar,{dayL:"اليوم",today2:"اليوم",clnT:"تنظيف البيانات القديمة (للمدير العام فقط)",clnHint:"البيانات تبقى داخل البرنامج دائمًا حتى بعد إغلاق الشهر وحفظه. استخدم هذا فقط لتخفيف البرنامج: قبل الحذف تُؤخذ نسخة احتياطية كاملة وتُحفظ ملفات PDF في مجلد كل شهر، ولا يُحذف إلا ما حُفظ بنجاح. الأرصدة لا تتغير (تُرحّل كرصيد).",
 clnUpTo:"حتى نهاية شهر",clnInv:"الفواتير المنتهية (المغلقة) — تُحفظ PDF ثم تُحذف",clnOrd:"الأوامر المنتهية (فاتورتها مغلقة وكل قطعها مستلمة)",clnFac:"حركات حساب المصنع — تُجمع في سطر رصيد مُرحّل",clnColl:"الواصل وحركات المحفظة — تُجمع في رصيد مُرحّل",clnLog:"سجل النشاط والتنبيهات وسجل مسح الملصقات",
 clnB:"حفظ ثم تنظيف",clnQ:(m,n)=>`سيتم حفظ نسخة احتياطية وملفات PDF ثم حذف ${n} من داخل البرنامج حتى نهاية ${m}. متابعة؟`,clnNone:"اختر نوعًا واحدًا على الأقل.",clnNoMonth:"لا توجد شهور مغلقة للتنظيف.",clnRun:"⏳ جاري الحفظ والتنظيف…",
 clnDone:x=>`✔ تم التنظيف: ${x}`,clnBkFail:"تعذّر أخذ النسخة الاحتياطية — لم يُحذف شيء.",clnLast:"آخر تنظيف",carryRow:"رصيد مُرحّل",carryUpTo:m=>`رصيد مُرحّل حتى نهاية ${m}`,
 cInv:n=>`${n} فاتورة`,cOrd:n=>`${n} أمر`,cFac:n=>`${n} حركة مصنع`,cColl:n=>`${n} واصل/مصروف`,cLog:n=>`${n} سجل`,
 oDelB:"حذف الأمر",oDelQ:n=>`حذف الأمر ${n}؟ سيُحذف من حساب العميل وحساب المصنع.`,oDelNo:"لا يمكن حذف أمر داخل فاتورة مغلقة أو تم استلام قطع منه.",oDelOk:n=>`تم حذف الأمر ${n}`});
Object.assign(L.en,{dayL:"Day",today2:"Today",clnT:"Clean up old data (Admin only)",clnHint:"Data always stays in the app after a month is closed and saved. Use this only to lighten the app: a full backup is taken and PDFs are saved in each month's folder first, and only what was saved successfully is removed. Balances do not change (carried forward).",
 clnUpTo:"Up to the end of",clnInv:"Closed invoices — saved as PDF, then removed",clnOrd:"Finished orders (invoice closed, all pieces received)",clnFac:"Factory account entries — merged into a carried balance line",clnColl:"Payments and wallet entries — merged into a carried balance",clnLog:"Activity log, notifications and label-scan records",
 clnB:"Save, then clean up",clnQ:(m,n)=>`A backup and PDFs will be saved, then ${n} will be removed from the app up to the end of ${m}. Continue?`,clnNone:"Choose at least one kind.",clnNoMonth:"No closed months to clean.",clnRun:"⏳ Saving and cleaning…",
 clnDone:x=>`✔ Cleaned: ${x}`,clnBkFail:"The backup failed — nothing was removed.",clnLast:"Last clean-up",carryRow:"Carried balance",carryUpTo:m=>`Carried balance up to the end of ${m}`,
 cInv:n=>`${n} invoices`,cOrd:n=>`${n} orders`,cFac:n=>`${n} factory entries`,cColl:n=>`${n} payments/expenses`,cLog:n=>`${n} log records`,
 oDelB:"Delete order",oDelQ:n=>`Delete order ${n}? It is removed from the client account and the factory account.`,oDelNo:"An order inside a closed invoice, or with received pieces, cannot be deleted.",oDelOk:n=>`Order ${n} deleted`});

/* 1) month/year (and day) filters list only what exists in the records */
const YMS={};
ymPick=function(id,ym,list){const re=/^\d{4}-\d{2}$/,all=new Set((list||[]).map(String).filter(x=>re.test(x)));if(id!=="stg")all.add(lym());if(re.test(ym))all.add(ym);YMS[id]=all;
 const ys=[...new Set([...all].map(x=>x.slice(0,4)))].sort((a,b)=>b.localeCompare(a)),y=ym.slice(0,4),ms=[...all].filter(x=>x.slice(0,4)===y).map(x=>x.slice(5,7)).sort();
 if(!ys.length)return`<span class="hint">${t("noData")}</span>`;
 return`<span class="ymp" data-ym="${id}"><select data-ymm="${id}" aria-label="${t("monthL")}">${ms.map(m=>`<option value="${m}"${ym.slice(5,7)===m?" selected":""}>${MONTHS[lang][+m-1]}</option>`).join("")}</select><select data-ymy="${id}" aria-label="${t("yearL")}">${ys.map(x=>`<option value="${x}"${x===y?" selected":""}>${D(x)}</option>`).join("")}</select>${id!=="stg"&&ym!==lym()?`<button class="ghost sm2" data-act="ymnow" data-v="${id}">${t("thisMonth")}</button>`:""}</span>`};
const _setYM5=setYM;setYM=function(id,ym){const s=YMS[id];if(s&&!s.has(ym)){const inY=[...s].filter(x=>x.slice(0,4)===ym.slice(0,4)).sort();if(inY.length)ym=inY[inY.length-1]}return _setYM5(id,ym)};
function closedYms(){const c=new Set(),cur=lym(),add=x=>{x=String(x||"").slice(0,7);if(/^\d{4}-\d{2}$/.test(x)&&x<cur)c.add(x)};
 sord.forEach(o=>add(o.date));facacc.forEach(r=>add(r.date));Object.values(cidx).forEach(x=>Object.keys(x.m||{}).concat(Object.keys(x.mr||{})).forEach(add));return[...c].sort()}
const _drawFrc5=drawFrc;drawFrc=function(){_drawFrc5();if(frcSub==="rem")return;const i=$("#frcD");if(!i||i.tagName==="SELECT")return;const today=lymd(),days=[...new Set(recvLog().filter(x=>x.ts).map(x=>lymd(x.ts)).concat([today,frcDate]))].sort((a,b)=>b.localeCompare(a));
 const s=document.createElement("select");s.id="frcD";s.innerHTML=days.map(d=>`<option value="${d}"${d===frcDate?" selected":""}>${d===today?t("today2")+" — ":""}${D(d)}</option>`).join("");i.replaceWith(s)};

/* 4) orders: Accountant, Manager and Admin create and manage orders (delete an unsettled order too) */
["accountant","manager","admin"].forEach(r=>{if(!RT[r].includes("ord")){const i=RT[r].indexOf("dim");RT[r].splice(i>=0?i+1:RT[r].length,0,"ord")}});
const _renderOrdForm5=renderOrdForm;renderOrdForm=function(){_renderOrdForm5();const o=ordF;if(!o||!o.id||ordLockedOf(o)||recvCount(o)>0)return;const b=document.querySelector('[data-act=onew]');if(b)b.insertAdjacentHTML("afterend",`<button class="ghost danger2" data-act="odel">🗑 ${t("oDelB")}</button>`)};
async function ordDelete(){const o=ordF;if(!o||!o.id||!allowed("ord"))return;await loadSord();const cur=sord.find(x=>x.id===o.id);if(!cur)return;await checkLock(o);if(ordLockedOf(o)||recvCount(cur)>0){toast(t("oDelNo"));return}
 if(!(await askConfirm(t("oDelQ")(cur.no),t("oDelB"))))return;let blocked=false;
 if(cur.cid){const d=await saveClientFile(cur.cid,d=>{const A=acctOf(d);if(A.invs.some(v=>v.status==="closed"&&v.lines.some(l=>l.ref===cur.id))){blocked=true;return false}A.invs.forEach(v=>{v.lines=v.lines.filter(l=>l.ref!==cur.id)})});if(blocked||!d){toast(t("oDelNo"));return}}
 const r=await rmw("sorders",[],a=>a.filter(x=>x.id!==cur.id));if(r)sord=r;const fa=await rmw("facacc",[],a=>a.filter(x=>x.oid!==cur.id));if(fa)facacc=fa;
 await rmw("frecv",{},x=>{if(!x[cur.id])return undefined;delete x[cur.id];return x});audit("order delete",`${cur.no} / ${cur.client} — ${fmt(cur.ctot)}`);toast(t("oDelOk")(cur.no));ordF=oBlank();renderOrd()}
Object.assign(ACT,{odel:()=>ordDelete()});

/* 2+3) data stays until the Admin cleans it up explicitly — save first, then trim */
const _renderStg5=renderStg;renderStg=async function(){await loadSord();facacc=await dbGet("facacc",[]);cidx=await dbGet("cidx",{});await _renderStg5();if(mode!=="stg"||!isAdmin())return;const v=$("#pageView");if(!v||v.querySelector("#clnCard"))return;
const ms=closedYms(),log=await dbGet("cleanlog",[]),last=log[log.length-1];
 const ck=(id,l,on)=>`<label class="lbl chkl"><input type="checkbox" id="${id}"${on?" checked":""}> ${l}</label>`;
 const html=`<div class="card dangerc" id="clnCard"><h2>🧹 ${t("clnT")}</h2><p class="hint">${t("clnHint")}</p>${ms.length?`
 <div class="af2"><label class="lbl">${t("clnUpTo")}<select id="clnYM">${ms.slice().reverse().map(m=>`<option value="${m}">${ymLbl(m)}</option>`).join("")}</select></label></div>
 ${ck("clnI",t("clnInv"),true)}${ck("clnO",t("clnOrd"),true)}${ck("clnF",t("clnFac"),false)}${ck("clnC",t("clnColl"),false)}${ck("clnL",t("clnLog"),false)}
 <div class="tb"><input type="password" id="clnPw" placeholder="${t("pass")}" autocomplete="off"><button class="big sm danger" data-act="clngo">🧹 ${t("clnB")}</button></div>`:`<p class="hint">${t("clnNoMonth")}</p>`}
 ${last?`<p class="hint">${t("clnLast")}: ${dtf(last.at)} · ${esc(last.by)} · ${ymLbl(last.ym)} — ${esc(last.sum)}</p>`:""}</div>`;
 const note=[...v.children].find(e=>e.tagName==="P");if(note)note.insertAdjacentHTML("beforebegin",html);else v.insertAdjacentHTML("beforeend",html)};
const monthEnd=ym=>{const y=+ym.slice(0,4),m=+ym.slice(5,7),d=new Date(y,m,0).getDate();return`${ym}-${String(d).padStart(2,"0")}`};
async function cleanGo(){if(!isAdmin())return;if(!HOST||!(window.chrome&&window.chrome.webview)){toast(t("desktopOnly"));return}if(archBusy)return;
 const ym=$("#clnYM")&&$("#clnYM").value,K={i:$("#clnI").checked,o:$("#clnO").checked,f:$("#clnF").checked,c:$("#clnC").checked,l:$("#clnL").checked};if(!ym)return;if(!Object.values(K).some(Boolean)){toast(t("clnNone"));return}
 const pw=$("#clnPw").value;if(!pw||!meCred||!ceq(await pbk(pw,meCred.salt),meCred.hash)){toast(t("badLogin"));audit("cleanup refused","bad password");return}
 const what=[K.i&&t("clnInv"),K.o&&t("clnOrd"),K.f&&t("clnFac"),K.c&&t("clnColl"),K.l&&t("clnLog")].filter(Boolean).map(s=>s.split(" — ")[0]).join("، ");
 if(!(await askConfirm(t("clnQ")(ymLbl(ym),what),t("clnB"))))return;archBusy=true;toast(t("clnRun"));const root=core.backupDir||"",cnt={i:0,o:0,f:0,c:0,l:0};
 try{await flushAudit();await loadClients();await loadSord();await loadFacAll();cidx=await dbGet("cidx",{});
  const bk=await hostPost("backup-file",root+"\n"+monFolder(ym));if(!(bk&&bk.ok)){toast(t("clnBkFail"));return}
  /* orders: keep the round number of every order before any is removed */
  const S=ordCyMap();if(sord.some(o=>o.cy==null)){const r=await rmw("sorders",[],a=>{a.forEach(o=>{if(o.cy==null&&S.m[o.id]!=null)o.cy=S.m[o.id]});return a});if(r)sord=r}
  const closedRef=new Set();for(const c of clients){const d=await cData(c.id);if(d.acct)d.acct.invs.forEach(v=>{if(v.status==="closed")v.lines.forEach(l=>{if(l.ref)closedRef.add(l.ref)})})}
  if(K.o){const gone=sord.filter(o=>ymOf(o.date)<=ym&&closedRef.has(o.id)&&recvCount(o)>=ordPieces(o));const months=[...new Set(gone.map(o=>ymOf(o.date)))];let ok=true;
   for(const m of months){const od=ordDocFor(m);if(!(await archPdf(od.title,od.html,"portrait","bk",root,`${monFolder(m)}/${FN.ord}`,`${FN.ord} - ${m}`,true)))ok=false}
   if(ok&&gone.length){const ids=new Set(gone.map(o=>o.id));const r=await rmw("sorders",[],a=>a.filter(o=>!ids.has(o.id)));if(r)sord=r;await rmw("frecv",{},x=>{ids.forEach(id=>delete x[id]);return x});cnt.o=gone.length}}
  if(K.i){for(const c of clients){const d=await cData(c.id);if(!d.acct)continue;const A=acctOf(d),nm=fsafe(c.name),old=A.invs.filter(v=>v.status==="closed"&&invMo(v)<=ym);if(!old.length)continue;const saved=new Set();
    for(const v of old){const doc=acctDoc(c.id,v.no,d);if(!doc)continue;const sameM=old.filter(x=>invMo(x)===invMo(v)).length>1;
     if(await archPdf(doc.title,doc.html,"portrait","bk",root,`${monFolder(invMo(v))}/${FN.cl}/${nm}/${FN.done}`,`${nm} - ${lymd(v.closedAt)}`+(sameM?` - ${t("invNo")} ${v.no}`:""),true))saved.add(v.id)}
    if(!saved.size)continue;const r=await saveClientFile(c.id,d2=>{const A2=acctOf(d2);A2.lastNo=Math.max(n0(A2.lastNo),...A2.invs.map(x=>n0(x.no)));A2.invs=A2.invs.filter(x=>!saved.has(x.id))});if(r)cnt.i+=saved.size}}
  if(K.f){const rows=facacc.filter(r=>ymOf(r.date)<=ym),pays=facpay.filter(p=>ymOf(p.date||lymd(p.ts))<=ym);
   if(rows.length||pays.length){const months=[...new Set(rows.map(r=>ymOf(r.date)))],keepF=facF;let ok=true;
    for(const m of months){facF={n:"",t:"",ag:false,ym:m,edit:false};let fd=null;try{fd=facDoc()}finally{facF=keepF}if(!(fd&&await archPdf(fd.title,fd.html,"portrait","bk",root,`${monFolder(m)}/${FN.fac}`,`${FN.fac} - ${m}`,true)))ok=false}
    if(ok){const net=+(rows.reduce((a,r)=>a+facTot(r),0)-pays.reduce((a,p)=>a+n0(p.amt),0)).toFixed(2),ids=new Set(rows.map(r=>r.id)),pids=new Set(pays.map(p=>p.id));
     const adj={id:uidn(),kind:"adj",type:t("carryRow"),src:"manual",date:monthEnd(ym),name:t("carryUpTo")(ymLbl(ym)),amt:net,pcs:0,m:0,by:me.username,ts:new Date().toISOString(),carry:true};
     const r=await rmw("facacc",[],a=>a.filter(x=>!ids.has(x.id)).concat([adj]));if(r)facacc=r;const p2=await rmw("facpay",[],a=>a.filter(x=>!pids.has(x.id)));if(p2)facpay=p2;
     await rmw("facpr",{},o=>{ids.forEach(id=>delete o[id]);return o});cnt.f=rows.length+pays.length}}}
  if(K.c){const co=await dbGet("colls",[]),vf=await dbGet("vfexp",[]),oc=co.filter(x=>!x.carry&&ymOf(lymd(x.ts))<=ym),ov=vf.filter(e=>ymOf(e.date)<=ym);
   if(oc.length||ov.length){const months=[...new Set(oc.map(x=>ymOf(lymd(x.ts))))];let ok=true;for(const m of months){const rd=rcvDocFor(m,co);if(!(await archPdf(rd.title,rd.html,"portrait","bk",root,`${monFolder(m)}/${FN.rcv}`,`${FN.rcv} - ${m}`,true)))ok=false}
    if(ok){const prevCarry=co.filter(x=>x.carry&&ymOf(lymd(x.ts))<=ym),wal=oc.filter(x=>pmOf(x)==="vf_shop").reduce((a,x)=>a+n0(x.amt)-vfFee(x),0)+prevCarry.reduce((a,x)=>a+n0(x.amt),0)-ov.reduce((a,e)=>a+n0(e.amt)+vfFee(e),0);
     const cr={ts:new Date(monthEnd(ym)+"T12:00:00").toISOString(),cid:"",client:t("carryUpTo")(ymLbl(ym)),amt:+wal.toFixed(2),method:"vf_shop",note:t("carryRow"),by:me.username,carry:true};
     await rmw("colls",[],a=>a.filter(x=>ymOf(lymd(x.ts))>ym).concat(wal?[cr]:[]));
     const vids=new Set(ov.map(e=>e.id));await rmw("vfexp",[],a=>a.filter(e=>!vids.has(e.id)));cnt.c=oc.length+ov.length}}}
  if(K.l){const old=x=>ymOf(x.ts||x.t||x.at||"")<=ym&&!!ymOf(x.ts||x.t||x.at||"");let n=0;
   await rmw("audit",[],a=>{const b=a.filter(x=>!old(x));n+=a.length-b.length;return b});await rmw("notif",[],a=>{const b=a.filter(x=>!old(x));n+=a.length-b.length;return b});
   await rmw("cutscan",{},o=>{Object.keys(o).forEach(k=>{if(o[k]&&o[k].ts&&ymOf(o[k].ts)<=ym){delete o[k];n++}});return o});cnt.l=n}
  const sum=[cnt.i&&t("cInv")(D(cnt.i)),cnt.o&&t("cOrd")(D(cnt.o)),cnt.f&&t("cFac")(D(cnt.f)),cnt.c&&t("cColl")(D(cnt.c)),cnt.l&&t("cLog")(D(cnt.l))].filter(Boolean).join("، ")||"0";
  await rmw("cleanlog",[],a=>a.concat([{at:new Date().toISOString(),by:me.username,ym,sum,cnt}]));audit("data cleanup",`up to ${ym}: ${JSON.stringify(cnt)} (backup ${bk.name})`);toast(t("clnDone")(sum))}
 catch(e){toast(t("monFail"))}finally{archBusy=false}if(mode==="stg")renderStg()}
Object.assign(ACT,{clngo:()=>cleanGo()});

/* ================= v15 ================= */
Object.assign(L.ar,{sswap:"تدوير اللوح تلقائياً (تبديل الطول والعرض) عند تقليل الهدر",bestT:"أفضل ترتيب للقص",bestW:w=>`أقل نسبة هدر: ${w}%`,bestH:a=>`الألواح بالأسفل هي الترتيب الأقل هدراً من بين كل المحاولات. «${a}» يبحث عن ترتيب أفضل.`,vNorm:"عادي",vRot:"تدوير القطع",vSwap:"تدوير اللوح",vUsed:"المُعتمد",swPill:"↻ اللوح مُدار (الطول ⇄ العرض)",
 remT:"القطع المتبقية من الألواح (من الأصغر للأكبر)",remSz:"المقاس (طول × عرض)",remA:"المساحة",remSt:"الحالة",remUse:"صالحة",remScrap:"قصاصة",remBack:"أُعيدت للمخزن",remNone:"لا توجد قطع متبقية.",
 cutSave:"حفظ التفصيل",cutSaved:"تم حفظ التفصيل — يمكن فتحه وتعديله لاحقاً من السجل.",cutEdit:n=>`تعديل تفصيل محفوظ: ${n} — عدّل ثم اضغط «احسب» لتحديث نفس التفصيل والمخزن.`,
 autoRet:l=>`↩ أُعيدت البقايا الصالحة إلى المخزن تلقائياً: ${l}`,allDays:"كل الأيام",dayL:"اليوم",insB:"إدراج صف بعد هذا الصف",insT:"صف جديد",insOk:"إدراج"});
Object.assign(L.en,{sswap:"Auto-rotate the sheet (swap length / width) when it lowers waste",bestT:"Best cutting layout",bestW:w=>`Lowest waste: ${w}%`,bestH:a=>`The sheets below are the lowest-waste arrangement found. “${a}” searches for a better one.`,vNorm:"Normal",vRot:"Rotated pieces",vSwap:"Rotated sheet",vUsed:"used",swPill:"↻ Sheet rotated (L ⇄ W)",
 remT:"Remaining pieces from the sheets (smallest to largest)",remSz:"Size (L × W)",remA:"Area",remSt:"Status",remUse:"Usable",remScrap:"Offcut",remBack:"Returned to stock",remNone:"No remaining pieces.",
 cutSave:"Save layout",cutSaved:"Layout saved — open and edit it later from the history.",cutEdit:n=>`Editing saved layout: ${n} — change it, then Optimize to update the same layout and the stock.`,
 autoRet:l=>`↩ Usable remnants returned to stock automatically: ${l}`,allDays:"All days",dayL:"Day",insB:"Insert a row after this row",insT:"New row",insOk:"Insert"});

/* 1) Warehouse management for the Accountant (prices stay hidden: canPrice() is false for the Accountant) */
if(!RT.accountant.includes("inv")){const i=RT.accountant.indexOf("c");RT.accountant.splice(i>=0?i+1:RT.accountant.length,0,"inv")}

/* helpers */
function retBack(id){const r=lastDeduct&&lastDeduct.ret;return r?r.filter(z=>z.id===id).reduce((a,z)=>a+n0(z.n),0):0}
function remAsc(a){return(a||[]).slice().sort((x,y)=>x.w*x.h-y.w*y.h||Math.min(x.w,x.h)-Math.min(y.w,y.h))}
var YD={},YDL={};
function dayOk(id,d){const v=YD[id];return!v||String(d||"").slice(0,10)===v}
function facSk(r){return r&&r.sk!=null?n0(r.sk):(Date.parse(r&&r.ts)||0)}
const jclone=o=>o?JSON.parse(JSON.stringify(o)):null;
let editEntry=null,facIns=null;

/* 3) saving a stock cut returns the usable remnants to stock (tracked, so undo / edit takes them back) */
const _commitCut15=commitCut;commitCut=function(sol,types){_commitCut15(sol,types);if(!lastDeduct)return;
 const r=st.res,min=Math.max(1,n0(core.retMin)||60)*10,by=me.username,now=new Date().toISOString(),got=[];
 lastDeduct.k=uidn();lastDeduct.ret=[];lastDeduct.keys=[];
 sol.sheets.forEach((s,si)=>(s.rem||[]).forEach((x,ri)=>{if(!okRem98(x))return;const key=r&&r.sol===sol?retKey(r,si,ri):"";if(key&&retDone.has(key))return;
  const w=+(x.w/10).toFixed(1),h=+(x.h/10).toFixed(1);let it=inv.find(i=>i.type===cutType&&((i.w===w&&i.h===h)||(i.w===h&&i.h===w))),created=false;
  if(it){it.qty=n0(it.qty)+1;it.by=by;it.ts=now}else{it={id:uidn(),type:cutType,w,h,qty:1,by,ts:now};inv.push(it);created=true}
  const z=lastDeduct.ret.find(q=>q.id===it.id);if(z)z.n++;else lastDeduct.ret.push({id:it.id,n:1,created});
  if(key){retDone.add(key);lastDeduct.keys.push(key)}got.push(`${D(w)}×${D(h)}`)}));
 saveCut();if(got.length){saveInv();audit("remnant auto return",`${cutType} ${got.join(", ")} ${r&&r.oid||""}`);renderInv();toast(t("dedT")(dedText())+" — "+t("autoRet")(got.join("، ")))}};
const _refund15=refund;refund=function(){const L0=lastDeduct;if(!L0)return;
 (L0.ret||[]).forEach(z=>{const it=inv.find(x=>x.id===z.id);if(!it)return;it.qty=Math.max(0,n0(it.qty)-n0(z.n));if(z.created&&n0(it.qty)<=0)inv=inv.filter(x=>x!==it)});
 (L0.keys||[]).forEach(k=>retDone.delete(k));
 let ch=false;if(L0.k)hist.forEach(e=>{if(e.ded&&e.ded.k===L0.k){e.ded=null;ch=true}});
 _refund15();if(ch)saveHistSoon()};

/* 3) stock-cut layouts stay saved (print / PDF / labels / client invoice save them first) and can be edited later */
function syncEntry(){const x=jobEntry;if(!x||!st.res||x.res!==st.res||x.mode!=="c")return;x.ded=jclone(lastDeduct);x.cc=jclone(cc);saveHistSoon()}
function saveLayout(){const r=st.res;if(!r||mode!=="c"||!me||!cutType)return false;if(jobEntry&&jobEntry.res===r&&hist.includes(jobEntry))return false;
 if(!r.types||!r.types.length||!r.snap)return false;commitCut(r.sol,r.types);addHist();renderType();renderOut();return true}
const _addHist15=addHist;addHist=function(){const r=st.res,e=editEntry;
 if(r&&e&&mode==="c"&&e.mode==="c"&&hist.includes(e)&&e.res!==r&&r.snap){const i=hist.indexOf(e),ne=mkEntry(e.ts,e.mode,JSON.parse(r.snap),r,(jobName.trim()||e.name||"").slice(0,60),e.oid);
  ne.on=ordNo;ne.gt=gType;r.oid=e.oid;r.on=ordNo;r.gt=gType;hist[i]=ne;jobEntry=ne;editEntry=ne;active=i;if(me)dbSet(uk("wip"),{},true);renderHist();saveHist()}
 else _addHist15();
 syncEntry()};
const _restore15=restore;restore=function(i){const e=hist[i];_restore15(i);if(!e)return;editEntry=e.mode==="c"?e:null;
 if(e.mode==="c"){cc=Object.assign({client:"",cid:"",rate:"",pr:[],ref:"",posted:""},jclone(e.cc)||{});lastDeduct=jclone(e.ded);saveCut();renderType();renderOut()}};
const _resetAll15=resetAll;resetAll=function(){editEntry=null;_resetAll15()};
const _remRet15=remRet;remRet=function(si,ri){if(mode==="c"&&saveLayout()){syncEntry();return}_remRet15(si,ri);syncEntry()};
["print","pdf","png","lblopen","ccadd","ccpdf","ccprint"].forEach(k=>{const f=ACT[k];if(!f)return;ACT[k]=(d,b)=>{if(mode==="c")saveLayout();const x=f(d,b);Promise.resolve(x).then(syncEntry,syncEntry);return x}});
Object.assign(ACT,{cutsave:()=>{if(!st.res)return;saveLayout();syncEntry();toast(t("cutSaved"))}});

/* 2) best layout (lowest waste + variants tried), rotated-sheet tag, remaining pieces smallest -> largest */
const _renderOut15=renderOut;renderOut=function(){_renderOut15();const r=st.res,out=$("#out");if(!r||!out||(mode!=="q"&&mode!=="c"))return;const sol=r.sol;
 out.querySelectorAll(".sheetc").forEach((c,i)=>{const s=sol.sheets[i];if(s&&s.sw){const p=c.querySelector(".pills");if(p)p.insertAdjacentHTML("afterbegin",`<span class="pill off2">${t("swPill")}</span>`)}});
 const ex=out.querySelector(".ex");if(ex&&mode==="c")ex.insertAdjacentHTML("afterbegin",`<button class="big sm" data-act="cutsave">💾 ${t("cutSave")}</button>`);
 const w=+wasteOf(sol),vl={norm:t("vNorm"),rot:t("vRot"),swap:t("vSwap")},vars=(r.vars||[]).map(v=>({k:v.k,w:v.k===r.vk?w:+v.w})).sort((a,b)=>a.w-b.w);
 const best=`<div class="card bestc"><div class="hh"><h2>🏆 ${t("bestT")}</h2><span class="pill ok big3">${t("bestW")(D(w.toFixed(1)))}</span></div>${vars.length>1?`<div class="pills">${vars.map(v=>`<span class="pill${v.k===r.vk?" ok":""}">${v.k===r.vk?"✓ ":""}${vl[v.k]||esc(v.k)}: ${D(v.w.toFixed(1))}%${v.k===r.vk?` (${t("vUsed")})`:""}</span>`).join("")}</div>`:""}<p class="hint">${t("bestH")(t("again"))}</p></div>`;
 const first=out.querySelector(".card:not(.alert)");if(first)first.insertAdjacentHTML("afterend",best);
 const all=[];sol.sheets.forEach((s,si)=>(s.rem||[]).forEach((x,ri)=>all.push(Object.assign({},x,{si,ri}))));const rows=remAsc(all);
 const stt=x=>retDone.has(retKey(r,x.si,x.ri))?`<span class="pill ok">↩ ${t("remBack")}</span>`:x.re?`<span class="pill">${t("remUse")}</span>`:`<span class="pill wa">${t("remScrap")}</span>`;
 const rc=`<div class="card remc"><h2>🧩 ${t("remT")} (${D(rows.length)})</h2>${rows.length?`<div class="gridw"><table class="grid"><thead><tr><th>#</th><th>${t("remSz")}</th><th>${t("remA")}</th><th>${t("sheet")}</th><th>${t("remSt")}</th></tr></thead><tbody>${rows.map((x,i)=>`<tr><td class="n">${D(i+1)}</td><td class="dimc">${cm(x.w)} × ${cm(x.h)} ${t("cmU")}</td><td class="a">${m2(x.w*x.h)} ${D("m²")}</td><td class="a">${D(x.si+1)}</td><td class="a">${stt(x)}</td></tr>`).join("")}</tbody></table></div>`:`<p class="hint">${t("remNone")}</p>`}</div>`;
 const sh=out.querySelectorAll(".sheetc");if(sh.length)sh[sh.length-1].insertAdjacentHTML("afterend",rc);
 if(mode==="c"&&editEntry&&hist.includes(editEntry))out.insertAdjacentHTML("afterbegin",`<div class="alert green2 no-print">✏️ ${t("cutEdit")(esc(editEntry.name||autoName(editEntry)))}</div>`)};

/* 4) day filter next to month / year (orders, factory account, receivables & payment ledgers) */
const DAYIDS={fac:1,ord:1,rcv:1};
const _ymPick15=ymPick;ymPick=function(id,ym,list){const h=_ymPick15(id,ym,list);if(!DAYIDS[id]||!/^\d{4}-\d{2}$/.test(ym)||h.indexOf("data-ymm=")<0)return h;
 let src=YDL[id]||[];if(id==="fac")src=facacc.map(r=>r.date).concat(facpay.map(p=>p.date));else if(id==="ord")src=sord.map(o=>o.date);
 const days=[...new Set(src.map(x=>String(x||"").slice(0,10)).filter(x=>/^\d{4}-\d{2}-\d{2}$/.test(x)&&x.slice(0,7)===ym))];if(YD[id]&&YD[id].slice(0,7)===ym&&!days.includes(YD[id]))days.push(YD[id]);days.sort();
 const today=lymd(),sel=`<select data-ymdd="${id}" aria-label="${t("dayL")}"><option value="">${t("allDays")}</option>${days.map(d=>`<option value="${d}"${d===YD[id]?" selected":""}>${D(+d.slice(8,10))}${d===today?" — "+t("today2"):""}</option>`).join("")}</select>`;
 return h.replace("<select data-ymm=",sel+"<select data-ymm=")};
const _setYM15=setYM;setYM=function(id,ym){if(DAYIDS[id]&&YD[id]&&YD[id].slice(0,7)!==ym)YD[id]="";return _setYM15(id,ym)};
document.addEventListener("change",e=>{const el=e.target;if(!el||!el.dataset||el.dataset.ymdd==null)return;const id=el.dataset.ymdd,box=el.closest(".ymp");YD[id]=el.value;
 const y=box&&box.querySelector("[data-ymy]"),m=box&&box.querySelector("[data-ymm]");if(y&&m)setYM(id,`${y.value}-${m.value}`)});
const _startSess15=startSession;startSession=async function(u){YD={};editEntry=null;facIns=null;await _startSess15(u)};

/* 4) factory statement edit mode: insert a row in the middle (right after any row) */
const _drawFac15=drawFac;drawFac=function(){_drawFac15();if(facSub!=="acc"||!facF.edit){facIns=null;return}const tb=document.querySelector("#pageView table.fstm tbody");if(!tb)return;
 tb.querySelectorAll("tr.parr").forEach(tr=>{const f=tr.querySelector("[data-fe]"),td=tr.lastElementChild;if(f&&td)td.insertAdjacentHTML("beforeend",` <button class="ghost sm2" data-act="facins" data-id="${esc(f.dataset.fe)}" title="${t("insB")}" aria-label="${t("insB")}">➕</button>`)});
 if(!facIns)return;const tr=[...tb.querySelectorAll("tr.parr")].find(x=>{const f=x.querySelector("[data-fe]");return f&&f.dataset.fe===facIns.id});if(!tr){facIns=null;return}
 let last=tr;while(last.nextElementSibling&&last.nextElementSibling.classList.contains("subr"))last=last.nextElementSibling;
 last.insertAdjacentHTML("afterend",`<tr class="insr adjr"><td><input type="date" id="insD" value="${esc(facIns.date)}"></td><td colspan="2"><input type="text" id="insN" placeholder="${t("insT")} — ${t("lineD")}"></td><td colspan="3"><input type="text" inputmode="decimal" id="insA" placeholder="${t("amount")} (+ / −)"></td><td colspan="2" class="acts"><button class="big sm" data-act="facinsok">＋ ${t("insOk")}</button> <button class="ghost sm2" data-act="facinsno" aria-label="${t("cancel")}">✕</button></td></tr>`);
 const n=$("#insN");if(n)n.focus()};
async function facInsAdd(){if(!facF.edit||!facIns||!me)return;const a=n0($("#insA").value),nm=$("#insN").value.trim(),date=$("#insD").value||facIns.date;if(!a||!nm){toast(t("amtDescBad"));return}
 const aft=facacc.find(r=>r.id===facIns.after),same=facacc.filter(r=>String(r.date).slice(0,10)===date).sort((x,y)=>facSk(x)-facSk(y));let sk;
 if(aft&&String(aft.date).slice(0,10)===date){const k=facSk(aft),nx=same.find(r=>facSk(r)>k);sk=nx?(k+facSk(nx))/2:k+1}
 const row={id:uidn(),oid:"",kind:"adj",type:t("adjT"),pcs:0,m:0,amt:a,date,name:nm,by:me.username,ts:new Date().toISOString(),src:"manual"};if(sk!==undefined)row.sk=sk;
 const r=await rmw("facacc",[],x=>x.concat([row]));if(r)facacc=r;facIns=null;audit("factory adjustment insert",`${nm}: ${fmt(a)} @ ${date}`);drawFac()}
Object.assign(ACT,{facins:d=>{const g=facGroups(facFiltered()).find(x=>x.rows.some(r=>r.id===d.id));if(!g)return;const last=g.rows.reduce((a,r)=>facSk(r)>facSk(a)?r:a,g.rows[0]);
  facIns={id:g.rows[0].id,date:String(last.date||lymd()).slice(0,10),after:last.id};drawFac()},facinsno:()=>{facIns=null;drawFac()},facinsok:()=>facInsAdd()});
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target&&(e.target.id==="insA"||e.target.id==="insN")){e.preventDefault();if(e.target.id==="insN"){const a=$("#insA");if(a)a.focus()}else facInsAdd()}});

/* ================= v17: فودافون كاش حساب المحل — optional 1% transfer fee + edit mode ================= */
Object.assign(L.ar,{vfFeeL:"رسوم تحويل 1%",vfFeeC:"رسوم 1%",vfFeeS:"رسوم التحويل (الشهر)",vfEdB:"تعديل",vfEdOn:"وضع التعديل — اضغط للإنهاء",
 vfEdHint:"وضع التعديل: عدّل التاريخ أو البيان أو المبلغ أو رسوم 1% لأي مصروف، أو فعّل رسوم 1% على أي واصل. الأرصدة والرسوم تُحسب فوراً، وكل تعديل يُسجَّل في النشاطات. مبلغ الواصل نفسه يُعدّل من حساب العميل."});
Object.assign(L.en,{vfFeeL:"1% transfer fee",vfFeeC:"1% fee",vfFeeS:"Transfer fees (month)",vfEdB:"Edit",vfEdOn:"Edit mode — click to finish",
 vfEdHint:"Edit mode: change the date, description, amount or 1% fee of any expense, or switch the 1% fee on for any received payment. Balances and fees are recalculated at once and every change is written to the activity log. A received amount itself is changed from the client account."});
var vfEdAll=false;
function vfFee(x){return x&&x.fee1&&!x.carry?+(n0(x.amt)*0.01).toFixed(2):0}
function vfKey(x){return `${x&&x.ts||""}|${x&&x.cid||""}`}
Object.assign(ACT,{vfedall:()=>{vfEdAll=!vfEdAll;vfEdit=null;renderRcv()}});
const _startSess17=startSession;startSession=async function(u){vfEdAll=false;await _startSess17(u)};
document.addEventListener("change",async e=>{const el=e.target;if(!el||!el.dataset||!me||(el.dataset.vfx==null&&el.dataset.vfc==null))return;
 const f=el.dataset.f,lbl={date:t("oDate"),desc:t("lineD"),amt:t("amount"),fee1:t("vfFeeL")}[f]||f,show=(k,v)=>k==="fee1"?(v?"✔":"✘"):k==="amt"?fmt(v):String(v||"∅"),now=new Date().toISOString();
 if(el.dataset.vfx!=null){const id=el.dataset.vfx;let nv;
  if(f==="fee1")nv=el.checked;else if(f==="amt"){nv=n0(el.value);if(!(nv>0)){toast(t("amtBad"));renderRcv();return}}
  else if(f==="desc"){nv=el.value.trim();if(!nv){toast(t("amtDescBad"));renderRcv();return}}else if(f==="date")nv=el.value||lymd();else return;
  let old=null,ne=null;await rmw("vfexp",[],x=>{const r=x.find(y=>y.id===id);if(!r)return undefined;old=Object.assign({},r);if(f==="fee1"){if(nv)r.fee1=true;else delete r.fee1}else r[f]=nv;r.uby=me.username;r.uts=now;ne=Object.assign({},r);return x});
  if(old){const fo=vfFee(old),fn=vfFee(ne);audit("wallet edit",`${old.desc} (${old.date}) · ${lbl}: ${show(f,f==="fee1"?!!old.fee1:old[f])} → ${show(f,nv)}${fo!==fn?` · ${t("vfFeeC")}: ${fmt(fo)} → ${fmt(fn)}`:""}`)}}
 else if(f!=="fee1")return;else{const key=el.dataset.vfc,nv=el.checked;let old=null,ne=null;
  await rmw("colls",[],x=>{const r=x.find(y=>!y.carry&&vfKey(y)===key);if(!r)return undefined;old=Object.assign({},r);if(nv)r.fee1=true;else delete r.fee1;r.fby=me.username;r.fts=now;ne=Object.assign({},r);return x});
  if(old)audit("wallet edit",`${t("recv")} — ${old.client} (${lymd(old.ts)}) ${fmt(old.amt)} · ${lbl}: ${show("fee1",!!old.fee1)} → ${show("fee1",nv)} · ${t("vfFeeC")}: ${fmt(vfFee(old))} → ${fmt(vfFee(ne))}`)}
 const ae=document.activeElement,keep=ae&&ae.dataset&&ae.dataset.f?{x:ae.dataset.vfx,c:ae.dataset.vfc,f:ae.dataset.f}:null;await renderRcv();
 if(keep){const q=keep.x!=null?`[data-vfx="${CSS.escape(keep.x)}"][data-f="${keep.f}"]`:keep.c!=null?`[data-vfc="${CSS.escape(keep.c)}"][data-f="${keep.f}"]`:"",n=q&&document.querySelector(q);if(n)n.focus()}});

/* ================= v21: offline sketch reading — RapidOCR → Windows OCR → manual entry; diagnostics on the Save & Backup page ================= */
Object.assign(L.ar,{ocrStop:"⏹ إيقاف القراءة",ocrStopped:"أُوقفت القراءة — أكمل المقاسات يدوياً.",ocrManualT:"تعذّرت القراءة الآلية — أدخل المقاسات يدوياً (Enter ينقل للخانة التالية).",
 ocrNow:e=>`جارٍ القراءة: ${e}`,ocrDone:(n,e)=>`قُرئت ${n} صفحة (${e})`,ocrSomeFail:(n,m)=>`تعذّرت قراءة ${n} من ${m} صفحة — التفاصيل في «الحفظ والنسخ ← تشخيص القراءة». أكمل الناقص يدوياً.`,
 e_rapid:"💻 RapidOCR",e_win:"💻 Windows OCR",e_manual:"⌨️ إدخال يدوي",e_stop:"⏹ أُوقف",
 "w_rapid-missing":"RapidOCR غير مثبت","w_rapid-load":"تعذّر تشغيل RapidOCR","w_rapid-error":"خطأ في RapidOCR","w_rapid-empty":"لم يجد RapidOCR نصاً",w_win:"Windows OCR لم يقرأ شيئاً",w_stop:"أوقفها المستخدم",w_host:"لا رد من البرنامج",w_page:"خطأ في معالجة الصفحة",w_retry:"نجحت بعد إعادة المحاولة",
 dgT:"تشخيص قراءة الرسومات (OCR)",dgEng:"المحركات",dgReady:"جاهز",dgOff:"غير متاح",dgLast:"آخر خطأ في RapidOCR",dgNone:"لا توجد قراءات مسجلة بعد.",dgOnlyFail:"الأخطاء فقط",
 dgTs:"الوقت",dgBy:"المستخدم",dgFile:"الملف / الصفحة",dgRes:"النتيجة",dgWhy:"السبب",dgErr:"الخطأ",dgMs:"المدة",dgClear:"مسح السجل",dgClearQ:"مسح سجل قراءة الرسومات؟",dgRecheck:"إعادة فحص المحرك",dgRechecked:"تم فحص المحرك.",
 winPc:"شباك",cHintL:"اسم من الرسمة (اختياري):",cHintUse:n=>`استخدام «${n}»`,cHintPick:n=>`العميل: ${n}`,resetOrdQ:"مسح الأمر الحالي وبدء أمر جديد؟ (المحفوظ لا يتأثر)"});
Object.assign(L.en,{ocrStop:"⏹ Stop reading",ocrStopped:"Reading stopped — finish the sizes by hand.",ocrManualT:"Automatic reading failed — type the sizes (Enter moves to the next cell).",
 ocrNow:e=>`Reading: ${e}`,ocrDone:(n,e)=>`${n} page(s) read (${e})`,ocrSomeFail:(n,m)=>`${n} of ${m} page(s) could not be read — details in "Save & Backup → Reading diagnostics". Finish them by hand.`,
 e_rapid:"💻 RapidOCR",e_win:"💻 Windows OCR",e_manual:"⌨️ Manual entry",e_stop:"⏹ Stopped",
 "w_rapid-missing":"RapidOCR not installed","w_rapid-load":"RapidOCR could not start","w_rapid-error":"RapidOCR error","w_rapid-empty":"RapidOCR found no text",w_win:"Windows OCR read nothing",w_stop:"stopped by the user",w_host:"no answer from the app",w_page:"page processing error",w_retry:"worked after a retry",
 dgT:"Sketch reading diagnostics (OCR)",dgEng:"Engines",dgReady:"ready",dgOff:"not available",dgLast:"Last RapidOCR error",dgNone:"No readings logged yet.",dgOnlyFail:"Errors only",
 dgTs:"Time",dgBy:"User",dgFile:"File / page",dgRes:"Result",dgWhy:"Reason",dgErr:"Error",dgMs:"Time taken",dgClear:"Clear log",dgClearQ:"Clear the sketch reading log?",dgRecheck:"Re-check engine",dgRechecked:"Engine checked.",
 winPc:"Window",cHintL:"Name on the sketch (optional):",cHintUse:n=>`Use "${n}"`,cHintPick:n=>`Client: ${n}`,resetOrdQ:"Clear the current order and start a new one? (Saved orders are not affected)"});

var ocrRun={stop:false,log:[]};
const ocrWhyL=w=>[...new Set(String(w||"").split(/\s*[·+]\s*/).filter(Boolean))].map(x=>t("w_"+x)||x).join("، ");
const ocrEngL=e=>t("e_"+e)||e;
function ocrLive(txt){const s=document.querySelector("#ocrLive span");if(s)s.textContent=t("ocrNow")(txt)}
function ocrLog(eng,why,err,meta,ms){const m=meta||{};ocrRun.log.push({ts:new Date().toISOString(),by:me?me.username:"",f:String(m.f||"").slice(0,80),p:m.p||1,eng,why:why||"",err:String(err||"").slice(0,300),ms:Math.round(ms||0)})}
function ocrBegin(){ocrRun={stop:false,log:[]};const old=$("#ocrLive");if(old)old.remove();const z=$("#upProg")||document.querySelector("#pageView .card");
 if(z)z.insertAdjacentHTML("afterend",`<div id="ocrLive" class="ocrlive no-print"><span></span><button class="ghost sm2" data-act="ocrstop">${t("ocrStop")}</button></div>`)}
// end of a batch: summary + the page log saved for the diagnostics card (last 400 pages)
function ocrEnd(){const l=$("#ocrLive");if(l)l.remove();const log=ocrRun.log.slice(),eng={};log.forEach(x=>eng[x.eng]=(eng[x.eng]||0)+1);
 if(log.length&&me)rmw("ocrlog",[],a=>a.concat(log).slice(-400));
 log.filter(x=>x.err).forEach(x=>audit("ocr error",`${x.f} p${x.p}: ${x.err}`));
 if(log.length)audit("ocr engines",Object.entries(eng).map(([k,v])=>`${k}×${v}`).join(" "));
 return{n:log.length,eng,fail:log.filter(x=>x.eng==="manual"||x.eng==="stop").length,stop:ocrRun.stop}}
async function ocrOff(c){try{const blob=await new Promise(r=>c.toBlob(r,"image/png")),j=await hostPost("ocr",blob);
  if(!j)return{fail:true,why:"host",err:""};
  if(!(j.ok&&Array.isArray(j.items)))return{fail:true,why:j.why||"error",err:j.err||""};
  return{eng:j.engine||"win",why:j.why||"",err:j.err||"",langs:j.langs||[],words:mergeOcr(j.items.map(i=>({s:String(i.s||"").trim(),x:+i.x,y:+i.y,w:+i.w,h:+i.h,l:i.l||"",n:i.n||0})).filter(i=>i.s))}}
 catch(e){return{fail:true,why:"page",err:(e&&e.name||"Error")+": "+(e&&e.message||"")}}}
// one page: RapidOCR (Windows OCR inside the app as backup); one quick retry when the engine itself failed; null = type by hand
async function ocrAny(c,meta){if(!HOST)return null;if(ocrRun.stop){ocrLog("stop","stop","",meta);return null}
 ocrLive(t("e_rapid"));const t0=performance.now();let o=null,retried=false;
 for(let k=0;k<2;k++){o=await ocrOff(c);if(ocrRun.stop)break;const engFail=o&&(o.why==="host"||/rapid-(error|load)/.test(o.why||""));
  if(o&&o.words&&o.words.length&&!(k===0&&engFail&&o.eng!=="rapid"))break;
  if(!engFail)break;retried=true;await new Promise(r=>setTimeout(r,250))}
 const ms=performance.now()-t0;if(ocrRun.stop){ocrLog("stop","stop","",meta,ms);return null}
 if(o&&o.words&&o.words.length){ocrLog(o.eng,[o.why,retried&&o.eng==="rapid"?"retry":""].filter(Boolean).join(" · "),o.err?"RapidOCR: "+o.err:"",meta,ms);return o}
 ocrLog("manual",[o&&o.why,"win"].filter(Boolean).join(" · "),o&&o.err?"RapidOCR: "+o.err:"",meta,ms);return null}
function ocrPageErr(j,e){const m=e&&e.message?(e.name||"Error")+": "+e.message:e&&e.type==="error"?"ImageError: the file could not be opened (damaged or unsupported image)":"Error: "+String(e);ocrLog("manual","page",m,{f:j.name,p:j.n||1})}

// order upload: stop button while reading, short result toast, manual-entry fallback
const _batchUpload21=batchUpload;batchUpload=async function(files,keep){if(!ordF||!files.length)return;ocrBegin();const n0i=ordF.items.filter(it=>n0(it.l)>0||n0(it.w)>0).length;
 try{await _batchUpload21(files,keep)}finally{const info=ocrEnd();if(ordF){const added=ordF.items.filter(it=>n0(it.l)>0||n0(it.w)>0).length-n0i;
  if(info.stop)toast(t("ocrStopped"));else if(info.n&&info.fail)toast(t("ocrSomeFail")(D(info.fail),D(info.n)));else if(info.n&&added<=0)toast(t("ocrManualT"));
  else if(info.n)toast(t("ocrDone")(D(info.n),Object.keys(info.eng).map(ocrEngL).join("، ")));
  if(added<=0||info.stop||info.fail){setTimeout(()=>{const ins=[...document.querySelectorAll('#ordBody [data-oi][data-f="l"]')];const f=ins.find(x=>!x.value&&!x.disabled)||ins[ins.length-1];if(f)f.focus()},60)}}}};
Object.assign(ACT,{ocrstop:()=>{ocrRun.stop=true;const l=$("#ocrLive");if(l)l.innerHTML=`<span>${t("e_stop")}</span>`}});

// diagnostics card: engine status, last error, page-by-page history with exact time and reason
let dgFail=false;
async function dgHTML(){const st=HOST?await hostPost("ocr-status",""):null,log=(await dbGet("ocrlog",[])).slice().reverse().filter(x=>!dgFail||x.eng==="manual"||x.err).slice(0,150);
 const chip=(ok,l)=>`<span class="chip${ok?" ok":" wa"}">${l}: ${ok?t("dgReady"):t("dgOff")}</span>`;
 return`<div class="hh"><h2>🔎 ${t("dgT")}</h2><div class="hb no-print"><label class="chkl"><input type="checkbox" id="dgFail"${dgFail?" checked":""}> ${t("dgOnlyFail")}</label><button class="ghost" data-act="dgrecheck">↻ ${t("dgRecheck")}</button>${isAdmin()?`<button class="ghost danger2" data-act="dgclear">🗑 ${t("dgClear")}</button>`:""}</div></div>
 <p>${t("dgEng")}: ${st?chip(st.rapid,t("e_rapid"))+(st.rapidErr&&st.rapidErr!=="files"?` <code class="dgc">${esc(st.rapidErr)}</code>`:"")+" "+chip(st.win,t("e_win")):`<span class="hint">${t("desktopOnly")}</span>`}</p>
 ${st&&st.rapidLast?`<p class="danger2">${t("dgLast")}: <code class="dgc">${esc(st.rapidLast)}</code></p>`:""}
 ${log.length?`<div class="gridw"><table class="grid dgt"><thead><tr><th>${t("dgTs")}</th><th>${t("dgBy")}</th><th>${t("dgFile")}</th><th>${t("dgRes")}</th><th>${t("dgWhy")}</th><th>${t("dgErr")}</th><th>${t("dgMs")}</th></tr></thead><tbody>${log.map(x=>`<tr class="${x.eng==="manual"||x.err?"flag":""}"><td>${esc(dtf(x.ts))}</td><td>${esc(x.by||"")}</td><td>${esc(x.f)} · ${D(x.p)}</td><td>${ocrEngL(x.eng)}</td><td>${esc(ocrWhyL(x.why))}</td><td><code class="dgc">${esc(x.err||"")}</code></td><td class="a">${D((x.ms/1000).toFixed(1))} s</td></tr>`).join("")}</tbody></table></div>`:`<p class="hint">${t("dgNone")}</p>`}`}
async function dgMount(){const v=$("#pageView");if(mode!=="stg"||!v)return;let c=$("#dgCard");if(!c){v.insertAdjacentHTML("beforeend",`<div class="card" id="dgCard"><p class="hint">…</p></div>`);c=$("#dgCard")}c.innerHTML=await dgHTML()}
const _renderStg21=renderStg;renderStg=async function(){await _renderStg21();await dgMount()};
Object.assign(ACT,{dgrecheck:async()=>{if(HOST)await hostPost("ocr-status","reset");toast(t("dgRechecked"));dgMount()},
 dgclear:async()=>{if(!isAdmin()||!(await askConfirm(t("dgClearQ"),t("dgClear"))))return;await rmw("ocrlog",[],()=>[]);audit("ocr log cleared","");dgMount()}});
document.addEventListener("change",e=>{if(e.target&&e.target.id==="dgFail"){dgFail=e.target.checked;dgMount()}});

// glass type: the real glass thickness (3–19 mm) + colour, never the drilling size (التخريم, e.g. 25 مم)
function thkPick(text,oneM){const s=String(text||""),re=new RegExp(oneM?THK.source.replace("|ملم)","|ملم|م)"):THK.source,"giu");let m;
 while((m=re.exec(s))){const v=parseFloat(ND(m[1]).replace(",","."));const pre=s.slice(Math.max(0,m.index-14),m.index);if(/تخريم|التخريم|ثقب|خرم|hole/i.test(pre))continue;if(v>=3&&v<=19)return{m,v,s}}return null}
// inside the glass-type cell a tight "10مم" is sometimes read as "10 م": accept a single م there (3–19 only)
fullType=function(g,ctx){const p=thkPick(g)||thkPick(g,true)||thkPick(ctx);if(!p)return String(g||"").trim().replace(/^\s*\d+([.,]\d+)?\s*(مم|mm)\s*$/i,"");
 const near=p.s.slice(p.m.index,p.m.index+p.m[0].length+20),col=((near.match(COLW)||String(g||"").match(COLW)||[])[0])||"",
  d=String(g||"").match(DESC_RE)||String(ctx||"").match(DESC_RE),w=d?(DESC_MAP[d[1].toLowerCase()]||d[1]):"";
 return[`${+p.v} مم`,col,w].filter(Boolean).join(" ")};

// client: only a clean name (letters, no sizes / numbers); filled only when it matches a saved client, otherwise offered as a hint
function cleanClient(s){const raw=String(s||"").normalize("NFKC").trim();if(!raw)return"";const digits=(ND(raw).match(/\d/g)||[]).length;
 const v=raw.replace(/[\d٠-٩۰-۹]+([.,]\d+)?/g," ").replace(/[^\p{L}\s\/.\-()]/gu," ").replace(/\s+/g," ").replace(/^[\s\/.\-()]+|[\s\/.\-()]+$/g,"").trim();
 const letters=(v.match(/\p{L}/gu)||[]).length;if(letters<3||digits>=3||v.length>50)return"";if(/^(اسم|العميل|اسم العميل|الفرع|التاريخ|client|name)$/i.test(v))return"";return v}
const _renderOrdForm21=renderOrdForm;renderOrdForm=function(){_renderOrdForm21();const b=$("#ordBody"),o=ordF;if(!b||!o||!o.cHint||String(o.client||"").trim()||ordLockedOf(o))return;
 const inp=b.querySelector('[data-of="client"]');if(!inp||b.querySelector(".chint"))return;const sim=similarClients(o.cHint,"").slice(0,3);
 (inp.closest("label")||inp).insertAdjacentHTML("afterend",`<div class="chips2 chint no-print"><b>${t("cHintL")}</b>${sim.map(c=>`<button class="chp" data-act="chintpick" data-id="${esc(c.id)}">${esc(t("cHintPick")(c.name))}</button>`).join("")}<button class="chp" data-act="chintuse">${esc(t("cHintUse")(o.cHint))}</button></div>`)};
Object.assign(ACT,{chintuse:()=>{if(!ordF||!ordF.cHint)return;ordF.client=ordF.cHint;ordF.cid="";ordF.cHint="";saveDraft();renderOrd()},
 chintpick:d=>{const c=clients.find(x=>x.id===d.id);if(!ordF||!c)return;ordF.client=c.name;ordF.cid=c.id;ordF.cHint="";saveDraft();renderOrd()}});

// top "جديد / إعادة ضبط": resets the form of the page in use
$("#new").onclick=async()=>{if(!me)return;
 if(mode==="q"||mode==="c")return askReset();
 if(mode==="ord"){if(ocrRun&&!ocrRun.stop)ocrRun.stop=true;const o=ordF,dirty=o&&!o.id&&((o.items||[]).some(i=>n0(i.l)||n0(i.w))||String(o.client||"").trim()||(o.files||[]).length);
  if(dirty&&!(await askConfirm(t("resetOrdQ"),t("resetOk"))))return;ordSub="new";ordF=oBlank();dbSet(uk("odraft"),{},true);const f=$("#ordFiles");if(f)f.value="";audit("order form reset","");renderOrd();
  setTimeout(()=>{const i=document.querySelector('#ordBody [data-of="client"]');if(i)i.focus()},50);return}
 if(mode==="dim"){ACT.dimclear();return}
 if(mode==="rev"){rev=null;go("q");return}
 renderAll()};

/* ================= v19: outer panel sizes only — holes / hinges / offsets / window cut-outs ignored ================= */
// Sheet style (reference samples): each glass panel is a drawn rectangle; its outer sizes are written in red —
// width above or below the panel, length beside its left or right edge (inside or just outside). Hole, hinge and
// offset sizes are black; a window cut-out is a smaller rectangle inside a panel; "عدد N" inside a panel is its quantity.
// Slanted (trapezoid) panels carry two widths and/or two lengths: the largest of each is the bounding size.
const _readPieces19=readPieces;
// "تكاية ..." labels (supports / locks / hinges) point with an arrow at an offset number just below them: that number is not a panel size
function takZones(words){return words.filter(w=>/تكاي[ةه]|تكايا/.test(norm(String(w.s)))).map(w=>({x0:w.x-w.w*1.5,x1:w.x+w.w*2.5,y0:w.y,y1:w.y+Math.max(w.h,8)*6.5}))}
function rectIn(a,b,tol){return a!==b&&a.x0>=b.x0-tol&&a.x1<=b.x1+tol&&a.y0>=b.y0-tol&&a.y1<=b.y1+tol&&(a.x1-a.x0)*(a.y1-a.y0)<(b.x1-b.x0)*(b.y1-b.y0)*.8}
function pieceQty(outer,words,nums,isIn){const qty=outer.map(()=>0),used=new Set();
 const qw=words.map((w,i)=>({i,s:norm(String(w.s)).replace(/\s+/g,""),raw:String(w.s),cx:w.x+w.w/2,cy:w.y+w.h/2,h:Math.max(4,w.h)}));
 outer.forEach((r,ri)=>{
  qw.filter(x=>/عدد/.test(x.s)&&isIn(x,r)).forEach(a=>{if(qty[ri])return;const inl=ND(a.raw).match(/\d+/);if(inl){qty[ri]=parseInt(inl[0])||0;nums.filter(t=>t.i===a.i).forEach(t=>used.add(t.i));return}
   const n=nums.filter(t=>!used.has(t.i)&&Number.isInteger(t.v)&&t.v>=1&&t.v<=500&&Math.abs(t.cy-a.cy)<Math.max(t.h,a.h)*.8&&Math.abs(t.cx-a.cx)<a.h*5).sort((p,q)=>Math.abs(p.cx-a.cx)-Math.abs(q.cx-a.cx))[0];
   if(n){qty[ri]=n.v;used.add(n.i)}});
  if(!qty[ri]){const qt=qw.find(x=>isIn(x,r)&&/^[x×*]\s*[\d٠-٩]+$|^[\d٠-٩]+\s*(قطع|قطعه|قطعة|pcs)$/i.test(x.raw.trim()));if(qt){qty[ri]=parseInt(ND(qt.raw).replace(/\D/g,""))||0;nums.filter(t=>t.i===qt.i).forEach(t=>used.add(t.i))}}});
 return{qty:qty.map(q=>q>0?q:1),used}}
readPieces=function(cv,S,rects,words){
 const tol=Math.max(4,cv.width*.004),outer=rects.filter(r=>!rects.some(o=>rectIn(r,o,tol))),inner=rects.filter(r=>!outer.includes(r));
 const isIn=(t,r,m)=>{m=m||0;return t.cx>r.x0-m&&t.cx<r.x1+m&&t.cy>r.y0-m&&t.cy<r.y1+m};
 const nums=words.map((w,i)=>({i,v:tokNum(w.s),cx:w.x+w.w/2,cy:w.y+w.h/2,h:Math.max(4,w.h),wd:Math.max(4,w.w),w})).filter(t=>t.v!==null&&t.v>0);
 nums.forEach(t=>t.red=redFrac(cv,t.w));
 const Q=pieceQty(outer,words,nums,isIn);
 const cand=nums.filter(t=>!Q.used.has(t.i)&&!inner.some(r=>isIn(t,r))&&t.v>=5),
  near=t=>outer.some(r=>isIn(t,r,Math.max(r.x1-r.x0,r.y1-r.y0)*.25)),reds=cand.filter(t=>t.red>.3&&near(t));
 if(reds.length<2){
  // no red sizes on this sheet: earlier reader, without nested cut-outs, with the quantity found above
  const old=_readPieces19(cv,S,rects,words);return old.filter(p=>!inner.includes(p.box)).map(p=>{const k=outer.indexOf(p.box);if(k>=0&&Q.qty[k]>1)p.q=Q.qty[k];return p})}
 const L=outer.map(()=>[]),W=outer.map(()=>[]);
 reds.forEach(t=>{const host=outer.find(r=>isIn(t,r));
  if(host){const k=outer.indexOf(host),w=host.x1-host.x0,h=host.y1-host.y0,rx=(t.cx-host.x0)/w,ry=(t.cy-host.y0)/h;
   if((ry<.14||ry>.86)&&rx>.2&&rx<.8)W[k].push(t.v);else if(rx<.32||rx>.68)L[k].push(t.v);return}
  let best=null;outer.forEach((r,ri)=>{const w=r.x1-r.x0;
   if(t.cx>=r.x0-.1*w&&t.cx<=r.x1+.1*w){const d=t.cy<r.y0?r.y0-t.cy:t.cy>r.y1?t.cy-r.y1:1e9;if(d<t.h*3&&(!best||d<best.d))best={d,ri,ax:"w"}}
   if(t.cy>=r.y0&&t.cy<=r.y1){const d=t.cx<r.x0?r.x0-t.cx:t.cx>r.x1?t.cx-r.x1:1e9;if(d<Math.max(t.h*4,t.wd*1.5)&&(!best||d<best.d))best={d,ri,ax:"l"}}});
  if(best)(best.ax==="w"?W:L)[best.ri].push(t)});
 return outer.map((r,k)=>{const pw=r.x1-r.x0,ph=r.y1-r.y0;let l=L[k].length?Math.max(...L[k]):null,w=W[k].length?Math.max(...W[k]):null,est=false;
  if(l&&!w){w=Math.round(l*pw/ph/5)*5||1;est=true}else if(w&&!l){l=Math.round(w*ph/pw/5)*5||1;est=true}
  return{l,w,q:Q.qty[k],est,flag:est||!l||!w||L[k].length>2||W[k].length>2,box:r}})};

/* ================= v20: sizes found by position (no colour needed); window cut-outs become their own pieces ================= */
// Each drawn rectangle is a piece. Its width is written above / below it (or just inside its top / bottom edge, centred);
// its length beside its left / right edge (inside near the edge or just outside). Every such number is collected and the
// largest width and largest length are taken (bounding size; hole / hinge offsets are smaller and lose).
// A rectangle drawn inside a panel (window / cut-out, شباك) is read the same way and becomes its own row,
// with the quantity of its panel.
Object.assign(L.ar,{winPc:"شباك"});Object.assign(L.en,{winPc:"Window"});
readPieces=function(cv,S,rects,words){
 const tol=Math.max(4,cv.width*.004),outer=rects.filter(r=>!rects.some(o=>rectIn(r,o,tol))),inner=rects.filter(r=>!outer.includes(r));
 const isIn=(t,r,m)=>{m=m||0;return t.cx>r.x0-m&&t.cx<r.x1+m&&t.cy>r.y0-m&&t.cy<r.y1+m};
 // two sizes written either side of a panel border can come back as one token ("217.5217.5"): split them
 words=words.map(w=>/[←→↑↓↔↕⇄⇆➔➜►◄▲▼]/.test(String(w.s))?{...w,s:String(w.s).replace(/[←→↑↓↔↕⇄⇆➔➜►◄▲▼]+/g," ").trim()}:w).filter(w=>w.s).flatMap(w=>{const m=ND(String(w.s)).match(/^(\d{1,3}\.\d)(\d{1,3}\.\d)$/);if(!m)return[w];const hw=w.w/2;return[{...w,s:m[1],w:hw},{...w,s:m[2],x:w.x+hw,w:hw}]});
 const nums=words.map((w,i)=>({i,v:tokNum(w.s),cx:w.x+w.w/2,cy:w.y+w.h/2,h:Math.max(4,w.h),wd:Math.max(4,w.w),w})).filter(t=>t.v!==null&&t.v>0);
 nums.forEach(t=>t.red=redFrac(cv,t.w));const Q=pieceQty(outer,words,nums,isIn),taken=new Set(),tk=takZones(words),cand=nums.filter(t=>!Q.used.has(t.i)&&t.v>=5&&!tk.some(z=>t.cx>z.x0&&t.cx<z.x1&&t.cy>z.y0&&t.cy<z.y1));
 // number position relative to one rectangle: "w", "l" or null
 const axisIn=(t,r)=>{const w=r.x1-r.x0,h=r.y1-r.y0,rx=(t.cx-r.x0)/w,ry=(t.cy-r.y0)/h;if(isVert(t))return"l";
  // a narrow strip has no room for a width inside: every number in it (except right on the top / bottom edge) is a length candidate
  if(w<Math.max(t.wd*2.6,h*.22))return ry<.04||(ry>.91&&rx>.15&&rx<.85)?"w":"l";   // v48: a centred number near the bottom of a narrow panel is its width (top: still a length)
  // v43: in a short wide panel the width sits close to the middle — a centred number within ~1.6 text heights of the top / bottom edge is still the width
  // v47: decide by the nearest edge — a number much closer to the top / bottom edge than to a side is a width, and the other way round
  const dTB=Math.min(t.cy-r.y0,r.y1-t.cy),dLR=Math.min(t.cx-r.x0,r.x1-t.cx);
  if(dTB<t.h*1.6&&dTB<=dLR*.6)return"w";
  return((ry<.14||ry>.86)&&rx>.2&&rx<.8&&dTB<=dLR)?"w":rx<.32||rx>.68?"l":null};
 const axisOut=(t,r)=>{const w=r.x1-r.x0;
  if(t.cx>=r.x0-.1*w&&t.cx<=r.x1+.1*w){const d=t.cy<r.y0?r.y0-t.cy:t.cy>r.y1?t.cy-r.y1:1e9;if(d<t.h*1.9)return{ax:"w",d}}
  if(t.cy>=r.y0&&t.cy<=r.y1){const d=t.cx<r.x0?r.x0-t.cx:t.cx>r.x1?t.cx-r.x1:1e9;if(d<Math.max(t.h*4,t.wd*1.5))return{ax:"l",d}}return null};
 // 1) windows first: numbers inside them, or just around them inside their panel
 const parentOf=r=>outer.find(o=>rectIn(r,o,tol)),wins=inner.map(r=>({r,p:parentOf(r),L:[],W:[]})).filter(x=>x.p);
 wins.forEach(x=>cand.forEach(t=>{if(taken.has(t.i)||!isIn(t,x.p))return;let ax=null;
  if(isIn(t,x.r))ax=axisIn(t,x.r);else{const o=axisOut(t,x.r);if(o)ax=o.ax}
  if(ax){(ax==="w"?x.W:x.L).push(t);taken.add(t.i)}}));
 // 2) panels: numbers inside (outside any window), then numbers outside every panel go to the nearest edge
 const L=outer.map(()=>[]),W=outer.map(()=>[]);
 cand.forEach(t=>{if(taken.has(t.i)||inner.some(r=>isIn(t,r)))return;const host=outer.find(r=>isIn(t,r));
  if(host){const ax=axisIn(t,host);if(ax)(ax==="w"?W:L)[outer.indexOf(host)].push(t);return}
  let best=null;outer.forEach((r,ri)=>{const o=axisOut(t,r);if(o&&(!best||o.d<best.d))best={...o,ri}});if(best)(best.ax==="w"?W:L)[best.ri].push(t)});
 if(!L.some(a=>a.length)&&!W.some(a=>a.length)&&!wins.some(x=>x.L.length||x.W.length))return _readPieces19(cv,S,rects,words).filter(p=>!inner.includes(p.box));
 const nC=a=>{const rd=a.filter(t=>t.red>.3);return rd.length?rd.length:a.length};   // v43: with red sizes, black hinge / hole offsets do not mark the row
 const size=(r,Ls,Ws)=>{const pw=r.x1-r.x0,ph=r.y1-r.y0;let l=pickSize(Ls),w=pickSize(Ws),est=false;
  if(l&&!w){w=Math.round(l*pw/ph/5)*5||1;est=true}else if(w&&!l){l=Math.round(w*ph/pw/5)*5||1;est=true}
  // a drawn piece clearly taller than wide should not come out shorter than wide (and the other way round): mark it for review
  const odd=l&&w&&((ph>pw*1.3&&l<w)||(pw>ph*1.3&&w<l));return{l,w,est,flag:est||!l||!w||nC(Ls)>2||nC(Ws)>2||odd,lt:pickTok(Ls),wt:pickTok(Ws),cl:Ls,cw:Ws}};
 const out=[];outer.forEach((r,k)=>{out.push({...size(r,L[k],W[k]),q:Q.qty[k],box:r});
  wins.filter(x=>x.p===r&&(x.L.length||x.W.length)).forEach(x=>out.push({...size(x.r,x.L,x.W),q:Q.qty[k],win:true,box:x.r}))});
 return out};

const _renderOrdForm20=renderOrdForm;renderOrdForm=function(){_renderOrdForm20();const b=$("#ordBody");if(!b||!ordF)return;
 b.querySelectorAll(".otbl tbody tr").forEach((tr,i)=>{const it=ordF.items[i];if(it&&it.win&&!tr.querySelector(".winb")){const c=tr.querySelector('[data-f="type"]');if(c)c.insertAdjacentHTML("afterend",`<span class="chip winb" title="${t("winPc")}">🪟 ${t("winPc")}</span>`)}})};

/* ================= v22: statement import, sketch refinements, factory page clean-up, order form top "New" ================= */
Object.assign(L.ar,{stM:"إجمالي الأمتار",stRate:"سعر المتر",stAmt:"الإجمالي",stNote:"ملاحظات",stBox:"بيانات الكشف",stPaid:"الواصل",stPDate:"تاريخ الدفعة",stExtras:"سطور إضافية (حفر، مفصلات، إكسسوار…)",stOld:"قديم / رصيد سابق",
 stGlass:"إجمالي الزجاج",stExT:"إجمالي الإضافات",stPaidT:"إجمالي الواصل",stRem:"الباقي (محسوب)",stRemSheet:"الباقي في الكشف",stNone:"—",stSum:"سطر الإجمالي في الملف (للمراجعة فقط)",dmU:"dm",
 newTop:"جديد",fcarryPh:"تلقائي",fcarryHint:"اكتب المبلغ المُرحّل لهذا الشهر (فارغ = حساب تلقائي)",fcarrySet:"تعديل المُرحّل",payLocked:"🔒 إضافة الدفعات للمصنع للمدير / الأدمن فقط",
 adjTop:"سطر جديد (ملاحظة / تسوية) — يظهر أعلى الجدول",adjNoteOnly:"اكتب البيان (المبلغ اختياري)."});
Object.assign(L.en,{stM:"Total m²",stRate:"Price / m²",stAmt:"Total",stNote:"Notes",stBox:"Statement data",stPaid:"Paid",stPDate:"Payment date",stExtras:"Extra lines (drilling, hinges, accessories…)",stOld:"Old / previous balance",
 stGlass:"Glass total",stExT:"Extras total",stPaidT:"Total paid",stRem:"Remaining (calculated)",stRemSheet:"Remaining on the sheet",stNone:"—",stSum:"Total row in the file (for checking only)",dmU:"dm",
 newTop:"New",fcarryPh:"automatic",fcarryHint:"Type the carried-forward amount for this month (empty = automatic)",fcarrySet:"Edit carried amount",payLocked:"🔒 Factory payments are added by the Manager / Admin only",
 adjTop:"New line (note / settlement) — shown at the top of the table",adjNoteOnly:"Type the description (amount optional)."});

/* ---- 1) order form: top "جديد" (same as the bottom one) + header fields never touched by removing a page image ---- */
const _renderOrdForm22=renderOrdForm;renderOrdForm=function(){_renderOrdForm22();const b=$("#ordBody");if(!b||!ordF||b.querySelector("[data-act=onewtop]"))return;
 const h=b.querySelector(".ohead");if(h)h.insertAdjacentHTML("beforebegin",`<div class="tb no-print otop"><button class="ghost" data-act="onewtop">⟲ ${t("newTop")}</button></div>`)};
Object.assign(ACT,{onewtop:()=>{const m=mode;if(m!=="ord")return;$("#new").onclick()}});
const _pgRemove22=pgRemove;pgRemove=async function(i){const o=ordF;if(!o)return _pgRemove22(i);const keep={};["client","cid","cLinked","date","dateSet","gtype","note","agra","prOv","no","cHint"].forEach(k=>keep[k]=o[k]);
 await _pgRemove22(i);if(ordF===o){Object.keys(keep).forEach(k=>{if(keep[k]!==undefined)o[k]=keep[k]});saveDraft();renderOrd()}};

/* ---- 2/3) statements & invoices: column meanings, totals rows, payments, extra lines ---- */
const stKey=s=>norm(String(s||"")).replace(/[اأإآ]/g,"").replace(/\s+/g," ").trim();
const ST_COLS=[["m",/جملي ?لمتر|^لمتر$|لمسحه|م2|م²/],["rate",/سعر/],["amt",/جملي|لقيمه|لمبلغ/],["paid",/لوصل|لمدفوع/],["pdate",/تريخ/],["rem",/لبقي|لمتبقي/],["note",/ملحظ|ملحوظ/]];
const ST_TOTAL=/(^|\s)(و?ل)?جملي|(^|\s)لمجموع|^total/i,ST_OLD=/قديم|رصيد سبق|سبق|حسب قديم/;
const money=s=>{const x=String(s||"").replace(/[٠-٩]/g,c=>c.charCodeAt(0)-1632).replace(/[۰-۹]/g,c=>c.charCodeAt(0)-1776).replace(/\s/g,"").trim();const neg=/^[-−(]/.test(x)?-1:1,y=x.replace(/^[-−(]|\)$/g,"");if(/^\d{1,3}(,\d{3})+(\.\d+)?$/.test(y))return neg*parseFloat(y.replace(/,/g,""));const v=numOf(y);return v===null?null:neg*v};
// glass type text from mirrored PDF cells ("ممشفاف10" -> "10 مم شفاف")
function stType(s){let x=String(s||"").replace(/\s+/g," ").trim();const m=x.match(/^(\D*?)\s*(\d{1,2}(?:[.,]\d)?)$/);if(m&&/مم|سيكوريت|شفاف/.test(m[1]))x=m[2]+" "+m[1];
 x=x.replace(/(\d)\s*(مم)\s*(?=[\p{L}])/u,"$1 $2 ").replace(/^(\d+(?:[.,]\d)?)(?=[^\d\s.,])/,"$1 ").replace(/\s+/g," ").trim();return x}
const _parseSheet22=parseSheet;
parseSheet=function(pages){const base=_parseSheet22(pages);let stmt=null,hdr=null;const rows=[],extras=[],pays=[];let rem=null,sum=null,unknown=[];
 pages.forEach(pg=>pdfLines(pg.items,pg.tol).forEach(cells=>{const keys=cells.map(c=>Object.keys(KW).find(k=>KW[k].test(DIG(c.s).trim())));
  if(keys.filter(k=>k==="l"||k==="w"||k==="q").length>=2){hdr=cells.map((c,i)=>{let k=keys[i]||"x";const sk=stKey(c.s);
    if(k==="x"||k==="t"){const m=ST_COLS.find(([,re])=>re.test(sk));if(m&&!(k==="t"&&m[0]!=="note"))k="s:"+m[0]}
    return{x:c.x+c.w/2,k,name:c.s}});if(hdr.some(h=>h.k.startsWith("s:")))stmt=stmt||{};hdr.forEach(h=>{if(h.k==="x"&&!unknown.includes(h.name))unknown.push(h.name)});return}
  if(!hdr||!hdr.some(h=>h.k.startsWith("s:")))return;
  const r={type:"",l:"",w:"",q:"",extra:{},flag:false},ty=[];
  cells.forEach(c=>{const cx=c.x+c.w/2,h=hdr.reduce((b,h)=>Math.abs(h.x-cx)<Math.abs(b.x-cx)?h:b,hdr[0]),v=numOf(c.s),mv=money(c.s);
   if(h.k.startsWith("s:")){const k=h.k.slice(2);if(k==="note"||k==="pdate")r[k]=((r[k]||"")+" "+c.s).trim();else if(mv!==null)r[k]=mv;else ty.push(c.s);return}
   if(v!==null&&(h.k==="l"||h.k==="w"||h.k==="q")){if(r[h.k]==="")r[h.k]=v;else r.flag=true}
   else if(v!==null&&h.k==="n"){}
   else if(h.k==="x")r.extra[h.name]=(r.extra[h.name]?r.extra[h.name]+" ":"")+c.s;
   else ty.push(c.s)});
  r.type=stType(ty.join(" "));const tk=stKey(r.type);
  if(r.paid>0)pays.push({amt:r.paid,date:r.pdate||"",of:r.type});
  if(r.rem!==undefined&&r.rem!==null&&r.rem!=="")rem=r.rem;
  if(ST_TOTAL.test(tk)){sum={q:n0(r.q),m:n0(r.m),amt:n0(r.amt)||n0(r.w)||0,label:r.type};return}
  if(n0(r.l)>0&&n0(r.w)>0){if(!(r.q>0)){r.q=1;r.flag=true}rows.push(r);return}
  if(r.type&&(n0(r.amt)||n0(r.rate)||n0(r.q)))extras.push({type:r.type,q:n0(r.q)||1,rate:n0(r.rate),amt:n0(r.amt)||n0(r.rate)*(n0(r.q)||1),note:r.note||"",old:ST_OLD.test(tk),inc:true})}));
 if(!stmt){base.rows=base.rows.filter(r=>!ST_TOTAL.test(stKey(r.type)));return base}
 // dimension unit from the amounts: amount ≈ price × area × qty
 let unit=null;const ks=rows.filter(r=>n0(r.amt)>0&&n0(r.rate)>0).map(r=>n0(r.amt)/(n0(r.rate)*n0(r.l)*n0(r.w)*Math.max(1,n0(r.q))));
 if(ks.length){const k=ks.sort((a,b)=>a-b)[ks.length>>1],c=[["mm",1e-6],["cm",1e-4],["dm",1e-2],["m",1]].map(([u,e])=>[u,Math.abs(Math.log10(k/e))]).sort((a,b)=>a[1]-b[1])[0];if(c[1]<.35)unit=c[0]}
 return{rows,extraCols:unknown,stmt:{pays,extras,rem,sum,unit}}};

const revF=()=>rev&&rev.unit==="mm"?.1:rev&&rev.unit==="m"?100:rev&&rev.unit==="dm"?10:1;
function revArea(r){const f=revF();return n0(r.l)*f*n0(r.w)*f/1e4*Math.max(1,n0(r.q))}
function revAmt(r){return n0(r.amt)>0?n0(r.amt):revArea(r)*n0(r.rate)}
function stTotals(){const S=rev.stmt||{},g=rev.rows.filter(r=>r.inc).reduce((a,r)=>a+revAmt(r),0),ex=(S.extras||[]).filter(e=>e.inc&&!e.old).reduce((a,e)=>a+n0(e.amt),0),
 old=(S.extras||[]).filter(e=>e.inc&&e.old).reduce((a,e)=>a+n0(e.amt),0),paid=(S.pays||[]).reduce((a,p)=>a+n0(p.amt),0);return{g,ex,old,paid,rem:g+ex+old-paid}}
function stTableHTML(){const R=rev,uk2=(R.extraCols||[]);
 const rs=R.rows.map((r,i)=>{const c=f=>`data-rv="${i}" data-g="rev" data-f="${f}"`;return`<tr class="${r.flag?"flag":""}"><td><input type="checkbox" ${c("inc")} ${r.inc?"checked":""}></td><td class="n">${i+1}</td><td><input type="text" ${c("type")} value="${esc(r.type)}"></td><td><input type="text" inputmode="decimal" ${c("l")} value="${r.l}"></td><td><input type="text" inputmode="decimal" ${c("w")} value="${r.w}"></td><td><input type="text" inputmode="decimal" ${c("q")} value="${r.q}"></td>
  <td class="a st-m">${fmt(revArea(r),2)}</td><td><input type="text" inputmode="decimal" ${c("rate")} value="${r.rate===undefined?"":r.rate}"></td><td class="a st-a">${fmt(revAmt(r))}</td><td><input type="text" ${c("note")} value="${esc(r.note||"")}"></td>
  ${uk2.map(k=>`<td><input type="text" data-rv="${i}" data-g="rev" data-f="x:${esc(k)}" value="${esc(r.extra[k]||"")}"></td>`).join("")}<td class="es">${r.flag?"⚠":""}</td><td class="no-print"><button class="x" data-act="revdel" data-i="${i}">✕</button></td></tr>`}).join("");
 return`<thead><tr><th>${t("inc")}</th><th>#</th><th>${t("type")}</th><th>${t("len")}</th><th>${t("wid")}</th><th>${t("qty")}</th><th>${t("stM")}</th><th>${t("stRate")}</th><th>${t("stAmt")}</th><th>${t("stNote")}</th>${uk2.map(k=>`<th>${esc(k)}</th>`).join("")}<th></th><th class="no-print"></th></tr></thead><tbody>${rs}</tbody>
  <tfoot><tr><td colspan="5">${t("total")}</td><td>${D(R.rows.filter(r=>r.inc).reduce((a,r)=>a+n0(r.q),0))}</td><td>${fmt(R.rows.filter(r=>r.inc).reduce((a,r)=>a+revArea(r),0),2)}</td><td></td><td>${fmt(stTotals().g)}</td><td colspan="${3+uk2.length}"></td></tr></tfoot>`}
function stBoxHTML(){const S=rev.stmt,T=stTotals(),cur=esc(core.currency);
 return`<div class="card" id="stBox"><h2>🧾 ${t("stBox")}</h2>
 ${(S.extras||[]).length?`<h4>${t("stExtras")}</h4><div class="gridw"><table class="grid"><thead><tr><th>${t("inc")}</th><th>${t("lineD")}</th><th>${t("qty")}</th><th>${t("stRate")}</th><th>${t("stAmt")}</th><th>${t("stNote")}</th></tr></thead><tbody>${S.extras.map((e,i)=>`<tr${e.old?' class="ob"':""}><td><input type="checkbox" data-stx="${i}" data-f="inc" ${e.inc?"checked":""}></td><td><input type="text" data-stx="${i}" data-f="type" value="${esc(e.type)}">${e.old?` <span class="chip">${t("stOld")}</span>`:""}</td><td><input type="text" inputmode="decimal" data-stx="${i}" data-f="q" value="${e.q}"></td><td><input type="text" inputmode="decimal" data-stx="${i}" data-f="rate" value="${e.rate||""}"></td><td><input type="text" inputmode="decimal" data-stx="${i}" data-f="amt" value="${e.amt||""}"></td><td><input type="text" data-stx="${i}" data-f="note" value="${esc(e.note||"")}"></td></tr>`).join("")}</tbody></table></div>`:""}
 <h4>${t("stPaid")}</h4>${(S.pays||[]).length?`<table class="grid"><thead><tr><th>${t("stPDate")}</th><th>${t("stPaid")}</th><th>${t("lineD")}</th></tr></thead><tbody>${S.pays.map(p=>`<tr><td>${esc(p.date||"—")}</td><td class="a">${fmt(p.amt)}</td><td>${esc(p.of||"")}</td></tr>`).join("")}</tbody></table>`:`<p class="hint">${t("stNone")}</p>`}
 <div class="stats st-sum"><div class="st"><b>${fmt(T.g)}</b><span>${t("stGlass")}</span></div><div class="st"><b>${fmt(T.ex)}</b><span>${t("stExT")}</span></div>${T.old?`<div class="st"><b>${fmt(T.old)}</b><span>${t("stOld")}</span></div>`:""}<div class="st g"><b>${fmt(T.paid)}</b><span>${t("stPaidT")}</span></div><div class="st w"><b>${fmt(T.rem)} <small>${cur}</small></b><span>${t("stRem")}</span></div>${S.rem!==null&&S.rem!==undefined?`<div class="st"><b>${fmt(S.rem)}</b><span>${t("stRemSheet")}</span></div>`:""}</div>
 ${S.sum?`<p class="hint">${t("stSum")}: ${esc(S.sum.label)} — ${D(S.sum.q||"")} ${S.sum.amt?"· "+fmt(S.sum.amt):""}</p>`:""}</div>`}
const _renderRev22=renderRev;renderRev=function(){_renderRev22();if(!rev||!rev.stmt)return;const v=$("#pageView");if(!v)return;
 const sel=$("#rvunit");if(sel&&!sel.querySelector('option[value="dm"]')){sel.insertAdjacentHTML("beforeend",`<option value="dm"${rev.unit==="dm"?" selected":""}>dm</option>`)}
 const tb=v.querySelectorAll(".card table.grid")[0];if(tb)tb.innerHTML=stTableHTML();const card=tb&&tb.closest(".card");if(card&&!$("#stBox"))card.insertAdjacentHTML("afterend",stBoxHTML())};
const _revEdit22=revEdit;revEdit=function(el){const r=rev&&rev.rows[+el.dataset.rv],f=el.dataset.f;if(!r)return;
 if(f==="note"){r.note=el.value;return}if(f==="rate"){r.rate=el.value===""?"":n0(el.value);r.amt="";}else _revEdit22(el);
 if(rev.stmt){const tr=el.closest("tr");if(tr){const m=tr.querySelector(".st-m"),a=tr.querySelector(".st-a");if(m)m.textContent=fmt(revArea(r),2);if(a)a.textContent=fmt(revAmt(r))}clearTimeout(revEdit.t);revEdit.t=setTimeout(()=>{const b=$("#stBox");if(b)b.outerHTML=stBoxHTML()},400)}};
document.addEventListener("input",e=>{const el=e.target;if(!el||!el.dataset||el.dataset.stx==null||!rev||!rev.stmt)return;const x=rev.stmt.extras[+el.dataset.stx],f=el.dataset.f;if(!x)return;
 if(f==="type"||f==="note")x[f]=el.value;else if(f!=="inc"){x[f]=n0(el.value);if(f!=="amt")x.amt=n0(x.rate)*Math.max(1,n0(x.q))}clearTimeout(revEdit.t);revEdit.t=setTimeout(()=>{const b=$("#stBox");if(b)b.outerHTML=stBoxHTML()},500)});
document.addEventListener("change",e=>{const el=e.target;if(el&&el.dataset&&el.dataset.stx!=null&&el.dataset.f==="inc"&&rev&&rev.stmt){rev.stmt.extras[+el.dataset.stx].inc=el.checked;const b=$("#stBox");if(b)b.outerHTML=stBoxHTML()}
 if(el&&el.id==="rvunit"&&rev&&rev.stmt){rev.unit=el.value;renderRev()}});
Object.assign(ACT,{revdel:d=>{if(!rev)return;rev.rows.splice(+d.i,1);renderRev()}});
// review export (PDF / print): same column order + statement box
const _docOf22=docOf;docOf=function(kind){if(kind!=="rev"||!rev||!rev.stmt)return _docOf22(kind);const f=revF(),rows=rev.rows.filter(r=>r.inc&&n0(r.l)>0&&n0(r.w)>0),T=stTotals(),S=rev.stmt,cur=esc(core.currency);
 const H=["#",t("type"),t("len")+" (cm)",t("wid")+" (cm)",t("qty"),t("stM"),t("stRate"),t("stAmt"),t("stNote")];
 let html=ptable(H,rows.map((r,i)=>[i+1,esc(r.type),+(n0(r.l)*f).toFixed(2),+(n0(r.w)*f).toFixed(2),r.q,fmt(revArea(r),2),r.rate===""||r.rate===undefined?"":fmt(r.rate),fmt(revAmt(r)),esc(r.note||"")]),
  `<tr><td colspan="4">${t("totQ")}</td><td>${rows.reduce((s,r)=>s+n0(r.q),0)}</td><td>${fmt(rows.reduce((s,r)=>s+revArea(r),0),2)}</td><td></td><td>${fmt(T.g)}</td><td></td></tr>`);
 const ex=(S.extras||[]).filter(e=>e.inc);if(ex.length)html+=`<h3 class="pth">${t("stExtras")}</h3>`+ptable([t("lineD"),t("qty"),t("stRate"),t("stAmt"),t("stNote")],ex.map(e=>[esc(e.type),e.q,e.rate?fmt(e.rate):"",fmt(e.amt),esc(e.note||"")]));
 if((S.pays||[]).length)html+=`<h3 class="pth">${t("stPaid")}</h3>`+ptable([t("stPDate"),t("stPaid")],S.pays.map(p=>[esc(p.date||"—"),fmt(p.amt)]));
 html+=`<p class="pth">${t("stGlass")}: ${fmt(T.g)} · ${t("stExT")}: ${fmt(T.ex)}${T.old?` · ${t("stOld")}: ${fmt(T.old)}`:""} · ${t("stPaidT")}: ${fmt(T.paid)} · <b>${t("stRem")}: ${fmt(T.rem)} ${cur}</b></p>`;
 return{title:t("revT")+" — "+rev.name,cols:H.length,html}};

/* ---- 5) dimensions list: the grand-total row only once a row is complete ---- */
const _renderDim22=renderDim;renderDim=function(){_renderDim22();const done=(dim.rows||[]).some(r=>n0(r.l)>0&&n0(r.w)>0),tf=document.querySelector("#pageView table.grid tfoot");if(tf)tf.hidden=!done};
document.addEventListener("input",e=>{if(mode!=="dim"||!e.target||e.target.dataset.dr==null)return;const done=(dim.rows||[]).some(r=>n0(r.l)>0&&n0(r.w)>0),tf=document.querySelector("#pageView table.grid tfoot");if(tf)tf.hidden=!done});

/* ---- 4) sketches: red sizes first when the sheet has them; vertically written numbers are lengths ---- */
// (used by readPieces through pickSize / isVert below)
function isVert(t){return t.w&&t.w.h>t.w.w*1.3&&String(t.w.s).replace(/\D/g,"").length>=2}

/* ---- 6–10) factory account page ---- */
var fcarry={};
async function loadFcarry(){fcarry=await dbGet("faccarry",{})}
function carryOverride(ym){const ks=Object.keys(fcarry||{}).filter(k=>k<=ym&&fcarry[k]!==""&&fcarry[k]!==null).sort();return ks.length?ks[ks.length-1]:null}
const _facMonth22=facMonth;facMonth=function(ym){const M=_facMonth22(ym),o=carryOverride(ym);if(!o)return M;
 const inR=d=>{const y=ymOf(d);return y>=o&&y<ym};const carry=n0(fcarry[o])+facacc.filter(r=>inR(r.date)).reduce((a,r)=>a+facTot(r),0)-facpay.filter(p=>inR(p.date)).reduce((a,p)=>a+n0(p.amt),0);
 return{...M,carry,rem:carry+M.tot-M.paid,carryManual:o===ym}};
const _loadFacAll22=loadFacAll;loadFacAll=async function(){await _loadFacAll22();await loadFcarry()};
const _drawFac22=drawFac;drawFac=function(){_drawFac22();const v=$("#pageView");if(!v||facSub!=="acc")return;const ym=facF.ym||lym();
 // carried-forward amount: typed in edit mode (every role that opens the factory account, the Accountant included — build 47)
 if(facF.edit&&allowed("fac")){const cards=[...v.querySelectorAll(".kpi5 .st")],c=cards.find(x=>x.textContent.includes(t("carryIn")));if(c&&!c.querySelector("#fcarry"))c.insertAdjacentHTML("beforeend",`<input type="text" inputmode="decimal" id="fcarry" class="fe${fcarry[ym]!==undefined&&fcarry[ym]!==""?" ovr":""}" placeholder="${t("fcarryPh")}" title="${t("fcarryHint")}" value="${fcarry[ym]===undefined?"":fcarry[ym]}">`)}
 // factory payments: locked for the Accountant (shown, not just hidden)
 // edit mode: the new-line form sits above the table and the line is shown at the top
 const f=v.querySelector(".adjf");if(f){const tbl=v.querySelector("table.fstm"),gw=tbl&&tbl.closest(".gridw");if(gw){gw.before(f);const b=f.querySelector("b");if(b)b.textContent=t("adjTop")}}};
document.addEventListener("change",async e=>{if(!e.target||e.target.id!=="fcarry"||!me||!allowed("fac"))return;const ym=facF.ym||lym(),raw=e.target.value.trim(),old=fcarry[ym];
 const r=await rmw("faccarry",{},o=>{if(raw==="")delete o[ym];else o[ym]=n0(raw);return o});if(r)fcarry=r;audit("factory carry",`${ym}: ${old===undefined?"auto":fmt(old)} → ${raw===""?"auto":fmt(n0(raw))}`);drawFac()});
// new settlement / note lines: amount optional, pinned to the top
facAdjAdd=async function(){if(!facF.edit)return;const a=n0($("#adjA").value),nm=$("#adjN").value.trim();if(!nm){toast(t("adjNoteOnly"));return}
 const row={id:uidn(),oid:"",kind:"adj",type:t("adjT"),pcs:0,m:0,amt:a,date:$("#adjD").value||lymd(),name:nm,by:me.username,ts:new Date().toISOString(),src:"manual",pin:true};
 const r=await rmw("facacc",[],x=>x.concat([row]));if(r)facacc=r;audit("factory adjustment",`${nm}: ${fmt(a)}`);drawFac()};
facInsAdd=async function(){if(!facF.edit||!facIns||!me)return;const a=n0($("#insA").value),nm=$("#insN").value.trim(),date=$("#insD").value||facIns.date;if(!nm){toast(t("adjNoteOnly"));return}
 const aft=facacc.find(r=>r.id===facIns.after),same=facacc.filter(r=>String(r.date).slice(0,10)===date).sort((x,y)=>facSk(x)-facSk(y));let sk;
 if(aft&&String(aft.date).slice(0,10)===date){const k=facSk(aft),nx=same.find(r=>facSk(r)>k);sk=nx?(k+facSk(nx))/2:k+1}
 const row={id:uidn(),oid:"",kind:"adj",type:t("adjT"),pcs:0,m:0,amt:a,date,name:nm,by:me.username,ts:new Date().toISOString(),src:"manual"};if(sk!==undefined)row.sk=sk;if(aft&&aft.pin)row.pin=true;
 const r=await rmw("facacc",[],x=>x.concat([row]));if(r)facacc=r;facIns=null;audit("factory adjustment insert",`${nm}: ${fmt(a)} @ ${date}`);drawFac()};


function pickSize(a){if(!a||!a.length)return null;const red=a.filter(t=>t.red>.3);return Math.max(...(red.length?red:a).map(t=>t.v))}

/* ================= v23: factory rows like normal rows + notes column; statements post to the client account ================= */
Object.assign(L.ar,{fNote:"ملاحظات",fNewRow:"صف جديد — يظهر أعلى الجدول",fName:"اسم العملية / العميل",fType:"النوع",fPcs:"عدد القطع",fM:"الأمتار",fMp:"سعر المتر",fTot:"الإجمالي (اختياري)",fAdd:"إضافة",fIns:"إدراج",
 fNeed:"اكتب البيان أو المقاسات أو المبلغ.",fManualT:"صف يدوي",
 stPostT:"ترحيل الكشف لحساب العميل",stPostCl:"العميل",stPostB:"ترحيل لحساب العميل",stPostHint:"يُرحَّل الزجاج والسطور الإضافية والرصيد السابق والواصل (بتواريخه) إلى حساب العميل، والواصل يظهر في المديونيات. إعادة الترحيل تحدّث نفس السطور ولا تكررها.",
 stPosted:(n,a,p)=>`✔ تم الترحيل لحساب ${n}: ${a} سطر · واصل ${p}`,stPostedAt:n=>`مُرحّل لحساب: ${n}`,stLineGlass:n=>`كشف مستورد — زجاج (${n} قطعة)`,stLineOld:"رصيد سابق (قديم)",stPayNote:"واصل من كشف مستورد",stNothing:"لا يوجد ما يُرحَّل.",stClosedInv:"فاتورة العميل التي تحتوي هذه السطور مغلقة — لم يتم الترحيل."});
Object.assign(L.en,{fNote:"Notes",fNewRow:"New row — shown at the top of the table",fName:"Operation / client",fType:"Type",fPcs:"Pieces",fM:"m²",fMp:"Price / m²",fTot:"Total (optional)",fAdd:"Add",fIns:"Insert",
 fNeed:"Type a description, sizes or an amount.",fManualT:"Manual row",
 stPostT:"Post the statement to the client account",stPostCl:"Client",stPostB:"Post to client account",stPostHint:"Glass, extra lines, the previous balance and the payments (with their dates) are posted to the client account; payments also appear in Receivables. Posting again updates the same lines instead of adding them twice.",
 stPosted:(n,a,p)=>`✔ Posted to ${n}: ${a} line(s) · paid ${p}`,stPostedAt:n=>`Posted to: ${n}`,stLineGlass:n=>`Imported statement — glass (${n} pcs)`,stLineOld:"Previous balance (old)",stPayNote:"Payment from imported statement",stNothing:"Nothing to post.",stClosedInv:"The client invoice holding these lines is closed — nothing was posted."});

/* ---- factory account: notes column ---- */
function facNoteCells(v,ed){const tb=v.querySelector("table.fstm");if(!tb||tb.querySelector("th.fnote"))return;const th=tb.querySelector("thead tr"),last=ed?th.lastElementChild:null;
 const h=document.createElement("th");h.className="fnote";h.textContent=t("fNote");if(last)th.insertBefore(h,last);else th.appendChild(h);
 const list=[];facGroups(facFiltered()).forEach(g=>g.rows.forEach(r=>list.push(r)));let k=0;
 tb.querySelectorAll("tbody tr").forEach(tr=>{if(tr.classList.contains("insr"))return;const td=document.createElement("td");td.className="fnote";const r=list[k++];
  if(r){if(ed)td.innerHTML=`<input type="text" class="fe fnt" data-fnote="${esc(r.id)}" value="${esc(r.note||"")}">`;else td.textContent=r.note||""}
  else if(tr.querySelector(".empty")){const e=tr.querySelector(".empty");e.colSpan=(e.colSpan||7)+1;return}
  const lc=ed?tr.lastElementChild:null;if(lc&&lc.tagName==="TD"&&tr.children.length>7)tr.insertBefore(td,lc);else tr.appendChild(td)});
 tb.querySelectorAll("tfoot tr").forEach(tr=>{const td=document.createElement("td");const lc=ed?tr.lastElementChild:null;if(lc)tr.insertBefore(td,lc);else tr.appendChild(td)})}
document.addEventListener("change",async e=>{const el=e.target;if(!el||!el.dataset||el.dataset.fnote==null||!facF.edit||!me)return;const id=el.dataset.fnote,v=el.value.trim();let old="";
 const r=await rmw("facacc",[],a=>{const x=a.find(y=>y.id===id);if(!x)return undefined;old=x.note||"";if(v)x.note=v;else delete x.note;x.uby=me.username;x.uts=new Date().toISOString();return a});
 if(r){facacc=r;const row=r.find(y=>y.id===id);audit("factory note",`${row?row.name:id}: ${old||"∅"} → ${v||"∅"}`)}});

/* ---- factory account: the new-row form and the ➕ insert row are full rows (date, name, type, pieces, m², price, total, note) ---- */
const facRowFields=(px,date)=>`<input type="date" id="${px}D" value="${esc(date)}"><input type="text" id="${px}N" class="grow" placeholder="${t("fName")}"><input type="text" id="${px}T" list="facTypes" placeholder="${t("fType")}"><input type="text" inputmode="decimal" id="${px}P" placeholder="${t("fPcs")}"><input type="text" inputmode="decimal" id="${px}M" placeholder="${t("fM")}"><input type="text" inputmode="decimal" id="${px}Mp" placeholder="${t("fMp")}"><input type="text" inputmode="decimal" id="${px}A" placeholder="${t("fTot")}"><input type="text" id="${px}Nt" placeholder="${t("fNote")}">`;
function facReadRow(px){const g=k=>{const e=$("#"+px+k);return e?e.value.trim():""};return{date:g("D"),name:g("N"),type:g("T"),pcs:n0(g("P")),m:n0(g("M")),mp:g("Mp")===""?null:n0(g("Mp")),tot:g("A")===""?null:n0(g("A")),note:g("Nt")}}
// a row with a type / pieces / m² / price is a regular glass row; an amount alone is a settlement; a note alone is a note line
async function facSaveRow(v,extra){if(!me)return false;if(!v.name&&!v.type&&!v.m&&!v.pcs&&v.tot===null&&!v.note){toast(t("fNeed"));return false}
 const now=new Date().toISOString(),glass=!!(v.type||v.m||v.pcs||v.mp!==null);
 const row=Object.assign({id:uidn(),oid:"",kind:glass?"glass":"adj",type:glass?(v.type||t("fManualT")):t("adjT"),pcs:glass?v.pcs:0,m:glass?v.m:0,amt:glass?0:n0(v.tot),date:v.date||lymd(),name:v.name||v.note||t("fManualT"),by:me.username,ts:now,src:"manual"},v.note?{note:v.note}:{},extra||{});
 const r=await rmw("facacc",[],x=>x.concat([row]));if(r)facacc=r;
 if(glass){const pr={mp:v.mp!==null?v.mp:+facDefMp(row).toFixed(4),by:me.username,ts:now};if(v.tot!==null&&v.tot!==n0(v.m)*n0(pr.mp))pr.tot=v.tot;const q=await rmw("facpr",{},o=>{o[row.id]=pr;return o});if(q)facpr=q}
 audit(glass?"factory manual row":"factory adjustment",`${row.date} ${row.name} · ${row.type} · ${row.pcs} pcs · ${row.m} m² · ${glass?fmt(facTot(row)):fmt(row.amt)}${v.note?" · "+v.note:""}`);return true}
facAdjAdd=async function(){if(!facF.edit)return;if(await facSaveRow(facReadRow("adj"),{pin:true}))drawFac()};
facInsAdd=async function(){if(!facF.edit||!facIns||!me)return;const v=facReadRow("ins"),date=v.date||facIns.date;
 const aft=facacc.find(r=>r.id===facIns.after),same=facacc.filter(r=>String(r.date).slice(0,10)===date).sort((x,y)=>facSk(x)-facSk(y));let sk;
 if(aft&&String(aft.date).slice(0,10)===date){const k=facSk(aft),nx=same.find(r=>facSk(r)>k);sk=nx?(k+facSk(nx))/2:k+1}
 const ex={};if(sk!==undefined)ex.sk=sk;if(aft&&aft.pin)ex.pin=true;v.date=date;if(await facSaveRow(v,ex)){facIns=null;drawFac()}};
const _drawFac23=drawFac;drawFac=function(){_drawFac23();const v=$("#pageView");if(!v||facSub!=="acc")return;const ed=!!facF.edit,ym=facF.ym||lym();
 if(ed){const f=v.querySelector(".adjf");if(f&&!f.querySelector("#adjT")){f.classList.add("frow");f.innerHTML=`<b>${t("fNewRow")}</b>${facRowFields("adj",ym===lym()?lymd():ym+"-01")}<button class="ghost add" data-act="facadj">+ ${t("fAdd")}</button>`}
  const ins=v.querySelector("tr.insr");if(ins&&!ins.querySelector("#insT")){const d=($("#insD")||{}).value||(facIns&&facIns.date)||lymd(),cols=v.querySelectorAll("table.fstm thead th").length||9;
   ins.innerHTML=`<td colspan="${cols}"><div class="af2 frow">${facRowFields("ins",d)}<button class="big sm" data-act="facinsok">＋ ${t("fIns")}</button><button class="ghost sm2" data-act="facinsno" aria-label="${t("cancel")}">✕</button></div></td>`;const n=$("#insN");if(n)n.focus()}
  if(!$("#facTypes"))v.insertAdjacentHTML("beforeend",`<datalist id="facTypes">${[...new Set(facacc.filter(r=>r.kind==="glass").map(r=>r.type).filter(Boolean))].map(x=>`<option value="${esc(x)}">`).join("")}</datalist>`)}
 facNoteCells(v,ed)};
// Enter walks through the row fields; Enter on the last field saves
document.addEventListener("keydown",e=>{const el=e.target;if(e.key!=="Enter"||!el||!el.id||!/^(adj|ins)(D|N|T|P|M|Mp|A|Nt)$/.test(el.id))return;e.preventDefault();e.stopPropagation();
 const px=el.id.startsWith("adj")?"adj":"ins",order=["D","N","T","P","M","Mp","A","Nt"],i=order.indexOf(el.id.slice(3)),nx=$("#"+px+order[i+1]);if(nx)nx.focus();else(px==="adj"?facAdjAdd():facInsAdd())},true);
// print / PDF of the factory account: notes column
const _facDoc23=facDoc;facDoc=function(){const d=_facDoc23(),rows=[];facGroups(facFiltered()).forEach(g=>g.rows.forEach(r=>rows.push(r)));let k=0;
 d.html=d.html.replace(/<thead><tr>(.*?)<\/tr><\/thead>/s,(m0,h)=>`<thead><tr>${h}<th>${t("fNote")}</th></tr></thead>`)
  .replace(/<tbody>([\s\S]*?)<\/tbody>/,(m0,b)=>`<tbody>${b.replace(/<\/tr>/g,()=>{const r=rows[k++];return`<td>${esc(r&&r.note||"")}</td></tr>`})}</tbody>`)
  .replace(/<tfoot>([\s\S]*?)<\/tfoot>/,(m0,f)=>`<tfoot>${f.replace(/<\/tr>/g,"<td></td></tr>")}</tfoot>`);return d};

/* ---- statements: post glass, extra lines, previous balance and payments to the client account ---- */
function dmyIso(s){const m=ND(String(s||"")).match(/(\d{1,2})\s*[\/\-.]\s*(\d{1,2})\s*[\/\-.]\s*(\d{2,4})|(\d{4})\s*[\/\-.]\s*(\d{1,2})\s*[\/\-.]\s*(\d{1,2})/);if(!m)return"";let y,mo,da;
 if(m[4]){y=+m[4];mo=+m[5];da=+m[6]}else{da=+m[1];mo=+m[2];y=+m[3];if(y<100)y+=2000}return mo>=1&&mo<=12&&da>=1&&da<=31&&y>=2000?`${y}-${pad(mo,2)}-${pad(da,2)}`:""}
async function stPost(){const S=rev&&rev.stmt;if(!S||!me)return;const nm=String(($("#stCl")||{}).value||"").trim();if(!nm){toast(t("pickClient"));const i=$("#stCl");if(i)i.focus();return}
 let c=clients.find(x=>x.name.trim()===nm)||clients.find(x=>nameKey(x.name)===nameKey(nm));if(!c){c=await pickClient(nm);if(!c)return}
 const ref=S.ref||(S.ref="stmt:"+uidn()),f=revF(),today=lymd(),gl=rev.rows.filter(r=>r.inc&&n0(r.l)>0&&n0(r.w)>0),lines=[];
 if(gl.length){const items=gl.map(r=>({l:+(n0(r.l)*f).toFixed(2),w:+(n0(r.w)*f).toFixed(2),q:Math.max(1,n0(r.q)),pr:n0(r.rate),type:r.type,note:r.note||""}));
  lines.push({ref:ref+":g",kind:"stmt",date:today,gtype:[...new Set(gl.map(r=>r.type).filter(Boolean))].join("، "),amt:+gl.reduce((a,r)=>a+revAmt(r),0).toFixed(2),desc:`📄 ${t("stLineGlass")(D(gl.reduce((a,r)=>a+Math.max(1,n0(r.q)),0)))} — ${rev.name}`,items})}
 (S.extras||[]).forEach((x,i)=>{if(!x.inc||!n0(x.amt))return;lines.push({ref:`${ref}:x${i}`,kind:x.old?"old":"extra",date:today,amt:+n0(x.amt).toFixed(2),desc:x.old?`${t("stLineOld")} — ${x.type}`:`${x.type}${n0(x.q)>1?" × "+D(x.q):""}${x.note?" — "+x.note:""}`})});
 const pays=(S.pays||[]).filter(p=>n0(p.amt)>0).map((p,i)=>{const iso=dmyIso(p.date);return{ref:`${ref}:p${i}`,ts:new Date((iso||today)+"T12:00:00").toISOString(),amt:n0(p.amt),method:"none",note:`${t("stPayNote")}${p.date?" — "+p.date:""}`,by:me.username}});
 if(!lines.length&&!pays.length){toast(t("stNothing"));return}
 let blocked=false;const d=await saveClientFile(c.id,d=>{const A=acctOf(d);
  if(A.invs.some(v=>v.status==="closed"&&(v.lines.some(l=>l.ref&&l.ref.startsWith(ref+":"))||(v.pays||[]).some(p=>p.ref&&p.ref.startsWith(ref+":"))))){blocked=true;return false}
  const v=A.invs.find(x=>x.lines.some(l=>l.ref&&l.ref.startsWith(ref+":")))||openInv(A);v.pays=v.pays||[];
  lines.forEach(line=>{const i=v.lines.findIndex(l=>l.ref===line.ref),L2=Object.assign({id:i>=0?v.lines[i].id:uidn(),ts:new Date().toISOString(),by:me.username},line);if(i>=0)v.lines[i]=L2;else v.lines.push(L2)});
  // lines / payments taken out of the statement since the last posting are removed again
  v.lines=v.lines.filter(l=>!(l.ref&&l.ref.startsWith(ref+":")&&!lines.some(x=>x.ref===l.ref)));
  v.pays=v.pays.filter(p=>!(p.ref&&p.ref.startsWith(ref+":"))).concat(pays.map(p=>({id:uidn(),...p})))});
 if(blocked){toast(t("stClosedInv"));return}if(!d)return;
 await rmw("colls",[],a=>a.filter(x=>!(x.ref&&x.ref.startsWith(ref+":"))).concat(pays.map(p=>({ts:p.ts,cid:c.id,client:c.name,amt:p.amt,method:p.method,note:p.note,by:me.username,ref:p.ref}))));
 S.posted=c.name;S.cid=c.id;const paid=pays.reduce((a,p)=>a+p.amt,0);
 audit("statement posted",`${c.name}: ${rev.name} — ${lines.length} lines = ${fmt(lines.reduce((a,l)=>a+l.amt,0))} · paid ${fmt(paid)}`);toast(t("stPosted")(c.name,D(lines.length),fmt(paid)));const bx=$("#stBox");if(bx)bx.outerHTML=stBoxHTML()}
const _stBox23=stBoxHTML;stBoxHTML=function(){const S=rev&&rev.stmt,h=_stBox23();if(!S)return h;
 const post=`<div class="stpost no-print"><h4>👤 ${t("stPostT")}</h4><div class="af2"><input type="text" id="stCl" list="stClList" placeholder="${t("stPostCl")}" value="${esc(S.posted||"")}"><button class="big sm" data-act="stpost">📤 ${t("stPostB")}</button></div>
  <datalist id="stClList">${clients.map(c=>`<option value="${esc(c.name)}">`).join("")}</datalist>${S.posted?`<p class="hint okt">✔ ${t("stPostedAt")(esc(S.posted))}</p>`:""}<p class="hint">${t("stPostHint")}</p></div>`;
 return h.replace(/<\/div>\s*$/,post+"</div>")};
Object.assign(ACT,{stpost:()=>stPost()});

/* ================= v24: client 1% Vodafone Cash fee, wallet amount editing synced to the client, Excel statements that follow every change ================= */
Object.assign(L.ar,{amtBad:"أدخل المبلغ (الدفعة).",amtDescBad:"أدخل المبلغ (الدفعة) والبيان.",payFeeL:"رسوم تحويل 1%",payNet:(g,f,n)=>`الواصل في الحساب: ${n} (المبلغ ${g} − رسوم ${f})`,feeNote:(g,f)=>`المبلغ ${g} − رسوم 1% ${f}`,
 xlT:"ملفات الإكسل (كشوف الحساب)",xlHint:"كشف حساب كل عميل وحساب المصنع يُحفظان كملفات Excel ويتحدثان تلقائياً مع كل تعديل: العملاء في مجلد فواتير العملاء ← <اسم العميل>، والمصنع في مجلد النسخ ← حساب المصنع.",
 xlNow:"تحديث كل الملفات الآن",xlDone:n=>`تم تحديث ${n} ملف Excel.`,xlLocked:p=>`ملف Excel مفتوح ولم يُحدَّث: ${p} — أغلقه وسيُحدَّث تلقائياً.`,xlLast:"آخر تحديث",
 xC:"كشف حساب",xUpd:"تاريخ التحديث",xDate:"التاريخ",xDesc:"البيان",xDebit:"المبلغ (عليه)",xPaid:"الواصل",xBal:"الرصيد",xNotes:"ملاحظات",xInv:"فاتورة",xOpenS:"مفتوحة",xClosedS:"مغلقة",xCarry:"رصيد مُرحّل",xDisc:"خصم صاحب المحل",xTot:"الإجمالي",
 xFac:"حساب المصنع",xName:"اسم العملية / العميل",xType:"النوع",xPcs:"عدد القطع",xM:"الأمتار",xMp:"سعر المتر",xTotal:"الإجمالي",xMonthT:"إجمالي الشهر",xPaidM:"المدفوع للمصنع",xRem:"الباقي للمصنع",xPays:"الدفعات للمصنع",xAmt:"المبلغ",xBy:"بواسطة",xCarryIn:"مُرحّل من الشهور السابقة"});
Object.assign(L.en,{amtBad:"Enter the amount (payment).",amtDescBad:"Enter the amount (payment) and the description.",payFeeL:"1% transfer fee",payNet:(g,f,n)=>`Credited: ${n} (amount ${g} − fee ${f})`,feeNote:(g,f)=>`amount ${g} − 1% fee ${f}`,
 xlT:"Excel files (account statements)",xlHint:"Every client statement and the factory account are saved as Excel files and updated automatically after each change: clients in the client-invoices folder → <client name>, the factory in the backups folder → Factory account.",
 xlNow:"Update all files now",xlDone:n=>`${n} Excel file(s) updated.`,xlLocked:p=>`An Excel file is open and was not updated: ${p} — close it and it will update automatically.`,xlLast:"Last update",
 xC:"Account statement",xUpd:"Updated",xDate:"Date",xDesc:"Description",xDebit:"Amount (debit)",xPaid:"Paid",xBal:"Balance",xNotes:"Notes",xInv:"Invoice",xOpenS:"open",xClosedS:"closed",xCarry:"Carried balance",xDisc:"Owner discount",xTot:"Total",
 xFac:"Factory account",xName:"Operation / client",xType:"Type",xPcs:"Pieces",xM:"m²",xMp:"Price / m²",xTotal:"Total",xMonthT:"Month total",xPaidM:"Paid to factory",xRem:"Remaining to factory",xPays:"Factory payments",xAmt:"Amount",xBy:"By",xCarryIn:"Carried from previous months"});
Object.assign(L.ar,{vfEdHint:"وضع التعديل: عدّل التاريخ أو البيان أو المبلغ أو رسوم 1% لأي مصروف، أو مبلغ أي واصل ورسوم 1% عليه. الأرصدة تُحسب فوراً، والواصل يتحدث في حساب العميل وكشف الإكسل، وكل تعديل يُسجَّل في النشاطات."});
Object.assign(L.en,{vfEdHint:"Edit mode: change the date, description, amount or 1% fee of any expense, or the amount / 1% fee of any received payment. Balances update at once, payments update in the client account and its Excel statement, and every change is logged."});

/* ---- client page: optional 1% fee on Vodafone Cash payments (Receivables keeps the full amount, the client is credited amount − 1%) ---- */
const vfFeeOf=a=>+(n0(a)*.01).toFixed(2);
acPay=async function(){const a=n0($("#payAmt").value),method=$("#payM").value||"cash";if(!(a>0)){toast(t("amtBad"));const i=$("#payAmt");if(i)i.focus();return}
 const fee1=/^vf_/.test(method)&&!!($("#payFee")&&$("#payFee").checked),fee=fee1?vfFeeOf(a):0,net=+(a-fee).toFixed(2),cid=cl.cur,c=clients.find(x=>x.id===cid),pid=uidn(),ts=new Date().toISOString(),
  note=t("pm_"+method)+(fee1?" — "+t("feeNote")(fmt(a),fmt(fee)):"");
 const d=await saveClientFile(cid,d=>{openInv(acctOf(d)).pays.push(Object.assign({id:pid,ts,amt:net,method,note,by:me.username},fee1?{gross:a,fee}:{}))});if(!d)return;
 await rmw("colls",[],x=>{x.push(Object.assign({ts,cid,client:c?c.name:"",amt:a,method,note,by:me.username,pid},fee1?{fee1:true}:{}));return x});
 audit("pay add",`${c?c.name:cid}: ${fmt(a)}${fee1?` − 1% ${fmt(fee)} = ${fmt(net)}`:""} — ${t("pm_"+method)}`);renderClBody()};
function payFeeUi(){const m=$("#payM"),l=$("#payFeeL");if(!m||!l)return;l.hidden=!/^vf_/.test(m.value);const a=n0(($("#payAmt")||{}).value),on=!l.hidden&&$("#payFee").checked,s=$("#payNetS");
 if(s)s.textContent=on&&a>0?t("payNet")(fmt(a),fmt(vfFeeOf(a)),fmt(a-vfFeeOf(a))):""}
const _renderClBody24=renderClBody;renderClBody=function(){const r=_renderClBody24.apply(this,arguments);const m=$("#payM");if(m&&!$("#payFeeL")){m.insertAdjacentHTML("afterend",`<label class="chkl" id="payFeeL" hidden><input type="checkbox" id="payFee"> ${t("payFeeL")}</label><span class="hint" id="payNetS"></span>`);payFeeUi()}return r};
document.addEventListener("change",e=>{if(e.target&&(e.target.id==="payM"||e.target.id==="payFee"))payFeeUi()});
document.addEventListener("input",e=>{if(e.target&&e.target.id==="payAmt")payFeeUi()});

/* ---- wallet (فودافون كاش حساب المحل) edit mode: received amounts editable; amount / 1% fee changes follow into the client account ---- */
async function syncCollToClient(ne,old){if(!ne||!ne.cid||ne.carry)return false;const fee=ne.fee1?vfFeeOf(ne.amt):0,net=+(n0(ne.amt)-fee).toFixed(2),ots=Date.parse(old.ts),oAmt=n0(old.amt);let found=false;
 const d=await saveClientFile(ne.cid,d=>{const A=acctOf(d);for(const v of A.invs){const p=(v.pays||[]).find(x=>(ne.pid&&x.id===ne.pid)||(!ne.pid&&Math.abs(Date.parse(x.ts)-ots)<10000&&(n0(x.gross)===oAmt||n0(x.amt)===oAmt||Math.abs(n0(x.amt)-(oAmt-vfFeeOf(oAmt)))<.01)));
   if(p){if(v.status==="closed")return false;found=true;p.amt=net;if(fee){p.gross=n0(ne.amt);p.fee=fee}else{delete p.gross;delete p.fee}p.note=t("pm_"+pmOf(ne))+(fee?" — "+t("feeNote")(fmt(ne.amt),fmt(fee)):"");p.uby=me.username;p.uts=new Date().toISOString();return}}return false});
 return found&&!!d}
document.addEventListener("change",async e=>{const el=e.target;if(!el||!el.dataset||el.dataset.vfc==null||!me)return;const key=el.dataset.vfc,f=el.dataset.f;
 if(f==="amt"){const nv=n0(el.value);if(!(nv>0)){toast(t("amtBad"));renderRcv();return}let old=null,ne=null;
  const r=await rmw("colls",[],a=>{const x=a.find(y=>!y.carry&&vfKey(y)===key);if(!x)return undefined;old=Object.assign({},x);x.amt=nv;x.uby=me.username;x.uts=new Date().toISOString();ne=Object.assign({},x);return a});
  if(old){const s=await syncCollToClient(ne,old);audit("wallet edit",`${t("recv")} — ${old.client} (${lymd(old.ts)}) · ${t("amount")}: ${fmt(old.amt)} → ${fmt(nv)}${s?"":" (client account not changed)"}`)}renderRcv();return}
 if(f==="fee1"){setTimeout(async()=>{const co=await dbGet("colls",[]),x=co.find(y=>!y.carry&&vfKey(y)===key);if(x)await syncCollToClient(x,x)},700)}});

/* ---- Excel statements: client accounts and the factory account, rewritten after every change ---- */
let xlCrcT=null;
function crc32(u8){if(!xlCrcT){xlCrcT=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;xlCrcT[n]=c>>>0}}let c=0xFFFFFFFF;for(let i=0;i<u8.length;i++)c=xlCrcT[(c^u8[i])&255]^(c>>>8);return(c^0xFFFFFFFF)>>>0}
function zipStore(files){const enc=new TextEncoder(),parts=[],cd=[];let off=0;
 files.forEach(f=>{const nm=enc.encode(f.name),d=f.data,crc=crc32(d),h=new DataView(new ArrayBuffer(30));
  h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,0x0800,true);h.setUint16(12,0x21,true);h.setUint32(14,crc,true);h.setUint32(18,d.length,true);h.setUint32(22,d.length,true);h.setUint16(26,nm.length,true);
  parts.push(new Uint8Array(h.buffer),nm,d);
  const c=new DataView(new ArrayBuffer(46));c.setUint32(0,0x02014b50,true);c.setUint16(4,20,true);c.setUint16(6,20,true);c.setUint16(8,0x0800,true);c.setUint16(14,0x21,true);c.setUint32(16,crc,true);c.setUint32(20,d.length,true);c.setUint32(24,d.length,true);c.setUint16(28,nm.length,true);c.setUint32(42,off,true);
  cd.push(new Uint8Array(c.buffer),nm);off+=30+nm.length+d.length});
 const cdLen=cd.reduce((a,p)=>a+p.length,0),e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,files.length,true);e.setUint16(10,files.length,true);e.setUint32(12,cdLen,true);e.setUint32(16,off,true);
 return new Blob(parts.concat(cd,[new Uint8Array(e.buffer)]),{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"})}
const xEsc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c])).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g,"");
const colL=i=>{let s="";i++;while(i>0){const m=(i-1)%26;s=String.fromCharCode(65+m)+s;i=Math.floor((i-1)/26)}return s};
function xSheet(sh){const rows=sh.rows.map((r,ri)=>`<row r="${ri+1}">${(r||[]).map((c,ci)=>{if(c===null||c===undefined||c==="")return"";const o=typeof c==="object",v=o?c.v:c,s=o&&c.b?' s="1"':"",ref=colL(ci)+(ri+1);
  return typeof v==="number"&&isFinite(v)?`<c r="${ref}"${s}><v>${+v.toFixed(4)}</v></c>`:`<c r="${ref}" t="inlineStr"${s}><is><t xml:space="preserve">${xEsc(v)}</t></is></c>`}).join("")}</row>`).join("");
 return`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView rightToLeft="1" workbookViewId="0"/></sheetViews>${sh.widths?`<cols>${sh.widths.map((w,i)=>`<col min="${i+1}" max="${i+1}" width="${w}" customWidth="1"/>`).join("")}</cols>`:""}<sheetData>${rows}</sheetData></worksheet>`}
function xlsxBlob(sheets){const enc=new TextEncoder(),f=(n,s)=>({name:n,data:enc.encode(s)}),X='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',used={};
 const names=sheets.map((s,i)=>{let n=String(s.name||"Sheet"+(i+1)).replace(/[\\\/?*\[\]:]/g," ").trim().slice(0,31)||"Sheet"+(i+1);while(used[n])n=(n.slice(0,28)+" "+(i+1));used[n]=1;return n});
 return zipStore([f("[Content_Types].xml",`${X}<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${sheets.map((s,i)=>`<Override PartName="/xl/worksheets/sheet${i+1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join("")}</Types>`),
  f("_rels/.rels",`${X}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`),
  f("xl/workbook.xml",`${X}<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>${names.map((n,i)=>`<sheet name="${xEsc(n)}" sheetId="${i+1}" r:id="rId${i+1}"/>`).join("")}</sheets></workbook>`),
  f("xl/_rels/workbook.xml.rels",`${X}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${sheets.map((s,i)=>`<Relationship Id="rId${i+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i+1}.xml"/>`).join("")}<Relationship Id="rId${sheets.length+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`),
  f("xl/styles.xml",`${X}<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`)]
  .concat(sheets.map((s,i)=>f(`xl/worksheets/sheet${i+1}.xml`,xSheet(s)))))}
const B=v=>({v,b:true}),r2=v=>+n0(v).toFixed(2);
async function xlClientSheets(cid){const c=clients.find(x=>x.id===cid);if(!c)return null;const d=await dbGet(ckey(cid),{});if(!d.acct)return null;const A=acctOf(d);
 const rows=[[B(`${t("xC")}: ${c.name}`)],[`${t("xUpd")}: ${dtf(Date.now())}`],[],[B(t("xDate")),B(t("xDesc")),B(t("xDebit")),B(t("xPaid")),B(t("xBal")),B(t("xNotes"))]];
 A.invs.forEach((v,k)=>{let bal=n0(v.open);rows.push([B(`${t("xInv")} ${D(k+1)} — ${v.status==="closed"?t("xClosedS"):t("xOpenS")}`)]);if(bal)rows.push(["",t("xCarry"),r2(bal),"",r2(bal),""]);
  const ev=(v.lines||[]).map(l=>({d:String(l.date||l.ts||"").slice(0,10),s:l.desc||"",a:n0(l.amt),p:0,n:l.note||""}))
   .concat((v.pays||[]).map(p=>({d:lymd(p.ts),s:`${t("recv")} — ${p.gross?t("pm_"+pmOf(p)):(p.note||t("pm_"+pmOf(p)))}`,a:0,p:n0(p.amt),n:p.gross?t("feeNote")(fmt(p.gross),fmt(p.fee)):""}))).sort((x,y)=>x.d.localeCompare(y.d));
  ev.forEach(e=>{bal+=e.a-e.p;rows.push([e.d,e.s,e.a?r2(e.a):"",e.p?r2(e.p):"",r2(bal),e.n])});
  if(n0(v.disc)){bal-=n0(v.disc);rows.push(["",t("xDisc"),"",r2(v.disc),r2(bal),""])}const T=invTot(v);rows.push([B(t("xTot")),"",B(r2(T.tot)),B(r2(T.recv+T.disc)),B(r2(T.rem)),""],[])});
 return{name:c.name,sheets:[{name:t("xC"),rows,widths:[12,48,16,16,16,30]}]}}
async function xlFactorySheets(){await loadFacAll();const months=[...new Set(facacc.map(r=>ymOf(r.date)).concat(facpay.map(p=>ymOf(p.date))).filter(Boolean))].sort().reverse();
 return months.map(ym=>{const M=facMonth(ym),rows=[[B(`${t("xFac")} — ${ymLbl(ym)}`)],[`${t("xUpd")}: ${dtf(Date.now())}`],[],[t("xCarryIn"),r2(M.carry)],[],[B(t("xDate")),B(t("xName")),B(t("xType")),B(t("xPcs")),B(t("xM")),B(t("xMp")),B(t("xTotal")),B(t("xNotes"))]];
  const list=facacc.filter(r=>ymOf(r.date)===ym).sort((a,b)=>String(a.date).localeCompare(String(b.date))||facSk(a)-facSk(b));
  facGroups(list).forEach(g=>g.rows.forEach((r,i)=>rows.push([i?"":String(r.date||""),i?"":r.name||"",(i?"↳ ":"")+(facTypeName(r)||""),r.kind==="adj"?"":r2(facPcs(r)),r.kind==="adj"||r.kind==="wjo"?"":r2(facM(r)),r.kind==="adj"?"":r2(facMp(r)),r2(facTot(r)),r.note||""])));
  rows.push([],[B(t("xMonthT")),"","","","","",B(r2(M.tot))],[B(t("xPaidM")),"","","","","",r2(M.paid)],[B(t("xRem")),"","","","","",B(r2(M.rem))],[],[B(t("xPays"))],[B(t("xDate")),B(t("xAmt")),B(t("xNotes")),B(t("xBy"))]);
  facpay.filter(p=>ymOf(p.date)===ym).forEach(p=>rows.push([p.date,r2(p.amt),p.note||"",p.by||""]));
  return{name:ym,rows,widths:[12,30,22,10,12,12,14,30]}})}
async function xlSave(blob,kind,root,rel,file){const q=`file-save?k=${kind}&r=${encodeURIComponent(root||"")}&d=${encodeURIComponent(rel)}&f=${encodeURIComponent(file)}`;try{return await hostPost(q,blob)}catch(e){return null}}
const xlQ=new Set();let xlT=null,xlBusy=false,xlTry=0,xlLastWarn=0;
function xlSchedule(k){if(!HOST||!me)return;xlQ.add(k);clearTimeout(xlT);xlT=setTimeout(xlRun,1800)}
async function xlRun(){if(xlBusy){xlT=setTimeout(xlRun,1500);return}xlBusy=true;const todo=[...xlQ];xlQ.clear();let n=0,locked=[];
 try{for(const k of todo){let r=null;
  if(k==="f"){const sh=await xlFactorySheets();if(sh.length)r=await xlSave(xlsxBlob(sh),"bk",core.backupDir||"",t("xFac"),`${t("xFac")}.xlsx`)}
  else if(k.startsWith("c:")){const x=await xlClientSheets(k.slice(2));if(x)r=await xlSave(xlsxBlob(x.sheets),"ar",core.archiveDir||"",x.name,`${t("xC")} ${x.name}.xlsx`)}
  if(r&&r.ok)n++;else if(r&&r.why==="locked"){locked.push(r.path||k);xlQ.add(k)}}}
 finally{xlBusy=false}
 if(n){const s=await dbGet("xlinfo",{});s.last=new Date().toISOString();s.n=(s.n||0)+n;dbSet("xlinfo",s,true)}
 if(locked.length){if(Date.now()-xlLastWarn>600000){xlLastWarn=Date.now();toast(t("xlLocked")(locked[0]));audit("excel locked",locked.join(" | "))}if(++xlTry<10)xlT=setTimeout(xlRun,60000)}else xlTry=0;return n}
// every saved change to a client account or to the factory account rewrites its Excel file
const _saveClientFile24=saveClientFile;saveClientFile=async function(cid,fn){const d=await _saveClientFile24(cid,fn);if(d)xlSchedule("c:"+cid);return d};
const _rmw24=rmw;rmw=async function(key,def,fn){const r=await _rmw24(key,def,fn);if(!xlBusy&&["facacc","facpr","facpay","faccarry"].includes(key))xlSchedule("f");return r};
async function xlAll(){if(!HOST)return toast(t("desktopOnly"));clients.forEach(c=>xlQ.add("c:"+c.id));xlQ.add("f");clearTimeout(xlT);const n=await xlRun();toast(t("xlDone")(D(n)));xlMount()}
async function xlMount(){const v=$("#pageView");if(mode!=="stg"||!v)return;const s=await dbGet("xlinfo",{});let c=$("#xlCard");const h=`<div class="hh"><h2>📊 ${t("xlT")}</h2><div class="hb no-print"><button class="ghost" data-act="xlall">↻ ${t("xlNow")}</button></div></div><p class="hint">${t("xlHint")}</p>${s.last?`<p class="hint">${t("xlLast")}: ${esc(dtf(s.last))}</p>`:""}`;
 if(!c){const dg=$("#dgCard");(dg||v.lastElementChild||v).insertAdjacentHTML(dg?"beforebegin":"beforeend",`<div class="card" id="xlCard">${h}</div>`)}else c.innerHTML=h}
const _renderStg24=renderStg;renderStg=async function(){await _renderStg24();await xlMount()};
Object.assign(ACT,{xlall:()=>xlAll()});

/* ================= v25: keyboard shortcuts, global search (Ctrl+K), side-by-side sketch review with click-to-correct, window qty link, correction examples ================= */
Object.assign(L.ar,{ksSaveQ:"حفظ وترحيل الأمر؟ (يُرحَّل لحساب العميل والمصنع)",ksNoSave:"لا يوجد حفظ في هذه الصفحة.",gsT:"بحث شامل",gsPh:"اسم عميل، رقم أمر، كود قطعة أو اسم صفحة…",gsNone:"لا نتائج.",gsPage:"صفحة",gsClient:"عميل",gsOrder:"أمر",gsPiece:"قطعة",gsKeys:"↑↓ للتنقل · Enter للفتح · Esc للإغلاق",
 sbsT:"المراجعة على الصورة",sbsOn:"👁 المراجعة على الصورة",sbsHint:"اضغط على أي رقم في الصورة لتعيينه للصف المحدد.",sbsRow:n=>`الصف ${n}`,sbsNoImg:"صورة هذه الصفحة غير متاحة (تُحفظ أثناء الجلسة فقط).",
 scW:"عرض",scL:"طول",scIgn:"تجاهل",scDone:(f,v)=>`تم: ${f} = ${v}`,winFollow:"عدد الشباك يتبع عدد اللوح",
 rgT:"حفظ التصحيحات كأمثلة اختبار",rgHint:"عند تصحيح صف مقروء من رسمة تُحفظ صورة الصفحة والقيم الصحيحة في مجلد النسخ ← «أمثلة القراءة» على هذا الجهاز فقط (لا تُرفع لأي مكان). تُستخدم لاختبار تحسينات القارئ على حالاتك الحقيقية.",rgSaved:"تم حفظ مثال اختبار."});
Object.assign(L.en,{ksSaveQ:"Save and post the order? (posted to the client and factory accounts)",ksNoSave:"Nothing to save on this page.",gsT:"Search everything",gsPh:"Client name, order no., piece code or page name…",gsNone:"No results.",gsPage:"Page",gsClient:"Client",gsOrder:"Order",gsPiece:"Piece",gsKeys:"↑↓ move · Enter open · Esc close",
 sbsT:"Review on the image",sbsOn:"👁 Review on the image",sbsHint:"Click any number on the image to assign it to the selected row.",sbsRow:n=>`Row ${n}`,sbsNoImg:"This page image is not available (kept for the session only).",
 scW:"Width",scL:"Length",scIgn:"Ignore",scDone:(f,v)=>`Done: ${f} = ${v}`,winFollow:"Window qty follows the panel qty",
 rgT:"Save corrections as test examples",rgHint:"When a row read from a sketch is corrected, the page image and the correct values are saved in the backups folder → \"Reading examples\" on this PC only (never uploaded). They are used to test reader improvements on your real cases.",rgSaved:"Test example saved."});

/* ---- 1) keyboard: Ctrl+S save · Ctrl+N new · Ctrl+F search on the page · Ctrl+K search everything · Esc closes ---- */
const KS_SEARCH={ord:"#ordq",fac:"#ffn",cl:"#clq",acr:"#aq",acm:"#aq",aud:"#auq",q:"#hq",c:"#hq",frc:"#scanIn",rcv:"#rpAmt"};
async function ksSave(){if(mode==="ord"){if(!ordF||ordLockedOf(ordF))return;if(await askConfirm(t("ksSaveQ"),t("oSave")))ordSave();return}
 if(mode==="c"&&st.res&&ACT.cutsave)return ACT.cutsave();if(mode==="q")return optimize("waste");if(mode==="dim")return dimSave();toast(t("ksNoSave"))}
document.addEventListener("keydown",e=>{if(!me||!(e.ctrlKey||e.metaKey)||e.altKey)return;const k=e.key.toLowerCase();
 if(k==="s"||k==="س"){e.preventDefault();ksSave();return}
 if(k==="n"||k==="ى"){e.preventDefault();$("#new").onclick();return}
 if(k==="k"||k==="ن"){e.preventDefault();gsOpen();return}
 if(k==="f"||k==="ب"){e.preventDefault();const s=KS_SEARCH[mode],i=s&&document.querySelector(s);if(i&&i.offsetParent!==null){i.focus();i.select&&i.select()}else gsOpen();return}},true);
document.addEventListener("keydown",e=>{if(e.key!=="Escape")return;if(!$("#dlg").hidden)return;
 const gs=$("#gsM");if(gs&&!gs.hidden){gs.hidden=true;e.stopPropagation();return}
 const pm=$("#scMenu");if(pm){pm.remove();e.stopPropagation();return}
 if(typeof facIns!=="undefined"&&facIns&&mode==="fac"){facIns=null;drawFac();return}
 const nb=$("#ntfBan");if(nb&&!nb.hidden&&typeof hideBanner==="function"){hideBanner();return}
 const sb=$("#sbs");if(sb&&!sb.hidden){sb.hidden=true;return}});

/* ---- 2) global search ---- */
let gsSel=0,gsList=[];
function gsOpen(){if(!me)return;let m=$("#gsM");if(!m){document.body.insertAdjacentHTML("beforeend",`<div id="gsM" class="no-print" hidden><div class="pbox" role="dialog" aria-modal="true"><div class="hh"><h2>🔎 ${t("gsT")}</h2><button class="x" data-act="gsclose" aria-label="${t("cancel")}">✕</button></div><input type="search" id="gsIn" class="bigsearch" placeholder="${t("gsPh")}" autocomplete="off"><div id="gsRes"></div><p class="hint">${t("gsKeys")}</p></div></div>`);m=$("#gsM")}
 m.hidden=false;const i=$("#gsIn");i.value="";gsRender("");i.focus();if(!sord.length)loadSord().then(()=>gsRender(i.value))}
function gsFind(q0){const q=norm(q0.trim()),out=[];if(!q)return Object.keys(TD).filter(allowed).slice(0,8).map(m=>({k:"page",m,txt:t(TD[m][1]),ic:TD[m][0]}));
 const dg=ND(q0).replace(/\s/g,"");
 if(/^(31\d{10}|\d+\s*[-\/]\s*\d+)$/.test(dg)&&allowed("frc"))out.push({k:"piece",code:dg,txt:dg,ic:"🏷"});
 const hasDigit=/\d/.test(dg);if(!hasDigit&&allowed("cl"))clients.map(c=>({c,s:norm(c.name)})).filter(x=>x.s.includes(q)||(nameKey(q0)&&nameKey(x.c.name).includes(nameKey(q0)))).slice(0,6).forEach(x=>out.push({k:"client",id:x.c.id,txt:x.c.name,ic:"👤"}));
 if(allowed("ord"))sord.filter(o=>String(o.no)===dg||String(o.no).startsWith(dg)&&dg.length>=2||norm(o.client||"").includes(q)).slice(0,6).forEach(o=>out.push({k:"order",id:o.id,txt:`${t("gsOrder")} ${D(o.no)} — ${o.client||""} · ${D(o.date||"")}`,ic:"🧾"}));
 if(hasDigit&&allowed("cl"))clients.map(c=>({c,s:norm(c.name)})).filter(x=>x.s.includes(q)).slice(0,6).forEach(x=>out.push({k:"client",id:x.c.id,txt:x.c.name,ic:"👤"}));
 Object.keys(TD).filter(m=>allowed(m)&&norm(t(TD[m][1])).includes(q)).forEach(m=>out.push({k:"page",m,txt:t(TD[m][1]),ic:TD[m][0]}));
 return out.slice(0,14)}
function gsRender(q){gsList=gsFind(q);gsSel=0;const r=$("#gsRes");if(!r)return;const lab={page:t("gsPage"),client:t("gsClient"),order:t("gsOrder"),piece:t("gsPiece")};
 r.innerHTML=gsList.length?gsList.map((x,i)=>`<button class="gsr${i===gsSel?" on":""}" data-gs="${i}"><span class="ic">${x.ic}</span><span class="tx">${esc(x.txt)}</span><small>${lab[x.k]}</small></button>`).join(""):`<p class="hint">${t("gsNone")}</p>`}
async function gsGo(i){const x=gsList[i];if(!x)return;$("#gsM").hidden=true;
 if(x.k==="page")return go(x.m);
 if(x.k==="client"){go("cl");await new Promise(r=>setTimeout(r,150));return clSelect(x.id)}
 if(x.k==="order")return ordOpen(x.id);
 if(x.k==="piece"){go("frc");await new Promise(r=>setTimeout(r,200));return frcEnter(x.code)}}
document.addEventListener("input",e=>{if(e.target&&e.target.id==="gsIn")gsRender(e.target.value)});
document.addEventListener("keydown",e=>{if(!e.target||e.target.id!=="gsIn")return;if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();gsSel=Math.max(0,Math.min(gsList.length-1,gsSel+(e.key==="ArrowDown"?1:-1)));document.querySelectorAll("#gsRes .gsr").forEach((b,i)=>b.classList.toggle("on",i===gsSel))}
 else if(e.key==="Enter"){e.preventDefault();gsGo(gsSel)}});
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-gs]");if(b)gsGo(+b.dataset.gs);else if(e.target&&e.target.id==="gsM")e.target.hidden=true});
Object.assign(ACT,{gsclose:()=>{$("#gsM").hidden=true},gsopen:()=>gsOpen()});

/* ---- 3/4) side-by-side review: each sketch row remembers its rectangle and the numbers it was read from ---- */
let sbsLastPanel=null;
const nb4=(b,W,H)=>[+(b.x/W).toFixed(4),+(b.y/H).toFixed(4),+(b.w/W).toFixed(4),+(b.h/H).toFixed(4)];
function sbsPage(pid,c,words){if(!ordF)return;ordF.pgTok=ordF.pgTok||{};sbsLastPanel=null;
 ordF.pgTok[pid]=words.map(w=>({w,v:tokNum(String(w.s).replace(/[←→↑↓↔↕⇄⇆➔➜►◄▲▼]+/g,""))})).filter(x=>x.v!==null&&x.v>0).map(x=>nb4(x.w,c.width,c.height).concat([x.v]))}
function sbsMeta(p,c,pid){const W=c.width,H=c.height,o={rid:uidn()};if(p.box)o.bx=[+(p.box.x0/W).toFixed(4),+(p.box.y0/H).toFixed(4),+(p.box.x1/W).toFixed(4),+(p.box.y1/H).toFixed(4)];
 const tk=t=>t&&t.w?nb4(t.w,W,H).concat([t.v]):null;o.lt=tk(p.lt);o.wt=tk(p.wt);o.cl=(p.cl||[]).map(tk).filter(Boolean);o.cw=(p.cw||[]).map(tk).filter(Boolean);
 if(p.win){if(sbsLastPanel)o.wof=sbsLastPanel}else sbsLastPanel=o.rid;return o}
let sbsRowI=-1;
function sbsShow(i){const o=ordF;if(!o||settings.sbs===false)return;const it=o.items[i];if(!it||!it.src||!it.bx){const s=$("#sbs");if(s)s.hidden=true;return}sbsRowI=i;
 const k=(o.pg||[]).findIndex(p=>p.id===it.src),img=k>=0&&o.full&&o.full[k];let s=$("#sbs");
 if(!s){document.body.insertAdjacentHTML("beforeend",`<div id="sbs" class="no-print" hidden><div class="sbh"><b></b><button class="x" data-act="sbsoff" aria-label="✕">✕</button></div><div class="sbb"></div><p class="hint">${t("sbsHint")}</p></div>`);s=$("#sbs")}
 s.hidden=false;s.querySelector(".sbh b").textContent=`${t("sbsT")} — ${t("sbsRow")(D(i+1))}`;const b=s.querySelector(".sbb");
 if(!img){b.innerHTML=`<p class="hint">${t("sbsNoImg")}</p>`;return}
 const toks=(o.pgTok||{})[it.src]||[],R=(a,cls,extra)=>`<rect class="${cls}" x="${a[0]*1000}" y="${a[1]*1000}" width="${a[2]*1000}" height="${a[3]*1000}"${extra||""}/>`,bx=it.bx,same=(a,c2)=>c2&&Math.abs(a[0]-c2[0])<.002&&Math.abs(a[1]-c2[1])<.002,ign=it.ign||[];
 b.innerHTML=`<div class="sbi"><img src="${img}" alt=""><svg viewBox="0 0 1000 1000" preserveAspectRatio="none">
  <rect class="sbbox" x="${bx[0]*1000}" y="${bx[1]*1000}" width="${(bx[2]-bx[0])*1000}" height="${(bx[3]-bx[1])*1000}"/>
  ${toks.map((a,j)=>R(a,"sbt"+(same(a,it.lt)?" isl":same(a,it.wt)?" isw":ign.some(g=>same(a,g))?" isi":""),` data-tk="${j}"`)).join("")}</svg></div>`}
document.addEventListener("focusin",e=>{const el=e.target;if(!el||!el.dataset||el.dataset.oi==null||mode!=="ord")return;sbsShow(+el.dataset.oi)});
document.addEventListener("click",e=>{const r=e.target&&e.target.closest&&e.target.closest("#sbs [data-tk]");if(!r){if(!(e.target.closest&&e.target.closest("#scMenu"))){const m=$("#scMenu");if(m)m.remove()}return}
 const j=+r.dataset.tk,old=$("#scMenu");if(old)old.remove();const bb=r.getBoundingClientRect();
 document.body.insertAdjacentHTML("beforeend",`<div id="scMenu" class="no-print" style="left:${Math.round(bb.left)}px;top:${Math.round(bb.bottom+4)}px"><button class="ghost sm2" data-sc="w" data-tk="${j}">${t("scW")}</button><button class="ghost sm2" data-sc="l" data-tk="${j}">${t("scL")}</button><button class="ghost sm2" data-sc="x" data-tk="${j}">${t("scIgn")}</button></div>`)});
document.addEventListener("click",e=>{const b=e.target&&e.target.closest&&e.target.closest("#scMenu [data-sc]");if(!b)return;const m=$("#scMenu");if(m)m.remove();scApply(sbsRowI,+b.dataset.tk,b.dataset.sc)});
function scApply(i,j,how){const o=ordF;if(!o||ordLockedOf(o))return;const it=o.items[i];if(!it)return;const a=((o.pgTok||{})[it.src]||[])[j];if(!a)return;const v=a[4],same=(x,y)=>x&&y&&Math.abs(x[0]-y[0])<.002&&Math.abs(x[1]-y[1])<.002;
 const before={l:it.l,w:it.w};
 if(how==="w"){it.w=v;it.wt=a}else if(how==="l"){it.l=v;it.lt=a}
 else{it.ign=(it.ign||[]).concat([a]);const alive=list=>(list||[]).filter(c=>!it.ign.some(g=>same(g,c)));
  if(same(it.lt,a)){const c=alive(it.cl).sort((x,y)=>y[4]-x[4])[0];it.l=c?c[4]:"";it.lt=c||null}
  if(same(it.wt,a)){const c=alive(it.cw).sort((x,y)=>y[4]-x[4])[0];it.w=c?c[4]:"";it.wt=c||null}}
 it.flag=!(n0(it.l)>0&&n0(it.w)>0);it.est=false;it.fixed=true;
 audit("sketch correction",`row ${i+1}: ${how==="x"?"ignore "+v:(how==="w"?"width":"length")+" = "+v} (${before.l}×${before.w} → ${it.l}×${it.w})`);
 saveDraft();renderOrd();sbsShow(i);toast(t("scDone")(how==="w"?t("scW"):how==="l"?t("scL"):t("scIgn"),D(how==="x"?(it.l||"—")+"×"+(it.w||"—"):v)));rgQueue(it.src)}
Object.assign(ACT,{sbsoff:()=>{settings.sbs=false;saveSettings();const s=$("#sbs");if(s)s.hidden=true},sbson:()=>{settings.sbs=true;saveSettings();toast(t("sbsHint"))}});
const _renderOrdForm25=renderOrdForm;renderOrdForm=function(){_renderOrdForm25();const b=$("#ordBody");if(!b||!ordF||b.querySelector("[data-act=sbson]"))return;
 if(settings.sbs===false&&(ordF.items||[]).some(i=>i.bx)){const z=b.querySelector(".dropz");if(z)z.insertAdjacentHTML("afterend",`<div class="tb no-print"><button class="ghost" data-act="sbson">${t("sbsOn")}</button></div>`)}
 b.querySelectorAll(".otbl tbody tr").forEach((tr,i)=>{const it=ordF.items[i];if(it&&it.win&&it.wof){const q=tr.querySelector('[data-f="q"]');if(q)q.title=t("winFollow")}})};

/* ---- 5) window quantity follows its panel until it is changed by hand ---- */
const _ordEdit25=ordEdit;ordEdit=function(el){_ordEdit25(el);const d=el.dataset;if(!ordF||d.oi==null||d.f!=="q")return;const it=ordF.items[+d.oi];if(!it)return;
 if(it.win){it.wq=true;return}if(!it.rid)return;
 ordF.items.forEach((w,k)=>{if(w.win&&w.wof===it.rid&&!w.wq){w.q=it.q;const inp=document.querySelector(`#ordBody [data-oi="${k}"][data-f="q"]`);if(inp){inp.value=w.q;ordRefreshRow(inp)}}})};

/* ---- 6) corrections saved as test examples (opt-in, this PC only) ---- */
const rgT={};
function rgQueue(pid){if(!settings.rgCap||!HOST||!pid)return;clearTimeout(rgT[pid]);rgT[pid]=setTimeout(()=>rgSave(pid),2500)}
document.addEventListener("change",e=>{const el=e.target;if(!el||!el.dataset||el.dataset.oi==null||!ordF||!["l","w","q"].includes(el.dataset.f))return;const it=ordF.items[+el.dataset.oi];if(it&&it.src){it.fixed=true;rgQueue(it.src)}});
async function rgSave(pid){const o=ordF;if(!o)return;const k=(o.pg||[]).findIndex(p=>p.id===pid),img=k>=0&&o.full&&o.full[k];if(!img)return;
 const rows=o.items.filter(it=>it.src===pid&&(n0(it.l)>0||n0(it.w)>0)).map(it=>({w:n0(it.w),l:n0(it.l),q:n0(it.q)||1,win:!!it.win,fixed:!!it.fixed}));
 const st0=new Date(),dir=`${t("rgDir")}/${st0.getFullYear()}${pad(st0.getMonth()+1,2)}${pad(st0.getDate(),2)}-${pad(st0.getHours(),2)}${pad(st0.getMinutes(),2)}${pad(st0.getSeconds(),2)}-${pid}`;
 const blob=await (await fetch(img)).blob(),meta=new Blob([JSON.stringify({file:(o.pg[k]||{}).name||"",saved:st0.toISOString(),by:me&&me.username,expected:rows},null,1)],{type:"application/json"});
 const q=(f,b)=>hostPost(`file-save?k=bk&r=${encodeURIComponent(core.backupDir||"")}&d=${encodeURIComponent(dir)}&f=${encodeURIComponent(f)}`,b);
 const a=await q("page.jpg",blob),b2=await q("expected.json",meta);if(a&&a.ok&&b2&&b2.ok)toast(t("rgSaved"))}
Object.assign(L.ar,{rgDir:"أمثلة القراءة"});Object.assign(L.en,{rgDir:"Reading examples"});
const _dgHTML25=dgHTML;dgHTML=async function(){const h=await _dgHTML25();return h+`<div class="rgopt no-print"><label class="chkl"><input type="checkbox" id="rgCap"${settings.rgCap?" checked":""}> ${t("rgT")}</label><p class="hint">${t("rgHint")}</p></div>`};
document.addEventListener("change",e=>{if(e.target&&e.target.id==="rgCap"){settings.rgCap=e.target.checked;saveSettings();audit("reading examples",settings.rgCap?"on":"off")}});

function pickTok(a){if(!a||!a.length)return null;const red=a.filter(t=>t.red>.3),src=red.length?red:a;return src.reduce((b,t)=>t.v>b.v?t:b,src[0])}
const _setMode25=setMode;setMode=function(m){_setMode25(m);if(m!=="ord"){const s=$("#sbs");if(s)s.hidden=true;const k=$("#scMenu");if(k)k.remove()}};
/* ===== v26: chrome skin (default) with the classic gold look as an option ===== */
Object.assign(L.ar,{skT:"شكل البرنامج",skChrome:"كروم",skClassic:"الكلاسيكي (دهبي)",skHint:"يُحفظ هذا الاختيار على هذا الجهاز فقط."});
Object.assign(L.en,{skT:"App look",skChrome:"Chrome",skClassic:"Classic (gold)",skHint:"Saved on this PC only."});
function skinGet(){try{return localStorage.getItem("mgui_skin")==="classic"?"classic":"chrome"}catch(e){return"chrome"}}
function skinApply(v){document.documentElement.classList.toggle("classic",v==="classic")}
skinApply(skinGet());
function skMount(){const v=$("#pageView");if(mode!=="stg"||!v)return;let c=$("#skCard");if(!c){v.insertAdjacentHTML("afterbegin",`<div class="card no-print" id="skCard"></div>`);c=$("#skCard")}const cur=skinGet();
 c.innerHTML=`<h2>🎨 ${t("skT")}</h2><div class="pills">${["chrome","classic"].map(k=>`<button class="chp${cur===k?" on":""}" data-act="skset" data-sk="${k}" aria-pressed="${cur===k}">${t(k==="chrome"?"skChrome":"skClassic")}</button>`).join("")}</div><p class="hint" style="text-align:start">${t("skHint")}</p>`}
const _renderStg26=renderStg;renderStg=async function(){await _renderStg26();skMount()};
Object.assign(ACT,{skset:d=>{const v=d.sk==="classic"?"classic":"chrome";try{localStorage.setItem("mgui_skin",v)}catch(e){}skinApply(v);audit("app look",v);skMount()}});
/* ===== v27: order category (shop / archive / other clients), archive + other-clients pages, move between them, easier image review + add a missed piece, similar-client alert ===== */
Object.assign(L.ar,{ocT:"تصنيف الأمر:",oc_:"🏪 عملاء المحل",oc_arch:"🗄 أرشيف (مقاسات غير مؤكدة)",oc_oth:"👥 عميل آخر",
 ocHint_:"يُرحَّل لحساب العميل والمديونيات وحساب المصنع (الافتراضي).",ocHint_arch:"يُحفظ في الأرشيف فقط — لا يُضاف لحساب المصنع ولا المديونيات حتى يتم تنفيذه.",ocHint_oth:"يُضاف لحساب المصنع فقط — لا يدخل في المديونيات ولا حسابات عملاء المحل.",
 og_ma:"عملاء محمد احمد",og_mn:"عملاء محمد نبيل",og_ot:"عملاء أخرى",clT_shop:"🏪 عملاء المحل",clT_oth:"👥 عملاء أخرى",clT_arch:"🗄 الأرشيف",
 arSaveB:"🗄 حفظ في الأرشيف",arSaved:"تم الحفظ في الأرشيف (لم يُضف لحساب المصنع ولا المديونيات).",arEmpty:"لا توجد أوامر في الأرشيف.",arEdit:"✏️ تعديل",arExec:"✅ تنفيذ",arDel:"🗑 حذف",
 arDelQ:n=>`حذف أمر «${n}» من الأرشيف نهائياً؟`,arDelOk:"تم الحذف من الأرشيف.",arExecQ:"تنفيذ الأمر وإضافته إلى:",arEditing:"أمر من الأرشيف",arHint:"أوامر الأرشيف لا تُحسب في حساب المصنع ولا المديونيات. «تنفيذ» يرحّلها فوراً.",
 othPickQ:"اختر مجموعة العميل الآخر:",othNone:"لا توجد أوامر في هذه المجموعة.",othHint:"أوامر «عملاء أخرى» تُضاف لحساب المصنع فقط ولا تؤثر على المديونيات.",
 mvArch:"🗄 للأرشيف",mvOth:"👥 عميل آخر",mvShop:"🏪 لعملاء المحل",mvGrp:"↔ تغيير المجموعة",mvB:"نقل",replB:"استبدال",
 mvArchQ:n=>`نقل الأمر ${n} إلى الأرشيف؟ سيُشال من حساب المصنع ومن حساب العميل والمديونيات.`,
 mvOthQ:(n,g)=>`نقل الأمر ${n} إلى «${g}»؟ سيُشال من حساب العميل والمديونيات ويفضل في حساب المصنع.`,
 mvShopQ:n=>`نقل الأمر ${n} إلى عملاء المحل؟ سيُضاف لحساب العميل والمديونيات.`,
 mvRecvW:n=>`(تم استلام ${n} قطعة منه في المصنع — سجل الاستلام يفضل محفوظ.)`,mvLocked:"لا يمكن النقل: فاتورة العميل لهذا الأمر مُقفلة.",mvOk:"تم النقل.",
 ocCur:"التصنيف:",busyQ:"يوجد أمر غير محفوظ في النموذج. استبداله بأمر الأرشيف؟",
 sbsAdd:"➕ قطعة ناقصة",sbsAddHint:"اضغط على رقم في الصورة واختر «عرض» ثم رقم آخر واختر «طول».",sbsPg:n=>`صفحة ${n}`,sbsOpen:"👁 المراجعة على الصورة",sbsRowB:"مراجعة هذا الصف على الصورة",sbsBigT:"تكبير / تصغير",
 cSimQ:(n,L2)=>`اسم العميل في الصورة «${n}» شبيه بعميل موجود: ${L2}. تضيف الأمر لنفس العميل؟`,cSimUse:n=>`نعم — ${n}`,cSimIgn:"تجاهل"});
Object.assign(L.en,{ocT:"Order category:",oc_:"🏪 Shop clients",oc_arch:"🗄 Archive (sizes not confirmed)",oc_oth:"👥 Other client",
 ocHint_:"Posted to the client account, receivables and the factory account (default).",ocHint_arch:"Kept in the archive only — not added to the factory account or receivables until executed.",ocHint_oth:"Added to the factory account only — not in receivables or shop client accounts.",
 og_ma:"Mohamed Ahmed clients",og_mn:"Mohamed Nabil clients",og_ot:"Other clients",clT_shop:"🏪 Shop clients",clT_oth:"👥 Other clients",clT_arch:"🗄 Archive",
 arSaveB:"🗄 Save to archive",arSaved:"Saved to the archive (not added to the factory account or receivables).",arEmpty:"No orders in the archive.",arEdit:"✏️ Edit",arExec:"✅ Execute",arDel:"🗑 Delete",
 arDelQ:n=>`Delete order "${n}" from the archive permanently?`,arDelOk:"Deleted from the archive.",arExecQ:"Execute the order and add it to:",arEditing:"Order from the archive",arHint:"Archived orders are not counted in the factory account or receivables. \"Execute\" posts them at once.",
 othPickQ:"Choose the other-client group:",othNone:"No orders in this group.",othHint:"\"Other clients\" orders go to the factory account only and never affect receivables.",
 mvArch:"🗄 To archive",mvOth:"👥 Other client",mvShop:"🏪 To shop clients",mvGrp:"↔ Change group",mvB:"Move",replB:"Replace",
 mvArchQ:n=>`Move order ${n} to the archive? It is removed from the factory account, the client account and receivables.`,
 mvOthQ:(n,g)=>`Move order ${n} to "${g}"? It is removed from the client account and receivables and stays in the factory account.`,
 mvShopQ:n=>`Move order ${n} to shop clients? It is added to the client account and receivables.`,
 mvRecvW:n=>`(${n} pieces were already received at the factory — the receiving record is kept.)`,mvLocked:"Cannot move: the client invoice for this order is closed.",mvOk:"Moved.",
 ocCur:"Category:",busyQ:"The order form has unsaved work. Replace it with the archived order?",
 sbsAdd:"➕ Missed piece",sbsAddHint:"Click a number on the image and choose \"Width\", then another and choose \"Length\".",sbsPg:n=>`Page ${n}`,sbsOpen:"👁 Review on the image",sbsRowB:"Review this row on the image",sbsBigT:"Enlarge / shrink",
 cSimQ:(n,L2)=>`The client name on the image "${n}" looks like an existing client: ${L2}. Add the order to that client?`,cSimUse:n=>`Yes — ${n}`,cSimIgn:"Ignore"});
const OTHG=["ma","mn","ot"],ocLbl=o=>(o.cat==="oth"?t("og_"+(o.grp||"ot")):t("oc_"+(o.cat||"")));

/* ---- saving: archive → own store only; other client → factory only (no client account line, no receivables) ---- */
let OTH27=false;
const _pickClient27=pickClient;pickClient=async function(n){if(OTH27)return{id:"",name:String(n||"").trim()};return _pickClient27.apply(this,arguments)};
const _postClientLine27=postClientLine;postClientLine=async function(cid,line){if(OTH27)return true;return _postClientLine27.apply(this,arguments)};
async function archSave(o){o.client=String(o.client||"").trim();if(!o.client){toast(t("oNeedCl"));return}
 const items=(o.items||[]).filter(it=>n0(it.l)>0&&n0(it.w)>0);if(!items.some(it=>!it.hole)){toast(t("oNeedRow"));return}
 const rec=Object.assign({},o,{items:items.map(it=>({type:it.type||"",l:n0(it.l),w:n0(it.w),q:Math.max(1,Math.floor(n0(it.q))||1),unit:it.unit||"m2",pr:it.pr===""||it.pr==null?"":n0(it.pr),proc:(it.proc||[]).slice(),hole:!!it.hole})),
  wj:(o.wj||[]).filter(x=>n0(x.m)>0).map(x=>({m:n0(x.m),pr:x.pr===""?"":n0(x.pr)})),wo:(o.wo||[]).filter(x=>n0(x.n)>0).map(x=>({n:Math.floor(n0(x.n)),pr:x.pr===""?"":n0(x.pr)})),ex:(o.ex||[]).filter(x=>String(x.name||"").trim()&&n0(x.pr)>0).map(x=>({name:x.name,pr:n0(x.pr)}))});
 ["imgs","full","pg","pgTok","dateSet","noAr","cmis","cLinked","sk","cHint","locked","archId","grp"].forEach(k=>delete rec[k]);
 const prev=o.archId,T=ordTot(rec);rec.pcs=T.pcs;rec.m2=+T.area.toFixed(4);rec.ctot=+T.tot.toFixed(2);rec.cat="arch";rec.id=prev||uidn();rec.sn=0;rec.ats=new Date().toISOString();rec.aby=me.username;rec.ts=rec.ts||rec.ats;rec.by=rec.by||me.username;
 const r=await rmw("sarch",[],a=>{const i=a.findIndex(x=>x.id===rec.id);if(i>=0)a[i]=rec;else a.push(rec);return a});if(!r)return;
 audit(prev?"archive edit":"archive save",`${rec.no||"—"} / ${rec.client} — ${rec.pcs} pcs, ${fmt(rec.m2)} m²`);
 ordF=oBlank();dbSet(uk("odraft"),{},true);const s=$("#sbs");if(s)s.hidden=true;toast(t("arSaved"));renderOrd()}
const _ordSave27=ordSave;ordSave=async function(){const o=ordF;if(!o||ordLockedOf(o))return _ordSave27.apply(this,arguments);
 if(!o.id&&o.cat==="arch")return archSave(o);
 if(o.id){const p=sord.find(x=>x.id===o.id);if(p){o.cat=p.cat||"";if(p.grp)o.grp=p.grp;else delete o.grp}}   // a saved order changes category only through the move buttons
 if(o.cat!=="oth")delete o.grp;else if(!o.grp)o.grp="ot";
 const aid=o.archId;delete o.archId;
 if(o.cat==="oth"){OTH27=true;try{await _ordSave27.apply(this,arguments)}finally{OTH27=false}}else await _ordSave27.apply(this,arguments);
 const ok=!!(o.id&&sord.some(x=>x.id===o.id&&x.uts===o.uts));
 if(aid){if(ok){await rmw("sarch",[],a=>a.filter(x=>x.id!==aid));audit("archive execute",`${o.no} / ${o.client} → ${o.cat==="oth"?"oth/"+o.grp:"shop"}`)}else o.archId=aid}};

/* ---- move a saved order: shop ↔ other client, shop / other → archive ---- */
async function ordMove(id,to){await loadSord();const cur=sord.find(x=>x.id===id);if(!cur)return;const from=cur.cat||"";if(to===from&&to!=="oth")return;
 const rc=recvCount(cur);
 let grp=cur.grp||"ot";if(to==="oth"){const k=await choose(t("othPickQ"),OTHG.map(g=>t("og_"+g)));if(k<0)return;grp=OTHG[k];if(from==="oth"&&grp===(cur.grp||"ot"))return}
 if(!(from==="oth"&&to==="oth")&&!(await askConfirm(to==="arch"?t("mvArchQ")(cur.no)+(rc>0?" "+t("mvRecvW")(D(rc)):""):to==="oth"?t("mvOthQ")(cur.no,t("og_"+grp)):t("mvShopQ")(cur.no),t("mvB"))))return;
 if(from!=="oth"&&to!=="shop"&&cur.cid){let blocked=false;const d=await saveClientFile(cur.cid,d=>{const A=acctOf(d);if(A.invs.some(v=>v.status==="closed"&&v.lines.some(l=>l.ref===cur.id))){blocked=true;return false}A.invs.forEach(v=>{v.lines=v.lines.filter(l=>l.ref!==cur.id)})});if(blocked||!d){toast(t("mvLocked"));return}}
 if(to==="shop"){let c=clients.find(x=>x.id===cur.cid)||clients.find(x=>nameKey(x.name)===nameKey(cur.client));if(!c){c=await pickClient(cur.client);if(!c)return}
  const ok=await postClientLine(c.id,{ref:cur.id,kind:"order",date:cur.date,desc:`${t("order")} ${cur.no} — ${[...new Set((cur.items||[]).filter(it=>!it.hole).map(it=>it.type||cur.gtype).filter(Boolean))].join("، ")||"—"} — ${D(cur.pcs)} ${t("piece")} · ${fmt(cur.m2)} ${t("uM2")}`,amt:cur.ctot});
  if(!ok){toast(t("oLocked"));return}
  const r=await rmw("sorders",[],a=>{const x=a.find(x=>x.id===id);if(x){x.cat="";delete x.grp;x.cid=c.id;x.client=c.name}return a});if(r)sord=r;
  if(c.name!==cur.client){const n=sord.find(x=>x.id===id);if(n)await postFactory(n)}}
 else if(to==="arch"){const rec=JSON.parse(JSON.stringify(cur));rec.cat="arch";delete rec.grp;delete rec.locked;rec.ats=new Date().toISOString();rec.aby=me.username;
  if(!(await rmw("sarch",[],a=>a.filter(x=>x.id!==rec.id).concat([rec]))))return;
  const r=await rmw("sorders",[],a=>a.filter(x=>x.id!==id));if(r)sord=r;const fa=await rmw("facacc",[],a=>a.filter(x=>x.oid!==id));if(fa)facacc=fa;if(!rc)await rmw("frecv",{},x=>{if(!x[id])return undefined;delete x[id];return x})}
 else{const r=await rmw("sorders",[],a=>{const x=a.find(x=>x.id===id);if(x){x.cat="oth";x.grp=grp}return a});if(r)sord=r}
 audit("order move",`${cur.no} / ${cur.client}: ${from==="oth"?"oth/"+(cur.grp||"ot"):from||"shop"} → ${to==="oth"?"oth/"+grp:to}`);toast(t("mvOk"));
 if(ordF&&ordF.id===id){const n=sord.find(x=>x.id===id);if(n)ordF=normOrd(JSON.parse(JSON.stringify(n)));else{ordF=oBlank();dbSet(uk("odraft"),{},true)}}
 if(mode==="cl"){if(cl.cur&&(!cl.tab||cl.tab==="shop"))cl.data=await cData(cl.cur);renderCl()}else if(mode==="ord")renderOrd()}

/* ---- archive: open / edit, execute, delete ---- */
async function ordFormFree(aid){const o=ordF;if(!o||o.id||(aid&&o.archId===aid))return true;const dirty=(o.items||[]).some(it=>n0(it.l)>0||n0(it.w)>0)||String(o.client||"").trim();return !dirty||askConfirm(t("busyQ"),t("replB"))}
async function archOpen(id,exec){const a=(await dbGet("sarch",[])).find(x=>x.id===id);if(!a)return;let cat="arch",grp="";
 if(exec){const k=await choose(t("arExecQ"),[t("oc_"),t("oc_oth")]);if(k<0)return;if(k===1){const g=await choose(t("othPickQ"),OTHG.map(x=>t("og_"+x)));if(g<0)return;grp=OTHG[g];cat="oth"}else cat=""}
 if(!(await ordFormFree(id)))return;await loadSord();
 const o=normOrd(JSON.parse(JSON.stringify(a)));o.id="";o.sn=0;o.archId=a.id;o.cat=cat;if(grp)o.grp=grp;else delete o.grp;["locked","ats","aby"].forEach(k=>delete o[k]);if(!o.items||!o.items.length)o.items=[iBlank()];o.pg=[];
 ordF=o;ordSub="new";saveDraft();if(mode!=="ord")go("ord");else renderOrd();
 if(exec){if(!String(o.no||"").trim())o.no=String(nextOrdNo());await ordSave();if(ordF===o&&!o.id&&mode==="ord")renderOrd()}}
async function archDel(id){const A=await dbGet("sarch",[]),a=A.find(x=>x.id===id);if(!a)return;if(!(await askConfirm(t("arDelQ")(a.client+(a.no?" / "+a.no:"")),t("arDel"))))return;
 const r=await rmw("sarch",[],x=>x.filter(y=>y.id!==id));if(!r)return;audit("archive delete",`${a.no||"—"} / ${a.client} — ${a.pcs} pcs, ${fmt(a.m2)} m²`);if(ordF&&ordF.archId===id)delete ordF.archId;toast(t("arDelOk"));renderCl()}

/* ---- order form: category bar above the upload box; move buttons on a saved order; review buttons ---- */
const _renderOrdForm27=renderOrdForm;renderOrdForm=function(){_renderOrdForm27();const b=$("#ordBody"),o=ordF;if(!b||!o)return;const c=o.cat||"",lk=ordLockedOf(o);let h;
 if(!o.id)h=`<div class="ocat no-print">${o.archId?`<span class="chip">🗄 ${t("arEditing")}</span>`:""}<b>${t("ocT")}</b>${["","arch","oth"].map(k=>`<button class="chp${c===k?" on":""}" data-act="ocat" data-v="${k}">${t("oc_"+k)}</button>`).join("")}${c==="oth"?`<span class="ocg">${OTHG.map(g=>`<button class="chp${(o.grp||"ot")===g?" on":""}" data-act="ogrp" data-v="${g}">${t("og_"+g)}</button>`).join("")}</span>`:""}</div>`;
 else{const B=(to,l)=>`<button class="ghost sm2" data-act="omv" data-id="${esc(o.id)}" data-to="${to}">${t(l)}</button>`;h=`<div class="ocat no-print"><b>${t("ocCur")}</b><span class="chip">${esc(ocLbl(o))}</span>${lk?"":(c==="oth"?B("oth","mvGrp")+B("shop","mvShop"):B("oth","mvOth"))+B("arch","mvArch")}</div>`}
 const z=b.querySelector(".dropz");if(z)z.insertAdjacentHTML("beforebegin",h);else{const cd=b.querySelector(".card");if(cd)cd.insertAdjacentHTML("afterbegin",h)}
 if(!o.id&&c==="arch"){const s=b.querySelector("[data-act=osave]");if(s)s.textContent=t("arSaveB")}
 const hasImg=(o.pg||[]).length&&(o.full||[]).some(Boolean);b.querySelectorAll("[data-act=sbson]").forEach(x=>{const tb=x.closest(".tb");(tb||x).remove()});
 if(hasImg){const u=b.querySelector("#upProg")||z;if(u)u.insertAdjacentHTML("afterend",`<div class="tb no-print"><button class="ghost" data-act="sbsopen">${t("sbsOpen")}</button>${lk?"":`<button class="ghost" data-act="sbsadd">${t("sbsAdd")}</button>`}</div>`);
  b.querySelectorAll("#oItems tbody tr[data-i] td.n").forEach(td=>td.insertAdjacentHTML("beforeend",`<button class="link sbsr no-print" data-act="sbsrow" data-i="${td.parentNode.dataset.i}" title="${t("sbsRowB")}" aria-label="${t("sbsRowB")}">👁</button>`))}};

/* ---- clients page: tabs shop / other clients / archive ---- */
cl.tab="shop";cl.grp="ma";let clxQ="",clxA=[];
const clTabsHTML=()=>`<div class="subtabs no-print cltabs">${["shop","oth","arch"].map(k=>`<button class="${(cl.tab||"shop")===k?"on":""}" data-act="cltab" data-v="${k}">${t("clT_"+k)}</button>`).join("")}</div>`;
const _renderCl27=renderCl;renderCl=function(){if(cl.tab==="oth"||cl.tab==="arch"){renderClX();return}const r=_renderCl27.apply(this,arguments);const v=$("#pageView");if(v&&!v.querySelector(".cltabs"))v.insertAdjacentHTML("afterbegin",clTabsHTML());return r};
async function renderClX(){const v=$("#pageView");v.innerHTML=clTabsHTML()+`<div id="clxBody"><p class="hint">…</p></div>`;await loadSord();if(cl.tab==="arch")clxA=await dbGet("sarch",[]);if(mode!=="cl"||(cl.tab!=="oth"&&cl.tab!=="arch"))return;
 const b=$("#clxBody");if(!b)return;const oth=cl.tab==="oth",all=sord.filter(o=>o.cat==="oth");
 b.innerHTML=`<div class="card no-print">${oth?`<div class="subtabs">${OTHG.map(g=>`<button class="${cl.grp===g?"on":""}" data-act="clxgrp" data-v="${g}">${t("og_"+g)} (${D(all.filter(o=>(o.grp||"ot")===g).length)})</button>`).join("")}</div>`:""}<p class="hint">${t(oth?"othHint":"arHint")}</p><div class="tb"><input type="search" id="clxq" class="hsearch grow" placeholder="${t("srch")}" value="${esc(clxQ)}"></div></div><div id="clxList"></div>`;
 const q=$("#clxq");if(q)q.addEventListener("input",()=>{clxQ=q.value;drawClX()});drawClX()}
function drawClX(){const b=$("#clxList");if(!b)return;const oth=cl.tab==="oth",cp=canPrice(),q=norm(clxQ||""),hit=o=>!q||norm([o.no,o.client,o.gtype,o.note,o.date].join(" ")).includes(q);
 const L2=(oth?sord.filter(o=>o.cat==="oth"&&(o.grp||"ot")===cl.grp):clxA).filter(hit).slice().sort((a,b2)=>String(b2.date).localeCompare(String(a.date))||String(b2.no).localeCompare(String(a.no)));
 const T=L2.reduce((a,o)=>{a.p+=n0(o.pcs);a.m+=n0(o.m2);a.v+=n0(o.ctot);return a},{p:0,m:0,v:0});
 const acts=o=>oth?`<button class="ghost sm2" data-act="oopen" data-id="${esc(o.id)}">👁 ${t("oViewB")}</button><button class="ghost sm2" data-act="omv" data-id="${esc(o.id)}" data-to="shop">${t("mvShop")}</button><button class="ghost sm2" data-act="omv" data-id="${esc(o.id)}" data-to="oth">${t("mvGrp")}</button><button class="ghost sm2" data-act="omv" data-id="${esc(o.id)}" data-to="arch">${t("mvArch")}</button>`
  :`<button class="ghost sm2" data-act="aredit" data-id="${esc(o.id)}">${t("arEdit")}</button><button class="big sm" data-act="arexec" data-id="${esc(o.id)}">${t("arExec")}</button><button class="ghost sm2 danger2" data-act="ardel" data-id="${esc(o.id)}">${t("arDel")}</button>`;
 b.innerHTML=`<div class="card"><div class="stats"><div class="st"><b>${D(L2.length)}</b><span>${t(oth?"og_"+cl.grp:"clT_arch")}</span></div><div class="st"><b>${D(T.p)}</b><span>${t("sPcs")}</span></div><div class="st"><b>${fmt(T.m)}</b><span>${t("sM2")}</span></div>${cp?`<div class="st"><b>${fmt(T.v)}</b><span>${t("sTot")}</span></div>`:""}</div>
 <div class="gridw"><table class="grid"><thead><tr><th>${t("ordNo")}</th><th>${t("oDate")}</th><th>${t("clientName")}</th><th>${t("oType")}</th><th>${t("sPcs")}</th><th>${t("sM2")}</th>${cp?`<th>${t("sTot")}</th>`:""}${oth?`<th>${t("frcGot")}</th>`:""}<th>${t("byT")}</th><th class="no-print"></th></tr></thead><tbody>
 ${L2.map(o=>`<tr><td><b>${esc(D(o.no||"—"))}</b>${o.agra?` <span class="chip">${t("agra")}</span>`:""}</td><td>${D(o.date)}</td><td>${esc(o.client)}${o.note?`<br><small class="hint">${esc(o.note)}</small>`:""}</td><td>${esc(o.gtype||"")}</td><td class="a">${D(o.pcs)}</td><td class="a">${fmt(o.m2)}</td>${cp?`<td class="a">${fmt(o.ctot)}</td>`:""}${oth?`<td class="a">${D(recvCount(o))} / ${D(o.pcs)}</td>`:""}<td>${esc(o.aby||o.by||"")}</td><td class="no-print acts">${acts(o)}</td></tr>`).join("")||`<tr><td colspan="10" class="empty">${t(oth?"othNone":"arEmpty")}</td></tr>`}</tbody></table></div></div>`}

/* ---- shop client view: other-client orders are not listed; each order gets move buttons ---- */
const _clOrdersHTML27=clOrdersHTML;clOrdersHTML=function(){const s=sord;sord=s.filter(o=>o.cat!=="oth");let h;try{h=_clOrdersHTML27.apply(this,arguments)}finally{sord=s}
 return h.replace(/(<button class="ghost" data-act="cloview" data-id="([^"]*)">[\s\S]*?<\/button>)/g,(m,btn,id)=>{const o=sord.find(x=>x.id===id);if(!o||ordLockedOf(o))return m;return btn+`<button class="ghost sm2" data-act="omv" data-id="${id}" data-to="oth">${t("mvOth")}</button><button class="ghost sm2" data-act="omv" data-id="${id}" data-to="arch">${t("mvArch")}</button>`})};

/* ---- image review: opens for every row, page switcher, add a missed piece, one-click open, hide for now only ---- */
let sbsPid=null,sbsHid=false,sbsBig=false,sbsPinI=-1;
sbsShow=function(i,force){const o=ordF;if(!o||mode!=="ord")return;if(force)sbsHid=false;let s=$("#sbs");if(sbsHid)return;
 const pg=o.pg||[],full=o.full||[],it=o.items[i];if(!it||!pg.length||!full.some(Boolean)){if(s)s.hidden=true;return}
 const ok=id=>id&&pg.some(p=>p.id===id),pid=sbsPinI===i&&ok(sbsPid)?sbsPid:ok(it.src)?it.src:ok(sbsPid)?sbsPid:pg[0].id;if(sbsPinI!==i)sbsPinI=-1;
 sbsRowI=i;sbsPid=pid;const k=pg.findIndex(p=>p.id===pid),img=full[k],lk=ordLockedOf(o);
 if(!s){document.body.insertAdjacentHTML("beforeend",`<div id="sbs" class="no-print" hidden></div>`);s=$("#sbs")}s.classList.toggle("big",sbsBig);s.hidden=false;
 const empty=!(n0(it.l)>0)&&!(n0(it.w)>0);
 s.innerHTML=`<div class="sbh"><b>${t("sbsT")} — ${t("sbsRow")(D(i+1))}</b><span class="sbtl">${lk?"":`<button class="ghost sm2" data-act="sbsadd">${t("sbsAdd")}</button>`}<button class="x" data-act="sbsbig" title="${t("sbsBigT")}" aria-label="${t("sbsBigT")}">${sbsBig?"⤡":"⤢"}</button><button class="x" data-act="sbsoff" aria-label="✕">✕</button></span></div>${pg.length>1?`<div class="sbpg">${pg.map((p,j)=>`<button class="chp${p.id===pid?" on":""}" data-act="sbspg" data-p="${esc(p.id)}">${t("sbsPg")(D(j+1))}</button>`).join("")}</div>`:""}<div class="sbb"></div><p class="hint">${t(empty?"sbsAddHint":"sbsHint")}</p>`;
 const b=s.querySelector(".sbb");if(!img){b.innerHTML=`<p class="hint">${t("sbsNoImg")}</p>`;return}
 const mine=it.src===pid,toks=(o.pgTok||{})[pid]||[],same=(a,c2)=>c2&&Math.abs(a[0]-c2[0])<.002&&Math.abs(a[1]-c2[1])<.002,ign=mine?(it.ign||[]):[],bx=mine?it.bx:null,R=(a,cls,extra)=>`<rect class="${cls}" x="${a[0]*1000}" y="${a[1]*1000}" width="${a[2]*1000}" height="${a[3]*1000}"${extra||""}/>`;
 b.innerHTML=`<div class="sbi"><img src="${img}" alt=""><svg viewBox="0 0 1000 1000" preserveAspectRatio="none">${bx?`<rect class="sbbox" x="${bx[0]*1000}" y="${bx[1]*1000}" width="${(bx[2]-bx[0])*1000}" height="${(bx[3]-bx[1])*1000}"/>`:""}
  ${toks.map((a,j)=>R(a,"sbt"+(mine&&same(a,it.lt)?" isl":mine&&same(a,it.wt)?" isw":ign.some(g=>same(a,g))?" isi":""),` data-tk="${j}"`)).join("")}</svg></div>`};
const _scApply27=scApply;scApply=function(i,j,how){const o=ordF,it=o&&o.items[i];if(it&&sbsPid&&it.src!==sbsPid){it.src=sbsPid;delete it.bx;it.lt=null;it.wt=null;it.cl=[];it.cw=[];it.ign=[]}return _scApply27.apply(this,arguments)};
function sbsFirst(){const o=ordF;if(!o)return 0;if(sbsRowI>=0&&sbsRowI<o.items.length)return sbsRowI;const i=o.items.findIndex(it=>it.src);return i<0?0:i}
const _setMode27=setMode;setMode=function(m){const r=_setMode27.apply(this,arguments);if(m!=="ord"){const s=$("#sbs");if(s)s.hidden=true}return r};
const _batchUpload27=batchUpload;batchUpload=async function(){const r=await _batchUpload27.apply(this,arguments);try{await clSimAlert()}catch(e){}
 const o=ordF;if(o&&mode==="ord"&&(o.pg||[]).length&&(o.full||[]).some(Boolean)){sbsRowI=-1;sbsPinI=-1;sbsShow(sbsFirst(),true)}return r};
async function clSimAlert(){const o=ordF;if(!o||o.id||!o.cHint||String(o.client||"").trim())return;const sim=similarClients(o.cHint,"").slice(0,3);if(!sim.length)return;
 const k=await choose(t("cSimQ")(o.cHint,sim.map(c=>"«"+c.name+"»").join("، ")),sim.map(c=>t("cSimUse")(c.name)).concat([t("cSimIgn")]));
 if(k>=0&&k<sim.length&&ordF===o&&!String(o.client||"").trim()){const c=sim[k];audit("client matched",`${o.cHint} → ${c.name}`);o.client=c.name;o.cid=c.id;o.cLinked=`${o.cHint} → ${c.name}`;o.cHint="";saveDraft();renderOrd()}}

Object.assign(ACT,{
 ocat:d=>{if(!ordF||ordF.id)return;ordF.cat=d.v||"";if(ordF.cat==="oth"&&!ordF.grp)ordF.grp="ot";saveDraft();renderOrd()},
 ogrp:d=>{if(!ordF||ordF.id)return;ordF.grp=d.v;saveDraft();renderOrd()},
 omv:d=>ordMove(d.id,d.to),cltab:d=>{cl.tab=d.v;clxQ="";renderCl()},clxgrp:d=>{cl.grp=d.v;renderClX()},
 aredit:d=>archOpen(d.id,false),arexec:d=>archOpen(d.id,true),ardel:d=>archDel(d.id),
 sbsoff:()=>{sbsHid=true;const s=$("#sbs");if(s)s.hidden=true},
 sbson:()=>{if(settings.sbs===false){settings.sbs=true;saveSettings()}sbsShow(sbsFirst(),true)},
 sbsopen:()=>{if(settings.sbs===false){settings.sbs=true;saveSettings()}sbsShow(sbsFirst(),true)},
 sbsrow:d=>sbsShow(+d.i,true),sbsbig:()=>{sbsBig=!sbsBig;sbsShow(sbsFirst(),true)},
 sbspg:d=>{sbsPid=d.p;sbsPinI=sbsFirst();sbsShow(sbsPinI,true)},
 sbsadd:()=>{const o=ordF;if(!o||ordLockedOf(o))return;let i=o.items.length-1;const last=o.items[i];if(!last||n0(last.l)>0||n0(last.w)>0){o.items.push(iBlank());i=o.items.length-1}
  const it=o.items[i];it.src=sbsPid||((o.pg||[])[0]||{}).id;it.fixed=true;audit("sketch add piece",`row ${i+1}`);saveDraft();renderOrd();sbsPinI=-1;sbsShow(i,true);
  const inp=document.querySelector(`#ordBody [data-oi="${i}"][data-f="w"]`)||document.querySelector(`#ordBody [data-oi="${i}"]`);if(inp){inp.scrollIntoView({block:"center"});inp.focus()}toast(t("sbsAddHint"))}});

/* ===== v28: the order form clears after "حفظ وترحيل" (last saved order kept one click away); "جديد" clears without a dialog; archive allowed after factory receiving ===== */
Object.assign(L.ar,{lastSv:n=>`✔ آخر أمر محفوظ: ${n}`,lastOpen:"👁 فتح"});
Object.assign(L.en,{lastSv:n=>`✔ Last saved order: ${n}`,lastOpen:"👁 Open"});
let ordLast=null;
function ordClear(){if(typeof ocrRun!=="undefined"&&ocrRun&&!ocrRun.stop)ocrRun.stop=true;ordSub="new";ordF=oBlank();dbSet(uk("odraft"),{},true);const f=$("#ordFiles");if(f)f.value="";const s=$("#sbs");if(s)s.hidden=true;audit("order form reset","");renderOrd();
 setTimeout(()=>{const i=document.querySelector('#ordBody [data-of="client"]');if(i)i.focus()},50)}
const _ordSave28=ordSave;ordSave=async function(){const o=ordF,u0=o&&o.uts;await _ordSave28.apply(this,arguments);
 if(o&&ordF===o&&o.id&&o.uts!==u0&&sord.some(x=>x.id===o.id&&x.uts===o.uts)){ordLast={id:o.id,no:o.no,client:o.client};ordSub="new";ordF=oBlank();dbSet(uk("odraft"),{},true);const f=$("#ordFiles");if(f)f.value="";const s=$("#sbs");if(s)s.hidden=true;if(mode==="ord")renderOrd()}};
const _renderOrdForm28=renderOrdForm;renderOrdForm=function(){_renderOrdForm28();const b=$("#ordBody");if(!b||!ordF||ordF.id||!ordLast||!sord.some(x=>x.id===ordLast.id))return;
 b.insertAdjacentHTML("afterbegin",`<div class="alert green2 no-print olast"><b>${esc(t("lastSv")(D(ordLast.no)+" — "+ordLast.client))}</b> <button class="ghost sm2" data-act="oopen" data-id="${esc(ordLast.id)}">${t("lastOpen")}</button> <button class="ghost sm2" data-act="olastlbl">🏷 ${t("lblB")}</button></div>`)};
{const nb=$("#new"),_nc=nb&&nb.onclick;if(nb)nb.onclick=async function(){if(me&&mode==="ord"){ordClear();return}if(_nc)return _nc.apply(this,arguments)}}
const _startSession28=startSession;startSession=async function(){ordLast=null;return _startSession28.apply(this,arguments)};
Object.assign(ACT,{onew:()=>ordClear(),olastlbl:()=>{const o=ordLast&&sord.find(x=>x.id===ordLast.id);if(o)openLabels(ordLabels(o))}});

/* ===== v29: text rows (description + qty + amount) in orders and client accounts; category hint line removed ===== */
Object.assign(L.ar,{addRowQ:"نوع الصف الجديد:",rowDims:"📐 مقاسات",rowTxt:"✏️ كلام عادي (بند + عدد + مبلغ)",txtPh:"البند / الوصف (مثال: تركيب، نقل، إكسسوار…)",txtPr:"المبلغ للواحدة",txtU:"بند",manExt:"كلام عادي (بند + عدد + مبلغ)",qtyS:"العدد"});
Object.assign(L.en,{addRowQ:"New row type:",rowDims:"📐 Sizes",rowTxt:"✏️ Plain text (item + qty + amount)",txtPh:"Item / description (e.g. fitting, delivery, accessory…)",txtPr:"Amount each",txtU:"Item",manExt:"Plain text (item + qty + amount)",qtyS:"Qty"});
const txItem=x=>({type:"",l:"",w:"",q:x&&x.q!=null?x.q:1,unit:"pc",pr:x&&x.pr!=null?x.pr:"",proc:[],hole:false,txt:true,desc:x&&x.d||""});
function txIn(o){if(!o||!Array.isArray(o.tx)||!o.tx.length){if(o)delete o.tx;return}o.items=(o.items||[]).concat(o.tx.map(txItem));delete o.tx}
const _itemCalc29=itemCalc;itemCalc=function(it,o){if(it&&it.txt){const q=Math.max(0,n0(it.q)),pr=n0(it.pr);return{pcs:0,area:0,meas:q,pr,amt:0,ex:q*pr,proc:0,pm:{}}}return _itemCalc29.apply(this,arguments)};
const _ordTot29=ordTot;ordTot=function(o){const T=_ordTot29.apply(this,arguments);(o&&o.tx||[]).forEach(x=>{const a=n0(x.q)*n0(x.pr);T.ex+=a;T.tot+=a});return T};
const _ordEdit29=ordEdit;ordEdit=function(el){_ordEdit29(el);const d=el.dataset;if(!ordF||d.oi==null||d.f!=="desc")return;const it=ordF.items[+d.oi];if(it){it.desc=el.value;saveDraft()}};
const _renderOrdForm29=renderOrdForm;renderOrdForm=function(){if(ordF)txIn(ordF);_renderOrdForm29();const b=$("#ordBody"),o=ordF;if(!b||!o)return;const lk=ordLockedOf(o),dis=lk?" disabled":"";
 b.querySelectorAll("#oItems tbody tr[data-i]").forEach(tr=>{const i=+tr.dataset.i,it=o.items[i];if(!it||!it.txt)return;const k=itemCalc(it,o),c=f=>`data-oi="${i}" data-f="${f}"${dis}`;tr.classList.add("txrow");
  tr.innerHTML=`<td class="n">${D(i+1)}</td><td colspan="3"><input type="text" ${c("desc")} value="${esc(it.desc||"")}" placeholder="${t("txtPh")}"></td><td><input type="text" inputmode="decimal" ${c("q")} value="${it.q}"></td><td>✏️ ${t("txtU")}</td><td class="a">${fmt(k.meas,2)} ${t("uPc")}</td><td><input type="text" inputmode="decimal" ${c("pr")} value="${it.pr}" placeholder="${t("txtPr")}"></td><td class="a">${fmt(k.amt+k.ex)}</td><td class="no-print">${lk?"":`<button class="x" data-act="oirow" data-i="${i}">✕</button>`}</td>`})};
const _ordSave29=ordSave;ordSave=async function(){const o=ordF;if(!o||ordLockedOf(o))return _ordSave29.apply(this,arguments);
 const all=o.items||[],keep=all.filter(it=>!it.txt),T=all.filter(it=>it.txt&&(String(it.desc||"").trim()||n0(it.pr)>0)).map(it=>({d:String(it.desc||"").trim(),q:Math.max(0,n0(it.q))||1,pr:n0(it.pr)}));
 o.items=keep.length?keep:[iBlank()];if(T.length)o.tx=T;else delete o.tx;
 try{return await _ordSave29.apply(this,arguments)}finally{if(ordF===o)txIn(o)}};
const _sbsShow29=sbsShow;sbsShow=function(i){const it=ordF&&ordF.items[i];if(it&&it.txt)return;return _sbsShow29.apply(this,arguments)};
const _oViewHTML29=oViewHTML;oViewHTML=function(V){const h=_oViewHTML29.apply(this,arguments),o=h&&V&&sord.find(x=>x.id===V.id);if(!o||!o.tx||!o.tx.length)return h;
 const add=`<div class="txv">${o.tx.map(x=>`<p class="hint">✏️ ${esc(x.d)} — ${D(x.q)} × ${fmt(x.pr)} = <b>${fmt(n0(x.q)*n0(x.pr))}</b></p>`).join("")}</div>`,k=h.lastIndexOf("</div>");return k<0?h+add:h.slice(0,k)+add+h.slice(k)};
const _acctHTML29=acctHTML;acctHTML=function(){return _acctHTML29.apply(this,arguments).replace('<input type="text" inputmode="decimal" id="mn_amt" placeholder="'+t("amount")+'">',`<input type="text" inputmode="decimal" id="mn_q2" value="1" placeholder="${t("qtyS")}" title="${t("qtyS")}" style="max-width:90px"><input type="text" inputmode="decimal" id="mn_amt" placeholder="${t("txtPr")}">`)};
const _acMan29=acMan;acMan=async function(){if(acctF.kind!=="dims"){const qi=$("#mn_q2"),ai=$("#mn_amt"),di=$("#mn_desc");const q=qi?n0(qi.value)||1:1,a=ai?n0(ai.value):0;
  if(q!==1&&di&&ai&&di.value.trim()&&a){di.value=`${di.value.trim()} — ${D(q)} × ${fmt(a)}`;ai.value=String(+(a*q).toFixed(2))}}return _acMan29.apply(this,arguments)};
Object.assign(ACT,{oiadd:async()=>{if(!ordF||ordLockedOf(ordF))return;const k=await choose(t("addRowQ"),[t("rowDims"),t("rowTxt")]);if(k<0)return;ordF.items.push(k===1?txItem():iBlank());const i=ordF.items.length-1;saveDraft();renderOrd();
  const inp=document.querySelector(`#ordBody [data-oi="${i}"][data-f="${k===1?"desc":"l"}"]`)||document.querySelector(`#ordBody [data-oi="${i}"]`);if(inp)inp.focus()}});

/* ===== v30: order number filled automatically; numbers of orders sent to the archive are reused first; same client on the image linked automatically ===== */
let ordFree=[];
const _loadSord30=loadSord;loadSord=async function(){const r=await _loadSord30.apply(this,arguments);try{const c=await dbGet("ctr",{});ordFree=Array.isArray(c.free)?c.free:[]}catch(e){}return r};
function nextNo2(){const S0=ordCyMap();for(const n of ordFree.slice().reverse()){if(n==null||n>ONMAX)continue;if(cyFor(String(n),S0)!==S0.cy)continue;if(!ordDup({id:"",no:String(n)}))return n}   // v40: newest archived number first, current cycle only
 const S=ordCyMap();let mx=null;sord.forEach(o=>{const n=onNum(o.no);if(n!==null&&S.m[o.id]===S.cy&&(mx===null||n>mx))mx=n});return mx===null?nextOrdNo():(mx+1)%(ONMAX+1)}
async function freeAdd(n){n=onNum(n);if(n===null)return;const r=await rmw("ctr",{},c=>{const f=Array.isArray(c.free)?c.free:[];if(f.includes(n))return undefined;c.free=f.concat([n]);return c});if(r&&r.free)ordFree=r.free}
async function freeDrop(n){n=onNum(n);if(n===null||!ordFree.includes(n))return;const r=await rmw("ctr",{},c=>{const f=Array.isArray(c.free)?c.free:[];if(!f.includes(n))return undefined;c.free=f.filter(x=>x!==n);return c});if(r)ordFree=r.free||[]}
function ordAutoNo(o){if(!o||o.id||ordLockedOf(o))return;if(o.cat==="arch"){if(o.noAuto){o.no="";delete o.noAuto}return}if(!String(o.no||"").trim()){o.no=String(nextNo2());o.noAuto=true;saveDraft()}}
const _renderOrdForm30=renderOrdForm;renderOrdForm=function(){ordAutoNo(ordF);return _renderOrdForm30.apply(this,arguments)};
const _ordEdit30=ordEdit;ordEdit=function(el){_ordEdit30(el);if(ordF&&el.dataset&&el.dataset.of==="no")delete ordF.noAuto};
const _ordSave30=ordSave;ordSave=async function(){const o=ordF;if(o&&!o.id&&o.noAuto&&o.cat!=="arch"){await loadSord();if(ordDup(o))o.no=String(nextNo2())}
 const no=o&&o.no,isNew=o&&!o.id;await _ordSave30.apply(this,arguments);if(isNew&&o.id&&sord.some(x=>x.id===o.id))await freeDrop(no)};
const _ordMove30=ordMove;ordMove=async function(id,to){const cur=sord.find(x=>x.id===id),no=cur&&cur.no;await _ordMove30.apply(this,arguments);if(to==="arch"&&no!=null&&!sord.some(x=>x.id===id))await freeAdd(no)};
const _clSimAlert30=clSimAlert;clSimAlert=async function(){const o=ordF;if(o&&!o.id&&o.cHint&&!String(o.client||"").trim()){const k=x=>nameKey(x).replace(/\s+/g,""),h=k(o.cHint),m=clients.filter(c=>k(c.name)===h);
  if(m.length===1){o.client=m[0].name;o.cid=m[0].id;o.cLinked=m[0].name!==o.cHint?`${o.cHint} → ${m[0].name}`:"";o.cHint="";saveDraft();renderOrd();return}}return _clSimAlert30.apply(this,arguments)};

/* ===== v31: PDF export saves straight into the chosen PDF folder (no save dialog); file named after the document; short "saved" note ===== */
Object.assign(L.ar,{pdfSavedAt:p=>`✔ تم حفظ PDF في: ${p}`});
Object.assign(L.en,{pdfSavedAt:p=>`✔ PDF saved to: ${p}`});
{const wv=window.chrome&&window.chrome.webview;if(wv&&typeof wv.postMessage==="function"){const pm=wv.postMessage.bind(wv);
 const docName=kind=>{let n="";if(kind==="lbl"&&typeof lbl!=="undefined"&&lbl)n=lbl.title||"";if(!n){const e=document.querySelector("#printArea .ph .pc span");n=e?e.textContent:""}return String(n||"").replace(/[|\\/:*?"<>\r\n]+/g," ").replace(/\s+/g," ").trim().slice(0,70)};
 try{wv.postMessage=function(m){if(typeof m==="string"&&m.startsWith("pdf|")){const p=m.split("|");if(p.length===4)m=m+"|"+docName(p[2])}return pm(m)}}catch(e){}
 wv.addEventListener("message",e=>{const m=String(e.data||"");if(m.startsWith("pdfpath|"))setTimeout(()=>toast(t("pdfSavedAt")(m.slice(8))),60)})}}

/* ===== v32: statement review — totals as rows of the table ending with a clear "الباقي" row; manual "المترحل" (carried balance) box ===== */
Object.assign(L.ar,{stRem:"الباقي",stCarry:"المترحل (رصيد مُرحّل)",stTotAll:"إجمالي الحساب",stLineCarry:"المترحل"});
Object.assign(L.en,{stRem:"Remaining",stCarry:"Carried forward (balance)",stTotAll:"Account total",stLineCarry:"Carried forward"});
const _stTotals32=stTotals;stTotals=function(){const T=_stTotals32.apply(this,arguments),c=n0(rev&&rev.stmt&&rev.stmt.carry);T.carry=c;T.rem+=c;T.all=T.g+T.ex+T.old+c;return T};
const _stBoxHTML32=stBoxHTML;stBoxHTML=function(){const h=_stBoxHTML32.apply(this,arguments),T=stTotals(),c=rev.stmt.carry;
 return h.replace('<div class="stats st-sum">',`<div class="af2 stcar"><label class="lbl inl"><b>${t("stCarry")}</b><input type="text" inputmode="decimal" id="stCarry" value="${c===undefined||c===null||c===""?"":esc(String(c))}" placeholder="0"></label></div><div class="stats st-sum">`)
  .replace(/(<div class="st g"><b>)/,(T.carry?`<div class="st"><b>${fmt(T.carry)}</b><span>${t("stLineCarry")}</span></div>`:"")+`<div class="st"><b>${fmt(T.all)}</b><span>${t("stTotAll")}</span></div>$1`)};
document.addEventListener("input",e=>{const el=e.target;if(!el||el.id!=="stCarry"||!rev||!rev.stmt)return;rev.stmt.carry=el.value.trim()===""?"":n0(el.value);clearTimeout(stCarryT);
 stCarryT=setTimeout(()=>{const old=document.querySelector("#stBox .st-sum");if(!old)return;const tmp=document.createElement("div");tmp.innerHTML=stBoxHTML();const nw=tmp.querySelector(".st-sum");if(nw)old.replaceWith(nw)},300)});
let stCarryT;
const _docOf32=docOf;docOf=function(kind){const d=_docOf32.apply(this,arguments);if(kind!=="rev"||!rev||!rev.stmt||!d||!d.html)return d;const T=stTotals(),cur=esc(core.currency);
 const R=(lb,v,st)=>`<tr${st?` style="${st}"`:""}><td colspan="7">${lb}</td><td>${v}</td><td></td></tr>`;
 const rows=(T.ex?R(t("stExT"),fmt(T.ex)):"")+(T.old?R(t("stOld"),fmt(T.old)):"")+(T.carry?R(t("stLineCarry"),fmt(T.carry)):"")+R(`<b>${t("stTotAll")}</b>`,`<b>${fmt(T.all)}</b>`)+R(t("stPaidT"),fmt(T.paid))
  +R(`<b>${t("stRem")}</b>`,`<b>${fmt(T.rem)} ${cur}</b>`,"font-size:1.2em;font-weight:800;background:#f1e3bf;border-top:2px solid #333");
 let h=d.html;const k=h.lastIndexOf('<p class="pth">');if(k>=0){const e=h.indexOf("</p>",k);if(e>k)h=h.slice(0,k)+h.slice(e+4)}
 const f=h.indexOf("</tfoot>");h=f>=0?h.slice(0,f)+rows+h.slice(f):h+ptable(["",t("stAmt")],[],rows);return Object.assign({},d,{html:h})};
const _stPost32=stPost;stPost=async function(){const r=await _stPost32.apply(this,arguments);const S=rev&&rev.stmt;if(!S||!S.ref||!me)return r;const nm=String(($("#stCl")||{}).value||"").trim();
 const c=clients.find(x=>x.name.trim()===nm)||clients.find(x=>nameKey(x.name)===nameKey(nm));if(!c)return r;const ref=S.ref+":carry",amt=+n0(S.carry).toFixed(2);
 if(amt){if(await postClientLine(c.id,{ref,kind:"old",date:lymd(),amt,desc:`${t("stLineOld")} — ${t("stLineCarry")} — ${rev.name}`}))audit("statement carry",`${c.name}: ${fmt(amt)}`)}
 else await saveClientFile(c.id,d=>{const A=acctOf(d),v=A.invs.find(x=>x.status!=="closed"&&x.lines.some(l=>l.ref===ref));if(!v)return false;v.lines=v.lines.filter(l=>l.ref!==ref)});
 if(mode==="rev"){const b=$("#stBox");if(b)b.outerHTML=stBoxHTML()}return r};

/* ===== v33: file review — "+ إضافة صف" asks sizes / plain text; text rows = extra lines (item, qty, price, total, note) with delete; typing there keeps focus ===== */
Object.assign(L.ar,{stxPh:"البند (مثال: تركيب، نقل، إكسسوار…)"});Object.assign(L.en,{stxPh:"Item (e.g. fitting, delivery, accessory…)"});
function stEnsure(){if(!rev)return null;if(!rev.stmt)rev.stmt={pays:[],extras:[],rem:null,sum:null,unit:rev.unit||null};rev.stmt.extras=rev.stmt.extras||[];rev.stmt.pays=rev.stmt.pays||[];return rev.stmt}
function stSumSwap(){const old=document.querySelector("#stBox .st-sum");if(!old)return;const tmp=document.createElement("div");tmp.innerHTML=stBoxHTML();const nw=tmp.querySelector(".st-sum");if(nw)old.replaceWith(nw)}
const _stBoxHTML33=stBoxHTML;stBoxHTML=function(){let h=_stBoxHTML33.apply(this,arguments);
 h=h.replace(`<th>${t("stNote")}</th></tr></thead>`,`<th>${t("stNote")}</th><th class="no-print"></th></tr></thead>`).replace(/(data-stx="(\d+)" data-f="note" value="[^"]*"><\/td>)(<\/tr>)/g,(m,a,i,b)=>`${a}<td class="no-print"><button class="x" data-act="stxdel" data-i="${i}">✕</button></td>${b}`)
  .replace(/(data-stx="\d+" data-f="type" value="")/g,`$1 placeholder="${esc(t("stxPh"))}"`)
  .replace(/<tr(?: class="ob")?><td><input type="checkbox" data-stx="(\d+)"[\s\S]*?<\/tr>/g,(m,i)=>{const x=rev.stmt.extras[+i];return x&&x.del?"":m});return h};
window.addEventListener("input",e=>{const el=e.target;if(!el||!el.dataset||el.dataset.stx==null||!rev||!rev.stmt)return;e.stopPropagation();
 const x=rev.stmt.extras[+el.dataset.stx],f=el.dataset.f;if(!x||f==="inc")return;if(f==="type"||f==="note")x[f]=el.value;else{x[f]=n0(el.value);if(f!=="amt"){x.amt=+(n0(x.rate)*Math.max(1,n0(x.q))).toFixed(2);const a=el.closest("tr")&&el.closest("tr").querySelector('[data-f="amt"]');if(a)a.value=x.amt||""}}
 clearTimeout(stxT);stxT=setTimeout(stSumSwap,300)},true);
let stxT;
Object.assign(ACT,{revadd:async()=>{if(!rev)return;const k=await choose(t("addRowQ"),[t("rowDims"),t("rowTxt")]);if(k<0)return;
  if(k===0){rev.rows.push({type:"",l:"",w:"",q:1,extra:{},inc:true});renderRev();const r=document.querySelectorAll('#pageView [data-g="rev"][data-f="l"]');const i=r[r.length-1];if(i)i.focus();return}
  const S=stEnsure();S.extras.push({type:"",q:1,rate:"",amt:0,note:"",old:false,inc:true});renderRev();const ins=document.querySelectorAll('#stBox [data-stx][data-f="type"]'),i=ins[ins.length-1];if(i){i.scrollIntoView({block:"center"});i.focus()}},
 stxdel:d=>{const S=rev&&rev.stmt;if(!S||!S.extras[+d.i])return;const x=S.extras[+d.i];x.del=true;x.inc=false;x.amt=0;const b=$("#stBox");if(b)b.outerHTML=stBoxHTML()}});

/* ===== v34/v35: login — the last user name is remembered on this PC (the password is never saved) ===== */
Object.assign(L.ar,{remU:"تذكر اسم المستخدم (بدون كلمة المرور)"});Object.assign(L.en,{remU:"Remember user name (not the password)"});
const ruGet=()=>String(settings.ruser||""),ruSet=v=>{v=String(v||"");if(v===ruGet())return;settings.ruser=v;saveSettings()};   // per-PC settings file: kept when Setup updates the app
const _loadSettings34=loadSettings;loadSettings=async function(){const r=await _loadSettings34.apply(this,arguments);try{const tx=await store.get("settings");const o=tx?JSON.parse(tx):{};settings.ruser=typeof o.ruser==="string"?o.ruser:""}catch(e){}return r};
let ruDone=false;
function ruBox(){}   // v35: no checkbox — the last user name is always remembered
function ruFill(){const u=$("#lu"),v=ruGet();ruBox();if(me||!u||!v||u.value||ruDone)return;ruDone=true;u.value=v;setTimeout(()=>{const p=$("#lp");if(p&&!me)p.focus()},0)}
document.addEventListener("focusin",e=>{if(e.target&&e.target.id==="lu")ruFill()});
const _applyLang34=applyLang;applyLang=function(){const r=_applyLang34.apply(this,arguments);ruBox();if(!me)ruFill();return r};
const _submitLogin34=submitLogin;submitLogin=async function(){const u=String(($("#lu")||{}).value||"").trim();const r=await _submitLogin34.apply(this,arguments);if(me){ruSet(u);ruDone=false}return r};
const _logout34=logout;logout=async function(){ruDone=false;const r=await _logout34.apply(this,arguments);ruFill();return r};

/* ===== v36: cut from stock — remnants card: returned automatically on cutting (no ↩ per piece); one "cut & return" button while the result is only a preview; labels button there too ===== */
Object.assign(L.ar,{retAuto:"✓ تم إرجاعها للمخزن تلقائياً مع التقطيع:",retPend:"ستعود إلى المخزن تلقائيًا عند الضغط على «تقطيع وترحيل» (أو «احسب التقطيع» / «حفظ التفصيل»):",retGo:"✂ تقطيع وترحيل (خصم الألواح + إرجاع البقايا)"});
Object.assign(L.en,{retAuto:"✓ Returned to stock automatically with the cut:",retPend:"They return to stock automatically as soon as you press \"Cut & post\" (or Optimize / Save layout):",retGo:"✂ Cut & post (deduct sheets + return remnants)"});
const _renderOut36=renderOut;renderOut=function(){const r0=_renderOut36.apply(this,arguments);const r=st.res,out=$("#out");if(!r||!out||mode!=="c")return r0;
 const bs=[...out.querySelectorAll('[data-act="remret"]')];if(!bs.length)return r0;const card=bs[0].closest(".card");if(!card)return r0;
 const all=bs.every(b=>b.disabled),list=bs.map(b=>`<span>${esc(b.textContent.replace(/^[✓↩]\s*/,""))}</span>`).join("");
 card.innerHTML=`<h2>${t("retT")}</h2><p class="hint">${t(all?"retAuto":"retPend")}</p><div class="pl">${list}</div><div class="tb">${all?"":`<button class="big sm" data-act="cutsave">${t("retGo")}</button>`}<button class="ghost" data-act="lblopen">🏷 ${t("lblB")}</button></div>`;return r0};

/* ===== v37: default printers per PC (Storage page): labels → label printer, everything else → normal printer, no print dialog ===== */
Object.assign(L.ar,{prnT:"🖨 الطابعات (لهذا الجهاز)",prnHint:"اختر الطابعة مرة واحدة لتُرسل إليها الطباعة مباشرة دون شاشة اختيار. «اختيار عند الطباعة» = تُفتح شاشة ويندوز كما في السابق.",prnLbl:"طابعة الملصقات",prnDoc:"الطباعة العادية (فواتير، كشوف، تقطيع…)",prnNone:"لم يتم العثور على طابعات.",prnSaved:"تم حفظ الطابعة.",prnSent:p=>`تم الإرسال للطابعة: ${p}`,prnFail:"تعذرت الطباعة — تأكد من الطابعة.",prnRef:"↻ تحديث القائمة"});
Object.assign(L.en,{prnT:"🖨 Printers (this PC)",prnHint:"Pick each printer once and printing goes straight to it with no dialog. \"Choose when printing\" opens the Windows dialog as before.",prnLbl:"Label printer",prnDoc:"Normal printing (invoices, statements, cutting…)",prnNone:"No printers found.",prnSaved:"Printer saved.",prnSent:p=>`Sent to printer: ${p}`,prnFail:"Printing failed — check the printer.",prnRef:"↻ Refresh list"});
const _loadSettings37=loadSettings;loadSettings=async function(){const r=await _loadSettings37.apply(this,arguments);try{const tx=await store.get("settings");const o=tx?JSON.parse(tx):{};settings.docPrinter=typeof o.docPrinter==="string"?o.docPrinter:""}catch(e){}return r};
async function prnLoad(force){if(!HOST)return[];if(force||!prnList){try{prnList=JSON.parse(await store.get("printers")||"[]")}catch(e){prnList=[]}}return prnList||[]}
const prnSel=(id,cur,L2)=>`<select id="${id}"><option value="">${t("sysDlg")}</option>${L2.concat(cur&&!L2.includes(cur)?[cur]:[]).map(p=>`<option${p===cur?" selected":""}>${esc(p)}</option>`).join("")}</select>`;
const _renderStg37=renderStg;renderStg=async function(){const r=await _renderStg37.apply(this,arguments);if(mode!=="stg")return r;const v=$("#pageView");if(!v||$("#prnCard"))return r;
 const L2=await prnLoad();const first=v.querySelector(".card");if(!first||mode!=="stg")return r;
 first.insertAdjacentHTML("afterend",`<div class="card" id="prnCard"><div class="hh"><h2>${t("prnT")}</h2><div class="hb"><button class="ghost" data-act="prnref">${t("prnRef")}</button></div></div><p class="hint">${t("prnHint")}</p>${HOST?"":`<p class="alert orange">${t("desktopOnly")}</p>`}${HOST&&!L2.length?`<p class="hint">${t("prnNone")}</p>`:""}
  <div class="af2"><label class="lbl">🏷 ${t("prnLbl")}${prnSel("prn_lbl",settings.lblPrinter||"",L2)}</label><label class="lbl">📄 ${t("prnDoc")}${prnSel("prn_doc",settings.docPrinter||"",L2)}</label></div></div>`);return r};
document.addEventListener("change",e=>{const el=e.target;if(!el||(el.id!=="prn_lbl"&&el.id!=="prn_doc"))return;if(el.id==="prn_lbl")settings.lblPrinter=el.value;else settings.docPrinter=el.value;saveSettings();audit("printer set",`${el.id==="prn_lbl"?"labels":"documents"}: ${el.value||"dialog"}`);toast(t("prnSaved"))});
Object.assign(ACT,{prnref:async()=>{await prnLoad(true);const c=$("#prnCard");if(c)c.remove();renderStg()}});
// normal print → chosen printer (the print area is kept until the host answers)
{const wv=window.chrome&&window.chrome.webview;if(wv){let hold=false,holdT=0;const _wp=window.print.bind(window);
 new MutationObserver(()=>{if(hold&&!document.body.classList.contains("pa"))document.body.classList.add("pa")}).observe(document.body,{attributes:true,attributeFilter:["class"]});
 const release=()=>{hold=false;clearTimeout(holdT);document.body.classList.remove("pa")};
 window.print=function(){const p=settings&&settings.docPrinter;if(!p||document.body.classList.contains("lbp")||!document.body.classList.contains("pa"))return _wp();
  const css=($("#pgcss")||{}).textContent||"";hold=true;clearTimeout(holdT);holdT=setTimeout(release,60000);wv.postMessage(`dprint|${p.replace(/\|/g,"")}|${/landscape/.test(css)?"landscape":"portrait"}`);audit("print",p)};
 wv.addEventListener("message",e=>{const m=String(e.data||"");if(m==="dprint-ok"||m==="dprint-fail"){release();toast(m==="dprint-ok"?t("prnSent")(settings.docPrinter||""):t("prnFail"))}})}}

/* ===== v38: new piece label (design B): dark wave header with the logo, piece no. "order-piece", factory line, table (client, size, glass type, date, notes) ===== */
Object.assign(L.ar,{lbFac:"مصنع بيراميدز للزجاج والسيكوريت",lbNo:"رقم الأمر",lbCl:"العميل",lbSz:"المقاس",lbTy:"نوع الزجاج",lbDt:"التاريخ",lbNt:"ملاحظات"});
Object.assign(L.en,{lbFac:"Pyramids Glass & Securit Factory",lbNo:"Order no.",lbCl:"Client",lbSz:"Size",lbTy:"Glass type",lbDt:"Date",lbNt:"Notes"});
const lbDate=d=>{const m=String(d||"").match(/^(\d{4})-(\d{2})-(\d{2})/);return m?`${m[3]}-${m[2]}-${m[1]}`:String(d||"")};
const _ordLabels38=ordLabels;ordLabels=function(o){const r=_ordLabels38.apply(this,arguments);const notes=[];(o.items||[]).forEach(it=>{if(it.hole||it.txt)return;const q=Math.max(0,Math.floor(n0(it.q)));for(let i=0;i<q;i++)notes.push(String(it.note||"").trim())});
 r.list.forEach((x,i)=>{x.no=`${o.no}-${x.seq}`;x.client=o.client||"";x.date=lbDate(o.date);x.note=notes[i]||""});return r};
const _cutLabels38=cutLabels;cutLabels=function(){const r=_cutLabels38.apply(this,arguments);if(!r)return r;const today=lbDate(ymd());r.list.forEach(x=>{x.no=`${x.ord||r.pn||""}-${x.seq}`;x.client=jobName||"";x.date=today;x.note=""});return r};
labHTML=function(x){const W=n0(settings.lblW)||10,H=n0(settings.lblH)||10,h=Math.round(300*H/W),sc=(W*37.795/300).toFixed(4),cmp=h<240?(h<170?" cmp xs":" cmp"):"";
 const R=(k,v,cls)=>v?`<tr${cls?` class="${cls}"`:""}><td class="k">${t(k)}</td><td class="v">${v}</td></tr>`:"";
 return`<div class="lab v2" style="width:${W}cm;height:${H}cm"><div class="lbx${cmp}" style="height:${h}px;transform:scale(${sc})">
 <div class="lhd"><i class="llg"></i><div class="lnm"><b>${esc(core.company||"Mohdaly for Glass")}</b><span>مهدلي للزجاج والسيكوريت</span><span class="lfc">${esc(t("lbFac"))}</span></div></div>
 <table class="ltb">${R("lbNo",`<span class="ltr">${esc(D(x.no||x.seq))}</span>`,"lno2")}${R("lbCl",esc(x.client||""))}${R("lbSz",`<span class="ltr">${esc(String(x.l))} × ${esc(String(x.w))}</span>`,"lsz")}${R("lbTy",esc(x.type||""))}${R("lbDt",x.date?`<span class="ltr">${esc(D(x.date))}</span>`:"")}${R("lbNt",esc(x.note||""),"lnt")}</table>
 ${x.code?`<div class="lft">${bcSvg(x.code)}<div class="lcd">${x.code}</div></div>`:""}</div></div>`};

/* ===== v39: QR code per piece on the label (same code as the barcode); switch QR / barcode / both on the labels page ===== */
Object.assign(L.ar,{lbCode:"الكود:",lbCodeQ:"QR",lbCodeB:"باركود",lbCodeBoth:"كلاهما"});Object.assign(L.en,{lbCode:"Code:",lbCodeQ:"QR",lbCodeB:"Barcode",lbCodeBoth:"Both"});
const _loadSettings39=loadSettings;loadSettings=async function(){const r=await _loadSettings39.apply(this,arguments);try{const tx=await store.get("settings");const o=tx?JSON.parse(tx):{};settings.lblCode=["qr","bar","both"].includes(o.lblCode)?o.lblCode:"both"}catch(e){settings.lblCode="both"}return r};
const QRC=new Map();function qrSvg(code){code=String(code);if(QRC.has(code))return QRC.get(code);const v=qrSvg0(code);if(v){if(QRC.size>3000)QRC.clear();QRC.set(code,v)}return v}
function qrSvg0(code){try{if(typeof qrcode!=="function")return"";const q=qrcode(0,"M");q.addData(String(code),/^\d+$/.test(code)?"Numeric":"Byte");q.make();const n=q.getModuleCount(),z=2;let d="";
 for(let r=0;r<n;r++){let c=0;while(c<n){if(!q.isDark(r,c)){c++;continue}let e=c;while(e<n&&q.isDark(r,e))e++;d+=`M${c+z} ${r+z}h${e-c}v1h-${e-c}z`;c=e}}   // runs merged: ~3x smaller
 return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n+2*z} ${n+2*z}" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fff"/><path d="${d}" fill="#000"/></svg>`}catch(e){return""}}
const _labHTML39=labHTML;labHTML=function(x){const m=settings.lblCode||"both",h=_labHTML39.apply(this,arguments);if(!x.code||m==="bar")return h;const qs=qrSvg(x.code);if(!qs)return h;
 let o=h.replace(/(<table class="ltb">[\s\S]*?<\/table>)/,`<div class="lbd">$1<div class="lqr">${qs}<div class="lcd">${x.code}</div></div></div>`);
 if(m==="qr")o=o.replace(/<div class="lft">[\s\S]*?<\/div><\/div><\/div><\/div>$/,"</div></div>");else o=o.replace(/(<div class="lft">[\s\S]*?)<div class="lcd">[^<]*<\/div>/,"$1");return o};
const _renderLbl39=renderLbl;renderLbl=function(){const r=_renderLbl39.apply(this,arguments);const tb=document.querySelector("#pageView .card .tb");if(!tb||document.querySelector(".lbcode"))return r;const m=settings.lblCode||"both";
 tb.insertAdjacentHTML("beforeend",`<span class="lbcode"><span class="lbl inl">${t("lbCode")}</span>${[["qr","lbCodeQ"],["bar","lbCodeB"],["both","lbCodeBoth"]].map(([k,l])=>`<button class="chp${m===k?" on":""}" data-act="lbcode" data-v="${k}">${t(l)}</button>`).join("")}</span>`);return r};
Object.assign(ACT,{lbcode:d=>{settings.lblCode=d.v;saveSettings();renderLbl()}});

/* ===== v41: new other-clients group "عملاء صابر" (sb) — same behaviour as the other groups ===== */
Object.assign(L.ar,{og_sb:"عملاء صابر"});Object.assign(L.en,{og_sb:"Saber clients"});
if(!OTHG.includes("sb"))OTHG.splice(OTHG.indexOf("ot"),0,"sb");

/* ===== v42: reopen on the last page (per user, this PC); restart / force-restart (also in the title-bar menu, works when the page is frozen) ===== */
Object.assign(L.ar,{rsT:"🔄 إعادة تشغيل البرنامج",rsHint:"إذا توقف البرنامج أو أصبح بطيئًا: «إعادة تشغيل» يحفظ العمل المفتوح أولًا ثم يغلق البرنامج ويفتحه. «إغلاق بقوة» يغلقه فورًا ثم يفتحه (قد تضيع آخر ثانية من كتابة لم تُحفظ). وإذا لم تستجب الصفحة نفسها: انقر بزر الفأرة الأيمن على شريط العنوان في الأعلى (أو Alt+Space) واختر «إعادة تشغيل البرنامج» أو «إغلاق بقوة وإعادة التشغيل».",rsB:"🔄 إعادة تشغيل (بعد الحفظ)",rsF:"⚠ إغلاق بقوة وإعادة تشغيل",rsFQ:"إغلاق البرنامج فورًا وإعادة تشغيله؟ قد تضيع أي بيانات لم تُحفظ بعد.",rsGo:"جاري إعادة التشغيل…"});
Object.assign(L.en,{rsT:"🔄 Restart the app",rsHint:"If the app hangs or gets slow: \"Restart\" saves open work first, then closes and reopens. \"Force\" closes at once and reopens (the last second of unsaved typing may be lost). If the page itself is frozen: right-click the title bar (or Alt+Space) and choose the restart items there.",rsB:"🔄 Restart (save first)",rsF:"⚠ Force close and restart",rsFQ:"Close the app now and restart it? Typing that is not saved yet may be lost.",rsGo:"Restarting…"});
const _loadSettings42=loadSettings;loadSettings=async function(){const r=await _loadSettings42.apply(this,arguments);try{const tx=await store.get("settings");const o=tx?JSON.parse(tx):{};settings.lastPage=o.lastPage&&typeof o.lastPage==="object"?o.lastPage:{}}catch(e){settings.lastPage={}}return r};
let lpT=0,lpReady=false;
function lpSave(){if(!me||!lpReady)return;clearTimeout(lpT);lpT=setTimeout(()=>{if(!me)return;settings.lastPage=settings.lastPage||{};const nv={m:mode,os:typeof ordSub!=="undefined"?ordSub:"",ct:cl.tab||"shop",cg:cl.grp||"",cc:cl.cur||""},ov=settings.lastPage[me.username];if(ov&&JSON.stringify(ov)===JSON.stringify(nv))return;settings.lastPage[me.username]=nv;saveSettings()},400)}
const _setMode42=setMode;setMode=function(m){const r=_setMode42.apply(this,arguments);lpSave();return r};
const _renderCl42=renderCl;renderCl=function(){const r=_renderCl42.apply(this,arguments);lpSave();return r};
const _renderOrd42=renderOrd;renderOrd=function(){const r=_renderOrd42.apply(this,arguments);lpSave();return r};
const _startSession42=startSession;startSession=async function(){lpReady=false;const r=await _startSession42.apply(this,arguments);
 try{const L2=me&&settings.lastPage&&settings.lastPage[me.username];if(L2&&L2.m&&L2.m!==mode&&!["lbl","rev","ntf"].includes(L2.m)&&allowed(L2.m)){
  if(L2.m==="ord"&&["new","list","pr"].includes(L2.os))ordSub=L2.os;
  if(L2.m==="cl"){cl.tab=["shop","oth","arch"].includes(L2.ct)?L2.ct:"shop";if(L2.cg)cl.grp=L2.cg}
  go(L2.m);if(L2.m==="cl"&&cl.tab==="shop"&&L2.cc&&clients.some(c=>c.id===L2.cc))clSelect(L2.cc)}}catch(e){}
 lpReady=true;return r};
const _renderStg42=renderStg;renderStg=async function(){const r=await _renderStg42.apply(this,arguments);if(mode!=="stg")return r;const v=$("#pageView");if(!v||$("#rsCard"))return r;
 v.insertAdjacentHTML("beforeend",`<div class="card" id="rsCard"><h2>${t("rsT")}</h2><p class="hint">${t("rsHint")}</p>${HOST?"":`<p class="alert orange">${t("desktopOnly")}</p>`}<div class="tb"><button class="big sm" data-act="rsgo">${t("rsB")}</button><button class="ghost danger2" data-act="rsforce">${t("rsF")}</button></div></div>`);return r};
Object.assign(ACT,{rsgo:async()=>{const wv=window.chrome&&window.chrome.webview;if(!wv){toast(t("desktopOnly"));return}toast(t("rsGo"));audit("app restart","");lpSave();try{if(window.flushAll)await window.flushAll()}catch(e){}wv.postMessage("restart")},
 rsforce:async()=>{const wv=window.chrome&&window.chrome.webview;if(!wv){toast(t("desktopOnly"));return}if(!(await askConfirm(t("rsFQ"),t("rsF"))))return;audit("app force restart","");wv.postMessage("restart-force")}});

/* ===== v43: sketch reader — hinge circle + offset glued to a size by OCR ("O270" = ○ 2 | 70) is split; centred numbers near the top/bottom edge of short panels are widths ===== */
function hingeSplit(words){return(words||[]).flatMap(w=>{const s=ND(String(w.s||"")).trim(),m=s.match(/^[OoQ°○◯]\s*\d\s*(\d{2,3}(?:[.,]\d+)?)$/);if(!m)return[w];
 const keep=m[1],f=keep.length/s.length,nw=Math.max(4,w.w*f);return[{...w,s:keep,x:w.x+w.w-nw,w:nw}]})}
const _sbsPage43=sbsPage;sbsPage=function(pid,c,words){return _sbsPage43.call(this,pid,c,hingeSplit(words))};
const _cleanClient43=cleanClient;cleanClient=function(x){const r=_cleanClient43.apply(this,arguments);return String(r||"").split(/\s+/).filter(w=>w&&!(w.length===1&&/[؀-ۿ]/.test(w))).join(" ")};   // a lone Arabic letter from OCR ("رمضان ا الفيومي") is dropped
const _readPieces43=readPieces;readPieces=function(cv,S,rects,words){return _readPieces43.call(this,cv,S,rects,hingeSplit(words))};

/* ===== v44: labels in quick cut save the layout first; linear metre = perimeter; cut input checks; daily banner at the bottom; m² after the number ===== */
Object.assign(L.ar,{uM:"م طولي (محيط)",cutQBig:(n,q)=>`القطعة ${n}: العدد ${q} أكبر من 2000 — احتُسب 2000 فقط. قسّمها على أكثر من صف.`,cutBad:n=>`القطعة ${n}: مقاس غير صحيح (لازم رقم أكبر من 1 سم).`,cutSheet0:n=>`اللوح ${n}: العدد 0 — لا توجد ألواح بهذا المقاس. اتركه فارغًا إذا كان العدد مفتوحًا.`,sheetBad:n=>`اللوح ${n}: مقاس غير صحيح.`});
Object.assign(L.en,{uM:"Linear m (perimeter)",cutQBig:(n,q)=>`Piece ${n}: quantity ${q} is over 2000 — only 2000 were counted. Split it over more rows.`,cutBad:n=>`Piece ${n}: invalid size (must be more than 1 cm).`,cutSheet0:n=>`Sheet ${n}: quantity 0 — no sheets of this size. Leave it empty for unlimited.`,sheetBad:n=>`Sheet ${n}: invalid size.`});
// 1) labels: an auto-calculated (preview) layout has no plan number yet — save it first, then open the labels
{const _lo=ACT.lblopen;ACT.lblopen=async function(d,b){const s0=cutLabels();if((!s0||!s0.pn)&&st.res&&(mode==="q"||mode==="c")){if(mode==="c")saveLayout();else if(!hist.some(e=>e.res===st.res))addHist();for(let i=0;i<40&&!(st.res&&st.res.oid);i++)await new Promise(r=>setTimeout(r,100))}return _lo.call(this,d,b)}}
// 2) order rows in "م طولي": (length × 2 + width × 2) per piece × quantity
const _itemCalc44=itemCalc;itemCalc=function(it,o){const k=_itemCalc44.apply(this,arguments);if(!it||it.txt||it.hole||it.unit!=="m")return k;const l=n0(it.l),w=n0(it.w),q=Math.max(0,Math.floor(n0(it.q)));if(!(l>0&&w>0)||!k.meas)return k;
 const meas=2*(l+w)/100*q,f=meas/k.meas;return Object.assign({},k,{meas,amt:k.amt*f,ex:k.ex*f})};
// 3) cutting input checks on an explicit run (not while typing)
const _optimize44=optimize;optimize=function(kind){if(kind!=="auto"){const msg=[];(st.panels||[]).forEach((p,i)=>{const w=String(p.w).trim(),h=String(p.h).trim();if(!w&&!h)return;const a=n0(p.w),b2=n0(p.h);if(!(a>=1&&b2>=1))msg.push(t("cutBad")(D(i+1)));else if(Math.floor(n0(p.q))>2000)msg.push(t("cutQBig")(D(i+1),D(Math.floor(n0(p.q)))))});
 if(mode==="q")(st.sheets||[]).forEach((p,i)=>{const w=String(p.w).trim(),h=String(p.h).trim();if(!w&&!h)return;if(!(n0(p.w)>=1&&n0(p.h)>=1))msg.push(t("sheetBad")(D(i+1)));else if(String(p.q).trim()!==""&&n0(p.q)<=0)msg.push(t("cutSheet0")(D(i+1)))});
 if(msg.length)toast(msg.slice(0,3).join(" · "))}return _optimize44.apply(this,arguments)};
// 4) m² written after the number in the result lines
const _renderOut44=renderOut;renderOut=function(){const r=_renderOut44.apply(this,arguments);document.querySelectorAll("#out p.hint").forEach(p=>{if(p.dataset.m2fix||!/m²|م²/.test(p.innerHTML))return;p.innerHTML=p.innerHTML.replace(/([\d٠-٩][\d٠-٩.,]*)\s*(m²|م²)/g,'<bdi dir="ltr">$1 $2</bdi>');p.dataset.m2fix=1});return r};

/* ===== v45: counters — the cutting-plan counter no longer wipes the order serial / archived numbers; the serial never goes below the highest one used; a saved layout keeps its plan number ===== */
nextSn=async function(){if(!sord||!sord.length)try{await loadSord()}catch(e){}const mx=(sord||[]).reduce((a,o)=>Math.max(a,n0(o.sn)),0);let out=0;
 const r=await rmw("ctr",{},c=>{const n=Math.max(n0(c.sorder),mx)+1;c.sorder=n;out=n;return c});return r&&out?out:Date.now()%1e6};
const _addHist45=addHist;addHist=function(){const r=st.res,prev=r&&r.oid;const out=_addHist45.apply(this,arguments);
 if(r&&prev&&!r.oid){r.oid=prev;const e=hist.find(x=>x.res===r)||hist[hist.length-1];if(e&&!e.oid)e.oid=prev;saveHist();renderOut()}
 else if(r&&!r.oid){setTimeout(()=>{if(st.res!==r||r.oid)return;const e=hist.find(x=>x.res===r);if(e&&e.oid){r.oid=e.oid;renderOut();return}nextOrder().then(id=>{if(r.oid)return;r.oid=id;if(e){e.oid=id;saveHist()}renderOut()})},50)}
 return out};

/* ===== v47: sketch reader (20-sheet test) — banner / gap boxes are not pieces; "عدد N" next to a panel (outside it) is its quantity; a second OCR pass on the red ink finds red sizes the first pass missed ===== */
// boxes that are not glass: a banner across the page, and the box formed between two panels by a connecting line
const _readPieces47=readPieces;readPieces=function(cv,S,rects,words){const W=cv.width,tol=Math.max(6,W*.006);
 let R=(rects||[]).filter(r=>(r.x1-r.x0)<W*.85);
 R=R.filter(r=>{const h=r.y1-r.y0,w=r.x1-r.x0;const L=R.find(o=>o!==r&&Math.abs(o.x1-r.x0)<tol&&o.y0<=r.y0+tol&&o.y1>=r.y1-tol&&(o.y1-o.y0)>h*1.25),Rr=R.find(o=>o!==r&&Math.abs(o.x0-r.x1)<tol&&o.y0<=r.y0+tol&&o.y1>=r.y1-tol&&(o.y1-o.y0)>h*1.25);
  const T=R.find(o=>o!==r&&Math.abs(o.y1-r.y0)<tol&&o.x0<=r.x0+tol&&o.x1>=r.x1-tol&&(o.x1-o.x0)>w*1.25),B=R.find(o=>o!==r&&Math.abs(o.y0-r.y1)<tol&&o.x0<=r.x0+tol&&o.x1>=r.x1-tol&&(o.x1-o.x0)>w*1.25);return!((L&&Rr)||(T&&B))});
 return _readPieces47.call(this,cv,S,R,words)};
// "عدد 2" written beside / under / above a panel (often with an arrow) belongs to the nearest panel
const _pieceQty47=pieceQty;pieceQty=function(outer,words,nums,isIn){const Q=_pieceQty47.apply(this,arguments);if(!Q||!Q.qty)return Q;
 const top=Math.min(...outer.map(r=>r.y0)),qw=words.map((w,i)=>({i,s:norm(String(w.s)).replace(/\s+/g,""),raw:String(w.s),cx:w.x+w.w/2,cy:w.y+w.h/2,h:Math.max(4,w.h),y:w.y}));
 qw.filter(a=>/عدد/.test(a.s)&&!/القط/.test(a.s)&&!outer.some(r=>isIn(a,r))&&a.cy>top-a.h*6&&!qw.some(b=>/القط/.test(b.s)&&Math.abs(b.cy-a.cy)<a.h&&Math.abs(b.cx-a.cx)<a.h*6)).forEach(a=>{
  let v=null,ui=null;const inl=ND(a.raw).match(/\d+/);if(inl){v=parseInt(inl[0]);ui=a.i}else{const n=nums.filter(t=>!Q.used.has(t.i)&&Number.isInteger(t.v)&&t.v>=1&&t.v<=500&&Math.abs(t.cy-a.cy)<Math.max(t.h,a.h)*.8&&Math.abs(t.cx-a.cx)<a.h*5).sort((p,q)=>Math.abs(p.cx-a.cx)-Math.abs(q.cx-a.cx))[0];if(n){v=n.v;ui=n.i}}
  if(!v)return;const d=r=>{const dx=Math.max(r.x0-a.cx,0,a.cx-r.x1),dy=Math.max(r.y0-a.cy,0,a.cy-r.y1);return Math.hypot(dx,dy)};const k=outer.map((r,ri)=>[ri,d(r)]).sort((p,q)=>p[1]-q[1])[0];
  if(k&&(Q.qty[k[0]]||0)<=1&&k[1]<a.h*8){Q.qty[k[0]]=v;Q.used.add(ui);nums.filter(t=>t.i===ui).forEach(t=>Q.used.add(t.i))}});return Q};
// second OCR pass on the red ink only: sizes on these sheets are red, and the first pass sometimes misses some of them
function redCanvas(c){const g=c.getContext("2d"),W=c.width,H=c.height,im=g.getImageData(0,0,W,H),d=im.data;let n=0;
 for(let i=0;i<d.length;i+=4){const r=d[i],gg=d[i+1],b=d[i+2],red=r>140&&r-gg>70&&r-b>70;if(red)n++;d[i]=d[i+1]=d[i+2]=red?0:255;d[i+3]=255}
 if(n<W*H*.0004)return null;const o=document.createElement("canvas");o.width=W;o.height=H;o.getContext("2d").putImageData(im,0,0);return o}
const _ocrOff47=ocrOff;ocrOff=async function(c){const r=await _ocrOff47.apply(this,arguments);if(!r||r.fail||!Array.isArray(r.words)||!c||!c.getContext)return r;
 let rc=null;try{rc=redCanvas(c)}catch(e){}if(!rc)return r;const r2=await _ocrOff47.call(this,rc);if(!r2||r2.fail||!Array.isArray(r2.words))return r;
 const ov=(a,b)=>{const ix=Math.max(0,Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x)),iy=Math.max(0,Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y));return ix*iy>Math.min(a.w*a.h,b.w*b.h)*.3};
 // a red number wins over an overlapping first-pass word without digits (e.g. red "20" read as "به"); red words are added where nothing was read
 let add=0;const isNum=x=>/\d/.test(ND(String(x.s)));r2.words.forEach(w=>{if(!(isNum(w)||/[\u0600-\u06FF]{3,}/.test(w.s)))return;const hit=r.words.filter(x=>ov(x,w));
  if(!hit.length){r.words.push(w);add++}else if(isNum(w)){r.words=r.words.filter(x=>!hit.includes(x));r.words.push(w);add++}});r.redAdd=add;return r};

/* ===== v48: sketch reader (41-sheet test) — a panel split by a connector line is one panel; a size between two panels goes to the one that has none ===== */
const _readPieces48=readPieces;readPieces=function(cv,S,rects,words){const W=cv.width,tol=Math.max(6,W*.006);
 // "15 مم" / "15مم" / "تخريم 15مم" are millimetres (holes, thickness) — never a glass size in cm
 {const ws=(words||[]).map(w=>({w,s:ND(String(w.s)).replace(/\s+/g,""),cy:w.y+w.h/2,h:Math.max(4,w.h)}));
  words=(words||[]).filter((w,i)=>{const x=ws[i];if(tokNum(String(w.s))===null)return true;if(/مم|ملم|mm/i.test(x.s))return false;
   return !ws.some(o=>o!==x&&/^(مم|ملم|mm)/i.test(o.s)&&Math.abs(o.cy-x.cy)<x.h*.6&&(Math.abs(o.w.x+o.w.w-w.x)<x.h*1.2||Math.abs(w.x+w.w-o.w.x)<x.h*1.2))})}
 const nums=(words||[]).map(w=>({v:tokNum(String(w.s)),w,cx:w.x+w.w/2,cy:w.y+w.h/2})).filter(t=>t.v!==null&&t.v>=5);
 const redIn=r=>nums.some(t=>t.cx>r.x0&&t.cx<r.x1&&t.cy>r.y0&&t.cy<r.y1&&redFrac(cv,t.w)>.3);
 let R=(rects||[]).map(r=>({...r})),changed=true;
 while(changed){changed=false;for(let i=0;i<R.length&&!changed;i++)for(let j=0;j<R.length&&!changed;j++){if(i===j)continue;const a=R[i],b=R[j];
  if(Math.abs(a.x0-b.x0)<tol&&Math.abs(a.x1-b.x1)<tol&&Math.abs(a.y1-b.y0)<4&&(!redIn(a)||!redIn(b))){R[i]={x0:Math.min(a.x0,b.x0),x1:Math.max(a.x1,b.x1),y0:a.y0,y1:b.y1};R.splice(j,1);changed=true}}}
 const out=_readPieces48.call(this,cv,S,R,words);
 // a red size written between two panels can land on the neighbour that already has one: give it to the panel left with black numbers only
 const isRed=t=>t&&(t.red>.3);
 ["l","w"].forEach(ax=>{const C=ax==="l"?"cl":"cw",T=ax==="l"?"lt":"wt";
  out.forEach(p=>{if(!p.box||p.win||(p[C]||[]).some(isRed))return;
   for(const q of out){if(q===p||!q.box||q.win)continue;const rs=(q[C]||[]).filter(isRed);if(rs.length<2)continue;
    const between=rs.filter(t=>{const bx=p.box,qb=q.box;return ax==="l"?(t.cy>Math.max(bx.y0,qb.y0)&&t.cy<Math.min(bx.y1,qb.y1)&&((t.cx>qb.x1&&t.cx<bx.x0)||(t.cx<qb.x0&&t.cx>bx.x1))):(t.cx>Math.max(bx.x0,qb.x0)&&t.cx<Math.min(bx.x1,qb.x1)&&((t.cy>qb.y1&&t.cy<bx.y0)||(t.cy<qb.y0&&t.cy>bx.y1)))});
    if(!between.length)continue;const t=between[0];q[C]=q[C].filter(x=>x!==t);p[C]=(p[C]||[]).concat([t]);
    const fix=o=>{o[ax]=pickSize(o[C]);o[T]=pickTok(o[C])};fix(p);fix(q);p.est=false;break}})});
 return out};

/* ===== v49: reading corrections are kept automatically (on by default): page image + what the reader read + what you corrected, saved before the form clears ===== */
Object.assign(L.ar,{rgT:"حفظ تصحيحات قراءة الصور (مُفعّل تلقائياً)",rgHint:"يُحفظ تلقائيًا أي تصحيح في صف مقروء من صورة (عرض / طول / عدد / قطعة ناقصة): صورة الصفحة وما قرأه البرنامج والتصحيح، في مجلد النسخ ← «أمثلة القراءة» على هذا الجهاز فقط (لا يُرفع إلى أي مكان)، ويُستخدم لإصلاح الأخطاء المتكررة."});
Object.assign(L.en,{rgT:"Keep reading corrections (on by default)",rgHint:"Every correction of a row read from an image (width / length / qty / missed piece) is saved automatically: the page image, what the reader read and the correction, in the backups folder → \"Reading examples\" on this PC only (never uploaded). Used to fix repeating reading errors."});
const _loadSettings49=loadSettings;loadSettings=async function(){const r=await _loadSettings49.apply(this,arguments);try{const tx=await store.get("settings");const o=tx?JSON.parse(tx):{};settings.rgCap=o.rgCap===false?false:true}catch(e){settings.rgCap=true}return r};
// remember what the reader produced, before any correction
const _batchUpload49=batchUpload;batchUpload=async function(){const r=await _batchUpload49.apply(this,arguments);if(ordF)(ordF.items||[]).forEach(it=>{if(it.src&&it.r0==null)it.r0={l:n0(it.l),w:n0(it.w),q:n0(it.q)||1,win:!!it.win,est:!!it.est,flag:!!it.flag}});return r};
function dataBlob(u){const m=/^data:([^;,]+)?(;base64)?,(.*)$/s.exec(String(u||""));if(!m)return null;const raw=m[2]?atob(m[3]):decodeURIComponent(m[3]),b=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)b[i]=raw.charCodeAt(i);return new Blob([b],{type:m[1]||"application/octet-stream"})}
rgSave=async function(pid){delete rgT[pid];const o=ordF;if(!o||!HOST)return;const k=(o.pg||[]).findIndex(p=>p.id===pid),img=k>=0&&o.full&&o.full[k];if(!img)return;
 const its=o.items.filter(it=>it.src===pid&&(n0(it.l)>0||n0(it.w)>0));
 const rows=its.map(it=>({l:n0(it.l),w:n0(it.w),q:n0(it.q)||1,win:!!it.win,fixed:!!it.fixed,added:!it.r0,read:it.r0||null}));
 const st0=new Date(),dir=`${t("rgDir")}/${st0.getFullYear()}${pad(st0.getMonth()+1,2)}${pad(st0.getDate(),2)}-${pad(st0.getHours(),2)}${pad(st0.getMinutes(),2)}${pad(st0.getSeconds(),2)}-${pid}`;
 const removed=(o.rgGone||[]).filter(x=>x.src===pid);
 const meta={file:(o.pg[k]||{}).name||"",saved:st0.toISOString(),by:me&&me.username,client:o.client||o.cHint||"",gtype:o.gtype||"",expected:rows.map(({l,w,q,win})=>({l,w,q,win})),rows,removedRows:removed.map(x=>x.r0),words:((o.pgTok||{})[pid]||[]).map(a=>({x:a[0],y:a[1],w:a[2],h:a[3],v:a[4]}))};
 const blob=dataBlob(img)||await (await fetch(img)).blob(),js=new Blob([JSON.stringify(meta,null,1)],{type:"application/json"});   // the app's CSP blocks fetch(data:) — decode it here
 const q=(f,b)=>hostPost(`file-save?k=bk&r=${encodeURIComponent(core.backupDir||"")}&d=${encodeURIComponent(dir)}&f=${encodeURIComponent(f)}`,b);
 const a=await q("page.jpg",blob),b2=await q("expected.json",js);if(a&&a.ok&&b2&&b2.ok){audit("reading example",`${meta.file} (${rows.filter(r=>r.fixed||r.added).length} corrected)`)}};
// a removed row that came from a sheet is a correction too
const _ACToirow49=ACT.oirow;ACT.oirow=function(d){const it=ordF&&ordF.items[+d.i];if(it&&it.src&&it.r0){(ordF.rgGone=ordF.rgGone||[]).push({src:it.src,r0:it.r0});it.fixed=true;rgQueue(it.src)}return _ACToirow49.apply(this,arguments)};
const _ACTsbsadd49=ACT.sbsadd;ACT.sbsadd=function(){const r=_ACTsbsadd49.apply(this,arguments);if(ordF&&sbsPid)rgQueue(sbsPid);return r};
// write pending examples before "حفظ وترحيل" clears the form
const _ordSave49=ordSave;ordSave=async function(){const ks=Object.keys(rgT);if(ks.length&&ordF){for(const pid of ks){clearTimeout(rgT[pid]);delete rgT[pid];try{await rgSave(pid)}catch(e){}}}return _ordSave49.apply(this,arguments)};

/* ===== v50: factory account as a running ledger — carried amount is the first row, payments are dated rows inside the table, running balance ===== */
Object.assign(L.ar,{lgPaid:"المدفوع",lgBal:"الرصيد",lgPay:"💵 دفعة للمصنع"});
Object.assign(L.en,{lgPaid:"Paid",lgBal:"Balance",lgPay:"💵 Payment to factory"});
function facLedger(){const ym=facF.ym||lym(),M=facMonth(ym),rows=facFiltered(),groups=facGroups(rows);
 const pays=(facpay||[]).filter(p=>ymOf(p.date)===ym&&dayOk("fac",p.date)).slice().sort((a,b)=>String(a.date).localeCompare(String(b.date))||String(a.ts||"").localeCompare(String(b.ts||"")));
 const ev=[];groups.forEach(g=>ev.push({k:"g",date:g.rows[0].date,g}));pays.forEach(p=>ev.push({k:"p",date:p.date,p}));
 ev.sort((a,b)=>String(a.date).localeCompare(String(b.date))||(a.k==="g"?0:1)-(b.k==="g"?0:1));return{ym,M,rows,ev,pays}}
// print / PDF
facDoc=function(){const{ym,M,rows,ev,pays}=facLedger(),C=t("facCol"),cur=esc(core.currency),gl=rows.filter(r=>r.kind==="glass");
 const f=[ymLbl(ym)+(YD.fac?" — "+D(YD.fac):""),facF.n&&`${t("fFilterN")}: ${facF.n}`,facF.t&&`${t("type")}: ${facF.t}`,facF.ag&&t("agra")].filter(Boolean).join(" · ");
 let bal=n0(M.carry);const R2=[["","<b>"+t("carryIn")+"</b>","","","","","","","<b>"+fmt(bal)+"</b>",""]];
 ev.forEach(e=>{if(e.k==="p"){bal-=n0(e.p.amt);R2.push([D(e.p.date),"<b>"+t("lgPay")+"</b>","","","","","","<b>"+fmt(e.p.amt)+"</b>",fmt(bal),esc(e.p.note||"")]);return}
  e.g.rows.forEach((r,i)=>{bal+=facTot(r);R2.push([i?"":D(r.date),i?"":esc(r.name),(i?"↳ ":"")+esc(facTypeName(r)||"—")+(r.agra?` (${t("agra")})`:""),r.kind==="adj"?"":D(facPcs(r)),r.kind==="wjo"||r.kind==="adj"?"—":fmt(facM(r)),r.kind==="adj"?"":fmt(facMp(r)),fmt(facTot(r)),"",fmt(bal),esc(r.note||"")])})});
 const paid=pays.reduce((a,p)=>a+n0(p.amt),0);
 return{title:`${t("facAcc")} — ${f}`,html:ptable([C.d,C.n,C.t,C.p,C.m,C.mp,C.tot,t("lgPaid"),t("lgBal"),t("fNote")],R2,
  `<tr><td colspan="3">${t("total")} (${t("sGlass")})</td><td>${D(gl.reduce((a,r)=>a+facPcs(r),0))}</td><td>${fmt(gl.reduce((a,r)=>a+facM(r),0))}</td><td></td><td>${fmt(rows.reduce((a,r)=>a+facTot(r),0))} ${cur}</td><td>${fmt(paid)}</td><td></td><td></td></tr>
   <tr><td colspan="8">${t("kRem")}</td><td>${fmt(bal)} ${cur}</td><td></td></tr>`)}};
// screen: the carried amount opens the table, payments sit between the rows by date (read-only; not in edit mode, where the rows are edited)
const _drawFac50=drawFac;drawFac=function(){const r0=_drawFac50.apply(this,arguments);try{if(facSub!=="acc"||facF.edit)return r0;const tb=document.querySelector("#pageView table.fstm tbody"),th=[...document.querySelectorAll("#pageView table.fstm thead th")];if(!tb||!th.length||tb.querySelector(".lgr"))return r0;
 const{M,ev}=facLedger(),n=th.length,ti=Math.max(0,th.findIndex(x=>x.textContent.trim()===t("facCol").tot)),C=a=>{const c=Array(n).fill("<td></td>");Object.entries(a).forEach(([k,v])=>c[k]=v);return c.join("")};
 const empty=tb.querySelector("td.empty");if(empty&&ev.length)empty.closest("tr").remove();
 tb.insertAdjacentHTML("afterbegin",`<tr class="lgr ob">${C({1:`<td><b>${t("carryIn")}</b></td>`,[ti]:`<td class="a"><b>${fmt(M.carry)}</b></td>`})}</tr>`);
 const parr=[...tb.querySelectorAll("tr.parr")];let gi=0;
 ev.forEach(e=>{if(e.k==="g"){gi++;return}const html=`<tr class="lgr payr">${C({0:`<td>${D(e.p.date)}</td>`,1:`<td><b>${t("lgPay")}</b>${e.p.note?` <small>${esc(e.p.note)}</small>`:""}</td>`,[ti]:`<td class="a"><bdi dir="ltr">−${fmt(e.p.amt)}</bdi></td>`})}</tr>`;
  const before=parr[gi];if(before)before.insertAdjacentHTML("beforebegin",html);else tb.insertAdjacentHTML("beforeend",html)})}catch(e){}return r0};

/* ===== v51: sketch reader (20 resent sheets) — red pass keeps a longer first read, red «عدد N» wins, a red width beats a black arrow label, "تخريم وسكرتة" = أجرة ===== */
// red second pass: tag red words; a red number no longer replaces a first-pass number that has more digits (red "246" + "5" over "246.5")
ocrOff=async function(c){const r=await _ocrOff47.apply(this,arguments);if(!r||r.fail||!Array.isArray(r.words)||!c||!c.getContext)return r;
 let rc=null;try{rc=redCanvas(c)}catch(e){}if(!rc)return r;const r2=await _ocrOff47.call(this,rc);if(!r2||r2.fail||!Array.isArray(r2.words))return r;
 const ov=(a,b)=>{const ix=Math.max(0,Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x)),iy=Math.max(0,Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y));return ix*iy>Math.min(a.w*a.h,b.w*b.h)*.3};
 const isNum=x=>/\d/.test(ND(String(x.s))),dg=x=>ND(String(x.s)).replace(/\D/g,"").length;let add=0;
 r2.words.forEach(w=>{if(!(isNum(w)||/[\u0600-\u06FF]{3,}/.test(w.s)))return;w.rp=1;const hit=r.words.filter(x=>ov(x,w));
  if(!hit.length){r.words.push(w);add++}else if(isNum(w)){if(hit.some(x=>isNum(x)&&dg(x)>dg(w)))return;r.words=r.words.filter(x=>!hit.includes(x));r.words.push(w);add++}});r.redAdd=add;return r};
// «عدد N» inside a panel: the first pass can split one OCR line and misplace / misread the digit; the red pass has its own box for it — prefer that one
const _pieceQty51=pieceQty;pieceQty=function(outer,words,nums,isIn){const Q=_pieceQty51.apply(this,arguments);if(!Q||!Q.qty)return Q;
 outer.forEach((r,ri)=>{(words||[]).forEach((w,i)=>{const s=norm(String(w.s)).replace(/\s+/g,"");if(!/عدد/.test(s)||/\d/.test(ND(String(w.s))))return;const a={cx:w.x+w.w/2,cy:w.y+w.h/2,h:Math.max(4,w.h)};if(!isIn(a,r))return;
  const C=nums.filter(t=>Number.isInteger(t.v)&&t.v>=1&&t.v<=500&&Math.abs(t.cy-a.cy)<Math.max(t.h,a.h)*.8&&Math.abs(t.cx-a.cx)<a.h*5),ch=C.find(t=>Q.used.has(t.i)&&!t.w.rp),rp=C.filter(t=>t.w.rp&&!Q.used.has(t.i)).sort((p,q)=>Math.abs(p.cx-a.cx)-Math.abs(q.cx-a.cx))[0];
  if(ch&&rp&&ch.v===Q.qty[ri]){Q.qty[ri]=rp.v;Q.used.add(rp.i)}})});return Q};
const _readPieces51=readPieces;readPieces=function(cv,S,rects,words){const P=_readPieces51.apply(this,arguments);if(!Array.isArray(P)||!P.length)return P;
 try{const own=new Set();P.forEach(p=>{[p.lt,p.wt].forEach(t=>{if(t&&t.w)own.add(t.w)})});
  const nums=(words||[]).map(w=>({v:tokNum(w.s),cx:w.x+w.w/2,cy:w.y+w.h/2,h:Math.max(4,w.h),w})).filter(t=>t.v!==null&&t.v>=5&&!own.has(t.w)&&!/مم|ملي/.test(String(t.w.s)));
  const inOther=(t,p)=>P.some(o=>o!==p&&o.box&&o.box.x0>=p.box.x0-2&&o.box.x1<=p.box.x1+2&&o.box.y0>=p.box.y0-2&&o.box.y1<=p.box.y1+2&&t.cx>o.box.x0&&t.cx<o.box.x1&&t.cy>o.box.y0&&t.cy<o.box.y1);
  const pos=(t,b)=>({rx:(t.cx-b.x0)/(b.x1-b.x0),ry:(t.cy-b.y0)/(b.y1-b.y0)}),red=t=>{if(t.red==null)t.red=redFrac(cv,t.w);return t.red};
  P.forEach(p=>{const b=p.box;if(!b||b.x1<=b.x0||b.y1<=b.y0)return;
   // A: no width read (estimated) — a red centred number in the top / bottom third (e.g. pushed down by a hinge) is the width
   if(p.est&&!p.wt){const c=nums.filter(t=>{const q=pos(t,b);return q.rx>.25&&q.rx<.75&&q.ry>0&&q.ry<1&&(q.ry<.3||q.ry>.7)&&t.v!==n0(p.l)&&!inOther(t,p)&&red(t)>.3})
     .sort((x,y)=>Math.min(pos(x,b).ry,1-pos(x,b).ry)-Math.min(pos(y,b).ry,1-pos(y,b).ry))[0];
    if(c){p.w=c.v;p.est=false;p.flag=false;p.wt={v:c.v,w:c.w,red:c.red};own.add(c.w)}}
   // B: the width is a black number (arrow / hole label) while a red centred number sits on the top / bottom edge — the red one is the width
   else if(p.wt&&p.wt.w&&red(p.wt)<.3){const c=(p.cl||[]).concat(nums).filter(t=>t&&t.w&&t.w!==(p.lt&&p.lt.w)&&t.v!==n0(p.l)&&!inOther(t,p)).filter(t=>{const q=pos(t,b);return q.rx>.2&&q.rx<.8&&(q.ry<.12||q.ry>.88)&&q.ry>-.05&&q.ry<1.05&&red(t)>.3})
     .sort((x,y)=>y.v-x.v)[0];
    if(c){p.w=c.v;p.wt={v:c.v,w:c.w,red:c.red}}}})}catch(e){}
 return P};
// "أجرة تخريم وسكرتة": OCR often misses the big red «أجرة» but reads «وسكرتة» — labour on the client's glass = أجرة
const _sketchParse51=sketchParse;sketchParse=function(cv,words){const r=_sketchParse51.apply(this,arguments);
 if(r&&r.hdr&&!r.hdr.agra&&(words||[]).some(w=>/سكرت[هة]/.test(norm(String(w.s)))))r.hdr.agra=true;return r};

/* ===== v52: client page shows the last 2 closed invoices (open sheets only when there are any); an order on a closed invoice can be edited (the difference flows through the later invoices); order view prints / saves PDF ===== */
Object.assign(L.ar,{lastInvT:"آخر فاتورتين مقفولين",noClosedInv:"لا توجد فواتير مقفولة بعد.",oOnClosed:n=>`🔒 هذا الأمر على الفاتورة المقفولة رقم ${n} — يُسجَّل أي تعديل فيها، وينتقل الفرق تلقائيًا إلى المُرحّل والفواتير التالية.`,oClosedEd:(n,d)=>`تم تعديل الأمر على الفاتورة المقفولة رقم ${n} — الفرق ${d} انتقل إلى الفواتير التالية.`,oROnote:"👁 عرض — للتعديل افتح الأمر في صفحة الأمر."});
Object.assign(L.en,{lastInvT:"Last 2 closed invoices",noClosedInv:"No closed invoices yet.",oOnClosed:n=>`🔒 This order is on closed invoice ${n} — edits are recorded there and the difference carries into the later invoices automatically.`,oClosedEd:(n,d)=>`Order edited on closed invoice ${n} — difference ${d} carried into the later invoices.`,oROnote:"👁 View — open the order in the Orders page to edit it."});
// orders on a closed invoice are no longer read-only
ordLockedOf=function(){return false};
// client line on a closed invoice: update it there and carry the difference through every later invoice (closed carry + next opening balance)
const _postClientLine52=postClientLine;postClientLine=async function(cid,line){if(typeof OTH27!=="undefined"&&OTH27)return _postClientLine52.apply(this,arguments);
 let hit=null;const d0=await cData(cid),A0=acctOf(d0);if(!(line&&line.ref&&A0.invs.some(v=>v.status==="closed"&&v.lines.some(l=>l.ref===line.ref))))return _postClientLine52.apply(this,arguments);
 const d=await saveClientFile(cid,d=>{hit=null;const A=acctOf(d),k=A.invs.findIndex(v=>v.status==="closed"&&v.lines.some(l=>l.ref===line.ref));if(k<0)return false;
  const v=A.invs[k],i=v.lines.findIndex(l=>l.ref===line.ref),old=v.lines[i],delta=+(n0(line.amt)-n0(old.amt)).toFixed(2);
  v.lines[i]=Object.assign({},old,line,{id:old.id,ts:old.ts,by:old.by,uby:me.username,uts:new Date().toISOString()});
  if(delta){v.carry=+(n0(v.carry)+delta).toFixed(2);for(let j=k+1;j<A.invs.length;j++){const w=A.invs[j];w.open=+(n0(w.open)+delta).toFixed(2);if(w.status==="closed")w.carry=+(n0(w.carry)+delta).toFixed(2)}}
  hit={no:v.no,delta,old:n0(old.amt)}});
 if(!d){if(!hit)return _postClientLine52.apply(this,arguments);return false}
 const c=clients.find(x=>x.id===cid);audit("closed invoice edit",`${c?c.name:cid} #${hit.no}: ${line.desc||line.ref} ${fmt(hit.old)} → ${fmt(n0(line.amt))} (${hit.delta>0?"+":""}${fmt(hit.delta)})`);
 if(hit.delta)setTimeout(()=>toast(t("oClosedEd")(D(hit.no),(hit.delta>0?"+":"")+fmt(hit.delta))),1200);return true};
// order form: an info note instead of the lock
const _renderOrdForm52=renderOrdForm;renderOrdForm=function(){_renderOrdForm52.apply(this,arguments);const o=ordF,b=$("#ordBody");if(!o||!b||!o.id||!o.cid||!o.locked||b.querySelector(".oclosed"))return;
 cData(o.cid).then(d=>{const v=acctOf(d).invs.find(v=>v.status==="closed"&&v.lines.some(l=>l.ref===o.id));if(!v||ordF!==o||b.querySelector(".oclosed"))return;b.insertAdjacentHTML("afterbegin",`<div class="alert orange oclosed">${t("oOnClosed")(D(v.no))}</div>`)}).catch(()=>{})};
// client page: last 2 closed invoices first; the old "open sheets" table only when the client still has open sheets
function lastInvHTML(c,d){const A=acctOf(d),list=A.invs.filter(x=>x.status==="closed").slice().sort((a,b)=>String(b.closedAt||"").localeCompare(String(a.closedAt||""))).slice(0,2);
 const rows=list.map(x=>{const T=invTot(x),op=acctF.view===x.no;return`<tr class="${op?"opn":""}"><td>${D(x.no)}</td><td>${dtf(x.closedAt)}</td><td>${esc(x.closedBy||"")}</td><td class="a">${fmt(T.tot)}</td><td class="a">${fmt(T.recv)}</td><td class="a">${fmt(T.disc)}</td><td class="a">${fmt(T.rem)}</td>
  <td class="no-print acts"><button class="ghost sm2" data-act="acview" data-no="${x.no}" aria-expanded="${op}">👁 ${t(op?"hideB":"viewB")}</button><button class="ghost sm2" data-act="acprintn" data-no="${x.no}">🖨 ${t("print")}</button><button class="ghost sm2" data-act="acpdfn" data-no="${x.no}">📄 PDF</button></td></tr>${op?`<tr class="invd"><td colspan="8">${invDetailHTML(x)}</td></tr>`:""}`}).join("");
 return`<div class="card"><h2>🔒 ${esc(c.name)} — ${t("lastInvT")}</h2><div class="gridw"><table class="grid"><thead><tr><th>${t("invNo")}</th><th>${t("closedAt")}</th><th>${t("closedBy")}</th><th>${t("totAcc")}</th><th>${t("recv")}</th><th>${t("ownDisc")}</th><th>${t("remain")}</th><th class="no-print"></th></tr></thead><tbody>${rows||`<tr><td colspan="8" class="empty">${t("noClosedInv")}</td></tr>`}</tbody></table></div></div>`}
const _clSheetsHTML52=clSheetsHTML;clSheetsHTML=function(){const c=clients.find(x=>x.id===cl.cur),d=cl.data;if(!c||!d)return _clSheetsHTML52.apply(this,arguments);
 const open=(d.sheets||[]).filter(s=>s.status!=="closed");return lastInvHTML(c,d)+(open.length?_clSheetsHTML52.apply(this,arguments):"")};
// order view (client page): print / PDF of the order as shown
async function oViewOut(pdf){const el=$("#oView");if(!el)return;const c=el.cloneNode(true);c.querySelectorAll(".hb,.alert,.no-print,button").forEach(x=>x.remove());const h=c.querySelector("h2"),title=h?h.textContent.replace(/^\s*👁\s*/,"").trim():t("order");if(h)h.remove();
 $("#printArea").innerHTML=phead(title)+c.innerHTML;document.body.classList.add("pa");$("#pgcss").textContent="@page{size:A4 portrait;margin:0}";await imgsReady();audit(pdf?"order pdf":"order print",title);
 if(pdf&&window.chrome&&window.chrome.webview){window.chrome.webview.postMessage("pdf|portrait|ord|"+(core.pdfDir||"").replace(/\|/g,"")+"|"+title.replace(/[|\/:*?"<>]/g," "));setTimeout(endDoc,30000)}else{if(pdf)toast(t("pdfBrowser"));window.print();endDoc()}}
const _oViewHTML52=oViewHTML;oViewHTML=function(V){const h=_oViewHTML52.apply(this,arguments);if(!h)return h;
 return h.replace(`<button class="ghost" data-act="cloclose">`,`<button class="ghost" data-act="oviewprint">🖨 ${t("print")}</button><button class="ghost" data-act="oviewpdf">📄 PDF</button><button class="ghost" data-act="cloclose">`)};
Object.assign(ACT,{oviewprint:()=>oViewOut(false),oviewpdf:()=>oViewOut(true)});

/* ===== v53: sketch reader (20 more real sheets) — a number right under «تخريم / خرم» is a hole size, an inner window gives a door width above it back to the door, piece counts checked against «عدد القطع» ===== */
const _readPieces53=readPieces;readPieces=function(cv,S,rects,words){
 // "تخريم" over "25مم" can come back as "225": a number stacked right under / over a تخريم / خرم word is a hole size, never a glass size
 try{const top=Math.min(...(rects||[]).map(r=>r.y0).filter(v=>v!=null)),lab=(words||[]).filter(w=>/تخريم|خرم/.test(norm(String(w.s)))&&isFinite(top)&&w.y>top-w.h);/* header-row words never count */if(lab.length)words=words.filter(w=>{if(!/^\d/.test(ND(String(w.s)).trim()))return true;
  return!lab.some(a=>{const ix=Math.min(a.x+a.w,w.x+w.w)-Math.max(a.x,w.x),gap=w.y>=a.y?w.y-(a.y+a.h):a.y-(w.y+w.h),h=Math.max(a.h,w.h);return ix>Math.min(a.w,w.w)*.3&&gap<h*1.2&&gap>-h*.5})})}catch(e){}
 const P=_readPieces53.call(this,cv,S,rects,words);if(!Array.isArray(P)||P.length<2)return P;
 try{const ctr=t=>t?{x:t.cx!=null?t.cx:t.w.x+t.w.w/2,y:t.cy!=null?t.cy:t.w.y+t.w.h/2}:null,inB=(q,b)=>q&&q.x>b.x0&&q.x<b.x1&&q.y>b.y0&&q.y<b.y1;
  P.forEach(c=>{if(!c.box||!c.wt||!c.wt.w)return;const par=P.find(o=>o!==c&&o.box&&o.box.x0<=c.box.x0+2&&o.box.x1>=c.box.x1-2&&o.box.y0<=c.box.y0+2&&o.box.y1>=c.box.y1-2&&(o.box.x1-o.box.x0)*(o.box.y1-o.box.y0)>(c.box.x1-c.box.x0)*(c.box.y1-c.box.y0)*1.3);if(!par||!par.est)return;
   const q=ctr(c.wt);if(inB(q,c.box)||!inB(q,par.box))return;
   // the inner window took a number that sits above it inside the door: that number is the door width; the window keeps its own inside number
   const own=(c.cw||[]).filter(t=>t&&t.w&&t!==c.wt&&inB(ctr(t),c.box)).sort((a,b)=>b.v-a.v)[0];if(!own)return;
   par.w=c.wt.v;par.wt=c.wt;par.est=false;par.flag=false;c.w=own.v;c.wt=own})}catch(e){}
 return P};
// «عدد القطع» in the header vs the pieces read: a qty read with a stray extra digit ("عدد 4" → 43) or a single panel whose «عدد N» sits far outside it
const _sketchParse53=sketchParse;sketchParse=function(cv,words){const r=_sketchParse53.apply(this,arguments);try{
 const hc=r&&r.hdr&&/^\s*\d+\s*$/.test(ND(String(r.hdr.count||"")))?parseInt(ND(String(r.hdr.count))):0,P=r&&Array.isArray(r.pieces)?r.pieces:[];if(!hc||!P.length)return r;
 const sum=()=>P.reduce((a,p)=>a+(Math.max(1,parseInt(p.q)||1)),0);if(sum()===hc)return r;
 P.forEach(p=>{const q=parseInt(p.q)||1;if(q<10||sum()===hc)return;const q2=parseInt(String(q).slice(0,-1));if(q2>=1&&sum()-q+q2===hc)p.q=q2});
 if(P.length===1&&sum()<hc&&(parseInt(P[0].q)||1)===1){const ws=(words||[]).map(w=>({s:norm(String(w.s)).replace(/\s+/g,""),raw:ND(String(w.s)),x:w.x+w.w/2,y:w.y+w.h/2,h:w.h}));
  const has=ws.some(a=>/عدد/.test(a.s)&&!/القط/.test(a.s)&&((a.raw.match(/\d+/)||[])[0]==String(hc)||ws.some(b=>b.raw.trim()===String(hc)&&Math.abs(b.y-a.y)<Math.max(a.h,b.h)*.8&&Math.abs(b.x-a.x)<a.h*5)));
  if(has)P[0].q=hc}}catch(e){}return r};

// header label «عدد القطع» is underlined: OCR often returns «القط» — still the piece count column
{const h=HLBL.find(x=>x[0]==="count");if(h)h[1]=/القطع|القط|عددالقطع|pieces|qty/}
// one panel on the sheet and its «عدد N» written far away (arrow to the side): that is its quantity
const _sketchParse53b=sketchParse;sketchParse=function(cv,words){const r=_sketchParse53b.apply(this,arguments);try{
 const P=r&&Array.isArray(r.pieces)?r.pieces:[];if(P.length!==1||(parseInt(P[0].q)||1)!==1||!P[0].box)return r;const b=P[0].box,ws=(words||[]).map(w=>({s:norm(String(w.s)).replace(/\s+/g,""),raw:ND(String(w.s)),x:w.x+w.w/2,y:w.y+w.h/2,h:Math.max(4,w.h)}));
 const ins=a=>a.x>b.x0&&a.x<b.x1&&a.y>b.y0&&a.y<b.y1,hdrLine=a=>ws.some(o=>/القط/.test(o.s)&&Math.abs(o.y-a.y)<a.h&&Math.abs(o.x-a.x)<a.h*6);
 const A=ws.filter(a=>/عدد/.test(a.s)&&!/القط/.test(a.s)&&!ins(a)&&a.y>b.y0-a.h*6&&!hdrLine(a));let n=0;
 A.forEach(a=>{if(n)return;const m=a.raw.match(/\d+/);if(m){n=parseInt(m[0]);return}const d=ws.filter(o=>/^\d{1,3}$/.test(o.raw.trim())&&Math.abs(o.y-a.y)<Math.max(o.h,a.h)*.8&&Math.abs(o.x-a.x)<a.h*5).sort((p,q)=>Math.abs(p.x-a.x)-Math.abs(q.x-a.x))[0];if(d)n=parseInt(d.raw)});
 if(n>1&&n<=200)P[0].q=n}catch(e){}return r};

/* ===== v54: QA — a saved order moved to another client leaves the old client's account (it used to stay there too: double charge) ===== */
Object.assign(L.ar,{oClMoveLocked:"لا يمكن نقل الأمر لعميل آخر: الأمر على فاتورة مقفولة عند العميل الحالي. عدّل الأمر عند نفس العميل، أو انقل الفرق يدويًا."});
Object.assign(L.en,{oClMoveLocked:"This order is on a closed invoice of its current client, so it cannot move to another client. Edit it for the same client, or move the difference by hand."});
const _ordSave54=ordSave;ordSave=async function(){const o=ordF;if(!o||!o.id)return _ordSave54.apply(this,arguments);
 await loadSord();const p=sord.find(x=>x.id===o.id),old=p&&p.cat!=="oth"&&p.cid?p.cid:"";
 const nc=clients.find(x=>x.id===o.cid)||clients.find(x=>x.name.trim()===String(o.client||"").trim());
 if(old&&(!nc||nc.id!==old)){const d=await cData(old);if(acctOf(d).invs.some(v=>v.status==="closed"&&v.lines.some(l=>l.ref===o.id))){toast(t("oClMoveLocked"));return}}
 const u0=p&&p.uts;await _ordSave54.apply(this,arguments);const n=sord.find(x=>x.id===o.id);
 if(!old||!n||n.uts===u0||n.cid===old)return;
 const d=await saveClientFile(old,d=>{let ch=false;acctOf(d).invs.forEach(v=>{if(v.status==="closed")return;const k=v.lines.length;v.lines=v.lines.filter(l=>l.ref!==o.id);if(v.lines.length!==k)ch=true});if(!ch)return false});
 if(d){const c0=clients.find(x=>x.id===old);audit("order client change",`${n.no}: ${c0?c0.name:old} → ${n.client}`)}};

/* ===== v55: dimensions list reads images (sketch sheets + tables) as well as PDFs; send the list to a saved or NEW client,
   or open it as an order (shop client / other client / archive); an other-client order can be marked «from inside the shop»
   so it never goes to the factory account (nor to factory receiving). ===== */
Object.assign(L.ar,{importPdfImg:"استيراد PDF / صورة",dNewCl:"➕ عميل جديد…",dNewClQ:"اسم العميل الجديد:",dOrdB:"أمر جديد من القائمة",
 dOrdQ:"لمن هذه المقاسات؟",dOrdRepl:"في أمر جديد مفتوح لم يُحفظ — استبداله بمقاسات القائمة؟",imgNoRead:"لم أستطع قراءة مقاسات من الصورة — أدخلها يدويًا.",
 oNoFac:"من داخل المحل — لا يُضاف إلى حساب المصنع",oNoFacOn:"داخلي (بدون مصنع)",ok:"موافق"});
Object.assign(L.en,{importPdfImg:"Import PDF / image",dNewCl:"➕ New client…",dNewClQ:"New client name:",dOrdB:"New order from list",
 dOrdQ:"Who are these sizes for?",dOrdRepl:"An unsaved new order is open — replace it with the list sizes?",imgNoRead:"Could not read sizes from the image — enter them by hand.",
 oNoFac:"Cut inside the shop — not added to the factory account",oNoFacOn:"Inside (no factory)",ok:"OK"});
function askText(msg,def){return new Promise(res=>{let m=$("#chM");if(!m){m=document.createElement("div");m.id="chM";document.body.appendChild(m)}m.className="no-print";m.hidden=false;
 m.innerHTML=`<div class="pbox" role="dialog" aria-modal="true"><p class="chq">${esc(msg)}</p><input type="text" id="atxt" class="grow" value="${esc(def||"")}" style="width:100%;margin:.4rem 0"><div class="chb"><button class="big sm" data-ch="1">${t("ok")}</button><button class="ghost" data-ch="-1">${t("cancel")}</button></div></div>`;
 const inp=m.querySelector("#atxt"),done=k=>{const v=inp.value.trim();m.hidden=true;m.removeEventListener("click",h);document.removeEventListener("keydown",kh,true);res(k>0&&v?v:null)},
  h=e=>{const b=e.target.closest("[data-ch]");if(b)done(+b.dataset.ch)},kh=e=>{if(e.key==="Escape"){e.stopPropagation();e.preventDefault();done(-1)}else if(e.key==="Enter"&&e.target===inp){e.stopPropagation();e.preventDefault();done(1)}};
 m.addEventListener("click",h);document.addEventListener("keydown",kh,true);inp.focus();inp.select()})}
const clByName55=n=>{const k=nameKey(n||"");return k?clients.find(c=>nameKey(c.name)===k)||null:null};
/* ---- import: images go through the same sketch reader as orders; a page without a drawing is read as a table ---- */
const isImg55=f=>/^image\//.test(f.type)||/\.(png|jpe?g|bmp|gif|webp|tiff?)$/i.test(f.name),isPdf55=f=>/pdf$/i.test(f.type)||/\.pdf$/i.test(f.name);
async function sketchRows55(c,words,acc){const sk=sketchParse(c,words);Object.entries(sk.hdr||{}).forEach(([k,v])=>{if(v&&!acc.hdr[k])acc.hdr[k]=v});
 const cn=cleanClient(sk.hdr&&sk.hdr.client);if(cn&&!acc.cl)acc.cl=cn;const gt=(sk.hdr&&sk.hdr.gtype)||"";
 if(sk.pieces.length){sk.pieces.forEach(p=>acc.rows.push({type:gt,l:p.l||"",w:p.w||"",q:p.q||1,extra:{},flag:!!(p.flag||p.est),inc:true}));acc.sk=true;return true}
 if(words.length){const r=parseSheet([toPdfPage(words,c.height)]);(r.rows||[]).forEach(x=>acc.rows.push(Object.assign({extra:{}},x,{inc:true,flag:true})));(r.extraCols||[]).forEach(k=>{if(!acc.extraCols.includes(k))acc.extraCols.push(k)})}return false}
function revFrom55(name,acc,imgs){const nm=acc.cl||String(name||"").replace(/\.(pdf|png|jpe?g|bmp|gif|webp|tiff?)$/i,"");
 rev={name:nm,rows:acc.rows,extraCols:acc.extraCols,stmt:null,unit:acc.sk?"cm":guessUnit(acc.rows),scanned:false,ocr:true,imgs,sw:"",sh:"",cl:acc.cl||"",gt:acc.hdr.gtype||""};
 if(!rev.rows.length)rev.rows.push({type:"",l:"",w:"",q:1,extra:{},flag:false,inc:true});go("rev")}
async function importImgs55(files){const acc={rows:[],extraCols:[],hdr:{},cl:"",sk:false},imgs=[];let any=false;toast(t("ocrRun"));ocrBegin();
 try{for(const f of files){try{const c=await imgCanvas(f);if(imgs.length<6)imgs.push(c.toDataURL("image/jpeg",.6));const o=await ocrAny(c,{f:f.name,p:1});
   if(o&&o.words&&o.words.length){any=true;await sketchRows55(c,o.words,acc)}}catch(e){ocrPageErr({name:f.name},e)}}}finally{ocrEnd()}
 if(!any||!acc.rows.some(r=>n0(r.l)>0&&n0(r.w)>0))toast(t("imgNoRead"));
 audit("image import",`${files.map(f=>f.name).join(", ")} (${acc.rows.length})`);revFrom55(files[0].name,acc,imgs)}
async function pdfSketch55(file){let P;try{P=await pdfLib()}catch(e){return false}const acc={rows:[],extraCols:[],hdr:{},cl:"",sk:false},imgs=[];
 try{const doc=await P.getDocument({data:await file.arrayBuffer()}).promise;ocrBegin();
  try{for(let n=1;n<=Math.min(doc.numPages,6);n++){const pg=await doc.getPage(n),r=await pageCanvas(pg,2),c=r.c,tc=await pg.getTextContent();let words=[];
   const items=tc.items.filter(i=>i.str&&i.str.trim());
   if(items.reduce((a,i)=>a+i.str.trim().length,0)>=20)words=items.map(i=>{const p=r.vp.convertToViewportPoint(i.transform[4],i.transform[5]),fh=Math.hypot(i.transform[2],i.transform[3])*2;let s=i.str.trim();if(ARPF.test(s))s=[...s].reverse().join("").normalize("NFKC");return{s,x:p[0],y:p[1]-fh,w:(i.width||0)*2,h:fh}});
   else if(HOST){const o=await ocrAny(c,{f:file.name,p:n});if(o&&o.words)words=o.words}
   if(imgs.length<6)imgs.push(c.toDataURL("image/jpeg",.6));if(words.length){const sk=sketchParse(c,words);if(sk.pieces.length)await sketchRows55(c,words,acc)}}}finally{ocrEnd()}}catch(e){return false}
 if(!acc.sk||!acc.rows.some(r=>n0(r.l)>0&&n0(r.w)>0))return false;audit("pdf import",`${file.name} (${acc.rows.length}, sketch)`);revFrom55(file.name,acc,imgs);return true}
const _importPdf55=importPdf;importPdf=async function(file){if(file&&isImg55(file))return importImgs55([file]);await _importPdf55.apply(this,arguments);
 if(file&&isPdf55(file)&&rev&&!rev.rows.some(r=>n0(r.l)>0&&n0(r.w)>0))await pdfSketch55(file)};
window.addEventListener("change",e=>{const el=e.target;if(!el||el.id!=="pdfIn"||!el.files||!el.files.length)return;e.stopImmediatePropagation();
 const fs=[...el.files];el.value="";const im=fs.filter(isImg55);if(im.length)importImgs55(im);else importPdf(fs[0])},true);
const _revdims55=ACT.revdims;ACT.revdims=function(){const cl=rev&&rev.cl,gt=rev&&rev.gt;_revdims55.apply(this,arguments);
 if(cl){const c=clByName55(cl);dim.name=c?c.name:cl;dim.cid=c?c.id:"";if(mode==="dim")renderDim()}
 if(gt)dim.rows.forEach(r=>{if(!String(r.type||"").trim())r.type=gt})};
/* ---- dimensions page: client list has «new client», selection kept, «new order» button ---- */
const _renderDim55=renderDim;renderDim=function(){_renderDim55();const s=$("#dimClient");if(!s)return;
 s.insertAdjacentHTML("beforeend",`<option value="+new">${t("dNewCl")}</option>`);
 if(dim.cid&&clients.some(c=>c.id===dim.cid))s.value=dim.cid;else if(!(dim.ref&&dim.ref.cid))s.value="";
 document.querySelectorAll('#pageView [data-act="dimimport"]').forEach(ib=>{ib.textContent="📄 "+t("importPdfImg")});
 const tb=document.querySelector('[data-act="dimtocl"]');if(tb&&!document.querySelector('[data-act="dimord"]'))tb.insertAdjacentHTML("beforebegin",`<button class="ghost" data-act="dimord">🧾 ${t("dOrdB")}</button>`)};
window.addEventListener("change",async e=>{const el=e.target;if(!el||el.id!=="dimClient")return;
 if(el.value!=="+new"){dim.cid=el.value;return}
 el.value=dim.cid||"";const n=await askText(t("dNewClQ"),dim.name||"");if(!n)return;let c=clByName55(n);if(!c)c=await pickClient(n);if(!c)return;
 dim.cid=c.id;if(!dim.name.trim())dim.name=c.name;if(mode==="dim")renderDim()},true);
const _dimclear55=ACT.dimclear;ACT.dimclear=function(){dim.cid="";return _dimclear55.apply(this,arguments)};
const _dimload55=ACT.dimload;ACT.dimload=function(){dim.cid="";return _dimload55.apply(this,arguments)};
async function dimToOrder55(){const rows=cleanRows(dim.rows);if(!rows.length){toast(t("oNeedRow"));return}
 const k=await choose(t("dOrdQ"),[t("oc_"),t("oc_oth"),t("oc_arch")]);if(k<0)return;const cat=["","oth","arch"][k];let grp="";
 if(cat==="oth"){const g=await choose(t("othPickQ"),OTHG.map(g=>t("og_"+g)));if(g<0)return;grp=OTHG[g]}
 if(ordF&&!ordF.id&&(ordF.items||[]).some(it=>n0(it.l)>0&&n0(it.w)>0)&&!(await askConfirm(t("dOrdRepl"),t("confirmOk"))))return;
 const sel=$("#dimClient"),cid=dim.cid||(sel&&sel.value!=="+new"?sel.value:"")||(dim.ref&&dim.ref.cid)||"",c=clients.find(x=>x.id===cid)||clByName55(dim.name);
 const cnt={};rows.forEach(r=>{const ty=String(r.type||"").trim();if(ty)cnt[ty]=(cnt[ty]||0)+r.q});const gt=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a])[0]||"";
 const o=oBlank();o.client=c?c.name:dim.name.trim();if(c&&cat!=="oth")o.cid=c.id;if(cat)o.cat=cat;if(grp)o.grp=grp;o.gtype=gt;
 const pm=core.meter!=="perimeter"&&dimPrice();o.items=rows.map(r=>Object.assign(iBlank(),{type:String(r.type||"").trim()===gt?"":r.type,l:r.l,w:r.w,q:r.q,pr:pm&&r.price!==undefined?r.price:""}));
 ordF=o;ordSub="new";saveDraft();audit("dims to order",`${o.client||"-"} → ${cat==="oth"?"oth/"+grp:cat||"shop"} (${rows.length})`);go("ord")}
Object.assign(ACT,{dimord:()=>dimToOrder55()});
/* ---- other client «from inside»: no factory rows, not in factory receiving ---- */
const noFac55=o=>!!(o&&o.nofac&&o.cat==="oth");
const _facRowsOf55=facRowsOf;facRowsOf=function(o){return noFac55(o)?[]:_facRowsOf55.apply(this,arguments)};
const _drawFrcRem55=drawFrcRem;drawFrcRem=function(){const keep=sord;sord=sord.filter(o=>!noFac55(o));try{return _drawFrcRem55.apply(this,arguments)}finally{sord=keep}};
const _renderOrdForm55=renderOrdForm;renderOrdForm=function(){_renderOrdForm55.apply(this,arguments);const o=ordF,b=$("#ordBody");if(!o||!b||o.cat!=="oth")return;
 const bar=b.querySelector(".ocat");if(!bar||bar.querySelector("#oNoFac"))return;const lk=ordLockedOf(o);
 bar.insertAdjacentHTML("beforeend",`<label class="chk onofac"><input type="checkbox" id="oNoFac"${o.nofac?" checked":""}${lk?" disabled":""}> ${t("oNoFac")}</label>`)};
window.addEventListener("change",e=>{const el=e.target;if(!el||el.id!=="oNoFac"||!ordF)return;if(el.checked)ordF.nofac=true;else delete ordF.nofac;saveDraft()},true);
const _ordSave55=ordSave;ordSave=async function(){const o=ordF,p=o&&o.id?sord.find(x=>x.id===o.id):null,was=noFac55(p),u0=p?p.uts:"";
 const r=await _ordSave55.apply(this,arguments);const n=o&&o.id?sord.find(x=>x.id===o.id):null;
 if(n&&n.uts!==u0&&noFac55(n)!==was)audit(noFac55(n)?"order inside (no factory)":"order to factory",`${n.no} / ${n.client}`);return r};
const _ordMove55=ordMove;ordMove=async function(id,to){const cur=sord.find(x=>x.id===id),nf=cur&&cur.nofac;const r=await _ordMove55.apply(this,arguments);
 if(nf&&to==="shop"){const n=sord.find(x=>x.id===id);if(n&&n.cat!=="oth"){const s=await rmw("sorders",[],a=>{const x=a.find(x=>x.id===id);if(x)delete x.nofac;return a});if(s)sord=s;const m=sord.find(x=>x.id===id);if(m)await postFactory(m)}}return r};
/* ===== v55b: sketch reader (15 more real sheets) — a short piece stacked on another (double line between them) is found even when
   it is under 10 % of the page high; a box between two taller panels is still a piece when it has its own red sizes; a lone red
   digit inside a panel is its quantity when that makes the piece count equal the header «عدد القطع». ===== */
const _findRects55=findRects;findRects=function(S){const R=_findRects55.apply(this,arguments);try{const{W,H,hs,vs}=S,tol=Math.max(6,W*.006),V=vs.slice().sort((a,b)=>a.c-b.c),add=[];
 for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){const A=V[i],B=V[j];if(B.c-A.c<W*.04)continue;const yT=Math.max(A.a,B.a)-tol,yB=Math.min(A.b,B.b)+tol;if(yB-yT<H*.05)continue;
  const span=h=>h.a<=A.c+tol&&h.b>=B.c-tol,hl=hs.filter(h=>span(h)&&h.c>=yT&&h.c<=yB).sort((a,b)=>a.c-b.c);
  for(let k=0;k+1<hl.length;k++){const T=hl[k],Bo=hl[k+1],h=Bo.c-T.c;if(h>=H*.1||h<H*.05)continue;
   const cov=v=>Math.min(v.b,Bo.c)-Math.max(v.a,T.c);if(cov(A)<.9*h||cov(B)<.9*h)continue;if(V.some(v=>v.c>A.c+tol&&v.c<B.c-tol&&cov(v)>=.6*h))continue;
   // the other piece's edge runs parallel just outside (double line) — two glass pieces stacked, not a table cell
   const dbl=hl.some(x=>(x.c-Bo.c>2&&x.c-Bo.c<=tol*2.5)||(T.c-x.c>2&&T.c-x.c<=tol*2.5));if(!dbl)continue;
   const r={x0:A.c,x1:B.c,y0:T.c,y1:Bo.c};if(R.concat(add).some(o=>Math.abs(o.x0-r.x0)<tol&&Math.abs(o.x1-r.x1)<tol&&Math.abs(o.y0-r.y0)<tol&&Math.abs(o.y1-r.y1)<tol))continue;
   if(R.some(o=>o.x0<r.x1-tol&&o.x1>r.x0+tol&&o.y0<r.y1-tol&&o.y1>r.y0+tol))continue;add.push(r)}}
 return add.length?R.concat(add):R}catch(e){return R}};
const redNum55=(cv,w)=>{const v=tokNum(w.s);return v!==null&&v>=5&&(w.rp||redFrac(cv,w)>.3)?v:null};
const _readPieces55=readPieces;readPieces=function(cv,S,rects,words){const P=_readPieces55.apply(this,arguments);try{
 const W=cv.width,tol=Math.max(6,W*.006);let R=(rects||[]).filter(r=>(r.x1-r.x0)<W*.85);
 const gap=R.filter(r=>{const h=r.y1-r.y0,w=r.x1-r.x0;const L=R.find(o=>o!==r&&Math.abs(o.x1-r.x0)<tol&&o.y0<=r.y0+tol&&o.y1>=r.y1-tol&&(o.y1-o.y0)>h*1.25),Rr=R.find(o=>o!==r&&Math.abs(o.x0-r.x1)<tol&&o.y0<=r.y0+tol&&o.y1>=r.y1-tol&&(o.y1-o.y0)>h*1.25);
  const T=R.find(o=>o!==r&&Math.abs(o.y1-r.y0)<tol&&o.x0<=r.x0+tol&&o.x1>=r.x1-tol&&(o.x1-o.x0)>w*1.25),B=R.find(o=>o!==r&&Math.abs(o.y0-r.y1)<tol&&o.x0<=r.x0+tol&&o.x1>=r.x1-tol&&(o.x1-o.x0)>w*1.25);return(L&&Rr)||(T&&B)});
 gap.forEach(r=>{if(P.some(p=>p.box&&Math.abs(p.box.x0-r.x0)<tol&&Math.abs(p.box.y0-r.y0)<tol))return;const bw=r.x1-r.x0,bh=r.y1-r.y0;
  const inside=words.filter(w=>{const cx=w.x+w.w/2,cy=w.y+w.h/2;return cx>r.x0&&cx<r.x1&&cy>r.y0&&cy<r.y1}).map(w=>redNum55(cv,w)).filter(v=>v!==null);
  const above=words.filter(w=>{const cx=w.x+w.w/2,cy=w.y+w.h/2;return cx>r.x0&&cx<r.x1&&cy<r.y0&&cy>r.y0-Math.max(w.h*2.2,bh*.6)}).map(w=>redNum55(cv,w)).filter(v=>v!==null);
  if(!inside.length||!above.length||bw<bh*1.5)return;const w=Math.max(...above),l=Math.max(...inside.filter(v=>v!==w).concat([0]));if(!(l>0)||l>=w)return;
  // the box's own sizes: not already given to a neighbouring panel
  const p={l,w,q:1,est:false,flag:true,lt:null,wt:null,cl:[],cw:[],box:{x0:r.x0,x1:r.x1,y0:r.y0,y1:r.y1}};let k=P.findIndex(q=>q.box&&q.box.x0>r.x0);if(k<0)k=P.length;P.splice(k,0,p)})}catch(e){}return P};
const _sketchParse55=sketchParse;sketchParse=function(cv,words){const r=_sketchParse55.apply(this,arguments);try{
 const hc=parseInt(ND(String(r.hdr&&r.hdr.count||"")).replace(/\D/g,""))||0,P=r.pieces||[];let sum=P.reduce((a,p)=>a+(n0(p.q)||1),0);if(!hc||sum>=hc||!P.length)return r;
 const top=Math.min(...P.filter(p=>p.box).map(p=>p.box.y0)),set=[];
 P.forEach(p=>{if(!p.box||n0(p.q)>1)return;const b=p.box,sz=[n0(p.l),n0(p.w)];
  const c=words.filter(w=>{const s=ND(String(w.s)).trim(),cx=w.x+w.w/2,cy=w.y+w.h/2;return/^[2-9]$/.test(s)&&cy>top&&cx>b.x0&&cx<b.x1&&cy>b.y0&&cy<b.y1&&(w.rp||redFrac(cv,w)>.3)&&!sz.includes(+s)
   &&!words.some(o=>o!==w&&/[\d٠-٩]/.test(String(o.s))&&Math.abs((o.y+o.h/2)-cy)<w.h*.6&&Math.abs((o.x+o.w/2)-cx)<w.h*1.6)});
  if(c.length===1)set.push([p,+ND(String(c[0].s)).trim()])});
 const add=set.reduce((a,[p,v])=>a+v-1,0);if(set.length&&sum+add===hc)set.forEach(([p,v])=>{p.q=v})}catch(e){}return r};
// a narrow panel with a ladder drawn inside it (shelf holes: a column of small boxes) is one panel, the boxes are not pieces
const _findRects55c=findRects;findRects=function(S){let R=_findRects55c.apply(this,arguments);try{const{W,H,hs,vs}=S,tol=Math.max(6,W*.006),V=vs.slice().sort((a,b)=>a.c-b.c),raw=[];
 for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){const A=V[i],B=V[j];if(B.c-A.c<W*.03||B.c-A.c>W*.2)continue;const yT=Math.max(A.a,B.a)-tol,yB=Math.min(A.b,B.b)+tol;if(yB-yT<H*.3)continue;
  const hl=hs.filter(h=>h.a<=A.c+tol&&h.b>=B.c-tol&&h.c>=yT&&h.c<=yB).sort((a,b)=>a.c-b.c);
  for(let k=0;k+1<hl.length;k++)for(let m=hl.length-1;m>k;m--){const T=hl[k],Bo=hl[m],h=Bo.c-T.c;if(h<H*.3)continue;const cov=v=>Math.min(v.b,Bo.c)-Math.max(v.a,T.c);if(cov(A)<.95*h||cov(B)<.95*h)continue;raw.push({x0:A.c,x1:B.c,y0:T.c,y1:Bo.c});break}}
 raw.forEach(f=>{if(R.some(o=>Math.abs(o.x0-f.x0)<tol&&Math.abs(o.x1-f.x1)<tol&&Math.abs(o.y0-f.y0)<tol&&Math.abs(o.y1-f.y1)<tol))return;
  const fw=f.x1-f.x0,cells=R.filter(o=>o.x0>=f.x0-tol&&o.x1<=f.x1+tol&&o.y0>=f.y0-tol&&o.y1<=f.y1+tol);
  // ladder lines inside: a vertical pair with three or more rungs between them, narrower than the panel
  const lv=vs.filter(v=>v.c>f.x0+tol&&v.c<f.x1-tol&&v.b-v.a>(f.y1-f.y0)*.3);if(lv.length<2&&!cells.length)return;
  const rungs=hs.filter(h=>h.c>f.y0+tol&&h.c<f.y1-tol&&h.a>=f.x0-tol&&h.b<=f.x1+tol&&h.b-h.a<fw*.9&&h.b-h.a>fw*.3);if(rungs.length<3)return;
  if(R.some(o=>!cells.includes(o)&&o.x0<f.x1-tol&&o.x1>f.x0+tol&&o.y0<f.y1-tol&&o.y1>f.y0+tol))return;
  f.ladder=1;R=R.filter(o=>!cells.includes(o)).concat([f])})}catch(e){}return R};
// in a ladder panel the black numbers are shelf / hole spacing: never its width — an unread width stays empty and flagged
const _readPieces55c=readPieces;readPieces=function(cv,S,rects,words){const P=_readPieces55c.apply(this,arguments);try{const tol=Math.max(6,cv.width*.006);
 (rects||[]).filter(r=>r.ladder).forEach(r=>{const p=P.find(q=>q.box&&Math.abs(q.box.x0-r.x0)<tol&&Math.abs(q.box.x1-r.x1)<tol&&Math.abs(q.box.y0-r.y0)<tol);if(!p)return;
  const red=x=>x&&x.w&&(x.w.rp||n0(x.red)>.3);if(p.w!==""&&!red(p.wt)){p.w="";p.flag=true;p.est=true}if(p.l!==""&&p.lt&&!red(p.lt)){p.l="";p.flag=true;p.est=true}})}catch(e){}return P};
/* ===== v56: number fields take numbers only (letters typed into a size / qty / price box are refused, they used to vanish
   silently on save); dimensions list rows can be priced per piece («بالقطعة») as well as per m², and a per-piece row may have
   no sizes at all (printing, fitting, delivery…) — it is kept, totalled, printed, saved to the client and sent to an order. ===== */
Object.assign(L.ar,{numOnly:"اكتب أرقام فقط في هذه الخانة",pricePer:"التسعير",byM2:"بالمتر",byPc:"بالقطعة",pcNoSize:"بند بالقطعة (بدون مقاسات)"});
Object.assign(L.en,{numOnly:"Numbers only in this box",pricePer:"Priced",byM2:"per m²",byPc:"per piece",pcNoSize:"Per-piece item (no sizes)"});
// 1) numbers only: every numeric box (inputmode decimal / numeric, type number)
let numT56=0;
window.addEventListener("input",e=>{const el=e.target;if(!el||el.tagName!=="INPUT")return;const im=el.getAttribute("inputmode");if(!(im==="decimal"||im==="numeric"||el.type==="number"))return;
 if(el.type==="number")return;const v=el.value,c=v.replace(/[^0-9٠-٩۰-۹.,،٫\-]/g,"").replace(/(?!^)-/g,"");if(c===v)return;
 const p=el.selectionStart,cut=v.length-c.length;el.value=c;try{el.setSelectionRange(Math.max(0,p-cut),Math.max(0,p-cut))}catch(x){}
 if(Date.now()-numT56>2500){numT56=Date.now();toast(t("numOnly"))}},true);
// 2) per-piece pricing in the dimensions list
const sized56=r=>n0(r.l)>0&&n0(r.w)>0,isPc56=r=>r&&r.u==="pc";
const _dimCells56=dimCells;dimCells=function(r){const k=_dimCells56.apply(this,arguments);if(!isPc56(r))return k;const q=Math.floor(n0(r.q));
 return Object.assign({},k,{pp:n0(r.price),lt:n0(r.price)*q})};
function rowsTot56(rows){let q=0,m=0,p=0;(rows||[]).forEach(r=>{const k=dimCells(r),n=Math.floor(n0(r.q));if(sized56(r)){q+=n;m+=k.tot}p+=k.lt});return{q,m,p}}
dimTot=function(){return rowsTot56(dim.rows)};
sheetTot=function(rows){return rowsTot56(rows)};
const _cleanRows56=cleanRows;cleanRows=function(rows){const out=[];(rows||[]).forEach(r=>{if(sized56(r)){const x=_cleanRows56.call(this,[r])[0];if(x){if(isPc56(r))x.u="pc";out.push(x)}}
 else if(isPc56(r)&&(String(r.type||"").trim()||n0(r.price)>0)){const o={type:r.type||"",l:"",w:"",q:Math.max(1,Math.floor(n0(r.q))||1),u:"pc"};if(dimPrice()&&r.price!==""&&r.price!==undefined)o.price=n0(r.price);out.push(o)}});return out};
const _loadPanelsToQ56=loadPanelsToQ;loadPanelsToQ=function(rows,name){return _loadPanelsToQ56.call(this,(rows||[]).filter(sized56),name)};
const uLbl56=r=>isPc56(r)?t("byPc"):t("byM2");
const _renderDim56=renderDim;renderDim=function(){_renderDim56.apply(this,arguments);const tb=$("#dimTbl");if(!tb||!dimPrice())return;
 const hr=tb.querySelector("thead tr");if(hr&&!hr.querySelector(".th-u")){const ths=hr.children;ths[4].insertAdjacentHTML("afterend",`<th class="th-u">${t("pricePer")}</th>`);const pth=hr.children[8];if(pth)pth.textContent=t("unitP")}
 tb.querySelectorAll("tbody tr").forEach((tr,i)=>{const r=dim.rows[i];if(!r||tr.querySelector("[data-g=dimu]"))return;
  tr.children[4].insertAdjacentHTML("afterend",`<td><select data-dr="${i}" data-g="dimu"><option value=""${isPc56(r)?"":" selected"}>${t("byM2")}</option><option value="pc"${isPc56(r)?" selected":""}>${t("byPc")}</option></select></td>`);
  if(isPc56(r)&&!sized56(r))tr.classList.add("pcrow")});
 const ft=tb.querySelector("tfoot tr");if(ft&&!ft.querySelector(".tf-u")){const q=ft.querySelector("#dtq");if(q)q.insertAdjacentHTML("afterend",`<td class="tf-u"></td>`)}
 const tf=tb.querySelector("tfoot");if(tf&&dim.rows.some(r=>isPc56(r)&&n0(r.price)>0))tf.hidden=false};
window.addEventListener("change",e=>{const el=e.target;if(!el||el.dataset.g!=="dimu")return;const r=dim.rows[+el.dataset.dr];if(!r)return;if(el.value==="pc")r.u="pc";else delete r.u;renderDim()},true);
const _dimload56=ACT.dimload;ACT.dimload=function(d){const l=dim.lists[+d.i];const r=_dimload56.apply(this,arguments);if(l)(l.rows||[]).forEach((x,i)=>{if(isPc56(x)&&dim.rows[i])dim.rows[i].u="pc"});renderDim();return r};
const _openSheetInDims56=openSheetInDims;openSheetInDims=function(sid){const s=cl.data&&cl.data.sheets.find(x=>x.id===sid);_openSheetInDims56.apply(this,arguments);
 if(s&&s.status!=="closed"&&mode==="dim"){(s.rows||[]).forEach((x,i)=>{if(isPc56(x)&&dim.rows[i])dim.rows[i].u="pc"});renderDim()}};
// client sheet table + print / PDF with the pricing column and per-piece rows
function rowsDoc56(rows,pr){const u=unitLbl(),T=rowsTot56(rows),H=["#",t("type"),t("len"),t("wid"),t("qty")].concat(pr?[t("pricePer")]:[]).concat([`${t("pcM")} (${u})`,`${t("totM")} (${u})`]).concat(pr?[t("unitP"),t("pcP"),t("lineT")]:[]);
 const R=rows.filter(r=>sized56(r)||isPc56(r)).map((r,i)=>{const k=dimCells(r),s=sized56(r);return[D(i+1),esc(r.type),s?D(r.l):"—",s?D(r.w):"—",D(r.q)].concat(pr?[uLbl56(r)]:[]).concat([s?fmt(k.pc,3):"—",s?fmt(k.tot):"—"]).concat(pr?[r.price===undefined||r.price===""?"":fmt(r.price),fmt(k.pp),fmt(k.lt)]:[])});
 const foot=`<tr><td colspan="4">${t("grand")}</td><td>${D(T.q)}</td>${pr?"<td></td>":""}<td></td><td>${fmt(T.m)}</td>${pr?`<td></td><td></td><td>${fmt(T.p)} ${esc(core.currency)}</td>`:""}</tr>`;return{H,R,foot,T}}
sheetRowsTable=function(rows,pr){const d=rowsDoc56(rows||[],pr);
 return`<div class="gridw"><table class="grid"><thead><tr>${d.H.map(h=>`<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${d.R.map(r=>`<tr>${r.map((c,j)=>`<td${j===0?' class="n"':j>=5?' class="a"':""}>${c}</td>`).join("")}</tr>`).join("")}</tbody><tfoot>${d.foot}</tfoot></table></div>`};
const _docOf56=docOf;docOf=function(kind){
 if(kind==="dims"){const d=rowsDoc56(dim.rows,dimPrice());return{title:t("dimT")+(dim.name?" — "+dim.name:""),cols:d.H.length,html:ptable(d.H,d.R,d.foot)}}
 if(kind==="csheet"&&cl.view&&cl.view.sheet){const s=cl.view.sheet,d=rowsDoc56(s.rows||[],canPrice());return{title:`${cl.view.client} — ${s.name}`,cols:d.H.length,html:ptable(d.H,d.R,d.foot)}}
 return _docOf56.apply(this,arguments)};
// list → order: a per-piece row with sizes is a piece-priced item, without sizes a plain-text item (item + qty + amount)
const _dimToOrder56=dimToOrder55;dimToOrder55=async function(){const src=cleanRows(dim.rows),f0=ordF;await _dimToOrder56.apply(this,arguments);const o=ordF;if(!o||o===f0||o.id||mode!=="ord"||o.items.length!==src.length)return;
 const cnt={};src.filter(sized56).forEach(r=>{const ty=String(r.type||"").trim();if(ty)cnt[ty]=(cnt[ty]||0)+r.q});const gt=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a])[0]||"";o.gtype=gt;
 const pr=r=>dimPrice()&&r.price!==undefined?r.price:"";
 o.items=src.map((r,j)=>{if(!sized56(r))return txItem({d:r.type,q:r.q,pr:pr(r)});const it=o.items[j];it.type=String(r.type||"").trim()===gt?"":r.type;if(isPc56(r)){it.unit="pc";it.pr=pr(r)}return it});saveDraft();renderOrd()};
/* ===== v57: a photo / screenshot of a ruled table (كشف حساب / statement, size list) is read row by row: the grid lines are found,
   erased, every row strip is stacked with white space between rows and read in ONE OCR call (reading the page as a whole merged
   the number columns into nonsense), each word goes to its cell, the header cells are named, and the rows go through the same
   statement parser as PDFs (sizes, qty, type, price, amount, payments, الباقي). Images without such a grid use the sketch reader. ===== */
const TBLH57=[[/امتار|أمتار|متار|مساح/,"إجمالي الأمتار"],[/سعر|عرالمتر/,"سعر المتر"],[/عرض|عوض/,"العرض"],[/طول/,"الطول"],[/عدد/,"العدد"],[/نوع|زجاج|بيان|صنف/,"نوع الزجاج"],
 [/واصل|مدفوع|الواد/,"الواصل"],[/تاريخ|تارىخ/,"التاريخ"],[/باق|متبق/,"الباقي"],[/ملاحظ|ملحوظ/,"ملاحظات"],[/جمال|اجمال|إجمال|جما|قيم|مبلغ/,"الإجمالي"]];
function gridOf57(c){const S=lineSegs(c),W=c.width,H=c.height;const L=S.hs.filter(h=>h.b-h.a>W*.3).sort((a,b)=>a.c-b.c);const ys=[];
 L.forEach(h=>{if(!ys.length||h.c-ys[ys.length-1].c>H*.012)ys.push(h);else if(h.b-h.a>ys[ys.length-1].b-ys[ys.length-1].a)ys[ys.length-1]=h});if(ys.length<6)return null;
 // the table: the longest run of evenly spaced long lines
 const gaps=[];for(let i=1;i<ys.length;i++)gaps.push(ys[i].c-ys[i-1].c);const med=gaps.slice().sort((a,b)=>a-b)[Math.floor(gaps.length/2)];
 let best=[0,0],s=0;for(let i=1;i<=gaps.length;i++){const okG=i<gaps.length&&gaps[i-1]>med*.45&&gaps[i-1]<med*2.6;if(!okG){if(i-1-s>best[1]-best[0])best=[s,i-1];s=i}}
 const rows=ys.slice(best[0],best[1]+1);if(rows.length<6)return null;const y0=rows[0].c,y1=rows[rows.length-1].c,x0=Math.min(...rows.map(r=>r.a)),x1=Math.max(...rows.map(r=>r.b));
 const vx=[];S.vs.filter(v=>v.c>=x0-8&&v.c<=x1+8&&Math.min(v.b,y1)-Math.max(v.a,y0)>(y1-y0)*.5).map(v=>v.c).sort((a,b)=>a-b).forEach(x=>{if(!vx.length||x-vx[vx.length-1]>W*.012)vx.push(x)});
 if(vx.length<4)return null;return{S,rows:rows.map(r=>r.c),cols:vx}}
async function gridRead57(c){const G=gridOf57(c);if(!G)return null;const W=c.width,{S,rows,cols}=G;
 const d=document.createElement("canvas");d.width=W;d.height=c.height;const x=d.getContext("2d");x.drawImage(c,0,0);x.fillStyle="#fff";
 S.hs.forEach(s=>x.fillRect(s.a-2,s.p0-2,s.b-s.a+4,s.p1-s.p0+5));S.vs.forEach(s=>x.fillRect(s.p0-2,s.a-2,s.p1-s.p0+5,s.b-s.a+4));
 const bands=[];for(let i=0;i+1<rows.length;i++){const a=rows[i]+3,b=rows[i+1]-3;if(b-a>=10)bands.push([a,b])}if(bands.length<4)return null;
 const sc=W>1400?.7:1,gap=60,X0=Math.max(0,cols[0]-6),X1=Math.min(W,cols[cols.length-1]+6),bw=X1-X0;
 const st=document.createElement("canvas");st.width=Math.round(bw*sc)+40;st.height=Math.round(bands.reduce((a,[p,q])=>a+(q-p)*sc+gap,gap));
 const y=st.getContext("2d");y.fillStyle="#fff";y.fillRect(0,0,st.width,st.height);y.imageSmoothingQuality="high";let yy=gap;const map=[];
 bands.forEach(([p,q])=>{y.drawImage(d,X0,p,bw,q-p,20,yy,bw*sc,(q-p)*sc);map.push([yy,yy+(q-p)*sc,p]);yy+=(q-p)*sc+gap});
 const t0=performance.now();let o=null;try{o=await _ocrOff47(st)}catch(e){}
 if(typeof ocrLog==="function")try{ocrLog(o&&o.words&&o.words.length?(o.eng||"rapid"):"manual","table",o&&o.err||"",{f:"table",p:1},performance.now()-t0)}catch(e){}
 if(!o||!o.words||!o.words.length)return null;
 const cell=bands.map(()=>cols.slice(1).map(()=>[]));
 o.words.forEach(w=>{const cy=w.y+w.h/2,bi=map.findIndex(m=>cy>=m[0]-gap*.4&&cy<=m[1]+gap*.4);if(bi<0)return;const cx=X0+(w.x+w.w/2-20)/sc,ci=cols.findIndex((v,k)=>k+1<cols.length&&cx>=v&&cx<cols[k+1]);if(ci<0)return;cell[bi][ci].push(Object.assign({},w,{cx}))});
 const txt=cs=>cs.sort((a,b)=>b.cx-a.cx).map(w=>String(w.s).trim()).filter(Boolean).join(" ").trim();const T=cell.map(r=>r.map(txt));
 // header: the row naming most columns (OCR of small header text is often poor, so the numbers decide below)
 const nameOf=s=>{const n=norm(s).replace(/\s+/g,"");if(!n)return"";const hit=TBLH57.find(([re])=>re.test(n));return hit?hit[1]:""};
 const isNumS=s=>/^[-+]?[\d٠-٩][\d٠-٩.,،٫]*$/.test(ND(String(s||"")).replace(/\s/g,""))||/^[\d.,]+$/.test(String(s||"").replace(/\s/g,""));
 let hi=-1,hn=0;T.slice(0,4).forEach((r,i)=>{const n=r.filter(s=>nameOf(s)).length;if(n>hn){hn=n;hi=i}});
 if(hi<0){const k=T.findIndex(r=>r.some(Boolean));if(k>=0&&T[k].filter(isNumS).length<=1)hi=k}
 const head=hi>=0?T[hi].map(nameOf):T[0].map(()=>"");const data=T.slice(hi+1),nc=head.length;
 // numbers decide: amount ≈ a × b × qty × price / 10000 on most rows → length / width / qty / price / amount (+ area ≈ a × b × qty / 100)
 const v=(r,i)=>i<0?1:n0(String(r[i]||"").replace(/[,،](?=\d{3}\b)/g,"")),numCol=i=>data.filter(r=>isNumS(r[i])).length>=Math.max(2,data.filter(r=>r.some(Boolean)).length*.3);
 const N=[...Array(nc).keys()].filter(numCol);let best=null;
 if(N.length>=4){const rowsN=data.filter(r=>N.filter(i=>isNumS(r[i])).length>=4);
  for(const m of N)for(const p of N){if(p===m)continue;for(const a of N){if(a===m||a===p)continue;for(const b of N){if(b<=a||b===m||b===p)continue;for(const q of N.filter(x=>![m,p,a,b].includes(x)).concat([-1])){
   const sc=rowsN.filter(r=>{const A=v(r,a),B=v(r,b),Q=v(r,q),P=v(r,p),M=v(r,m);return A>0&&B>0&&P>0&&M>0&&Q>0&&Q<=500&&Number.isInteger(Q)&&Q<=Math.min(A,B)&&Math.abs(A*B*Q*P/1e4-M)<=Math.max(2,M*.02)}).length;
   if(sc>=2&&(!best||sc>best.sc||(sc===best.sc&&best.q<0&&q>=0)))best={sc,m,p,a,b,q}}}}}}
 if(best&&best.sc>=Math.max(2,data.filter(r=>r.some(Boolean)).length*.3)){const med=i=>{const x=data.map(r=>v(r,i)).filter(z=>z>0).sort((s,t)=>s-t);return x[Math.floor(x.length/2)]||0};
  const[L2,W2]=med(best.a)>=med(best.b)?[best.a,best.b]:[best.b,best.a],role={[L2]:"الطول",[W2]:"العرض",[best.p]:"سعر المتر",[best.m]:"الإجمالي"};if(best.q>=0)role[best.q]="العدد";
  N.forEach(i=>{if(role[i])return;const fit=data.filter(r=>{const A=v(r,L2),B=v(r,W2),Q=v(r,best.q),X=v(r,i);return A>0&&B>0&&X>0&&(Math.abs(A*B*Q/100-X)<=Math.max(.2,X*.02)||Math.abs(A*B*Q/1e4-X)<=Math.max(.02,X*.02))}).length;if(fit>=best.sc*.6)role[i]="إجمالي الأمتار"});
  Object.values(role).forEach(r=>{head.forEach((h,i)=>{if(h===r&&!role[i])head[i]=""})});Object.entries(role).forEach(([i,r])=>{head[+i]=r})}
 const used={};head.forEach((h,i)=>{if(!h)return;if(used[h])head[i]="";else used[h]=1});
 // the description column: the one with the most text cells
 if(!used["نوع الزجاج"]){const tc=[...Array(nc).keys()].filter(i=>!head[i]).map(i=>[i,data.filter(r=>r[i]&&!isNumS(r[i])&&/[\u0600-\u06FFa-z]{2}/i.test(r[i])).length]).sort((a,b)=>b[1]-a[1])[0];if(tc&&tc[1]>=2){head[tc[0]]="نوع الزجاج";used["نوع الزجاج"]=1}}
 if(!used["الطول"]||!used["العرض"])return null;
 // type cells OCR half-read («خطد», empty) take the type used in the same block (blocks end at an empty row): a close match to a
 // repeated type, or the type above and below when those agree
 const ti=head.indexOf("نوع الزجاج"),li=head.indexOf("الطول");if(ti>=0){const key=x=>nameKey(String(x||"")),cnt={};data.forEach(r=>{const k=key(r[ti]);if(k)cnt[k]=(cnt[k]||0)+1});
  const good=Object.keys(cnt).filter(k=>cnt[k]>=2),byKey={};data.forEach(r=>{const k=key(r[ti]);if(good.includes(k)&&!byKey[k])byKey[k]=r[ti]});
  const sized=r=>li>=0&&n0(r[li])>0,near=i=>{let u=null,d=null;for(let j=i-1;j>=0;j--){if(!sized(data[j]))break;if(good.includes(key(data[j][ti]))){u=key(data[j][ti]);break}}for(let j=i+1;j<data.length;j++){if(!sized(data[j]))break;if(good.includes(key(data[j][ti]))){d=key(data[j][ti]);break}}return u&&d&&u!==d?null:u||d};
  data.forEach((r,i)=>{if(!sized(r))return;const k=key(r[ti]);if(good.includes(k))return;let g=k?good.find(x=>lev(k,x)<=2&&Math.abs(k.length-x.length)<=2):null;if(!g){const n=near(i);if(n&&(!k||lev(k,n)<=Math.max(2,Math.floor(n.length/2))))g=n}if(g)r[ti]=byKey[g]})}
 // rebuild the table as a text page (one word per cell, RTL column order) for the statement parser
 const words=[],H=c.height,cw=k=>cols[k+1]-cols[k];
 const put=(s,k,yc)=>{if(!s)return;words.push({s,x:cols[k]+cw(k)*.1,y:yc-12,w:cw(k)*.8,h:24})};
 head.forEach((h,k)=>put(h,k,(bands[hi][0]+bands[hi][1])/2));data.forEach((r,i)=>{const yc=(bands[hi+1+i][0]+bands[hi+1+i][1])/2;r.forEach((s,k)=>{if(head[k])put(s,k,yc)})});
 const res=parseSheet([toPdfPage(words,H)]);return res&&res.rows&&res.rows.length?res:null}
// image import: a ruled table goes straight to the table reader (one OCR call); otherwise the sketch reader as before
const _importImgs57=importImgs55;importImgs55=async function(files){const tbl=[],rest=[],imgs=[];let any=false,res=null;
 toast(t("ocrRun"));ocrBegin();try{for(const f of files){try{const c=await imgCanvas(f);if(gridOf57(c)){if(imgs.length<6)imgs.push(c.toDataURL("image/jpeg",.6));const r=await gridRead57(c);
   if(r){any=true;if(!res)res={rows:[],extraCols:[],stmt:r.stmt||null};res.rows.push(...r.rows);(r.extraCols||[]).forEach(k=>{if(!res.extraCols.includes(k))res.extraCols.push(k)});tbl.push(f)}else rest.push(f)}else rest.push(f)}catch(e){rest.push(f)}}}finally{ocrEnd()}
 if(!any)return _importImgs57.call(this,files);
 if(rest.length)toast(t("tblSome")(D(rest.length)));audit("image import",`${tbl.map(f=>f.name).join(", ")} (${res.rows.length}, table)`);
 rev={name:String(files[0].name||"").replace(/\.(png|jpe?g|bmp|gif|webp|tiff?)$/i,""),rows:res.rows.map(r=>({...r,inc:true,flag:true})),extraCols:res.extraCols,stmt:res.stmt,unit:(res.stmt&&res.stmt.unit)||guessUnit(res.rows),scanned:false,ocr:true,imgs,sw:"",sh:""};
 const cl=res.stmt&&res.stmt.client;if(cl){rev.cl=cl;rev.name=cl}go("rev")};
Object.assign(L.ar,{tblSome:n=>`${n} صورة لم تُقرأ كجدول — أضفها منفصلة.`});Object.assign(L.en,{tblSome:n=>`${n} image(s) not read as a table — add them separately.`});
// scanned PDF of a ruled table: same reader on the rendered pages when the normal pass found nothing
const _importPdf57=importPdf;importPdf=async function(file){await _importPdf57.apply(this,arguments);if(!file||!isPdf55(file)||!HOST||!rev||rev.rows.some(r=>n0(r.l)>0&&n0(r.w)>0))return;
 let P;try{P=await pdfLib()}catch(e){return}try{const doc=await P.getDocument({data:await file.arrayBuffer()}).promise;let res=null;ocrBegin();
  try{for(let n=1;n<=Math.min(doc.numPages,6);n++){const r=await pageCanvas(await doc.getPage(n),2);if(!gridOf57(r.c))continue;const x=await gridRead57(r.c);if(x){if(!res)res={rows:[],extraCols:[],stmt:x.stmt||null};res.rows.push(...x.rows);(x.extraCols||[]).forEach(k=>{if(!res.extraCols.includes(k))res.extraCols.push(k)})}}}finally{ocrEnd()}
  if(!res)return;rev=Object.assign({},rev,{rows:res.rows.map(r=>({...r,inc:true,flag:true})),extraCols:res.extraCols,stmt:res.stmt,unit:(res.stmt&&res.stmt.unit)||guessUnit(res.rows),scanned:false,ocr:true});audit("pdf import",`${file.name} (${res.rows.length}, table)`);if(mode==="rev")renderRev();else go("rev")}catch(e){}};
/* ===== v58: factory account — a carried-forward amount typed by hand for a month REPLACES the automatic one (previous months'
   total − payments). It used to be visible only in edit mode, so a typed 1,000 silently hid a real 60,000 balance. Now the card
   and the ledger always say «يدوي» and show the automatic amount next to it, one button returns to automatic, and typing an
   amount that differs from the automatic one asks first. ===== */
Object.assign(L.ar,{fcManual:"✍️ مكتوب يدويًا",fcAutoIs:a=>`المحسوب تلقائيًا: ${a}`,fcToAuto:"رجوع للحساب التلقائي",
 fcAutoQ:(m,a)=>`إرجاع المُرحّل للحساب التلقائي؟ اليدوي ${m} ← التلقائي ${a}`,fcSetQ:(v,a)=>`المُرحّل المحسوب تلقائيًا من الشهور السابقة = ${a}. كتابة ${v} بدلًا منه ستُلغي الحساب التلقائي لهذا الشهر وما بعده. متأكد؟`,fcMan:"يدوي"});
Object.assign(L.en,{fcManual:"✍️ Typed by hand",fcAutoIs:a=>`Automatic: ${a}`,fcToAuto:"Back to automatic",
 fcAutoQ:(m,a)=>`Return the carried amount to automatic? Typed ${m} → automatic ${a}`,fcSetQ:(v,a)=>`The automatic carried amount from previous months is ${a}. Typing ${v} replaces it for this month and the next ones. Sure?`,fcMan:"typed"});
// the carried amount this month would have without a hand-typed value for this month
function fcAuto58(ym){const keep=fcarry;try{fcarry=Object.assign({},keep||{});delete fcarry[ym];return facMonth(ym).carry}finally{fcarry=keep}}
const fcManual58=ym=>fcarry&&fcarry[ym]!==undefined&&fcarry[ym]!==""&&fcarry[ym]!==null;
const _drawFac58=drawFac;drawFac=function(){const r=_drawFac58.apply(this,arguments);try{if(facSub!=="acc")return r;const v=$("#pageView"),ym=facF.ym||lym();if(!v||!fcManual58(ym))return r;
 const auto=fcAuto58(ym),cards=[...v.querySelectorAll(".kpi5 .st")],c=cards.find(x=>x.textContent.includes(t("carryIn")));
 if(c&&!c.querySelector(".fcman")){c.classList.add("fcm");c.insertAdjacentHTML("beforeend",`<small class="fcman" style="display:block;color:#b45309;font-weight:600">${t("fcManual")} · ${t("fcAutoIs")(fmt(auto))}</small>${allowed("fac")?`<button class="ghost sm2" data-act="fcarryauto" style="margin-top:4px">↺ ${t("fcToAuto")}</button>`:""}`)}
 v.querySelectorAll("table.fstm tbody tr.ob td b").forEach(b=>{if(b.textContent.trim()===t("carryIn"))b.insertAdjacentHTML("afterend",` <small style="color:#b45309">(${t("fcMan")} · ${t("fcAutoIs")(fmt(auto))})</small>`)})}catch(e){}return r};
async function fcSet58(ym,raw){const old=fcarry[ym];const r=await rmw("faccarry",{},o=>{if(raw==="")delete o[ym];else o[ym]=n0(raw);return o});if(r)fcarry=r;
 audit("factory carry",`${ym}: ${old===undefined?"auto":fmt(old)} → ${raw===""?"auto":fmt(n0(raw))}`);drawFac()}
Object.assign(ACT,{fcarryauto:async()=>{if(!me||!allowed("fac"))return;const ym=facF.ym||lym();if(!fcManual58(ym))return;
 if(!(await askConfirm(t("fcAutoQ")(fmt(n0(fcarry[ym])),fmt(fcAuto58(ym))),t("fcToAuto"))))return;await fcSet58(ym,"")}});
// typing a carried amount: ask when it differs from the automatic one (the old handler is skipped; this one saves)
window.addEventListener("change",async e=>{const el=e.target;if(!el||el.id!=="fcarry"||!me||!allowed("fac"))return;e.stopImmediatePropagation();
 const ym=facF.ym||lym(),raw=el.value.trim(),cur=fcarry[ym];if(raw===""){if(cur!==undefined)await fcSet58(ym,"");return}
 if(cur!==undefined&&Math.abs(n0(cur)-n0(raw))<.005)return;const auto=fcAuto58(ym);
 if(Math.abs(auto-n0(raw))>.5&&!(await askConfirm(t("fcSetQ")(fmt(n0(raw)),fmt(auto)),t("save")))){el.value=cur===undefined?"":cur;return}
 await fcSet58(ym,raw)},true);
const _facDoc58=facDoc;facDoc=function(){const d=_facDoc58.apply(this,arguments);try{const ym=facF.ym||lym();if(d&&fcManual58(ym))d.html=d.html.replace("<b>"+t("carryIn")+"</b>","<b>"+t("carryIn")+"</b> ("+t("fcMan")+")")}catch(e){}return d};
/* ===== v59: Save & Backup → «أرقام الأوامر»: every order that took a private order number (shop, other clients, archive), sorted
   by number, with search / month filter, print + PDF, and «عرض» that opens the order in the Orders page. ===== */
Object.assign(L.ar,{onT:"🔢 أرقام الأوامر",onBack:"⬅ الحفظ والنسخ",onHint:"كل الأوامر التي أخذت رقم أمر خاص، مرتبة بالرقم. «عرض» يفتح الأمر في صفحة الأوامر.",onAllM:"كل الشهور",
 onCnt:(n,mx)=>`${n} أمر · أكبر رقم ${mx}`,onNone:"لا توجد أوامر بأرقام.",onCat:"التصنيف",onSrch:"ابحث برقم الأمر أو اسم العميل",onDocT:"أرقام الأوامر"});
Object.assign(L.en,{onT:"🔢 Order numbers",onBack:"⬅ Storage & backups",onHint:"Every order that took a private order number, sorted by number. «View» opens it in the Orders page.",onAllM:"All months",
 onCnt:(n,mx)=>`${n} orders · highest no. ${mx}`,onNone:"No numbered orders.",onCat:"Category",onSrch:"Search by order no. or client",onDocT:"Order numbers"});
let stgSub="",onF={q:"",ym:""},onArch=[];
async function onList59(){await loadSord();try{onArch=await dbGet("sarch",[])}catch(e){onArch=[]}
 const all=sord.map(o=>({o,arch:false})).concat((onArch||[]).map(o=>({o,arch:true}))).filter(x=>String(x.o.no||"").trim()!=="");
 const q=norm(onF.q||"");return all.filter(x=>(!onF.ym||ymOf(x.o.date)===onF.ym)&&(!q||norm([x.o.no,x.o.client].join(" ")).includes(q)))
  .sort((a,b)=>{const na=onNum(a.o.no),nb=onNum(b.o.no);if(na!==null&&nb!==null&&na!==nb)return na-nb;if(na===null!==(nb===null))return na===null?1:-1;return String(a.o.no).localeCompare(String(b.o.no),undefined,{numeric:true})||String(a.o.date).localeCompare(String(b.o.date))})}
const onCatL=x=>x.arch?t("oc_arch"):ocLbl(x.o);
function onRows59(L2,html){const pr=canPrice();return L2.map(x=>{const o=x.o;return[esc(D(o.no)),esc(o.client||"—"),D(o.date||""),esc(onCatL(x)),D(n0(o.pcs)),fmt(n0(o.m2))].concat(pr?[fmt(n0(o.ctot))]:[])
 .concat(html?[`<button class="ghost sm2" data-act="onview" data-id="${esc(o.id)}" data-arch="${x.arch?1:""}">👁 ${t("oViewB")}</button>`]:[])})}
const onHead59=()=>[t("ordNo"),t("oClient"),t("oDate"),t("onCat"),t("piece"),t("uM2")].concat(canPrice()?[t("sTot")]:[]);
async function renderOnums59(){const v=$("#pageView");if(!v)return;const L2=await onList59();if(mode!=="stg"||stgSub!=="nums")return;
 const mx=L2.reduce((a,x)=>{const n=onNum(x.o.no);return n!==null&&n>a?n:a},0),months=[...new Set(sord.concat(onArch||[]).filter(o=>String(o.no||"").trim()).map(o=>ymOf(o.date)).filter(Boolean))].sort().reverse(),H=onHead59(),R=onRows59(L2,true);
 v.innerHTML=`<div class="card"><div class="hh"><h2>${t("onT")}</h2><div class="hb"><button class="ghost" data-act="onback">${t("onBack")}</button><button class="ghost" data-act="onprint">🖨 ${t("print")}</button><button class="ghost" data-act="onpdf">📄 PDF</button></div></div>
 <p class="hint">${t("onHint")}</p><div class="tb"><input type="search" id="onq" class="grow" placeholder="${t("onSrch")}" value="${esc(onF.q)}"><select id="onym"><option value="">${t("onAllM")}</option>${months.map(m=>`<option value="${m}"${onF.ym===m?" selected":""}>${ymLbl(m)}</option>`).join("")}</select><span class="chip">${t("onCnt")(D(L2.length),D(mx))}</span></div>
 <div class="gridw"><table class="grid" id="onTbl"><thead><tr>${H.map(h=>`<th>${esc(h)}</th>`).join("")}<th class="no-print"></th></tr></thead><tbody>${R.map(r=>`<tr>${r.map((c,i)=>`<td${i===r.length-1?' class="no-print"':i>=4?' class="a"':""}>${c}</td>`).join("")}</tr>`).join("")||`<tr><td colspan="${H.length+1}" class="empty">${t("onNone")}</td></tr>`}</tbody></table></div></div>`}
const _renderStg59=renderStg;renderStg=async function(){if(mode==="stg"&&stgSub==="nums")return renderOnums59();const r=await _renderStg59.apply(this,arguments);
 const v=$("#pageView");if(mode==="stg"&&v&&!v.querySelector("#onTab"))v.insertAdjacentHTML("afterbegin",`<div class="card no-print" id="onTab"><div class="hh"><h2>${t("onT")}</h2><div class="hb"><button class="big sm" data-act="onopen">${t("onT")} ←</button></div></div><p class="hint">${t("onHint")}</p></div>`);return r};
const _docOf59=docOf;docOf=function(kind){if(kind!=="onums")return _docOf59.apply(this,arguments);const L2=onList59Sync(),f=[onF.ym?ymLbl(onF.ym):t("onAllM"),onF.q&&`«${onF.q}»`].filter(Boolean).join(" · ");
 return{title:`${t("onDocT")} — ${f}`,cols:onHead59().length,html:ptable(onHead59(),onRows59(L2,false))}};
let onLast59=[];const onList59Sync=()=>onLast59;
const _onList59=onList59;onList59=async function(){const L2=await _onList59();onLast59=L2;return L2};
Object.assign(ACT,{onopen:()=>{stgSub="nums";renderStg()},onback:()=>{stgSub="";renderStg()},
 onprint:async()=>{await onList59();printNow("onums");audit("order numbers print",String(onLast59.length))},
 onpdf:async()=>{await onList59();const o=prepDoc("onums"),d=docOf("onums");audit("order numbers pdf",String(onLast59.length));
  if(window.chrome&&window.chrome.webview){window.chrome.webview.postMessage("pdf|"+o+"|onums|"+(core.pdfDir||"")+"|"+fsafe(d.title));setTimeout(endDoc,30000)}else{toast(t("pdfBrowser"));window.print();endDoc()}},
 onview:d=>{if(d.arch){stgSub="";archOpen(d.id,false)}else{stgSub="";ordOpen(d.id)}}});
let onT59=0;window.addEventListener("input",e=>{const el=e.target;if(!el||el.id!=="onq")return;onF.q=el.value;clearTimeout(onT59);onT59=setTimeout(async()=>{await renderOnums59();const i=$("#onq");if(i){i.focus();i.setSelectionRange(i.value.length,i.value.length)}},250)},true);
window.addEventListener("change",e=>{const el=e.target;if(!el||el.id!=="onym")return;onF.ym=el.value;renderOnums59()},true);
// leaving the page closes the numbers list, so the menu always opens Save & Backup itself
const _go59=go;go=function(m){if(m!=="stg"||mode!=="stg")stgSub="";return _go59.apply(this,arguments)};
/* ===== v60: (1) factory account table total = the balance (carried + this month's rows − payments), the month's orders total
   below it; (2) Vodafone Cash (shop wallet) payment «+1% للمحفظة» (green): the client is credited the amount typed, the wallet
   gets the amount the client actually sent (amount ÷ 0.99) — the difference is its own wallet line, so editing it never touches
   the client account; (3) backup: a full backup on the first opening of every day (named by date + time, last 30 kept); the
   cache is never cleared. ===== */
Object.assign(L.ar,{facBalT:"الإجمالي (الرصيد)",facBalAll:"كل الأنواع",facOrdM:"منها أوامر الشهر",p1L:"+1% للمحفظة",p1Prev:(n,g,b)=>`العميل: ${n} · المحفظة: ${g} (+${b})`,
 p1Desc:n=>`+1% فرق تحويل — ${n}`,p1Note:"فرق 1% فودافون كاش",bkDaily:"🗂 نسخة احتياطية كاملة تلقائيًا مع أول فتح للبرنامج كل يوم (باسم التاريخ والوقت، يُحتفظ بآخر 30). الكاش لا يُمسح."});
Object.assign(L.en,{facBalT:"Total (balance)",facBalAll:"all types",facOrdM:"of which this month's orders",p1L:"+1% to wallet",p1Prev:(n,g,b)=>`Client: ${n} · Wallet: ${g} (+${b})`,
 p1Desc:n=>`+1% transfer difference — ${n}`,p1Note:"Vodafone Cash 1% difference",bkDaily:"🗂 Full backup automatically on the first opening of each day (named by date and time, last 30 kept). The cache is never cleared."});
// (1) factory account footer
const _drawFac60=drawFac;drawFac=function(){const r=_drawFac60.apply(this,arguments);try{if(facSub!=="acc")return r;const tf=document.querySelector("#pageView table.fstm tfoot tr");if(!tf||tf.dataset.bal)return r;
 const ym=facF.ym||lym(),M=facMonth(ym),c=[...tf.children];if(c.length<5)return r;const ordTxt=c[4].innerHTML,flt=!!(facF.t||facF.n||facF.ag);tf.dataset.bal="1";
 c[0].innerHTML=`<b>${t("facBalT")}</b>${flt?` <small>(${t("facBalAll")})</small>`:""}`;c[4].innerHTML=`<b>${fmt(M.rem)} ${esc(core.currency)}</b>`;
 tf.insertAdjacentHTML("afterend",`<tr class="facordm"><td colspan="3"><small>${t("facOrdM")}</small></td><td></td><td></td><td></td><td><small>${ordTxt}</small></td>${"<td></td>".repeat(c.length-5)}</tr>`)}catch(e){}return r};
// (2) +1% to the shop wallet
const p1Gross=a=>+(n0(a)/0.99).toFixed(2),p1Bonus=a=>+(p1Gross(a)-n0(a)).toFixed(2);
function p1Ui(mId,aId,lId,cbId,sId){const m=$(mId),l=$(lId);if(!m||!l)return;l.hidden=m.value!=="vf_shop";const cb=$(cbId);if(l.hidden&&cb)cb.checked=false;const a=n0(($(aId)||{}).value),s=$(sId);
 if(s)s.textContent=cb&&cb.checked&&a>0?t("p1Prev")(fmt(a),fmt(p1Gross(a)),fmt(p1Bonus(a))):""}
const p1UiCl=()=>p1Ui("#payM","#payAmt","#payP1L","#payP1","#payP1S"),p1UiRc=()=>p1Ui("#rpM","#rpAmt","#rpP1L","#rpP1","#rpP1S");
const p1Box=(id)=>`<label class="chkl" id="${id}L" hidden style="color:#15803d;font-weight:700"><input type="checkbox" id="${id}"> ${t("p1L")}</label><span class="hint" id="${id}S" style="color:#15803d"></span>`;
const _renderClBody60=renderClBody;renderClBody=function(){const r=_renderClBody60.apply(this,arguments);const m=$("#payM");if(m&&!$("#payP1L")){const after=$("#payNetS")||$("#payFeeL")||m;after.insertAdjacentHTML("afterend",p1Box("payP1"));p1UiCl()}return r};
const _renderRcv60=renderRcv;renderRcv=async function(){const r=await _renderRcv60.apply(this,arguments);const m=$("#rpM");if(m&&!$("#rpP1L")){m.insertAdjacentHTML("afterend",p1Box("rpP1"));p1UiRc()}return r};
window.addEventListener("change",e=>{const id=e.target&&e.target.id;if(id==="payP1"&&e.target.checked){const f=$("#payFee");if(f&&f.checked){f.checked=false;if(typeof payFeeUi==="function")payFeeUi()}}
 if(id==="payFee"&&e.target.checked){const p=$("#payP1");if(p)p.checked=false}
 if(id==="payM"||id==="payP1"||id==="payFee")setTimeout(p1UiCl,0);if(id==="rpM"||id==="rpP1")p1UiRc()},true);
window.addEventListener("input",e=>{const id=e.target&&e.target.id;if(id==="payAmt")p1UiCl();if(id==="rpAmt")p1UiRc()},true);
async function p1Add(cid,name,a,ts){const b=p1Bonus(a);if(!(b>0))return;const t0=new Date(Date.parse(ts)+1).toISOString();
 await rmw("colls",[],x=>{x.push({ts:t0,cid:"",client:t("p1Desc")(name),amt:b,method:"vf_shop",note:t("p1Note"),by:me.username,p1:true,p1Of:cid,p1Ts:ts});return x});
 audit("wallet +1%",`${name}: ${fmt(a)} → ${fmt(p1Gross(a))} (+${fmt(b)})`)}
const p1Last=async(cid,a)=>{const co=await dbGet("colls",[]);return co.filter(x=>x.cid===cid&&Math.abs(n0(x.amt)-a)<.005&&x.by===me.username&&!x.p1).sort((p,q)=>String(q.ts).localeCompare(String(p.ts)))[0]};
const _acPay60=acPay;acPay=async function(){const on=$("#payP1")&&$("#payP1").checked&&$("#payM")&&$("#payM").value==="vf_shop",a=n0(($("#payAmt")||{}).value),cid=cl.cur,c=clients.find(x=>x.id===cid);
 if(on){const f=$("#payFee");if(f)f.checked=false}const t0=Date.now();await _acPay60.apply(this,arguments);if(!on||!(a>0))return;const x=await p1Last(cid,a);if(x&&Date.parse(x.ts)>=t0-2000){await p1Add(cid,c?c.name:"",a,x.ts);if(mode==="cl")renderClBody()}};
const _rcvPay60=rcvPay;rcvPay=async function(){const on=$("#rpP1")&&$("#rpP1").checked&&$("#rpM")&&$("#rpM").value==="vf_shop",a=n0(($("#rpAmt")||{}).value),cid=($("#rpCl")||{}).value,c=clients.find(x=>x.id===cid);
 const t0=Date.now();await _rcvPay60.apply(this,arguments);if(!on||!(a>0)||!c)return;const x=await p1Last(cid,a);if(x&&Date.parse(x.ts)>=t0-2000){await p1Add(cid,c.name,a,x.ts);await renderRcv()}};
// (3) daily backup on the first opening of the day; no cache cleanup
maintenance=async function(){if(!HOST||!me)return;const b=await dbGet("bk",{}),today=lymd();if(b.day===today)return;const r=await backupNow();
 if(r&&r.ok){b.day=today;b.full=ymd();dbSet("bk",b,true);audit("backup auto",r.name)}};
const _renderStg60=renderStg;renderStg=async function(){const r=await _renderStg60.apply(this,arguments);try{if(mode!=="stg"||stgSub)return r;const v=$("#pageView");if(!v||v.querySelector("#bkDailyN"))return r;
 const b=v.querySelector('[data-act="stgbk"]'),card=b?b.closest(".card"):null;if(card){const h=card.querySelector(".hh")||card.firstElementChild;h.insertAdjacentHTML("afterend",`<p class="hint" id="bkDailyN"><b>${t("bkDaily")}</b></p>`)}}catch(e){}return r};
const _renderAdm60=renderAdm;renderAdm=function(){const r=_renderAdm60.apply(this,arguments);["#cs_bk","#cs_cl"].forEach(s=>{const i=document.querySelector("#pageView "+s),l=i&&i.closest("label");if(l)l.hidden=true});return r};
/* ===== v61: wallet edit mode — the long orange hint is gone; every received payment row has the green «+1%» box too (adds / removes
   the transfer difference as its own wallet line, so an old payment can be corrected); the red box is labelled «رسوم 1%». A payment
   amount changed in edit mode re-computes its +1% line. ===== */
Object.assign(L.ar,{p1Row:"+1%",feeRow:"رسوم 1%",p1On:(n,b)=>`تمت إضافة +1% (${b}) لمحفظة ${n}`,p1Off:"تم حذف +1%"});
Object.assign(L.en,{p1Row:"+1%",feeRow:"1% fee",p1On:(n,b)=>`+1% (${b}) added to the wallet for ${n}`,p1Off:"+1% removed"});
const _renderRcv61=renderRcv;renderRcv=async function(){const r=await _renderRcv61.apply(this,arguments);try{if(mode!=="rcv"||rcvPM!=="vf_shop")return r;const v=$("#pageView");if(!v)return r;
 v.querySelectorAll(".alert.orange").forEach(a=>{if(a.textContent.includes(t("vfEdHint").slice(0,20)))a.remove()});
 v.querySelectorAll("table.vfl label.vff").forEach(l=>{if(!l.dataset.lb){l.dataset.lb="1";l.lastChild.textContent=" "+t("feeRow")}});
 if(!vfEdAll)return r;const co=await dbGet("colls",[]);
 v.querySelectorAll('table.vfl input[data-vfc][data-f="amt"]').forEach(inp=>{const key=inp.dataset.vfc,x=co.find(y=>!y.carry&&vfKey(y)===key);if(!x||x.p1||!x.cid)return;const tr=inp.closest("tr");if(!tr||tr.querySelector("[data-p1k]"))return;
  const on=co.some(y=>y.p1&&y.p1Ts===x.ts),cell=tr.querySelector("label.vff")?tr.querySelector("label.vff").parentElement:tr.children[4];
  if(cell)cell.insertAdjacentHTML("afterbegin",`<label class="chkl" style="color:#15803d;font-weight:700;margin-inline-end:8px"><input type="checkbox" data-p1k="${esc(key)}"${on?" checked":""}> ${t("p1Row")}</label>`)})}catch(e){}return r};
window.addEventListener("change",async e=>{const el=e.target;if(!el||!el.dataset||el.dataset.p1k==null||!me)return;e.stopImmediatePropagation();const key=el.dataset.p1k,co=await dbGet("colls",[]),x=co.find(y=>!y.carry&&vfKey(y)===key);if(!x)return;
 if(el.checked){if(!co.some(y=>y.p1&&y.p1Ts===x.ts)){await p1Add(x.cid,x.client,n0(x.amt),x.ts);toast(t("p1On")(x.client,fmt(p1Bonus(x.amt))))}}
 else{let rm=null;await rmw("colls",[],a=>{rm=a.find(y=>y.p1&&y.p1Ts===x.ts);return rm?a.filter(y=>y!==rm):undefined});if(rm){audit("wallet +1% removed",`${x.client}: ${fmt(rm.amt)}`);toast(t("p1Off"))}}
 await renderRcv()},true);
// a payment amount edited in the wallet: its +1% line follows
window.addEventListener("change",e=>{const el=e.target;if(!el||!el.dataset||el.dataset.vfc==null||el.dataset.f!=="amt")return;const key=el.dataset.vfc;
 setTimeout(async()=>{const co=await dbGet("colls",[]),x=co.find(y=>!y.carry&&vfKey(y)===key);if(!x||x.p1)return;const b=p1Bonus(x.amt);
  const r=await rmw("colls",[],a=>{const p=a.find(y=>y.p1&&y.p1Ts===x.ts);if(!p||Math.abs(n0(p.amt)-b)<.005)return undefined;p.amt=b;p.uby=me.username;p.uts=new Date().toISOString();return a});if(r&&mode==="rcv")renderRcv()},900)},true);
/* ===== v62: «كلام عادي» rows are called «بيان»; the green +1% stays in the wallet edit mode only (removed from the client page and
   Receivables forms); a client payment with «رسوم تحويل 1%» credits the client amount − 1% but enters the wallet in full (the wallet
   no longer deducts that 1%); the red 1% box stays on wallet expenses only. ===== */
Object.assign(L.ar,{rowTxt:"✏️ بيان",manExt:"بيان"});Object.assign(L.en,{rowTxt:"✏️ Statement line",manExt:"Statement line"});
(()=>{const st=document.createElement("style");st.textContent="#payP1L,#payP1S,#rpP1L,#rpP1S{display:none!important}";document.head.appendChild(st)})();
window.addEventListener("change",e=>{const el=e.target;if(el&&(el.id==="payP1"||el.id==="rpP1")&&el.checked)el.checked=false},true);
const _vfFee62=vfFee;vfFee=function(x){if(x&&typeof x==="object"&&"cid" in x)return 0;return _vfFee62.apply(this,arguments)};
const _renderRcv62=renderRcv;renderRcv=async function(){const r=await _renderRcv62.apply(this,arguments);try{if(mode!=="rcv"||rcvPM!=="vf_shop"||!vfEdAll)return r;
 document.querySelectorAll('#pageView table.vfl label.vff input[data-vfc]').forEach(i=>{const l=i.closest("label");if(l)l.remove()})}catch(e){}return r};
/* ===== v63: wallet (فودافون كاش حساب المحل) — (1) edit mode has both boxes on every client payment row: green «+1%» (adds the
   difference to the wallet) and red «−1%» (takes 1% of the payment out of the wallet as its own expense line); neither touches the
   client account. (2) The wallet's «مُرحّل من الشهور السابقة» can be typed in edit mode by every role that opens Receivables, the
   Accountant included: a typed amount replaces the automatic one for that month (and later months build on it), is always flagged
   with the automatic amount beside it, asks first when it differs, and «رجوع للحساب التلقائي» removes it. ===== */
Object.assign(L.ar,{m1Row:"−1%",m1Desc:n=>`−1% رسوم تحويل — ${n}`,m1On:(n,b)=>`تم خصم 1% (${b}) من المحفظة — ${n}`,m1Off:"تم حذف −1%",
 vcPh:"تلقائي",vcSetQ:(v,a)=>`المُرحّل المحسوب تلقائيًا للمحفظة = ${a}. كتابة ${v} بدلًا منه ستُستخدم لهذا الشهر وما بعده. متأكد؟`,vcAutoQ:(m,a)=>`إرجاع مُرحّل المحفظة للحساب التلقائي؟ اليدوي ${m} ← التلقائي ${a}`});
Object.assign(L.en,{m1Row:"−1%",m1Desc:n=>`−1% transfer fee — ${n}`,m1On:(n,b)=>`1% (${b}) taken out of the wallet — ${n}`,m1Off:"−1% removed",
 vcPh:"automatic",vcSetQ:(v,a)=>`The wallet's automatic carried amount is ${a}. Typing ${v} replaces it for this month and the next ones. Sure?`,vcAutoQ:(m,a)=>`Return the wallet's carried amount to automatic? Typed ${m} → automatic ${a}`});
// ---- (1) red −1% on wallet payment rows ----
const _renderRcv63=renderRcv;renderRcv=async function(){const r=await _renderRcv63.apply(this,arguments);try{if(mode!=="rcv"||rcvPM!=="vf_shop"||!vfEdAll)return r;const co=await dbGet("colls",[]),vf=await dbGet("vfexp",[]);
 document.querySelectorAll("#pageView [data-p1k]").forEach(g=>{const key=g.dataset.p1k,x=co.find(y=>!y.carry&&vfKey(y)===key),gl=g.closest("label");if(!x||!gl||gl.parentElement.querySelector("[data-m1k]"))return;
  const on=vf.some(e=>e.m1Ts===x.ts);gl.insertAdjacentHTML("afterend",`<label class="chkl" style="color:#b91c1c;font-weight:700;margin-inline-end:8px"><input type="checkbox" data-m1k="${esc(key)}"${on?" checked":""}> ${t("m1Row")}</label>`)})}catch(e){}return r};
async function m1Set(x,on){if(on){const vf=await dbGet("vfexp",[]);if(vf.some(e=>e.m1Ts===x.ts))return;
  await rmw("colls",[],a=>{const p=a.find(y=>y.p1&&y.p1Ts===x.ts);return p?a.filter(y=>y!==p):undefined});
  const e={id:uidn(),date:lymd(x.ts),amt:vfFeeOf(x.amt),desc:t("m1Desc")(x.client),by:me.username,ts:new Date().toISOString(),m1Ts:x.ts};await rmw("vfexp",[],a=>a.concat([e]));
  audit("wallet −1%",`${x.client}: ${fmt(x.amt)} − ${fmt(e.amt)}`);toast(t("m1On")(x.client,fmt(e.amt)))}
 else{let rm=null;await rmw("vfexp",[],a=>{rm=a.find(e=>e.m1Ts===x.ts);return rm?a.filter(e=>e!==rm):undefined});if(rm){audit("wallet −1% removed",`${x.client}: ${fmt(rm.amt)}`);toast(t("m1Off"))}}}
window.addEventListener("change",async e=>{const el=e.target;if(!el||!el.dataset||el.dataset.m1k==null||!me)return;e.stopImmediatePropagation();const key=el.dataset.m1k,co=await dbGet("colls",[]),x=co.find(y=>!y.carry&&vfKey(y)===key);if(!x)return;
 await m1Set(x,el.checked);await renderRcv()},true);
// green +1% ticked → the red line of the same payment goes (the two never stack)
window.addEventListener("input",e=>{const el=e.target;if(!el||!el.dataset||el.dataset.p1k==null||el.checked!==true)return;const key=el.dataset.p1k;
 setTimeout(async()=>{const co=await dbGet("colls",[]),x=co.find(y=>!y.carry&&vfKey(y)===key);if(!x)return;const vf=await dbGet("vfexp",[]);if(vf.some(z=>z.m1Ts===x.ts)&&co.some(y=>y.p1&&y.p1Ts===x.ts)){await m1Set(x,false);if(mode==="rcv")renderRcv()}},1200)},true);
// a payment amount edited in the wallet: its −1% line follows
window.addEventListener("change",e=>{const el=e.target;if(!el||!el.dataset||el.dataset.vfc==null||el.dataset.f!=="amt")return;const key=el.dataset.vfc;
 setTimeout(async()=>{const co=await dbGet("colls",[]),x=co.find(y=>!y.carry&&vfKey(y)===key);if(!x)return;const b=vfFeeOf(x.amt);
  const r=await rmw("vfexp",[],a=>{const p=a.find(z=>z.m1Ts===x.ts);if(!p||Math.abs(n0(p.amt)-b)<.005)return undefined;p.amt=b;p.uby=me.username;p.uts=new Date().toISOString();return a});if(r&&mode==="rcv")renderRcv()},1000)},true);
// ---- (2) typed carried amount for the wallet ----
let vcarry={};
function vcEvents(co,vf){return co.filter(x=>pmOf(x)==="vf_shop").map(x=>({m:ymOf(lymd(x.ts)),v:n0(x.amt)-vfFee(x)})).concat(vf.map(e=>({m:ymOf(e.date),v:-n0(e.amt)-vfFee(e)})))}
const vcAuto0=(ev,ym)=>ev.filter(e=>e.m<ym).reduce((a,e)=>a+e.v,0);
function vcDelta(ev,ym,map){const ks=Object.keys(map||{}).filter(k=>k<=ym&&map[k]!==""&&map[k]!=null).sort();if(!ks.length)return 0;const o=ks[ks.length-1];return n0(map[o])-vcAuto0(ev,o)}
const vcOpen=(ev,ym,map)=>vcAuto0(ev,ym)+vcDelta(ev,ym,map);
const vcAutoFor=(ev,ym)=>{const m=Object.assign({},vcarry);delete m[ym];return vcOpen(ev,ym,m)};
const vcMan=ym=>vcarry&&vcarry[ym]!==undefined&&vcarry[ym]!==""&&vcarry[ym]!==null;
const _renderRcvPM63=renderRcvPM;renderRcvPM=async function(co){vcarry=await dbGet("vfcarry",{});const r=await _renderRcvPM63.apply(this,arguments);try{
 if(rcvPM!=="vf_shop")return r;const v=$("#pageView"),ym=rcvYM||lym(),cur=esc(core.currency),vf=await dbGet("vfexp",[]),all=co||await dbGet("colls",[]),ev=vcEvents(all,vf);
 const dYm=vcDelta(ev,ym,vcarry),last=Object.keys(vcarry).filter(k=>vcarry[k]!==""&&vcarry[k]!=null).sort().pop(),dAll=last?vcDelta(ev,last,vcarry):0,tbl=v.querySelector("table.vfl");if(!tbl)return r;
 const st=tbl.closest(".card")?[...tbl.closest(".card").querySelectorAll(".stats .st")]:[],num=s=>n0(String(s||"").replace(/[^\d.\-]/g,""));
 if(dYm||dAll){if(st[0]){const b=st[0].querySelector("b");b.innerHTML=`${fmt(num(b.textContent)+dAll)} <small>${cur}</small>`}if(st[4]){const b=st[4].querySelector("b");b.textContent=fmt(num(b.textContent)+dYm)}
  tbl.querySelectorAll("tbody tr").forEach(tr=>{const c=tr.children[5];if(!c)return;const b=c.querySelector("b")||c;if(b.querySelector("input"))return;const t0=b.textContent.trim();if(t0)b.textContent=fmt(num(t0)+dYm)});
  const fc=tbl.querySelector("tfoot tr");if(fc&&fc.children[4])fc.children[4].textContent=`${fmt(num(fc.children[4].textContent)+dAll)} ${core.currency}`}
 const oc=st[4];if(!oc)return r;const auto=vcAutoFor(ev,ym);
 if(vfEdAll&&allowed("rcv")&&!oc.querySelector("#vcarry"))oc.insertAdjacentHTML("beforeend",`<input type="text" inputmode="decimal" id="vcarry" class="fe" placeholder="${t("vcPh")}" value="${vcMan(ym)?vcarry[ym]:""}" style="margin-top:4px">`);
 if(vcMan(ym)&&!oc.querySelector(".fcman")){oc.insertAdjacentHTML("beforeend",`<small class="fcman" style="display:block;color:#b45309;font-weight:600">${t("fcManual")} · ${t("fcAutoIs")(fmt(auto))}</small>${allowed("rcv")?`<button class="ghost sm2" data-act="vcarryauto" style="margin-top:4px">↺ ${t("fcToAuto")}</button>`:""}`);
  const ob=tbl.querySelector("tbody tr.ob td:nth-child(2)");if(ob)ob.insertAdjacentHTML("beforeend",` <small style="color:#b45309">(${t("fcMan")} · ${t("fcAutoIs")(fmt(auto))})</small>`)}}catch(e){}return r};
async function vcSet(ym,raw){const old=vcarry[ym];const r=await rmw("vfcarry",{},o=>{if(raw==="")delete o[ym];else o[ym]=n0(raw);return o});if(r)vcarry=r;
 audit("wallet carry",`${ym}: ${old===undefined?"auto":fmt(old)} → ${raw===""?"auto":fmt(n0(raw))}`);await renderRcv()}
Object.assign(ACT,{vcarryauto:async()=>{if(!me||!allowed("rcv"))return;const ym=rcvYM||lym();if(!vcMan(ym))return;const ev=vcEvents(await dbGet("colls",[]),await dbGet("vfexp",[]));
 if(!(await askConfirm(t("vcAutoQ")(fmt(n0(vcarry[ym])),fmt(vcAutoFor(ev,ym))),t("fcToAuto"))))return;await vcSet(ym,"")}});
window.addEventListener("change",async e=>{const el=e.target;if(!el||el.id!=="vcarry"||!me||!allowed("rcv"))return;e.stopImmediatePropagation();const ym=rcvYM||lym(),raw=el.value.trim(),cur=vcarry[ym];
 if(raw===""){if(cur!==undefined)await vcSet(ym,"");return}if(cur!==undefined&&Math.abs(n0(cur)-n0(raw))<.005)return;
 const ev=vcEvents(await dbGet("colls",[]),await dbGet("vfexp",[])),auto=vcAutoFor(ev,ym);
 if(Math.abs(auto-n0(raw))>.5&&!(await askConfirm(t("vcSetQ")(fmt(n0(raw)),fmt(auto)),t("save")))){el.value=cur===undefined?"":cur;return}await vcSet(ym,raw)},true);
/* ===== v64: (1) payment receipt («إيصال استلام») — print / PDF for any received payment: client page card «إيصالات الدفع» and a
   button on every row of Receivables «حركات التحصيل»; (2) orders: print / PDF on the order form (new or saved, prints what is on the
   screen) and on every row of the orders list. ===== */
Object.assign(L.ar,{rcT:"إيصال استلام نقدية",rcNo:"رقم الإيصال",rcB:"🧾 إيصال",rcCard:"🧾 إيصالات الدفع",rcHint:"اطبع إيصالًا لأي دفعة (منفصل عن كشف الحساب).",rcFrom:"استلمنا من",
 rcSum:"مبلغ وقدره",rcFor:"وذلك عن",rcForT:"دفعة من الحساب",rcBal:"الرصيد الحالي على العميل",rcSigR:"توقيع المستلم",rcSigC:"توقيع العميل",rcGross:(g,f)=>`المبلغ المحوَّل ${g} − رسوم تحويل 1% ${f}`,
 rcNone:"لا توجد دفعات.",rcMore:"عرض الكل",opB:"🖨 طباعة الأمر",opPdf:"📄 PDF الأمر",opNeed:"أضف قطعة واحدة على الأقل قبل الطباعة."});
Object.assign(L.en,{rcT:"Cash receipt",rcNo:"Receipt no.",rcB:"🧾 Receipt",rcCard:"🧾 Payment receipts",rcHint:"Print a receipt for any payment (separate from the statement).",rcFrom:"Received from",
 rcSum:"The sum of",rcFor:"For",rcForT:"Payment on account",rcBal:"Client's current balance",rcSigR:"Received by (signature)",rcSigC:"Client signature",rcGross:(g,f)=>`Transferred ${g} − 1% fee ${f}`,
 rcNone:"No payments.",rcMore:"Show all",opB:"🖨 Print order",opPdf:"📄 Order PDF",opNeed:"Add at least one piece before printing."});
const rcNum=ts=>{const d=new Date(ts);return isNaN(d)?"—":`${d.getFullYear()}${String(d.getMonth()+1).padStart(2,"0")}${String(d.getDate()).padStart(2,"0")}-${String(d.getHours()).padStart(2,"0")}${String(d.getMinutes()).padStart(2,"0")}${String(d.getSeconds()).padStart(2,"0")}`};
async function rcBalOf(cid){try{if(!cid)return null;const A=acctOf(await cData(cid)),v=A.invs.find(x=>x.status!=="closed")||A.invs[A.invs.length-1];return v?invTot(v).rem:null}catch(e){return null}}
async function rcOut(p,pdf){const cur=esc(core.currency),bal=await rcBalOf(p.cid),no=rcNum(p.ts),m=pmOf(p)==="none"?(p.note||t("pm_none")):t("pm_"+pmOf(p));
 const row=(k,v)=>`<tr><th style="text-align:start;width:32%">${k}</th><td>${v}</td></tr>`;
 const html=`<div style="max-width:150mm;margin:0 auto;border:1.5px solid #333;border-radius:8px;padding:10mm 9mm"><h2 style="text-align:center;margin:0 0 4mm">${t("rcT")}</h2>
  <table class="pt" style="width:100%">${row(t("rcNo"),`<b>${no}</b>`)}${row(t("atT"),dtf(p.ts))}${row(t("rcFrom"),`<b>${esc(p.client||"—")}</b>`)}
  ${row(t("rcSum"),`<b style="font-size:1.35em">${fmt(p.amt)} ${cur}</b>`)}${p.gross?row("",esc(t("rcGross")(fmt(p.gross),fmt(p.fee)))):""}${row(t("payMethod"),esc(m))}${row(t("rcFor"),esc(p.forT||t("rcForT")))}
  ${bal!==null?row(t("rcBal"),`${fmt(bal)} ${cur}`):""}${row(t("byT"),esc(p.by||""))}</table>
  <div style="display:flex;justify-content:space-between;margin-top:14mm;gap:10mm"><div style="flex:1;border-top:1px solid #333;padding-top:2mm;text-align:center">${t("rcSigR")}</div><div style="flex:1;border-top:1px solid #333;padding-top:2mm;text-align:center">${t("rcSigC")}</div></div></div>`;
 const title=`${t("rcT")} ${no} — ${p.client||""}`;$("#printArea").innerHTML=phead(title)+html;document.body.classList.add("pa");$("#pgcss").textContent="@page{size:A4 portrait;margin:0}";await imgsReady();
 audit(pdf?"receipt pdf":"receipt print",`${p.client||""}: ${fmt(p.amt)} (${no})`);
 if(pdf&&window.chrome&&window.chrome.webview){window.chrome.webview.postMessage("pdf|portrait|rcpt|"+(core.pdfDir||"").replace(/\|/g,"")+"|"+title.replace(/[|\/:*?"<>]/g," "));setTimeout(endDoc,30000)}else{if(pdf)toast(t("pdfBrowser"));window.print();endDoc()}}
function o0(x,fee){const r={ts:x.ts,cid:x.cid,client:x.client,amt:+(n0(x.amt)-fee).toFixed(2),method:x.method,note:x.note,by:x.by};if(fee){r.gross=n0(x.amt);r.fee=fee}return r}
let rcAll=false,rcList=[],rcCid="";
const _renderClBody64=renderClBody;renderClBody=function(){const r=_renderClBody64.apply(this,arguments);try{if(cl.sub!=="acct"||!cl.cur||!cl.data)return r;const b=$("#clBody");if(!b||b.querySelector("#rcCard"))return r;
 if(rcCid!==cl.cur){rcCid=cl.cur;rcAll=false}const c=clients.find(x=>x.id===cl.cur),A=acctOf(cl.data);rcList=A.invs.flatMap(v=>(v.pays||[]).map(p=>Object.assign({},p,{cid:cl.cur,client:c?c.name:"",inv:v.no}))).sort((a,b2)=>String(b2.ts).localeCompare(String(a.ts)));
 const L2=rcAll?rcList:rcList.slice(0,15);
 b.insertAdjacentHTML("beforeend",`<div class="card no-print" id="rcCard"><h2>${t("rcCard")}</h2><p class="hint">${t("rcHint")}</p>${L2.length?`<div class="gridw"><table class="grid"><thead><tr><th>${t("atT")}</th><th>${t("recv")}</th><th>${t("payMethod")}</th><th>${t("byT")}</th><th></th></tr></thead><tbody>${L2.map((p,i)=>`<tr><td>${dtf(p.ts)}</td><td class="a">${fmt(p.amt)}</td><td>${esc(p.note||t("pm_"+pmOf(p)))}</td><td>${esc(p.by||"")}</td><td><button class="ghost sm2" data-act="rcprint" data-i="${i}">🖨 ${t("print")}</button><button class="ghost sm2" data-act="rcpdf" data-i="${i}">📄 PDF</button></td></tr>`).join("")}</tbody></table></div>${!rcAll&&rcList.length>15?`<button class="ghost sm2" data-act="rcall">${t("rcMore")} (${D(rcList.length)})</button>`:""}`:`<p class="hint">${t("rcNone")}</p>`}</div>`)}catch(e){}return r};
const rcPay=i=>{const p=rcList[+i];if(!p)return null;return{ts:p.ts,cid:p.cid,client:p.client,amt:n0(p.amt),method:p.method,note:p.note,by:p.by,gross:p.gross,fee:p.fee}};
let rcColl=[];
const _renderRcv64=renderRcv;renderRcv=async function(){const r=await _renderRcv64.apply(this,arguments);try{if(mode!=="rcv")return r;const v=$("#pageView");if(!v)return r;
 const card=[...v.querySelectorAll(".card")].find(c=>{const h=c.querySelector("h2");return h&&h.textContent.startsWith(t("rcvColl"))});if(!card||card.dataset.rc)return r;card.dataset.rc="1";
 const co=await dbGet("colls",[]);rcColl=[];const hr=card.querySelector("thead tr");if(hr)hr.insertAdjacentHTML("beforeend",'<th class="no-print"></th>');
 card.querySelectorAll("tbody tr").forEach(tr=>{const td=tr.children;if(td.length<2){return}const x=co.find(y=>!y.carry&&!y.p1&&dtf(y.ts)===td[0].textContent.trim()&&String(y.client||"")===td[1].textContent.trim());
  if(!x){tr.insertAdjacentHTML("beforeend",'<td class="no-print"></td>');return}rcColl.push(x);const i=rcColl.length-1;
  tr.insertAdjacentHTML("beforeend",`<td class="no-print"><button class="ghost sm2" data-act="rcprintc" data-i="${i}">🧾</button><button class="ghost sm2" data-act="rcpdfc" data-i="${i}">PDF</button></td>`)})}catch(e){}return r};
// orders: print / PDF
async function ordPrintObj(src,pdf){const o=normOrd(JSON.parse(JSON.stringify(src)));if(!(o.items||[]).some(it=>it.txt||(n0(it.l)>0&&n0(it.w)>0))){toast(t("opNeed"));return}
 if(typeof txIn==="function")try{txIn(o)}catch(e){}const T=ordTot(o);o.pcs=T.pcs;o.m2=+T.area.toFixed(4);o.ctot=+T.tot.toFixed(2);const id="__print"+Date.now();o.id=id;sord.push(o);let h="";try{h=oViewHTML({id})}finally{sord=sord.filter(x=>x.id!==id)}
 if(!h)return;const d=document.createElement("div");d.innerHTML=h;const c=d.firstElementChild;c.querySelectorAll(".hb,.alert,.no-print,button").forEach(x=>x.remove());const hh=c.querySelector("h2"),title=(hh?hh.textContent.replace(/^\s*👁\s*/,"").trim():t("order"))||t("order");if(hh)hh.remove();
 $("#printArea").innerHTML=phead(title)+c.innerHTML;document.body.classList.add("pa");$("#pgcss").textContent="@page{size:A4 portrait;margin:0}";await imgsReady();audit(pdf?"order pdf":"order print",title);
 if(pdf&&window.chrome&&window.chrome.webview){window.chrome.webview.postMessage("pdf|portrait|ord|"+(core.pdfDir||"").replace(/\|/g,"")+"|"+title.replace(/[|\/:*?"<>]/g," "));setTimeout(endDoc,30000)}else{if(pdf)toast(t("pdfBrowser"));window.print();endDoc()}}
const _renderOrdForm64=renderOrdForm;renderOrdForm=function(){const r=_renderOrdForm64.apply(this,arguments);try{const b=$("#ordBody");if(!b||!ordF||b.querySelector('[data-act="ordprint"]'))return r;const nb=b.querySelector('[data-act="onew"]');
 const h=`<button class="ghost" data-act="ordprint">${t("opB")}</button><button class="ghost" data-act="ordpdf">${t("opPdf")}</button>`;if(nb)nb.insertAdjacentHTML("afterend",h);else{const cd=b.querySelector(".card .tb")||b.querySelector(".card");if(cd)cd.insertAdjacentHTML("beforeend",h)}}catch(e){}return r};
const _renderOrdList64=renderOrdList;renderOrdList=function(){const r=_renderOrdList64.apply(this,arguments);try{document.querySelectorAll('#ordBody [data-act="oopen"]').forEach(bt=>{if(bt.parentElement.querySelector('[data-act="olprint"]'))return;
 bt.insertAdjacentHTML("afterend",`<button class="ghost sm2" data-act="olprint" data-id="${esc(bt.dataset.id)}">🖨</button><button class="ghost sm2" data-act="olpdf" data-id="${esc(bt.dataset.id)}">PDF</button>`)})}catch(e){}return r};
Object.assign(ACT,{rcprint:d=>{const p=rcPay(d.i);if(p)rcOut(p,false)},rcpdf:d=>{const p=rcPay(d.i);if(p)rcOut(p,true)},rcall:()=>{rcAll=true;renderClBody()},
 rcprintc:d=>{const x=rcColl[+d.i];if(x)rcOut(o0(x,x.fee1?vfFeeOf(x.amt):0),false)},rcpdfc:d=>{const x=rcColl[+d.i];if(x)rcOut(o0(x,x.fee1?vfFeeOf(x.amt):0),true)},
 ordprint:()=>{if(ordF)ordPrintObj(ordF,false)},ordpdf:()=>{if(ordF)ordPrintObj(ordF,true)},
 olprint:d=>{const o=sord.find(x=>x.id===d.id);if(o)ordPrintObj(o,false)},olpdf:d=>{const o=sord.find(x=>x.id===d.id);if(o)ordPrintObj(o,true)}});
/* ===== v65: (1) «شكل البرنامج» is kept after closing the app — the host wipes its browser profile at every start, so the choice is
   now saved in the app data (still applied at once from this PC's memory); (2) every leftover piece on a sheet drawing shows its size:
   across when it fits, along a narrow strip (turned 90°), with a smaller font when needed. ===== */
(async()=>{try{const v=(await dbGet("uiskin",{})).v;if(v==="classic"||v==="chrome"){try{localStorage.setItem("mgui_skin",v)}catch(e){}skinApply(v);if(mode==="stg")skMount()}}catch(e){}})();
const _skset65=ACT.skset;ACT.skset=function(d){const r=_skset65.apply(this,arguments);try{dbSet("uiskin",{v:d.sk==="classic"?"classic":"chrome"},true)}catch(e){}return r};
const _sheetSvg65=sheetSvg;sheetSvg=function(s,i,exp){let o=_sheetSvg65.apply(this,arguments);try{const W=s.W,H=s.H,M=Math.max(W,H),fs=M*.016,df=fs*.95,fits=(x,sz,len)=>String(x).length*.62*sz<=len;let add="";
 (s.rem||[]).forEach(r=>{const l=cm(r.w)+"×"+cm(r.h);if(r.h>df*2&&fits(l,df,r.w-df))return;const n=String(l).length*.62;
  const sh=Math.min(df,(r.w*.9)/n,r.h*.8),sv=Math.min(df,(r.h*.9)/n,r.w*.8),vert=sv>sh,sz=Math.max(fs*.3,vert?sv:sh),x=r.x+r.w/2,y=r.y+r.h/2;
  add+=`<text x="${x}" y="${y}" ${vert?`transform="rotate(-90 ${x} ${y})" `:""}text-anchor="middle" dominant-baseline="central" direction="ltr" unicode-bidi="embed" font-size="${sz}" font-weight="600" fill="#46596a">${l}</text>`});
 if(add)o=o.replace(/<\/svg>\s*$/,add+"</svg>")}catch(e){}return o};
/* ===== v66: file review page (مراجعة بيانات الملف) and dimensions list — every editable cell now looks like a box (border + light
   background, clear focus ring) in both looks, with a line «اضغط على أي خانة لتعديلها»; before, the boxes had no border and looked
   like plain text, mostly in the Classic (gold) look. ===== */
Object.assign(L.ar,{edHint:"✏️ اضغط على أي خانة في الجدول لتعديلها (النوع، الطول، العرض، العدد، السعر، الملاحظات)."});
Object.assign(L.en,{edHint:"✏️ Click any cell in the table to edit it (type, length, width, qty, price, notes)."});
(()=>{const st=document.createElement("style");st.textContent=`table.editg td input:not([type=checkbox]),table.editg td select{border:1px solid rgba(120,140,160,.55)!important;border-radius:6px!important;background:rgba(255,255,255,.75)!important;color:#12222b!important;padding:4px 6px!important;min-width:3.2em}
html.classic table.editg td input:not([type=checkbox]),html.classic table.editg td select{border-color:rgba(212,175,90,.65)!important;background:rgba(255,248,230,.10)!important;color:inherit!important}
table.editg td input:not([type=checkbox]):hover{border-color:#6b8aa5!important}html.classic table.editg td input:not([type=checkbox]):hover{border-color:#e2bd62!important}
table.editg td input:not([type=checkbox]):focus,table.editg td select:focus{outline:2px solid #3b82f6!important;outline-offset:1px}html.classic table.editg td input:not([type=checkbox]):focus{outline-color:#e2bd62!important}`;document.head.appendChild(st)})();
function edMark66(sel){const v=$("#pageView");if(!v)return;const ts=[...v.querySelectorAll(sel)];ts.forEach(tb=>{tb.classList.add("editg");const w=tb.closest(".gridw")||tb;if(!v.querySelector(".edhint66")&&w)w.insertAdjacentHTML("beforebegin",`<p class="hint edhint66 no-print">${t("edHint")}</p>`)})}
const _renderRev66=renderRev;renderRev=function(){const r=_renderRev66.apply(this,arguments);try{if(mode==="rev")edMark66("table.grid")}catch(e){}return r};
const _renderDim66=renderDim;renderDim=function(){const r=_renderDim66.apply(this,arguments);try{if(mode==="dim")edMark66("#dimTbl")}catch(e){}return r};
/* ===== v67: file review statement box — the «الواصل» (payments) table is editable: date, amount and description of every payment
   can be corrected, a payment can be deleted, and «+ إضافة واصل» adds one. Totals and «الباقي» follow at once; posting to the
   client account uses the corrected payments (a payment with amount 0 or empty is not posted). ===== */
Object.assign(L.ar,{stpAdd:"+ إضافة واصل",stpDatePh:"يوم/شهر/سنة",stpHint:"✏️ صحّح تاريخ أو مبلغ أو بيان أي واصل، أو احذفه، أو أضف واصل جديد."});
Object.assign(L.en,{stpAdd:"+ Add payment",stpDatePh:"dd/mm/yyyy",stpHint:"✏️ Correct the date, amount or description of any payment, delete it, or add a new one."});
function stPaysHTML67(){const P=(rev.stmt.pays||[]);return`<h4>${t("stPaid")}</h4><p class="hint no-print">${t("stpHint")}</p><div class="gridw"><table class="grid editg stpays"><thead><tr><th>${t("stPDate")}</th><th>${t("stPaid")}</th><th>${t("lineD")}</th><th class="no-print"></th></tr></thead><tbody>${
 P.map((p,i)=>`<tr><td><input type="text" data-stp="${i}" data-f="date" value="${esc(p.date||"")}" placeholder="${t("stpDatePh")}"></td><td><input type="text" inputmode="decimal" data-stp="${i}" data-f="amt" value="${p.amt===""||p.amt==null?"":n0(p.amt)}"></td><td><input type="text" data-stp="${i}" data-f="of" value="${esc(p.of||"")}"></td><td class="no-print"><button class="x" data-act="stpdel" data-i="${i}" aria-label="×">✕</button></td></tr>`).join("")||`<tr><td colspan="4" class="empty">${t("stNone")}</td></tr>`}</tbody></table></div><button class="ghost sm2 no-print" data-act="stpadd">${t("stpAdd")}</button>`}
const _stBoxHTML67=stBoxHTML;stBoxHTML=function(){let h=_stBoxHTML67.apply(this,arguments);try{if(!rev||!rev.stmt)return h;const a=h.indexOf(`<h4>${t("stPaid")}</h4>`),b=h.indexOf(`<div class="stats st-sum">`,a);
 if(a>=0&&b>a)h=h.slice(0,a)+stPaysHTML67()+h.slice(b)}catch(e){}return h};
window.addEventListener("change",e=>{const el=e.target;if(!el||!el.dataset||el.dataset.stp==null||!rev||!rev.stmt)return;const p=(rev.stmt.pays||[])[+el.dataset.stp];if(!p)return;const f=el.dataset.f;
 const old=p[f];p[f]=f==="amt"?(el.value.trim()===""?"":n0(el.value)):el.value.trim();audit("review payment edit",`${f}: ${old==null?"∅":old} → ${p[f]===""?"∅":p[f]}`);renderRev()},true);
Object.assign(ACT,{stpdel:d=>{if(!rev||!rev.stmt)return;const P=rev.stmt.pays||[],p=P[+d.i];if(!p)return;P.splice(+d.i,1);audit("review payment delete",`${p.date||"—"} ${fmt(n0(p.amt))}`);renderRev()},
 stpadd:()=>{if(!rev||!rev.stmt)return;(rev.stmt.pays=rev.stmt.pays||[]).push({date:"",amt:"",of:""});renderRev();setTimeout(()=>{const i=[...document.querySelectorAll('input[data-stp][data-f="amt"]')].pop();if(i)i.focus()},50)}});
/* ===== v68: table reader (9 real statements / price quotes) — (1) small tables (1–2 rows, sizes in metres) are found from their
   vertical lines and read with the rows taken from the words; (2) a table cut at the page edge keeps its outer column; (3) the
   size / price / amount columns are found for any unit (amount = a × b × qty × price ÷ 10⁴ cm, ÷ 1 m, ÷ 10⁶ mm, ÷ 100 dm);
   (4) «مترحل / مترحل قديم / رصيد سابق» — a table row or a box above the table — becomes the previous balance; (5) a payment
   misread by one digit is corrected when the footer total of «الواصل» shows it; (6) the client name above the table is read. ===== */
const _gridOf68=gridOf57;gridOf57=function(c){const G=_gridOf68.apply(this,arguments),S=G?G.S:lineSegs(c),W=c.width,H=c.height;
 const ext=g=>{const L=S.hs.filter(h=>h.b-h.a>W*.3&&h.c>=g.top-8&&h.c<=g.bottom+8);if(!L.length)return g;const R=Math.max(...L.map(h=>h.b)),Lf=Math.min(...L.map(h=>h.a)),cw=(g.cols[g.cols.length-1]-g.cols[0])/Math.max(1,g.cols.length-1);
  if(R-g.cols[g.cols.length-1]>cw*.35)g.cols.push(Math.min(W-1,R));if(g.cols[0]-Lf>cw*.35)g.cols.unshift(Math.max(0,Lf));return g};
 if(G){const gp=[];for(let i=1;i<G.rows.length;i++)gp.push(G.rows[i]-G.rows[i-1]);const md=gp.slice().sort((a,b)=>a-b)[Math.floor(gp.length/2)]||40;
  const L=S.hs.filter(h=>h.b-h.a>W*.3).map(h=>h.c).sort((a,b)=>a-b);let last=G.rows[G.rows.length-1];for(const y of L){if(y-last>md*.45&&y-last<md*2.6){G.rows.push(y);last=y}}
  G.top=G.rows[0];G.bottom=G.rows[G.rows.length-1];return ext(G)}
 // small table: two long lines (top / bottom) and ≥ 5 vertical lines running between them
 const L=S.hs.filter(h=>h.b-h.a>W*.3).sort((a,b)=>a.c-b.c);for(let i=0;i<L.length;i++)for(let j=L.length-1;j>i;j--){const T=L[i],B=L[j],h=B.c-T.c;if(h<H*.18)continue;
  const x0=Math.min(T.a,B.a)-8,x1=Math.max(T.b,B.b)+8,vx=[];S.vs.filter(v=>v.c>=x0&&v.c<=x1&&Math.abs(v.a-T.c)<H*.02&&v.b>T.c+h*.6).map(v=>v.c).sort((a,b)=>a-b).forEach(x=>{if(!vx.length||x-vx[vx.length-1]>W*.012)vx.push(x)});
  if(vx.length>=5)return ext({S,rows:null,cols:vx,top:T.c,bottom:B.c,small:true})}return null};
const TBLH68=[[/مترحل|مرحل|رصيدسابق|قديم/,"__old"]];
async function gridRead68(c){const G=gridOf57(c);if(!G)return null;const W=c.width,H=c.height,{S,cols}=G;
 const d=document.createElement("canvas");d.width=W;d.height=H;const x=d.getContext("2d");x.drawImage(c,0,0);x.fillStyle="#fff";
 S.hs.forEach(s=>x.fillRect(s.a-2,s.p0-2,s.b-s.a+4,s.p1-s.p0+5));S.vs.forEach(s=>x.fillRect(s.p0-2,s.a-2,s.p1-s.p0+5,s.b-s.a+4));
 const X0=Math.max(0,cols[0]-6),X1=Math.min(W,cols[cols.length-1]+6),bw=X1-X0;let bands=[],words=[];const t0=performance.now();
 if(G.rows){for(let i=0;i+1<G.rows.length;i++){const a=G.rows[i]+3,b=G.rows[i+1]-3;if(b-a>=10)bands.push([a,b])}if(bands.length<2)return null;
  const sc=W>1400?.7:1,gap=60,st=document.createElement("canvas");st.width=Math.round(bw*sc)+40;st.height=Math.round(bands.reduce((a,[p,q])=>a+(q-p)*sc+gap,gap));
  const y=st.getContext("2d");y.fillStyle="#fff";y.fillRect(0,0,st.width,st.height);y.imageSmoothingQuality="high";let yy=gap;const map=[];
  bands.forEach(([p,q])=>{y.drawImage(d,X0,p,bw,q-p,20,yy,bw*sc,(q-p)*sc);map.push([yy,yy+(q-p)*sc,p,q]);yy+=(q-p)*sc+gap});let o=null;try{o=await _ocrOff47(st)}catch(e){}if(!o||!o.words)return null;
  o.words.forEach(w=>{const cy=w.y+w.h/2,bi=map.findIndex(m=>cy>=m[0]-gap*.4&&cy<=m[1]+gap*.4);if(bi<0)return;const m=map[bi];words.push(Object.assign({},w,{bi,cx:X0+(w.x+w.w/2-20)/sc,x0:X0+(w.x-20)/sc,x1:X0+(w.x+w.w-20)/sc}))})}
 else{const p=Math.max(0,G.top-4),q=Math.min(H,G.bottom+4),cr=document.createElement("canvas");cr.width=bw+40;cr.height=q-p+40;const y=cr.getContext("2d");y.fillStyle="#fff";y.fillRect(0,0,cr.width,cr.height);y.drawImage(c,X0,p,bw,q-p,20,20,bw,q-p);
  let o=null;try{o=await _ocrOff47(cr)}catch(e){}if(!o||!o.words||!o.words.length)return null;const ws=o.words.map(w=>Object.assign({},w,{cy:p+w.y-20+w.h/2,cx:X0+w.x-20+w.w/2,x0:X0+w.x-20,x1:X0+w.x-20+w.w})).sort((a,b)=>a.cy-b.cy);
  const mh=ws.map(w=>w.h).sort((a,b)=>a-b)[Math.floor(ws.length/2)]||20;ws.forEach(w=>{const b=bands.find(b=>Math.abs(b.cy-w.cy)<mh*.6);if(b){b.ws.push(w);b.cy=b.ws.reduce((a,z)=>a+z.cy,0)/b.ws.length}else bands.push({cy:w.cy,ws:[w]})});
  bands.sort((a,b)=>a.cy-b.cy);words=bands.flatMap((b,i)=>b.ws.map(w=>Object.assign(w,{bi:i})));bands=bands.map(b=>[b.cy-mh/2,b.cy+mh/2])}
 if(typeof ocrLog==="function")try{ocrLog("rapid","table","",{f:"table",p:1},performance.now()-t0)}catch(e){}
 for(let k=0;k+1<cols.length;k++){const a=cols[k]+4,b=cols[k+1]-4,ws=words.filter(w=>w.cx>=cols[k]&&w.cx<cols[k+1]).map(w=>[Math.max(a,w.x0),Math.min(b,w.x1),w.bi]).sort((p,q)=>p[0]-q[0]);if(ws.length<3)continue;
  let end=ws[0][1],gap=null;for(let i=1;i<ws.length;i++){if(ws[i][0]-end>(gap?gap.w:0))gap={w:ws[i][0]-end,x:(ws[i][0]+end)/2};end=Math.max(end,ws[i][1])}
  if(gap&&gap.w>=Math.max(25,(b-a)*.08)){const L=new Set(ws.filter(z=>z[1]<=gap.x).map(z=>z[2])),Rr=new Set(ws.filter(z=>z[0]>=gap.x).map(z=>z[2]));if(L.size>=2&&Rr.size>=2&&[...L].filter(i=>Rr.has(i)).length>=1){cols.splice(k+1,0,gap.x);k++}}}
 {const seen=new Set(words.map(w=>w.bi)),miss=bands.map((b,i)=>i).filter(i=>!seen.has(i)&&(i<=1||i>=bands.length-2));
  for(const i of miss){const[p0,p1]=bands[i],h=Math.max(8,Math.round(p1-p0)),cr=document.createElement("canvas");cr.width=bw*2+40;cr.height=h*2+40;const y=cr.getContext("2d");y.fillStyle="#fff";y.fillRect(0,0,cr.width,cr.height);y.drawImage(d,X0,p0,bw,h,20,20,bw*2,h*2);
   const id=y.getImageData(0,0,cr.width,cr.height),D2=id.data;let sum=0,n=0;for(let j=0;j<D2.length;j+=4){const g=.3*D2[j]+.59*D2[j+1]+.11*D2[j+2];D2[j]=D2[j+1]=D2[j+2]=g;sum+=g;n++}const inv=sum/n<150;
   for(let j=0;j<D2.length;j+=4){let g=D2[j];if(inv)g=255-g;g=g<128?0:255;D2[j]=D2[j+1]=D2[j+2]=g}y.putImageData(id,0,0);let o=null;try{o=await _ocrOff47(cr)}catch(e){}
   if(o&&o.words)o.words.forEach(w=>words.push(Object.assign({},w,{bi:i,cx:X0+(w.x+w.w/2-20)/2,x0:X0+(w.x-20)/2,x1:X0+(w.x+w.w-20)/2})))}}
 const cell=bands.map(()=>cols.slice(1).map(()=>[]));words.forEach(w=>{const ci=cols.findIndex((v,k)=>k+1<cols.length&&w.cx>=v&&w.cx<cols[k+1]);if(ci>=0&&cell[w.bi])cell[w.bi][ci].push(w)});
 const T=cell.map(r=>r.map(cs=>cs.sort((a,b)=>b.cx-a.cx).map(w=>String(w.s).trim()).filter(Boolean).join(" ").trim()));
 // text above the table: client name, a carried-balance box
 let above={client:"",old:0};try{const top=Math.max(0,Math.round(G.top-6));if(top>40){const cr=document.createElement("canvas");cr.width=W;cr.height=top;cr.getContext("2d").drawImage(c,0,0,W,top,0,0,W,top);
   const o=await _ocrOff47(cr);if(o&&o.words){const ws=o.words.map(w=>Object.assign({},w,{cy:w.y+w.h/2,n:norm(String(w.s))})),same=(a,b)=>Math.abs(a.cy-b.cy)<Math.max(a.h,b.h)*.8,isDate=z=>/\d+\s*[\/\-.]\s*\d+\s*[\/\-.]\s*\d*/.test(z.s);
    const kc=ws.find(w=>/مترحل|مرحل|رصيد|قديم/.test(w.n));if(kc){const n=ws.filter(w=>w!==kc&&same(w,kc)&&/\d/.test(w.s)&&!isDate(w)&&n0(String(w.s).replace(/[,،](?=\d{3}\b)/g,""))>=10&&Math.abs((w.x+w.w/2)-(kc.x+kc.w/2))<W*.25).sort((a,b)=>Math.abs((a.x+a.w/2)-(kc.x+kc.w/2))-Math.abs((b.x+b.w/2)-(kc.x+kc.w/2)))[0];if(n)above.old=n0(String(n.s).replace(/[,،](?=\d{3}\b)/g,""))}
    const ck=ws.find(w=>/عميل/.test(w.n));if(ck){const nm=[];ws.filter(w=>w!==ck&&same(w,ck)&&w.x+w.w<=ck.x+4).sort((a,b)=>b.x-a.x).some(w=>{if(/تاريخ|مترحل|مرحل|قديم|رصيد/.test(w.n)||/\d/.test(w.s))return nm.length>0;if(!/^[\/\-:]+$/.test(w.s))nm.push(w.s);return nm.length>=5});if(nm.length)above.client=cleanClient(nm.join(" "))}}}}catch(e){}
 above.small=!!G.small;return tblInterp68(T,bands,cols,H,above)}
function tblInterp68(T,bands,cols,H,above){
 const nameOf=s=>{const n=norm(s).replace(/\s+/g,"");if(!n)return"";const hit=TBLH57.find(([re])=>re.test(n));return hit?hit[1]:""};
 const isNumS=s=>/^[-+]?[\d٠-٩][\d٠-٩.,،٫]*$/.test(ND(String(s||"")).replace(/\s/g,""));const isOld=r=>r.some(s=>/مترحل|مرحل|رصيدسابق|قديم/.test(norm(s||"").replace(/\s+/g,"")));
 const isTot=r=>r.some(s=>/^(ال)?[اإأ]?جمال[يى]?$|^الاجمال/.test(norm(s||"").replace(/\s+/g,"")));
 let hi=-1,hn=0;T.slice(0,4).forEach((r,i)=>{const n=r.filter(s=>nameOf(s)).length;if(n>hn){hn=n;hi=i}});if(hi<0){const k=T.findIndex(r=>r.some(Boolean));if(k>=0&&T[k].filter(isNumS).length<=1)hi=k}
 const head=hi>=0?T[hi].map(nameOf):T[0].map(()=>""),nc=head.length,data=T.slice(hi+1),ui=d=>hi+1+d;
 const v=(r,i)=>i<0?1:n0(String(r[i]||"").replace(/[,،](?=\d{3}\b)/g,"")),body=data.filter(r=>!isTot(r)&&!isOld(r)),real=body.filter(r=>r.filter(isNumS).length>=3).length||1,numCol=i=>body.filter(r=>isNumS(r[i])).length>=Math.max(1,real*.3);
 const N=[...Array(nc).keys()].filter(numCol);let best=null;const KS=[1e4,1,1e6,100],vals=i=>body.filter(r=>isNumS(r[i])).map(r=>v(r,i)).filter(z=>z>0),intLow=i=>{const z=vals(i);return z.length>0&&z.every(x=>Number.isInteger(x)&&x<=5)};
 if(N.length>=4){const rowsN=body.filter(r=>N.filter(i=>isNumS(r[i])).length>=4);
  for(const k of KS)for(const m of N)for(const p of N){if(p===m)continue;for(const a of N){if(a===m||a===p||intLow(a))continue;for(const b of N){if(b<=a||b===m||b===p||intLow(b))continue;for(const q of N.filter(z=>![m,p,a,b].includes(z)).concat([-1])){
   const sc=rowsN.filter(r=>{const A=v(r,a),B=v(r,b),Q=v(r,q),P=v(r,p),M=v(r,m);return A>0&&B>0&&P>=5&&M>0&&Q>0&&Q<=500&&Number.isInteger(Q)&&(k!==1e4||Q<=Math.min(A,B))&&Math.abs(A*B*Q*P/k-M)<=(M>=100?Math.max(2,M*.02):M*.03)}).length;
   if(sc<1)continue;const af=N.filter(z=>![m,p,a,b,q].includes(z)).reduce((t,z)=>Math.max(t,rowsN.filter(r=>{const A=v(r,a),B=v(r,b),Q=v(r,q),X=v(r,z);return X>0&&[100,1e4,1,1e6].some(k2=>Math.abs(A*B*Q/k2-X)<=Math.max(.02,X*.02))}).length),0);
   if(!best||sc>best.sc||(sc===best.sc&&(af>best.af||(af===best.af&&best.q<0&&q>=0))))best={sc,af,m,p,a,b,q,k}}}}}}
 if(best){const tri=[best.a,best.b,best.p],dc=i=>new Set(vals(i)).size,md=i=>{const z=vals(i).sort((a,b)=>a-b);return z[Math.floor(z.length/2)]||0},hp=head.indexOf("سعر المتر");
  const pp=tri.includes(hp)&&hp>=0?hp:tri.slice().sort((x,y)=>md(y)-md(x))[0],ab=tri.filter(z=>z!==pp);best.p=pp;best.a=ab[0];best.b=ab[1]}
 if(best&&best.sc>=Math.max(1,real*.3)){const med=i=>{const z=body.map(r=>v(r,i)).filter(t=>t>0).sort((s,t)=>s-t);return z[Math.floor(z.length/2)]||0};
  const hl=head.indexOf("الطول"),hw=head.indexOf("العرض");let L2,W2;if(hl>=0&&hw>=0&&[best.a,best.b].includes(hl)&&[best.a,best.b].includes(hw)){L2=hl;W2=hw}else[L2,W2]=med(best.a)>=med(best.b)?[best.a,best.b]:[best.b,best.a];
  const role={[L2]:"الطول",[W2]:"العرض",[best.p]:"سعر المتر",[best.m]:"الإجمالي"};if(best.q>=0)role[best.q]="العدد";
  N.forEach(i=>{if(role[i])return;const fit=body.filter(r=>{const A=v(r,L2),B=v(r,W2),Q=v(r,best.q),X=v(r,i);return A>0&&B>0&&X>0&&[100,1e4,1,1e6].some(k=>Math.abs(A*B*Q/k-X)<=Math.max(.02,X*.02))}).length;if(fit>=best.sc*.6)role[i]="إجمالي الأمتار"});
  Object.values(role).forEach(r=>{head.forEach((h,i)=>{if(h===r&&!role[i])head[i]=""})});Object.entries(role).forEach(([i,r])=>{head[+i]=r})}
 if(above&&above.small&&!best)return null;
 const used={};head.forEach((h,i)=>{if(!h)return;if(used[h])head[i]="";else used[h]=1});
 {const M4=head.indexOf("الإجمالي");if(M4>=0){const tot=body.reduce((a,r)=>a+(r.filter(isNumS).length>=3?v(r,M4):0),0);data.forEach(r=>{const nz=r.map((s,i)=>i).filter(i=>isNumS(r[i]));if(nz.length===1&&tot>0&&Math.abs(v(r,nz[0])-tot)<=1)r[nz[0]]=""})}}
 if(best){const L3=head.indexOf("الطول"),W3=head.indexOf("العرض"),Q3=head.indexOf("العدد"),P3=head.indexOf("سعر المتر"),M3=head.indexOf("الإجمالي"),K=best.k,dg=z=>String(z||"").replace(/[^\d]/g,"");
  const rates=Object.entries(body.reduce((o,r)=>{const p=dg(r[P3]);if(p&&p.length<=5)o[p]=(o[p]||0)+1;return o},{})).filter(([k,n])=>n>=2).map(([k])=>k).sort((a,b)=>b.length-a.length);
  body.forEach(r=>{if(L3<0||W3<0||P3<0||M3<0)return;const A=v(r,L3),B=v(r,W3),Q=Q3>=0&&v(r,Q3)>0?v(r,Q3):1;if(!(A>0&&B>0))return;
   // amount and price read as one number («3501250»)
   if(!dg(r[M3])){const src=[P3].concat([...Array(r.length).keys()].filter(i=>![L3,W3,Q3,P3,M3].includes(i))).find(i=>dg(r[i]).length>5);if(src!==undefined){const s2=dg(r[src]);for(const R2 of rates){let am=null;if(s2.endsWith(R2))am=s2.slice(0,-R2.length);else if(s2.startsWith(R2))am=s2.slice(R2.length);if(am&&Math.abs(A*B*Q*n0(R2)/K-n0(am))<=Math.max(2,n0(am)*.02)){if(src!==P3)r[src]="";r[P3]=R2;r[M3]=am;break}}}}
   if(Q3>=0&&!dg(r[Q3])){const Mx=v(r,M3),Px=v(r,P3),qq=Mx>0&&Px>0?Mx*K/(A*B*Px):0;if(qq>=.9&&Math.abs(qq-Math.round(qq))<.08)r[Q3]=String(Math.round(qq))}
   // the amount read into the next (unnamed) column: moved back when it matches the computed amount
   if(!dg(r[M3])&&v(r,P3)>=5){const c2=A*B*Q*v(r,P3)/K,j=[...Array(r.length).keys()].find(i=>!head[i]&&isNumS(r[i])&&Math.abs(v(r,i)-c2)<=Math.max(2,c2*.02));if(j!==undefined){r[M3]=r[j];r[j]=""}}
   const P=v(r,P3);if(!(P>=5))return;const calc=A*B*Q*P/K,got=v(r,M3),cs=String(Math.round(calc)),gs=dg(r[M3]);
   // a lost or misread leading digit («,496» for 1,496): the computed amount ends with what was read
   if(gs&&Math.abs(calc-got)>Math.max(2,calc*.02)&&gs.length<cs.length&&cs.endsWith(gs))r[M3]=cs})}
 if(!used["نوع الزجاج"]){const tc=[...Array(nc).keys()].filter(i=>!head[i]).map(i=>[i,body.filter(r=>r[i]&&!isNumS(r[i])&&/[؀-ۿa-z]{2}/i.test(r[i])).length]).sort((a,b)=>b[1]-a[1])[0];if(tc&&tc[1]>=1){head[tc[0]]="نوع الزجاج";used["نوع الزجاج"]=1}}
 if(!used["الطول"]||!used["العرض"])return null;
 // half-read type cells → the repeated type of their block
 const ti=head.indexOf("نوع الزجاج"),li=head.indexOf("الطول");if(ti>=0){const key=z=>nameKey(String(z||"")),cnt={};body.forEach(r=>{const k=key(r[ti]);if(k&&k.length>=3)cnt[k]=(cnt[k]||0)+1});
  // a type read once is still a type; a near-copy of a more frequent type is that type («خطو» → «خطوط»)
  const ks=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a]),alias={};ks.forEach((k,i)=>{const f=ks.slice(0,i).find(z=>cnt[z]>cnt[k]&&lev(k,z)<=2);alias[k]=f?alias[f]||f:k});
  const good=ks.filter(k=>alias[k]===k),byKey={};body.forEach(r=>{const k=key(r[ti]);if(good.includes(k)&&!byKey[k])byKey[k]=r[ti]});const sized=r=>li>=0&&n0(r[li])>0;
  const wp=head.indexOf("الواصل"),blank=r=>!sized(r)&&!(wp>=0&&isNumS(r[wp])),near=i=>{let u=null,dn=null;for(let j=i-1;j>=0;j--){if(blank(data[j]))break;if(!sized(data[j]))continue;const k=alias[key(data[j][ti])];if(k){u=k;break}}for(let j=i+1;j<data.length;j++){if(blank(data[j]))break;if(!sized(data[j]))continue;const k=alias[key(data[j][ti])];if(k){dn=k;break}}return u&&dn&&u!==dn?null:u||dn};
  data.forEach((r,i)=>{if(!sized(r))return;const k=key(r[ti]);if(good.includes(k))return;let g=k&&alias[k]&&alias[k]!==k?alias[k]:(k?good.find(z=>lev(k,z)<=2&&Math.abs(k.length-z.length)<=2):null);if(!g){const n=near(i);if(n&&(!k||k.length<3||lev(k,n)<=Math.max(2,Math.floor(n.length/2))))g=n}if(g)r[ti]=byKey[g]})}
 // payments: a one-digit misread is corrected from the footer total
 const pc=head.indexOf("الواصل"),foot=data.filter(isTot).pop();if(pc>=0&&foot&&isNumS(foot[pc])){const F=v(foot,pc),cells=data.filter(r=>!isTot(r)&&isNumS(r[pc])),Sm=cells.reduce((a,r)=>a+v(r,pc),0);
  if(F>0&&Math.abs(Sm-F)>1){const cand=[];cells.forEach(r=>{const s=String(Math.round(v(r,pc)));for(let i=0;i<s.length;i++)for(let dg=0;dg<10;dg++){if(+s[i]===dg||(i===0&&dg===0))continue;const nv=+(s.slice(0,i)+dg+s.slice(i+1));if(Math.abs(Sm-v(r,pc)+nv-F)<=1)cand.push([r,nv])}});
   if(cand.length===1){const[r,nv]=cand[0];r[pc]=String(nv)}}}
 // rebuild as a text page; carried-balance rows and the box above become «رصيد سابق (قديم)»
 const words=[],cw=k=>cols[k+1]-cols[k],put=(s,k,yc)=>{if(!s)return;words.push({s,x:cols[k]+cw(k)*.1,y:yc-12,w:cw(k)*.8,h:24})},ai=head.indexOf("الإجمالي");
 const yc0=b=>(b[0]+b[1])/2;if(hi>=0)head.forEach((h,k)=>put(h,k,yc0(bands[hi])));let lastY=hi>=0?yc0(bands[hi]):0;
 data.forEach((r,i)=>{const yc=yc0(bands[ui(i)]);lastY=Math.max(lastY,yc);if(isTot(r))return;if(isOld(r)){const amt=ai>=0&&isNumS(r[ai])?r[ai]:(r.filter(isNumS).sort((a,b)=>n0(String(b).replace(/,/g,""))-n0(String(a).replace(/,/g,"")))[0]||"");
   if(amt&&ti>=0&&ai>=0){put("رصيد سابق (قديم)",ti,yc);put(amt,ai,yc)}return}r.forEach((s,k)=>{if(head[k])put(s,k,yc)})});
 if(above.old>0&&ti>=0&&ai>=0&&!data.some(isOld)){const yc=lastY+40;put("رصيد سابق (قديم)",ti,yc);put(String(above.old),ai,yc)}
 const res=parseSheet([toPdfPage(words,H+80)]);if(!(res&&res.rows&&res.rows.length))return null;if(res.stmt&&above.client)res.stmt.client=above.client;else if(above.client)res.client=above.client;return res}
gridRead57=gridRead68;
/* ===== v69: table reader fixes from the 10-statement review — (1) a misread «الإجمالي» («لاجمال»…) and an unlabelled footer row
   (its numbers = the column sums) are total rows, so the glass total and «الواصل» are no longer doubled; (2) a «قديم / مترحل» row is
   kept even when the glass-type column was not found; (3) every empty or half-read row (not only the first / last two), empty type
   cells and an unread «الباقي» box are read again in ONE extra OCR call (crops ×2, black/white — yellow rows too), and the text above
   the table (client, date, carried balance) is read inside the first OCR call: 1–2 OCR calls per statement instead of up to 6;
   (4) the statement date above the table is read (stmt.date, shown in the review name); (5) a type read badly («طوط», «خص 3 وط»,
   «10 مم») snaps to a known glass type, and the type of a block carries on past an empty separator row; (6) «اسم العملية» is kept
   as the row note (filled down its block); (7) payment dates: «7/23/2026» (month first), «27 سبتمبر», junk letters, and a year one
   behind the statement date are fixed; (8) several statement images: payments / extra lines of every page are kept. ===== */
TBLH57.unshift([/عملي|عمليه/,"ملاحظات"]);
const AR_MON69={"يناير":1,"فبراير":2,"مارس":3,"ابريل":4,"إبريل":4,"أبريل":4,"مايو":5,"يونيو":6,"يونيه":6,"يوليو":7,"يوليه":7,"اغسطس":8,"أغسطس":8,"سبتمبر":9,"اكتوبر":10,"أكتوبر":10,"نوفمبر":11,"ديسمبر":12};
let dmyYear69=0;
const _dmyIso69=dmyIso;dmyIso=function(s){const r=_dmyIso69(s);if(r)return r;const x=ND(String(s||""));
 // month first («7/23/2026»)
 let m=x.match(/(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{2,4})/);if(m){const a=+m[1],b=+m[2];let y=+m[3];if(y<100)y+=2000;if(b>12&&a>=1&&a<=12&&b<=31&&y>=2000)return`${y}-${pad(a,2)}-${pad(b,2)}`}
 // «27 سبتمبر [2026]»
 const t2=String(s||"").replace(/[٠-٩]/g,c=>c.charCodeAt(0)-1632);const k=Object.keys(AR_MON69).find(n=>t2.includes(n));if(k){const d=t2.match(/(\d{1,2})(?!\d)/),y=t2.match(/(20\d\d)/),Y=y?+y[1]:(dmyYear69||+lymd().slice(0,4));
  if(d&&+d[1]>=1&&+d[1]<=31)return`${Y}-${pad(AR_MON69[k],2)}-${pad(+d[1],2)}`}
 // «9-29» (no year) → the statement year
 m=x.match(/^\D*(\d{1,2})[\/\-.](\d{1,2})\D*$/);if(m){const Y9=dmyYear69||+lymd().slice(0,4);let a=+m[1],b=+m[2],da,mo;if(a>12){da=a;mo=b}else if(b>12){mo=a;da=b}else{da=a;mo=b}if(mo>=1&&mo<=12&&da>=1&&da<=31)return`${Y9}-${pad(mo,2)}-${pad(da,2)}`}
 return""};
// a date written above the table: «2026-09-28», «28/9/2026», «4/16/2026»
function dateOf69(s){const x=ND(String(s||""));const m=x.match(/(20\d\d)[\/\-.](\d{1,2})[\/\-.](\d{1,2})|(\d{1,2})[\/\-.](\d{1,2})[\/\-.](20\d\d)/);if(!m)return"";return dmyIso(m[0])}
// known glass types: prices, stock, plus the common ones
const GT69=["10مم شفاف","8مم شفاف","6مم شفاف","12مم شفاف","10مم رمادي","10مم برونز","10مم فيميه","خطوط","ساده","أسود رمادي","مرايا"];
function knownTypes69(){const s=new Set(GT69);try{[fprice&&fprice.glass,fprice&&fprice.agra,cprice&&cprice.glass].forEach(o=>Object.keys(o||{}).forEach(k=>{if(k&&k!=="*")s.add(k)}))}catch(e){}try{(inv||[]).forEach(x=>{if(x&&x.type)s.add(x.type)})}catch(e){}return[...s]}
function snapType69(s){const raw=String(s||"").trim();if(!raw)return"";const dg=(ND(raw).match(/\d+/)||[""])[0],lk=nameKey(raw).replace(/[a-z]/g,"");if(!lk&&!dg)return"";
 const K=knownTypes69().map(k=>({k,lk:nameKey(k),dg:(ND(k).match(/\d+/)||[""])[0]})).filter(o=>o.lk);
 if(K.some(o=>o.lk===lk&&o.dg===dg))return"";
 // «10 مم» alone → «10مم شفاف»
 if(dg&&/^م*$/.test(lk)){const c=K.filter(o=>o.dg===dg&&/^مم?شفاف$/.test(o.lk));return c.length===1?c[0].k:""}
 if(lk.length<2)return"";let best=null,tie=false;K.forEach(o=>{if(dg&&o.dg&&dg!==o.dg)return;if(o.dg&&!dg&&!/^مم?/.test(lk))return;const d=lev(lk,o.lk),lim=o.lk.length<=4?1:2;if(d>lim)return;if(!best||d<best.d){best={k:o.k,d};tie=false}else if(d===best.d&&o.k!==best.k)tie=true});
 return best&&!tie&&best.d>0?best.k:""}
// the last row is a footer when one of its numbers is the sum of the rows above it (≥ 2 rows) — label it «الإجمالي»
function foot69(T){const tk=s=>norm(String(s||"")).replace(/\s+/g,""),isN=s=>/^[-+]?\d[\d.,،٫]*$/.test(ND(String(s||"")).replace(/\s/g,"")),val=s=>n0(String(s||"").replace(/[,،](?=\d{3}\b)/g,""));
 T.forEach(r=>r.forEach((s,i)=>{const k=tk(s);if(/^(?:(?:ال|لا|ل|ا){1,3}جمال[يى]?|جمال[يى]|الاجمال.*|ال?مجموع)$/.test(k))r[i]="الإجمالي"}));
 let li=T.length-1;while(li>=0&&!T[li].some(s=>String(s||"").trim()))li--;if(li<2)return;const L=T[li];if(L.some(s=>s==="الإجمالي"))return;
 const nums=L.map((s,i)=>i).filter(i=>isN(L[i]));if(!nums.length)return;const med=T.slice(0,li).map(r=>r.filter(isN).length).filter(n=>n>=3).sort((a,b)=>a-b),mn=med[med.length>>1]||0;if(mn&&nums.length>=mn)return;
 const hit=nums.some(i=>{const v=val(L[i]);if(!(v>0))return false;let s=0,n=0;for(let j=0;j<li;j++)if(isN(T[j][i])){s+=val(T[j][i]);n++}return n>=2&&Math.abs(s-v)<=1});if(!hit)return;
 const e=L.findIndex(s=>!String(s||"").trim()||!isN(s));if(e>=0)L[e]="الإجمالي"}
async function gridRead69(c){let aw=null;const G=gridOf57(c);if(!G)return null;const W=c.width,H=c.height,{S,cols}=G;
 const d=document.createElement("canvas");d.width=W;d.height=H;const x=d.getContext("2d");x.drawImage(c,0,0);x.fillStyle="#fff";
 S.hs.forEach(s=>x.fillRect(s.a-2,s.p0-2,s.b-s.a+4,s.p1-s.p0+5));S.vs.forEach(s=>x.fillRect(s.p0-2,s.a-2,s.p1-s.p0+5,s.b-s.a+4));
 const X0=Math.max(0,cols[0]-6),X1=Math.min(W,cols[cols.length-1]+6),bw=X1-X0;let bands=[],words=[];const t0=performance.now();
 if(G.rows){for(let i=0;i+1<G.rows.length;i++){const a=G.rows[i]+3,b=G.rows[i+1]-3;if(b-a>=10)bands.push([a,b])}if(bands.length<2)return null;
  const sc=W>1400?.7:1,gap=60,topH=Math.max(0,Math.round(G.top-6)),ab=topH>40,st=document.createElement("canvas");st.width=Math.round(Math.max(bw,ab?W:0)*sc)+40;st.height=Math.round(bands.reduce((a,[p,q])=>a+(q-p)*sc+gap,gap)+(ab?topH*sc+gap:0));let amap=null;
  const y=st.getContext("2d");y.fillStyle="#fff";y.fillRect(0,0,st.width,st.height);y.imageSmoothingQuality="high";let yy=gap;const map=[];
  bands.forEach(([p,q])=>{y.drawImage(d,X0,p,bw,q-p,20,yy,bw*sc,(q-p)*sc);map.push([yy,yy+(q-p)*sc,p,q]);yy+=(q-p)*sc+gap});if(ab){y.drawImage(c,0,0,W,topH,20,yy,W*sc,topH*sc);amap=[yy,yy+topH*sc];yy+=topH*sc+gap}let o=null;try{o=await _ocrOff47(st)}catch(e){}if(!o||!o.words)return null;
  aw=amap?[]:null;o.words.forEach(w=>{const cy=w.y+w.h/2;if(amap&&cy>=amap[0]-gap*.4&&cy<=amap[1]+gap*.4){aw.push(Object.assign({},w,{x:(w.x-20)/sc,y:(w.y-amap[0])/sc,w:w.w/sc,h:w.h/sc}));return}const bi=map.findIndex(m=>cy>=m[0]-gap*.4&&cy<=m[1]+gap*.4);if(bi<0)return;const m=map[bi];words.push(Object.assign({},w,{bi,cx:X0+(w.x+w.w/2-20)/sc,x0:X0+(w.x-20)/sc,x1:X0+(w.x+w.w-20)/sc}))})}
 else{const p=Math.max(0,G.top-4),q=Math.min(H,G.bottom+4),cr=document.createElement("canvas");cr.width=bw+40;cr.height=q-p+40;const y=cr.getContext("2d");y.fillStyle="#fff";y.fillRect(0,0,cr.width,cr.height);y.drawImage(c,X0,p,bw,q-p,20,20,bw,q-p);
  let o=null;try{o=await _ocrOff47(cr)}catch(e){}if(!o||!o.words||!o.words.length)return null;const ws=o.words.map(w=>Object.assign({},w,{cy:p+w.y-20+w.h/2,cx:X0+w.x-20+w.w/2,x0:X0+w.x-20,x1:X0+w.x-20+w.w})).sort((a,b)=>a.cy-b.cy);
  const mh=ws.map(w=>w.h).sort((a,b)=>a-b)[Math.floor(ws.length/2)]||20;ws.forEach(w=>{const b=bands.find(b=>Math.abs(b.cy-w.cy)<mh*.6);if(b){b.ws.push(w);b.cy=b.ws.reduce((a,z)=>a+z.cy,0)/b.ws.length}else bands.push({cy:w.cy,ws:[w]})});
  bands.sort((a,b)=>a.cy-b.cy);words=bands.flatMap((b,i)=>b.ws.map(w=>Object.assign(w,{bi:i})));bands=bands.map(b=>[b.cy-mh/2,b.cy+mh/2])}
 if(typeof ocrLog==="function")try{ocrLog("rapid","table","",{f:"table",p:1},performance.now()-t0)}catch(e){}
 for(let k=0;k+1<cols.length;k++){const a=cols[k]+4,b=cols[k+1]-4,ws=words.filter(w=>w.cx>=cols[k]&&w.cx<cols[k+1]).map(w=>[Math.max(a,w.x0),Math.min(b,w.x1),w.bi]).sort((p,q)=>p[0]-q[0]);if(ws.length<3)continue;
  let end=ws[0][1],gap=null;for(let i=1;i<ws.length;i++){if(ws[i][0]-end>(gap?gap.w:0))gap={w:ws[i][0]-end,x:(ws[i][0]+end)/2};end=Math.max(end,ws[i][1])}
  if(gap&&gap.w>=Math.max(25,(b-a)*.08)){const L=new Set(ws.filter(z=>z[1]<=gap.x).map(z=>z[2])),Rr=new Set(ws.filter(z=>z[0]>=gap.x).map(z=>z[2]));if(L.size>=2&&Rr.size>=2&&[...L].filter(i=>Rr.has(i)).length>=1){cols.splice(k+1,0,gap.x);k++}}}
 const rr=await reread69(c,d,G,bands,cols,words,X0,bw);
 const cell=bands.map(()=>cols.slice(1).map(()=>[]));words.forEach(w=>{const ci=cols.findIndex((v,k)=>k+1<cols.length&&w.cx>=v&&w.cx<cols[k+1]);if(ci>=0&&cell[w.bi])cell[w.bi][ci].push(w)});
 const T=cell.map(r=>r.map(cs=>cs.sort((a,b)=>b.cx-a.cx).map(w=>String(w.s).trim()).filter(Boolean).join(" ").trim()));
 // text above the table: client name, a carried-balance box
 let above={client:"",old:0};try{const top=Math.max(0,Math.round(G.top-6));if(top>40){const cr=document.createElement("canvas");cr.width=W;cr.height=top;cr.getContext("2d").drawImage(c,0,0,W,top,0,0,W,top);
   const o=aw?{words:aw}:await _ocrOff47(cr);if(o&&o.words){const ws=o.words.map(w=>Object.assign({},w,{cy:w.y+w.h/2,n:norm(String(w.s))})),same=(a,b)=>Math.abs(a.cy-b.cy)<Math.max(a.h,b.h)*.8,isDate=z=>/\d+\s*[\/\-.]\s*\d+\s*[\/\-.]\s*\d*/.test(z.s);
    const kc=ws.find(w=>/مترحل|مرحل|رصيد|قديم/.test(w.n));if(kc){const n=ws.filter(w=>w!==kc&&same(w,kc)&&/\d/.test(w.s)&&!isDate(w)&&n0(String(w.s).replace(/[,،](?=\d{3}\b)/g,""))>=10&&Math.abs((w.x+w.w/2)-(kc.x+kc.w/2))<W*.25).sort((a,b)=>Math.abs((a.x+a.w/2)-(kc.x+kc.w/2))-Math.abs((b.x+b.w/2)-(kc.x+kc.w/2)))[0];if(n)above.old=n0(String(n.s).replace(/[,،](?=\d{3}\b)/g,""))}
    const ck=ws.find(w=>/عميل/.test(w.n));if(ck){const nm=[];ws.filter(w=>w!==ck&&same(w,ck)&&w.x+w.w<=ck.x+4).sort((a,b)=>b.x-a.x).some(w=>{if(/تاريخ|مترحل|مرحل|قديم|رصيد/.test(w.n)||/\d/.test(w.s))return nm.length>0;if(!/^[\/\-:]+$/.test(w.s))nm.push(w.s);return nm.length>=5});if(nm.length)above.client=cleanClient(nm.join(" "))}
    above.date=date69(ws)}}}catch(e){}
 above.small=!!G.small;if(rr&&rr.rem>0)above.rem=rr.rem;dmyYear69=above.date?+above.date.slice(0,4):0;const res=tblInterp69(T,bands,cols,H,above);if(res)fixStmt69(res,above);return res}
function tblInterp69(T,bands,cols,H,above){foot69(T);
 const nameOf=s=>{const n=norm(s).replace(/\s+/g,"");if(!n)return"";const hit=TBLH57.find(([re])=>re.test(n));return hit?hit[1]:""};
 const isNumS=s=>/^[-+]?[\d٠-٩][\d٠-٩.,،٫]*$/.test(ND(String(s||"")).replace(/\s/g,""));const isOld=r=>r.some(s=>/مترحل|مرحل|رصيدسابق|قديم/.test(norm(s||"").replace(/\s+/g,"")));
 const isTot=r=>r.some(s=>/^(?:(?:ال|لا|ل|ا){1,3}جمال[يى]?|جمال[يى])$|^الاجمال/.test(norm(s||"").replace(/\s+/g,"")));
 let hi=-1,hn=0;T.slice(0,4).forEach((r,i)=>{const n=r.filter(s=>nameOf(s)).length;if(n>hn){hn=n;hi=i}});if(hi<0){const k=T.findIndex(r=>r.some(Boolean));if(k>=0&&T[k].filter(isNumS).length<=1)hi=k}
 const head=hi>=0?T[hi].map(nameOf):T[0].map(()=>""),nc=head.length,data=T.slice(hi+1),ui=d=>hi+1+d;
 const v=(r,i)=>i<0?1:n0(String(r[i]||"").replace(/[,،](?=\d{3}\b)/g,"")),body=data.filter(r=>!isTot(r)&&!isOld(r)),real=body.filter(r=>r.filter(isNumS).length>=3).length||1,numCol=i=>body.filter(r=>isNumS(r[i])).length>=Math.max(1,real*.3);
 const N=[...Array(nc).keys()].filter(numCol);let best=null;const KS=[1e4,1,1e6,100],vals=i=>body.filter(r=>isNumS(r[i])).map(r=>v(r,i)).filter(z=>z>0),intLow=i=>{const z=vals(i);return z.length>0&&z.every(x=>Number.isInteger(x)&&x<=5)};
 if(N.length>=4){const rowsN=body.filter(r=>N.filter(i=>isNumS(r[i])).length>=4);
  for(const k of KS)for(const m of N)for(const p of N){if(p===m)continue;for(const a of N){if(a===m||a===p||intLow(a))continue;for(const b of N){if(b<=a||b===m||b===p||intLow(b))continue;for(const q of N.filter(z=>![m,p,a,b].includes(z)).concat([-1])){
   const sc=rowsN.filter(r=>{const A=v(r,a),B=v(r,b),Q=v(r,q),P=v(r,p),M=v(r,m);return A>0&&B>0&&P>=5&&M>0&&Q>0&&Q<=500&&Number.isInteger(Q)&&(k!==1e4||Q<=Math.min(A,B))&&Math.abs(A*B*Q*P/k-M)<=(M>=100?Math.max(2,M*.02):M*.03)}).length;
   if(sc<1)continue;const af=N.filter(z=>![m,p,a,b,q].includes(z)).reduce((t,z)=>Math.max(t,rowsN.filter(r=>{const A=v(r,a),B=v(r,b),Q=v(r,q),X=v(r,z);return X>0&&[100,1e4,1,1e6].some(k2=>Math.abs(A*B*Q/k2-X)<=Math.max(.02,X*.02))}).length),0);
   if(!best||sc>best.sc||(sc===best.sc&&(af>best.af||(af===best.af&&best.q<0&&q>=0))))best={sc,af,m,p,a,b,q,k}}}}}}
 if(best){const tri=[best.a,best.b,best.p],dc=i=>new Set(vals(i)).size,md=i=>{const z=vals(i).sort((a,b)=>a-b);return z[Math.floor(z.length/2)]||0},hp=head.indexOf("سعر المتر");
  const pp=tri.includes(hp)&&hp>=0?hp:tri.slice().sort((x,y)=>md(y)-md(x))[0],ab=tri.filter(z=>z!==pp);best.p=pp;best.a=ab[0];best.b=ab[1]}
 if(best&&best.sc>=Math.max(1,real*.3)){const med=i=>{const z=body.map(r=>v(r,i)).filter(t=>t>0).sort((s,t)=>s-t);return z[Math.floor(z.length/2)]||0};
  const hl=head.indexOf("الطول"),hw=head.indexOf("العرض");let L2,W2;if(hl>=0&&hw>=0&&[best.a,best.b].includes(hl)&&[best.a,best.b].includes(hw)){L2=hl;W2=hw}else[L2,W2]=med(best.a)>=med(best.b)?[best.a,best.b]:[best.b,best.a];
  const role={[L2]:"الطول",[W2]:"العرض",[best.p]:"سعر المتر",[best.m]:"الإجمالي"};if(best.q>=0)role[best.q]="العدد";
  N.forEach(i=>{if(role[i])return;const fit=body.filter(r=>{const A=v(r,L2),B=v(r,W2),Q=v(r,best.q),X=v(r,i);return A>0&&B>0&&X>0&&[100,1e4,1,1e6].some(k=>Math.abs(A*B*Q/k-X)<=Math.max(.02,X*.02))}).length;if(fit>=best.sc*.6)role[i]="إجمالي الأمتار"});
  Object.values(role).forEach(r=>{head.forEach((h,i)=>{if(h===r&&!role[i])head[i]=""})});Object.entries(role).forEach(([i,r])=>{head[+i]=r})}
 if(above&&above.small&&!best)return null;
 const used={};head.forEach((h,i)=>{if(!h)return;if(used[h])head[i]="";else used[h]=1});
 {const M4=head.indexOf("الإجمالي");if(M4>=0){const tot=body.reduce((a,r)=>a+(r.filter(isNumS).length>=3?v(r,M4):0),0);data.forEach(r=>{const nz=r.map((s,i)=>i).filter(i=>isNumS(r[i]));if(nz.length===1&&tot>0&&Math.abs(v(r,nz[0])-tot)<=1)r[nz[0]]=""})}}
 if(best){const L3=head.indexOf("الطول"),W3=head.indexOf("العرض"),Q3=head.indexOf("العدد"),P3=head.indexOf("سعر المتر"),M3=head.indexOf("الإجمالي"),K=best.k,dg=z=>String(z||"").replace(/[^\d]/g,"");
  const rates=Object.entries(body.reduce((o,r)=>{const p=dg(r[P3]);if(p&&p.length<=5)o[p]=(o[p]||0)+1;return o},{})).filter(([k,n])=>n>=2).map(([k])=>k).sort((a,b)=>b.length-a.length);
  body.forEach(r=>{if(L3<0||W3<0||P3<0||M3<0)return;const A=v(r,L3),B=v(r,W3),Q=Q3>=0&&v(r,Q3)>0?v(r,Q3):1;if(!(A>0&&B>0))return;
   // amount and price read as one number («3501250»)
   if(!dg(r[M3])){const src=[P3].concat([...Array(r.length).keys()].filter(i=>![L3,W3,Q3,P3,M3].includes(i))).find(i=>dg(r[i]).length>5);if(src!==undefined){const s2=dg(r[src]);for(const R2 of rates){let am=null;if(s2.endsWith(R2))am=s2.slice(0,-R2.length);else if(s2.startsWith(R2))am=s2.slice(R2.length);if(am&&Math.abs(A*B*Q*n0(R2)/K-n0(am))<=Math.max(2,n0(am)*.02)){if(src!==P3)r[src]="";r[P3]=R2;r[M3]=am;break}}}}
   if(Q3>=0&&!dg(r[Q3])){const Mx=v(r,M3),Px=v(r,P3),qq=Mx>0&&Px>0?Mx*K/(A*B*Px):0;if(qq>=.9&&Math.abs(qq-Math.round(qq))<.08)r[Q3]=String(Math.round(qq))}
   // the amount read into the next (unnamed) column: moved back when it matches the computed amount
   if(!dg(r[M3])&&v(r,P3)>=5){const c2=A*B*Q*v(r,P3)/K,j=[...Array(r.length).keys()].find(i=>!head[i]&&isNumS(r[i])&&Math.abs(v(r,i)-c2)<=Math.max(2,c2*.02));if(j!==undefined){r[M3]=r[j];r[j]=""}}
   const P=v(r,P3);if(!(P>=5))return;const calc=A*B*Q*P/K,got=v(r,M3),cs=String(Math.round(calc)),gs=dg(r[M3]);
   // a lost or misread leading digit («,496» for 1,496): the computed amount ends with what was read
   if(gs&&Math.abs(calc-got)>Math.max(2,calc*.02)&&gs.length<cs.length&&cs.endsWith(gs))r[M3]=cs})}
 if(!used["نوع الزجاج"]){const tc=[...Array(nc).keys()].filter(i=>!head[i]).map(i=>[i,body.filter(r=>r[i]&&!isNumS(r[i])&&/[؀-ۿa-z]{2}/i.test(r[i])).length]).sort((a,b)=>b[1]-a[1])[0];if(tc&&tc[1]>=1){head[tc[0]]="نوع الزجاج";used["نوع الزجاج"]=1}}
 if(!used["الطول"]||!used["العرض"])return null;
 // half-read type cells → the repeated type of their block
 const ti=head.indexOf("نوع الزجاج"),li=head.indexOf("الطول");if(ti>=0)data.forEach(r=>{if(li>=0&&!(n0(r[li])>0))return;const s=snapType69(r[ti]);if(s)r[ti]=s});if(ti>=0){const key=z=>nameKey(String(z||"")),cnt={};body.forEach(r=>{const k=key(r[ti]);if(k&&k.length>=3)cnt[k]=(cnt[k]||0)+1});
  // a type read once is still a type; a near-copy of a more frequent type is that type («خطو» → «خطوط»)
  const ks=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a]),alias={};ks.forEach((k,i)=>{const f=ks.slice(0,i).find(z=>cnt[z]>cnt[k]&&lev(k,z)<=2);alias[k]=f?alias[f]||f:k});
  const good=ks.filter(k=>alias[k]===k),byKey={};body.forEach(r=>{const k=key(r[ti]);if(good.includes(k)&&!byKey[k])byKey[k]=r[ti]});const sized=r=>li>=0&&n0(r[li])>0;
  const wp=head.indexOf("الواصل"),blank=r=>!sized(r)&&!(wp>=0&&isNumS(r[wp])),near=i=>{let u=null,dn=null;for(let j=i-1;j>=0;j--){if(blank(data[j]))break;if(!sized(data[j]))continue;const k=alias[key(data[j][ti])];if(k){u=k;break}}for(let j=i+1;j<data.length;j++){if(blank(data[j]))break;if(!sized(data[j]))continue;const k=alias[key(data[j][ti])];if(k){dn=k;break}}if(!u&&!dn&&good.length===1){for(let j=i-1;j>=0;j--){if(!sized(data[j]))continue;const k=alias[key(data[j][ti])];if(k){u=k;break}}}return u&&dn&&u!==dn?null:u||dn};
  data.forEach((r,i)=>{if(!sized(r))return;const k=key(r[ti]);if(good.includes(k))return;let g=k&&alias[k]&&alias[k]!==k?alias[k]:(k?good.find(z=>lev(k,z)<=2&&Math.abs(k.length-z.length)<=2):null);if(!g){const n=near(i);if(n&&(!k||k.length<3||lev(k,n)<=Math.max(2,Math.floor(n.length/2))))g=n}if(g)r[ti]=byKey[g]})}
 // payments: a one-digit misread is corrected from the footer total
 const pc=head.indexOf("الواصل"),foot=data.filter(isTot).pop();if(pc>=0&&foot&&isNumS(foot[pc])){const F=v(foot,pc),cells=data.filter(r=>!isTot(r)&&isNumS(r[pc])),Sm=cells.reduce((a,r)=>a+v(r,pc),0);
  if(F>0&&Math.abs(Sm-F)>1){const cand=[];cells.forEach(r=>{const s=String(Math.round(v(r,pc)));for(let i=0;i<s.length;i++)for(let dg=0;dg<10;dg++){if(+s[i]===dg||(i===0&&dg===0))continue;const nv=+(s.slice(0,i)+dg+s.slice(i+1));if(Math.abs(Sm-v(r,pc)+nv-F)<=1)cand.push([r,nv])}});
   if(cand.length===1){const[r,nv]=cand[0];r[pc]=String(nv)}}}
 // «اسم العملية» (a merged cell) → the note of every sized row of its block
 {const ni=head.indexOf("ملاحظات"),L4=head.indexOf("الطول");if(ni>=0&&L4>=0){let blk=[];const flush=()=>{const ns=[...new Set(blk.map(r=>String(r[ni]||"").trim()).filter(Boolean))];if(ns.length===1)blk.forEach(r=>{r[ni]=ns[0]});blk=[]};
  data.forEach(r=>{if(isTot(r))return flush();if(n0(r[L4])>0)blk.push(r);else{const t2=String(r[ni]||"").trim();if(t2&&!r.some((s,k)=>k!==ni&&String(s||"").trim()))blk.push(r);else flush()}});flush()}}
 // rebuild as a text page; carried-balance rows and the box above become «رصيد سابق (قديم)»
 const words=[],cw=k=>cols[k+1]-cols[k],put=(s,k,yc)=>{if(!s)return;words.push({s,x:cols[k]+cw(k)*.1,y:yc-12,w:cw(k)*.8,h:24})},ai=head.indexOf("الإجمالي");
 const yc0=b=>(b[0]+b[1])/2;if(hi>=0)head.forEach((h,k)=>put(h,k,yc0(bands[hi])));let lastY=hi>=0?yc0(bands[hi]):0;
 data.forEach((r,i)=>{const yc=yc0(bands[ui(i)]);lastY=Math.max(lastY,yc);if(isTot(r))return;if(isOld(r)){const amt=ai>=0&&isNumS(r[ai])?r[ai]:(r.filter(isNumS).sort((a,b)=>n0(String(b).replace(/,/g,""))-n0(String(a).replace(/,/g,"")))[0]||"");
   const tj=ti>=0?ti:r.findIndex(s=>/مترحل|مرحل|رصيدسابق|قديم/.test(norm(s||"").replace(/\s+/g,"")));if(amt&&tj>=0&&ai>=0&&tj!==ai){put("رصيد سابق (قديم)",tj,yc);put(amt,ai,yc)}return}r.forEach((s,k)=>{if(!head[k])return;if((head[k]==="الباقي"||head[k]==="الواصل")&&String(s||"").trim()&&!isNumS(s)){const dI=head.indexOf("التاريخ");if(dI>=0&&!String(r[dI]||"").trim()&&/\d{1,4}\s*[\/\-.]\s*\d{1,2}/.test(ND(String(s))))put(s,dI,yc);return}put(s,k,yc)})});
 const tw=ti>=0?ti:head.indexOf("العرض");if(above.old>0&&tw>=0&&ai>=0&&!data.some(isOld)){const yc=lastY+40;put("رصيد سابق (قديم)",tw,yc);put(String(above.old),ai,yc)}
 const res=parseSheet([toPdfPage(words,H+80)]);if(!(res&&res.rows&&res.rows.length))return null;if(res.stmt&&above.client)res.stmt.client=above.client;else if(above.client)res.client=above.client;return res}
// date next to «التاريخ» above the table (or any full date there)
function date69(ws){if(!ws||!ws.length)return"";const dk=ws.find(w=>/تاريخ|تارىخ/.test(w.n||""));
 const C=(dk?ws.filter(w=>Math.abs(w.cy-dk.cy)<Math.max(w.h,dk.h)*.8):ws).slice().sort((a,b)=>a.x-b.x);
 for(const w of C){const d=dateOf69(w.s);if(d)return d}const j=dateOf69(C.filter(w=>/\d/.test(w.s)).map(w=>w.s).join(""));if(j)return j;
 if(dk){for(const w of ws){const d=dateOf69(w.s);if(d)return d}}return""}
// Otsu threshold → black text on white (works on yellow / green / grey cells)
function bw69(y,W2,H2){const id=y.getImageData(0,0,W2,H2),D2=id.data,h=new Array(256).fill(0);let n=0,sum=0;
 for(let j=0;j<D2.length;j+=4){const g=Math.round(.3*D2[j]+.59*D2[j+1]+.11*D2[j+2]);D2[j]=g;h[g]++;n++;sum+=g}
 let sB=0,wB=0,best=0,th=128;for(let t=0;t<256;t++){wB+=h[t];if(!wB)continue;const wF=n-wB;if(!wF)break;sB+=t*h[t];const mB=sB/wB,mF=(sum-sB)/wF,v=wB*wF*(mB-mF)*(mB-mF);if(v>best){best=v;th=t}}
 let dark=0;for(let j=0;j<D2.length;j+=4)if(D2[j]<=th)dark++;const inv=dark>n/2;
 for(let j=0;j<D2.length;j+=4){let b=D2[j]<=th?0:255;if(inv)b=255-b;D2[j]=D2[j+1]=D2[j+2]=b}y.putImageData(id,0,0)}
// ONE extra OCR call for: rows read empty or in one column only, empty glass-type cells, an unread «الباقي» box
async function reread69(c,d,G,bands,cols,words,X0,bw){if(!G.rows||!bands.length)return null;
 const colOf=x=>cols.findIndex((v,k)=>k+1<cols.length&&x>=v&&x<cols[k+1]),txt=bands.map(()=>cols.slice(1).map(()=>""));
 words.forEach(w=>{const k=colOf(w.cx);if(k>=0&&txt[w.bi])txt[w.bi][k]+=" "+String(w.s)});
 const nm=s=>{const n=norm(String(s||"")).replace(/\s+/g,"");const h=n&&TBLH57.find(([re])=>re.test(n));return h?h[1]:""},isN=s=>/\d/.test(String(s||""))&&!/[؀-ۿ]{2}/.test(String(s||""));
 let hi=-1,hn=0;txt.slice(0,4).forEach((r,i)=>{const n=r.filter(nm).length;if(n>hn){hn=n;hi=i}});
 const hd=hi>=0?txt[hi].map(nm):[],tc=hd.indexOf("نوع الزجاج"),rc=hd.indexOf("الباقي"),crops=[];
 for(let i=hi+1;i<bands.length&&crops.length<36;i++){const r=txt[i],filled=r.filter(s=>s.trim()).length;if(filled===1&&/^[\s\-–0.,٠]+$/.test(r.find(z=>z.trim())))continue;
  if(filled<=1)crops.push({k:"row",i,x:X0,y:bands[i][0],w:bw,h:bands[i][1]-bands[i][0]});
  else if(tc>=0&&!r[tc].trim()&&r.filter(isN).length>=3)crops.push({k:"cell",i,ci:tc,x:cols[tc]+3,y:bands[i][0],w:cols[tc+1]-cols[tc]-6,h:bands[i][1]-bands[i][0]})}
 if(rc>=0&&hi>=0){const n2=Math.min(bands.length-1,hi+3);if(!txt.slice(hi+1,n2+1).some(r=>/\d/.test(r[rc])))crops.push({k:"rem",x:cols[rc]+2,y:bands[hi][1]+2,w:cols[rc+1]-cols[rc]-4,h:bands[n2][1]-bands[hi][1]-2})}
 const cr=crops.filter(o=>o.w>6&&o.h>6);if(!cr.length)return null;
 const mw=Math.max(...cr.map(o=>o.w)),s=mw*2>3600?3600/mw:2,gap=50,st=document.createElement("canvas");st.width=Math.round(mw*s)+40;st.height=Math.round(cr.reduce((a,o)=>a+o.h*s+gap,gap));
 const y=st.getContext("2d");y.fillStyle="#fff";y.fillRect(0,0,st.width,st.height);let yy=gap;
 cr.forEach(o=>{const t=document.createElement("canvas");t.width=Math.round(o.w*s);t.height=Math.round(o.h*s);const z=t.getContext("2d");z.fillStyle="#fff";z.fillRect(0,0,t.width,t.height);z.imageSmoothingQuality="high";
  z.drawImage(o.k==="rem"?c:d,o.x,o.y,o.w,o.h,0,0,t.width,t.height);bw69(z,t.width,t.height);y.drawImage(t,20,yy);o.y0=yy;o.y1=yy+t.height;yy+=t.height+gap});
 let o=null;const t0=performance.now();try{o=await _ocrOff47(st)}catch(e){}if(typeof ocrLog==="function")try{ocrLog("rapid","table","",{f:"table",p:2},performance.now()-t0)}catch(e){}
 if(!o||!o.words)return null;let rem=0;const remS=[];
 o.words.forEach(w=>{const cy=w.y+w.h/2,q=cr.find(z=>cy>=z.y0-gap*.4&&cy<=z.y1+gap*.4);if(!q)return;const X=q.x+(w.x+w.w/2-20)/s,x0=q.x+(w.x-20)/s,x1=q.x+(w.x+w.w-20)/s;
  if(q.k==="rem"){remS.push([w.x,String(w.s)]);return}
  if(q.k==="cell"){const m=(cols[q.ci]+cols[q.ci+1])/2;words.push(Object.assign({},w,{bi:q.i,cx:m,x0:Math.max(cols[q.ci]+1,x0),x1:Math.min(cols[q.ci+1]-1,x1)}));return}
  const k=colOf(X);if(k<0||txt[q.i][k].trim())return;words.push(Object.assign({},w,{bi:q.i,cx:X,x0,x1}))});
 if(remS.length){const v=remS.sort((a,b)=>a[0]-b[0]).map(z=>z[1]).join("").replace(/[٠-٩]/g,ch=>ch.charCodeAt(0)-1632).replace(/[,،](?=\d{3}\b)/g,"").match(/\d+(?:\.\d+)?/);if(v)rem=+v[0]}
 return{rem}}
// statement fields after reading: date, «الباقي» from the box, payment dates
function fixStmt69(res,above){const S=res.stmt;if(!S)return;if(above.date)S.date=above.date;if((S.rem===null||S.rem===undefined)&&above.rem>0)S.rem=above.rem;
 (S.pays||[]).forEach(p=>{const raw=String(p.date||"");if(!raw.trim())return;const cl=raw.replace(/[A-Za-z]+/g," ").replace(/\s+/g," ").trim();let iso=dmyIso(cl);
  if(iso){if(S.date&&iso<S.date){const dd=(Date.parse(S.date)-Date.parse(iso))/864e5,y1=(+iso.slice(0,4)+1)+iso.slice(4);if(dd>60&&y1<=lymd())iso=y1}
   const lab=cl.replace(/[\d\/\-.,،\s]+/g," ").trim().split(" ").filter(z=>z&&!AR_MON69[z]).join(" ");if(lab&&!String(p.of||"").includes(lab))p.of=((p.of||"")+" "+lab).trim();p.date=iso}
  else p.date=cl})}
let acc69=null;
gridRead57=async function(c){const r=await gridRead69(c);if(r&&r.stmt&&acc69)acc69.push(r.stmt);return r};
// several statement images: payments / extra lines of every image are kept, the date goes into the review name
const _imp69=importImgs55;importImgs55=async function(files){acc69=[];try{return await _imp69.apply(this,arguments)}finally{const L=acc69||[];acc69=null;
 try{if(rev&&rev.stmt&&L.length&&rev.stmt===L[0]){const S=rev.stmt;S.pays=S.pays||[];S.extras=S.extras||[];L.slice(1).forEach(x=>{(x.pays||[]).forEach(p=>S.pays.push(p));(x.extras||[]).forEach(e=>S.extras.push(e));if((S.rem===null||S.rem===undefined)&&x.rem!=null)S.rem=x.rem;if(!S.date&&x.date)S.date=x.date});
  if(S.date&&rev.name&&!String(rev.name).includes(S.date))rev.name=rev.name+" · "+S.date;if(mode==="rev")renderRev()}}catch(e){}}};
/* ===== v70: table reader — checks after v69 on 11 real statements: (1) glass-type cells holding OCR junk («الا», «I it», «x», «−»)
   are emptied instead of being taken as types; (2) a type carries past an empty separator row only when the whole table has a single
   type (it used to paint «أسود رمادى» over the «10مم شفاف» block); (3) an extra line read like «قديم» («تنيم») is the previous
   balance; (4) an extra line with no words (a stray number in an empty row, «0.0 −») is dropped; (5) a price read without its first digit takes the price of the other rows that gives the row's amount; (6) a table with a single glass type fills every empty type cell with it; (7) a carried-balance box with no
   number is not filled from a stray digit (it must be ≥ 10 and next to the label); (8) the thousands separator in a carried-balance box is read («2,964» was 2.964). ===== */
const validType70=s=>{const t=String(s||"").trim();if(!t)return false;const ar=(t.match(/[\u0621-\u064A]/g)||[]).length;if(ar>=4)return true;if(ar>=2&&/\d/.test(t))return true;try{return!!snapType69(t)}catch(e){return false}};
const _gridRead70=gridRead57;gridRead57=async function(c){const res=await _gridRead70.apply(this,arguments);try{if(!res)return res;
 (res.rows||[]).forEach(r=>{if(r.type&&!validType70(r.type))r.type=""});
 // a price read without its first digit («900» for 1900): the price used on other rows that gives the row's amount
 {const am=r=>n0(String(r.amt==null?'':r.amt).replace(/[,،]/g,'')),rs=(res.rows||[]).filter(r=>n0(r.l)>0&&n0(r.w)>0&&am(r)>0),qv=r=>Math.max(1,n0(r.q)||1),fit=(r,P,K)=>Math.abs(n0(r.l)*n0(r.w)*qv(r)*P/K-am(r))<=Math.max(2,am(r)*.02);
  const K=[1e4,1,1e6,100].map(k=>[k,rs.filter(r=>fit(r,n0(r.rate),k)).length]).sort((a,b)=>b[1]-a[1])[0];if(K&&K[1]>=1){const cnt={};rs.forEach(r=>{const p=n0(r.rate);if(p>0)cnt[p]=(cnt[p]||0)+1});const common=Object.keys(cnt).filter(p=>cnt[p]>=2).map(Number);
   rs.forEach(r=>{if(fit(r,n0(r.rate),K[0]))return;const P=common.find(p=>fit(r,p,K[0]));if(P)r.rate=P})}}
 {const sz=(res.rows||[]).filter(r=>n0(r.l)>0&&n0(r.w)>0),ty=[...new Set(sz.map(r=>String(r.type||"").trim()).filter(Boolean).map(x=>nameKey(x)))];if(ty.length===1){const one=sz.find(r=>String(r.type||"").trim()).type;sz.forEach(r=>{if(!String(r.type||"").trim())r.type=one})}}
 const S=res.stmt;if(S&&Array.isArray(S.extras)){S.extras=S.extras.filter(e=>e.old||/[\u0621-\u064Aa-z]{2}/i.test(String(e.type||"")));
  S.extras.forEach(e=>{if(e.old)return;const k=nameKey(String(e.type||""));if(k.length>=3&&k.length<=5&&lev(k,"قديم")<=2&&!/\d/.test(String(e.type))){e.old=true;e.type=t("stOld")||"رصيد سابق (قديم)"}})}}catch(e){}return res};
/* ===== v71: multi-factory — (1) factories list «facs» (add / rename / stop / delete-if-empty, Manager + Admin); (2) every factory row / payment carries fid (missing = "f1"), the factory pages see one factory at a time (FAC71.cur); faccarry / fprice per factory (f1 keeps the old keys, others key@fid); (3) orders: mandatory type (سيكوريت / خام) + factory; raw orders have no factory rows and are not in receiving; (4) receiving totals per factory; (5) Excel / monthly archive / cleanup / label per factory ===== */
Object.assign(L.ar,{fcsT:"المصانع",fcsBtn:"🏭 المصانع",fcsNew:"+ مصنع جديد",fcsName:"اسم المصنع",fcsStop:"إيقاف",fcsRun:"تشغيل",fcsDel:"حذف",fcsOff:"موقوف",fcsDup:"يوجد مصنع بالاسم نفسه.",fcsEmpty:"اكتب اسم المصنع.",fcsNoDel:"لهذا المصنع أوامر أو دفعات مسجلة — يمكن إيقافه فقط.",fcsSaved:"تم حفظ المصانع.",fcsDelQ:n=>`حذف «${n}»؟`,fcsClose:"إغلاق",fcsNoRight:"إدارة المصانع متاحة للمدير والمدير العام فقط.",
 fcsAll:"كل المصانع",fcsSel:"المصنع",fcsSum:"ملخص كل المصانع",fcsPayPick:"اختر مصنعًا لتسجيل دفعة أو ترحيل.",
 okKind:"النوع",okSec:"سيكوريت",okRaw:"خام",okFid:"المصنع",okFidPick:"— اختر المصنع —",okRawFac:"خام — من المخزن",okNeedKind:"اختر نوع الأمر: سيكوريت أم خام.",okNeedFid:"اختر مصنع الأمر.",okFidOff:"هذا المصنع موقوف — اختر مصنعًا آخر.",
 rcRaw:"أمر خام — ليس من مصنع.",rcTot:"الإجمالي",rcByF:"حسب المصنع"});
Object.assign(L.en,{fcsT:"Factories",fcsBtn:"🏭 Factories",fcsNew:"+ New factory",fcsName:"Factory name",fcsStop:"Stop",fcsRun:"Resume",fcsDel:"Delete",fcsOff:"stopped",fcsDup:"A factory with this name exists.",fcsEmpty:"Type the factory name.",fcsNoDel:"This factory has orders or payments — it can only be stopped.",fcsSaved:"Factories saved.",fcsDelQ:n=>`Delete «${n}»?`,fcsClose:"Close",fcsNoRight:"Only Manager / Admin manage factories.",
 fcsAll:"All factories",fcsSel:"Factory",fcsSum:"All factories summary",fcsPayPick:"Pick a factory to add a payment or carried amount.",
 okKind:"Type",okSec:"Securit",okRaw:"Raw",okFid:"Factory",okFidPick:"— pick the factory —",okRawFac:"Raw — from stock",okNeedKind:"Pick the order type: securit or raw.",okNeedFid:"Pick the order's factory.",okFidOff:"This factory is stopped — pick another one.",
 rcRaw:"Raw order — not from a factory.",rcTot:"Total",rcByF:"By factory"});

/* ---- (1) factories list ---- */
const FAC71={cur:null,list:[],seq:1,prices:{},
 dname(){return typeof brandLoad==="function"?"المصنع 1":L.ar.lbFac},
 def(){return{seq:1,list:[{id:"f1",name:FAC71.dname(),off:false}]}},
 norm(d){return d&&Array.isArray(d.list)&&d.list.length?d:FAC71.def()},
 async load(){const d=FAC71.norm(await dbGet("facs",{}));FAC71.list=d.list;FAC71.seq=n0(d.seq)||1;return d},
 byId(fid){return FAC71.list.find(f=>f.id===(fid||"f1"))},
 name(fid){const f=FAC71.byId(fid);return f?f.name:String(fid||"")},
 active(){return FAC71.list.filter(f=>!f.off)}};
const fidOf71=x=>(x&&x.fid)||"f1";
const facsCan71=()=>canPrice();
const nkey71=s=>String(s||"").trim().replace(/\s+/g," ").toLowerCase();
async function facsUsed71(fid){const [a,p,s]=await Promise.all([dbRaw71("facacc",[]),dbRaw71("facpay",[]),dbRaw71("sorders",[])]);
 return a.some(r=>fidOf71(r)===fid)||p.some(r=>fidOf71(r)===fid)||s.some(o=>o&&o.kind!=="raw"&&fidOf71(o)===fid)}
async function facsMut71(fn,what){if(!facsCan71()){toast(t("fcsNoRight"));return false}let res=false;
 const r=await rmw("facs",{},d=>{d=JSON.parse(JSON.stringify(FAC71.norm(d)));if(fn(d)===false)return undefined;res=true;return d});
 if(r){FAC71.list=FAC71.norm(r).list;FAC71.seq=n0(r.seq)||1}if(res)audit("factory list",what);return res}
async function facsAdd(name,ty){const nm=String(name||"").trim().replace(/\s+/g," ");if(!nm){toast(t("fcsEmpty"));return false}let id="";
 const ok=await facsMut71(d=>{if(d.list.some(f=>nkey71(f.name)===nkey71(nm))){toast(t("fcsDup"));return false}d.seq=Math.max(n0(d.seq),...d.list.map(f=>n0(String(f.id).slice(1))))+1;id="f"+d.seq;d.list.push(Object.assign({id,name:nm,off:false,ts:new Date().toISOString(),by:me.username},ty==="alu"?{t:"alu"}:{}))},"add "+nm+(ty==="alu"?" (alu)":""));
 if(ok&&ty!=="alu"){const src=await dbRaw71("fprice",{});await rmw(fpKey71(id),{},()=>JSON.parse(JSON.stringify(src)));await facPricesLoad71()}return ok?id:false}
async function facsRename(fid,name){const nm=String(name||"").trim().replace(/\s+/g," ");if(!nm){toast(t("fcsEmpty"));return false}const old=FAC71.name(fid);
 return facsMut71(d=>{const f=d.list.find(x=>x.id===fid);if(!f)return false;if(d.list.some(x=>x.id!==fid&&nkey71(x.name)===nkey71(nm))){toast(t("fcsDup"));return false}if(f.name===nm)return false;f.name=nm},`rename ${old} → ${nm}`)}
async function facsStop(fid,on){return facsMut71(d=>{const f=d.list.find(x=>x.id===fid);if(!f||!!f.off===!!on)return false;f.off=!!on},`${on?"stop":"resume"} ${FAC71.name(fid)}`)}
async function facsDel(fid){if(!facsCan71()){toast(t("fcsNoRight"));return false}if(await facsUsed71(fid)){toast(t("fcsNoDel"));return false}const nm=FAC71.name(fid);
 const ok=await facsMut71(d=>{if(d.list.length<2)return false;const i=d.list.findIndex(x=>x.id===fid);if(i<0)return false;d.list.splice(i,1)},"delete "+nm);
 if(ok&&fid!=="f1"){await rmw(fpKey71(fid),{},()=>({}));await rmw(fcKey71(fid),{},()=>({}))}if(ok&&FAC71.cur===fid)FAC71.cur="f1";return ok}

/* dialog */
async function facsDlg71(){await FAC71.load();let m=$("#facsM");if(!m){m=document.createElement("div");m.id="facsM";m.className="no-print";document.body.appendChild(m)}m.hidden=false;
 const draw=async()=>{const used={};for(const f of FAC71.list)used[f.id]=await facsUsed71(f.id);
  m.innerHTML=`<div class="pbox" role="dialog" aria-modal="true"><h2>🏭 ${t("fcsT")}</h2><div class="fcsl">${FAC71.list.map(f=>`<div class="fcsr${f.off?" off":""}" data-fid="${f.id}"><input type="text" class="fcsn" value="${esc(f.name)}" aria-label="${t("fcsName")}">${f.off?`<span class="chp">${t("fcsOff")}</span>`:""}<button class="ghost" data-fx="stop">${t(f.off?"fcsRun":"fcsStop")}</button>${used[f.id]||FAC71.list.length<2?"":`<button class="ghost danger" data-fx="del">${t("fcsDel")}</button>`}</div>`).join("")}</div>
  <div class="fcsr"><input type="text" id="fcsNewN" placeholder="${t("fcsName")}"><button class="big sm" data-fx="add">${t("fcsNew")}</button></div><div class="chb"><button class="ghost" data-fx="close">${t("fcsClose")}</button></div></div>`;
  const nn=m.querySelector("#fcsNewN");if(nn)nn.focus()};
 const done=()=>{m.hidden=true;m.removeEventListener("click",h);m.removeEventListener("keydown",kh);m.removeEventListener("change",ch);if(mode==="fac")drawFac();if(mode==="ord"&&typeof renderOrdForm==="function")renderOrdForm()};
 const h=async e=>{const b=e.target.closest("[data-fx]");if(!b)return;const fx=b.dataset.fx,row=b.closest("[data-fid]"),fid=row&&row.dataset.fid;
  if(fx==="close")return done();
  if(fx==="add"){const nn=m.querySelector("#fcsNewN"),nt=m.querySelector("#fcsNewT");if(await facsAdd(nn&&nn.value,nt&&nt.value)){toast(t("fcsSaved"));await draw()}return}
  if(fx==="stop"){const f=FAC71.byId(fid);if(f&&await facsStop(fid,!f.off))await draw();return}
  if(fx==="del"){if(!(await askConfirm(t("fcsDelQ")(FAC71.name(fid)),t("fcsDel"))))return;if(await facsDel(fid))await draw();return}};
 const ch=async e=>{const el=e.target;if(!el.classList||!el.classList.contains("fcsn"))return;const fid=el.closest("[data-fid]").dataset.fid;if(!(await facsRename(fid,el.value)))el.value=FAC71.name(fid)};
 const kh=e=>{if(e.key==="Escape"){e.stopPropagation();done();return}if(e.key==="Enter"&&e.target.id==="fcsNewN"){e.preventDefault();m.querySelector('[data-fx="add"]').click()}else if(e.key==="Enter"&&e.target.classList.contains("fcsn")){e.preventDefault();e.target.blur()}};
 m.addEventListener("click",h);m.addEventListener("keydown",kh);m.addEventListener("change",ch);await draw()}
{const s=document.createElement("style");s.textContent=`#facsM{position:fixed;inset:0;z-index:118;background:rgba(10,8,2,.6);display:flex;align-items:center;justify-content:center;padding:16px}#facsM[hidden]{display:none}
#facsM .pbox{background:var(--card);color:var(--tx);border:1px solid var(--bd);border-radius:18px;padding:20px;width:min(620px,100%);max-height:90vh;overflow:auto;box-shadow:0 30px 60px -20px rgba(0,0,0,.6)}
.fcsr{display:flex;gap:8px;align-items:center;margin:8px 0}.fcsr input{flex:1}.fcsr.off input{opacity:.6}.fcbar{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:8px 0}.fcbar select{min-width:200px}
.okb{display:flex;gap:8px;align-items:center;flex-wrap:wrap;width:100%;margin-top:8px;padding-top:8px;border-top:1px dashed var(--bd)}.okb .seg{display:inline-flex;gap:6px;border-radius:12px;padding:2px}.okb select{min-width:200px}
.okb .bad,.okb select.bad{outline:2px solid #e5484d;outline-offset:2px;animation:okShake .3s}@keyframes okShake{25%{transform:translateX(3px)}75%{transform:translateX(-3px)}}
.fbadge{display:inline-block;font-size:.78em;padding:1px 7px;border-radius:8px;border:1px solid var(--bd);margin-inline-start:6px;white-space:nowrap}.fbadge.raw{border-style:dashed}
.rcf{display:flex;gap:8px;flex-wrap:wrap;margin:6px 0}.rcf .st{min-width:150px}`;document.head.appendChild(s)}
Object.assign(ACT,{facsdlg:()=>facsDlg71()});

/* ---- (2) scoped factory storage: the factory page sees FAC71.cur only; everything else sees all rows ---- */
const fpKey71=fid=>!fid||fid==="f1"?"fprice":"fprice@"+fid,fcKey71=fid=>!fid||fid==="f1"?"faccarry":"faccarry@"+fid;
const facScoped71=k=>k==="facacc"||k==="facpay";
const sc71=()=>mode==="fac"&&FAC71.cur&&FAC71.cur!=="*"?FAC71.cur:null;
const _dbGet71=dbGet,_rmw71=rmw,_dbSet71=dbSet;
const dbRaw71=(k,def)=>_dbGet71(k,def);
async function rmwRaw71(key,def,fn){for(let i=0;i<6;i++){const cur=await _dbGet71(key,def),nv=fn(cur);if(nv===undefined)return cur;if(await store.set(key,JSON.stringify(nv),true))return nv}conflict();return null}
dbGet=async function(k,def){const s=sc71();
 if(k==="fprice")return _dbGet71(fpKey71(s),def);if(k==="faccarry")return _dbGet71(fcKey71(s),def);
 const v=await _dbGet71(k,def);return facScoped71(k)&&s&&Array.isArray(v)?v.filter(x=>fidOf71(x)===s):v};
rmw=async function(key,def,fn){const s=sc71();
 if(key==="fprice")return _rmw71(fpKey71(s),def,fn);if(key==="faccarry")return _rmw71(fcKey71(s),def,fn);
 if(!facScoped71(key))return _rmw71(key,def,fn);
 const r=await rmwRaw71(key,def,full=>{full=Array.isArray(full)?full:[];const mine=s?full.filter(x=>fidOf71(x)===s):full,rest=s?full.filter(x=>fidOf71(x)!==s):[];
  const nv=fn(mine);if(nv===undefined)return undefined;(nv||[]).forEach(x=>{if(x&&typeof x==="object"&&!x.fid)x.fid=s||"f1"});return rest.concat(nv||[])});
 return r&&s?r.filter(x=>fidOf71(x)===s):r};
dbSet=function(k,v,now){const s=sc71();if(k==="fprice")return _dbSet71(fpKey71(s),v,now);if(k==="faccarry")return _dbSet71(fcKey71(s),v,now);
 if(facScoped71(k)&&s){rmw(k,[],()=>v);return}return _dbSet71(k,v,now)};
/* prices of every factory (frozen row prices use the row's own factory) */
const fpNorm71=f=>({glass:f.glass||{},agra:f.agra||{},proc:f.proc||{},wjm:n0(f.wjm),wjo:n0(f.wjo),wjd:n0(f.wjd),glassDef:n0(f.glassDef),agraDef:n0(f.agraDef)});
async function facPricesLoad71(){const P={};for(const f of FAC71.list)P[f.id]=fpNorm71(await _dbGet71(fpKey71(f.id),{}));FAC71.prices=P}
const _loadPrices2_71=loadPrices2;loadPrices2=async function(){await FAC71.load();await _loadPrices2_71.apply(this,arguments);await facPricesLoad71()};
const _facDefMp71=facDefMp;facDefMp=function(r){const p=FAC71.prices[fidOf71(r)];if(!p)return _facDefMp71.apply(this,arguments);const keep=fprice;fprice=p;try{return _facDefMp71.apply(this,arguments)}finally{fprice=keep}};
const _facPrSave71=facPrSave;facPrSave=async function(){const r=await _facPrSave71.apply(this,arguments);await facPricesLoad71();return r};
/* an order's factory rows carry its fid; raw orders have none */
const _facRowsOf71=facRowsOf;facRowsOf=function(o){if(o&&o.kind==="raw")return[];const rows=_facRowsOf71.apply(this,arguments);const f=fidOf71(o);rows.forEach(r=>{r.fid=f});return rows};
/* switch the factory pages to one factory ("*" = all) */
async function facScope71(fid){FAC71.cur=fid||"f1";try{await dbSet(uk("facsel"),FAC71.cur)}catch(e){}prf=null;await loadFacAll()}
async function facScopeInit71(){if(FAC71.cur)return;await FAC71.load();let v=null;try{v=await _dbGet71(uk("facsel"),null)}catch(e){}FAC71.cur=v&&(v==="*"||FAC71.byId(v))?v:"f1"}
const _renderFac2_71=renderFac2;renderFac2=async function(){await facScopeInit71();return _renderFac2_71.apply(this,arguments)};
function facBar71(){const v=$("#pageView");if(!v||v.querySelector(".fcbar"))return;const tabs=v.querySelector(".subtabs");const cur=FAC71.cur||"f1";
 const opts=FAC71.list.map(f=>`<option value="${f.id}"${cur===f.id?" selected":""}>${esc(f.name)}${f.off?` (${t("fcsOff")})`:""}</option>`).join("")+(FAC71.list.length>1&&facSub!=="pr"?`<option value="*"${cur==="*"?" selected":""}>${t("fcsAll")}</option>`:"");
 const html=`<div class="fcbar"><label class="lbl">${t("fcsSel")} <select id="facSel">${opts}</select></label>${facsCan71()?`<button class="ghost" data-act="facsdlg">${t("fcsBtn")}</button>`:""}</div>`;
 if(tabs)tabs.insertAdjacentHTML("afterend",html);else v.insertAdjacentHTML("afterbegin",html)}
const _drawFac71=drawFac;drawFac=function(){const r=_drawFac71.apply(this,arguments);facBar71();return r};
{const _fs=ACT.facsub;ACT.facsub=async d=>{if(d.v==="pr"&&FAC71.cur==="*")await facScope71("f1");return _fs(d)}}
window.addEventListener("change",async e=>{const el=e.target;if(!el||el.id!=="facSel")return;await facScope71(el.value);if(mode==="fac")drawFac()},true);

/* ---- (3) orders: type (سيكوريت / خام) + factory, both mandatory; saved pre-v71 orders = securit on f1 ---- */
const _normOrd71=normOrd;normOrd=function(o){const r=_normOrd71.apply(this,arguments);if(r&&r.id&&!r.kind){r.kind="sec";if(!r.fid)r.fid="f1"}if(r&&r.kind==="raw")delete r.fid;return r};
const ordFacOpts71=o=>{const cur=o.fid||"";const L2=FAC71.glass();const cf=cur&&FAC71.byId(cur);if(cf&&cf.off)L2.push(cf);
 return`<option value=""${cur?"":" selected"}>${t("okFidPick")}</option>`+L2.map(f=>`<option value="${f.id}"${cur===f.id?" selected":""}>${esc(f.name)}${f.off?` (${t("fcsOff")})`:""}</option>`).join("")};
function ordFacBar71(){const o=ordF,b=$("#ordBody");if(!o||!b||ordSub!=="new"&&ordSub!=="")return;const bar=b.querySelector(".ocat");if(!bar||bar.querySelector(".okb"))return;
 if(o.cat==="arch"&&!o.id)return;const lk=ordLockedOf(o),dis=lk?" disabled":"";
 bar.insertAdjacentHTML("beforeend",`<span class="okb"><b>${t("okKind")}</b><span class="seg" id="oKind" role="group">${["sec","raw"].map(k=>`<button type="button" class="chp${o.kind===k?" on":""}" data-act="okind" data-v="${k}"${dis}>${t(k==="sec"?"okSec":"okRaw")}</button>`).join("")}</span>
 <b>${t("okFid")}</b><select id="oFid"${o.kind==="raw"||lk?" disabled":""}>${o.kind==="raw"?`<option value="" selected>${t("okRawFac")}</option>`:ordFacOpts71(o)}</select></span>`)}
const _renderOrdForm71=renderOrdForm;renderOrdForm=function(){const r=_renderOrdForm71.apply(this,arguments);try{ordFacBar71()}catch(e){console.error(e)}return r};
Object.assign(ACT,{okind:d=>{const o=ordF;if(!o||ordLockedOf(o))return;const was=o.kind;o.kind=d.v;if(d.v==="raw")delete o.fid;else if(was==="raw")delete o.fid;saveDraft();
 const bar=$("#ordBody .okb");if(bar){bar.remove();ordFacBar71()}const s=$("#oFid");if(d.v==="sec"&&s&&!o.fid)s.focus()}});
window.addEventListener("change",e=>{const el=e.target;if(!el||el.id!=="oFid"||!ordF)return;if(el.value)ordF.fid=el.value;else delete ordF.fid;el.classList.remove("bad");saveDraft()},true);
function ordMiss71(o){if(o.kind!=="sec"&&o.kind!=="raw")return"kind";if(o.kind==="raw")return"";if(o.nofac&&o.cat==="oth")return"";
 if(!o.fid||!FAC71.byId(o.fid)||FAC71.byId(o.fid).t==="alu")return"fid";const f=FAC71.byId(o.fid);if(f.off){const p=o.id&&sord.find(x=>x.id===o.id);if(!p||fidOf71(p)!==o.fid)return"off"}return""}
const _ordSave71=ordSave;ordSave=async function(){const o=ordF;if(!o||ordLockedOf(o)||o.cat==="arch")return _ordSave71.apply(this,arguments);
 if(!FAC71.list.length)await FAC71.load();const miss=ordMiss71(o);if(miss){if(!$("#ordBody .okb"))ordFacBar71();
  const el=miss==="kind"?$("#oKind"):$("#oFid");if(el){el.classList.remove("bad");void el.offsetWidth;el.classList.add("bad");const f=miss==="kind"?el.querySelector("button"):el;if(f)f.focus()}
  toast(t(miss==="kind"?"okNeedKind":miss==="fid"?"okNeedFid":"okFidOff"));return}
 const p=o.id&&sord.find(x=>x.id===o.id),chg=p&&(p.kind!==o.kind||fidOf71(p)!==fidOf71(o));const r=await _ordSave71.apply(this,arguments);
 if(chg)audit("order factory",`${o.no}: ${p.kind==="raw"?"raw":FAC71.name(fidOf71(p))} → ${o.kind==="raw"?"raw":FAC71.name(o.fid)}`);return r};
const facBadge71=o=>o?`<span class="fbadge${o.kind==="raw"?" raw":""}">${esc(o.kind==="raw"?t("okRaw"):FAC71.name(fidOf71(o)))}</span>`:"";
const _renderOrdList71=renderOrdList;renderOrdList=function(){const r=_renderOrdList71.apply(this,arguments);try{document.querySelectorAll('#ordBody [data-act="oopen"]').forEach(bt=>{const tr=bt.closest("tr"),td=tr&&tr.querySelector("td");if(!td||td.querySelector(".fbadge"))return;const o=sord.find(x=>x.id===bt.dataset.id);if(o)td.insertAdjacentHTML("beforeend",facBadge71(normOrd(o)))})}catch(e){}return r};

/* ---- (4) factory account: one factory at a time, «كل المصانع» summary, factory name on print / PDF ---- */
Object.assign(L.ar,{fcsMon:"حساب الشهر",fcsOpen:"فتح"});Object.assign(L.en,{fcsMon:"Month total",fcsOpen:"Open"});
FAC71.carries={};
async function facCarriesLoad71(){const C={};for(const f of FAC71.list)C[f.id]=await _dbGet71(fcKey71(f.id),{});FAC71.carries=C}
const _facScope71=facScope71;facScope71=async function(fid){await FAC71.load();await _facScope71.apply(this,arguments);if(FAC71.cur==="*")await facCarriesLoad71()};
function facSumOf71(fid,ym){const kA=facacc,kP=facpay,kC=fcarry;try{facacc=kA.filter(r=>fidOf71(r)===fid);facpay=kP.filter(p=>fidOf71(p)===fid);fcarry=FAC71.carries[fid]||{};
 const M=facMonth(ym),m2=facacc.filter(r=>ymOf(r.date)===ym&&r.kind==="glass").reduce((a,r)=>a+facM(r),0);return Object.assign({m2},M)}finally{facacc=kA;facpay=kP;fcarry=kC}}
function drawFacAll71(){const v=$("#pageView"),ym=facF.ym||lym(),cur=esc(core.currency);const years=[...new Set(facacc.map(r=>ymOf(r.date)).concat(facpay.map(p=>ymOf(p.date||lymd(p.ts)))))];
 const S=FAC71.list.map(f=>Object.assign({f},facSumOf71(f.id,ym))),T=S.reduce((a,s)=>({m2:a.m2+s.m2,carry:a.carry+s.carry,tot:a.tot+s.tot,paid:a.paid+s.paid,rem:a.rem+s.rem}),{m2:0,carry:0,tot:0,paid:0,rem:0});
 v.innerHTML=`${facTabs()}<div class="card"><div class="hh"><h2>🏭 ${t("fcsSum")} — ${ymLbl(ym)}</h2><div class="hb">${ymPick("fac",ym,years)}</div></div>
 <div class="stats kpi5"><div class="st"><b>${fmt(T.m2)} <small>${t("uM2")}</small></b><span>${t("kMm")}</span></div><div class="st"><b>${fmt(T.carry)} <small>${cur}</small></b><span>${t("carryIn")}</span></div><div class="st g"><b>${fmt(T.paid)} <small>${cur}</small></b><span>${t("kPaidM")}</span></div><div class="st w"><b>${fmt(T.rem)} <small>${cur}</small></b><span>${t("kRem")}</span></div></div>
 <div class="gridw"><table class="grid" id="facAllT"><thead><tr><th>${t("fcsSel")}</th><th>${t("kMm")}</th><th>${t("carryIn")}</th><th>${t("fcsMon")}</th><th>${t("kPaidM")}</th><th>${t("kRem")}</th><th></th></tr></thead>
 <tbody>${S.map(s=>`<tr data-fid="${s.f.id}" data-rem="${+s.rem.toFixed(2)}"><td><b>${esc(s.f.name)}</b>${s.f.off?` <span class="chip">${t("fcsOff")}</span>`:""}</td><td class="a">${fmt(s.m2)}</td><td class="a">${fmt(s.carry)}</td><td class="a">${fmt(s.tot)}</td><td class="a">${fmt(s.paid)}</td><td class="a"><b>${fmt(s.rem)}</b></td><td><button class="ghost" data-act="facgo" data-v="${s.f.id}">${t("fcsOpen")}</button></td></tr>`).join("")}</tbody>
 <tfoot><tr data-rem="${+T.rem.toFixed(2)}"><td><b>${t("rcTot")}</b></td><td class="a"><b>${fmt(T.m2)}</b></td><td class="a"><b>${fmt(T.carry)}</b></td><td class="a"><b>${fmt(T.tot)}</b></td><td class="a"><b>${fmt(T.paid)}</b></td><td class="a"><b>${fmt(T.rem)}</b></td><td></td></tr></tfoot></table></div>
 <p class="hint">${t("fcsPayPick")}</p></div>`}
{const _d=drawFac;drawFac=function(){if(FAC71.cur==="*"&&facSub!=="pr"){drawFacAll71();facBar71();return}return _d.apply(this,arguments)}}
Object.assign(ACT,{facgo:async d=>{await facScope71(d.v);drawFac()}});
const _facDoc71=facDoc;facDoc=function(){const d=_facDoc71.apply(this,arguments);try{const s=sc71();if(d&&s){const nm=FAC71.name(s);d.title=`${d.title} — ${nm}`;d.html=`<div class="fdocf" style="font-size:15px;margin:0 0 6px"><b>${t("fcsSel")}:</b> ${esc(nm)}</div>`+d.html}}catch(e){}return d};

/* ---- (5) receiving: factory on every piece, totals per factory; raw orders are never received ---- */
const recvSord71=()=>sord.filter(o=>normOrd(o).kind!=="raw");
function rcCards71(groups){const cur=FAC71.list.filter(f=>groups[f.id]);if(!cur.length)return"";
 return`<div class="rcf"><b class="rcfh">${t("rcByF")}</b>${cur.map(f=>{const g=groups[f.id];return`<div class="st" data-fid="${f.id}" data-p="${g.p}" data-m="${+g.m.toFixed(3)}"><b>${D(g.p)} <small>${t("piece")}</small> · ${fmt(g.m)} <small>${t("uM2")}</small></b><span>${esc(f.name)}</span></div>`}).join("")}</div>`}
{const _e=frcEnter;frcEnter=async function(v){const s=String(v||"").trim();if(s){const p=await frcLookup(s);if(p&&normOrd(p.o).kind==="raw"){frcPend=null;frcInfo();scanFb("bad",t("rcRaw"));return}}return _e.apply(this,arguments)}}
{const _i=frcInfo;frcInfo=function(){const r=_i.apply(this,arguments);try{const p=frcPend,e=$("#frcInfo .frci b.big2");if(p&&e&&!e.querySelector(".fbadge"))e.insertAdjacentHTML("beforeend",facBadge71(normOrd(p.o)))}catch(x){}return r}}
{const _r=drawFrcRem;drawFrcRem=function(){const keep=sord;sord=recvSord71();let r;try{r=_r.apply(this,arguments)}finally{sord=keep}
 try{const v=$("#pageView"),o=frcCur&&sord.find(x=>x.id===frcCur);
  if(o){const h=v.querySelector(".card .hh h2");if(h&&!h.querySelector(".fbadge"))h.insertAdjacentHTML("beforeend",facBadge71(normOrd(o)))}
  else{const g={};recvSord71().forEach(o=>{if(recvCount(o)>=ordPieces(o))return;const m=recvMap(frecv[o.id]||{}),f=fidOf71(o);pieceList(o).forEach(p=>{if(!m[p.seq]){(g[f]=g[f]||{p:0,m:0});g[f].p++;g[f].m+=p.a}})});
   const st=v.querySelector(".stats");if(st&&!v.querySelector(".rcf"))st.insertAdjacentHTML("afterend",rcCards71(g));
   v.querySelectorAll("[data-id]").forEach(el=>{const o2=sord.find(x=>x.id===el.dataset.id),tr=el.closest("tr"),td=tr&&tr.querySelector("td");if(o2&&td&&!td.querySelector(".fbadge"))td.insertAdjacentHTML("beforeend",facBadge71(normOrd(o2)))})}}catch(e){console.error(e)}return r}}
{const _d=drawFrc;drawFrc=function(){const r=_d.apply(this,arguments);if(frcSub==="rem")return r;
 try{const v=$("#pageView"),day=frcDate,list=recvLog().filter(x=>x.ts&&lymd(x.ts)===day).sort((a,b)=>String(b.ts).localeCompare(String(a.ts)));const g={};
  list.forEach(x=>{const f=fidOf71(normOrd(x.o));(g[f]=g[f]||{p:0,m:0});g[f].p++;g[f].m+=x.pc?x.pc.a:0});
  const st=v.querySelector(".frcst");if(st&&!v.querySelector(".rcf"))st.insertAdjacentHTML("afterend",rcCards71(g));
  const trs=v.querySelectorAll("table.grid tbody tr");list.forEach((x,i)=>{const td=trs[i]&&trs[i].children[1];if(td&&!td.querySelector(".fbadge"))td.insertAdjacentHTML("beforeend",facBadge71(normOrd(x.o)))})}catch(e){console.error(e)}return r}}

/* ---- (6) Excel / monthly archive / cleanup / label per factory (built from the stored arrays; the factory page scope is never touched) ---- */
const fsafe71=s=>String(s||"").replace(/[\\/:*?"<>|]+/g,"-").trim();
const facDefName71=f=>f.id==="f1"&&f.name===FAC71.dname();
async function facRawAll71(){const [A,P,pr]=await Promise.all([dbRaw71("facacc",[]),dbRaw71("facpay",[]),dbRaw71("facpr",{})]);const C={};for(const f of FAC71.list)C[f.id]=await dbRaw71(fcKey71(f.id),{});return{A,P,pr,C}}
function facWith71(D,fid,fn){const kA=facacc,kP=facpay,kC=fcarry,kR=facpr,kD=FAC71.docFid;try{facacc=D.A.filter(r=>fidOf71(r)===fid);facpay=D.P.filter(p=>fidOf71(p)===fid);fcarry=D.C[fid]||{};facpr=D.pr;FAC71.docFid=fid;return fn()}finally{facacc=kA;facpay=kP;fcarry=kC;facpr=kR;FAC71.docFid=kD}}
/* Excel: the original builder runs with this factory's arrays swapped in; its only await is the (stubbed) loadFacAll, so the swap lasts a few microtasks */
const _xlFactorySheets71=xlFactorySheets;
async function xlFacSheets71(fid){await FAC71.load();const D=await facRawAll71();const kA=facacc,kP=facpay,kC=fcarry,kR=facpr,kL=loadFacAll;
 facacc=D.A.filter(r=>fidOf71(r)===fid);facpay=D.P.filter(p=>fidOf71(p)===fid);fcarry=D.C[fid]||{};facpr=D.pr;loadFacAll=async()=>{};
 try{return await _xlFactorySheets71()}finally{facacc=kA;facpay=kP;fcarry=kC;facpr=kR;loadFacAll=kL}}
{const _r=xlRun;xlRun=async function(){if(xlQ.has("f")&&!xlBusy){xlQ.delete("f");xlBusy=true;try{await FAC71.load();for(const f of FAC71.list){const sh=await xlFacSheets71(f.id);if(!sh.length)continue;
  const nm=facDefName71(f)?`${t("xFac")}.xlsx`:`${t("xFac")} - ${fsafe71(f.name)}.xlsx`;const r=await xlSave(xlsxBlob(sh),"bk",core.backupDir||"",t("xFac"),nm);if(r&&r.why==="locked")xlQ.add("f")}}catch(e){console.error(e)}finally{xlBusy=false}}
 return _r.apply(this,arguments)}}
/* factory print docs per factory for one month (monthly archive + cleanup PDFs) */
let facArchD71=null;
function facArchDocs71(ym,D0){const D=D0||facArchD71;if(!D)return[];const out=[];FAC71.list.forEach(f=>{const has=D.A.some(r=>fidOf71(r)===f.id&&ymOf(r.date)<=ym)||D.P.some(p=>fidOf71(p)===f.id&&ymOf(p.date||lymd(p.ts))<=ym);if(!has)return;
 const keepF=facF;facF={n:"",t:"",ag:false,ym,edit:false};try{const d=facWith71(D,f.id,()=>facDoc());if(d)out.push({fid:f.id,title:d.title,html:d.html,file:facDefName71(f)?`${FN.fac} - ${ym}`:`${FN.fac} - ${fsafe71(f.name)} - ${ym}`})}finally{facF=keepF}});return out}
{const _f=facDoc;facDoc=function(){const d=_f.apply(this,arguments);try{const s=FAC71.docFid;if(d&&s&&!sc71()){const nm=FAC71.name(s);d.title=`${d.title} — ${nm}`;d.html=`<div class="fdocf" style="font-size:15px;margin:0 0 6px"><b>${t("fcsSel")}:</b> ${esc(nm)}</div>`+d.html}}catch(e){}return d}}
{const _a=archPdf;archPdf=async function(title,html,orient,kind,root,rel,file,ow){const fm=String(file||"").match(new RegExp("^"+FN.fac+" - (\d{4}-\d{2})$"));
 if(!fm||!String(rel||"").endsWith(FN.fac)||FAC71.inArch)return _a.apply(this,arguments);
 FAC71.inArch=true;try{await FAC71.load();facArchD71=await facRawAll71();const docs=facArchDocs71(fm[1]);let ok=docs.length?true:null;
  for(const d of docs){if(!(await _a.call(this,d.title,d.html,orient,kind,root,rel,d.file,ow)))ok=false}return ok}finally{FAC71.inArch=false;facArchD71=null}}}
/* cleanup (الحفظ والنسخ → تنظيف): the single carried row is split into one row per factory with that factory's own net */
{const _c=cleanGo;cleanGo=async function(){FAC71.cleaning=true;try{return await _c.apply(this,arguments)}finally{FAC71.cleaning=false}}}
{const _w=rmw;rmw=async function(key,def,fn){if(!(FAC71.cleaning&&key==="facacc"))return _w.apply(this,arguments);
 const pays=await dbRaw71("facpay",[]);return _w.call(this,key,def,a=>{const nv=fn(a);if(!Array.isArray(nv))return nv;const adj=nv.find(x=>x&&x.kind==="adj"&&x.carry&&!x.fid&&!a.some(y=>y.id===x.id));if(!adj)return nv;
  const ym=ymOf(adj.date),keep=new Set(nv.map(x=>x.id)),gone=a.filter(x=>!keep.has(x.id)),P=pays.filter(p=>ymOf(p.date||lymd(p.ts))<=ym),fids=[...new Set(gone.map(fidOf71).concat(P.map(fidOf71)))];
  const rows=fids.map((f,i)=>Object.assign({},adj,{id:i?uidn():adj.id,fid:f,amt:+(gone.filter(x=>fidOf71(x)===f).reduce((s,r)=>s+facTot(r),0)-P.filter(p=>fidOf71(p)===f).reduce((s,p)=>s+n0(p.amt),0)).toFixed(2)}));
  return nv.filter(x=>x!==adj).concat(rows)})}}
/* label: the factory line = the order's factory («خام» for raw) */
{const _o=ordLabels;ordLabels=function(o){const r=_o.apply(this,arguments);try{const n=normOrd(o);const nm=n&&n.kind==="raw"?t("okRaw"):FAC71.name(fidOf71(n));(r.list||[]).forEach(x=>{x.fac=nm})}catch(e){}return r}}
{const _l=labHTML;labHTML=function(x){const h=_l.apply(this,arguments);const nm=x&&x.fac?x.fac:FAC71.name("f1");return h.replace(`<span class="lfc">${esc(t("lbFac"))}</span>`,`<span class="lfc">${esc(nm)}</span>`)}}

/* ---- (7) cutting page → orders. Each size row is «موحد» (follows the layout: رقم الأمر الخاص + اسم الأمر + the card's أجرة/خام choice) or «متغير» (its own order no + client + سيكوريت/خام + factory).
   «أجرة»/سيكوريت = securit بالأجرة → client + factory accounts; «خام» → client account only. One order per (number, client). ---- */
Object.assign(L.ar,{c71T:"🏭 تحويل القطع إلى أمر",c71Hint:"اختر «أجرة» لإرسالها إلى مصنع السيكوريت، أو «خام». تدخل القطع المعلَّمة فقط، والصفوف «المتغيرة» تذهب إلى أوامرها.",c71Agra:"أجرة",c71Go:"✔ تحويل وترحيل",c71Done:(no,w)=>`تم التحويل — أمر ${no} · ${w}`,c71Open:"فتح الأوردر",c71NeedNo:"اكتب رقم الأمر الخاص في الأعلى.",c71NeedCl:"اكتب اسم العميل في «اسم الأمر».",c71NeedRow:"علّم مقاس واحد على الأقل.",c71Ok:n=>`تم حفظ ${n} أمر وترحيله.`,c71Fail:"لم يُحفظ الأمر.",
 uvSame:"موحد",uvVar:"متغير",uvNo:"رقم الأمر",uvCl:"العميل",uvNeed:i=>`الصف ${i}: أكمل رقم الأمر والعميل والنوع.`,uvNeedF:i=>`الصف ${i}: اختر المصنع.`,uvClash:no=>`الرقم ${no} مكرر بنوعين أو عميلين مختلفين.`,uvTo:"لـ"});
Object.assign(L.en,{c71T:"🏭 Turn the pieces into orders",c71Hint:"Pick «Agra» to send them to a securit factory, or «Raw». Only ticked sizes go in. «Variable» rows go to their own order.",c71Agra:"Agra",c71Go:"✔ Convert & post",c71Done:(no,w)=>`Converted — order ${no} · ${w}`,c71Open:"Open order",c71NeedNo:"Type the private order number above.",c71NeedCl:"Type the client in the order name box.",c71NeedRow:"Tick at least one size.",c71Ok:n=>`${n} order(s) saved and posted.`,c71Fail:"The order was not saved.",
 uvSame:"Same",uvVar:"Variable",uvNo:"Order no.",uvCl:"Client",uvNeed:i=>`Row ${i}: fill order no., client and type.`,uvNeedF:i=>`Row ${i}: pick the factory.`,uvClash:no=>`Number ${no} is used with two types or clients.`,uvTo:"to"});
FAC71.glass=()=>FAC71.active().filter(f=>f.t!=="alu");
const cutRows71=()=>(st.panels||[]).map((p,i)=>({i,p,l:n0(p.w),w:n0(p.h),q:Math.max(0,Math.floor(n0(p.q))||0),note:String(p.note||"").trim()})).filter(r=>r.l>0&&r.w>0&&r.q>0);
let cutSel71=null;
function cutSt71(r){const no=String(ordNo||"").trim();if(!cutSel71||cutSel71.no!==no||cutSel71.pan!==st.panels)cutSel71={kind:"",fid:"",off:{},no,pan:st.panels};if(r)r._c71=cutSel71;return cutSel71}
const uvDesc71=p=>{const v=p.uv||{};return`${t("uvTo")} ${esc(v.client||"—")} · ${t("ordNo")} ${esc(v.no||"—")} · ${v.kind==="raw"?t("okRaw"):v.kind==="sec"?`${t("okSec")} — ${esc(FAC71.name(v.fid))}`:"—"}`};
function cutCard71(){if(mode!=="q"&&mode!=="c")return;const r=st.res,out=$("#out");if(!r||!out)return;const old=$("#cut71");if(old)old.remove();
 const S=cutSt71(r),m0=r.sec71||(jobEntry&&jobEntry.res===r&&jobEntry.sec71),done=m0&&String(m0.no)===String(ordNo||"").trim()?m0:null,rows=cutRows71();let body;
 if(done){const L2=done.list||[done];body=L2.map(x=>`<p class="hint">✔ <b>${esc(t("c71Done")(D(x.no),x.kind==="raw"?t("okRaw"):`${t("c71Agra")} — ${FAC71.name(x.fid)}`))}</b> · ${esc(x.client||"")} <button class="ghost sm2" data-act="cutopen" data-id="${esc(x.oid)}">${t("c71Open")}</button></p>`).join("")}
 else{const anyMain=rows.some(x=>!x.p.uv||!x.p.uv.on);
  body=`<p class="hint">${t("c71Hint")}</p>${anyMain?`<div class="okb"><span class="seg" id="cutKind">${["sec","raw"].map(k=>`<button type="button" class="chp${S.kind===k?" on":""}" data-act="cutkind" data-v="${k}">${t(k==="sec"?"c71Agra":"okRaw")}</button>`).join("")}</span>
  ${S.kind==="sec"?`<b>${t("okFid")}</b><select id="cutFid"><option value="">${t("okFidPick")}</option>${FAC71.glass().map(f=>`<option value="${f.id}"${S.fid===f.id?" selected":""}>${esc(f.name)}</option>`).join("")}</select>`:""}</div>
  <p class="hint">${t("ordNo")}: <b>${esc(String(ordNo||"").trim()||"—")}</b> · ${t("oClient")}: <b>${esc(String(jobName||"").trim()||"—")}</b> · ${t("type")}: <b>${esc(gType||"—")}</b></p>`:""}
  <div class="rcf">${rows.map(x=>`<label class="chk"><input type="checkbox" class="cutrow" data-i="${x.i}"${S.off[x.i]?"":" checked"}> <span class="ltr">${D(x.l)} × ${D(x.w)}</span> × ${D(x.q)}${x.p.uv&&x.p.uv.on?` <small class="fbadge">${uvDesc71(x.p)}</small>`:""}</label>`).join("")}</div>
  <div class="tb"><button class="big sm" data-act="cutconv">${t("c71Go")}</button></div>`}
 const first=out.querySelector(".card:not(.alert)");const html=`<div class="card no-print" id="cut71"><h2>${t("c71T")}</h2>${body}</div>`;if(first)first.insertAdjacentHTML("afterend",html);else out.insertAdjacentHTML("afterbegin",html)}
{const _o=renderOut;renderOut=function(){const r=_o.apply(this,arguments);try{cutCard71()}catch(e){console.error(e)}return r}}
window.addEventListener("change",e=>{const el=e.target;if(!el||!st.res)return;const S=cutSt71(st.res);
 if(el.id==="cutFid"){S.fid=el.value;el.classList.remove("bad")}else if(el.classList&&el.classList.contains("cutrow")){if(el.checked)delete S.off[el.dataset.i];else S.off[el.dataset.i]=1}},true);
/* موحد / متغير on every size row of the glass cutting pages */
function uvRows71(){if(mode!=="q"&&mode!=="c")return;const box=$("#panelRows");if(!box)return;const rs=box.querySelectorAll(".row.p");
 rs.forEach((row,i)=>{const p=st.panels[i];if(!p||row.querySelector(".uvt"))return;const on=!!(p.uv&&p.uv.on);
  row.insertAdjacentHTML("beforeend",`<button type="button" class="chp uvt${on?" on":""}" data-act="uvt" data-i="${i}" title="${t("uvSame")} / ${t("uvVar")}">${t(on?"uvVar":"uvSame")}</button>`);
  if(on){const v=p.uv;row.insertAdjacentHTML("afterend",`<div class="uvsub" data-i="${i}"><input type="text" data-uv="no" data-i="${i}" value="${esc(v.no||"")}" placeholder="${t("uvNo")}" inputmode="numeric"><input type="text" data-uv="client" data-i="${i}" value="${esc(v.client||"")}" placeholder="${t("uvCl")}" list="uvCls71">
   <span class="seg">${["sec","raw"].map(k=>`<button type="button" class="chp${v.kind===k?" on":""}" data-act="uvk" data-i="${i}" data-v="${k}">${t(k==="sec"?"okSec":"okRaw")}</button>`).join("")}</span>${v.kind==="sec"?`<select data-uv="fid" data-i="${i}"><option value="">${t("okFidPick")}</option>${FAC71.glass().map(f=>`<option value="${f.id}"${v.fid===f.id?" selected":""}>${esc(f.name)}</option>`).join("")}</select>`:""}</div>`)}});
 if(!$("#uvCls71"))document.body.insertAdjacentHTML("beforeend",`<datalist id="uvCls71">${(clients||[]).map(c=>`<option value="${esc(c.name)}">`).join("")}</datalist>`)}
{const _r=renderRows;renderRows=function(){const r=_r.apply(this,arguments);try{uvRows71()}catch(e){console.error(e)}return r}}
Object.assign(ACT,{uvt:d=>{const p=st.panels[+d.i];if(!p)return;p.uv=p.uv||{};p.uv.on=!p.uv.on;renderRows();if(st.res)cutCard71();try{saveWip&&saveWip()}catch(e){}const f=p.uv.on&&document.querySelector(`.uvsub [data-uv="no"][data-i="${d.i}"]`);if(f)f.focus()},
 uvk:d=>{const p=st.panels[+d.i];if(!p||!p.uv)return;p.uv.kind=d.v;if(d.v==="raw")delete p.uv.fid;renderRows();if(st.res)cutCard71()}});
window.addEventListener("input",e=>{const el=e.target;if(!el||!el.dataset||!el.dataset.uv)return;const p=st.panels[+el.dataset.i];if(!p||!p.uv)return;p.uv[el.dataset.uv]=el.value;el.classList.remove("bad")},true);
window.addEventListener("change",e=>{const el=e.target;if(!el||!el.dataset||el.dataset.uv!=="fid")return;const p=st.panels[+el.dataset.i];if(p&&p.uv){p.uv.fid=el.value;el.classList.remove("bad");if(st.res)cutCard71()}},true);
let cutBusy71=false;
async function cutConv71(){const r=st.res;if(!r||cutBusy71||r.sec71&&String(r.sec71.no)===String(ordNo||"").trim())return;const S=cutSt71(r),bad=el=>{if(!el)return;el.classList.remove("bad");void el.offsetWidth;el.classList.add("bad");(el.querySelector&&el.querySelector("button")||el).focus()};
 const rows=cutRows71().filter(x=>!S.off[x.i]);if(!rows.length){toast(t("c71NeedRow"));return}
 const main=rows.filter(x=>!(x.p.uv&&x.p.uv.on)),vars=rows.filter(x=>x.p.uv&&x.p.uv.on),G={};
 if(main.length){if(S.kind!=="sec"&&S.kind!=="raw"){bad($("#cutKind"));toast(t("okNeedKind"));return}
  if(S.kind==="sec"&&!(S.fid&&FAC71.byId(S.fid)&&!FAC71.byId(S.fid).off)){bad($("#cutFid"));toast(t("okNeedFid"));return}
  const no=String(ordNo||"").trim(),cname=String(jobName||"").trim();if(!no){bad($("#ordNo"));toast(t("c71NeedNo"));return}if(!cname){bad($("#jobName"));toast(t("c71NeedCl"));return}
  G[no+"\n"+cname]={no,client:cname,kind:S.kind,fid:S.kind==="sec"?S.fid:"",rows:main.slice()}}
 for(const x of vars){const v=x.p.uv,no=String(v.no||"").trim(),cl=String(v.client||"").trim();
  if(!no||!cl||(v.kind!=="sec"&&v.kind!=="raw")){bad(document.querySelector(`.uvsub[data-i="${x.i}"] ${!no?'[data-uv="no"]':!cl?'[data-uv="client"]':".seg"}`));toast(t("uvNeed")(x.i+1));return}
  if(v.kind==="sec"&&!(v.fid&&FAC71.byId(v.fid)&&!FAC71.byId(v.fid).off)){bad(document.querySelector(`.uvsub[data-i="${x.i}"] [data-uv="fid"]`));toast(t("uvNeedF")(x.i+1));return}
  const k=no+"\n"+cl,g=G[k];if(g){if(g.kind!==v.kind||(g.fid||"")!==(v.kind==="sec"?v.fid:"")){toast(t("uvClash")(no));return}g.rows.push(x)}else G[k]={no,client:cl,kind:v.kind,fid:v.kind==="sec"?v.fid:"",rows:[x]}}
 {const byNo={};for(const g of Object.values(G)){if(byNo[g.no]){toast(t("uvClash")(g.no));return}byNo[g.no]=1}}
 cutBusy71=true;const keepF=ordF,keepSub=ordSub,keepMode=mode,made=[];
 try{for(const g of Object.values(G)){const o=oBlank();Object.assign(o,{no:g.no,client:g.client,date:ymd(),gtype:gType||"",agra:g.kind==="sec",kind:g.kind,note:""});if(g.kind==="sec")o.fid=g.fid;
   o.items=g.rows.map(x=>Object.assign(iBlank(),{type:"",l:x.l,w:x.w,q:x.q,unit:"m2",note:x.note}));ordF=o;await ordSave();await loadSord();const sv=o.id&&sord.find(y=>y.id===o.id);if(!sv)break;
   made.push({oid:sv.id,no:sv.no,client:sv.client,kind:g.kind,fid:g.fid});if(mode!==keepMode)break}}
 finally{ordF=keepF;ordSub=keepSub;cutBusy71=false;try{saveDraft()}catch(e){}}
 if(mode!==keepMode)return;if(!made.length){toast(t("c71Fail"));return}
 const head=made.find(x=>String(x.no)===String(ordNo||"").trim())||made[0],mark=Object.assign({},head,{no:String(ordNo||"").trim()||head.no,list:made,ts:new Date().toISOString()});
 r.sec71=mark;if(jobEntry&&jobEntry.res===r){jobEntry.sec71=mark;try{saveHistSoon()}catch(e){}}
 audit("cut to order",made.map(x=>`${x.no}/${x.client}:${x.kind==="raw"?"raw":"agra→"+FAC71.name(x.fid)}`).join(" · "));toast(made.length<Object.keys(G).length?t("c71Fail"):t("c71Ok")(D(made.length)));cutCard71()}
Object.assign(ACT,{cutkind:d=>{const r=st.res;if(!r)return;const S=cutSt71(r);S.kind=d.v;if(d.v==="raw")S.fid="";cutCard71();const s=$("#cutFid");if(s&&!S.fid)s.focus()},cutconv:()=>cutConv71(),cutopen:d=>{if(d.id&&typeof ordOpen==="function"){go("ord");ordOpen(d.id)}}});
{const _r=restore;restore=function(i){const e=hist[i];const res=_r.apply(this,arguments);try{if(e&&e.sec71&&st.res===e.res)st.res.sec71=e.sec71}catch(x){}return res}}
/* labels from a cutting layout: a «متغير» piece prints its own order / client */
{const _c=cutLabels;cutLabels=function(){const r=_c.apply(this,arguments);try{const sid={};((st.res&&st.res.sol&&st.res.sol.sheets)||[]).forEach(sh=>(sh.placed||[]).forEach(q=>{if(q.seq)sid[q.seq]=q.id}));if(r&&r.list)r.list.forEach(x=>{const p=st.panels[(n0(x.id||sid[x.seq])||0)-1];if(p&&p.uv&&p.uv.on){if(p.uv.no)x.no=`${p.uv.no}-${x.seq}`;if(p.uv.client)x.client=p.uv.client;x.fac=p.uv.kind==="raw"?t("okRaw"):FAC71.name(p.uv.fid)}})}catch(e){}return r}}
{const s=document.createElement("style");s.textContent=`.uvt{margin-inline-start:6px;font-size:.8em;padding:3px 9px}.uvt.on{background:#e8a33d;color:#111}
.uvsub{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:-2px 0 8px;padding:8px 10px;border:1px dashed #e8a33d;border-radius:12px;background:color-mix(in srgb,#e8a33d 7%,transparent);animation:uvIn .25s ease-out}
.uvsub input{width:120px}.uvsub input[data-uv="client"]{flex:1;min-width:140px}@keyframes uvIn{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}`;document.head.appendChild(s)}
/* ===== v73 (build 67; no v72 in this app): glass 2D cutting page — animated layout (pieces drop in, saw lines draw, glass shine, offcuts fade, returned offcuts glow), utilization ring + sheet strip (click = go to sheet), hover a piece or legend chip = same piece highlighted on every sheet + tooltip (number, size, order / client of a «متغير» row), replay button; plays once per new result, each sheet when it scrolls into view; off for reduced motion / print / export ===== */
Object.assign(L.ar,{g73util:"الاستغلال",g73sh:"ألواح",g73pc:"قطعة",g73wa:"هالك",g73re:"بواقي راجعة",g73play:"عرض التقطيع",g73go:"اضغط على اللوح للانتقال له",g73rot:"ملفوفة",g73cut:"قُطعت",g73no:"رقم الأوردر"});
Object.assign(L.en,{g73util:"Utilization",g73sh:"Sheets",g73pc:"pieces",g73wa:"Waste",g73re:"Returned offcuts",g73play:"Replay cutting",g73go:"Click a sheet to jump to it",g73rot:"rotated",g73cut:"cut",g73no:"Order no."});
const G73={res:null,io:null,t0:0,ss:{}},G73DUR=4500;
const g73rm=()=>{try{return matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){return false}};
/* the app turns every animation off (index.html: body *{animation:none!important;transition:none!important}); these two cutting pages turn theirs back on: rules with animation / transition get a stronger selector + !important, inline delays carry !important */
const G73P="html:not(#z73a):not(#z73b):not(#z73c)";
function g73Boost(css){return css.replace(/(?<=^|[{}])(\s*)([^{}@]+)\{([^{}]*)\}/g,(m,ws,sel,dec)=>{const sl=sel.trim();if(/^(from|to|[\d.%,\s]+)$/.test(sl))return m;
 const an=dec.split(";").map(x=>x.trim()).filter(x=>/^(animation|transition)/.test(x));if(!an.length)return m;
 return m+G73P+" "+sl.split(",").map(x=>x.trim()).join(","+G73P+" ")+"{"+an.map(x=>/!important$/.test(x)?x:x+"!important").join(";")+"}"})}
{const s=document.createElement("style");s.id="g73css";s.textContent=`
.sv.g73x .pn,.sv.g73x .g73c,.sv.g73x .g73r,.sv.g73x .g73sh,#g73h.g73x,#g73h.g73x *{animation:none!important}
.sv.g73x .g73c{stroke-dashoffset:0}.sv.g73x .g73sh{opacity:0}#g73h.g73x .fg{stroke-dashoffset:var(--off)}
.sv.g73w .pn,.sv.g73w .g73c,.sv.g73w .g73r,.sv.g73w .g73sh{animation-play-state:paused!important}
.g73s .g73c{fill:none;stroke:#e9fbff;stroke-linecap:round;stroke-dasharray:1 1;stroke-dashoffset:1;filter:drop-shadow(0 0 3px #39c6ff);animation:g73saw .5s ease-out both}
.g73s .pn{animation:pop .45s cubic-bezier(.2,.8,.2,1) both;transform-box:fill-box;transform-origin:center}
.g73s .g73r{animation:g73fade .6s ease-out both}
.g73s .g73re{animation:g73fade .6s ease-out both,g73glow 1.6s ease-in-out 1.4s 3}
.g73s .g73sh{pointer-events:none;transform-box:fill-box;animation:g73sweep 1.5s cubic-bezier(.4,0,.2,1) both}
.g73s .g73gl{pointer-events:none}
.g73s .pn{transition:opacity .15s,filter .15s;cursor:default}
#out.g73dim .g73s .pn{opacity:.28}
#out.g73dim .g73s .pn.g73hl{opacity:1;filter:drop-shadow(0 0 6px #ffb020)}
#out .pl span.g73hl{outline:2px solid #ffb020;border-radius:6px}
@keyframes g73saw{to{stroke-dashoffset:0}}
@keyframes g73fade{from{opacity:0}to{opacity:1}}
@keyframes g73glow{0%,100%{stroke-width:inherit;filter:none}50%{filter:drop-shadow(0 0 8px #f5b301)}}
@keyframes g73sweep{0%{transform:translateX(-120%);opacity:0}15%{opacity:.9}85%{opacity:.9}100%{transform:translateX(620%);opacity:0}}
.g73h{display:flex;gap:18px;align-items:center;flex-wrap:wrap}
.g73ring{position:relative;width:132px;height:132px;flex:0 0 132px}
.g73ring svg{width:132px;height:132px;transform:rotate(-90deg)}
.g73ring .bg{fill:none;stroke:rgba(127,149,168,.22);stroke-width:12}
.g73ring .fg{fill:none;stroke:url(#g73rg);stroke-width:12;stroke-linecap:round;stroke-dasharray:339.3;stroke-dashoffset:339.3;animation:g73ring 1.3s cubic-bezier(.2,.8,.2,1) .15s both}
.g73ring b{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:26px;font-weight:800;line-height:1.1}
.g73ring b small{font-size:12px;font-weight:600;opacity:.7}
@keyframes g73ring{to{stroke-dashoffset:var(--off)}}
.g73k{display:grid;grid-template-columns:repeat(2,minmax(110px,auto));gap:8px 18px}
.g73k div{animation:g73up .45s ease-out both}.g73k b{display:block;font-size:20px;font-weight:800}.g73k span{font-size:12px;opacity:.75}
.g73strip{display:flex;gap:10px;overflow-x:auto;padding:4px 2px 8px;flex:1 1 260px;min-width:0}
.g73t{flex:0 0 auto;width:96px;border:1px solid rgba(127,149,168,.35);border-radius:10px;padding:5px;background:rgba(127,149,168,.06);cursor:pointer;text-align:center;font-size:12px;animation:g73up .45s ease-out both;transition:transform .15s,box-shadow .15s}
.g73t:hover{transform:translateY(-3px);box-shadow:0 6px 16px rgba(0,0,0,.15)}
.g73t svg{display:block;width:100%;height:58px;margin-bottom:4px}
.g73t i{display:block;height:4px;border-radius:2px;background:rgba(127,149,168,.25);margin-top:3px;overflow:hidden}
.g73t i u{display:block;height:100%;background:linear-gradient(90deg,#1aa7ec,#22c55e);transform-origin:left;animation:g73grow .8s ease-out both}
@keyframes g73grow{from{transform:scaleX(0);opacity:.2}to{transform:scaleX(1);opacity:1}}
.sheetc.g73f{animation:g73flash 1.2s ease-out}
@keyframes g73flash{0%{box-shadow:0 0 0 0 rgba(255,176,32,.9)}100%{box-shadow:0 0 0 14px rgba(255,176,32,0)}}
@keyframes g73up{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
#g73tip{position:fixed;z-index:9999;pointer-events:none;background:#0f2230;color:#fff;border-radius:8px;padding:6px 10px;font-size:13px;line-height:1.5;box-shadow:0 6px 18px rgba(0,0,0,.3);max-width:280px;display:none}
#g73tip b{color:#ffcf6b}
@media (prefers-reduced-motion:reduce){.g73s.g73s *,.g73h.g73h *,.g73t.g73t,.g73t.g73t *{animation:none!important}.g73s .g73c{stroke-dashoffset:0}.g73s .g73sh{display:none}.g73ring .fg{stroke-dashoffset:var(--off)}}
@media print{.g73h,#g73tip{display:none!important}.g73s.g73s *{animation:none!important}.g73s .g73c{stroke-dashoffset:0}.g73s .g73sh,.g73s .g73gl{display:none}#out.g73dim .g73s .pn{opacity:1;filter:none}}
`;s.textContent=g73Boost(s.textContent);document.head.appendChild(s)}
/* sheet SVG: tag pieces, add saw lines + glass shine + remnant classes (screen only, never the export) */
{const _s=sheetSvg;sheetSvg=function(s,i,exp){let o=_s.apply(this,arguments);if(exp||!s||!s.placed)return o;try{
 let k=0;o=o.replace(/<g class="pn" /g,()=>{const p=s.placed[k++];return p?`<g class="pn" data-pid="${p.id}" data-k="${k-1}" `:`<g class="pn" `});
 o=o.replace(/<rect ([^>]*fill="url\(#hz\)"[^>]*)>/g,(m,a)=>`<rect class="g73r${/#8a6508/.test(a)?" g73re":""}" ${a}>`);
 const W=s.W,H=s.H,M=Math.max(W,H),n=s.placed.length,t0=Math.min(n*22,700)+350;let add="";
 /* remnants fade after the pieces */
 o=o.replace(/<rect class="g73r/g,()=>`<rect style="animation-delay:${t0}ms!important" class="g73r`);o=o.replace(/(<g class="pn" [^>]*style="animation-delay:\d+ms)"/g,'$1!important"');
 if(n<=160){const seen=new Set(),ln=[];
  s.placed.forEach(p=>{[[p.x,p.y,p.x+p.w,p.y],[p.x,p.y+p.h,p.x+p.w,p.y+p.h],[p.x,p.y,p.x,p.y+p.h],[p.x+p.w,p.y,p.x+p.w,p.y+p.h]].forEach(([a,b,c,d])=>{
   if(a===c&&(a<=.5||a>=W-.5))return;if(b===d&&(b<=.5||b>=H-.5))return;
   const key=[a,b,c,d].map(v=>Math.round(v)).join(",");if(seen.has(key))return;seen.add(key);ln.push([a,b,c,d])})});
  ln.sort((u,v)=>(u[1]+u[3])-(v[1]+v[3])||(u[0]+u[2])-(v[0]+v[2]));
  const step=Math.max(6,Math.min(28,900/Math.max(1,ln.length)));
  add+=`<g class="g73cl">${ln.map((q,j)=>`<line class="g73c" pathLength="1" x1="${q[0]}" y1="${q[1]}" x2="${q[2]}" y2="${q[3]}" stroke-width="${M*.0032}" style="animation-delay:${Math.round(t0+j*step)}ms!important"/>`).join("")}</g>`}
 add+=`<defs><linearGradient id="g73gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/><stop offset=".62" stop-color="#bfe9ff" stop-opacity=".10"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><linearGradient id="g73sg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#e8f8ff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>`;
 add+=`<rect class="g73gl" width="${W}" height="${H}" fill="url(#g73gl)"/><svg x="0" y="0" width="${W}" height="${H}" overflow="hidden"><rect class="g73sh" x="0" y="${-H*.1}" width="${W*.16}" height="${H*1.2}" fill="url(#g73sg)" transform="skewX(-12)" style="animation-delay:${Math.max(0,t0-250)}ms!important"/></svg>`;
 o=o.replace(/<\/svg>$/,add+"</svg>").replace(/^<svg /,'<svg class="g73s" ')}catch(e){console.error(e)}return o}}
/* hero card: ring + numbers + sheet strip */
function g73Hero(r){const sol=r.sol,sh=sol.sheets||[];let S=0,P=0,pcs=0;sh.forEach(s=>{S+=s.W*s.H;s.placed.forEach(p=>{P+=p.w*p.h;pcs++})});
 const u=S>0?P/S*100:0,C=339.3,off=(C*(1-u/100)).toFixed(1),tot=r.total||pcs+((sol.un||[]).length),re=sh.reduce((a,s)=>a+(s.rem||[]).filter(x=>x.re).length,0);
 const thumb=(s,i)=>{const us=s.placed.reduce((a,p)=>a+p.w*p.h,0)/(s.W*s.H)*100;
  return`<div class="g73t" data-g73s="${i}" title="${t("sheet")} ${i+1}" style="animation-delay:${Math.min(i*60,900)}ms!important"><svg viewBox="0 0 ${s.W} ${s.H}" preserveAspectRatio="xMidYMid meet"><rect width="${s.W}" height="${s.H}" fill="#eef3f7" stroke="#4a6073" stroke-width="${Math.max(s.W,s.H)*.012}"/>${(s.rem||[]).filter(x=>x.re).map(x=>`<rect x="${x.x}" y="${x.y}" width="${x.w}" height="${x.h}" fill="#f7e7b4"/>`).join("")}${s.placed.map(p=>`<rect x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}" fill="${p.done?"#bfe6cc":`hsl(${hue(p.id)},60%,72%)`}" stroke="#16324a" stroke-width="${Math.max(s.W,s.H)*.004}"/>`).join("")}</svg><b>${t("sheet")} ${D(i+1)}</b> · ${D(us.toFixed(0))}%<i><u style="width:${us.toFixed(1)}%;animation-delay:${Math.min(i*60,900)+200}ms!important"></u></i></div>`};
 return`<div class="card g73h no-print" id="g73h"><div class="g73ring" style="--off:${off}"><svg viewBox="0 0 120 120"><defs><linearGradient id="g73rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1aa7ec"/><stop offset="1" stop-color="#22c55e"/></linearGradient></defs><circle class="bg" cx="60" cy="60" r="54"/><circle class="fg" cx="60" cy="60" r="54"/></svg><b><span data-g73n="${u.toFixed(1)}">${D(u.toFixed(1))}</span><small>% ${t("g73util")}</small></b></div>
 <div class="g73k"><div style="animation-delay:.1s!important"><b>${D(sh.length)}</b><span>${t("g73sh")}</span></div><div style="animation-delay:.18s!important"><b>${D(pcs)}${tot>pcs?` / ${D(tot)}`:""}</b><span>${t("g73pc")}</span></div><div style="animation-delay:.26s!important"><b>${D((100-u).toFixed(1))}%</b><span>${t("g73wa")}</span></div><div style="animation-delay:.34s!important"><b>${D(re)}</b><span>${t("g73re")}</span></div></div>
 ${sh.length?`<div class="g73strip" title="${t("g73go")}">${sh.map(thumb).join("")}</div>`:""}</div>`}
function g73Count(el,t1){const v=+el.dataset.g73n;if(!(v>0)||g73rm())return;t1=t1||performance.now();const dur=1350;const f=now=>{const k=Math.min(1,(now-t1)/dur),e=1-Math.pow(1-k,3);el.textContent=D((v*e).toFixed(1));if(k<1&&el.isConnected)requestAnimationFrame(f)};requestAnimationFrame(f)}
/* animation clock: a new result starts it; a redraw of the same result (order number arrives, scan poll…) seeks every animation to where it was instead of restarting or cutting it; each sheet starts when it scrolls into view */
function g73Seek(root,ms){try{if(!root||!root.getAnimations)return;root.getAnimations({subtree:true}).forEach(a=>{try{a.currentTime=ms}catch(e){}})}catch(e){}}
function g73Watch(out){if(G73.io){G73.io.disconnect();G73.io=null}const now=performance.now(),svs=[...out.querySelectorAll(".sheetc .sv")],wait=[];
 svs.forEach((v,si)=>{v.dataset.si=si;const t1=G73.ss[si];if(t1==null){wait.push(v);return}const el=now-t1;if(el>G73DUR)v.classList.add("g73x");else g73Seek(v,el)});
 if(!wait.length)return;const start=v=>{if(G73.ss[v.dataset.si]==null)G73.ss[v.dataset.si]=performance.now();v.classList.remove("g73w")};
 if(typeof IntersectionObserver!=="function"){wait.forEach(start);return}
 wait.forEach(v=>v.classList.add("g73w"));
 G73.io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){start(e.target);G73.io&&G73.io.unobserve(e.target)}}),{threshold:.12});
 wait.forEach(v=>G73.io.observe(v));
 setTimeout(()=>wait.forEach(v=>{if(!v.isConnected||!v.classList.contains("g73w"))return;const b=v.getBoundingClientRect();if(b.top<innerHeight&&b.bottom>0){start(v);G73.io&&G73.io.unobserve(v)}}),60)}
function g73Piece(si,k){const r=st.res;const s=r&&r.sol&&r.sol.sheets[si];return s&&s.placed[k]}
function g73TipHTML(p){const pn=st.panels&&st.panels[(n0(p.id)||0)-1],uv=pn&&pn.uv&&pn.uv.on?pn.uv:null,rot=p.ow&&Math.abs(p.ow-p.w)>.5&&Math.abs(p.ow-p.h)<.5;
 let h=`<b>#${D(p.seq||p.id)}</b> · ${cm(p.ow||p.w)} × ${cm(p.oh||p.h)} cm${rot?` · ${t("g73rot")}`:""}${p.done?` · ✓ ${t("g73cut")}`:""}`;
 if(uv)h+=`<br>${esc(uv.no?t("g73no")+": "+uv.no:"")}${uv.client?` · ${esc(uv.client)}`:""}${uv.kind==="raw"?` · ${t("okRaw")}`:uv.fid&&typeof FAC71!=="undefined"?` · ${esc(FAC71.name(uv.fid))}`:""}`;
 return h}
function g73Hl(out,pid){out.querySelectorAll(".g73hl").forEach(e=>e.classList.remove("g73hl"));if(pid==null){out.classList.remove("g73dim");return}
 out.classList.add("g73dim");out.querySelectorAll(`.pn[data-pid="${pid}"],.pl span[data-pid="${pid}"]`).forEach(e=>e.classList.add("g73hl"))}
function g73Tip(){let e=$("#g73tip");if(!e){e=document.createElement("div");e.id="g73tip";document.body.appendChild(e)}return e}
function g73Bind(out){if(out.dataset.g73b)return;out.dataset.g73b="1";
 out.addEventListener("mouseover",ev=>{if(mode!=="q"&&mode!=="c")return;const g=ev.target.closest&&ev.target.closest(".pn[data-pid],.pl span[data-pid]");const tip=g73Tip();
  if(!g){g73Hl(out,null);tip.style.display="none";return}g73Hl(out,g.dataset.pid);
  if(g.matches(".pn")){const c=g.closest(".sheetc"),si=[...out.querySelectorAll(".sheetc")].indexOf(c),p=g73Piece(si,+g.dataset.k);if(p){tip.innerHTML=g73TipHTML(p);tip.style.display="block"}}else tip.style.display="none"});
 out.addEventListener("mousemove",ev=>{const tip=$("#g73tip");if(!tip||tip.style.display==="none")return;const x=ev.clientX,y=ev.clientY,w=tip.offsetWidth,h=tip.offsetHeight;tip.style.left=Math.max(4,Math.min(innerWidth-w-4,x+14))+"px";tip.style.top=Math.max(4,y-h-12<4?y+18:y-h-12)+"px"});
 out.addEventListener("mouseleave",()=>{g73Hl(out,null);const tip=$("#g73tip");if(tip)tip.style.display="none"});
 out.addEventListener("click",ev=>{const th=ev.target.closest&&ev.target.closest(".g73t[data-g73s]");if(!th)return;const c=out.querySelectorAll(".sheetc")[+th.dataset.g73s];if(!c)return;
  c.scrollIntoView({behavior:g73rm()?"auto":"smooth",block:"center"});c.classList.remove("g73f");void c.offsetWidth;c.classList.add("g73f")})}
function g73Mount(){const out=$("#out"),r=st.res;if(!out)return;const tip=$("#g73tip");if(tip)tip.style.display="none";out.classList.remove("g73dim");
 if(!r||!r.sol||(mode!=="q"&&mode!=="c")){G73.res=null;if(G73.io){G73.io.disconnect();G73.io=null}return}
 const fresh=G73.res!==r;if(fresh){G73.res=r;G73.t0=performance.now();G73.ss={}}const el=performance.now()-G73.t0;
 const sc=out.querySelector(".stats");const sc0=sc&&sc.closest(".card");
 if(!out.querySelector("#g73h"))(sc0||out.firstElementChild||out).insertAdjacentHTML(sc0?"beforebegin":"afterbegin",g73Hero(r));
 const h=out.querySelector("#g73h"),n=h&&h.querySelector("[data-g73n]");
 if(h){if(el>G73DUR)h.classList.add("g73x");else{if(!fresh)g73Seek(h,el);if(n)g73Count(n,G73.t0)}}
 g73Watch(out);
 /* legend chips get the piece id (same order as built: ids ascending per sheet) */
 out.querySelectorAll(".sheetc").forEach((c,si)=>{const s=r.sol.sheets[si];if(!s)return;const ids=[...new Set(s.placed.map(p=>p.id))].sort((a,b)=>a-b);const sp=c.querySelectorAll(".pl:not(.off) > span");if(sp.length===ids.length)sp.forEach((e,j)=>e.dataset.pid=ids[j])});
 const ex=out.querySelector(".ex");if(ex&&!ex.querySelector('[data-act="g73replay"]'))ex.insertAdjacentHTML("beforeend",`<button class="ghost" data-act="g73replay">▶ ${t("g73play")}</button>`);
 g73Bind(out)}
ACT.g73replay=()=>{G73.res=null;renderOut();const h=$("#g73h");if(h)h.scrollIntoView({behavior:g73rm()?"auto":"smooth",block:"start"})};
{const _o=renderOut;renderOut=function(){const r=_o.apply(this,arguments);try{g73Mount()}catch(e){console.error(e)}return r}}
/* ===== v74: page orientation at print / PDF time — every A4 document (print dialog, default printer, PDF) asks «عمودي / عرضي» (the program's own choice is preselected: Enter = OK, ← → switch, Esc = cancel); the CSS @page size used to lock the print dialog's layout to portrait. Per-PC setting on the Storage page: ask every time / automatic. Labels (own size) and the automatic month archive PDF are unchanged ===== */
Object.assign(L.ar,{oriT:"اتجاه الصفحة",oriP:"طولي (عمودي)",oriL:"عرضي (بالعرض)",oriSug:"المقترح",oriHint:"Enter = تأكيد · ← → للتبديل · Esc = إلغاء",oriSet:"اتجاه الطباعة والـ PDF",oriAsk:"اسألني كل مرة",oriAuto:"تلقائي من غير سؤال",oriSaved:"تم الحفظ"});
Object.assign(L.en,{oriT:"Page orientation",oriP:"Portrait",oriL:"Landscape",oriSug:"suggested",oriHint:"Enter = OK · ← → switch · Esc = cancel",oriSet:"Print / PDF orientation",oriAsk:"Ask every time",oriAuto:"Automatic, don't ask",oriSaved:"Saved"});
const ORI74={p:window.print,pm:null,wrapped:false};
{const s=document.createElement("style");s.id="ori74css";s.textContent=`
#ori74{position:fixed;inset:0;z-index:10000;background:rgba(10,16,24,.45);display:flex;align-items:center;justify-content:center;padding:16px}
#ori74 .ori74c{background:var(--card,#fff);color:var(--tx,#111);border:1px solid var(--bd,#ccc);border-radius:16px;padding:18px 20px;min-width:300px;max-width:440px;box-shadow:0 18px 50px rgba(0,0,0,.35);text-align:center}
#ori74 h3{margin:0 0 12px;font-size:18px}
#ori74 .ori74r{display:flex;gap:14px;justify-content:center}
#ori74 .ori74b{flex:1;display:flex;flex-direction:column;align-items:center;gap:6px;padding:14px 10px;border-radius:12px;border:2px solid var(--bd,#ccc);background:var(--in,#f6f6f6);color:inherit;font:inherit;cursor:pointer}
#ori74 .ori74b:focus{outline:none;border-color:var(--ac,#d4a62a);box-shadow:0 0 0 3px rgba(212,166,42,.35)}
#ori74 .ori74b i{display:block;border:3px solid currentColor;border-radius:4px;opacity:.8}
#ori74 .ori74b i.p{width:34px;height:46px}#ori74 .ori74b i.l{width:52px;height:34px;margin:6px 0}
#ori74 .ori74b small{font-size:11px;color:var(--ok,#13734a);font-weight:700}
#ori74 .hint{margin:12px 0 0;font-size:12px;opacity:.75}
@media print{#ori74{display:none!important}}`;document.head.appendChild(s)}
{const _ls=loadSettings;loadSettings=async function(){const r=await _ls.apply(this,arguments);try{const tx=await store.get("settings");const o=tx?JSON.parse(tx):{};settings.oriMode=o.oriMode==="auto"?"auto":"ask"}catch(e){}return r}}
const oriAuto74=()=>!!(settings&&settings.oriMode==="auto");
const oriOf74=css=>/landscape/.test(css||"")?"landscape":"portrait";
function oriAsk74(sug){if(oriAuto74())return Promise.resolve(sug);
 return new Promise(res=>{const old=$("#ori74");if(old)old.remove();
  const b=o=>`<button type="button" class="ori74b" data-o="${o}"><i class="${o==="portrait"?"p":"l"}"></i><b>${t(o==="portrait"?"oriP":"oriL")}</b>${o===sug?`<small>${t("oriSug")}</small>`:"<small>&nbsp;</small>"}</button>`;
  document.body.insertAdjacentHTML("beforeend",`<div id="ori74" role="dialog" aria-modal="true" aria-label="${t("oriT")}"><div class="ori74c"><h3>🧭 ${t("oriT")}</h3><div class="ori74r">${b("portrait")}${b("landscape")}</div><p class="hint">${t("oriHint")}</p></div></div>`);
  const m=$("#ori74"),bs=[...m.querySelectorAll(".ori74b")];let done=false;
  const end=v=>{if(done)return;done=true;window.removeEventListener("keydown",kd,true);m.remove();res(v)};
  const kd=e=>{if(!m.isConnected){window.removeEventListener("keydown",kd,true);return}
   if(e.key==="Escape"){e.preventDefault();e.stopImmediatePropagation();end(null)}
   else if(e.key==="Enter"||e.key===" "){e.preventDefault();e.stopImmediatePropagation();const f=document.activeElement;end(f&&f.dataset&&f.dataset.o||sug)}
   else if(/^Arrow(Left|Right|Up|Down)$/.test(e.key)||e.key==="Tab"){e.preventDefault();e.stopImmediatePropagation();const i=bs.indexOf(document.activeElement);bs[i===0?1:0].focus()}
   else{e.stopImmediatePropagation()}};
  window.addEventListener("keydown",kd,true);
  m.addEventListener("click",e=>{e.stopPropagation();const x=e.target.closest&&e.target.closest(".ori74b");if(x)end(x.dataset.o);else if(e.target===m)end(null)});
  (bs.find(x=>x.dataset.o===sug)||bs[0]).focus()})}
function oriSet74(o,css,pmh){const pg=$("#pgcss");if(!pg)return;pg.textContent=(css||pg.textContent).replace(/size:\s*A4(\s+(portrait|landscape))?/,"size:A4 "+o);
 if(pmh)document.body.style.setProperty("--pmh",o==="landscape"?"112mm":"172mm")}
/* print: dialog or the PC's default printer (v37 → dprint|orientation) */
{const _p=window.print;ORI74.p=_p;window.print=function(){const css=($("#pgcss")||{}).textContent||"";
 if(document.body.classList.contains("lbp")||!/size:\s*A4/.test(css)||oriAuto74())return ORI74.p.apply(window,arguments);
 const pa=document.body.classList.contains("pa"),pmh=document.body.style.getPropertyValue("--pmh");
 oriAsk74(oriOf74(css)).then(o=>{if(!o){audit("print cancelled","orientation");return}const pa2=document.body.classList.contains("pa");if(pa)document.body.classList.add("pa");oriSet74(o,css,pmh);
  try{ORI74.p.call(window)}finally{if(!pa2)document.body.classList.remove("pa")}})}}
/* PDF: host message pdf|portrait|… / pdf|landscape|… (labels use pdf|size:…, the month archive uses pdfarch|…: unchanged) */
function oriPM74(){const wv=window.chrome&&window.chrome.webview;if(!wv||wv.__ori74)return;const _pm=wv.postMessage;
 const f=function(m){const s=String(m),mm=/^pdf\|(portrait|landscape)\|/.exec(s);if(!mm||oriAuto74())return _pm.apply(wv,arguments);
  const css=($("#pgcss")||{}).textContent||"",pmh=document.body.style.getPropertyValue("--pmh"),pa=document.body.classList.contains("pa");
  oriAsk74(mm[1]).then(o=>{if(!o){document.body.classList.remove("pa");audit("pdf cancelled","orientation");return}if(pa)document.body.classList.add("pa");if(/size:\s*A4/.test(css))oriSet74(o,css,pmh);_pm.call(wv,s.replace(/^pdf\|(portrait|landscape)\|/,"pdf|"+o+"|"))})};
 try{wv.postMessage=f}catch(e){}if(wv.postMessage!==f){try{Object.defineProperty(wv,"postMessage",{value:f,configurable:true,writable:true})}catch(e){}}
 try{wv.__ori74=1}catch(e){}ORI74.wrapped=wv.postMessage===f;ORI74.pm=_pm}
try{oriPM74()}catch(e){console.error(e)}
/* Storage page: per-PC choice next to the default printers */
{const _r=renderStg;renderStg=async function(){const r=await _r.apply(this,arguments);try{if(mode!=="stg"||$("#oriMode"))return r;const c=$("#prnCard")||document.querySelector("#pageView .card");
 if(c)c.insertAdjacentHTML("beforeend",`<div class="af2" id="oriRow"><label class="lbl">🧭 ${t("oriSet")}<select id="oriMode"><option value="ask"${oriAuto74()?"":" selected"}>${t("oriAsk")}</option><option value="auto"${oriAuto74()?" selected":""}>${t("oriAuto")}</option></select></label></div>`)}catch(e){console.error(e)}return r}}
document.addEventListener("change",e=>{const el=e.target;if(!el||el.id!=="oriMode")return;settings.oriMode=el.value==="auto"?"auto":"ask";saveSettings();audit("print orientation",settings.oriMode);toast(t("oriSaved"))});
/* ===== v75: accountant permissions — the Manager / Admin page «🔐 صلاحيات المحاسب» chooses which pages the Accountant sees
   and which commands he can run (delete, edit saved records, payments, closing, carried balance, print / PDF, Excel, backups)
   and whether he sees prices. Stored in the shared data («perms75»), the same for every Accountant on every PC; nothing is
   stored = everything as before. Blocked commands are hidden and refused at the command itself (ACT), not only hidden. ===== */
Object.assign(L.ar,{tPrm:"صلاحيات المحاسب",prmIntro:"حدد ما يستطيع المحاسب فعله. يُحفظ أي تغيير تلقائيًا ويُطبَّق على كل حسابات «المحاسب» في جميع الأجهزة.",
 prmPages:"📄 الصفحات المتاحة له",prmActs:"⚙️ العمليات المسموح بها",prmPrice:"💰 الأسعار",prmPriceL:"يرى الأسعار والمبالغ مثل المدير",
 prmG:{del:"🗑 حذف (أوامر، عملاء، حركات، أصناف)",edit:"✏️ تعديل بيانات مسجلة سابقًا (حساب المصنع، فودافون كاش، فتح فاتورة مغلقة)",pay:"💵 تسجيل دفعات وتحصيل وخصم",
  close:"🔒 قفل الفواتير وأرشفة الشهر",carry:"↺ تعديل الرصيد المرحّل",print:"🖨 طباعة و PDF",excel:"📊 تصدير Excel",backup:"💾 النسخ الاحتياطي وأماكن الحفظ"},
 prmReset:"↺ رجوع للوضع الأصلي (كله مسموح)",prmResetQ:"إعادة كل صلاحيات المحاسب إلى الوضع الافتراضي؟",prmSaved:"تم حفظ الصلاحيات ✓",prmNo:"هذا الإجراء غير متاح للمحاسب — اطلبه من المدير.",
 prmOne:"يجب أن تبقى للمحاسب صفحة واحدة على الأقل.",prmNote:"يُطبَّق على المحاسب من أول صفحة يفتحها، والأسعار من دخوله التالي.",prmOn:"مسموح",prmOff:"ممنوع",prmCnt:(a,b)=>`مسموح ${a} من ${b}`});
Object.assign(L.en,{tPrm:"Accountant permissions",prmIntro:"Choose what the Accountant can do. Every change saves itself and applies to every «Accountant» account on every PC.",
 prmPages:"📄 Pages he sees",prmActs:"⚙️ Commands he can run",prmPrice:"💰 Prices",prmPriceL:"Sees prices and amounts like the Manager",
 prmG:{del:"🗑 Delete (orders, clients, entries, items)",edit:"✏️ Change saved records (factory account, Vodafone Cash, reopen a closed invoice)",pay:"💵 Record payments, receipts and discounts",
  close:"🔒 Close invoices and archive the month",carry:"↺ Change the carried-forward balance",print:"🖨 Print and PDF",excel:"📊 Excel export",backup:"💾 Backups and save folders"},
 prmReset:"↺ Back to default (everything allowed)",prmResetQ:"Reset all Accountant permissions to default?",prmSaved:"Permissions saved ✓",prmNo:"This command is closed for the Accountant — ask the Manager.",
 prmOne:"The Accountant must keep at least one page.",prmNote:"Applies to the Accountant from the next page he opens; prices from his next login.",prmOn:"allowed",prmOff:"blocked",prmCnt:(a,b)=>`${a} of ${b} allowed`});
TD.prm=["🔐","tPrm"];
const PG75=RT.accountant.slice();
["manager","admin"].forEach(r=>{if(!RT[r].includes("prm")){const i=RT[r].indexOf("adm");RT[r].splice(i>=0?i:RT[r].length,0,"prm")}});
PAGES.push("prm");
const G75={del:["odel","cldel","invdel","dimlistdel","acdel","accdel","ardel","facadjdel","vfdel","aldel","alpdel","alremdel"],
 edit:["aredit","facedit","vfedit","vfedall","clreopen","facreset","facins"],pay:["facpay","acpay","rcvpay","acdisc"],close:["clfin","acclose","acarch","stgmon"],
 carry:["fcarryauto","vcarryauto"],print:[],excel:["xlall"],backup:["bkup","bknow","bkfile","stgbk","pickdir","foldsave"]};
G75.print=Object.keys(ACT).filter(k=>/print|pdf/i.test(k)||k==="png");
const CARRY75=["fcarry","vcarry"];
const PERM75={cur:{pg:{},a:{},price:0},at:0,
 norm(o){o=o&&typeof o==="object"?o:{};const pg={},a={};PG75.forEach(k=>{if(o.pg&&o.pg[k]===0)pg[k]=0});Object.keys(G75).forEach(k=>{if(o.a&&o.a[k]===0)a[k]=0});
  if(!PG75.some(k=>pg[k]!==0))PG75.forEach(k=>delete pg[k]);return{pg,a,price:o.price?1:0}},
 on(k){return k==="price"?!!this.cur.price:this.cur.a[k]!==0},
 page(k){return this.cur.pg[k]!==0}};
window.PERM75=PERM75;
const isAcc75=()=>!!me&&me.role==="accountant";
const grpOf75=k=>Object.keys(G75).find(g=>G75[g].includes(k));
const blk75=k=>{if(!isAcc75())return false;const g=grpOf75(k);return!!g&&!PERM75.on(g)};
async function load75(){try{PERM75.cur=PERM75.norm(await dbGet("perms75",{}))}catch(e){}PERM75.at=Date.now();return PERM75.cur}
function css75(){let s=$("#perm75css");if(!s){s=document.createElement("style");s.id="perm75css";document.head.appendChild(s)}
 const off=isAcc75()?Object.keys(G75).filter(g=>!PERM75.on(g)).flatMap(g=>G75[g]):[];
 s.textContent=off.length?off.map(k=>`[data-act="${k}"]`).join(",")+"{display:none!important}":""}
function apply75(nav){const want=isAcc75()?PG75.filter(k=>PERM75.page(k)):PG75;RT.accountant.splice(0,RT.accountant.length,...(want.length?want:PG75));css75();
 if(!me)return;if(nav&&!allowed(mode)){const m=RT[me.role][0];if(m)go(m)}else layout()}
// commands: refused at the source too (click, keyboard, other layers calling ACT directly)
Object.keys(G75).forEach(g=>G75[g].forEach(k=>{const f=ACT[k];if(typeof f!=="function")return;ACT[k]=function(){if(blk75(k)){toast(t("prmNo"));return}return f.apply(this,arguments)}}));
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-act]");if(b&&blk75(b.dataset.act)){e.preventDefault();e.stopImmediatePropagation();toast(t("prmNo"))}},true);
{const _p=window.print;window.print=function(){if(isAcc75()&&!PERM75.on("print")){toast(t("prmNo"));document.body.classList.remove("pa");return}return _p.apply(window,arguments)}}
// carried-forward balance boxes
document.addEventListener("focusin",e=>{const el=e.target;if(el&&CARRY75.includes(el.id)&&isAcc75()&&!PERM75.on("carry")){el.readOnly=true;el.title=t("prmNo")}},true);
["beforeinput","change","paste"].forEach(ev=>document.addEventListener(ev,e=>{const el=e.target;if(el&&CARRY75.includes(el.id)&&isAcc75()&&!PERM75.on("carry")){e.preventDefault();e.stopImmediatePropagation();if(ev!=="change")toast(t("prmNo"))}},true));
// pages: never open a closed page (history restore, shortcuts)
{const _sm=setMode;setMode=function(m){if(isAcc75()&&m!=="rev"&&!RT.accountant.includes(m))return;return _sm.apply(this,arguments)}}
{const _go=go;go=function(m,cb){if(isAcc75()&&Date.now()-PERM75.at>4000){PERM75.at=Date.now();load75().then(()=>apply75(true)).catch(()=>{})}return _go.apply(this,arguments)}}
{const _s=startSession;startSession=async function(u){if(u&&u.role==="accountant")await load75();else PERM75.cur=PERM75.norm({});RT.accountant.splice(0,RT.accountant.length,...PG75);
 const r=await _s.apply(this,arguments);try{apply75(true)}catch(e){console.error(e)}return r}}
// the Manager / Admin page
function renderPrm75(){const v=$("#pageView");if(!v)return;const c=PERM75.mgr||PERM75.norm({});
 const box=(kind,k,on,lbl)=>`<label class="prm75c${on?"":" off"}"><input type="checkbox" data-prm="${kind}" data-k="${k}"${on?" checked":""}><span>${lbl}</span><em>${t(on?"prmOn":"prmOff")}</em></label>`;
 const nP=PG75.filter(k=>c.pg[k]!==0).length,nA=Object.keys(G75).filter(k=>c.a[k]!==0).length;
 v.innerHTML=`<div class="card" id="prm75"><h2>🔐 ${t("tPrm")}</h2><p class="hint">${t("prmIntro")}</p>
 <h3>${t("prmPages")} <small class="mu75">${t("prmCnt")(nP,PG75.length)}</small></h3><div class="prm75l">${PG75.map(k=>box("pg",k,c.pg[k]!==0,`${TD[k]?TD[k][0]:""} ${esc(TD[k]?t(TD[k][1]):k)}`)).join("")}</div>
 <h3>${t("prmActs")} <small class="mu75">${t("prmCnt")(nA,Object.keys(G75).length)}</small></h3><div class="prm75l">${Object.keys(G75).map(k=>box("a",k,c.a[k]!==0,esc(t("prmG")[k]))).join("")}</div>
 <h3>${t("prmPrice")}</h3><div class="prm75l">${box("price","price",!!c.price,esc(t("prmPriceL")))}</div>
 <div class="af2" style="margin-top:14px"><button class="ghost" data-act="prmreset">${t("prmReset")}</button></div><p class="hint">${t("prmNote")}</p></div>`}
async function open75(){PERM75.mgr=PERM75.norm(await dbGet("perms75",{}));if(mode==="prm")renderPrm75()}
{const _rp=renderPage;renderPage=function(){if(me&&mode==="prm"){if(!allowed("prm"))return;if(!PERM75.mgr){open75();return}return renderPrm75()}return _rp.apply(this,arguments)}}
{const _sm2=setMode;setMode=function(m){if(m==="prm")PERM75.mgr=null;return _sm2.apply(this,arguments)}}
const lbl75=(kind,k)=>kind==="pg"?(TD[k]?t(TD[k][1]):k):kind==="price"?t("prmPrice"):t("prmG")[k].replace(/^\S+\s/,"");
document.addEventListener("change",async e=>{const el=e.target;if(!el||!el.dataset||!el.dataset.prm||mode!=="prm"||!isMgr())return;
 const kind=el.dataset.prm,k=el.dataset.k,on=el.checked;
 const nv=await rmw("perms75",{},cur=>{const c=PERM75.norm(cur);if(kind==="price")c.price=on?1:0;else{const o=kind==="pg"?c.pg:c.a;if(on)delete o[k];else o[k]=0}
  if(kind==="pg"&&!PG75.some(x=>c.pg[x]!==0))return undefined;return c});
 const c=PERM75.norm(nv);if(kind==="pg"&&!on&&c.pg[k]!==0){toast(t("prmOne"));el.checked=true;PERM75.mgr=c;renderPrm75();return}
 PERM75.mgr=c;audit("accountant permissions",`${lbl75(kind,k)}: ${t(on?"prmOff":"prmOn")} → ${t(on?"prmOn":"prmOff")}`);toast(t("prmSaved"));renderPrm75();
 const f=document.querySelector(`#prm75 [data-prm="${kind}"][data-k="${k}"]`);if(f)f.focus()});
Object.assign(ACT,{prmreset:async()=>{if(!isMgr())return;if(!(await askConfirm(t("prmResetQ"))))return;await rmw("perms75",{},()=>({pg:{},a:{},price:0}));PERM75.mgr=PERM75.norm({});
 audit("accountant permissions","reset");toast(t("prmSaved"));renderPrm75()}});
{const st=document.createElement("style");st.textContent=`#prm75 h3{margin:18px 0 8px;font-size:1.02rem}#prm75 .mu75{font-weight:500;color:var(--mu);font-size:.85rem;margin-inline-start:8px}
.prm75l{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:8px}
.prm75c{display:flex;gap:10px;align-items:center;padding:10px 12px;border:1px solid var(--bd);border-radius:12px;cursor:pointer;background:var(--card);user-select:none}
.prm75c:hover{border-color:var(--ac)}.prm75c:focus-within{outline:2px solid var(--ac);outline-offset:1px}
.prm75c input{width:20px;height:20px;flex:none;accent-color:var(--ok);cursor:pointer}.prm75c span{flex:1;line-height:1.35}
.prm75c em{font-style:normal;font-size:.78rem;font-weight:700;padding:2px 8px;border-radius:99px;background:color-mix(in srgb,var(--ok) 16%,transparent);color:var(--ok)}
.prm75c.off{opacity:.78;border-style:dashed}.prm75c.off span{text-decoration:line-through;text-decoration-thickness:1px}
.prm75c.off em{background:color-mix(in srgb,var(--wa) 18%,transparent);color:var(--wa)}
@media print{#prm75{display:none}}`;document.head.appendChild(st)}
/* ===== v77: per-page accountant permissions — «🔐 صلاحيات المحاسب» becomes one table: every Accountant page × what he can do on it
   (open, see money, add, edit, delete, pay/collect, print/PDF, Excel, page specials) + «كله» per row. Stored in «perms75» as p:{page:{kind:0|1}};
   old v75 global switches are moved into every page row when read. Commands are refused by (current page, kind of command);
   money off on a page = canPrice() false there + a masker that turns amounts into «••••» on screen, in print and PDF. ===== */
const L77={ar:{intro:"يحدد المدير ما يراه المحاسب وما يفعله في كل صفحة على حدة. يُحفظ أي تغيير تلقائيًا ويُطبَّق على كل حسابات «المحاسب» في جميع الأجهزة.",
 page:"الصفحة",open:"يفتحها",money:"يرى المبالغ",add:"يضيف",edit:"يعدّل",del:"يمسح",pay:"دفع / تحصيل",print:"طباعة / PDF",excel:"Excel",sp:"صلاحيات خاصة",all:"كله",
 facpr:"💲 يغيّر أسعار المصنع",close:"🔒 يقفل الفواتير",closeR:"🔒 يقفل ويأرشف",sal:"💵 يرى الرواتب",bk:"💾 النسخ الاحتياطي",arch:"📦 أرشيف الشهر",
 openAll:"✅ افتح كله",openAllQ:"فتح كل الصلاحيات للمحاسب في جميع الصفحات (بما فيها المبالغ)؟",reset:"↺ رجوع للوضع الأصلي",
 note:"«—» تعني أن الصفحة لا تحتوي على هذا الخيار. تُعاد تشغيل أجهزة المحاسب تلقائيًا عند تغيير الصلاحيات.",on:"مسموح",off:"ممنوع",
 rsBar:"✓ تم الحفظ — سيُعاد تشغيل البرنامج تلقائيًا عند مغادرة هذه الصفحة",rsNow:"🔄 إعادة التشغيل الآن",rsAcc:"غيّر المدير الصلاحيات — جارٍ إعادة تشغيل البرنامج…"},
 en:{intro:"The Manager chooses what the Accountant sees and does on each page. Every change saves itself and applies to every «Accountant» account on every PC.",
 page:"Page",open:"Opens it",money:"Sees money",add:"Add",edit:"Edit",del:"Delete",pay:"Pay / collect",print:"Print / PDF",excel:"Excel",sp:"Specials",all:"All",
 facpr:"💲 Changes factory prices",close:"🔒 Closes invoices",closeR:"🔒 Closes and archives",sal:"💵 Sees wages",bk:"💾 Backups",arch:"📦 Month archive",
 openAll:"✅ Open everything",openAllQ:"Open everything for the Accountant on every page (money included)?",reset:"↺ Back to default",
 note:"«—» means the page has no such thing. Accountant PCs restart by themselves as soon as permissions change.",on:"allowed",off:"blocked",
 rsBar:"✓ Saved — the app restarts by itself when you leave this page",rsNow:"🔄 Restart now",rsAcc:"The Manager changed the permissions — restarting…"}};
const T7=k=>{const d=L77[lang]||L77.ar;return d[k]!==undefined?d[k]:L77.ar[k]};
const COLS77=["open","money","add","edit","del","pay","print","excel"];
const CELLS77={q:"money add print",c:"money add print",alc:"money add del print",alw:"money add edit del",inv:"money add del print",dim:"add edit del print",
 ord:"money add del print",cl:"money add edit del print",frc:"add",fac:"money add edit del pay print",ohd:"add edit del pay print excel",
 rcv:"money edit del pay print",acr:"money add del print",stg:"excel"};
const SP77={fac:[["facpr","facpr"]],cl:[["close","close"]],rcv:[["close","closeR"]],ohd:[["sal","sal"]],stg:[["bk","bk"],["arch","arch"]]};
const MONDEF77=["fac","rcv"]; // pages that showed money to the Accountant before v77
const cells77=m=>(CELLS77[m]!==undefined?CELLS77[m]:"money add edit del print").split(" ").filter(Boolean);
const sps77=m=>(SP77[m]||[]).map(x=>x[0]);
const keys77=m=>["open",...cells77(m),...sps77(m)];
// command → kind
const KM77={};
{const L={del:[...G75.del,"dimrowdel","dimclear","oirow","owrow","oorow","oerow","stxdel","stpdel"],
 edit:[...G75.edit,"arexec","facadj","facinsok","alcsave","alpsave","dimfin","fcarryauto","vcarryauto","ohdstart"],
 add:["invadd","dimadd","dimimport","dimcut","dimord","dimtocl","dimsend","dimsave","oiadd","owadd","ooadd","oeadd","osave","cladd","frcsave","frcconf",
  "facadd","ohdsave","accadd","ccadd","addsheet","addpanel","aladd","alremadd","alrecv","cutsave","stpadd","vfadd","ohdempadd"],
 pay:["facpay","acpay","rcvpay","acdisc","ohdpay"],print:G75.print.slice(),excel:G75.excel.slice(),
 price:["pradd","prdel","psave","facprsave"],close:["clfin","acclose","acarch"],arch:["stgmon"],bk:G75.backup.slice()};
 Object.keys(L).forEach(k=>L[k].forEach(c=>{if(!KM77[c])KM77[c]=k}))}
const PERM77={
 can(m,k,c){c=c||PERM75.cur;if(k==="open")return c.pg[m]!==0;if(k==="money")return this.money(m,c);if(k==="sal")return!!c.sal;
  if(!cells77(m).includes(k)&&!sps77(m).includes(k))return true;const x=c.p&&c.p[m];return!(x&&x[k]===0)},
 money(m,c){if(!c){if(!me||me.role!=="accountant")return true;c=PERM75.cur}const x=c.p&&c.p[m];
  if(x&&x.money===0)return false;if(x&&x.money===1)return true;return MONDEF77.includes(m)||!!c.price},
 // canPrice(): price data and price tools. On suppliers / receivables the amounts were always shown, but price tools
 // (supplier list, factory price data) followed the old price switch: keep that until the Manager sets money there himself.
 cp(m){if(!me||me.role!=="accountant")return true;const c=PERM75.cur,x=c.p&&c.p[m];let v=x&&x.money!==undefined?x.money===1:!!c.price;
  if(m==="fac"&&!this.can("fac","facpr"))v=false;return v}};
window.PERM77=PERM77;
// storage: keep p, move old global switches into the page rows
{const _n=PERM75.norm;PERM75.norm=function(o){const r=_n.call(this,o);o=o&&typeof o==="object"?o:{};const p={},src=o.p&&typeof o.p==="object"?o.p:{};
 Object.keys(src).forEach(m=>{const x=src[m];if(!x||typeof x!=="object"||!PG75.includes(m))return;const y={};
  Object.keys(x).forEach(k=>{if(x[k]===0||(k==="money"&&x[k]===1))y[k]=x[k]});if(Object.keys(y).length)p[m]=y});
 const MG={del:["del"],edit:["edit"],pay:["pay"],print:["print"],excel:["excel"],carry:["edit"],close:["close","arch"],backup:["bk"]};
 Object.keys(MG).forEach(g=>{if(!o.a||o.a[g]!==0)return;PG75.forEach(m=>MG[g].forEach(k=>{if(!cells77(m).includes(k)&&!sps77(m).includes(k))return;
  (p[m]=p[m]||{});if(p[m][k]===undefined)p[m][k]=0}))});
 r.a={};r.p=p;return r}}
PERM75.cur=PERM75.norm(PERM75.cur);
const blk77=k=>{if(!me||me.role!=="accountant")return false;const kind=KM77[k];if(!kind)return false;const m=mode;
 if(kind==="price")return!PERM77.money(m)||(m==="fac"&&!PERM77.can("fac","facpr"));
 if(kind==="bk"||kind==="arch")return!PERM77.can("stg",kind);
 if(kind==="close")return!PERM77.can(sps77(m).includes("close")?m:"cl","close");
 return!PERM77.can(m,kind)};
window.blk77=blk77;
function css77(){let s=$("#perm77css");if(!s){s=document.createElement("style");s.id="perm77css";document.head.appendChild(s)}
 const off=me&&me.role==="accountant"?Object.keys(KM77).filter(blk77):[];s.textContent=off.length?off.map(k=>`[data-act="${k}"]`).join(",")+"{display:none!important}":""}
Object.keys(KM77).forEach(k=>{const f=ACT[k];if(typeof f!=="function")return;ACT[k]=function(){if(blk77(k)){toast(t("prmNo"));return}return f.apply(this,arguments)}});
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-act]");if(b&&blk77(b.dataset.act)){e.preventDefault();e.stopImmediatePropagation();toast(t("prmNo"))}},true);
// keyboard paths of the custody book that do not go through ACT
document.addEventListener("keydown",e=>{if(e.key!=="Enter"||mode!=="ohd"||!me||me.role!=="accountant")return;const el=e.target;if(!el||!el.closest)return;
 const no=(el.closest("#ohdform")&&!PERM77.can("ohd","add"))||(el.id==="ohdst"&&!PERM77.can("ohd","edit"))||(el.id==="ohdne"&&!PERM77.can("ohd","add"));
 if(no){e.preventDefault();e.stopImmediatePropagation();toast(t("prmNo"))}},true);
// carried-forward boxes follow the page's «يعدّل»
document.addEventListener("focusin",e=>{const el=e.target;if(el&&CARRY75.includes(el.id)&&me&&me.role==="accountant"&&!PERM77.can(mode,"edit")){el.readOnly=true;el.title=t("prmNo")}},true);
["beforeinput","change","paste"].forEach(ev=>document.addEventListener(ev,e=>{const el=e.target;if(el&&CARRY75.includes(el.id)&&me&&me.role==="accountant"&&!PERM77.can(mode,"edit")){e.preventDefault();e.stopImmediatePropagation();if(ev!=="change")toast(t("prmNo"))}},true));
// print / PDF follow the page's switch
{const _p=window.print;window.print=function(){if(me&&me.role==="accountant"){if(!PERM77.can(mode,"print")){toast(t("prmNo"));document.body.classList.remove("pa");return}run77()}return _p.apply(window,arguments)}}
try{const wv=window.chrome&&window.chrome.webview;if(wv&&typeof wv.postMessage==="function"){const _pm=wv.postMessage.bind(wv);
 wv.postMessage=function(s){if(typeof s==="string"&&s.indexOf("pdf|")===0&&me&&me.role==="accountant"){if(!PERM77.can(mode,"print")){toast(t("prmNo"));try{endDoc()}catch(x){}return}run77()}return _pm.apply(null,arguments)}}}catch(e){}
// money masker
const MRX77=/سعر|مبلغ|المدفوع|مدفوع|الباقي|رصيد|الواصل|مرحّل|مُرحّل|تكلفة|التكلفة|خصم|price|amount|paid|balance|cost|carried|discount/i;
const NUM77=/[-+]?[\d٠-٩][\d٠-٩.,]*/g,PURE77=/^\s*[-+]?[\d٠-٩][\d٠-٩.,\s]*$/;
const M77={busy:false,q:false};
function curRx77(){const c=String(core&&core.currency||"").trim().replace(/[.*+?^${}()|[\]\\]/g,"\\$&");return new RegExp("(EGP|ج\\.\\s?م|جنيه"+(c?"|"+c:"")+")","i")}
function hide77(el){const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);const ns=[];while(w.nextNode())ns.push(w.currentNode);
 ns.forEach(n=>{if(/[\d٠-٩]/.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(NUM77,"••••")});
 el.querySelectorAll("input").forEach(i=>{if(i.type!=="checkbox"&&i.value!==""&&!i.dataset.m77){i.dataset.m77="1";i.type="password";i.readOnly=true}})}
function mask77(root){if(!root)return;const cr=curRx77();
 root.querySelectorAll("table").forEach(tb=>{const hr=(tb.tHead&&tb.tHead.rows[0])||tb.rows[0];if(!hr)return;const idx=[];let ci=0;
  [...hr.cells].forEach(c=>{const sp=c.colSpan||1;if(c.tagName==="TH"&&MRX77.test(c.textContent))for(let i=0;i<sp;i++)idx.push(ci+i);ci+=sp});if(!idx.length)return;
  [...tb.rows].forEach(r=>{if(r===hr)return;let ci=0;[...r.cells].forEach(c=>{const sp=c.colSpan||1;if(sp===1&&idx.includes(ci)&&c.tagName!=="TH")hide77(c);ci+=sp})})});
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const ns=[];while(w.nextNode())ns.push(w.currentNode);
 ns.forEach(n=>{const s=n.nodeValue;if(!/[\d٠-٩]/.test(s))return;
  if(cr.test(s)){n.nodeValue=s.replace(NUM77,"••••");return}
  if(PURE77.test(s)){let p=n.parentElement;for(let i=0;i<2&&p;i++,p=p.parentElement){if(/^(TR|TBODY|THEAD|TFOOT|TABLE|UL|OL)$/.test(p.tagName))break;const tx=p.textContent||"";if(tx.length>60)break;if(cr.test(tx)){n.nodeValue=s.replace(NUM77,"••••");return}if(/^(TD|TH|LI)$/.test(p.tagName))break}}})}
const mon77=m=>PG75.includes(m)&&cells77(m).includes("money");
function run77(){if(!me||me.role!=="accountant"||!mon77(mode)||PERM77.money(mode))return;M77.busy=true;try{mask77($("#pageView"));mask77($("#printArea"))}catch(e){console.error(e)}finally{mo77.takeRecords();M77.busy=false}}
const mo77=new MutationObserver(()=>{if(M77.busy||M77.q||!me||me.role!=="accountant")return;M77.q=true;queueMicrotask(()=>{M77.q=false;run77()})});
mo77.observe(document.body,{childList:true,subtree:true,characterData:true});
window.run77=run77;
{const _rp=renderPage;renderPage=function(){const r=_rp.apply(this,arguments);try{css77();run77()}catch(e){}return r}}
{const _sm=setMode;setMode=function(){const r=_sm.apply(this,arguments);try{css77()}catch(e){}return r}}
{const _s=startSession;startSession=async function(){const r=await _s.apply(this,arguments);try{css77()}catch(e){}return r}}
// the Manager's table
function set77(c,m,k,on){if(k==="open"){if(on)delete c.pg[m];else c.pg[m]=0;return}if(k==="sal"){c.sal=on?1:0;return}
 c.p=c.p||{};const x=c.p[m]=c.p[m]||{};if(k==="money")x.money=on?1:0;else if(on)delete x[k];else x[k]=0;if(!Object.keys(x).length)delete c.p[m]}
renderPrm75=function(){const v=$("#pageView");if(!v)return;const c=PERM75.mgr||PERM75.norm({});
 const box=(m,k,lbl)=>{const on=PERM77.can(m,k,c);return`<label class="p77c${on?"":" off"}" title="${esc(lbl)}: ${T7(on?"on":"off")}"><input type="checkbox" data-p77="${m}" data-k="${k}"${on?" checked":""}>${lbl&&k!=="open"&&!COLS77.includes(k)?`<span>${esc(lbl)}</span>`:""}</label>`};
 const rows=PG75.map(m=>{const cs=cells77(m),all=keys77(m).every(k=>PERM77.can(m,k,c)),op=c.pg[m]!==0;
  return`<tr class="${op?"":"p77shut"}"><th>${TD[m]?TD[m][0]:""} ${esc(TD[m]?t(TD[m][1]):m)}</th>${COLS77.map(k=>k==="open"||cs.includes(k)?`<td>${box(m,k,T7(k))}</td>`:`<td class="p77na">—</td>`).join("")}
  <td class="p77sp">${(SP77[m]||[]).map(([k,l])=>box(m,k,T7(l))).join("")||`<span class="p77na">—</span>`}</td>
  <td><label class="p77c p77all${all?"":" off"}"><input type="checkbox" data-p77all="${m}"${all?" checked":""}></label></td></tr>`}).join("");
 v.innerHTML=`<div class="card" id="prm75"><h2>🔐 ${t("tPrm")}</h2><p class="hint">${T7("intro")}</p>
 <div class="af2" style="margin:6px 0 12px"><button data-act="p77open">${T7("openAll")}</button><button class="ghost" data-act="prmreset">${T7("reset")}</button></div>
 <div class="p77w"><table class="p77"><thead><tr><th>${T7("page")}</th>${COLS77.map(k=>`<th>${T7(k)}</th>`).join("")}<th>${T7("sp")}</th><th>${T7("all")}</th></tr></thead><tbody>${rows}</tbody></table></div>
 ${RS77.dirty?`<div class="p77rs"><span>${T7("rsBar")}</span><button data-act="p77rs">${T7("rsNow")}</button></div>`:""}<p class="hint">${T7("note")}</p></div>`};
const lbl77=(m,k)=>(TD[m]?t(TD[m][1]):m)+" — "+(k==="*"?T7("all"):T7(SP77[m]&&(SP77[m].find(x=>x[0]===k)||[])[1]||k));
document.addEventListener("change",async e=>{const el=e.target;if(!el||!el.dataset||mode!=="prm"||!isMgr())return;const m=el.dataset.p77||el.dataset.p77all;if(!m)return;
 e.stopImmediatePropagation();const on=el.checked,ks=el.dataset.p77all?keys77(m):[el.dataset.k];
 const nv=await rmw("perms75",{},cur=>{const c=PERM75.norm(cur);ks.forEach(k=>set77(c,m,k,on));if(!PG75.some(x=>c.pg[x]!==0))return undefined;return c});
 const c=PERM75.norm(nv);PERM75.mgr=c;if(!on&&ks.includes("open")&&c.pg[m]!==0)toast(t("prmOne"));
 else{audit("accountant permissions",`${lbl77(m,el.dataset.p77all?"*":el.dataset.k)}: ${T7(on?"off":"on")} → ${T7(on?"on":"off")}`);toast(t("prmSaved"));RS77.dirty=true}
 renderPrm75();const f=document.querySelector(el.dataset.p77all?`#prm75 [data-p77all="${m}"]`:`#prm75 [data-p77="${m}"][data-k="${el.dataset.k}"]`);if(f)f.focus()},true);
Object.assign(ACT,{p77open:async()=>{if(!isMgr())return;if(!(await askConfirm(T7("openAllQ"))))return;
 const nv=await rmw("perms75",{},()=>{const p={};PG75.forEach(m=>{if(cells77(m).includes("money"))p[m]={money:1}});return{pg:{},a:{},price:1,sal:1,p}});
 PERM75.mgr=PERM75.norm(nv);audit("accountant permissions","open everything");toast(t("prmSaved"));RS77.dirty=true;renderPrm75()}});
{const st=document.createElement("style");st.textContent=`.p77w{overflow-x:auto;border:1px solid var(--bd);border-radius:14px}
table.p77{width:100%;border-collapse:collapse;font-size:.92rem}table.p77 th,table.p77 td{padding:7px 8px;border-bottom:1px solid var(--bd);text-align:center;white-space:nowrap}
table.p77 thead th{position:sticky;top:0;background:var(--card);font-size:.82rem;color:var(--mu)}table.p77 tbody th{text-align:start;font-weight:700}
table.p77 tbody tr:hover{background:color-mix(in srgb,var(--ac) 6%,transparent)}table.p77 tr.p77shut th,table.p77 tr.p77shut td:not(:nth-child(2)){opacity:.45}
.p77na{color:var(--mu);opacity:.6}.p77sp{text-align:start!important}.p77sp .p77c{margin:2px 4px}
.p77c{display:inline-flex;gap:6px;align-items:center;padding:4px 8px;border-radius:10px;cursor:pointer;border:1px solid transparent;user-select:none}
.p77c:hover{border-color:var(--ac)}.p77c:focus-within{outline:2px solid var(--ac);outline-offset:1px}
.p77c input{width:19px;height:19px;accent-color:var(--ok);cursor:pointer;margin:0}.p77c.off span{text-decoration:line-through;opacity:.75}
.p77all{background:color-mix(in srgb,var(--ok) 12%,transparent)}.p77all.off{background:color-mix(in srgb,var(--wa) 14%,transparent)}
@media print{#prm75{display:none}}`;document.head.appendChild(st)}
// restart after a permissions change: the Manager's app when he leaves the page (or «restart now»); every Accountant PC as soon as
// it sees the stored permissions differ from the ones it started with (checked every 15 s and on every page change). Drafts are saved first.
const RS77={dirty:false,sig:null,busy:false,last:""};window.RS77=RS77;
async function restart77(why){if(RS77.busy)return;RS77.last=why;if(window.RS77_OFF)return;RS77.busy=true;
 try{audit("app restart",why)}catch(e){}try{if(typeof lpSave==="function")lpSave()}catch(e){}try{if(window.flushAll)await window.flushAll()}catch(e){}
 const wv=window.chrome&&window.chrome.webview;if(wv)wv.postMessage("restart");else location.reload()}
window.restart77=restart77;
const sig77=c=>JSON.stringify({pg:c.pg,p:c.p,price:c.price,sal:c.sal});
async function chk77(){if(!me||me.role!=="accountant"||RS77.sig===null||RS77.busy)return;let c;try{c=PERM75.norm(await dbGet("perms75",{}))}catch(e){return}
 if(sig77(c)!==RS77.sig){if(window.RS77_OFF)RS77.sig=sig77(c);toast(T7("rsAcc"));setTimeout(()=>restart77("permissions changed"),1200)}}
window.chk77=chk77;
{const _s=startSession;startSession=async function(u){RS77.sig=null;const r=await _s.apply(this,arguments);if(me&&me.role==="accountant")RS77.sig=sig77(PERM75.cur);return r}}
{const _sm=setMode;setMode=function(m){if(mode==="prm"&&m!=="prm"&&RS77.dirty&&isMgr()){RS77.dirty=false;restart77("permissions");if(!window.RS77_OFF)return}const r=_sm.apply(this,arguments);if(me&&me.role==="accountant")chk77();return r}}
setInterval(()=>{chk77()},15000);
Object.assign(ACT,{p77rs:()=>{if(!isMgr())return;RS77.dirty=false;restart77("permissions")}});
{const st=document.createElement("style");st.textContent=`.p77rs{display:flex;gap:12px;align-items:center;justify-content:space-between;margin-top:12px;padding:10px 14px;border-radius:12px;
background:color-mix(in srgb,var(--ok) 14%,transparent);border:1px solid color-mix(in srgb,var(--ok) 40%,transparent);font-weight:700}`;document.head.appendChild(st)}
/* ===== v78: stress-test fix — locked saves of the same key on the same PC run one after another. Before, two saves started at the
   same moment (double click, auto-save during a save, two quick payments) both read the same old value, the first write moved the
   kept revision on, the second write then passed the X-Rev check with stale data and one change was lost. The X-Rev check between
   PCs is unchanged. ===== */
{const _rmw78=rmw,q78={};rmw=function(key,def,fn){const p=(q78[key]||Promise.resolve()).then(()=>_rmw78(key,def,fn));q78[key]=p.catch(()=>{});return p}}
/* ===== v80: labels — long client / type / note no longer push the rows and the barcode off the label: the text table shrinks just enough to fit (screen, print, PDF) ===== */
function fit79(){const labs=[...document.querySelectorAll("#pageView .labs .lab")];labs.forEach((L,i)=>{const x=lbl&&lbl.list[i],b=L.querySelector(".lbx"),tb=L.querySelector(".ltb");if(!x||!b||!tb)return;
 tb.style.zoom="";let z=1;while(z>.5&&b.scrollHeight>b.clientHeight+1){z=+(z-.05).toFixed(2);tb.style.zoom=z}x._z79=z<1?z:0})}
{const _h=labHTML;labHTML=function(x){const h=_h.apply(this,arguments);return x&&x._z79?h.replace('<table class="ltb"',`<table class="ltb" style="zoom:${x._z79}"`):h}}
{const _r=renderLbl;renderLbl=function(){const r=_r.apply(this,arguments);try{if(lbl&&lbl.list)lbl.list.forEach(x=>{delete x._z79});fit79()}catch(e){console.error(e)}return r}}
/* ===== v81g (shop build 73; glass only, not the aluminum v81): view-only manager — new role «viewer» («مدير (عرض فقط)»): the Manager's pages and amounts, but no add / edit / delete /
   payments / closing / backups. The «الصلاحيات» page gets a switch «المحاسب» / «مدير (عرض فقط)»; the viewer's table (stored in «perms81»,
   only changes from the view-only default are kept) can open single commands per page. Refused three ways: hidden buttons, refused at the
   command (ACT / click), and every save of shop data from a page where he may change nothing is refused at the save itself. ===== */
Object.assign(L.ar,{rView:"مدير (عرض فقط)",vwNo:"عرض فقط — التعديل غير مسموح.",tPrm:"الصلاحيات",p81acc:"المحاسب",p81vw:"مدير (عرض فقط)",
 p81intro:"يحدد المدير ما يفعله «مدير (عرض فقط)» في كل صفحة. الوضع الأصلي: يرى كل شيء ويطبع، ولا يضيف ولا يعدّل ولا يمسح.",p81reset:"↺ رجوع لعرض فقط",
 p81resetQ:"إرجاع «مدير (عرض فقط)» إلى العرض فقط في كل الصفحات؟",p81openQ:"فتح كل العمليات لـ «مدير (عرض فقط)» في جميع الصفحات؟"});
Object.assign(L.en,{rView:"Manager (view only)",vwNo:"View only — changes are not allowed.",tPrm:"Permissions",p81acc:"Accountant",p81vw:"Manager (view only)",
 p81intro:"The Manager chooses what «Manager (view only)» can do on each page. Default: sees everything and prints; adds, edits and deletes nothing.",p81reset:"↺ Back to view only",
 p81resetQ:"Put «Manager (view only)» back to view only on every page?",p81openQ:"Open every command for «Manager (view only)» on every page?"});
const W81=["add","edit","del","pay"],COLS81=["open","add","edit","del","pay","print","excel"];
const SPW81={fac:[["facpr","facpr"]],cl:[["close","close"]],rcv:[["close","closeR"]],stg:[["bk","bk"],["arch","arch"]]};
const CELLS81={rep:"print excel",aud:"print",ntf:""};
const cells81=m=>CELLS81[m]!==undefined?CELLS81[m].split(" ").filter(Boolean):cells77(m).filter(k=>k!=="money");
const sps81=m=>(SPW81[m]||[]).map(x=>x[0]);
const keys81=m=>["open",...cells81(m),...sps81(m)];
const DEF81=k=>k==="open"||k==="print"||k==="excel";
const PG81=()=>RT.manager.filter(m=>m!=="prm"&&m!=="adm");
const isVw=()=>!!me&&me.role==="viewer";
RT.viewer=PG81();
const VW81={cur:{pg:{},p:{}},at:0,mgr:null,
 norm(o){o=o&&typeof o==="object"?o:{};const pg={},p={},pgs=PG81();
  if(o.pg&&typeof o.pg==="object")pgs.forEach(m=>{if(o.pg[m]===0)pg[m]=0});
  if(o.p&&typeof o.p==="object")Object.keys(o.p).forEach(m=>{const x=o.p[m];if(!x||typeof x!=="object"||!pgs.includes(m))return;const y={};
   Object.keys(x).forEach(k=>{if((x[k]===0||x[k]===1)&&k!=="open"&&keys81(m).includes(k)&&(x[k]===1)!==DEF81(k))y[k]=x[k]});if(Object.keys(y).length)p[m]=y});
  if(!pgs.some(m=>pg[m]!==0))pgs.forEach(m=>delete pg[m]);return{pg,p}},
 can(m,k,c){c=c||this.cur;if(k==="open")return c.pg[m]!==0;const x=c.p[m];if(x&&x[k]!==undefined)return x[k]===1;return DEF81(k)}};
window.VW81=VW81;
const wr81=m=>W81.some(k=>cells81(m).includes(k)&&VW81.can(m,k))||sps81(m).some(k=>VW81.can(m,k));
const blk81=k=>{if(!isVw())return false;const kind=KM77[k];if(!kind)return false;const m=mode;
 if(kind==="price")return m==="fac"?!VW81.can("fac","facpr"):!VW81.can(m,"edit");
 if(kind==="bk"||kind==="arch")return!VW81.can("stg",kind);
 if(kind==="close")return!VW81.can(sps81(m).includes("close")?m:"cl","close");
 return!VW81.can(m,kind)};
window.blk81=blk81;
// saves: shop data cannot be written from a page where the viewer may change nothing
const FREE81=["audit","settings","bk","notif","ocrlog","xlinfo","dsum","lows","uiskin","cleanlog"];
const DEN81={at:0,t:0,ui:0};
["pointerdown","keydown"].forEach(ev=>document.addEventListener(ev,()=>{DEN81.ui=Date.now()},true));
const no81=k=>isVw()&&!FREE81.includes(k)&&String(k).indexOf("u_"+me.id+"_")!==0&&!wr81(mode);
function deny81(){const n=Date.now();DEN81.at=n;if(n-DEN81.ui<2500&&n-DEN81.t>2500){DEN81.t=n;toast(t("vwNo"))}}
{const _s=store.set;store.set=function(k){if(no81(k)){deny81();return Promise.resolve(false)}return _s.apply(this,arguments)}}
{const _r=rmw;rmw=function(key){if(no81(key)){deny81();return Promise.resolve(null)}return _r.apply(this,arguments)}}
{const _c=conflict;conflict=function(){if(isVw()&&Date.now()-DEN81.at<5000)return;return _c.apply(this,arguments)}}
// commands
function css81(){let s=$("#perm81css");if(!s){s=document.createElement("style");s.id="perm81css";document.head.appendChild(s)}
 const off=isVw()?Object.keys(KM77).filter(blk81):[];s.textContent=off.length?off.map(k=>`[data-act="${k}"]`).join(",")+"{display:none!important}":""}
Object.keys(KM77).forEach(k=>{const f=ACT[k];if(typeof f!=="function")return;ACT[k]=function(){if(blk81(k)){deny81();toast(t("vwNo"));return}return f.apply(this,arguments)}});
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-act]");if(b&&blk81(b.dataset.act)){e.preventDefault();e.stopImmediatePropagation();toast(t("vwNo"))}},true);
document.addEventListener("focusin",e=>{const el=e.target;if(el&&CARRY75.includes(el.id)&&isVw()&&!VW81.can(mode,"edit")){el.readOnly=true;el.title=t("vwNo")}},true);
["beforeinput","change","paste"].forEach(ev=>document.addEventListener(ev,e=>{const el=e.target;if(el&&CARRY75.includes(el.id)&&isVw()&&!VW81.can(mode,"edit")){e.preventDefault();e.stopImmediatePropagation();if(ev!=="change")toast(t("vwNo"))}},true));
{const _p=window.print;window.print=function(){if(isVw()&&!VW81.can(mode,"print")){toast(t("vwNo"));document.body.classList.remove("pa");return}return _p.apply(window,arguments)}}
try{const wv=window.chrome&&window.chrome.webview;if(wv&&typeof wv.postMessage==="function"){const _pm=wv.postMessage;
 wv.postMessage=function(s){if(typeof s==="string"&&s.indexOf("pdf|")===0&&isVw()&&!VW81.can(mode,"print")){toast(t("vwNo"));try{endDoc()}catch(x){}return}return _pm.apply(this,arguments)}}}catch(e){}
// pages
async function load81(){try{VW81.cur=VW81.norm(await dbGet("perms81",{}))}catch(e){}VW81.at=Date.now();return VW81.cur}
function apply81(nav){const want=PG81().filter(m=>VW81.can(m,"open"));RT.viewer.splice(0,RT.viewer.length,...(want.length?want:PG81()));css81();
 if(!me)return;if(nav&&isVw()&&!allowed(mode)){const m=RT.viewer[0];if(m)go(m)}else layout()}
{const _sm=setMode;setMode=function(m){if(isVw()&&m!=="rev"&&!RT.viewer.includes(m))return;if(m==="prm")VW81.mgr=null;return _sm.apply(this,arguments)}}
{const _go=go;go=function(m,cb){if(isVw()&&Date.now()-VW81.at>4000){VW81.at=Date.now();load81().then(()=>apply81(true)).catch(()=>{})}return _go.apply(this,arguments)}}
{const _s=startSession;startSession=async function(u){if(u&&u.role==="viewer")await load81();else VW81.cur=VW81.norm({});RT.viewer.splice(0,RT.viewer.length,...PG81());
 const r=await _s.apply(this,arguments);try{if(me&&me.role==="viewer")apply81(true);else css81()}catch(e){console.error(e)}return r}}
{const _rp=renderPage;renderPage=function(){const r=_rp.apply(this,arguments);try{css81()}catch(e){}return r}}
setInterval(()=>{if(!isVw())return;const s0=JSON.stringify(VW81.cur);load81().then(c=>{if(JSON.stringify(c)!==s0)apply81(true)}).catch(()=>{})},15000);
// Admin: the role in the new-user form
{const _ra=renderAdm;renderAdm=function(){const r=_ra.apply(this,arguments);const s=$("#nu_role");
 if(s&&!s.querySelector('option[value="viewer"]')){const o=document.createElement("option");o.value="viewer";o.textContent=t("rView");const mg=s.querySelector('option[value="manager"]');
  if(mg)mg.after(o);else s.appendChild(o)}return r}}
// the permissions page: Accountant / Manager (view only)
const PRM81={who:"acc"};
function sw81(){return`<div class="p81sw" role="tablist"><button data-act="p81acc" class="${PRM81.who==="acc"?"on":""}">${t("p81acc")}</button><button data-act="p81vw" class="${PRM81.who==="vw"?"on":""}">${t("p81vw")}</button></div>`}
function set81(c,m,k,on){if(k==="open"){if(on)delete c.pg[m];else c.pg[m]=0;return}const x=c.p[m]=c.p[m]||{};if(on===DEF81(k))delete x[k];else x[k]=on?1:0;if(!Object.keys(x).length)delete c.p[m]}
function render81(){const v=$("#pageView");if(!v)return;const c=VW81.mgr;
 const box=(m,k,lbl)=>{const on=VW81.can(m,k,c);return`<label class="p77c${on?"":" off"}" title="${esc(lbl)}: ${T7(on?"on":"off")}"><input type="checkbox" data-v81="${m}" data-k="${k}"${on?" checked":""}>${k!=="open"&&!COLS81.includes(k)?`<span>${esc(lbl)}</span>`:""}</label>`};
 const rows=PG81().map(m=>{const cs=cells81(m),all=keys81(m).every(k=>VW81.can(m,k,c)),op=c.pg[m]!==0;
  return`<tr class="${op?"":"p77shut"}"><th>${TD[m]?TD[m][0]:""} ${esc(TD[m]?t(TD[m][1]):m)}</th>${COLS81.map(k=>k==="open"||cs.includes(k)?`<td>${box(m,k,T7(k))}</td>`:`<td class="p77na">—</td>`).join("")}
  <td class="p77sp">${(SPW81[m]||[]).map(([k,l])=>box(m,k,T7(l))).join("")||`<span class="p77na">—</span>`}</td>
  <td><label class="p77c p77all${all?"":" off"}"><input type="checkbox" data-v81all="${m}"${all?" checked":""}></label></td></tr>`}).join("");
 v.innerHTML=`<div class="card" id="prm75"><h2>🔐 ${t("tPrm")}</h2>${sw81()}<p class="hint">${t("p81intro")}</p>
 <div class="af2" style="margin:6px 0 12px"><button data-act="p81open">${T7("openAll")}</button><button class="ghost" data-act="p81reset">${t("p81reset")}</button></div>
 <div class="p77w"><table class="p77"><thead><tr><th>${T7("page")}</th>${COLS81.map(k=>`<th>${T7(k)}</th>`).join("")}<th>${T7("sp")}</th><th>${T7("all")}</th></tr></thead><tbody>${rows}</tbody></table></div></div>`}
async function open81(){VW81.mgr=VW81.norm(await dbGet("perms81",{}));if(mode==="prm"&&PRM81.who==="vw")render81()}
{const _r=renderPrm75;renderPrm75=function(){if(PRM81.who==="vw"){if(!VW81.mgr){open81();return}return render81()}const r=_r.apply(this,arguments);
 const h=document.querySelector("#prm75 h2");if(h&&!document.querySelector("#prm75 .p81sw"))h.insertAdjacentHTML("afterend",sw81());return r}}
const lbl81=(m,k)=>(TD[m]?t(TD[m][1]):m)+" — "+(k==="*"?T7("all"):T7(SPW81[m]&&(SPW81[m].find(x=>x[0]===k)||[])[1]||k));
document.addEventListener("change",async e=>{const el=e.target;if(!el||!el.dataset||mode!=="prm"||!isMgr()||isVw())return;const m=el.dataset.v81||el.dataset.v81all;if(!m)return;
 e.stopImmediatePropagation();const on=el.checked,ks=el.dataset.v81all?keys81(m):[el.dataset.k];
 const nv=await rmw("perms81",{},cur=>{const c=VW81.norm(cur);ks.forEach(k=>set81(c,m,k,on));if(!PG81().some(x=>c.pg[x]!==0))return undefined;return c});
 const c=VW81.norm(nv);VW81.mgr=c;if(!on&&ks.includes("open")&&c.pg[m]!==0)toast(t("prmOne"));
 else{audit("view-only permissions",`${lbl81(m,el.dataset.v81all?"*":el.dataset.k)}: ${T7(on?"off":"on")} → ${T7(on?"on":"off")}`);toast(t("prmSaved"))}
 render81();const f=document.querySelector(el.dataset.v81all?`#prm75 [data-v81all="${m}"]`:`#prm75 [data-v81="${m}"][data-k="${el.dataset.k}"]`);if(f)f.focus()},true);
Object.assign(ACT,{p81acc:()=>{PRM81.who="acc";PERM75.mgr=null;renderPage()},p81vw:()=>{PRM81.who="vw";VW81.mgr=null;renderPage()},
 p81open:async()=>{if(!isMgr()||isVw())return;if(!(await askConfirm(t("p81openQ"))))return;
  const nv=await rmw("perms81",{},()=>{const p={};PG81().forEach(m=>{const y={};[...cells81(m),...sps81(m)].forEach(k=>{if(!DEF81(k))y[k]=1});if(Object.keys(y).length)p[m]=y});return{pg:{},p}});
  VW81.mgr=VW81.norm(nv);audit("view-only permissions","open everything");toast(t("prmSaved"));render81()},
 p81reset:async()=>{if(!isMgr()||isVw())return;if(!(await askConfirm(t("p81resetQ"))))return;await rmw("perms81",{},()=>({pg:{},p:{}}));VW81.mgr=VW81.norm({});
  audit("view-only permissions","reset");toast(t("prmSaved"));render81()}});
{const st=document.createElement("style");st.textContent=`.p81sw{display:inline-flex;gap:4px;padding:4px;margin:4px 0 10px;border:1px solid var(--bd);border-radius:12px;background:var(--card)}
.p81sw button{border:0;background:transparent;padding:7px 16px;border-radius:9px;font-weight:700;cursor:pointer;color:var(--mu)}
.p81sw button.on{background:var(--ac);color:#fff}@media print{.p81sw{display:none}}`;document.head.appendChild(st)}
/* ===== v82g (shop build 74; after v81g): permissions on every page — the «—» cells of the permissions tables become real switches:
   q / c: edit and delete of the cutting rows; c: special «التحويل والترحيل» (cut card → orders); inv: edit in the stock grid;
   ord: saving an opened (saved) order = edit; cl: pay (client account payments / discounts); frc: edit (untick a piece), delete
   (new ✕ on the received list) and print / PDF of the received list (no money there); rcv: add (wallet expenses + new «مديونية يدوية»
   card that posts a line to the client account); acr: edit; Excel on every page with a table (new «📊 Excel» button).
   Actions that already worked stay allowed for the Accountant; new ones (Excel, receiving delete / print) start closed;
   «مدير (عرض فقط)» keeps view + print + Excel only until the Manager opens more.
   Several factories: the factory row of both tables splits into one row per factory (main factory = old «fac» key, others «fac~<id>»;
   unset cells follow the main factory). The factory picker shows the user only the factories open to him. ===== */
Object.assign(L.ar,{x82B:"Excel",x82Ok:p=>`تم حفظ ملف Excel: ${p}`,x82Fail:"تعذّر حفظ ملف Excel.",x82None:"لا يوجد جدول في هذه الصفحة.",
 frcDel82:"إلغاء استلام القطعة",frcDelQ82:(no,s)=>`إلغاء استلام القطعة ${s} من الأمر ${no}؟`,
 rcvMan82:"➕ مديونية يدوية",rcvManCl82:"العميل",rcvManD82:"البيان",rcvManA82:"المبلغ",rcvManGo82:"إضافة إلى حساب العميل",
 rcvManBad82:"اختر العميل واكتب البيان والمبلغ.",rcvManOk82:"تمت إضافة المديونية إلى حساب العميل.",facMain82:"(الأساسي)"});
Object.assign(L.en,{x82B:"Excel",x82Ok:p=>`Excel file saved: ${p}`,x82Fail:"The Excel file could not be saved.",x82None:"This page has no table.",
 frcDel82:"Cancel the receipt of this piece",frcDelQ82:(no,s)=>`Cancel the receipt of piece ${s} of order ${no}?`,
 rcvMan82:"➕ Manual debt",rcvManCl82:"Client",rcvManD82:"Description",rcvManA82:"Amount",rcvManGo82:"Add to the client account",
 rcvManBad82:"Choose the client and enter the description and the amount.",rcvManOk82:"The debt was added to the client account.",facMain82:"(main)"});
L77.ar.post="✔ التحويل والترحيل";L77.en.post="✔ Convert and post";
Object.assign(CELLS77,{q:"money add edit del print excel",c:"money add edit del print excel",inv:"money add edit del print excel",
 dim:"add edit del print excel",ord:"money add edit del print excel",cl:"money add edit del pay print excel",frc:"add edit del print excel",
 fac:"money add edit del pay print excel",rcv:"money add edit del pay print excel",acr:"money add edit del print excel",acm:"money add edit del print excel"});
SP77.c=[["post","post"]];SPW81.c=[["post","post"]];CELLS81.aud="print excel";
// new for the Accountant = closed until the Manager opens it
const NEW82=new Set(["q","c","inv","dim","ord","cl","frc","fac","rcv","acr","acm"].map(m=>m+":excel").concat(["frc:del","frc:print"]));
const VWD82={}; // view-only defaults that differ from «عرض فقط» (none: an opened page also opens its saves, so nothing is opened by default)
Object.assign(KM77,{cutconv:"post",frctog:"edit",frcnext:"add",frcdel82:"del",frcpr82:"print",frcpdf82:"print",rcvman82:"add",pgxl:"excel"});
// ---- factories
const isFx82=m=>typeof m==="string"&&m.indexOf("fac~")===0;
const facs82=()=>(FAC71&&FAC71.list||[]).filter(f=>f&&!f.del);
const mainF82=()=>{const l=facs82();return l.find(f=>f.id==="f1")?"f1":(l[0]?l[0].id:"f1")};
const fkey82=fid=>!fid||fid===mainF82()?"fac":"fac~"+fid;
const fkeys82=()=>{const k=facs82().map(f=>fkey82(f.id));return k.length?k:["fac"]};
const curFk82=()=>{const c=FAC71.cur||mainF82();return c==="*"?"*":fkey82(c)};
function reg82(){facs82().forEach(f=>{const k=fkey82(f.id);if(k==="fac")return;CELLS77[k]=CELLS77.fac;SP77[k]=SP77.fac;SPW81[k]=SPW81.fac;
 TD[k]=["🏭","fx82_"+f.id];L.ar["fx82_"+f.id]=f.name;L.en["fx82_"+f.id]=f.name})}
{const _l=FAC71.load;FAC71.load=async function(){const r=await _l.apply(this,arguments);try{reg82()}catch(e){}return r}}
const val82=(c,m,k)=>{const x=c&&c.p&&c.p[m];return x&&(x[k]===0||x[k]===1)?x[k]:undefined};
// ---- Accountant (perms75)
{const _can=PERM77.can,_mon=PERM77.money,_cp=PERM77.cp;
 PERM77.can=function(m,k,c){
  if(m==="fac"&&c===undefined){if(k==="open")return fkeys82().some(x=>this.can(x,"open",PERM75.cur));const fk=curFk82();
   if(fk==="*")return fkeys82().every(x=>this.can(x,k,PERM75.cur));m=fk}
  const cc=c||PERM75.cur;
  if(isFx82(m)){if(k==="open"){const v=cc.pg&&cc.pg[m];return v===0?false:v===1?true:_can.call(this,"fac","open",cc)}
   if(k==="money")return this.money(m,cc);const v=val82(cc,m,k);if(v!==undefined)return v===1;return this.can("fac",k,cc)}
  if(k!=="open"&&k!=="money"&&NEW82.has(m+":"+k))return val82(cc,m,k)===1;
  return _can.call(this,m,k,c)};
 PERM77.money=function(m,c){
  if(m==="fac"&&!c&&me&&me.role==="accountant"){const fk=curFk82();if(fk==="*")return fkeys82().every(x=>this.money(x,PERM75.cur));m=fk}
  if(isFx82(m)){if(!c&&(!me||me.role!=="accountant"))return true;const cc=c||PERM75.cur,v=val82(cc,m,"money");if(v!==undefined)return v===1;return _mon.call(this,"fac",cc)}
  return _mon.call(this,m,c)};
 PERM77.cp=function(m){if(m!=="fac"||!me||me.role!=="accountant")return _cp.call(this,m);const fk=curFk82();
  if(fk==="fac")return _cp.call(this,m);const ks=fk==="*"?fkeys82():[fk];
  return ks.every(k=>{const v=k==="fac"?undefined:val82(PERM75.cur,k,"money");const mon=v!==undefined?v===1:_cp.call(this,"fac");return mon&&this.can(k,"facpr",PERM75.cur)})}}
{const _pg=PERM75.page;PERM75.page=function(k){if(k==="fac")return fkeys82().some(x=>PERM77.can(x,"open",this.cur));return _pg.call(this,k)}}
{const _n=PERM75.norm;PERM75.norm=function(o){const r=_n.call(this,o);o=o&&typeof o==="object"?o:{};const sp=o.p&&typeof o.p==="object"?o.p:{},sg=o.pg&&typeof o.pg==="object"?o.pg:{};
 r.p=r.p||{};r.pg=r.pg||{};
 Object.keys(sp).forEach(m=>{const x=sp[m];if(!x||typeof x!=="object")return;
  if(isFx82(m)){const y={};Object.keys(x).forEach(k=>{if(x[k]===0||x[k]===1)y[k]=x[k]});if(Object.keys(y).length)r.p[m]=y;return}
  Object.keys(x).forEach(k=>{if(x[k]===1&&NEW82.has(m+":"+k))(r.p[m]=r.p[m]||{})[k]=1})});
 Object.keys(sg).forEach(m=>{if(isFx82(m)&&(sg[m]===0||sg[m]===1))r.pg[m]=sg[m]});return r}}
PERM75.cur=PERM75.norm(PERM75.cur);
{const _s=set77;set77=function(c,m,k,on){
 if(isFx82(m)){if(k==="open"){c.pg[m]=on?1:0;return}c.p=c.p||{};(c.p[m]=c.p[m]||{})[k]=on?1:0;return}
 if(NEW82.has(m+":"+k)){c.p=c.p||{};const x=c.p[m]=c.p[m]||{};if(on)x[k]=1;else delete x[k];if(!Object.keys(x).length)delete c.p[m];return}
 return _s.apply(this,arguments)}}
ACT.p77open=async()=>{if(!isMgr())return;if(!(await askConfirm(T7("openAllQ"))))return;
 const nv=await rmw("perms75",{},()=>{const p={};PG75.forEach(m=>{const y={};if(cells77(m).includes("money"))y.money=1;cells77(m).forEach(k=>{if(NEW82.has(m+":"+k))y[k]=1});
  if(Object.keys(y).length)p[m]=y});return{pg:{},a:{},price:1,sal:1,p}});
 PERM75.mgr=PERM75.norm(nv);audit("accountant permissions","open everything");toast(t("prmSaved"));RS77.dirty=true;renderPrm75()};
// ---- Manager (view only) (perms81)
{const _vc=VW81.can,_vn=VW81.norm;
 VW81.can=function(m,k,c){
  if(m==="fac"&&c===undefined){if(k==="open")return fkeys82().some(x=>this.can(x,"open",this.cur));const fk=curFk82();
   if(fk==="*")return fkeys82().every(x=>this.can(x,k,this.cur));m=fk}
  const cc=c||this.cur;
  if(isFx82(m)){if(k==="open"){const v=cc.pg[m];return v===0?false:v===1?true:_vc.call(this,"fac","open",cc)}const v=val82(cc,m,k);if(v!==undefined)return v===1;return this.can("fac",k,cc)}
  const d=VWD82[m+":"+k];if(d!==undefined){const v=val82(cc,m,k);return v!==undefined?v===1:!!d}
  return _vc.call(this,m,k,c)};
 VW81.norm=function(o){const r=_vn.call(this,o);o=o&&typeof o==="object"?o:{};const sp=o.p&&typeof o.p==="object"?o.p:{},sg=o.pg&&typeof o.pg==="object"?o.pg:{};
  Object.keys(sp).forEach(m=>{const x=sp[m];if(!x||typeof x!=="object")return;
   Object.keys(x).forEach(k=>{if((x[k]===0||x[k]===1)&&(isFx82(m)||VWD82[m+":"+k]!==undefined))(r.p[m]=r.p[m]||{})[k]=x[k]})});
  Object.keys(sg).forEach(m=>{if(isFx82(m)&&(sg[m]===0||sg[m]===1))r.pg[m]=sg[m]});return r};
 VW81.cur=VW81.norm(VW81.cur)}
{const _s=set81;set81=function(c,m,k,on){
 if(isFx82(m)){if(k==="open"){c.pg[m]=on?1:0;return}(c.p[m]=c.p[m]||{})[k]=on?1:0;return}
 const d=VWD82[m+":"+k];if(d!==undefined){const x=c.p[m]=c.p[m]||{};if(on===!!d)delete x[k];else x[k]=on?1:0;if(!Object.keys(x).length)delete c.p[m];return}
 return _s.apply(this,arguments)}}
// ---- the tables: one row per factory
const PRM82={ld:0};
function fx82rows(){const tb=document.querySelector("#prm75 table.p77 tbody");if(!tb)return;const vw=!!tb.querySelector("[data-v81]");
 const A=vw?"data-v81":"data-p77",AA=vw?"data-v81all":"data-p77all";const base=tb.querySelector(`[${A}="fac"]`);if(!base)return;const tr=base.closest("tr");
 reg82();const fs=facs82();if(fs.length<2)return;const c=vw?(VW81.mgr||VW81.norm({})):(PERM75.mgr||PERM75.norm({}));
 const can=(key,k)=>vw?VW81.can(key,k,c):PERM77.can(key,k,c);
 const main=fs.find(f=>fkey82(f.id)==="fac"),th=tr.querySelector("th");if(main&&th)th.textContent=`🏭 ${main.name} ${t("facMain82")}`;
 let after=tr;fs.forEach(f=>{const key=fkey82(f.id);if(key==="fac")return;let row=tb.querySelector(`tr[data-fx82="${key}"]`);if(row){after=row;return}
  row=tr.cloneNode(true);row.dataset.fx82=key;row.querySelector("th").textContent=`🏭 ${f.name}${f.off?` (${t("fcsOff")})`:""}`;
  row.querySelectorAll(`[${A}]`).forEach(i=>{i.setAttribute(A,key);const on=can(key,i.dataset.k);i.checked=on;const lb=i.closest("label");if(lb)lb.classList.toggle("off",!on)});
  const al=row.querySelector(`[${AA}]`);if(al){al.setAttribute(AA,key);const all=(vw?keys81(key):keys77(key)).every(k=>can(key,k));al.checked=all;const lb=al.closest("label");if(lb)lb.classList.toggle("off",!all)}
  row.classList.toggle("p77shut",!can(key,"open"));after.after(row);after=row})}
{const _r=renderPrm75;renderPrm75=function(){if(!PRM82.ld&&!facs82().length){PRM82.ld=1;FAC71.load().then(()=>{if(mode==="prm")renderPrm75()}).catch(()=>{})}
 const r=_r.apply(this,arguments);try{fx82rows()}catch(e){console.error(e)}return r}}
{const _r=render81;render81=function(){const r=_r.apply(this,arguments);try{fx82rows()}catch(e){console.error(e)}return r}}
// ---- the factory picker: only the factories open to this user
const role82=()=>me?me.role:"";
const canC82=(m,k)=>{const r=role82();if(r==="accountant")return PERM77.can(m,k,PERM75.cur);if(r==="viewer")return VW81.can(m,k,VW81.cur);return true};
const can82=(m,k)=>{const r=role82();if(r==="accountant")return PERM77.can(m,k);if(r==="viewer")return VW81.can(m,k);return true};
const no82=()=>toast(t(role82()==="viewer"?"vwNo":"prmNo"));
const stop82=e=>{e.preventDefault();e.stopImmediatePropagation();no82()};
let fsel82b=false;
function fsel82(){if(mode!=="fac"||(role82()!=="accountant"&&role82()!=="viewer"))return;const s=$("#facSel");if(!s)return;
 const ok=fid=>canC82(fkey82(fid),"open"),fs=facs82(),allOk=fs.every(f=>ok(f.id));
 [...s.options].forEach(o=>{if(o.value==="*"?!allOk:!ok(o.value))o.remove()});
 const cur=FAC71.cur||mainF82();if((cur==="*"?!allOk:!ok(cur))&&!fsel82b){const f=fs.find(x=>ok(x.id));if(f){fsel82b=true;facScope71(f.id).then(()=>{fsel82b=false;if(mode==="fac")drawFac()}).catch(()=>{fsel82b=false})}}}
{const _d=drawFac;drawFac=function(){const r=_d.apply(this,arguments);try{fsel82()}catch(e){}return r}}
// ---- commands added to the tables (direct calls; clicks are caught by v77 / v81 through KM77)
const wrap82=k=>{const f=ACT[k];if(typeof f!=="function")return;ACT[k]=function(){if(blk77(k)||blk81(k)){no82();return}return f.apply(this,arguments)}};
// ---- cutting rows (quick cut / cut from stock): typing in a filled row = edit, in an empty row = add, ✕ = delete
const rowEl82=el=>el&&el.dataset&&el.dataset.l&&(mode==="q"||mode==="c")&&el.closest&&el.closest("#sheetRows,#panelRows");
const rowKind82=el=>{const r=(st[el.dataset.l]||[])[+el.dataset.i];return r&&(String(r.w)!==""||String(r.h)!=="")?"edit":"add"};
document.addEventListener("focusin",e=>{const el=e.target;
 if(rowEl82(el)){el.dataset.k82=rowKind82(el);const no=!can82(mode,el.dataset.k82);el.readOnly=no;if(no)el.title=t(role82()==="viewer"?"vwNo":"prmNo");return}
 if(el&&el.dataset&&el.dataset.g==="inv"&&mode==="inv"){const no=!can82("inv","edit");el.readOnly=no;if(no)el.title=t(role82()==="viewer"?"vwNo":"prmNo")}},true);
["beforeinput","paste"].forEach(ev=>document.addEventListener(ev,e=>{const el=e.target;
 if(rowEl82(el)&&!can82(mode,el.dataset.k82||rowKind82(el)))return stop82(e);
 if(el&&el.dataset&&el.dataset.g==="inv"&&mode==="inv"&&!can82("inv","edit"))return stop82(e)},true));
["input","change"].forEach(ev=>document.addEventListener(ev,e=>{const el=e.target;
 if(el&&el.dataset&&el.dataset.g==="inv"&&mode==="inv"&&!can82("inv","edit")){e.stopImmediatePropagation();try{renderInv()}catch(x){}}},true));
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-del]");if(b&&(mode==="q"||mode==="c")&&!can82(mode,"del"))stop82(e)},true);
// ---- orders: saving an opened order = edit
{const _o=ACT.osave;if(typeof _o==="function")ACT.osave=function(){if(mode==="ord"&&ordF&&ordF.id&&!can82("ord","edit")){no82();return}return _o.apply(this,arguments)}}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest('[data-act="osave"]');if(b&&mode==="ord"&&ordF&&ordF.id&&!can82("ord","edit"))stop82(e)},true);
{const _f=renderOrdForm;renderOrdForm=function(){const r=_f.apply(this,arguments);try{if(ordF&&ordF.id&&!can82("ord","edit"))document.querySelectorAll('#pageView [data-act="osave"]').forEach(b=>b.style.display="none")}catch(e){}return r}}
// ---- factory receiving: delete a received piece, print / PDF of the received list
function frcList82(){const day=frcDate||lymd();return recvLog().filter(x=>x.ts&&lymd(x.ts)===day).sort((a,b)=>String(b.ts).localeCompare(String(a.ts)))}
function frc82(){if(mode!=="frc"||frcSub==="rem"||frcCur)return;const v=$("#pageView");const tb=v&&[...v.querySelectorAll("table.grid")].pop();if(!tb||tb.dataset.x82)return;tb.dataset.x82="1";
 const list=frcList82(),hr=tb.tHead&&tb.tHead.rows[0];if(hr)hr.insertAdjacentHTML("beforeend",`<th class="no-print"></th>`);
 const rows=tb.tBodies[0]?[...tb.tBodies[0].rows]:[];if(rows.length===list.length)rows.forEach((r,i)=>{const x=list[i];
  r.insertAdjacentHTML("beforeend",`<td class="no-print x1"><button class="x" data-act="frcdel82" data-id="${esc(x.o.id)}" data-s="${x.seq}" title="${esc(t("frcDel82"))}" aria-label="${esc(t("frcDel82"))}">✕</button></td>`)});
 else rows.forEach(r=>{if(r.cells.length===1)r.cells[0].colSpan=(r.cells[0].colSpan||1)+1;else r.insertAdjacentHTML("beforeend",`<td class="no-print"></td>`)});
 const bar=tb.closest(".card")&&tb.closest(".card").querySelector(".tb");
 if(bar&&list.length)bar.insertAdjacentHTML("beforeend",`<button class="ghost" data-act="frcpdf82">📄 ${t("pdf")}</button><button class="ghost" data-act="frcpr82">🖨 ${t("print")}</button>`)}
{const _d=drawFrc;drawFrc=function(){const r=_d.apply(this,arguments);try{frc82()}catch(e){console.error(e)}return r}}
async function frcDel82(oid,seq){const o=sord.find(x=>x.id===oid);if(!o||!seq)return;if(!(await askConfirm(t("frcDelQ82")(D(o.no),D(seq)))))return;
 const r=await rmw("frecv",{},x=>{const e=x[oid];if(!e)return undefined;let hit=false;
  if((e.cur||[]).includes(seq)){e.cur=e.cur.filter(s=>s!==seq);if(e.curTs)delete e.curTs[seq];if(e.curBy)delete e.curBy[seq];hit=true}
  (e.batches||[]).forEach(b=>{if((b.pieces||[]).includes(seq)){b.pieces=b.pieces.filter(s=>s!==seq);hit=true}});
  e.batches=(e.batches||[]).filter(b=>(b.pieces||[]).length);return hit?x:undefined});
 if(r){frecv=r;audit("recv remove",`${o.no} / ${o.client}: ${t("piece")} ${seq}`);toast(t("saved"))}drawFrc()}
{const _d=docOf;docOf=function(kind){if(kind!=="frc82")return _d.apply(this,arguments);const list=frcList82();
 const H=[t("atT"),t("ordNo"),t("oClient"),t("piece"),t("dimsT"),t("type"),t("byT")];
 const R=list.map(x=>[x.ts?esc(new Date(x.ts).toTimeString().slice(0,5)):"",esc(D(x.o.no)),esc(x.o.client||""),D(x.seq),x.pc?`${D(x.pc.l)} × ${D(x.pc.w)}`:"",esc(x.pc&&x.pc.type||""),esc(x.by||"")]);
 return{title:`${t("frcGotT")} — ${frcDate||lymd()}`,cols:H.length,html:ptable(H,R,"")}}}
// ---- receivables: manual debt (posted to the client account like «حركة مالية خارجية»)
function rcv82(){if(mode!=="rcv"||rcvSub!=="bal")return;const v=$("#pageView");if(!v||v.querySelector("#rcv82")||!v.querySelector(".subtabs"))return;
 const opts=(clients||[]).slice().sort((a,b)=>String(a.name).localeCompare(String(b.name),"ar")).map(c=>`<option value="${esc(c.id)}">${esc(c.name)}</option>`).join("");
 v.insertAdjacentHTML("beforeend",`<div class="card no-print" id="rcv82"><h2>${t("rcvMan82")}</h2><div class="af2">
 <label class="lbl">${t("rcvManCl82")}<select id="r82c"><option value=""></option>${opts}</select></label>
 <label class="lbl">${t("rcvManD82")}<input type="text" id="r82d"></label><label class="lbl">${t("rcvManA82")}<input type="text" inputmode="decimal" id="r82a"></label>
 <button data-act="rcvman82">${t("rcvManGo82")}</button></div></div>`)}
{const _r=renderRcv;renderRcv=async function(){const r=await _r.apply(this,arguments);try{rcv82()}catch(e){console.error(e)}return r}}
async function rcvMan82(){const cid=($("#r82c")||{}).value,desc=(($("#r82d")||{}).value||"").trim(),a=n0(($("#r82a")||{}).value);
 if(!cid||!desc||!a){toast(t("rcvManBad82"));return}const c=clients.find(x=>x.id===cid),line={kind:"ext",date:ymd(),desc,amt:a,ref:"x"+uidn()};
 if(await postClientLine(cid,line)){audit("manual debt",`${c?c.name:cid}: ${desc} = ${fmt(a)}`);toast(t("rcvManOk82"));renderRcv()}}
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target&&(e.target.id==="r82a"||e.target.id==="r82d")&&mode==="rcv"){e.preventDefault();ACT.rcvman82()}},true);
// ---- Excel on every page with a table
const root82=()=>["#invView","#pageView"].map(q=>$(q)).find(v=>v&&v.offsetParent!==null)||$("#pageView");
const XLP82=["q","c","inv","dim","ord","cl","frc","fac","rcv","acr","acm","rep","aud"];
const num82=s=>{const raw=String(s==null?"":s).trim(),x=raw.replace(/[٠-٩]/g,d=>String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).replace(/,/g,"");return/^-?\d+(\.\d+)?$/.test(x)?+x:raw};
async function pgXl82(){if(!me)return;const name=TD[mode]?t(TD[mode][1]):mode;const sheets=[];
 if(mode==="q"||mode==="c"){const H=[B(t("len")),B(t("wid")),B(t("qty"))],rr=l=>(st[l]||[]).filter(r=>String(r.w)!==""||String(r.h)!=="").map(r=>[num82(r.w),num82(r.h),num82(r.q)]);
  sheets.push({name:t("sheets")||"1",rows:[H,...rr("sheets")]},{name:t("panels")||"2",rows:[H,...rr("panels")]})}
 else{const root=root82();if(root)root.querySelectorAll("table").forEach((tb,i)=>{if(!tb.offsetParent||tb.closest(".no-print,#prm75"))return;const rows=[];
  [...tb.rows].forEach(r=>{const cs=[...r.cells].filter(c=>!c.classList.contains("no-print"));if(!cs.length)return;
   rows.push(cs.map(c=>{const inp=c.querySelector("input:not([type=checkbox]),select,textarea");const s=inp?(inp.type==="password"?"••••":inp.value):(c.innerText||"").trim();return c.tagName==="TH"?B(s):num82(s)}))});
  if(rows.length){const card=tb.closest(".card"),h=card&&card.querySelector("h2,h3");sheets.push({name:(h&&h.textContent.trim())||name+" "+(i+1),rows})}})}
 if(!sheets.some(s=>s.rows.length>1)){toast(t("x82None"));return}
 const file=`${name} ${lymd()}.xlsx`.replace(/[\\\/:*?"<>|]/g," "),blob=xlsxBlob(sheets);
 if(HOST){const r=await xlSave(blob,"bk",core.backupDir||"","Excel",file);if(r&&r.ok){toast(t("x82Ok")(r.path||file));audit("excel export",`${name}: ${file}`)}else toast(t("x82Fail"));return}
 const a=document.createElement("a");a.href=URL.createObjectURL(blob instanceof Blob?blob:new Blob([blob]));a.download=file;document.body.appendChild(a);a.click();a.remove()}
function xlBtn82(){if(!me)return;const ap=document.querySelector('[data-act="addpanel"]');
 if(ap&&!ap.parentElement.querySelector('[data-act="pgxl"]'))ap.insertAdjacentHTML("afterend",`<button class="link" data-act="pgxl" style="margin-top:8px">📊 ${t("x82B")}</button>`);
 if(!XLP82.includes(mode)||mode==="q"||mode==="c")return;const v=root82();if(!v||v.querySelector(".x82bar")||!v.querySelector("table"))return;
 const html=`<div class="x82bar no-print"><button class="ghost sm2" data-act="pgxl">📊 ${t("x82B")}</button></div>`,tabs=v.querySelector(":scope > .subtabs");
 if(tabs)tabs.insertAdjacentHTML("afterend",html);else v.insertAdjacentHTML("afterbegin",html)}
{let q82=false;const mo=new MutationObserver(()=>{if(q82)return;q82=true;queueMicrotask(()=>{q82=false;try{xlBtn82()}catch(e){}})});["#pageView","#invView"].forEach(q=>{const v=$(q);if(v)mo.observe(v,{childList:true,subtree:true})})}
{const _sm=setMode;setMode=function(){const r=_sm.apply(this,arguments);try{xlBtn82()}catch(e){}return r}}
Object.assign(ACT,{pgxl:()=>pgXl82(),frcdel82:d=>frcDel82(d.id,+d.s),frcpr82:()=>printNow("frc82"),frcpdf82:()=>exportPDF("frc82"),rcvman82:()=>rcvMan82()});
["cutconv","frctog","frcnext","frcdel82","frcpr82","frcpdf82","rcvman82","pgxl"].forEach(wrap82);
{const _s=startSession;startSession=async function(){const r=await _s.apply(this,arguments);try{xlBtn82();if(me&&me.role!=="admin"&&me.role!=="manager")FAC71.load().catch(()=>{})}catch(e){}return r}}
{const st=document.createElement("style");st.textContent=`.x82bar{display:flex;justify-content:flex-end;margin:0 0 8px}@media print{.x82bar{display:none}}`;document.head.appendChild(st)}
/* ===== v83c (all copies, after v82g / v82a): confirm before closing the program. The host (Host.cs OnClosing) calls
   window.askClose83() when the user presses ✕ (not on Windows shutdown / restart / update); the app's own box asks, focus on
   «رجوع» so Enter / Esc never close; the answer goes back as "close-yes" / "close-no". ===== */
Object.assign(L.ar,{closeQ83:"هل تريد إغلاق البرنامج؟",closeY83:"إغلاق",closeN83:"رجوع"});
Object.assign(L.en,{closeQ83:"Close the program?",closeY83:"Close",closeN83:"Back"});
let cq83=false;
function post83(m){try{window.chrome.webview.postMessage(m)}catch(e){}}
window.askClose83=function(){
 if(cq83){try{$("#dno").focus()}catch(e){}return}
 cq83=true;
 if(!$("#dlg").hidden)dlgDone(false);
 askConfirm(t("closeQ83"),t("closeY83")).then(v=>{cq83=false;$("#dno").textContent=t("cancel");post83(v?"close-yes":"close-no")});
 $("#dno").textContent=t("closeN83");$("#dno").focus();
};
/* ===== v84g (all copies, after v83c): accessories — the same item (description + brand + color) with the same price is one row: adding it again raises its quantity.
   A different price stays a row of its own. Equal rows entered before are joined when the Manager opens the accessories store. ===== */
Object.assign(L.ar,{ac86:(d,q)=>`الصنف «${d}» موجود: أُضيفت الكمية، والرصيد الآن ${q}.`});Object.assign(L.en,{ac86:(d,q)=>`«${d}» is already in the store: quantity added, now ${q}.`});
const key86=a=>[a.desc,a.brand,a.color].map(x=>norm(String(x||"")).replace(/\s+/g," ").trim()).join("|");
const same86=(a,b)=>a===undefined||a===null||a===""||b===undefined||b===null||b===""||n0(a)===n0(b);
{const _a=accAdd;accAdd=function(){const g=f=>$("#ad_"+f)?$("#ad_"+f).value:"",n={desc:g("desc").trim(),brand:g("brand").trim(),color:g("color").trim()},qty=Math.floor(n0(g("qty")));if(!n.desc||qty<1)return _a.apply(this,arguments);
 const p=canPrice()&&n0(g("price"))>0?n0(g("price")):undefined,k=key86(n),x=acc.find(a=>key86(a)===k&&same86(prices.acc[a.id],p));if(!x)return _a.apply(this,arguments);
 x.qty=n0(x.qty)+qty;x.uby=me.username;x.uts=new Date().toISOString();if(p!==undefined&&prices.acc[x.id]===undefined){prices.acc[x.id]=p;savePrices()}
 saveAcc();audit("acc add",`${x.desc} x${qty}`);toast(t("ac86")(x.desc,D(x.qty)));renderAcc();$("#ad_desc").focus()}}
let bz86=false;
async function join86(){if(bz86||!me||!isMgr()||me.role==="viewer"||!canPrice())return;bz86=true;try{const L0=(await dbGet("acc",[])).filter(a=>a&&a.id),P=(await dbGet("prices",{})).acc||{},S=await dbGet("accsell",{})||{},M={},G=new Map();
  L0.forEach(a=>{const k=key86(a),g=G.get(k)||[];G.set(k,g);const h=g.find(x=>same86(x.p,P[a.id])&&same86(x.s,S[a.id]));if(h){M[a.id]=h.id;if(h.p===undefined)h.p=P[a.id];if(h.s===undefined)h.s=S[a.id]}else g.push({id:a.id,p:P[a.id],s:S[a.id]})});
  const ids=Object.keys(M);if(!ids.length)return;
  const mv=o=>{ids.forEach(i=>{if(o[i]!==undefined){if(o[M[i]]===undefined)o[M[i]]=o[i];delete o[i]}});return o};
  const r=await rmw("acc",[],l=>{l=(l||[]).filter(a=>a&&a.id);ids.forEach(i=>{const a=l.find(x=>x.id===i),b=l.find(x=>x.id===M[i]);if(a&&b){b.qty=n0(b.qty)+n0(a.qty);l=l.filter(x=>x!==a)}});return l});if(!r)return;acc=r;
  const q=await rmw("prices",{},o=>{o=o||{};o.acc=mv(o.acc||{});return o});if(q)prices={acc:q.acc||{},inv:q.inv||{}};if(ids.some(i=>S[i]!==undefined))await rmw("accsell",{},o=>mv(o||{}));
  const g=await rmw("acclog",[],l=>(l||[]).map(x=>x&&M[x.item]?Object.assign({},x,{item:M[x.item]}):x));if(g)accLog=g;
  audit("acc join",`${ids.length}`);if(mode==="acm"&&!(document.activeElement&&document.activeElement.value&&document.activeElement.closest("#pageView")))renderAcc()}catch(e){console.error(e)}finally{bz86=false}}
{const _s=setMode;setMode=function(m){const r=_s.apply(this,arguments);if(mode==="acm")setTimeout(join86,0);return r}}
/* ===== v97g (glass copies): two fixes found by the big random test. (1) the labels page measured label after label and froze with many labels: every
   different label is measured once, all in the same pass. (2) a write is checked against the revision of the read it was made from (before: of the last read of the
   same file), and two saves of one client run one after the other, so two saves at the same moment never lose one. ===== */
fit79=function(){const L2=lbl&&lbl.list;if(!L2)return;const G=new Map();document.querySelectorAll("#pageView .labs .lab").forEach((L,i)=>{const x=L2[i],b=L.querySelector(".lbx"),tb=L.querySelector(".ltb");if(!x||!b||!tb)return;
  const k=b.className+"|"+tb.textContent.replace(/[0-9٠-٩]/g,"0")+"|"+(x.code?String(x.code).length:"");let g=G.get(k);if(!g)G.set(k,g={b,tb,z:1,all:[]});g.all.push([x,tb]);if(tb.style.zoom)tb.style.zoom=""});
 let A=[...G.values()];while(A.length){A=A.filter(g=>g.z>.5&&g.b.scrollHeight>g.b.clientHeight+1);A.forEach(g=>{g.z=+(g.z-.05).toFixed(2);g.tb.style.zoom=g.z})}
 G.forEach(g=>g.all.forEach(([x,tb])=>{x._z79=g.z<1?g.z:0;if(g.z<1&&tb!==g.tb)tb.style.zoom=g.z}))};
{const s=document.createElement("style");s.textContent=`@media screen{#pageView .labs .labw{content-visibility:auto;contain-intrinsic-size:auto 380px}}`;document.head.appendChild(s)}
if(HOST){const fresh={},sets={},mc=new MessageChannel(),old=[];mc.port1.onmessage=()=>{const o=old.shift();if(o&&fresh[o[0]]===o[1])delete fresh[o[0]]};
 store.get=async function(k){try{if(wq[k])await wq[k];const n=sets[k]||0,r=await fetch(k,{cache:"no-store"}),rv=r.headers.get("X-Rev")||"0",tx=r.ok?await r.text():"";
  if((sets[k]||0)===n)revs[k]=rv;const f=fresh[k]={rv};old.push([k,f]);mc.port2.postMessage(0);return tx}catch(e){return""}};
 const _s=store.set;store.set=function(k){const f=fresh[k];sets[k]=(sets[k]||0)+1;if(!f)return _s.apply(this,arguments);delete fresh[k];let pv;wq[k]=(wq[k]||Promise.resolve()).then(()=>{pv=revs[k];revs[k]=f.rv});
  return _s.apply(this,arguments).then(ok=>{if(!ok&&revs[k]===f.rv&&pv!==undefined)revs[k]=pv;return ok})}}
{const _c=saveClientFile,q={};saveClientFile=function(cid){const a=arguments,p=(q[cid]||Promise.resolve()).then(()=>_c.apply(this,a));q[cid]=p.catch(()=>{});return p}}
/* ===== v98g (all copies): cutting pages.
   (1) «ملصقات القطع» opens at once: before, the press saved the layout, took the sheets from stock and waited for a plan number from the shared folder
   (up to 8 s, nothing seen), and a press while a calculation was running was lost. Now the labels are a preview; nothing is saved by opening them.
   (2) Printing the labels (printer / system dialog / PDF) confirms the job first: order saved if it has a new number, layout saved, sheets taken from
   stock, usable pieces returned, plan number given, barcodes added — once; a second print is only a print.
   (3) «غير صالحة» instead of «قصاصة», and ONE limit (length × width) decides «صالحة» and what returns to stock: core.retMin = short side, core.retLong = long side. ===== */
const L98={ar:{calc:"جارٍ حساب التقطيع، وستُفتح الملصقات فور انتهائه.",pv:"هذه معاينة. عند الطباعة أو حفظ PDF يُؤكَّد التقطيع ويُحفظ، وتُضاف أكواد الباركود.",pvC:"هذه معاينة. عند الطباعة أو حفظ PDF يُؤكَّد التقطيع: تُخصم الألواح من المخزن، وتعود إليه القطع الصالحة، وتُضاف أكواد الباركود.",
  ok:"تم تأكيد التقطيع. جارٍ طباعة الملصقات.",old:"تغيّر التقطيع. افتح الملصقات من جديد.",noNo:"تعذّر الحصول على رقم للتقطيع. أعد المحاولة.",kind:n=>`الأمر ${n} غير محفوظ. ما نوعه؟`,only:"طباعة دون حفظ أمر",fac:"اختر المصنع",
  cl:n=>`الأمر ${n} بدون اسم عميل.`,fill:"كتابة اسم العميل",min:"أقل مقاس صالح (سم)",minH:"القطعة الأصغر من هذا المقاس «غير صالحة» ولا تعود إلى المخزن.",minOk:(l,w)=>`أقل مقاس صالح الآن: ${l} × ${w} سم.`,minBad:"اكتب مقاسًا أكبر من صفر.",by:"×",len:"الطول",wid:"العرض"},
 en:{calc:"Calculating. The labels open as soon as it ends.",pv:"This is a preview. Printing or saving the PDF confirms and saves the cut and adds the barcodes.",pvC:"This is a preview. Printing or saving the PDF confirms the cut: the sheets are taken from stock, usable pieces go back to it and the barcodes are added.",
  ok:"Cut confirmed. Printing the labels.",old:"The cut has changed. Open the labels again.",noNo:"No plan number could be taken. Try again.",kind:n=>`Order ${n} is not saved. What kind is it?`,only:"Print without saving an order",fac:"Choose the factory",
  cl:n=>`Order ${n} has no client name.`,fill:"Type the client name",min:"Smallest usable size (cm)",minH:"A piece smaller than this is not usable and does not return to stock.",minOk:(l,w)=>`Smallest usable size is now ${l} × ${w} cm.`,minBad:"Type a size above zero.",by:"×",len:"Length",wid:"Width"}};
const T98=k=>{const d=L98[lang]||L98.ar;return d[k]!==undefined?d[k]:L98.ar[k]};
Object.assign(L.ar,{remScrap:"غير صالحة",off:"القطع المتبقية",retMin:"أقل عرض صالح للقطعة المتبقية (سم)"});Object.assign(L.en,{remScrap:"Not usable",retMin:"Smallest usable width of a remaining piece (cm)"});
core.retLong=0;
function lim98(){const s=Math.max(.1,n0(core.retMin)||60);return[Math.max(s,n0(core.retLong)),s]}
function okRem98(x){const[l,s]=lim98();return Math.min(x.w,x.h)>=s*10-1e-6&&Math.max(x.w,x.h)>=l*10-1e-6}
const G98={busy:false,tok:0,K:null,kind:"",p:null};
const wait98=ms=>new Promise(r=>setTimeout(r,ms)),at98=(m,f)=>{const k=mode;mode=m;try{return f()}finally{mode=k}};
const blk98=(m,k)=>at98(m,()=>[typeof blk75==="function"&&blk75,typeof blk77==="function"&&blk77,typeof blk81==="function"&&blk81].some(f=>f&&f(k)));
const no98=()=>String(ordNo||"").trim(),cut98=()=>mode==="q"||mode==="c";
// the part of the input that changes the cut (not the notes, floor, order data of a row)
const key98=s=>{try{const a=JSON.parse(s),z=x=>(x||[]).map(o=>[String(o.w),String(o.h),String(o.q)]);return JSON.stringify([z(a[0]),z(a[1]),a.slice(2)])}catch(e){return""}};
const ent98=r=>hist.find(e=>e.res===r);
const done98=(r,m)=>{const e=ent98(r);return!!(r&&e&&r.oid&&(m!=="c"||e.ded||!r.types||!r.types.length||!r.snap))};
// one plan number per layout even when the shared folder is slow (two requests could give two numbers)
{const _n=nextOrder;let p=null,pr=null;nextOrder=function(){const r=st.res;if(p&&pr===r)return p;pr=r;const q=p=_n().finally(()=>{if(p===q)p=null});return q}}
{const _o=optimize;optimize=function(k){G98.kind=k==="auto"?"auto":"go";return _o.apply(this,arguments)}}
// going back to the page calculates again by itself: a confirmed layout stays the same one (number, order, stock)
{const _r=renderOut;renderOut=function(){try{const r=st.res,K=G98.K;if(r&&cut98()){
   if(!r.oid&&r.snap&&K&&G98.kind==="auto"&&K.m===mode&&K.r!==r&&hist.includes(K.e)&&K.e.res===K.r&&K.k===key98(r.snap)){st.res=K.r;jobEntry=K.e}
   else if(r.oid&&r.snap&&!(K&&K.r===r)){const e=ent98(r);if(e)G98.K={m:mode,k:key98(r.snap),r,e}}}}catch(e){console.error(e)}
  const x=_r.apply(this,arguments);try{min98()}catch(e){console.error(e)}return x}}
/* ---- (3) the limit, next to the pieces it decides ---- */
function min98(){if(!cut98()||!st.res)return;const h=document.querySelector("#out .remc h2");if(!h||$("#mn98"))return;const[l,s]=lim98(),ed=isMgr()&&me.role!=="viewer";
 h.insertAdjacentHTML("afterend",`<div id="mn98" class="mn98 no-print"><b>${esc(T98("min"))}</b>${ed?`<input id="mnL98" type="text" inputmode="decimal" class="ltr" value="${l}" aria-label="${esc(T98("len"))}"><span>×</span><input id="mnW98" type="text" inputmode="decimal" class="ltr" value="${s}" aria-label="${esc(T98("wid"))}">`:`<span class="ltr">${D(l)} × ${D(s)}</span>`}<small>${esc(T98("minH"))}</small></div>`)}
async function setMin98(a,b){const l=Math.max(a,b),s=Math.min(a,b);if(!(s>0)){toast(T98("minBad"));return false}core.retMin=s;core.retLong=l;const r=await rmw("core",{},c=>Object.assign({},core,c||{},{retMin:s,retLong:l}));audit("usable size",`${l} × ${s}`);
 const x=st.res;if(x&&x.sol&&!(stMode==="c"&&done98(x,"c"))){x.sol.sheets.forEach(q=>(q.rem||[]).forEach(p=>{p.re=okRem98(p)}));if(ent98(x))saveHistSoon()}toast(T98("minOk")(D(l),D(s)));return!!r}
document.addEventListener("change",async e=>{const id=e.target&&e.target.id;if(id!=="mnL98"&&id!=="mnW98")return;e.stopImmediatePropagation();const a=n0($("#mnL98").value),b=n0($("#mnW98").value);if(!(a>0&&b>0)){e.target.classList.add("bad");toast(T98("minBad"));return}
 await setMin98(a,b);const y=scrollY,f=document.activeElement&&document.activeElement.id;if(cut98()){renderOut();scrollTo(0,y);const n=f&&/^mn[LW]98$/.test(f)&&$("#"+f);if(n){n.focus({preventScroll:true});n.select()}}},true);
document.addEventListener("keydown",e=>{const id=e.target&&e.target.id;if(e.key!=="Enter"||(id!=="mnL98"&&id!=="mnW98"))return;e.preventDefault();e.stopImmediatePropagation();if(id==="mnL98"){const n=$("#mnW98");n.focus();n.select()}else e.target.blur()},true);
/* ---- (1) open at once ---- */
const back98=()=>{lbl=null;setMode(stMode)};
ACT.lblopen=async function(){if(!cut98())return;const m=mode,k=++G98.tok,busy=()=>$("#go").disabled,stale=()=>{const r=st.res;return!r||(r.snap&&key98(r.snap)!==key98(mkSnap()))};
 if(!busy()&&stale())optimize("auto");
 if(busy()){toast(T98("calc"));for(let i=0;i<1500&&busy();i++)await wait98(40);if(mode!==m||k!==G98.tok)return}
 const r=st.res;if(r&&no98()&&r.on!==no98()){r.on=no98();const e=ent98(r);if(e){e.on=r.on;saveHistSoon()}}
 const s=r&&cutLabels();if(!s||!s.list.length){toast(t("lblNone"));return}
 openLabels(done98(r,m)?s:Object.assign(s,{p98:"cut",r98:r}))};
// the page redraws itself when a calculation ends: a press whose button was replaced meanwhile still counts
document.addEventListener("pointerdown",e=>{const b=e.target.closest&&e.target.closest('[data-act="lblopen"],[data-act="allbl"]');G98.p=b?{b,a:b.dataset.act,x:e.clientX,y:e.clientY}:null},true);
document.addEventListener("pointerup",e=>{const p=G98.p;G98.p=null;if(!p||p.b.isConnected||Math.hypot(e.clientX-p.x,e.clientY-p.y)>12||!ACT[p.a]||blk98(mode,p.a))return;setTimeout(()=>{if(mode!=="lbl")ACT[p.a]({})},0)},true);
{const _r=renderLbl;renderLbl=function(){const x=_r.apply(this,arguments);try{const h=lbl&&lbl.p98&&document.querySelector("#pageView .card .hh");if(h&&!$("#pv98"))h.insertAdjacentHTML("afterend",`<p id="pv98" class="alert green2">${esc(T98(lbl.p98==="cut"&&stMode==="q"?"pv":lbl.p98==="cut"?"pvC":"pvA"))}</p>`)}catch(e){console.error(e)}return x}}
/* ---- (2) printing confirms ---- */
// saves the order(s) of the job when the number typed on the page is a new one; true = go on, false = stop
async function conv98(r,m){if(blk98(m,"cutconv"))return true;const no=no98();if(r.sec71&&String(r.sec71.no)===no)return true;await loadSord();await FAC71.load();
 const S=cutSt71(r),has=n=>!!ordDup({id:"",no:n,client:"",cat:"",date:ymd()}),R=cutRows71().filter(x=>!S.off[x.i]),uv=x=>x.p.uv&&x.p.uv.on,skip={};let main=R.filter(x=>!uv(x));const vars=R.filter(uv);
 vars.forEach(x=>{const n=String(x.p.uv.no||"").trim();if(n&&has(n))skip[x.i]=1});if(!no||has(no)){main.forEach(x=>skip[x.i]=1);main=[]}
 const V=vars.filter(x=>!skip[x.i]);if(!main.length&&!V.length)return true;
 if(V.some(x=>{const v=x.p.uv;return!String(v.no||"").trim()||!String(v.client||"").trim()||!(v.kind==="raw"||(v.kind==="sec"&&v.fid))})){back98();await wait98(0);if(st.res)await cutConv71();return false}
 if(main.length){if(!String(jobName||"").trim()){const k=await choose(T98("cl")(no),[T98("fill"),T98("only")]);if(k===0){back98();const j=$("#jobName");if(j)j.focus()}if(k!==1)return false;main.forEach(x=>skip[x.i]=1);main=[]}}
 if(main.length){if(S.kind!=="sec"&&S.kind!=="raw"){const k=await choose(T98("kind")(no),[t("c71Agra"),t("okRaw"),T98("only")]);if(k<0)return false;if(k===2){main.forEach(x=>skip[x.i]=1);main=[]}else{S.kind=k?"raw":"sec";if(k)S.fid=""}}
  if(main.length&&S.kind==="sec"){const f=FAC71.byId(S.fid||"-");if(!S.fid||!f||f.off){const A=FAC71.glass();if(!A.length){toast(t("okNeedFid"));return false}let k=0;if(A.length>1){k=await choose(T98("fac"),A.map(x=>x.name));if(k<0)return false}S.fid=A[k].id}}}
 if(!main.length&&!V.length)return true;if(st.res!==r||mode!=="lbl")return false;
 const off=S.off;S.off=Object.assign({},off,skip);try{await cutConv71()}finally{S.off=off}if(!r.sec71){if(mode==="lbl")back98();return false}return true}
const CF98={async cut(){const r=lbl.r98,m=stMode;if(st.res!==r){toast(T98("old"));return false}
 if(typeof need94==="function"&&(!no98()||!String(jobName||"").trim())){back98();need94();return false}
 if(m==="c"&&blk98(m,"cutsave")){toast(t("prmNo"));return false}
 if(!(await conv98(r,m)))return false;if(st.res!==r||mode!=="lbl")return false;
 if(!done98(r,m)){if(m==="c"){if(!ent98(r)||!ent98(r).ded)at98(m,()=>{jobEntry=null;saveLayout();syncEntry()})}else if(!ent98(r))at98(m,()=>addHist())}
 for(let i=0;i<300&&!(r.oid&&(!ent98(r)||ent98(r).oid));i++)await wait98(50);if(!r.oid){toast(T98("noNo"));return false}
 const e=ent98(r);if(e&&r.snap)G98.K={m,k:key98(r.snap),r,e};if(mode!=="lbl")return false;lbl=cutLabels();await regPlan(lbl);renderLbl();audit("labels confirm",`${r.oid} ${r.on||no98()} ${lbl.title||""}`);toast(T98("ok"));return true}};
async function ok98(){if(!lbl)return false;if(!lbl.p98)return true;if(G98.busy)return false;G98.busy=true;const B=[...document.querySelectorAll('[data-act="lblprint"],[data-act="lblpdf"],[data-act="lblsys"]')];B.forEach(b=>b.disabled=true);
 try{return await CF98[lbl.p98]()}catch(e){console.error(e);toast(t("saveFail"));return false}finally{G98.busy=false;B.forEach(b=>b.disabled=false)}}
{const _p=lblPrint;lblPrint=async function(){if(await ok98())return _p.apply(this,arguments)}}
{const _p=lblPdf;lblPdf=async function(){if(await ok98())return _p.apply(this,arguments)}}
{const s=document.createElement("style");s.textContent=`.opt:has(#minrem){display:none}.mn98{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:6px 0 12px}.mn98 input{width:74px;text-align:center}.mn98 small{opacity:.75}.mn98 input.bad{border-color:var(--bad,#c33)}`;document.head.appendChild(s)}
/* ===== v99g (shop build 78; editions whose orders read pictures only): the order's pictures are kept.
   Saving an order writes its page pictures as «<order no.>.jpg», «<order no.>-2.jpg» … into the folder of the client's invoice:
   <client invoices folder>\<client>\<client> - <invoice start date>\ ; when the invoice closes the folder moves to «الفواتير المنتهية».
   Orders without an invoice (other clients, archive): <client>\أوامر بدون فاتورة\.
   Data: order.imf = {d: folder, o: order id, p:[{id: page id, f: file}]}, invoice.fd = folder. Pictures themselves are never stored in the app's data.
   A changed number / client / category moves the files with the order. A picture that cannot be saved never stops the order. ===== */
Object.assign(L.ar,{im99:"الرسمة",im99No:"تعذّر فتح الرسمة. قد يكون الملف نُقل أو حُذف من المجلد.",im99Fail:n=>`تم حفظ الأمر، لكن تعذّر حفظ ${n} من صور الرسومات. سيعيد البرنامج المحاولة تلقائيًا، فلا تغلقه الآن.`,
 im99Ok:n=>`تم حفظ رسومات الأمر ${n}.`,im99Lost:n=>`لم تُحفظ رسومات الأمر ${n}. تحقق من مجلد فواتير العملاء، ثم افتح الأمر وارفع الرسمة مرة أخرى.`,im99Del:"🗑 إزالة الرسمة",im99DelQ:"إزالة هذه الرسمة من الأمر؟ سيُنقل ملفها إلى مجلد «صور محذوفة».",
 im99T:"فتح الرسمة المحفوظة مع الأمر"});
Object.assign(L.en,{im99:"Drawing",im99No:"The drawing could not be opened. The file may have been moved or deleted from its folder.",im99Fail:n=>`The order was saved, but ${n} of its drawings could not be saved. The program retries by itself; do not close it now.`,
 im99Ok:n=>`Drawings of order ${n} saved.`,im99Lost:n=>`The drawings of order ${n} were not saved. Check the client invoices folder, then open the order and upload the drawing again.`,im99Del:"🗑 Remove drawing",im99DelQ:"Remove this drawing from the order? Its file moves to the «صور محذوفة» folder.",
 im99T:"Open the drawing saved with the order"});
Object.assign(FN,{del:"الفواتير المحذوفة",free:"أوامر بدون فاتورة",pgx:"صور محذوفة"});
const IM99={q:Promise.resolve(),pend:new Map(),
 post(route,p,body){const q=Object.entries(Object.assign({k:"ar",r:core.archiveDir||""},p)).map(([k,v])=>k+"="+encodeURIComponent(v)).join("&");return hostPost(route+"?"+q,body)},
 url(m,f){return"file-load?k=ar&r="+encodeURIComponent(core.archiveDir||"")+"&d="+encodeURIComponent(m.d)+"&f="+encodeURIComponent(f)},
 has:o=>!!(o&&o.imf&&o.imf.p&&o.imf.p.length),
 base:o=>(fsafe(String(o.no||"").trim())||"بدون رقم").slice(0,40),
 run(fn){const p=this.q.then(fn,fn);this.q=p.catch(()=>{});return p}};
window.IM99=IM99;
const invStart99=v=>lymd(v.ts);
// folder name of an invoice: client + start date (+ number when another invoice of the same client started that day)
function invDir99(A,v,name){const nm=fsafe(name),b=`${nm} - ${invStart99(v)}`,u=A.invs.some(x=>x!==v&&(x.fd?String(x.fd).split("/").pop()===b:invStart99(x)===invStart99(v)&&n0(x.no)<n0(v.no)));const R=new Set(A.rmd||[]);let n=u||R.has(b)?`${b} - ${t("invNo")} ${v.no}`:b;if(R.has(n)){const q=n;let i=2;while(R.has(n=`${q} (${i})`))i++}return n}
const rootOf99=dir=>String(dir).split("/")[0];
async function invFolder99(cid,ref){const d0=await cData(cid),v0=d0.acct&&d0.acct.invs.find(v=>v.lines.some(l=>l.ref===ref));if(!v0)return"";if(v0.fd)return v0.fd;
 const c=clients.find(x=>x.id===cid);if(!c)return"";let fd="";
 await saveClientFile(cid,d=>{const A=acctOf(d),v=A.invs.find(x=>x.id===v0.id);if(!v)return false;if(v.fd){fd=v.fd;return false}
  fd=v.fd=`${fsafe(c.name)}/${v.status==="closed"?FN.done+"/":""}${invDir99(A,v,c.name)}`});return fd}
async function dirFor99(o){if(o.cat!=="arch"&&o.cat!=="oth"&&o.cid){const f=await invFolder99(o.cid,o.id);if(f)return f}return`${fsafe(o.client)||"عميل"}/${FN.free}`}
async function setImf99(o,imf){const key=o.cat==="arch"?"sarch":"sorders",r=await rmw(key,[],a=>{const x=a.find(y=>y.id===o.id);if(!x)return undefined;if(imf)x.imf=imf;else delete x.imf;return a});
 if(key==="sorders"&&r){const x=sord.find(y=>y.id===o.id);if(x){if(imf)x.imf=imf;else delete x.imf}}if(ordF&&(ordF.id===o.id||ordF.archId===o.id)){if(imf)ordF.imf=imf;else delete ordF.imf}}
/* puts every picture of a saved order where it belongs; pages = new pictures of the form [{id,src}], gone = ids of pictures to take off, copy = keep the source files */
async function imPlace99(o,pages,gone,copy){if(!HOST||!o)return;const old=o.imf&&o.imf.p?o.imf:null;pages=(pages||[]).filter(p=>p.src&&!(old&&old.p.some(x=>x.id===p.id)));
 if(!old&&!pages.length)return;const dir=await dirFor99(o),base=IM99.base(o),P=[],left=[];let ch=!old||old.d!==dir||old.o!==o.id,bad=0;const fit=f=>new RegExp("^"+base.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"(-\\d+)?\\.jpg$","i").test(f);
 for(const x of old?old.p:[]){const sd=x.d||old.d;if(gone&&gone.has(x.id)){await IM99.post("file-move",{d:sd,f:x.f,d2:`${rootOf99(old.d)}/${FN.pgx}`,f2:x.f});ch=true;continue}
  if(sd===dir&&fit(x.f)){P.push({id:x.id,f:x.f});continue}
  const r=await IM99.post("file-move",{d:sd,f:x.f,d2:dir,f2:base+".jpg",c:copy?"1":"0"});if(r&&r.ok&&r.file){P.push({id:x.id,f:r.file});ch=true}else{P.push(sd===dir?x:Object.assign({},x,{d:sd}));if(!(r&&r.why==="none"))bad++}}
 for(const p of pages){const b=dataBlob(p.src);if(!b)continue;const r=await IM99.post("file-save",{d:dir,f:base+".jpg",n:"1"},b);if(r&&r.ok&&r.file){P.push({id:p.id,f:r.file});ch=true}else{bad++;left.push(p)}}
 if(ch)await setImf99(o,P.length?{d:dir,o:o.id,p:P}:null);
 if(pages.length&&ch)audit("order drawings",`${o.no||"—"} / ${o.client}: ${P.length} → ${dir}`);
 if(left.length)imPend99(o,left);if(bad&&!IM99.quiet){toast(t("im99Fail")(D(bad)));audit("order drawings failed",`${o.no||"—"} / ${o.client}: ${bad}`)}}
// a picture that could not be written stays in memory and is tried again every 30 s (10 times)
function imPend99(o,left){const e=IM99.pend.get(o.id)||{n:0};e.pages=left;e.no=o.no;IM99.pend.set(o.id,e);clearTimeout(e.t);e.t=setTimeout(()=>imRetry99(o.id),IM99.wait||30000)}
async function imRetry99(id){const e=IM99.pend.get(id);if(!e)return;clearTimeout(e.t);const o=(await dbGet("sorders",[])).concat(await dbGet("sarch",[])).find(x=>x.id===id);if(!o||!me&&++e.n<40){if(!o)IM99.pend.delete(id);else e.t=setTimeout(()=>imRetry99(id),30000);return}
 if(++e.n>10){IM99.pend.delete(id);toast(t("im99Lost")(D(e.no)));audit("order drawings lost",`${e.no}: ${e.pages.length}`);return}
 const pages=e.pages;e.pages=[];IM99.quiet=true;try{await IM99.run(()=>imPlace99(o,pages))}finally{IM99.quiet=false}if(!e.pages.length){IM99.pend.delete(id);toast(t("im99Ok")(D(e.no)))}}
// ---- saving
const _ordSave99=ordSave;ordSave=async function(){const o=ordF;if(!HOST||!o)return _ordSave99.apply(this,arguments);
 const aid=o.archId||"",isArch=!o.id&&o.cat==="arch",s0=o.id&&sord.find(x=>x.id===o.id);if(s0&&s0.imf&&(!o.imf||o.imf.o===o.id))o.imf=s0.imf; // folders may have moved since the form was opened
 const pages=(o.pg||[]).map((p,i)=>({id:p.id,src:(o.full||[])[i]})).filter(x=>x.id&&x.src),u0=s0?s0.uts:"",a0=isArch?new Set((await dbGet("sarch",[])).map(x=>x.id+"|"+x.ats)):null;
 const r=await _ordSave99.apply(this,arguments);let n=null,key=o.id;
 if(isArch){if(ordF===o)return r;n=(await dbGet("sarch",[])).find(x=>!a0.has(x.id+"|"+x.ats)&&x.client===o.client&&String(x.no||"")===String(o.no||""))}
 else if(key){const x=sord.find(y=>y.id===key);if(x&&x.uts!==u0)n=x}
 if(!n)return r;if(!pages.length&&!IM99.has(n))return r;
 try{await IM99.run(()=>imPlace99(n,pages,null,!!(n.imf&&n.imf.o&&n.imf.o!==n.id&&!aid)));}catch(e){console.error(e);if(pages.length){imPend99(n,pages);toast(t("im99Fail")(D(pages.length)))}}
 if(mode==="ord"&&ordF===o&&!document.querySelector("#ordBody .im99f"))imForm99();return r};
// ---- moving between shop / other / archive, deleting
const _ordMove99=ordMove;ordMove=async function(id,to){const b=sord.find(x=>x.id===id),r=await _ordMove99.apply(this,arguments);if(!HOST||!IM99.has(b))return r;
 const n=sord.find(x=>x.id===id)||(await dbGet("sarch",[])).find(x=>x.id===id);if(n)try{await IM99.run(()=>imPlace99(n))}catch(e){console.error(e)}return r};
async function imTrash99(o){if(!HOST||!IM99.has(o))return;const d2=`${rootOf99(o.imf.d)}/${FN.del}/${t("order")} ${IM99.base(o)}`;for(const x of o.imf.p)await IM99.post("file-move",{d:o.imf.d,f:x.f,d2,f2:x.f})}
const _ordDelete99=ordDelete;ordDelete=async function(){const id=ordF&&ordF.id,b=id&&sord.find(x=>x.id===id),r=await _ordDelete99.apply(this,arguments);if(b&&!sord.some(x=>x.id===id))await IM99.run(()=>imTrash99(b));return r};
const _archDel99=archDel;archDel=async function(id){const b=(await dbGet("sarch",[])).find(x=>x.id===id),r=await _archDel99.apply(this,arguments);if(b&&b.imf&&!(await dbGet("sarch",[])).some(x=>x.id===id))await IM99.run(()=>imTrash99(b));return r};
// ---- a closed invoice: its folder goes to «الفواتير المنتهية»
async function moveInvDir99(cid,vid,to){const d=await cData(cid),v=d.acct&&d.acct.invs.find(x=>x.id===vid);if(!v||!v.fd)return"";const from=v.fd,p=from.split("/"),dst=`${p[0]}/${to?to+"/":""}${p[p.length-1]}`;if(from===dst)return from;
 const r=await IM99.post("file-move",{d:from,d2:dst});let fd=dst;if(r&&r.ok&&r.dir)fd=`${p[0]}/${to?to+"/":""}${r.dir}`;else if(!r||r.why!=="none")return from;
 await saveClientFile(cid,d2=>{const x=acctOf(d2).invs.find(y=>y.id===vid);if(!x)return false;x.fd=fd});
 const u=await rmw("sorders",[],a=>{let ch=false;a.forEach(o=>{if(o.imf&&o.imf.d===from){o.imf.d=fd;ch=true}});return ch?a:undefined});if(u)sord.forEach(o=>{if(o.imf&&o.imf.d===from)o.imf.d=fd});
 if(ordF&&ordF.imf&&ordF.imf.d===from)ordF.imf.d=fd;return fd}
async function settle99(cid){const d=await cData(cid);if(!d.acct)return;for(const v of d.acct.invs.filter(x=>x.status==="closed"&&x.fd&&!x.fd.includes("/"+FN.done+"/")))await moveInvDir99(cid,v.id,FN.done)}
// the closing PDF goes into the same folder, under the same name
const _archiveInvoice99=archiveInvoice;archiveInvoice=async function(cid,no,silent){const c=clients.find(x=>x.id===cid);if(!HOST||!no||!c||!(window.chrome&&window.chrome.webview))return _archiveInvoice99.apply(this,arguments);
 const d0=await cData(cid),v0=d0.acct&&d0.acct.invs.find(x=>x.no===no);if(!v0||v0.status!=="closed")return _archiveInvoice99.apply(this,arguments);
 try{await IM99.run(async()=>{if(!v0.fd)await saveClientFile(cid,d=>{const A=acctOf(d),v=A.invs.find(x=>x.id===v0.id);if(!v||v.fd)return false;v.fd=`${fsafe(c.name)}/${FN.done}/${invDir99(A,v,c.name)}`});else await moveInvDir99(cid,v0.id,FN.done)})}catch(e){console.error(e)}
 const d=await cData(cid),v=d.acct.invs.find(x=>x.id===v0.id),doc=v&&acctDoc(cid,v.no,d);if(!doc||!v.fd)return _archiveInvoice99.apply(this,arguments);
 const p=await archPdf(doc.title,doc.html,"portrait","ar",core.archiveDir||"",v.fd,v.fd.split("/").pop(),true);
 if(p){audit("invoice archive",p);if(!silent)toast(t("archOk")(p))}else toast(t("pdfFail"))};
// invoices closed by the month change: once after login
{const _s=startSession;startSession=async function(){const r=await _s.apply(this,arguments);if(HOST&&!(me&&me.role==="viewer"))setTimeout(()=>{IM99.run(async()=>{if(!me)return;const L2=sord.length?sord:await dbGet("sorders",[]);
 for(const cid of new Set(L2.filter(o=>o.cid&&o.cat!=="oth"&&IM99.has(o)&&!o.imf.d.includes("/"+FN.done+"/")).map(o=>o.cid)))await settle99(cid)}).catch(()=>{})},9000);return r}}
// ---- opening the pictures
async function imOpen99(id){const o=sord.find(x=>x.id===id)||(await dbGet("sarch",[])).find(x=>x.id===id)||(ordF&&ordF.id===id?ordF:null);if(!IM99.has(o)){toast(t("im99No"));return}
 let pg=o.imf.p,L2=pg.map(x=>IM99.url({d:x.d||o.imf.d},x.f));const ok=await Promise.all(L2.map(u=>new Promise(r=>{const im=new Image();im.onload=()=>r(true);im.onerror=()=>r(false);im.src=u})));L2=L2.filter((u,i)=>ok[i]);pg=pg.filter((x,i)=>ok[i]);
 if(!L2.length){toast(t("im99No"));return}openViewer(L2,0);vw.im99={id,pg};drawViewer()}
// taking a wrong picture off the order (from the viewer)
const _drawViewer99=drawViewer;drawViewer=function(){const r=_drawViewer99.apply(this,arguments),v=$("#viewer .vbar");if(v&&vw.im99&&allowed("ord")&&!blk77("odel")&&!blk81("odel"))v.insertAdjacentHTML("beforeend",`<button class="ghost" data-act="imdel99">${t("im99Del")}</button>`);return r};
async function imDel99(){const w=vw.im99;if(!w||blk77("odel")||blk81("odel"))return;const x=w.pg[vw.i];if(!x||!(await askConfirm(t("im99DelQ"),t("im99Del"))))return;
 const o=(await dbGet("sorders",[])).concat(await dbGet("sarch",[])).find(y=>y.id===w.id);if(!o)return;await IM99.run(()=>imPlace99(o,[],new Set([x.id])));audit("order drawing removed",`${o.no||"—"} / ${o.client}: ${x.f}`);
 $("#viewer").hidden=true;document.querySelectorAll(".im99").forEach(b=>{if(b.dataset.id===w.id)b.remove()});if(mode==="ord")renderOrd();else if(mode==="cl")renderClBody()}
Object.assign(ACT,{imdel99:()=>imDel99()});
Object.assign(ACT,{im99:d=>imOpen99(d.id)});
const imBtn99=(o,c)=>`<button type="button" class="ghost sm2 no-print im99 ${c||""}" data-act="im99" data-id="${esc(o.id)}" title="${esc(t("im99T"))}">📎 ${t("im99")}${o.imf.p.length>1?` (${D(o.imf.p.length)})`:""}</button>`;
function imForm99(){const o=ordF,b=$("#ordBody");if(!HOST||!o||!b||!o.id||!IM99.has(o)||b.querySelector(".im99f"))return;const x=b.querySelector('[data-act="olbl"]');if(x)x.insertAdjacentHTML("afterend",imBtn99(o,"im99f"))}
const _renderOrdForm99=renderOrdForm;renderOrdForm=function(){const r=_renderOrdForm99.apply(this,arguments);try{imForm99()}catch(e){console.error(e)}return r};
// order lists (orders page, client page, other clients, archive)
let imT99=0;function imLists99(){imT99=0;if(!HOST||!me||!["ord","cl"].includes(mode))return;const A={};sord.forEach(o=>{if(IM99.has(o))A[o.id]=o});if(typeof clxA!=="undefined")(clxA||[]).forEach(o=>{if(IM99.has(o))A[o.id]=o});
 document.querySelectorAll('#pageView [data-act="oopen"],#pageView [data-act="cloview"],#pageView [data-act="aredit"]').forEach(b=>{const o=A[b.dataset.id];if(o&&!(b.parentElement.querySelector(".im99")))b.insertAdjacentHTML("afterend",imBtn99(o))});
 const V=$("#oView");if(V&&!V.querySelector(".im99")){const id=cl.oview&&(cl.oview.id||cl.oview),o=A[id],h=V.querySelector(".hb");if(o&&h)h.insertAdjacentHTML("afterbegin",imBtn99(o))}}
if(HOST)new MutationObserver(()=>{if(!imT99)imT99=setTimeout(imLists99,40)}).observe(document.body,{childList:true,subtree:true});
// client account: the button stands next to the order line of the invoice (open, closed and past months)
let imIn99=false;const imWrap99=f=>function(){if(!HOST||imIn99||!cl.data||!cl.data.acct)return f.apply(this,arguments);const M=new Map(sord.filter(IM99.has).map(o=>[o.id,o])),was=[];
 cl.data.acct.invs.forEach(v=>v.lines.forEach(l=>{if(l.ref&&M.has(l.ref)){was.push([l,l.desc]);l.desc=`${l.desc||""}\u0001${l.ref}\u0001`}}));imIn99=true;
 try{return f.apply(this,arguments).replace(/\u0001([^\u0001]+)\u0001/g,(m,id)=>{const o=M.get(id);return o?" "+imBtn99(o):""})}finally{imIn99=false;was.forEach(([l,d])=>{l.desc=d})}};
acctHTML=imWrap99(acctHTML);invDetailHTML=imWrap99(invDetailHTML);acctPastHTML=imWrap99(acctPastHTML);
{const s=document.createElement("style");s.textContent=`.im99{white-space:nowrap}td .im99{margin-inline-start:6px}`;document.head.appendChild(s)}
/* ===== v100g (shop build 78, after v99g): removing an invoice.
   «🗑 إزالة» on every invoice (open and closed). Nothing is touched before the user answers, for this invoice:
     (1) change the client account and the receivables?  no = every balance stays (record only) / yes = the invoice is cancelled
     (2) change the factory account?  no = it stays / yes = the ticked orders leave it            (only when it has factory rows)
     (3) return the payments to the client?  no = they stay in the wallet as his credit / yes      (only when (1) = yes and there are payments)
   The window shows the balance before and after. A PDF of everything that leaves is written first; without it nothing is removed.
   Folder: «الفواتير المنتهية» (record only) or «الفواتير المحذوفة» (cancelled), <client> - <invoice start date>, with the order pictures.
   Months of the receivables page: a removed invoice leaves a small total per month in acct.gone, so old months do not change when the answer is no.
   Orders of a removed invoice: received (or without factory) → removed; not received yet → stay for receiving, locked (setl);
   cancelled but kept at the factory → moved to other clients (cat "oth", cxl) exactly like «👥 عميل آخر».
   «إزالة الفواتير القديمة»: every closed invoice up to a month, one client or all, record only.
   Order delete asks the same factory question. New switch «🗑 يزيل الفواتير» on the permissions page (Accountant: open, view-only: closed). ===== */
Object.assign(L.ar,{rmB:"🗑 إزالة",rmT:(c,n)=>`إزالة فاتورة ${n} — ${c}`,rmSafe:"✅ لا تؤثر إزالة هذه الفاتورة على أي فاتورة أخرى أو دفعات أو قطع مستلمة.",rmWarn:"⚠️ انتبه قبل الإزالة:",
 rmCarry:(a,n)=>`الباقي ${a} مُرحّل إلى الفاتورة رقم ${n}.`,rmPays:(k,a)=>`على الفاتورة ${k} دفعة بقيمة ${a}.`,rmRecv:(no,k,p)=>`الأمر ${no}: تم استلام ${k} من ${p} قطعة من المصنع.`,rmPend:(no,k)=>`الأمر ${no}: بقي ${k} قطعة لم تُستلم من المصنع.`,rmOpenI:"الفاتورة مفتوحة ولم تُقفل بعد.",
 rmQ1:"هل تؤثر الإزالة على حساب العميل والمديونيات؟",rmQ1n:"لا، تبقى الأرصدة كما هي",rmQ1y:"نعم، أُلغيت الفاتورة",rmQ1nH:r=>`رصيد العميل لا يتغير: ${r}. تُزال الفاتورة من السجل فقط.`,rmQ1nO:" ستُقفل الفاتورة أولًا ويُرحَّل باقيها.",rmBal:(a,b)=>`رصيد العميل الآن ${a}، وبعد الإزالة ${b}.`,
 rmQ2:"هل تؤثر الإزالة على حساب المصنع؟",rmQ2n:"لا، يبقى كما هو",rmQ2y:"نعم، اختر الأوامر",rmQ2nH:"تبقى الأوامر في حساب المصنع، وتظل تكلفتها على المحل إذا أُلغيت الفاتورة.",rmQ2nK:"لا يتغير حساب المصنع.",rmQ2yH:a=>`سيقل حساب المصنع بمقدار ${a}.`,rmLine:"بند",
 rmQ3:"هل تُعاد الدفعات إلى العميل؟",rmQ3n:"لا، تبقى رصيدًا له",rmQ3y:"نعم، تُزال من المحفظة",rmQ3nH:"تبقى الدفعات في المحفظة وتُحسب للعميل.",rmQ3yH:a=>`سيُزال ${a} من المحفظة والمديونيات. اختر هذا فقط إذا أعدت المبلغ إلى العميل.`,
 rmPdf:p=>`قبل الإزالة يُحفظ PDF في: ${p}`,rmGo:"تنفيذ الإزالة",rmBack:"رجوع",rmNeed:"أجب عن كل الأسئلة أولًا.",rmRun:"جارٍ حفظ PDF ثم الإزالة…",rmPdfFail:"تعذّر حفظ PDF، فلم تتم إزالة أي شيء.",rmChg:"تغيّرت بيانات الفاتورة أثناء ذلك، فلم تتم إزالة أي شيء. افتحها من جديد.",rmOk:n=>`تمت إزالة الفاتورة رقم ${n}.`,
 rmPart:"تمت إزالة الفاتورة، لكن لم تكتمل إحدى الخطوات. راجع حساب المصنع والمحفظة.",rmNoPay:k=>`لم يُعثر على ${k} من الدفعات في المحفظة، فراجعها يدويًا.`,rmDesk:"إزالة الفواتير متاحة في البرنامج على الكمبيوتر فقط.",
 rmOldB:"🗑 إزالة الفواتير القديمة",rmOldT:"إزالة الفواتير القديمة من السجل",rmOldH:"تُزال الفواتير المقفولة حتى الشهر المختار من السجل فقط. لا تتغير أرصدة العملاء ولا المديونيات ولا حساب المصنع، ويُحفظ PDF لكل فاتورة قبل إزالتها.",rmOldM:"حتى نهاية شهر",rmOldC:"العميل",rmOldAll:"كل العملاء",
 rmOldN:n=>`عدد الفواتير: ${n}`,rmOldNo:"لا توجد فواتير مقفولة حتى هذا الشهر.",rmOldP:(a,b)=>`جارٍ إزالة الفواتير: ${a} من ${b}`,rmOldOk:(a,b)=>`تمت إزالة ${a} فاتورة.${b?` تعذّرت إزالة ${b}.`:""}`,
 rmLock:"أُزيلت فاتورة هذا الأمر من السجل. يمكن استلام قطعه، ولا يمكن تعديله.",rmFacT:"سجل المصنع والمحفظة",rmOrdT:"الأوامر",rmCxl:"ملغي من حساب العميل",
 odQ:(n,r)=>`حذف الأمر ${n}؟ سيُحذف من حساب العميل.${r?` انتبه: تم استلام ${r} قطعة منه من المصنع.`:""} ماذا عن حساب المصنع؟`,odY:"🗑 حذفه من حساب المصنع أيضًا",odN:"🏭 إبقاؤه في حساب المصنع",odKeep:n=>`حُذف الأمر ${n} من حساب العميل، وبقي في حساب المصنع ضمن «عملاء أخرى».`});
Object.assign(L.en,{rmB:"🗑 Remove",rmT:(c,n)=>`Remove invoice ${n} — ${c}`,rmSafe:"✅ Removing this invoice does not affect any other invoice, payment or received piece.",rmWarn:"⚠️ Before removing:",
 rmCarry:(a,n)=>`Its remaining ${a} was carried to invoice ${n}.`,rmPays:(k,a)=>`It has ${k} payment(s), ${a} in total.`,rmRecv:(no,k,p)=>`Order ${no}: ${k} of ${p} pieces were received from the factory.`,rmPend:(no,k)=>`Order ${no}: ${k} pieces are still at the factory.`,rmOpenI:"The invoice is open; it was not closed yet.",
 rmQ1:"Should this change the client account and the receivables?",rmQ1n:"No, balances stay",rmQ1y:"Yes, the invoice is cancelled",rmQ1nH:r=>`The client balance stays ${r}. The invoice only leaves the records.`,rmQ1nO:" It is closed first and its remainder carried over.",rmBal:(a,b)=>`Client balance now ${a}, after removing ${b}.`,
 rmQ2:"Should this change the factory account?",rmQ2n:"No, it stays",rmQ2y:"Yes, choose the orders",rmQ2nH:"The orders stay in the factory account; if the invoice is cancelled the shop bears their cost.",rmQ2nK:"The factory account does not change.",rmQ2yH:a=>`The factory account drops by ${a}.`,rmLine:"Line",
 rmQ3:"Are the payments returned to the client?",rmQ3n:"No, they stay as his credit",rmQ3y:"Yes, take them off the wallet",rmQ3nH:"The payments stay in the wallet and count for the client.",rmQ3yH:a=>`${a} leaves the wallet and the receivables. Choose this only if the money was given back.`,
 rmPdf:p=>`A PDF is saved first in: ${p}`,rmGo:"Remove",rmBack:"Back",rmNeed:"Answer every question first.",rmRun:"Saving the PDF, then removing…",rmPdfFail:"The PDF could not be saved, so nothing was removed.",rmChg:"The invoice changed meanwhile, so nothing was removed. Open it again.",rmOk:n=>`Invoice ${n} removed.`,
 rmPart:"The invoice was removed but one step did not finish. Check the factory account and the wallet.",rmNoPay:k=>`${k} payment(s) were not found in the wallet; check them by hand.`,rmDesk:"Removing invoices works in the desktop app only.",
 rmOldB:"🗑 Remove old invoices",rmOldT:"Remove old invoices from the records",rmOldH:"Closed invoices up to the chosen month leave the records only. Client balances, receivables and the factory account do not change, and a PDF of each invoice is saved first.",rmOldM:"Up to the end of",rmOldC:"Client",rmOldAll:"All clients",
 rmOldN:n=>`Invoices: ${n}`,rmOldNo:"No closed invoices up to this month.",rmOldP:(a,b)=>`Removing invoices: ${a} of ${b}`,rmOldOk:(a,b)=>`${a} invoices removed.${b?` ${b} could not be removed.`:""}`,
 rmLock:"The invoice of this order left the records. Its pieces can be received, but it cannot be edited.",rmFacT:"Factory and wallet records",rmOrdT:"Orders",rmCxl:"Cancelled from the client account",
 odQ:(n,r)=>`Delete order ${n}? It leaves the client account.${r?` Note: ${r} of its pieces were received from the factory.`:""} What about the factory account?`,odY:"🗑 Delete it from the factory account too",odN:"🏭 Keep it in the factory account",odKeep:n=>`Order ${n} left the client account and stays in the factory account under other clients.`});
// permission switch
L77.ar.invrm="🗑 يزيل الفواتير";L77.en.invrm="🗑 Removes invoices";
SP77.cl.push(["invrm","invrm"]);SPW81.cl.push(["invrm","invrm"]);Object.assign(KM77,{invrm:"invrm",invrmold:"invrm"});
const canRm100=()=>!!me&&allowed("cl")&&(me.role==="accountant"?PERM77.can("cl","invrm"):me.role==="viewer"?VW81.can("cl","invrm"):true);
const hasWV=()=>!!(HOST&&window.chrome&&window.chrome.webview);
const r100=x=>+n0(x).toFixed(2);
// an order whose invoice left the records can be received but not edited (an edit would charge the client again)
ordLockedOf=function(o){return!!(o&&o.setl)};
// months of removed invoices
{const _u=updCidx;updCidx=async function(cid,d){const A=acctOf(d);if(!A.gone||!A.gone.length)return _u.apply(this,arguments);
 const G=A.gone.map(g=>({id:"g"+g.no,no:g.no,mo:g.mo,status:"closed",open:n0(g.open),disc:n0(g.disc),lines:Object.entries(g.m||{}).map(([k,a])=>({date:k+"-01",amt:a})),pays:n0(g.recv)?[{amt:g.recv}]:[]}));
 return _u.call(this,cid,Object.assign({},d,{acct:Object.assign({},A,{invs:G.concat(A.invs).sort((a,b)=>n0(a.no)-n0(b.no))})}))}}
const ghost100=(v,lines,pays,disc)=>{const m={};lines.forEach(l=>{const k=String(l.date||l.ts||"").slice(0,7);m[k]=r100((m[k]||0)+n0(l.amt))});return{no:v.no,mo:invMo(v),open:r100(v.open),m,recv:r100(pays.reduce((a,p)=>a+n0(p.amt),0)),disc:r100(disc)}};
const gHas100=g=>g.open||g.recv||g.disc||Object.values(g.m).some(Boolean);
// ---- everything the invoice touches
async function rmInfo100(cid,vid){await loadSord();const fa=await dbGet("facacc",[]),fp=await dbGet("facpr",{});facacc=fa;facpr=fp;const d=await cData(cid),A=acctOf(d),k=A.invs.findIndex(v=>v.id===vid),v=A.invs[k];if(!v)return null;
 const c=clients.find(x=>x.id===cid)||{id:cid,name:cid},T=invTot(v),nx=A.invs[k+1]||null,O=[];
 v.lines.forEach(l=>{const o=l.ref&&sord.find(x=>x.id===l.ref),F=l.ref?fa.filter(r=>r.oid===l.ref):[];if(!o&&!F.length)return;O.push({ref:l.ref,o:o||null,l,F,cost:r100(F.reduce((a,r)=>a+facTot(r),0)),rc:o?recvCount(o):0,pcs:o?ordPieces(o):0,name:o?`${t("order")} ${D(o.no)}`:(l.desc||t("rmLine"))})});
 return{cid,c,A,v,k,T,nx,O,FO:O.filter(x=>x.F.length),sig:JSON.stringify([v.open,v.disc,v.status,v.lines,v.pays]),bal:invTot(openInv(A)).rem,closed:v.status==="closed"}}
const rmNm100=I=>I.v.fd?I.v.fd.split("/").pop():invDir99(I.A,I.v,I.c.name);
const rmRel100=(I,yes)=>`${I.v.fd?rootOf99(I.v.fd):fsafe(I.c.name)}/${yes?FN.del:FN.done}/${rmNm100(I)}`;
const rmAfter100=(I,S)=>S.acct?r100(I.bal-(I.T.lines-I.T.disc)+(S.pays?I.T.recv:0)):I.bal;
function rmEffects100(I){const E=[];if(!I.closed)E.push(t("rmOpenI"));else if(I.nx&&n0(I.T.rem))E.push(t("rmCarry")(fmt(I.T.rem),D(I.nx.no)));if(I.v.pays.length)E.push(t("rmPays")(D(I.v.pays.length),fmt(I.T.recv)));
 I.O.forEach(x=>{if(x.o&&x.rc>0)E.push(t("rmRecv")(D(x.o.no),D(x.rc),D(x.pcs)));if(x.o&&x.F.length&&x.rc<x.pcs)E.push(t("rmPend")(D(x.o.no),D(x.pcs-x.rc)))});return E}
// ---- PDF of everything
function ordDoc100(o){const R=(o.items||[]).filter(it=>n0(it.l)>0&&n0(it.w)>0).map((it,i)=>{const k=itemCalc(it,o);return[D(i+1),esc(it.type||o.gtype||""),D(it.l),D(it.w),D(it.q),fmt(k.meas,2),fmt(k.pr),fmt(k.amt+k.ex)]});
 const X=(o.tx||[]).map(x=>[esc(x.d),D(x.q),fmt(x.pr),fmt(n0(x.q)*n0(x.pr))]).concat((o.wj||[]).filter(x=>n0(x.m)>0).map(x=>{const k=wjCalc(x);return[`${t("wjT")} — ${t("wjM")}`,fmt(k.m,2),fmt(k.pr),fmt(k.amt)]}),(o.wo||[]).filter(x=>n0(x.n)>0).map(x=>{const k=woCalc(x);return[`${t("wjT")} — ${t("wjN")}`,D(k.n),fmt(k.pr),fmt(k.amt)]}),(o.ex||[]).filter(x=>x.name).map(x=>[esc(x.name),"",fmt(n0(x.pr)),""]));
 return`<h3 class="pth">${t("order")} ${esc(D(o.no))} — ${D(o.date)}${o.gtype?` — ${esc(o.gtype)}`:""}${o.note?` — ${esc(o.note)}`:""}</h3>`+(R.length?ptable(["#",t("type"),t("len"),t("wid"),t("qty"),t("measCol"),t("prCol"),t("amtCol")],R,`<tr><td colspan="7">${t("total")}</td><td>${fmt(o.ctot)} ${esc(core.currency)}</td></tr>`):"")+(X.length?ptable([t("lineD"),t("qty"),t("prCol"),t("amtCol")],X):"")}
const facDoc100=F=>F.length?`<h3 class="pth">${t("xFac")}</h3>`+ptable([t("order"),t("oDate"),t("type"),t("sPcs"),t("sM2"),t("total")],F.map(r=>[D((sord.find(o=>o.id===r.oid)||{}).no||r.ono||""),D(r.date),esc(facTypeName(r)||""),r.kind==="adj"?"":D(facPcs(r)),r.kind==="adj"||r.kind==="wjo"?"":fmt(facM(r)),fmt(facTot(r))]),`<tr><td colspan="5">${t("total")}</td><td>${fmt(F.reduce((a,r)=>a+facTot(r),0))} ${esc(core.currency)}</td></tr>`):"";
async function rmPdf100(I,S,rel,nm){const d=await cData(I.cid),doc=acctDoc(I.cid,I.v.no,d);if(!doc)return false;const os=I.O.filter(x=>x.o).map(x=>ordDoc100(x.o)).join("");
 if(!(await archPdf(doc.title,doc.html+(os?`<h2 class="pth">${t("rmOrdT")}</h2>${os}`:""),"portrait","ar",core.archiveDir||"",rel,nm,true)))return false;
 // factory cost is written apart, so the invoice file can be shown to the client
 const F=I.FO.filter(x=>S.refs.has(x.ref)).flatMap(x=>x.F),P=S.pays?I.v.pays:[];
 if(F.length||P.length){const h=facDoc100(F)+(P.length?`<h3 class="pth">${t("recv")}</h3>`+ptable([t("atT"),t("note"),t("value")],P.map(p=>[dtf(p.ts),esc(p.note||""),fmt(p.amt)]),`<tr><td colspan="2">${t("total")}</td><td>${fmt(I.T.recv)} ${esc(core.currency)}</td></tr>`):"");
  if(!(await archPdf(`${t("rmFacT")} — ${I.c.name}`,h,"portrait","ar",core.archiveDir||"",rel,`${t("rmFacT")} - ${nm}`,true)))return false}
 // the raw records too, in case the invoice has to be entered again
 const raw={saved:new Date().toISOString(),by:me.username,client:I.c,answers:{account:!!S.acct,factory:[...S.refs],payments:!!S.pays},invoice:I.v,orders:I.O.map(x=>x.o).filter(Boolean),factory:I.O.flatMap(x=>x.F),received:Object.fromEntries(I.O.filter(x=>frecv[x.ref]).map(x=>[x.ref,frecv[x.ref]]))};
 await IM99.post("file-save",{d:rel,f:nm+".json"},new Blob([JSON.stringify(raw)],{type:"application/json"}));return true}
// ---- wallet rows of the payments
async function rmPays100(I){const co=await dbGet("colls",[]),hit=[];let miss=0;I.v.pays.forEach(p=>{const free=x=>!hit.includes(x)&&!x.p1&&!x.carry;
  const x=co.find(y=>free(y)&&y.pid&&y.pid===p.id)||co.filter(y=>free(y)&&!y.pid&&y.cid===I.cid&&Math.abs(Date.parse(y.ts)-Date.parse(p.ts))<5000&&[p.amt,p.gross].some(a=>a!=null&&Math.abs(n0(a)-n0(y.amt))<.02)).sort((a,b)=>Math.abs(Date.parse(a.ts)-Date.parse(p.ts))-Math.abs(Date.parse(b.ts)-Date.parse(p.ts)))[0];if(x)hit.push(x);else miss++});
 if(hit.length){const K=new Set(hit.map(vfKey)),TS=new Set(hit.map(x=>x.ts));if(!(await rmw("colls",[],a=>a.filter(x=>x.p1?!(x.p1Of===I.cid&&TS.has(x.p1Ts)):x.carry||!K.has(vfKey(x))))))return-1;
  const vf=await dbGet("vfexp",[]);if(vf.some(e=>e.m1Ts&&TS.has(e.m1Ts)))await rmw("vfexp",[],a=>a.filter(e=>!(e.m1Ts&&TS.has(e.m1Ts))))}return miss}
// ---- orders + factory. gone = refs that leave completely, fac = refs whose factory rows leave, oth = refs kept at the factory only, lock = refs kept for receiving
async function rmOrders100(gone,fac,oth,lock){let ok=true;if(gone.size||oth.size||lock.size){const S=ordCyMap(),r=await rmw("sorders",[],a=>{a.forEach(o=>{if(o.cy==null&&S.m[o.id]!=null)o.cy=S.m[o.id]; // numbering keeps its round
   if(oth.has(o.id)){o.cat="oth";o.grp=o.grp||"ot";o.cxl=lymd();if(!String(o.note||"").includes(t("rmCxl")))o.note=(o.note?o.note+" — ":"")+t("rmCxl")}if(lock.has(o.id))o.setl=lymd()});return a.filter(o=>!gone.has(o.id))});if(r)sord=r.map(normOrd);else ok=false}
 if(fac.size){const ids=new Set(facacc.filter(r=>fac.has(r.oid)).map(r=>r.id)),r=await rmw("facacc",[],a=>a.filter(x=>!fac.has(x.oid)));if(r)facacc=r;else ok=false;if(ids.size){const p=await rmw("facpr",{},o=>{ids.forEach(i=>delete o[i]);return o});if(p)facpr=p}}
 if(gone.size){const r=await rmw("frecv",{},x=>{let ch=false;gone.forEach(i=>{if(x[i]){delete x[i];ch=true}});return ch?x:undefined});if(r)frecv=r}return ok}
// ---- run. S = {acct:0|1, pays:0|1, refs:Set of factory refs to remove}
async function rmRun100(I,S){if(!canRm100())return"no";if(!hasWV())return"desk";if(archBusy)return"busy";archBusy=true;
 try{const nm=rmNm100(I),yes=!!S.acct;let rel=rmRel100(I,yes);
  // pictures first: the folder goes to its final place, then the PDF is written beside them
  if(I.v.fd){await IM99.run(async()=>{const f=await moveInvDir99(I.cid,I.v.id,yes?FN.del:FN.done);if(f)rel=f});if(!rel.includes("/"+(yes?FN.del:FN.done)+"/"))rel=rmRel100(I,yes)}
  const back=async()=>{if(I.v.fd)await IM99.run(()=>moveInvDir99(I.cid,I.v.id,I.closed?FN.done:""))};
  if(!(await rmPdf100(I,S,rel,rel.split("/").pop()))){await back();return"pdf"}
  let why="";const d=await saveClientFile(I.cid,d=>{why="";const A=acctOf(d),k=A.invs.findIndex(v=>v.id===I.v.id),v=A.invs[k];if(!v||JSON.stringify([v.open,v.disc,v.status,v.lines,v.pays])!==I.sig){why="chg";return false}
   A.lastNo=Math.max(n0(A.lastNo),...A.invs.map(x=>n0(x.no)));A.gone=A.gone||[];A.rmd=(A.rmd||[]).concat(rel.split("/").pop());
   if(!yes){if(v.status!=="closed"){const T=invTot(v);v.status="closed";v.carry=T.rem;A.invs.push(newInv(A,T.rem));A.lastNo=Math.max(A.lastNo,...A.invs.map(x=>n0(x.no)))}
    const g=ghost100(v,v.lines,v.pays,v.disc);if(gHas100(g))A.gone.push(g);A.invs=A.invs.filter(x=>x!==v)}
   else{const T=invTot(v);if(v.status!=="closed"){v.lines=[];v.disc=0;if(S.pays)v.pays=[];delete v.fd}
    else{const dl=r100(-(T.lines-T.disc)+(S.pays?T.recv:0)),keep=S.pays?[]:v.pays;if(dl){for(let j=k+1;j<A.invs.length;j++){const w=A.invs[j];w.open=r100(n0(w.open)+dl);if(w.status==="closed")w.carry=r100(n0(w.carry)+dl)}A.gone.forEach(g=>{if(n0(g.no)>n0(v.no))g.open=r100(n0(g.open)+dl)})}
     const g=ghost100(v,[],keep,0);if(gHas100(g))A.gone.push(g);A.invs=A.invs.filter(x=>x!==v)}}
   if(!A.gone.length)delete A.gone});
  if(!d){await back();return why||"save"}
  // orders
  const gone=new Set(),fac=new Set(S.refs),oth=new Set(),lock=new Set();I.O.forEach(x=>{if(!x.o)return;const nf=!x.F.length;if(nf||fac.has(x.ref))gone.add(x.ref);else if(yes)oth.add(x.ref);else if(x.rc>=x.pcs)gone.add(x.ref);else lock.add(x.ref)});
  let part=!(await rmOrders100(gone,fac,oth,lock)),miss=0;if(yes&&S.pays&&I.v.pays.length){miss=await rmPays100(I);if(miss<0){part=true;miss=0}}
  audit(yes?"invoice cancelled":"invoice removed from records",`${I.c.name} #${I.v.no}: ${fmt(I.T.tot)} | ${yes?`${fmt(I.bal)} → ${fmt(rmAfter100(I,S))}`:"balance same"} | factory −${fac.size} | ${yes&&I.v.pays.length?(S.pays?"payments returned":"payments kept"):""}`);
  return part?"part":miss?"miss"+miss:"ok"}
 catch(e){console.error(e);return"part"}finally{archBusy=false}}
function rmSay100(r,no){toast(r==="ok"?t("rmOk")(D(no)):r==="pdf"?t("rmPdfFail"):r==="chg"||r==="save"?t("rmChg"):r==="desk"?t("rmDesk"):r==="busy"?t("monRun")(""):r==="no"?t("prmNo"):r.startsWith("miss")?t("rmNoPay")(D(r.slice(4))):t("rmPart"))}
// ---- the window
function rmBox100(html){let m=$("#rmM");if(!m){m=document.createElement("div");m.id="rmM";m.className="no-print";document.body.appendChild(m)}const p=m.querySelector(".pbox"),y=p?p.scrollTop:0;m.hidden=false;m.innerHTML=`<div class="pbox" role="dialog" aria-modal="true">${html}</div>`;m.firstElementChild.scrollTop=y;return m}
function rmAsk100(I){return new Promise(res=>{const S={acct:null,fac:I.FO.length?null:0,pays:null,refs:new Set()},E=rmEffects100(I);let first=true;
 const needPay=()=>S.acct===1&&I.v.pays.length>0,ready=()=>S.acct!==null&&S.fac!==null&&(S.fac!==1||S.refs.size>0)&&(!needPay()||S.pays!==null);
 const seg=(k,a,b)=>`<div class="rmseg" role="group">${[[0,a],[1,b]].map(([v,l])=>`<button type="button" class="chp${S[k]===v?" on":""}" data-rk="${k}" data-rv="${v}" aria-pressed="${S[k]===v}">${esc(l)}</button>`).join("")}</div>`;
 const draw=()=>{const cost=I.FO.filter(x=>S.refs.has(x.ref)).reduce((a,x)=>a+x.cost,0);
  const m=rmBox100(`<h2>${esc(t("rmT")(I.c.name,D(I.v.no)))}</h2>${E.length?`<div class="alert orange"><b>${t("rmWarn")}</b><ul>${E.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>`:`<p class="rmok">${t("rmSafe")}</p>`}
  <section><h3>${t("rmQ1")}</h3>${seg("acct",t("rmQ1n"),t("rmQ1y"))}${S.acct===null?"":`<p class="hint">${S.acct?esc(t("rmBal")(fmt(I.bal),fmt(rmAfter100(I,S)))):esc(t("rmQ1nH")(fmt(I.bal))+(I.closed?"":t("rmQ1nO")))}</p>`}</section>
  ${I.FO.length?`<section><h3>${t("rmQ2")}</h3>${seg("fac",t("rmQ2n"),t("rmQ2y"))}${S.fac===1?`<div class="rmords">${I.FO.map((x,i)=>`<label class="chkl"><input type="checkbox" data-ro="${i}"${S.refs.has(x.ref)?" checked":""}> ${esc(x.name)} · ${fmt(x.cost)}${x.rc?` · ${esc(t("rmRecv")(D(x.o.no),D(x.rc),D(x.pcs)))}`:""}</label>`).join("")}</div><p class="hint">${esc(t("rmQ2yH")(fmt(cost)))}</p>`:S.fac===0?`<p class="hint">${t(S.acct===1?"rmQ2nH":"rmQ2nK")}</p>`:""}</section>`:""}
  ${needPay()?`<section><h3>${t("rmQ3")}</h3>${seg("pays",t("rmQ3n"),t("rmQ3y"))}${S.pays===null?"":`<p class="hint">${esc(S.pays?t("rmQ3yH")(fmt(I.T.recv)):t("rmQ3nH"))}</p>`}</section>`:""}
  ${S.acct===null?"":`<p class="hint rmpath">📁 ${esc(t("rmPdf")(rmRel100(I,S.acct===1).split("/").join(" ← ")))}</p>`}
  <div class="dbt"><button class="ghost" data-rx="0">${t("rmBack")}</button><button class="big sm danger" data-rx="1"${ready()?"":" disabled"} title="${ready()?"":esc(t("rmNeed"))}">${t("rmGo")}</button></div>`);if(first){first=false;const b=m.querySelector('[data-rx="0"]');if(b)b.focus()}};
 const m=$("#rmM")||rmBox100(""),done=v=>{m.hidden=true;m.innerHTML="";m.removeEventListener("click",h);m.removeEventListener("change",ch);document.removeEventListener("keydown",kh,true);res(v)};
 const h=e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.rk){S[b.dataset.rk]=+b.dataset.rv;if(b.dataset.rk==="fac")S.refs=new Set(S.fac===1?I.FO.filter(x=>!x.rc).map(x=>x.ref):[]);if(b.dataset.rk==="acct"&&S.acct!==1)S.pays=null;const k=b.dataset.rk,v=b.dataset.rv;draw();const f=m.querySelector(`[data-rk="${k}"][data-rv="${v}"]`);if(f)f.focus()}
  else if(b.dataset.rx==="0")done(null);else if(b.dataset.rx==="1"&&ready())done({acct:S.acct,pays:needPay()?S.pays:0,refs:S.refs})};
 const ch=e=>{const i=e.target.dataset.ro;if(i==null)return;const x=I.FO[+i];if(e.target.checked)S.refs.add(x.ref);else S.refs.delete(x.ref);draw()};
 const kh=e=>{if(e.key==="Escape"){e.preventDefault();e.stopPropagation();done(null)}};m.addEventListener("click",h);m.addEventListener("change",ch);document.addEventListener("keydown",kh,true);draw()})}
let rmOn100=false;
async function invRemove100(cid,vid){if(rmOn100)return;if(!canRm100()){toast(t("prmNo"));return}if(!hasWV()){toast(t("rmDesk"));return}rmOn100=true;
 try{const I=await rmInfo100(cid,vid);if(!I)return;const S=await rmAsk100(I);if(!S)return;toast(t("rmRun"));const r=await rmRun100(I,S);rmSay100(r,I.v.no);
  if(mode==="cl"){if(cl.cur===cid)cl.data=await cData(cid);renderCl()}}finally{rmOn100=false}}
// ---- old invoices, one client or all (records only)
async function rmOldList100(ym,cid){const L2=[];for(const c of clients.filter(x=>!cid||x.id===cid)){const d=await cData(c.id);if(!d.acct)continue;d.acct.invs.forEach(v=>{if(v.status==="closed"&&invMo(v)<=ym)L2.push([c.id,v.id])})}return L2}
async function rmOldRun100(list){let ok=0,bad=0;for(const [cid,vid] of list){toast(t("rmOldP")(D(ok+bad+1),D(list.length)));const I=await rmInfo100(cid,vid),r=I?await rmRun100(I,{acct:0,pays:0,refs:new Set()}):"";if(r==="ok")ok++;else{bad++;if(r==="pdf"||r==="busy"||r==="desk"||r==="no"){bad=list.length-ok;break}}}
 // orders that were only waiting for their pieces and are complete now
 await loadSord();const g=new Set(sord.filter(o=>o.setl&&recvCount(o)>=ordPieces(o)).map(o=>o.id));if(g.size)await rmOrders100(g,new Set(),new Set(),new Set());return{ok,bad}}
async function rmOld100(){if(rmOn100)return;if(!canRm100()){toast(t("prmNo"));return}if(!hasWV()){toast(t("rmDesk"));return}rmOn100=true;
 try{const ms=new Set();for(const c of clients){const d=await cData(c.id);if(d.acct)d.acct.invs.forEach(v=>{if(v.status==="closed")ms.add(invMo(v))})}const M=[...ms].sort().reverse();if(!M.length){toast(t("noClosedInv"));return}
  const st={ym:M[0],cid:cl.cur||"",list:[]};const pick=await new Promise(async res=>{const m=$("#rmM")||rmBox100("");let seq=0;
   const draw=async()=>{const q=++seq;const L2=await rmOldList100(st.ym,st.cid);if(q!==seq)return;st.list=L2;rmBox100(`<h2>${t("rmOldT")}</h2><p class="hint">${t("rmOldH")}</p><div class="af2"><label class="lbl">${t("rmOldM")}<select data-od="ym">${M.map(x=>`<option value="${x}"${x===st.ym?" selected":""}>${ymLbl(x)}</option>`).join("")}</select></label>
     <label class="lbl">${t("rmOldC")}<select data-od="cid"><option value="">${t("rmOldAll")}</option>${clients.map(c=>`<option value="${esc(c.id)}"${c.id===st.cid?" selected":""}>${esc(c.name)}</option>`).join("")}</select></label></div>
     <p><b>${L2.length?esc(t("rmOldN")(D(L2.length))):t("rmOldNo")}</b></p><div class="dbt"><button class="ghost" data-rx="0">${t("rmBack")}</button><button class="big sm danger" data-rx="1"${L2.length?"":" disabled"}>${t("rmGo")}</button></div>`)};
   const done=v=>{seq=-1;m.hidden=true;m.innerHTML="";m.removeEventListener("click",h);m.removeEventListener("change",ch);document.removeEventListener("keydown",kh,true);res(v)},h=e=>{const b=e.target.closest("[data-rx]");if(b&&!b.disabled)done(b.dataset.rx==="1")},ch=e=>{const k=e.target.dataset.od;if(!k)return;const g=m.querySelector('[data-rx="1"]');if(g)g.disabled=true;st[k]=e.target.value;draw()},kh=e=>{if(e.key==="Escape"){e.preventDefault();e.stopPropagation();done(false)}};
   m.addEventListener("click",h);m.addEventListener("change",ch);document.addEventListener("keydown",kh,true);draw()});
  if(!pick||!st.list.length)return;const r=await rmOldRun100(st.list);audit("old invoices removed",`≤ ${st.ym}: ${r.ok} ok, ${r.bad} failed`);toast(t("rmOldOk")(D(r.ok),r.bad?D(r.bad):0));if(mode==="cl"){if(cl.cur)cl.data=await cData(cl.cur);renderCl()}}finally{rmOn100=false}}
Object.assign(ACT,{invrm:d=>invRemove100(cl.cur,d.id),invrmold:()=>rmOld100()});
// ---- buttons
const rmBtn100=v=>`<button class="ghost sm2 danger2" data-act="invrm" data-id="${esc(v.id)}">${t("rmB")}</button>`;
const rmWrap100=f=>function(){const h=f.apply(this,arguments);if(!HOST||!canRm100()||!cl.data||!cl.data.acct||typeof h!=="string")return h;const I=cl.data.acct.invs,by=no=>I.find(v=>v.status==="closed"&&v.no===+no);
 return h.replace(/(<button [^>]*data-act="(acpdfn|acprintn)" data-no="(\d+)"[^>]*>[^<]*<\/button>)(?!\s*<button [^>]*data-act="(?:acpdfn|invrm)")/g,(m,b,a,no)=>{const v=by(no);return v?b+rmBtn100(v):m})
  .replace(/(<button [^>]*data-act="acarch"[^>]*>[^<]*<\/button>)(?!<button [^>]*data-act="invrm")/,(m,b)=>{const v=I.find(x=>x.status==="open");return(v&&(v.lines.length||v.pays.length||n0(v.disc))?b+rmBtn100(v):b)+`<button class="ghost danger2" data-act="invrmold">${t("rmOldB")}</button>`})};
acctHTML=rmWrap100(acctHTML);acctPastHTML=rmWrap100(acctPastHTML);lastInvHTML=rmWrap100(lastInvHTML);
// ---- order form: note on a locked order, delete with the factory question
const _renderOrdForm100=renderOrdForm;renderOrdForm=function(){const r=_renderOrdForm100.apply(this,arguments),o=ordF,b=$("#ordBody");if(!o||!b||!o.id)return r;
 if(o.setl){if(!b.querySelector(".osetl"))b.insertAdjacentHTML("afterbegin",`<div class="alert orange osetl">🔒 ${t("rmLock")}</div>`);return r}
 const x=b.querySelector('[data-act="onew"]');if(x&&!b.querySelector('[data-act="odel"]')&&recvCount(o)>0)x.insertAdjacentHTML("afterend",`<button class="ghost danger2" data-act="odel">🗑 ${t("oDelB")}</button>`);return r};
ordDelete=async function(){const o=ordF;if(!o||!o.id||!allowed("ord"))return;await loadSord();const cur=sord.find(x=>x.id===o.id);if(!cur)return;if(ordLockedOf(cur)){toast(t("rmLock"));return}
 facacc=await dbGet("facacc",[]);facpr=await dbGet("facpr",{});const F=facacc.filter(r=>r.oid===cur.id),rc=recvCount(cur),shop=cur.cat!=="oth"&&cur.cid;
 if(shop){const d=await cData(cur.cid);if(d.acct&&d.acct.invs.some(v=>v.status==="closed"&&v.lines.some(l=>l.ref===cur.id))){toast(t("oDelNo"));return}}
 let keep=false;if(F.length&&shop){const k=await choose(t("odQ")(D(cur.no),rc?D(rc):0),[t("odY"),t("odN")]);if(k<0)return;keep=k===1}else if(!(await askConfirm(t("oDelQ")(cur.no),t("oDelB"))))return;
 if(hasWV()){if(archBusy)return;archBusy=true;let p=null;try{const nm=`${t("order")} ${IM99.base(cur)}`;p=await archPdf(`${cur.client} — ${t("order")} ${D(cur.no)}`,ordDoc100(cur),"portrait","ar",core.archiveDir||"",`${cur.imf&&cur.imf.d?rootOf99(cur.imf.d):fsafe(cur.client)||"عميل"}/${FN.del}/${nm}`,nm,false)}finally{archBusy=false}if(!p){toast(t("rmPdfFail"));return}}
 if(shop){let no=false;const d=await saveClientFile(cur.cid,d=>{no=false;const A=acctOf(d);if(A.invs.some(v=>v.status==="closed"&&v.lines.some(l=>l.ref===cur.id))){no=true;return false}A.invs.forEach(v=>{v.lines=v.lines.filter(l=>l.ref!==cur.id)})});if(no||!d){toast(t("oDelNo"));return}}
 const one=new Set([cur.id]),none=new Set(),ok=keep?await rmOrders100(none,none,one,none):await rmOrders100(one,one,none,none);if(!ok){toast(t("rmPart"));return}
 if(HOST&&IM99.has(cur))await IM99.run(async()=>{if(keep){const n=sord.find(x=>x.id===cur.id);if(n)await imPlace99(n)}else await imTrash99(cur)});
 audit("order delete",`${cur.no} / ${cur.client} — ${fmt(cur.ctot)}${keep?" (kept at the factory)":""}`);toast(keep?t("odKeep")(D(cur.no)):t("oDelOk")(cur.no));ordF=oBlank();dbSet(uk("odraft"),{},true);renderOrd()};
{const _m=ordMove;ordMove=async function(id){const o=sord.find(x=>x.id===id);if(o&&o.setl){toast(t("rmLock"));return}return _m.apply(this,arguments)}}
{const s=document.createElement("style");s.textContent=`#rmM{position:fixed;inset:0;z-index:117;background:rgba(10,8,2,.6);display:flex;align-items:center;justify-content:center;padding:16px}#rmM[hidden]{display:none}html:not(.classic) #rmM{background:rgba(22,23,42,.35)}
#rmM .pbox{background:var(--card);color:var(--tx);border:1px solid var(--bd);border-radius:18px;padding:20px;width:min(640px,100%);max-height:calc(100vh - 32px);overflow:auto;box-shadow:0 30px 60px -20px rgba(0,0,0,.6)}
#rmM h2{margin:0 0 12px;font-size:19px}#rmM h3{margin:0 0 8px;font-size:16px}#rmM section{border-top:1px solid var(--bd);padding:14px 0 6px}#rmM ul{margin:6px 0 0;padding-inline-start:20px}#rmM li{margin:2px 0}#rmM .hint{margin:8px 0 0;text-align:start}
#rmM .rmseg{display:flex;gap:8px;flex-wrap:wrap}#rmM .rmseg .chp{min-height:40px}#rmM .rmords{display:flex;flex-direction:column;gap:6px;margin-top:10px}#rmM .rmok{font-weight:700;color:var(--ok,#15803d);margin:0 0 12px}#rmM .dbt{margin-top:16px}#rmM .big[disabled]{opacity:.45;cursor:not-allowed}`;document.head.appendChild(s)}
/* ===== v101g (shop build 79, after v100g):
   (1) Removing an invoice removes all its orders, also the ones not received yet: nothing is left waiting at «استلام المصنع».
       The factory account still changes only for the orders ticked in the factory question (its rows do not need the order).
       Deleting one order and keeping it in the factory account works the same way.
   (2) «☑ إزالة أكثر من فاتورة» in the client account: tick several invoices, answer the same questions once, each is removed with its own PDF.
   (3) «🔒 قفل أكثر من فاتورة» on the clients list and Receivables: tick several clients, their open invoices close together
       (each exactly like «قفل الفاتورة», with its PDF). Closing one invoice is unchanged.
   (4) Permissions page, as in the other copies (v85): pages the Manager can open for the Accountant (accessories stock, closed by
       default) and the tabs the Accountant sees in Orders, Clients, Factory, Receiving and Receivables. perms75.x85 {pg:{acm:1}, tb:{ord:{pr:0}}}. ===== */
Object.assign(L.ar,{odKeep:n=>`حُذف الأمر ${n} من حساب العميل، وبقي في حساب المصنع.`,rmManyB:"☑ إزالة أكثر من فاتورة",rmManyT:c=>`اختر الفواتير التي تريد إزالتها — ${c}`,rmManyNext:"التالي",rmManyN:n=>`${n} فاتورة`,rmManyDir:n=>`${n} فاتورة، لكل فاتورة مجلدها`,
 rmManyOk:(a,b)=>`تمت إزالة ${a} فاتورة.${b?` تعذّرت إزالة ${b}.`:""}`,rmManyNone:"لا توجد فواتير يمكن إزالتها.",inv1:n=>`فاتورة ${n}`,
 clMultiB:"🔒 قفل أكثر من فاتورة",clMultiT:"قفل الفواتير المفتوحة",clMultiH:"تُقفل فاتورة كل عميل محدد كما لو ضغطت «قفل الفاتورة» في حسابه، ويُحفظ PDF لكل فاتورة.",clMultiAll:"تحديد الكل",clMultiGo:n=>`قفل ${n} فاتورة`,
 clMultiNo:"لا توجد فواتير مفتوحة بها حركة.",clMultiP:(a,b)=>`جارٍ قفل الفواتير: ${a} من ${b}`,clMultiOk:(a,b)=>`تم قفل ${a} فاتورة.${b?` تعذّر قفل ${b}.`:""}`,clMultiRem:"الباقي",clMultiSum:(n,a)=>`المحدد: ${n} فاتورة — الباقي ${a}`});
Object.assign(L.en,{odKeep:n=>`Order ${n} left the client account and stays in the factory account.`,rmManyB:"☑ Remove several invoices",rmManyT:c=>`Choose the invoices to remove — ${c}`,rmManyNext:"Next",rmManyN:n=>`${n} invoices`,rmManyDir:n=>`${n} invoices, each in its own folder`,
 rmManyOk:(a,b)=>`${a} invoices removed.${b?` ${b} could not be removed.`:""}`,rmManyNone:"No invoices to remove.",inv1:n=>`Invoice ${n}`,
 clMultiB:"🔒 Close several invoices",clMultiT:"Close open invoices",clMultiH:"The invoice of each chosen client closes as with «Close invoice» in his account, and a PDF is saved for each.",clMultiAll:"Select all",clMultiGo:n=>`Close ${n} invoices`,
 clMultiNo:"No open invoices with entries.",clMultiP:(a,b)=>`Closing invoices: ${a} of ${b}`,clMultiOk:(a,b)=>`${a} invoices closed.${b?` ${b} could not be closed.`:""}`,clMultiRem:"Remaining",clMultiSum:(n,a)=>`Chosen: ${n} invoices — remaining ${a}`});
/* ---- (1) every order of a removed invoice leaves; factory rows only by the answer ---- */
let od101=false;
{const _r=rmOrders100;rmOrders100=async function(gone,fac,oth,lock){const g=new Set([...gone,...oth,...lock]),drop=od101?sord.filter(o=>oth.has(o.id)&&IM99.has(o)):[];
 const keep=sord.filter(o=>g.has(o.id)&&!fac.has(o.id));if(keep.length){const K=Object.fromEntries(keep.map(o=>[o.id,o]));const fa=await rmw("facacc",[],a=>{let ch=false;a.forEach(x=>{const o=K[x.oid];if(o&&x.ono==null){x.ono=o.no;x.ocl=o.client;ch=true}});return ch?a:undefined});if(fa)facacc=fa}
 const r=await _r.call(this,g,fac,new Set(),new Set());if(r&&drop.length&&HOST)await IM99.run(async()=>{for(const o of drop)await imTrash99(o)});return r}}
{const _d=ordDelete;ordDelete=async function(){od101=true;try{return await _d.apply(this,arguments)}finally{od101=false}}}
// orders left locked by build 78 leave too, once
async function setl101(){try{await loadSord();const g=new Set(sord.filter(o=>o.setl).map(o=>o.id));if(g.size){await rmOrders100(g,new Set(),new Set(),new Set());audit("removed invoice orders",`${g.size}`)}}catch(e){console.error(e)}}
// factory rows whose order left keep its number and client (ono / ocl)
/* ---- (2) several invoices of one client ---- */
const rmPick101=v=>v.status==="closed"||v.lines.length||v.pays.length||n0(v.disc);
function rmList101(c,A){return new Promise(res=>{const V=A.invs.filter(rmPick101),sel=new Set();
 const draw=()=>{rmBox100(`<h2>${esc(t("rmManyT")(c.name))}</h2><div class="rmords">${V.map(v=>{const T=invTot(v);return`<label class="chkl"><input type="checkbox" data-mv="${esc(v.id)}"${sel.has(v.id)?" checked":""}> ${esc(t("inv1")(D(v.no)))} · ${D(invStart99(v))} · ${t("totAcc")} ${fmt(T.tot)}${v.status==="closed"?"":` · ${esc(t("rmOpenI"))}`}</label>`}).join("")}</div>
  <div class="dbt"><button class="ghost" data-rx="0">${t("rmBack")}</button><button class="big sm" data-rx="1"${sel.size?"":" disabled"}>${t("rmManyNext")} (${D(sel.size)})</button></div>`)};
 const m=$("#rmM")||rmBox100(""),done=v=>{m.hidden=true;m.innerHTML="";m.removeEventListener("click",h);m.removeEventListener("change",ch);document.removeEventListener("keydown",kh,true);res(v)};
 const h=e=>{const b=e.target.closest("[data-rx]");if(b&&!b.disabled)done(b.dataset.rx==="1"?V.filter(v=>sel.has(v.id)).map(v=>v.id):null)},ch=e=>{const i=e.target.dataset.mv;if(i==null)return;if(e.target.checked)sel.add(i);else sel.delete(i);draw();const f=$("#rmM").querySelector(`[data-mv="${i}"]`);if(f)f.focus()},kh=e=>{if(e.key==="Escape"){e.preventDefault();e.stopPropagation();done(null)}};
 m.addEventListener("click",h);m.addEventListener("change",ch);document.addEventListener("keydown",kh,true);draw()})}
{const _e=rmEffects100;rmEffects100=function(I){return I.multi?I.E:_e.apply(this,arguments)}}
async function rmMany101(cid){if(rmOn100)return;if(!canRm100()){toast(t("prmNo"));return}if(!hasWV()){toast(t("rmDesk"));return}rmOn100=true;
 try{const d=await cData(cid),A=acctOf(d),c=clients.find(x=>x.id===cid)||{id:cid,name:cid};if(!A.invs.some(rmPick101)){toast(t("rmManyNone"));return}
  const ids=await rmList101(c,A);if(!ids||!ids.length)return;const L2=[];for(const id of ids){const I=await rmInfo100(cid,id);if(I)L2.push(I)}if(!L2.length)return;
  const sum=k=>r100(L2.reduce((a,I)=>a+n0(I.T[k]),0)),E=[];L2.forEach(I=>_rmE101(I).forEach(x=>E.push(`${t("inv1")(D(I.v.no))}: ${x}`)));
  const M={multi:true,E,c,A,cid,bal:L2[0].bal,closed:L2.every(I=>I.closed),nx:null,O:L2.flatMap(I=>I.O),FO:L2.flatMap(I=>I.FO),T:{lines:sum("lines"),disc:sum("disc"),recv:sum("recv"),rem:0,tot:sum("tot")},
   v:{no:L2.map(I=>I.v.no).join("، "),pays:L2.flatMap(I=>I.v.pays),fd:`${fsafe(c.name)}/_/${t("rmManyDir")(D(L2.length))}`}};
  const S=await rmAsk100(M);if(!S)return;let ok=0,bad=0;const nos=L2.map(I=>I.v.no).sort((a,b)=>b-a);
  for(const no of nos){toast(t("rmRun"));const v=acctOf(await cData(cid)).invs.find(x=>x.no===no),I=v&&await rmInfo100(cid,v.id);if(!I){bad++;continue}
   const r=await rmRun100(I,{acct:S.acct,pays:S.pays,refs:new Set(I.FO.filter(x=>S.refs.has(x.ref)).map(x=>x.ref))});if(r==="ok"||r.startsWith("miss"))ok++;else{bad++;if(r==="pdf"){rmSay100(r,no);break}}}
  toast(t("rmManyOk")(D(ok),bad?D(bad):0));if(mode==="cl"){if(cl.cur===cid)cl.data=await cData(cid);renderCl()}}finally{rmOn100=false}}
const _rmE101=rmEffects100;
/* ---- (3) close several open invoices ---- */
const canClose101=()=>!!me&&allowed("cl")&&(me.role==="accountant"?PERM77.can("cl","close"):me.role==="viewer"?VW81.can("cl","close"):true);
async function close101(cid){const c=clients.find(x=>x.id===cid);let T=null,no=0;const d=await saveClientFile(cid,d=>{const A=acctOf(d),v=openInv(A);if(!(v.lines.length||v.pays.length||n0(v.disc)))return false;
  T=invTot(v);no=v.no;v.status="closed";v.closedAt=new Date().toISOString();v.closedBy=me.username;v.carry=T.rem;A.invs.push(newInv(A,T.rem))});
 if(!d||!T)return false;audit("invoice close",`${c?c.name:cid} #${no}: ${t("totAcc")} ${fmt(T.tot)} / ${t("recv")} ${fmt(T.recv)} / ${t("ownDisc")} ${fmt(T.disc)} / ${t("remain")} ${fmt(T.rem)}`);
 sord.forEach(o=>{if(o.cid===cid)o.locked=true});try{await archiveInvoice(cid,no,true)}catch(e){console.error(e)}return true}
let clmOn101=false;
async function closeMany101(){if(clmOn101)return;if(!canClose101()){toast(t("prmNo"));return}clmOn101=true;
 try{const L2=[];for(const c of clients){const d=await cData(c.id);if(!d.acct)continue;const v=openInv(acctOf(d));if(v.lines.length||v.pays.length||n0(v.disc))L2.push({c,no:v.no,T:invTot(v)})}
  if(!L2.length){toast(t("clMultiNo"));return}const sel=new Set(),pr=canPrice();
  const ids=await new Promise(res=>{const draw=()=>{const s=L2.filter(x=>sel.has(x.c.id));rmBox100(`<h2>${t("clMultiT")}</h2><p class="hint">${t("clMultiH")}</p><label class="chkl"><input type="checkbox" data-ma="1"${sel.size===L2.length?" checked":""}> <b>${t("clMultiAll")}</b></label>
    <div class="rmords">${L2.map(x=>`<label class="chkl"><input type="checkbox" data-mc="${esc(x.c.id)}"${sel.has(x.c.id)?" checked":""}> ${esc(x.c.name)} · ${esc(t("inv1")(D(x.no)))}${pr?` · ${t("clMultiRem")} ${fmt(x.T.rem)}`:""}</label>`).join("")}</div>
    ${pr&&s.length?`<p class="hint">${esc(t("clMultiSum")(D(s.length),fmt(s.reduce((a,x)=>a+x.T.rem,0))))}</p>`:""}<div class="dbt"><button class="ghost" data-rx="0">${t("rmBack")}</button><button class="big sm" data-rx="1"${sel.size?"":" disabled"}>${esc(t("clMultiGo")(D(sel.size)))}</button></div>`)};
   const m=$("#rmM")||rmBox100(""),done=v=>{m.hidden=true;m.innerHTML="";m.removeEventListener("click",h);m.removeEventListener("change",ch);document.removeEventListener("keydown",kh,true);res(v)};
   const h=e=>{const b=e.target.closest("[data-rx]");if(b&&!b.disabled)done(b.dataset.rx==="1"?[...sel]:null)},kh=e=>{if(e.key==="Escape"){e.preventDefault();e.stopPropagation();done(null)}};
   const ch=e=>{const el=e.target;let f=null;if(el.dataset.ma){if(el.checked)L2.forEach(x=>sel.add(x.c.id));else sel.clear();f='[data-ma]'}else if(el.dataset.mc!=null){if(el.checked)sel.add(el.dataset.mc);else sel.delete(el.dataset.mc);f=`[data-mc="${el.dataset.mc}"]`}else return;draw();const g=$("#rmM").querySelector(f);if(g)g.focus()};
   m.addEventListener("click",h);m.addEventListener("change",ch);document.addEventListener("keydown",kh,true);draw()});
  if(!ids||!ids.length)return;let ok=0,bad=0;for(const id of ids){toast(t("clMultiP")(D(ok+bad+1),D(ids.length)));if(await close101(id))ok++;else bad++}
  toast(t("clMultiOk")(D(ok),bad?D(bad):0));if(mode==="cl"){if(cl.cur)cl.data=await cData(cl.cur);renderCl()}else if(mode==="rcv")renderRcv()}finally{clmOn101=false}}
Object.assign(ACT,{invrmmany:()=>rmMany101(cl.cur),clmulti:()=>closeMany101()});Object.assign(KM77,{invrmmany:"invrm",clmulti:"close"});
// buttons
{const _w=acctHTML;acctHTML=function(){const h=_w.apply(this,arguments);if(!HOST||!canRm100()||typeof h!=="string"||h.includes('data-act="invrmmany"'))return h;
 return h.replace(/(<button [^>]*data-act="invrmold"[^>]*>[^<]*<\/button>)/,`$1<button class="ghost danger2" data-act="invrmmany">${t("rmManyB")}</button>`)}}
{const _r=renderCl;renderCl=function(){const r=_r.apply(this,arguments);try{if(!cl.cur&&(cl.tab||"shop")==="shop"&&canClose101()){const b=document.querySelector('#pageView [data-act="cladd"]');if(b&&!document.querySelector('#pageView [data-act="clmulti"]'))b.insertAdjacentHTML("afterend",`<button class="ghost" data-act="clmulti">${t("clMultiB")}</button>`)}}catch(e){}return r}}
{const _r=renderRcv;renderRcv=async function(){const r=await _r.apply(this,arguments);try{if(mode==="rcv"&&rcvSub!=="pm"&&canClose101()){const hb=document.querySelector("#pageView .card .hh .hb");if(hb&&!document.querySelector('#pageView [data-act="clmulti"]'))hb.insertAdjacentHTML("beforeend",`<button class="ghost" data-act="clmulti">${t("clMultiB")}</button>`)}}catch(e){}return r}}
/* ---- (4) permissions: optional pages + tabs (as v85 of the other copies) ---- */
const L101={ar:{tabs:"التابات المسموحة",onlyOne:"يجب أن يبقى تاب واحد على الأقل في الصفحة.",extra:"صفحات تُفتح للمحاسب عند الطلب (مغلقة في الأصل)"},en:{tabs:"Allowed tabs",onlyOne:"At least one tab must stay open on the page.",extra:"Pages opened for the Accountant on request (closed by default)"}};
const T101=k=>(L101[lang]||L101.ar)[k]||L101.ar[k];
const OPT85=["acm"].filter(m=>RT.manager.includes(m)&&!RT.accountant.includes(m));
const TB85={ord:[{k:"list",l:()=>t("oList")},{k:"new",l:()=>t("oNew")},{k:"pr",l:()=>t("oPrices")}],cl:["shop","oth","arch"].map(k=>({k,l:()=>t("clT_"+k).replace(/^\S+\s/,"")})),frc:[{k:"got",l:()=>t("frcGotT")},{k:"rem",l:()=>t("frcRemT")}],
 fac:[{k:"acc",l:()=>t("facAcc")},{k:"pr",l:()=>t("facPr")}],rcv:[{k:"bal",l:()=>t("rcvBal")},{k:"pm",l:()=>t("rcvPMT")}]};
const need1_101=m=>true;
const x85n=o=>{const r={pg:{},tb:{}};const x=o&&o.x85;if(!x||typeof x!=="object")return r;OPT85.forEach(m=>{if(x.pg&&x.pg[m]===1)r.pg[m]=1});
 Object.keys(TB85).forEach(m=>{const s=x.tb&&x.tb[m];if(!s||typeof s!=="object")return;const y={};TB85[m].forEach(({k})=>{if(s[k]===0)y[k]=0});if(Object.keys(y).length)r.tb[m]=y});return r};
{const _n=PERM75.norm;PERM75.norm=function(o){const r=_n.apply(this,arguments);r.x85=x85n(o);return r}}
PERM75.cur=PERM75.norm(PERM75.cur);
const x85=c=>(c||PERM75.cur).x85||{pg:{},tb:{}};
const isAcc85=()=>!!me&&me.role==="accountant";
const tabOk85=(m,k,c)=>{if(!c&&!isAcc85())return true;const s=x85(c).tb[m];return!(s&&s[k]===0)};
const okTabs85=(m,c)=>TB85[m].filter(({k})=>tabOk85(m,k,c)).map(x=>x.k);
{const _c=PERM77.can;PERM77.can=function(m,k,c){if(OPT85.includes(m)&&k==="open")return x85(c).pg[m]===1;return _c.apply(this,arguments)}}
{const _m=PERM77.money;PERM77.money=function(m,c){if(OPT85.includes(m)){if(!c&&(!me||me.role!=="accountant"))return true;return x85(c).pg[m]===1}return _m.apply(this,arguments)}}
{const _p=PERM77.cp;PERM77.cp=function(m){if(OPT85.includes(m)&&isAcc85())return x85().pg[m]===1;return _p.apply(this,arguments)}}
{const _a=apply75;apply75=function(nav){if(isAcc85()){const add=OPT85.filter(m=>x85().pg[m]===1),ord=RT.manager;const r=_a.apply(this,arguments);const cur=RT.accountant.slice();add.forEach(m=>{if(!cur.includes(m))cur.push(m)});
  cur.sort((a,b)=>ord.indexOf(a)-ord.indexOf(b));RT.accountant.splice(0,RT.accountant.length,...cur);try{if(add.length)layout()}catch(e){}return r}return _a.apply(this,arguments)}}
// tabs: keep the current tab allowed, hide the others, refuse the command
const TABV101={ord:["osub",()=>ordSub,v=>{ordSub=v}],cl:["cltab",()=>cl.tab||"shop",v=>{cl.tab=v}],frc:["frcsub",()=>frcSub,v=>{frcSub=v}],fac:["facsub",()=>facSub,v=>{facSub=v}],rcv:["rcvsub",()=>rcvSub,v=>{rcvSub=v}]};
function fixTab101(m){if(!isAcc85())return;const [a,g,s]=TABV101[m],ok=okTabs85(m);if(ok.length&&TB85[m].some(x=>x.k===g())&&!ok.includes(g()))s(ok[0])}
function hideTabs101(m){if(!isAcc85())return;const a=TABV101[m][0];document.querySelectorAll(`#pageView [data-act="${a}"]`).forEach(b=>{if(TB85[m].some(x=>x.k===b.dataset.v)&&!tabOk85(m,b.dataset.v))b.remove()})}
[["ord","renderOrd"],["cl","renderCl"],["frc","drawFrc"],["fac","drawFac"],["rcv","renderRcv"]].forEach(([m,fn])=>{const f=window[fn]||eval(fn);const w=function(){fixTab101(m);const r=f.apply(this,arguments);if(r&&typeof r.then==="function")return r.then(x=>{hideTabs101(m);return x});hideTabs101(m);return r};
 if(fn==="renderOrd")renderOrd=w;else if(fn==="renderCl")renderCl=w;else if(fn==="drawFrc")drawFrc=w;else if(fn==="drawFac")drawFac=w;else renderRcv=w});
Object.keys(TABV101).forEach(m=>{const a=TABV101[m][0],f=ACT[a];if(f)ACT[a]=function(d){if(isAcc85()&&d&&TB85[m].some(x=>x.k===d.v)&&!tabOk85(m,d.v)){toast(t("prmNo"));return}return f.apply(this,arguments)}});
// the Manager's table
{const _r=renderPrm75;renderPrm75=function(){const r=_r.apply(this,arguments);try{const tb=$("#prm75 table.p77 tbody");if(!tb)return r;const c=PERM75.mgr||PERM75.norm({}),ncol=COLS77.length+3;
 if(OPT85.length&&!tb.querySelector(".p85h"))tb.insertAdjacentHTML("beforeend",`<tr class="p85h"><th colspan="${ncol}">${esc(T101("extra"))}</th></tr>`+OPT85.map(m=>{const on=x85(c).pg[m]===1;
  return`<tr class="${on?"":"p77shut"}" data-p85row="${m}"><th>${TD[m]?TD[m][0]:""} ${esc(TD[m]?t(TD[m][1]):m)}</th><td><label class="p77c${on?"":" off"}"><input type="checkbox" data-p85pg="${m}"${on?" checked":""}></label></td>${`<td class="p77na">—</td>`.repeat(COLS77.length-1)}<td class="p77na">—</td><td class="p77na">—</td></tr>`}).join(""));
 Object.keys(TB85).forEach(m=>{const ob=tb.querySelector(`[data-p77="${m}"][data-k="open"]`),row=ob?ob.closest("tr"):null;if(!row||(row.nextElementSibling&&row.nextElementSibling.classList.contains("p85t")))return;
  row.insertAdjacentHTML("afterend",`<tr class="p85t"><td colspan="${ncol}"><span class="p85l">${esc(T101("tabs"))}:</span>${TB85[m].map(({k,l})=>{const on=tabOk85(m,k,c);return`<label class="p85c${on?"":" off"}"><input type="checkbox" data-p85tb="${m}" data-k="${k}"${on?" checked":""}>${esc(l())}</label>`}).join("")}</td></tr>`)})}catch(e){console.error(e)}return r}}
document.addEventListener("change",async e=>{const el=e.target;if(!el||!el.dataset||mode!=="prm"||!isMgr())return;const pg=el.dataset.p85pg,tbm=el.dataset.p85tb;if(!pg&&!tbm)return;
 e.stopImmediatePropagation();const on=el.checked,k=el.dataset.k;let refused=false;
 const nv=await rmw("perms75",{},cur=>{const c=PERM75.norm(cur);const x=c.x85;if(pg){if(on)x.pg[pg]=1;else delete x.pg[pg]}
  else{const s=x.tb[tbm]=x.tb[tbm]||{};if(on)delete s[k];else{s[k]=0;if(need1_101(tbm)&&!okTabs85(tbm,c).length){refused=true;return undefined}}if(!Object.keys(s).length)delete x.tb[tbm]}return c});
 if(refused){toast(T101("onlyOne"));renderPrm75();return}if(!nv){renderPrm75();return}
 PERM75.mgr=PERM75.norm(nv);const lb=pg?(TD[pg]?t(TD[pg][1]):pg):(TD[tbm]?t(TD[tbm][1]):tbm)+" — "+((TB85[tbm].find(x=>x.k===k)||{}).l||(()=>k))();
 audit("accountant permissions",`${lb}: ${T7(on?"off":"on")} → ${T7(on?"on":"off")}`);toast(t("prmSaved"));RS77.dirty=true;renderPrm75();
 const f=document.querySelector(pg?`#prm75 [data-p85pg="${pg}"]`:`#prm75 [data-p85tb="${tbm}"][data-k="${k}"]`);if(f)f.focus()},true);
{const _o=ACT.p77open;if(_o)ACT.p77open=async function(){const r=await _o.apply(this,arguments);try{const nv=await rmw("perms75",{},cur=>{const c=PERM75.norm(cur);if(!Object.keys(c.x85.tb).length&&OPT85.every(m=>c.x85.pg[m]===1))return undefined;OPT85.forEach(m=>c.x85.pg[m]=1);c.x85.tb={};return c});if(nv){PERM75.mgr=PERM75.norm(nv);renderPrm75()}}catch(e){}return r}}
{const st=document.createElement("style");st.textContent=`tr.p85h th{background:rgba(127,127,127,.07);font-size:.85rem;color:var(--mu);text-align:start}
tr.p85t td{text-align:start;white-space:normal;background:rgba(91,141,239,.05)}.p85l{font-size:.82rem;color:var(--mu);margin-inline-end:8px}
.p85c{display:inline-flex;align-items:center;gap:5px;margin:3px 10px 3px 0;padding:3px 9px;border:1px solid var(--bd);border-radius:10px;font-size:.85rem;cursor:pointer}.p85c.off{opacity:.55;text-decoration:line-through}`;document.head.appendChild(st)}
// after login: build 78 orders kept for receiving leave now (Manager / Admin, once per start)
{let done=false;const _s=startSession;startSession=async function(){const r=await _s.apply(this,arguments);try{if(!done&&me&&(me.role==="admin"||me.role==="manager")){done=true;setTimeout(setl101,12000)}}catch(e){}return r}}
/* ===== v102g (all copies, after v101g): PDFs are saved one at a time.
   archPdf keeps one waiting answer (archWait). Two PDFs at the same moment (the month archive that starts after the Manager logs in,
   and closing or removing an invoice) left the first one waiting for ever: the month archive then held archBusy until the program
   was restarted, and every removal answered «busy». Each call now waits for the one before it. ===== */
{let q=Promise.resolve();const _a=archPdf;archPdf=function(){const a=arguments,p=q.then(()=>_a.apply(this,a));q=p.catch(()=>{});return p}}
/* ===== v103g (all copies): screen zoom. The host does the zooming (WebView2 ZoomFactor, kept in zoom.txt next to the data on this PC):
   Ctrl + wheel anywhere (the drawing viewer keeps its own), Ctrl + / Ctrl - / Ctrl 0, and the  - 100% +  buttons at the top. ===== */
{const W=window.chrome&&window.chrome.webview;if(HOST&&W){const L=k=>({ar:{in:"تكبير الشاشة",out:"تصغير الشاشة",r:"الحجم الطبيعي"},en:{in:"Zoom in",out:"Zoom out",r:"Normal size"}}[lang==="ar"?"ar":"en"][k]);
 const st=document.createElement("style");st.textContent=".top .hb{flex-wrap:wrap}.top .hb button{white-space:nowrap}.zm103{display:inline-flex;align-items:center;direction:ltr}.hb .zm103 button{min-width:0;padding-inline:10px;border-radius:0;margin:0}.hb .zm103 button:first-child{border-radius:10px 0 0 10px}.hb .zm103 button:last-child{border-radius:0 10px 10px 0}.hb .zm103 button+button{border-inline-start:0}.hb .zm103 [data-z103='0']{min-width:58px;font-variant-numeric:tabular-nums}";document.head.appendChild(st);
 const hb=document.querySelector("header.top .hb");if(hb)hb.insertAdjacentHTML("beforeend",'<span class="zm103"><button type="button" class="ghost" data-z103="out">−</button><button type="button" class="ghost" data-z103="0">100%</button><button type="button" class="ghost" data-z103="in">+</button></span>');
 const lab=()=>document.querySelectorAll("[data-z103]").forEach(b=>{const s=L({in:"in",out:"out",0:"r"}[b.dataset.z103]);b.title=s;b.setAttribute("aria-label",s)});
 const go=d=>W.postMessage("zoom|"+d);
 document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-z103]");if(b)go(b.dataset.z103)});
 document.addEventListener("keydown",e=>{if(!(e.ctrlKey||e.metaKey)||e.altKey)return;const c=e.code,d=c==="Equal"||c==="NumpadAdd"?"in":c==="Minus"||c==="NumpadSubtract"?"out":c==="Digit0"||c==="Numpad0"?"0":"";if(!d)return;e.preventDefault();e.stopPropagation();go(d)},true);
 // one step per wheel notch; the drawing viewer (it answers the wheel first) keeps its own zoom; a touch-pad pinch adds up to a step
 let ac=0,tm=0;document.addEventListener("wheel",e=>{if(!e.ctrlKey||e.defaultPrevented)return;e.preventDefault();const n=Date.now();if(n-tm>400||ac*e.deltaY<0)ac=0;tm=n;ac+=e.deltaMode?e.deltaY*40:e.deltaY;if(Math.abs(ac)<50)return;go(ac<0?"in":"out");ac=0},{passive:false});
 W.addEventListener("message",e=>{const m=String(e.data||"");if(m.startsWith("zoom|")){const b=document.querySelector('[data-z103="0"]');if(b)b.textContent=m.slice(5)+"%"}});
 const _a=applyLang;applyLang=function(){const r=_a.apply(this,arguments);lab();return r};lab();go("?")}}
(async()=>{const cv=n=>((getComputedStyle(document.documentElement).getPropertyValue(n)||"").match(/url\(["']?(.*?)["']?\)/)||[])[1]||"";logoSrc=cv("--logo-mark");logoW=cv("--logo-mark-w");
 await loadSettings();await loadCore();await loadUsers();document.title=core.company;applyLang();$("#lu").focus()})();

