// Põe o litoral detalhado (Natural Earth 10m) só em alguns trechos de países grandes: Lisboa, Rio, Salvador e Recife.
// O resto do país continua o de countries50.json, para as fronteiras com os vizinhos casarem.
// Uso: node build/costa10.js <ne_10m_admin_0_countries.geojson>   (rode de novo depois de build/countries10.py)
const fs = require('fs'), path = require('path'), ms = require('mapshaper');
const R = path.join(__dirname, '..'), le = f => JSON.parse(fs.readFileSync(f, 'utf8'));
const C = le(path.join(R, 'countries10.json')), M = le(path.join(R, 'countries50.json')), N = le(process.argv[2]);
const CAIXAS = { // [oeste, sul, leste, norte]
  BRA: [[-45, -23.7, -41.7, -22.1], [-39.4, -13.7, -37.9, -12.3], [-35.3, -8.7, -34.4, -7.2]],
  PRT: [[-10, 38.1, -8.3, 39.7]]
};
const cx = ([a, b, c, d]) => ({ type: 'Polygon', coordinates: [[[a, b], [a, d], [c, d], [c, b], [a, b]]] });
const fc = gs => ({ type: 'FeatureCollection', features: gs.map(g => ({ type: 'Feature', properties: {}, geometry: g })) });
(async () => {
  for (const [id, bs] of Object.entries(CAIXAS)) {
    const g10 = N.features.find(f => f.properties.ADM0_A3 === id).geometry, box = fc(bs.map(cx));
    const cmd = (x, a) => ms.applyCommands(`-i t.json -${x} box.json -o o.json format=geojson geojson-type=FeatureCollection precision=0.001`, { 't.json': fc([a]), 'box.json': box }).then(o => JSON.parse(o['o.json']).features.map(f => f.geometry));
    const pedacos = [...await cmd('erase', M[id]), ...await cmd('clip', g10)];
    const o = JSON.parse((await ms.applyCommands('-i t.json -dissolve2 -o o.json format=geojson geojson-type=FeatureCollection precision=0.001', { 't.json': fc(pedacos) }))['o.json']);
    const g = o.features[0].geometry;
    if (g.type === 'Polygon') { g.type = 'MultiPolygon'; g.coordinates = [g.coordinates] }
    // o mapshaper escreve no sentido da RFC 7946 (anti-horário); o d3 quer o contrário. Buracos saem: aqui só há frestas do corte.
    g.coordinates = g.coordinates.map(P => [P[0].reverse()]);
    C[id] = { type: g.type, coordinates: g.coordinates }; console.log(id, g.coordinates.length, 'partes', JSON.stringify(g).length, 'bytes');
  }
  fs.writeFileSync(path.join(R, 'countries10.json'), JSON.stringify(C));
})();
