// Fronteiras de época nos contos: no modo de leitura, o botão da legenda alterna entre as de hoje e as da época.
// node tests/fronteiras.js  → tests/out/fronteiras_hoje.png e fronteiras_epoca.png
const {chromium,open,OUT}=require('./_base');
(async()=>{const b=await chromium.launch();const pg=await open(b,{hash:'tordesilhas'});
 await pg.evaluate(()=>{goStep(9)});await pg.waitForTimeout(2500);
 const t0=await pg.textContent('#legend');await pg.screenshot({path:`${OUT}/fronteiras_hoje.png`});
 await pg.click('#legend [data-hv]');await pg.waitForTimeout(1600);
 const t1=await pg.textContent('#legend');await pg.screenshot({path:`${OUT}/fronteiras_epoca.png`});
 await pg.click('#legend [data-hv]');await pg.waitForTimeout(400);const t2=await pg.textContent('#legend');
 const ok=(c,m)=>console.log(c?'ok  ':'FALHOU',m);
 ok(/de hoje/.test(t0)&&/1650/.test(t0),'oferece as fronteiras de 1650');ok(/1650, aproximadas/.test(t1),'mostra as de 1650');ok(/mostra as fronteiras de hoje/.test(t2),'volta às de hoje');
 await pg.evaluate(()=>goStep(10));await pg.waitForTimeout(600);ok(await pg.evaluate(()=>document.querySelector('#legend').hidden||!/Fronteiras/i.test(document.querySelector('#legend').textContent)),'capítulo sem mapa de época não mostra o botão');
 console.log('erros',JSON.stringify(pg.errs));await b.close()})();
