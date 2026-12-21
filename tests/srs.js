// Repetição espaçada: joga algumas perguntas, confere a memória, o mapa de progresso e a revisão das perguntas dos contos.
const {chromium,open,OUT}=require('./_base');
(async()=>{const b=await chromium.launch();const pg=await open(b,{});
 await pg.evaluate(()=>setMode('quiz'));await pg.waitForTimeout(600);
 await pg.click('[data-qd="livre"]');await pg.click('[data-act="start"]');await pg.waitForTimeout(2500);
 const cv=await pg.$('#cv'),bb=await cv.boundingBox();
 for(let i=0;i<6;i++){ // acerta as pares, erra as ímpares
  await pg.evaluate(i=>{const t=__atlas.Q.target.properties.id;__atlas.qclick(i%2?(t==='BRA'?'ARG':'BRA'):t)},i);await pg.waitForTimeout(500);await pg.click('[data-act="next"]');await pg.waitForTimeout(1600)}
 const mem=await pg.evaluate(()=>JSON.parse(localStorage.getItem('atlas-srs')));console.log('memória',Object.keys(mem).length,JSON.stringify(Object.values(mem).map(r=>r.b)));
 await pg.click('[data-act="setup"]');await pg.waitForTimeout(500);await pg.click('[data-act="prog"]');await pg.waitForTimeout(800);
 await pg.screenshot({path:`${OUT}/srs_prog.png`});
 // pergunta de conto respondida agora vence hoje? Não: acerto adia 1 dia. Força vencimento para testar a revisão.
 await pg.evaluate(()=>{const m=JSON.parse(localStorage.getItem('atlas-srs'));m['c:paraguai:0']={b:1,n:1,w:0,d:0};m['c:canudos:1']={b:0,n:1,w:1,d:0};localStorage.setItem('atlas-srs',JSON.stringify(m))});
 await pg.reload();await pg.waitForTimeout(2500);await pg.evaluate(()=>setMode('quiz'));await pg.waitForTimeout(600);
 await pg.click('[data-act="rev"]');await pg.waitForTimeout(500);await pg.click('[data-rv="1"]');await pg.waitForTimeout(400);
 await pg.screenshot({path:`${OUT}/srs_rev.png`});
 console.log('erros',JSON.stringify(pg.errs));await b.close()})();
