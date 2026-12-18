// Zonas climáticas (climate.json) a partir do mapa de Köppen-Geiger de Beck et al. (2023), 1991–2020, CC BY 4.0.
// Uso: python -c "..." converte o GeoTIFF de 0,1 grau em grade bruta (veja clima_grid.py); depois node build/clima_build.js grade.u8
const d3=require('d3'),fs=require('fs'),path=require('path');
const W=1800,H=900,res=.2,g=fs.readFileSync(process.argv[2]);
// 11 grupos para leigos; códigos de Beck: 1 Af 2 Am 3 Aw 4 BWh 5 BWk 6 BSh 7 BSk 8-10 Cs 11-13 Cw 14-16 Cf 17-20 Ds 21-24 Dw 25-28 Df 29 ET 30 EF
const G=[
 ['eq','Equatorial','Quente e chuvoso o ano todo (floresta tropical)',[1,2]],
 ['tr','Tropical com estação seca','Quente, com verão chuvoso e inverno seco (savana, cerrado)',[3]],
 ['sa','Semiárido','Pouca chuva, irregular; vegetação baixa (caatinga, estepe)',[6,7]],
 ['de','Desértico','Quase sem chuva',[4,5]],
 ['me','Mediterrâneo','Verão seco e quente, inverno chuvoso',[8,9,10]],
 ['su','Subtropical úmido','Verão quente, chuva bem distribuída ou no verão',[14,11]],
 ['te','Temperado','Verão ameno; inclui o tropical de altitude',[15,16,12,13]],
 ['co','Continental','Inverno frio com neve, verão quente ou ameno',[17,18,21,22,25,26]],
 ['sb','Subártico','Inverno longo e muito frio (taiga)',[19,20,23,24,27,28]],
 ['tu','Tundra','Frio o ano todo; o solo fica congelado',[29]],
 ['ge','Gelo permanente','Coberto de gelo o ano todo',[30]]];
function dp(p,eps){if(p.length<3)return p;const keep=new Uint8Array(p.length);keep[0]=keep[p.length-1]=1;const st=[[0,p.length-1]];
 while(st.length){const [a,b]=st.pop();let md=0,mi=-1;const [x1,y1]=p[a],[x2,y2]=p[b],dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy)||1e-9;
  for(let i=a+1;i<b;i++){const d=Math.abs(dy*p[i][0]-dx*p[i][1]+x2*y1-y2*x1)/L;if(d>md){md=d;mi=i}}if(md>eps){keep[mi]=1;st.push([a,mi],[mi,b])}}
 return p.filter((_,i)=>keep[i])}
function dpRing(r,eps){let m=0,md=0;for(let i=1;i<r.length;i++){const d=Math.hypot(r[i][0]-r[0][0],r[i][1]-r[0][1]);if(d>md){md=d;m=i}}return m?dp(r.slice(0,m+1),eps).concat(dp(r.slice(m),eps).slice(1)):r}
const out=[];
for(const [id,n,d,codes] of G){const set=new Set(codes),v=new Float32Array(W*H);for(let i=0;i<W*H;i++)v[i]=set.has(g[i])?1:0;
 const c=d3.contours().size([W,H]).thresholds([.5]).smooth(true)(v)[0],polys=[];
 for(const poly of c.coordinates){const rings=poly.map(r=>dpRing(r.map(([x,y])=>[+(-180+x*res).toFixed(2),+(90-y*res).toFixed(2)]),.07)).filter(r=>r.length>=4);if(!rings.length)continue;
  let P={type:'Polygon',coordinates:rings};if(d3.geoArea(P)>2*Math.PI)P.coordinates=rings.map(r=>r.slice().reverse());if(d3.geoArea(P)<6e-5)continue;polys.push(P.coordinates)}
 out.push({id,n,d,k:codes,g:{type:'MultiPolygon',coordinates:polys}})}
const s=JSON.stringify(out);fs.writeFileSync(path.join(__dirname,'..','climate.json'),s);
console.log('climate.json',(s.length/1024).toFixed(0)+' KB',out.map(o=>o.id+':'+o.g.coordinates.length).join(' '));
