/* ============================================================
   مكتبة زكرياء: بيانات النسخ، ومنطق المتجر.
   كل النسخ هنا: العناوين، المؤلفون، أرقام الحفظ، المكتبات،
   التراخيص، والروابط. ما كتبيعش إلا النسخة اللي ترخيصها
   كيسمح بالبيع، والباقي كيتحمّل من المكتبة مجاناً.
   ============================================================ */

// ← رقم واتساب مؤقت، بدّله برقمك
const WHATSAPP_NUMBER = "212713147521";

// ← اسم المتجر
const STORE_NAME = "مكتبة زكرياء";

const BOOKS = [
  {
    id: "jami-tirmidhi",
    title: "الجامع الكبير (سنن الترمذي)",
    author: "أبو عيسى الترمذي، ت 279 هجرية (892 ميلادية)",
    authorName: "أبو عيسى الترمذي",
    death: "ت 279 هجرية (892 ميلادية)",
    shelf: "Garrett no. 1322Y",
    folios: "54",
    copied: "516 هـ، دمشق",
    library: "جامعة برينستون، الولايات المتحدة",
    libName: "جامعة برينستون",
    city: "الولايات المتحدة",
    license: "پرينستون ما كتطلبش لا إذن لا رسوم على نشر صور مجموعاتها: «Princeton University Library's Special Collections does not charge any permission or use fees for the publication of images of materials from our collections, nor does it require researchers to obtain its permission for said use. The department does request that its collections be properly cited and images credited.» المخطوط نفسه ملك عام (القرن 13–19). Credit: Courtesy of Princeton University Library",
    kind: "استعمال حر (سياسة پرينستون)",
    link: "https://search.digital-scriptorium.org/catalog/DS17325",
    credit: "Courtesy of Princeton University Library",
    policy: "https://library.princeton.edu/about/policies/special-collections-copyright-credit-and-citation-guidelines",
    sale: true,
    price: 120,
    format: "pdf",
    cover: "leather",
    copy: "الجزء الثاني، نسخ 516 هجرية بدمشق، خط مغربي، 54 ورقة. Garrett no. 1322Y.",
  },
  {
    id: "jami-qurtubi",
    title: "الجامع لأحكام القرآن",
    author: "القرطبي، ت 671 هجرية (1273 ميلادية)",
    authorName: "القرطبي",
    death: "ت 671 هجرية (1273 ميلادية)",
    shelf: "Garrett no. 650H",
    folios: "231",
    copied: "شوال 720 هـ (1320 م)",
    library: "جامعة برينستون، الولايات المتحدة",
    libName: "جامعة برينستون",
    city: "الولايات المتحدة",
    license: "پرينستون ما كتطلبش لا إذن لا رسوم على نشر صور مجموعاتها: «Princeton University Library's Special Collections does not charge any permission or use fees for the publication of images of materials from our collections, nor does it require researchers to obtain its permission for said use. The department does request that its collections be properly cited and images credited.» المخطوط نفسه ملك عام (القرن 13–19). Credit: Courtesy of Princeton University Library",
    kind: "استعمال حر (سياسة پرينستون)",
    link: "https://search.digital-scriptorium.org/catalog/DS2364",
    credit: "Courtesy of Princeton University Library",
    policy: "https://library.princeton.edu/about/policies/special-collections-copyright-credit-and-citation-guidelines",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    copy: "الجزء الثاني، نسخ شوال 720 هجرية (1320 ميلادية)، 231 ورقة. Garrett no. 650H.",
  },
  {
    id: "itqan-suyuti",
    title: "الإتقان في علوم القرآن",
    author: "جلال الدين السيوطي، ت 911 هجرية (1505 ميلادية)",
    authorName: "جلال الدين السيوطي",
    death: "ت 911 هجرية (1505 ميلادية)",
    shelf: "Garrett no. 1232Y",
    folios: "",
    copied: "878 هـ (1474 م)",
    library: "جامعة برينستون، الولايات المتحدة",
    libName: "جامعة برينستون",
    city: "الولايات المتحدة",
    license: "پرينستون ما كتطلبش لا إذن لا رسوم على نشر صور مجموعاتها: «Princeton University Library's Special Collections does not charge any permission or use fees for the publication of images of materials from our collections, nor does it require researchers to obtain its permission for said use. The department does request that its collections be properly cited and images credited.» المخطوط نفسه ملك عام (القرن 13–19). Credit: Courtesy of Princeton University Library",
    kind: "استعمال حر (سياسة پرينستون)",
    link: "https://search.digital-scriptorium.org/catalog/DS26484",
    credit: "Courtesy of Princeton University Library",
    policy: "https://library.princeton.edu/about/policies/special-collections-copyright-credit-and-citation-guidelines",
    sale: true,
    price: 80,
    format: "pdf",
    cover: "madder",
    copy: "نسخ 878 هجرية (1474 ميلادية)، أي في حياة المؤلف. Garrett no. 1232Y.",
  },
  {
    id: "mudawwana-sahnun",
    title: "المدونة",
    author: "سحنون بن سعيد التنوخي، ت 240 هجرية (854 ميلادية)",
    authorName: "سحنون بن سعيد التنوخي",
    death: "ت 240 هجرية (854 ميلادية)",
    shelf: "Ar 4835",
    folios: "73",
    copied: "510 هـ (1116 م)، قلعة رباح، الأندلس",
    library: "مكتبة تشستر بيتي، دبلن",
    libName: "مكتبة تشستر بيتي",
    city: "دبلن",
    license: "CC BY 4.0: يُسمح بالاستعمال التجاري بشرط ذكر المصدر — The Board of Trustees, Chester Beatty Library.",
    kind: "CC BY 4.0",
    link: "https://viewer.cbl.ie/viewer/image/Ar_4835/1/",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "leather",
    copy: "نسخ 510 هجرية (1116 ميلادية) بقلعة رباح في الأندلس، 73 ورقة.",
  },
  {
    id: "sahih-bukhari-cbl",
    title: "صحيح البخاري (المجلدان 1 و15)",
    author: "محمد بن إسماعيل البخاري، ت 256 هجرية (870 ميلادية)",
    authorName: "محمد بن إسماعيل البخاري",
    death: "ت 256 هجرية (870 ميلادية)",
    shelf: "Ar 4180",
    folios: "76",
    copied: "نحو 1340-1360 م",
    library: "مكتبة تشستر بيتي، دبلن",
    libName: "مكتبة تشستر بيتي",
    city: "دبلن",
    license: "CC BY 4.0: يُسمح بالاستعمال التجاري بشرط ذكر المصدر — The Board of Trustees, Chester Beatty Library.",
    kind: "CC BY 4.0",
    link: "https://viewer.cbl.ie/viewer/image/Ar_4180/1/",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    copy: "المجلدان 1 و15، نسخ نحو 1340-1360 ميلادية، 76 ورقة.",
  },
  {
    id: "masabih-sunna",
    title: "مصابيح السنة",
    author: "الحسين بن مسعود البغوي، ت 516 هجرية (1122 ميلادية)",
    authorName: "الحسين بن مسعود البغوي",
    death: "ت 516 هجرية (1122 ميلادية)",
    shelf: "Ar 4326",
    folios: "310",
    copied: "642 هـ (1245 م)",
    library: "مكتبة تشستر بيتي، دبلن",
    libName: "مكتبة تشستر بيتي",
    city: "دبلن",
    license: "CC BY 4.0: يُسمح بالاستعمال التجاري بشرط ذكر المصدر — The Board of Trustees, Chester Beatty Library.",
    kind: "CC BY 4.0",
    link: "https://viewer.cbl.ie/viewer/image/Ar_4326/1/",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "madder",
    copy: "نسخ 642 هجرية (1245 ميلادية)، 310 ورقة.",
  },
  {
    id: "al-mughni-ibn-qudama",
    title: "المغني في الفقه",
    author: "عبد الله بن أحمد بن قدامة، ت 620 هجرية (1223 ميلادية)",
    authorName: "عبد الله بن أحمد بن قدامة",
    death: "ت 620 هجرية (1223 ميلادية)",
    shelf: "Ar 3043",
    folios: "176",
    copied: "696 هـ (1297 م)، المدرسة النظامية ببغداد",
    library: "مكتبة تشستر بيتي، دبلن",
    libName: "مكتبة تشستر بيتي",
    city: "دبلن",
    license: "CC BY 4.0: يُسمح بالاستعمال التجاري بشرط ذكر المصدر — The Board of Trustees, Chester Beatty Library.",
    kind: "CC BY 4.0",
    link: "https://viewer.cbl.ie/viewer/image/Ar_3043/1/",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "leather",
    copy: "نسخ 696 هجرية (1297 ميلادية) في المدرسة النظامية ببغداد، 176 ورقة.",
  },
  {
    id: "al-shifa-iyad",
    title: "الشفا بتعريف حقوق المصطفى",
    author: "عياض بن موسى اليحصبي (القاضي عياض)، ت 544 هجرية (1149 ميلادية)",
    authorName: "القاضي عياض",
    death: "ت 544 هجرية (1149 ميلادية)",
    shelf: "Ar 4203",
    folios: "55",
    copied: "نحو 1350-1370 م",
    library: "مكتبة تشستر بيتي، دبلن",
    libName: "مكتبة تشستر بيتي",
    city: "دبلن",
    license: "CC BY 4.0: يُسمح بالاستعمال التجاري بشرط ذكر المصدر — The Board of Trustees, Chester Beatty Library.",
    kind: "CC BY 4.0",
    link: "https://viewer.cbl.ie/viewer/image/Ar_4203/1/",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    copy: "نسخ نحو 1350-1370 ميلادية، 55 ورقة.",
  },
  {
    id: "sharh-al-jami-al-saghir",
    title: "شرح الجامع الصغير",
    author: "ابن مكي الرازي، ت 599 هجرية",
    authorName: "ابن مكي الرازي",
    death: "ت 599 هجرية",
    shelf: "Ar 3316",
    folios: "102",
    copied: "سماع 668 هـ (1270 م)",
    library: "مكتبة تشستر بيتي، دبلن",
    libName: "مكتبة تشستر بيتي",
    city: "دبلن",
    license: "CC BY 4.0: يُسمح بالاستعمال التجاري بشرط ذكر المصدر — The Board of Trustees, Chester Beatty Library.",
    kind: "CC BY 4.0",
    link: "https://viewer.cbl.ie/viewer/image/Ar_3316/1/",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "ink",
    copy: "عليه سماع سنة 668 هجرية (1270 ميلادية)، 102 ورقة.",
  },
  {
    id: "al-riaya-al-kubra",
    title: "الرعاية الكبرى (الجزء الثاني)",
    author: "أحمد بن حمدان الحراني، ت 695 هجرية (1296 ميلادية)",
    authorName: "أحمد بن حمدان الحراني",
    death: "ت 695 هجرية (1296 ميلادية)",
    shelf: "Ar 3541",
    folios: "279",
    copied: "706 هـ (1306 م)",
    library: "مكتبة تشستر بيتي، دبلن",
    libName: "مكتبة تشستر بيتي",
    city: "دبلن",
    license: "CC BY 4.0: يُسمح بالاستعمال التجاري بشرط ذكر المصدر — The Board of Trustees, Chester Beatty Library.",
    kind: "CC BY 4.0",
    link: "https://viewer.cbl.ie/viewer/image/Ar_3541/1/",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "leather",
    copy: "الجزء الثاني، نسخ 706 هجرية (1306 ميلادية)، 279 ورقة.",
  },
  {
    id: "tafsir-gharib-al-quran",
    title: "تفسير غريب القرآن",
    author: "محمد بن عزيز السجستاني، ت 330 هجرية (942 ميلادية)",
    authorName: "محمد بن عزيز السجستاني",
    death: "ت 330 هجرية (942 ميلادية)",
    shelf: "Ar 3009",
    folios: "67",
    copied: "499 هـ (1106 م)",
    library: "مكتبة تشستر بيتي، دبلن",
    libName: "مكتبة تشستر بيتي",
    city: "دبلن",
    license: "CC BY 4.0: يُسمح بالاستعمال التجاري بشرط ذكر المصدر — The Board of Trustees, Chester Beatty Library.",
    kind: "CC BY 4.0",
    link: "https://viewer.cbl.ie/viewer/image/Ar_3009/1/",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    copy: "نسخ 499 هجرية (1106 ميلادية)، 67 ورقة.",
  },
  {
    id: "al-iqtirah-ibn-jamaa",
    title: "الاقتراح على علوم الحديث",
    author: "ابن جماعة",
    authorName: "ابن جماعة",
    death: "",
    shelf: "Ar 3149",
    folios: "72",
    copied: "853 هـ (1449 م)",
    library: "مكتبة تشستر بيتي، دبلن",
    libName: "مكتبة تشستر بيتي",
    city: "دبلن",
    license: "CC BY 4.0: يُسمح بالاستعمال التجاري بشرط ذكر المصدر — The Board of Trustees, Chester Beatty Library.",
    kind: "CC BY 4.0",
    link: "https://viewer.cbl.ie/viewer/image/Ar_3149/1/",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "madder",
    copy: "نسخ 853 هجرية (1449 ميلادية)، 72 ورقة.",
  },
  {
    id: "tahrir-al-manqul",
    title: "تحرير المنقول وتهذيب الأصول",
    author: "علي بن سليمان المرداوي، ت 885 هجرية (1480 ميلادية)",
    authorName: "علي بن سليمان المرداوي",
    death: "ت 885 هجرية (1480 ميلادية)",
    shelf: "Ar 5242",
    folios: "39",
    copied: "876 هـ (1472 م)، بخط المؤلف",
    library: "مكتبة تشستر بيتي، دبلن",
    libName: "مكتبة تشستر بيتي",
    city: "دبلن",
    license: "CC BY 4.0: يُسمح بالاستعمال التجاري بشرط ذكر المصدر — The Board of Trustees, Chester Beatty Library.",
    kind: "CC BY 4.0",
    link: "https://viewer.cbl.ie/viewer/image/Ar_5242/1/",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "ink",
    copy: "نسخ 876 هجرية (1472 ميلادية) بخط المؤلف، 39 ورقة.",
  },
  {
    id: "risala-usul-fiqh",
    title: "رسالة في أصول الفقه",
    author: "محمود الخانئ",
    authorName: "محمود الخانئ",
    death: "غير مسجل في سجل المكتبة",
    shelf: "Cod.arab. 2152",
    folios: "18",
    copied: "1092 هـ (1681 م)",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00135403",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    cover: "ink",
    copy: "نسخ 1092 هجرية (1681 ميلادية)، 18 ورقة.",
  },
  {
    id: "mushaf-andalusi",
    title: "مصحف أندلسي",
    author: "نسخة مصحفية مخطوطة",
    authorName: "نسخة مصحفية",
    death: "",
    shelf: "Cod.arab. 1",
    folios: "130",
    copied: "624 هـ (1226 م)، إشبيلية",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00040328",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    cover: "madder",
    copy: "نسخ 624 هجرية (1226 ميلادية) بإشبيلية، 130 ورقة.",
  },
  {
    id: "mushaf-ishrun-juz",
    title: "مصحف، عشرون جزءاً من ثلاثين",
    author: "نسخة مصحفية مخطوطة",
    authorName: "نسخة مصحفية",
    death: "",
    shelf: "Cod.arab. 2603",
    folios: "57",
    copied: "القرن 11 الهجري، شرق إيران",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00037517",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    cover: "leather",
    copy: "عشرون جزءاً من ثلاثين، نسخ القرن الحادي عشر الهجري في شرق إيران، 57 ورقة.",
  },
  {
    id: "mushaf-kufi",
    title: "مصحف بالخط الكوفي",
    author: "نسخة مصحفية مخطوطة",
    authorName: "نسخة مصحفية",
    death: "",
    shelf: "Cod.arab. 2569(1)",
    folios: "40 (الأوراق 1-40 من 198)",
    copied: "القرن 9 الهجري",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00095989",
    sale: true,
    price: 150,
    format: "pdf",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    cover: "parchment",
    copy: "الجزء الأول بالخط الكوفي: الأوراق 1-40 من 198، من القرن التاسع الهجري، 40 ورقة.",
  },
  {
    id: "hilyat-al-abrar",
    title: "حلية الأبرار",
    author: "يحيى بن شرف النووي، ت 676 هجرية (1277 ميلادية)",
    authorName: "يحيى بن شرف النووي",
    death: "ت 676 هجرية (1277 ميلادية)",
    shelf: "Ar 3049",
    folios: "281",
    copied: "706 هـ (1307 م)، دمشق",
    library: "مكتبة تشستر بيتي، دبلن",
    libName: "مكتبة تشستر بيتي",
    city: "دبلن",
    license: "CC BY 4.0: يُسمح بالاستعمال التجاري بشرط ذكر المصدر — The Board of Trustees, Chester Beatty Library.",
    kind: "CC BY 4.0",
    link: "https://viewer.cbl.ie/viewer/image/Ar_3049/1/",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "leather",
    copy: "نسخ 706 هجرية (1307 ميلادية) بدمشق، ووقف عليها تلميذه ابن العطار، 281 ورقة.",
  },
  {
    id: "subul-al-khayrat",
    title: "سبل الخيرات",
    author: "أبو الحسين يحيى بن نجاح بن القلاس القرطبي، ت 422 هجرية",
    authorName: "ابن القلاس القرطبي",
    death: "ت 422 هجرية",
    shelf: "Ar 3107",
    folios: "89",
    copied: "900 هـ (1495 م)",
    library: "مكتبة تشستر بيتي، دبلن",
    libName: "مكتبة تشستر بيتي",
    city: "دبلن",
    license: "CC BY 4.0: يُسمح بالاستعمال التجاري بشرط ذكر المصدر — The Board of Trustees, Chester Beatty Library.",
    kind: "CC BY 4.0",
    link: "https://viewer.cbl.ie/viewer/image/Ar_3107/1/",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    copy: "جمع لأحاديث الصحيحين في الوعظ والإرشاد. نسخها عبد الكريم بن عبد الواسع الفركلي التغفرتي سنة 900 هجرية (1495 ميلادية)، 89 ورقة.",
  },
  {
    id: "al-wujuh-wa-al-nazair",
    title: "الوجوه والنظائر في القرآن",
    author: "هارون بن موسى، ت 170 هجرية (786 ميلادية)",
    authorName: "هارون بن موسى",
    death: "ت 170 هجرية (786 ميلادية)",
    shelf: "Ar 3334",
    folios: "49",
    copied: "533 هـ (1138 م)",
    library: "مكتبة تشستر بيتي، دبلن",
    libName: "مكتبة تشستر بيتي",
    city: "دبلن",
    license: "CC BY 4.0: يُسمح بالاستعمال التجاري بشرط ذكر المصدر — The Board of Trustees, Chester Beatty Library.",
    kind: "CC BY 4.0",
    link: "https://viewer.cbl.ie/viewer/image/Ar_3334/1/",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "madder",
    copy: "نسخ 533 هجرية (1138 ميلادية)، 49 ورقة.",
  },
  {
    id: "ahadith-al-kahhal",
    title: "أحاديث جمعها الكحال",
    author: "الكحال، ت 485 هجرية (1092 ميلادية)",
    authorName: "الكحال",
    death: "ت 485 هجرية (1092 ميلادية)",
    shelf: "Ar 3806",
    folios: "10",
    copied: "708 هـ (1309 م)",
    library: "مكتبة تشستر بيتي، دبلن",
    libName: "مكتبة تشستر بيتي",
    city: "دبلن",
    license: "CC BY 4.0: يُسمح بالاستعمال التجاري بشرط ذكر المصدر — The Board of Trustees, Chester Beatty Library.",
    kind: "CC BY 4.0",
    link: "https://viewer.cbl.ie/viewer/image/Ar_3806/1/",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    note: "السجل يذكر القرن الثاني عشر الميلادي",
    copy: "النسخة مؤرخة 708 هجرية (1309 ميلادية)، 10 ورقات.",
  },
  {
    id: "usul-fiqh-majhul",
    title: "كتاب في أصول الفقه",
    author: "مؤلف مجهول",
    authorName: "مؤلف مجهول",
    death: "",
    shelf: "Ar 4397",
    folios: "203",
    copied: "غير مؤرخ، نحو 1100-1200 م",
    library: "مكتبة تشستر بيتي، دبلن",
    libName: "مكتبة تشستر بيتي",
    city: "دبلن",
    license: "CC BY 4.0: يُسمح بالاستعمال التجاري بشرط ذكر المصدر — The Board of Trustees, Chester Beatty Library.",
    kind: "CC BY 4.0",
    link: "https://viewer.cbl.ie/viewer/image/Ar_4397/1/",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "madder",
    copy: "غير مؤرخ، يُقدَّر بنحو 1100-1200 ميلادية، 203 ورقة.",
  },
  {
    id: "nihayat-al-sual",
    title: "نهاية السؤال في تصحيح الأصول",
    author: "ابن الشاطر، علي بن إبراهيم، ت 777 هجرية (1375 ميلادية)",
    authorName: "ابن الشاطر، علي بن إبراهيم",
    death: "ت 777 هجرية (1375 ميلادية)",
    shelf: "Or. 194",
    folios: "101",
    copied: "غير مسجل",
    library: "مكتبة جامعة لايدن، هولندا",
    libName: "مكتبة جامعة ليدن",
    city: "لايدن",
    license: "ملك عام (Public Domain Mark 1.0): بلا قيود، والبيع مسموح — Universiteitsbibliotheek Leiden.",
    kind: "ملك عام (PDM 1.0)",
    link: "https://digitalcollections.universiteitleiden.nl/view/item/3414305",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "leather",
    copy: "كتاب في أصول علم الفلك وتصحيح نماذجه، لابن الشاطر الفلكي الدمشقي (ت 777 هجرية). 101 ورقة، وتاريخ النسخ غير مسجل في سجل المكتبة.",
  },
  {
    id: "mushaf-juz-leiden",
    title: "مصحف (جزء)",
    author: "نسخة مصحفية مخطوطة",
    authorName: "نسخة مصحفية",
    death: "",
    shelf: "Or. 14.545c",
    folios: "غير مسجل",
    copied: "غير مسجل",
    library: "مكتبة جامعة لايدن، هولندا",
    libName: "مكتبة جامعة ليدن",
    city: "لايدن",
    license: "ملك عام (Public Domain Mark 1.0): بلا قيود، والبيع مسموح — Universiteitsbibliotheek Leiden.",
    kind: "ملك عام (PDM 1.0)",
    link: "https://digitalcollections.universiteitleiden.nl/view/item/1572332",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "ink",
    copy: "جزء من مصحف، وتاريخ النسخ وعدد الأوراق غير مسجلين في سجل المكتبة.",
  },
  {
    id: "mudawwana-ibn-qasim",
    title: "المدونة",
    author: "عبد الرحمن بن القاسم (ابن القاسم)، ت 191 هجرية (807 ميلادية)، عن سحنون",
    authorName: "ابن القاسم",
    death: "ت 191 هجرية (807 ميلادية)",
    shelf: "Garrett no. 900Hq",
    folios: "131",
    copied: "القرن 11 الميلادي",
    library: "جامعة برينستون، الولايات المتحدة",
    libName: "جامعة برينستون",
    city: "الولايات المتحدة",
    license: "پرينستون ما كتطلبش لا إذن لا رسوم على نشر صور مجموعاتها: «Princeton University Library's Special Collections does not charge any permission or use fees for the publication of images of materials from our collections, nor does it require researchers to obtain its permission for said use. The department does request that its collections be properly cited and images credited.» المخطوط نفسه ملك عام (القرن 13–19). Credit: Courtesy of Princeton University Library",
    kind: "استعمال حر (سياسة پرينستون)",
    link: "https://search.digital-scriptorium.org/catalog/DS3056",
    credit: "Courtesy of Princeton University Library",
    policy: "https://library.princeton.edu/about/policies/special-collections-copyright-credit-and-citation-guidelines",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "leather",
    copy: "نسخ القرن الحادي عشر الميلادي على رقّ، 131 ورقة.",
  },
  {
    id: "sunan-abi-dawud-princeton",
    title: "سنن أبي داود",
    author: "أبو داود السجستاني، ت 275 هجرية (889 ميلادية)",
    authorName: "أبو داود السجستاني",
    death: "ت 275 هجرية (889 ميلادية)",
    shelf: "Garrett no. 189Y",
    folios: "300",
    copied: "ربيع الأول 605 هـ",
    library: "جامعة برينستون، الولايات المتحدة",
    libName: "جامعة برينستون",
    city: "الولايات المتحدة",
    license: "پرينستون ما كتطلبش لا إذن لا رسوم على نشر صور مجموعاتها: «Princeton University Library's Special Collections does not charge any permission or use fees for the publication of images of materials from our collections, nor does it require researchers to obtain its permission for said use. The department does request that its collections be properly cited and images credited.» المخطوط نفسه ملك عام (القرن 13–19). Credit: Courtesy of Princeton University Library",
    kind: "استعمال حر (سياسة پرينستون)",
    link: "https://search.digital-scriptorium.org/catalog/DS17323",
    credit: "Courtesy of Princeton University Library",
    policy: "https://library.princeton.edu/about/policies/special-collections-copyright-credit-and-citation-guidelines",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    note: "النسخة ناقصة الأول",
    copy: "نسخ ربيع الأول 605 هجرية، 300 ورقة.",
  },
  {
    id: "risala-ibn-abi-zayd",
    title: "الرسالة",
    author: "ابن الفخار الجذامي (الشارح)، ونص «الرسالة» لابن أبي زيد داخله",
    authorName: "ابن الفخار الجذامي",
    death: "غير معروف",
    shelf: "MS Or 515",
    folios: "204 صفحات",
    copied: "نحو 998 هـ (1590 م)",
    library: "جامعة برينستون، الولايات المتحدة",
    libName: "جامعة برينستون",
    city: "الولايات المتحدة",
    license: "پرينستون ما كتطلبش لا إذن لا رسوم على نشر صور مجموعاتها: «Princeton University Library's Special Collections does not charge any permission or use fees for the publication of images of materials from our collections, nor does it require researchers to obtain its permission for said use. The department does request that its collections be properly cited and images credited.» المخطوط نفسه ملك عام (القرن 13–19). Credit: Courtesy of Princeton University Library",
    kind: "استعمال حر (سياسة پرينستون)",
    link: "https://search.digital-scriptorium.org/catalog/DS6478",
    credit: "Courtesy of Princeton University Library",
    policy: "https://library.princeton.edu/about/policies/special-collections-copyright-credit-and-citation-guidelines",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "madder",
    note: "نسخة ألخميادا: لسان روماني بحروف عربية، وفيها شرح على الرسالة",
    copy: "نسخ نحو 998 هجرية (1590 ميلادية)، 204 صفحات.",
  },
  {
    id: "bidaya-wa-nihaya",
    title: "البداية والنهاية (تاريخ ابن كثير)",
    author: "ابن كثير، ت 774 هجرية (1373 ميلادية)",
    authorName: "ابن كثير",
    death: "ت 774 هجرية (1373 ميلادية)",
    shelf: "Garrett no. 175H",
    folios: "221 و205",
    copied: "889 هـ (1484 م)",
    library: "جامعة برينستون، الولايات المتحدة",
    libName: "جامعة برينستون",
    city: "الولايات المتحدة",
    license: "پرينستون ما كتطلبش لا إذن لا رسوم على نشر صور مجموعاتها: «Princeton University Library's Special Collections does not charge any permission or use fees for the publication of images of materials from our collections, nor does it require researchers to obtain its permission for said use. The department does request that its collections be properly cited and images credited.» المخطوط نفسه ملك عام (القرن 13–19). Credit: Courtesy of Princeton University Library",
    kind: "استعمال حر (سياسة پرينستون)",
    link: "https://search.digital-scriptorium.org/catalog/DS2350",
    credit: "Courtesy of Princeton University Library",
    policy: "https://library.princeton.edu/about/policies/special-collections-copyright-credit-and-citation-guidelines",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "ink",
    copy: "نسخ 889 هجرية (1484 ميلادية)، مجلدان: 221 و205 ورقة.",
  },
  {
    id: "dibaj-al-madhhab",
    title: "الديباج المذهب",
    author: "ابن فرحون، ت 799 هجرية (1397 ميلادية)",
    authorName: "ابن فرحون",
    death: "ت 799 هجرية (1397 ميلادية)",
    shelf: "Garrett no. 204Hq",
    folios: "225",
    copied: "شوال 939 هـ (1533 م)",
    library: "جامعة برينستون، الولايات المتحدة",
    libName: "جامعة برينستون",
    city: "الولايات المتحدة",
    license: "پرينستون ما كتطلبش لا إذن لا رسوم على نشر صور مجموعاتها: «Princeton University Library's Special Collections does not charge any permission or use fees for the publication of images of materials from our collections, nor does it require researchers to obtain its permission for said use. The department does request that its collections be properly cited and images credited.» المخطوط نفسه ملك عام (القرن 13–19). Credit: Courtesy of Princeton University Library",
    kind: "استعمال حر (سياسة پرينستون)",
    link: "https://search.digital-scriptorium.org/catalog/DS29600",
    credit: "Courtesy of Princeton University Library",
    policy: "https://library.princeton.edu/about/policies/special-collections-copyright-credit-and-citation-guidelines",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "leather",
    copy: "نسخ شوال 939 هجرية (1533 ميلادية)، 225 ورقة.",
  },
  {
    id: "kawakib-al-darari",
    title: "الكواكب الدراري في ترتيب مسند أحمد",
    author: "ابن زكنون، ت 837 هجرية (1434 ميلادية)",
    authorName: "ابن زكنون",
    death: "ت 837 هجرية (1434 ميلادية)",
    shelf: "Garrett no. 2604Yq",
    folios: "217",
    copied: "القرن 15-16 الميلادي",
    library: "جامعة برينستون، الولايات المتحدة",
    libName: "جامعة برينستون",
    city: "الولايات المتحدة",
    license: "پرينستون ما كتطلبش لا إذن لا رسوم على نشر صور مجموعاتها: «Princeton University Library's Special Collections does not charge any permission or use fees for the publication of images of materials from our collections, nor does it require researchers to obtain its permission for said use. The department does request that its collections be properly cited and images credited.» المخطوط نفسه ملك عام (القرن 13–19). Credit: Courtesy of Princeton University Library",
    kind: "استعمال حر (سياسة پرينستون)",
    link: "https://search.digital-scriptorium.org/catalog/DS17339",
    credit: "Courtesy of Princeton University Library",
    policy: "https://library.princeton.edu/about/policies/special-collections-copyright-credit-and-citation-guidelines",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    note: "المجلد الثاني، ناقص الآخر",
    copy: "نسخ القرن الخامس عشر أو السادس عشر الميلادي، 217 ورقة.",
  },
  {
    id: "muwatta-shaybani",
    title: "الموطأ، رواية محمد بن الحسن الشيباني",
    author: "مالك بن أنس، ت 179 هجرية (795 ميلادية)",
    authorName: "مالك بن أنس",
    death: "ت 179 هجرية (795 ميلادية)",
    shelf: "Garrett no. 1321Y",
    folios: "100",
    copied: "جمادى الأولى 1292 هـ (1875 م)",
    library: "جامعة برينستون، الولايات المتحدة",
    libName: "جامعة برينستون",
    city: "الولايات المتحدة",
    license: "پرينستون ما كتطلبش لا إذن لا رسوم على نشر صور مجموعاتها: «Princeton University Library's Special Collections does not charge any permission or use fees for the publication of images of materials from our collections, nor does it require researchers to obtain its permission for said use. The department does request that its collections be properly cited and images credited.» المخطوط نفسه ملك عام (القرن 13–19). Credit: Courtesy of Princeton University Library",
    kind: "استعمال حر (سياسة پرينستون)",
    link: "https://search.digital-scriptorium.org/catalog/DS17334",
    credit: "Courtesy of Princeton University Library",
    policy: "https://library.princeton.edu/about/policies/special-collections-copyright-credit-and-citation-guidelines",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "madder",
    copy: "نسخ جمادى الأولى 1292 هجرية (1875 ميلادية)، 100 ورقة.",
  },
  {
    id: "sharh-al-muqarrib",
    title: "شرح المقرب في النحو",
    author: "ابن عصفور الإشبيلي، ت 1265 ميلادية",
    authorName: "ابن عصفور الإشبيلي",
    death: "ت 1265 ميلادية",
    shelf: "Ar 4603",
    folios: "204",
    copied: "1300-1400 م (بلا تاريخ مسجل)",
    library: "مكتبة تشستر بيتي، دبلن",
    libName: "مكتبة تشستر بيتي",
    city: "دبلن",
    license: "مشاع إبداعي — نسب المصنف 4.0 (CC BY 4.0): الاستعمال التجاري مسموح مع ذكر المصدر — Chester Beatty, Dublin",
    kind: "CC BY 4.0",
    link: "https://viewer.cbl.ie/viewer/image/Ar_4603/1/",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "leather",
    credit: "Courtesy of Chester Beatty Library, Dublin",
    copy: "نسخ بين 1300 و1400 ميلادية، بلا تاريخ مسجل في سجل المكتبة، 204 ورقة.",
  },
  {
    id: "al-badi-ibn-khalawayh",
    title: "البديع (في اللغة)",
    author: "ابن خالويه، ت 370 هجرية (980 ميلادية)",
    authorName: "ابن خالويه",
    death: "ت 370 هجرية (980 ميلادية)",
    shelf: "Ar 3051",
    folios: "106",
    copied: "370 هـ (980 م) كما هو مسجل في السجل",
    library: "مكتبة تشستر بيتي، دبلن",
    libName: "مكتبة تشستر بيتي",
    city: "دبلن",
    license: "مشاع إبداعي — نسب المصنف 4.0 (CC BY 4.0): الاستعمال التجاري مسموح مع ذكر المصدر — Chester Beatty, Dublin",
    kind: "CC BY 4.0",
    link: "https://viewer.cbl.ie/viewer/image/Ar_3051/1/",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of Chester Beatty Library, Dublin",
    copy: "التاريخ المسجل في سجل المكتبة: 370 هجرية (980 ميلادية)، 106 ورقة.",
  },
  {
    id: "al-nashr-ibn-al-jazari",
    title: "النشر في القراءات العشر",
    author: "ابن الجزري، ت 833 هجرية (1429 ميلادية)",
    authorName: "ابن الجزري",
    death: "ت 833 هجرية (1429 ميلادية)",
    shelf: "Ar 3141",
    folios: "439",
    copied: "1500-1600 م (بلا تاريخ مسجل)",
    library: "مكتبة تشستر بيتي، دبلن",
    libName: "مكتبة تشستر بيتي",
    city: "دبلن",
    license: "مشاع إبداعي — نسب المصنف 4.0 (CC BY 4.0): الاستعمال التجاري مسموح مع ذكر المصدر — Chester Beatty, Dublin",
    kind: "CC BY 4.0",
    link: "https://viewer.cbl.ie/viewer/image/Ar_3141/1/",
    sale: true,
    price: 120,
    format: "pdf",
    cover: "madder",
    credit: "Courtesy of Chester Beatty Library, Dublin",
    copy: "نسخ بين 1500 و1600 ميلادية، بلا تاريخ مسجل، 439 ورقة.",
  },
  {
    id: "qistas-al-muadala",
    title: "قسطاس المعادلة في علم الجبر والمقابلة",
    author: "الزنجاني، ت 660 هجرية (1262 ميلادية)",
    authorName: "الزنجاني",
    death: "ت 660 هجرية (1262 ميلادية)",
    shelf: "Ar 3927",
    folios: "226",
    copied: "1500-1600 م، إيران",
    library: "مكتبة تشستر بيتي، دبلن",
    libName: "مكتبة تشستر بيتي",
    city: "دبلن",
    license: "مشاع إبداعي — نسب المصنف 4.0 (CC BY 4.0): الاستعمال التجاري مسموح مع ذكر المصدر — Chester Beatty, Dublin",
    kind: "CC BY 4.0",
    link: "https://viewer.cbl.ie/viewer/image/Ar_3927/1/",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "madder",
    credit: "Courtesy of Chester Beatty Library, Dublin",
    copy: "نسخ بين 1500 و1600 ميلادية في إيران، 226 ورقة.",
  },
  {
    id: "al-aqsam-wa-al-khisal",
    title: "كتاب الأقسام والخصال",
    author: "الخفاف، ت حوالي 950 ميلادية",
    authorName: "الخفاف",
    death: "ت حوالي 950 ميلادية",
    shelf: "Ar 5115",
    folios: "43",
    copied: "660 هـ (1262 م)",
    library: "مكتبة تشستر بيتي، دبلن",
    libName: "مكتبة تشستر بيتي",
    city: "دبلن",
    license: "مشاع إبداعي — نسب المصنف 4.0 (CC BY 4.0): الاستعمال التجاري مسموح مع ذكر المصدر — Chester Beatty, Dublin",
    kind: "CC BY 4.0",
    link: "https://viewer.cbl.ie/viewer/image/Ar_5115/1/",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of Chester Beatty Library, Dublin",
    copy: "نسخ 660 هجرية (1262 ميلادية)، 43 ورقة.",
  },
  {
    id: "banat-suad",
    title: "بانت سعاد",
    author: "كعب بن زهير، ت 24 هجرية (645 ميلادية)",
    authorName: "كعب بن زهير",
    death: "ت 24 هجرية (645 ميلادية)",
    shelf: "Ar 4204",
    folios: "17",
    copied: "920 هـ (1514-15 م)، شيراز، بخط محمود بن محمد الشيرازي",
    library: "مكتبة تشستر بيتي، دبلن",
    libName: "مكتبة تشستر بيتي",
    city: "دبلن",
    license: "مشاع إبداعي — نسب المصنف 4.0 (CC BY 4.0): الاستعمال التجاري مسموح مع ذكر المصدر — Chester Beatty, Dublin",
    kind: "CC BY 4.0",
    link: "https://viewer.cbl.ie/viewer/image/Ar_4204/1/",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "ink",
    credit: "Courtesy of Chester Beatty Library, Dublin",
    copy: "نسخ 920 هجرية (1514-15 ميلادية) بشيراز، بخط محمود بن محمد الشيرازي، 17 ورقة.",
  },
  {
    id: "suwar-al-aqalim",
    title: "صور الأقاليم",
    author: "الإصطخري، القرن 4 الهجري",
    authorName: "الإصطخري",
    death: "القرن 4 الهجري",
    shelf: "Ar 3007",
    folios: "205",
    copied: "1200-1300 م",
    library: "مكتبة تشستر بيتي، دبلن",
    libName: "مكتبة تشستر بيتي",
    city: "دبلن",
    license: "مشاع إبداعي — نسب المصنف 4.0 (CC BY 4.0): الاستعمال التجاري مسموح مع ذكر المصدر — Chester Beatty, Dublin",
    kind: "CC BY 4.0",
    link: "https://viewer.cbl.ie/viewer/image/Ar_3007/1/",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "leather",
    credit: "Courtesy of Chester Beatty Library, Dublin",
    copy: "نسخ بين 1200 و1300 ميلادية، 205 ورقة.",
  },
  {
    id: "al-rawd-al-unuf",
    title: "الروض الأنف (شرح السيرة)",
    author: "السهيلي، ت 581 هجرية (1185 ميلادية)",
    authorName: "السهيلي",
    death: "ت 581 هجرية (1185 ميلادية)",
    shelf: "Ar 3294",
    folios: "186",
    copied: "731 هـ (1331 م)، الشام",
    library: "مكتبة تشستر بيتي، دبلن",
    libName: "مكتبة تشستر بيتي",
    city: "دبلن",
    license: "مشاع إبداعي — نسب المصنف 4.0 (CC BY 4.0): الاستعمال التجاري مسموح مع ذكر المصدر — Chester Beatty, Dublin",
    kind: "CC BY 4.0",
    link: "https://viewer.cbl.ie/viewer/image/Ar_3294/1/",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "madder",
    credit: "Courtesy of Chester Beatty Library, Dublin",
    copy: "نسخ 731 هجرية (1331 ميلادية) في الشام، 186 ورقة.",
  },
  {
    id: "uyun-al-tawarikh-19",
    title: "عيون التواريخ، المجلد 19",
    author: "ابن شاكر الكتبي، ت 764 هجرية (1363 ميلادية)",
    authorName: "ابن شاكر الكتبي",
    death: "ت 764 هجرية (1363 ميلادية)",
    shelf: "Ar 4257",
    folios: "226",
    copied: "1350-1400 م (بلا تاريخ مسجل)، دمشق",
    library: "مكتبة تشستر بيتي، دبلن",
    libName: "مكتبة تشستر بيتي",
    city: "دبلن",
    license: "مشاع إبداعي — نسب المصنف 4.0 (CC BY 4.0): الاستعمال التجاري مسموح مع ذكر المصدر — Chester Beatty, Dublin",
    kind: "CC BY 4.0",
    link: "https://viewer.cbl.ie/viewer/image/Ar_4257/1/",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "madder",
    credit: "Courtesy of Chester Beatty Library, Dublin",
    copy: "المجلد 19، نسخ بين 1350 و1400 ميلادية بدمشق، بلا تاريخ مسجل، 226 ورقة.",
  },
  {
    id: "tadhkirat-al-sanhaji",
    title: "تذكرة الإعداد ليوم المعاد",
    author: "الصنهاجي، ت 826 هجرية (1423 ميلادية)",
    authorName: "الصنهاجي",
    death: "ت 826 هجرية (1423 ميلادية)",
    shelf: "Ar 3236",
    folios: "171",
    copied: "856 هـ (1452 م)",
    library: "مكتبة تشستر بيتي، دبلن",
    libName: "مكتبة تشستر بيتي",
    city: "دبلن",
    license: "مشاع إبداعي — نسب المصنف 4.0 (CC BY 4.0): الاستعمال التجاري مسموح مع ذكر المصدر — Chester Beatty, Dublin",
    kind: "CC BY 4.0",
    link: "https://viewer.cbl.ie/viewer/image/Ar_3236/1/",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of Chester Beatty Library, Dublin",
    copy: "نسخ 856 هجرية (1452 ميلادية)، 171 ورقة.",
  },
  {
    id: "diwan-ibn-nubata-2",
    title: "ديوان ابن نباتة، المجلد 2",
    author: "ابن نباتة، ت 768 هجرية (1366 ميلادية)",
    authorName: "ابن نباتة",
    death: "ت 768 هجرية (1366 ميلادية)",
    shelf: "Ar 3813",
    folios: "111",
    copied: "803 هـ (1401 م)، دمياط، بخط ابن دقماق",
    library: "مكتبة تشستر بيتي، دبلن",
    libName: "مكتبة تشستر بيتي",
    city: "دبلن",
    license: "مشاع إبداعي — نسب المصنف 4.0 (CC BY 4.0): الاستعمال التجاري مسموح مع ذكر المصدر — Chester Beatty, Dublin",
    kind: "CC BY 4.0",
    link: "https://viewer.cbl.ie/viewer/image/Ar_3813/1/",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "madder",
    credit: "Courtesy of Chester Beatty Library, Dublin",
    copy: "المجلد 2، نسخ 803 هجرية (1401 ميلادية) بدمياط، بخط ابن دقماق، 111 ورقة.",
  },
  {
    id: "athar-al-bilad-qazwini",
    title: "آثار البلاد وأخبار العباد",
    author: "زكريا القزويني، ت 682 هجرية (1283 ميلادية)",
    authorName: "زكريا القزويني",
    death: "ت 682 هجرية (1283 ميلادية)",
    shelf: "Ar 4163",
    folios: "182",
    copied: "742 هـ (1341 م)، إيران",
    library: "مكتبة تشستر بيتي، دبلن",
    libName: "مكتبة تشستر بيتي",
    city: "دبلن",
    license: "مشاع إبداعي — نسب المصنف 4.0 (CC BY 4.0): الاستعمال التجاري مسموح مع ذكر المصدر — Chester Beatty, Dublin",
    kind: "CC BY 4.0",
    link: "https://viewer.cbl.ie/viewer/image/Ar_4163/1/",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "madder",
    credit: "Courtesy of Chester Beatty Library, Dublin",
    copy: "نسخ 742 هجرية (1341 ميلادية) في إيران، 182 ورقة.",
  },
  {
    id: "tabaqat-al-shuara",
    title: "طبقات الشعراء",
    author: "ابن سلام الجمحي، ت 231 هجرية (845 ميلادية)",
    authorName: "ابن سلام الجمحي",
    death: "ت 231 هجرية (845 ميلادية)",
    shelf: "Ar 3002",
    folios: "69",
    copied: "900-1000 م (بلا تاريخ مسجل)، بغداد",
    library: "مكتبة تشستر بيتي، دبلن",
    libName: "مكتبة تشستر بيتي",
    city: "دبلن",
    license: "مشاع إبداعي — نسب المصنف 4.0 (CC BY 4.0): الاستعمال التجاري مسموح مع ذكر المصدر — Chester Beatty, Dublin",
    kind: "CC BY 4.0",
    link: "https://viewer.cbl.ie/viewer/image/Ar_3002/1/",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of Chester Beatty Library, Dublin",
    copy: "نسخ بين 900 و1000 ميلادية ببغداد، بلا تاريخ مسجل في سجل المكتبة، 69 ورقة.",
  },
  {
    id: "akhbar-al-nisa",
    title: "أخبار النساء",
    author: "المعافري المالقي، ت 626 هجرية (1209 ميلادية)",
    authorName: "المعافري المالقي",
    death: "ت 626 هجرية (1209 ميلادية)",
    shelf: "Ar 3016",
    folios: "107",
    copied: "581 هـ (1185 م) كما هو مسجل؛ التاريخ محل تشكيك، دمشق، بخط علي بن محمد المعافري، خط مغربي",
    library: "مكتبة تشستر بيتي، دبلن",
    libName: "مكتبة تشستر بيتي",
    city: "دبلن",
    license: "مشاع إبداعي — نسب المصنف 4.0 (CC BY 4.0): الاستعمال التجاري مسموح مع ذكر المصدر — Chester Beatty, Dublin",
    kind: "CC BY 4.0",
    link: "https://viewer.cbl.ie/viewer/image/Ar_3016/1/",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "ink",
    credit: "Courtesy of Chester Beatty Library, Dublin",
    copy: "سجل المكتبة يقول 581 هجرية (1185 ميلادية)، دمشق، بخط علي بن محمد المعافري، بخط مغربي، 107 ورقة. تنبيه: هذا التاريخ سابق لوفاة المؤلف (626 هجرية)، فهو محل تشكيك ولا نأخذه كحقيقة.",
  },
  {
    id: "al-tali-al-said",
    title: "الطالع السعيد الجامع أسماء فضلاء الصعيد",
    author: "الأدفوي، ت 748 هجرية (1347 ميلادية)",
    authorName: "الأدفوي",
    death: "ت 748 هجرية (1347 ميلادية)",
    shelf: "Ar 3102",
    folios: "231",
    copied: "740-747 هـ، القاهرة",
    library: "مكتبة تشستر بيتي، دبلن",
    libName: "مكتبة تشستر بيتي",
    city: "دبلن",
    license: "مشاع إبداعي — نسب المصنف 4.0 (CC BY 4.0): الاستعمال التجاري مسموح مع ذكر المصدر — Chester Beatty, Dublin",
    kind: "CC BY 4.0",
    link: "https://viewer.cbl.ie/viewer/image/Ar_3102/1/",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "madder",
    credit: "Courtesy of Chester Beatty Library, Dublin",
    copy: "نسخ بين 740 و747 هجرية بالقاهرة، 231 ورقة.",
  },
  {
    id: "al-fihrist",
    title: "الفهرست",
    author: "ابن النديم، ت 380 هجرية (990 ميلادية)",
    authorName: "ابن النديم",
    death: "ت 380 هجرية (990 ميلادية)",
    shelf: "Ar 3315",
    folios: "119",
    copied: "995-1000 م (بلا تاريخ مسجل)، الموصل احتمالاً؛ نسخة مصححة على نسخة المؤلف",
    library: "مكتبة تشستر بيتي، دبلن",
    libName: "مكتبة تشستر بيتي",
    city: "دبلن",
    license: "مشاع إبداعي — نسب المصنف 4.0 (CC BY 4.0): الاستعمال التجاري مسموح مع ذكر المصدر — Chester Beatty, Dublin",
    kind: "CC BY 4.0",
    link: "https://viewer.cbl.ie/viewer/image/Ar_3315/1/",
    sale: true,
    price: 120,
    format: "pdf",
    cover: "leather",
    credit: "Courtesy of Chester Beatty Library, Dublin",
    copy: "نسخ بين 995 و1000 ميلادية، بلا تاريخ مسجل، والموصل هو المكان المحتمل. النسخة مصححة على نسخة المؤلف، 119 ورقة.",
  },
  {
    id: "nukat-al-ziraf",
    title: "النكت الظراف في الموعظة بذوي العاهات من الأشراف",
    author: "جار الله بن فهد (1486-1547 ميلادية)",
    authorName: "جار الله بن فهد",
    death: "1486-1547 ميلادية",
    shelf: "Ar 3838",
    folios: "59",
    copied: "950 هـ (1543 م)",
    library: "مكتبة تشستر بيتي، دبلن",
    libName: "مكتبة تشستر بيتي",
    city: "دبلن",
    license: "مشاع إبداعي — نسب المصنف 4.0 (CC BY 4.0): الاستعمال التجاري مسموح مع ذكر المصدر — Chester Beatty, Dublin",
    kind: "CC BY 4.0",
    link: "https://viewer.cbl.ie/viewer/image/Ar_3838/1/",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "ink",
    credit: "Courtesy of Chester Beatty Library, Dublin",
    copy: "نسخ 950 هجرية (1543 ميلادية)، 59 ورقة.",
  },
  {
    id: "nihayat-al-asila",
    title: "نهاية السؤال والأمنية في تعلم أعمال الفروسية",
    author: "الأقصارائي، ت 749 هجرية (1348 ميلادية)",
    authorName: "الأقصارائي",
    death: "ت 749 هجرية (1348 ميلادية)",
    shelf: "Ar 5655",
    folios: "319",
    copied: "767 هـ (1366 م)، دمشق",
    library: "مكتبة تشستر بيتي، دبلن",
    libName: "مكتبة تشستر بيتي",
    city: "دبلن",
    license: "مشاع إبداعي — نسب المصنف 4.0 (CC BY 4.0): الاستعمال التجاري مسموح مع ذكر المصدر — Chester Beatty, Dublin",
    kind: "CC BY 4.0",
    link: "https://viewer.cbl.ie/viewer/image/Ar_5655/1/",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "madder",
    credit: "Courtesy of Chester Beatty Library, Dublin",
    copy: "نسخ 767 هجرية (1366 ميلادية) بدمشق، 319 ورقة.",
  },
  {
    id: "qanun-ibn-sina-2",
    title: "كتاب القانون في الطب، الكتاب الثاني (مع إقراباذين ابن ماسويه)",
    author: "ابن سينا، ت 428 هجرية (1037 ميلادية) / ابن ماسويه، ت 857 ميلادية",
    authorName: "ابن سينا / ابن ماسويه",
    death: "ابن سينا: ت 428 هجرية (1037 ميلادية) — ابن ماسويه: ت 857 ميلادية",
    shelf: "Cod.arab. 974",
    folios: "343",
    copied: "1426 م",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00038792",
    sale: true,
    price: 120,
    format: "pdf",
    cover: "leather",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    copy: "الكتاب الثاني من القانون ومعه إقراباذين ابن ماسويه، نسخ 1426 ميلادية، 343 ورقة. النسبة من وصف فهرس المكتبة.",
  },
  {
    id: "qusta-al-balgham",
    title: "كتاب في البلغم لقسطا بن لوقا، ومعه مقالة في الماليخوليا وكتاب المولودين",
    author: "قسطا بن لوقا، ت حوالي 300 هجرية (912 ميلادية)، وإسحاق بن عمران وإسحاق بن حنين",
    authorName: "قسطا بن لوقا وآخرون",
    death: "قسطا بن لوقا: ت حوالي 300 هجرية (912 ميلادية)",
    shelf: "Cod.arab. 805",
    folios: "141",
    copied: "1757 م",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00022359",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    copy: "ثلاثة نصوص في مجلد واحد: البلغم لقسطا بن لوقا، ومقالة في الماليخوليا لإسحاق بن عمران، وكتاب المولودين لإسحاق بن حنين. نسخ 1757 ميلادية، 141 ورقة. النسبة من وصف فهرس المكتبة.",
  },
  {
    id: "majmu-riyadi",
    title: "مجموعة رياضية",
    author: "مؤلف غير معروف",
    authorName: "مؤلف غير معروف",
    death: "غير معروف",
    shelf: "Cod.arab. 2697",
    folios: "214",
    copied: "ربيع الثاني 1142 هـ (1729 م)",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00036526",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "madder",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    copy: "مجموعة في الرياضيات، أحد نصوصها نسخ 1729 ميلادية (ربيع الثاني 1142 هجرية)، 214 ورقة.",
  },
  {
    id: "majmu-khafaji",
    title: "مجموعة أدبية: مقامة رومية وقصائد للخفاجي وغيره، وفيها رسالة عن القهوة",
    author: "شهاب الدين أحمد الخفاجي، ت 1069 هجرية (1659 ميلادية)، وآخرون",
    authorName: "شهاب الدين أحمد الخفاجي وآخرون",
    death: "ت 1069 هجرية (1659 ميلادية)",
    shelf: "Cod.arab. 593",
    folios: "196",
    copied: "1038-1102 هـ (1628-1691 م)",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00028170",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "madder",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    copy: "مجموعة أدبية فيها مقامة رومية وقصائد للخفاجي وغيره، ورسالة عن القهوة. نسخ بين 1038 و1102 هجرية (1628-1691 ميلادية)، 196 ورقة. النسبة من وصف فهرس المكتبة.",
  },
  {
    id: "namadhij-khatt-mir-ali",
    title: "نماذج خطية (نستعليق) بخط حسين علي ومير علي",
    author: "مير علي الهروي (1476-1543 ميلادية)",
    authorName: "مير علي الهروي",
    death: "1476-1543 ميلادية",
    shelf: "Cod.arab. 798",
    folios: "15 صفحة",
    copied: "القرن 16 م",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00165925",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "ink",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    copy: "نماذج خط النستعليق بخط حسين علي ومير علي، من القرن 16 الميلادي، 15 صفحة.",
  },
  {
    id: "mushaf-maghribi-andalusi",
    title: "مصحف بخط مغربي، مكتوب في الأندلس، مع ترجمة إسبانية بين السطور",
    author: "مجهول",
    authorName: "مجهول",
    death: "غير معروف",
    shelf: "Cod.arab. 7",
    folios: "201",
    copied: "جمادى الثانية 924 هـ (1518 م)",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00095984",
    sale: true,
    price: 150,
    format: "pdf",
    cover: "leather",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    copy: "مصحف كامل بخط مغربي أندلسي، مكتوب في الأندلس، وفي هوامشه وبين سطوره ترجمة إسبانية مضافة. نسخ جمادى الثانية 924 هجرية (1518 ميلادية)، 201 ورقة.",
  },
  {
    id: "mushaf-muzakhraf",
    title: "مصحف مزخرف (نسخة فاخرة)",
    author: "مجهول",
    authorName: "مجهول",
    death: "غير معروف",
    shelf: "Cod.arab. 8",
    folios: "228",
    copied: "969 هـ (1561-62 م)",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00052290",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "madder",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    copy: "نسخة فاخرة مزخرفة، نسخ 969 هجرية (1561-62 ميلادية)، 228 ورقة.",
  },
  {
    id: "mushaf-kufi-3",
    title: "مصحف بخط كوفي، الجزء 3 (الأوراق 80-119)",
    author: "مجهول",
    authorName: "مجهول",
    death: "غير معروف",
    shelf: "Cod.arab. 2569(3)",
    folios: "40",
    copied: "القرن 9 الهجري",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00127699",
    sale: true,
    price: 150,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    copy: "بالخط الكوفي، الجزء الثالث: الأوراق 80-119، من القرن التاسع الهجري، 40 ورقة.",
  },
  {
    id: "mushaf-ila-surat-al-masad",
    title: "مصحف إلى سورة المسد",
    author: "مجهول",
    authorName: "مجهول",
    death: "غير معروف",
    shelf: "Cod.arab. 29",
    folios: "437",
    copied: "قبل 1867 م",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00159788",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "leather",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    copy: "مصحف ينتهي عند سورة المسد، نسخ قبل 1867 ميلادية، 437 ورقة.",
  },
  {
    id: "mushaf-2647",
    title: "مصحف",
    author: "مجهول",
    authorName: "مجهول",
    death: "غير معروف",
    shelf: "Cod.arab. 2647",
    folios: "304",
    copied: "1863-1873 م",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00014878",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    copy: "مصحف كامل، نسخ بين 1863 و1873 ميلادية، 304 ورقة.",
  },
  {
    id: "majmu-shiir-maqamat",
    title: "مجموعة شعرية مرتبة على المقامات الموسيقية",
    author: "مؤلف غير معروف",
    authorName: "مؤلف غير معروف",
    death: "غير معروف",
    shelf: "Cod.arab. 590",
    folios: "194",
    copied: "قبل 1847 م",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00047870",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "madder",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    copy: "مجموعة شعرية مرتبة على المقامات الموسيقية، نسخ قبل 1847 ميلادية، 194 ورقة.",
  },
  {
    id: "mushaf-kufi-5",
    title: "مصحف بخط كوفي، الجزء 5 (الأوراق 159-198)",
    author: "مجهول",
    authorName: "مجهول",
    death: "غير معروف",
    shelf: "Cod.arab. 2569(5)",
    folios: "40",
    copied: "القرن 9 الهجري",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00127701",
    sale: true,
    price: 150,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    copy: "بالخط الكوفي، الجزء الخامس: الأوراق 159-198، من القرن التاسع الهجري، 40 ورقة.",
  },
  {
    id: "diwan-ibn-shajir",
    title: "ديوان ابن شاجر",
    author: "ضياء الدين جراح بن حسن ابن شاجر",
    authorName: "ابن شاجر",
    death: "غير مسجل",
    shelf: "Cod.arab. 1233",
    folios: "292",
    copied: "1063 هـ (1653 م)",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00038407",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "ink",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    copy: "نسخ 1063 هجرية (1653 ميلادية)، 292 ورقة.",
  },
  {
    id: "kitab-al-ilm-abu-khaythama",
    title: "كتاب العلم",
    author: "أبو خيثمة زهير بن حرب النسائي، ت 234 هجرية (849 ميلادية)",
    authorName: "أبو خيثمة زهير بن حرب النسائي",
    death: "ت 234 هجرية (849 ميلادية)",
    shelf: "Ar 3491",
    folios: "12",
    copied: "1250-1324 م",
    library: "مكتبة تشستر بيتي، دبلن",
    libName: "مكتبة تشستر بيتي",
    city: "دبلن",
    license: "مشاع إبداعي — نسب المصنف 4.0 (CC BY 4.0): الاستعمال التجاري مسموح مع ذكر المصدر — Chester Beatty, Dublin",
    kind: "CC BY 4.0",
    link: "https://viewer.cbl.ie/viewer/image/Ar_3491/1/",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of Chester Beatty Library, Dublin",
    copy: "نسخ بين 1250 و1324 ميلادية، 12 ورقة.",
  },
  {
    id: "intikhab-samaat-silafi",
    title: "انتخاب أصول السماعات، المجلد 3",
    author: "السلفي، ت 576 هجرية (1180 ميلادية)",
    authorName: "السلفي",
    death: "ت 576 هجرية (1180 ميلادية)",
    shelf: "Ar 3764",
    folios: "9",
    copied: "513 هـ (1119 م)، الإسكندرية، بخط المؤلف",
    library: "مكتبة تشستر بيتي، دبلن",
    libName: "مكتبة تشستر بيتي",
    city: "دبلن",
    license: "مشاع إبداعي — نسب المصنف 4.0 (CC BY 4.0): الاستعمال التجاري مسموح مع ذكر المصدر — Chester Beatty, Dublin",
    kind: "CC BY 4.0",
    link: "https://viewer.cbl.ie/viewer/image/Ar_3764/1/",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "ink",
    credit: "Courtesy of Chester Beatty Library, Dublin",
    copy: "المجلد 3، نسخ 513 هجرية (1119 ميلادية) بالإسكندرية، بخط المؤلف، 9 أوراق.",
  },
  {
    id: "suluk-janadi-1",
    title: "السلوك في طبقات العلماء والملوك، المجلد 1",
    author: "الجندي، ت 732 هجرية (1332 ميلادية)",
    authorName: "الجندي",
    death: "ت 732 هجرية (1332 ميلادية)",
    shelf: "Ar 3110I",
    folios: "132",
    copied: "1054 هـ (1644 م)",
    library: "مكتبة تشستر بيتي، دبلن",
    libName: "مكتبة تشستر بيتي",
    city: "دبلن",
    license: "مشاع إبداعي — نسب المصنف 4.0 (CC BY 4.0): الاستعمال التجاري مسموح مع ذكر المصدر — Chester Beatty, Dublin",
    kind: "CC BY 4.0",
    link: "https://viewer.cbl.ie/viewer/image/Ar_3110I/1/",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "madder",
    credit: "Courtesy of Chester Beatty Library, Dublin",
    copy: "المجلد 1، نسخ 1054 هجرية (1644 ميلادية)، 132 ورقة.",
  },
  {
    id: "anh-al-manaih",
    title: "أهنى المنائح في أسنى المدائح",
    author: "محمود بن سلمان بن فهد، ت 725 هجرية (1325 ميلادية)",
    authorName: "محمود بن سلمان بن فهد",
    death: "ت 725 هجرية (1325 ميلادية)",
    shelf: "Ar 3310",
    folios: "76",
    copied: "1300-1350 م، دمشق",
    library: "مكتبة تشستر بيتي، دبلن",
    libName: "مكتبة تشستر بيتي",
    city: "دبلن",
    license: "مشاع إبداعي — نسب المصنف 4.0 (CC BY 4.0): الاستعمال التجاري مسموح مع ذكر المصدر — Chester Beatty, Dublin",
    kind: "CC BY 4.0",
    link: "https://viewer.cbl.ie/viewer/image/Ar_3310/1/",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "ink",
    credit: "Courtesy of Chester Beatty Library, Dublin",
    copy: "نسخ بين 1300 و1350 ميلادية بدمشق، 76 ورقة.",
  },
  {
    id: "fath-al-mutaal",
    title: "فتح المتعال في مدح النعال",
    author: "المقري، ت 1041 هجرية (1632 ميلادية)، من تلمسان",
    authorName: "المقري",
    death: "ت 1041 هجرية (1632 ميلادية)",
    shelf: "Ar 3113",
    folios: "121",
    copied: "1071 هـ (1661 م)، القاهرة",
    library: "مكتبة تشستر بيتي، دبلن",
    libName: "مكتبة تشستر بيتي",
    city: "دبلن",
    license: "مشاع إبداعي — نسب المصنف 4.0 (CC BY 4.0): الاستعمال التجاري مسموح مع ذكر المصدر — Chester Beatty, Dublin",
    kind: "CC BY 4.0",
    link: "https://viewer.cbl.ie/viewer/image/Ar_3113/1/",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "madder",
    credit: "Courtesy of Chester Beatty Library, Dublin",
    copy: "نسخ 1071 هجرية (1661 ميلادية) بالقاهرة، 121 ورقة.",
  },
  {
    id: "jawahir-jadda",
    title: "الجواهر المعدة في تاريخ جدة",
    author: "الحضراوي، ت 1327 هجرية (1909 ميلادية)",
    authorName: "الحضراوي",
    death: "ت 1327 هجرية (1909 ميلادية)",
    shelf: "Ar 3722",
    folios: "34",
    copied: "1288 هـ (1871 م)",
    library: "مكتبة تشستر بيتي، دبلن",
    libName: "مكتبة تشستر بيتي",
    city: "دبلن",
    license: "مشاع إبداعي — نسب المصنف 4.0 (CC BY 4.0): الاستعمال التجاري مسموح مع ذكر المصدر — Chester Beatty, Dublin",
    kind: "CC BY 4.0",
    link: "https://viewer.cbl.ie/viewer/image/Ar_3722/1/",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of Chester Beatty Library, Dublin",
    copy: "نسخ 1288 هجرية (1871 ميلادية)، 34 ورقة.",
  },
  {
    id: "zubdat-al-amal-makkah",
    title: "زبدة الأعمال وخلاصة الأفعال: أخبار مكة والمسجد الحرام، ومعها سيرة النبي ﷺ",
    author: "علي بن نصر الإسفراييني المكي الشافعي",
    authorName: "الإسفراييني المكي",
    death: "تاريخ الوفاة غير مذكور في السجل",
    shelf: "Ar 3139",
    folios: "149",
    copied: "784 هـ (1382 م)",
    library: "مكتبة تشستر بيتي، دبلن",
    libName: "مكتبة تشستر بيتي",
    city: "دبلن",
    license: "مشاع إبداعي — نسب المصنف 4.0 (CC BY 4.0): الاستعمال التجاري مسموح مع ذكر المصدر — Chester Beatty, Dublin",
    kind: "CC BY 4.0",
    link: "https://viewer.cbl.ie/viewer/image/Ar_3139/1/",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of Chester Beatty Library, Dublin",
    copy: "أخبار مكة والمسجد الحرام، ومعها سيرة النبي ﷺ، وفي النسخة خريطتان. نسخ 784 هجرية (1382 ميلادية)، 149 ورقة.",
  },
  {
    id: "suluk-janadi-2",
    title: "السلوك في طبقات العلماء والملوك، المجلد 2",
    author: "الجندي، ت 732 هجرية (1332 ميلادية)",
    authorName: "الجندي",
    death: "ت 732 هجرية (1332 ميلادية)",
    shelf: "Ar 3110II",
    folios: "201",
    copied: "1051 هـ (1642 م)",
    library: "مكتبة تشستر بيتي، دبلن",
    libName: "مكتبة تشستر بيتي",
    city: "دبلن",
    license: "مشاع إبداعي — نسب المصنف 4.0 (CC BY 4.0): الاستعمال التجاري مسموح مع ذكر المصدر — Chester Beatty, Dublin",
    kind: "CC BY 4.0",
    link: "https://viewer.cbl.ie/viewer/image/Ar_3110II/1/",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "madder",
    credit: "Courtesy of Chester Beatty Library, Dublin",
    copy: "المجلد 2، نسخ 1051 هجرية (1642 ميلادية)، 201 ورقة.",
  },
  {
    id: "suwar-al-kawakib-sufi",
    title: "كتاب صور الكواكب الثابتة",
    author: "عبد الرحمن الصوفي، ت 376 هجرية (986 ميلادية)، بغداد",
    authorName: "عبد الرحمن الصوفي",
    death: "ت 376 هجرية (986 ميلادية)",
    shelf: "Ar 4222",
    folios: "173",
    copied: "1600-1650 م",
    library: "مكتبة تشستر بيتي، دبلن",
    libName: "مكتبة تشستر بيتي",
    city: "دبلن",
    license: "مشاع إبداعي — نسب المصنف 4.0 (CC BY 4.0): الاستعمال التجاري مسموح مع ذكر المصدر — Chester Beatty, Dublin",
    kind: "CC BY 4.0",
    link: "https://viewer.cbl.ie/viewer/image/Ar_4222/1/",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "leather",
    credit: "Courtesy of Chester Beatty Library, Dublin",
    copy: "كتالوغ النجوم الثابتة وأسماؤها ومواقعها، وهو علم فلك لا تنجيم. نسخ بين 1600 و1650 ميلادية، 173 ورقة.",
  },
  {
    id: "anwar-muqtabasa",
    title: "الأنوار المقتبسة من أوار النار (مختارات شعرية)، ومختار من كتاب الحدائق",
    author: "التنوخي الحلبي، ت 643 هجرية (1245 ميلادية)",
    authorName: "التنوخي الحلبي",
    death: "ت 643 هجرية (1245 ميلادية)",
    shelf: "Ar 3968",
    folios: "60",
    copied: "634 هـ (1237 م)، دمشق",
    library: "مكتبة تشستر بيتي، دبلن",
    libName: "مكتبة تشستر بيتي",
    city: "دبلن",
    license: "مشاع إبداعي — نسب المصنف 4.0 (CC BY 4.0): الاستعمال التجاري مسموح مع ذكر المصدر — Chester Beatty, Dublin",
    kind: "CC BY 4.0",
    link: "https://viewer.cbl.ie/viewer/image/Ar_3968/1/",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "ink",
    credit: "Courtesy of Chester Beatty Library, Dublin",
    copy: "مختارات شعرية، ومختار من كتاب الحدائق. نسخ 634 هجرية (1237 ميلادية) بدمشق، 60 ورقة.",
  },
  {
    id: "al-wasit-ghazali",
    title: "الوسيط في الفقه (شافعي)",
    author: "أبو حامد الغزالي، ت 505 هجرية (1111 ميلادية)",
    authorName: "أبو حامد الغزالي",
    death: "ت 505 هجرية (1111 ميلادية)",
    shelf: "Cod.arab. 1281",
    folios: "148",
    copied: "593 هـ (1197 م)",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00037551",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    copy: "كتاب فقه شافعي، نسخ 593 هجرية (1197 ميلادية)، 148 ورقة.",
  },
  {
    id: "mushaf-walters-w552",
    title: "مصحف (الأنعام 6:54 – التوبة 9:79)، خط كوفي عباسي مبكر بتنقيط أحمر",
    author: "مجهول",
    authorName: "مجهول",
    death: "غير معروف",
    shelf: "W.552",
    folios: "161",
    copied: "القرن 3 الهجري، وسط البلاد العربية",
    library: "متحف والترز، بلتيمور",
    libName: "متحف والترز",
    city: "بلتيمور",
    license: "CC0 1.0 (ملك عام): بلا قيود، والاستعمال التجاري والبيع مسموح — The Walters Art Museum.",
    kind: "CC0 1.0",
    link: "https://manuscripts.thewalters.org/manuscript.php?id=W.552",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of The Walters Art Museum, Baltimore",
    copy: "جزء من المصحف من سورة الأنعام 6:54 إلى سورة التوبة 9:79، بخط كوفي عباسي مبكر بحبر بني غامق وتنقيط أحمر، ورؤوس السور بالحبر الذهبي. القرن 3 الهجري (9 ميلادي)، وسط البلاد العربية، 161 ورقة على رق. التجليد الجلدي الأخضر المذهّب أحدث من النسخة نفسها (13هـ / 19م أو بعده).",
  },
  {
    id: "mushaf-walters-w553",
    title: "مصحف (أجزاء من النساء والأنعام والأعراف ويونس)، خط كوفي، صفحة عنوان مزخرفة",
    author: "مجهول",
    authorName: "مجهول",
    death: "غير معروف",
    shelf: "W.553",
    folios: "58",
    copied: "القرن 3 الهجري، وسط البلاد العربية",
    library: "متحف والترز، بلتيمور",
    libName: "متحف والترز",
    city: "بلتيمور",
    license: "CC0 1.0 (ملك عام): بلا قيود، والاستعمال التجاري والبيع مسموح — The Walters Art Museum.",
    kind: "CC0 1.0",
    link: "https://manuscripts.thewalters.org/manuscript.php?id=W.553",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of The Walters Art Museum, Baltimore",
    copy: "أجزاء من سور النساء والأنعام والأعراف ويونس، بخط كوفي عباسي مبكر بتنقيط أحمر وأخضر، داخل إطار مزخرف مذهّب أضيف لاحقاً. القرن 3 الهجري (9 ميلادي)، وسط البلاد العربية، 58 ورقة على رق.",
  },
  {
    id: "mushaf-walters-w557",
    title: "مصحف كامل، خط عباسي جديد، إيران",
    author: "مجهول",
    authorName: "مجهول",
    death: "غير معروف",
    shelf: "W.557",
    folios: "585",
    copied: "القرن 6 الهجري، إيران",
    library: "متحف والترز، بلتيمور",
    libName: "متحف والترز",
    city: "بلتيمور",
    license: "CC0 1.0 (ملك عام): بلا قيود، والاستعمال التجاري والبيع مسموح — The Walters Art Museum.",
    kind: "CC0 1.0",
    link: "https://manuscripts.thewalters.org/manuscript.php?id=W.557",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of The Walters Art Museum, Baltimore",
    copy: "مصحف كامل بخط عباسي جديد (مائل متصل) بحبر بني غامق، والتنقيط أحمر وعلامات التجويد خضراء. يفتتح بلوحة عنوان مزدوجة مذهّبة، ثم لوحة لسورتي الفاتحة والبقرة، ورؤوس السور وعلامات الأحزاب مذهّبة. نسخ في إيران، القرن 6 الهجري (12 ميلادي)، 585 ورقة.",
  },
  {
    id: "mushaf-walters-w563",
    title: "مصحف تيموري كبير مزخرف، شمال الهند",
    author: "مجهول",
    authorName: "مجهول",
    death: "غير معروف",
    shelf: "W.563",
    folios: "1113",
    copied: "القرن 9 الهجري، شمال الهند",
    library: "متحف والترز، بلتيمور",
    libName: "متحف والترز",
    city: "بلتيمور",
    license: "CC0 1.0 (ملك عام): بلا قيود، والاستعمال التجاري والبيع مسموح — The Walters Art Museum.",
    kind: "CC0 1.0",
    link: "https://manuscripts.thewalters.org/manuscript.php?id=W.563",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of The Walters Art Museum, Baltimore",
    copy: "مصحف تيموري كبير بخط محقق ملوّن، مع ترجمة فارسية بين السطور بخط النسخ الأحمر، وشرح في الهوامش، ولوحات عنوان مذهّبة. شمال الهند، القرن 9 الهجري (15 ميلادي)، 1113 ورقة.",
  },
  {
    id: "hashiya-baydawi-kemalpashazade",
    title: "حاشية على تفسير البيضاوي (أنوار التنزيل)",
    author: "كمال باشا زاده، ت 940 هجرية (1533 ميلادية)",
    authorName: "كمال باشا زاده",
    death: "ت 940 هجرية (1533 ميلادية)",
    shelf: "W.584",
    folios: "322",
    copied: "3 ذي الحجة 966 هـ (1558 م)، تركيا",
    library: "متحف والترز، بلتيمور",
    libName: "متحف والترز",
    city: "بلتيمور",
    license: "CC0 1.0 (ملك عام): بلا قيود، والاستعمال التجاري والبيع مسموح — The Walters Art Museum.",
    kind: "CC0 1.0",
    link: "https://manuscripts.thewalters.org/manuscript.php?id=W.584",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of The Walters Art Museum, Baltimore",
    copy: "حاشية على تفسير البيضاوي «أنوار التنزيل»، نسخها عثمان بن منصور عن نسخة المؤلف في 3 ذي الحجة 966 هجرية (1558 ميلادية) بتركيا، بخط تعليق بالحبر الأسود وكلمتي «قال» و«أقول» بالأحمر، مع بداية مذهّبة. 322 ورقة. النسبة من وصف فهرس المكتبة.",
  },
  {
    id: "misbah-munir-fayyumi",
    title: "المصباح المنير في غريب الشرح الكبير",
    author: "أحمد بن محمد المقري الفيومي، ت نحو 770 هجرية (1368 ميلادية)",
    authorName: "المقري الفيومي",
    death: "ت نحو 770 هجرية (1368 ميلادية)",
    shelf: "W.590",
    folios: "311",
    copied: "1 ذي القعدة 1083 هـ (1673 م)، إيران",
    library: "متحف والترز، بلتيمور",
    libName: "متحف والترز",
    city: "بلتيمور",
    license: "CC0 1.0 (ملك عام): بلا قيود، والاستعمال التجاري والبيع مسموح — The Walters Art Museum.",
    kind: "CC0 1.0",
    link: "https://manuscripts.thewalters.org/manuscript.php?id=W.590",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of The Walters Art Museum, Baltimore",
    copy: "معجم في غريب الألفاظ الفقهية، أصله شرح على «فتح العزيز» للرافعي على «الوجيز» للغزالي. نسخ في 1 ذي القعدة 1083 هجرية (1673 ميلادية) بإيران، ثم قوبل على ثلاث نسخ بمكة سنة 1166 هجرية. 311 ورقة.",
  },
  {
    id: "hall-al-mujiz-aqsarai",
    title: "حل الموجز (شرح موجز القانون لابن النفيس)",
    author: "محمد الأقصارائي، ت 779 هجرية (1378 ميلادية)",
    authorName: "محمد الأقصارائي",
    death: "ت 779 هجرية (1378 ميلادية)",
    shelf: "W.588",
    folios: "634",
    copied: "9 ربيع الأول 969 هـ (1561 م)، إيران",
    library: "متحف والترز، بلتيمور",
    libName: "متحف والترز",
    city: "بلتيمور",
    license: "CC0 1.0 (ملك عام): بلا قيود، والاستعمال التجاري والبيع مسموح — The Walters Art Museum.",
    kind: "CC0 1.0",
    link: "https://manuscripts.thewalters.org/manuscript.php?id=W.588",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of The Walters Art Museum, Baltimore",
    copy: "شرح لموجز ابن النفيس في الطب، وهو تلخيص لقانون ابن سينا. نسخه خليل الله إسفراييني في 9 ربيع الأول 969 هجرية (1561 ميلادية) بإيران، وعليه حواشٍ وتصحيحات كثيرة بين السطور وفي الهوامش. 634 ورقة.",
  },
  {
    id: "ajayib-makhluqat-farsi-tusi",
    title: "عجائب المخلوقات (النسخة الفارسية المصورة)",
    author: "زكريا القزويني، ت 682 هجرية (1283 ميلادية)",
    authorName: "زكريا القزويني",
    death: "ت 682 هجرية (1283 ميلادية)",
    shelf: "W.593",
    folios: "481",
    copied: "القرن 10 الهجري (16 ميلادي)، تركيا",
    library: "متحف والترز، بلتيمور",
    libName: "متحف والترز",
    city: "بلتيمور",
    license: "CC0 1.0 (ملك عام): بلا قيود، والاستعمال التجاري والبيع مسموح — The Walters Art Museum.",
    kind: "CC0 1.0",
    link: "https://manuscripts.thewalters.org/manuscript.php?id=W.593",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of The Walters Art Museum, Baltimore",
    copy: "النسخة الفارسية من «عجائب المخلوقات» للقزويني، وضعها شمس الدين محمد الطوسي، وفيها 181 صورة ملوّنة بأحجام مختلفة، مع لوحة مذهّبة باسم المؤلف وبداية مزدوجة مزخرفة. القرن 10 الهجري (16 ميلادي)، تركيا العثمانية. 481 ورقة. النسبة من وصف فهرس المكتبة.",
  },
  {
    id: "anwar-suhayli-kashifi",
    title: "أنوار سهيلي (كليلة ودمنة بالفارسية، مصورة)",
    author: "حسين واعظ الكاشفي، ت 910 هجرية (1504 ميلادية)",
    authorName: "حسين واعظ الكاشفي",
    death: "ت 910 هجرية (1504 ميلادية)",
    shelf: "W.599",
    folios: "398",
    copied: "26 جمادى الأولى 1264 هـ (1847 م)، إيران",
    library: "متحف والترز، بلتيمور",
    libName: "متحف والترز",
    city: "بلتيمور",
    license: "CC0 1.0 (ملك عام): بلا قيود، والاستعمال التجاري والبيع مسموح — The Walters Art Museum.",
    kind: "CC0 1.0",
    link: "https://manuscripts.thewalters.org/manuscript.php?id=W.599",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of The Walters Art Museum, Baltimore",
    copy: "النسخة الفارسية من كليلة ودمنة، كتبها ميرزا رحيم في 26 جمادى الأولى 1264 هجرية (1847 ميلادية) بإيران، وفيها 123 صورة، وتجليد قاجاري أصلي. 398 ورقة. النسبة من وصف فهرس المكتبة.",
  },
  {
    id: "takmila-quduri-ibn-makki",
    title: "التكملة (ذيل على مختصر القدوري في الفقه الحنفي)",
    author: "ابن مكي الرازي، ت 598 هجرية (1201 ميلادية)",
    authorName: "ابن مكي الرازي",
    death: "ت 598 هجرية (1201 ميلادية)",
    shelf: "Cod.arab. 259",
    folios: "169",
    copied: "1190 ميلادية",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00131570",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    copy: "ذيل على «مختصر القدوري» في الفقه الحنفي، جمع فيه المؤلف ما فات القدوري من المسائل. نسخ 1190 ميلادية، 169 ورقة.",
  },
  {
    id: "dustur-risala-shihabiyya",
    title: "دستور في تركيب الأدوية المركبة، ومعه الرسالة الشهابية في الصناعة الطبية",
    author: "ابن أبي البيان، والرسالة لجمال الدين المارديني",
    authorName: "ابن أبي البيان",
    death: "",
    shelf: "Cod.arab. 832",
    folios: "53",
    copied: "13 صفر 1155 هـ (1742 م)",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00005546",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    copy: "مجموعة طبية: «دستور يشتمل على ترتيب الأدوية المركبة المستعملة في أكثر الأمراض» لابن أبي البيان (الأوراق 1-24)، و«الرسالة الشهابية في الصناعة الطبية» لجمال الدين محمد بن إبراهيم المارديني (الأوراق 24ب-53). نسخت في 13 صفر 1155 هجرية (1742 ميلادية)، 53 ورقة. النسبة من وصف فهرس المكتبة.",
  },
  {
    id: "sharh-alfiyyat-ibn-malik-majhul",
    title: "شرح ألفية ابن مالك (مؤلف مجهول)، ومعه لامية الأفعال",
    author: "مجهول",
    authorName: "مجهول",
    death: "غير معروف",
    shelf: "Cod.arab. 723",
    folios: "252",
    copied: "1221-1222 هـ (1806-1808 م)، شمال إفريقيا",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00038559",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    copy: "مجموعة نحوية بخط مغربي: «المقنع في علم أبي مقرع» ومعه «الممتع» (الأوراق 1-21)، ورسالة في النكاح لابن يائمون مع «الجواهر المنصوصة» (22ب-46)، و«شرح ألفية ابن مالك» لمؤلف مجهول (51ب-231)، وأرجوزة في التصريف، و«لامية الأفعال» لابن مالك (242ب). نسخت 1221-1222 هجرية (1806-1808 ميلادية). 252 ورقة.",
  },
  {
    id: "barusaa-razi-ibn-sahl",
    title: "كتاب بروساعة للرازي، وأقرباذين ابن سهل، والقانون الصغير لابن سينا",
    author: "الرازي، وابن سهل، وابن سينا",
    authorName: "الرازي وابن سهل",
    death: "الرازي ت 313 هجرية (925 ميلادية)",
    shelf: "Cod.arab. 808",
    folios: "21 + 13",
    copied: "8 رمضان 741 هـ (1341 م)",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00154556",
    sale: true,
    price: 120,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    copy: "ثلاثة نصوص طبية: «كتاب بروساعة» للرازي (الورقة 1)، و«أقرباذين» ابن سهل (الأوراق 2ب-21)، و13 ورقة ملحقة فيها «القانون الصغير» لابن سينا. نسخت في 8 رمضان 741 هجرية (1341 ميلادية). النسبة من وصف فهرس المكتبة.",
  },
  {
    id: "majmuat-aghaani-arabiyya",
    title: "مجموعة أغانٍ عربية على ألحان مختارات من نحو 24 شاعراً",
    author: "مجهول",
    authorName: "مجهول",
    death: "غير معروف",
    shelf: "Cod.arab. 591",
    folios: "137",
    copied: "قبل 1858 م",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00047872",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    copy: "مجموعة أغانٍ عربية على ألحان مختارات شعرية من نحو 24 شاعراً عربياً، منهم شمس الدين الرملي، وشهاب الدين ابن القرداح، وكمال الدين ابن البارزي، والتلمساني. نسخت قبل 1858 ميلادية، 137 ورقة.",
  },
  {
    id: "tarikh-makin-ibn-amid",
    title: "التاريخ، الجزء الأول",
    author: "المكين بن العميد، ت 1273 ميلادية",
    authorName: "المكين بن العميد",
    death: "ت 1273 ميلادية",
    shelf: "Cod.arab. 376",
    folios: "279",
    copied: "1647 م",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00030225",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    copy: "الجزء الأول من التاريخ العام للمكين بن العميد، من خلق العالم إلى النبي محمد ﷺ. النسخة مكتوبة في عمودين: عمود للنص العربي، وعمود كان معدّاً لترجمة لاتينية وبقي فارغاً. نسخت 1647 ميلادية، 279 صفحة.",
  },
  {
    id: "diwan-ablah",
    title: "ديوان شعر (مدح ورثاء وهجاء)",
    author: "محمد بن بختيار بن عبد الله (أبله)، ت 1183 ميلادية",
    authorName: "أبله",
    death: "ت 1183 ميلادية",
    shelf: "Cod.arab. 1230",
    folios: "83",
    copied: "بلا تاريخ محدد",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00111893",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    copy: "مجموعة قصائد، أكثرها في المدح، وفيها رثاء وهجاء، وفي عناوينها أسماء الممدوحين من القضاة والوزراء، وأحياناً تاريخ نظم القصيدة. 83 ورقة.",
  },
  {
    id: "qamus-arabi-latini",
    title: "قاموس عربي-لاتيني",
    author: "مجهول (جمعه مؤلف مسيحي)",
    authorName: "مجهول",
    death: "غير معروف",
    shelf: "Cod.arab. 906",
    folios: "166",
    copied: "1595 م أو قبل",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00023899",
    sale: true,
    price: 120,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    copy: "قاموس عربي-لاتيني، جمعه مؤلف مسيحي، رتّب فيه الألفاظ العربية حسب شكلها لا حسب جذرها، وأمام كل لفظ معنى لاتيني أو اثنان، وأدخل فيه الأعلام. نسخ 1595 ميلادية أو قبل، 166 ورقة.",
  },
  {
    id: "ghayat-al-amaniyyat-hummayat",
    title: "غاية الأمنيات في معرفة الحميات، ومعه رسالة في الأدوية المركبة",
    author: "مجهول (الرسالة منسوبة إلى الكندي)",
    authorName: "مجهول",
    death: "غير معروف",
    shelf: "Cod.arab. 838",
    folios: "37",
    copied: "1172 هـ (1758 م)",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00154623",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    copy: "رسالة في أمراض الحميات (الأوراق 1-27)، وتليها رسالة في معرفة قوى الأدوية المركبة منسوبة إلى الكندي (الأوراق 28-37)، وفي آخر ورقة جدول بدخول الشمس في البروج ابتداءً من سنة 1793. نسخت 1172 هجرية (1758 ميلادية)، 37 ورقة.",
  },
  {
    id: "majmua-shiriyya-yusuf",
    title: "مجموعة شعرية، فيها قصيدة في مدح يوسف وقصة يوسف وأحاديث",
    author: "مجهول",
    authorName: "مجهول",
    death: "غير معروف",
    shelf: "Cod.arab. 592",
    folios: "36",
    copied: "1077 هـ (1666 م)",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00008709",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    copy: "مجموعة فيها قصيدة في مدح يوسف، والملحمة، وقصة يوسف، وأحاديث. نسخت 1077 هجرية (1666 ميلادية)، 36 ورقة.",
  },
  {
    id: "shifa-walters-w586",
    title: "الشفا بتعريف حقوق المصطفى (نسخة مذهّبة)",
    author: "عياض بن موسى اليحصبي (القاضي عياض)، ت 544 هجرية (1149 ميلادية)",
    authorName: "القاضي عياض",
    death: "ت 544 هجرية (1149 ميلادية)",
    shelf: "W.586",
    folios: "511",
    copied: "16 شوال 1191 هـ (1777 م)، تركيا",
    library: "متحف والترز، بلتيمور",
    libName: "متحف والترز",
    city: "بلتيمور",
    license: "CC0 1.0 (ملك عام): بلا قيود، والاستعمال التجاري والبيع مسموح — The Walters Art Museum.",
    kind: "CC0 1.0",
    link: "https://manuscripts.thewalters.org/manuscript.php?id=W.586",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of The Walters Art Museum, Baltimore",
    copy: "نسخة مذهّبة من «الشفا» في حقوق النبي ﷺ، بخط نسخ تركي بالحبر الأسود وعلامات بالأحمر والذهب. نسخها سليم الرشيد في 16 شوال 1191 هجرية (1777 ميلادية) بتركيا، 511 صفحة، وتجليدها الجلدي معاصر للنسخة.",
  },
  {
    id: "baburnama-walters-w596",
    title: "بابورنامة (مذكرات بابر، النسخة الفارسية المصورة)",
    author: "ظهير الدين محمد بابر، 866-937 هجرية (1483-1530 ميلادية)",
    authorName: "ظهير الدين محمد بابر",
    death: "866-937 هجرية (1483-1530 ميلادية)",
    shelf: "W.596",
    folios: "114",
    copied: "القرن 10 الهجري (16 ميلادي)، الهند المغولية",
    library: "متحف والترز، بلتيمور",
    libName: "متحف والترز",
    city: "بلتيمور",
    license: "CC0 1.0 (ملك عام): بلا قيود، والاستعمال التجاري والبيع مسموح — The Walters Art Museum.",
    kind: "CC0 1.0",
    link: "https://manuscripts.thewalters.org/manuscript.php?id=W.596",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of The Walters Art Museum, Baltimore",
    copy: "مذكرات بابر مؤسس الدولة المغولية الهندية، كتبها بالتترية الشغتائية ثم ترجمت إلى الفارسية. هذه النسخة الفارسية بخط النستعليق جزء من مخطوط مفرّق، نسخ في الهند المغولية في القرن 10 الهجري (16 ميلادي)، 114 ورقة فيها نحو 30 لوحة مصغّرة.",
  },
  {
    id: "miat-kalima-walters-w615",
    title: "مائة كلمة (صد كلمه)، بترجمة فارسية شعرية",
    author: "منسوبة لعلي بن أبي طالب (ت 40 هجرية)، والترجمة لرشيد الدين الوطواط (ت نحو 578 هجرية)",
    authorName: "رشيد الدين الوطواط",
    death: "الوطواط: ت نحو 578 هجرية",
    shelf: "W.615",
    folios: "58",
    copied: "القرن 9 الهجري (15 ميلادي)، إيران",
    library: "متحف والترز، بلتيمور",
    libName: "متحف والترز",
    city: "بلتيمور",
    license: "CC0 1.0 (ملك عام): بلا قيود، والاستعمال التجاري والبيع مسموح — The Walters Art Museum.",
    kind: "CC0 1.0",
    link: "https://manuscripts.thewalters.org/manuscript.php?id=W.615",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of The Walters Art Museum, Baltimore",
    copy: "مائة كلمة منسوبة للإمام علي بن أبي طالب، بترجمة فارسية شعرية (دوبيت) لرشيد الدين الوطواط. الكلمات العربية بخط المحقق الأزرق والثلث الذهبي، والأبيات الفارسية بخط النسخ، وتفتتح بلوحة عنوان مذهّبة. إيران، القرن 9 الهجري (15 ميلادي)، 58 ورقة.",
  },
  {
    id: "qunya-zahidi-ghazmini",
    title: "قنية المنية لتتميم الغنية",
    author: "الزاهدي الغزميني، ت 658 هجرية (1260 ميلادية)",
    authorName: "الزاهدي الغزميني",
    death: "ت 658 هجرية (1260 ميلادية)",
    shelf: "Cod.arab. 288",
    folios: "250",
    copied: "760 هـ (1358-59 م)",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00037020",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    copy: "مختصر لكتاب «منية الفقهاء» لأستاذه بديع، في الفقه الحنفي، وعليه حواشٍ. نسخ 760 هجرية (1358-59 ميلادية)، 250 ورقة.",
  },
  {
    id: "ajayib-makhluqat-qazwini",
    title: "عجائب المخلوقات وغرائب الموجودات",
    author: "زكريا القزويني، ت 682 هجرية (1283 ميلادية)",
    authorName: "زكريا القزويني",
    death: "ت 682 هجرية (1283 ميلادية)",
    shelf: "Cod.arab. 464",
    folios: "212",
    copied: "678 أو 778 هـ (1279-1377 م)",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00045957",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    copy: "كتاب القزويني المشهور في عجائب المخلوقات وغرائب الموجودات. نسخ 678 أو 778 هجرية (1279-1377 ميلادية)، 212 ورقة.",
  },
  {
    id: "mukatabat-qadi-fadil",
    title: "مكاتبات القاضي الفاضل",
    author: "عبد الرحيم بن علي (القاضي الفاضل)، ت 596 هجرية (1200 ميلادية)",
    authorName: "القاضي الفاضل",
    death: "ت 596 هجرية (1200 ميلادية)",
    shelf: "Cod.arab. 402",
    folios: "148",
    copied: "قبل 1858 م",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00052291",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    copy: "مجلد من المراسلات السياسية للقاضي الفاضل، فيه وثائق ديوانية من عهد الخليفة العاضد لدين الله ثم صلاح الدين. نسخ قبل 1858 ميلادية، 148 ورقة.",
  },
  {
    id: "jowhara-sunniyya-ayni",
    title: "الجوهرة السنية في تاريخ الدولة المؤيدية",
    author: "بدر الدين العيني، ت 855 هجرية (1451 ميلادية)",
    authorName: "بدر الدين العيني",
    death: "ت 855 هجرية (1451 ميلادية)",
    shelf: "Cod.arab. 410",
    folios: "54",
    copied: "قبل 1858 م",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00154581",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    copy: "سيرة السلطان الملك المؤيد في نظم، في خمسة أبواب، والفصل الخامس منها ناقص. نسخ قبل 1858 ميلادية، 54 ورقة.",
  },
  {
    id: "tarikh-misr-fakhiri",
    title: "تاريخ مصر في عهد السلطان الناصر (691-741 هـ)",
    author: "بكتاش الفاخري، ت 745 هجرية (1344 ميلادية)",
    authorName: "بكتاش الفاخري",
    death: "ت 745 هجرية (1344 ميلادية)",
    shelf: "Cod.arab. 406",
    folios: "251",
    copied: "بعد 1340 م",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00158190",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    copy: "تاريخ مصر في عهد السلطان الناصر محمد بن قلاوون (691-741 هجرية)، صنفه عدة مؤلفين. نسخ بعد 1340 ميلادية، 251 ورقة.",
  },
  {
    id: "kalila-dimna-1310",
    title: "كليلة ودمنة (نسخة مصورة، نحو 1310 م)",
    author: "عبد الله بن المقفع، ت 142 هجرية (759 ميلادية)",
    authorName: "ابن المقفع",
    death: "ت 142 هجرية (759 ميلادية)",
    shelf: "Cod.arab. 616",
    folios: "129",
    copied: "نحو 1310 م",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00045958",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    copy: "كليلة ودمنة في ترجمة ابن المقفع، نسخة مصورة بـ73 صورة. نسخت نحو 1310 ميلادية، 129 ورقة.",
  },
  {
    id: "kalila-dimna-musawwara",
    title: "كليلة ودمنة (نسخة مصورة، ق16-17 م)",
    author: "عبد الله بن المقفع، ت 142 هجرية (759 ميلادية)",
    authorName: "ابن المقفع",
    death: "ت 142 هجرية (759 ميلادية)",
    shelf: "Cod.arab. 615",
    folios: "120",
    copied: "القرن 16-17 م",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00077202",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    copy: "كليلة ودمنة في ترجمة ابن المقفع، مع زخرفة في أول صفحتين ونحو 100 صورة في النص. نسخت في القرن 16-17 ميلادي، 120 ورقة.",
  },
  {
    id: "mushaf-mamluki-mudhahhab",
    title: "مصحف مملوكي مذهّب",
    author: "مجهول",
    authorName: "مجهول",
    death: "غير معروف",
    shelf: "Cod.arab. 1113",
    folios: "185",
    copied: "790 هـ (1388 م)",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00137309",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    copy: "مصحف كامل مذهّب، نسخ 790 هجرية (1388 ميلادية)، 185 ورقة.",
  },
  {
    id: "zubdat-al-laban-suyuti",
    title: "زبدة اللبن، ومعه الاقتصاد في شرح الكوكب الوقاد",
    author: "جلال الدين السيوطي، ت 911 هجرية (1505 ميلادية)",
    authorName: "السيوطي",
    death: "ت 911 هجرية (1505 ميلادية)",
    shelf: "Cod.arab. 883",
    folios: "12",
    copied: "1049 هـ (1639-40 م)",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00059080",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    copy: "مجموعة: «زبدة اللبن» في فضل اللبن وأسمائه (الأوراق 1-4)، و«الاقتصاد في شرح الكوكب الوقاد» شرح السيوطي على أرجوزة السخاوي (الأوراق 5-12). نسخت 1049 هجرية (1639-40 ميلادية)، 12 ورقة.",
  },
  {
    id: "akhbar-nawahi-misr-abu-makarim",
    title: "أخبار نواحي مصر وأقطاعها (الجزء الأول)",
    author: "أبو المكارم سعد الله بن جرجس، القرن 12 ميلادية",
    authorName: "أبو المكارم سعد الله بن جرجس",
    death: "القرن 12 ميلادية",
    shelf: "Cod.arab. 2570",
    folios: "224",
    copied: "القرن 13-14 ميلادي",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00064866",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    copy: "الجزء الأول من وصف نواحي مصر وأقطاعها، وفيه وصف الكنائس والأديرة في مصر وسيناء وفلسطين والشام والعراق والقسطنطينية. نسخ في القرن 13-14 ميلادي، 224 ورقة.",
  },
  {
    id: "qanun-ibn-sina-3",
    title: "الكتاب الثالث من قانون ابن سينا",
    author: "ابن سينا، ت 428 هجرية (1037 ميلادية)",
    authorName: "ابن سينا",
    death: "ت 428 هجرية (1037 ميلادية)",
    shelf: "Cod.arab. 972",
    folios: "236",
    copied: "بلا تاريخ محدد (بعد 980 م)",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00117521",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    copy: "الكتاب الثالث من «القانون في الطب» لابن سينا، بخط قديم مشبّك يرجّح أنه مغربي أندلسي. بلا تاريخ نسخ محدد، 236 ورقة.",
  },
  {
    id: "zad-al-mudhakkirin-halle",
    title: "زاد المذكرين",
    author: "محمد بن حسن الواعظ",
    authorName: "محمد بن حسن الواعظ",
    death: "",
    shelf: "D Pers. Hs. 1",
    folios: "305",
    copied: "1779 م",
    library: "ULB Sachsen-Anhalt، مجموعة الجمعية الشرقية الألمانية (DMG)، هاله",
    libName: "ULB Sachsen-Anhalt (DMG)",
    city: "هاله",
    license: "CC BY 4.0: يُسمح بالاستعمال والبيع مع ذكر المصدر. Credit: ULB Sachsen-Anhalt، مجموعة الجمعية الشرقية الألمانية (DMG)",
    kind: "CC BY 4.0",
    link: "https://opendata.uni-halle.de/handle/1981185920/41534",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of ULB Sachsen-Anhalt (DMG)",
    copy: "305 ورقة، نسخ 1779 م، فارسي/عربي، في الوعظ والأدب. رقم الحفظ D Pers. Hs. 1.",
  },
  {
    id: "al-fashush-ibn-mammati",
    title: "الفاشوش في أحكام قراقوش",
    author: "ابن مماتي",
    authorName: "ابن مماتي",
    death: "",
    shelf: "D A 17",
    folios: "6",
    copied: "1820 م",
    library: "ULB Sachsen-Anhalt، مجموعة الجمعية الشرقية الألمانية (DMG)، هاله",
    libName: "ULB Sachsen-Anhalt (DMG)",
    city: "هاله",
    license: "CC BY 4.0: يُسمح بالاستعمال والبيع مع ذكر المصدر. Credit: ULB Sachsen-Anhalt، مجموعة الجمعية الشرقية الألمانية (DMG)",
    kind: "CC BY 4.0",
    link: "https://opendata.uni-halle.de/handle/1981185920/105522",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of ULB Sachsen-Anhalt (DMG)",
    copy: "6 ورقات، نسخ 1820 م، في التاريخ والأدب. النسبة في سجل الفهرس للسيوطي وهي غالطة؛ الصواب ابن مماتي. رقم الحفظ D A 17.",
  },
  {
    id: "sharh-mulhat-al-i3rab-ramli",
    title: "شرح ملحة الإعراب",
    author: "ابن رسلان الرملي",
    authorName: "ابن رسلان الرملي",
    death: "",
    shelf: "D Arab. Hs. 83",
    folios: "68",
    copied: "1595 م",
    library: "ULB Sachsen-Anhalt، مجموعة الجمعية الشرقية الألمانية (DMG)، هاله",
    libName: "ULB Sachsen-Anhalt (DMG)",
    city: "هاله",
    license: "CC BY 4.0: يُسمح بالاستعمال والبيع مع ذكر المصدر. Credit: ULB Sachsen-Anhalt، مجموعة الجمعية الشرقية الألمانية (DMG)",
    kind: "CC BY 4.0",
    link: "https://opendata.uni-halle.de/handle/1981185920/94231",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of ULB Sachsen-Anhalt (DMG)",
    copy: "68 ورقة، نسخ 1595 م، في اللغة والنحو. رقم الحفظ D Arab. Hs. 83.",
  },
  {
    id: "risalat-damanhuri-kam-wa-kain",
    title: "رسالتان: «كم وكائن وكذا» وإعراب آيات قرآنية",
    author: "الدمنهوري",
    authorName: "الدمنهوري",
    death: "",
    shelf: "D A 16",
    folios: "9",
    copied: "1231 هـ",
    library: "ULB Sachsen-Anhalt، مجموعة الجمعية الشرقية الألمانية (DMG)، هاله",
    libName: "ULB Sachsen-Anhalt (DMG)",
    city: "هاله",
    license: "CC BY 4.0: يُسمح بالاستعمال والبيع مع ذكر المصدر. Credit: ULB Sachsen-Anhalt، مجموعة الجمعية الشرقية الألمانية (DMG)",
    kind: "CC BY 4.0",
    link: "https://opendata.uni-halle.de/handle/1981185920/105524",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of ULB Sachsen-Anhalt (DMG)",
    copy: "9 ورقات، نسخ 1231 هجرية، في اللغة والتفسير. رقم الحفظ D A 16.",
  },
  {
    id: "tarikh-wassaf-halle",
    title: "تاريخ وصاف",
    author: "وصاف الحضرة، عبد الله بن فضل الله، ت 730 هجرية (1329 ميلادية)",
    authorName: "وصاف الحضرة",
    death: "ت 730 هجرية (1329 ميلادية)",
    shelf: "D Pers. Hs. 14",
    folios: "222",
    copied: "1339 م",
    library: "ULB Sachsen-Anhalt، مجموعة الجمعية الشرقية الألمانية (DMG)، هاله",
    libName: "ULB Sachsen-Anhalt (DMG)",
    city: "هاله",
    license: "CC BY 4.0: يُسمح بالاستعمال والبيع مع ذكر المصدر. Credit: ULB Sachsen-Anhalt، مجموعة الجمعية الشرقية الألمانية (DMG)",
    kind: "CC BY 4.0",
    link: "https://opendata.uni-halle.de/handle/1981185920/103278",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of ULB Sachsen-Anhalt (DMG)",
    copy: "222 ورقة، 25×17 سم، نسخ 1339 م، فارسي، في التاريخ. رقم الحفظ D Pers. Hs. 14.",
  },
  {
    id: "mushaf-halle-12a22",
    title: "القرآن الكريم (مصحف كامل)",
    author: "مصحف",
    authorName: "مصحف",
    death: "",
    shelf: "12 A 22",
    folios: "247",
    copied: "1599 م",
    library: "ULB Sachsen-Anhalt، مجموعة الجمعية الشرقية الألمانية (DMG)، هاله",
    libName: "ULB Sachsen-Anhalt (DMG)",
    city: "هاله",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — ULB Sachsen-Anhalt.",
    kind: "ملك عام (PDM)",
    link: "https://opendata.uni-halle.de/handle/1981185920/114539",
    sale: true,
    price: 120,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of ULB Sachsen-Anhalt",
    copy: "247 ورقة، 21×14 سم، نسخ 1599 م، مجلد بالجلد الكامل، آخر الورقات بالخط العثماني. رقم الحفظ 12 A 22.",
  },
  {
    id: "qanun-ibn-sina-qdl",
    title: "القانون في الطب",
    author: "ابن سينا، ت 428 هجرية (1037 ميلادية)",
    authorName: "ابن سينا",
    death: "ت 428 هجرية (1037 ميلادية)",
    shelf: "Or 5033",
    folios: "645",
    copied: "4 شوال 1069 هـ (1659 م)",
    library: "المكتبة البريطانية (عبر قطر الرقمية)، لندن",
    libName: "المكتبة البريطانية (QDL)",
    city: "لندن",
    license: "ملك عام (Public Domain) حسب بطاقة قطر الرقمية. Credit: Qatar Digital Library / British Library",
    kind: "ملك عام (PD)",
    link: "https://www.qdl.qa/en/archive/81055/vdc_100022857141.0x000001",
    sale: true,
    price: 120,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of Qatar Digital Library / British Library",
    copy: "ff. i+645+i، نسخ 4 شوال 1069 هجرية (1659 م)، رأس مذهّب أزرق/ذهبي، متن بالمداد الأحمر. رقم الحفظ Or 5033.",
  },
  {
    id: "kitab-al-ukar-thaodosius",
    title: "كتاب الأكر",
    author: "ثاودوسيوس",
    authorName: "ثاودوسيوس",
    death: "",
    shelf: "Delhi Arabic 1926",
    folios: "34",
    copied: "القرن 18 م",
    library: "المكتبة البريطانية (عبر قطر الرقمية)، لندن",
    libName: "المكتبة البريطانية (QDL)",
    city: "لندن",
    license: "ملك عام (Public Domain) حسب بطاقة قطر الرقمية. Credit: Qatar Digital Library / British Library",
    kind: "ملك عام (PD)",
    link: "https://www.qdl.qa/en/archive/81055/vdc_100022547806.0x000001",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of Qatar Digital Library / British Library",
    copy: "ff. iii+34+ii، القرن 18 م، في الهندسة والرياضيات، وفيها رسوم هندسية. رقم الحفظ Delhi Arabic 1926.",
  },
  {
    id: "kitab-al-bayzarah-or8187",
    title: "كتاب البيزرة (دليل الصيد بالجوارح)",
    author: "مؤلف مجهول",
    authorName: "مؤلف مجهول",
    death: "",
    shelf: "Or 8187",
    folios: "152",
    copied: "1201 هـ (1787 م)",
    library: "المكتبة البريطانية (عبر قطر الرقمية)، لندن",
    libName: "المكتبة البريطانية (QDL)",
    city: "لندن",
    license: "ملك عام (Public Domain) حسب بطاقة قطر الرقمية. Credit: Qatar Digital Library / British Library",
    kind: "ملك عام (PD)",
    link: "https://www.qdl.qa/en/archive/81055/vdc_100028123593.0x000001",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of Qatar Digital Library / British Library",
    copy: "ff. i+152+i، نسخ 1201 هجرية (1787 م)، في البيزرة والصيد بالجوارح، وفيها رسوم طيور ونباتات. رقم الحفظ Or 8187.",
  },
  {
    id: "thalath-rasail-tibbiyya-or5620",
    title: "ثلاث رسائل طبية (أولها في طب العيون)",
    author: "مؤلف مجهول",
    authorName: "مؤلف مجهول",
    death: "",
    shelf: "Or 5620",
    folios: "",
    copied: "القرن 18 م",
    library: "المكتبة البريطانية (عبر قطر الرقمية)، لندن",
    libName: "المكتبة البريطانية (QDL)",
    city: "لندن",
    license: "ملك عام (Public Domain) حسب بطاقة قطر الرقمية. Credit: Qatar Digital Library / British Library",
    kind: "ملك عام (PD)",
    link: "https://www.qdl.qa/en/archive/81055/vdc_100055600694.0x000001",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of Qatar Digital Library / British Library",
    copy: "القرن 18 م، ثلاث رسائل طبية أولها في طب العيون. رقم الحفظ Or 5620.",
  },
  {
    id: "zahrat-al-as-halle",
    title: "زهرة الآس في أخبار فاس — ويليها: المعجب في تلخيص أخبار المغرب",
    author: "أبو الحسن علي الجزنائي؛ وعبد الواحد المراكشي (ت 647 هجرية)",
    authorName: "الجزنائي والمراكشي",
    death: "المراكشي: ت 647 هجرية",
    shelf: "D A 10",
    folios: "316",
    copied: "1311 هجرية / 1893 م",
    library: "ULB Sachsen-Anhalt، مجموعة الجمعية الشرقية الألمانية (DMG)، هاله",
    libName: "ULB Sachsen-Anhalt (DMG)",
    city: "هاله",
    license: "CC BY 4.0: يُسمح بالاستعمال والبيع مع ذكر المصدر. Credit: ULB Sachsen-Anhalt، مجموعة الجمعية الشرقية الألمانية (DMG)",
    kind: "CC BY 4.0",
    link: "https://opendata.uni-halle.de/handle/1981185920/105523",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of ULB Sachsen-Anhalt (DMG)",
    copy: "316 صفحة (91 + 225)، 19×21 سم، نسخ 1311 هجرية / 1893 م على يد محمد بن عباس، عربي بخط مغربي بمداد أسود وأحمر وأصفر. مجلد واحد فيه كتابان: زهرة الآس في أخبار فاس، ويليها المعجب في تلخيص أخبار المغرب. رقم الحفظ D A 10.",
  },
  {
    id: "futuh-ibn-atham-cbl",
    title: "الفتوح، المجلد الأول",
    author: "ابن أعثم الكوفي، ت نحو 314 هجرية (926 ميلادية)",
    authorName: "ابن أعثم الكوفي",
    death: "ت نحو 314 هجرية (926 م)",
    shelf: "Ar 3272",
    folios: "368 ورقة (736 لوحة)",
    copied: "1194 هجرية / 1780 م",
    library: "مكتبة تشستر بيتي، دبلن",
    libName: "مكتبة تشستر بيتي",
    city: "دبلن",
    license: "ملك عام (Out of Copyright) حسب سجل المكتبة. Credit: The Board of Trustees, Chester Beatty Library",
    kind: "ملك عام (PD)",
    link: "https://viewer.cbl.ie/viewer/image/Ar_3272/1/LOG_0000/",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of Chester Beatty, Dublin",
    copy: "المجلد الأول من «الفتوح»، 736 لوحة (نحو 368 ورقة)، نسخ 1194 هجرية / 1780 م، عربي، في التاريخ. رقم الحفظ Ar 3272.",
  },
  {
    id: "uyun-al-haqaiq-cbl",
    title: "عيون الحقائق وإيضاح الطرائق",
    author: "السيواسي (السماوي)، ت نحو 1280 ميلادية",
    authorName: "السيواسي (السماوي)",
    death: "ت نحو 1280 م",
    shelf: "Ar 4019",
    folios: "76 ورقة (152 لوحة)",
    copied: "بين 1600 و1700 م",
    library: "مكتبة تشستر بيتي، دبلن",
    libName: "مكتبة تشستر بيتي",
    city: "دبلن",
    license: "ملك عام (Out of Copyright) حسب سجل المكتبة. Credit: The Board of Trustees, Chester Beatty Library",
    kind: "ملك عام (PD)",
    link: "https://viewer.cbl.ie/viewer/image/Ar_4019/1/LOG_0000/",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of Chester Beatty, Dublin",
    copy: "152 لوحة (نحو 76 ورقة)، نسخ بين 1600 و1700 م، عربي، في أصول الفقه. رقم الحفظ Ar 4019.",
  },
  {
    id: "kawakib-durriya-busiri-cbl",
    title: "الكواكب الدرية في مدح خير البرية — ويليها تخميس البردة للفيومي",
    author: "البوصيري، ت 1294 ميلادية؛ والتخميس لأحمد الفيومي",
    authorName: "البوصيري والفيومي",
    death: "البوصيري: ت 1294 م",
    shelf: "Ar 4177",
    folios: "37 ورقة (74 لوحة)",
    copied: "حوالي 1350 م",
    library: "مكتبة تشستر بيتي، دبلن",
    libName: "مكتبة تشستر بيتي",
    city: "دبلن",
    license: "ملك عام (Out of Copyright) حسب سجل المكتبة. Credit: The Board of Trustees, Chester Beatty Library",
    kind: "ملك عام (PD)",
    link: "https://viewer.cbl.ie/viewer/image/Ar_4177/1/LOG_0000/",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of Chester Beatty, Dublin",
    copy: "74 لوحة (نحو 37 ورقة)، نسخ حوالي 1350 م، عربي، في المدح النبوي: الكواكب الدرية للبوصيري، ويليها تخميس البردة للفيومي. صفحة الافتتاح مذهّبة بخط الثلث. رقم الحفظ Ar 4177.",
  },
  {
    id: "kawakib-durriya-cbl-4169",
    title: "الكواكب الدرية في مدح خير البرية",
    author: "البوصيري، ت 1294 ميلادية",
    authorName: "البوصيري",
    death: "ت 1294 م",
    shelf: "Ar 4169",
    folios: "35 ورقة (70 لوحة)",
    copied: "877 هجرية / 1472–1473 م",
    library: "مكتبة تشستر بيتي، دبلن",
    libName: "مكتبة تشستر بيتي",
    city: "دبلن",
    license: "ملك عام (Out of Copyright) حسب سجل المكتبة. Credit: The Board of Trustees, Chester Beatty Library",
    kind: "ملك عام (PD)",
    link: "https://viewer.cbl.ie/viewer/image/Ar_4169/1/LOG_0000/",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of Chester Beatty, Dublin",
    copy: "70 لوحة (نحو 35 ورقة)، نسخ 877 هجرية / 1472–1473 م، بخط النسخ والريحان. نسخة ثانية من الكواكب الدرية، صفحة افتتاح مذهّبة. رقم الحفظ Ar 4169.",
  },
  {
    id: "dalail-al-khayrat-cbl",
    title: "دلائل الخيرات وشوارق الأنوار في ذكر الصلاة على النبي المختار",
    author: "محمد بن سليمان الجزولي، ت 1465 ميلادية",
    authorName: "الجزولي",
    death: "ت 1465 م",
    shelf: "Ar 4223",
    folios: "93 ورقة (186 لوحة)",
    copied: "1048 هجرية / 1638–1639 م، بالجزائر",
    library: "مكتبة تشستر بيتي، دبلن",
    libName: "مكتبة تشستر بيتي",
    city: "دبلن",
    license: "ملك عام (Out of Copyright) حسب سجل المكتبة. Credit: The Board of Trustees, Chester Beatty Library",
    kind: "ملك عام (PD)",
    link: "https://viewer.cbl.ie/viewer/image/Ar_4223/1/LOG_0000/",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of Chester Beatty, Dublin",
    copy: "186 لوحة (نحو 93 ورقة)، نسخ 1048 هجرية / 1638–1639 م بالجزائر، بخط مغربي، في الصلاة على النبي ﷺ. رقم الحفظ Ar 4223.",
  },
  {
    id: "labab-al-arbain-armawi-cbl",
    title: "لباب الأربعين في أصول الدين",
    author: "سراج الدين الأرموي، ت 1283 ميلادية",
    authorName: "الأرموي",
    death: "ت 1283 م",
    shelf: "Ar 3751",
    folios: "152 ورقة (304 لوحة)",
    copied: "704 هجرية / 1305 م، قونية",
    library: "مكتبة تشستر بيتي، دبلن",
    libName: "مكتبة تشستر بيتي",
    city: "دبلن",
    license: "ملك عام (Out of Copyright) حسب سجل المكتبة. Credit: The Board of Trustees, Chester Beatty Library",
    kind: "ملك عام (PD)",
    link: "https://viewer.cbl.ie/viewer/image/Ar_3751/1/LOG_0000/",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of Chester Beatty, Dublin",
    copy: "304 لوحة (نحو 152 ورقة)، نسخ 704 هجرية / 1305 م بقونية، في أصول الدين. رقم الحفظ Ar 3751.",
  },
  {
    id: "muqaddima-ajurrumiyya-hd32",
    title: "المقدمة الآجرومية",
    author: "محمد بن محمد بن آجروم، ت 1323 ميلادية",
    authorName: "ابن آجروم",
    death: "ت 1323 م",
    shelf: "Cod. Heid. Orient. 32",
    folios: "26 ورقة",
    copied: "1853 م، الإسكندرية",
    library: "مكتبة جامعة هايدلبرغ",
    libName: "مكتبة جامعة هايدلبرغ",
    city: "هايدلبرغ",
    license: "ملك عام (Public Domain Mark 1.0) حسب سجل المكتبة. Credit: Heidelberg University Library",
    kind: "ملك عام (PD)",
    link: "https://digi.ub.uni-heidelberg.de/diglit/codheidorient32",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "مكتبة جامعة هايدلبرغ",
    copy: "26 ورقة، نسخ 1853 م بالإسكندرية، متن الآجرومية في النحو. رقم الحفظ Cod. Heid. Orient. 32.",
  },
  {
    id: "tafsir-jalalayn-hd41",
    title: "تفسير الجلالين",
    author: "جلال الدين المحلي وجلال الدين السيوطي",
    authorName: "المحلي والسيوطي",
    death: "",
    shelf: "Cod. Heid. Orient. 41",
    folios: "387 ورقة",
    copied: "نحو 1800 م",
    library: "مكتبة جامعة هايدلبرغ",
    libName: "مكتبة جامعة هايدلبرغ",
    city: "هايدلبرغ",
    license: "ملك عام (Public Domain Mark 1.0) حسب سجل المكتبة. Credit: Heidelberg University Library",
    kind: "ملك عام (PD)",
    link: "https://digi.ub.uni-heidelberg.de/diglit/codheidorient41",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "مكتبة جامعة هايدلبرغ",
    copy: "387 ورقة، نسخ نحو 1800 م، تفسير القرآن الكريم للجلالين. رقم الحفظ Cod. Heid. Orient. 41.",
  },
  {
    id: "sharh-jam-al-jawami-hd12",
    title: "شرح جمع الجوامع في أصول الفقه، ومعه حاشية",
    author: "زكريا الأنصاري، ت 1520 ميلادية، ومعه حاشية",
    authorName: "زكريا الأنصاري",
    death: "ت 1520 م",
    shelf: "Cod. Heid. Orient. 12",
    folios: "244 ورقة",
    copied: "1241 هجرية / 1825 م",
    library: "مكتبة جامعة هايدلبرغ",
    libName: "مكتبة جامعة هايدلبرغ",
    city: "هايدلبرغ",
    license: "ملك عام (Public Domain Mark 1.0) حسب سجل المكتبة. Credit: Heidelberg University Library",
    kind: "ملك عام (PD)",
    link: "https://digi.ub.uni-heidelberg.de/diglit/codheidorient12",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "مكتبة جامعة هايدلبرغ",
    copy: "244 ورقة، نسخ 1241 هجرية / 1825 م، شرح جمع الجوامع في أصول الفقه، ومعه حاشية يذكر سجل المكتبة أنها للنجار الشعنمي. رقم الحفظ Cod. Heid. Orient. 12.",
  },
  {
    id: "iqna-hd37",
    title: "الإقناع",
    author: "المؤلف غير مذكور في سجل المكتبة",
    authorName: "غير مذكور في السجل",
    death: "",
    shelf: "Cod. Heid. Orient. 37",
    folios: "524 ورقة",
    copied: "بلا تاريخ في السجل",
    library: "مكتبة جامعة هايدلبرغ",
    libName: "مكتبة جامعة هايدلبرغ",
    city: "هايدلبرغ",
    license: "ملك عام (Public Domain Mark 1.0) حسب سجل المكتبة. Credit: Heidelberg University Library",
    kind: "ملك عام (PD)",
    link: "https://digi.ub.uni-heidelberg.de/diglit/codheidorient37",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "مكتبة جامعة هايدلبرغ",
    copy: "524 ورقة، بلا تاريخ في سجل المكتبة، في فقه الشافعية. رقم الحفظ Cod. Heid. Orient. 37.",
  },
  {
    id: "fath-al-qarib-hd47",
    title: "فتح القريب المجيب (شرح غاية الاختصار)",
    author: "محمد بن القاسم الغزي، ت 1512 ميلادية",
    authorName: "الغزي",
    death: "ت 1512 م",
    shelf: "Cod. Heid. Orient. 47",
    folios: "417 لوحة",
    copied: "بلا تاريخ في السجل",
    library: "مكتبة جامعة هايدلبرغ",
    libName: "مكتبة جامعة هايدلبرغ",
    city: "هايدلبرغ",
    license: "ملك عام (Public Domain Mark 1.0) حسب سجل المكتبة. Credit: Heidelberg University Library",
    kind: "ملك عام (PD)",
    link: "https://digi.ub.uni-heidelberg.de/diglit/codheidorient47",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "مكتبة جامعة هايدلبرغ",
    copy: "417 لوحة، بلا تاريخ في سجل المكتبة، شرح غاية الاختصار في فقه الشافعية. رقم الحفظ Cod. Heid. Orient. 47.",
  },
  {
    id: "minhat-al-suluk-hd138",
    title: "منحة السلوك في شرح تحفة الملوك",
    author: "بدر الدين العيني، ت 1451 ميلادية",
    authorName: "العيني",
    death: "ت 1451 م",
    shelf: "Cod. Heid. Orient. 138",
    folios: "206 ورقة",
    copied: "نحو 1730 م",
    library: "مكتبة جامعة هايدلبرغ",
    libName: "مكتبة جامعة هايدلبرغ",
    city: "هايدلبرغ",
    license: "ملك عام (Public Domain Mark 1.0) حسب سجل المكتبة. Credit: Heidelberg University Library",
    kind: "ملك عام (PD)",
    link: "https://digi.ub.uni-heidelberg.de/diglit/codheidorient138",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "مكتبة جامعة هايدلبرغ",
    copy: "206 ورقة، نسخ نحو 1730 م، شرح تحفة الملوك في فقه الحنفية. رقم الحفظ Cod. Heid. Orient. 138.",
  },
  {
    id: "fath-al-yanbu-hd119",
    title: "فتح الينبوع في شرح المجموع",
    author: "علي بن محمد الأشموني، ت 1494 ميلادية",
    authorName: "الأشموني",
    death: "ت 1494 م",
    shelf: "Cod. Heid. Orient. 119",
    folios: "155 ورقة",
    copied: "القرن 16 م",
    library: "مكتبة جامعة هايدلبرغ",
    libName: "مكتبة جامعة هايدلبرغ",
    city: "هايدلبرغ",
    license: "ملك عام (Public Domain Mark 1.0) حسب سجل المكتبة. Credit: Heidelberg University Library",
    kind: "ملك عام (PD)",
    link: "https://digi.ub.uni-heidelberg.de/diglit/codheidorient119",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "مكتبة جامعة هايدلبرغ",
    copy: "155 ورقة، نسخ في القرن 16 م، شرح المجموع في فقه المالكية. رقم الحفظ Cod. Heid. Orient. 119.",
  },
  {
    id: "jami-al-fatawa-hd122",
    title: "جامع الفتاوى",
    author: "قرق أمير الحميدي الحنفي",
    authorName: "الحميدي الحنفي",
    death: "",
    shelf: "Cod. Heid. Orient. 122",
    folios: "80 ورقة",
    copied: "1125 هجرية / 1713 م",
    library: "مكتبة جامعة هايدلبرغ",
    libName: "مكتبة جامعة هايدلبرغ",
    city: "هايدلبرغ",
    license: "ملك عام (Public Domain Mark 1.0) حسب سجل المكتبة. Credit: Heidelberg University Library",
    kind: "ملك عام (PD)",
    link: "https://digi.ub.uni-heidelberg.de/diglit/codheidorient122",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "مكتبة جامعة هايدلبرغ",
    copy: "80 ورقة، نسخ 1125 هجرية / 1713 م، مجموعة فتاوى حنفية. رقم الحفظ Cod. Heid. Orient. 122.",
  },
  {
    id: "tawdih-hd136",
    title: "التوضيح في حل غوامض التنقيح",
    author: "عبيد الله بن مسعود المحبوبي، ت 1346 ميلادية",
    authorName: "المحبوبي",
    death: "ت 1346 م",
    shelf: "Cod. Heid. Orient. 136",
    folios: "252 ورقة",
    copied: "1200 هجرية / 1786 م",
    library: "مكتبة جامعة هايدلبرغ",
    libName: "مكتبة جامعة هايدلبرغ",
    city: "هايدلبرغ",
    license: "ملك عام (Public Domain Mark 1.0) حسب سجل المكتبة. Credit: Heidelberg University Library",
    kind: "ملك عام (PD)",
    link: "https://digi.ub.uni-heidelberg.de/diglit/codheidorient136",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "مكتبة جامعة هايدلبرغ",
    copy: "252 ورقة، نسخ 1200 هجرية / 1786 م، في أصول الفقه. رقم الحفظ Cod. Heid. Orient. 136.",
  },
  {
    id: "al-wafiya-hd130",
    title: "الوافية في شرح الكافية",
    author: "الحسن بن محمد الأستراباذي",
    authorName: "الأستراباذي",
    death: "",
    shelf: "Cod. Heid. Orient. 130",
    folios: "276 ورقة",
    copied: "933 هجرية / 1527 م",
    library: "مكتبة جامعة هايدلبرغ",
    libName: "مكتبة جامعة هايدلبرغ",
    city: "هايدلبرغ",
    license: "ملك عام (Public Domain Mark 1.0) حسب سجل المكتبة. Credit: Heidelberg University Library",
    kind: "ملك عام (PD)",
    link: "https://digi.ub.uni-heidelberg.de/diglit/codheidorient130",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "مكتبة جامعة هايدلبرغ",
    copy: "276 ورقة، نسخ 933 هجرية / 1527 م، شرح كافية ابن الحاجب في النحو. رقم الحفظ Cod. Heid. Orient. 130.",
  },
  {
    id: "mukhtasar-sihah-hd114",
    title: "مختصر الصحاح",
    author: "محمد بن أبي بكر الرازي",
    authorName: "الرازي",
    death: "",
    shelf: "Cod. Heid. Orient. 114",
    folios: "237 ورقة",
    copied: "1156 هجرية / 1743 م",
    library: "مكتبة جامعة هايدلبرغ",
    libName: "مكتبة جامعة هايدلبرغ",
    city: "هايدلبرغ",
    license: "ملك عام (Public Domain Mark 1.0) حسب سجل المكتبة. Credit: Heidelberg University Library",
    kind: "ملك عام (PD)",
    link: "https://digi.ub.uni-heidelberg.de/diglit/codheidorient114",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "مكتبة جامعة هايدلبرغ",
    copy: "237 ورقة، نسخ 1156 هجرية / 1743 م، مختصر الصحاح في اللغة. رقم الحفظ Cod. Heid. Orient. 114.",
  },
  {
    id: "ithaf-akhissa-hd125",
    title: "إتحاف الأخصا بفضائل المسجد الأقصى",
    author: "جلال الدين السيوطي، ت 1505 ميلادية",
    authorName: "السيوطي",
    death: "ت 1505 م",
    shelf: "Cod. Heid. Orient. 125",
    folios: "85 ورقة",
    copied: "991 هجرية / 1583 م",
    library: "مكتبة جامعة هايدلبرغ",
    libName: "مكتبة جامعة هايدلبرغ",
    city: "هايدلبرغ",
    license: "ملك عام (Public Domain Mark 1.0) حسب سجل المكتبة. Credit: Heidelberg University Library",
    kind: "ملك عام (PD)",
    link: "https://digi.ub.uni-heidelberg.de/diglit/codheidorient125",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "مكتبة جامعة هايدلبرغ",
    copy: "85 ورقة، نسخ 991 هجرية / 1583 م، في فضائل بيت المقدس والمسجد الأقصى. رقم الحفظ Cod. Heid. Orient. 125.",
  },
  {
    id: "ithaf-fudala-hd139",
    title: "إتحاف فضلاء البشر في القراءات الأربعة عشر",
    author: "أحمد بن محمد الدمياطي، ت 1705 ميلادية",
    authorName: "الدمياطي",
    death: "ت 1705 م",
    shelf: "Cod. Heid. Orient. 139",
    folios: "176 ورقة",
    copied: "1133 هجرية / 1718 م",
    library: "مكتبة جامعة هايدلبرغ",
    libName: "مكتبة جامعة هايدلبرغ",
    city: "هايدلبرغ",
    license: "ملك عام (Public Domain Mark 1.0) حسب سجل المكتبة. Credit: Heidelberg University Library",
    kind: "ملك عام (PD)",
    link: "https://digi.ub.uni-heidelberg.de/diglit/codheidorient139",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "مكتبة جامعة هايدلبرغ",
    copy: "176 ورقة، نسخ 1133 هجرية / 1718 م، في القراءات الأربعة عشر. رقم الحفظ Cod. Heid. Orient. 139.",
  },
  {
    id: "taysir-qiraat-hd146",
    title: "التيسير في القراءات السبع",
    author: "عثمان بن سعيد الداني، ت 1053 ميلادية",
    authorName: "الداني",
    death: "ت 1053 م",
    shelf: "Cod. Heid. Orient. 146",
    folios: "79 ورقة",
    copied: "1119 هجرية / 1707 م",
    library: "مكتبة جامعة هايدلبرغ",
    libName: "مكتبة جامعة هايدلبرغ",
    city: "هايدلبرغ",
    license: "ملك عام (Public Domain Mark 1.0) حسب سجل المكتبة. Credit: Heidelberg University Library",
    kind: "ملك عام (PD)",
    link: "https://digi.ub.uni-heidelberg.de/diglit/codheidorient146",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "مكتبة جامعة هايدلبرغ",
    copy: "79 ورقة، نسخ 1119 هجرية / 1707 م، في القراءات السبع. رقم الحفظ Cod. Heid. Orient. 146.",
  },
  {
    id: "shifa-hd151",
    title: "الشفا بتعريف حقوق المصطفى",
    author: "القاضي عياض اليحصبي السبتي، ت 1149 ميلادية",
    authorName: "القاضي عياض",
    death: "ت 1149 م",
    shelf: "Cod. Heid. Orient. 151",
    folios: "258 ورقة",
    copied: "778 هجرية / 1376 م",
    library: "مكتبة جامعة هايدلبرغ",
    libName: "مكتبة جامعة هايدلبرغ",
    city: "هايدلبرغ",
    license: "ملك عام (Public Domain Mark 1.0) حسب سجل المكتبة. Credit: Heidelberg University Library",
    kind: "ملك عام (PD)",
    link: "https://digi.ub.uni-heidelberg.de/diglit/codheidorient151",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "مكتبة جامعة هايدلبرغ",
    copy: "258 ورقة، نسخ 778 هجرية / 1376 م، في حقوق النبي ﷺ وشمائله. نسخة ثانية من الشفا. رقم الحفظ Cod. Heid. Orient. 151.",
  },
  {
    id: "qamus-muhit-hd152",
    title: "القاموس المحيط",
    author: "محمد بن يعقوب الفيروزآبادي، ت 1415 ميلادية",
    authorName: "الفيروزآبادي",
    death: "ت 1415 م",
    shelf: "Cod. Heid. Orient. 152",
    folios: "568 ورقة",
    copied: "953 هجرية / 1546 م",
    library: "مكتبة جامعة هايدلبرغ",
    libName: "مكتبة جامعة هايدلبرغ",
    city: "هايدلبرغ",
    license: "ملك عام (Public Domain Mark 1.0) حسب سجل المكتبة. Credit: Heidelberg University Library",
    kind: "ملك عام (PD)",
    link: "https://digi.ub.uni-heidelberg.de/diglit/codheidorient152",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "مكتبة جامعة هايدلبرغ",
    copy: "568 ورقة، نسخ 953 هجرية / 1546 م، القاموس المحيط في اللغة. رقم الحفظ Cod. Heid. Orient. 152.",
  },
  {
    id: "sharh-alfiyya-muradi-hd161",
    title: "شرح ألفية ابن مالك",
    author: "بدر الدين المرادي، ت 1348 ميلادية",
    authorName: "المرادي",
    death: "ت 1348 م",
    shelf: "Cod. Heid. Orient. 161",
    folios: "244 ورقة",
    copied: "877 هجرية / 1473 م",
    library: "مكتبة جامعة هايدلبرغ",
    libName: "مكتبة جامعة هايدلبرغ",
    city: "هايدلبرغ",
    license: "ملك عام (Public Domain Mark 1.0) حسب سجل المكتبة. Credit: Heidelberg University Library",
    kind: "ملك عام (PD)",
    link: "https://digi.ub.uni-heidelberg.de/diglit/codheidorient161",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "مكتبة جامعة هايدلبرغ",
    copy: "244 ورقة، نسخ 877 هجرية / 1473 م، شرح ألفية ابن مالك في النحو. رقم الحفظ Cod. Heid. Orient. 161.",
  },
  {
    id: "mabariq-azhar-hd175",
    title: "مبارق الأزهار في شرح مشارق الأنوار",
    author: "عبد اللطيف بن مالك",
    authorName: "ابن مالك",
    death: "",
    shelf: "Cod. Heid. Orient. 175",
    folios: "168 ورقة",
    copied: "القرن 17-18 م",
    library: "مكتبة جامعة هايدلبرغ",
    libName: "مكتبة جامعة هايدلبرغ",
    city: "هايدلبرغ",
    license: "ملك عام (Public Domain Mark 1.0) حسب سجل المكتبة. Credit: Heidelberg University Library",
    kind: "ملك عام (PD)",
    link: "https://digi.ub.uni-heidelberg.de/diglit/codheidorient175",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "مكتبة جامعة هايدلبرغ",
    copy: "168 ورقة، نسخ بين القرنين 17 و18 م، شرح مشارق الأنوار في الحديث. رقم الحفظ Cod. Heid. Orient. 175.",
  },
  {
    id: "nash-al-maqala-bsb342",
    title: "نصح المقالة في شرح الرسالة",
    author: "ابن الفخار الجذامي (الشارح)، ونص «الرسالة» لابن أبي زيد داخله",
    authorName: "ابن الفخار الجذامي",
    death: "غير معروف",
    shelf: "Cod.arab. 342",
    folios: "197 ورقة",
    copied: "893 هـ (1488 م)",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00095499",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    cover: "madder",
    copy: "197 ورقة، نسخ 893 هجرية (1488 م)، بخط مغربي. شرح مالكي على «الرسالة» لابن أبي زيد، ونص الرسالة داخل الشرح. سجل المكتبة يعنونه «نصح المقالة في شرح الرسالة». رقم الحفظ Cod.arab. 342.",
  },
  {
    id: "riyad-al-salihin-bsb128",
    title: "رياض الصالحين",
    author: "النووي، ت 676 هجرية (1277 ميلادية)",
    authorName: "يحيى بن شرف النووي",
    death: "ت 676 هجرية (1277 ميلادية)",
    shelf: "Cod.arab. 128",
    folios: "226 ورقة",
    copied: "745 هـ (1344–1345 م)",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00036807",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    cover: "parchment",
    copy: "226 ورقة، نسخ 745 هجرية (1344–1345 م)، من نسخ رياض الصالحين القديمة. رقم الحفظ Cod.arab. 128.",
  },
  {
    id: "faraid-ashnahiya-bsb367",
    title: "الفرائض في المواريث، ومعه المواهب السنية في شرح الأشناحية",
    author: "أبو الفضل الأشناحي (ت 1058 م)، بشرح ابن قاضي شهبة الأندلسي",
    authorName: "الأشناحي",
    death: "ت 1058 م",
    shelf: "Cod.arab. 367",
    folios: "137 ورقة",
    copied: "نحو 1750 م",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00107201",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    cover: "parchment",
    copy: "137 ورقة، نسخ نحو 1750 م. متن «الفرائض» للأشناحي في علم المواريث، ومعه شرحه «المواهب السنية» لابن قاضي شهبة الأندلسي، وبعض الأوراق مكملة بخط آخر. سجل المكتبة يصفه بأنه على المذهب الشافعي. رقم الحفظ Cod.arab. 367.",
  },
  {
    id: "sahih-muslim-bsb118",
    title: "صحيح مسلم",
    author: "مسلم بن الحجاج القشيري، ت 261 هجرية (875 ميلادية)",
    authorName: "مسلم بن الحجاج",
    death: "ت 261 هجرية (875 م)",
    shelf: "Cod.arab. 118",
    folios: "510 ورقة",
    copied: "842 هـ (1438 م)",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00036806",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    cover: "ink",
    copy: "510 ورقة، نسخ 842 هجرية (1438 م). نسخة كاملة من الجامع الصحيح، بخط نسخي دقيق كثير الشكل، والعناوين بالذهب، وأول صفحتين مزينتان بالذهب، وتجليد أصلي مذهّب. رقم الحفظ Cod.arab. 118.",
  },
  {
    id: "tuhfat-sail-bsb358",
    title: "تحفة السائل بطرف المسائل",
    author: "ابن رزين، عبد اللطيف بن محمد بن الحسين",
    authorName: "ابن رزين",
    death: "غير معروف",
    shelf: "Cod.arab. 358",
    folios: "50 ورقة",
    copied: "774 هـ (1373 م)",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00135877",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    cover: "parchment",
    copy: "50 ورقة، نسخ 3 ذي القعدة 774 هجرية (1373 م). كتاب في الفقه، والعنوان مذكور في مقدمته. سجل المكتبة يصفه بأنه على المذهب الشافعي. رقم الحفظ Cod.arab. 358.",
  },
  {
    id: "quran-maghribi-hd31",
    title: "القرآن الكريم (مصحف مغربي مذهّب)",
    author: "نسخة مصحفية مخطوطة",
    authorName: "نسخة مصحفية",
    death: "",
    shelf: "Cod. Heid. Orient. 31",
    folios: "254 ورقة",
    copied: "القرن 18 م",
    library: "مكتبة جامعة هايدلبرغ",
    libName: "مكتبة جامعة هايدلبرغ",
    city: "هايدلبرغ",
    license: "ملك عام (Public Domain Mark 1.0) حسب سجل المكتبة. Credit: Heidelberg University Library",
    kind: "ملك عام (PD)",
    link: "https://digi.ub.uni-heidelberg.de/diglit/codheidorient31",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "مكتبة جامعة هايدلبرغ",
    cover: "madder",
    copy: "254 ورقة، نسخ القرن 18 الميلادي، مصحف بخط مغربي على ورق كريمي، بمداد أحمر وأزرق ولوحات مذهّبة. رقم الحفظ Cod. Heid. Orient. 31.",
  },
  {
    id: "maqamat-hariri-hd35",
    title: "المقامات",
    author: "الحريري، ت 516 هجرية (1122 ميلادية)",
    authorName: "الحريري",
    death: "ت 516 هجرية (1122 م)",
    shelf: "Cod. Heid. Orient. 35",
    folios: "258 ورقة",
    copied: "1242 هـ (1828 م)",
    library: "مكتبة جامعة هايدلبرغ",
    libName: "مكتبة جامعة هايدلبرغ",
    city: "هايدلبرغ",
    license: "ملك عام (Public Domain Mark 1.0) حسب سجل المكتبة. Credit: Heidelberg University Library",
    kind: "ملك عام (PD)",
    link: "https://digi.ub.uni-heidelberg.de/diglit/codheidorient35",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "مكتبة جامعة هايدلبرغ",
    cover: "parchment",
    copy: "258 ورقة، نسخ 1242 هجرية (1828 م). المقامات للحريري، وفي هوامشها حواشٍ وشروح. رقم الحفظ Cod. Heid. Orient. 35.",
  },
  {
    id: "quran-hd36",
    title: "القرآن الكريم (مصحف)",
    author: "نسخة مصحفية مخطوطة",
    authorName: "نسخة مصحفية",
    death: "",
    shelf: "Cod. Heid. Orient. 36",
    folios: "355 ورقة (721 لوحة رقمية)",
    copied: "بلا تاريخ",
    library: "مكتبة جامعة هايدلبرغ",
    libName: "مكتبة جامعة هايدلبرغ",
    city: "هايدلبرغ",
    license: "ملك عام (Public Domain Mark 1.0) حسب سجل المكتبة. Credit: Heidelberg University Library",
    kind: "ملك عام (PD)",
    link: "https://digi.ub.uni-heidelberg.de/diglit/codheidorient36",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "مكتبة جامعة هايدلبرغ",
    cover: "parchment",
    copy: "721 لوحة رقمية (نحو 355 ورقة). مصحف كامل، والتاريخ غير مذكور في سجل المكتبة. رقم الحفظ Cod. Heid. Orient. 36.",
  },
  {
    id: "sharh-muallaqat-hd38",
    title: "شرح القصائد السبع (شرح المعلقات)",
    author: "مجهول",
    authorName: "مجهول",
    death: "غير معروف",
    shelf: "Cod. Heid. Orient. 38",
    folios: "123 ورقة",
    copied: "بلا تاريخ",
    library: "مكتبة جامعة هايدلبرغ",
    libName: "مكتبة جامعة هايدلبرغ",
    city: "هايدلبرغ",
    license: "ملك عام (Public Domain Mark 1.0) حسب سجل المكتبة. Credit: Heidelberg University Library",
    kind: "ملك عام (PD)",
    link: "https://digi.ub.uni-heidelberg.de/diglit/codheidorient38",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "مكتبة جامعة هايدلبرغ",
    cover: "parchment",
    copy: "123 ورقة، والتاريخ غير مذكور في سجل المكتبة. شرح على القصائد السبع (المعلقات). رقم الحفظ Cod. Heid. Orient. 38.",
  },
  {
    id: "sharh-shawahid-mughni-hd39",
    title: "شرح شواهد مغني اللبيب",
    author: "مجهول",
    authorName: "مجهول",
    death: "غير معروف",
    shelf: "Cod. Heid. Orient. 39",
    folios: "325 ورقة",
    copied: "بلا تاريخ",
    library: "مكتبة جامعة هايدلبرغ",
    libName: "مكتبة جامعة هايدلبرغ",
    city: "هايدلبرغ",
    license: "ملك عام (Public Domain Mark 1.0) حسب سجل المكتبة. Credit: Heidelberg University Library",
    kind: "ملك عام (PD)",
    link: "https://digi.ub.uni-heidelberg.de/diglit/codheidorient39",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "مكتبة جامعة هايدلبرغ",
    cover: "parchment",
    copy: "325 ورقة، والتاريخ والمؤلف غير مذكورين في سجل المكتبة. شرح شواهد «مغني اللبيب» لابن هشام. رقم الحفظ Cod. Heid. Orient. 39.",
  },
  {
    id: "nashr-alam-hd44",
    title: "نشر العلم في شرح لامية العجم",
    author: "مجهول",
    authorName: "مجهول",
    death: "غير معروف",
    shelf: "Cod. Heid. Orient. 44",
    folios: "50 ورقة",
    copied: "1251 هـ (1835 م)",
    library: "مكتبة جامعة هايدلبرغ",
    libName: "مكتبة جامعة هايدلبرغ",
    city: "هايدلبرغ",
    license: "ملك عام (Public Domain Mark 1.0) حسب سجل المكتبة. Credit: Heidelberg University Library",
    kind: "ملك عام (PD)",
    link: "https://digi.ub.uni-heidelberg.de/diglit/codheidorient44",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "مكتبة جامعة هايدلبرغ",
    cover: "parchment",
    copy: "50 ورقة، نسخ 1251 هجرية (1835 م). شرح على لامية العجم للطغرائي. رقم الحفظ Cod. Heid. Orient. 44.",
  },
  {
    id: "sharh-burda-hd49",
    title: "شرح قصيدة البردة",
    author: "مجهول",
    authorName: "مجهول",
    death: "غير معروف",
    shelf: "Cod. Heid. Orient. 49",
    folios: "23 ورقة",
    copied: "1251 هـ (1835 م)",
    library: "مكتبة جامعة هايدلبرغ",
    libName: "مكتبة جامعة هايدلبرغ",
    city: "هايدلبرغ",
    license: "ملك عام (Public Domain Mark 1.0) حسب سجل المكتبة. Credit: Heidelberg University Library",
    kind: "ملك عام (PD)",
    link: "https://digi.ub.uni-heidelberg.de/diglit/codheidorient49",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "مكتبة جامعة هايدلبرغ",
    cover: "madder",
    copy: "23 ورقة، نسخ 1251 هجرية (1835 م). شرح على بردة البوصيري في مدح النبي ﷺ. رقم الحفظ Cod. Heid. Orient. 49.",
  },
  {
    id: "hashiya-mughni-hd51",
    title: "حاشية على مغني اللبيب عن كتب الأعاريب",
    author: "مجهول",
    authorName: "مجهول",
    death: "غير معروف",
    shelf: "Cod. Heid. Orient. 51",
    folios: "432 ورقة",
    copied: "1219 هـ (1809 م)",
    library: "مكتبة جامعة هايدلبرغ",
    libName: "مكتبة جامعة هايدلبرغ",
    city: "هايدلبرغ",
    license: "ملك عام (Public Domain Mark 1.0) حسب سجل المكتبة. Credit: Heidelberg University Library",
    kind: "ملك عام (PD)",
    link: "https://digi.ub.uni-heidelberg.de/diglit/codheidorient51",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "مكتبة جامعة هايدلبرغ",
    cover: "parchment",
    copy: "432 ورقة، نسخ 1219 هجرية (1809 م). حاشية على «مغني اللبيب» لابن هشام، والمؤلف غير مذكور في سجل المكتبة. رقم الحفظ Cod. Heid. Orient. 51.",
  },
  {
    id: "surrat-fatawa-hd158",
    title: "صرة الفتاوى",
    author: "الساقزي",
    authorName: "الساقزي",
    death: "غير معروف",
    shelf: "Cod. Heid. Orient. 158",
    folios: "325 ورقة",
    copied: "1123 هـ (1711 م)",
    library: "مكتبة جامعة هايدلبرغ",
    libName: "مكتبة جامعة هايدلبرغ",
    city: "هايدلبرغ",
    license: "ملك عام (Public Domain Mark 1.0) حسب سجل المكتبة. Credit: Heidelberg University Library",
    kind: "ملك عام (PD)",
    link: "https://digi.ub.uni-heidelberg.de/diglit/codheidorient158",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "مكتبة جامعة هايدلبرغ",
    cover: "parchment",
    copy: "325 ورقة، نسخ 1123 هجرية (1711 م). مجموعة فتاوى فقهية. رقم الحفظ Cod. Heid. Orient. 158.",
  },
  {
    id: "taqrib-taysir-hd168",
    title: "التقريب والتيسير لمعرفة سنن البشير النذير",
    author: "النووي، ت 676 هجرية (1277 ميلادية)",
    authorName: "النووي",
    death: "ت 676 هجرية (1277 م)",
    shelf: "Cod. Heid. Orient. 168",
    folios: "80 ورقة",
    copied: "نحو 1800 م",
    library: "مكتبة جامعة هايدلبرغ",
    libName: "مكتبة جامعة هايدلبرغ",
    city: "هايدلبرغ",
    license: "ملك عام (Public Domain Mark 1.0) حسب سجل المكتبة. Credit: Heidelberg University Library",
    kind: "ملك عام (PD)",
    link: "https://digi.ub.uni-heidelberg.de/diglit/codheidorient168",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "مكتبة جامعة هايدلبرغ",
    cover: "parchment",
    copy: "80 ورقة، نسخ نحو 1800 م. متن في مصطلح الحديث. رقم الحفظ Cod. Heid. Orient. 168.",
  },
  {
    id: "mukhtar-fatwa-hd190",
    title: "المختار للفتوى",
    author: "الموصلي الحنفي",
    authorName: "الموصلي الحنفي",
    death: "غير معروف",
    shelf: "Cod. Heid. Orient. 190",
    folios: "99 ورقة",
    copied: "1060 هـ (1649 م)",
    library: "مكتبة جامعة هايدلبرغ",
    libName: "مكتبة جامعة هايدلبرغ",
    city: "هايدلبرغ",
    license: "ملك عام (Public Domain Mark 1.0) حسب سجل المكتبة. Credit: Heidelberg University Library",
    kind: "ملك عام (PD)",
    link: "https://digi.ub.uni-heidelberg.de/diglit/codheidorient190",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "مكتبة جامعة هايدلبرغ",
    cover: "parchment",
    copy: "99 ورقة، نسخ 1060 هجرية (1649 م). متن في الفقه الحنفي. رقم الحفظ Cod. Heid. Orient. 190.",
  },
  {
    id: "mujaz-qanun-hd171",
    title: "موجز القانون في الطب (مختصر قانون ابن سينا)",
    author: "مجهول",
    authorName: "مجهول",
    death: "غير معروف",
    shelf: "Cod. Heid. Orient. 171",
    folios: "144 ورقة",
    copied: "943 هـ (1536 م)",
    library: "مكتبة جامعة هايدلبرغ",
    libName: "مكتبة جامعة هايدلبرغ",
    city: "هايدلبرغ",
    license: "ملك عام (Public Domain Mark 1.0) حسب سجل المكتبة. Credit: Heidelberg University Library",
    kind: "ملك عام (PD)",
    link: "https://digi.ub.uni-heidelberg.de/diglit/codheidorient171",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "مكتبة جامعة هايدلبرغ",
    cover: "parchment",
    copy: "144 ورقة، نسخ 943 هجرية (1536 م). مختصر «القانون في الطب» لابن سينا. رقم الحفظ Cod. Heid. Orient. 171.",
  },
  {
    id: "khulasat-fatawa-hd162",
    title: "خلاصة الفتاوى",
    author: "مجهول",
    authorName: "مجهول",
    death: "غير معروف",
    shelf: "Cod. Heid. Orient. 162",
    folios: "385 ورقة",
    copied: "1080 هـ (1670 م)",
    library: "مكتبة جامعة هايدلبرغ",
    libName: "مكتبة جامعة هايدلبرغ",
    city: "هايدلبرغ",
    license: "ملك عام (Public Domain Mark 1.0) حسب سجل المكتبة. Credit: Heidelberg University Library",
    kind: "ملك عام (PD)",
    link: "https://digi.ub.uni-heidelberg.de/diglit/codheidorient162",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "مكتبة جامعة هايدلبرغ",
    cover: "parchment",
    copy: "385 ورقة، نسخ 1080 هجرية (1670 م). مجموعة فتاوى فقهية. رقم الحفظ Cod. Heid. Orient. 162.",
  },
  {
    id: "hisn-hasin-hd198",
    title: "الحصن الحصين من كلام سيد المرسلين",
    author: "ابن الجزري، ت 833 هجرية (1429 ميلادية)",
    authorName: "ابن الجزري",
    death: "ت 833 هجرية (1429 م)",
    shelf: "Cod. Heid. Orient. 198",
    folios: "100 ورقة",
    copied: "1087 هـ (1666 م)",
    library: "مكتبة جامعة هايدلبرغ",
    libName: "مكتبة جامعة هايدلبرغ",
    city: "هايدلبرغ",
    license: "ملك عام (Public Domain Mark 1.0) حسب سجل المكتبة. Credit: Heidelberg University Library",
    kind: "ملك عام (PD)",
    link: "https://digi.ub.uni-heidelberg.de/diglit/codheidorient198",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "مكتبة جامعة هايدلبرغ",
    cover: "madder",
    copy: "100 ورقة، نسخ 1087 هجرية (1666 م)، بإطار ذهبي. أذكار وأدعية من كلام النبي ﷺ. رقم الحفظ Cod. Heid. Orient. 198.",
  },
  {
    id: "qawaid-shafi-hd160",
    title: "القواعد في الفقه على مذهب الإمام الشافعي",
    author: "مجهول",
    authorName: "مجهول",
    death: "غير معروف",
    shelf: "Cod. Heid. Orient. 160",
    folios: "163 ورقة",
    copied: "بلا تاريخ",
    library: "مكتبة جامعة هايدلبرغ",
    libName: "مكتبة جامعة هايدلبرغ",
    city: "هايدلبرغ",
    license: "ملك عام (Public Domain Mark 1.0) حسب سجل المكتبة. Credit: Heidelberg University Library",
    kind: "ملك عام (PD)",
    link: "https://digi.ub.uni-heidelberg.de/diglit/codheidorient160",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "مكتبة جامعة هايدلبرغ",
    cover: "parchment",
    copy: "163 ورقة، والتاريخ والمؤلف غير مذكورين في سجل المكتبة. قواعد فقهية على مذهب الإمام الشافعي. رقم الحفظ Cod. Heid. Orient. 160.",
  },
  {
    id: "nihaya-gharib-hd157",
    title: "النهاية في غريب الحديث والأثر",
    author: "ابن الأثير، ت 606 هجرية (1210 م)",
    authorName: "ابن الأثير",
    death: "ت 606 هجرية (1210 م)",
    shelf: "Cod. Heid. Orient. 157",
    folios: "326 ورقة",
    copied: "1077 هـ (1666 م)",
    library: "مكتبة جامعة هايدلبرغ",
    libName: "مكتبة جامعة هايدلبرغ",
    city: "هايدلبرغ",
    license: "ملك عام (Public Domain Mark 1.0) حسب سجل المكتبة. Credit: Heidelberg University Library",
    kind: "ملك عام (PD)",
    link: "https://digi.ub.uni-heidelberg.de/diglit/codheidorient157",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "مكتبة جامعة هايدلبرغ",
    cover: "parchment",
    copy: "326 ورقة، نسخ 1077 هجرية (1666 م). معجم في غريب ألفاظ الحديث. رقم الحفظ Cod. Heid. Orient. 157.",
  },
  {
    id: "anwar-tanzil-hd180",
    title: "أنوار التنزيل وأسرار التأويل",
    author: "البيضاوي، ت 685 هجرية (1286 م)",
    authorName: "البيضاوي",
    death: "ت 685 هجرية (1286 م)",
    shelf: "Cod. Heid. Orient. 180",
    folios: "486 ورقة",
    copied: "1060 هـ (1650 م)",
    library: "مكتبة جامعة هايدلبرغ",
    libName: "مكتبة جامعة هايدلبرغ",
    city: "هايدلبرغ",
    license: "ملك عام (Public Domain Mark 1.0) حسب سجل المكتبة. Credit: Heidelberg University Library",
    kind: "ملك عام (PD)",
    link: "https://digi.ub.uni-heidelberg.de/diglit/codheidorient180",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "مكتبة جامعة هايدلبرغ",
    cover: "parchment",
    copy: "486 ورقة، نسخ 1060 هجرية (1650 م). تفسير البيضاوي، من متون التفسير المقروءة في المغرب. رقم الحفظ Cod. Heid. Orient. 180.",
  },
  {
    id: "sharh-wiqaya-hd165",
    title: "شرح الوقاية",
    author: "المحبوبي",
    authorName: "المحبوبي",
    death: "غير معروف",
    shelf: "Cod. Heid. Orient. 165",
    folios: "256 ورقة",
    copied: "962 هـ (1555 م)",
    library: "مكتبة جامعة هايدلبرغ",
    libName: "مكتبة جامعة هايدلبرغ",
    city: "هايدلبرغ",
    license: "ملك عام (Public Domain Mark 1.0) حسب سجل المكتبة. Credit: Heidelberg University Library",
    kind: "ملك عام (PD)",
    link: "https://digi.ub.uni-heidelberg.de/diglit/codheidorient165",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "مكتبة جامعة هايدلبرغ",
    cover: "parchment",
    copy: "256 ورقة، نسخ 962 هجرية (1555 م). شرح على «وقاية الرواية» في الفقه الحنفي. نسخة ثانية للكتاب في المكتبة. رقم الحفظ Cod. Heid. Orient. 165.",
  },
  {
    id: "diwan-dawawin-hd186",
    title: "ديوان الدواوين وريحان الرياحين",
    author: "مجهول",
    authorName: "مجهول",
    death: "غير معروف",
    shelf: "Cod. Heid. Orient. 186",
    folios: "361 ورقة",
    copied: "1196 هـ (1782 م)",
    library: "مكتبة جامعة هايدلبرغ",
    libName: "مكتبة جامعة هايدلبرغ",
    city: "هايدلبرغ",
    license: "ملك عام (Public Domain Mark 1.0) حسب سجل المكتبة. Credit: Heidelberg University Library",
    kind: "ملك عام (PD)",
    link: "https://digi.ub.uni-heidelberg.de/diglit/codheidorient186",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "مكتبة جامعة هايدلبرغ",
    cover: "parchment",
    copy: "361 ورقة، نسخ 1196 هجرية (1782 م). مجموع أدبي. رقم الحفظ Cod. Heid. Orient. 186.",
  },
  {
    id: "taghyir-tanqih-hd203",
    title: "تغيير التنقيح",
    author: "مجهول",
    authorName: "مجهول",
    death: "غير معروف",
    shelf: "Cod. Heid. Orient. 203",
    folios: "243 ورقة",
    copied: "نحو 1750 م",
    library: "مكتبة جامعة هايدلبرغ",
    libName: "مكتبة جامعة هايدلبرغ",
    city: "هايدلبرغ",
    license: "ملك عام (Public Domain Mark 1.0) حسب سجل المكتبة. Credit: Heidelberg University Library",
    kind: "ملك عام (PD)",
    link: "https://digi.ub.uni-heidelberg.de/diglit/codheidorient203",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "مكتبة جامعة هايدلبرغ",
    cover: "parchment",
    copy: "243 ورقة، نسخ نحو 1750 م. كتاب في أصول الفقه. رقم الحفظ Cod. Heid. Orient. 203.",
  },
  {
    id: "kinnat-murad-hd42",
    title: "كنة المراد في بيان بانت سعاد",
    author: "السيوطي، ت 911 هجرية (1505 م)",
    authorName: "السيوطي",
    death: "ت 911 هجرية (1505 م)",
    shelf: "Cod. Heid. Orient. 42",
    folios: "70 ورقة",
    copied: "منتصف القرن 19 م",
    library: "مكتبة جامعة هايدلبرغ",
    libName: "مكتبة جامعة هايدلبرغ",
    city: "هايدلبرغ",
    license: "ملك عام (Public Domain Mark 1.0) حسب سجل المكتبة. Credit: Heidelberg University Library",
    kind: "ملك عام (PD)",
    link: "https://digi.ub.uni-heidelberg.de/diglit/codheidorient42",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "مكتبة جامعة هايدلبرغ",
    cover: "parchment",
    copy: "70 ورقة، نسخ منتصف القرن 19 الميلادي. شرح على قصيدة كعب بن زهير «بانت سعاد». رقم الحفظ Cod. Heid. Orient. 42.",
  },
  {
    id: "sharh-banat-suad-hd43",
    title: "شرح قصيدة بانت سعاد",
    author: "ابن هشام الأنصاري، ت 761 هجرية (1360 م)",
    authorName: "ابن هشام الأنصاري",
    death: "ت 761 هجرية (1360 م)",
    shelf: "Cod. Heid. Orient. 43",
    folios: "88 ورقة",
    copied: "بلا تاريخ",
    library: "مكتبة جامعة هايدلبرغ",
    libName: "مكتبة جامعة هايدلبرغ",
    city: "هايدلبرغ",
    license: "ملك عام (Public Domain Mark 1.0) حسب سجل المكتبة. Credit: Heidelberg University Library",
    kind: "ملك عام (PD)",
    link: "https://digi.ub.uni-heidelberg.de/diglit/codheidorient43",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "مكتبة جامعة هايدلبرغ",
    cover: "parchment",
    copy: "88 ورقة، والتاريخ غير مذكور في سجل المكتبة. شرح على قصيدة كعب بن زهير. رقم الحفظ Cod. Heid. Orient. 43.",
  },
  {
    id: "maqsura-hd45",
    title: "المقصورة",
    author: "ابن دريد، ت 321 هجرية (933 م)",
    authorName: "ابن دريد",
    death: "ت 321 هجرية (933 م)",
    shelf: "Cod. Heid. Orient. 45",
    folios: "50 ورقة",
    copied: "نحو 1800 م",
    library: "مكتبة جامعة هايدلبرغ",
    libName: "مكتبة جامعة هايدلبرغ",
    city: "هايدلبرغ",
    license: "ملك عام (Public Domain Mark 1.0) حسب سجل المكتبة. Credit: Heidelberg University Library",
    kind: "ملك عام (PD)",
    link: "https://digi.ub.uni-heidelberg.de/diglit/codheidorient45",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "مكتبة جامعة هايدلبرغ",
    cover: "parchment",
    copy: "50 ورقة، نسخ نحو 1800 م. مقصورة ابن دريد في الشعر. رقم الحفظ Cod. Heid. Orient. 45.",
  },
  {
    id: "kafi-arud-hd48",
    title: "الكافي في علمي العروض والقوافي",
    author: "مجهول",
    authorName: "مجهول",
    death: "غير معروف",
    shelf: "Cod. Heid. Orient. 48",
    folios: "10 ورقات",
    copied: "1035 هـ (1626 م)",
    library: "مكتبة جامعة هايدلبرغ",
    libName: "مكتبة جامعة هايدلبرغ",
    city: "هايدلبرغ",
    license: "ملك عام (Public Domain Mark 1.0) حسب سجل المكتبة. Credit: Heidelberg University Library",
    kind: "ملك عام (PD)",
    link: "https://digi.ub.uni-heidelberg.de/diglit/codheidorient48",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "مكتبة جامعة هايدلبرغ",
    cover: "parchment",
    copy: "10 ورقات، نسخ 1035 هجرية (1626 م). متن في العروض والقافية. رقم الحفظ Cod. Heid. Orient. 48.",
  },
  {
    id: "quran-1341-bsb",
    title: "القرآن الكريم (رقّ قديم، أقدم نسخة)",
    author: "نسخة مصحفية مخطوطة",
    authorName: "نسخة مصحفية",
    death: "",
    shelf: "Cod.arab. 1341",
    folios: "ورقة واحدة",
    copied: "ق9-10 م",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00019160",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    cover: "madder",
    copy: "ورقة واحدة من رقّ قديم بخط كوفي، ق9-10 م. أقدم نص في الكتالوج كله. رقم الحفظ Cod.arab. 1341.",
  },
  {
    id: "quran-2848-bsb",
    title: "القرآن الكريم (مصحف كامل)",
    author: "نسخة مصحفية مخطوطة",
    authorName: "نسخة مصحفية",
    death: "",
    shelf: "Cod.arab. 2848",
    folios: "236 ورقة",
    copied: "1279 هـ (1862-63 م)",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00137318",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    cover: "madder",
    copy: "236 ورقة، نسخ 1279 هجرية (1862-63 م). مصحف كامل بخط نسخي. رقم الحفظ Cod.arab. 2848.",
  },
  {
    id: "quran-69-bsb",
    title: "القرآن الكريم — الجزء الرابع",
    author: "نسخة مصحفية مخطوطة",
    authorName: "نسخة مصحفية",
    death: "",
    shelf: "Cod.arab. 69",
    folios: "18 ورقة",
    copied: "قبل 1867 م",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00081416",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    cover: "madder",
    copy: "18 ورقة، الجزء الرابع من مصحف، قبل 1867 م. رقم الحفظ Cod.arab. 69.",
  },
  {
    id: "quran-6-bsb",
    title: "القرآن الكريم (مصحف مذهّب)",
    author: "نسخة مصحفية مخطوطة",
    authorName: "نسخة مصحفية",
    death: "",
    shelf: "Cod.arab. 6",
    folios: "280 ورقة",
    copied: "ق14 م",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00047630",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    cover: "madder",
    copy: "280 ورقة، ق14 م. مصحف بصفحة عنوان مذهّبة بالذهب والأزرق. رقم الحفظ Cod.arab. 6.",
  },
  {
    id: "quran-2758-bsb",
    title: "القرآن الكريم (إطار وحبر ذهبي)",
    author: "نسخة مصحفية مخطوطة",
    authorName: "نسخة مصحفية",
    death: "",
    shelf: "Cod.arab. 2758",
    folios: "230 ورقة",
    copied: "شوال 1262 هـ (1846 م)",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00137317",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    cover: "madder",
    copy: "230 ورقة، نسخ شوال 1262 هجرية (1846 م). إطار ذهبي وحبر ذهبي. رقم الحفظ Cod.arab. 2758.",
  },
  {
    id: "quran-2718-bsb",
    title: "القرآن الكريم (إطار ذهبي)",
    author: "نسخة مصحفية مخطوطة",
    authorName: "نسخة مصحفية",
    death: "",
    shelf: "Cod.arab. 2718",
    folios: "309 ورقة",
    copied: "1851 م",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00014970",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    cover: "madder",
    copy: "309 ورقة، نسخ 1851 م. إطار ذهبي على ورق مصفر. رقم الحفظ Cod.arab. 2718.",
  },
  {
    id: "quran-1-bsb",
    title: "القرآن الكريم (نسخة مؤرخة 1226م)",
    author: "نسخة مصحفية مخطوطة",
    authorName: "نسخة مصحفية",
    death: "",
    shelf: "Cod.arab. 1",
    folios: "130 ورقة",
    copied: "624 هـ (1226 م)",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00040328",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    cover: "madder",
    copy: "130 ورقة، نسخ 624 هجرية (1226 م). نص كثيف بخط قديم. رقم الحفظ Cod.arab. 1.",
  },
  {
    id: "quran-2640-bsb",
    title: "القرآن الكريم (إطار ذهبي وعلامات ملوّنة)",
    author: "نسخة مصحفية مخطوطة",
    authorName: "نسخة مصحفية",
    death: "",
    shelf: "Cod.arab. 2640",
    folios: "321 ورقة",
    copied: "1562-1574 م",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00137311",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    cover: "madder",
    copy: "321 ورقة، نسخ 1562-1574 م. إطار ذهبي وعلامات أزرق وذهبي في المحيط. رقم الحفظ Cod.arab. 2640.",
  },
  {
    id: "quran-2670-bsb",
    title: "القرآن الكريم (صفحة عنوان مذهّبة)",
    author: "نسخة مصحفية مخطوطة",
    authorName: "نسخة مصحفية",
    death: "",
    shelf: "Cod.arab. 2670",
    folios: "32 ورقة",
    copied: "ق14 م",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00137312",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    cover: "madder",
    copy: "32 ورقة، ق14 م. صفحة عنوان بالذهب والأزرق. رقم الحفظ Cod.arab. 2670.",
  },
  {
    id: "quran-2-bsb",
    title: "القرآن الكريم — المجلد الأول",
    author: "نسخة مصحفية مخطوطة",
    authorName: "نسخة مصحفية",
    death: "",
    shelf: "Cod.arab. 2",
    folios: "122 ورقة",
    copied: "رجب 705 هـ (1306 م)",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00047627",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    cover: "madder",
    copy: "122 ورقة، نسخ رجب 705 هجرية (1306 م). المجلد الأول من مصحف في مجلدين؛ المجلد الثاني هو Cod.arab. 3 في نفس الكتالوج. رقم الحفظ Cod.arab. 2.",
  },
  {
    id: "quran-3-bsb",
    title: "القرآن الكريم — المجلد الثاني",
    author: "نسخة مصحفية مخطوطة",
    authorName: "نسخة مصحفية",
    death: "",
    shelf: "Cod.arab. 3",
    folios: "115 ورقة",
    copied: "رجب 705 هـ (1306 م)",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00047628",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    cover: "madder",
    copy: "115 ورقة، نسخ رجب 705 هجرية (1306 م). المجلد الثاني من مصحف في مجلدين، بمداليات ذهبية؛ المجلد الأول هو Cod.arab. 2 في نفس الكتالوج. رقم الحفظ Cod.arab. 3.",
  },
  {
    id: "quran-8-bsb",
    title: "القرآن الكريم (عناوين حمراء)",
    author: "نسخة مصحفية مخطوطة",
    authorName: "نسخة مصحفية",
    death: "",
    shelf: "Cod.arab. 8",
    folios: "228 ورقة",
    copied: "969 هـ (1561-62 م)",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00052290",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    cover: "madder",
    copy: "228 ورقة، نسخ 969 هجرية (1561-62 م). عناوين حمراء على ورق كريمي. رقم الحفظ Cod.arab. 8.",
  },
  {
    id: "quran-29-bsb",
    title: "القرآن الكريم (إطار أزرق وذهبي)",
    author: "نسخة مصحفية مخطوطة",
    authorName: "نسخة مصحفية",
    death: "",
    shelf: "Cod.arab. 29",
    folios: "437 ورقة",
    copied: "قبل 1867 م",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00159788",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    cover: "madder",
    copy: "437 ورقة، قبل 1867 م. إطار أزرق وذهبي وعلامات حمراء. رقم الحفظ Cod.arab. 29.",
  },
  {
    id: "quran-74-bsb",
    title: "القرآن الكريم — الجزء الثالث والعشرون",
    author: "نسخة مصحفية مخطوطة",
    authorName: "نسخة مصحفية",
    death: "",
    shelf: "Cod.arab. 74",
    folios: "16 ورقة",
    copied: "قبل 1867 م",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00081417",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    cover: "madder",
    copy: "16 ورقة، الجزء الثالث والعشرون من مصحف، قبل 1867 م. إطار أحمر على ورق كريمي. رقم الحفظ Cod.arab. 74.",
  },
  {
    id: "manahil-safa-bsb380",
    title: "منهاج الصفا بتواريخ الأئمة الخلفاء",
    author: "السيوطي",
    authorName: "جلال الدين السيوطي",
    death: "911 هـ / 1505 م",
    shelf: "Cod.arab. 380",
    folios: "412 ورقة",
    copied: "28 شعبان 1185 هـ (1771 م)",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00008708",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    cover: "madder",
    copy: "412 ورقة، نسخ 28 شعبان 1185 هجرية (1771 م). في تواريخ الخلفاء. رقم الحفظ Cod.arab. 380.",
  },
  {
    id: "nukat-muqaddima-bsb1212",
    title: "النكت على مقدمة ابن الصلاح",
    author: "الزركشي",
    authorName: "بدر الدين الزركشي",
    death: "794 هـ / 1392 م",
    shelf: "Cod.arab. 1212",
    folios: "272 ورقة",
    copied: "بلا تاريخ",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00118355",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    cover: "madder",
    copy: "272 ورقة، بلا تاريخ في السجل. في علوم الحديث، على مقدمة ابن الصلاح. رقم الحفظ Cod.arab. 1212.",
  },
  {
    id: "sharh-shafiya-bsb1247",
    title: "شرح الشافية في علم التصريف",
    author: "رضي الدين الأستراباذي",
    authorName: "رضي الدين الأستراباذي",
    death: "686 هـ / 1287 م",
    shelf: "Cod.arab. 1247",
    folios: "135 ورقة",
    copied: "950 هـ (1543 م)",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00118370",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    cover: "madder",
    copy: "135 ورقة، نسخ 950 هجرية (1543 م). شرح على شافية ابن الحاجب في التصريف. رقم الحفظ Cod.arab. 1247.",
  },
  {
    id: "discorides-or289",
    title: "كتاب الحشائش في هيولى العلاج الطبي",
    author: "ديسقوريدوس",
    authorName: "ديسقوريدوس",
    death: "ق1 م",
    shelf: "Or. 289",
    folios: "233 لوحة",
    copied: "بلا تاريخ",
    library: "مكتبة جامعة ليدن، لايدن",
    libName: "مكتبة جامعة ليدن",
    city: "لايدن",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Universitaire Bibliotheken Leiden.",
    kind: "ملك عام (PDM)",
    link: "https://digitalcollections.universiteitleiden.nl/view/item/3641201",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "Courtesy of Leiden University Libraries",
    cover: "madder",
    copy: "233 لوحة، بلا تاريخ في السجل. صفحات فيها رسوم نباتات ملوّنة (كتاب الحشائش). رقم الحفظ Or. 289.",
  },
  {
    id: "istakhri-masalik-or3101",
    title: "مختصر كتاب المسالك والممالك",
    author: "الإصطخري",
    authorName: "الإصطخري",
    death: "ق4 هـ / ق10 م",
    shelf: "Or. 3101",
    folios: "60 لوحة",
    copied: "بلا تاريخ",
    library: "مكتبة جامعة ليدن، لايدن",
    libName: "مكتبة جامعة ليدن",
    city: "لايدن",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Universitaire Bibliotheken Leiden.",
    kind: "ملك عام (PDM)",
    link: "https://digitalcollections.universiteitleiden.nl/view/item/1577846",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "Courtesy of Leiden University Libraries",
    cover: "madder",
    copy: "60 لوحة، بلا تاريخ في السجل. في المسالك والممالك، بخط نسخي كبير. رقم الحفظ Or. 3101.",
  },
  {
    id: "yatimah-dahr-or23b",
    title: "يتيمة الدهر في محاسن أهل العصر",
    author: "الثعالبي",
    authorName: "أبو منصور الثعالبي",
    death: "429 هـ / 1038 م",
    shelf: "Or. 23b",
    folios: "",
    copied: "1566 م",
    library: "مكتبة جامعة ليدن، لايدن",
    libName: "مكتبة جامعة ليدن",
    city: "لايدن",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Universitaire Bibliotheken Leiden.",
    kind: "ملك عام (PDM)",
    link: "https://digitalcollections.universiteitleiden.nl/view/item/3321138",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "Courtesy of Leiden University Libraries",
    cover: "madder",
    copy: "نسخة غير كاملة (السجل يقول Incomplete)، نسخ 1566 م. رقم الحفظ Or. 23b.",
  },
  {
    id: "jamhara-ibn-durayd-or321b",
    title: "الجمهرة في اللغة",
    author: "ابن دريد",
    authorName: "أبو بكر محمد بن دريد الأزدى",
    death: "321 هـ / 933 م",
    shelf: "Or. 321 b",
    folios: "353 لوحة",
    copied: "بلا تاريخ",
    library: "مكتبة جامعة ليدن، لايدن",
    libName: "مكتبة جامعة ليدن",
    city: "لايدن",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Universitaire Bibliotheken Leiden.",
    kind: "ملك عام (PDM)",
    link: "https://digitalcollections.universiteitleiden.nl/view/item/2022644",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "Courtesy of Leiden University Libraries",
    cover: "madder",
    copy: "353 لوحة، بلا تاريخ في السجل. المؤلف حسب المخطوط نفسه (صفحة العنوان، اللوحة 5)؛ سجل المكتبة خالٍ من حقل المؤلف. رقم الحفظ Or. 321 b.",
  },
  {
    id: "gharib-hadith-or298",
    title: "غريب الحديث",
    author: "أبو عبيد القاسم بن سلام",
    authorName: "أبو عبيد القاسم بن سلام",
    death: "224 هـ / 837 م",
    shelf: "Or. 298",
    folios: "241 ورقة",
    copied: "بلا تاريخ",
    library: "مكتبة جامعة ليدن، لايدن",
    libName: "مكتبة جامعة ليدن",
    city: "لايدن",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Universitaire Bibliotheken Leiden.",
    kind: "ملك عام (PDM)",
    link: "https://digitalcollections.universiteitleiden.nl/view/item/2000455",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "Courtesy of Leiden University Libraries",
    cover: "madder",
    copy: "نسخة غير كاملة (السجل: Incomplete)، 241 ورقة، بلا تاريخ. عناوين بالأحمر على ورق كريمي. رقم الحفظ Or. 298.",
  },
  {
    id: "hidayat-al-uqul-or25660",
    title: "هداية العقول إلى غاية السؤل في علم الأصول",
    author: "ابن المبرد",
    authorName: "ابن المبرد",
    death: "909 هـ / 1503 م",
    shelf: "Or. 25.660",
    folios: "293 ورقة",
    copied: "بين 1074 و1078 هـ",
    library: "مكتبة جامعة ليدن، لايدن",
    libName: "مكتبة جامعة ليدن",
    city: "لايدن",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Universitaire Bibliotheken Leiden.",
    kind: "ملك عام (PDM)",
    link: "https://digitalcollections.universiteitleiden.nl/view/item/2546486",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "Courtesy of Leiden University Libraries",
    cover: "madder",
    copy: "293 ورقة، نسخ بين 1074 و1078 هجرية. نص كثيف بالحواشي وعناوين بالأحمر. رقم الحفظ Or. 25.660.",
  },
  {
    id: "maqrizi-khitat-or276",
    title: "المواعظ والاعتبار بذكر الخطط والآثار",
    author: "المقريزي",
    authorName: "تقي الدين المقريزي",
    death: "845 هـ / 1442 م",
    shelf: "Or. 276",
    folios: "487 ورقة",
    copied: "بلا تاريخ",
    library: "مكتبة جامعة ليدن، لايدن",
    libName: "مكتبة جامعة ليدن",
    city: "لايدن",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Universitaire Bibliotheken Leiden.",
    kind: "ملك عام (PDM)",
    link: "https://digitalcollections.universiteitleiden.nl/view/item/2550501",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "Courtesy of Leiden University Libraries",
    cover: "madder",
    copy: "487 ورقة، بلا تاريخ في السجل. في الخطط والآثار، ورق كريمي وعنوان أحمر في الأعلى. رقم الحفظ Or. 276.",
  },
  {
    id: "asrar-dabusi-hd261",
    title: "كتاب الأسرار",
    author: "أبو زيد الدبوسي",
    authorName: "أبو زيد الدبوسي",
    death: "430 هـ",
    shelf: "Cod. Heid. Orient. 261",
    folios: "745 صفحة",
    copied: "ق18 م",
    library: "مكتبة جامعة هايدلبرغ",
    libName: "مكتبة جامعة هايدلبرغ",
    city: "هايدلبرغ",
    license: "ملك عام (Public Domain Mark 1.0) حسب سجل المكتبة. Credit: Heidelberg University Library",
    kind: "ملك عام (PD)",
    link: "https://digi.ub.uni-heidelberg.de/diglit/codheidorient261",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "مكتبة جامعة هايدلبرغ",
    cover: "madder",
    copy: "745 صفحة، ق18 م. في أصول الفقه الحنفي. رقم الحفظ Cod. Heid. Orient. 261.",
  },
  {
    id: "diwan-khafaji-hd266",
    title: "ديوان الخفاجي",
    author: "شهاب الدين أحمد الخفاجي",
    authorName: "شهاب الدين الخفاجي",
    death: "1069 هـ / 1659 م",
    shelf: "Cod. Heid. Orient. 266",
    folios: "547 صفحة",
    copied: "1075 هـ (1664 م)",
    library: "مكتبة جامعة هايدلبرغ",
    libName: "مكتبة جامعة هايدلبرغ",
    city: "هايدلبرغ",
    license: "ملك عام (Public Domain Mark 1.0) حسب سجل المكتبة. Credit: Heidelberg University Library",
    kind: "ملك عام (PD)",
    link: "https://digi.ub.uni-heidelberg.de/diglit/codheidorient266",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "مكتبة جامعة هايدلبرغ",
    cover: "madder",
    copy: "547 صفحة، نسخ 1075 هجرية (1664 م). ديوان شعر. رقم الحفظ Cod. Heid. Orient. 266.",
  },
  {
    id: "qasidat-burda-hd223",
    title: "قصيدة البردة",
    author: "البوصيري",
    authorName: "شرف الدين البوصيري",
    death: "696 هـ / 1297 م",
    shelf: "Cod. Heid. Orient. 223",
    folios: "",
    copied: "بلا تاريخ",
    library: "مكتبة جامعة هايدلبرغ",
    libName: "مكتبة جامعة هايدلبرغ",
    city: "هايدلبرغ",
    license: "ملك عام (Public Domain Mark 1.0) حسب سجل المكتبة. Credit: Heidelberg University Library",
    kind: "ملك عام (PD)",
    link: "https://digi.ub.uni-heidelberg.de/diglit/codheidorient223",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "مكتبة جامعة هايدلبرغ",
    cover: "madder",
    copy: "بلا تاريخ في السجل. صفحة افتتاح مذهّبة بإطار ذهبي وأزرق وخط ثلث كبير. رقم الحفظ Cod. Heid. Orient. 223.",
  },
  {
    id: "mustatraf-hd65",
    title: "المستطرف في كل فن مستظرف",
    author: "الأبشيهي",
    authorName: "شهاب الدين الأبشيهي",
    death: "850 هـ / 1446 م",
    shelf: "Cod. Heid. Orient. 65",
    folios: "361 صفحة",
    copied: "ق16-17 م",
    library: "مكتبة جامعة هايدلبرغ",
    libName: "مكتبة جامعة هايدلبرغ",
    city: "هايدلبرغ",
    license: "ملك عام (Public Domain Mark 1.0) حسب سجل المكتبة. Credit: Heidelberg University Library",
    kind: "ملك عام (PD)",
    link: "https://digi.ub.uni-heidelberg.de/diglit/codheidorient65",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "مكتبة جامعة هايدلبرغ",
    cover: "madder",
    copy: "361 صفحة، ق16-17 م. في كل فن مستظرف. رقم الحفظ Cod. Heid. Orient. 65.",
  },
  {
    id: "alam-al-nas-hd70",
    title: "أعلام الناس بما وقع للبرامكة مع بني العباس",
    author: "محمد دياب الأتلدي",
    authorName: "محمد دياب الأتلدي",
    death: "1200 هـ / 1786 م",
    shelf: "Cod. Heid. Orient. 70",
    folios: "538 صفحة",
    copied: "بلا تاريخ",
    library: "مكتبة جامعة هايدلبرغ",
    libName: "مكتبة جامعة هايدلبرغ",
    city: "هايدلبرغ",
    license: "ملك عام (Public Domain Mark 1.0) حسب سجل المكتبة. Credit: Heidelberg University Library",
    kind: "ملك عام (PD)",
    link: "https://digi.ub.uni-heidelberg.de/diglit/codheidorient70",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "مكتبة جامعة هايدلبرغ",
    cover: "madder",
    copy: "538 صفحة، بلا تاريخ في السجل. أخبار البرامكة مع بني العباس. رقم الحفظ Cod. Heid. Orient. 70.",
  },
  {
    id: "zahr-al-kimam-hd75",
    title: "زهر الكمام في قصة يوسف عليه السلام",
    author: "عمر بن إبراهيم الأوسي الأنصاري",
    authorName: "عمر بن إبراهيم الأوسي",
    death: "",
    shelf: "Cod. Heid. Orient. 75",
    folios: "361 صفحة",
    copied: "1246 هـ (1831 م)",
    library: "مكتبة جامعة هايدلبرغ",
    libName: "مكتبة جامعة هايدلبرغ",
    city: "هايدلبرغ",
    license: "ملك عام (Public Domain Mark 1.0) حسب سجل المكتبة. Credit: Heidelberg University Library",
    kind: "ملك عام (PD)",
    link: "https://digi.ub.uni-heidelberg.de/diglit/codheidorient75",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "مكتبة جامعة هايدلبرغ",
    cover: "madder",
    copy: "361 صفحة، نسخ 1246 هجرية (1831 م). في قصة يوسف عليه السلام. رقم الحفظ Cod. Heid. Orient. 75.",
  },
  {
    id: "or-278-leiden",
    title: "مجموع: شرح جالينوس",
    author: "عبد الله بن الطيب العراقي",
    authorName: "ابن الطيب العراقي",
    death: "435 هـ / 1043 م",
    shelf: "Or. 278",
    folios: "217 صفحة",
    copied: "بلا تاريخ",
    library: "مكتبة جامعة لايدن، هولندا",
    libName: "مكتبة جامعة ليدن",
    city: "لايدن",
    license: "ملك عام (Public Domain Mark 1.0): بلا قيود، والبيع مسموح — Universiteitsbibliotheek Leiden.",
    kind: "ملك عام (PDM 1.0)",
    link: "https://digitalcollections.universiteitleiden.nl/view/item/2008686",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "ink",
    copy: "217 صفحة، وتاريخ النسخ غير مسجل في السجل. مجموع فيه شرح جالينوس. رقم الحفظ Or. 278.",
  },
  {
    id: "or-23268-leiden",
    title: "الإيضاح، شرح المصباح",
    author: "غير مذكور في السجل",
    authorName: "غير مذكور في السجل",
    death: "",
    shelf: "Or. 23.268",
    folios: "226 صفحة",
    copied: "بلا تاريخ",
    library: "مكتبة جامعة لايدن، هولندا",
    libName: "مكتبة جامعة ليدن",
    city: "لايدن",
    license: "ملك عام (Public Domain Mark 1.0): بلا قيود، والبيع مسموح — Universiteitsbibliotheek Leiden.",
    kind: "ملك عام (PDM 1.0)",
    link: "https://digitalcollections.universiteitleiden.nl/view/item/2509674",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "madder",
    copy: "226 صفحة، وتاريخ النسخ واسم المؤلف غير مسجلين في السجل. شرح على «المصباح» في النحو. رقم الحفظ Or. 23.268.",
  },
  {
    id: "kifayat-arib-bsb",
    title: "كفاية الأريب عن مشاورة الطبيب",
    author: "ابن الصائغ سري الدين أحمد بن محمد",
    authorName: "ابن الصائغ",
    death: "",
    shelf: "Cod.arab. 1226",
    folios: "38 ورقة",
    copied: "قبل 1867 م",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00135838",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    cover: "ink",
    copy: "38 ورقة، نسخ قبل 1867 م. في الطب ومشاورة الطبيب. رقم الحفظ Cod.arab. 1226.",
  },
  {
    id: "husn-maqsid-bsb",
    title: "حسن المقصد في عمل المولد",
    author: "جلال الدين السيوطي",
    authorName: "السيوطي",
    death: "911 هـ / 1505 م",
    shelf: "Cod.arab. 1653",
    folios: "12 ورقة",
    copied: "4 ربيع الثاني 1299 هـ / 1882 م",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00135410",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    cover: "madder",
    copy: "12 ورقة، نسخ 4 ربيع الثاني 1299 هجرية (1882 م). رسالة في عمل المولد. رقم الحفظ Cod.arab. 1653.",
  },
  {
    id: "takmila-razi-bsb",
    title: "التكملة",
    author: "الرازي، علي بن أحمد بن مكي (ت 601 هـ / 1201 م)",
    authorName: "الرازي",
    death: "601 هـ / 1201 م",
    shelf: "Cod.arab. 259",
    folios: "169 ورقة",
    copied: "بلا تاريخ",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00131570",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    cover: "ink",
    copy: "169 ورقة، والتاريخ غير مسجل في السجل. مساهم في النسخة: الأهوازي، حامد بن أبي القاسم. رقم الحفظ Cod.arab. 259.",
  },
  {
    id: "fadl-mubin-bsb",
    title: "الفضل المبين عند فقد البنات والبنين",
    author: "الصالحي محمد بن يوسف",
    authorName: "الصالحي",
    death: "942 هـ / 1536 م",
    shelf: "Cod.arab. 1099",
    folios: "113 ورقة",
    copied: "قبل 1710 م",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00093571",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    cover: "madder",
    copy: "113 ورقة، نسخ قبل 1710 م. رسالة في فقد الأولاد. رقم الحفظ Cod.arab. 1099.",
  },
  {
    id: "burhan-karmani-bsb",
    title: "البرهان في متشابه القرآن",
    author: "الكرماني",
    authorName: "الكرماني",
    death: "نحو 505 هـ / 1111 م",
    shelf: "Cod.arab. 1206",
    folios: "70 ورقة",
    copied: "809 هـ / 1406 م",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00118354",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    cover: "ink",
    copy: "70 ورقة، نسخ 809 هجرية (1406 م). في متشابه القرآن. رقم الحفظ Cod.arab. 1206.",
  },
  {
    id: "quran-1113-bsb",
    title: "القرآن الكريم (مصحف مذهّب)",
    author: "نسخة مصحفية مخطوطة",
    authorName: "نسخة مصحفية",
    death: "",
    shelf: "Cod.arab. 1113",
    folios: "185 ورقة",
    copied: "790 هـ (1388 م)",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/view/bsb00137309",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    cover: "madder",
    copy: "185 ورقة، نسخ 790 هجرية (1388 م). مصحف بخط نسخي، صفحة افتتاحية مذهّبة، وعناوين السور بالذهب. رقم الحفظ Cod.arab. 1113.",
  },
  {
    id: "quran-47-bsb",
    title: "القرآن الكريم (خط ذهبي)",
    author: "نسخة مصحفية مخطوطة",
    authorName: "نسخة مصحفية",
    death: "",
    shelf: "Cod.arab. 47",
    folios: "474 ورقة",
    copied: "1630 م",
    library: "مكتبة ولاية بافاريا، ميونخ",
    libName: "مكتبة ولاية بافاريا",
    city: "ميونخ",
    license: "ملك عام (Public Domain Mark 1.0): بلا إذن وبلا رسوم، والبيع مسموح — Bayerische Staatsbibliothek.",
    kind: "ملك عام (PDM)",
    link: "https://www.digitale-sammlungen.de/en/show/bsb00160493",
    sale: true,
    price: 90,
    format: "pdf",
    credit: "Courtesy of Bayerische Staatsbibliothek, München",
    cover: "madder",
    copy: "474 ورقة، نسخ 1630 م. مصحف بخط ذهبي على ورق بني. رقم الحفظ Cod.arab. 47.",
  },
  {
    id: "tuhfat-al-hukkam-hd247",
    title: "الإتقان والإحكام في تحفة الحكام",
    author: "ابن عاصم الغرناطي، ت 1426 ميلادية",
    authorName: "ابن عاصم الغرناطي",
    death: "ت 1426 م",
    shelf: "Cod. Heid. Orient. 247",
    folios: "239 ورقة",
    copied: "1091 هجرية / 1680 م",
    library: "مكتبة جامعة هايدلبرغ",
    libName: "مكتبة جامعة هايدلبرغ",
    city: "هايدلبرغ",
    license: "ملك عام (Public Domain Mark 1.0) حسب سجل المكتبة. Credit: Heidelberg University Library",
    kind: "ملك عام (PD)",
    link: "https://digi.ub.uni-heidelberg.de/diglit/codheidorient247",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "مكتبة جامعة هايدلبرغ",
    copy: "239 ورقة، نسخ 1091 هجرية / 1680 م، أرجوزة تحفة الحكام في الفقه المالكي. رقم الحفظ Cod. Heid. Orient. 247.",
  },
  {
    id: "tadhkira-nasiriyya-hd144",
    title: "التذكرة الناصرية",
    author: "نصير الدين الطوسي، ت 1274 ميلادية",
    authorName: "الطوسي",
    death: "ت 1274 م",
    shelf: "Cod. Heid. Orient. 144",
    folios: "88 ورقة",
    copied: "نحو 1650 م",
    library: "مكتبة جامعة هايدلبرغ",
    libName: "مكتبة جامعة هايدلبرغ",
    city: "هايدلبرغ",
    license: "ملك عام (Public Domain Mark 1.0) حسب سجل المكتبة. Credit: Heidelberg University Library",
    kind: "ملك عام (PD)",
    link: "https://digi.ub.uni-heidelberg.de/diglit/codheidorient144",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "مكتبة جامعة هايدلبرغ",
    copy: "88 ورقة، نسخ نحو 1650 م، في الطب. رقم الحفظ Cod. Heid. Orient. 144.",
  },
  {
    id: "sawa-iq-muhriqa-hd234",
    title: "الصواعق المحرقة في الرد على أهل البدع والزندقة",
    author: "ابن حجر الهيتمي، ت 1566 ميلادية",
    authorName: "ابن حجر الهيتمي",
    death: "ت 1566 م",
    shelf: "Cod. Heid. Orient. 234",
    folios: "223 ورقة",
    copied: "1090–1091 هجرية / 1679–1680 م",
    library: "مكتبة جامعة هايدلبرغ",
    libName: "مكتبة جامعة هايدلبرغ",
    city: "هايدلبرغ",
    license: "ملك عام (Public Domain Mark 1.0) حسب سجل المكتبة. Credit: Heidelberg University Library",
    kind: "ملك عام (PD)",
    link: "https://digi.ub.uni-heidelberg.de/diglit/codheidorient234",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "مكتبة جامعة هايدلبرغ",
    copy: "223 ورقة، نسخ 1090–1091 هجرية / 1679–1680 م، في الرد على أهل البدع. رقم الحفظ Cod. Heid. Orient. 234.",
  },
  {
    id: "kashf-mujawaza-hd243",
    title: "الكشف عن مجاوزة هذه الأمة الألف",
    author: "جلال الدين السيوطي، ت 1505 ميلادية",
    authorName: "السيوطي",
    death: "ت 1505 م",
    shelf: "Cod. Heid. Orient. 243",
    folios: "30 ورقة",
    copied: "1058 هجرية / 1648 م",
    library: "مكتبة جامعة هايدلبرغ",
    libName: "مكتبة جامعة هايدلبرغ",
    city: "هايدلبرغ",
    license: "ملك عام (Public Domain Mark 1.0) حسب سجل المكتبة. Credit: Heidelberg University Library",
    kind: "ملك عام (PD)",
    link: "https://digi.ub.uni-heidelberg.de/diglit/codheidorient243",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "مكتبة جامعة هايدلبرغ",
    copy: "30 ورقة، نسخ 1058 هجرية / 1648 م، في أخبار الأمة والفتن. النص عربي وحواشيه تركية. رقم الحفظ Cod. Heid. Orient. 243.",
  },
  {
    id: "sharh-al-wiqaya-hd250",
    title: "شرح الوقاية",
    author: "عبيد الله بن مسعود المحبوبي، ت 1346 ميلادية",
    authorName: "المحبوبي",
    death: "ت 1346 م",
    shelf: "Cod. Heid. Orient. 250",
    folios: "274 ورقة",
    copied: "1044 هجرية / 1634 م",
    library: "مكتبة جامعة هايدلبرغ",
    libName: "مكتبة جامعة هايدلبرغ",
    city: "هايدلبرغ",
    license: "ملك عام (Public Domain Mark 1.0) حسب سجل المكتبة. Credit: Heidelberg University Library",
    kind: "ملك عام (PD)",
    link: "https://digi.ub.uni-heidelberg.de/diglit/codheidorient250",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "مكتبة جامعة هايدلبرغ",
    copy: "274 ورقة، نسخ 1044 هجرية / 1634 م، شرح وقاية الرواية في فقه الحنفية. رقم الحفظ Cod. Heid. Orient. 250.",
  },
  {
    id: "talim-mutaallim-hd187",
    title: "تعليم المتعلم في طريق التعلم",
    author: "برهان الدين الزنوجي، ت 1223 ميلادية",
    authorName: "الزنوجي",
    death: "ت 1223 م",
    shelf: "Cod. Heid. Orient. 187",
    folios: "23 ورقة",
    copied: "القرن 18 م",
    library: "مكتبة جامعة هايدلبرغ",
    libName: "مكتبة جامعة هايدلبرغ",
    city: "هايدلبرغ",
    license: "ملك عام (Public Domain Mark 1.0) حسب سجل المكتبة. Credit: Heidelberg University Library",
    kind: "ملك عام (PD)",
    link: "https://digi.ub.uni-heidelberg.de/diglit/codheidorient187",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "مكتبة جامعة هايدلبرغ",
    copy: "23 ورقة، نسخ في القرن 18 م، في آداب طالب العلم. رقم الحفظ Cod. Heid. Orient. 187.",
  },
  {
    id: "bayzara-cbl-3831",
    title: "كتاب البيزرة",
    author: "مؤلف مجهول",
    authorName: "مؤلف مجهول",
    death: "",
    shelf: "Ar 3831",
    folios: "154 ورقة",
    copied: "بلا تاريخ في السجل",
    library: "مكتبة تشستر بيتي، دبلن",
    libName: "مكتبة تشستر بيتي",
    city: "دبلن",
    license: "ملك عام (Out of Copyright) حسب سجل المكتبة. Credit: The Board of Trustees, Chester Beatty Library",
    kind: "ملك عام (PD)",
    link: "https://viewer.cbl.ie/viewer/image/Ar_3831/1/LOG_0000/",
    sale: true,
    price: 90,
    format: "pdf",
    cover: "parchment",
    credit: "Courtesy of Chester Beatty, Dublin",
    copy: "154 ورقة، بلا تاريخ في السجل، في البيزرة (الجوارح والصيد). نسخة ثانية من كتاب البيزرة، والقاهرة مذكورة في سجل المكتبة. رقم الحفظ Ar 3831.",
  },
];

