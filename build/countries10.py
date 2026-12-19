"""Gera countries10.json: o contorno do Natural Earth 10m (1:10 milhões) de alguns países,
para os contos que chegam muito perto (ex.: a baía de Nápoles em Pompeia).

  python build/countries10.py ne_10m_admin_0_countries.geojson countries10.json

O app só usa esse contorno com zoom alto (veja G10 em index.html). Para pôr outro país,
acrescente o código ADM0_A3 em PAISES. Os buracos internos (San Marino, Vaticano) são
tirados, porque esses países não existem nos outros arquivos do mapa.
"""
import json, sys

PAISES = ['ITA', 'GRC', 'TUR', 'CYP', 'N. Cyprus', 'EGY', 'ISR', 'PSE', 'LBN', 'SYR', 'JOR', 'IRN', 'OMN', 'ARE']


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


def main(src, dst):
    d = json.load(open(src, encoding='utf-8'))
    out = {}
    for f in d['features']:
        k = f['properties'].get('ADM0_A3')
        k = {'PSX': 'PSE', 'CYN': 'N. Cyprus'}.get(k, k)  # mesmo código de countries50.json
        if k in PAISES:
            out[k] = geom(f['geometry'])
    falta = [k for k in PAISES if k not in out]
    if falta:
        print('não achei:', falta)
    json.dump(out, open(dst, 'w', encoding='utf-8'), separators=(',', ':'))
    print(dst, len(out), 'países')


if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2])
