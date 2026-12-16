# -*- coding: utf-8 -*-
"""إصلاح السيو: الدومين، روابط المقالات المكسورة، الربط الداخلي، والبيانات المنظمة.

يعمل مرة واحدة ويكون آمن إلا تدار من جديد (كل ما كيزيده محصور بين علامات).

التشغيل:  python3 seo-fix.py
"""
import json
import pathlib
import re
import subprocess
from collections import defaultdict

ROOT = pathlib.Path(__file__).resolve().parent
NEW = 'https://maktabah-zakaria.github.io'
OLD = 'https://maktabah-zakaria-github-io.gziko893.workers.dev'

# ---------- 1. الكاتالوغ ----------
src = (ROOT / 'app.js').read_text(encoding='utf-8')
a = src.index('const BOOKS = [') + len('const BOOKS = ')
b = src.index('\n];', a) + 2
raw = src[a:b]
raw = re.sub(r'([{,\n]\s*)([A-Za-z_$][\w$]*)\s*:', r'\1"\2":', raw)
raw = re.sub(r',(\s*[\]}])', r'\1', raw)
BOOKS = json.loads(raw)
BY_ID = {x['id']: x for x in BOOKS}

# الموضوع من الكاتالوغ (app.js ما فيهش topic)
CAT = json.loads((ROOT / 'data' / 'catalogue.json').read_text(encoding='utf-8'))['books']
CAT_TOPIC = {x['id']: (x.get('topic') or '') for x in CAT}
TOPIC = defaultdict(list)
for x in BOOKS:
    TOPIC[CAT_TOPIC.get(x['id']) or 'أخرى'].append(x['id'])

# ---------- 2. الدومين ----------
changed_host = 0
targets = []
for pat in ('*.html', 'kitab/*.html', 'maqalat/*.html', 'masadir/*.html'):
    targets += sorted(ROOT.glob(pat))
targets += [ROOT / n for n in ('sitemap.xml', 'robots.txt', 'share.js', 'build-sitemap.py', 'build-seo.py', 'build-archive.py')]
for f in targets:
    if not f.exists():
        continue
    t = f.read_text(encoding='utf-8')
    if OLD in t:
        f.write_text(t.replace(OLD, NEW), encoding='utf-8')
        changed_host += 1
print('host rewritten in', changed_host, 'files')

# ---------- 3. المقالات: روابط مكسورة + فتات الخبز + JSON-LD ----------
art_dir = ROOT / 'maqalat'
articles = {}
for p in sorted(art_dir.glob('*.html')):
    if p.name == 'index.html':
        continue
    t = p.read_text(encoding='utf-8')
    title = re.search(r'<h1 class="page__title">(.*?)</h1>', t, re.S)
    desc = re.search(r'<meta name="description" content="(.*?)"', t, re.S)
    articles[p.stem] = {'title': title.group(1).strip() if title else p.stem,
                        'desc': desc.group(1).strip() if desc else ''}

fixed_links = 0
for p in sorted(art_dir.glob('*.html')):
    if p.name == 'index.html':
        continue
    t = p.read_text(encoding='utf-8')
    # داخل قسم "اقرأ أيضاً" فقط: ./kitab/ -> ../kitab/ و ./ -> ../index.html
    def fix_section(m):
        global fixed_links
        body = m.group(0)
        n = body.count('href="./kitab/') + body.count('href="./"')
        body = body.replace('href="./kitab/', 'href="../kitab/').replace('href="./"', 'href="../index.html"')
        fixed_links += n
        return body
    t = re.sub(r'<section class="page__links">.*?</section>', fix_section, t, flags=re.S)
    p.write_text(t, encoding='utf-8')
print('article links fixed', fixed_links)

def git_date(path):
    try:
        out = subprocess.run(['git', 'log', '-1', '--format=%aI', '--', str(path.relative_to(ROOT))],
                             cwd=str(ROOT), capture_output=True, text=True, timeout=20)
        return out.stdout.strip()[:10]
    except Exception:
        return ''