// تصنيف كل نسخة (يُستعمل في شرائح التصفح)
const TOPIC_MAP = {
  "zad-al-mudhakkirin-halle": "مواعظ",
  "al-fashush-ibn-mammati": "تاريخ وتراجم",
  "sharh-mulhat-al-i3rab-ramli": "نحو",
  "risalat-damanhuri-kam-wa-kain": "لغة",
  "tarikh-wassaf-halle": "تاريخ وتراجم",
  "mushaf-halle-12a22": "مصاحف",
  "qanun-ibn-sina-qdl": "طب",
  "kitab-al-ukar-thaodosius": "رياضيات",
  "kitab-al-bayzarah-or8187": "بيطرة",
  "thalath-rasail-tibbiyya-or5620": "طب",
  "zahrat-al-as-halle": "تاريخ وتراجم",
  "futuh-ibn-atham-cbl": "تاريخ وتراجم",
  "uyun-al-haqaiq-cbl": "أصول الفقه",
  "kawakib-durriya-busiri-cbl": "مدح نبوي",
  "kawakib-durriya-cbl-4169": "مدح نبوي",
  "labab-al-arbain-armawi-cbl": "أصول الدين",
  "muqaddima-ajurrumiyya-hd32": "نحو",
  "tafsir-jalalayn-hd41": "تفسير",
  "sharh-jam-al-jawami-hd12": "أصول الفقه",
  "iqna-hd37": "فقه",
  "dalail-al-khayrat-cbl": "المذهب المالكي",
  "fath-al-yanbu-hd119": "المذهب المالكي",
  "shifa-hd151": "المذهب المالكي",
  "tuhfat-al-hukkam-hd247": "المذهب المالكي",
  "quran-1113-bsb": "مصاحف",
  "quran-47-bsb": "مصاحف",
  "burhan-karmani-bsb": "تفسير",
  "fadl-mubin-bsb": "مواعظ",
  "takmila-razi-bsb": "فقه",
  "kifayat-arib-bsb": "طب",
  "husn-maqsid-bsb": "سيرة",
  "or-278-leiden": "طب",
  "or-23268-leiden": "نحو",
  "mustatraf-hd65": "أدب",
  "alam-al-nas-hd70": "تاريخ وتراجم",
  "zahr-al-kimam-hd75": "أدب",
  "jamhara-ibn-durayd-or321b": "لغة",
  "gharib-hadith-or298": "حديث",
  "hidayat-al-uqul-or25660": "أصول الفقه",
  "maqrizi-khitat-or276": "تاريخ وتراجم",
  "asrar-dabusi-hd261": "أصول الفقه",
  "diwan-khafaji-hd266": "شعر",
  "qasidat-burda-hd223": "مدح نبوي",
  "discorides-or289": "طب",
  "istakhri-masalik-or3101": "جغرافيا",
  "yatimah-dahr-or23b": "أدب",
  "quran-2718-bsb": "مصاحف",
  "quran-1-bsb": "مصاحف",
  "quran-2640-bsb": "مصاحف",
  "quran-2670-bsb": "مصاحف",
  "quran-2-bsb": "مصاحف",
  "quran-3-bsb": "مصاحف",
  "quran-8-bsb": "مصاحف",
  "quran-29-bsb": "مصاحف",
  "quran-74-bsb": "مصاحف",
  "manahil-safa-bsb380": "تاريخ",
  "nukat-muqaddima-bsb1212": "حديث",
  "sharh-shafiya-bsb1247": "نحو",
  "quran-1341-bsb": "مصاحف",
  "quran-2848-bsb": "مصاحف",
  "quran-69-bsb": "مصاحف",
  "quran-6-bsb": "مصاحف",
  "quran-2758-bsb": "مصاحف",
  "nihaya-gharib-hd157": "حديث",
  "anwar-tanzil-hd180": "تفسير",
  "sharh-wiqaya-hd165": "فقه حنفي",
  "diwan-dawawin-hd186": "أدب",
  "taghyir-tanqih-hd203": "أصول الفقه",
  "kinnat-murad-hd42": "شعر",
  "sharh-banat-suad-hd43": "نحو",
  "maqsura-hd45": "شعر",
  "kafi-arud-hd48": "لغة",
  "sharh-muallaqat-hd38": "شعر",
  "sharh-shawahid-mughni-hd39": "نحو",
  "nashr-alam-hd44": "أدب",
  "sharh-burda-hd49": "مدح نبوي",
  "hashiya-mughni-hd51": "نحو",
  "surrat-fatawa-hd158": "فقه",
  "taqrib-taysir-hd168": "حديث",
  "mukhtar-fatwa-hd190": "فقه حنفي",
  "mujaz-qanun-hd171": "طب",
  "khulasat-fatawa-hd162": "فقه",
  "hisn-hasin-hd198": "حديث",
  "qawaid-shafi-hd160": "فقه شافعي",
  "quran-maghribi-hd31": "مصاحف",
  "maqamat-hariri-hd35": "أدب",
  "quran-hd36": "مصاحف",
  "nash-al-maqala-bsb342": "المذهب المالكي",
  "riyad-al-salihin-bsb128": "حديث",
  "faraid-ashnahiya-bsb367": "فقه شافعي",
  "sahih-muslim-bsb118": "حديث",
  "tuhfat-sail-bsb358": "فقه شافعي",
  "muwatta-shaybani": "المذهب المالكي",
  "qamus-muhit-hd152": "لغة",
  "sharh-alfiyya-muradi-hd161": "نحو",
  "mabariq-azhar-hd175": "حديث",
  "bayzara-cbl-3831": "بيطرة",
  "tadhkira-nasiriyya-hd144": "طب",
  "sawa-iq-muhriqa-hd234": "عقيدة",
  "kashf-mujawaza-hd243": "تاريخ وتراجم",
  "sharh-al-wiqaya-hd250": "فقه حنفي",
  "talim-mutaallim-hd187": "تعليم",
  "fath-al-qarib-hd47": "فقه",
  "minhat-al-suluk-hd138": "فقه حنفي",
  "jami-al-fatawa-hd122": "فتاوى",
  "tawdih-hd136": "أصول الفقه",
  "al-wafiya-hd130": "نحو",
  "mukhtasar-sihah-hd114": "لغة",
  "ithaf-akhissa-hd125": "فضائل",
  "ithaf-fudala-hd139": "قراءات",
  "taysir-qiraat-hd146": "قراءات",
  "jami-tirmidhi": "حديث",
  "masabih-sunna": "حديث",
  "sahih-bukhari-cbl": "حديث",
  "ahadith-al-kahhal": "حديث",
  "kawakib-al-darari": "حديث",
  "sharh-al-jami-al-saghir": "حديث",
  "al-iqtirah-ibn-jamaa": "حديث",
  "sunan-abi-dawud-princeton": "حديث",
  "jami-qurtubi": "تفسير",
  "itqan-suyuti": "تفسير",
  "tafsir-gharib-al-quran": "تفسير",
  "al-wujuh-wa-al-nazair": "تفسير",
  "mudawwana-sahnun": "فقه",
  "mudawwana-ibn-qasim": "فقه",
  "risala-ibn-abi-zayd": "فقه",
  "dibaj-al-madhhab": "فقه",
  "subul-al-khayrat": "مواعظ",
  "al-mughni-ibn-qudama": "فقه",
  "al-riaya-al-kubra": "فقه",
  "risala-usul-fiqh": "أصول الفقه",
  "tahrir-al-manqul": "أصول الفقه",
  "usul-fiqh-majhul": "أصول الفقه",
  "nihayat-al-sual": "فلك",
  "mushaf-andalusi": "مصاحف",
  "mushaf-ishrun-juz": "مصاحف",
  "mushaf-kufi": "مصاحف",
  "mushaf-juz-leiden": "مصاحف",
  "hilyat-al-abrar": "أذكار",
  "al-shifa-iyad": "سيرة",
  "bidaya-wa-nihaya": "تاريخ وتراجم",
  "sharh-al-muqarrib": "نحو",
  "al-badi-ibn-khalawayh": "لغة",
  "al-nashr-ibn-al-jazari": "قراءات",
  "qistas-al-muadala": "رياضيات",
  "al-aqsam-wa-al-khisal": "طب",
  "banat-suad": "شعر",
  "suwar-al-aqalim": "جغرافيا",
  "al-rawd-al-unuf": "سيرة",
  "uyun-al-tawarikh-19": "تاريخ وتراجم",
  "tadhkirat-al-sanhaji": "آخرة",
  "diwan-ibn-nubata-2": "شعر",
  "athar-al-bilad-qazwini": "جغرافيا",
  "tabaqat-al-shuara": "أدب",
  "akhbar-al-nisa": "أدب",
  "al-tali-al-said": "تاريخ وتراجم",
  "al-fihrist": "فهارس",
  "nukat-al-ziraf": "مواعظ",
  "nihayat-al-asila": "فروسية",
  "qanun-ibn-sina-2": "طب",
  "qusta-al-balgham": "طب",
  "majmu-riyadi": "رياضيات",
  "majmu-khafaji": "أدب",
  "namadhij-khatt-mir-ali": "دعاء",
  "mushaf-maghribi-andalusi": "مصاحف",
  "mushaf-muzakhraf": "مصاحف",
  "mushaf-kufi-3": "مصاحف",
  "mushaf-ila-surat-al-masad": "مصاحف",
  "mushaf-2647": "مصاحف",
  "majmu-shiir-maqamat": "شعر",
  "mushaf-kufi-5": "مصاحف",
  "diwan-ibn-shajir": "شعر",
  "kitab-al-ilm-abu-khaythama": "حديث",
  "intikhab-samaat-silafi": "حديث",
  "suluk-janadi-1": "تاريخ وتراجم",
  "anh-al-manaih": "أدب",
  "fath-al-mutaal": "أدب",
  "jawahir-jadda": "تاريخ وتراجم",
  "zubdat-al-amal-makkah": "تاريخ وتراجم",
  "suluk-janadi-2": "تاريخ وتراجم",
  "suwar-al-kawakib-sufi": "فلك",
  "anwar-muqtabasa": "أدب",
  "al-wasit-ghazali": "فقه",
  "mushaf-walters-w552": "مصاحف",
  "mushaf-walters-w553": "مصاحف",
  "mushaf-walters-w557": "مصاحف",
  "mushaf-walters-w563": "مصاحف",
  "hashiya-baydawi-kemalpashazade": "تفسير",
  "misbah-munir-fayyumi": "لغة",
  "hall-al-mujiz-aqsarai": "طب",
  "ajayib-makhluqat-farsi-tusi": "جغرافيا",
  "anwar-suhayli-kashifi": "أدب",
  "takmila-quduri-ibn-makki": "فقه",
  "dustur-risala-shihabiyya": "طب",
  "sharh-alfiyyat-ibn-malik-majhul": "نحو",
  "barusaa-razi-ibn-sahl": "طب",
  "majmuat-aghaani-arabiyya": "شعر",
  "tarikh-makin-ibn-amid": "تاريخ وتراجم",
  "diwan-ablah": "شعر",
  "qamus-arabi-latini": "لغة",
  "ghayat-al-amaniyyat-hummayat": "طب",
  "majmua-shiriyya-yusuf": "شعر",
  "shifa-walters-w586": "سيرة",
  "baburnama-walters-w596": "تاريخ وتراجم",
  "miat-kalima-walters-w615": "أدب",
  "qunya-zahidi-ghazmini": "فقه",
  "ajayib-makhluqat-qazwini": "جغرافيا",
  "mukatabat-qadi-fadil": "تاريخ وتراجم",
  "jowhara-sunniyya-ayni": "تاريخ وتراجم",
  "tarikh-misr-fakhiri": "تاريخ وتراجم",
  "kalila-dimna-1310": "أدب",
  "kalila-dimna-musawwara": "أدب",
  "mushaf-mamluki-mudhahhab": "مصاحف",
  "zubdat-al-laban-suyuti": "فقه",
  "akhbar-nawahi-misr-abu-makarim": "جغرافيا",
  "qanun-ibn-sina-3": "طب",
};
BOOKS.forEach(function (book) {
  book.topic = TOPIC_MAP[book.id] || "غير مصنف";
});

