// Linha do tempo: abre o modo, clica num acontecimento. Fotos em tests/out/tempo_*.png. Uso: node tests/tempo.js [U|M]
const {chromium,open,OUT}=require('./_base');const arg=process.argv[2]||'D';
(async()=>{const b=await chromium.launch();const pg=await open(b,{wide:arg==='U',mobile:arg==='M'});
 await pg.evaluate(()=>setMode('time'));await pg.waitForTimeout(1200);await pg.screenshot({path:`${OUT}/tempo_${arg}_0.png`});
 await pg.click('[data-tev="27"]');await pg.waitForTimeout(2500);await pg.screenshot({path:`${OUT}/tempo_${arg}_1.png`});
 await pg.click('[data-story="canudos"]');await pg.waitForTimeout(1500);console.log('modo',await pg.evaluate(()=>__atlas.S.mode));
 console.log('erros',JSON.stringify(pg.errs));await b.close()})();
