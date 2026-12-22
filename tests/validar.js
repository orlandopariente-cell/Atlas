// Confere os contos de stories.js sem abrir o navegador: campos com valor errado, imagens que faltam,
// países e estados que não existem, trechos fora do roteiro, quiz incompleto.
// node tests/validar.js            (todos os contos)
// node tests/validar.js lua artico (só esses)
// Sai com código 1 se houver erro; avisos não contam como erro.
const fs = require('fs'), path = require('path');
const R = path.join(__dirname, '..'), rd = f => fs.readFileSync(path.join(R, f), 'utf8');
global.window = {}; eval(rd('plantas.js')); eval(rd('stories.js'));
const html = rd('index.html');

// o que o app aceita, lido do próprio index.html para não ficar desatualizado
const keysOf = (name) => { const a = html.indexOf('const ' + name + '={'); if (a < 0) return []; let d = 0, q = '', out = [], tok = '';
 for (let i = html.indexOf('{', a); i < html.length; i++) { const ch = html[i];
  if (q) { if (ch === q && html[i - 1] !== '\\') q = ''; continue }
  if (ch === "'" || ch === '"' || ch === '`') { q = ch; continue }
  if ('{[('.includes(ch)) { d++; tok = ''; continue } if ('}])'.includes(ch)) { d--; tok = ''; if (d === 0) break; continue }
  if (d !== 1) continue; if (ch === ':') { const m = tok.trim().match(/^[a-zA-Z_]\w*$/); if (m) out.push(m[0]); tok = '' } else if (ch === ',') tok = ''; else tok += ch }
 return out };
const MOODS = new Set(keysOf('MOODS')), VEH = new Set([...html.matchAll(/^ ([a-z]+):g=>/gm)].map(m => m[1])), LCOL = new Set(keysOf('LCOL'));
const SIDES = new Set(['r', 'l', 't', 'b', 'tr', 'tl', 'br', 'bl']);
const MARKS = new Set(['city', 'star', 'battle', 'cap', 'church', 'town', 'volcano']);
const FRAMES = new Set(['quadro', 'foto', 'doc', 'mapa', 'figurinha']);
const LAYS = new Set(['rios', 'relevo', 'clima']);
const IDS = new Set([...JSON.parse(rd('countries.json')).map(f => f.properties.id), ...JSON.parse(rd('states.json')).map(f => f.properties.id)]);
const HIST = new Set(fs.readdirSync(path.join(R, 'hist')).filter(f => f.endsWith('.json')).map(f => f.replace('.json', '')));

{ const HYl = eval(html.match(/const HY=(\[[^\]]*\])/)[1]), HPK = JSON.parse((html.match(/const HPK=(\{[^}]*\});/) || [])[1] || '{}');
  for (const y of HYl) { const i = HPK[y]; if (i == null || !fs.existsSync(path.join(R, 'hist', `pacote-${i}.json`))) { console.log(`ERRO  o ano ${y} não está nos pacotes de hist/: rode node build/hist_pacotes.js`); process.exitCode = 1; break }
   else if (fs.statSync(path.join(R, 'hist', y + '.json')).mtimeMs > fs.statSync(path.join(R, 'hist', `pacote-${i}.json`)).mtimeMs + 1000) { console.log(`ERRO  hist/${y}.json mudou depois do pacote: rode node build/hist_pacotes.js`); process.exitCode = 1; break } }
  const T = (rd('stories.js').match(/window\.THUMBS = (\{.*\});/) || [])[1]; if (T) for (const f of JSON.parse(T).i) if (!fs.existsSync(path.join(R, f))) { console.log(`ERRO  miniatura ${f} sumiu: rode python -I build/miniaturas.py`); process.exitCode = 1 } }
for (const f of ['plantas', 'extras']) if (!html.includes(`${f}.js?v=${(html.match(/APP_VER='(\w+)'/) || [])[1]}"`)) { console.log(`ERRO  ${f}.js?v= diferente de APP_VER`); process.exitCode = 1 }
{ const v = (html.match(/stories\.js\?v=(\w+)/) || [])[1], av = (html.match(/APP_VER='(\w+)'/) || [])[1];
 if (v !== av) { console.log(`ERRO  index.html carrega stories.js?v=${v}, mas APP_VER é ${av}: mude os dois juntos.`); process.exitCode = 1 } }
