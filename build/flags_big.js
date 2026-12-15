// Bandeiras grandes (240x180 PNG, uma por país) para fichas e quiz: node flags_big.js
const {chromium}=require('playwright');const fs=require('fs');
const C=require('world-countries/countries.json');const map={};C.forEach(c=>map[c.cca3]=c.cca2.toLowerCase());
const {ids}=JSON.parse(fs.readFileSync('../flags.json'));
(async()=>{const b=await chromium.launch();const p=await b.newPage();
for(const id of ids){const svg='data:image/svg+xml;base64,'+fs.readFileSync(`node_modules/flag-icons/flags/4x3/${map[id]}.svg`).toString('base64');
 const url=await p.evaluate(async s=>{const c=document.createElement('canvas');c.width=240;c.height=180;const im=new Image();im.src=s;await im.decode();c.getContext('2d').drawImage(im,0,0,240,180);return c.toDataURL('image/png')},svg);
 fs.writeFileSync(`../flags/${id}.png`,Buffer.from(url.split(',')[1],'base64'))}
// contact sheet for review
const sheet=await p.evaluate(async ids=>{const c=document.createElement('canvas'),cols=16,w=120,h=90;c.width=cols*w;c.height=Math.ceil(ids.length/cols)*h;const x=c.getContext('2d');
 for(let i=0;i<ids.length;i++){const im=new Image();im.src=`http://localhost:8765/flags/${ids[i]}.png`;await im.decode();x.drawImage(im,(i%cols)*w,Math.floor(i/cols)*h,w-4,h-4)}return c.toDataURL('image/png')},ids);
fs.writeFileSync(process.argv[2],Buffer.from(sheet.split(',')[1],'base64'));
await b.close()})();
