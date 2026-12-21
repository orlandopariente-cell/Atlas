// Fotos da lista de contos e do quiz, nos temas claro e escuro, no computador e no celular.
const {chromium,open,OUT}=require('./_base');
(async()=>{const b=await chromium.launch();const errs=[];
 for(const mobile of [false,true])for(const scheme of ['light','dark']){const tag=(mobile?'M':'D')+'_'+scheme;
  let pg=await open(b,{mobile,scheme});await pg.evaluate(()=>setMode('story'));await pg.waitForTimeout(800);await pg.screenshot({path:`${OUT}/lista_${tag}.png`});errs.push(...pg.errs);await pg.close();
  pg=await open(b,{mobile,scheme,hash:'tordesilhas'});await pg.evaluate(()=>goStep(__atlas.ST.s.steps.length-1));await pg.waitForTimeout(800);
  await pg.click('[data-qz="0:0"]');await pg.waitForTimeout(200);await pg.evaluate(()=>document.querySelector('.squiz').scrollIntoView());await pg.waitForTimeout(200);
  await pg.screenshot({path:`${OUT}/quiz_${tag}.png`});errs.push(...pg.errs);await pg.close()}
 console.log('erros',JSON.stringify(errs));await b.close()})();
