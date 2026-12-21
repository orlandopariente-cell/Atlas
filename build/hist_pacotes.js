// Junta os mapas de época (hist/<ano>.json) em poucos pacotes (hist/pacote-N.json), de anos vizinhos, até ~1 MB cada.
// O app carrega os pacotes (o artifact aceita no máximo 512 arquivos); os hist/<ano>.json continuam sendo a fonte.
// Escreve também a tabela ano -> pacote (const HPK) no index.html. Rode depois de qualquer mudança em hist/.
// Uso: node build/hist_pacotes.js
const fs = require('fs'), path = require('path'), R = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(R, 'index.html'), 'utf8');
const HY = eval(html.match(/const HY=(\[[^\]]*\])/)[1]);
for (const f of fs.readdirSync(path.join(R, 'hist'))) if (/^pacote-\d+\.json$/.test(f)) fs.unlinkSync(path.join(R, 'hist', f));
const MAX = 1.05e6, P = []; let cur = null;
for (const y of HY) {
  const t = fs.readFileSync(path.join(R, 'hist', y + '.json'), 'utf8');
  if (!cur || cur.n + t.length > MAX) P.push(cur = { y: [], t: [], n: 0 });
  cur.y.push(y); cur.t.push(JSON.stringify(y) + ':' + t); cur.n += t.length;
}
const HPK = {};
P.forEach((p, i) => { fs.writeFileSync(path.join(R, 'hist', `pacote-${i}.json`), '{' + p.t.join(',') + '}'); for (const y of p.y) HPK[y] = i; console.log(`pacote-${i}`, p.y.join(' '), (p.n / 1e6).toFixed(2) + ' MB') });
const out = html.replace(/const HPK=\{[^}]*\};/, 'const HPK=' + JSON.stringify(HPK) + ';');
if (out === html && !html.includes('const HPK=' + JSON.stringify(HPK))) throw new Error('não achei const HPK={...}; no index.html');
fs.writeFileSync(path.join(R, 'index.html'), out);
