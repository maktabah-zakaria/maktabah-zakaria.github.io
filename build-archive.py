# -*- coding: utf-8 -*-
"""يولّد صفحة الأرشيف (archive.html) من الكاتالوغ.
كل الأرقام والمجموعات كتتحسب من BOOKS فـapp.js، ماشي مكتوبة بيد.
التشغيل: python3 build-archive.py   (من بعد gen_pages.py)
"""
import json, pathlib, re, subprocess, html, collections

ROOT = pathlib.Path(__file__).parent
SITE = 'https://maktabah-zakaria-github-io.gziko893.workers.dev'
STORE = 'مكتبة زكرياء'
WA = '212713147521'

# --- قراءة الكاتالوغ من app.js -------------------------------------
node = r'''
const fs = require('fs');
const src = fs.readFileSync(process.argv[2], 'utf8');
const a = src.indexOf('const BOOKS = [');
const b = src.indexOf('\n];', a);
const BOOKS = eval(src.slice(a + 'const BOOKS = '.length, b + 3));
const tm = src.match(/const TOPIC_MAP = (\{[\s\S]*?\});/);
const th = src.match(/const THUMBS = (\{[\s\S]*?\});/);
const T = tm ? eval('(' + tm[1] + ')') : {};
const H = th ? eval('(' + th[1] + ')') : {};
console.log(JSON.stringify(BOOKS.map(function (x) {
  return Object.assign({}, x, { topic: T[x.id] || 'غير مصنف', thumb: H[x.id] || '' });
})));
'''
pathlib.Path('/tmp/dump_archive.js').write_text(node, encoding='utf-8')
books = json.loads(subprocess.run(['node', '/tmp/dump_archive.js', str(ROOT / 'app.js')],
                                  capture_output=True, text=True, check=True).stdout)


def esc(t):
    return html.escape(str(t or ''), quote=True)


by_lib = collections.defaultdict(list)
by_topic = collections.defaultdict(list)
for b in books:
    by_lib[b.get('libName') or 'غير محدد'].append(b)
    by_topic[b.get('topic') or 'غير مصنف'].append(b)


def item(b):
    return ('<li><a href="./kitab/%s.html">%s</a> <span>%s%s</span></li>' % (
        b['id'], esc(b['title']), esc(b['authorName']),
        (' · ' + esc(b['shelf'])) if b.get('shelf') else ''))


def block(title, groups):
    out = ['<section class="zone zone--work">', '<h2 class="zone__label">%s</h2>' % esc(title)]
    for name, items in sorted(groups.items(), key=lambda kv: (-len(kv[1]), kv[0])):
        out.append('<h3 class="archive__sub">%s <span class="archive__count">%d نسخة</span></h3>'
                   % (esc(name), len(items)))
        out.append('<ul class="work-list">%s</ul>' % ''.join(item(b) for b in items))
    out.append('</section>')
    return '\n'.join(out)


libs_n = len(by_lib)
total = len(books)
sale = sum(1 for b in books if b.get('sale'))
free = total - sale

title = 'فهرس النسخ: %d مخطوطاً من %d مكتبات | %s' % (total, libs_n, STORE)
_split = ('%d نسخة للبيع و%d مجانية.' % (sale, free)) if free else 'كلها للبيع.'
desc = ('فهرس كامل لـ%d نسخة رقمية من المخطوطات، مرتبة حسب المكتبة وحسب الموضوع. '
        '%s لكل نسخة رقم حفظها وترخيصها.' % (total, _split))

jsonld = {'@context': 'https://schema.org', '@graph': [
    {'@type': 'CollectionPage', 'name': 'فهرس النسخ', 'url': SITE + '/archive.html',
     'description': desc, 'inLanguage': 'ar',
     'isPartOf': {'@type': 'WebSite', 'name': STORE, 'url': SITE + '/'}},
    {'@type': 'BreadcrumbList', 'itemListElement': [
        {'@type': 'ListItem', 'position': 1, 'name': 'الرئيسية', 'item': SITE + '/'},
        {'@type': 'ListItem', 'position': 2, 'name': 'فهرس النسخ', 'item': SITE + '/archive.html'}]},
    {'@type': 'Organization', 'name': STORE, 'url': SITE + '/'},
]}

