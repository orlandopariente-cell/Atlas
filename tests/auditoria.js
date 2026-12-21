// Auditoria do modo filme sem olhar foto por foto: passa por todos os trechos dos contos e mede, na tela, se
//  - o lugar de que o texto fala (at) está fora da tela ou debaixo de uma janela;
//  - a janela do texto e a da imagem se cobrem, ou cobrem o player ou a legenda;
//  - uma janela cobre o nome de um lugar marcado naquele trecho;  - uma imagem não carregou.
// Uso: node tests/auditoria.js [U|D|M] [conto...]   (sem conto: todos, em 4 abas ao mesmo tempo)
const {chromium,open,OUT}=require('./_base');const fs=require('fs');
const a=process.argv.slice(2),dev=/^[UDM]$/.test(a[0])?a.shift():'U';
global.window={};require('../plantas.js');require('../stories.js');const ids=a.length?a:window.STORIES.map(s=>s.id);
(async()=>{const b=await chromium.launch(),R=[],fila=ids.slice();let beats=0;const errs=[];
 const trab=async()=>{const pg=await open(b,{wide:dev==='U',mobile:dev==='M'});await pg.emulateMedia({reducedMotion:'reduce'});// só as posições importam: sem pintar o mapa, a auditoria fica várias vezes mais rápida
  await pg.addInitScript(()=>{const P=CanvasRenderingContext2D.prototype;for(const k of ['fill','stroke','fillRect','strokeRect','fillText','strokeText','drawImage'])P[k]=()=>{}});
  await pg.reload();await pg.waitForFunction(()=>window.__atlas&&__atlas.byId.BRA);await pg.addStyleTag({content:'*{backdrop-filter:none!important;box-shadow:none!important;animation:none!important;transition:none!important}'});
  while(fila.length){const id=fila.shift();
   const r=await pg.evaluate(async id=>{const A=__atlas,out=[],z=ms=>new Promise(r=>setTimeout(r,ms)),fr=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));let n=0;
    openStory(id);await z(150);cineStart();cinePause();const sr=()=>document.querySelector('#stage').getBoundingClientRect(),q=s=>document.querySelector(s);
    const rel=el=>{if(!el||el.hidden||el.offsetParent===null)return null;const r=el.getBoundingClientRect(),o=sr();return r.width?{x:r.left-o.left,y:r.top-o.top,w:r.width,h:r.height}:null};
    const cob=(p,m)=>{const x=Math.max(0,Math.min(p.x+p.w,m.x+m.w)-Math.max(p.x,m.x)),y=Math.max(0,Math.min(p.y+p.h,m.y+m.h)-Math.max(p.y,m.y));return x*y/(m.w*m.h)};
    for(let i=0;i<A.ST.s.steps.length;i++){goStep(i);cinePause();const L=A.cineList(A.storyStep());
     for(let r=1;r<L.length;r++){n++;cineBeat(r);cinePause();for(let j=0;j<=r;j++)A.CIN.bt[j]=-1e9;A.CIN.last=performance.now();A.CIN.htEnd=0;q('#cHead').classList.remove('show');
      const im=q('#cImg img');if(im&&!q('#cImg').hidden&&!im.complete)await Promise.race([new Promise(k=>{im.onload=im.onerror=k}),z(9000)]);
      await fr();const w=(t,x)=>out.push([id,i,r-1,t,x||'']),S=sr(),T=rel(q('#cTxt')),I=rel(q('#cImg')),B=rel(q('#cBar')),G=rel(q('#legend')),p=A.CIN.ta&&A.xy(A.CIN.ta);
      if(I&&im&&!im.naturalWidth)w('imagem não carregou',im.src.split('/').slice(-2).join('/'));
      if(p){if(p[0]<0||p[1]<0||p[0]>S.width||p[1]>S.height)w('lugar fora da tela',p.map(Math.round)+'');else for(const [nm,X] of [['texto',T],['imagem',I],['player',B],['legenda',G]])if(X&&p[0]>X.x-2&&p[0]<X.x+X.w+2&&p[1]>X.y-2&&p[1]<X.y+X.h+2)w('lugar coberto por '+nm)}
      if(T&&I&&cob(T,I)>.02)w('texto cobre a imagem',cob(T,I).toFixed(2));if(T&&G&&cob(T,G)>.03)w('texto cobre a legenda');if(I&&G&&cob(I,G)>.03)w('imagem cobre a legenda');if(T&&B&&cob(T,B)>.03)w('texto cobre o player');
      if(T&&(T.x<0||T.y<0||T.x+T.w>S.width+1||T.y+T.h>S.height+1))w('texto sai da tela');if(q('#cTxt').scrollHeight>q('#cTxt').clientHeight+4)w('texto com rolagem');
      if(!A.CIN.center)for(const o of A.CIN.obs)if(o.wt>=20)for(const [nm,X] of [['texto',T],['imagem',I]])if(X&&cob(X,o)>.35)w(nm+' cobre um nome',[o.x,o.y,o.w].map(Math.round)+'')}}
    cineExit(true);closeStory();return {out,n}},id).catch(e=>({out:[[id,-1,-1,'FALHOU',e.message.slice(0,120)]],n:0}));
   R.push(...r.out);beats+=r.n}
  errs.push(...pg.errs);await pg.close()};
 await Promise.all([...Array(Math.min(4,ids.length))].map(trab));
 const C={};for(const x of R)C[x[3]]=(C[x[3]]||0)+1;console.log(beats,'trechos;',JSON.stringify(C));
 fs.writeFileSync(`${OUT}/auditoria_${dev}.json`,JSON.stringify(R));
 for(const x of R.filter(x=>!/cobre um nome/.test(x[3])))console.log(x.join(' · '));
 console.log('erros',JSON.stringify(errs));await b.close()})();
