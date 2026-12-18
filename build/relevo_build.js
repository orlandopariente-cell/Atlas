// Faixas de altitude e de profundidade (relief.json) a partir da grade de 0,5 grau (build/relevo_grid.py).
// Uso: node build/relevo_build.js grade.f32
const d3=require('d3'),fs=require('fs'),path=require('path');
const W=720,H=360,res=.5,buf=fs.readFileSync(process.argv[2]);
const g=new Float32Array(buf.buffer,buf.byteOffset,W*H);
const LAND=[200,500,1000,2000,3000,4500],SEA=[200,2000,4000];
function dp(pts,eps){if(pts.length<5)return pts;const keep=new Uint8Array(pts.length);keep[0]=keep[pts.length-1]=1;const st=[[0,pts.length-1]];
 while(st.length){const [a,b]=st.pop();let md=0,mi=-1;const [x1,y1]=pts[a],[x2,y2]=pts[b],dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy)||1e-9;
  for(let i=a+1;i<b;i++){const d=Math.abs(dy*pts[i][0]-dx*pts[i][1]+x2*y1-y2*x1)/L;if(d>md){md=d;mi=i}}
  if(md>eps){keep[mi]=1;st.push([a,mi],[mi,b])}}
 return pts.filter((_,i)=>keep[i])}
// anel fechado: divide no ponto mais distante do primeiro, para o Douglas-Peucker não colapsar
function dpRing(r,eps){let m=0,md=0;for(let i=1;i<r.length;i++){const d=Math.hypot(r[i][0]-r[0][0],r[i][1]-r[0][1]);if(d>md){md=d;m=i}}if(!m)return r;return dp(r.slice(0,m+1),eps).concat(dp(r.slice(m),eps).slice(1))}
function bands(vals,ths,eps){
 const cs=d3.contours().size([W,H]).thresholds(ths).smooth(true)(vals);
 return cs.map(c=>{const polys=[];for(const poly of c.coordinates){
   let rings=poly.map(r=>dpRing(r.map(([x,y])=>[+(-180+x*res).toFixed(2),+(90-y*res).toFixed(2)]),eps)).filter(r=>r.length>=4);
   if(!rings.length)continue;
   let P={type:'Polygon',coordinates:rings};if(d3.geoArea(P)>2*Math.PI)P.coordinates=rings.map(r=>r.slice().reverse());
   if(d3.geoArea(P)<2e-6)continue;polys.push(P.coordinates)}
  return {v:c.value,g:{type:'MultiPolygon',coordinates:polys}}})}
const land=bands(Array.from(g,v=>Math.max(v,-1)),LAND,.12);
const sea=bands(Array.from(g,v=>-v),SEA,.15);
const out={land,sea};const s=JSON.stringify(out);
fs.writeFileSync(path.join(__dirname,'..','relief.json'),s);
console.log('relief.json',(s.length/1024).toFixed(0)+' KB',land.map(b=>b.v+':'+b.g.coordinates.length).join(' '),sea.map(b=>b.v+':'+b.g.coordinates.length).join(' '));
