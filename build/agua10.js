// Recorta braços de mar estreitos que o Natural Earth 10m trata como terra (ex.: o Chifre de Ouro, em Istambul).
// A água vem do OpenStreetMap (ODbL, © colaboradores do OpenStreetMap) e fica em build/agua/agua10.geojson.
// Uso: node build/agua10.js   (rode de novo depois de refazer countries10.json com build/countries10.py)
const fs = require('fs'), path = require('path'), ms = require('mapshaper');
const R = path.join(__dirname, '..'), C = JSON.parse(fs.readFileSync(path.join(R, 'countries10.json'), 'utf8'));
const AGUA = { TUR: 'agua10.geojson' };
(async () => {
  for (const [id, arq] of Object.entries(AGUA)) {
    const land = { type: 'FeatureCollection', features: [{ type: 'Feature', properties: {}, geometry: C[id] }] };
    const out = await ms.applyCommands('-i land.json -erase agua.json -o out.json precision=0.0001', { 'land.json': land, 'agua.json': fs.readFileSync(path.join(__dirname, 'agua', arq), 'utf8') });
    const o = JSON.parse(out['out.json']), g = o.geometries ? o.geometries[0] : o.features[0].geometry;
    if (g.type === 'Polygon') { g.type = 'MultiPolygon'; g.coordinates = [g.coordinates] }
    // o mapshaper escreve no sentido da RFC 7946 (anti-horário); o d3 quer o contrário
    for (const P of g.coordinates) for (const r of P) r.reverse();
    C[id] = g; console.log(id, 'recortado');
  }
  fs.writeFileSync(path.join(R, 'countries10.json'), JSON.stringify(C));
})();
