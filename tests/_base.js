// Base dos testes: abre o atlas num Chromium do Playwright, com voz falsa (as falas terminam sozinhas).
// Uso: rode um servidor na pasta do projeto (python -m http.server 8765) e depois: node tests/<teste>.js
const {chromium,devices}=require('playwright');const fs=require('fs'),path=require('path');
const ROOT=path.join(__dirname,'..'),URL=process.env.ATLAS_URL||'http://localhost:8765/index.html';
const OUT=path.join(__dirname,'out');fs.mkdirSync(OUT,{recursive:true});
// se o d3 estiver instalado em build/node_modules, usa a cópia local (não depende da internet)
const D3=path.join(ROOT,'build/node_modules/d3/dist/d3.min.js');
// wide: 'U' = monitor ultrawide (2560x1080)
async function open(b,{mobile=false,scheme='light',hash='',wide=false}={}){
 const opt=mobile?{...devices['iPhone 13'],colorScheme:scheme}:{viewport:wide?{width:2560,height:1080}:{width:1280,height:860},colorScheme:scheme};
 const pg=await b.newPage(opt);pg.errs=[];pg.on('pageerror',e=>pg.errs.push(e.message));
 await pg.addInitScript(()=>{window.__said=[];const S=window.speechSynthesis;if(!S)return;S.speak=u=>{__said.push(u.text);setTimeout(()=>{u.onstart&&u.onstart();setTimeout(()=>u.onend&&u.onend(),60)},5)};S.cancel=()=>{}});
 if(fs.existsSync(D3)){const body=fs.readFileSync(D3);await pg.route('**/d3.min.js',r=>r.fulfill({body,contentType:'application/javascript'}))}
 await pg.goto(URL+(hash?'#'+hash:''));await pg.evaluate(()=>localStorage.clear());await pg.reload();
 // espera o mapa carregar de verdade (com o computador ocupado, um tempo fixo não basta)
 await pg.waitForFunction(()=>window.__atlas&&__atlas.byId&&__atlas.byId.BRA,null,{timeout:60000});await pg.waitForTimeout(2500);
 return pg;
}
module.exports={chromium,open,OUT};
