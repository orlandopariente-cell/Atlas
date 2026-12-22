"""Capas (imagem inteira, até 960x640, sem recorte) e miniaturas (128x96, recortadas) da lista de contos.
Uso: python3 -I build/capas.py <pasta_dos_originais> <pasta_img_capas>
Cada linha de FOCO: id -> (cx, cy) ponto de interesse em fração da imagem, para o recorte."""
import sys, os
from PIL import Image
FOCO = {
 'shackleton': (.45, .4), 'colera': (.5, .5), 'cuba': (.5, .55), 'trafico': (.36, .4), 'acre': (.45, .55), 'tambora': (.5, .5), 'corte': (.4, .6), 'stalingrado': (.5, .5), 'hiroshima': (.5, .4), 'polinesia': (.5, .55), 'musa': (.5, .45), 'canudos': (.68, .5), 'cantino': (.27, .55), 'farroupilha': (.42, .5), 'paraguai': (.55, .55),
 'inconfidencia': (.42, .3), 'bandeirantes': (.35, .25), 'mamore': (.5, .5), 'rondon': (.5, .3),
 'napoleao': (.5, .45), 'africa': (.5, .32), 'muro': (.5, .5), 'ucrania': (.5, .45), 'ormuz': (.5, .5), 'peste': (.5, .4), 'anibal': (.5, .5), 'constantinopla': (.5, .4), 'vikings': (.6, .5), 'tenochtitlan': (.5, .5), 'piramides': (.5, .6), 'diad': (.5, .55), 'haiti': (.5, .45), 'seda': (.5, .4), 'israel': (.5, .5), 'taiwan': (.5, .5), 'lua': (.5, .35), 'chernobyl': (.6, .5), 'ww1': (.5, .45), 'revfrancesa': (.5, .45), 'gilgamesh': (.55, .5), 'babilonia': (.5, .55), 'alexandria': (.5, .4), 'coreias': (.55, .4), 'marvermelho': (.5, .5), 'india': (.5, .45), 'br364': (.5, .5), 'estado': (.5, .45), 'marsul': (.5, .5), 'artico': (.5, .5), 'brasilia': (.5, .5), 'forte': (.5, .5),
 'borracha': (.5, .4), 'magalhaes': (.64, .6), 'titanic': (.55, .45), 'alexandre': (.3, .4), 'pompeia': (.55, .5), 'mongois': (.45, .45), 'muro': (.5, .5), 'ucrania': (.5, .45), 'ormuz': (.5, .5), 'peste': (.5, .4), 'anibal': (.5, .5), 'seda': (.5, .5),
}
def crop(im, ratio, cx, cy):
    w, h = im.size
    if w / h > ratio: cw, ch = round(h * ratio), h
    else: cw, ch = w, round(w / ratio)
    x = min(max(0, round(cx * w - cw / 2)), w - cw); y = min(max(0, round(cy * h - ch / 2)), h - ch)
    return im.crop((x, y, x + cw, y + ch))
src, out = sys.argv[1], sys.argv[2]
for f in sorted(os.listdir(src)):
    i, ext = os.path.splitext(f)
    if i not in FOCO or ext.lower() not in ('.jpg', '.jpeg', '.png'): continue
    try: im = Image.open(os.path.join(src, f)).convert('RGB')
    except Exception: continue
    cx, cy = FOCO[i]
    full = im.copy(); full.thumbnail((960, 640), Image.LANCZOS)
    full.save(os.path.join(out, i + '.jpg'), quality=80, optimize=True, progressive=True)
    crop(im, 4 / 3, cx, cy).resize((128, 96), Image.LANCZOS).save(os.path.join(out, i + '-p.jpg'), quality=82, optimize=True)
    print(i, im.size)
