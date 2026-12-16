// Testa o fluxo do modo filme: tocar, avançar sozinho, fim do conto, quiz, teclado, troca de voz e velocidade.
// node tests/fluxo.js [conto]
const {chromium,open,OUT}=require('./_base');const id=process.argv[2]||'tordesilhas';
(async()=>{const b=await chromium.launch();const pg=await open(b,{hash:id});let ok=true;const check=(c,m)=>{console.log(c?'ok  ':'FALHOU',m);ok=ok&&c};
 check(!!await pg.$('[data-tts="cine"]'),'botão "Assistir" no capítulo de abertura');
 await pg.click('[data-tts="cine"]');await pg.waitForTimeout(12000);
 const st=await pg.evaluate(()=>[__atlas.ST.i,__atlas.CIN.k,__atlas.CIN.play]);check(st[0]>0||st[1]>2,'o filme avança sozinho ('+st.join(',')+')');
 await pg.click('[data-c="set"]');await pg.waitForTimeout(300);check(await pg.$eval('#cSet',e=>!e.hidden),'painel de voz e velocidade abre no filme');await pg.screenshot({path:OUT+'/fluxo_voz.png'});
 await pg.click('#cSet [data-tts="r:1.5"]');await pg.waitForTimeout(200);check(await pg.$eval('#cSet .rts .on',e=>e.textContent)==='1,5×','velocidade 1,5× marcada');
 await pg.click('[data-c="set"]');
 await pg.keyboard.press('Space');check(await pg.evaluate(()=>!__atlas.CIN.play),'espaço pausa');
 await pg.evaluate(()=>{goStep(__atlas.ST.s.steps.length-1);cinePlay()});
 for(let k=0;k<80;k++){if(await pg.evaluate(()=>__atlas.CIN.done))break;await pg.waitForTimeout(500)}
 check(await pg.evaluate(()=>__atlas.CIN.done),'chega ao "Fim do conto"');await pg.screenshot({path:OUT+'/fluxo_fim.png'});
 await pg.click('[data-c="quiz"]');await pg.waitForTimeout(1200);check(await pg.evaluate(()=>!document.body.classList.contains('cine')),'"Teste sua memória" sai do filme e mostra o quiz');
 await pg.click('[data-qz="0:0"]');await pg.waitForTimeout(300);await pg.screenshot({path:OUT+'/fluxo_quiz.png'});
 await pg.click('[data-tts="cine"]');await pg.waitForTimeout(400);await pg.keyboard.press('Escape');await pg.waitForTimeout(300);check(await pg.evaluate(()=>!document.body.classList.contains('cine')),'Esc sai do filme');
 check(pg.errs.length===0,'sem erros de JavaScript '+JSON.stringify(pg.errs));
 await b.close();process.exit(ok?0:1)})();
