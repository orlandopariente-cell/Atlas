"""Junta as miniaturas dos contos (img/capas/*-p.jpg, 128x96) numa imagem só, img/capas/miniaturas.jpg,
e escreve a posição de cada uma no fim de stories.js (window.THUMBS). Assim o artifact, que aceita no máximo
512 arquivos, carrega um arquivo em vez de dezenas. Rode depois de build/capas.py.
Uso: python -I build/miniaturas.py"""
import os, re, json, math
from PIL import Image
D = 'img/capas'; W, H, C = 128, 96, 8
fs = sorted(f for f in os.listdir(D) if f.endswith('-p.jpg'))
R = math.ceil(len(fs) / C)
sp = Image.new('RGB', (C * W, R * H), (207, 217, 226))
ids = []
for i, f in enumerate(fs):
    sp.paste(Image.open(os.path.join(D, f)).convert('RGB').resize((W, H)), ((i % C) * W, (i // C) * H)); ids.append(D + '/' + f)
sp.save(os.path.join(D, 'miniaturas.jpg'), quality=84, optimize=True, progressive=True)
line = 'window.THUMBS = ' + json.dumps({'f': D + '/miniaturas.jpg', 'c': C, 'r': R, 'i': ids}, ensure_ascii=False) + ';'
s = open('stories.js', encoding='utf-8').read()
mk = '// miniaturas (gerado por build/miniaturas.py)\n'
s = re.sub(re.escape(mk) + r'window\.THUMBS = .*;\n?', '', s).rstrip('\n') + '\n\n' + mk + line + '\n'
open('stories.js', 'w', encoding='utf-8').write(s)
print(len(fs), 'miniaturas', os.path.getsize(os.path.join(D, 'miniaturas.jpg')), 'bytes')
