// Velocidade: tempo de abertura, bytes baixados e tempo de cada quadro com o mapa em movimento, em várias situações.
// Uso: node tests/velocidade.js   (números de um Chromium sem placa de vídeo: servem para comparar antes e depois, não como valor absoluto)
const {chromium,open}=require('./_base');
(async()=>{const b=await chromium.launch();const pg=await open(b,{wide:true});
 let bytes=0,n=0;const L=[];pg.on('response',async r=>{try{const u=r.url();if(!u.startsWith('http://localhost'))return;const x=(await r.body()).length;bytes+=x;n++;L.push([Math.round(x/1024),u.split('/').slice(3).join('/')])}catch(e){}});
 const t0=Date.now();await pg.reload();await pg.waitForFunction(()=>!document.querySelector('#load')&&window.__atlas&&__atlas.byId.BRA);
 console.log('abertura',Date.now()-t0,'ms');await pg.waitForTimeout(1500);console.log('arquivos',n,'KB',Math.round(bytes/1024),L.sort((a,b)=>b[0]-a[0]).slice(0,9).map(x=>x.join(' ')).join(' | '));
 const run=async(nome,pre,lon,lat,k)=>{await pg.evaluate(pre||'0');await pg.evaluate(([a,b,c])=>__atlas.cam(a,b,c),[lon,lat,k]);await pg.waitForTimeout(2200);
  const r=await pg.evaluate(async([a,b,c])=>{const T=[];let go=true,last=performance.now();const f=t=>{const n=performance.now();T.push(n-last);last=n;if(go)requestAnimationFrame(f)};requestAnimationFrame(f);
   __atlas.cam(a+25/Math.sqrt(c),b+6/Math.sqrt(c),c*1.15);await new Promise(r=>setTimeout(r,1500));go=false;T.shift();T.sort((x,y)=>x-y);return {q:T.length,med:T[T.length>>1],p95:T[Math.floor(T.length*.95)]}},[lon,lat,k]);
  console.log(nome.padEnd(26),'quadros',String(r.q).padStart(3),'mediana',r.med.toFixed(1).padStart(6),'ms  p95',r.p95.toFixed(1),'ms')};
 await run('globo inteiro','',-40,0,1);await run('Europa k=4','',10,48,4);await run('Itália k=20','',12,42,20);
 await run('Brasil com estados k=3',"document.querySelector('#tStates').click()",-52,-14,3);
 await run('rios k=3',"document.querySelector('#tRios').click()",-60,-8,3);
 await run('rios + relevo k=3',"document.querySelector('#tRelevo').click()",-60,-8,3);
 await run('rios + relevo + clima k=1',"document.querySelector('#tClima').click()",-60,-8,1);
 console.log('erros',JSON.stringify(pg.errs));await b.close()})();
