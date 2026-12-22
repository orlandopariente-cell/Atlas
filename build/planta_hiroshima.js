// Acrescenta a plantas.js os rios de Hiroshima (window.PLANTAS.hiroshima.w: anéis de água), para o conto da bomba.
// Uso: node build/planta_hiroshima.js <hiro.json do Overpass, com out geom>   (rode de novo depois de build/planta_soho.py)
// Origem: OpenStreetMap (ODbL). O braço oeste virou um canal largo nos anos 1960 (relação 10015046): ali entra uma faixa estreita no lugar do rio de 1945, aproximada.
// O mar entra como um polígono simples, ao sul da foz: a linha do porto de 1945 também é aproximada.
const fs = require('fs'), path = require('path'), ms = require('mapshaper');
const R = path.join(__dirname, '..'), J = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const O = [132.4536, 34.3955], f = c => [Math.round((c[0] - O[0]) * 1e5), Math.round((c[1] - O[1]) * 1e5)];
const anel = L => {
  L = L.map(w => w.map(p => [p.lon, p.lat])); const out = [], K = p => p.join();
  while (L.length) { let r = L.pop(); for (;;) { if (K(r[0]) === K(r[r.length - 1])) break; const i = L.findIndex(w => K(w[0]) === K(r[r.length - 1]) || K(w[w.length - 1]) === K(r[r.length - 1])); if (i < 0) break; const w = L.splice(i, 1)[0]; if (K(w[0]) !== K(r[r.length - 1])) w.reverse(); r = r.concat(w.slice(1)) } if (K(r[0]) === K(r[r.length - 1]) && r.length > 3) out.push(r) }
  return out };
const RIOS = new Set([2259057, 2259058, 2259064, 2259066, 2259089, 2259090, 18558100, 1506283]), F = [], H = [], pol = c => ({ type: 'Feature', properties: {}, geometry: { type: 'Polygon', coordinates: c } });
for (const e of J.elements) if (e.type === 'relation' && RIOS.has(e.id)) {
  const m = e.members.filter(x => x.type === 'way' && x.geometry);
  for (const r of anel(m.filter(x => x.role !== 'inner').map(x => x.geometry))) F.push(pol([r]));
  for (const r of anel(m.filter(x => x.role === 'inner').map(x => x.geometry))) H.push(pol([r]));
}
// o braço oeste: 90 m de largura em volta da linha do meio
const meio = [60368794, 60381884, 60370462, 60378232, 60371264, 60376419].map(i => J.elements.find(e => e.id === i).geometry.map(p => [p.lon, p.lat])).flat(), kx = Math.cos(34.39 * Math.PI / 180), mx = [];
for (const p of meio.sort((a, b) => b[1] - a[1])) if (!mx.length || Math.hypot((p[0] - mx.at(-1)[0]) * kx, p[1] - mx.at(-1)[1]) > .0015) mx.push(p);
const lado = s => mx.map((p, i) => { const a = mx[Math.max(0, i - 1)], b = mx[Math.min(mx.length - 1, i + 1)], dx = (b[0] - a[0]) * kx, dy = b[1] - a[1], n = Math.hypot(dx, dy), w = .0004; return [p[0] - s * dy / n * w / kx, p[1] + s * dx / n * w] });
{ const c = [...lado(1), ...lado(-1).reverse()]; c.push(c[0]); F.push(pol([c])) }
// os lados retos ficam dentro do mar do mapa de base (contorno 10m), para não cobrir a costa a leste; o app não os contorna
F.push(pol([[[132.375, 34.3615], [132.404, 34.3615], [132.424, 34.361], [132.432, 34.355], [132.444, 34.356], [132.455, 34.361], [132.459, 34.352], [132.468, 34.352], [132.474, 34.358], [132.486, 34.3572], [132.4995, 34.3572], [132.4995, 34.31], [132.375, 34.31], [132.375, 34.3615]]]));
const fc = x => ({ type: 'FeatureCollection', features: x });
(async () => {
  const o = await ms.applyCommands('-i a.json -dissolve2 -erase i.json -clip bbox=132.375,34.29,132.53,34.47 -simplify 30% weighted keep-shapes -o o.json format=geojson geojson-type=FeatureCollection precision=0.00001', { 'a.json': fc(F), 'i.json': fc(H) });
  const g = JSON.parse(o['o.json']).features[0].geometry, P = g.type === 'Polygon' ? [g.coordinates] : g.coordinates;
  const w = P.map(p => p.map(r => r.flatMap(f)));
  const arq = path.join(R, 'plantas.js'), t = fs.readFileSync(arq, 'utf8'), win = {}; new Function('window', t)(win);
  win.PLANTAS.hiroshima = { o: O, w };
  fs.writeFileSync(arq, '// Plantas de cidade dos contos. Gerado por build/planta_soho.py, build/planta_volga.js e build/planta_hiroshima.js\nwindow.PLANTAS = ' + JSON.stringify(win.PLANTAS) + ';\n' + Object.keys(win).filter(k => k !== 'PLANTAS').map(k => `window.${k} = ${JSON.stringify(win[k])};\n`).join(''));
  console.log(w.length, 'partes', w.flat().length, 'anéis', w.flat().reduce((a, r) => a + r.length / 2, 0), 'pontos', JSON.stringify(w).length, 'bytes');
  // conferência em SVG
  const S = 6e3, X = x => (x + 7860) / 15500 * 900, Y = y => (7450 - y) / 18000 * 1266;
  fs.writeFileSync(path.join(R, 'tests/out/hiro.svg'), `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1266"><rect width="100%" height="100%" fill="#eee"/><path fill-rule="evenodd" fill="#6ad" d="${w.flat().map(r => 'M' + r.reduce((a, v, i) => (i % 2 ? a.at(-1).push(v) : a.push([v]), a), []).map(p => X(p[0]).toFixed(1) + ',' + Y(p[1]).toFixed(1)).join('L') + 'Z').join('')}"/><circle cx="${X(0)}" cy="${Y(0)}" r="4" fill="red"/></svg>`);
})();