for (const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) try { new Function(m[1]) } catch (e) { console.log('ERRO  sintaxe no index.html: ' + e.message + ' (node --check mostra a linha)'); process.exitCode = 1 }
const HJ = {};
const only = process.argv.slice(2);
require('../extras.js');
for (const [id, L] of Object.entries(window.PESSOAS || {})) { const s = window.STORIES.find(x => x.id === id); for (const x of L) { const re = new RegExp('(^|[^A-Za-zÀ-ú])(' + x.x + ')(?![A-Za-zÀ-ú])'); if (!s) console.log('ERRO  PESSOAS: conto ' + id), process.exitCode = 1; else if (!s.steps.some(st => (st.beats || []).some(b => b.t && re.test(b.t)))) console.log(`ERRO  PESSOAS ${id}: "${x.x}" não aparece no texto`), process.exitCode = 1; for (const f of ['img/rostos/' + x.f + '.jpg', x.src]) if (!fs.existsSync(path.join(R, f))) console.log('ERRO  PESSOAS: falta ' + f), process.exitCode = 1 } }
let nErr = 0, nWarn = 0;
const ids = new Set();
for (const s of window.STORIES) {
 if (only.length && !only.includes(s.id)) continue;
 const err = [], warn = [], E = (w, m) => err.push(w + ': ' + m), W = (w, m) => warn.push(w + ': ' + m);
 if (ids.has(s.id)) E('conto', 'id repetido'); ids.add(s.id);
 const file = (w, f) => { if (!f) return; if (!fs.existsSync(path.join(R, f))) E(w, 'arquivo não existe: ' + f) };
 const isLL = p => Array.isArray(p) && p.length >= 2 && p.every(Number.isFinite) && Math.abs(p[0]) <= 180 && Math.abs(p[1]) <= 90;
 const cam = (w, c) => { if (c == null) return; if (!Array.isArray(c) || c.length !== 3 || !c.every(Number.isFinite) || Math.abs(c[0]) > 360 || Math.abs(c[1]) > 90 || c[2] <= 0) E(w, 'cam inválida ' + JSON.stringify(c)) };
 const at = (w, a) => { if (a == null || typeof a === 'string') return; if (!isLL(a)) E(w, 'at inválido ' + JSON.stringify(a)) };
 const hist = (w, y) => { if (y == null || y === 0) return; if (!HIST.has(String(y).replace(/^-/, 'bc'))) E(w, `hist ${y} não existe em hist/`) };
 const som = (w, m) => { if (m != null && !MOODS.has(m)) E(w, `som '${m}' não existe (há: ${[...MOODS].join(', ')})`) };
 const lay = (w, l) => { if (l == null) return; if (!Array.isArray(l)) return E(w, 'lay deve ser lista'); l.forEach(x => { if (!LAYS.has(x)) E(w, `camada '${x}' não existe`) }) };
 const gloss = (w, t) => { if (typeof t !== 'string') return; const a = (t.match(/\[\[/g) || []).length, b = (t.match(/\]\]/g) || []).length; if (a !== b) E(w, 'glossário [[...]] sem fechar'); (t.match(/\[\[[^\]]*\]\]/g) || []).forEach(g => { if (!g.includes('|')) E(w, 'glossário sem explicação: ' + g) }) };

 for (const k of ['id', 'title', 'steps']) if (!s[k]) E('conto', 'falta ' + k);
 file('capa', s.cover); file('miniatura', s.thumb);
 if (s.pin && !isLL(s.pin.p)) E('pin', 'p inválido');
 hist('conto', s.hist); lay('conto', s.lay);
 if (Array.isArray(s.som)) { if (s.som.length !== s.steps.length) E('som', `${s.som.length} climas para ${s.steps.length} capítulos`); s.som.forEach((m, i) => som('som ' + i, m)) } else som('som', s.som);
 const film = s.steps.some(x => x.beats);
 s.steps.forEach((st, i) => {
  const w0 = `cap ${i} (${st.t || '?'})`;
  if (!st.t) E(w0, 'sem título');
  cam(w0, st.cam); hist(w0, st.hist); lay(w0, st.lay); som(w0, st.som);
  if (st.cnt) for (const c of st.cnt) if (!c.n || !Array.isArray(c.v) || !c.v.length || c.v.some(q => q.length !== 2 || !q.every(Number.isFinite) || q[0] >= (st.beats || []).length)) E(w0, 'cnt inválido');
  if (st.ceu) for (const o of st.ceu) if (!isLL(o.p) || (o.d == null && o.onda == null) || (o.uma && !o.n)) E(w0, 'ceu inválido');
  if (st.bat) { const n = (st.beats || []).length; if (!isLL(st.bat.p)) E(w0, 'bat sem p'); for (const u of st.bat.u || []) { if (!(u.q > 0) || !u.f || !Object.keys(u.f).length) E(w0, 'bat: tropa sem q ou f'); for (const k of [...Object.keys(u.f || {}), ...Object.keys(u.d || {})]) if (Math.floor(+k) >= n) E(w0, `bat: trecho ${k} não existe`) } }
  if (st.dec) { const d = st.dec; for (const k of ['t', 'quem', 'c', 'w', 'f']) if (!d[k]) E(w0, 'dec sem ' + k); if (!(d.b >= 0 && d.b < (st.beats || []).length)) E(w0, 'dec.b fora do roteiro'); if (!Array.isArray(d.o) || d.o.length < 2 || d.o.length > 4 || d.o.some(o => !o.t || !o.r)) E(w0, 'dec: de 2 a 4 opções, cada uma com t e r'); else if (!d.o[d.a]) E(w0, 'dec.a inválido') }
  if (film && !st.beats) E(w0, 'sem beats (o modo filme precisa deles em todos os capítulos)');
  (st.img || []).forEach((im, j) => { file(`${w0} img ${j}`, im.f); if (!im.a) W(`${w0} img ${j}`, 'sem crédito (a)'); if (im.fr && !FRAMES.has(im.fr)) E(`${w0} img ${j}`, `moldura '${im.fr}' não existe`) });
  const nb = (st.beats || []).length, nimg = (st.img || []).length;
  const when = (w, el) => {
   for (const k of ['b', 'out']) if (el[k] != null && (!Number.isInteger(el[k]) || el[k] < 0 || el[k] > nb + 1)) E(w, `${k}:${el[k]} fora do roteiro (há ${nb} trechos)`);
   if (el.b != null && el.out != null && el.out <= el.b) E(w, `out:${el.out} não vem depois de b:${el.b}`) };
  const seen = new Set();
  (st.hl || []).forEach((h, j) => { const id = typeof h === 'string' ? h : h.id, w = `${w0} hl ${id}`;
   if (!IDS.has(id)) E(w, 'país ou estado não existe'); if (typeof h === 'object') { when(w, h); if (h.k && !['s', 'r', 'o'].includes(h.k)) E(w, `cor '${h.k}' não existe (s, r, o)`) }
   const key = id + '|' + (h.k || ''); if (seen.has(key)) W(w, 'destaque repetido no mesmo capítulo'); seen.add(key) });
  (st.zones || []).forEach((z, j) => { const w = `${w0} zona ${z.n || j}`; when(w, z);
   if (!z.poly && !isLL(z.c)) E(w, 'centro inválido'); if (!z.c && !z.poly) E(w, 'sem c nem poly'); if (z.poly && !z.poly.every(isLL)) E(w, 'poly com ponto inválido'); if (z.lab && !isLL(z.lab)) E(w, 'lab inválido') });
  (st.lines || []).forEach((l, j) => { const w = `${w0} linha ${l.n || j}`; when(w, l);
   if (!Array.isArray(l.p) || l.p.length < 2 || !l.p.every(isLL)) E(w, 'p precisa de 2 ou mais pontos [lon,lat]');
   if (l.k && !LCOL.has(l.k)) E(w, `tipo '${l.k}' não existe (${[...LCOL].join(', ')})`);
   if (l.v && !VEH.has(l.v)) E(w, `veículo '${l.v}' não existe (${[...VEH].join(', ')})`);
   if (l.np && !isLL(l.np)) E(w, 'np inválido') });
  (st.hh || []).forEach((h, j) => { const w = `${w0} território de época ${[].concat(h.n).join('+')}`; when(w, h); const k = String(h.y).replace(/^-/, 'bc');
   if (!HIST.has(k)) return E(w, `ano ${h.y} não existe em hist/`); const D = HJ[k] || (HJ[k] = JSON.parse(rd('hist/' + k + '.json')));
   for (const n of [].concat(h.n)) if (!D.some(f => f.n === n || f.o === n)) E(w, `'${n}' não existe no mapa de ${h.y}`); if (h.k && !['s', 'r', 'o'].includes(h.k)) E(w, `cor '${h.k}' não existe`) });
  (st.cmp || []).forEach((c, j) => { const w = `${w0} comparação ${c.id}`; when(w, c); if (!IDS.has(c.id)) E(w, 'país ou estado não existe'); if (!isLL(c.to)) E(w, 'to inválido'); if (c.from && !isLL(c.from)) E(w, 'from inválido') });
  (st.marks || []).forEach((m, j) => { const w = `${w0} marca ${m.n || j}`; when(w, m);
   if (!isLL(m.p)) E(w, 'p inválido'); if (m.k && !MARKS.has(m.k)) W(w, `ícone '${m.k}' desconhecido (vira cidade)`); if (m.at && !SIDES.has(m.at)) E(w, `lado do rótulo '${m.at}' não existe`) });
  if (st.box) gloss(w0 + ' box', st.box.p);
  (st.p || []).forEach((x, j) => gloss(`${w0} §${j}`, x));
  (st.beats || []).forEach((b, r) => { const w = `${w0} trecho ${r + 1}`;
   if (!b.t && !b.q && !b.box && !b.ask) E(w, 'sem texto (t), citação, caixa ou pergunta');
   if (b.q && !st.q) E(w, 'q:1 mas o capítulo não tem citação (q)');
   if (b.box && !st.box) E(w, 'box:1 mas o capítulo não tem caixa (box)');
   if (b.s != null && !SIDES.has(b.s)) E(w, `lado '${b.s}' não existe (${[...SIDES].join(', ')}). Atenção: s é o lado da janela, não a cor`);
   cam(w, b.cam); at(w, b.at); hist(w, b.hist); som(w, b.som); gloss(w, b.t);
   if (b.img && !b.img.off) { if (!Number.isInteger(b.img.i) || b.img.i < 0 || b.img.i >= nimg) E(w, `img.i ${b.img.i} fora das ${nimg} imagens do capítulo`); at(w + ' img', b.img.at); if (b.img.s != null && !SIDES.has(b.img.s)) E(w + ' img', `lado '${b.img.s}' não existe`) }
   if (b.mw && b.mk && !isLL(b.mk.p)) E(w, 'mk.p inválido');
   if (b.t && b.t.length > 420) W(w, `trecho longo (${b.t.length} letras): no celular pode cobrir o mapa`) });
  if (st.quiz) { if (st.quiz.length !== 3) W(w0, `quiz com ${st.quiz.length} perguntas (o guia pede 3)`);
   st.quiz.forEach((q, j) => { const w = `${w0} quiz ${j + 1}`; if (!q.q) E(w, 'sem pergunta'); if (!Array.isArray(q.o) || q.o.length < 2) E(w, 'sem opções'); else if (!Number.isInteger(q.a) || q.a < 0 || q.a >= q.o.length) E(w, `resposta certa a:${q.a} fora das opções`); if (!q.e) W(w, 'sem explicação (e)') }) }
 });
 if (!s.steps.some(x => x.quiz)) W('conto', 'sem quiz');
 if (s.steps.length && s.steps[s.steps.length - 1].kind !== 'epi') W('conto', 'o último capítulo não é epílogo (kind: epi)');
 nErr += err.length; nWarn += warn.length;
 if (err.length || warn.length) { console.log(`\n## ${s.id}`); err.forEach(x => console.log('  ERRO  ' + x)); warn.forEach(x => console.log('  aviso ' + x)) }
}
for (const s of window.STORIES_SOON || []) if (ids.has(s.id)) console.log(`\n## ${s.id}: também está em "Em breve"`);
console.log(`\n${ids.size} contos conferidos: ${nErr} erro(s), ${nWarn} aviso(s).`);
process.exit(nErr || process.exitCode ? 1 : 0);