LD_MARK_A = '<!-- seo:ld -->'
LD_MARK_B = '<!-- /seo:ld -->'
CRUMB_MARK_A = '<!-- seo:crumbs -->'
CRUMB_MARK_B = '<!-- /seo:crumbs -->'

for p in sorted(art_dir.glob('*.html')):
    if p.name == 'index.html':
        continue
    t = p.read_text(encoding='utf-8')
    slug = p.stem
    url = '%s/maqalat/%s.html' % (NEW, slug)
    info = articles[slug]
    if LD_MARK_A not in t:
        d = git_date(p)
        art = {
            '@context': 'https://schema.org', '@type': 'Article',
            'headline': info['title'], 'description': info['desc'], 'inLanguage': 'ar',
            'url': url, 'mainEntityOfPage': {'@type': 'WebPage', '@id': url},
            'publisher': {'@type': 'Organization', 'name': 'مكتبة زكرياء', 'url': NEW + '/'},
        }
        if d:
            art['datePublished'] = d
            art['dateModified'] = d
        crumbs = {
            '@context': 'https://schema.org', '@type': 'BreadcrumbList',
            'itemListElement': [
                {'@type': 'ListItem', 'position': 1, 'name': 'الرئيسية', 'item': NEW + '/'},
                {'@type': 'ListItem', 'position': 2, 'name': 'مقالات', 'item': NEW + '/maqalat/'},
                {'@type': 'ListItem', 'position': 3, 'name': info['title'], 'item': url},
            ],
        }
        block = (LD_MARK_A + '\n  <script type="application/ld+json">'
                 + json.dumps(art, ensure_ascii=False, separators=(',', ':')) + '</script>\n'
                 + '  <script type="application/ld+json">'
                 + json.dumps(crumbs, ensure_ascii=False, separators=(',', ':')) + '</script>\n  '
                 + LD_MARK_B)
        t = t.replace('</head>', block + '\n</head>', 1)
    if CRUMB_MARK_A not in t:
        crumb = (CRUMB_MARK_A + '\n      <nav class="crumbs" aria-label="المسار">'
                 '<a href="../index.html">الرئيسية</a> <span aria-hidden="true">›</span> '
                 '<a href="./">المقالات</a> <span aria-hidden="true">›</span> '
                 '<span>' + info['title'] + '</span></nav>\n      ' + CRUMB_MARK_B)
        t = t.replace('<h1 class="page__title">', crumb + '\n      <h1 class="page__title">', 1)
    p.write_text(t, encoding='utf-8')

# خريطة: كتاب -> مقالات كتشير ليه
book_to_articles = defaultdict(list)
for p in sorted(art_dir.glob('*.html')):
    if p.name == 'index.html':
        continue
    t = p.read_text(encoding='utf-8')
    for bid in set(re.findall(r'href="\.\./kitab/([a-z0-9\-]+)\.html"', t)):
        book_to_articles[bid].append(p.stem)

# ---------- 4. صفحات الكتب: كتب أخرى في نفس الموضوع + مقالات ----------
REL_A, REL_B = '<!-- seo:related -->', '<!-- /seo:related -->'
LIB_A, LIB_B = '<!-- seo:library -->', '<!-- /seo:library -->'

BY_LIB = defaultdict(list)
for x in BOOKS:
    BY_LIB[x.get('libName') or x.get('library') or ''].append(x['id'])
ART_A, ART_B = '<!-- seo:articles -->', '<!-- /seo:articles -->'

def esc(s):
    return (s or '').replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')

