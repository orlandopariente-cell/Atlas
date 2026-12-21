"""Gera a planta do Soho de 1854 (ruas e mortes) para o conto da cólera: python -I build/planta_soho.py <rio.xml do OSM>
Origem: o mapa de John Snow (1855, domínio público), digitalizado por Rusty Dodson e Waldo Tobler (1992; pacote HistData do R:
build/planta/streets.csv e deaths.csv). O encaixe nas coordenadas de hoje vem das 8 bombas do pacote SnowGIS, de Robin Wilson (erro de até 6 m).
O Tâmisa é do OpenStreetMap (ODbL). Escreve plantas.js (window.PLANTAS): r = ruas, m = mortes, em listas de deslocamentos de 1e-5 grau a partir de o."""
import csv, json, math, re, sys
D = 'build/planta/'
# (x, y) no mapa digitalizado -> longitude e latitude: ajuste linear pelas oito bombas
B = [((12.5713596, 11.72717), (-.13667, 51.51334)), ((8.8644161, 12.75354), (-.13959, 51.51388)), ((8.694768, 14.9054699), (-.13967, 51.51491)), ((18.9143906, 9.7378187), (-.13163, 51.51235)),
     ((16.4348907, 9.2521296), (-.13359, 51.51214)), ((13.5214596, 7.95825), (-.13592, 51.51154)), ((16.0051098, 5.0468378), (-.13396, 51.51002)), ((10.6609697, 7.428647), (-.1382, 51.5113))]
def solve(A, b):
    n = len(A); M = [r[:] + [v] for r, v in zip(A, b)]
    for i in range(n):
        p = max(range(i, n), key=lambda k: abs(M[k][i])); M[i], M[p] = M[p], M[i]
        for k in range(n):
            if k != i:
                f = M[k][i] / M[i][i]; M[k] = [a - f * c for a, c in zip(M[k], M[i])]
    return [M[i][n] / M[i][i] for i in range(n)]
X = [[1, *a] for a, _ in B]; O = (-.13667, 51.51334)
C = [solve([[sum(r[i] * r[j] for r in X) for j in range(3)] for i in range(3)], [sum(r[i] * (p[d] - O[d]) for r, (_, p) in zip(X, B)) for i in range(3)]) for d in (0, 1)]
f = lambda x, y: [round((c[0] + c[1] * float(x) + c[2] * float(y)) * 1e5) for c in C]
for a, p in B: print('erro (m)', [round((u - (q - o) * 1e5) * m, 1) for u, q, o, m in zip(f(*a), p, O, (.693, 1.113))])
G = {}
for r in csv.DictReader(open(D + 'streets.csv')): G.setdefault(r['street'], []).append(f(r['x'], r['y']))
L = [g for g in G.values()]
# junta trechos que se tocam numa ponta e seguem na mesma direção (menos pontos)
def ang(a, b): return math.atan2((b[1] - a[1]) * 1.6, b[0] - a[0])
mudou = True
while mudou:
    mudou = False
    for i in range(len(L)):
        for j in range(len(L)):
            if i == j: continue
            for A in (L[i], L[i][::-1]):
                for E in (L[j], L[j][::-1]):
                    if A[-1] == E[0] and A[0] != E[-1] and abs(math.remainder(ang(A[-2], A[-1]) - ang(E[0], E[1]), 2 * math.pi)) < .25:
                        L[i] = A + E[1:]; L.pop(j); mudou = True; break
                if mudou: break
            if mudou: break
        if mudou: break
M = [f(r['x'], r['y']) for r in csv.DictReader(open(D + 'deaths.csv'))]
# nomes das ruas: (texto, ponto inicial, ponto final) em pixels de um recorte do mapa original; o encaixe vem das bombas de Broad Street e de Crown Chapel
NM = [('Broad Street', (690, 775), (1210, 515)), ('Poland Street', (850, 170), (1000, 560)), ('Berwick Street', (1215, 130), (1390, 500)), ('Marshall Street', (480, 480), (690, 930)), ('Carnaby Street', (200, 590), (470, 1010)),
      ('Great Marlborough Street', (170, 250), (740, 10)), ('Silver Street', (450, 1280), (850, 1000)), ('Wardour Street', (1420, 40), (1760, 780)), ('Oxford Street', (-576, -275), (1600, -627)), ('Regent Street', (-330, 530), (110, 1490)), ('Golden Square', (640, 1408), (840, 1408))]
A0, A1 = complex(940, -685), complex(100, -437); q0, q1 = [complex((p[0] - O[0]) * 1e5 * .6935, (p[1] - O[1]) * 1e5 * 1.113) for p in (B[0][1], B[1][1])]; K = (q1 - q0) / (A1 - A0)
def px(p): z = (complex(p[0], -p[1]) - A0) * K + q0; return [round(z.real / .6935), round(z.imag / 1.113)]
print('asilo', px((660, 300)), 'cervejaria', px((1255, 690)), 'fabrica', px((910, 790)), 'casa 40', px((950, 715)), 'metros por pixel', abs(K))
P = {'soho': {'o': O, 'n': [[n, *px(a), *px(b)] for n, a, b in NM], 'r': [[v for p in g for v in p] for g in L], 'm': [v for p in M for v in p]}}
if len(sys.argv) > 1:
    s = open(sys.argv[1], encoding='utf-8').read()
    N = {i: (float(lo), float(la)) for i, la, lo in re.findall(r'<node id="(\d+)"[^>]*? lat="([-\d.]+)" lon="([-\d.]+)"', s)}
    W = [re.findall(r'<nd ref="(\d+)"', w) for w in re.findall(r'<way .*?</way>', s, re.S) if 'v="River Thames"' in w and 'k="waterway" v="river"' in w]
    ini = {}
    for w in W: ini.setdefault(w[0], []).append(w)
    fins = {w[-1] for w in W}; best = []
    for w in W:
        if w[0] in fins: continue
        c = w[:]; us = {id(w)}
        while c[-1] in ini:
            n = max((q for q in ini[c[-1]] if id(q) not in us), key=len, default=None)
            if not n: break
            us.add(id(n)); c += n[1:]
        if len(c) > len(best): best = c
    T = [N[i] for i in best if i in N and -.62 < N[i][0] < .35]
    def rdp(p, e):
        if len(p) < 3: return p
        a, b = p[0], p[-1]; dx, dy = (b[0] - a[0]) * .62, b[1] - a[1]; n = math.hypot(dx, dy) or 1e-9
        d = [abs((q[0] - a[0]) * .62 * dy - (q[1] - a[1]) * dx) / n for q in p]; i = max(range(len(d)), key=d.__getitem__)
        return [a, b] if d[i] < e else rdp(p[:i + 1], e)[:-1] + rdp(p[i:], e)
    P['tamisa'] = [[round(a, 4), round(b, 4)] for a, b in rdp(T, .0006)]; print('Tâmisa', len(T), '->', len(P['tamisa']), P['tamisa'][0], P['tamisa'][-1])
open('plantas.js', 'w', encoding='utf-8', newline='\n').write('// Plantas de cidade dos contos. Gerado por build/planta_soho.py\nwindow.PLANTAS = ' + json.dumps(P, separators=(',', ':')) + ';\n')
print(len(L), 'ruas', sum(map(len, L)), 'pontos;', len(M), 'mortes')
