"""Gera ilhas.json: as ilhas e arquipélagos que os outros arquivos do mapa deixam de fora por serem pequenos
(Cabo Verde, Malta, Polinésia, Geórgia do Sul...), mais as ilhas Elefante e Clarence, na Antártida.

  python build/ilhas.py ne_10m_admin_0_countries.geojson ilhas.json

O app desenha essa camada como terra, com zoom acima de ILHZ (drawIlhas, no index.html). Um item por território:
{k: código, n: nome em português, c: [lon, lat] do centro, r: raio em graus, g: MultiPolygon}.
"""
import json, math, sys

NOMES = {'CUW': 'Curaçao (Países Baixos)', 'ABW': 'Aruba (Países Baixos)', 'TCA': 'Ilhas Turcas e Caicos (Reino Unido)', 'SPM': 'Saint-Pierre e Miquelon (França)',
 'PCN': 'Ilhas Pitcairn (Reino Unido)', 'PYF': 'Polinésia Francesa', 'SYC': 'Seicheles', 'KIR': 'Kiribati', 'MHL': 'Ilhas Marshall', 'GRD': 'Granada',
 'VCT': 'São Vicente e Granadinas', 'BRB': 'Barbados', 'LCA': 'Santa Lúcia', 'DMA': 'Dominica', 'MSR': 'Montserrat (Reino Unido)', 'ATG': 'Antígua e Barbuda',
 'KNA': 'São Cristóvão e Névis', 'VIR': 'Ilhas Virgens Americanas', 'AIA': 'Anguilla (Reino Unido)', 'VGB': 'Ilhas Virgens Britânicas', 'CYM': 'Ilhas Cayman (Reino Unido)',
 'BMU': 'Bermudas (Reino Unido)', 'HMD': 'Ilha Heard (Austrália)', 'SHN': 'Santa Helena, Ascensão e Tristão da Cunha (Reino Unido)', 'MUS': 'Maurício', 'COM': 'Comores',
 'STP': 'São Tomé e Príncipe', 'CPV': 'Cabo Verde', 'MLT': 'Malta', 'JEY': 'Jersey (Reino Unido)', 'GGY': 'Guernsey (Reino Unido)', 'IMN': 'Ilha de Man (Reino Unido)',
 'ALD': 'Åland (Finlândia)', 'FRO': 'Ilhas Faroé (Dinamarca)', 'IOA': 'Ilhas Cocos e Christmas (Austrália)', 'IOT': 'Território Britânico do Oceano Índico', 'SGP': 'Singapura',
 'NFK': 'Ilha Norfolk (Austrália)', 'COK': 'Ilhas Cook', 'TON': 'Tonga', 'WLF': 'Wallis e Futuna (França)', 'WSM': 'Samoa', 'TUV': 'Tuvalu', 'MDV': 'Maldivas', 'NRU': 'Nauru',
 'FSM': 'Micronésia', 'SGS': 'Geórgia do Sul e Sandwich do Sul (Reino Unido; a Argentina reivindica)', 'NIU': 'Niue', 'ASM': 'Samoa Americana', 'PLW': 'Palau', 'GUM': 'Guam (Estados Unidos)',
 'MNP': 'Ilhas Marianas do Norte (Estados Unidos)', 'BHR': 'Bahrein', 'UMI': 'Ilhas menores dos Estados Unidos', 'MAF': 'Saint-Martin (França)', 'SXM': 'Sint Maarten (Países Baixos)', 'BLM': 'São Bartolomeu (França)'}


def polis(g):
    return [g['coordinates']] if g['type'] == 'Polygon' else g['coordinates']


def anel(r):
    out = []
    for x, y in r:
        p = [round(x, 3), round(y, 3)]
        if not out or out[-1] != p: out.append(p)
    return out if len(out) >= 4 else None


def vetor(lon, lat):
    a, b = math.radians(lon), math.radians(lat)
    return math.cos(b) * math.cos(a), math.cos(b) * math.sin(a), math.sin(b)


def main(src, dst):
    out = []
    for f in json.load(open(src, encoding='utf-8'))['features']:
        k = f['properties']['ADM0_A3']; ps = polis(f['geometry'])
        if k == 'ATA':  # só Elefante e Clarence
            ps = [p for p in ps if all(-56 < x < -53.5 and -61.5 < y < -60.8 for x, y in p[0])]; nome = 'Ilhas Elefante e Clarence'
        elif k in NOMES: nome = NOMES[k]
        else: continue
        g = [[a] for a in (anel(p[0]) for p in ps) if a]
        pts = [vetor(*q) for p in g for q in p[0]]
        m = [sum(v[i] for v in pts) / len(pts) for i in range(3)]; n = math.sqrt(sum(v * v for v in m)); m = [v / n for v in m]
        r = max(math.degrees(math.acos(max(-1, min(1, sum(a * b for a, b in zip(m, v)))))) for v in pts)
        out.append({'k': k, 'n': nome, 'c': [round(math.degrees(math.atan2(m[1], m[0])), 2), round(math.degrees(math.asin(m[2])), 2)], 'r': round(r + .05, 2), 'g': {'type': 'MultiPolygon', 'coordinates': g}})
    faltam = set(NOMES) - {o['k'] for o in out}
    if faltam: print('não achei:', faltam)
    json.dump(out, open(dst, 'w', encoding='utf-8'), separators=(',', ':'), ensure_ascii=False)
    print(dst, len(out), 'territórios', sum(len(o['g']['coordinates']) for o in out), 'ilhas')


if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2])
