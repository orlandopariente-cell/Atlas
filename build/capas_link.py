"""Liga capas e miniaturas de img/capas/ aos contos de stories.js (id do conto = nome do arquivo).
Uso: python3 -I build/capas_link.py   (rodar na raiz do projeto)"""
import os, re
s = open('stories.js').read()
ALIAS = {'tordesilhas': 'cantino'}
for f in sorted(os.listdir('img/capas')):
    if not f.endswith('-p.jpg'): continue
    c = f[:-6]; ids = [k for k, v in ALIAS.items() if v == c] or [c]
    for i in ids:
        m = re.search(r"id: '%s'," % i, s)
        if not m or 'cover:' in s[m.end():].split("id: '")[0]: continue
        s = s[:m.end()] + " cover: 'img/capas/%s.jpg', thumb: 'img/capas/%s-p.jpg'," % (c, c) + s[m.end():]
        print('ligado', i)
open('stories.js', 'w').write(s)
