# Recorta os rostos dos personagens (campo pes dos contos) das imagens que já estão nos contos.
# Uso: python build/rostos.py   -> img/rostos/<nome>.jpg, 176 px. O crédito é o da imagem de origem, mostrado no conto.
# nome: (imagem, centro x, centro y, lado), em frações da largura (x, lado) e da altura (y)
from PIL import Image, ImageDraw
import os, sys
R = {
 'alexandre6': ('tordesilhas/alexandre', .62, .32, .62), 'moreira': ('canudos/moreira', .48, .28, .52), 'euclides': ('canudos/euclides', .5, .33, .72),
 'lopez': ('paraguai/lopez', .53, .21, .28), 'mitre': ('paraguai/mitre', .56, .27, .34), 'taunay': ('paraguai/taunay', .5, .27, .66),
 'rondon': ('rondon/retrato', .57, .22, .52), 'roosevelt': ('rondon/roosevelt', .36, .16, .24), 'leopoldo': ('africa/leopoldo', .55, .15, .5),
 'napoleao': ('napoleao/napoleao', .5, .16, .26), 'czar': ('napoleao/alexandre', .5, .19, .24), 'kutuzov': ('napoleao/kutuzov', .55, .37, .28),
 'magalhaes': ('magalhaes/magalhaes', .47, .36, .5), 'elcano': ('magalhaes/elcano', .5, .29, .42), 'smith': ('titanic/smith', .55, .12, .32),
 'alexandre': ('alexandre/busto', .48, .4, .8), 'fiorelli': ('pompeia/fiorelli', .53, .2, .42), 'genghis': ('mongois/genghis', .52, .44, .62),
 'kublai': ('mongois/kublai', .52, .52, .62), 'ulbricht': ('muro/ulbricht', .53, .2, .2), 'putin': ('ucrania/putin', .62, .4, .56),
 'mossadegh': ('ormuz/mossadegh', .5, .2, .46), 'clemente': ('peste/clemente', .62, .57, .56), 'anibal': ('anibal/busto', .42, .25, .5),
 'mehmed': ('constantinopla/mehmed', .47, .38, .46), 'constantino': ('constantinopla/constantino', .5, .45, .8), 'cortes': ('tenochtitlan/cortes', .46, .4, .6),
 'eisenhower': ('diad/eisenhower', .36, .13, .17), 'toussaint': ('haiti/toussaint', .5, .19, .36), 'chiang': ('taiwan/chiang', .5, .2, .48),
 'mao': ('taiwan/mao', .42, .23, .4), 'braun': ('lua/braun', .5, .3, .52), 'gagarin': ('lua/gagarin', .49, .25, .22), 'kennedy': ('lua/kennedy', .52, .25, .22),
 'leonov': ('lua/leonov', .53, .27, .38), 'armstrong': ('lua/tripulacao', .22, .36, .18), 'collins': ('lua/tripulacao', .48, .16, .18), 'aldrin': ('lua/tripulacao', .76, .42, .18),
 'maria1': ('inconfidencia/maria1', .42, .24, .4), 'gonzaga': ('inconfidencia/gonzaga', .56, .28, .6), 'caceres': ('forte/caceres', .47, .19, .34),
 'chico': ('borracha/chico', .5, .34, .74), 'luis16': ('revfrancesa/luis16', .52, .32, .24), 'robespierre': ('revfrancesa/robespierre', .45, .41, .52),
 'jinnah': ('india/jinnah', .35, .22, .26), 'nehru': ('india/gandhinehru', .39, .31, .26), 'gandhi': ('india/gandhinehru', .65, .32, .28),
 'bento': ('farroupilha/bento', .52, .27, .38), 'anita': ('farroupilha/anita', .46, .4, .6), 'caxias': ('farroupilha/caxias', .52, .12, .34),
 'shackleton': ('shackleton/retrato', .5, .21, .56), 'worsley': ('shackleton/worsley', .59, .25, .6), 'crean': ('shackleton/crean', .52, .14, .4), 'wild': ('shackleton/wild', .5, .33, .85),
 'joao6': ('corte/joao', .5, .33, .42), 'junot': ('corte/junot', .47, .3, .42), 'carlota': ('corte/carlota', .5, .27, .5),
 'paulus': ('stalingrado/paulus', .43, .22, .58), 'chuikov': ('stalingrado/chuikov', .68, .25, .27),
 'tibbets': ('hiroshima/tibbets', .44, .17, .19), 'sadako': ('hiroshima/sadako', .43, .235, .17),
 'mau': ('polinesia/mau', .52, .45, .42),
 'musa': ('musa/atlas', .557, .27, .2), 'caillie': ('musa/caillie', .49, .33, .3),
 'raffles': ('tambora/raffles', .44, .33, .3), 'maryshelley': ('tambora/mary', .51, .25, .34), 'zollinger': ('tambora/zoll', .47, .3, .62),
 'galvez': ('acre/galvez', .5, .27, .62), 'pando': ('acre/pando', .53, .14, .5), 'placido': ('acre/placido2', .46, .28, .85), 'riobranco': ('acre/barao', .5, .17, .42),
 'baquaqua': ('trafico/livro', .435, .545, .27), 'eusebio': ('trafico/eusebio', .5, .22, .4),
 'khrushchev': ('cuba/abraco', .64, .66, .36), 'fidel': ('cuba/abraco', .41, .33, .42), 'anderson': ('cuba/anderson', .5, .27, .5),
 'snow': ('colera/snow', .62, .17, .38), 'bazalgette': ('colera/bazalgette', .44, .27, .6),
 'teixeira': ('estado/teixeira', .58, .3, .72), 'gsmith': ('gilgamesh/smith', .47, .33, .6), 'ptolomeu': ('alexandria/ptolomeu', .5, .32, .82),
}
raiz = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.makedirs(os.path.join(raiz, 'img/rostos'), exist_ok=True); L = []
for nome, (f, cx, cy, w) in R.items():
    im = Image.open(os.path.join(raiz, 'img', f + '.jpg')).convert('RGB'); s = min(w * im.width, im.width, im.height)
    x = min(max(cx * im.width - s / 2, 0), im.width - s); y = min(max(cy * im.height - s / 2, 0), im.height - s)
    c = im.crop((round(x), round(y), round(x + s), round(y + s))).resize((176, 176), Image.LANCZOS); c.save(os.path.join(raiz, 'img/rostos', nome + '.jpg'), quality=86); L.append((nome, c, round(s)))
if '-v' in sys.argv:
    S = Image.new('RGB', (12 * 180, (len(L) + 11) // 12 * 196), 'white'); d = ImageDraw.Draw(S)
    for i, (n, c, s) in enumerate(L): S.paste(c, (i % 12 * 180, i // 12 * 196 + 14)); d.text((i % 12 * 180, i // 12 * 196), f'{n} {s}px', fill='black')
    S.save(os.path.join(raiz, 'tests/out/rostos.png'))
print(len(L), 'rostos')
