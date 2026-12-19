"""Junta as bandeiras grandes (flags/*.png, 240 px de largura) numa só imagem, flagsg.png,
com o índice em flagsg.json. O app usa essa imagem para as bandeiras de 40 px ou mais,
o que poupa 203 arquivos (o artifact do claude.ai aceita no máximo 512).

Uso: python build/flags_atlas.py   (na pasta do projeto, depois de refazer flags/)
"""
import glob, json, os
from PIL import Image

CW, CH, COLS = 240, 180, 16
fs = sorted(glob.glob('flags/*.png'))
ids = [os.path.splitext(os.path.basename(f))[0] for f in fs]
rows = (len(fs) + COLS - 1) // COLS
atlas = Image.new('RGBA', (CW * COLS, CH * rows), (0, 0, 0, 0))
alt = {}
for i, (f, k) in enumerate(zip(fs, ids)):
    im = Image.open(f).convert('RGBA')
    if im.width != CW:
        im = im.resize((CW, round(im.height * CW / im.width)), Image.LANCZOS)
    if im.height > CH:
        im = im.resize((round(im.width * CH / im.height), CH), Image.LANCZOS)
    atlas.paste(im, ((i % COLS) * CW, (i // COLS) * CH))
    alt[k] = [i, im.width, im.height]
atlas.save('flagsg.png', optimize=True)
json.dump({'cw': CW, 'ch': CH, 'cols': COLS, 'f': alt}, open('flagsg.json', 'w'), separators=(',', ':'))
print(len(ids), atlas.size, os.path.getsize('flagsg.png'))
