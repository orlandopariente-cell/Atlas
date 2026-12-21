// Move a Crimeia do polígono da Rússia para o da Ucrânia, como nos mapas da ONU (o Natural Earth a põe na Rússia).
// Uso, na pasta do projeto, depois de refazer countries.json e countries50.json: NODE_PATH=build/node_modules node build/crimeia.js
const fs=require('fs'),d3=require('d3'),ms=require('mapshaper');
const SIMF=[34.1,44.95];
async function fix(R,U){ // R,U: geometrias
  const i=R.coordinates.findIndex(p=>d3.geoContains({type:'Polygon',coordinates:p},SIMF));if(i<0)throw 'sem crimeia';
  const cr=R.coordinates.splice(i,1)[0];
  const ug=U.type==='Polygon'?[U.coordinates]:U.coordinates;
  const fc={type:'FeatureCollection',features:[{type:'Feature',properties:{a:1},geometry:{type:'MultiPolygon',coordinates:[...ug,cr]}}]};
  // d3 usa o sentido horário para o anel de fora; o mapshaper lê e escreve no sentido da RFC 7946
  const rev=g=>{for(const P of g.coordinates)for(const r of P)r.reverse();return g};
  rev(fc.features[0].geometry);
  const out=await ms.applyCommands('-i in.json snap snap-interval=0.02 -dissolve2 -o out.json precision=0.001',{'in.json':fc});
  const o=JSON.parse(out['out.json']);let g=o.geometries?o.geometries[0]:o.features[0].geometry;
  if(g.type==='Polygon')g={type:'MultiPolygon',coordinates:[g.coordinates]};rev(g);
  return g;
}
(async()=>{
  const c=JSON.parse(fs.readFileSync('countries.json','utf8'));const R=c.find(f=>f.properties.id=='RUS'),U=c.find(f=>f.properties.id=='UKR');
  U.geometry=await fix(R.geometry,U.geometry);console.log('110',U.geometry.coordinates.length,U.geometry.coordinates.map(p=>p[0].length));
  fs.writeFileSync('countries.json',JSON.stringify(c));
  const c5=JSON.parse(fs.readFileSync('countries50.json','utf8'));c5.UKR=await fix(c5.RUS,c5.UKR);console.log('50',c5.UKR.coordinates.length,c5.UKR.coordinates.map(p=>p[0].length));
  fs.writeFileSync('countries50.json',JSON.stringify(c5));
})();
