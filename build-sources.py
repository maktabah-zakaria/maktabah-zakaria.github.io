# -*- coding: utf-8 -*-
"""يعدّ النسخ حسب المكتبة من الكاتالوغ (app.js) ويطبع جدول المصادر.
التشغيل: python3 build-sources.py
كيقرا غير من BOOKS، بلا أرقام مكتوبة بيد.
"""
import re, collections, json, pathlib

src = pathlib.Path(__file__).with_name('app.js').read_text(encoding='utf-8')
books = []
for m in re.finditer(r'\n    id: "([^"]+)"', src):
    block = src[m.start():src.find('\n  },', m.start())]
    def f(k):
        mm = re.search(k + r': "([^"]*)"', block)
        return mm.group(1) if mm else ''
    books.append({
        'id': m.group(1),
        'libName': f('libName') or 'غير محدد',
        'library': f('library'),
        'sale': 'sale: true' in block,
    })

counts = collections.Counter(b['libName'] for b in books)
total = len(books)
sale = sum(1 for b in books if b['sale'])

print('| المكتبة | عدد النسخ |')
print('|---|---|')
for name, n in counts.most_common():
    print('| ' + name + ' | ' + str(n) + ' |')
print('| **المجموع** | **' + str(total) + '** |')
print()
print('نسخ للبيع: ' + str(sale) + ' · نسخ مجانية: ' + str(total - sale) + ' · عدد المكتبات: ' + str(len(counts)))

out = pathlib.Path(__file__).with_name('sources.json')
out.write_text(json.dumps({
    'total': total, 'sale': sale, 'free': total - sale,
    'libraries': [{'name': k, 'count': v} for k, v in counts.most_common()],
}, ensure_ascii=False, indent=2), encoding='utf-8')
print('كتب sources.json')
