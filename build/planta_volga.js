// Acrescenta a plantas.js o Volga em Stalingrado (window.PLANTAS.stalingrado.w: anéis de água), para o conto da batalha.
// Uso: node build/planta_volga.js <volga.json do Overpass, com out geom>   (rode de novo depois de build/planta_soho.py)
// Origem: OpenStreetMap (ODbL). Acima de 48.82° N o rio de hoje é uma represa (1958), mais larga que o rio de 1942: ali entra uma faixa estreita, aproximada.
const fs = require('fs'), path = require('path'), ms = require('mapshaper');
const R = path.join(__dirname, '..'), J = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const O = [44.55, 48.72], f = c => [Math.round((c[0] - O[0]) * 1e5), Math.round((c[1] - O[1]) * 1e5)];
const anel = L => { // junta os pedaços do contorno em anéis fechados
  L = L.map(w => w.map(p => [p.lon, p.lat])); const out = [], K = p => p.join();
  while (L.length) { let r = L.pop(); for (;;) { if (K(r[0]) === K(r[r.length - 1])) break; const i = L.findIndex(w => K(w[0]) === K(r[r.length - 1]) || K(w[w.length - 1]) === K(r[r.length - 1])); if (i < 0) break; const w = L.splice(i, 1)[0]; if (K(w[0]) !== K(r[r.length - 1])) w.reverse(); r = r.concat(w.slice(1)) } if (K(r[0]) === K(r[r.length - 1]) && r.length > 3) out.push(r) }
  return out };
const F = [];
for (const e of J.elements) {
  if (e.id === 8309103) continue; // a represa
  const m = e.members.filter(x => x.type === 'way' && x.geometry), fora = anel(m.filter(x => x.role !== 'inner').map(x => x.geometry)), ilhas = anel(m.filter(x => x.role === 'inner').map(x => x.geometry));
  for (const r of fora) F.push({ type: 'Feature', properties: {}, geometry: { type: 'Polygon', coordinates: [r] } });
  e._i = ilhas;
}
const ILH = J.elements.flatMap(e => e._i || []).map(r => ({ type: 'Feature', properties: {}, geometry: { type: 'Polygon', coordinates: [r] } }));
// o rio antes da represa, de Rynok para o norte (margem oeste e margem leste, aproximadas)
F.push({ type: 'Feature', properties: {}, geometry: { type: 'Polygon', coordinates: [[[44.668, 48.818], [44.664, 48.84], [44.672, 48.87], [44.69, 48.91], [44.70, 48.96], [44.715, 49.02], [44.735, 49.02], [44.72, 48.96], [44.712, 48.91], [44.694, 48.87], [44.688, 48.84], [44.69, 48.818], [44.668, 48.818]]] } });
const fc = x => ({ type: 'FeatureCollection', features: x });
(async () => {
  const o = await ms.applyCommands('-i a.json -dissolve2 -erase i.json -clip bbox=44.42,48.5,44.9,49.02 -simplify 12% weighted keep-shapes -filter-islands min-area=60000 remove-empty -o o.json format=geojson geojson-type=FeatureCollection precision=0.00001', { 'a.json': fc(F), 'i.json': fc(ILH) });
  const g = JSON.parse(o['o.json']).features[0].geometry, P = g.type === 'Polygon' ? [g.coordinates] : g.coordinates;
  const w = P.map(p => p.map(r => r.flatMap(f)));
  const arq = path.join(R, 'plantas.js'), t = fs.readFileSync(arq, 'utf8'), win = {}; new Function('window', t)(win);
  win.PLANTAS.stalingrado = { o: O, w };
  fs.writeFileSync(arq, '// Plantas de cidade dos contos. Gerado por build/planta_soho.py e build/planta_volga.js\nwindow.PLANTAS = ' + JSON.stringify(win.PLANTAS) + ';\n' + Object.keys(win).filter(k => k !== 'PLANTAS').map(k => `window.${k} = ${JSON.stringify(win[k])};\n`).join(''));
  console.log(w.length, 'partes', w.flat().length, 'anéis', w.flat().reduce((a, r) => a + r.length / 2, 0), 'pontos', JSON.stringify(w).length, 'bytes');
})();
