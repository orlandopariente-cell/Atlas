// Troca a geometria dos estados pela do Natural Earth 50m (admin-1, domínio público), que tem o mesmo
// litoral de countries50.json (ex.: a foz do Amazonas e a ilha de Marajó). Mantém as propriedades.
// Uso: node build/states_ne.js <ne_50m_admin_1_states_provinces.geojson>
const fs=require('fs'),path=require('path'),d3=require('d3');
const src=JSON.parse(fs.readFileSync(process.argv[2])).features.filter(f=>f.properties.adm0_a3==='BRA');
const P=path.join(__dirname,'..','states.json'),cur=JSON.parse(fs.readFileSync(P));
const r=x=>Math.round(x*1000)/1000;
const fix=g=>{const ring=a=>a.map(p=>[r(p[0]),r(p[1])]).filter((p,i,A)=>!i||p[0]!==A[i-1][0]||p[1]!==A[i-1][1]);
 const poly=pl=>{let o=pl.map(ring);const f={type:'Polygon',coordinates:o};if(d3.geoArea(f)>2*Math.PI)o=o.map(x=>x.slice().reverse());return o};
 return g.type==='Polygon'?{type:'Polygon',coordinates:poly(g.coordinates)}:{type:'MultiPolygon',coordinates:g.coordinates.map(poly)}};
cur.forEach(f=>{const n=src.find(x=>x.properties.postal===f.properties.id);if(!n)throw f.properties.id;f.geometry=fix(n.geometry);
 const a=d3.geoArea(f)*6371**2;console.log(f.properties.id,Math.round(a),f.properties.area)});
fs.writeFileSync(P,'[\n'+cur.map(f=>JSON.stringify(f)).join(',\n')+'\n]');
