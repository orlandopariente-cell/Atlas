// Monta em dist/ a versão do artifact, que aceita no máximo 512 arquivos: as imagens dos contos vão juntas,
// um pacote por pasta (img/<pasta>.json, com {"nome.jpg": base64}). O index.html recebe a lista das pastas em
// window.IMG_PACOTES; sem ela (GitHub, servidor local), o app usa os arquivos soltos.
// Uso: node build/artifact.js            (dist/ é refeita do zero; não vai para o git)
const fs=require('fs'),path=require('path');
const R=path.join(__dirname,'..'),D=path.join(R,'dist'),at=(...p)=>path.join(R,...p);
global.window={};require(at('plantas.js'));require(at('stories.js'));require(at('extras.js'));
const used={},solo=new Set();
for(const s of window.STORIES){if(s.cover)solo.add(s.cover);for(const st of s.steps)for(const x of st.img||[]){const m=/^img\/([^/]+)\/([^/]+)$/.exec(x.f);if(!m)throw Error('caminho inesperado: '+x.f);(used[m[1]]=used[m[1]]||new Set()).add(m[2])}}
for(const k in window.PESSOAS||{})for(const x of window.PESSOAS[k])(used.rostos=used.rostos||new Set()).add(x.f+'.jpg');
if(window.THUMBS)solo.add(window.THUMBS.f);
fs.rmSync(D,{recursive:true,force:true});
const copy=f=>{fs.mkdirSync(path.dirname(path.join(D,f)),{recursive:true});fs.copyFileSync(at(f),path.join(D,f))};
['countries.json','countries10.json','countries50.json','states.json','flags.json','flags.png','flagsg.json','flagsg.png','geo.json','rivers.json','relief.json','climate.json','ilhas.json','extras.js','plantas.js','stories.js'].forEach(copy);
fs.readdirSync(at('hist')).filter(f=>/^pacote-\d+\.json$/.test(f)).forEach(f=>copy('hist/'+f));
copy('hist/LEIAME.md');
solo.forEach(copy);
let big=0,n=0;const packs=Object.keys(used).sort();
for(const k of packs){const o={};for(const f of [...used[k]].sort()){o[f]=fs.readFileSync(at('img',k,f)).toString('base64');n++}
 const t=JSON.stringify(o);fs.writeFileSync(path.join(D,'img',k+'.json'),t);big=Math.max(big,t.length)}
const h=fs.readFileSync(at('index.html'),'utf8'),tag='<script src="stories.js';
if(h.split(tag).length!==2)throw Error('não achei a linha de stories.js no index.html');
fs.writeFileSync(path.join(D,'index.html'),h.replace(tag,`<script>window.IMG_PACOTES=${JSON.stringify(packs)}</script>\n${tag}`));
const all=[];(function walk(d){for(const e of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,e.name);e.isDirectory()?walk(p):all.push([path.relative(D,p).split(path.sep).join('/'),fs.statSync(p).size])}})(D);
const tot=all.reduce((a,x)=>a+x[1],0);
console.log(`${all.length} arquivos (limite: 512), ${(tot/1048576).toFixed(1)} MB; ${n} imagens em ${packs.length} pacotes, o maior com ${(big/1048576).toFixed(1)} MB`);
if(all.length>512||all.some(x=>x[1]>32*1048576)){console.error('PASSOU DO LIMITE');process.exit(1)}
