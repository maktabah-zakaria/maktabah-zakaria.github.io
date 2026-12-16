# -*- coding: utf-8 -*-
"""كيصاوب الأرقام ف index.html من الكاتالوج: الوصف فالميتا وشريط الأرقام.
التشغيل: python3 build-index.py  (من بعد أي زيادة فالكاتالوج)
"""
import json, re, pathlib

cat = json.loads(pathlib.Path('data/catalogue.json').read_text(encoding='utf-8'))
books = cat['books']
total = len(books)
sale = sum(1 for b in books if b.get('sale'))
free = total - sale
lib_names = {b.get('library') for b in books if b.get('library')}
libs_all = len(lib_names)
libs_world = len({b.get('library') for b in books
                  if b.get('library') and 'ويكي مصدر' not in (b.get('library') or '')})

p = pathlib.Path('index.html')
h = p.read_text(encoding='utf-8')
before = h

# 1) الوصف فالميتا (description / og / twitter)
h = re.sub(r'content="\d+ نسخة رقمية موثقة',
           'content="%d نسخة رقمية موثقة' % total, h)
h = re.sub(r'من \d+ مكتبات عالمية', 'من %d مكتبات عالمية' % libs_world, h)

# 2) شريط الأرقام
h = re.sub(r'(<span class="stat__num" id="strip-total">)\d+(</span>)', r'\g<1>%d\g<2>' % total, h)
h = re.sub(r'(<span class="stat__num" id="strip-sale">)\d+(</span>)', r'\g<1>%d\g<2>' % sale, h)
h = re.sub(r'(<span class="stat__num" id="strip-free">)\d+(</span>)', r'\g<1>%d\g<2>' % free, h)
h = re.sub(r'(<span class="stat__num" id="strip-libs">)\d+(</span>)', r'\g<1>%d\g<2>' % libs_all, h)

if h != before:
    p.write_text(h, encoding='utf-8')
print('index.html: total %d | sale %d | free %d | libs %d (world %d) | %s'
      % (total, sale, free, libs_all, libs_world, 'updated' if h != before else 'already current'))
