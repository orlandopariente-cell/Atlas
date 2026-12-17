"""Busca e baixa imagens do Wikimedia Commons com autor, data e licença.

Uso:
  python tools/commons.py busca "Almeida Júnior Partida da Monção"     # lista arquivos encontrados
  python tools/commons.py cat "Statue of Borba Gato"                     # lista uma categoria
  python tools/commons.py info "File:Almeida_Júnior_-_Partida_da_Monção.jpg"   # autor, data, licença
  python tools/commons.py baixa nome "File:..."                          # salva img/_novas/nome.jpg (1280 px; um 4º argumento muda a largura)

Sempre OLHE a imagem baixada antes de usar, e confira a licença: só domínio público ou licença livre.
"""
import json, os, re, subprocess, sys, time, urllib.parse

UA = 'AtlasInterativoEdu/1.0 (personal educational map; low volume)'
API = 'https://commons.wikimedia.org/w/api.php'
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def get(url, tries=4):
    # usa o curl do sistema (o Python deste PC tem certificados vencidos); repete se o servidor pedir calma (429)
    for i in range(tries):
        r = subprocess.run(['curl', '-sL', '-A', UA, '-w', '\n%{http_code}', url], capture_output=True)
        body, _, code = r.stdout.rpartition(b'\n')
        if code == b'200':
            return body
        if code == b'429' and i < tries - 1:
            time.sleep(15 * (i + 1)); continue
        raise RuntimeError(f'HTTP {code.decode()} em {url}')


def api(**p):
    p.update(format='json', formatversion=2)
    return json.loads(get(API + '?' + urllib.parse.urlencode(p)))


def clean(html):
    return re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', html or '')).strip()


def info(title, width=1280):
    d = api(action='query', titles=title, prop='imageinfo', iiprop='url|size|extmetadata', iiurlwidth=width)
    pg = d['query']['pages'][0]
    if 'imageinfo' not in pg:
        return None
    ii = pg['imageinfo'][0]; m = ii.get('extmetadata', {})
    f = lambda k: clean(m.get(k, {}).get('value'))
    return {'title': pg['title'], 'w': ii.get('width'), 'h': ii.get('height'), 'thumb': ii.get('thumburl'),
            'page': ii.get('descriptionurl'), 'artist': f('Artist'), 'date': f('DateTimeOriginal'),
            'license': f('LicenseShortName'), 'desc': f('ImageDescription')[:400], 'credit': f('Credit')[:200]}


def busca(q, n=12):
    d = api(action='query', list='search', srsearch=q, srnamespace=6, srlimit=n)
    if 'query' not in d:
        return ['(erro: ' + json.dumps(d.get('error', d), ensure_ascii=False)[:200] + ')']
    return [x['title'] for x in d['query']['search']]


def cat(c, n=200):
    d = api(action='query', list='categorymembers', cmtitle='Category:' + c, cmlimit=n, cmtype='file|subcat')
    if 'query' not in d:
        return ['(erro: ' + json.dumps(d.get('error', d), ensure_ascii=False)[:200] + ')']
    return [x['title'] for x in d['query']['categorymembers']]


if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8')
    cmd = sys.argv[1]
    if cmd == 'busca':
        for t in busca(' '.join(sys.argv[2:])):
            print(t)
    elif cmd == 'cat':
        for t in cat(' '.join(sys.argv[2:])):
            print(t)
    elif cmd == 'info':
        for t in sys.argv[2:]:
            print(json.dumps(info(t), ensure_ascii=False, indent=1))
    elif cmd == 'baixa':
        nome, t = sys.argv[2], sys.argv[3]
        i = info(t, int(sys.argv[4]) if len(sys.argv) > 4 else 1280)
        if not i:
            sys.exit('não achei ' + t)
        os.makedirs(os.path.join(ROOT, 'img', '_novas'), exist_ok=True)
        dest = os.path.join(ROOT, 'img', '_novas', nome + '.jpg')
        open(dest, 'wb').write(get(i['thumb']))
        json.dump(i, open(dest[:-4] + '.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
        print('ok', dest, i['w'], 'x', i['h'], '|', i['artist'], '|', i['date'], '|', i['license'])
