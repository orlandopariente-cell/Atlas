// Fotografa cada trecho (beat) do modo filme para inspeção visual.
// node tests/filme.js <conto> <capítulos ex: 0,1,2 | todos> <D|M|U>   (U = ultrawide)
// Saída: tests/out/<conto>_<D|M>_<cap>_<beat>.png  (depois: python tests/folha.py "tests/out/tordesilhas_D_3_*.png" folha.png 3)
const {chromium,open,OUT}=require('./_base');
const [id='tordesilhas',caps='todos',dev='D']=process.argv.slice(2);
(async()=>{const b=await chromium.launch();const pg=await open(b,{mobile:dev==='M',wide:dev==='U',hash:id});
 await pg.click('[data-tts="cine"]');await pg.waitForTimeout(300);await pg.evaluate(()=>cinePause());
 const n=await pg.evaluate(()=>__atlas.ST.s.steps.length),list=caps==='todos'?[...Array(n).keys()]:caps.split(',').map(Number);
 for(const i of list){await pg.evaluate(i=>{goStep(i);cinePause()},i);await pg.waitForTimeout(300);
  const nb=await pg.evaluate(()=>__atlas.cineList(__atlas.storyStep()).length);
  for(let r=0;r<nb;r++){await pg.evaluate(r=>cineBeat(r),r);await pg.waitForTimeout(2900);await pg.screenshot({path:`${OUT}/${id}_${dev}_${i}_${r}.png`})}}
 console.log('erros',JSON.stringify(pg.errs));await b.close()})();