// صور أغلفة حقيقية محفوظة محلياً (مصغّرة) لمن تحققت صورته
const THUMBS = {
  "ahadith-al-kahhal": "thumbs/cbl-Ar_3806.jpg",
  "ajayib-makhluqat-farsi-tusi": "thumbs/auto-ajayib-makhluqat-farsi-tusi.jpg",
  "ajayib-makhluqat-qazwini": "thumbs/auto-ajayib-makhluqat-qazwini.jpg",
  "akhbar-al-nisa": "thumbs/akhbar-al-nisa.jpg",
  "al-aqsam-wa-al-khisal": "thumbs/al-aqsam-wa-al-khisal.jpg",
  "al-fashush-ibn-mammati": "img/al-fashush-ibn-mammati.webp",
  "al-fihrist": "thumbs/auto-al-fihrist.jpg",
  "al-iqtirah-ibn-jamaa": "thumbs/cbl-Ar_3149.jpg",
  "al-mughni-ibn-qudama": "thumbs/auto-al-mughni-ibn-qudama.jpg",
  "al-nashr-ibn-al-jazari": "thumbs/al-nashr-ibn-al-jazari.jpg",
  "al-rawd-al-unuf": "thumbs/al-rawd-al-unuf.jpg",
  "al-riaya-al-kubra": "thumbs/auto-al-riaya-al-kubra.jpg",
  "al-shifa-iyad": "thumbs/auto-al-shifa-iyad.jpg",
  "al-tali-al-said": "thumbs/auto-al-tali-al-said.jpg",
  "al-wujuh-wa-al-nazair": "thumbs/cbl-Ar_3334.jpg",
  "anh-al-manaih": "thumbs/anh-al-manaih.jpg",
  "anwar-muqtabasa": "thumbs/auto-anwar-muqtabasa.jpg",
  "anwar-suhayli-kashifi": "thumbs/auto-anwar-suhayli-kashifi.jpg",
  "athar-al-bilad-qazwini": "thumbs/auto-athar-al-bilad-qazwini.jpg",
  "baburnama-walters-w596": "thumbs/auto-baburnama-walters-w596.jpg",
  "bidaya-wa-nihaya": "thumbs/princeton-DS2350.jpg",
  "dibaj-al-madhhab": "thumbs/princeton-DS29600.jpg",
  "diwan-ibn-nubata-2": "thumbs/auto-diwan-ibn-nubata-2.jpg",
  "dustur-risala-shihabiyya": "thumbs/auto-dustur-risala-shihabiyya.jpg",
  "fath-al-mutaal": "thumbs/fath-al-mutaal.jpg",
  "hall-al-mujiz-aqsarai": "thumbs/auto-hall-al-mujiz-aqsarai.jpg",
  "hashiya-baydawi-kemalpashazade": "thumbs/auto-hashiya-baydawi-kemalpashazade.jpg",
  "hilyat-al-abrar": "thumbs/cbl-Ar_3049.jpg",
  "intikhab-samaat-silafi": "thumbs/intikhab-samaat-silafi.jpg",
  "jami-qurtubi": "thumbs/princeton-DS2364.jpg",
  "jawahir-jadda": "thumbs/auto-jawahir-jadda.jpg",
  "kalila-dimna-1310": "thumbs/auto-kalila-dimna-1310.jpg",
  "kalila-dimna-musawwara": "thumbs/auto-kalila-dimna-musawwara.jpg",
  "kitab-al-bayzarah-or8187": "img/kitab-al-bayzarah-or8187.webp",
  "kitab-al-ilm-abu-khaythama": "thumbs/kitab-al-ilm-abu-khaythama.jpg",
  "kitab-al-ukar-thaodosius": "img/kitab-al-ukar-thaodosius.webp",
  "majmu-khafaji": "thumbs/auto-majmu-khafaji.jpg",
  "majmu-riyadi": "thumbs/auto-majmu-riyadi.jpg",
  "majmua-shiriyya-yusuf": "thumbs/auto-majmua-shiriyya-yusuf.jpg",
  "masabih-sunna": "thumbs/auto-masabih-sunna.jpg",
  "miat-kalima-walters-w615": "thumbs/auto-miat-kalima-walters-w615.jpg",
  "misbah-munir-fayyumi": "thumbs/auto-misbah-munir-fayyumi.jpg",
  "mudawwana-ibn-qasim": "thumbs/princeton-DS3056.jpg",
  "mudawwana-sahnun": "thumbs/auto-mudawwana-sahnun.jpg",
  "mushaf-2647": "thumbs/auto-mushaf-2647.jpg",
  "mushaf-andalusi": "thumbs/auto-mushaf-andalusi.jpg",
  "mushaf-halle-12a22": "img/mushaf-halle-12a22.webp",
  "mushaf-ila-surat-al-masad": "thumbs/auto-mushaf-ila-surat-al-masad.jpg",
  "mushaf-juz-leiden": "thumbs/leiden-1572332.jpg",
  "mushaf-kufi": "thumbs/auto-mushaf-kufi.jpg",
  "mushaf-kufi-3": "thumbs/auto-mushaf-kufi-3.jpg",
  "mushaf-kufi-5": "thumbs/auto-mushaf-kufi-5.jpg",
  "mushaf-mamluki-mudhahhab": "thumbs/auto-mushaf-mamluki-mudhahhab.jpg",
  "mushaf-muzakhraf": "thumbs/auto-mushaf-muzakhraf.jpg",
  "mushaf-walters-w552": "thumbs/auto-mushaf-walters-w552.jpg",
  "mushaf-walters-w553": "thumbs/auto-mushaf-walters-w553.jpg",
  "mushaf-walters-w557": "thumbs/auto-mushaf-walters-w557.jpg",
  "mushaf-walters-w563": "thumbs/auto-mushaf-walters-w563.jpg",
  "namadhij-khatt-mir-ali": "thumbs/auto-namadhij-khatt-mir-ali.jpg",
  "nihayat-al-asila": "thumbs/nihayat-al-asila.jpg",
  "nihayat-al-sual": "thumbs/leiden-3414305.jpg",
  "nukat-al-ziraf": "thumbs/auto-nukat-al-ziraf.jpg",
  "qanun-ibn-sina-2": "thumbs/auto-qanun-ibn-sina-2.jpg",
  "qanun-ibn-sina-qdl": "img/qanun-ibn-sina-qdl.webp",
  "qistas-al-muadala": "thumbs/qistas-al-muadala.jpg",
  "qusta-al-balgham": "thumbs/auto-qusta-al-balgham.jpg",
  "risala-ibn-abi-zayd": "thumbs/princeton-DS6478.jpg",
  "risala-usul-fiqh": "thumbs/auto-risala-usul-fiqh.jpg",
  "risalat-damanhuri-kam-wa-kain": "img/risalat-damanhuri-kam-wa-kain.webp",
  "sahih-bukhari-cbl": "thumbs/auto-sahih-bukhari-cbl.jpg",
  "sharh-al-jami-al-saghir": "thumbs/auto-sharh-al-jami-al-saghir.jpg",
  "sharh-al-muqarrib": "thumbs/sharh-al-muqarrib.jpg",
  "sharh-mulhat-al-i3rab-ramli": "img/sharh-mulhat-al-i3rab-ramli.webp",
  "shifa-walters-w586": "thumbs/auto-shifa-walters-w586.jpg",
  "suluk-janadi-1": "thumbs/suluk-janadi-1.jpg",
  "suluk-janadi-2": "thumbs/auto-suluk-janadi-2.jpg",
  "suwar-al-kawakib-sufi": "thumbs/auto-suwar-al-kawakib-sufi.jpg",
  "tabaqat-al-shuara": "thumbs/tabaqat-al-shuara.jpg",
  "tadhkirat-al-sanhaji": "thumbs/auto-tadhkirat-al-sanhaji.jpg",
  "tafsir-gharib-al-quran": "thumbs/cbl-Ar_3009.jpg",
  "tahrir-al-manqul": "thumbs/auto-tahrir-al-manqul.jpg",
  "takmila-quduri-ibn-makki": "thumbs/auto-takmila-quduri-ibn-makki.jpg",
  "tarikh-wassaf-halle": "img/tarikh-wassaf-halle.webp",
  "thalath-rasail-tibbiyya-or5620": "img/thalath-rasail-tibbiyya-or5620.webp",
  "zahrat-al-as-halle": "img/zahrat-al-as-halle.webp",
  "futuh-ibn-atham-cbl": "img/futuh-ibn-atham-cbl.webp",
  "uyun-al-haqaiq-cbl": "img/uyun-al-haqaiq-cbl.webp",
  "kawakib-durriya-busiri-cbl": "img/kawakib-durriya-cbl.webp",
  "kawakib-durriya-cbl-4169": "img/kawakib-durriya-cbl-4169.webp",
  "dalail-al-khayrat-cbl": "img/dalail-al-khayrat-cbl.webp",
  "labab-al-arbain-armawi-cbl": "img/labab-al-arbain-armawi-cbl.webp",
  "muqaddima-ajurrumiyya-hd32": "img/muqaddima-ajurrumiyya-hd32.webp",
  "tafsir-jalalayn-hd41": "img/tafsir-jalalayn-hd41.webp",
  "sharh-jam-al-jawami-hd12": "img/sharh-jam-al-jawami-hd12.webp",
  "iqna-hd37": "img/iqna-hd37.webp",
  "fath-al-qarib-hd47": "img/fath-al-qarib-hd47.webp",
  "shifa-hd151": "img/shifa-hd151.webp",
  "qamus-muhit-hd152": "img/qamus-muhit-hd152.webp",
  "sharh-alfiyya-muradi-hd161": "img/sharh-alfiyya-muradi-hd161.webp",
  "mabariq-azhar-hd175": "img/mabariq-azhar-hd175.webp",
  "bayzara-cbl-3831": "img/bayzara-cbl-3831.webp",
  "tuhfat-al-hukkam-hd247": "img/tuhfat-al-hukkam-hd247.webp",
  "quran-1113-bsb": "img/quran-1113-bsb.webp",
  "quran-47-bsb": "img/quran-47-bsb.webp",
  "quran-1341-bsb": "img/quran-1341-bsb.webp",
  "quran-2848-bsb": "img/quran-2848-bsb.webp",
  "quran-69-bsb": "img/quran-69-bsb.webp",
  "quran-6-bsb": "img/quran-6-bsb.webp",
  "quran-2758-bsb": "img/quran-2758-bsb.webp",
  "burhan-karmani-bsb": "img/burhan-karmani-bsb.webp",
  "fadl-mubin-bsb": "img/fadl-mubin-bsb.webp",
  "takmila-razi-bsb": "img/takmila-razi-bsb.webp",
  "kifayat-arib-bsb": "img/kifayat-arib-bsb.webp",
  "husn-maqsid-bsb": "img/husn-maqsid-bsb.webp",
  "or-278-leiden": "img/or-278-leiden.webp",
  "or-23268-leiden": "img/or-23268-leiden.webp",
  "mustatraf-hd65": "img/mustatraf-hd65.webp",
  "alam-al-nas-hd70": "img/alam-al-nas-hd70.webp",
  "zahr-al-kimam-hd75": "img/zahr-al-kimam-hd75.webp",
  "jamhara-ibn-durayd-or321b": "img/jamhara-ibn-durayd-or321b.webp",
  "gharib-hadith-or298": "img/gharib-hadith-or298.webp",
  "hidayat-al-uqul-or25660": "img/hidayat-al-uqul-or25660.webp",
  "maqrizi-khitat-or276": "img/maqrizi-khitat-or276.webp",
  "asrar-dabusi-hd261": "img/asrar-dabusi-hd261.webp",
  "diwan-khafaji-hd266": "img/diwan-khafaji-hd266.webp",
  "qasidat-burda-hd223": "img/qasidat-burda-hd223.webp",
  "discorides-or289": "img/discorides-or289.webp",
  "istakhri-masalik-or3101": "img/istakhri-masalik-or3101.webp",
  "yatimah-dahr-or23b": "img/yatimah-dahr-or23b.webp",
  "quran-2718-bsb": "img/quran-2718-bsb.webp",
  "quran-1-bsb": "img/quran-1-bsb.webp",
  "quran-2640-bsb": "img/quran-2640-bsb.webp",
  "quran-2670-bsb": "img/quran-2670-bsb.webp",
  "quran-2-bsb": "img/quran-2-bsb.webp",
  "quran-3-bsb": "img/quran-3-bsb.webp",
  "quran-8-bsb": "img/quran-8-bsb.webp",
  "quran-29-bsb": "img/quran-29-bsb.webp",
  "quran-74-bsb": "img/quran-74-bsb.webp",
  "manahil-safa-bsb380": "img/manahil-safa-bsb380.webp",
  "nukat-muqaddima-bsb1212": "img/nukat-muqaddima-bsb1212.webp",
  "sharh-shafiya-bsb1247": "img/sharh-shafiya-bsb1247.webp",
  "mushaf-ishrun-juz": "img/mushaf-ishrun-juz.webp",
  "nihaya-gharib-hd157": "img/nihaya-gharib-hd157.webp",
  "anwar-tanzil-hd180": "img/anwar-tanzil-hd180.webp",
  "sharh-wiqaya-hd165": "img/sharh-wiqaya-hd165.webp",
  "diwan-dawawin-hd186": "img/diwan-dawawin-hd186.webp",
  "taghyir-tanqih-hd203": "img/taghyir-tanqih-hd203.webp",
  "kinnat-murad-hd42": "img/kinnat-murad-hd42.webp",
  "sharh-banat-suad-hd43": "img/sharh-banat-suad-hd43.webp",
  "maqsura-hd45": "img/maqsura-hd45.webp",
  "kafi-arud-hd48": "img/kafi-arud-hd48.webp",
  "sharh-muallaqat-hd38": "img/sharh-muallaqat-hd38.webp",
  "sharh-shawahid-mughni-hd39": "img/sharh-shawahid-mughni-hd39.webp",
  "nashr-alam-hd44": "img/nashr-alam-hd44.webp",
  "sharh-burda-hd49": "img/sharh-burda-hd49.webp",
  "hashiya-mughni-hd51": "img/hashiya-mughni-hd51.webp",
  "surrat-fatawa-hd158": "img/surrat-fatawa-hd158.webp",
  "taqrib-taysir-hd168": "img/taqrib-taysir-hd168.webp",
  "mukhtar-fatwa-hd190": "img/mukhtar-fatwa-hd190.webp",
  "mujaz-qanun-hd171": "img/mujaz-qanun-hd171.webp",
  "khulasat-fatawa-hd162": "img/khulasat-fatawa-hd162.webp",
  "hisn-hasin-hd198": "img/hisn-hasin-hd198.webp",
  "qawaid-shafi-hd160": "img/qawaid-shafi-hd160.webp",
  "quran-maghribi-hd31": "img/quran-maghribi-hd31.webp",
  "maqamat-hariri-hd35": "img/maqamat-hariri-hd35.webp",
  "quran-hd36": "img/quran-hd36.webp",
  "nash-al-maqala-bsb342": "img/nash-al-maqala-bsb342.webp",
  "riyad-al-salihin-bsb128": "img/riyad-al-salihin-bsb128.webp",
  "faraid-ashnahiya-bsb367": "img/faraid-ashnahiya-bsb367.webp",
  "sahih-muslim-bsb118": "img/sahih-muslim-bsb118.webp",
  "tuhfat-sail-bsb358": "img/tuhfat-sail-bsb358.webp",
  "tadhkira-nasiriyya-hd144": "img/tadhkira-nasiriyya-hd144.webp",
  "sawa-iq-muhriqa-hd234": "img/sawa-iq-muhriqa-hd234.webp",
  "kashf-mujawaza-hd243": "img/kashf-mujawaza-hd243.webp",
  "sharh-al-wiqaya-hd250": "img/sharh-al-wiqaya-hd250.webp",
  "talim-mutaallim-hd187": "img/talim-mutaallim-hd187.webp",

  "minhat-al-suluk-hd138": "img/minhat-al-suluk-hd138.webp",
  "fath-al-yanbu-hd119": "img/fath-al-yanbu-hd119.webp",
  "jami-al-fatawa-hd122": "img/jami-al-fatawa-hd122.webp",
  "tawdih-hd136": "img/tawdih-hd136.webp",
  "al-wafiya-hd130": "img/al-wafiya-hd130.webp",
  "mukhtasar-sihah-hd114": "img/mukhtasar-sihah-hd114.webp",
  "ithaf-akhissa-hd125": "img/ithaf-akhissa-hd125.webp",
  "ithaf-fudala-hd139": "img/ithaf-fudala-hd139.webp",
  "taysir-qiraat-hd146": "img/taysir-qiraat-hd146.webp",
  "usul-fiqh-majhul": "thumbs/cbl-Ar_4397.jpg",
  "uyun-al-tawarikh-19": "thumbs/uyun-al-tawarikh-19.jpg",
  "zad-al-mudhakkirin-halle": "img/zad-al-mudhakkirin-halle.webp",
  "zubdat-al-amal-makkah": "thumbs/zubdat-al-amal-makkah.jpg",
  "zubdat-al-laban-suyuti": "thumbs/auto-zubdat-al-laban-suyuti.jpg",
};
BOOKS.forEach(function (book) {
  book.thumb = THUMBS[book.id] || "";
});

