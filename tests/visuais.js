// Batalhas em movimento, contadores, personagens e dois mapas lado a lado. Fotos em tests/out/vis_*.png
// Uso: node tests/visuais.js [U|D|M]
const {chromium,open,OUT}=require('./_base');const arg=process.argv[2]||'U';
(async()=>{const b=await chromium.launch();const errs=[];const ok=(n,v)=>{console.log(v?'ok   ':'FALHA',n);if(!v)process.exitCode=1};
 const op=()=>open(b,{wide:arg==='U',mobile:arg==='M'}),foto=(pg,n)=>pg.screenshot({path:`${OUT}/vis_${arg}_${n}.png`});
 const bat=(id,i,ks)=>async()=>{const pg=await op();await pg.evaluate(([id,i,k])=>{openStory(id);cineStart();cinePause();goStep(i);cinePause();cineBeat(k)},[id,i,ks[0]]);
  for(const k of ks){await pg.evaluate(k=>{cineBeat(k+1);cinePause()},k);await pg.waitForTimeout(k===ks[0]?4200:1500);await foto(pg,`bat_${id}${i}_${k}a`);await pg.waitForTimeout(k===ks[0]?5200:5000);await foto(pg,`bat_${id}${i}_${k}b`)}errs.push(...pg.errs);await pg.close()};
 const cnt=async()=>{const pg=await op(),v=()=>pg.evaluate(()=>[...document.querySelectorAll('#cCnt b')].map(x=>x.textContent).join('|'));
  await pg.evaluate(()=>{openStory('magalhaes');cineStart();cinePause();goStep(9);cinePause();cineBeat(1)});await pg.waitForTimeout(2800);const a=await v();await pg.evaluate(()=>{cineBeat(6);cinePause()});await pg.waitForTimeout(3200);const c=await v();console.log(a,'→',c);ok('o contador corre até 18 homens',a==='1|60'&&c==='1|18');await foto(pg,'cnt_magalhaes');
  await pg.evaluate(()=>{openStory('napoleao');cineStart();cinePause();goStep(4);cinePause();cineBeat(1)});await pg.waitForTimeout(3000);await foto(pg,'pes_kutuzov');ok('cartão do Kutuzov',await pg.evaluate(()=>/Kutuzov/.test((document.querySelector('#cTxt .pe')||{}).textContent||'')||document.querySelector('#cImg img').src.includes('kutuzov')));
  await pg.evaluate(()=>{goStep(5);cinePause();cineBeat(3)});await pg.waitForTimeout(3000);await foto(pg,'pes_czar');await pg.evaluate(()=>{cineExit();goStep(1)});await pg.waitForTimeout(2500);ok('personagens no modo Ler',await pg.evaluate(()=>document.querySelectorAll('.pes.ler .pe').length>=2));await foto(pg,'pes_ler');errs.push(...pg.errs);await pg.close()};
 const lado=async()=>{if(arg==='M')return;const pg=await op();await pg.evaluate(()=>setMode('hist'));await pg.waitForTimeout(1500);await pg.evaluate(()=>{document.querySelectorAll('#hbar [data-hj]').forEach(b=>{if(b.textContent.trim()==='1914')b.click()})}).catch(()=>{});await pg.waitForTimeout(800);await pg.click('[data-split]');await pg.waitForTimeout(600);await pg.evaluate(()=>camTo(15,48,4));await pg.waitForTimeout(2500);await foto(pg,'lado_hist');
  await pg.evaluate(()=>setMode('explore'));await pg.waitForTimeout(500);ok('sair volta a um mapa só',await pg.evaluate(()=>!document.querySelector('#where').hidden));
  await pg.evaluate(()=>{openStory('napoleao');cineStart();cinePause();goStep(9);cinePause();cineBeat(2);cinePause()});await pg.waitForTimeout(3500);await foto(pg,'lado_conto');errs.push(...pg.errs);await pg.close()};
 await Promise.all([bat('anibal',6,[1,2,3,4])(),bat('alexandre',5,[1,2])(),bat('anibal',8,[3,4])(),cnt(),lado()]);
 console.log('erros',JSON.stringify(errs));if(errs.length)process.exitCode=1;await b.close()})();
