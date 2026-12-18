const fixBR=require('./nomes_br.js').fix; // grafia do Brasil
const topo=require("world-atlas/countries-110m.json");
const tc=require("topojson-client");
const C=require("world-countries/countries.json");
const L=new Intl.DisplayNames(["pt-BR"],{type:"language"}),CUR=new Intl.DisplayNames(["pt-BR"],{type:"currency"});
const SUB={"Caribbean":"Caribe","Southern Asia":"Sul da Ásia","Middle Africa":"África Central","Northern Europe":"Norte da Europa","Southeast Europe":"Sudeste da Europa","Southern Europe":"Sul da Europa","Western Asia":"Oriente Médio e Ásia Ocidental","South America":"América do Sul","Polynesia":"Polinésia","Australia and New Zealand":"Austrália e Nova Zelândia","Central Europe":"Europa Central","Eastern Africa":"África Oriental","Western Europe":"Europa Ocidental","Western Africa":"África Ocidental","Eastern Europe":"Leste Europeu","Central America":"América Central","North America":"América do Norte","South-Eastern Asia":"Sudeste Asiático","Southern Africa":"África Austral","Eastern Asia":"Leste Asiático","Northern Africa":"Norte da África","Melanesia":"Melanésia","Micronesia":"Micronésia","Central Asia":"Ásia Central"};
const REG={Americas:"Américas",Asia:"Ásia",Africa:"África",Europe:"Europa",Oceania:"Oceania",Antarctic:"Antártida"};
const byN={},by3={};C.forEach(x=>{if(x.ccn3)byN[x.ccn3]=x;by3[x.cca3]=x});
const geoms=topo.objects.countries.geometries;
const nb=tc.neighbors(geoms);
// greedy 5-colouring of the political map
const col=[];geoms.forEach((g,i)=>{const used=new Set(nb[i].map(j=>col[j]));let k=0;while(used.has(k))k++;col[i]=k});
const fc=tc.feature(topo,topo.objects.countries).features;
const EXTRA={
 "N. Cyprus":{pt:"Chipre do Norte",cap:"Nicósia do Norte",reg:"Ásia",sub:"Oriente Médio e Ásia Ocidental",un:false},
 "Somaliland":{pt:"Somalilândia",cap:"Hargeisa",reg:"África",sub:"África Oriental",un:false},
 "Kosovo":{cca3:"UNK"}
};
const NOTE={
 UNK:"Declarou independência da Sérvia em 2008. Reconhecido por cerca de metade dos membros da ONU; a Sérvia e outros países não o reconhecem.",
 "N. Cyprus":"Autoproclamado em 1983 após a intervenção turca de 1974. Só a Turquia o reconhece; para a ONU, é parte de Chipre.",
 Somaliland:"Declarou independência da Somália em 1991 e funciona de forma autônoma, mas quase não tem reconhecimento internacional.",
 ESH:"Território em disputa entre o Marrocos, que controla a maior parte, e a Frente Polisário (República Árabe Saaraui Democrática).",
 TWN:"Governado pela República da China. A República Popular da China o reivindica; poucos países o reconhecem formalmente, mas tem relações comerciais amplas.",
 FLK:"Território britânico ultramarino, reivindicado pela Argentina (Malvinas). Motivo da guerra de 1982.",
 PSE:"Estado observador na ONU, reconhecido por cerca de 3/4 dos membros. Território dividido entre Cisjordânia e Gaza.",
 ISR:"Fronteiras e status de territórios como Jerusalém Oriental, Cisjordânia e Golã são disputados.",
 IND:"Fronteiras na Caxemira disputadas com Paquistão e China; a fronteira com a China no Himalaia também é contestada.",
 PAK:"Disputa a região da Caxemira com a Índia desde 1947.",
 CHN:"Reivindica Taiwan e áreas do Mar do Sul da China disputadas com vizinhos do Sudeste Asiático.",
 RUS:"Anexou a Crimeia em 2014 e ocupa outras regiões da Ucrânia desde 2022; a maioria dos países não reconhece essas anexações.",
 UKR:"Em guerra com a Rússia desde 2022; parte do território, incluindo a Crimeia, está sob ocupação russa.",
 ATA:"Regida pelo Tratado da Antártida (1959): sem soberania reconhecida, uso só pacífico e científico. Sete países mantêm reivindicações congeladas.",
 ATF:"Terras Austrais e Antárticas Francesas: território ultramarino da França, sem população permanente."
};
const out=fc.map((f,i)=>{
  const name=f.properties.name;const ex=EXTRA[name]||{};
  const c=ex.cca3?by3[ex.cca3]:byN[f.id];
  let p;
  if(c){p={
    id:c.cca3,pt:fixBR(c.translations.por.common==="Ilha Formosa"?"Taiwan":c.translations.por.common),en:c.name.common,off:fixBR(c.translations.por.official),
    cap:(c.capital||[]).join(", "),reg:REG[c.region]||c.region,sub:SUB[c.subregion]||c.subregion||"",
    area:c.area,un:!!c.unMember,ind:c.independent,ll:!!c.landlocked,
    lang:Object.entries(c.languages||{}).map(([k,v])=>{let o;try{o=L.of(k)}catch(e){o=k}return o===k?v:o}),
    cur:Object.keys(c.currencies||{}).map(k=>{try{return CUR.of(k)}catch(e){return k}}),
    nb:(c.borders||[]),flag:c.flag||""};
  } else p={id:name,pt:ex.pt,en:name,off:"",cap:ex.cap,reg:ex.reg,sub:ex.sub,area:null,un:false,ind:false,ll:false,lang:[],cur:[],nb:[]};
  const note=NOTE[p.id]||NOTE[name];if(note)p.note=note;
  p.c=col[i];
  return {type:"Feature",properties:p,geometry:f.geometry};
});
// keep only neighbours that exist on the map
const ids=new Set(out.map(f=>f.properties.id));out.forEach(f=>f.properties.nb=f.properties.nb.filter(x=>ids.has(x)));
console.error("max colour",Math.max(...col),"missing pt",out.filter(f=>!f.properties.pt).map(f=>f.properties.en));
require("fs").writeFileSync("../countries.json",JSON.stringify(out));
