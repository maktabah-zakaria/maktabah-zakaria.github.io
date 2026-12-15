# -*- coding: utf-8 -*-
"""كيولد صفحات SEO (pages/*.html) من /tmp/seo.json + data/catalogue.json.
الأرقام كلها من الكاتالوج، ماشي من النص.
التشغيل: python3 build-seo.py
"""
import json, pathlib, re, html, os

ROOT = pathlib.Path('.')
SITE = 'https://maktabah-zakaria-github-io.gziko893.workers.dev'
WA = '212713147521'
cat = {b['id']: b for b in json.load(open('data/catalogue.json', encoding='utf-8'))['books']}
spec = json.load(open('/tmp/seo.json', encoding='utf-8'))

src = open('archive.html', encoding='utf-8').read()
head_tpl = src.split('<main class="page">')[0]
tail = src.split('</main>')[1]
# نسب المسار من pages/
head_tpl = head_tpl.replace('href="./', 'href="../').replace('src="./', 'src="../')
head_tpl = re.sub(r'<nav class="mainnav".*?</nav>', lambda m: m.group(0).replace('href="../', 'href="../'), head_tpl, flags=re.S)
# تصحيح روابط index.html#... (بقاو ../index.html) — صحيح
tail = tail.replace('src="./', 'src="../')

def esc(t):
    return html.escape(str(t or ''), quote=True)

def money(v):
    return ('%s د.م' % v) if v else '—'

def card(b):
    img = b.get('image') or ''
    return ('<a class="seo-card" href="../kitab/%s.html">'
            '%s<span class="seo-card__body"><span class="seo-card__title">%s</span>'
            '<span class="seo-card__meta">%s · %s</span>'
            '<span class="seo-card__price">%s</span></span></a>') % (
        b['id'],
        ('<img class="seo-card__img" src="%s" alt="" loading="lazy" width="104" height="139" />' % esc(img)) if img else '<span class="seo-card__img seo-card__img--empty"></span>',
        esc(b['title']), esc(b['library']), esc(b['shelf']), money(b['price']))

os.makedirs('pages', exist_ok=True)
made = []
for p in spec:
    books = [cat[i] for i in p['ids'] if i in cat]
    missing = [i for i in p['ids'] if i not in cat]
    if missing:
        print('MISSING ids in', p['slug'], missing)
    head = head_tpl
    head = re.sub(r'<title>.*?</title>', '<title>%s | مكتبة زكرياء</title>' % esc(p['title']), head, flags=re.S)
    head = re.sub(r'<meta name="description" content="[^"]*"', '<meta name="description" content="%s"' % esc(p['meta']), head)
    head = re.sub(r'<link rel="canonical" href="[^"]*"', '<link rel="canonical" href="%s/pages/%s.html"' % (SITE, p['slug']), head)
    head = re.sub(r'<meta property="og:title" content="[^"]*"', '<meta property="og:title" content="%s"' % esc(p['title']), head)
    head = re.sub(r'<meta property="og:description" content="[^"]*"', '<meta property="og:description" content="%s"' % esc(p['meta']), head)
    head = re.sub(r'<meta property="og:url" content="[^"]*"', '<meta property="og:url" content="%s/pages/%s.html"' % (SITE, p['slug']), head)
    head = head.replace(' aria-current="page"', '')
    head = re.sub(r'<script type="application/ld\+json">.*?</script>', '', head, flags=re.S)

    body = ['<main class="page">',
            '<nav class="crumb" aria-label="المسار"><a class="crumb__link" href="../index.html">الرئيسية</a>'
            '<span class="crumb__sep">›</span><a class="crumb__link" href="../archive.html">فهرس النسخ</a>'
            '<span class="crumb__sep">›</span><span class="crumb__here">%s</span></nav>' % esc(p['h1']),
            '<h1 class="detail__title">%s</h1>' % esc(p['h1'])]
    if p['sections']:
        body.append('<p class="page__lead">%s</p>' % esc(p['sections'][0]['p']))
    for s in p['sections'][1:]:
        body.append('<section class="block"><h2 class="block__title">%s</h2><p>%s</p></section>' % (esc(s['h']), esc(s['p'])))
    if books:
        body.append('<section class="block"><h2 class="block__title">النسخ في هاد الصفحة</h2><div class="seo-grid">%s</div></section>'
                    % ''.join(card(b) for b in books))
    if p['faqs']:
        body.append('<section class="block"><h2 class="block__title">أسئلة شائعة</h2>')
        for f in p['faqs']:
            body.append('<details class="faq__item"><summary class="faq__q">%s</summary><p class="faq__a">%s</p></details>' % (esc(f['q']), esc(f['a'])))
        body.append('</section>')
    body.append('<section class="block"><div class="actions">'
                '<a class="button button--primary" href="https://wa.me/%s?text=%s" target="_blank" rel="noopener">طلب على واتساب</a>'
                '<a class="button button--ghost" href="../archive.html">فهرس النسخ كامل</a></div></section>' % (WA, esc('سلام، بغيت نسخة مخطوطة')))
    body.append('</main>')

    ld = {'@context': 'https://schema.org', '@graph': [
        {'@type': 'CollectionPage', 'name': p['h1'], 'url': '%s/pages/%s.html' % (SITE, p['slug']), 'inLanguage': 'ar'},
        {'@type': 'FAQPage', 'mainEntity': [{'@type': 'Question', 'name': f['q'],
          'acceptedAnswer': {'@type': 'Answer', 'text': f['a']}} for f in p['faqs']]}]}
    html_out = head + '\n'.join(body) + tail
    html_out = html_out.replace('</head>', '<script type="application/ld+json">%s</script>\n</head>' % json.dumps(ld, ensure_ascii=False))
    open('pages/%s.html' % p['slug'], 'w', encoding='utf-8').write(html_out)
    made.append((p['slug'], p['title'], len(books)))

# sitemap
sm = open('sitemap.xml', encoding='utf-8').read()
entries = ''
for slug, title, n in made:
    loc = '%s/pages/%s.html' % (SITE, slug)
    if loc not in sm:
        entries += '  <url><loc>%s</loc><lastmod>2026-12-14</lastmod></url>\n' % loc
if entries:
    sm = sm.replace('</urlset>', entries + '</urlset>')
    open('sitemap.xml', 'w', encoding='utf-8').write(sm)

# بلوك فالـarchive
block = ['<section class="block" id="seo-questions"><h2 class="block__title">صفحات كتجاوب على أسئلة</h2><ul class="seo-links">']
for slug, title, n in made:
    block.append('<li><a href="./pages/%s.html">%s</a></li>' % (slug, esc(title)))
block.append('</ul></section>')
arc = open('archive.html', encoding='utf-8').read()
arc = re.sub(r'<section class="block" id="seo-questions">.*?</section>', '', arc, flags=re.S)
arc = arc.replace('</main>', '\n'.join(block) + '\n</main>', 1)
open('archive.html', 'w', encoding='utf-8').write(arc)
print('pages built', len(made), '| sitemap locs', open('sitemap.xml', encoding='utf-8').read().count('<loc>'))
