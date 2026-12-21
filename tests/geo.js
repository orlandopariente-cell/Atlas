// Geopolítica: mapas temáticos, estreitos e disputas. Fotos em tests/out/geo_*.png. Uso: node tests/geo.js [U|M]
const {chromium,open,OUT}=require('./_base');const arg=process.argv[2]||'D';
(async()=>{const b=await chromium.launch();const pg=await open(b,{wide:arg==='U',mobile:arg==='M'});
 await pg.evaluate(()=>setMode('geo'));await pg.waitForTimeout(2500);await pg.evaluate(()=>__atlas.cam(-20,15,1.1));await pg.waitForTimeout(2500);
 await pg.screenshot({path:`${OUT}/geo_${arg}_0.png`});
 await pg.click('[data-gind="SP.DYN.LE00.IN"]');await pg.click('[data-gc="BRA"]').catch(()=>{});await pg.waitForTimeout(2500);await pg.screenshot({path:`${OUT}/geo_${arg}_1.png`});
 await pg.click('[data-gtab="str"]');await pg.evaluate(()=>__atlas.cam(50,20,1.3));await pg.waitForTimeout(2500);await pg.screenshot({path:`${OUT}/geo_${arg}_2.png`});
 await pg.click('[data-gs="1"]');await pg.waitForTimeout(2500);await pg.screenshot({path:`${OUT}/geo_${arg}_3.png`});
 await pg.click('[data-gtab="disp"]');await pg.waitForTimeout(500);await pg.click('[data-gd="10"]');await pg.waitForTimeout(2800);await pg.screenshot({path:`${OUT}/geo_${arg}_4.png`});
 await pg.click('[data-gd="11"]');await pg.waitForTimeout(2800);await pg.screenshot({path:`${OUT}/geo_${arg}_5.png`});
 console.log('erros',JSON.stringify(pg.errs));await b.close()})();
