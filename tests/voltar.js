// Voltar do primeiro trecho de um capítulo cai no último trecho do anterior; foto ampliada pausa no fim do trecho.
const {chromium,open}=require('./_base');
(async()=>{const b=await chromium.launch();const pg=await open(b,{hash:'canudos'});const ok=(c,m)=>console.log(c?'ok  ':'FALHA',m);
 await pg.click('[data-tts="cine"]');await pg.waitForTimeout(800);
 await pg.evaluate(()=>{cinePause();goStep(3);cineBeat(1)});await pg.waitForTimeout(300);
 await pg.keyboard.press('ArrowLeft');await pg.waitForTimeout(300);
 let r=await pg.evaluate(()=>[__atlas.ST.i,__atlas.CIN.k]);ok(r[0]===3&&r[1]===0,'← dentro do capítulo volta um trecho '+r);
 await pg.keyboard.press('ArrowLeft');await pg.waitForTimeout(500);
 r=await pg.evaluate(()=>[__atlas.ST.i,__atlas.CIN.k,__atlas.cineList(__atlas.storyStep()).length-1]);ok(r[0]===2&&r[1]===r[2],'← no 1º trecho cai no último do capítulo anterior '+r);
 await pg.keyboard.press('ArrowRight');await pg.waitForTimeout(500);
 r=await pg.evaluate(()=>[__atlas.ST.i,__atlas.CIN.k]);ok(r[0]===3&&r[1]===0,'→ no último trecho vai ao começo do próximo '+r);
 // foto: acha um trecho com imagem e toca
 const j=await pg.evaluate(()=>{for(let i=0;i<__atlas.ST.s.steps.length;i++){const L=__atlas.ST.s.steps[i].beats||[];const k=L.findIndex(x=>x.img&&!x.img.off);if(k>=0)return [i,k+1]}return null});
 await pg.evaluate(([i,k])=>{goStep(i);cinePause();cineBeat(k)},j);await pg.waitForTimeout(600);
 await pg.evaluate(()=>cinePlay());await pg.waitForTimeout(200);
 const k0=await pg.evaluate(()=>__atlas.CIN.k);
 r=await pg.evaluate(()=>{document.querySelector('#cImg [data-c="lb"]').click();return [__atlas.CIN.play,__atlas.CIN.hold]});ok(r[0]===true&&r[1]===true,'foto ampliada: o conto continua tocando '+r);
 await pg.waitForFunction(()=>!__atlas.CIN.play,null,{timeout:15000});
 r=await pg.evaluate(()=>[__atlas.CIN.k,__atlas.CIN.held]);ok(r[0]===k0&&r[1]===true,'pausa no fim do trecho, sem avançar '+r);
 await pg.click('#lb');await pg.waitForTimeout(300);
 r=await pg.evaluate(()=>__atlas.CIN.play);ok(r===true,'fechar a foto continua o conto');
 console.log('erros',JSON.stringify(pg.errs));await b.close()})();