NAV = '''      <nav class="mainnav" aria-label="التنقل">
        <a href="./index.html" class="mainnav__link">الرئيسية</a>
        <a href="./index.html#shop" class="mainnav__link">المتجر</a>
        <a href="./archive.html" class="mainnav__link">فهرس النسخ</a>
        <a href="./about.html" class="mainnav__link">من نحن</a>
        <a href="./contact.html" class="mainnav__link">اتصل بنا</a>
      </nav>'''

page = '''<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
  <title>%(title)s</title>
  <meta name="description" content="%(desc)s" />
  <meta name="robots" content="index,follow" />
  <link rel="canonical" href="%(site)s/archive.html" />
  <link rel="alternate" hreflang="ar" href="%(site)s/archive.html" />
  <meta name="theme-color" content="#f3eada" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="%(store)s" />
  <meta property="og:locale" content="ar_MA" />
  <meta property="og:title" content="%(title)s" />
  <meta property="og:description" content="%(desc)s" />
  <meta property="og:url" content="%(site)s/archive.html" />
  <meta property="og:image" content="%(site)s/card.png" />
  <meta property="og:image:type" content="image/png" />
  <meta property="og:image:width" content="1024" />
  <meta property="og:image:height" content="1024" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="%(title)s" />
  <meta name="twitter:description" content="%(desc)s" />
  <meta name="twitter:image" content="%(site)s/card.png" />
  <link rel="manifest" href="./manifest.webmanifest" />
  <link rel="icon" type="image/png" sizes="192x192" href="./icons/icon-192.png" />
  <link rel="apple-touch-icon" href="./icons/apple-touch-icon.png" />
  <link rel="stylesheet" href="./style.css?v=%(cssv)s" />
  <script type="application/ld+json">%(jsonld)s</script>
</head>
<body>
  <div class="shell">
    <header class="topbar">
      <div class="topbar__row">
        <a class="brand" href="./index.html">
          <span class="brand__name">%(store)s</span>
          <span class="brand__tag">نسخ رقمية من المخطوطات</span>
        </a>
      </div>
%(nav)s
    </header>

    <main class="page">
      <nav class="crumb" aria-label="المسار">
        <a class="crumb__link" href="./index.html">الرئيسية</a>
        <span class="crumb__sep">›</span>
        <span class="crumb__here">فهرس النسخ</span>
      </nav>

      <h1 class="detail__title">فهرس النسخ</h1>
      <p class="page__lead">%(total)d نسخة رقمية من %(libs)d مكتبات. %(lead_split)s
      مرتبة هنا حسب المكتبة وحسب الموضوع. كل نسخة عندها صفحتها برقم حفظها وترخيصها.</p>

%(by_library)s

%(by_topic)s

      <p class="page__note"><a href="./index.html#shop">تصفّح المتجر</a> · <a href="./index.html">الصفحة الرئيسية</a></p>
    </main>

    <footer class="footer">
      <nav class="footer__nav" aria-label="روابط">
        <a href="./index.html">الرئيسية</a>
        <a href="./index.html#shop">المتجر</a>
        <a href="./archive.html">فهرس النسخ</a>
        <a href="./about.html">من نحن</a>
        <a href="./contact.html">اتصل بنا</a>
        <a href="./faq.html">الأسئلة الشائعة</a>
        <a href="./terms.html">الشروط والخصوصية</a>
      </nav>
      <span>نسخ المخطوطات تُحمَّل من المكتبات المذكورة عند كل نسخة.</span>
      <span>%(store)s، المغرب.</span>
    </footer>
  </div>
</body>
</html>
''' % {
    'title': esc(title), 'desc': esc(desc), 'site': SITE, 'store': STORE,
    'cssv': __import__('hashlib').md5((ROOT / 'style.css').read_bytes()).hexdigest()[:7],
    'jsonld': json.dumps(jsonld, ensure_ascii=False),
    'nav': NAV,
    'total': total, 'libs': libs_n, 'sale': sale, 'free': free,
    'lead_split': ('%d للبيع و%d مجانية.' % (sale, free)) if free else 'كلها للبيع.',
    'by_library': block('حسب المكتبة', by_lib),
    'by_topic': block('حسب الموضوع', by_topic),
}

(ROOT / 'archive.html').write_text(page, encoding='utf-8')
print('archive.html:', total, 'نسخة ·', libs_n, 'مكتبات ·', len(by_topic), 'موضوع')
