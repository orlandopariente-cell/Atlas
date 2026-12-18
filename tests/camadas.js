// Camadas de geografia física (rios, relevo, clima) em vários estilos e zooms. Fotos em tests/out/cam_*.png
// Uso: node tests/camadas.js [U]   (U = monitor ultrawide)
const {chromium,open,OUT}=require('./_base');
const wide=process.argv[2]==='U';
(async()=>{const b=await chromium.launch();const pg=await open(b,{wide});const tag=wide?'U':'D';
 await pg.click('#menuBtn');await pg.waitForTimeout(300);
 const set=async(id,v)=>pg.evaluate(([id,v])=>{const e=document.getElementById(id);e.checked=v;e.dispatchEvent(new Event('change'))},[id,v]);
 const style=async k=>pg.evaluate(k=>document.querySelector(`[data-style="${k}"]`).click(),k);
 const shot=async(n,cam,w=3500)=>{if(cam){await pg.evaluate(c=>__atlas.cam(...c),cam)}await pg.waitForTimeout(w);await pg.screenshot({path:`${OUT}/cam_${tag}_${n}.png`})};
 const lays=(process.env.LAYS||'tRios,tRelevo').split(',');for(const l of lays)await set(l,true);
 await shot('1_mundo',[-30,0,1],5000);
 await shot('2_amsul',[-58,-18,3.2]);
 await style('natural');await shot('3_natural',[-58,-18,3.2],1500);
 await style('minimal');await shot('4_minimal',[15,48,4.5]);
 await style('noite');await shot('5_noite',[85,30,2.6]);
 await style('atlas');await shot('6_pantanal',[-57.5,-20,12]);
 console.log('erros',JSON.stringify(pg.errs));await b.close()})();