/* أبعاد حقيقية لكل صورة غلاف (لتجنّب اهتزاز التخطيط قبل تحميل الصورة) */
const THUMB_DIMS = {
  "ahadith-al-kahhal": [400, 533],
  "ajayib-makhluqat-farsi-tusi": [420, 627],
  "ajayib-makhluqat-qazwini": [420, 631],
  "akhbar-al-nisa": [400, 515],
  "al-aqsam-wa-al-khisal": [400, 595],
  "al-fashush-ibn-mammati": [800, 1101],
  "al-fihrist": [420, 525],
  "al-iqtirah-ibn-jamaa": [400, 516],
  "al-mughni-ibn-qudama": [420, 604],
  "al-nashr-ibn-al-jazari": [400, 593],
  "al-rawd-al-unuf": [400, 552],
  "al-riaya-al-kubra": [420, 570],
  "al-shifa-iyad": [420, 529],
  "al-tali-al-said": [420, 562],
  "al-wujuh-wa-al-nazair": [400, 613],
  "anh-al-manaih": [400, 517],
  "anwar-muqtabasa": [420, 570],
  "anwar-suhayli-kashifi": [420, 714],
  "athar-al-bilad-qazwini": [420, 636],
  "baburnama-walters-w596": [420, 642],
  "bidaya-wa-nihaya": [400, 549],
  "dibaj-al-madhhab": [400, 493],
  "diwan-ibn-nubata-2": [420, 619],
  "dustur-risala-shihabiyya": [420, 630],
  "fath-al-mutaal": [400, 589],
  "hall-al-mujiz-aqsarai": [420, 872],
  "hashiya-baydawi-kemalpashazade": [420, 661],
  "hilyat-al-abrar": [400, 524],
  "intikhab-samaat-silafi": [400, 521],
  "jami-qurtubi": [400, 545],
  "jawahir-jadda": [420, 587],
  "kalila-dimna-1310": [420, 602],
  "kalila-dimna-musawwara": [420, 604],
  "kitab-al-bayzarah-or8187": [800, 1084],
  "kitab-al-ilm-abu-khaythama": [400, 541],
  "kitab-al-ukar-thaodosius": [800, 1245],
  "majmu-khafaji": [420, 553],
  "majmu-riyadi": [420, 641],
  "majmua-shiriyya-yusuf": [420, 581],
  "masabih-sunna": [420, 605],
  "miat-kalima-walters-w615": [420, 600],
  "misbah-munir-fayyumi": [420, 706],
  "mudawwana-ibn-qasim": [400, 507],
  "mudawwana-sahnun": [420, 540],
  "mushaf-2647": [420, 629],
  "mushaf-andalusi": [420, 469],
  "mushaf-halle-12a22": [800, 1119],
  "mushaf-ila-surat-al-masad": [420, 613],
  "mushaf-juz-leiden": [400, 410],
  "mushaf-kufi": [420, 291],
  "mushaf-kufi-3": [420, 290],
  "mushaf-kufi-5": [420, 291],
  "mushaf-mamluki-mudhahhab": [420, 546],
  "mushaf-muzakhraf": [420, 627],
  "mushaf-walters-w552": [420, 286],
  "mushaf-walters-w553": [420, 296],
  "mushaf-walters-w557": [420, 687],
  "mushaf-walters-w563": [420, 549],
  "namadhij-khatt-mir-ali": [420, 664],
  "nihayat-al-asila": [400, 578],
  "nihayat-al-sual": [400, 577],
  "nukat-al-ziraf": [420, 567],
  "qanun-ibn-sina-2": [420, 651],
  "qanun-ibn-sina-qdl": [800, 1285],
  "qistas-al-muadala": [400, 690],
  "qusta-al-balgham": [420, 581],
  "risala-ibn-abi-zayd": [400, 551],
  "risala-usul-fiqh": [420, 632],
  "risalat-damanhuri-kam-wa-kain": [800, 1093],
  "sahih-bukhari-cbl": [420, 590],
  "sharh-al-jami-al-saghir": [420, 739],
  "sharh-al-muqarrib": [400, 560],
  "sharh-mulhat-al-i3rab-ramli": [800, 1043],
  "shifa-walters-w586": [420, 681],
  "suluk-janadi-1": [400, 571],
  "suluk-janadi-2": [420, 592],
  "suwar-al-kawakib-sufi": [420, 647],
  "tabaqat-al-shuara": [400, 508],
  "tadhkirat-al-sanhaji": [420, 608],
  "tafsir-gharib-al-quran": [400, 565],
  "tahrir-al-manqul": [420, 561],
  "takmila-quduri-ibn-makki": [420, 542],
  "tarikh-wassaf-halle": [800, 1071],
  "thalath-rasail-tibbiyya-or5620": [800, 1364],
  "usul-fiqh-majhul": [400, 621],
  "uyun-al-tawarikh-19": [400, 541],
  "zad-al-mudhakkirin-halle": [800, 943],
  "zahrat-al-as-halle": [800, 877],
  "zubdat-al-amal-makkah": [400, 549],
  "zubdat-al-laban-suyuti": [420, 567],
  "dalail-al-khayrat-cbl": [800, 1089],
  "labab-al-arbain-armawi-cbl": [800, 1094],
  "muqaddima-ajurrumiyya-hd32": [800, 1112],
  "tafsir-jalalayn-hd41": [800, 1136],
  "sharh-jam-al-jawami-hd12": [800, 1089],
  "iqna-hd37": [800, 970],
  "fath-al-qarib-hd47": [900, 1175],
  "minhat-al-suluk-hd138": [800, 1111],
  "fath-al-yanbu-hd119": [800, 1090],
  "jami-al-fatawa-hd122": [800, 1085],
  "tawdih-hd136": [800, 1078],
  "al-wafiya-hd130": [800, 1281],
  "mukhtasar-sihah-hd114": [800, 1315],
  "ithaf-akhissa-hd125": [800, 1074],
  "ithaf-fudala-hd139": [800, 1120],
  "taysir-qiraat-hd146": [800, 1064],
  "shifa-hd151": [800, 1106],
  "qamus-muhit-hd152": [800, 1137],
  "sharh-alfiyya-muradi-hd161": [800, 1168],
  "mabariq-azhar-hd175": [800, 1126],
  "bayzara-cbl-3831": [800, 1261],
  "tuhfat-al-hukkam-hd247": [800, 1133],
  "quran-1113-bsb": [800, 1042],
  "quran-47-bsb": [800, 1304],
  "quran-1341-bsb": [800, 605],
  "quran-2848-bsb": [800, 1321],
  "quran-69-bsb": [800, 1137],
  "quran-6-bsb": [800, 1170],
  "quran-2758-bsb": [800, 1353],
  "burhan-karmani-bsb": [800, 1088],
  "fadl-mubin-bsb": [800, 1064],
  "takmila-razi-bsb": [800, 1031],
  "kifayat-arib-bsb": [800, 1141],
  "husn-maqsid-bsb": [800, 1273],
  "or-278-leiden": [800, 609],
  "or-23268-leiden": [800, 565],
  "mustatraf-hd65": [800, 1201],
  "alam-al-nas-hd70": [800, 1079],
  "zahr-al-kimam-hd75": [800, 1044],
  "jamhara-ibn-durayd-or321b": [800, 579],
  "gharib-hadith-or298": [800, 616],
  "hidayat-al-uqul-or25660": [800, 610],
  "maqrizi-khitat-or276": [800, 613],
  "asrar-dabusi-hd261": [800, 909],
  "diwan-khafaji-hd266": [800, 948],
  "qasidat-burda-hd223": [800, 968],
  "istakhri-masalik-or3101": [800, 565],
  "yatimah-dahr-or23b": [800, 1051],
  "discorides-or289": [800, 451],
  "quran-2718-bsb": [800, 1269],
  "quran-1-bsb": [800, 895],
  "quran-2640-bsb": [800, 1222],
  "quran-2670-bsb": [800, 1095],
  "quran-2-bsb": [800, 927],
  "quran-3-bsb": [800, 936],
  "quran-8-bsb": [800, 1194],
  "quran-29-bsb": [800, 1172],
  "quran-74-bsb": [800, 1168],
  "manahil-safa-bsb380": [800, 1134],
  "nukat-muqaddima-bsb1212": [800, 1146],
  "sharh-shafiya-bsb1247": [800, 1102],
  "mushaf-ishrun-juz": [800, 1082],
  "nihaya-gharib-hd157": [800, 1161],
  "anwar-tanzil-hd180": [800, 1295],
  "sharh-wiqaya-hd165": [800, 1121],
  "diwan-dawawin-hd186": [800, 1070],
  "taghyir-tanqih-hd203": [800, 1200],
  "kinnat-murad-hd42": [800, 1080],
  "sharh-banat-suad-hd43": [800, 1123],
  "maqsura-hd45": [800, 1119],
  "kafi-arud-hd48": [800, 1049],
  "sharh-muallaqat-hd38": [800, 1074],
  "sharh-shawahid-mughni-hd39": [800, 1150],
  "nashr-alam-hd44": [800, 1024],
  "sharh-burda-hd49": [800, 1000],
  "hashiya-mughni-hd51": [800, 1065],
  "surrat-fatawa-hd158": [800, 1396],
  "taqrib-taysir-hd168": [800, 1162],
  "mukhtar-fatwa-hd190": [800, 1102],
  "mujaz-qanun-hd171": [800, 1106],
  "khulasat-fatawa-hd162": [800, 1248],
  "hisn-hasin-hd198": [800, 1208],
  "qawaid-shafi-hd160": [800, 1179],
  "quran-maghribi-hd31": [800, 1129],
  "maqamat-hariri-hd35": [800, 1100],
  "quran-hd36": [800, 1052],
  "nash-al-maqala-bsb342": [800, 1254],
  "riyad-al-salihin-bsb128": [800, 1135],
  "faraid-ashnahiya-bsb367": [800, 1100],
  "sahih-muslim-bsb118": [800, 1150],
  "tuhfat-sail-bsb358": [800, 1087],
  "tadhkira-nasiriyya-hd144": [800, 1133],
  "sawa-iq-muhriqa-hd234": [800, 1045],
  "kashf-mujawaza-hd243": [800, 1308],
  "sharh-al-wiqaya-hd250": [800, 1262],
  "talim-mutaallim-hd187": [800, 1027]
};
/* خريطة العمل: عدة نسخ تحت نفس العمل. الافتراضي كل مدخل عمل مستقل. */
const WORK_MAP = {
  "mudawwana-sahnun": "mudawwana-sahnun",
  "mudawwana-ibn-qasim": "mudawwana-sahnun",
  "qanun-ibn-sina-3": "qanun-ibn-sina-3",
  "qanun-ibn-sina-qdl": "qanun-ibn-sina-3",
  "kawakib-durriya-busiri-cbl": "kawakib-durriya",
  "kawakib-durriya-cbl-4169": "kawakib-durriya",
  "sharh-al-wiqaya-hd250": "sharh-al-wiqaya",
  "sharh-wiqaya-hd165": "sharh-al-wiqaya",
  "kinnat-murad-hd42": "banat-suad",
  "sharh-banat-suad-hd43": "banat-suad",
  "al-shifa-iyad": "al-shifa",
  "shifa-hd151": "al-shifa",
  "kitab-al-bayzarah-or8187": "al-bayzarah",
  "bayzara-cbl-3831": "al-bayzarah",
  "quran-2-bsb": "quran-mushaf-1306",
  "quran-3-bsb": "quran-mushaf-1306",
};

