"""Gera countries10.json: o contorno do Natural Earth 10m (1:10 milhões) de alguns países,
para os contos que chegam muito perto (ex.: a baía de Nápoles em Pompeia).

  python build/countries10.py ne_10m_admin_0_countries.geojson countries10.json

O app só usa esse contorno com zoom alto (veja G10 em index.html). Para pôr outro país,
acrescente o código ADM0_A3 em PAISES. Os buracos internos (San Marino, Vaticano) são
tirados, porque esses países não existem nos outros arquivos do mapa.
"""
import json, sys

PAISES = ['ITA', 'GRC', 'TUR', 'CYP', 'N. Cyprus', 'EGY', 'ISR', 'PSE', 'LBN', 'SYR', 'JOR', 'IRN', 'OMN', 'ARE']
# Países grandes: só as ilhas dentro da caixa (lon, lat) vêm do 10m; o resto continua o de countries50.json.
RECORTES = {'IDN': (114.3, -9.6, 119.6, -7.9),   # Bali, Lombok e Sumbawa (conto do Tambora)
            'JPN': (130.9, 33.9, 136.9, 38)}     # Honshu e as ilhas do mar Interior (conto de Hiroshima); vale o centro da ilha


def anel(r):
    out = []
    for x, y in r:
        p = [round(x, 3), round(y, 3)]
        if not out or out[-1] != p:
            out.append(p)
    return out if len(out) >= 4 else None


def geom(g):
    polys = [g['coordinates']] if g['type'] == 'Polygon' else g['coordinates']
    res = []
    for poly in polys:
        a = anel(poly[0])
        if a:
            res.append([a])
    return {'type': 'MultiPolygon', 'coordinates': res}


def main(src, dst, so=None):
    # com um terceiro argumento (ex.: JPN), refaz só esse país e mantém o resto do arquivo (e as correções de agua10.js e costa10.js)
    d = json.load(open(src, encoding='utf-8'))
    out = json.load(open(dst, encoding='utf-8')) if so else {}
    for f in d['features']:
        k = f['properties'].get('ADM0_A3')
        k = {'PSX': 'PSE', 'CYN': 'N. Cyprus'}.get(k, k)  # mesmo código de countries50.json
        if so and k != so:
            continue
        if k in PAISES:
            out[k] = geom(f['geometry'])
        if k in RECORTES:
            x0, y0, x1, y1 = RECORTES[k]
            def dentro(r):
                xs, ys = [q[0] for q in r[0]], [q[1] for q in r[0]]
                return x0 < (min(xs) + max(xs)) / 2 < x1 and y0 < (min(ys) + max(ys)) / 2 < y1
            fora = json.load(open('countries50.json', encoding='utf-8'))[k]['coordinates']
            out[k] = {'type': 'MultiPolygon', 'coordinates': [r for r in fora if not dentro(r)] + [r for r in geom(f['geometry'])['coordinates'] if dentro(r)]}
    falta = [k for k in PAISES if k not in out]
    if falta:
        print('não achei:', falta)
    json.dump(out, open(dst, 'w', encoding='utf-8'), separators=(',', ':'))
    print(dst, len(out), 'países')


if __name__ == '__main__':
    main(*sys.argv[1:4])