added_rel = added_art = 0
for p in sorted((ROOT / 'kitab').glob('*.html')):
    bid = p.stem
    if bid not in BY_ID:
        continue
    t = p.read_text(encoding='utf-8')
    me = BY_ID[bid]
    topic = CAT_TOPIC.get(bid) or 'أخرى'
    group = [x for x in TOPIC[topic] if x != bid]
    # دوران: ستة كتب من نفس الموضوع، كل صفحة كتبدا من بلاصة مختلفة
    if len(group) >= 2:
        start = TOPIC[topic].index(bid) % len(group)
        picks = [group[(start + k) % len(group)] for k in range(min(6, len(group)))]
    else:
        picks = []
    existing = set(re.findall(r'href="\./([a-z0-9\-]+)\.html"', t))
    picks = [x for x in picks if x not in existing]
    if picks and REL_A not in t:
        items = ''.join(
            '<li><a href="./%s.html">%s</a> <span>%s · %s</span></li>'
            % (x, esc(BY_ID[x]['title']), esc(BY_ID[x].get('libName') or BY_ID[x].get('library')), esc(BY_ID[x].get('shelf')))
            for x in picks)
        block = (REL_A + '\n      <section class="zone zone--similar"><h2 class="zone__label">كتب أخرى في نفس الموضوع</h2>'
                 '<ul class="work-list">' + items + '</ul></section>\n      ' + REL_B)
        if '<section class="zone zone--similar">' in t:
            i = t.index('<section class="zone zone--similar">')
            j = t.index('</section>', i) + len('</section>')
            t = t[:j] + '\n      ' + block + t[j:]
        elif '<section class="zone zone--source">' in t:
            i = t.index('<section class="zone zone--source">')
            t = t[:i] + block + '\n      ' + t[i:]
        else:
            t = t.replace('</main>', '      ' + block + '\n    </main>', 1)
        added_rel += 1
    elif REL_A not in t and LIB_A not in t:
        lib = me.get('libName') or me.get('library') or ''
        mates = [x for x in BY_LIB.get(lib, []) if x != bid]
        if len(mates) >= 3:
            start = BY_LIB[lib].index(bid) % len(mates)
            lp = [mates[(start + k) % len(mates)] for k in range(min(4, len(mates)))]
            lp = [x for x in lp if x not in existing]
            if lp:
                items = ''.join(
                    '<li><a href="./%s.html">%s</a> <span>%s</span></li>'
                    % (x, esc(BY_ID[x]['title']), esc(BY_ID[x].get('shelf')))
                    for x in lp)
                block = (LIB_A + '\n      <section class="zone zone--similar"><h2 class="zone__label">كتب أخرى من نفس المكتبة</h2>'
                         '<ul class="work-list">' + items + '</ul></section>\n      ' + LIB_B)
                if '<section class="zone zone--source">' in t:
                    i = t.index('<section class="zone zone--source">')
                    t = t[:i] + block + '\n      ' + t[i:]
                else:
                    t = t.replace('</main>', '      ' + block + '\n    </main>', 1)
    arts = book_to_articles.get(bid, [])
    if arts and ART_A not in t:
        items = ''.join('<li><a href="../maqalat/%s.html">%s</a></li>' % (s, esc(articles[s]['title'])) for s in sorted(arts))
        block = (ART_A + '\n      <section class="zone zone--similar"><h2 class="zone__label">مقالات تذكر هذه النسخة</h2>'
                 '<ul class="work-list">' + items + '</ul></section>\n      ' + ART_B)
        if '<section class="zone zone--source">' in t:
            i = t.index('<section class="zone zone--source">')
            t = t[:i] + block + '\n      ' + t[i:]
        else:
            t = t.replace('</main>', '      ' + block + '\n    </main>', 1)
        added_art += 1
    p.write_text(t, encoding='utf-8')
print('related blocks added', added_rel, '| article blocks added', added_art)

# ---------- 5. CSS صغير لفتات الخبز ----------
css = ROOT / 'style.css'
if css.exists():
    t = css.read_text(encoding='utf-8')
    if '/* seo:crumbs */' not in t:
        t += '\n/* seo:crumbs */\n.crumbs{font-size:13px;opacity:.72;margin:0 0 10px;line-height:1.6}\n.crumbs a{color:inherit}\n/* /seo:crumbs */\n'
        css.write_text(t, encoding='utf-8')

print('done')
