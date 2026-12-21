// Ilhas pequenas (ilhas.json): a Geórgia do Sul e Cabo Verde aparecem como terra e dizem o nome ao passar o mouse. Uso: node tests/ilhas.js
const {chromium}=require('playwright');const URL=process.env.ATLAS_URL||'http://localhost:8765/index.html';
(async()=>{const b=await chromium.launch();const ok=(n,v)=>{console.log((v?'ok    ':'FALHA ')+n);if(!v)process.exitCode=1};const errs=[];
 const um=async(n,lon,lat,k,re)=>{const p=await b.newPage({viewport:{width:1600,height:900}});p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>localStorage.setItem('atlas-v1','{"style":"minimal"}'));await p.goto(URL);await p.waitForFunction(()=>window.__atlas&&__atlas.byId&&__atlas.byId.BRA,null,{timeout:30000});
  await p.evaluate(([a,o,k])=>{setMode('explore');camTo(a,o,k)},[lon,lat,k]);await p.waitForTimeout(3500);const q=await p.evaluate(([a,o])=>{const q=__atlas.xy([a,o]),r=document.querySelector('canvas').getBoundingClientRect();return [q[0]+r.left,q[1]+r.top]},[lon,lat]);await p.mouse.move(q[0]-3,q[1]-3);await p.mouse.move(q[0],q[1]);await p.waitForTimeout(400);
  const t=await p.evaluate(()=>{const e=document.querySelector('#tip');return e&&e.style.display==='block'?e.textContent:''});ok(n+' ('+t+')',re.test(t));await p.screenshot({path:'tests/out/ilhas_'+n+'.png'});await p.close()};
 await Promise.all([um('georgia',-36.8,-54.35,40,/Geórgia do Sul/),um('caboverde',-23.63,15.08,30,/Cabo Verde/),um('elefante',-55.2,-61.13,40,/Elefante/)]);
 console.log('erros',JSON.stringify(errs));if(errs.length)process.exitCode=1;await b.close()})();
