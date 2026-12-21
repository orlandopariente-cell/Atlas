// Testa busca, progresso dos contos, alfinetes no globo, zoom no cursor, deslize, fichas e pacotes de imagens.
// node tests/recursos.js            (em 2560x1080; capturas em tests/out/rec_*.png)
// ATLAS_URL=http://localhost:8766/dist/index.html node tests/recursos.js   (a versão do artifact)
const {chromium,OUT}=require('./_base');
const URL0=process.env.ATLAS_URL||'http://localhost:8766/index.html';
(async()=>{
 const b=await chromium.launch();
 const pg=await b.newPage({viewport:{width:2560,height:1080}});
 const errs=[],falta=[];
 pg.on('pageerror',e=>errs.push(e.message));
 pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
 pg.on('response',r=>{if(r.status()>=400)falta.push(r.url())});
 let ok=true;
 const check=(c,m)=>{console.log(c?'ok  ':'FALHOU',m);ok=ok&&!!c};
 const w=t=>pg.waitForTimeout(t),snap=n=>pg.screenshot({path:OUT+'/rec_'+n+'.png'}),ev=f=>pg.evaluate(f);
 await pg.goto(URL0);
 await pg.waitForFunction(()=>!document.querySelector('#load'));
 await w(2500);await snap('menu');

 // busca
 const busca=async q=>{await pg.fill('#q','');await pg.type('#q',q);await w(150);return pg.$$eval('#qres button b',L=>L.map(x=>x.textContent))};
 await pg.keyboard.press('/');
 check(await ev(()=>document.activeElement.id==='q'),'tecla / abre a busca');
 let r=await busca('pari');check(r.includes('França'),'capital acha o país: '+r.slice(0,3));await snap('busca');
 r=await busca('titanic');check((r[0]||'').includes('Titanic'),'conto: '+r.slice(0,3));
 r=await busca('1914');check(r.some(x=>/1914/.test(x)),'ano: '+r.slice(0,4));
 r=await busca('ormuz');check(r.length>1,'estreito e conto: '+r.slice(0,4));
 r=await busca('xyzxyz');check(r.length===0,'busca sem resultado');
 await busca('japa');await pg.keyboard.press('Enter');await w(1800);
 check(await ev(()=>__atlas.S.sel&&__atlas.S.sel.properties.id==='JPN'),'Enter abre a ficha');
 check(await ev(()=>/milhões/.test(document.querySelector('#pc').textContent)),'ficha com população');await snap('ficha');

 // fichas
 await busca('brasil');await pg.keyboard.press('Enter');await w(1800);await snap('ficha_brasil');
 check((await pg.$$('[data-cst]')).length>1,'ficha do Brasil com contos ligados');
 await pg.click('[data-cmpa]');await w(500);
 check(await ev(()=>__atlas.S.mode==='cmp'&&!__atlas.S.sel),'comparar a partir da ficha');await snap('comparar');

 // contos: filtro, progresso e volta ao capítulo
 await ev(()=>setMode('story'));await w(1500);await snap('contos');
 await pg.fill('#sflt','brasil');await w(200);
 const nf=(await pg.$$('#sgr [data-pick]')).length;check(nf>0&&nf<46,'filtro: '+nf+' contos');
 await pg.fill('#sflt','');await w(200);
 await pg.click('[data-pick="titanic"]');await w(2200);await snap('contos_titanic');
 await ev(()=>openStory('titanic',3));await w(1500);await ev(()=>closeStory());await w(800);
 check(/Continuar do capítulo 4/.test(await pg.textContent('#pc')),'continua de onde parou');
 await ev(()=>goMenu());await w(500);
 check(/Continue de onde parou/.test(await pg.textContent('#pc')),'menu oferece continuar');await snap('menu_continuar');
 await pg.click('.nxt [data-story="titanic"]');await w(2500);
 check(await ev(()=>__atlas.ST.i===3&&__atlas.CIN.on),'menu volta ao capítulo 4, em filme');
 await ev(()=>goStep(__atlas.ST.s.steps.length-1));await w(400);await ev(()=>cineFinish());await w(400);
 check(await ev(()=>JSON.parse(localStorage['atlas-contos']).titanic.d===1),'fim marca o conto como visto');
 await ev(()=>closeStory());await w(600);
 check(/✓ Visto/.test(await pg.textContent('#pc')),'lista mostra "Visto"');
 await ev(()=>setMode('time'));await w(1200);await snap('tempo');

 // zoom no cursor: o lugar debaixo do cursor fica debaixo dele
 const top=await ev(()=>document.querySelector('#stage').getBoundingClientRect().top);
 const sob=()=>pg.evaluate(y=>unproj(1700,y),500-top);
 for(const v of ['globo','mapa']){
  await ev(()=>goMenu());if(v==='mapa')await pg.click('#vMap');await w(2500);
  await pg.mouse.move(1700,500);const p0=await sob();
  for(let i=0;i<6;i++){await pg.mouse.wheel(0,-200);await w(60)}
  await w(300);const p1=await sob(),d=p0&&p1?Math.hypot(p0[0]-p1[0],p0[1]-p1[1]):99;
  check(d<1.2,'roda do mouse no '+v+': desvio de '+d.toFixed(2)+'°');await snap('zoom_'+v);
 }
 const lon=()=>ev(()=>__atlas.S.lon),l0=await lon();
 await pg.mouse.move(1700,500);await pg.mouse.down();
 for(let i=1;i<6;i++){await pg.mouse.move(1700+i*40,500);await w(16)}
 await pg.mouse.up();const l1=await lon();await w(900);const l2=await lon();
 check(l1!==l0&&Math.abs(l2-l1)>.05,'mapa desliza ao soltar ('+(l1-l0).toFixed(1)+'° arrastando, '+(l2-l1).toFixed(1)+'° depois)');
 await w(1500);const l3=await lon();await w(400);check(await lon()===l3,'e para');

 // a barra de cima não se sobrepõe em janelas estreitas, com as projeções à vista
 for(const [vw,vh] of [[1024,768],[820,700],[1280,860]]){
  await pg.setViewportSize({width:vw,height:vh});await w(300);
  const [a,c]=await ev(()=>['#q','#layersBtn'].map(s=>{const r=document.querySelector(s).getBoundingClientRect();return [r.left,r.right]}));
  check(a[1]<=c[0]&&a[1]-a[0]>90&&c[1]<=vw,'barra de cima em '+vw+' px: busca '+a.map(Math.round)+', aparência '+c.map(Math.round));await snap('barra_'+vw);
 }
 await pg.setViewportSize({width:2560,height:1080});await w(300);

 // imagens
 await ev(()=>openStory('muro',2));await w(3000);
 const im=await pg.$$eval('#pc figure img',L=>L.map(x=>[x.complete&&x.naturalWidth>5,x.src.slice(0,5)]));
 check(im.length&&im.every(x=>x[0]),'imagens do capítulo carregam '+JSON.stringify(im));
 check(!falta.length,'nenhum arquivo faltando '+falta.slice(0,3));
 check(!errs.length,'sem erros de JavaScript '+JSON.stringify(errs.slice(0,4)));
 await b.close();process.exit(ok?0:1);
})().catch(e=>{console.error('FALHOU',e.message);process.exit(1)});
