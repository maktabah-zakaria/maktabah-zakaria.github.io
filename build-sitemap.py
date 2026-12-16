# -*- coding: utf-8 -*-
"""يولّد sitemap.xml من الكاتالوغ (app.js) + الصفحات الثابتة.
التشغيل: python3 build-sitemap.py   (بعد gen_pages.py)
"""
import re, pathlib, datetime

ROOT = pathlib.Path(__file__).parent
SITE = 'https://maktabah-zakaria-github-io.gziko893.workers.dev'
TODAY = datetime.date.today().isoformat()

src = (ROOT / 'app.js').read_text(encoding='utf-8')
a = src.index('const BOOKS = [')
b = src.index('\n];', a)
blocks = re.findall(r'\n    id: "([^"]+)"', src[a:b])

STATIC = [('/', '1.0', 'weekly'), ('/about.html', '0.6', 'monthly'),
          ('/contact.html', '0.6', 'monthly'), ('/faq.html', '0.6', 'monthly'),
          ('/terms.html', '0.5', 'monthly'), ('/archive.html', '0.8', 'weekly'), ('/index.html#shop', '0.9', 'weekly')]

rows = []
for path, prio, freq in STATIC:
    rows.append('  <url><loc>%s%s</loc><lastmod>%s</lastmod><changefreq>%s</changefreq><priority>%s</priority></url>'
                % (SITE, path, TODAY, freq, prio))
for bid in blocks:
    rows.append('  <url><loc>%s/kitab/%s.html</loc><lastmod>%s</lastmod><changefreq>monthly</changefreq><priority>0.8</priority></url>'
                % (SITE, bid, TODAY))

for f in sorted((ROOT / 'maqalat').glob('*.html')):
    if f.name == 'index.html':
        continue
    rows.append('  <url><loc>%s/maqalat/%s</loc><lastmod>%s</lastmod><changefreq>monthly</changefreq><priority>0.7</priority></url>'
                % (SITE, f.name, TODAY))

for f in sorted((ROOT / 'masadir').glob('*.html')):
    if f.name == 'index.html':
        continue
    rows.append('  <url><loc>%s/masadir/%s</loc><lastmod>%s</lastmod><changefreq>monthly</changefreq><priority>0.6</priority></url>'
                % (SITE, f.name, TODAY))

xml = ('<?xml version="1.0" encoding="UTF-8"?>\n'
       '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
       + '\n'.join(rows) + '\n</urlset>\n')
(ROOT / 'sitemap.xml').write_text(xml, encoding='utf-8')
print('sitemap locs:', len(rows), '| كتب:', len(blocks))
