// Fronteiras na história: abre o modo, percorre alguns anos e clica num território. Fotos em tests/out/hist_*.png
// Uso: node tests/hist.js [U|M]
const {chromium,open,OUT}=require('./_base');const arg=process.argv[2]||'D';
(async()=>{const b=await chromium.launch();const pg=await open(b,{wide:arg==='U',mobile:arg==='M'});
 await pg.evaluate(()=>setMode('hist'));await pg.waitForTimeout(2500);
 for(const [i,cam] of [[2,[25,38,2.2]],[8,[80,45,1.3]],[11,[-60,-10,1.6]],[18,[15,5,1.6]],[20,[20,48,3]],[24,[20,5,1.6]]]){
  await pg.evaluate(([i,cam])=>{document.querySelector(`[data-hj="${i}"]`).click();__atlas.cam(...cam)},[i,cam]);await pg.waitForTimeout(3200);
  if(i===20){const cv=await pg.$('#cv'),bb=await cv.boundingBox();const p=await pg.evaluate(()=>__atlas.xy([20,48]));await pg.mouse.click(bb.x+p[0],bb.y+p[1]);await pg.waitForTimeout(500)}
  await pg.screenshot({path:`${OUT}/hist_${arg}_${i}.png`})}
 console.log('erros',JSON.stringify(pg.errs));await b.close()})();
