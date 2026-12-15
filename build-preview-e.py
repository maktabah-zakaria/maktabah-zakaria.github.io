# -*- coding: utf-8 -*-
"""
مولّد الاتجاه (هـ): موقع متجر نسخ المخطوطات، مأخوذ من تنظيم شاملا (أقسام بعدّادات،
فهرس مؤلفين، breadcrumb، كثافة نص) ولكن بالقلب تجاري (صورة كبيرة + ثمن + معاينة + طلب واتساب).

كل عدد وكل رقم فالصفحات كيتولّد من data/catalogue.json — ما كاين حتى رقم مكتوب باليد.
المخرجات: preview/e/  (noindex، ماشي منشور)
"""
import json, os, re, shutil, unicodedata

ROOT = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(ROOT, 'preview', 'e')
os.makedirs(OUT, exist_ok=True)
WA = 'https://wa.me/212713147521'
SITE = 'مكتبة زكرياء'

books = json.load(open(os.path.join(ROOT, 'data', 'catalogue.json'), encoding='utf-8'))
books = books['books'] if isinstance(books, dict) else books
books.sort(key=lambda b: b['title'])

# ---------------------------------------------------------------- التصنيف
# كل موضوع موجود فالكاطالوغ كيتحوّل لقسم واحد. ما كاينش اختراع: كل موضوع مسجّل
# كتبان ليه البلاصة ديالو، والقسم كياخد العدد الحقيقي.
SEC = [
    ('quran', 'القرآن وعلومه', ['مصاحف', 'تفسير', 'قراءات']),
    ('hadith', 'الحديث', ['حديث']),
    ('fiqh', 'الفقه وأصوله', ['فقه', 'أصول الفقه', 'المذهب المالكي', 'فقه حنفي', 'فقه شافعي', 'فتاوى']),
    ('aqida', 'العقيدة والرقائق', ['عقيدة', 'أصول الدين', 'آخرة', 'أذكار', 'دعاء', 'مواعظ', 'فضائل']),
    ('lugha', 'اللغة والنحو', ['نحو', 'لغة']),
    ('adab', 'الأدب والشعر', ['أدب', 'شعر', 'مدح نبوي']),
    ('tarikh', 'التاريخ والتراجم', ['تاريخ وتراجم', 'تاريخ', 'جغرافيا', 'سيرة']),
    ('tibb', 'الطب والبيطرة', ['طب', 'بيطرة']),
    ('falak', 'الفلك والرياضيات', ['فلك', 'رياضيات']),
    ('aam', 'كتب عامة', ['تعليم', 'فروسية', 'فهارس']),
]
TOPIC2SEC = {}
for slug, name, topics in SEC:
    for t in topics:
        TOPIC2SEC[t] = slug
SECNAME = {s: n for s, n, _ in SEC}
SECORDER = [s for s, _, _ in SEC]


def sec_of(b):
    return TOPIC2SEC.get((b.get('topic') or '').strip(), 'aam')


# ---------------------------------------------------------------- القرن
def hijri_year(b):
    """كنقرا السنة الهجرية من حقل النسخ. إلا ما كانش واضح، كنرجع None (بلا تاريخ)."""
    s = (b.get('copied') or '')
    if 'محل تشكيك' in s or 'بلا تاريخ' in s or 'احتمالاً' in s:
        return None
    m = re.search(r'(\d{3,4})\s*هـ', s)
    if m:
        y = int(m.group(1))
        return y if 100 <= y <= 1400 else None
    m = re.search(r'القرن\s+(\d{1,2})', s)          # القرن 13-14 ميلادي
    if m:
        g = int(m.group(1)) * 100 - 50
        return int((g - 622) * 33 / 32 + 622)
    m = re.search(r'\b(1[0-9]{3}|20[0-2][0-9])\s*م', s)  # 1820 م
    if m:
        g = int(m.group(1))
        return int((g - 622) * 33 / 32 + 622)
    return None


