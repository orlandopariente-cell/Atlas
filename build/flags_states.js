// Bandeiras dos estados (pacote flags-brasil, imagens do Wikimedia Commons em domínio público).
// Uso: node flags_states.js <pasta com ac.svg, al.svg...>
// Acrescenta os 27 estados ao sprite flags.png/flags.json e grava flags/<UF>.png (240 px de largura).
// No sprite (ícones do mapa) a bandeira é esticada para 4:3; o PNG grande mantém a proporção original.
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const dir=process.argv[2];const FL=JSON.parse(fs.readFileSync('../flags.json'));
const ufs=fs.readdirSync(dir).filter(f=>/^[a-z]{2}\.svg$/.test(f)).map(f=>f.slice(0,2).toUpperCase()).filter(id=>!FL.ids.includes(id));
const svgs=ufs.map(id=>'data:image/svg+xml;base64,'+fs.readFileSync(path.join(dir,id.toLowerCase()+'.svg')).toString('base64'));
const sprite='data:image/png;base64,'+fs.readFileSync('../flags.png').toString('base64');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
const r=await p.evaluate(async({svgs,sprite,FL,n0})=>{
 const load=async s=>{const im=new Image();im.src=s;await im.decode();return im};
 const old=await load(sprite),n=n0+svgs.length,c=document.createElement('canvas');c.width=FL.w*FL.cols;c.height=Math.ceil(n/FL.cols)*FL.h;
 const x=c.getContext('2d');x.drawImage(old,0,0);const big=[];
 for(let i=0;i<svgs.length;i++){const im=await load(svgs[i]);const j=n0+i;x.drawImage(im,(j%FL.cols)*FL.w,Math.floor(j/FL.cols)*FL.h,FL.w,FL.h);
  const cb=document.createElement('canvas');cb.width=240;cb.height=Math.round(240*im.naturalHeight/im.naturalWidth);cb.getContext('2d').drawImage(im,0,0,cb.width,cb.height);big.push(cb.toDataURL('image/png'))}
 return {sprite:c.toDataURL('image/png'),big}},{svgs,sprite,FL,n0:FL.ids.length});
fs.writeFileSync('../flags.png',Buffer.from(r.sprite.split(',')[1],'base64'));
ufs.forEach((id,i)=>fs.writeFileSync(`../flags/${id}.png`,Buffer.from(r.big[i].split(',')[1],'base64')));
FL.ids.push(...ufs);fs.writeFileSync('../flags.json',JSON.stringify(FL));console.log('estados',ufs.length,'total',FL.ids.length);
await b.close()})();
