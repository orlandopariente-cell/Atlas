// Projeção azimutal e "arrastar país" da demonstração. Fotos em tests/out/proj_*.png
const {chromium,open,OUT}=require('./_base');
(async()=>{const b=await chromium.launch();const errs=[];
 for(const [tag,o] of [['D',{}],['M',{mobile:true}]]){
  const pg=await open(b,o);
  await pg.click('#menuBtn').catch(()=>{});await pg.waitForTimeout(300);
  await pg.click('#vMap');await pg.waitForTimeout(1800);
  await pg.click('[data-proj="azi"]');await pg.waitForTimeout(4200);
  await pg.screenshot({path:`${OUT}/proj_${tag}_azi1.png`});
  await pg.click('#aziBox [data-az="0"]');await pg.waitForTimeout(3200);
  await pg.screenshot({path:`${OUT}/proj_${tag}_azi2.png`});
  console.log(tag,'key',await pg.evaluate(()=>__atlas.key));
  await pg.click('[data-proj="mercator"]');await pg.waitForTimeout(4500);
  console.log(tag,'key',await pg.evaluate(()=>__atlas.key));
  await pg.click('#menuBtn');await pg.waitForTimeout(500);
  await pg.evaluate(()=>setMode('demo'));await pg.waitForTimeout(1500);
  await pg.click('[data-dj="4"]');await pg.waitForTimeout(4500);
  await pg.screenshot({path:`${OUT}/proj_${tag}_drag1.png`});
  const a=await pg.evaluate(()=>{const f=__atlas.byId.GRL;return __atlas.xy(f.lp)}),cv=await pg.$('#cv'),bb=await cv.boundingBox();
  const target=await pg.evaluate(()=>__atlas.xy([-20,5]));
  await pg.mouse.move(bb.x+a[0],bb.y+a[1]);await pg.mouse.down();
  for(let i=1;i<=20;i++){await pg.mouse.move(bb.x+a[0]+(target[0]-a[0])*i/20,bb.y+a[1]+(target[1]-a[1])*i/20);await pg.waitForTimeout(20)}
  await pg.mouse.up();await pg.waitForTimeout(600);
  console.log(tag,'DG',JSON.stringify(await pg.evaluate(()=>__atlas.DG)));
  await pg.screenshot({path:`${OUT}/proj_${tag}_drag2.png`});
  await pg.click('[data-dg="BRA"]');await pg.waitForTimeout(300);
  await pg.click('[data-dj="6"]');await pg.waitForTimeout(6000);
  await pg.screenshot({path:`${OUT}/proj_${tag}_demoazi.png`});
  errs.push(...pg.errs);await pg.close()}
 console.log('erros',JSON.stringify(errs));await b.close()})();
