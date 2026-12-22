// Menu de três portas, trilhas e curiosidades: percorre as telas e fotografa em tests/out/menu_*.png
// Uso: node tests/menu.js [U|D|M] [so-curio]   (as páginas abrem em paralelo)
const {chromium,open,OUT}=require('./_base');const arg=process.argv[2]||'D';
(async()=>{const b=await chromium.launch();const errs=[];const op=()=>open(b,{wide:arg==='U',mobile:arg==='M'});
 const ok=(n,v)=>console.log(v?'ok   ':'FALHA',n);
 const telas=async()=>{const pg=await op(),w=t=>pg.waitForTimeout(t),snap=n=>pg.screenshot({path:`${OUT}/menu_${arg}_${n}.png`}),ev=(f,a)=>pg.evaluate(f,a);
  await ev(()=>goMenu());await w(500);await snap('0home');ok('três portas',await ev(()=>document.querySelectorAll('.door').length===3));ok('conto e curiosidade do dia',await ev(()=>document.querySelectorAll('.tday').length===2));
  for(const d of ['ler','exp','jog']){await ev(()=>goMenu());await pg.click(`[data-door="${d}"]`);await w(400);await snap('1'+d)}
  await ev(()=>goMenu('ler'));await pg.click('[data-menu="trail"]');await w(400);await snap('2trilhas');ok('trilhas na lista',await ev(()=>document.querySelectorAll('.tri').length===TRILHAS.length));
  await pg.click('[data-tr="formato"]');await w(2600);await snap('3trilha');await pg.click('[data-tr=""]');await pg.click('[data-tr="ligado"]');await w(2600);await snap('3trilha2');
  await pg.click('.trs [data-story="seda"]');await w(900);await ev(()=>{cineExit(true);goStep(__atlas.ST.s.steps.length-1)});await w(600);
  ok('próximo da trilha no fim do conto',await ev(()=>document.querySelector('.nxt').textContent.includes('Conto 2 de '+TRILHAS.find(t=>t.id==='ligado').s.length)));await ev(()=>document.querySelector('.nxt').scrollIntoView());await snap('4proximo');
  await ev(()=>closeStory());ok('voltar leva à porta',await ev(()=>{document.querySelector('.back').click();return document.querySelector('#pc h2').textContent==='Histórias'}));errs.push(...pg.errs);await pg.close()};
 const curio=async(r,n)=>{const pg=await op();const ids=await pg.evaluate(()=>CURIO.map(c=>c.id));
  for(let i=r;i<ids.length;i+=n){await pg.evaluate(id=>curioGo(id),ids[i]);await pg.waitForTimeout(4300);await pg.screenshot({path:`${OUT}/curio_${arg}_${String(i).padStart(2,'0')}_${ids[i]}.png`})}
  await pg.evaluate(()=>goMenu());errs.push(...pg.errs);await pg.close()};
 await Promise.all([...(process.argv[3]?[]:[telas()]),...[0,1,2,3,4].map(r=>curio(r,5))]);
 console.log('erros',JSON.stringify(errs));await b.close()})();