/* خريطة الخط: النسخ التي نعرف خطها من وصف المكتبة. غير المذكور يبقى بلا خط معلن. */
const SCRIPT_MAP = {
  maghribi: [
    "jami-tirmidhi", "akhbar-al-nisa", "mushaf-maghribi-andalusi",
    "sharh-alfiyyat-ibn-malik-majhul", "qanun-ibn-sina-3", "zahrat-al-as-halle",
    "dalail-al-khayrat-cbl", "nash-al-maqala-bsb342", "quran-maghribi-hd31"
  ],
  kufi: ["mushaf-kufi", "mushaf-kufi-3", "mushaf-kufi-5", "mushaf-walters-w552", "mushaf-walters-w553"],
  nastaliq: ["namadhij-khatt-mir-ali", "baburnama-walters-w596"],
};
const SCRIPT_LABEL = { maghribi: "خط مغربي", kufi: "خط كوفي", nastaliq: "نستعليق" };
const SCRIPT_OF = {};
Object.keys(SCRIPT_MAP).forEach(function (code) {
  SCRIPT_MAP[code].forEach(function (id) { SCRIPT_OF[id] = code; });
});

BOOKS.forEach(function (book) {
  const d = THUMB_DIMS[book.id];
  book.thumbW = d ? d[0] : 400;
  book.thumbH = d ? d[1] : 533;
  book.lang = book.lang || "ar";
  book.work = WORK_MAP[book.id] || book.id;
  book.script = SCRIPT_OF[book.id] || "";
});

