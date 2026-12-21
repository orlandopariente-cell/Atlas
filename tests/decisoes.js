// "O que você faria?": no filme (para, escolhe, continua, pula), no modo Ler e no menu Jogar. Fotos em tests/out/dec_*.png
// Uso: node tests/decisoes.js [U|D|M]   (três páginas em paralelo)
const {chromium,open,OUT}=require('./_base');const arg=process.argv[2]||'D';
(async()=>{const b=await chromium.launch();const errs=[];const op=()=>open(b,{wide:arg==='U',mobile:arg==='M'});
 const ok=(n,v)=>{console.log(v?'ok   ':'FALHA',n);if(!v)process.exitCode=1};
 const filme=async()=>{const pg=await op(),ev=(f,a)=>pg.evaluate(f,a),w=t=>pg.waitForTimeout(t),gate=()=>ev(()=>!document.querySelector('#cDec').hidden);
  await ev(()=>{openStory('muro');cineStart();cinePause();goStep(2);cinePause();cineBeat(2)});await w(400);await ev(()=>cineNext());await w(2600);
  ok('o filme para na decisão',await gate());await pg.screenshot({path:`${OUT}/dec_${arg}_1filme.png`});
  ok('a pausa não solta o filme',await ev(()=>{cinePlay();return !!__atlas.CIN.gate&&__atlas.CIN.k===2}));
  await pg.click('#cDec [data-dc="1"]');await w(400);await pg.screenshot({path:`${OUT}/dec_${arg}_2resposta.png`});
  ok('mostra o que foi feito',await ev(()=>document.querySelector('#cDec .dcw')&&document.querySelectorAll('#cDec .dco.hi').length===1));
  await pg.click('#cDec [data-dcgo]');await w(300);ok('continua no trecho seguinte',!(await gate())&&await ev(()=>__atlas.CIN.k>=3));
  await ev(()=>{cinePause();cineBeat(2);cineNext()});ok('não pergunta de novo na mesma sessão',!(await gate()));
  await ev(()=>{openStory('diad');cineStart();goStep(4);cineBeat(1);cineNext()});ok('para no Dia D',await gate());await ev(()=>cineNext());ok('avançar pula a decisão',!(await gate())&&await ev(()=>__atlas.CIN.k===2));
  await ev(()=>{openStory('lua');goStep(8);cineBeat(1);cineNext()});ok('sair fecha a decisão',await gate()&&await ev(()=>{cineExit();return document.querySelector('#cDec').hidden&&!__atlas.CIN.gate}));errs.push(...pg.errs);await pg.close()};
 const ler=async()=>{const pg=await op(),ev=(f,a)=>pg.evaluate(f,a);await ev(()=>{openStory('napoleao');goStep(5)});await pg.waitForTimeout(700);
  ok('decisão no modo Ler',await ev(()=>!!document.querySelector('#pc .dcx')));await pg.click('#pc [data-dc="0"]');await ev(()=>document.querySelector('.dcx').scrollIntoView());await pg.waitForTimeout(300);
  await pg.screenshot({path:`${OUT}/dec_${arg}_3ler.png`});errs.push(...pg.errs);await pg.close()};
 const jogo=async()=>{const pg=await op(),ev=(f,a)=>pg.evaluate(f,a);await ev(()=>goMenu('jog'));await pg.click('[data-menu="dec"]');await pg.waitForTimeout(500);await pg.screenshot({path:`${OUT}/dec_${arg}_4lista.png`});
  await pg.click('[data-dv="anibal:7"]');await pg.waitForTimeout(2600);await pg.click('#pc [data-dc="0"]');await pg.waitForTimeout(700);await pg.screenshot({path:`${OUT}/dec_${arg}_5jogo.png`});
  await pg.click('[data-dv=""]');ok('a lista marca as decididas',await ev(()=>document.querySelector('.sub').textContent.includes('1 de')));errs.push(...pg.errs);await pg.close()};
 await Promise.all([filme(),ler(),jogo()]);console.log('erros',JSON.stringify(errs));if(errs.length)process.exitCode=1;await b.close()})();
