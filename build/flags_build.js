const {chromium}=require('playwright');const fs=require('fs');
const C=require('world-countries/countries.json');const map={};C.forEach(c=>map[c.cca3]=c.cca2.toLowerCase());
const F=JSON.parse(fs.readFileSync('../countries.json'));
const ids=[...new Set(F.map(f=>f.properties.id).concat(['MLT','SGP']))].filter(id=>id!=='ESH'&&map[id]&&fs.existsSync(`node_modules/flag-icons/flags/4x3/${map[id]}.svg`));
const svgs=ids.map(id=>'data:image/svg+xml;base64,'+fs.readFileSync(`node_modules/flag-icons/flags/4x3/${map[id]}.svg`).toString('base64'));
(async()=>{const b=await chromium.launch();const p=await b.newPage();
const W=64,H=48,cols=16;
const png=await p.evaluate(async({svgs,W,H,cols})=>{const rows=Math.ceil(svgs.length/cols);const c=document.createElement('canvas');c.width=W*cols;c.height=H*rows;const x=c.getContext('2d');
 const bad=[];for(let i=0;i<svgs.length;i++){const im=new Image();im.src=svgs[i];try{await im.decode();x.drawImage(im,(i%cols)*W,Math.floor(i/cols)*H,W,H)}catch(e){bad.push(i)}}
 return {url:c.toDataURL('image/png'),bad}},{svgs,W,H,cols});
fs.writeFileSync('../flags.png',Buffer.from(png.url.split(',')[1],'base64'));
fs.writeFileSync('../flags.json',JSON.stringify({w:W,h:H,cols,ids}));
console.log('flags',ids.length,'bad',png.bad.map(i=>ids[i]),'missing',F.map(f=>f.properties.id).filter(id=>!ids.includes(id)));
await b.close()})();