for b in books:
    b['_sec'] = sec_of(b)
    hy = hijri_year(b)
    b['_hy'] = hy
    b['_cent'] = ('%d' % ((hy - 1) // 100 + 1)) if hy else '0'   # 0 = بلا تاريخ
    b['_img'] = None
    for cand in ('img/%s.webp' % b['id'], 'thumbs/%s.jpg' % b['id']):
        if os.path.exists(os.path.join(ROOT, cand)):
            b['_img'] = cand
            break
    if not b['_img'] and b.get('previews'):
        b['_img'] = b['previews'][0]
    b['_free'] = len(b.get('previews') or []) >= 10


def slugify(s):
    s = re.sub(r'[^\w\u0600-\u06FF\- ]+', '', s or '').strip()
    return re.sub(r'\s+', '-', s)[:60] or 'x'


# ---------------------------------------------------------------- تجميع
libs = {}
authors = {}
sections = {}
cents = {}
for b in books:
    libs.setdefault(b['library'], []).append(b)
    authors.setdefault(b['author'], []).append(b)
    sections.setdefault(b['_sec'], []).append(b)
    cents.setdefault(b['_cent'], []).append(b)
for d in (libs, authors, sections, cents):
    for k in d:
        d[k].sort(key=lambda b: b['title'])

LIBSLUG = {k: 'lib/' + slugify(k) for k in libs}
AUSLUG = {k: 'author/' + slugify(k) for k in authors}
libslug = {k: slugify(k) for k in libs}
auslug = {k: slugify(k) for k in authors}

N = len(books)
NLIB = len(libs)
NSEC = len(SEC)
NAU = len(authors)
NPRICE = min(b['price'] for b in books)

# ---------------------------------------------------------------- CSS
fonts = []
fd = os.path.join(ROOT, 'preview', 'fonts')
if os.path.isdir(fd):
    for f in sorted(os.listdir(fd)):
        if f.endswith('.woff2'):
            fonts.append(f)

CSS = """/* مكتبة زكرياء — الاتجاه (هـ). خطوط محلية، بلا أي مكتبة خارجية. */
@font-face{font-family:ZK;src:url(../fonts/%(f0)s) format('woff2');font-display:swap}
:root{--bg:#FBF8F3;--ink:#2b2620;--soft:#6b6357;--line:#e2d9c8;--gold:#9a7b34;--brown:#7a5a2e;--red:#8a3a2a;--card:#fff}
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%%}
body{margin:0;background:var(--bg);color:var(--ink);font-family:ZK,"Noto Naskh Arabic","Amiri",Georgia,serif;font-size:17px;line-height:1.65}
a{color:var(--red);text-decoration:none}
a:hover{text-decoration:underline}
img{display:block;max-width:100%%}
.wrap{max-width:1240px;margin:0 auto;padding:0 18px}
/* ---------- الهيدر ---------- */
header.top{background:rgba(251,248,243,.96);border-bottom:1px solid var(--line);position:sticky;top:0;z-index:20}
.bar{display:flex;align-items:center;gap:14px;padding:10px 0}
.brand{font-size:21px;font-weight:700;color:var(--brown);white-space:nowrap}
.brand small{display:block;font-size:11.5px;color:var(--soft);font-weight:400}
.bar .sp{flex:1}
.hsearch{display:flex;align-items:center;border:1px solid var(--line);background:#fff;border-radius:8px;padding:4px 8px}
.hsearch input{border:0;outline:0;font:inherit;font-size:14px;width:190px;background:transparent}
.hsearch button{border:0;background:var(--brown);color:#fff;border-radius:6px;padding:5px 12px;font:inherit;font-size:13px;cursor:pointer}
nav.main{display:flex;flex-wrap:wrap;gap:2px;border-top:1px solid var(--line);padding:0}
nav.main a{padding:8px 11px;font-size:14.5px;color:var(--ink);border-bottom:2px solid transparent}
nav.main a:hover{border-bottom-color:var(--gold);text-decoration:none}
nav.main a.on{border-bottom-color:var(--brown);color:var(--brown);font-weight:700}
.trust{background:#f3ece0;border-bottom:1px solid var(--line);font-size:13px}
.trust ul{display:flex;flex-wrap:wrap;gap:6px 22px;list-style:none;margin:0;padding:7px 0}
.trust b{color:var(--brown)}
/* ---------- الرئيسية ---------- */
.hero{padding:34px 0 26px;text-align:center;border-bottom:1px solid var(--line)}
.hero h1{font-size:44px;margin:0 0 8px;color:var(--brown);line-height:1.2}
.hero p.sub{font-size:17px;color:var(--soft);margin:0 auto 18px;max-width:620px}
.hero .sbox{display:flex;max-width:660px;margin:0 auto;gap:8px}
.hero .sbox input{flex:1;font:inherit;padding:13px 16px;border:1px solid var(--line);border-radius:10px;background:#fff}
.hero .sbox button{font:inherit;padding:13px 26px;border:0;border-radius:10px;background:var(--brown);color:#fff;cursor:pointer}
.stats{display:flex;justify-content:center;gap:0;flex-wrap:wrap;margin:22px 0 0;border:1px solid var(--line);background:#fff;border-radius:12px;overflow:hidden}
.stats div{flex:1 1 150px;padding:12px 8px;border-left:1px solid var(--line)}
.stats div:first-child{border-left:0}
.stats b{display:block;font-size:26px;color:var(--brown);line-height:1.2}
.stats span{font-size:13px;color:var(--soft)}
.chips{display:flex;justify-content:center;gap:8px;flex-wrap:wrap;margin:16px 0 0}
.chips a{border:1px solid var(--line);background:#fff;border-radius:999px;padding:7px 16px;font-size:14px;color:var(--ink)}
.chips a:hover{border-color:var(--gold);text-decoration:none}
/* ---------- أقسام ---------- */
section.blk{padding:26px 0 6px}
.sh{display:flex;align-items:baseline;gap:12px;margin:0 0 14px;border-bottom:2px solid var(--line);padding-bottom:6px}
.sh h2{font-size:24px;margin:0;color:var(--brown)}
.sh .ln{flex:1}
.sh a{font-size:13.5px}
.shelf{display:grid;grid-template-columns:repeat(10,1fr);gap:8px;margin:20px 0 0}
.shelf a{display:block;border:1px solid var(--line);border-radius:6px;overflow:hidden;background:#fff}
.shelf img{width:100%%;aspect-ratio:3/4;object-fit:cover}
@media(max-width:980px){.shelf{grid-template-columns:repeat(5,1fr)}}
.cats{display:grid;grid-template-columns:repeat(5,1fr);gap:10px}
.cat{background:#fff;border:1px solid var(--line);border-radius:10px;padding:12px 14px;display:flex;flex-direction:column;gap:2px}
.cat:hover{border-color:var(--gold);text-decoration:none}
.cat b{font-size:15.5px;color:var(--ink);font-weight:700}
.cat span{font-size:13px;color:var(--soft)}
.cat i{font-style:normal;color:var(--gold);font-weight:700}
/* ---------- بطاقات الكتب ---------- */
.grid8{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.card{background:#fff;border:1px solid var(--line);border-radius:10px;overflow:hidden;display:flex;flex-direction:column}
.card .ph{display:block;background:#efe7d7;aspect-ratio:3/4;overflow:hidden}
.card .ph img{width:100%%;height:100%%;object-fit:cover}
.card .b{padding:9px 11px 11px;display:flex;flex-direction:column;gap:3px;flex:1}
.card .t{font-size:15px;font-weight:700;color:var(--ink);line-height:1.35}
.card .m{font-size:12.5px;color:var(--soft)}
.card .f{margin-top:auto;display:flex;align-items:center;justify-content:space-between;padding-top:6px}
.card .p{font-weight:700;color:var(--brown);font-size:15px}
.card .wa{background:var(--brown);color:#fff;border-radius:6px;padding:5px 12px;font-size:13px}
.card .wa:hover{text-decoration:none;background:#5e4522}
/* ---------- الأرشيف الكثيف ---------- */
.filters{display:flex;flex-wrap:wrap;gap:8px;align-items:center;background:#fff;border:1px solid var(--line);border-radius:10px;padding:10px 12px;margin:0 0 14px;position:sticky;top:96px;z-index:10}
.filters select,.filters input{font:inherit;font-size:14px;padding:6px 9px;border:1px solid var(--line);border-radius:7px;background:#fff}
.filters input[type=search]{min-width:230px}
.filters .n{font-size:13.5px;color:var(--soft);margin-inline-start:auto}
.rows{border-top:1px solid var(--line)}
.row{display:grid;grid-template-columns:62px 1fr 150px 92px 130px;gap:12px;align-items:center;padding:9px 4px;border-bottom:1px solid var(--line)}
.row:hover{background:#fff}
.row .th{width:62px;height:80px;object-fit:cover;border-radius:4px;background:#efe7d7}
.row .ti{font-size:16px;font-weight:700;color:var(--ink);line-height:1.3}
.row .me{font-size:12.5px;color:var(--soft)}
.row .pr{font-weight:700;color:var(--brown);text-align:center}
.row .ac{display:flex;gap:6px;justify-content:flex-end}
.btn{display:inline-block;background:var(--brown);color:#fff;border-radius:8px;padding:9px 16px;font-size:14.5px;border:1px solid var(--brown);text-align:center}
.btn:hover{background:#5e4522;text-decoration:none}
.btn.ghost{background:#fff;color:var(--brown)}
.btn.ghost:hover{background:#f5eee1;text-decoration:none}
.btn.sm{padding:6px 11px;font-size:13px}
/* ---------- صفحة النسخة ---------- */
.crumb{font-size:13px;color:var(--soft);padding:12px 0 6px}
.crumb a{color:var(--soft)}
.bk{display:grid;grid-template-columns:minmax(0,560px) minmax(0,1fr);gap:30px;align-items:start;padding:4px 0 18px}
.plate{background:#fff;border:1px solid var(--line);border-radius:10px;padding:10px}
.plate img.main{width:100%%;height:auto;border-radius:6px}
.strip{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:8px}
.strip img{width:100%%;height:74px;object-fit:cover;border-radius:4px;cursor:pointer}
.bk .kick{font-size:12.5px;letter-spacing:.1em;color:var(--gold);margin:0 0 6px}
.bk h1{font-size:31px;line-height:1.25;margin:0 0 6px;color:var(--ink)}
.bk .au{font-size:15px;margin:0 0 12px;color:var(--soft)}
.buy{display:flex;align-items:center;gap:12px;flex-wrap:wrap;background:#fff;border:1px solid var(--gold);border-radius:10px;padding:12px 14px;margin:0 0 14px}
.buy .p{font-size:28px;font-weight:700;color:var(--brown);line-height:1.1}
.buy .p small{display:block;font-size:11.5px;color:var(--soft);font-weight:400}
.buy .btn{font-size:16px;padding:11px 22px}
table.spec{width:100%%;border-collapse:collapse;font-size:14.5px;background:#fff;border:1px solid var(--line);border-radius:8px;overflow:hidden}
table.spec th{text-align:right;width:34%%;padding:7px 11px;color:var(--soft);font-weight:400;border-bottom:1px solid var(--line);background:#faf6ee;vertical-align:top}
table.spec td{padding:7px 11px;border-bottom:1px solid var(--line);vertical-align:top}
table.spec tr:last-child th,table.spec tr:last-child td{border-bottom:0}
.tabs{display:flex;gap:4px;flex-wrap:wrap;border-bottom:2px solid var(--line);margin:14px 0 0}
.tabs a{padding:9px 15px;font-size:15px;border:1px solid transparent;border-bottom:0;border-radius:8px 8px 0 0;color:var(--soft)}
.tabs a.on{background:#fff;border-color:var(--line);color:var(--brown);font-weight:700;margin-bottom:-2px;border-bottom:2px solid #fff}
.panel{background:#fff;border:1px solid var(--line);border-top:0;border-radius:0 0 10px 10px;padding:16px 18px;margin:0 0 18px}
.panel h3{font-size:17px;margin:0 0 8px;color:var(--brown)}
.panel p{margin:0 0 9px}
.panel .lic{background:#faf6ee;border:1px solid var(--line);border-radius:7px;padding:10px 12px;font-size:14.5px}
.idx{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,1fr);gap:6px 18px;font-size:14.5px}
.idx a{display:flex;justify-content:space-between;padding:6px 8px;border-bottom:1px dotted var(--line);color:var(--ink)}
.pv{display:grid;grid-template-columns:repeat(6,1fr);gap:8px}
.pv img{width:100%%;border:1px solid var(--line);border-radius:4px;background:#fff}
/* ---------- البحث ---------- */
.sres{display:grid;grid-template-columns:1fr;gap:0;border-top:1px solid var(--line)}
.sres a{display:grid;grid-template-columns:1fr 170px 110px;gap:12px;padding:10px 6px;border-bottom:1px solid var(--line);color:var(--ink)}
.sres a:hover{background:#fff;text-decoration:none}
.sres b{font-size:16px}
.sres span{font-size:13px;color:var(--soft)}
.sres i{font-style:normal;font-weight:700;color:var(--brown);text-align:left}
/* ---------- الفوتر ---------- */
footer{margin-top:34px;border-top:1px solid var(--line);background:#f6f1e7;font-size:14px}
footer .g{display:grid;grid-template-columns:2fr 1fr 1fr 1fr;gap:24px;padding:26px 0}
footer h3{font-size:15px;margin:0 0 8px;color:var(--brown)}
footer a{display:block;color:var(--soft);padding:2px 0}
footer .end{display:flex;justify-content:space-between;gap:14px;flex-wrap:wrap;border-top:1px solid var(--line);padding:12px 0;font-size:12.5px;color:var(--soft)}
/* ---------- الموبايل ---------- */
@media(max-width:980px){
 .grid8{grid-template-columns:repeat(3,1fr)}
 .cats{grid-template-columns:repeat(3,1fr)}
 .bk{grid-template-columns:1fr}
 .row{grid-template-columns:52px 1fr 90px;grid-template-areas:"th ti pr" "th me ac"}
 .row .th{grid-area:th;width:52px;height:68px}
 .row .ti{grid-area:ti}.row .me{grid-area:me}.row .pr{grid-area:pr}.row .ac{grid-area:ac}
 .pv{grid-template-columns:repeat(3,1fr)}
 .idx{grid-template-columns:1fr}
 footer .g{grid-template-columns:1fr 1fr}
 .hero h1{font-size:32px}
 .hsearch{display:none}
}
@media(max-width:620px){
 .grid8{grid-template-columns:repeat(2,1fr)}
 .cats{grid-template-columns:repeat(2,1fr)}
 .bar .sp{display:none}
 .hero{padding:20px 0 16px}
 .hero h1{font-size:27px}
 .hero .sbox{flex-direction:column}
 .stats div{flex:1 1 33%%;font-size:12px}
 .filters{position:static}
 .sres a{grid-template-columns:1fr;gap:2px}
 .sres i{text-align:right}
}
""" % {'f0': fonts[0] if fonts else 'x.woff2'}


def page(title, body, active='', depth=0, extra=''):
    up = '../' * depth
    return """<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>%(t)s — %(site)s</title>
<link rel="stylesheet" href="%(up)sstyle.css?v=e16">%(extra)s</head><body>
<header class="top"><div class="wrap">
<div class="bar"><a class="brand" href="%(up)sindex.html">%(site)s<small>نسخ رقمية من المخطوطات العربية</small></a><span class="sp"></span>
<form class="hsearch" action="%(up)ssearch.html"><input name="q" placeholder="عنوان، مؤلف، مكتبة…" aria-label="بحث"><button type="submit">بحث</button></form>
<details class="mnav" style="display:none"><summary>☰ القائمة</summary><div class="mlinks">%(nav)s</div></details></div>
<nav class="main">%(nav)s</nav></div>
<div class="trust"><div class="wrap"><ul>
<li><b>%(n)s</b> نسخة موثقة</li><li><b>%(nl)s</b> مكتبات عالمية</li><li><b>%(nsec)s</b> أقسام</li>
<li>ترخيص تجاري متحقق لكل نسخة</li><li>معاينة مجانية قبل الشراء</li><li>توصيل رقمي فوري</li><li>الطلب على واتساب</li>
</ul></div></div></header>
%(body)s
<footer><div class="wrap"><div class="g">
<div><span class="brand">%(site)s</span><p>نسخ رقمية من مخطوطات عربية محفوظة في مكتبات عالمية، بترخيص يسمح بالبيع، ومع كل نسخة ذكر المكتبة المصدر.</p></div>
<div><h3>تصفّح</h3><a href="%(up)sarchive.html">كل النسخ</a><a href="%(up)sindex.html#sections">الأقسام</a><a href="%(up)scentury.html">حسب القرن</a><a href="%(up)sauthors.html">المؤلفون</a></div>
<div><h3>المكتبات</h3>%(flibs)s</div>
<div><h3>المتجر</h3><a href="%(up)ssearch.html">البحث</a><a href="%(up)sabout.html">من نحن</a><a href="%(up)sfree.html">المعاينة المجانية</a><a href="%(up)sfree.html#license">الترخيص والمصدر</a></div>
</div><div class="end"><span>كل نسخة معها رقم حفظها في المكتبة المصدر.</span><span>الطلب والدفع عبر واتساب.</span></div></div></footer>
</body></html>""" % {
        't': title, 'site': SITE, 'body': body, 'n': N, 'nl': NLIB, 'nsec': NSEC, 'up': up, 'extra': extra,
        'nav': nav(active, up),
        'flibs': ''.join('<a href="%s%s.html">%s</a>' % (up, LIBSLUG[k], k) for k in list(libs)[:6]),
    }


NAVITEMS = [('index.html', 'الرئيسية'), ('archive.html', 'كل النسخ'), ('index.html#sections', 'الأقسام'),
            ('libs.html', 'المكتبات'), ('century.html', 'حسب القرن'), ('authors.html', 'المؤلفون'),
            ('search.html', 'البحث'), ('free.html', 'المعاينة المجانية'), ('about.html', 'من نحن')]


def nav(active, up):
    out = []
    for href, label in NAVITEMS:
        on = ' class="on"' if label == active else ''
        out.append('<a href="%s%s"%s>%s</a>' % (up, href, on, label))
    return ''.join(out)


def money(p):
    return '%d د.م' % p


def img_src(b, depth):
    # الصور كتجي من جذر الموقع (img/ وthumbs/) — مسار مطلق باش يخدم من أي عمق.
    src = b['_img'] or ''
    if src.startswith('http'):
        return src
    if not src:
        return placeholder(b['title'])
    return '/' + src


def placeholder(title):
    from urllib.parse import quote
    svg = ('<svg xmlns="http://www.w3.org/2000/svg" width="300" height="400">'
           '<rect width="300" height="400" fill="#EDE3CE"/>'
           '<rect x="14" y="14" width="272" height="372" fill="none" stroke="#9a7b34" stroke-opacity="0.3" stroke-width="1.5"/>'
           '<text x="150" y="205" text-anchor="middle" font-family="serif" font-size="19" fill="#8a7550">بلا صورة</text></svg>')
    return 'data:image/svg+xml;charset=utf-8,' + quote(svg)


def card(b, depth):
    return """<article class="card"><a class="ph" href="%sbook/%s.html"><img src="%s" alt="%s" loading="lazy"></a>
<div class="b"><a class="t" href="%sbook/%s.html">%s</a><span class="m">%s · %s</span>
<span class="f"><span class="p">%s</span><a class="wa" href="%s">اطلب</a></span></div></article>""" % (
        '../' * depth, b['id'], img_src(b, depth), b['title'], '../' * depth, b['id'], b['title'],
        b['library'], b['shelf'], money(b['price']), WA)


def row(b):
    return """<div class="row" data-s="%s" data-l="%s" data-c="%s" data-q="%s">
<img class="th" src="%s" alt="" loading="lazy">
<div><a class="ti" href="book/%s.html">%s</a><div class="me">%s · %s</div></div>
<div class="me libline">%s · %s</div><div class="pr">%s</div>
<div class="ac"><a class="btn sm ghost" href="book/%s.html#preview">معاينة</a><a class="btn sm" href="%s">اطلب</a></div></div>""" % (
        b['_sec'], slugify(b['library']), b['_cent'],
        (b['title'] + ' ' + b['author'] + ' ' + b['library'] + ' ' + b['shelf']).lower(),
        img_src(b, 0), b['id'], b['title'], b['author'], b['library'],
        b['library'], b['shelf'], money(b['price']), b['id'], WA)


# ---------------------------------------------------------------- 1) الرئيسية
def arabnum(c):
    m = {'1': 'الأول', '2': 'الثاني', '3': 'الثالث', '4': 'الرابع', '5': 'الخامس', '6': 'السادس',
         '7': 'السابع', '8': 'الثامن', '9': 'التاسع', '10': 'العاشر', '11': 'الحادي عشر',
         '12': 'الثاني عشر', '13': 'الثالث عشر', '14': 'الرابع عشر', '15': 'الخامس عشر'}
    return m.get(c, c)

secs_html = ''.join('<a class="cat" href="section/%s.html"><b>%s</b><span><i>%d</i> نسخة</span></a>'
                    % (s, SECNAME[s], len(sections.get(s, []))) for s in SECORDER)
recent = sorted(books, key=lambda b: -len(b.get('previews') or []))[:8]
libs_html = ''.join('<a class="cat" href="%s.html"><b>%s</b><span><i>%d</i> نسخة</span></a>'
                    % (LIBSLUG[k], k, len(v)) for k, v in sorted(libs.items(), key=lambda kv: -len(kv[1])))
cents_html = ''.join('<a class="cat" href="century/%s.html"><b>%s</b><span><i>%d</i> نسخة</span></a>'
                     % (c, ('بلا تاريخ' if c == '0' else 'القرن %s هـ' % arabnum(c)), len(cents[c]))
                     for c in sorted(cents, key=lambda x: (x == '0', x)))




shelf_pick = sorted(books, key=lambda b: -len(b.get('previews') or []))[:10]
shelf = ''.join('<a href="book/%s.html" title="%s"><img src="%s" alt="%s" loading="lazy"></a>'
                % (b['id'], b['title'], img_src(b, 0), b['title']) for b in shelf_pick)
home = """
<div class="hero"><div class="wrap">
<h1>%(site)s</h1>
<p class="sub">%(n)s نسخة رقمية من مخطوطات عربية محفوظة في %(nl)s مكتبات عالمية. ترخيص متحقق لكل نسخة، معاينة مجانية قبل الشراء، والتوصيل رقمي فوري عبر واتساب.</p>
<form class="sbox" action="search.html"><input name="q" placeholder="ابحث عن عنوان أو مؤلف أو مكتبة أو رقم حفظ…" aria-label="بحث"><button type="submit">بحث</button></form>
<div class="stats"><div><b>%(n)s</b><span>نسخة موثقة</span></div><div><b>%(nl)s</b><span>مكتبات عالمية</span></div><div><b>%(nsec)s</b><span>أقسام موضوعية</span></div><div><b>%(nau)s</b><span>مؤلف</span></div><div><b>%(np)s</b><span>د.م ابتداءً من</span></div></div>
<div class="chips"><a href="archive.html">تصفّح كل النسخ</a><a href="#sections">الأقسام</a><a href="libs.html">حسب المكتبة</a><a href="century.html">حسب القرن</a><a href="free.html">المعاينة المجانية</a></div>
<div class="shelf">%(shelf)s</div>
</div></div>
<section class="blk" id="sections"><div class="wrap"><div class="sh"><h2>الأقسام</h2><span class="ln"></span><span class="m" style="font-size:13px;color:#6b6357">%(n)s نسخة موزّعة على %(nsec)s قسم</span></div><div class="cats">%(secs)s</div></div></section>
<section class="blk"><div class="wrap"><div class="sh"><h2>نسخ بمعاينة كاملة</h2><span class="ln"></span><a href="archive.html">كل النسخ ←</a></div><div class="grid8">%(recent)s</div></div></section>
<section class="blk"><div class="wrap"><div class="sh"><h2>من كل مكتبة</h2><span class="ln"></span><a href="libs.html">كل المكتبات ←</a></div><div class="grid8">%(perlib)s</div></div></section>
<section class="blk"><div class="wrap"><div class="sh"><h2>حسب المكتبة</h2><span class="ln"></span><a href="libs.html">كل المكتبات ←</a></div><div class="cats">%(libs)s</div></div></section>
<section class="blk"><div class="wrap"><div class="sh"><h2>حسب القرن</h2><span class="ln"></span><a href="century.html">التفصيل ←</a></div><div class="cats">%(cents)s</div></div></section>
<section class="blk"><div class="wrap"><div class="sh"><h2>كيف تشتري</h2><span class="ln"></span></div>
<div class="cats"><div class="cat"><b>1. عاين مجاناً</b><span>اثنتا عشرة ورقة من النسخة قبل الدفع، دون تسجيل.</span></div>
<div class="cat"><b>2. اطلب على واتساب</b><span>أرسل رقم الحفظ، ونؤكد لك الترخيص والثمن.</span></div>
<div class="cat"><b>3. توصلك النسخة</b><span>ملفات الصور كاملة بجودة المكتبة، مع صفحة تعريف بالمصدر.</span></div>
<div class="cat"><b>الترخيص واضح</b><span>كل نسخة معها نص الترخيص الذي يسمح بالبيع.</span></div>
<div class="cat"><b>دون اشتراك</b><span>تدفع مرة واحدة، والملف ملكك.</span></div></div></div></section>
<section class="blk"><div class="wrap"><div class="sh"><h2>أحدث الإضافات</h2><span class="ln"></span><a href="archive.html">كل النسخ (%(n)s) ←</a></div><div class="rows">%(rows16)s</div></div></section>
<section class="blk"><div class="wrap"><div class="sh"><h2>من نحن</h2><span class="ln"></span><a href="about.html">التفصيل ←</a></div>
<p>نجمع نسخاً رقمية من مخطوطات عربية محفوظة في مكتبات عالمية، ونبيعها بترخيص يسمح بالاستعمال التجاري مع ذكر المصدر. %(n)s نسخة من %(nl)s مكتبات و%(nau)s مؤلفاً، وكل واحدة فيها رقم حفظها وترخيصها ونصها. والنسخ التي لا يسمح ترخيصها بالبيع غير موجودة هنا.</p></div></section>
""" % {'site': SITE, 'n': N, 'nl': NLIB, 'nsec': NSEC, 'nau': NAU, 'np': NPRICE,
       'secs': secs_html, 'recent': ''.join(card(b, 0) for b in recent),
       'libs': libs_html, 'cents': cents_html, 'shelf': shelf,
       'rows16': ''.join(row(x) for x in sorted(books, key=lambda b: -len(b.get('previews') or []))[:16]),
       'perlib': ''.join(card(v[0], 0) for k, v in sorted(libs.items(), key=lambda kv: -len(kv[1]))) + ''.join(card(v[1], 0) for k, v in sorted(libs.items(), key=lambda kv: -len(kv[1]))[:2])}

open(os.path.join(OUT, 'index.html'), 'w', encoding='utf-8').write(
    page('الرئيسية', home, 'الرئيسية'))

# ---------------------------------------------------------------- 2) الأرشيف
arch = """
<div class="wrap"><p class="crumb"><a href="index.html">الرئيسية</a> / كل النسخ</p>
<div class="sh"><h2>كل النسخ (%(n)s)</h2><span class="ln"></span></div>
<div class="filters">
<input type="search" id="q" placeholder="ابحث: عنوان، مؤلف، مكتبة، رقم حفظ…">
<select id="fs"><option value="">كل الأقسام</option>%(secopt)s</select>
<select id="fl"><option value="">كل المكتبات</option>%(libopt)s</select>
<select id="fc"><option value="">كل القرون</option>%(centopt)s</select>
<span class="n"><b id="cnt">%(n)s</b> نسخة</span></div>
<div class="rows" id="rows">%(rows)s</div>
<p style="padding:14px 0;color:#6b6357;font-size:13.5px">كل سطر يعرض: الغلاف، العنوان، المؤلف، المكتبة ورقم الحفظ، الثمن، وأزرار المعاينة والطلب.</p></div>
<script>
(function(){var q=document.getElementById('q'),fs=document.getElementById('fs'),fl=document.getElementById('fl'),fc=document.getElementById('fc'),rows=[].slice.call(document.querySelectorAll('.row')),cnt=document.getElementById('cnt');
function f(){var t=q.value.trim().toLowerCase(),s=fs.value,l=fl.value,c=fc.value,n=0;
rows.forEach(function(r){var ok=(!t||r.dataset.q.indexOf(t)>-1)&&(!s||r.dataset.s===s)&&(!l||r.dataset.l===l)&&(!c||r.dataset.c===c);r.style.display=ok?'':'none';if(ok)n++;});
cnt.textContent=n;}
[q,fs,fl,fc].forEach(function(e){e.addEventListener('input',f);e.addEventListener('change',f);});})();
</script>""" % {
    'n': N,
    'secopt': ''.join('<option value="%s">%s (%d)</option>' % (s, SECNAME[s], len(sections.get(s, []))) for s in SECORDER),
    'libopt': ''.join('<option value="%s">%s (%d)</option>' % (slugify(k), k, len(v)) for k, v in sorted(libs.items())),
    'centopt': ''.join('<option value="%s">%s (%d)</option>' % (c, ('بلا تاريخ' if c == '0' else 'القرن %s هـ' % arabnum(c)), len(cents[c])) for c in sorted(cents, key=lambda x: (x == '0', x))),
    'rows': ''.join(row(b) for b in books)}
open(os.path.join(OUT, 'archive.html'), 'w', encoding='utf-8').write(page('كل النسخ', arch, 'كل النسخ'))

print('ok: index, archive')

# ---------------------------------------------------------------- 3) صفحة النسخة
os.makedirs(os.path.join(OUT, 'book'), exist_ok=True)
os.makedirs(os.path.join(OUT, 'section'), exist_ok=True)
os.makedirs(os.path.join(OUT, 'lib'), exist_ok=True)
os.makedirs(os.path.join(OUT, 'author'), exist_ok=True)
os.makedirs(os.path.join(OUT, 'century'), exist_ok=True)

CENTLABEL = lambda c: ('بلا تاريخ' if c == '0' else 'القرن %s هـ' % arabnum(c))

for b in books:
    same = [x for x in libs[b['library']] if x['id'] != b['id']][:8]
    pv = b.get('previews') or []
    strip = ''.join('<img src="%s" alt="ورقة من %s" loading="lazy">' % (u, b['title']) for u in pv[1:5])
    pvgrid = ''.join('<a href="%s" target="_blank" rel="noopener"><img src="%s" alt="صورة %d" loading="lazy"></a>' % (u, u, i + 1) for i, u in enumerate(pv[:6]))
    pvcount = len(pv)
    folios = b.get('folios') or 'غير مسجّل'
    death = b.get('death') or ''
    au = AUSLUG.get(b['author'], '')
    body = """
<div class="wrap"><p class="crumb"><a href="../index.html">الرئيسية</a> / <a href="../archive.html">كل النسخ</a> / <a href="../section/%(sec)s.html">%(secname)s</a> / <a href="../lib/%(libslug)s.html">%(lib)s</a> / %(title)s</p>
<div class="bk">
<div class="plate"><img class="main" src="%(main)s" alt="%(title)s" width="560"><div class="strip">%(strip)s</div>
<p style="font-size:12.5px;color:#6b6357;margin:8px 2px 0">صور النسخة من %(lib)s، رقم الحفظ %(shelf)s.</p></div>
<div>
<p class="kick">%(topic)s · %(kind)s</p>
<h1>%(title)s</h1>
<p class="au">المؤلف: <a href="../%(auslug)s.html">%(author)s</a>%(death)s</p>
<div class="buy"><span class="p">%(price)s<small>النسخة الرقمية الكاملة</small></span>
<a class="btn" href="%(wa)s">اطلب على واتساب</a>
<a class="btn ghost" href="#preview">معاينة %(pvc)d صور مجاناً</a>
<span class="buyline">توصيل رقمي فوري · الترخيص مع الملف</span></div>
<table class="spec">
<tr><th>المكتبة المصدر</th><td><a href="../lib/%(libslug)s.html">%(lib)s</a></td></tr>
<tr><th>رقم الحفظ</th><td>%(shelf)s</td></tr>
<tr><th>عدد الأوراق</th><td>%(folios)s</td></tr>
<tr><th>تاريخ النسخ</th><td>%(copied)s</td></tr>
<tr><th>القرن</th><td>%(cent)s</td></tr>
<tr><th>الموضوع</th><td><a href="../section/%(sec)s.html">%(topic)s</a></td></tr>
<tr><th>الترخيص</th><td>%(kind)s — كيسمح بالبيع مع ذكر المصدر</td></tr>
<tr><th>التوصيل</th><td>رقمي فوري عبر واتساب</td></tr>
</table>
<p style="font-size:13.5px;color:#6b6357;margin:10px 0 0">كل نسخة موثقة بمصدرها: المكتبة، رقم الحفظ، والترخيص.</p>
</div></div>

<div class="tabs"><a class="on" href="#p1">الوصف</a><a href="#p2">المخطوط</a><a href="#p3">حالة النسخة</a><a href="#p4">الترخيص والمصدر</a></div>
<div class="panel" id="p1"><h3>الوصف</h3>
<p>«%(title)s» للمؤلف %(author)s%(death)s. نسخة مخطوطة محفوظة في %(lib)s تحت رقم الحفظ %(shelf)s، فيها %(folios)s ورقة، وتاريخ نسخها %(copied)s.</p>
<p>تندرج هذه النسخة تحت موضوع %(topic)s، وتنتمي إلى مجموعة %(lib)s التي تحفظ الأصل. الوصف هنا مبني على بيانات سجل المكتبة نفسه: العنوان، المؤلف، رقم الحفظ، عدد الأوراق، وتاريخ النسخ. لم نضف شيئاً من عندنا إلى السجل.</p>
<p>من يشتري يصله الملف الرقمي كاملاً بجودة المكتبة (%(pvc)d صورة في المعاينة)، مع صفحة تعريف بهذه البيانات كاملة، ومنها اسم المكتبة المصدر ورقم الحفظ ونص الترخيص.</p></div>
<div class="panel" id="p2"><h3>المخطوط</h3>
<p>المؤلف: %(author)s%(death)s. الموضوع: %(topic)s. المكتبة الحافظة: %(lib)s. رقم الحفظ: %(shelf)s.</p>
<p>عدد الأوراق المسجل في سجل المكتبة: %(folios)s. تاريخ النسخ: %(copied)s، أي %(cent)s.</p>
<p>هذه البيانات الرسمية للنسخة. لأي سؤال عن الورق أو الخط أو الزخرفة، اسأل على واتساب قبل الطلب، وسنجيب من صور المكتبة نفسها.</p></div>
<div class="panel" id="p3"><h3>حالة النسخة</h3>
<p>هذه نسخة رقمية من المخطوط الأصلي، وليست المخطوط نفسه. الصور تأتي من %(lib)s، وتصلك بنفس الجودة التي تعرضها المكتبة.</p>
<p>حالة الأصل (الورق، البقع، النقص) تظهر في الصور. وإن كانت ورقة ناقصة أو فيها بقع، ستراها في المعاينة قبل الدفع.</p>
<p>لا نعدّل الصور: لا نضيف ألواناً ولا نغيّر النص. ما تراه في المعاينة هو ما يصلك.</p></div>
<div class="panel" id="p4"><h3>الترخيص والمصدر</h3>
<div class="lic">%(license)s</div>
<p style="margin-top:12px">المكتبة المصدر: %(lib)s. رقم الحفظ: %(shelf)s. هذا الترخيص هو الذي يسمح ببيع النسخة الرقمية، وذكر المصدر واجب ويأتي مع كل ملف.</p>
<p>النسخ التي لا يسمح ترخيصها بالبيع غير موجودة في المكتبة، ولو كانت مخطوطات مهمة.</p></div>

<div class="strip mstrip">%(strip)s</div>
<div id="preview"><div class="sh"><h2>فهرس المعاينة (%(pvc)d صورة)</h2><span class="ln"></span><a href="../free.html">المعاينة المجانية ←</a></div>
<div class="pv">%(pvgrid)s</div>
<p style="font-size:13.5px;color:#6b6357">هذه أول %(shown)d صور من النسخة. والملف الكامل يُسلّم عبر واتساب بعد الطلب.</p></div>

<section class="blk"><div class="sh"><h2>نسخ أخرى من %(lib)s</h2><span class="ln"></span><a href="../lib/%(libslug)s.html">كل نسخ المكتبة (%(libn)d) ←</a></div>
<div class="grid8">%(same)s</div></div>
</div>""" % {
        'title': b['title'], 'author': b['author'], 'death': (' · ' + death) if death else '', 'lib': b['library'],
        'libslug': libslug[b['library']], 'libn': len(libs[b['library']]), 'shelf': b['shelf'], 'folios': folios,
        'copied': b['copied'], 'cent': CENTLABEL(b['_cent']), 'topic': b['topic'], 'sec': b['_sec'],
        'secname': SECNAME[b['_sec']], 'kind': b['kind'], 'license': b['license'], 'price': money(b['price']),
        'wa': WA, 'main': img_src(b, 1), 'strip': strip, 'pvgrid': pvgrid, 'pvc': pvcount,
        'shown': min(6, pvcount), 'auslug': au, 'same': ''.join(card(x, 1) for x in same)}
    open(os.path.join(OUT, 'book', b['id'] + '.html'), 'w', encoding='utf-8').write(
        page(b['title'], body, '', 1))

# ---------------------------------------------------------------- 4) الأقسام والمكتبات والقرون
for s in SECORDER:
    lst = sections.get(s, [])
    body = """<div class="wrap"><p class="crumb"><a href="../index.html">الرئيسية</a> / <a href="../archive.html">كل النسخ</a> / %(name)s</p>
<div class="sh"><h2>%(name)s — %(n)d نسخة</h2><span class="ln"></span><a href="../archive.html">كل النسخ ←</a></div>
<p style="color:#6b6357;font-size:14.5px;margin:0 0 14px">يجمع هذا القسم النسخ التي موضوعها المسجل في سجل المكتبة واحد من: %(topics)s.</p>
<div class="rows">%(rows)s</div></div>""" % {
        'name': SECNAME[s], 'n': len(lst), 'rows': ''.join(row(x) for x in lst),
        'topics': '، '.join(t for t in TOPIC2SEC if TOPIC2SEC[t] == s)}
    open(os.path.join(OUT, 'section', s + '.html'), 'w', encoding='utf-8').write(page(SECNAME[s], body, 'الأقسام'))

for k, lst in libs.items():
    body = """<div class="wrap"><p class="crumb"><a href="../index.html">الرئيسية</a> / <a href="../libs.html">المكتبات</a> / %(name)s</p>
<div class="sh"><h2>%(name)s — %(n)d نسخة</h2><span class="ln"></span><a href="../archive.html">كل النسخ ←</a></div>
<p style="color:#6b6357;font-size:14.5px;margin:0 0 14px">%(n)d نسخة من %(name)s، كل واحدة برقم حفظها وترخيصها. الأقسام: %(secs)s.</p>
<div class="rows">%(rows)s</div></div>""" % {
        'name': k, 'n': len(lst), 'rows': ''.join(row(x) for x in lst),
        'secs': '، '.join('%s (%d)' % (SECNAME[s], sum(1 for x in lst if x['_sec'] == s)) for s in SECORDER if any(x['_sec'] == s for x in lst))}
    open(os.path.join(OUT, 'lib', libslug[k] + '.html'), 'w', encoding='utf-8').write(page(k, body, 'المكتبات'))

libs_page = """<div class="wrap"><p class="crumb"><a href="index.html">الرئيسية</a> / المكتبات</p>
<div class="sh"><h2>حسب المكتبة (%(nl)d)</h2><span class="ln"></span></div>
<div class="cats">%(cards)s</div>
<div class="sh" style="margin-top:26px"><h2>كل النسخ</h2><span class="ln"></span></div>
<div class="rows">%(rows)s</div></div>""" % {
    'nl': NLIB, 'cards': libs_html, 'rows': ''.join(row(b) for b in books)}
open(os.path.join(OUT, 'libs.html'), 'w', encoding='utf-8').write(page('المكتبات', libs_page, 'المكتبات'))

for c in cents:
    lst = cents[c]
    body = """<div class="wrap"><p class="crumb"><a href="../index.html">الرئيسية</a> / <a href="../century.html">حسب القرن</a> / %(lbl)s</p>
<div class="sh"><h2>%(lbl)s — %(n)d نسخة</h2><span class="ln"></span></div>
<p style="color:#6b6357;font-size:14.5px;margin:0 0 14px">القرن محسوب من تاريخ النسخ المسجل في سجل المكتبة. النسخ التي تاريخها غير واضح أو محل تشكيك نضعها في «بلا تاريخ»، ولا نخمّنها.</p>
<div class="rows">%(rows)s</div></div>""" % {'lbl': CENTLABEL(c), 'n': len(lst), 'rows': ''.join(row(x) for x in lst)}
    open(os.path.join(OUT, 'century', c + '.html'), 'w', encoding='utf-8').write(page(CENTLABEL(c), body, 'حسب القرن'))

cent_page = """<div class="wrap"><p class="crumb"><a href="index.html">الرئيسية</a> / حسب القرن</p>
<div class="sh"><h2>حسب القرن</h2><span class="ln"></span></div>
<p style="color:#6b6357;font-size:14.5px;margin:0 0 14px">القرن يُحسب من تاريخ النسخ المسجل في سجل المكتبة. %(nd)s نسخة تاريخها غير موثوق نضعها في «بلا تاريخ»، ولا نخمّنها.</p>
<div class="cats">%(cards)s</div></div>""" % {
    'cards': cents_html, 'nd': len(cents.get('0', []))}
open(os.path.join(OUT, 'century.html'), 'w', encoding='utf-8').write(page('حسب القرن', cent_page, 'حسب القرن'))

# ---------------------------------------------------------------- 5) المؤلفون
for k, lst in authors.items():
    body = """<div class="wrap"><p class="crumb"><a href="../index.html">الرئيسية</a> / <a href="../authors.html">المؤلفون</a> / %(name)s</p>
<div class="sh"><h2>%(name)s</h2><span class="ln"></span></div>
<p style="color:#6b6357;font-size:14.5px;margin:0 0 12px">عدد النسخ في المكتبة: <b>%(n)d</b>%(death)s</p>
<div class="panel" style="border-radius:10px;border:1px solid #e2d9c8"><h3>تعريف بالمؤلف</h3>
<p>%(name)s — %(death2)s. لدينا <b>%(n)d</b> نسخة من مؤلفاته: %(titles)s.</p>
<p>البيانات مأخوذة من سجلات المكتبات التي تحفظ النسخ: تاريخ الوفاة يُكتب كما هو مسجل، ولا نضيف ترجمة من عندنا.</p></div>
<div class="sh"><h2>نسخ المؤلف</h2><span class="ln"></span></div>
<div class="grid8">%(cards)s</div></div>""" % {
        'name': k, 'n': len(lst), 'death': (' · ' + lst[0]['death']) if lst[0].get('death') else '',
        'death2': lst[0].get('death') or 'تاريخ الوفاة غير مسجّل', 'titles': '، '.join(x['title'] for x in lst),
        'cards': ''.join(card(x, 1) for x in lst)}
    open(os.path.join(OUT, 'author', auslug[k] + '.html'), 'w', encoding='utf-8').write(page(k, body, 'المؤلفون'))

au_rows = ''.join('<div class="row" style="grid-template-columns:1fr 120px 110px"><div><a class="ti" href="%s.html">%s</a><div class="me">%s</div></div><div class="me">%d نسخة</div><div class="ac"><a class="btn sm ghost" href="%s.html">النسخ</a></div></div>'
                  % (AUSLUG[k], k, lst[0].get('death') or 'بلا تاريخ', len(lst), AUSLUG[k])
                  for k, lst in sorted(authors.items(), key=lambda kv: kv[0]))
au_page = """<div class="wrap"><p class="crumb"><a href="index.html">الرئيسية</a> / المؤلفون</p>
<div class="sh"><h2>المؤلفون (%(nau)d)</h2><span class="ln"></span></div>
<div class="filters"><input type="search" id="aq" placeholder="ابحث عن مؤلف…"><span class="n"><b id="ac">%(nau)d</b> مؤلف</span></div>
<div class="rows" id="arows">%(rows)s</div></div>
<script>(function(){var q=document.getElementById('aq'),rs=[].slice.call(document.querySelectorAll('#arows .row')),c=document.getElementById('ac');q.addEventListener('input',function(){var t=q.value.trim().toLowerCase(),n=0;rs.forEach(function(r){var ok=r.textContent.toLowerCase().indexOf(t)>-1;r.style.display=ok?'':'none';if(ok)n++;});c.textContent=n;});})();</script>""" % {
    'nau': NAU, 'rows': au_rows}
open(os.path.join(OUT, 'authors.html'), 'w', encoding='utf-8').write(page('المؤلفون', au_page, 'المؤلفون'))

print('ok: books, sections, libs, centuries, authors')

# ---------------------------------------------------------------- 6) البحث (بلا باك-إند)
idx = [{'t': b['title'], 'a': b['author'], 'l': b['library'], 's': b['shelf'], 'c': CENTLABEL(b['_cent']),
        'p': b['price'], 'u': 'book/%s.html' % b['id'], 'k': SECNAME[b['_sec']]} for b in books]
open(os.path.join(OUT, 'search-index.js'), 'w', encoding='utf-8').write(
    'window.ZKIDX=' + json.dumps(idx, ensure_ascii=False) + ';')

search_body = """<div class="wrap"><p class="crumb"><a href="index.html">الرئيسية</a> / البحث</p>
<div class="sh"><h2>البحث في المكتبة</h2><span class="ln"></span><span style="font-size:13px;color:#6b6357">%(n)s نسخة مفهرسة</span></div>
<div class="filters" style="position:static"><input type="search" id="q" placeholder="عنوان، مؤلف، مكتبة، رقم حفظ، موضوع…" style="min-width:320px"><span class="n"><b id="cnt">%(n)s</b> نتيجة</span></div>
<div class="sres" id="res"></div></div>
<script src="search-index.js"></script>
<script>
(function(){var D=window.ZKIDX||[],q=document.getElementById('q'),res=document.getElementById('res'),cnt=document.getElementById('cnt');
function esc(s){return s.replace(/[&<>]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;'}[c];});}
function run(){var t=q.value.trim().toLowerCase();
var hits=D.filter(function(x){return !t||(x.t+' '+x.a+' '+x.l+' '+x.s+' '+x.k+' '+x.c).toLowerCase().indexOf(t)>-1;});
hits.sort(function(a,b){var A=a.t.toLowerCase().indexOf(t),B=b.t.toLowerCase().indexOf(t);return (A<0?9:A)-(B<0?9:B);});
cnt.textContent=hits.length;
res.innerHTML=hits.slice(0,150).map(function(x){return '<a href="'+x.u+'"><b>'+esc(x.t)+'</b><span>'+esc(x.a)+' · '+esc(x.l)+' · '+esc(x.s)+' · '+esc(x.c)+'</span><i>'+x.p+' د.م</i></a>';}).join('')||'<p style="padding:16px 4px;color:#6b6357">لا توجد نتيجة. جرّب كلمة أخرى.</p>';}
q.addEventListener('input',run);
var m=location.search.match(/[?&]q=([^&]*)/);if(m){q.value=decodeURIComponent(m[1].replace(/\\+/g,' '));}
run();})();
</script>""" % {'n': N}
open(os.path.join(OUT, 'search.html'), 'w', encoding='utf-8').write(page('البحث', search_body, 'البحث'))

# ---------------------------------------------------------------- 7) المعاينة المجانية
feat = [b for b in sorted(books, key=lambda b: -len(b.get('previews') or [])) if b['_free']][:12]
free_blocks = ''.join("""<div class="panel" style="border-radius:10px;border:1px solid #e2d9c8;margin:0 0 16px">
<div class="sh" style="border-bottom:1px solid #e2d9c8"><h2 style="font-size:20px"><a href="book/%s.html">%s</a></h2><span class="ln"></span>
<a class="btn sm" href="%s">اطلب — %s</a></div>
<p style="font-size:13.5px;color:#6b6357;margin:0 0 8px">%s · %s · %s · %d صورة فالمعاينة</p>
<div class="pv">%s</div></div>""" % (b['id'], b['title'], WA, money(b['price']), b['author'], b['library'], b['shelf'],
                                    len(b['previews']), ''.join('<a href="%s" target="_blank" rel="noopener"><img src="%s" alt="ورقة" loading="lazy"></a>' % (u, u) for u in b['previews'][:6]))
                       for b in feat)
free_body = """<div class="wrap"><p class="crumb"><a href="index.html">الرئيسية</a> / المعاينة المجانية</p>
<div class="sh"><h2>المعاينة المجانية</h2><span class="ln"></span></div>
<p style="max-width:760px;color:#4a443a">قبل الدفع، شاهد بعينك. هنا %(nf)d نسخة كاملة المعاينة، كل واحدة فيها 6 صور من أوراقها كما تعرضها المكتبة الحافظة. المعاينة مجانية ودون تسجيل، والملف الكامل يُسلّم عبر واتساب بعد الطلب.</p>
<div id="license" class="panel" style="border-radius:10px;border:1px solid #e2d9c8"><h3>الترخيص والمصدر</h3>
<p>كل نسخة عندنا ترخيصها مكتوب في صفحتها. نبيع فقط النسخ التي يسمح ترخيصها بالاستعمال التجاري (ملكية عامة، PDM، CC BY 4.0)، ومع كل ملف يأتي ذكر المكتبة المصدر ورقم الحفظ.</p>
<p>النسخ اللي ترخيصها ما كيسمحش بالبيع ما كايناش فالمكتبة، ولو كانت مخطوطات مهمة.</p></div>
%(blocks)s</div>""" % {'nf': len(feat), 'blocks': free_blocks}
open(os.path.join(OUT, 'free.html'), 'w', encoding='utf-8').write(page('المعاينة المجانية', free_body, 'المعاينة المجانية'))

# ---------------------------------------------------------------- 8) من نحن
about_body = """<div class="wrap"><p class="crumb"><a href="index.html">الرئيسية</a> / من نحن</p>
<div class="sh"><h2>من نحن</h2><span class="ln"></span></div>
<div class="panel" style="border-radius:10px;border:1px solid #e2d9c8">
<p>%(site)s يجمع نسخاً رقمية من مخطوطات عربية محفوظة في مكتبات عالمية، ويبيعها بترخيص يسمح بالاستعمال التجاري مع ذكر المصدر. كل نسخة في المكتبة معها: رقم حفظها، المكتبة التي تحفظ الأصل، عدد الأوراق، تاريخ النسخ، ونص ترخيصها.</p>
<p>الأرقام: <b>%(n)s</b> نسخة · <b>%(nl)s</b> مكتبات · <b>%(nsec)s</b> أقسام موضوعية · <b>%(nau)s</b> مؤلف. الثمن كيبدا من <b>%(np)s</b> د.م للنسخة الرقمية كاملة.</p>
<p>الطلب يتم على واتساب: ترسل رقم الحفظ، ونؤكد لك الترخيص والثمن، ثم تصلك الملفات وصفحة التعريف بالمصدر. التوصيل رقمي فوري.</p>
<p>ما كنصلحو فالصور: ما كنزيدو ألوان وما كنبدلو النص. اللي كتشوف فالمعاينة هو اللي كيوصلك.</p>
<p>للتواصل: <a href="%(wa)s">واتساب</a> فقط.</p></div>
<div class="sh" style="margin-top:22px"><h2>الأقسام</h2><span class="ln"></span></div>
<div class="cats">%(secs)s</div>
<div class="sh" style="margin-top:22px"><h2>المكتبات</h2><span class="ln"></span></div>
<div class="cats">%(libs)s</div></div>""" % {'site': SITE, 'n': N, 'nl': NLIB, 'nsec': NSEC, 'nau': NAU, 'np': NPRICE,
                                            'wa': WA, 'secs': secs_html, 'libs': libs_html}
open(os.path.join(OUT, 'about.html'), 'w', encoding='utf-8').write(page('من نحن', about_body, 'من نحن'))

CSS3 = '''
.buy{width:max-content;max-width:100%}
table.spec td a{color:var(--ink);text-decoration:none}
table.spec td a:hover{color:var(--brown)}
@media(max-width:620px){
 .brand{font-size:18px;line-height:1.25}
 .brand small{font-size:10.5px}
 .mnav summary{padding:7px 2px;font-size:15px}
 .trust{font-size:11.5px}
 .trust ul{padding:4px 0;gap:14px}
 .plate img.main{max-height:240px;width:auto;margin:0 auto;object-fit:contain}
 .buy{padding:10px 12px}
}
'''
CSS4 = '''
@media(max-width:620px){
 header.top .bar{padding:7px 0;position:relative;align-items:center}
 header.top .brand{font-size:17px;line-height:1.2}
 header.top .brand small{display:none}
 header.top .mnav{order:3;margin-inline-start:auto;border:0}
 header.top .mnav summary{padding:5px 10px;font-size:14px;border:1px solid var(--line);border-radius:7px;background:#fff;color:var(--brown)}
 header.top .mnav[open] .mlinks{position:absolute;inset-inline-start:0;top:100%;width:100%;background:#fff;border:1px solid var(--line);border-radius:10px;padding:4px 12px;z-index:40;box-shadow:0 8px 22px rgba(0,0,0,.10)}
 .trust ul{padding:3px 0;font-size:11px;gap:12px}
 .plate img.main{max-height:240px !important;width:auto !important;margin:0 auto}
 .buy{width:auto;max-width:100%;padding:9px 11px;gap:8px;flex-direction:column;align-items:stretch;flex-wrap:nowrap}
 .buy .p{font-size:24px;text-align:center}
 .buy .btn{font-size:15px;padding:10px 14px;width:100%}
 .buyline{margin:0;text-align:center}
 body{overflow-x:hidden}
}
'''
CSS2 = '''
.buyline{font-size:12.5px;color:#6b6357;margin-inline-start:auto}
.mnav{display:none}.mstrip{display:none}
.libline{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
@media(max-width:620px){
 nav.main{display:none}
 .mnav{display:block !important;border-top:1px solid var(--line)}
 .mnav summary{list-style:none;cursor:pointer;padding:11px 2px;font-size:16px;color:var(--brown);font-weight:700}
 .mnav summary::-webkit-details-marker{display:none}
 .mlinks{display:flex;flex-direction:column;border-top:1px solid var(--line)}
 .mlinks a{padding:10px 4px;border-bottom:1px solid var(--line);font-size:15px;color:var(--ink)}
 .trust ul{flex-wrap:nowrap;overflow-x:auto;white-space:nowrap;gap:18px;padding:6px 0}
 .plate .strip{display:none}
 .mstrip{display:grid;margin:0 0 14px}
}
'''
# ---------------------------------------------------------------- 9) CSS
open(os.path.join(OUT, 'style.css'), 'w', encoding='utf-8').write(CSS + CSS2 + CSS3 + CSS4)
assert CSS.count('{') == CSS.count('}'), 'CSS braces unbalanced'

print('done: %d book pages, %d sections, %d libs, %d authors, %d centuries, %d search rows' % (
    N, NSEC, NLIB, NAU, len(cents), len(idx)))
