// Mapas históricos (hist/<ano>.json) a partir do projeto historical-basemaps (A. Ourednik, GPL-3.0).
// Uso: node build/hist_build.js pasta_com_world_*.geojson [anos separados por vírgula, ex.: bc200,1300]
// Simplifica os contornos, acerta a orientação dos anéis para o d3 e põe os nomes em português (hist_nomes.js).
const d3=require('d3'),fs=require('fs'),path=require('path'),{pt}=require('./hist_nomes.js');
const src=process.argv[2],OUT=path.join(__dirname,'..','hist');fs.mkdirSync(OUT,{recursive:true});
const YEARS=process.argv[3]?process.argv[3].split(','):['bc500','bc323','bc200','bc100','bc1','100','400','800','1000','1200','1279','1300','1400','1492','1500','1530','1600','1650','1700','1783','1800','1815','1880','1900','1914','1920','1938','1945','1960','1994'];
function dp(p,eps){if(p.length<3)return p;const keep=new Uint8Array(p.length);keep[0]=keep[p.length-1]=1;const st=[[0,p.length-1]];
 while(st.length){const [a,b]=st.pop();let md=0,mi=-1;const [x1,y1]=p[a],[x2,y2]=p[b],dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy)||1e-9;
  for(let i=a+1;i<b;i++){const d=Math.abs(dy*p[i][0]-dx*p[i][1]+x2*y1-y2*x1)/L;if(d>md){md=d;mi=i}}if(md>eps){keep[mi]=1;st.push([a,mi],[mi,b])}}
 return p.filter((_,i)=>keep[i])}
function dpRing(r,eps){let m=0,md=0;for(let i=1;i<r.length;i++){const d=Math.hypot(r[i][0]-r[0][0],r[i][1]-r[0][1]);if(d>md){md=d;m=i}}return m?dp(r.slice(0,m+1),eps).concat(dp(r.slice(m),eps).slice(1)):r}
// erros do mapa de origem, corrigidos por ano: nome de origem -> [nome, domínio]
// erros da origem: [nome, soberano]; null no nome mantém o traduzido
const UK='Reino Unido da Grã-Bretanha e Irlanda';
const FIX={'1880':{'Kingdom of Brazil':['Império do Brasil',null]},
 // em 1914 eram protetorados: Marrocos (1912) e Tunísia (1881) da França; Uganda, Basutolândia e Suazilândia do Reino Unido
 '1914':{Morocco:[null,'França'],Tunisia:[null,'França'],Uganda:[null,UK],Lesotho:[null,UK],Swaziland:[null,UK]}};
const idx=[];const miss={};
for(const y of YEARS){
 const d=JSON.parse(fs.readFileSync(path.join(src,`world_${y}.geojson`),'utf8'));const out=[];
 for(const f of d.features){const g=f.geometry,p=f.properties;if(!g||!p.NAME)continue;
  const polys=(g.type==='MultiPolygon'?g.coordinates:[g.coordinates]).map(poly=>{
    const rings=poly.map(r=>dpRing(r.map(q=>[+q[0].toFixed(2),+q[1].toFixed(2)]),.05)).filter(r=>r.length>=4);if(!rings.length)return null;
    let P={type:'Polygon',coordinates:rings};if(d3.geoArea(P)>2*Math.PI)P.coordinates=rings.map(r=>r.slice().reverse());const a=d3.geoArea(P);return a>2e-6?[P.coordinates,a]:null}).filter(Boolean);
  if(!polys.length)continue;
  let n=pt(p.NAME),s=p.SUBJECTO&&p.SUBJECTO!==p.NAME?pt(p.SUBJECTO):null;
  const fx=(FIX[y]||{})[p.NAME];if(fx){n=fx[0]||n;s=fx[1]}
  if(n===p.NAME&&/[A-Za-z]/.test(n)&&/ (Empire|Kingdom|Khanate|of|and|the|states|peoples|tribes)\b/i.test(n))miss[n]=(miss[n]||0)+1;
  out.push({n,s,o:p.NAME,pr:p.BORDERPRECISION||1,g:{type:'MultiPolygon',coordinates:polys.map(x=>x[0])}})}
 const s=JSON.stringify(out);fs.writeFileSync(path.join(OUT,y+'.json'),s);idx.push([y,(s.length/1024)|0,out.length]);
}
console.log(idx.map(x=>x.join(':')).join(' '));console.log('sem tradução (amostra):',Object.keys(miss).slice(0,80).join(' | '));