/* ============================================================
   منطق المتجر: البحث، التصفية، صفحة النسخة، السلة، والطلب.
   ============================================================ */

const FORMAT_LABEL = { paper: "ورقي", pdf: "PDF" };
const LANG_LABEL = { ar: "عربي", fa: "فارسي" };

const state = {
  view: "shop",
  currentId: null,
  cart: {},
  customer: { name: "", phone: "", city: "", address: "", note: "" },
  query: "",
  kind: "all",
  lang: "all",
  script: "all",
  lib: "all",
  topic: "all",
  sort: "default",
  author: "all",
  century: "all"
};

/* ---------- أدوات صغيرة ---------- */

function esc(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function money(amount) {
  return amount + " د.م";
}

// وصف النسخة بلا الجملة الأخيرة اللي كتذكر رقم الحفظ (رقم الحفظ كيبان فبطاقة النسخة)
function displayCopy(book) {
  return String(book.copy)
    .replace(/\s*(رقم الحفظ[^.]*\.|Garrett no\.[^.]*\.)\s*$/, "")
    .trim();
}

function findBook(id) {
  return BOOKS.find(function (book) {
    return book.id === id;
  });
}

function saleBooks() {
  return BOOKS.filter(function (book) {
    return book.sale;
  });
}

function libraryBooks() {
  return BOOKS.filter(function (book) {
    return !book.sale;
  });
}

function cartItems() {
  return Object.keys(state.cart)
    .map(function (id) {
      return { book: findBook(id), qty: state.cart[id] };
    })
    .filter(function (item) {
      return item.book && item.qty > 0;
    });
}

function cartCount() {
  return cartItems().reduce(function (sum, item) {
    return sum + item.qty;
  }, 0);
}

function cartTotal() {
  return cartItems().reduce(function (sum, item) {
    return sum + item.book.price * item.qty;
  }, 0);
}

function hasPdf() {
  return cartItems().some(function (item) {
    return item.book.format === "pdf";
  });
}

function needsAddress() {
  return cartItems().some(function (item) {
    return item.book.format === "paper";
  });
}

/* ---------- البحث والتصفية ---------- */

// تجاهل التشكيل وأشكال الألف، باش البحث يلقى الكلمة كيفما كُتبت
function norm(text) {
  return String(text)
    .replace(/[\u064B-\u0652\u0670\u0640]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .toLowerCase();
}

function librariesList() {
  const map = {};
  BOOKS.forEach(function (book) {
    if (!map[book.libName]) {
      map[book.libName] = { name: book.libName, count: 0 };
    }
    map[book.libName].count += 1;
  });
  return Object.keys(map)
    .map(function (key) {
      return map[key];
    })
    .sort(function (a, b) {
      return b.count - a.count;
    });
}

function matches(book, skip) {
  if (skip !== "kind") {
    if (state.kind === "sale" && !book.sale) return false;
    if (state.kind === "free" && book.sale) return false;
  }
  if (skip !== "lang" && state.lang !== "all" && book.lang !== state.lang) return false;
  if (skip !== "script" && state.script !== "all" && book.script !== state.script) return false;
  if (skip !== "lib" && state.lib !== "all" && book.libName !== state.lib) return false;
  if (skip !== "topic" && state.topic !== "all" && book.topic !== state.topic) return false;
  if (skip !== "author" && state.author !== "all" && book.authorName !== state.author) return false;
  if (skip !== "century" && state.century !== "all" && String(centuryBucket(book)) !== state.century) return false;

  const query = norm(state.query.trim());
  if (!query) return true;

  const haystack = norm(
    [book.title, book.authorName, book.author, book.shelf, book.library, book.copied, book.copy].join(" ")
  );
  return haystack.indexOf(query) !== -1;
}

function centuryOf(book) {
  const text = String(book.copied || "");
  const hijri = text.match(/(\d{2,3})\s*هـ/);
  if (hijri) return Number(hijri[1]);
  const greg = text.match(/(\d{3,4})\s*م/);
  if (greg) return Math.round(Number(greg[1]) * 0.97);
  const roman = text.match(/القرن\s*(\d{1,2})/);
  if (roman) return Number(roman[1]) * 100;
  return 9999;
}

function centuryBucket(book) {
  const text = String(book.copied || "");
  const hijri = text.match(/(\d{2,4})\s*هـ/);
  if (hijri) return Math.ceil(Number(hijri[1]) / 100);
  const roman = text.match(/القرن\s*(\d{1,2})/);
  if (roman) return Number(roman[1]);
  return 0;
}

function sortBooks(books) {
  const list = books.slice();
  if (state.sort === "price-asc") {
    list.sort(function (a, b) { return (a.price || 0) - (b.price || 0); });
  } else if (state.sort === "price-desc") {
    list.sort(function (a, b) { return (b.price || 0) - (a.price || 0); });
  } else if (state.sort === "century") {
    list.sort(function (a, b) { return centuryOf(a) - centuryOf(b); });
  } else if (state.sort === "title") {
    list.sort(function (a, b) { return a.title.localeCompare(b.title, "ar"); });
  }
  return list;
}

function visible(books) {
  return sortBooks(books.filter(matches));
}

function renderTools() {
  document.querySelectorAll("[data-kind]").forEach(function (chip) {
    chip.setAttribute("aria-pressed", String(chip.dataset.kind === state.kind));
  });

  const langChips = document.getElementById("chips-lang");
  if (langChips) {
    const langs = ["ar", "fa"].filter(function (code) {
      return BOOKS.some(function (b) { return b.lang === code; });
    });
    langChips.innerHTML =
      '<button class="chip" type="button" data-lang="all" aria-pressed="' + String(state.lang === "all") + '">كل اللغات</button>' +
      langs
        .map(function (code) {
          const n = BOOKS.filter(function (b) { return b.lang === code && matches(b, "lang"); }).length;
          return '<button class="chip" type="button" data-lang="' + code + '" aria-pressed="' +
            String(state.lang === code) + '">' + esc(LANG_LABEL[code] || code) +
            ' <span class="chip__n">' + n + "</span></button>";
        })
        .join("");
  }

  const scriptChips = document.getElementById("chips-script");
  if (scriptChips) {
    const scripts = Object.keys(SCRIPT_LABEL).filter(function (code) {
      return BOOKS.some(function (b) { return b.script === code; });
    });
    scriptChips.innerHTML =
      '<button class="chip" type="button" data-script="all" aria-pressed="' + String(state.script === "all") + '">كل الخطوط</button>' +
      scripts
        .map(function (code) {
          const n = BOOKS.filter(function (b) { return b.script === code && matches(b, "script"); }).length;
          return '<button class="chip" type="button" data-script="' + code + '" aria-pressed="' +
            String(state.script === code) + '">' + esc(SCRIPT_LABEL[code] || code) +
            ' <span class="chip__n">' + n + "</span></button>";
        })
        .join("");
  }

  const libChips = document.getElementById("chips-lib");
  const all = librariesList();
  const libTotal = BOOKS.filter(function (b) { return matches(b, "lib"); }).length;
  libChips.innerHTML =
    '<button class="chip" type="button" data-lib="all" aria-pressed="' + String(state.lib === "all") + '">كل المكتبات <span class="chip__n">' + libTotal + "</span></button>" +
    all
      .map(function (library) {
        const n = BOOKS.filter(function (b) { return b.libName === library.name && matches(b, "lib"); }).length;
        return (
          '<button class="chip" type="button" data-lib="' + esc(library.name) + '" aria-pressed="' +
          String(state.lib === library.name) + '">' + esc(library.name) + ' <span class="chip__n">' + n + "</span></button>"
        );
      })
      .join("");

  const topicChips = document.getElementById("chips-topic");
  if (topicChips) {
    const counts = {};
    BOOKS.forEach(function (book) {
      if (!matches(book, "topic")) return;
      counts[book.topic] = (counts[book.topic] || 0) + 1;
    });
    const topicTotal = BOOKS.filter(function (b) { return matches(b, "topic"); }).length;
    topicChips.innerHTML =
      '<button class="chip" type="button" data-topic="all" aria-pressed="' + String(state.topic === "all") + '">كل المواضيع <span class="chip__n">' + topicTotal + "</span></button>" +
      Object.keys(counts)
        .sort(function (a, b) { return counts[b] - counts[a]; })
        .map(function (name) {
          return (
            '<button class="chip" type="button" data-topic="' + esc(name) + '" aria-pressed="' +
            String(state.topic === name) + '">' + esc(name) + ' <span class="chip__n">' + counts[name] + "</span></button>"
          );
        })
        .join("");
  }

  const centuryChips = document.getElementById("chips-century");
  if (centuryChips) {
    const buckets = {};
    BOOKS.forEach(function (book) {
      if (!matches(book, "century")) return;
      const c = centuryBucket(book);
      buckets[c] = (buckets[c] || 0) + 1;
    });
    const keys = Object.keys(buckets)
      .map(Number)
      .filter(function (k) { return k > 0; })
      .sort(function (a, b) { return a - b; });
    const centuryTotal = BOOKS.filter(function (b) { return matches(b, "century"); }).length;
    centuryChips.innerHTML =
      '<button class="chip" type="button" data-century="all" aria-pressed="' + String(state.century === "all") + '">كل القرون <span class="chip__n">' + centuryTotal + "</span></button>" +
      keys
        .map(function (k) {
          return (
            '<button class="chip" type="button" data-century="' + k + '" aria-pressed="' +
            String(state.century === String(k)) + '">ق' + k + 'هـ <span class="chip__n">' + buckets[k] + "</span></button>"
          );
        })
        .join("");
  }

  const authorSelect = document.getElementById("author-select");
  if (authorSelect) {
    const authors = [];
    BOOKS.forEach(function (book) {
      if (book.authorName && authors.indexOf(book.authorName) === -1) authors.push(book.authorName);
    });
    authors.sort(function (a, b) { return a.localeCompare(b, "ar"); });
    authorSelect.innerHTML =
      '<option value="all">كل المؤلفين</option>' +
      authors.map(function (name) {
        return '<option value="' + esc(name) + '">' + esc(name) + "</option>";
      }).join("");
    authorSelect.value = state.author;
  }

  const sortSelect = document.getElementById("sort-select");
  if (sortSelect) sortSelect.value = state.sort;

  document.getElementById("stats").textContent =
    BOOKS.length + " نسخة في الفهرس · " + saleBooks().length + " للبيع · " +
    libraryBooks().length + " مجانية · " + all.length + " مكتبات";
}

/* ---------- الغلاف ---------- */

function coverHtml(book, extraClass) {
  return (
    '<span class="cover cover--' + esc(book.cover || "ink") + " " + (extraClass || "") + '">' +
    '<span class="cover__mark">' + esc(STORE_NAME) + "</span>" +
    '<span class="cover__title">' + esc(book.title) + "</span>" +
    '<span class="cover__author">' + esc(book.authorName) + "</span>" +
    "</span>"
  );
}

/* ---------- قسم البيع ---------- */

function shopCardHtml(book, i) {
  return (
    '<a class="book-card" style="--i:' + Math.min(i || 0, 11) + '" href="./kitab/' + esc(book.id) + '.html" data-book="' + esc(book.id) + '">' +
    '<span class="tag tag--sale">للبيع</span>' +
    (book.thumb
      ? '<span class="thumb"><img class="thumb__img" src="./' + esc(book.thumb) + '" alt="غلاف ' + esc(book.title) + '" loading="lazy" decoding="async" width="' + book.thumbW + '" height="' + book.thumbH + '" /><span class="thumb__lib">' + esc(book.libName) + (book.credit ? " · " + esc(book.credit) : "") + "</span></span>"
      : coverHtml(book)) +
    '<span class="book-card__body">' +
    '<span class="book-card__title">' + esc(book.title) + "</span>" +
    '<span class="book-card__author">' + esc(book.authorName) + "</span>" +
    '<span class="book-card__row">' +
    '<span class="price">' + money(book.price) + "</span>" +
    '<span class="badge badge--' + esc(book.format) + '">' + esc(FORMAT_LABEL[book.format]) + "</span>" +
    "</span>" +
    '<span class="book-card__source">' + esc(book.libName) + "</span>" +
    (book.note ? '<span class="book-card__note">' + esc(book.note) + "</span>" : "") +
    '<span class="book-card__more">صفحة الكتاب ›</span>' +
    "</span>" +
    "</a>"
  );
}

/* ---------- الرئيسية ---------- */

function updateStats() {
  const total = document.getElementById("stat-total");
  const sale = saleBooks().length;
  const free = BOOKS.length - sale;
  const put = function (id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = String(value);
  };
  if (total) {
    total.textContent = String(BOOKS.length);
    put("stat-sale", sale);
    put("stat-free", free);
  }
  // شريط الأرقام فقسم البداية
  const libs = {};
  BOOKS.forEach(function (b) { if (b.libName) libs[b.libName] = true; });
  const set = function (id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = String(value);
  };
  set("strip-total", BOOKS.length);
  set("strip-sale", sale);
  set("strip-free", free);
  set("strip-libs", Object.keys(libs).length);
  set("library-count", free);
  set("library-count-head", free);
}

function renderHome() {
  updateStats();
  renderNew();
  const grid = document.getElementById("latest-grid");
  if (!grid) return;
  // مختارات: نسختان للبيع ونسخة مجانية، من مكتبات مختلفة
  const picks = ["quran-2-bsb", "quran-3-bsb", "quran-2670-bsb", "quran-6-bsb", "quran-1113-bsb"]
    .map(findBook)
    .filter(Boolean);
  grid.innerHTML = picks
    .map(function (book) {
      const tail = book.sale
        ? '<span class="latest-card__row">' +
          '<span class="latest-card__price">' + money(book.price) + "</span>" +
          '<span class="latest-card__free latest-card__free--sale">للبيع · ' + esc(FORMAT_LABEL[book.format]) + "</span>" +
          "</span>"
        : '<span class="latest-card__free">مجاني · تحميل من المكتبة</span>';
      return (
        '<button class="latest-card" type="button" data-book="' + esc(book.id) + '">' +
        (book.thumb ? '<span class="latest-card__img"><img src="./' + esc(book.thumb) + '" alt="' + esc(book.title) + '" width="160" height="213" loading="lazy" decoding="async" /></span>' : '') +
        '<span class="latest-card__title">' + esc(book.title) + "</span>" +
        '<span class="latest-card__author">' + esc(book.authorName) + "</span>" +
        '<span class="latest-card__meta">' + esc(book.libName) + (book.shelf ? " · " + esc(book.shelf) : "") + "</span>" +
        tail +
        "</button>"
      );
    })
    .join("");
}

function renderNew() {
  const grid = document.getElementById("new-grid");
  if (!grid) return;
  grid.innerHTML = BOOKS.slice(-6)
    .reverse()
    .map(shopCardHtml)
    .join("");
}

function renderShop() {
  const grid = document.getElementById("shop-grid");
  const list = visible(saleBooks());

  document.getElementById("shop-count").textContent = saleBooks().length;
  grid.innerHTML = list.map(shopCardHtml).join("");
  document.getElementById("shop-empty").hidden = list.length > 0;
}

/* ---------- قسم المكتبة ---------- */

function leafHtml() {
  return (
    '<span class="leaf idx__thumb" aria-hidden="true">' +
    '<span class="leaf__frame"></span>' +
    '<span class="leaf__unwan"></span>' +
    '<span class="leaf__rubric"></span>' +
    '<span class="leaf__lines"></span>' +
    "</span>"
  );
}

function renderLibrary() {
  const list = document.getElementById("library-list");
  const books = visible(libraryBooks());

  document.getElementById("library-count").textContent = libraryBooks().length;
  document.getElementById("library-count-head").textContent = books.length;

  list.innerHTML = books
    .map(function (book, index) {
      return (
        '<article class="idx__row" data-book="' + esc(book.id) + '">' +
        leafHtml() +
        '<div class="idx__body">' +
        '<div class="idx__line">' +
        '<span class="idx__num">' + (index + 1) + "</span>" +
        '<h3 class="idx__title"><a class="idx__link" href="./kitab/' + esc(book.id) + '.html" data-book="' + esc(book.id) + '">' + esc(book.title) + "</a></h3>" +
        '<span class="tag tag--free">مجاني</span>' +
        "</div>" +
        '<p class="idx__author">' + esc(book.author) + "</p>" +
        '<p class="idx__copy">' + esc(displayCopy(book)) + "</p>" +
        '<div class="idx__foot">' +
        (book.link
          ? '<a class="button button--primary idx__btn" href="' + esc(book.link) + '" target="_blank" rel="noopener">' +
            '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 4v11"/><path d="M7.5 11l4.5 4.5 4.5-4.5"/><path d="M5 19h14"/></svg>' +
            "تحميل PDF</a>"
          : '<span class="idx__none">لا يوجد رابط رقمي متحقق</span>') +
        '<p class="idx__library">' + esc(book.library) + (book.shelf ? " · " + esc(book.shelf) : "") + "</p>" +
        '<p class="idx__license">' + esc(book.license) + "</p>" +
        "</div>" +
        "</div>" +
        "</article>"
      );
    })
    .join("");

  document.getElementById("library-empty").hidden = books.length > 0;
}

/* ---------- صفحة النسخة ---------- */

function factsHtml(book) {
  const rows = [
    ["المؤلف", book.authorName],
    ["الوفاة", book.death],
    ["رقم الحفظ", book.shelf],
    ["تاريخ النسخ", book.copied],
    ["عدد الأوراق", book.folios ? book.folios + " ورقة" : ""],
    ["المكتبة", book.libName],
    ["المدينة", book.city],
    ["الصيغة", book.sale ? FORMAT_LABEL[book.format] : "نسخة رقمية عند المكتبة"]
  ].filter(function (row) {
    return row[1];
  });

  return (
    '<section class="facts">' +
    '<h3 class="facts__title">بطاقة النسخة</h3>' +
    '<dl class="facts__grid">' +
    rows
      .map(function (row) {
        return '<div class="fact"><dt class="fact__k">' + esc(row[0]) + '</dt><dd class="fact__v">' + esc(row[1]) + "</dd></div>";
      })
      .join("") +
    "</dl></section>"
  );
}

// عزل الأجزاء اللاتينية (رقم الحفظ والرابط) باش ما يختلطش الاتجاه فالنص العربي
function ltr(value) {
  return "\u2066" + value + "\u2069";
}

function waShareHref(book) {
  const lines = [
    book.title + "، " + book.authorName,
    book.libName + (book.shelf ? "، رقم الحفظ " + book.shelf : ""),
  ];
  if (book.link) lines.push(book.link);
  lines.push(location.origin + location.pathname + "#book-" + book.id);
  return "https://wa.me/?text=" + encodeURIComponent(lines.join("\n"));
}

function citationText(book) {
  const shelf = book.shelf ? "، رقم الحفظ " + ltr(book.shelf) : "";
  return book.title + "، " + book.author + "، " + book.libName + shelf + (book.link ? ". " + ltr(book.link) : ".");
}

// نسخ أخرى من نفس الكتاب (مجموعات محددة بيد، بلا تخمين على العناوين)
/* العمل الواحد كيجمع عدة نسخ: كل نسخة عندها صفحتها، والصفحة كتوري النسخ الأخرى.
   الافتراضي: كل مدخل عمل مستقل (book.work = book.id) إلا إلا كان هنا فالخريطة. */

function sameWorkBooks(book) {
  const key = book.work || book.id;
  return BOOKS.filter(function (other) {
    return other.id !== book.id && (other.work || other.id) === key;
  });
}

function sameWorkHtml(book) {
  const items = sameWorkBooks(book);
  if (!items.length) return "";
  return (
    '<section class="related related--work">' +
    '<h3 class="related__title">نسخ أخرى من نفس الكتاب</h3>' +
    '<div class="related__list">' +
    items.map(function (other) {
      return (
        '<button class="related__item" type="button" data-book="' + esc(other.id) + '">' +
        '<span class="related__name">' + esc(other.title) + '</span>' +
        '<span class="related__meta">' + esc(other.libName) + (other.shelf ? " · " + esc(other.shelf) : "") + '</span>' +
        '</button>'
      );
    }).join("") +
    '</div>' +
    '</section>'
  );
}

function relatedHtml(book) {
  const items = BOOKS.filter(function (other) {
    return other.id !== book.id && other.libName === book.libName;
  }).slice(0, 3);

  if (!items.length) return "";

  return (
    '<section class="related">' +
    '<h3 class="related__title">نسخ أخرى من ' + esc(book.libName) + "</h3>" +
    '<div class="related__list">' +
    items
      .map(function (other) {
        const label =
          '<span class="related__book">' + esc(other.title) + "</span>" +
          '<span class="related__meta">' + esc(other.authorName) + (other.shelf ? " · " + esc(other.shelf) : "") + "</span>";
        return other.sale
          ? '<button class="related__item" type="button" data-book="' + esc(other.id) + '">' + label + "</button>"
          : '<a class="related__item" href="' + esc(other.link || "#") + '"' + (other.link ? ' target="_blank" rel="noopener"' : "") + ">" + label + "</a>";
      })
      .join("") +
    "</div></section>"
  );
}

function renderBook(id) {
  const book = findBook(id);
  const host = document.getElementById("book-detail");
  if (!book) {
    host.innerHTML = '<div class="empty">لم يُعثر على هذه النسخة.</div>';
    return;
  }

  const inCart = state.cart[book.id] || 0;
  const parts = [];

  parts.push(
    '<nav class="crumb" aria-label="المسار">' +
    '<button class="crumb__link" type="button" data-go="' + (book.sale ? "shop" : "library") + '">' +
    (book.sale ? "المتجر" : "المكتبة") + "</button>" +
    '<span class="crumb__sep">›</span>' +
    '<span class="crumb__here">' + esc(book.title) + "</span>" +
    "</nav>"
  );

  parts.push(
    '<div class="detail__head">' +
    '<div class="detail__cover">' + (book.thumb
      ? '<span class="thumb thumb--lg"><img class="thumb__img" src="./' + esc(book.thumb) + '" alt="غلاف ' + esc(book.title) + '" decoding="async" width="' + book.thumbW + '" height="' + book.thumbH + '" /><span class="thumb__lib">' + esc(book.libName) + " · " + esc(book.shelf) + "</span></span>" +
        (book.credit ? '<span class="thumb__credit">' + esc(book.credit) + "</span>" : "")
      : coverHtml(book)) + "</div>" +
    '<div class="detail__meta">' +
    '<h2 class="detail__title">' + esc(book.title) + "</h2>" +
    '<span class="detail__author">' + esc(book.authorName) +
    (book.death ? '<span class="detail__death">' + esc(book.death) + "</span>" : "") + "</span>" +
    '<div class="detail__tags">' +
    (book.sale ? '<span class="tag tag--sale">للبيع</span>' : '<span class="tag tag--free">مجاني</span>') +
    (book.shelf ? '<span class="tag tag--shelf">' + esc(book.shelf) + "</span>" : "") +
    (book.sale ? '<span class="badge badge--' + esc(book.format) + '">' + esc(FORMAT_LABEL[book.format]) + "</span>" : "") +
    (book.note ? '<span class="tag tag--note">' + esc(book.note) + "</span>" : "") +
    "</div>" +
    "</div>" +
    "</div>"
  );

  if (book.sale) {
    parts.push(
      '<section class="zone zone--buy">' +
      '<div class="zone__label">شراء النسخة الجاهزة</div>' +
      '<div class="zone__row">' +
      '<span class="detail__price">' + money(book.price) + "</span>" +
      '<span class="zone__note">' +
      "ملف PDF يُرسل بعد تأكيد الطلب، والتفاصيل تُتفق في واتساب" +
      "</span>" +
      "</div>" +
      '<div class="actions">' +
      '<button class="button button--primary button--block" type="button" data-add="' + esc(book.id) + '">' +
      (inCart ? "أضف نسخة أخرى" : "أضف إلى السلة") +
      "</button>" +
      (inCart
        ? '<button class="button button--ghost button--block" type="button" data-go="cart">في السلة: ' + inCart + "، اذهب إلى السلة</button>"
        : "") +
      "</div>" +
      "</section>"
    );
  }

  parts.push(factsHtml(book));
  parts.push('<section class="zone zone--desc"><h2 class="zone__label">الوصف</h2><p class="detail__desc">' + esc(displayCopy(book)) + "</p></section>");

  parts.push(
    '<a class="button button--primary button--block share-wa" target="_blank" rel="noopener" href="' + waShareHref(book) + '">' +
    "شارك هذه النسخة على واتساب" +
    "</a>"
  );

  parts.push(
    '<section class="zone zone--source">' +
    '<div class="zone__label">' + (book.sale ? "النسخة الأصلية في المكتبة، مجاناً" : "التحميل من المكتبة") + "</div>" +
    '<p class="zone__lib">' + esc(book.library) + "</p>" +
    '<p class="zone__lic">' + esc(book.license) + "</p>" +
    (book.link
      ? '<a class="button button--ghost button--block" href="' + esc(book.link) + '" target="_blank" rel="noopener">فتح صفحة المكتبة</a>'
      : '<span class="idx__none">لا يوجد رابط رقمي متحقق</span>') +
    (book.policy
      ? '<a class="linkish" href="' + esc(book.policy) + '" target="_blank" rel="noopener">سياسة الاستعمال والاستشهاد (پرينستون)</a>'
      : "") +
    "</section>"
  );

  parts.push(
    '<section class="cite">' +
    '<div class="cite__label">الاستشهاد</div>' +
    '<p class="cite__text">' + esc(citationText(book)) + "</p>" +
    '<button class="button button--ghost cite__btn" type="button" data-copy="' + esc(book.id) + '">نسخ الاستشهاد</button>' +
    "</section>"
  );

  if (window.PREVIEWS && window.PREVIEWS[book.id] && window.PREVIEWS[book.id].length > 1) {
    parts.push('<section class="preview" data-preview="' + esc(book.id) + '" data-title="' + esc(book.title) + '"></section>');
  }

  parts.push(relatedHtml(book));

  host.innerHTML = parts.join("");
  const workBox = document.getElementById("work-copies");
  if (workBox) workBox.innerHTML = sameWorkHtml(book);
  if (window.ZKPreview) window.ZKPreview.init();
}

/* ---------- السلة ---------- */

function renderCart() {
  const host = document.getElementById("cart-body");
  const items = cartItems();

  if (!items.length) {
    host.innerHTML =
      '<div class="empty">السلة فارغة.<br />اختر كتاباً من قسم البيع، وارجع إلى هنا لإتمام الطلب.</div>' +
      '<div class="actions"><button class="button button--primary button--block" type="button" data-go="shop">تصفح المتجر</button></div>';
    return;
  }

  host.innerHTML =
    '<div class="cart-lines">' +
    items
      .map(function (item) {
        return (
          '<div class="line">' +
          '<div class="line__cover">' + coverHtml(item.book, "cover--thumb") + "</div>" +
          '<div class="line__body">' +
          '<span class="line__title">' + esc(item.book.title) + "</span>" +
          '<span class="line__author">' + esc(item.book.authorName) + " " +
          '<span class="badge badge--' + esc(item.book.format) + '">' + esc(FORMAT_LABEL[item.book.format]) + "</span></span>" +
          '<div class="line__controls">' +
          '<span class="stepper">' +
          '<button class="stepper__btn" type="button" data-qty="' + esc(item.book.id) + '" data-step="-1" aria-label="نسخة أقل">−</button>' +
          '<span class="stepper__qty">' + item.qty + "</span>" +
          '<button class="stepper__btn" type="button" data-qty="' + esc(item.book.id) + '" data-step="1" aria-label="نسخة أكثر">+</button>' +
          "</span>" +
          '<span class="price">' + money(item.book.price * item.qty) + "</span>" +
          "</div>" +
          '<button class="remove" type="button" data-remove="' + esc(item.book.id) + '">حذف من السلة</button>' +
          "</div>" +
          "</div>"
        );
      })
      .join("") +
    "</div>" +
    '<div class="totals">' +
    '<div class="totals__row"><span class="totals__label">المجموع</span>' +
    '<span class="totals__value">' + money(cartTotal()) + "</span></div>" +
    (hasPdf() ? '<p class="note">ملفات PDF تُرسل بعد تأكيد الطلب.</p>' : "") +
    "</div>" +
    '<div class="actions"><button class="button button--primary button--block" type="button" data-go="checkout">متابعة الطلب</button></div>';
}

/* ---------- إتمام الطلب ---------- */

function orderMessage() {
  const items = cartItems();
  const lines = [];
  lines.push("طلب جديد من " + STORE_NAME);
  lines.push("");
  items.forEach(function (item, index) {
    lines.push(
      index + 1 + ") " + item.book.title + "، " + item.book.author +
      "\n   المكتبة: " + item.book.libName + (item.book.shelf ? "، رقم الحفظ " + item.book.shelf : "") +
      "\n   " + FORMAT_LABEL[item.book.format] + "، الكمية " + item.qty + "، الثمن " + money(item.book.price * item.qty)
    );
  });
  lines.push("");
  lines.push("المجموع: " + money(cartTotal()));
  if (hasPdf()) {
    lines.push("ملفات PDF تُرسل بعد تأكيد الطلب.");
  }
  lines.push("");
  lines.push("الاسم: " + state.customer.name);
  lines.push("الهاتف: " + state.customer.phone);
  if (needsAddress()) {
    lines.push("المدينة: " + state.customer.city);
    lines.push("العنوان: " + state.customer.address);
  }
  if (state.customer.note) {
    lines.push("ملاحظة: " + state.customer.note);
  }
  return lines.join("\n");
}

function whatsappUrl() {
  return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(orderMessage());
}

function renderCheckout() {
  const items = cartItems();
  document.getElementById("checkout-title").textContent = needsAddress() ? "معلومات التوصيل" : "معلومات الطلب";
  document.getElementById("fields-address").hidden = !needsAddress();

  document.getElementById("checkout-summary").innerHTML =
    '<div class="summary">' +
    items
      .map(function (item) {
        return (
          '<div class="summary__line"><span>' + esc(item.book.title) + " × " + item.qty + "</span>" +
          "<span>" + money(item.book.price * item.qty) + "</span></div>"
        );
      })
      .join("") +
    '<div class="summary__line summary__line--total"><span class="totals__label">المجموع</span>' +
    '<span class="price">' + money(cartTotal()) + "</span></div>" +
    (hasPdf() ? '<p class="note">ملفات PDF تُرسل بعد تأكيد الطلب.</p>' : "") +
    "</div>" +
    '<div class="summary" style="margin-top:14px"><div class="summary__label">نص الرسالة التي ستصل إلى واتساب</div>' +
    '<pre class="order-preview"></pre></div>';

  document.querySelector("#checkout-summary .order-preview").textContent = orderMessage();
  document.getElementById("wa-link").setAttribute("href", whatsappUrl());
}

const FIELDS = [
  { key: "name", label: "الاسم", always: true, ok: function (v) { return v.trim().length >= 3; } },
  { key: "phone", label: "الهاتف", always: true, ok: function (v) { return v.replace(/[^0-9]/g, "").length >= 9; } },
  { key: "city", label: "المدينة", always: false, ok: function (v) { return v.trim().length >= 2; } },
  { key: "address", label: "العنوان", always: false, ok: function (v) { return v.trim().length >= 5; } }
];

function validate() {
  let firstBad = null;
  FIELDS.forEach(function (field) {
    const node = document.getElementById("e-" + field.key);
    const required = field.always || needsAddress();
    const good = !required || field.ok(state.customer[field.key]);
    node.textContent = good ? "" : "يرجى إدخال " + field.label + ".";
    node.hidden = good;
    if (!good && !firstBad) {
      firstBad = document.getElementById("f-" + field.key);
    }
  });
  if (firstBad) {
    firstBad.focus();
    return false;
  }
  return true;
}

/* ---------- التنقل ---------- */

const VIEWS = ["home", "shop", "library", "book", "cart", "checkout"];

function showView(view) {
  if (!document.getElementById("view-home")) {
    return;
  }
  state.view = view;
  updateStats();
  VIEWS.forEach(function (name) {
    document.getElementById("view-" + name).hidden = name !== view;
  });
  document.querySelectorAll("[data-tab]").forEach(function (tab) {
    tab.setAttribute("aria-pressed", String(tab.dataset.tab === view));
  });
  document.getElementById("cart-count").textContent = cartCount();
  document.querySelector(".tools").hidden = view !== "shop" && view !== "library";
  renderTools();
  window.scrollTo(0, 0);

  if (view === "home") {
    renderHome();
  } else if (view === "shop") {
    renderShop();
  } else if (view === "library") {
    renderLibrary();
  } else if (view === "book") {
    renderBook(state.currentId);
  } else if (view === "cart") {
    renderCart();
  } else if (view === "checkout") {
    renderCheckout();
  }
}

function refresh() {
  renderTools();
  if (state.view === "home") {
    renderHome();
  } else if (state.view === "shop") {
    renderShop();
  } else if (state.view === "library") {
    renderLibrary();
  }
}

/* ---------- الأحداث ---------- */

document.addEventListener("click", function (event) {
  // الروابط الخارجية كتخدم وحدها، ما كتعاودش التنقل
  if (event.target.closest("a[href]")) {
    return;
  }

  const target = event.target.closest("[data-go], [data-tab], [data-book], [data-add], [data-qty], [data-remove], [data-kind], [data-lib], [data-topic], [data-century], [data-copy], [data-reset], [data-tools]");
  if (!target) {
    return;
  }

  if (target.dataset.tab) { showView(target.dataset.tab); return; }
  if (target.dataset.go) { showView(target.dataset.go); return; }

  if (target.dataset.kind) {
    state.kind = target.dataset.kind;
    refresh();
    return;
  }

  if (target.dataset.lang) {
    state.lang = target.dataset.lang;
    refresh();
    return;
  }

  if (target.dataset.script) {
    state.script = target.dataset.script;
    refresh();
    return;
  }

  if (target.dataset.lib) {
    state.lib = target.dataset.lib;
    refresh();
    return;
  }

  if (target.dataset.topic) {
    state.topic = target.dataset.topic;
    refresh();
    return;
  }

  if (target.dataset.tools) {
    const panel = document.getElementById("tools-panel");
    if (!panel) return;
    const open = panel.classList.toggle("is-open");
    target.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("sheet-open", open);
    return;
  }

  if (target.dataset.century) {
    state.century = target.dataset.century;
    refresh();
    return;
  }

  if (target.dataset.reset) {
    state.query = "";
    state.kind = "all";
    state.lang = "all";
    state.script = "all";
    state.lib = "all";
    state.topic = "all";
    state.author = "all";
    state.century = "all";
    document.getElementById("search-input").value = "";
    refresh();
    return;
  }

  if (target.dataset.copy) {
    const book = findBook(target.dataset.copy);
    if (!book) return;
    const text = citationText(book);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        function () { target.textContent = "تم النسخ"; },
        function () { target.textContent = "تعذّر النسخ"; }
      );
    } else {
      target.textContent = "تعذّر النسخ";
    }
    return;
  }

  if (target.dataset.book) {
    if (target.tagName === "A" && target.getAttribute("href")) {
      event.preventDefault();
    }
    state.currentId = target.dataset.book;
    showView("book");
    return;
  }

  if (target.dataset.add) {
    const id = target.dataset.add;
    state.cart[id] = (state.cart[id] || 0) + 1;
    document.getElementById("cart-count").textContent = cartCount();
    renderBook(id);
    return;
  }

  if (target.dataset.qty) {
    const id = target.dataset.qty;
    const next = (state.cart[id] || 0) + Number(target.dataset.step);
    if (next <= 0) {
      delete state.cart[id];
    } else {
      state.cart[id] = next;
    }
    document.getElementById("cart-count").textContent = cartCount();
    renderCart();
    return;
  }

  if (target.dataset.remove) {
    delete state.cart[target.dataset.remove];
    document.getElementById("cart-count").textContent = cartCount();
    renderCart();
  }
});

