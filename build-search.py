# -*- coding: utf-8 -*-
"""كيولد search-index.js (فهرس البحث) من الكاطالوغ فـapp.js."""
import json, pathlib, subprocess
ROOT = pathlib.Path(__file__).parent
node = r'''
const fs=require('fs');const src=fs.readFileSync(process.argv[2],'utf8');
const a=src.indexOf('const BOOKS = [');const b=src.indexOf('\n];',a);
const BOOKS=eval(src.slice(a+'const BOOKS = '.length,b+3));
const tm=src.match(/const TOPIC_MAP = (\{[\s\S]*?\});/);
const T=tm?eval('('+tm[1]+')'):{};
console.log(JSON.stringify(BOOKS.map(x=>({t:x.title,a:x.authorName||x.author||'',l:x.libName||'',p:T[x.id]||'',u:'kitab/'+x.id+'.html',s:!!x.sale,pr:x.price||''}))));
'''
pathlib.Path('/tmp/dump_search.js').write_text(node, encoding='utf-8')
books = json.loads(subprocess.run(['node','/tmp/dump_search.js',str(ROOT/'app.js')],capture_output=True,text=True,check=True).stdout)
(ROOT/'search-index.js').write_text("/* فهرس البحث — مولّد من app.js. */\nwindow.SEARCH_INDEX = "+json.dumps(books,ensure_ascii=False,separators=(',',':'))+"\n",encoding='utf-8')
print('search-index.js:',len(books),'entries')
