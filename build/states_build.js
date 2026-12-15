const fs=require("fs");const d=JSON.parse(fs.readFileSync("../states.json"));
// sigla: [nome, capital, região, população Censo 2022 (milhões), área km² (IBGE, aprox.), gentílico]
const I={
AC:["Acre","Rio Branco","Norte",0.83,164123,"acriano"],AL:["Alagoas","Maceió","Nordeste",3.13,27830,"alagoano"],
AP:["Amapá","Macapá","Norte",0.73,142470,"amapaense"],AM:["Amazonas","Manaus","Norte",3.94,1559256,"amazonense"],
BA:["Bahia","Salvador","Nordeste",14.14,564760,"baiano"],CE:["Ceará","Fortaleza","Nordeste",8.79,148894,"cearense"],
DF:["Distrito Federal","Brasília","Centro-Oeste",2.82,5760,"brasiliense"],ES:["Espírito Santo","Vitória","Sudeste",3.83,46074,"capixaba"],
GO:["Goiás","Goiânia","Centro-Oeste",7.06,340203,"goiano"],MA:["Maranhão","São Luís","Nordeste",6.78,329651,"maranhense"],
MT:["Mato Grosso","Cuiabá","Centro-Oeste",3.66,903207,"mato-grossense"],MS:["Mato Grosso do Sul","Campo Grande","Centro-Oeste",2.76,357146,"sul-mato-grossense"],
MG:["Minas Gerais","Belo Horizonte","Sudeste",20.54,586514,"mineiro"],PA:["Pará","Belém","Norte",8.12,1245870,"paraense"],
PB:["Paraíba","João Pessoa","Nordeste",3.97,56467,"paraibano"],PR:["Paraná","Curitiba","Sul",11.44,199298,"paranaense"],
PE:["Pernambuco","Recife","Nordeste",9.06,98068,"pernambucano"],PI:["Piauí","Teresina","Nordeste",3.27,251756,"piauiense"],
RJ:["Rio de Janeiro","Rio de Janeiro","Sudeste",16.05,43750,"fluminense"],RN:["Rio Grande do Norte","Natal","Nordeste",3.30,52809,"potiguar"],
RS:["Rio Grande do Sul","Porto Alegre","Sul",10.88,281707,"gaúcho"],RO:["Rondônia","Porto Velho","Norte",1.58,237765,"rondoniense"],
RR:["Roraima","Boa Vista","Norte",0.64,223644,"roraimense"],SC:["Santa Catarina","Florianópolis","Sul",7.61,95730,"catarinense"],
SP:["São Paulo","São Paulo","Sudeste",44.41,248219,"paulista"],SE:["Sergipe","Aracaju","Nordeste",2.21,21938,"sergipano"],
TO:["Tocantins","Palmas","Norte",1.51,277424,"tocantinense"]};
const pts=d.map(f=>{const s=new Set();const walk=a=>typeof a[0]=="number"?s.add(a[0]+","+a[1]):a.forEach(walk);walk(f.geometry.coordinates);return s});
const nb=d.map((f,i)=>d.map((g,j)=>j).filter(j=>{if(j===i)return false;let n=0;for(const p of pts[i])if(pts[j].has(p)&&++n>1)return true;return false}));
const col=[];d.forEach((f,i)=>{const u=new Set(nb[i].map(j=>col[j]));let k=0;while(u.has(k))k++;col[i]=k});
const ids=d.map(f=>f.properties.s||f.properties.id);d.forEach((f,i)=>{const s=ids[i],x=I[s];f.properties={kind:"state",id:s,pt:x[0],cap:x[1],reg:x[2],pop:x[3],area:x[4],gent:x[5],nb:nb[i].map(j=>ids[j]),c:col[i]}});
console.log(d.map(f=>f.properties.id+"→"+f.properties.nb.join(",")).join("\n"),"\nmax colour",Math.max(...col));
fs.writeFileSync("../states.json","[\n"+d.map(f=>JSON.stringify(f)).join(",\n")+"\n]");