// البحث: كيصفّي القسم المفتوح مع كل حرف
const sortSelectEl = document.getElementById("sort-select");
if (sortSelectEl) {
  sortSelectEl.addEventListener("change", function (event) {
    state.sort = event.target.value;
    refresh();
  });
}

const authorSelectEl = document.getElementById("author-select");
if (authorSelectEl) {
  authorSelectEl.addEventListener("change", function (event) {
    state.author = event.target.value;
    refresh();
  });
}

document.getElementById("search-input").addEventListener("input", function (event) {
  state.query = event.target.value;
  refresh();
});

// حفظ ما يكتبه الزبون، وتحديث رابط واتساب مع كل حرف
["name", "phone", "city", "address", "note"].forEach(function (key) {
  const node = document.getElementById("f-" + key);
  if (!node) {
    return;
  }
  node.addEventListener("input", function () {
    state.customer[key] = node.value;
    if (state.view === "checkout") {
      document.getElementById("wa-link").setAttribute("href", whatsappUrl());
    }
  });
});

// زر واتساب: ما يتحلش إلا إلا كانت المعلومات كاملة
document.getElementById("wa-link").addEventListener("click", function (event) {
  if (!cartCount()) {
    event.preventDefault();
    showView("cart");
    return;
  }
  if (!validate()) {
    event.preventDefault();
  }
});

// عرض نص الطلب ونسخه، احتياط إلا ما تحلش واتساب
document.getElementById("copy-order").addEventListener("click", function () {
  const text = orderMessage();
  const host = document.getElementById("order-preview");
  host.innerHTML = '<pre class="order-preview"></pre>';
  host.querySelector("pre").textContent = text;

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(
      function () {
        document.getElementById("copy-order").textContent = "تم النسخ";
      },
      function () {
        document.getElementById("copy-order").textContent = "انسخ النص من الأسفل";
      }
    );
  } else {
    document.getElementById("copy-order").textContent = "انسخ النص من الأسفل";
  }
});

// تشغيل: غير فالصفحة الرئيسية ديال المتجر (الصفحات الثابتة ما فيهاش العرض)
const isApp = Boolean(document.getElementById("view-home"));

if (isApp) {
  document.getElementById("store-name").textContent = STORE_NAME;
  document.getElementById("cart-count").textContent = cartCount();

  // روابط عميقة: index.html#shop / #library / #cart
  const startView = (location.hash || "").replace("#", "");
  const allowed = ["shop", "library", "cart"];
  showView(allowed.indexOf(startView) !== -1 ? startView : "home");

  // إلا ما بقات حتى نسخة مجانية، كنحيدو زر المكتبة من القائمة
  if (!libraryBooks().length) {
    Array.prototype.forEach.call(document.querySelectorAll('[data-tab="library"]'), function (el) { el.style.display = "none"; });
    var freeTile = document.getElementById("strip-free");
    if (freeTile && freeTile.parentElement) freeTile.parentElement.style.display = "none";
    var freeChip = document.querySelector('.chip[data-kind="free"]');
    if (freeChip) freeChip.style.display = "none";
  }
}

// تسجيل ملف الخدمة: يخلي المتجر يفتح بلا إنترنت ويقبل التثبيت على الهاتف.
if ("serviceWorker" in navigator && location.protocol.indexOf("http") === 0) {
  window.addEventListener("load", function () {
    navigator.serviceWorker.register("./sw.js").then(function (reg) {
      // كيخلي الهاتف يجيب النسخة الجديدة من ملف الخدمة فكل زيارة
      if (reg && reg.update) reg.update();
    }).catch(function () {});
  // ملي ياخد ملف الخدمة الجديد السيطرة، كنعاودو تحميل الصفحة مرة وحدة باش الزائر يشوف النسخة الجديدة
  let reloaded = false;
  navigator.serviceWorker.addEventListener("controllerchange", function () {
    if (reloaded) return;
    reloaded = true;
    location.reload();
  });
  });
}
