/* Contos do Atlas. Cada capítulo move a câmera e desenha camadas no mapa.
   cam: [longitude, latitude, zoom]
   hl: siglas de estados ou códigos de países em destaque
   zones: áreas circulares {c:[lon,lat], r: raio em graus, n: nome}
   lines: {p:[[lon,lat],...], k:'s' sertanejos | 'r' República | 'w' rio | 'm' rota neutra | 't' linha de telégrafo (com postes), n: rótulo, d: atraso 0..1, arrow:false}
   marks: {p:[lon,lat], n: nome, k:'city'|'star'|'battle'|'cap'|'church', at:'r'|'l'|'t'|'b'}
   zones também aceitam town: 1 (casinhas) ou 2 (cidade incendiada); lines aceitam at (0..1, posição do rótulo) ou np:[lon,lat]
   kind: 'intro' | 'epi' (ficam fora do eixo do tempo); tt: ano decimal ou [início, fim] para posicionar na linha do tempo
   img: [{f: 'img/arquivo.jpg', c: 'legenda', a: 'crédito'}]
   ask (no conto): pergunta central; box: {t, p} caixa "Para entender"; quiz (no epílogo): [{q, o:[3 opções], a: índice da certa, e: explicação}]
   Em textos, [[termo|explicação]] vira glossário de toque. Regras de escrita: GUIA-DOS-CONTOS.md
   Em textos, _assim_ vira itálico.
   Modo filme (opcional): beats: [{t: trecho narrado, np: 1 começa parágrafo, cam, at: [lon,lat] onde o texto aparece, s: lado 'r'|'l'|'t'|'b'|'tr'|'tl'|'br'|'bl',
     img: {i: índice em img, at, s} ou {off: 1} para tirar a imagem de cena}, {q: 1} citação, {box: 1} caixa, {ask: 1} pergunta]. Com beats, os parágrafos (p) saem dos próprios beats.
   Nos elementos (hl, zones, lines, marks): b = beat em que aparece, out = beat em que sai, c: 1 = só no modo filme.
   hl aceita {id, k: 's'|'r'|'o'} (cor de Portugal, Castela ou outros); zones aceitam k (cor) e ol: 0 (sem contorno); img aceita fr (moldura: quadro para pinturas | foto para fotos, objetos e esculturas | doc para papel: gravura, desenho, jornal, cartaz | mapa | figurinha para bandeiras e selos) e tl (título curto).
   zones com k: 'w' são água (cor do mar do estilo, sem contorno): para lagos que não existem mais, como o de Texcoco.
   lines aceitam v: veículo que acompanha a ponta da seta: 'nau' | 'vapor' | 'trem' | 'tropa' | 'pe' | 'canoa' | 'aviao' | 'foguete' | 'caminhao' | 'carroca'; e lw: largura em pixels (rio largo visto de perto, na cor do mar).
   dec (no capítulo): "O que você faria?", {b: trecho antes do qual o filme para, t: título, quem: quem decide e quando, c: a situação, o: [{t: opção, r: o que estava em jogo}], a: índice do que foi feito, w: o que aconteceu, f: fonte}.
     Só para decisões de verdade, com opções que as fontes registram. A situação (c) não pode contar o que veio depois.
   pl (no capítulo): {d: 'soho', w: largura da rua em metros, b, out} desenha a planta de uma cidade (dados em plantas.js) e libera o zoom de rua (cam de 25000 a 60000).
   pts (no capítulo): [{d: 'soho', k: cor, b, out}] um ponto para cada caso da planta (no Soho, cada morte do mapa de John Snow); surgem do centro para fora, e a ordem não é a das datas.
   bat (no capítulo): batalha em movimento, tropas em pontos sobre o terreno, em escala real; os campos estão em drawBat, no index.html. Use cam com zoom de 1000 a 1900.
   cnt (no capítulo): contadores no alto do filme, [{n: nome, max: o total do conto, v: [[trecho, valor], ...]}]; só números que o texto ou a fonte dão.
   lado: 1 (num trecho com mapa de época): em telas largas, mostra a época e hoje lado a lado.
   Os cartões de personagem (rosto e papel) ficam em window.PESSOAS, no extras.js.
   Confira os contos com node tests/validar.js antes de testar no navegador.
   hh (no capítulo): [{n: nome no mapa de época (ou lista), y: ano de hist/ (-200 = 200 a.C.), k, lab, at, fill, b, out}] pinta um território de um mapa de época.
     Vários hh com b em sequência mostram um império crescendo (ex.: Roma em 200 a.C., 100 a.C. e 1 a.C., no fim do conto de Aníbal).
   cmp (no capítulo): [{id, to:[lon,lat], n, k, b, out}] cópia de um país ou estado (id) que desliza do lugar real até to, no tamanho real; k: 'o' roxo, 's' laranja (padrão azul); n: '' esconde o rótulo.
   upd (no conto): mês da última atualização, para contos de atualidade ('dezembro de 2026'); aparece na lista e no fim do conto.
   pin (no conto): {p:[lon,lat], n} o lugar principal, com ícone de cidade, visível em todos os capítulos;
     no capítulo: nopin: 1 esconde, pinB = beat em que aparece, pinN = outro nome, pinAt = lado do rótulo.
   lay (no conto ou no capítulo): camadas de geografia física, ['rios', 'relevo', 'clima']; a do capítulo substitui a do conto.
   mw (num beat): trecho "Enquanto isso, no mundo…", com câmera (cam), lugar (at, s) e alfinete (mk: {p, n}) próprios; os beats seguintes voltam à câmera do conto.
   hist (no conto ou no capítulo): ano do mapa de época usado como base, um dos da pasta hist/ (ex.: 1492, 1600, 'bc1'); a do capítulo substitui a do conto.
   Também num trecho do roteiro (beats): hist: 1900 troca o mapa a partir dali, hist: 0 volta às fronteiras de hoje; num trecho mw, vale só durante ele.
   Use pouco e só quando a fronteira antiga explica algo: o padrão é o mapa de hoje, para o leitor se situar. O leitor pode alternar pelo botão da legenda.
   som (no conto): clima da música de fundo do modo filme, um por capítulo: 'calmo' | 'misterio' | 'tenso' | 'triste' | 'epico' | 'mar' | 'viagem' | 'guerra' | 'antigo' | 'oriente' | 'espaco'.
     Também vale som no capítulo ou num trecho do roteiro (beats). Sem som, a abertura é 'misterio', o epílogo 'calmo' e capítulo com batalha 'tenso'. */
const TL = { k: 'd', n: 'Linha de Tordesilhas (aprox.)', arrow: false, at: .12, p: [[-48.6, 10], [-48.6, -36]] };
// ajudas para o modo filme: um paralelo (linha leste-oeste) e um retângulo que segue os paralelos
const par = (lat, a, b, n = 24) => Array.from({ length: n + 1 }, (_, i) => [a + (b - a) * i / n, lat]);
const rect = (a, b, lat0, lat1) => [...par(lat1, a, b), ...par(lat0, b, a)];
const sides = (lon, b) => [
 { poly: rect(lon, lon + 62, -52, 58), k: 's', ol: 0, n: 'Leste: Portugal', lab: [lon + 16, 30], c: 1, b },
 { poly: rect(lon - 62, lon, -52, 58), k: 'r', ol: 0, n: 'Oeste: Castela', lab: [lon - 16, 30], c: 1, b }
];
// a parte da América do Sul que ficou a leste da linha (contorno simplificado do litoral)
const ZPT = b => ({ poly: [[-48.6, -0.5], [-47, -0.6], [-44.5, -2.3], [-41.5, -2.9], [-38.5, -3.7], [-35.3, -5.2], [-34.8, -7.5], [-35.3, -9.5], [-37.3, -11.6], [-38.9, -13.6], [-39.1, -17.6], [-40.2, -20.3], [-41.1, -22.2], [-43.2, -23.0], [-44.7, -23.4], [-46.4, -24.0], [-48.0, -25.6], [-48.6, -26.3]], k: 's', n: 'O lado português', lab: [-43, -9], c: 1, b });
const HISP = b => ['ARG', 'BOL', 'CHL', 'COL', 'ECU', 'PRY', 'PER', 'URY', 'VEN'].map(id => ({ id, k: 'r', b }));
const PT = b => ({ id: 'PRT', k: 's', b }), CA = b => ({ id: 'ESP', k: 'r', b });

const RAPOSO = { k: 's', v: 'canoa', n: 'Raposo Tavares, 1648–1651', np: [-60.5, -9.5], p: [[-46.63, -23.55], [-49.5, -22.0], [-51.4, -20.67], [-54.0, -21.6], [-57.6, -21.5], [-60.5, -19.5], [-63.2, -17.8], [-64.9, -14.8], [-65.3, -11.0], [-64.4, -9.3], [-63.9, -8.76], [-61.0, -5.5], [-58.8, -3.4], [-55.0, -2.2], [-51.65, -1.4]] };

// Napoleão na Rússia: cidades do gráfico de Minard. A volta corre um pouco ao sul da ida, como no gráfico.
const NADV = [[23.9, 54.9], [25.28, 54.69], [26.6, 55.0], [27.69, 55.14], [29.0, 55.3], [30.2, 55.19], [31.1, 54.95], [32.05, 54.78], [33.29, 54.92], [34.3, 55.21], [35.0, 55.55], [35.82, 55.52], [36.03, 55.5], [36.9, 55.65], [37.62, 55.75]];
const NRET = [[37.62, 55.75], [37.0, 55.35], [36.47, 55.01], [36.1, 55.25], [36.03, 55.4], [35.0, 55.42], [34.3, 55.08], [33.29, 54.8], [32.05, 54.66], [31.43, 54.5], [30.42, 54.45], [29.27, 54.28], [28.36, 54.32], [27.6, 54.35], [26.85, 54.31], [26.4, 54.48], [25.28, 54.58], [23.9, 54.82]];

// A primeira volta ao mundo: a ida da frota (MIDA) e a volta da Victoria (MVOL), pelos lugares do diário de Pigafetta.
const MIDA = [[-6.35, 36.78], [-16.5, 28.3], [-20, 15], [-28, 0], [-36, -12], [-43.17, -22.9], [-56.5, -35], [-63, -41], [-67.72, -49.3], [-68.2, -51.5], [-68.35, -52.33], [-69.5, -52.5], [-70.2, -52.7], [-70.9, -53.15], [-71.3, -53.9], [-72.2, -53.6], [-73.2, -53.1], [-75, -52.6],
 [-77, -40], [-90, -30], [-115, -20], [-138.8, -14.8], [-160, -8], [-178, 4], [144.75, 13.45], [125.72, 10.73], [125.07, 9.93], [123.9, 10.3], [124.2, 9.75], [121.5, 8.6], [118.7, 9.6], [114.94, 4.89], [119.5, 5.8], [124.5, 6.2], [125.5, 3.6], [127.4, 0.68]];
const MVOL = [[127.4, 0.68], [126.5, -3.5], [124.3, -9.4], [110, -20], [80, -35], [50, -40], [18.47, -35.2], [5, -22], [-12, -2], [-23.7, 14.6], [-30, 26], [-25, 36], [-12, 37.2], [-6.35, 36.78]];

// O Titanic: Southampton, Cherbourg, Queenstown e a "rota do sul" até o lugar do naufrágio.
const TIDA = [[-1.4, 50.9], [-1.3, 50.6], [-1.5, 50.2], [-1.62, 49.67], [-3.5, 49.6], [-5.8, 50.0], [-7.0, 51.0], [-8.25, 51.79], [-8.5, 51.55], [-9.6, 51.35], [-25, 47.5], [-47, 42], [-49, 41.8], [-49.95, 41.73]];

// Alexandre: a ida (AIDA) e a volta (AVOL) pelas cidades e batalhas citadas por Arriano.
const AIDA = [[22.52, 40.76], [23.85, 40.82], [25.5, 40.8], [26.4, 40.2], [27.3, 40.2], [28.03, 38.49], [27.28, 37.53], [27.42, 37.04], [30.7, 36.9], [31.99, 39.65], [32.85, 39.93], [34.9, 36.92], [36.2, 36.84],
 [36.1, 35.5], [35.2, 33.27], [34.45, 31.5], [32.3, 31.0], [31.25, 29.85], [29.92, 31.2], [32.3, 31.0], [34.45, 31.5], [35.2, 33.27], [36.3, 33.5], [38.4, 35.95], [41.0, 36.9], [43.45, 36.36], [44.0, 36.19], [44.42, 32.54], [48.25, 32.19],
 [52.89, 29.93], [48.5, 34.8], [52.0, 35.6], [54.3, 36.17], [62.2, 34.35], [62.1, 32.37], [65.7, 31.6], [69.2, 34.5], [66.9, 36.76], [66.97, 39.65], [69.62, 40.28], [66.9, 36.76], [69.2, 34.6], [71.5, 34.0], [72.8, 33.75], [73.73, 32.93], [75.3, 31.5]];
const AVOL = [[75.3, 31.5], [73.73, 32.93], [72.1, 31.2], [71.0, 29.4], [69.0, 27.5], [68.4, 25.4], [66.5, 25.5], [63.5, 25.3], [60.6, 27.2], [57.0, 29.5], [52.89, 29.93], [48.25, 32.19], [44.42, 32.54]];

// Shackleton: a rota do Endurance (SHV), a deriva no gelo (SHD), os três botes (SHB) e o James Caird (SHJ), pelas posições que ele anotou em _South_
const SHV = [[-36.4, -54.2], [-31, -55.8], [-27, -57.3], [-22, -58.5], [-18, -60.4], [-18.2, -62.2], [-17.3, -64.5], [-15.9, -66.8], [-15.7, -69.8], [-16.1, -72.0], [-20.7, -73.2], [-27.3, -74.15], [-28.85, -76.45], [-31.5, -76.57]];
const SHD = [[-31.5, -76.57], [-33.85, -76.82], [-35.1, -76.95], [-37.8, -76.98], [-42.0, -75.4], [-48.0, -72.43], [-49.2, -71.38], [-51.1, -69.23], [-51.5, -69.08]];
const SHD2 = [[-51.5, -69.08], [-52.44, -68.65], [-52.3, -67.79], [-52.4, -67.0], [-52.9, -65.6], [-53.3, -64.3], [-53.8, -61.95]];
const SHB = [[-53.8, -61.95], [-54.1, -62.05], [-53.2, -62.25], [-53.6, -61.8], [-54.3, -61.4], [-54.85, -61.05]];
const SHJ = [[-54.87, -61.05], [-53.8, -60.3], [-52.5, -59.6], [-50, -58.6], [-46.5, -57.3], [-43, -56.0], [-40, -54.9], [-38.3, -54.35], [-37.45, -54.17]];
const SHX = [[-37.15, -54.135], [-37.08, -54.105], [-36.98, -54.115], [-36.9, -54.145], [-36.86, -54.125], [-36.82, -54.155], [-36.78, -54.165], [-36.715, -54.16]];
// arredonda um contorno desenhado à mão (corta os cantos n vezes): para gelo, manchas e áreas sem borda exata
const suave = (P, n = 3) => { for (; n--;) P = P.flatMap((a, i) => { const b = P[(i + 1) % P.length]; return [[a[0] * .75 + b[0] * .25, a[1] * .75 + b[1] * .25], [a[0] * .25 + b[0] * .75, a[1] * .25 + b[1] * .75]] }); return P };
const SHICE = (b, o = {}) => ({ poly: suave([[-59, -62.7], [-55, -62.3], [-52.5, -61.6], [-47, -62.1], [-43, -61.7], [-37, -62.9], [-31, -62.6], [-24, -64.6], [-19, -64.4], [-12, -68.5], [-13, -71.5], [-20, -73.5], [-28, -76], [-36, -78], [-50, -77.6], [-61.2, -75], [-61.8, -72.5], [-63, -70], [-65.6, -68.4], [-65.4, -66.8], [-62.6, -65.4], [-60.5, -64.4]]), cor: 'rgba(255,255,255,.5)', ol: 0, n: 'Mar congelado', lab: [-30, -69.5], b, ...o });
const SHEL = { p: [-54.9, -61.1], n: 'Ilha Elefante', k: 'star', at: 'l' };

// A cólera em Londres: o Tâmisa (OpenStreetMap, em plantas.js) e lugares do Soho medidos no mapa de John Snow
const TAM = (window.PLANTAS || {}).tamisa || [], BOMBA = [-.13667, 51.51334];
const CTAM = { k: 'w', lw: 9, n: 'Rio Tâmisa', at: .57, arrow: false, p: TAM };
const CBOM = (o = {}) => ({ p: BOMBA, n: 'Bomba de Broad Street', k: 'star', at: 'r', ...o });
const CSOHO = { d: 'soho', w: 10 };
// as outras bombas do bairro, no mapa de Snow
const CBOMS = b => [[-.13959, 51.51388], [-.13967, 51.51491], [-.13163, 51.51235], [-.13359, 51.51214], [-.13592, 51.51154], [-.13396, 51.51002], [-.1382, 51.5113]].map((p, i) => ({ p, n: i === 4 ? 'Outra bomba' : '', k: 'town', at: 'b', b }));

const PLVE = [[14.083, 40.785], [14.16, 40.775], [14.25, 40.79], [14.31, 40.79], [14.33, 40.775], [14.37, 40.745], [14.42, 40.72], [14.455, 40.706], [14.472, 40.703]];
// Muro de Berlim: contorno aproximado de Berlim Ocidental (o muro tinha 155 km), no sentido horário a partir de Frohnau
const MURO = [[13.30, 52.675], [13.35, 52.66], [13.36, 52.63], [13.38, 52.60], [13.39, 52.575], [13.40, 52.556], [13.41, 52.545], [13.40, 52.537], [13.385, 52.532], [13.375, 52.527], [13.377, 52.516], [13.377, 52.509], [13.39, 52.507], [13.41, 52.506], [13.445, 52.502], [13.46, 52.49], [13.48, 52.475], [13.50, 52.455], [13.52, 52.43], [13.53, 52.40], [13.47, 52.39], [13.42, 52.37], [13.37, 52.385], [13.31, 52.40], [13.25, 52.405], [13.20, 52.39], [13.14, 52.39], [13.10, 52.42], [13.13, 52.46], [13.11, 52.50], [13.13, 52.54], [13.15, 52.575], [13.20, 52.59], [13.25, 52.62], [13.28, 52.65], [13.30, 52.675]];

// rótulos dos dois lados da cidade (o de Berlim Ocidental pinta a área cercada pelo muro)
const WB = (b, lab, n) => ({ poly: MURO.slice(0, -1), k: 'r', ol: 0, n: n || 'Berlim Ocidental', lab: lab || [13.25, 52.47], b });
const LBL = (n, c, b) => ({ c, r: .0001, ol: 0, n, b });

// Ucrânia: áreas aproximadas, desenhadas à mão a partir de mapas de jornais (Crimeia; separatistas de 2014–2022; ocupação russa no fim de 2025)
const CRIMEIA = [[33.6, 46.15], [34.8, 46.0], [35.2, 45.6], [36.65, 45.45], [36.45, 45.1], [35.4, 45.0], [34.4, 44.55], [33.5, 44.5], [33.4, 45.15], [32.5, 45.4]];
const DONBAS14 = [[37.85, 47.6], [37.7, 48.0], [38.0, 48.3], [38.3, 48.45], [38.85, 48.7], [39.6, 48.9], [40.0, 48.8], [39.85, 48.3], [39.0, 47.75], [38.3, 47.3], [38.2, 47.1], [37.6, 47.1]];
const OCUPADO25 = [[32.55, 46.6], [33.4, 46.95], [34.6, 47.45], [35.6, 47.45], [36.3, 47.7], [36.8, 47.85], [37.2, 48.3], [37.7, 48.55], [38.0, 49.0], [37.8, 49.6], [38.1, 50.0], [39.7, 49.6], [40.2, 49.3], [39.8, 48.0], [38.25, 47.1], [37.55, 47.08], [36.8, 46.75], [35.6, 46.5], [34.8, 46.17], [35.2, 45.6], [36.65, 45.45], [36.45, 45.1], [35.4, 45.0], [34.4, 44.55], [33.5, 44.5], [33.4, 45.15], [32.5, 45.4], [33.0, 45.9], [33.6, 46.1], [32.9, 46.12], [32.1, 46.5]];

window.STORIES = [
/* Tordesilhas: a linha do tratado aparece em vários capítulos com a mesma definição (TL), assim ela fica na tela entre eles.
   Este conto tem roteiro para o modo filme (beats): cada beat é um trecho narrado, com câmera, âncora e elementos. */
{
 id: 'tordesilhas', cover: 'img/capas/cantino.jpg', thumb: 'img/capas/cantino-p.jpg', group: 'Brasil', y0: 1494, scale: 'lin',
 som: ['misterio', 'mar', 'mar', 'calmo', 'epico', 'misterio', 'mar', 'mar', 'tenso', 'viagem', 'calmo'],
 title: 'Tordesilhas: o mundo dividido ao meio',
 period: '1479–1750',
 place: 'Oceano Atlântico',
 lead: 'Por que o Brasil fala português, e quase todos os vizinhos, espanhol? A resposta começa em 1494, quando dois reis europeus riscaram uma linha no meio do oceano para dividir terras que nunca tinham visto.',
 ask: 'Por que o Brasil fala português, se quase todos os vizinhos falam espanhol?',
 legend: { s: 'Portugal', r: 'Castela (Espanha)', d: 'Linha divisória', m: 'Trajeto' },
 sources: 'Texto do Tratado de Tordesilhas (1494), Arquivo Nacional da Torre do Tombo e Archivo General de Indias; carta de Pero Vaz de Caminha (1500); Jaime Cortesão, _História dos Descobrimentos Portugueses_; Boris Fausto, _História do Brasil_. A posição exata da linha nunca foi medida na época: os mapas de hoje usam estimativas, que variam alguns graus.',
 steps: [
 {
  kind: 'intro', y: '1494', t: 'Uma linha no meio do oceano',
  beats: [
   { t: 'Olhe um mapa da América do Sul: quase todos os países falam espanhol.', cam: [-60, -20, 1.9], at: [-66, -30], s: 'l' },
   { t: 'O Brasil, sozinho, fala português.', at: [-52, -10], s: 'r' },
   { t: 'A explicação começa com uma linha que ninguém nunca viu no chão.', at: [-48.6, -22], s: 'r' },
   { np: 1, t: 'Em 1494, dois reinos da Europa, Portugal e Castela, fizeram um acordo para dividir entre si as terras que seus navegadores ainda iam encontrar do outro lado do oceano.', cam: [-28, 22, 1.2], at: [-5.0, 41.52], s: 'tr' },
   { t: 'Riscaram uma linha imaginária no meio do Atlântico, de polo a polo: o que ficasse a leste seria de Portugal; o que ficasse a oeste, de Castela.', at: [-48.6, 5], s: 'b' },
   { np: 1, t: 'Nenhum dos dois reis tinha visto essas terras.', cam: [-68, 2, 1.35], at: [-60, 5] },
   { t: 'E os milhões de pessoas que já viviam nelas nunca souberam do acordo.', at: [-72, -13.5], s: 'l' },
   { ask: 1 }
  ],
  cam: [-30, 12, 1.15], hl: [...HISP(0), { id: 'BRA', k: 's', b: 1, c: 1 }, PT(3), CA(3)],
  zones: sides(-48.6, 4),
  lines: [{ ...TL, b: 2 }],
  marks: [{ p: [-5.0, 41.52], n: 'Tordesilhas', k: 'star', at: 'r', b: 3 },
   { p: [-99.13, 19.43], n: 'Astecas', k: 'city', at: 'r', c: 1, b: 6 }, { p: [-71.97, -13.53], n: 'Incas', k: 'city', at: 'l', c: 1, b: 6 },
   { p: [-72.3, 19.0], n: 'Taínos', k: 'city', at: 'r', c: 1, b: 6 }, { p: [-40.5, -14], n: 'Tupis', k: 'city', at: 'r', c: 1, b: 6 }, { p: [-55, -25.3], n: 'Guaranis', k: 'city', at: 'r', c: 1, b: 6 }]
 },
 {
  tt: 1479, y: '1479', t: 'Dois vizinhos de olho no mar',
  beats: [
   { t: 'No século XV, a Europa queria [[especiarias|temperos como pimenta, cravo, canela e noz-moscada, vindos da Ásia]].', cam: [72, 20, 1.3], at: [100, 6], s: 'b' },
   { t: 'Elas davam sabor, ajudavam a conservar a comida e serviam de remédio, por isso valiam quase como ouro.' },
   { t: 'Mas chegavam por terra, passando pelas mãos de muitos mercadores, e cada um cobrava a sua parte.', at: [36, 26], s: 'l' },
   { np: 1, t: 'Portugal, um reino pequeno virado para o mar, apostou num caminho por água até a Ásia.', cam: [-6, 3, 1.18], at: [-9.14, 38.72], s: 'l' },
   { t: 'Durante décadas, seus navios desceram a costa da África, cabo por cabo.', at: [-17.5, 12], s: 'l' },
   { t: 'Em 1488, Bartolomeu Dias chegou à ponta sul do continente.', at: [18.47, -34.36], s: 'r' },
   { np: 1, hist: 1492, t: 'Castela, o vizinho maior, também queria o mar.', cam: [-12, 30, 2.1], at: [-3.7, 40.4], s: 'r' },
   { t: 'Depois de uma guerra, os dois assinaram em 1479 o Tratado de Alcáçovas: as ilhas Canárias ficavam com Castela, e o mar ao sul delas, com Portugal.', at: [-15.5, 28.4], s: 'l' },
   { t: 'Parecia resolvido.' },
   { box: 1, at: [-3.7, 40.4], s: 'r' }
  ],
  box: { t: 'Castela e Espanha', p: 'Castela era o maior reino da Península Ibérica, ao lado de Portugal. Em 1469, a futura rainha Isabel de Castela casou com Fernando, herdeiro do reino de Aragão. A união dos dois reinos deu origem à Espanha. Por isso, neste conto, Castela é praticamente a Espanha.' },
  cam: [-6, 3, 1.18], hl: [PT(3), CA(6)],
  zones: [{ poly: [[-19, 29.6], [-13, 29.6], [-13, 27.3], [-19, 27.3]], n: 'Canárias', lab: [-15.5, 29.4], b: 7 }],
  lines: [
   { k: 'm', n: 'Rota das especiarias', at: .45, c: 1, b: 2, p: [[127.4, 0.8], [102.25, 2.19], [80, 6], [75.78, 11.25], [60, 13], [45, 12.8], [40, 16.5], [34.5, 27.5], [31.2, 30.0], [29.9, 31.2], [20, 34.5], [12.33, 45.44]] },
   { k: 's', v: 'nau', n: 'Navegações portuguesas', at: .5, b: 4, p: [[-9.14, 38.72], [-16.9, 32.6], [-17.5, 21], [-23.5, 15], [-17.5, 9], [-1.2, 4.9], [9.5, 2], [12, -6], [13, -16], [15.5, -27], [18.5, -34.4]] },
   { k: 'm', n: 'Alcáçovas: ao sul, Portugal', arrow: false, np: [-47, 27.3], b: 7, p: par(27.3, -60, -13.5) }
  ],
  marks: [{ p: [127.4, 0.8], n: 'Molucas: cravo e noz-moscada', k: 'star', at: 'l', c: 1, b: 0 }, { p: [75.78, 11.25], n: 'Índia: pimenta', k: 'city', at: 'l', c: 1, b: 0 },
   { p: [12.33, 45.44], n: 'Veneza', k: 'city', at: 'r', c: 1, b: 2 }, { p: [29.9, 31.2], n: 'Alexandria', k: 'city', at: 'b', c: 1, b: 2 },
   { p: [-9.14, 38.72], n: 'Lisboa', k: 'cap', at: 'l', b: 3 }, { p: [18.47, -34.36], n: 'Bartolomeu Dias, 1488', k: 'city', at: 'l', b: 5 }]
 },
 {
  tt: 1492.6, y: '1492–1493', t: 'Colombo volta pelo caminho errado',
  dec: { b: 3, t: 'Pagar a viagem de Colombo?', quem: 'Dom João II, rei de Portugal, por volta de 1484',
   c: 'Há décadas os seus navios descem a costa da África atrás de um caminho para as Índias. Agora um navegador italiano, Cristóvão Colombo, pede navios e dinheiro para chegar lá pelo outro lado, indo sempre para oeste. Os seus especialistas refizeram as contas e dizem que ele errou: a Terra é bem maior do que ele pensa.',
   o: [{ t: 'Pagar a viagem. Se der certo, Portugal chega primeiro', r: 'Era apostar dinheiro em contas erradas. Sem um continente no meio do caminho, que ninguém na Europa conhecia, os marinheiros morreriam de fome e sede antes de ver a Ásia.' },
    { t: 'Recusar e continuar pela África', r: 'É o caminho lento, mas cada viagem já tinha dado frutos: feitorias, ouro e mapas melhores.' },
    { t: 'Mandar um navio português testar a ideia em segredo', r: 'O filho de Colombo escreveu que isso foi feito, e que o navio voltou sem achar nada. Muitos historiadores desconfiam da história.' }],
   a: 1, w: 'Dom João II recusou, e pelos motivos certos: as contas de Colombo estavam erradas. Uma boa decisão nem sempre dá o melhor resultado.', f: 'Hernando Colón, História do almirante; pareceres dos conselheiros citados por João de Barros' },
  beats: [
   { t: 'Cristóvão Colombo, um navegador italiano, tinha uma ideia ousada: chegar à Ásia navegando sempre para oeste.', cam: [-34, 30, 1.6], at: [-6.89, 37.23], s: 'tr' },
   { t: 'Que a Terra era redonda, os sábios da época já sabiam.' },
   { t: 'O erro de Colombo foi achar que ela era bem menor, e a Ásia, bem mais perto.', at: [-62, 28], s: 't' },
   { t: 'Portugal recusou o plano. Já os reis de Castela aceitaram.', at: [-6, 40], s: 'r' },
   { np: 1, t: 'Ele saiu do porto de Palos em agosto de 1492.', cam: [-42, 26, 1.55], at: [-6.89, 37.23], s: 'r' },
   { t: 'Em 12 de outubro, chegou a uma ilha das Bahamas, onde vivia o povo taíno.', at: [-74.5, 24.05], s: 'b', img: { i: 0, at: [-76, 26], s: 'tl' } },
   { t: 'Achou que estava na Ásia. Na verdade, tinha chegado a um continente que os europeus não conheciam: a América.', cam: [-62, 14, 1.15], at: [-90, 2], s: 'l' },
   { np: 1, t: 'Na volta, uma tempestade empurrou seu navio para Lisboa.', cam: [-42, 30, 1.55], at: [-9.14, 38.72], s: 'r' },
   { t: 'O rei de Portugal, Dom João II, recebeu Colombo e disse que as novas terras eram suas, por causa de Alcáçovas.', at: [-40, 27.3], s: 'b' },
   { t: 'Castela discordou. Quem ia decidir?', at: [-4, 40], s: 'r' }
  ],
  cam: [-42, 26, 1.55], hl: [PT(0), CA(0)],
  lines: [
   { k: 'm', n: 'O plano: a Ásia pelo oeste', at: .6, c: 1, b: 0, out: 4, p: [[-6.89, 37.23], [-17.24, 28.09], [-58, 28]] },
   { k: 'r', v: 'nau', n: 'Ida, 1492', at: .55, b: 4, p: [[-6.89, 37.23], [-17.24, 28.09], [-45, 26.5], [-74.5, 24.05]] },
   { k: 'r', v: 'nau', n: 'Volta, 1493', at: .45, b: 7, p: [[-72, 19.9], [-50, 32], [-25.2, 37.0], [-9.14, 38.72]] },
   { k: 'm', n: 'Alcáçovas: ao sul, Portugal', arrow: false, np: [-47, 27.3], c: 1, b: 8, p: par(27.3, -80, -13.5) }
  ],
  marks: [{ p: [-6.89, 37.23], n: 'Palos', k: 'city', at: 'b', b: 0 }, { p: [-62, 28], n: 'Japão, nas contas de Colombo', k: 'city', at: 'b', c: 1, b: 2, out: 7 },
   { p: [-74.5, 24.05], n: 'Bahamas, 12 out. 1492', k: 'star', at: 'b', b: 5 }, { p: [-9.14, 38.72], n: 'Lisboa', k: 'cap', at: 'l', b: 7 }],
  img: [{ f: 'img/tordesilhas/colombo.jpg', fr: 'quadro', tl: 'Colombo chega à América', c: 'A chegada de Colombo à América, numa pintura de 1862, quase 370 anos depois. Ele está ajoelhado, de vermelho, erguendo a bandeira dos reis de Castela. À esquerda, os taínos observam escondidos. Ninguém sabe ao certo como era o rosto dele: não há nenhum retrato confirmado feito em vida.', a: 'Dióscoro Puebla, _Primer desembarco de Cristóbal Colón en América_, 1862 · Museo del Prado, Madri · domínio público, via Wikimedia Commons' }]
 },
 {
  tt: 1493.35, y: '1493', t: 'O papa risca a primeira linha',
  beats: [
   { t: 'Na Europa daquela época, quase todos os reinos eram católicos, e o papa, chefe da Igreja em Roma, era visto como uma autoridade acima dos reis.', cam: [4, 41, 3.2], at: [12.45, 41.9], s: 'b' },
   { t: 'Por isso, Castela correu até ele.', at: [-3.7, 40.4], s: 'l' },
   { t: 'O papa Alexandre VI, nascido no reino de Valência, hoje parte da Espanha, ficou do lado de Castela.', at: [-0.38, 39.47], s: 'bl', img: { i: 0, at: [12.45, 41.9], s: 'tr' } },
   { np: 1, t: 'Em maio de 1493, ele publicou uma [[bula|documento oficial assinado pelo papa]] chamada _Inter caetera_.', cam: [-30, 15, 1.5], at: [12.45, 41.9], s: 'r' },
   { t: 'Ela traçava uma linha de norte a sul, a cem [[léguas|antiga medida de distância; uma légua dava uns 6 km]] (cerca de 600 km) a oeste das ilhas dos Açores e de Cabo Verde.', at: [-38, 25], s: 'l' },
   { t: 'O que fosse encontrado além dela seria de Castela.', at: [-70, 10], s: 'b' },
   { np: 1, t: 'Para Portugal, era um desastre: a linha passava tão perto da África que tirava dos portugueses quase todo o oceano.', at: [-20, 5], s: 'r' },
   { t: 'Dom João II não aceitou. Mas, em vez de guerra, propôs negociar direto com Castela.', at: [-9.14, 38.72], s: 'r' }
  ],
  img: [{ f: 'img/tordesilhas/alexandre.jpg', fr: 'quadro', tl: 'O papa Alexandre VI', c: 'O papa Alexandre VI, num retrato do século XVI. No alto está escrito, em latim, "Alexandre VI, Sumo Pontífice", o título do chefe da Igreja.', a: "Cristofano dell'Altissimo, século XVI · domínio público, via Wikimedia Commons" }],
  cam: [-30, 15, 1.5], hl: [PT(0), CA(1)],
  zones: [{ poly: rect(-100, -38, -50, 60), k: 'r', ol: 0, n: 'Para Castela', lab: [-62, 32], c: 1, b: 5 }, { poly: rect(-38, 15, -50, 60), k: 's', ol: 0, n: 'Para Portugal', lab: [-26, 48], c: 1, b: 6 }],
  lines: [{ k: 'r', c: 1, b: 1, p: [[-3.7, 40.4], [3, 41.4], [12.2, 41.9]] },
   { k: 'm', n: 'Bula de 1493: 100 léguas (aprox.)', arrow: false, at: .3, b: 4, p: [[-38, 60], [-38, -50]] }],
  marks: [{ p: [12.45, 41.9], n: 'Roma', k: 'church', at: 'r', b: 0 }, { p: [-0.38, 39.47], n: 'Valência', k: 'city', at: 'b', c: 1, b: 2 },
   { p: [-27.5, 38.6], n: 'Açores', k: 'city', at: 'r', b: 4 }, { p: [-23.6, 15.1], n: 'Cabo Verde', k: 'city', at: 'r', b: 4 }]
 },
 {
  tt: 1494.43, y: '7 jun. 1494', t: 'O Tratado de Tordesilhas',
  beats: [
   { t: 'Em 7 de junho de 1494, na cidade castelhana de Tordesilhas, representantes dos dois reinos assinaram o acordo.', cam: [-6, 40.5, 4.2], at: [-5.0, 41.52], s: 'bl', img: { i: 0, at: [-5.0, 41.52], s: 'r' } },
   { t: 'A linha andou para oeste: em vez de cem, ficaria a 370 léguas de Cabo Verde, uns 2 mil km, quase a distância entre São Paulo e Recife.', cam: [-32, 8, 1.45], at: [-43, 14], s: 't' },
   { t: 'A regra continuava: a leste, Portugal; a oeste, Castela.', at: [-48.6, -20], s: 'r' },
   { q: 1, at: [-36, 30], s: 't' },
   { np: 1, t: 'Por que Portugal insistiu tanto nas 270 léguas a mais?', at: [-43, 14], s: 't' },
   { t: 'Para chegar ao sul da África, seus navios faziam uma grande curva para oeste no meio do Atlântico, atrás de ventos favoráveis.', cam: [-14, -6, 1.3], at: [-32, -22], s: 'l' },
   { t: 'Com a linha perto demais, esse caminho ficava ameaçado.', at: [-38, -10], s: 'l' },
   { np: 1, t: 'Alguns historiadores suspeitam que Portugal já sabia de terras a oeste. Não há prova.', cam: [-42, -10, 2.3], at: [-48.6, 2], s: 'l' },
   { t: 'Mas foi graças a essas léguas que um pedaço da América do Sul ficou do lado português.', at: [-38, -12], s: 'r' }
  ],
  img: [{ f: 'img/tordesilhas/tratado.jpg', fr: 'doc', tl: 'O tratado, 1494', c: 'A primeira página do tratado, escrita à mão em castelhano. No alto, ela começa com "En el nombre de Dios todo poderoso" (em nome de Deus todo-poderoso). No meio, em letras maiores, aparecem os reis de Castela: "Don Fernando y doña Ysabel".', a: 'Manuscrito de 1494, exemplar da Biblioteca Nacional de Portugal, Lisboa · foto de Joserebelo · domínio público, via Wikimedia Commons' }],
  q: { t: 'Que se trace e assinale pelo dito mar Oceano uma raia ou linha direita de polo a polo (...) a trezentas e setenta léguas das ilhas de Cabo Verde, para a parte do poente.', a: 'Tratado de Tordesilhas, 1494 (tradução livre)' },
  cam: [-32, 8, 1.45], hl: [PT(0), CA(0)],
  zones: [...sides(-48.6, 2), ZPT(8)],
  lines: [
   { k: 'm', n: 'Bula de 1493: 100 léguas (aprox.)', arrow: false, at: .3, b: 1, p: [[-38, 60], [-38, -50]] },
   { k: 'm', n: '+270 léguas', p: [[-38.5, 14], [-48, 14]], d: .3, b: 1 },
   { ...TL, b: 1 },
   { k: 's', v: 'nau', n: 'A volta do mar, atrás dos ventos', at: .55, c: 1, b: 5, p: [[-9.14, 38.72], [-15.5, 28], [-23.5, 15], [-25, 5], [-30, -8], [-32, -22], [-25, -33], [-5, -38], [18.5, -34.6]] }
  ],
  marks: [{ p: [-5.0, 41.52], n: 'Tordesilhas', k: 'star', at: 'r', b: 0 }, { p: [-23.6, 15.1], n: 'Cabo Verde', k: 'city', at: 'r', b: 1 }]
 },
 {
  tt: 1494.6, y: '1494–1495', t: 'Onde fica a linha?',
  beats: [
   { t: 'Só que o tratado tinha um defeito: ninguém sabia onde a linha ficava de verdade.', cam: [-34, 6, 1.5], at: [-48.6, 4], s: 'l', img: { i: 0, at: [-20, 8], s: 'r' } },
   { t: 'Ele não dizia de qual das ilhas de Cabo Verde começar a contar, e cada reino media a légua de um jeito.', cam: [-24, 16, 11], at: [-24, 14.6], s: 'b' },
   { np: 1, t: 'Pior: não havia como medir a [[longitude|a posição de um lugar na direção leste-oeste]] no mar.', cam: [-32, 10, 1.45], at: [-32, 3], s: 'b' },
   { t: 'Pela altura do Sol, um piloto sabia o quanto estava ao norte ou ao sul.', at: [-22, 22], s: 't' },
   { t: 'Mas, para saber o quanto tinha andado para leste ou oeste, precisaria de um relógio muito preciso, que só seria inventado no século XVIII.', at: [-32, 3], s: 'b' },
   { np: 1, t: 'O tratado previa uma expedição de pilotos e astrônomos para marcar a linha. Ela nunca saiu.', at: [-48.6, 4], s: 'l' },
   { t: 'Hoje, as estimativas a colocam entre 46° e 50° oeste, e os livros costumam desenhá-la passando perto de Belém, no Pará, e de Laguna, em Santa Catarina.', cam: [-48.6, -11, 2.6], at: [-44, -15], s: 'r', img: { i: 0, at: [-30, -24], s: 'r' } }
  ],
  img: [{ f: 'img/tordesilhas/cantino.jpg', fr: 'mapa', tl: 'Mapa de Cantino, 1502', c: 'O planisfério de Cantino (1502), o mapa mais antigo que sobrou com a linha de Tordesilhas. Repare na linha vertical que corta o Atlântico e passa pela ponta do Brasil. O mapa foi levado escondido de Lisboa para a Itália.', a: 'Autor português desconhecido, 1502 · Biblioteca Estense, Módena · domínio público, via Wikimedia Commons' }],
  cam: [-48.6, -11, 2.6],
  zones: [{ poly: [[-50, 6], [-46, 6], [-46, -35], [-50, -35]], n: 'Faixa das estimativas (46° a 50° O)', lab: [-48.3, 8.5], b: 6 }],
  lines: [TL,
   { k: 'w', n: 'Norte-sul: o Sol mostrava', arrow: false, np: [-36, 15], c: 1, b: 3, p: par(15, -44, -16) },
   { k: 'm', n: 'Leste-oeste: sem como medir', np: [-32, 6], c: 1, b: 4, p: [[-20, 8], [-44, 8]] }],
  marks: [{ p: [-25.17, 17.07], n: 'Santo Antão', k: 'city', at: 'r', c: 1, b: 1, out: 2 }, { p: [-22.8, 16.1], n: 'Boa Vista', k: 'city', at: 'r', c: 1, b: 1, out: 2 },
   { p: [-48.48, -1.45], n: 'Belém', k: 'city', at: 'r', b: 6 }, { p: [-48.78, -28.48], n: 'Laguna', k: 'city', at: 'r', b: 6 }]
 },
 {
  tt: 1500.3, y: '22 abr. 1500', t: 'Cabral chega do lado certo',
  beats: [
   { t: 'Março de 1500. Seis anos depois do tratado, 13 navios saíram de Lisboa sob o comando de um nobre português, Pedro Álvares Cabral.', cam: [-20, 14, 1.35], at: [-9.14, 38.72], s: 'r' },
   { t: 'O destino era a Índia, do outro lado do mundo, onde os portugueses iam buscar especiarias. Ninguém esperava achar terra no caminho.', at: [-12, 30], s: 'l' },
   { t: 'Como de costume, a frota fez a grande curva para oeste no meio do Atlântico, para aproveitar os ventos.', at: [-28, 2], s: 'l' },
   { t: 'Só que, em 22 de abril, os marinheiros avistaram algo que não estava em mapa nenhum: um monte, que chamaram de Pascoal. Era terra, no sul da atual Bahia.', cam: [-39.5, -16, 6], at: [-39.0, -16.4], s: 'r' },
   { np: 1, t: 'Ali viviam os tupiniquins, que vieram até a praia ver os estrangeiros.', at: [-39.2, -16.1], s: 'l', img: { i: 0, at: [-37.4, -16.6], s: 'r' } },
   { t: 'O escrivão da frota, Pero Vaz de Caminha, contou tudo numa carta ao novo rei de Portugal, Dom Manuel.', at: [-39.0, -16.4], s: 'r' },
   { q: 1, at: [-39.0, -16.4], s: 'r' },
   { np: 1, t: 'Foi mesmo por acaso? Até hoje os historiadores discutem. Alguns acham que Portugal já desconfiava dessas terras, mas ninguém conseguiu provar.', cam: [-44, -12, 2.3], at: [-39.0, -16.4], s: 'r', img: { off: 1 } },
   { t: 'Fosse como fosse, a terra ficava a leste da linha. Pelo tratado, era de Portugal.', at: [-38, -10], s: 'r' },
   { t: 'Cabral mandou um navio de volta a Lisboa com a notícia e, dez dias depois, seguiu viagem para a Índia, contornando a África.', cam: [22, -8, 1.12], at: [18.5, -36], s: 'bl' },
   { t: 'Para os portugueses, a terra nova parecia só uma parada no caminho.', at: [75.78, 11.25], s: 'tl' }
  ],
  img: [{ f: 'img/tordesilhas/cabral.jpg', fr: 'quadro', tl: 'Cabral em Porto Seguro', c: 'O desembarque de Cabral, numa pintura de 1922, mais de 400 anos depois. À esquerda, os tupiniquins na praia; no barco, os portugueses. Repare na cruz vermelha das velas: é a cruz da Ordem de Cristo, que as naus portuguesas levavam. A cena é imaginada: ninguém desenhou o encontro na época.', a: 'Oscar Pereira da Silva, _Desembarque de Pedro Álvares Cabral em Porto Seguro em 1500_, 1922 · Museu Paulista da USP · domínio público, via Wikimedia Commons' }],
  q: { t: 'Águas são muitas, infindas. E em tal maneira é graciosa que, querendo-a aproveitar, dar-se-á nela tudo.', a: 'Pero Vaz de Caminha, carta ao rei Dom Manuel, 1º de maio de 1500' },
  cam: [-22, -8, 1.25], hl: [PT(0)],
  zones: [ZPT(8)],
  lines: [
   { k: 'm', n: 'Rumo planejado: Índia', at: .45, c: 1, b: 1, out: 3, p: [[-9.14, 38.72], [-17, 12], [-22, -12], [5, -34], [18.5, -36]] },
   { k: 's', v: 'nau', n: 'Frota de Cabral', at: .35, b: 2, p: [[-9.14, 38.72], [-15.5, 28], [-24, 15], [-30, -2], [-39.0, -16.4]] },
   { k: 's', v: 'nau', b: 9, p: [[-39.0, -16.4], [-20, -30], [18.5, -36], [40, -15], [55, 5], [75.78, 11.25]] },
   TL
  ],
  marks: [{ p: [-39.0, -16.4], n: 'Monte Pascoal, 22 abr. 1500', k: 'star', at: 'l', b: 3 }, { p: [-9.14, 38.72], n: 'Lisboa', k: 'cap', at: 'r', b: 0 }, { p: [75.78, 11.25], n: 'Calicute (Índia)', k: 'city', at: 'r', b: 9 }]
 },
 {
  tt: 1529.3, y: '1512–1529', t: 'E do outro lado do mundo?',
  beats: [
   { t: 'Uma linha de polo a polo dá a volta inteira na Terra.', cam: [-20, 8, 1.05], at: [-48.6, 20], s: 'l' },
   { t: 'Então, do outro lado do planeta, onde ela passava?', cam: [150, 5, 1.05], at: [131.4, 20], s: 'r' },
   { t: 'Bem perto das ilhas Molucas, as ilhas das especiarias, o grande prêmio que os dois reinos disputavam.', cam: [128, 2, 2.4], at: [127.38, 0.79], s: 'l' },
   { np: 1, t: 'Os portugueses chegaram lá primeiro, em 1512, pelo caminho que já conheciam: contornando a África e passando pela Índia, sempre para o leste.', cam: [62, -4, 1.02], at: [85, 4], s: 'b' },
   { t: 'Castela, que pelo tratado devia navegar para o oeste, tentou chegar às mesmas ilhas pelo lado oposto do mundo.', cam: [-45, -18, 1.05], at: [-6.35, 36.78], s: 'r' },
   { t: 'Em 1519, mandou uma frota comandada por Fernão de Magalhães, um navegador português a serviço do rei de Castela.', at: [-30, -2], s: 'l' },
   { t: 'Ele contornou o sul da América por um estreito e cruzou o oceano Pacífico, imenso e desconhecido.', cam: [-150, -8, 1.02], at: [-140, 10], s: 't', img: { i: 0, at: [-150, -30], s: 'b' } },
   { t: 'Em 1521, a expedição chegou às Molucas, vinda do leste. Magalhães não estava mais nela: tinha morrido meses antes, numa luta nas Filipinas.', cam: [128, 4, 2.2], at: [127.38, 0.79], s: 'r', img: { off: 1 } },
   { t: 'Agora, os dois reinos diziam que as ilhas eram suas. Como ninguém sabia medir a longitude, cada um puxava a linha para o seu lado.', at: [131.4, -6], s: 'r' },
   { np: 1, t: 'Em 1529, no Tratado de Saragoça, Castela vendeu a Portugal seus direitos sobre as Molucas por 350 mil [[ducados|moedas de ouro usadas na Europa da época]], e uma segunda linha foi traçada no Pacífico.', cam: [138, 5, 1.6], at: [144.5, 20], s: 'r' },
   { t: 'Mesmo assim, anos depois, a Espanha ocupou as Filipinas, que ficavam do lado português.', at: [120.98, 14.6], s: 'l' },
   { mw: 1, hist: 1500, t: 'Do outro lado do Pacífico, em agosto de 1521, os espanhóis e milhares de aliados indígenas tomaram Tenochtitlán, a capital do Império Asteca, onde hoje fica a Cidade do México. Meses antes, a frota de Magalhães tinha chegado às Filipinas.', cam: [-96, 17, 3], at: [-99.13, 19.43], s: 'r', mk: { p: [-99.13, 19.43], n: 'Tenochtitlán, 1521' } }
  ],
  img: [{ f: 'img/tordesilhas/ortelius.jpg', fr: 'mapa', tl: 'O Pacífico em 1589', c: 'O oceano Pacífico num mapa de 1589, quase 70 anos depois de Magalhães. Embaixo, no meio, está o navio _Victoria_, o único da frota que conseguiu voltar à Espanha. À direita, a costa da América já bem desenhada; na borda esquerda, as Molucas. A Austrália ainda não aparece: embaixo há só uma “terra do sul” imaginada.', a: 'Abraham Ortelius, _Maris Pacifici_, Antuérpia, 1589 · domínio público, via Wikimedia Commons' }],
  cam: [138, 5, 1.6],
  lines: [
   { k: 'd', n: 'A mesma linha, do outro lado', arrow: false, np: [131.4, 28], c: 1, b: 0, out: 3, p: [[-48.6, 80], [-48.6, -80], [131.4, -80], [131.4, 80], [-48.6, 80]] },
   { k: 's', v: 'nau', n: 'Portugueses, para o leste (até 1512)', np: [64, -30], c: 1, b: 3, p: [[-9.14, 38.72], [-18, 12], [-25, -14], [-5, -32], [18.5, -36], [40, -16], [52, 4], [73.8, 15.5], [79, 6.5], [95, 6], [102.25, 2.2], [112, -4], [127.38, 0.79]] },
   { k: 'r', v: 'nau', n: 'Magalhães, para o oeste (1519–1521)', np: [-118, -13], c: 1, b: 5, p: [[-6.35, 36.78], [-15.4, 28.1], [-25, 5], [-35, -8], [-43.2, -22.9], [-58, -38], [-67.7, -49.3], [-70.9, -53.2], [-75.5, -52.6], [-80, -40], [-95, -25], [-120, -12], [-150, 0], [-175, 10], [144.8, 13.4], [125.6, 10.0], [123.9, 10.3], [127.4, 0.8]] },
   { k: 'd', n: 'Linha de Saragoça, 1529 (aprox.)', arrow: false, at: .35, b: 9, p: [[144.5, 50], [144.5, -45]] }
  ],
  marks: [{ p: [127.38, 0.79], n: 'Molucas', k: 'star', at: 'l', b: 2 }, { p: [-6.35, 36.78], n: 'Sanlúcar (Castela)', k: 'city', at: 'r', c: 1, b: 4, out: 7 }, { p: [123.97, 10.3], n: 'Mactan: morte de Magalhães', k: 'battle', at: 'l', c: 1, b: 7, out: 9 }, { p: [120.98, 14.6], n: 'Filipinas (espanholas)', k: 'city', at: 'l', b: 10 }]
 },
 {
  tt: [1555, 1654], y: '1555–1654', t: 'Quem ficou de fora',
  beats: [
   { t: 'O tratado só valia para quem o assinou. França, Inglaterra e Holanda nunca o aceitaram.', cam: [-8, 40, 2.6], at: [2.4, 47], s: 'r' },
   { t: 'O rei da França, Francisco I, teria perguntado onde estava a cláusula do testamento de Adão que o deixava fora da partilha do mundo.', at: [2.35, 48.85], s: 'r' },
   { np: 1, t: 'Os franceses tentaram se fixar no Rio de Janeiro e no Maranhão.', cam: [-42, -13, 3.2], at: [-43.17, -22.91], s: 'r' },
   { t: 'Os holandeses, atraídos pelo açúcar, dominaram boa parte do Nordeste a partir de Recife por 24 anos.', at: [-34.88, -8.05], s: 'r' },
   { t: 'Todos acabaram expulsos, por tropas que reuniam portugueses, indígenas e africanos.', at: [-36, -12], s: 'r', img: { i: 0, at: [-33.5, -16.5], s: 'r' } },
   { np: 1, t: 'E houve quem nunca foi perguntado: os povos indígenas, que viviam naquelas terras havia milhares de anos.', cam: [-52, -12, 2.2], at: [-55, -8], s: 'l', img: { off: 1 } },
   { t: 'Para eles, a linha não significava nada, até o dia em que os colonos chegaram.', at: [-48.6, -18], s: 'r' }
  ],
  img: [{ f: 'img/tordesilhas/guararapes.jpg', fr: 'quadro', tl: 'Batalha dos Guararapes', c: 'A Batalha dos Guararapes, perto de Recife, numa pintura terminada em 1879, mais de 200 anos depois. Houve duas batalhas ali, em 1648 e 1649, e as duas derrotaram os holandeses. O pintor pôs lado a lado colonos portugueses, africanos e indígenas, como os comandantes Henrique Dias e Filipe Camarão.', a: 'Victor Meirelles, _Batalha dos Guararapes_, 1875–1879 · Museu Nacional de Belas Artes, Rio de Janeiro · domínio público, via Wikimedia Commons' }],
  cam: [-42, -13, 3.2], hl: [{ id: 'FRA', k: 'o', c: 1, b: 0 }, { id: 'GBR', k: 'o', c: 1, b: 0 }, { id: 'NLD', k: 'o', c: 1, b: 0 }, { id: 'BRA', b: 2 }],
  zones: [{ poly: [[-37.0, -10.6], [-36.4, -10.4], [-35.3, -9.4], [-34.8, -7.5], [-35.2, -5.4], [-36.5, -5.1], [-38.5, -3.7], [-41.5, -2.9], [-44.3, -2.5], [-44.6, -3.6], [-42, -6], [-39, -8.5], [-37.8, -10.2]], k: 'o', n: 'Nordeste holandês (aprox.)', lab: [-42.5, -4.4], c: 1, b: 3 }],
  lines: [TL],
  marks: [{ p: [2.35, 48.85], n: 'Paris', k: 'cap', at: 'r', c: 1, b: 0 },
   { p: [-44.3, -2.53], n: 'São Luís: França Equinocial (1612–1615)', k: 'battle', at: 'r', b: 2 }, { p: [-34.88, -8.05], n: 'Recife: domínio holandês (1630–1654)', k: 'battle', at: 'l', b: 3 }, { p: [-43.17, -22.91], n: 'Rio: França Antártica (1555–1567)', k: 'battle', at: 'r', b: 2 }]
 },
 {
  tt: [1580, 1750], y: '1580–1750', t: 'A linha anda para oeste',
  beats: [
   { t: 'Em 1580, o rei de Portugal morreu sem deixar herdeiro, e o rei da Espanha, Filipe II, herdou também a coroa portuguesa.', cam: [-5, 40, 4.2], at: [-3.7, 40.4], s: 'r' },
   { t: 'Durante 60 anos, na chamada União Ibérica, os dois reinos tiveram o mesmo rei, e a linha quase perdeu o sentido.', at: [-8, 39.5], s: 'b' },
   { np: 1, hist: 1650, t: 'Com isso, por mais de um século, os [[bandeirantes|grupos armados que saíam de São Paulo para explorar o interior]] avançaram para oeste.', cam: [-53, -16, 2.4], at: [-46.63, -23.55], s: 'b', img: { i: 0, at: [-44, -21], s: 'r' } },
   { t: 'Caçavam indígenas para escravizar e procuravam ouro e pedras preciosas.', at: [-52, -19], s: 'l' },
   { t: 'Atrás deles surgiram vilas como Cuiabá e Vila Boa de Goiás, muito além da linha.', at: [-56.1, -15.6], s: 'l' },
   { np: 1, hist: 0, t: 'Em 1750, o Tratado de Madri substituiu o de Tordesilhas.', cam: [-55, -14, 2.0], at: [-62, -8], s: 'l' },
   { t: 'O diplomata Alexandre de Gusmão, nascido em Santos, defendeu uma regra simples: a terra fica com quem a ocupa.', at: [-46.33, -23.96], s: 'b' },
   { hist: 1783, t: 'Com ela, o Brasil ganhou um contorno parecido com o de hoje. As cores mostram as fronteiras de 1783, uma geração depois.', at: [-62, -8], s: 'l' }
  ],
  img: [{ f: 'img/tordesilhas/bandeirantes.jpg', fr: 'quadro', tl: 'Bandeirantes (pintura de 1903)', c: 'O bandeirante Domingos Jorge Velho (à frente), numa pintura feita em 1903, mais de 200 anos depois. Repare nas armas: pistola, faca, espada e espingarda. As bandeiras eram expedições de guerra, não só de exploração.', a: 'Benedito Calixto, _Domingos Jorge Velho e o loco-tenente Antônio Fernandes de Abreu_, 1903 · Museu Paulista · domínio público, via Wikimedia Commons' }],
  cam: [-53, -14, 2.4], hl: [{ id: 'PRT', k: 'o', c: 1, b: 0 }, { id: 'ESP', k: 'o', c: 1, b: 0 }, { id: 'BRA', b: 5 }],
  lines: [
   TL,
   { k: 's', v: 'pe', n: 'Bandeiras (ilustrativo)', at: .55, b: 3, p: [[-46.63, -23.55], [-50.5, -20.5], [-54.5, -17.5], [-56.1, -15.6]] },
   { k: 's', d: .2, b: 3, p: [[-46.63, -23.55], [-48.5, -19.5], [-50.1, -15.9]] }
  ],
  marks: [{ p: [-3.7, 40.4], n: 'Madri: um só rei', k: 'cap', at: 'r', c: 1, b: 0 }, { p: [-46.63, -23.55], n: 'São Paulo', k: 'city', at: 'r', b: 2 }, { p: [-56.1, -15.6], n: 'Cuiabá (1719)', k: 'city', at: 'l', b: 4 }, { p: [-50.14, -15.93], n: 'Vila Boa de Goiás (1727)', k: 'city', at: 'r', b: 4 }]
 },
 {
  kind: 'epi', y: 'hoje', t: 'O que sobrou da linha',
  beats: [
   { ask: 1 },
   { t: 'Agora dá para responder. O Brasil fala português porque a linha de Tordesilhas pôs a ponta leste da América do Sul do lado de Portugal, e foi ali que os portugueses chegaram e se instalaram.', cam: [-56, -18, 1.9], at: [-38, -12], s: 'r' },
   { t: 'As terras a oeste foram colonizadas pela Espanha, e por isso os vizinhos falam espanhol.', at: [-66, -28], s: 'l' },
   { np: 1, t: 'Mas o Brasil de hoje é muito maior que a parte portuguesa do tratado: pelas estimativas mais usadas, só cerca de um terço dele fica a leste da linha.', at: [-55, -8], s: 'l' },
   { t: 'O resto foi ocupado depois, muitas vezes à força, e reconhecido no Tratado de Madri.', at: [-58, -12], s: 'l' },
   { np: 1, t: 'A linha nunca foi marcada no chão.', cam: [-34, 6, 1.12], at: [-48.6, 4], s: 'r' },
   { t: 'Mesmo assim, deixou uma ideia que dura até hoje: a de que fronteiras podem ser decididas num papel, longe de quem vive nas terras divididas.', at: [-30, 10], s: 'r' }
  ],
  quiz: [
   { q: 'O que o Tratado de Tordesilhas dividia?', o: ['As terras da Europa entre Portugal e Castela', 'As terras já encontradas e as que ainda seriam encontradas fora da Europa', 'A fronteira entre o Brasil e a Argentina'], a: 1, e: 'A linha dividia o mundo fora da Europa: a leste, para Portugal; a oeste, para Castela. Quase tudo ainda era desconhecido pelos europeus.' },
   { q: 'Por que ninguém sabia exatamente por onde a linha passava?', o: ['Não havia jeito confiável de medir a longitude no mar', 'O papa escondeu o mapa original', 'A linha mudava de lugar todo ano'], a: 0, e: 'Sem relógios precisos, não dava para medir a posição leste-oeste no mar. E o tratado nem dizia de qual ilha de Cabo Verde contar as léguas.' },
   { q: 'Por que o Brasil atual é muito maior do que o lado português da linha?', o: ['Portugal comprou as terras da Espanha em 1494', 'A linha foi apagada pelo papa em 1500', 'Os colonos ocuparam o interior, e o Tratado de Madri aceitou que a terra fica com quem a ocupa'], a: 2, e: 'Bandeirantes e colonos avançaram muito além da linha. Em 1750, o Tratado de Madri reconheceu essa ocupação.' }
  ],
  cam: [-50, -15, 2.5], hl: [{ id: 'BRA', k: 's', b: 1 }, ...HISP(2)],
  zones: [ZPT(3)],
  lines: [TL]
 }
 ]
},
{
 id: 'canudos', cover: 'img/capas/canudos.jpg', thumb: 'img/capas/canudos-p.jpg', group: 'Brasil', y0: 1893,
 som: ['triste', 'viagem', 'calmo', 'tenso', 'calmo', 'tenso', 'tenso', 'epico', 'guerra', 'triste', 'triste'],
 title: 'Canudos: a cidade de Belo Monte',
 period: '1893–1897',
 place: 'Sertão da Bahia',
 lead: 'Uma comunidade de sertanejos pobres cresceu até virar uma das maiores cidades da Bahia. A República mandou quatro expedições militares para destruí-la. E é dessa guerra que vem a palavra “favela”.',
 ask: 'Por que a República mandou milhares de soldados destruir uma cidade de sertanejos pobres?',
 // pin: a cidade fica sempre no mapa (menos onde o capítulo diz nopin); pinB: beat em que aparece; pinN: outro rótulo
 pin: { p: [-39.15, -9.95], n: 'Canudos' },
 legend: { s: 'Conselheiro e os sertanejos', r: 'Tropas da República', w: 'Rio', m: 'Trajeto' },
 sources: 'Euclides da Cunha, _Os Sertões_ (1902); José Calasans, estudos sobre Canudos; Walnice Nogueira Galvão, _No calor da hora_; Robert M. Levine, _O sertão prometido_. Números de população e de mortos são estimativas e variam entre os autores. Fotos: Flávio de Barros, fotógrafo do Exército em 1897, e outros autores, em domínio público no Wikimedia Commons.',
 steps: [
 {
  kind: 'intro', y: '1893–1897', t: 'Uma cidade que o país mandou apagar', pinB: 1,
  beats: [
   { t: 'Você já se perguntou de onde vem a palavra “favela”? A resposta está numa guerra no sertão da Bahia, no fim do século XIX.', cam: [-44, -13, 2.4], at: [-41.5, -11.5], s: 'l' },
   { np: 1, t: 'Ali, sertanejos pobres, seguindo um pregador chamado Antônio Conselheiro, ergueram uma cidade. Deram a ela o nome de Belo Monte. O resto do país a chamava de Canudos.', at: [-39.15, -9.95], s: 'r' },
   { t: 'Ela chegou a ter entre 10 e 25 mil moradores, conforme a estimativa. Era uma das maiores cidades da Bahia.', at: [-39.15, -9.95], s: 'r' },
   { np: 1, t: 'Não tinha exército e nunca quis ser um país à parte. Mesmo assim, o governo, lá no Rio de Janeiro, mandou quatro expedições militares contra ela.', at: [-43.17, -22.91], s: 'r' },
   { ask: 1 }
  ],
  cam: [-44, -13, 2.4], hl: [{ id: 'BA', b: 0 }],
  lines: [{ k: 'r', v: 'tropa', c: 1, b: 3, p: [[-43.17, -22.91], [-41.5, -18], [-39.15, -9.95]] }],
  marks: [{ p: [-43.17, -22.91], n: 'Rio de Janeiro, a capital', k: 'cap', at: 'r', b: 3 }]
 },
 {
  tt: [1830, 1893], y: '1830–1893', t: 'O peregrino de túnica azul',
  beats: [
   { t: 'Antônio Vicente Mendes Maciel nasceu em 1830 em Quixeramobim, no interior do Ceará.', cam: [-39.2, -7.6, 6], at: [-39.29, -5.2], s: 'r' },
   { t: 'Foi [[caixeiro|empregado de loja]], professor e [[rábula|advogado sem diploma, que defendia pessoas nos tribunais]]. Só que a vida foi dura com ele: perdeu a mãe ainda criança, os negócios não deram certo e a mulher o deixou.', at: [-39.29, -5.2], s: 'r' },
   { np: 1, t: 'Então ele largou tudo e passou a andar pelo sertão como [[beato|homem que vivia de rezar e pregar, sem ser padre]], de barba longa, túnica azul e cajado.', at: [-39.6, -6.6], s: 'l', img: { i: 0, at: [-37.6, -6.9], s: 'r' } },
   { t: 'Por cerca de vinte anos, percorreu o Ceará, Pernambuco, Sergipe e a Bahia, sempre seguido por mais fiéis.', at: [-38.3, -9.2], s: 'r', img: { off: 1 } },
   { t: 'Por onde passava, reconstruía igrejas, cemitérios e [[açudes|pequenas represas que guardam água para a seca]]. E, como dava conselhos a quem o procurava, o povo passou a chamá-lo de Conselheiro.', at: [-38.23, -11.31], s: 'r' }
  ],
  img: [{ f: 'img/canudos/conselheiro.jpg', fr: 'doc', tl: 'Caricatura, 1897', c: 'O Conselheiro numa caricatura de revista do Rio de Janeiro, de 1897: de túnica e cajado, ele barra a passagem da República, desenhada como uma moça. Embaixo está escrito: “Alto lá! d’aqui não passarás...”. É o olhar da capital, que via nele um inimigo do novo regime. Não se conhece nenhum retrato dele feito em vida.', a: 'Angelo Agostini, _Revista Illustrada_, c. 1897 · domínio público, via Wikimedia Commons' }],
  lay: ['clima'],
  cam: [-39.2, -8.4, 6], hl: [{ id: 'CE', b: 0 }, { id: 'PE', b: 3 }, { id: 'SE', b: 3 }, { id: 'BA', b: 3 }],
  lines: [{ k: 's', v: 'pe', n: 'Andanças (trajeto ilustrativo)', b: 3, p: [[-39.29, -5.20], [-39.6, -6.6], [-38.6, -8.0], [-37.7, -9.4], [-37.6, -10.6], [-38.23, -11.31], [-38.6, -10.7]] }],
  marks: [{ p: [-39.29, -5.20], n: 'Quixeramobim (CE), 1830', k: 'city', at: 'r', b: 0 }, { p: [-38.23, -11.31], n: 'Itapicuru (BA)', k: 'church', at: 'r', b: 4 }]
 },
 {
  tt: [1888.36, 1890.1], y: '1888–1890', t: 'Um país que mudou de regime',
  beats: [
   { t: 'Enquanto o Conselheiro andava pelo sertão, o Brasil mudou duas vezes em pouco tempo.', cam: [-42, -16, 3.2], at: [-40, -9], s: 'r' },
   { t: 'Em 13 de maio de 1888, a Lei Áurea acabou com a escravidão. Só que os libertos não ganharam terra, trabalho nem escola.', at: [-43.17, -22.91], s: 'r' },
   { t: 'Um ano e meio depois, em 15 de novembro de 1889, militares derrubaram o imperador Dom Pedro II e proclamaram a [[República|forma de governo em que o chefe do país não é um rei e não herda o cargo]].', at: [-43.17, -22.91], s: 'r' },
   { np: 1, t: 'A República separou a Igreja do governo e criou o casamento civil. Para muitos católicos do interior, como o Conselheiro, aquilo parecia um ataque à fé.', at: [-40.5, -14], s: 'r' },
   { np: 1, t: 'E, no sertão nordestino, a vida já era dura. A Grande Seca de 1877 a 1879 tinha matado centenas de milhares de pessoas.', cam: [-40.5, -10, 3.6], at: [-40, -6.5], s: 'r' },
   { t: 'Ali, quem mandava eram os [[coronéis|grandes fazendeiros que controlavam a política e a polícia da região]], e quase todo mundo era pobre.', at: [-41.5, -10], s: 'l' }
  ],
  cam: [-41.5, -12, 3.6], hl: [{ id: 'BA', b: 4 }, { id: 'SE', b: 4 }, { id: 'PE', b: 4 }, { id: 'AL', b: 4 }, { id: 'PB', b: 4 }, { id: 'RN', b: 4 }, { id: 'CE', b: 4 }, { id: 'PI', b: 4 }],
  zones: [{ c: [-40, -8.6], r: 3.6, n: 'Sertão nordestino (aproximado)', b: 4 }],
  marks: [{ p: [-43.17, -22.91], n: 'Rio de Janeiro: Lei Áurea e República', k: 'cap', at: 'r', b: 1 }]
 },
 {
  tt: 1893.3, y: '1893', t: 'Os editais queimados', nopin: 1,
  beats: [
   { t: '1893. Com a República, os municípios da Bahia passaram a cobrar novos impostos.', cam: [-38.85, -10.35, 32], at: [-38.38, -10.6], s: 'r' },
   { t: 'Só que o Conselheiro e seus seguidores não aceitaram, pois, para eles, a cobrança era injusta com quem já não tinha quase nada.', at: [-38.38, -10.6], s: 'r' },
   { t: 'Na vila de Bom Conselho, hoje Cícero Dantas, eles arrancaram os [[editais|avisos oficiais pregados em lugar público]] de cobrança e os queimaram na praça.', at: [-38.38, -10.6], s: 'r' },
   { np: 1, t: 'Com isso, o governo da Bahia mandou uma tropa da polícia atrás deles. Os sertanejos venceram o confronto, num lugar chamado Masseté.', at: [-38.9, -10.73], s: 'b' },
   { t: 'Para escapar das próximas tropas, o grupo seguiu para o norte, até uma fazenda abandonada à beira do rio Vaza-Barris, chamada Canudos.', at: [-39.0, -10.2], s: 'l' },
   { t: 'Ali, o Conselheiro fundou uma cidade e lhe deu o nome de Belo Monte.', at: [-39.15, -9.95], s: 'r' }
  ],
  cam: [-38.85, -10.3, 40], hl: ['BA'],
  lines: [
   { k: 'w', n: 'Rio Vaza-Barris (traçado aproximado)', at: .92, arrow: false, b: 4, p: [[-39.75, -9.75], [-39.4, -9.88], [-39.15, -9.96], [-38.8, -10.12], [-38.45, -10.35], [-38.0, -10.62], [-37.55, -10.85], [-37.17, -11.08]] },
   { k: 'r', v: 'tropa', n: 'Polícia baiana', c: 1, b: 3, out: 4, at: .3, p: [[-38.79, -10.96], [-38.9, -10.75]] },
   { k: 's', v: 'pe', n: 'Rumo a Canudos', np: [-38.98, -10.42], b: 4, p: [[-38.38, -10.60], [-38.75, -10.3], [-39.15, -9.95]] }
  ],
  marks: [{ p: [-38.38, -10.60], n: 'Bom Conselho', k: 'city', at: 'r', b: 0 }, { p: [-38.9, -10.73], n: 'Masseté (local aproximado)', k: 'battle', at: 'l', b: 3 }, { p: [-39.15, -9.95], n: 'Belo Monte (Canudos)', k: 'star', at: 't', b: 5 }]
 },
 {
  tt: [1893.5, 1896.8], y: '1893–1896', t: 'Belo Monte', nopin: 1,
  beats: [
   { t: 'A cidade cresceu depressa. Em poucos anos, tinha milhares de casas de [[taipa|parede de barro socado sobre uma trama de madeira]], em ruelas apertadas, e duas igrejas.', cam: [-39.15, -9.958, 1300], at: [-39.15, -9.94], s: 'r', img: { i: 0, at: [-39.17, -9.965], s: 'bl' } },
   { t: 'Chegava gente de todo o sertão: vaqueiros, ex-escravizados, indígenas kiriri e kaimbé, famílias sem terra.', at: [-39.16, -9.95], s: 'l' },
   { np: 1, t: 'Os moradores plantavam, criavam cabras e vendiam couro nas vilas vizinhas. A cachaça era proibida, e a vida girava em torno das rezas.', at: [-39.153, -9.952], s: 'l', img: { i: 1, at: [-39.12, -9.962], s: 'r' } },
   { np: 1, t: 'Só que nem todo mundo gostou. Os fazendeiros da região perdiam trabalhadores baratos, que iam embora para Belo Monte.', at: [-39.16, -9.945], s: 'l' },
   { t: 'A Igreja via um beato fora do seu controle. E os republicanos desconfiavam de um ninho de [[monarquistas|pessoas que queriam a volta do imperador]].', at: [-39.16, -9.945], s: 'l' },
   { box: 1, at: [-39.15, -9.95], s: 'l' },
   { mw: 1, t: 'Na África, em 1º de março de 1896, o exército da Etiópia, comandado pelo imperador Menelik II, derrotou um exército italiano na batalha de Adwa. Enquanto potências europeias repartiam quase toda a África entre si, a Etiópia, que os europeus chamavam de Abissínia, continuou independente. O mapa mostra a África em 1914.', hist: 1914, cam: [27, 6, 1.5], at: [38.9, 14.16], s: 'l', mk: { p: [38.9, 14.16], n: 'Adwa, 1896' } }
  ],
  box: { t: 'Era mesmo um estado paralelo?', p: 'Belo Monte tinha regras próprias e não obedecia à República. Mas nunca declarou independência nem tentou crescer à força. A imagem de uma ameaça armada foi criada por jornais e políticos de Salvador e do Rio. Hoje os historiadores a descrevem como uma comunidade religiosa de sertanejos.' },
  img: [
   { f: 'img/canudos/village.jpg', fr: 'foto', tl: 'Casas de Belo Monte', c: 'Casas de taipa em Belo Monte, numa das raras fotos da cidade.', a: 'Autor desconhecido, fim do século XIX · domínio público, via Wikimedia Commons' },
   { f: 'img/canudos/planta.jpg', fr: 'mapa', tl: 'Planta da cidade, 1897', c: 'Planta do arraial desenhada pelo coronel Siqueira Menezes em 1897. O rio Vaza-Barris contorna a cidade; embaixo fica o Morro da Favela.', a: 'Siqueira Menezes, 1897 · domínio público, via Wikimedia Commons' }
  ],
  cam: [-39.15, -9.958, 1300], hl: ['BA'],
  zones: [{ c: [-39.15, -9.95], r: .022, n: 'Belo Monte (ilustração, área aproximada)', town: 1, out: 6 }],
  lines: [{ k: 'w', n: 'Rio Vaza-Barris', at: .15, arrow: false, out: 6, p: [[-39.22, -9.948], [-39.19, -9.962], [-39.15, -9.976], [-39.11, -9.986], [-39.07, -9.998]] }],
  marks: [{ p: [-39.153, -9.952], n: 'Igreja de Santo Antônio', k: 'church', at: 'l', out: 6 }, { p: [-39.147, -9.953], n: 'Igreja Nova (Bom Jesus)', k: 'church', at: 'r', out: 6 }]
 },
 {
  tt: 1896.88, y: 'nov. 1896', t: 'A madeira que não chegou',
  beats: [
   { t: 'Em 1896, Belo Monte encomendou e pagou madeira em Juazeiro, para terminar a igreja nova. Só que a madeira nunca foi entregue.', cam: [-39.8, -9.68, 42], at: [-40.5, -9.41], s: 'r' },
   { t: 'Correu o boato de que os conselheiristas iam buscá-la à força. Com isso, o juiz de Juazeiro pediu tropas ao governador da Bahia.', at: [-40.5, -9.41], s: 'b' },
   { np: 1, t: 'Cerca de cem soldados, comandados pelo tenente Pires Ferreira, partiram rumo a Canudos.', at: [-40.0, -9.6], s: 'b' },
   { t: 'Na madrugada de 21 de novembro, na vila de Uauá, foram surpreendidos por sertanejos que avançavam rezando e carregando cruzes.', at: [-39.48, -9.84], s: 't' },
   { t: 'Depois de horas de luta, com mortos dos dois lados, a tropa recuou. Era a primeira expedição, e a primeira derrota.', at: [-39.48, -9.84], s: 'b' }
  ],
  cam: [-39.8, -9.68, 42], hl: ['BA'],
  lines: [
   { k: 'r', v: 'tropa', n: '1ª expedição: cerca de 100 soldados', b: 2, p: [[-40.50, -9.41], [-40.0, -9.6], [-39.48, -9.84]] },
   { k: 's', v: 'pe', n: 'Sertanejos', np: [-39.33, -10.04], b: 3, p: [[-39.15, -9.95], [-39.45, -9.86]] }
  ],
  marks: [{ p: [-40.50, -9.41], n: 'Juazeiro', k: 'city', at: 't', b: 0 }, { p: [-39.48, -9.84], n: 'Uauá', k: 'battle', at: 't', b: 3 }]
 },
 {
  tt: 1897.04, y: 'jan. 1897', t: 'A emboscada do Cambaio',
  beats: [
   { t: 'O governo, então, mandou uma tropa bem maior: uns 550 soldados, com canhões, comandados pelo major Febrônio de Brito.', cam: [-39.4, -10.5, 34], at: [-39.63, -10.98], s: 'r' },
   { t: 'Eles foram de trem até Queimadas, onde a ferrovia acabava. De lá, seguiram a pé pela [[caatinga|vegetação do sertão, de arbustos secos e espinhentos]], passando por Monte Santo.', at: [-39.45, -10.7], s: 'l' },
   { np: 1, t: 'Só que os sertanejos conheciam cada pedra e cada trilha da região.', at: [-39.15, -9.95], s: 'r' },
   { t: 'Em janeiro de 1897, na serra do Cambaio, eles atacaram de surpresa.', at: [-39.24, -10.15], s: 'r' },
   { t: 'Sem munição e sem comida, a expedição teve de voltar. Era a segunda derrota.', at: [-39.33, -10.44], s: 'l' }
  ],
  cam: [-39.4, -10.45, 38], hl: ['BA'],
  lines: [
   { k: 'r', v: 'tropa', n: '2ª expedição: cerca de 550 soldados', at: .22, b: 1, p: [[-39.63, -10.98], [-39.33, -10.44], [-39.24, -10.15]] },
   { k: 's', v: 'pe', c: 1, b: 3, p: [[-39.15, -9.95], [-39.22, -10.11]] }
  ],
  marks: [{ p: [-39.63, -10.98], n: 'Queimadas (fim da ferrovia)', k: 'city', at: 'r', b: 0 }, { p: [-39.33, -10.44], n: 'Monte Santo', k: 'city', at: 'r', b: 1 }, { p: [-39.24, -10.15], n: 'Serra do Cambaio (aprox.)', k: 'battle', at: 'r', b: 3 }]
 },
 {
  tt: 1897.2, y: 'mar. 1897', t: 'A queda de Moreira César',
  beats: [
   { t: 'Duas derrotas para sertanejos pobres viraram escândalo no país inteiro. Por isso, o governo federal mandou o coronel Antônio Moreira César.', cam: [-39.26, -10.2, 48], at: [-39.33, -10.44], s: 'r', img: { i: 1, at: [-39.62, -10.12], s: 'l' } },
   { t: 'Ele era famoso pela violência com que tinha esmagado uma revolta em Santa Catarina. Trazia cerca de 1.300 homens, com artilharia.', at: [-39.3, -10.25], s: 'r' },
   { np: 1, img: { off: 1 }, t: 'Em 3 de março de 1897, atacou a cidade de frente. Só que, nas ruelas de Belo Monte, os soldados se perderam e foram atacados de todos os lados.', at: [-39.15, -9.95], s: 'r' },
   { t: 'Moreira César foi ferido de morte. A tropa fugiu e largou armas e munição, que foram parar nas mãos dos sertanejos.', at: [-39.15, -9.95], s: 'r', img: { i: 0, at: [-39.32, -10.05], s: 'l' } },
   { np: 1, t: 'A notícia chocou o país. No Rio de Janeiro, multidões atacaram jornais monarquistas, pois achavam que eles apoiavam Canudos num plano para trazer o imperador de volta.', at: [-39.2, -10.3], s: 'r' }
  ],
  img: [{ f: 'img/canudos/combate.jpg', fr: 'doc', tl: 'Gravura de revista, 1897', c: 'A morte do capitão Salomão da Rocha, defendendo um canhão na retirada da terceira expedição. Gravura publicada no Rio de Janeiro em 1897, pelo lado do governo: os sertanejos aparecem como _fanáticos_.', a: 'Angelo Agostini, revista _Don Quixote_ nº 82, 1897 · domínio público, via Wikimedia Commons' },
   { f: 'img/canudos/moreira.jpg', fr: 'doc', tl: 'O coronel Moreira César', c: 'O coronel Antônio Moreira César, num retrato publicado em 1897, o ano em que morreu em Canudos. Ele veste o uniforme de gala do Exército, com dragonas, os enfeites dos ombros.', a: 'Litografia assinada por P. Netto, 1897 · domínio público, via Wikimedia Commons' }],
  cam: [-39.26, -10.2, 48], hl: ['BA'],
  lines: [{ k: 'r', v: 'tropa', n: '3ª expedição: cerca de 1.300 soldados', b: 1, p: [[-39.33, -10.44], [-39.3, -10.2], [-39.17, -9.98]] }],
  marks: [{ p: [-39.33, -10.44], n: 'Monte Santo', k: 'city', at: 'r', b: 0 }, { p: [-39.2, -10.02], n: 'Derrota da 3ª expedição', k: 'battle', at: 'l', b: 2 }]
 },
 {
  tt: [1897.45, 1897.76], y: 'jun.–out. 1897', t: 'A quarta expedição',
  beats: [
   { t: 'Agora era uma guerra nacional. Batalhões de quase todo o país chegaram de navio a Salvador.', cam: [-38.6, -12.2, 11], at: [-38.5, -12.97], s: 'r' },
   { t: 'De lá, seguiram de trem até Queimadas.', at: [-39.63, -10.98], s: 'l' },
   { np: 1, t: 'Sob o comando do general Artur Oscar, avançaram duas colunas: uma por Monte Santo, outra vinda de Sergipe, por Jeremoabo.', cam: [-38.6, -10.7, 15], at: [-38.47, -10.07], s: 'r', img: { i: 1, at: [-39.6, -9.9], s: 'l' } },
   { t: 'Ao todo, cerca de 10 mil soldados cercaram Belo Monte.', at: [-39.15, -9.95], s: 'tl', img: { i: 0, at: [-38.4, -10.9], s: 'br' } },
   { np: 1, t: 'O próprio ministro da Guerra, o marechal Bittencourt, foi a Monte Santo cuidar da comida e da munição da tropa.', at: [-39.33, -10.44], s: 'l' },
   { t: 'Enquanto isso, os canhões bombardeavam as igrejas da cidade, semana após semana.', at: [-39.15, -9.95], s: 'tl' }
  ],
  img: [{ f: 'img/canudos/batalhao.jpg', fr: 'foto', tl: 'Soldados diante de Canudos', c: 'O 40º Batalhão de Infantaria, vindo do Pará, no acampamento diante de Canudos. Vieram tropas de quase todo o país.', a: 'Flávio de Barros, 1897 · domínio público, via Wikimedia Commons' },
   { f: 'img/canudos/altocomando.jpg', fr: 'foto', tl: 'O alto comando', c: 'Oficiais do alto comando da quarta expedição no acampamento, em 1897. Atrás deles, as barracas cobertas de galhos secos da caatinga.', a: 'Flávio de Barros, 1897 · domínio público, via Wikimedia Commons' }],
  cam: [-38.6, -11.3, 13], hl: ['BA', { id: 'SE', b: 2 }],
  lines: [
   { k: 'm', v: 'vapor', n: 'Por mar, de outros estados', b: 0, p: [[-38.6, -16.5], [-38.75, -14.6], [-38.5, -12.97]] },
   { k: 'r', v: 'trem', n: 'Ferrovia até Queimadas', b: 1, p: [[-38.5, -12.97], [-38.95, -12.25], [-39.63, -10.98]] },
   { k: 'r', v: 'tropa', n: '1ª coluna', np: [-39.85, -10.3], b: 2, p: [[-39.63, -10.98], [-39.33, -10.44], [-39.17, -9.98]] },
   { k: 'r', v: 'tropa', n: '2ª coluna', np: [-38.1, -10.75], b: 2, p: [[-37.07, -10.91], [-38.47, -10.07], [-39.13, -9.96]] }
  ],
  marks: [{ p: [-38.5, -12.97], n: 'Salvador', k: 'cap', at: 'r', b: 0 }, { p: [-39.63, -10.98], n: 'Queimadas', k: 'city', at: 'l', b: 1 }, { p: [-39.33, -10.44], n: 'Monte Santo', k: 'city', at: 'l', b: 2 }, { p: [-37.07, -10.91], n: 'Aracaju', k: 'cap', at: 'r', b: 2 }, { p: [-38.47, -10.07], n: 'Jeremoabo', k: 'city', at: 'r', b: 2 }]
 },
 {
  tt: 1897.76, y: '5 out. 1897', t: 'Canudos não se rendeu', nopin: 1,
  beats: [
   { t: 'Em 22 de setembro de 1897, Antônio Conselheiro morreu, provavelmente de [[disenteria|infecção no intestino, com diarreia forte]].', cam: [-39.15, -9.958, 1300], at: [-39.15, -9.94], s: 'r' },
   { t: 'Mesmo assim, a cidade não se entregou. A luta continuou casa por casa, por mais duas semanas.', at: [-39.15, -9.952], s: 'r' },
   { q: 1, at: [-39.15, -9.952], s: 'r' },
   { np: 1, t: 'Muitos prisioneiros foram degolados depois de se render.', at: [-39.16, -9.95], s: 'l', img: { i: 1, at: [-39.13, -9.95], s: 'r' } },
   { t: 'Mulheres e crianças foram levadas, e algumas foram entregues como criadas.', at: [-39.16, -9.95], s: 'l', img: { i: 0, at: [-39.13, -9.95], s: 'r' } },
   { t: 'As estimativas falam em até 25 mil mortos, somando sertanejos e soldados.', at: [-39.16, -9.95], s: 'l' },
   { t: 'A cabeça do Conselheiro foi cortada e levada a Salvador, para que médicos procurassem nela sinais de loucura. Não encontraram nenhum.', at: [-39.16, -9.95], s: 'l' }
  ],
  q: { t: 'Canudos não se rendeu. Exemplo único em toda a história, resistiu até ao esgotamento completo. (...) Eram quatro apenas: um velho, dois homens feitos e uma criança, na frente dos quais rugiam raivosamente cinco mil soldados.', a: 'Euclides da Cunha, Os Sertões (1902)' },
  img: [{ f: 'img/canudos/prisioneiros.jpg', fr: 'foto', tl: 'Prisioneiras, 1897', c: 'Mulheres e crianças sobreviventes, presas pelo Exército no fim da guerra. Ao fundo, os soldados.', a: 'Flávio de Barros, fotógrafo da 4ª expedição, 1897 · domínio público, via Wikimedia Commons' },
   { f: 'img/canudos/cavalaria.jpg', fr: 'foto', tl: 'Sertanejos presos, 1897', c: 'Sertanejos presos por soldados da cavalaria, numa foto de 1897. Repare que todos estão parados, em pose: as câmeras da época precisavam de imobilidade, e a cena provavelmente foi montada para a foto.', a: 'Flávio de Barros, _Prisão de jagunços pela cavalaria_, 1897 · domínio público, via Wikimedia Commons' }],
  cam: [-39.15, -9.958, 1300], hl: ['BA'],
  zones: [{ c: [-39.15, -9.95], r: .022, n: 'Belo Monte incendiada (ilustração)', town: 2 }],
  lines: [{ k: 'w', n: 'Rio Vaza-Barris', at: .15, arrow: false, p: [[-39.22, -9.948], [-39.19, -9.962], [-39.15, -9.976], [-39.11, -9.986], [-39.07, -9.998]] }],
  marks: [{ p: [-39.15, -9.952], n: 'Último reduto, 5 de outubro', k: 'battle', at: 'r', b: 1 }]
 },
 {
  kind: 'epi', y: '1897–hoje', t: 'O que ficou de Canudos', pinB: 1, pinN: 'Canudos, hoje sob o açude',
  beats: [
   { ask: 1 },
   { t: 'Agora dá para responder. Para os fazendeiros, para a Igreja e para os republicanos, Belo Monte era uma ameaça: tirava trabalhadores, escapava dos padres e, diziam os jornais, conspirava pela volta do imperador.', cam: [-40.5, -12, 3.4], at: [-39.15, -9.95], s: 'r' },
   { t: 'Nunca apareceu prova dessa conspiração. Mas, a cada derrota, a honra do Exército e da jovem República ficava em jogo, e a guerra cresceu até destruir a cidade.', at: [-39.15, -9.95], s: 'r' },
   { np: 1, t: 'Euclides da Cunha acompanhou o fim da guerra como repórter do jornal _O Estado de S. Paulo_. Em 1902, publicou _Os Sertões_, um dos livros mais importantes do Brasil.', cam: [-42.5, -16.5, 3.2], at: [-46.63, -23.55], s: 'l', img: { i: 1, at: [-37.5, -18], s: 'r' } },
   { t: 'O livro mudou o jeito como o litoral via o sertão: “O sertanejo é, antes de tudo, um forte.”', at: [-41, -12], s: 'r' },
   { np: 1, img: { off: 1 }, t: 'E a palavra “favela”? Soldados que voltaram ao Rio, à espera do pagamento, ergueram barracos num morro da cidade e o apelidaram de Morro da Favela.', at: [-43.19, -22.9], s: 'r' },
   { t: 'Era o nome de um morro perto de Canudos, coberto por uma planta chamada favela.', at: [-39.15, -9.95], s: 'r' },
   { np: 1, t: 'Em 1969, as águas do açude de Cocorobó cobriram as ruínas de Belo Monte. Nas secas fortes, elas reaparecem. Hoje, a região é um parque estadual.', at: [-39.15, -9.95], s: 'r', img: { i: 0, at: [-37.5, -13], s: 'r' } }
  ],
  quiz: [
   { q: 'Por que tanta gente se mudou para Belo Monte?', o: ['Porque o governo pagava para as pessoas morarem lá', 'Porque a cidade oferecia terra, trabalho e fé a sertanejos pobres, num sertão de seca e de coronéis', 'Porque lá tinham achado ouro'], a: 1, e: 'Vaqueiros, ex-escravizados, indígenas e famílias sem terra viam em Belo Monte um lugar para viver longe dos coronéis, perto do Conselheiro.' },
   { q: 'Por que a guerra cresceu até destruir a cidade?', o: ['Belo Monte tinha declarado independência do Brasil', 'Belo Monte atacou Salvador e o Rio de Janeiro', 'A cidade era vista como ameaça e, a cada derrota do Exército, a honra do governo ficava em jogo'], a: 2, e: 'Fazendeiros, Igreja e republicanos viam perigo em Belo Monte. Depois de três derrotas, o governo mandou 10 mil soldados.' },
   { q: 'De onde vem a palavra “favela”?', o: ['De um morro perto de Canudos, cujo nome os soldados levaram para o Rio', 'De um bairro antigo de Lisboa', 'De uma lei da República de 1889'], a: 0, e: 'O morro perto de Canudos era coberto pela planta favela. Os soldados que voltaram ao Rio deram esse nome ao morro onde foram morar.' }
  ],
  img: [{ f: 'img/canudos/ruinas.jpg', fr: 'foto', tl: 'Ruínas da Igreja Nova', c: 'Ruínas da Igreja Nova (Bom Jesus), derrubada pelos canhões em 1897. Hoje o lugar está sob as águas do açude de Cocorobó.', a: 'Flávio de Barros, 1897 · domínio público, via Wikimedia Commons' },
   { f: 'img/canudos/euclides.jpg', fr: 'doc', tl: 'Euclides da Cunha', c: 'Euclides da Cunha num desenho da década de 1890. Engenheiro e ex-oficial do Exército, ele chegou a comparar Canudos a uma revolta de monarquistas. Depois de ver o fim da guerra, escreveu em _Os Sertões_ que a campanha tinha sido “um crime”.', a: 'Desenho atribuído a Laudelino Freire, década de 1890 · domínio público, via Wikimedia Commons' }],
  lay: ['clima'],
  cam: [-42.5, -15.5, 3.4], hl: [{ id: 'BA', c: 1, b: 1, out: 3 }],
  lines: [{ k: 'r', v: 'vapor', n: 'Soldados voltam ao Rio', b: 5, p: [[-39.15, -9.95], [-39.63, -10.98], [-38.5, -12.97], [-38.3, -14.8], [-38.6, -17.9], [-40.1, -21.4], [-41.9, -23.2], [-43.19, -22.90]] }],
  marks: [{ p: [-43.19, -22.90], n: 'Morro da Providência: a primeira “favela”', k: 'city', at: 'r', b: 5 }, { p: [-46.63, -23.55], n: 'São Paulo: O Estado de S. Paulo', k: 'city', at: 'l', b: 3 }]
 }
 ]
},
/* Bandeiras: São Paulo é o lugar principal (pin). A rota de Raposo Tavares aparece em dois capítulos com a mesma definição (RAPOSO). */
{
 id: 'bandeirantes', cover: 'img/capas/bandeirantes.jpg', thumb: 'img/capas/bandeirantes-p.jpg', group: 'Brasil', y0: 1650, scale: 'lin',
 som: ['misterio', 'calmo', 'tenso', 'epico', 'viagem', 'misterio', 'tenso', 'epico', 'viagem', 'calmo', 'misterio'],
 title: 'Bandeiras: o Brasil anda para oeste',
 period: '1554–1750',
 place: 'Interior do Brasil',
 lead: 'Em 2021, uma estátua de bandeirante pegou fogo em São Paulo. Quem foram esses homens? Por dois séculos, expedições saídas de uma vila pobre caçaram indígenas para escravizar, acharam ouro e levaram a fronteira do Brasil muito além da linha de Tordesilhas.',
 ask: 'Por que uma estátua de bandeirante foi incendiada em São Paulo, em 2021?',
 pin: { p: [-46.63, -23.55], n: 'São Paulo' },
 legend: { s: 'Bandeirantes (paulistas)', r: 'Jesuítas, guaranis e espanhóis', w: 'Rio', m: 'Trajeto', d: 'Linha de Tordesilhas' },
 sources: 'John M. Monteiro, _Negros da terra: índios e bandeirantes nas origens de São Paulo_ (1994); Sérgio Buarque de Holanda, _Monções_ (1945) e _Caminhos e fronteiras_ (1957); Jaime Cortesão, _Raposo Tavares e a formação territorial do Brasil_ (1958) e _Alexandre de Gusmão e o Tratado de Madri_ (1950); Antonio Ruiz de Montoya, _Conquista espiritual_ (1639); Flávio dos Santos Gomes, _Palmares_ (2005); Jorge Pimentel Cintra, estudos sobre o Mapa das Cortes (_Anais do Museu Paulista_ e _Boletim de Ciências Geodésicas_, 2012); Boris Fausto, _História do Brasil_; Katia Abud, _O sangue intimorato e as nobilíssimas tradições_ (tese, USP, 1985), sobre a criação do herói bandeirante. Os números de cativos, de combatentes e de viajantes são estimativas e variam muito entre os autores; várias datas e lugares também.',
 steps: [
 {
  kind: 'intro', y: '1554–1750', t: 'A estátua que pegou fogo', nopin: 1,
  beats: [
   { t: '24 de julho de 2021. Na zona sul de São Paulo, um grupo pôs fogo em pneus em volta de uma estátua de 10 metros de altura.', cam: [-46.68, -23.62, 220], at: [-46.703, -23.653], s: 'r', img: { i: 0, at: [-46.75, -23.64], s: 'l' } },
   { t: 'Ela mostra Manuel de Borba Gato, um [[bandeirante|homem que comandava ou seguia as bandeiras, expedições armadas que saíam de São Paulo para o interior]] que viveu há mais de 300 anos. O fogo foi apagado logo. A discussão, não.', at: [-46.703, -23.653], s: 'r' },
   { np: 1, t: 'Em São Paulo, os bandeirantes estão por toda parte. Dão nome ao palácio do governo, a avenidas e a estradas, como a Rodovia dos Bandeirantes.', cam: [-46.84, -23.25, 70], at: [-47.15, -23.35], s: 'l', img: { off: 1 } },
   { t: 'Para uns, eles foram heróis que fizeram o Brasil crescer. Para outros, caçadores de gente.', at: [-46.716, -23.583], s: 'r' },
   { np: 1, t: 'Quem foram, afinal, esses homens? A história deles começa há mais de 400 anos, numa vila pequena e pobre.', cam: [-52, -19, 2.2], at: [-46.63, -23.55], s: 'r', img: { off: 1 } },
   { ask: 1 }
  ],
  img: [{ f: 'img/bandeiras/chamas.jpg', fr: 'foto', tl: 'Borba Gato em chamas, 2021', c: 'A estátua de Borba Gato, no bairro de Santo Amaro, pegando fogo em 24 de julho de 2021. Feita pelo escultor Júlio Guerra e inaugurada em 1963, ela tem 10 metros de altura. O fogo foi apagado em pouco tempo, e a estátua foi restaurada.', a: 'Foto de Lucas Porto Martins, 2021 · licença CC BY 4.0, via Wikimedia Commons' }],
  cam: [-46.68, -23.62, 220],
  lines: [{ k: 'm', n: 'Rodovia dos Bandeirantes', arrow: false, at: .6, c: 1, b: 2, out: 4, p: [[-46.73, -23.50], [-46.82, -23.36], [-46.92, -23.2], [-47.0, -23.03], [-47.08, -22.92]] }],
  marks: [{ p: [-46.703, -23.653], n: 'Estátua de Borba Gato', k: 'star', at: 'r', b: 0, out: 4 }, { p: [-46.716, -23.583], n: 'Palácio dos Bandeirantes', k: 'cap', at: 'l', c: 1, b: 2, out: 4 },
   { p: [-47.06, -22.9], n: 'Campinas', k: 'city', at: 'r', c: 1, b: 2, out: 4 }, { p: [-46.63, -23.55], n: 'São Paulo', k: 'city', at: 'r', b: 0 }]
 },
 {
  tt: [1554, 1600], y: '1554–1600', t: 'Uma vila pobre no alto da serra', pinN: 'São Paulo, 1554',
  beats: [
   { t: 'Em 1554, padres [[jesuítas|religiosos católicos da Companhia de Jesus, que vinham converter os indígenas ao cristianismo]] ergueram um colégio no alto de uma serra, a uns 70 km do mar. Em volta dele nasceu a vila de São Paulo.', cam: [-46.5, -23.75, 45], at: [-46.63, -23.55], s: 'r', img: { i: 0, at: [-46.9, -23.55], s: 'l' } },
   { t: 'Para chegar lá, era preciso subir a serra do Mar, uma subida de uns 700 metros pela mata fechada.', at: [-46.45, -23.8], s: 'r' },
   { np: 1, t: 'Lá em cima, longe dos portos, a vila ficou isolada. No litoral do Nordeste, o açúcar enriquecia os donos de engenho. Em São Paulo, quase não havia o que vender.', cam: [-42, -16, 2.5], at: [-36.5, -9.5], s: 'r', img: { off: 1 } },
   { t: 'Os moradores eram poucos, e muitos eram [[mamelucos|filhos de portugueses com mulheres indígenas]]. Em casa, falavam mais a língua geral, de origem tupi, do que o português.', at: [-46.63, -23.55], s: 'r' },
   { np: 1, t: 'Só que, perto da vila, corria um rio diferente. Em vez de ir para o mar, o Tietê entrava terra adentro, rumo ao oeste.', cam: [-48.7, -22.4, 8], at: [-48.6, -22.5], s: 't' },
   { t: 'Por esse caminho, os paulistas sairiam atrás do que lhes faltava. E o que mais lhes faltava era gente para trabalhar.', at: [-50.3, -21.3], s: 't' }
  ],
  img: [{ f: 'img/bandeiras/fundacao.jpg', fr: 'quadro', tl: 'A fundação de São Paulo', c: 'A missa de fundação de São Paulo, numa pintura de 1909, mais de 350 anos depois. No centro, os jesuítas; em volta, os indígenas da região. A cena é uma recriação: não há imagens feitas na época.', a: 'Oscar Pereira da Silva, _Fundação de São Paulo_, 1909 · Museu Paulista da USP · domínio público, via Wikimedia Commons' }],
  cam: [-46.5, -23.75, 45],
  zones: [{ c: [-35.4, -8.2], r: 1.1, n: 'Engenhos de Pernambuco', b: 2 }, { c: [-38.6, -12.7], r: .9, n: 'Engenhos da Bahia', b: 2 }],
  lines: [
   { k: 's', v: 'pe', n: 'Subida da serra do Mar', at: .5, b: 1, out: 2, p: [[-46.39, -23.96], [-46.42, -23.85], [-46.5, -23.75], [-46.63, -23.56]] },
   { k: 'w', n: 'Rio Tietê', at: .8, arrow: false, b: 4, p: [[-46.2, -23.55], [-46.63, -23.52], [-47.3, -23.35], [-47.52, -23.21], [-48.1, -22.75], [-48.6, -22.5], [-49.3, -22.0], [-50.3, -21.3], [-51.4, -20.67]] }
  ],
  marks: [{ p: [-46.39, -23.96], n: 'São Vicente', k: 'city', at: 'b', b: 1 }]
 },
 {
  tt: [1628, 1632], y: '1628–1632', t: 'Caçadores de gente',
  beats: [
   { t: 'Para plantar trigo e criar gado, os paulistas precisavam de trabalhadores. Africanos escravizados custavam caro demais para a vila pobre. Por isso, eles iam buscar indígenas no [[sertão|nome que se dava ao interior desconhecido, longe da costa]].', cam: [-49.5, -23.2, 5.5], at: [-46.63, -23.55], s: 'r' },
   { t: 'Essas expedições se chamavam [[bandeiras|grupos armados que passavam meses ou anos no interior]]. Nelas, os paulistas eram poucos: a maioria era de indígenas aliados ou já escravizados.', at: [-48.3, -23.6], s: 'b', img: { i: 0, at: [-44.4, -21.4], s: 'r' } },
   { box: 1, at: [-46.63, -23.55], s: 'r' },
   { np: 1, t: 'O alvo mais cobiçado ficava a oeste, do lado espanhol da linha de Tordesilhas: as [[missões|aldeias organizadas pelos jesuítas, onde os indígenas viviam, rezavam e trabalhavam]] do Guairá, onde hoje é o Paraná. Ali, jesuítas a serviço da Espanha reuniam milhares de guaranis.', cam: [-50.2, -23.7, 8], at: [-52.4, -24], s: 'l', img: { off: 1 } },
   { t: 'Em 1628, uma grande bandeira, comandada por Manuel Preto e Antônio Raposo Tavares, atacou as missões. Em poucos anos, quase todas foram destruídas.', at: [-50.6, -23.3], s: 'b' },
   { t: 'Os jesuítas acusaram os paulistas de levar dezenas de milhares de cativos. O número pode ser exagerado; o total, ninguém sabe.', at: [-52.4, -24], s: 'l' },
   { np: 1, t: 'Em 1631, o padre Antonio Ruiz de Montoya juntou os sobreviventes e fugiu com eles rio abaixo, pelo Paraná, para o sul.', cam: [-53.5, -25.2, 5.5], at: [-54.3, -25.4], s: 'l', img: { i: 1, at: [-51.5, -26.5], s: 'r' } },
   { t: 'Mas os bandeirantes iriam atrás deles.', at: [-55.5, -27.3], s: 'l' }
  ],
  box: { t: 'Escravizar indígenas era permitido?', p: 'Desde 1570, as leis portuguesas só permitiam escravizar indígenas presos numa “guerra justa”. Os paulistas contornavam a lei: chamavam os cativos de “administrados”, como se apenas cuidassem deles. Na prática, eram escravos: trabalhavam à força e eram vendidos e deixados de herança.' },
  img: [
   { f: 'img/bandeiras/chefe.jpg', fr: 'quadro', tl: 'Um chefe bandeirante', c: 'Um chefe bandeirante, numa pintura dos anos 1920, quase 300 anos depois (o pintor se inspirou em Fernão Dias Pais, que aparece mais adiante). Repare no fundo: indígenas carregam a bagagem nas costas. Nas bandeiras, eles eram a maioria.', a: 'Henrique Bernardelli, _Chefe bandeirante (Fernão Dias Paes Leme)_, 1923–1929 · Museu Mariano Procópio, Juiz de Fora · domínio público, via Wikimedia Commons' },
   { f: 'img/bandeiras/montoya.jpg', fr: 'quadro', tl: 'O padre Ruiz de Montoya', c: 'Antonio Ruiz de Montoya, o jesuíta que guiou a fuga dos guaranis do Guairá. Detalhe de uma pintura antiga, de autor desconhecido, na igreja de São Pedro, em Lima, no Peru, onde ele morreu em 1652.', a: 'Pintura de autor desconhecido · foto de Jonathan Adrianzén, 2016 · licença CC BY-SA 4.0, via Wikimedia Commons' }
  ],
  lay: ['rios'],
  cam: [-49.5, -23.2, 5.5],
  zones: [{ poly: [[-54.3, -23.1], [-52.6, -22.55], [-51.0, -22.6], [-50.6, -24.4], [-51.5, -25.4], [-54.3, -25.2]], k: 'r', n: 'Missões do Guairá (aprox.)', lab: [-52.4, -24.2], b: 3 }],
  lines: [
   { ...TL, b: 3 },
   { k: 's', v: 'pe', n: 'Bandeira de 1628', at: .5, b: 4, p: [[-46.63, -23.55], [-47.9, -23.6], [-49.4, -23.5], [-50.6, -23.3], [-51.6, -23.2]] },
   { k: 'r', v: 'canoa', n: 'Fuga dos guaranis, 1631', at: .55, b: 6, p: [[-52.0, -22.7], [-52.9, -22.6], [-53.4, -23.0], [-54.0, -24.0], [-54.5, -25.4], [-54.7, -26.4], [-55.5, -27.3]] }
  ],
  marks: [{ p: [-52.0, -22.7], n: 'Missões de Loreto e Santo Inácio', k: 'church', at: 't', b: 3 }, { p: [-55.53, -27.26], n: 'Novas missões', k: 'church', at: 'l', b: 6 }]
 },
 {
  tt: 1641.2, y: 'mar. 1641', t: 'Os guaranis pegam em armas', nopin: 1,
  beats: [
   { t: 'Os jesuítas e os guaranis refizeram as missões mais ao sul, entre os rios Paraná e Uruguai, onde hoje ficam a Argentina, o Paraguai e o Rio Grande do Sul.', cam: [-54.3, -28.1, 9], at: [-55.9, -27.6], s: 't', img: { i: 0, at: [-50.8, -30.2], s: 'r' } },
   { t: 'Só que os bandeirantes continuaram vindo, missão após missão.', at: [-54.5, -28.4], s: 'r' },
   { np: 1, t: 'Por isso, os jesuítas pediram ao rei da Espanha algo raro: licença para dar armas de fogo aos indígenas. Em 1640, o rei permitiu.', at: [-55.6, -27.6], s: 'l' },
   { t: 'Os guaranis treinaram com espingardas e prepararam canoas de guerra, sob o comando de um [[cacique|chefe indígena]] guarani, Nicolás Ñeenguirú.', at: [-55.6, -27.6], s: 'l' },
   { np: 1, t: 'Em março de 1641, uma grande bandeira desceu o rio Uruguai em canoas. Na foz de um riacho chamado Mbororé, os guaranis esperavam.', cam: [-54.6, -27.6, 16], at: [-54.0, -27.3], s: 't' },
   { t: 'Eles venceram a luta, na água e em terra. Quantos combateram de cada lado, as fontes não concordam.', at: [-54.95, -27.72], s: 'b' },
   { np: 1, t: 'Foi uma das maiores derrotas dos bandeirantes. Depois dela, os grandes ataques às missões do sul quase acabaram.', at: [-54.95, -27.72], s: 'b' },
   { t: 'Com esse caminho fechado, para onde os paulistas iriam?', at: [-54.0, -27.3], s: 't' }
  ],
  img: [{ f: 'img/bandeiras/missoes.jpg', fr: 'mapa', tl: 'As missões, mapa de 1732', c: 'Parte de um mapa feito pelos jesuítas em 1732, noventa anos depois de Mbororé (cópia impressa em 1867). Cada igrejinha é uma missão: repare nos nomes de santos, como San Ignacio e Loreto, entre o rio Paraná, à esquerda, e o Uruguai, que desce no meio.', a: 'Mapa da Província Jesuítica do Paraguai, Roma, 1732, gravado por Giovanni Petroschi; fac-símile de Victor Martin de Moussy, 1867 · domínio público, via Wikimedia Commons (David Rumsey Map Collection)' }],
  lay: ['rios'],
  cam: [-54.3, -28.1, 9],
  zones: [{ c: [-55.9, -27.7], r: .8, k: 'r', n: 'Novas missões', b: 0, out: 4 }],
  lines: [
   { k: 'w', n: 'Rio Uruguai', at: .78, arrow: false, b: 0, p: [[-52.6, -27.3], [-53.3, -27.2], [-54.0, -27.2], [-54.95, -27.72], [-55.9, -28.4], [-56.6, -29.3], [-57.3, -30.4]] },
   { k: 'w', n: 'Rio Paraná', at: .04, arrow: false, b: 0, p: [[-54.6, -25.6], [-54.8, -26.6], [-55.5, -27.3], [-56.4, -27.45], [-57.6, -27.35], [-58.6, -27.4]] },
   { k: 's', v: 'canoa', n: 'Bandeira de 1641', at: .4, b: 4, p: [[-52.9, -27.25], [-53.6, -27.2], [-54.4, -27.4], [-54.9, -27.69]] }
  ],
  marks: [{ p: [-54.95, -27.72], n: 'Mbororé, março de 1641', k: 'battle', at: 'b', b: 5 }]
 },
 {
  tt: [1648, 1651], y: '1648–1651', t: 'A viagem de 10 mil quilômetros',
  beats: [
   { t: 'Em 1648, o mesmo Raposo Tavares que atacara o Guairá saiu de São Paulo com cerca de 200 paulistas e mais de mil indígenas, segundo as estimativas.', cam: [-56, -14, 1.75], at: [-46.63, -23.55], s: 'r', img: { i: 0, at: [-42, -16], s: 'r' } },
   { t: 'O que ele buscava? Indígenas para escravizar, prata ou terras para o rei de Portugal. Os historiadores ainda discutem.', at: [-46.63, -23.55], s: 'r' },
   { np: 1, hist: 1650, t: 'Primeiro, a bandeira foi até o rio Paraguai. Depois, chegou ao pé dos Andes, perto das terras espanholas da prata.', at: [-63.2, -17.8], s: 'l' },
   { t: 'Dali, desceu os rios Mamoré e Madeira até o Amazonas, e o Amazonas até Gurupá, perto de Belém, em 1651.', at: [-58, -3.5], s: 'b' },
   { np: 1, t: 'Foram mais de 10 mil quilômetros em três anos, mais que a distância de São Paulo a Lisboa.', at: [-56, -12], s: 'r' },
   { t: 'Dos que partiram, voltaram vivos só algumas dezenas, contam as fontes. Não acharam prata.', at: [-51.65, -1.4], s: 'r' },
   { t: 'Mas tinham dado uma volta enorme por dentro do continente, pelas beiradas do que hoje é o Brasil. E o rei de Portugal estava de olho no interior.', at: [-56, -12], s: 'r' },
   { mw: 1, hist: 1650, t: 'Na Europa, em 1648, os tratados da Paz de Vestfália encerraram a Guerra dos Trinta Anos, que tinha devastado boa parte da atual Alemanha. No mesmo ano, a Espanha reconheceu a independência dos Países Baixos.', cam: [9, 51, 4], at: [7.63, 51.96], s: 'tl', mk: { p: [7.63, 51.96], n: 'Münster, 1648' } }
  ],
  img: [{ f: 'img/bandeiras/raposo.jpg', fr: 'figurinha', tl: 'Raposo Tavares em mármore', c: 'Estátua de Raposo Tavares feita nos anos 1920 pelo escultor Luigi Brizzolara para o Museu Paulista, quase 300 anos depois da viagem. O rosto é imaginado: a mão na testa, olhando ao longe, mostra como o século XX quis lembrar os bandeirantes.', a: 'Luigi Brizzolara, década de 1920 · Museu Paulista da USP · foto de Rodrigo Tetsuo Argenton, 2018 · licença CC BY-SA 4.0, via Wikimedia Commons' }],
  lay: ['rios', 'relevo'],
  cam: [-56, -14, 1.75],
  lines: [
   { ...TL },
   { ...RAPOSO, b: 2 }
  ],
  marks: [{ p: [-65.75, -19.59], n: 'Potosí (prata)', k: 'city', at: 'l', c: 1, b: 2 }, { p: [-51.65, -1.4], n: 'Gurupá, 1651', k: 'star', at: 'r', b: 3 }]
 },
 {
  tt: [1674, 1682], y: '1674–1682', t: 'As esmeraldas que não eram',
  beats: [
   { t: 'Portugal estava pobre, depois de quase 30 anos de guerra contra a Espanha, e sonhava com uma mina como a de Potosí.', cam: [-55, -19, 2.0], at: [-65.75, -19.59], s: 'r' },
   { t: 'Por isso, o rei passou a prometer títulos e honras aos paulistas que achassem ouro, prata ou pedras preciosas.', at: [-46.63, -23.55], s: 'r' },
   { np: 1, t: 'Em 1674, Fernão Dias Pais, um rico bandeirante de 66 anos, partiu atrás de esmeraldas, com o título de “governador das esmeraldas”.', cam: [-44.6, -20.5, 7.5], at: [-46.63, -23.55], s: 'r' },
   { t: 'Passou sete anos no sertão de Minas Gerais, abrindo roças e pousos pelo caminho.', at: [-44.6, -21.1], s: 'l' },
   { t: 'Achou enfim pedras verdes. Mas morreu de febre em 1681, sem saber que eram turmalinas, pedras que na época quase não valiam nada.', cam: [-43.4, -19.6, 13], at: [-44.03, -19.55], s: 'l', img: { i: 0, at: [-41.3, -21.0], s: 'r' } },
   { np: 1, t: 'Seu genro, Manuel de Borba Gato, o da estátua, ficou no sertão. Em 1682, brigou com um enviado do rei, Dom Rodrigo de Castel Blanco, que acabou morto, por ele ou por seus homens: as versões divergem.', at: [-44.03, -19.55], s: 'l' },
   { t: 'Borba Gato fugiu para o vale do rio Doce e passou anos escondido. Ali, guardava um segredo que valeria o perdão do rei.', at: [-42.6, -19.5], s: 'r' }
  ],
  img: [{ f: 'img/bandeiras/fernaodias.jpg', fr: 'quadro', tl: 'A morte de Fernão Dias', c: 'A morte de Fernão Dias na mata, como a imaginou o pintor Antônio Parreiras em 1920, quase 240 anos depois. Ninguém registrou a cena: sabe-se só que ele morreu de febre, perto do rio das Velhas.', a: 'Antônio Parreiras, _Morte de Fernão Dias Paes Leme_, 1920 · domínio público, via Wikimedia Commons' }],
  lay: ['rios', 'relevo'],
  cam: [-44.6, -20.5, 7.5],
  hl: [{ id: 'MG', b: 3 }],
  lines: [
   { k: 's', v: 'pe', n: 'Bandeira das esmeraldas (aprox.)', at: .45, b: 2, p: [[-46.63, -23.55], [-46.1, -22.5], [-45.2, -21.6], [-44.6, -21.1], [-44.25, -20.2], [-44.03, -19.55], [-43.8, -18.6], [-43.5, -17.9]] },
   { k: 's', v: 'pe', n: 'Fuga de Borba Gato', np: [-43.0, -18.95], b: 6, p: [[-44.03, -19.55], [-43.4, -19.4], [-42.6, -19.5]] },
   { k: 'w', n: 'Rio Doce', at: .7, arrow: false, b: 6, p: [[-43.1, -20.4], [-42.7, -19.8], [-42.4, -19.45], [-41.9, -19.35], [-41.2, -19.45], [-40.4, -19.55], [-39.82, -19.63]] }
  ],
  marks: [{ p: [-65.75, -19.59], n: 'Potosí (prata)', k: 'city', at: 'b', c: 1, b: 0, out: 2 }, { p: [-44.03, -19.55], n: 'Morte de Fernão Dias, 1681', k: 'city', at: 'l', b: 4 }, { p: [-43.5, -17.9], n: 'Pedras verdes (local incerto)', k: 'star', at: 't', b: 4 }]
 },
 {
  tt: [1687, 1695], y: '1687–1695', t: 'Soldados de aluguel', nopin: 1,
  beats: [
   { t: 'Enquanto isso, no Nordeste, os donos de engenho tinham um problema que não conseguiam resolver: Palmares.', cam: [-37.6, -8.4, 7.5], at: [-36.03, -9.16], s: 'r' },
   { t: 'Era um [[quilombo|comunidade formada por africanos e seus descendentes que fugiam da escravidão]] na serra da Barriga, hoje em Alagoas. Milhares de pessoas viviam ali livres havia quase cem anos.', at: [-36.03, -9.16], s: 'r', img: { i: 0, at: [-35.2, -6.6], s: 'r' } },
   { t: 'Expedição após expedição, o governo de Pernambuco não conseguia destruí-lo.', at: [-37.8, -9.2], s: 'b' },
   { np: 1, t: 'Por isso, em 1687, contratou um bandeirante que estava no sertão do Piauí: Domingos Jorge Velho.', at: [-41.5, -7.6], s: 'l', img: { i: 1, at: [-41.6, -10.6], s: 'l' } },
   { t: 'Era o que se chamava de [[sertanismo de contrato|quando o governo pagava bandeirantes para fazer guerra a indígenas ou a quilombos]]: em troca, ele ficaria com terras e com parte dos prisioneiros.', at: [-39.2, -8.6], s: 'l' },
   { q: 1, at: [-41.5, -7.6], s: 'l' },
   { np: 1, t: 'No começo de 1694, depois de semanas de cerco, sua tropa tomou a Cerca do Macaco, a principal povoação de Palmares.', cam: [-36.3, -9.0, 22], at: [-36.03, -9.16], s: 'r' },
   { t: 'Zumbi, o líder do quilombo, escapou. Mas foi traído, preso e morto em 20 de novembro de 1695. Hoje, essa data é o Dia da Consciência Negra.', at: [-36.03, -9.16], s: 'r' }
  ],
  q: { t: 'Este homem é um dos maiores selvagens com que tenho topado: quando se avistou comigo, trouxe consigo língua [intérprete], porque nem falar sabe.', a: 'Dom frei Francisco de Lima, bispo de Pernambuco, sobre Domingos Jorge Velho, carta ao rei, 1697' },
  img: [
   { f: 'img/bandeiras/palmares.jpg', fr: 'mapa', tl: 'Mapa holandês, 1647', c: 'Mapa do sul de Pernambuco, hoje Alagoas, feito para um livro holandês de 1647. À direita, o desenhista pôs pessoas negras livres perto de uma torre de vigia, numa cena que costuma ser lida como Palmares.', a: 'Georg Marcgrave e Frans Post, em Caspar Barlaeus, _Rerum per octennium in Brasilia_, 1647 · domínio público, via Wikimedia Commons' },
   { f: 'img/tordesilhas/bandeirantes.jpg', fr: 'quadro', tl: 'Domingos Jorge Velho', c: 'Domingos Jorge Velho (à frente), numa pintura de 1903, mais de 200 anos depois. Repare nas armas: pistola, faca, espada e espingarda. O pintor o imaginou; não se conhece retrato feito em vida.', a: 'Benedito Calixto, _Domingos Jorge Velho e o loco-tenente Antônio Fernandes de Abreu_, 1903 · Museu Paulista · domínio público, via Wikimedia Commons' }
  ],
  cam: [-37.6, -8.4, 7.5],
  hl: [{ id: 'AL', b: 1 }, { id: 'PE', b: 2, out: 6 }],
  zones: [{ c: [-36.1, -9.2], r: .45, k: 'o', n: 'Palmares (aprox.)', b: 1 }],
  lines: [{ k: 's', v: 'tropa', n: 'Do Piauí a Palmares (trajeto ilustrativo)', at: .2, b: 6, p: [[-41.8, -7.4], [-40.0, -8.3], [-38.3, -8.9], [-36.9, -9.2], [-36.1, -9.17]] }],
  marks: [{ p: [-34.88, -8.05], n: 'Recife', k: 'cap', at: 'r', b: 2 }, { p: [-41.8, -7.4], n: 'Sertão do Piauí', k: 'city', at: 't', b: 3 }, { p: [-36.03, -9.16], n: 'Cerca do Macaco, 1694', k: 'battle', at: 'r', b: 6 }]
 },
 {
  tt: [1693, 1709], y: '1693–1709', t: 'Ouro!',
  beats: [
   { t: 'Na década de 1690, bandeirantes acharam ouro nos rios de Minas Gerais. Quem achou primeiro, não se sabe: foram vários grupos, quase ao mesmo tempo.', cam: [-44, -20.6, 10.5], at: [-43.5, -20.39], s: 'r' },
   { t: 'Borba Gato contou ao governador onde ficava o ouro do rio das Velhas, perto de onde nasceria Sabará. Em troca, foi perdoado.', at: [-43.81, -19.89], s: 'l' },
   { np: 1, t: 'A notícia correu o mundo português. Gente de Portugal, da Bahia e de Pernambuco largou tudo para ir às minas.', cam: [-42, -18, 3.4], at: [-40, -15], s: 'r' },
   { t: 'Chegou tanta gente que, em 1697 e 1698, houve fome: havia ouro, mas faltava comida.', cam: [-44, -20.6, 10.5], at: [-43.5, -20.39], s: 'r' },
   { t: 'E quem tirava o ouro da água eram, sobretudo, africanos escravizados.', at: [-43.5, -20.39], s: 'r', img: { i: 0, at: [-40.6, -22.4], s: 'r' } },
   { np: 1, t: 'Os paulistas se achavam donos das minas e chamavam os recém-chegados de [[emboabas|apelido dado aos forasteiros; a origem da palavra é discutida]].', at: [-44.3, -20.9], s: 'l' },
   { t: 'Em 1708 e 1709, as brigas viraram guerra. Os paulistas perderam e, num lugar chamado Capão da Traição, muitos deles foram mortos depois de se render.', at: [-44.3, -21.1], s: 'l' },
   { t: 'Derrotados, eles foram procurar ouro ainda mais longe.', at: [-44.3, -21.1], s: 'l' }
  ],
  img: [{ f: 'img/bandeiras/ouro.jpg', fr: 'figurinha', tl: 'Lavagem do ouro', c: 'Africanos escravizados lavando cascalho atrás de ouro, perto do pico do Itacolomi, em Ouro Preto, o nome atual de Vila Rica. Desenho feito por volta de 1825, mais de cem anos depois da corrida do ouro, quando o trabalho ainda era quase o mesmo.', a: 'Johann Moritz Rugendas, _Lavage du minerai d’or près de la montagne Itacolumi_, em _Voyage pittoresque dans le Brésil_, 1835 · domínio público, via Wikimedia Commons' }],
  lay: ['rios', 'relevo'],
  cam: [-44, -20.6, 10.5],
  hl: [{ id: 'MG', b: 0 }],
  zones: [{ poly: [[-44.25, -19.55], [-43.15, -19.55], [-43.15, -20.75], [-44.25, -20.75]], k: 's', n: 'Região das minas', lab: [-43.7, -20.95], b: 0 }],
  lines: [
   { k: 'm', v: 'nau', n: 'De Portugal', at: .5, c: 1, b: 2, out: 3, p: [[-30, -12], [-38, -19], [-43.17, -22.9]] },
   { k: 'm', v: 'pe', n: 'Da Bahia', at: .5, c: 1, b: 2, out: 3, p: [[-38.5, -12.97], [-40.8, -15.5], [-42.8, -18.4], [-43.6, -19.9]] },
   { k: 'm', v: 'pe', c: 1, b: 2, out: 3, p: [[-43.17, -22.9], [-43.4, -21.7], [-43.5, -20.6]] }
  ],
  marks: [{ p: [-43.5, -20.39], n: 'Vila Rica, 1698', k: 'star', at: 'r', b: 0 }, { p: [-43.81, -19.89], n: 'Sabará', k: 'city', at: 'l', b: 1 },
   { p: [-38.5, -12.97], n: 'Salvador', k: 'cap', at: 'r', c: 1, b: 2, out: 3 }, { p: [-43.17, -22.9], n: 'Rio de Janeiro', k: 'city', at: 'r', c: 1, b: 2, out: 3 },
   { p: [-44.3, -21.1], n: 'Capão da Traição (aprox.)', k: 'battle', at: 'l', b: 6 }]
 },
 {
  tt: [1718, 1727], y: '1718–1727', t: 'Mais longe: Cuiabá e Goiás',
  beats: [
   { t: 'Em 1718, o bandeirante Pascoal Moreira Cabral achou ouro perto do rio Cuiabá, no meio da América do Sul. Ali nasceu a vila de Cuiabá.', cam: [-52.5, -19.5, 4.8], at: [-56.1, -15.6], s: 'l' },
   { t: 'Para chegar lá, os paulistas usavam as [[monções|comboios de dezenas de canoas que levavam gente e carga pelos rios]].', at: [-47.52, -23.21], s: 'r', img: { i: 0, at: [-46.2, -19.8], s: 'r' } },
   { t: 'Saíam de Porto Feliz, no Tietê, seguiam por vários rios e arrastavam as canoas por terra em Camapuã, até o rio Paraguai. Eram uns cinco meses de viagem.', at: [-54.04, -19.53], s: 'b' },
   { np: 1, t: 'No caminho havia corredeiras, febres e ataques: os paiaguás, canoeiros do rio Paraguai, e os guaicurus, guerreiros a cavalo, defendiam suas terras.', at: [-57.6, -18.6], s: 'l' },
   { np: 1, t: 'Mais ao norte, em 1725, Bartolomeu Bueno da Silva voltou de Goiás com ouro e ajudou a fundar o arraial que viraria Vila Boa.', at: [-50.14, -15.93], s: 'r', img: { off: 1 } },
   { t: 'Como o pai, era chamado de Anhanguera, “diabo velho” em tupi. Diz a lenda que o pai queimou aguardente e ameaçou pôr fogo nos rios se os indígenas não mostrassem o ouro. Hoje, uma estrada leva o apelido: a Via Anhanguera.', at: [-48.5, -19.5], s: 'r' },
   { t: 'Ouro, vilas e caminhos, todos muito a oeste da linha de Tordesilhas. De quem eram, afinal, essas terras?', at: [-48.6, -12.5], s: 'r' }
  ],
  img: [{ f: 'img/bandeiras/moncao.jpg', fr: 'quadro', tl: 'A partida da monção', c: 'Uma monção saindo de Porto Feliz, no rio Tietê, rumo a Cuiabá, numa pintura de 1897, mais de 150 anos depois. Repare nas canoas compridas, carregadas de gente e de caixas, e no padre que abençoa a viagem.', a: 'Almeida Júnior, _Partida da Monção_, 1897 · Museu Paulista da USP · domínio público, via Wikimedia Commons' }],
  lay: ['rios'],
  cam: [-52.5, -19.5, 4.8],
  hl: [{ id: 'MT', b: 0 }, { id: 'GO', b: 4 }],
  lines: [
   { ...TL, b: 6 },
   { k: 's', v: 'canoa', n: 'Rota das monções (aprox.)', np: [-51.3, -22.4], b: 2, p: [[-47.52, -23.21], [-48.6, -22.5], [-50.3, -21.3], [-51.4, -20.67], [-51.95, -21.1], [-52.9, -20.75], [-53.6, -20.1], [-54.04, -19.53], [-54.76, -18.5], [-55.8, -18.7], [-57.4, -18.6], [-57.55, -17.6], [-56.9, -16.6], [-56.1, -15.6]] },
   { k: 's', v: 'pe', n: 'Bandeira do Anhanguera (aprox.)', at: .5, b: 4, p: [[-46.63, -23.55], [-47.06, -22.9], [-47.8, -21.2], [-47.9, -19.9], [-48.8, -18.2], [-49.6, -16.9], [-50.14, -15.93]] }
  ],
  marks: [{ p: [-56.1, -15.6], n: 'Cuiabá, 1719', k: 'star', at: 'l', b: 0 }, { p: [-47.52, -23.21], n: 'Porto Feliz', k: 'city', at: 'r', b: 1 },
   { p: [-54.04, -19.53], n: 'Camapuã', k: 'city', at: 'r', b: 2, out: 4 }, { p: [-57.6, -18.6], n: 'Paiaguás e guaicurus', k: 'battle', at: 'b', b: 3, out: 4 },
   { p: [-50.14, -15.93], n: 'Vila Boa de Goiás', k: 'star', at: 'r', b: 4 }]
 },
 {
  tt: 1750.04, y: '13 jan. 1750', t: 'A terra é de quem a ocupa', nopin: 1,
  beats: [
   { t: 'Pela linha de Tordesilhas, Cuiabá, Vila Boa e quase todo o caminho de Raposo Tavares ficavam do lado espanhol.', cam: [-55, -16, 2.1], at: [-56.1, -15.6], s: 'l' },
   { np: 1, t: 'Em 13 de janeiro de 1750, Portugal e Espanha assinaram o Tratado de Madri, que trocou a linha velha por uma regra nova: cada reino ficaria com as terras que já ocupava.', at: [-62, -8], s: 'l' },
   { t: 'Quem defendeu essa regra foi Alexandre de Gusmão, um diplomata do rei de Portugal nascido em Santos.', at: [-46.33, -23.96], s: 'r' },
   { np: 1, t: 'Na negociação, os dois reinos usaram um mapa feito em Lisboa, o Mapa das Cortes.', at: [-48.6, -5], s: 'r', img: { i: 0, at: [-38, -6], s: 'r' } },
   { t: 'Hoje se sabe que esse mapa tinha erros de posição que favoreciam Portugal. Para estudiosos que mediram esses erros um a um, eles foram feitos de propósito.', at: [-56.1, -15.6], s: 'l' },
   { np: 1, t: 'O tratado também trocou terras: Portugal entregou a Colônia do Sacramento, no rio da Prata, e recebeu os Sete Povos das Missões, no atual Rio Grande do Sul.', cam: [-55, -27, 4.2], at: [-57.84, -34.47], s: 'r', img: { off: 1 } },
   { t: 'Ninguém perguntou aos guaranis que moravam ali. Mandados embora, resistiram, e foram vencidos em 1756 por tropas portuguesas e espanholas juntas.', at: [-54.55, -28.55], s: 'r' }
  ],
  img: [{ f: 'img/bandeiras/cortes.jpg', fr: 'mapa', tl: 'O Mapa das Cortes, 1749', c: 'O Mapa das Cortes, preparado em Lisboa em 1749 para negociar o Tratado de Madri (cópia guardada na Espanha). A linha vermelha marca a nova fronteira, que hoje é parecida com a do Brasil.', a: 'Autor desconhecido, sob a direção de Alexandre de Gusmão, 1749 · Archivo del Ministerio de Estado, Madri · domínio público, via Wikimedia Commons' }],
  lay: ['rios'],
  cam: [-55, -16, 2.1],
  hl: [{ id: 'BRA', k: 's', b: 1 }],
  lines: [TL, { ...RAPOSO, n: 'Caminho de Raposo Tavares', c: 1, b: 0, out: 1 }, { k: 'm', n: 'A troca de 1750', at: .5, arrow: false, c: 1, b: 5, p: [[-57.84, -34.47], [-56.4, -31.6], [-54.55, -28.55]] }],
  marks: [{ p: [-56.1, -15.6], n: 'Cuiabá', k: 'city', at: 'l', b: 0 }, { p: [-50.14, -15.93], n: 'Vila Boa', k: 'city', at: 'r', b: 0 },
   { p: [-46.33, -23.96], n: 'Santos', k: 'city', at: 'r', b: 2 },
   { p: [-57.84, -34.47], n: 'Colônia do Sacramento', k: 'city', at: 'r', b: 5 }, { p: [-54.55, -28.55], n: 'Sete Povos das Missões', k: 'church', at: 'r', b: 5 }]
 },
 {
  kind: 'epi', y: '1750–hoje', t: 'Heróis de pedra', nopin: 1,
  beats: [
   { ask: 1 },
   { t: 'Agora dá para responder. Por quase dois séculos, as bandeiras foram, antes de tudo, expedições para capturar e escravizar indígenas. Também destruíram quilombos e acharam ouro. Com elas, a ocupação portuguesa foi muito além da linha de Tordesilhas.', cam: [-53, -17, 2.0], at: [-46.63, -23.55], s: 'r' },
   { np: 1, t: 'No começo do século XX, São Paulo ficou rica com o café e as fábricas. Seus líderes queriam mostrar que os paulistas tinham feito o Brasil, e escolheram o bandeirante como símbolo.', cam: [-46.656, -23.618, 380], at: [-46.609, -23.585], s: 'r' },
   { t: 'O Museu Paulista encomendou estátuas e pinturas de bandeirantes heroicos. Depois vieram o Monumento às Bandeiras, em 1953, e a estátua de Borba Gato, em 1963.', at: [-46.66, -23.585], s: 'l', img: { i: 0, at: [-46.645, -23.63], s: 'r' } },
   { np: 1, t: 'Para muitos indígenas, negros e historiadores, homenagear os bandeirantes sem lembrar quem eles escravizaram é contar só metade da história. Os autores do protesto de 2021 disseram que queriam abrir esse debate.', at: [-46.703, -23.653], s: 'r', img: { off: 1 } },
   { t: 'Uma coisa não apaga a outra. O Brasil cresceu para oeste com as bandeiras, e esse crescimento custou a liberdade e a vida de milhares de indígenas e africanos.', cam: [-53, -17, 2.0], at: [-38, -12], s: 'r', img: { off: 1 } }
  ],
  quiz: [
   { q: 'Qual era o principal objetivo das bandeiras no século XVII?', o: ['Capturar indígenas para escravizar', 'Levar os jesuítas para o interior', 'Fundar cidades para o rei da Espanha'], a: 0, e: 'São Paulo era pobre e não podia comprar africanos escravizados. Por isso, as bandeiras iam ao sertão capturar indígenas, inclusive nas missões dos jesuítas.' },
   { q: 'Por que o Brasil ficou com terras muito a oeste da linha de Tordesilhas?', o: ['A Espanha vendeu essas terras a Portugal em 1494', 'Bandeirantes e colonos ocuparam o interior, e o Tratado de Madri aceitou que a terra fica com quem a ocupa', 'Os jesuítas entregaram as missões a Portugal'], a: 1, e: 'Atrás de cativos e de ouro, os paulistas chegaram a Cuiabá e a Goiás. Em 1750, o Tratado de Madri reconheceu essa ocupação.' },
   { q: 'Por que os bandeirantes viraram heróis de estátua em São Paulo?', o: ['Porque o rei de Portugal mandou fazer as estátuas', 'Porque os indígenas pediram homenagens a eles', 'Porque, no século XX, São Paulo quis um símbolo de que os paulistas tinham feito o Brasil'], a: 2, e: 'Rica com o café, a elite paulista transformou os bandeirantes em heróis, com museus, monumentos e nomes de estradas. Hoje, muita gente questiona essa homenagem.' }
  ],
  img: [{ f: 'img/bandeiras/monumento.jpg', fr: 'foto', tl: 'Monumento às Bandeiras', c: 'O Monumento às Bandeiras, de Victor Brecheret, inaugurado em 1953 no parque Ibirapuera. Os chefes vão a cavalo, na frente; atrás, a pé, empurrando uma canoa de monção, vão os outros: portugueses, mamelucos, indígenas e africanos.', a: 'Victor Brecheret, 1953 · foto de Lucas B. Salles (Dornicke), 2008 · domínio público, via Wikimedia Commons' }],
  lay: ['rios'],
  cam: [-53, -17, 2.0],
  hl: [{ id: 'BRA', k: 's', b: 1, out: 2 }],
  lines: [{ ...TL, b: 1, out: 2 }],
  marks: [{ p: [-46.609, -23.585], n: 'Museu Paulista', k: 'church', at: 'r', b: 2, out: 5 }, { p: [-46.66, -23.585], n: 'Monumento às Bandeiras', k: 'star', at: 'l', b: 3, out: 5 },
   { p: [-46.703, -23.653], n: 'Estátua de Borba Gato', k: 'star', at: 'b', b: 4, out: 5 }]
 }
 ]
},
/* Guerra do Paraguai: Assunção é o lugar principal (pin). Os rios (RPY, RPN, RUY) e Humaitá (HUM) aparecem em vários capítulos com a mesma definição. */
{
 id: 'paraguai', cover: 'img/capas/paraguai.jpg', thumb: 'img/capas/paraguai-p.jpg', group: 'Brasil', y0: 1864, scale: 'lin',
 som: ['misterio', 'calmo', 'tenso', 'tenso', 'guerra', 'triste', 'epico', 'guerra', 'tenso', 'triste', 'epico', 'tenso', 'triste'],
 title: 'Guerra do Paraguai',
 period: '1864–1870',
 place: 'Bacia do Prata',
 lead: 'Riachuelo, Humaitá, Tuiuti: muitas cidades do Brasil têm ruas com esses nomes. São batalhas da maior guerra entre países da América do Sul, que pôs o Brasil, a Argentina e o Uruguai contra o Paraguai por mais de cinco anos.',
 ask: 'Por que tantas cidades brasileiras têm ruas chamadas Riachuelo, Humaitá e Voluntários da Pátria?',
 pin: { p: [-57.635, -25.282], n: 'Assunção' },
 legend: { s: 'Paraguai', r: 'Brasil e aliados', w: 'Rio', m: 'Trajeto' },
 sources: 'Francisco Doratioto, _Maldita guerra: nova história da Guerra do Paraguai_ (2002); Thomas L. Whigham, _The Paraguayan War_ (2002) e _The Road to Armageddon_ (2017); Ricardo Salles, _Guerra do Paraguai: escravidão e cidadania na formação do exército_ (1990); Vitor Izecksohn, _O cerne da discórdia_ (1997); Alfredo d’Escragnolle Taunay, _A Retirada da Laguna_ (1871); Thomas Whigham e Barbara Potthast, “The Paraguayan Rosetta Stone” (_Latin American Research Review_, 1999), e Vera Blinn Reber, “The Demographics of Paraguay” (_Hispanic American Historical Review_, 1988), sobre o número de mortos; Boris Fausto, _História do Brasil_. Os números de soldados, de mortos e de habitantes são estimativas e variam muito entre os autores; vários lugares do mapa são aproximados.',
 steps: [
 {
  kind: 'intro', y: '1864–1870', t: 'Ruas com nome de batalha', pinB: 2,
  beats: [
   { t: 'No centro do Rio de Janeiro passa a rua do Riachuelo. Em Botafogo, a rua Voluntários da Pátria vai dar no bairro do Humaitá.', cam: [-43.6, -22.75, 26], at: [-43.17, -22.9], s: 'r', img: { i: 0, at: [-44.3, -22.6], s: 'l' } },
   { t: 'Porto Alegre também tem a sua Voluntários da Pátria e um bairro Humaitá. Curitiba tem outra Voluntários da Pátria, e São Paulo, ruas Riachuelo, Humaitá e Tuiuti.', cam: [-47.6, -26.4, 4.2], at: [-51.23, -30.03], s: 'r', img: { off: 1 } },
   { np: 1, t: 'Riachuelo, Humaitá e Tuiuti não são nomes de gente. São lugares no Paraguai e na Argentina, a uns 1.600 km do Rio, onde aconteceram batalhas.', cam: [-58.5, -27.3, 60], at: [-58.25, -27.4], s: 'r' },
   { t: 'Ali, entre 1864 e 1870, o Paraguai enfrentou ao mesmo tempo o Brasil, a Argentina e o Uruguai, na maior guerra entre países da história da América do Sul. Os Voluntários da Pátria eram brasileiros que foram lutar nela.', cam: [-56, -27, 1.9], at: [-57.635, -25.282], s: 'r' },
   { ask: 1 }
  ],
  img: [{ f: 'img/paraguai/templo.jpg', fr: 'foto', tl: 'Festa da vitória, Rio, 1870', c: 'O Templo da Vitória, um monumento provisório erguido no Rio de Janeiro em 1870 para receber as tropas que voltavam da guerra. Repare na cúpula, nas colunas e nas pessoas na escadaria, que dão a ideia do tamanho: o Império comemorava a vitória em grande estilo.', a: 'Foto de Georges Leuzinger, 1870 · domínio público, via Wikimedia Commons' }],
  cam: [-43.6, -22.75, 26],
  hl: [{ id: 'PRY', k: 's', b: 3 }, { id: 'BRA', k: 'r', b: 3 }, { id: 'ARG', k: 'r', b: 3 }, { id: 'URY', k: 'r', b: 3 }],
  marks: [{ p: [-43.17, -22.9], n: 'Rio de Janeiro', k: 'star', at: 'r', b: 0, out: 2 }, { p: [-46.63, -23.55], n: 'São Paulo', k: 'city', at: 'r', c: 1, b: 1, out: 2 }, { p: [-49.27, -25.43], n: 'Curitiba', k: 'city', at: 'r', c: 1, b: 1, out: 2 }, { p: [-51.23, -30.03], n: 'Porto Alegre', k: 'city', at: 'l', c: 1, b: 1, out: 2 },
   { p: [-58.79, -27.57], n: 'Riachuelo', k: 'battle', at: 'b', b: 2, out: 3 }, { p: [-58.5, -27.07], n: 'Humaitá', k: 'battle', at: 't', b: 2, out: 3 }, { p: [-58.44, -27.21], n: 'Tuiuti', k: 'battle', at: 'r', b: 2, out: 3 }]
 },
 {
  tt: [1856, 1864], y: '1856–1864', t: 'Um país que só chegava ao mar pelos rios',
  beats: [
   { t: 'O Paraguai não tem litoral. Para vender ao mundo sua erva-mate e seu fumo, dependia de um caminho só: os rios.', cam: [-58, -29.5, 3.0], at: [-57.635, -25.282], s: 'r' },
   { t: 'Os barcos desciam o rio Paraguai e o Paraná, e só chegavam ao mar no rio da Prata, entre Buenos Aires e Montevidéu. Quem mandava nesses rios mandava na saída do país.', cam: [-58.6, -30.2, 4.4], at: [-55.6, -33.2], s: 'r' },
   { np: 1, t: 'O Brasil também precisava deles. Do Rio de Janeiro a Cuiabá, em Mato Grosso, o caminho mais usado era de navio, descendo até o Prata e subindo os rios. Por terra, a viagem levava meses.', cam: [-52, -25, 2.7], at: [-45, -30], s: 'r' },
   { t: 'Um tratado de 1856 garantiu a passagem dos navios brasileiros. Mas os dois países ainda brigavam por um pedaço de fronteira, entre os rios Apa e Branco.', cam: [-57, -22.3, 6], at: [-55.3, -21.4], s: 'r' },
   { np: 1, t: 'Em Assunção, a capital, governava Francisco Solano López, presidente desde 1862, depois do pai, Carlos Antonio López. Com técnicos europeus, os dois deram ao Paraguai ferrovia, estaleiro e fundição de ferro.', cam: [-57.5, -25.6, 9], at: [-57.15, -25.62], s: 'r', img: { i: 0, at: [-59.0, -25.5], s: 'l' } },
   { t: 'López montou o maior exército da região: queria, dizem os historiadores, que o Paraguai pesasse nas decisões do Prata. Em 1864, uma crise num país vizinho lhe deu a ocasião.', cam: [-58, -29.5, 3.0], at: [-57.635, -25.282], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/paraguai/lopez.jpg', fr: 'quadro', tl: 'Francisco Solano López', c: 'Retrato oficial de Francisco Solano López pintado em 1866, já durante a guerra, pelo paraguaio Aurelio García. Repare no uniforme de gala cheio de medalhas e na espada de marechal.', a: 'Aurelio García, 1866 · domínio público, via Wikimedia Commons' }],
  lay: ['rios'],
  cam: [-58, -29.5, 3.0],
  hl: [{ id: 'PRY', k: 's', b: 0 }],
  zones: [{ poly: [[-57.92, -21.1], [-56.9, -21.15], [-56.0, -21.6], [-55.6, -22.25], [-56.5, -22.12], [-57.95, -22.08]], k: 'o', n: 'Terra disputada (aprox.)', lab: [-56.75, -21.5], b: 3, out: 4 }],
  lines: [
   { k: 'w', n: 'Rio Paraguai', at: .6, arrow: false, b: 1, p: [[-57.65, -19.0], [-57.79, -19.92], [-57.88, -21.7], [-57.95, -22.08], [-57.43, -23.4], [-57.635, -25.282], [-57.56, -25.51], [-58.3, -26.86], [-58.5, -27.07], [-58.6, -27.3]] },
   { k: 'w', n: 'Rio Paraná', at: .35, arrow: false, b: 1, p: [[-58.6, -27.3], [-58.84, -27.47], [-59.05, -28.5], [-59.27, -29.14], [-60.6, -31.7], [-60.64, -32.95], [-59.2, -33.9], [-58.6, -34.15]] },
   { k: 'm', v: 'vapor', n: 'Saída para o mar', at: .42, b: 1, out: 2, p: [[-57.635, -25.282], [-58.3, -26.86], [-58.84, -27.47], [-59.27, -29.14], [-60.6, -31.7], [-60.64, -32.95], [-58.6, -34.15], [-57.0, -35.0], [-55.0, -35.3]] },
   { k: 'r', v: 'vapor', n: 'Do Rio a Cuiabá pelos rios', np: [-40, -27.5], c: 1, b: 2, out: 3, p: [[-43.17, -22.9], [-48, -29], [-56.0, -35.0], [-58.6, -34.15], [-60.64, -32.95], [-60.6, -31.7], [-59.27, -29.14], [-58.84, -27.47], [-58.5, -27.07], [-57.635, -25.282], [-57.43, -23.4], [-57.88, -21.7], [-57.65, -19.0], [-57.5, -17.7], [-56.1, -15.6]] },
   { k: 'm', v: 'trem', n: 'Ferrovia, 1861', at: .6, c: 1, b: 4, out: 5, p: [[-57.635, -25.282], [-57.45, -25.4], [-57.3, -25.5], [-57.15, -25.62]] }
  ],
  marks: [{ p: [-58.38, -34.6], n: 'Buenos Aires', k: 'city', at: 'l', b: 1 }, { p: [-56.19, -34.9], n: 'Montevidéu', k: 'city', at: 'r', b: 1 },
   { p: [-43.17, -22.9], n: 'Rio de Janeiro', k: 'cap', at: 'r', c: 1, b: 2, out: 3 }, { p: [-56.1, -15.6], n: 'Cuiabá', k: 'city', at: 'r', c: 1, b: 2, out: 3 },
   { p: [-57.05, -26.02], n: 'Fundição de Ybycuí', k: 'city', at: 'r', c: 1, b: 4, out: 5 }]
 },
 {
  tt: [1863.3, 1865.13], y: '1863–1865', t: 'Uma briga no Uruguai',
  beats: [
   { t: 'O Uruguai vivia dividido entre dois partidos, os blancos e os colorados. Em 1863, o colorado Venancio Flores pegou em armas contra o governo blanco, com apoio da Argentina.', cam: [-56, -31.6, 7.5], at: [-56.19, -34.9], s: 'r' },
   { t: 'Do outro lado da fronteira, fazendeiros gaúchos com terras no norte do Uruguai reclamavam de roubos e violências, e pressionaram o governo do Brasil a agir.', at: [-55.4, -30.9], s: 'r' },
   { np: 1, t: 'Em agosto de 1864, o Brasil deu um [[ultimato|exigência final, com a ameaça de usar a força se não for atendida]] ao governo uruguaio. Como não foi atendido, tropas brasileiras entraram no Uruguai em outubro, ao lado de Flores.', at: [-56.9, -32.0], s: 'b' },
   { t: 'López tinha avisado: para ele, invadir o Uruguai rompia o equilíbrio do Prata. Os blancos eram seus aliados, e Montevidéu era um porto para o comércio paraguaio.', cam: [-57, -29.6, 3.6], at: [-57.635, -25.282], s: 'r' },
   { np: 1, t: 'O Brasil não recuou. Em dezembro, cercou a cidade de Paysandú, que caiu em 2 de janeiro de 1865, depois de semanas de bombardeio.', cam: [-58.3, -32.3, 16], at: [-57.9, -32.75], s: 'r', img: { i: 0, at: [-58.75, -32.2], s: 'l' } },
   { t: 'Em fevereiro, Flores tomou o poder em Montevidéu, agora aliado do Brasil. Mas, antes disso, López já tinha agido.', cam: [-56, -31.6, 7.5], at: [-56.19, -34.9], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/paraguai/paysandu.jpg', fr: 'foto', tl: 'Paysandú depois do cerco', c: 'A igreja de Paysandú destruída pelo bombardeio, em 1865. É considerada uma das primeiras fotografias de guerra feitas na América do Sul.', a: 'Bate & Cía, Montevidéu, 1865 · domínio público, via Wikimedia Commons' }],
  lay: ['rios'],
  cam: [-56, -31.6, 7.5],
  hl: [{ id: 'URY', k: 'o', b: 0 }, { id: 'RS', k: 'r', b: 1 }],
  zones: [{ c: [-55.9, -31.3], r: .9, k: 'r', n: 'Fazendas de gaúchos (aprox.)', b: 1, out: 3 }],
  lines: [
   { k: 'r', v: 'tropa', n: 'Tropas brasileiras, 1864', at: .5, b: 2, p: [[-54.1, -31.33], [-55.5, -31.75], [-56.9, -32.0], [-58.08, -32.32]] },
   { k: 'm', n: 'Aliados de López', at: .5, arrow: false, c: 1, b: 3, out: 4, p: [[-57.635, -25.282], [-57.2, -29], [-56.19, -34.9]] }
  ],
  marks: [{ p: [-56.19, -34.9], n: 'Montevidéu', k: 'cap', at: 'r', b: 0 }, { p: [-58.08, -32.32], n: 'Paysandú, 1864–1865', k: 'battle', at: 'l', b: 4 }]
 },
 {
  tt: [1864.87, 1865.05], y: 'nov. 1864 – jan. 1865', t: 'López ataca primeiro',
  beats: [
   { t: 'Em 11 de novembro de 1864, o vapor brasileiro Marquês de Olinda saiu de Assunção rio acima, rumo a Mato Grosso. Levava o novo presidente da província, o coronel Frederico Carneiro de Campos.', cam: [-57.0, -24.4, 10], at: [-57.635, -25.282], s: 'r' },
   { t: 'No dia seguinte, um navio de guerra paraguaio o alcançou e o trouxe de volta. Carneiro de Campos ficou preso e morreu na prisão, anos depois.', at: [-57.4, -24.5], s: 'r' },
   { np: 1, t: 'Em dezembro, o Paraguai invadiu Mato Grosso. Uma força subiu o rio em navios e atacou o Forte Coimbra, que resistiu por dois dias e foi abandonado à noite.', cam: [-57.2, -20.6, 9], at: [-57.79, -19.92], s: 'l', img: { i: 0, at: [-56.0, -20.9], s: 'r' } },
   { t: 'Depois, os paraguaios tomaram Corumbá e outras vilas do rio.', at: [-57.65, -19.01], s: 'l' },
   { t: 'Outra coluna veio por terra. Na colônia militar de Dourados, o tenente Antônio João Ribeiro e uns 15 soldados se recusaram a fugir e morreram lutando.', cam: [-56.6, -21.9, 7], at: [-55.95, -22.19], s: 'r', img: { off: 1 } },
   { np: 1, t: 'Mato Grosso ficava longe demais, e o caminho pelos rios estava fechado. O Brasil não tinha como mandar socorro depressa.', cam: [-50, -20, 2.2], at: [-48, -17], s: 'r' },
   { t: 'Só que López queria chegar ao Uruguai, para ajudar os blancos. E, para isso, precisava passar pela Argentina.', cam: [-57, -27, 2.6], at: [-57.635, -25.282], s: 'r' }
  ],
  img: [{ f: 'img/paraguai/coimbra.jpg', fr: 'figurinha', tl: 'O ataque a Coimbra', c: 'O ataque ao Forte Coimbra numa gravura do _Cabichuí_, jornal que o exército paraguaio imprimia nos acampamentos, em 1867. É a versão do lado paraguaio: repare nos soldados subindo os muros e nos canhões disparando dos barcos.', a: 'G. Y. Aquino, _Cabichuí_, 30 de dezembro de 1867 · Biblioteca Nacional del Paraguay · domínio público, via Wikimedia Commons' }],
  lay: ['rios'],
  cam: [-57.0, -24.4, 10],
  hl: [{ id: 'MT', k: 'r', b: 0 }, { id: 'MS', k: 'r', b: 0 }, { id: 'PRY', k: 's', b: 0 }],
  lines: [
   { k: 'r', v: 'vapor', n: 'Marquês de Olinda', at: .5, b: 0, out: 1, p: [[-57.635, -25.282], [-57.5, -24.8], [-57.4, -24.5]] },
   { k: 's', v: 'vapor', n: 'Navio levado de volta', np: [-58.5, -24.9], b: 1, out: 2, p: [[-57.4, -24.5], [-57.55, -24.9], [-57.64, -25.22]] },
   { k: 's', v: 'vapor', n: 'Invasão pelo rio', at: .62, b: 2, p: [[-57.635, -25.282], [-57.43, -23.4], [-57.95, -22.08], [-57.88, -21.7], [-57.79, -19.95]] },
   { k: 's', v: 'tropa', n: 'Invasão por terra', at: .25, b: 4, p: [[-57.43, -23.4], [-56.8, -23.0], [-56.2, -22.6], [-55.97, -22.22]] }
  ],
  marks: [{ p: [-57.79, -19.92], n: 'Forte Coimbra', k: 'battle', at: 'l', b: 2 }, { p: [-57.65, -19.01], n: 'Corumbá', k: 'city', at: 'r', b: 3 },
   { p: [-55.95, -22.19], n: 'Colônia de Dourados', k: 'battle', at: 'r', b: 4 }, { p: [-43.17, -22.9], n: 'Rio de Janeiro', k: 'cap', at: 'r', c: 1, b: 5, out: 6 }]
 },
 {
  tt: [1865.28, 1865.33], y: 'abr.–maio 1865', t: 'Três contra um',
  beats: [
   { t: 'López pediu ao presidente da Argentina, Bartolomé Mitre, licença para que suas tropas atravessassem a província de Corrientes. Mitre recusou.', cam: [-58.6, -28.6, 5], at: [-58.83, -27.47], s: 'r', img: { i: 0, at: [-62.3, -30.6], s: 'l' } },
   { t: 'Então o Paraguai declarou guerra também à Argentina. Em 13 de abril de 1865, seus navios tomaram dois barcos argentinos no porto de Corrientes, e suas tropas ocuparam a cidade.', at: [-58.83, -27.47], s: 'r' },
   { np: 1, t: 'Com isso, López juntou contra si os três vizinhos. Em 1º de maio de 1865, em Buenos Aires, o Brasil, a Argentina e o Uruguai, já governado por Flores, assinaram o Tratado da Tríplice Aliança.', cam: [-56, -28.5, 2.4], at: [-58.38, -34.6], s: 'r', img: { off: 1 } },
   { box: 1, at: [-58.38, -34.6], s: 'r' },
   { np: 1, t: 'No papel, era uma luta desigual. Só o Brasil tinha uns 9 milhões de habitantes; o Paraguai, entre 300 e 450 mil, conforme a estimativa.', at: [-47, -17], s: 'r' },
   { q: 1, at: [-58.38, -34.6], s: 'r' },
   { t: 'A guerra duraria mais de cinco anos.', at: [-57.635, -25.282], s: 'r' },
   { mw: 1, t: 'Nos Estados Unidos, em 9 de abril de 1865, o principal exército do Sul se rendeu em Appomattox, na Virgínia: era o fim da Guerra Civil americana. No fim daquele ano, uma emenda à Constituição aboliu a escravidão em todo o país. No Brasil, ela duraria até 1888.', cam: [-84, 34, 3], at: [-78.8, 37.37], s: 'r', mk: { p: [-78.8, 37.37], n: 'Appomattox, 1865' } }
  ],
  box: { t: 'O tratado secreto', p: 'O tratado foi mantido em segredo. Os aliados prometiam não parar de lutar enquanto López estivesse no poder e já decidiam, antes da guerra, as fronteiras que o Paraguai teria de aceitar. Quando o texto vazou, em 1866, foi muito criticado.' },
  q: { t: 'Em 24 horas nos quartéis, em 15 dias em campanha, em três meses em Assunção!', a: 'Frase atribuída a Bartolomé Mitre, presidente da Argentina, em 1865. A redação varia entre as fontes.' },
  img: [{ f: 'img/paraguai/mitre.jpg', fr: 'quadro', tl: 'Bartolomé Mitre', c: 'Bartolomé Mitre, presidente da Argentina e comandante dos exércitos aliados no começo da guerra, num retrato de 1862. Na mesa, a Constituição do país. O pintor, Cándido López, foi depois à guerra como soldado e pintou várias das batalhas deste conto.', a: 'Cándido López, 1862 · Museo Mitre, Buenos Aires · domínio público, via Wikimedia Commons' }],
  lay: ['rios'],
  cam: [-58.6, -28.6, 5],
  hl: [{ id: 'ARG', k: 'o', b: 0, out: 2 }, { id: 'PRY', k: 's', b: 0 }, { id: 'BRA', k: 'r', b: 2 }, { id: 'ARG', k: 'r', b: 2 }, { id: 'URY', k: 'r', b: 2 }],
  lines: [{ k: 's', v: 'vapor', n: 'Ataque a Corrientes', np: [-58.0, -27.2], b: 1, p: [[-58.5, -27.07], [-58.6, -27.3], [-58.82, -27.45]] }],
  marks: [{ p: [-58.83, -27.47], n: 'Corrientes, 13 abr. 1865', k: 'battle', at: 'b', b: 1, out: 2 }, { p: [-58.38, -34.6], n: 'Buenos Aires, 1º maio 1865', k: 'star', at: 'b', b: 2 }]
 },
 {
  tt: [1865.02, 1866.9], y: '1865–1866', t: 'Quem foi para a guerra',
  beats: [
   { t: 'O Brasil tinha um exército pequeno, de menos de 20 mil soldados. Para formar um maior, em janeiro de 1865, o governo criou os Voluntários da Pátria, com promessa de salário, terras e emprego público para quem se alistasse.', cam: [-46, -19, 2.0], at: [-43.17, -22.9], s: 'r' },
   { t: 'No começo, muitos se alistaram. Navios levaram batalhões de todas as províncias para o sul.', at: [-38.5, -12.97], s: 'r' },
   { np: 1, t: 'Mas a guerra se arrastou, e os voluntários ficaram raros. Então cresceu o recrutamento à força: homens pobres eram agarrados na rua e mandados para a frente.', at: [-43.17, -22.9], s: 'r', img: { i: 0, at: [-40.5, -29.5], s: 'r' } },
   { t: 'Quem tinha dinheiro podia mandar outro em seu lugar, e muitos senhores mandaram homens escravizados, libertados para isso. Em 1866, o governo também libertou escravos que pertenciam ao Estado, para que fossem lutar.', at: [-43.17, -22.9], s: 'r' },
   { np: 1, t: 'Assim, entre os soldados do Império havia muitos negros, alguns recém-saídos da escravidão. Lutavam por um país onde suas famílias continuavam escravizadas.', at: [-43.17, -22.9], s: 'l', img: { i: 1, at: [-38.5, -24], s: 'r' } }
  ],
  img: [
   { f: 'img/paraguai/recruta.jpg', fr: 'figurinha', tl: 'Recrutamento no Rio, visto do Paraguai', c: '“Recrutamento nas ruas do Rio de Janeiro”, gravura do _Cabichuí_, jornal do exército paraguaio, de janeiro de 1868. Era propaganda contra o inimigo, e o jornal também zombava dos soldados negros do Brasil com desenhos racistas. Mas a cena mostra algo real: homens eram caçados na rua para ir à guerra.', a: '_Cabichuí_, 23 de janeiro de 1868 · Biblioteca Nacional del Paraguay · domínio público, via Wikimedia Commons' },
   { f: 'img/paraguai/agostini.jpg', fr: 'figurinha', tl: 'De volta do Paraguai', c: '“De volta do Paraguai”, desenho de Angelo Agostini publicado no Rio de Janeiro em 1870, no fim da guerra. Um soldado negro, com medalhas no peito, volta para casa e encontra a mãe amarrada a um tronco, sendo açoitada. A legenda original fala numa “horrível realidade”.', a: 'Angelo Agostini, 1870 · domínio público, via Wikimedia Commons' }
  ],
  lay: ['rios'],
  cam: [-46, -19, 2.0],
  hl: [{ id: 'BRA', k: 'r', b: 0 }],
  lines: [
   { k: 'r', v: 'vapor', c: 1, b: 1, p: [[-34.88, -8.05], [-33.5, -14], [-37, -23], [-46, -31], [-56.0, -35.0], [-58.4, -34.2]] },
   { k: 'r', v: 'vapor', c: 1, b: 1, p: [[-38.5, -12.97], [-37.5, -18], [-40.5, -25]] },
   { k: 'r', v: 'vapor', n: 'Batalhões para o sul', np: [-44, -32.5], c: 1, b: 1, p: [[-43.17, -22.9], [-46.5, -27], [-50, -32]] }
  ],
  marks: [{ p: [-43.17, -22.9], n: 'Rio de Janeiro, a capital', k: 'cap', at: 'r', b: 0 }, { p: [-38.5, -12.97], n: 'Salvador', k: 'city', at: 'r', c: 1, b: 1 }, { p: [-34.88, -8.05], n: 'Recife', k: 'city', at: 'r', c: 1, b: 1 }]
 },
 {
  tt: [1865.44, 1865.72], y: 'jun.–set. 1865', t: 'A esquadra paraguaia afunda no Riachuelo',
  beats: [
   { t: 'Em junho de 1865, López atacou em duas frentes. Por terra, uma coluna paraguaia entrou no Rio Grande do Sul por São Borja e desceu o rio Uruguai.', cam: [-57.4, -28.5, 5.2], at: [-56.0, -28.66], s: 'r' },
   { np: 1, t: 'Pelo rio Paraná, os navios paraguaios tentaram surpreender a esquadra brasileira, ancorada perto de Corrientes. Na manhã de 11 de junho começou a Batalha do Riachuelo.', cam: [-58.7, -27.45, 55], at: [-58.79, -27.57], s: 'l', img: { i: 0, at: [-58.5, -27.6], s: 'r' } },
   { t: 'O almirante Francisco Manuel Barroso usou o próprio navio, o Amazonas, como [[aríete|peça pesada usada para arrombar; aqui, o navio era jogado de frente contra o inimigo]], jogando-o contra os barcos paraguaios. No fim do dia, a esquadra paraguaia tinha perdido metade dos navios e recuou.', at: [-58.79, -27.57], s: 'l' },
   { t: 'Com isso, o Brasil passou a mandar nos rios. O Paraguai ficou cercado: não recebia mais armas nem mercadorias de fora.', cam: [-58.2, -27.6, 7], at: [-58.5, -27.07], s: 'l', img: { off: 1 } },
   { np: 1, t: 'Em terra, a coluna paraguaia ficou cercada em Uruguaiana e se rendeu em 18 de setembro de 1865, diante do imperador Dom Pedro II, que tinha ido ao Sul ver a guerra de perto.', cam: [-57.1, -29.6, 12], at: [-57.08, -29.76], s: 'l', img: { i: 1, at: [-56.3, -29.95], s: 'r' } },
   { t: 'O ataque de López tinha fracassado. Até o fim do ano, os paraguaios deixaram Corrientes. Agora, a guerra ia entrar no Paraguai.', cam: [-57.4, -28.5, 5.2], at: [-58.83, -27.47], s: 'l', img: { off: 1 } }
  ],
  img: [
   { f: 'img/paraguai/riachuelo.jpg', fr: 'quadro', tl: 'A Batalha do Riachuelo', c: 'A Batalha do Riachuelo pintada por Victor Meirelles em 1882 e 1883, quase 20 anos depois. No centro, o Amazonas, navio do almirante Barroso; na água, homens dos dois lados tentam se salvar. É uma recriação, feita para celebrar a vitória.', a: 'Victor Meirelles, _Combate Naval do Riachuelo_, 1882–1883 · Museu Histórico Nacional · domínio público, via Wikimedia Commons' },
   { f: 'img/paraguai/uruguaiana.jpg', fr: 'quadro', tl: 'A rendição de Uruguaiana', c: 'A rendição de Uruguaiana, em litografia feita a partir de Pedro Américo. De pé, à esquerda, o imperador Pedro II e outros chefes aliados recebem os paraguaios que chegam a cavalo para se render. A cena foi desenhada depois, não no local.', a: 'Pedro Américo, litografia, século XIX · domínio público, via Wikimedia Commons' }
  ],
  lay: ['rios'],
  cam: [-57.4, -28.5, 5.2],
  hl: [{ id: 'RS', k: 'r', b: 0 }],
  lines: [
   { k: 'w', n: 'Rio Uruguai', at: .85, arrow: false, b: 0, p: [[-55.3, -27.6], [-56.0, -28.66], [-56.6, -29.2], [-57.08, -29.76], [-57.6, -30.4], [-57.97, -31.39]] },
   { k: 's', v: 'tropa', n: 'Coluna paraguaia', at: .7, b: 0, p: [[-55.87, -27.33], [-56.0, -28.66], [-56.6, -29.2], [-57.05, -29.72]] },
   { k: 'w', n: 'Rio Paraná', at: .2, arrow: false, b: 1, p: [[-58.1, -27.35], [-58.6, -27.3], [-58.84, -27.47], [-58.82, -27.65], [-59.05, -28.5]] },
   { k: 's', v: 'vapor', n: 'Navios paraguaios', np: [-58.3, -27.05], b: 1, out: 3, p: [[-58.5, -27.07], [-58.62, -27.28], [-58.8, -27.45], [-58.79, -27.55]] }
  ],
  marks: [{ p: [-56.0, -28.66], n: 'São Borja', k: 'city', at: 'r', b: 0 }, { p: [-58.79, -27.57], n: 'Riachuelo, 11 jun. 1865', k: 'battle', at: 'l', b: 1 },
   { p: [-58.83, -27.47], n: 'Corrientes', k: 'city', at: 't', b: 1 }, { p: [-57.08, -29.76], n: 'Uruguaiana, 18 set. 1865', k: 'battle', at: 'l', b: 4 }]
 },
 {
  tt: [1866.29, 1866.4], y: 'abr.–maio 1866', t: 'Tuiuti, a maior batalha',
  beats: [
   { t: 'Em abril de 1866, os aliados atravessaram o rio Paraná em barcos, perto do Passo da Pátria, e entraram no Paraguai pelo lugar onde o rio Paraguai encontra o Paraná.', cam: [-58.45, -27.2, 140], at: [-58.57, -27.33], s: 'b' },
   { t: 'Era uma terra de [[esteros|banhados, áreas alagadas cobertas de capim alto]], cortada por lagoas e matas. Os aliados acamparam num trecho seco chamado Tuiuti.', at: [-58.44, -27.21], s: 'r' },
   { np: 1, t: 'Em 24 de maio de 1866, López atacou o acampamento com cerca de 24 mil homens. A luta durou poucas horas, mas é considerada a maior batalha campal da história da América do Sul.', at: [-58.44, -27.21], s: 'r', img: { i: 0, at: [-58.05, -27.4], s: 'r' } },
   { t: 'Os aliados venceram. O comandante geral era Mitre; os brasileiros eram chefiados pelo general Manuel Luís Osório. Os paraguaios perderam cerca de 13 mil homens, entre mortos e feridos, e os aliados, uns 4 mil. Os números variam entre as fontes.', at: [-58.44, -27.21], s: 'r' },
   { np: 1, t: 'O exército de López quase deixou de existir. Mesmo assim, os aliados não avançaram logo: à frente deles, atrás de trincheiras, estava a fortaleza de Humaitá.', at: [-58.5, -27.07], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/paraguai/tuiuti.jpg', fr: 'quadro', tl: 'Tuiuti, por um soldado', c: 'Um momento da Batalha de Tuiuti, pintado por Cándido López, soldado argentino que lutou na guerra. Ele desenhava nos acampamentos e terminou os quadros anos depois, entre 1876 e 1885. Repare no campo plano, coberto de soldados e de cavalos.', a: 'Cándido López, _Episodio de la 2da División Buenos Aires en la batalla de Tuyutí_ · Museo Nacional de Bellas Artes, Buenos Aires · domínio público, via Wikimedia Commons' }],
  cam: [-58.45, -27.2, 140],
  zones: [{ poly: [[-58.52, -27.12], [-58.36, -27.12], [-58.33, -27.27], [-58.5, -27.29]], k: 'o', ol: 0, n: 'Esteros (banhados)', lab: [-58.42, -27.34], b: 1 }],
  lines: [
   { k: 'w', n: 'Rio Paraguai', at: .5, arrow: false, b: 0, p: [[-58.42, -26.9], [-58.5, -27.07], [-58.56, -27.17], [-58.6, -27.3]] },
   { k: 'w', n: 'Rio Paraná', at: .15, arrow: false, b: 0, p: [[-58.1, -27.35], [-58.35, -27.32], [-58.6, -27.3], [-58.84, -27.47]] },
   { k: 'r', v: 'tropa', n: 'Travessia, abr. 1866', np: [-58.82, -27.47], b: 0, p: [[-58.6, -27.4], [-58.57, -27.33], [-58.53, -27.28], [-58.46, -27.23]] },
   { k: 's', v: 'tropa', n: 'Ataque paraguaio', np: [-58.28, -27.03], b: 2, p: [[-58.42, -27.1], [-58.43, -27.16], [-58.44, -27.2]] }
  ],
  marks: [{ p: [-58.57, -27.33], n: 'Passo da Pátria', k: 'city', at: 'b', b: 0 }, { p: [-58.44, -27.21], n: 'Tuiuti, 24 maio 1866', k: 'battle', at: 'r', b: 1 }, { p: [-58.5, -27.07], n: 'Fortaleza de Humaitá', k: 'cap', at: 't', b: 4 }]
 },
 {
  tt: [1866.72, 1867.9], y: '1866–1867', t: 'Curupaiti: a guerra empaca',
  beats: [
   { t: 'Em 22 de setembro de 1866, os aliados atacaram as trincheiras de Curupaiti, uma das defesas de Humaitá, na beira do rio Paraguai.', cam: [-58.45, -27.14, 120], at: [-58.574, -27.113], s: 'l' },
   { t: 'Foi um desastre. Os soldados avançaram por um terreno alagado, debaixo do fogo dos canhões, e uns 4 mil aliados morreram ou ficaram feridos. Os paraguaios perderam menos de cem.', at: [-58.574, -27.113], s: 'l', img: { i: 0, at: [-58.15, -27.28], s: 'r' } },
   { np: 1, t: 'Depois disso, a guerra parou por quase um ano. Os dois exércitos ficaram frente a frente, em trincheiras, no calor, na lama e entre mosquitos.', at: [-58.42, -27.17], s: 'b' },
   { t: 'Quem mais matava era a doença. Em 1867, o [[cólera|doença que causa uma diarreia forte e pode matar em poucos dias]] se espalhou pelos acampamentos dos dois lados. Entre os aliados, a maioria dos mortos da guerra morreu de doença, não em combate.', at: [-58.42, -27.17], s: 'b', img: { i: 1, at: [-58.15, -27.0], s: 'r' } },
   { np: 1, t: 'Para comandar os brasileiros, o governo mandou o general Luís Alves de Lima e Silva, o marquês de Caxias. Ele reorganizou tropas, hospitais e abastecimento, e chegou a usar balões presos por cordas para espiar o inimigo.', at: [-58.46, -27.23], s: 'b', img: { i: 2, at: [-58.15, -27.05], s: 'r' } },
   { box: 1, at: [-58.5, -27.07], s: 'l', img: { off: 1 } },
   { t: 'Enquanto isso, longe dali, em Mato Grosso, outra tropa brasileira vivia uma tragédia.', cam: [-57, -24, 3.0], at: [-56.2, -21.7], s: 'r' }
  ],
  box: { t: 'Humaitá, a fortaleza do rio', p: 'Humaitá ficava numa curva fechada do rio Paraguai. Os navios que subiam tinham de passar devagar, perto da margem, debaixo de dezenas de canhões, e correntes de ferro atravessavam o rio. Enquanto ela resistisse, ninguém chegava a Assunção pelo rio.' },
  img: [
   { f: 'img/paraguai/curupaiti.jpg', fr: 'quadro', tl: 'As trincheiras de Curupaiti', c: 'A trincheira de Curupaiti numa pintura de Cándido López, de 1899. Na batalha, uma granada destruiu a mão direita do pintor, e o braço foi amputado; ele aprendeu a pintar com a mão esquerda.', a: 'Cándido López, _Trinchera de Curupaytí_, 1899 · Museo Nacional de Bellas Artes, Buenos Aires · domínio público, via Wikimedia Commons' },
   { f: 'img/paraguai/colera.jpg', fr: 'figurinha', tl: 'O cólera no teatro da guerra', c: 'Caricatura do jornal paulista _Cabrião_, de maio de 1867. O cólera, um esqueleto com asas e foice, espanta os dois generais, Caxias e López. Para o desenhista, a doença acabaria com a guerra antes deles.', a: '_Cabrião_, São Paulo, 12 de maio de 1867 · Biblioteca Brasiliana Guita e José Mindlin, USP · domínio público, via Wikimedia Commons' },
   { f: 'img/paraguai/balao.jpg', fr: 'figurinha', tl: 'Um balão espião', c: 'O balão usado pelos aliados para observar Humaitá, preso ao chão por cordas seguradas por soldados. Embaixo, o aparelho que fazia o gás. Gravura publicada em 1893, num álbum sobre a guerra.', a: '_Álbum de la Guerra del Paraguay_, vol. 1, 1893 · Biblioteca Nacional del Paraguay · domínio público, via Wikimedia Commons' }
  ],
  cam: [-58.45, -27.14, 120],
  lines: [
   { k: 'w', n: 'Rio Paraguai', at: .2, arrow: false, b: 0, out: 6, p: [[-58.42, -26.9], [-58.5, -27.07], [-58.56, -27.1], [-58.58, -27.2], [-58.6, -27.3]] },
   { k: 'r', v: 'tropa', n: 'Ataque aliado', np: [-58.63, -27.2], b: 0, out: 2, p: [[-58.53, -27.24], [-58.56, -27.18], [-58.57, -27.125]] },
   { k: 's', n: 'Trincheiras paraguaias (aprox.)', at: .7, arrow: false, b: 2, out: 6, p: [[-58.57, -27.11], [-58.5, -27.14], [-58.42, -27.16], [-58.35, -27.14], [-58.3, -27.1]] }
  ],
  marks: [{ p: [-58.574, -27.113], n: 'Curupaiti, 22 set. 1866', k: 'battle', at: 'l', b: 0, out: 6 }, { p: [-58.5, -27.07], n: 'Fortaleza de Humaitá', k: 'cap', at: 't', b: 0, out: 6 }, { p: [-58.46, -27.23], n: 'Acampamento aliado', k: 'city', at: 'l', b: 4, out: 6 }]
 },
 {
  tt: [1867.35, 1867.45], y: 'maio–jun. 1867', t: 'A retirada da Laguna', nopin: 1,
  beats: [
   { t: 'Para retomar Mato Grosso, o Brasil tinha mandado, em 1865, uma coluna que saiu de São Paulo e de Minas Gerais. Foram quase dois anos de marcha pelo sertão, com fome e febres.', cam: [-52, -20.5, 3.4], at: [-51.5, -18.2], s: 't', img: { i: 0, at: [-44.5, -25.5], s: 'r' } },
   { t: 'Em abril de 1867, uns 1.700 homens, sob o comando do coronel Carlos de Morais Camisão, atravessaram o rio Apa e entraram no Paraguai, até uma fazenda chamada Laguna.', cam: [-56.15, -21.45, 30], at: [-56.42, -22.4], s: 'r', img: { off: 1 } },
   { t: 'Esperavam encontrar gado e mantimentos. Não encontraram, e a cavalaria paraguaia não lhes dava descanso. Em 8 de maio, começaram a voltar.', at: [-56.42, -22.4], s: 'r' },
   { np: 1, t: 'A volta durou mais de um mês, sob ataques e queimadas no capim. Então veio o cólera. Sem como carregar os doentes, o comando mandou deixar cerca de cem para trás.', at: [-56.3, -21.9], s: 'l' },
   { t: 'O próprio Camisão morreu de cólera. Quem guiou os sobreviventes pelo mato foi José Francisco Lopes, o Guia Lopes, um sertanejo da região, que também morreu no caminho.', at: [-56.14, -21.48], s: 'l' },
   { t: 'Em 11 de junho, uns 700 homens chegaram ao rio Aquidauana. Um deles, o tenente Alfredo Taunay, contou tudo num livro famoso, _A Retirada da Laguna_.', at: [-55.8, -20.5], s: 'l', img: { i: 1, at: [-55.0, -21.3], s: 'r' } },
   { np: 1, t: 'A guerra seria decidida no sul, em Humaitá.', cam: [-57.5, -25, 3.0], at: [-58.5, -27.07], s: 'r', img: { off: 1 } }
  ],
  img: [
   { f: 'img/paraguai/expedicao.jpg', fr: 'figurinha', tl: 'A coluna no sertão', c: 'Acampamento da coluna que ia para Mato Grosso, nas matas de Goiás, junto ao rio dos Bois. Gravura de uma revista francesa de fevereiro de 1866, feita a partir de um desenho enviado do Brasil durante a marcha.', a: 'P. Blanchard, a partir de croqui de José Maria da Silva Paranhos Júnior · _L’Illustration_, Paris, 17 de fevereiro de 1866 · domínio público, via Wikimedia Commons' },
   { f: 'img/paraguai/taunay.jpg', fr: 'figurinha', tl: 'Alfredo Taunay', c: 'Alfredo d’Escragnolle Taunay num desenho de 1870, já com as medalhas da guerra. Na retirada, ele tinha 24 anos. Seu livro, publicado primeiro em francês, em 1871, é a principal fonte sobre o que aconteceu.', a: 'Angelo Agostini, _A Vida Fluminense_, 1870 · domínio público, via Wikimedia Commons' }
  ],
  lay: ['rios'],
  cam: [-52, -20.5, 3.4],
  hl: [{ id: 'MS', k: 'r', b: 0 }],
  lines: [
   { k: 'r', v: 'pe', n: 'Marcha da coluna, 1865–1867', np: [-50.5, -22.3], b: 0, out: 6, p: [[-47.06, -22.9], [-47.93, -19.75], [-49.6, -18.4], [-51.5, -18.2], [-53.5, -18.3], [-54.76, -18.5], [-55.9, -19.6], [-56.38, -20.24], [-55.83, -21.14]] },
   { k: 'w', n: 'Rio Apa', at: .3, arrow: false, b: 1, out: 6, p: [[-55.6, -22.4], [-56.0, -22.25], [-56.52, -22.12], [-57.2, -22.15], [-57.95, -22.08]] },
   { k: 'r', v: 'tropa', n: 'Avanço, abril', np: [-55.5, -21.75], b: 1, out: 3, p: [[-55.83, -21.14], [-56.2, -21.6], [-56.52, -22.11], [-56.42, -22.38]] },
   { k: 'r', v: 'pe', n: 'Retirada, maio e junho', np: [-56.95, -21.3], b: 3, out: 6, p: [[-56.42, -22.4], [-56.52, -22.11], [-56.3, -21.75], [-56.14, -21.48], [-55.83, -21.14], [-55.75, -20.55]] },
   { k: 'w', n: 'Rio Aquidauana', at: .25, arrow: false, b: 5, out: 6, p: [[-55.0, -20.35], [-55.45, -20.45], [-55.78, -20.5], [-56.3, -20.2], [-56.9, -19.9]] }
  ],
  marks: [{ p: [-47.93, -19.75], n: 'Uberaba', k: 'city', at: 'r', b: 0, out: 6 }, { p: [-54.76, -18.5], n: 'Coxim', k: 'city', at: 't', b: 0, out: 6 }, { p: [-55.83, -21.14], n: 'Nioaque', k: 'city', at: 'r', b: 0, out: 6 },
   { p: [-56.42, -22.4], n: 'Fazenda Laguna (aprox.)', k: 'star', at: 'r', b: 1, out: 6 }, { p: [-56.14, -21.48], n: 'Jardim', k: 'city', at: 'r', b: 4, out: 6 }]
 },
 {
  tt: [1868.13, 1869.0], y: '1868', t: 'Humaitá cai, e Assunção também',
  beats: [
   { t: 'Na madrugada de 19 de fevereiro de 1868, seis navios brasileiros [[encouraçados|navios de guerra cobertos de chapas de ferro]] passaram por Humaitá debaixo de fogo e subiram o rio.', cam: [-58.25, -26.95, 60], at: [-58.5, -27.07], s: 'l', img: { i: 0, at: [-57.6, -27.2], s: 'r' } },
   { t: 'Com o rio aberto, a fortaleza ficou cercada. Os paraguaios acabaram por abandoná-la, e os aliados a ocuparam em julho.', at: [-58.5, -27.07], s: 'l' },
   { np: 1, t: 'López recuou para uma nova linha de defesa, mais ao norte, perto de Villeta. Para pegá-lo por trás, Caxias abriu uma estrada no [[Chaco|planície alagada e cheia de mata na margem oeste do rio Paraguai]], do outro lado do rio.', cam: [-57.55, -25.62, 55], at: [-57.67, -25.62], s: 'l', img: { off: 1 } },
   { t: 'Em dezembro de 1868, os brasileiros voltaram a cruzar o rio atrás das linhas paraguaias e venceram três batalhas seguidas: Itororó, Avaí e Lomas Valentinas.', cam: [-57.45, -25.54, 140], at: [-57.47, -25.55], s: 'r' },
   { t: 'O exército paraguaio foi destroçado. López escapou com poucos homens para as serras, a leste.', at: [-57.3, -25.5], s: 'r', img: { i: 1, at: [-57.25, -25.82], s: 'r' } },
   { np: 1, t: 'Em 1º de janeiro de 1869, tropas brasileiras entraram em Assunção, quase vazia, e saquearam a cidade. Caxias deu a guerra por terminada e voltou para o Brasil.', cam: [-57.45, -25.38, 45], at: [-57.635, -25.282], s: 'l', img: { i: 2, at: [-57.1, -25.15], s: 'r' } },
   { t: 'Mas López continuava solto, e não pretendia se render.', at: [-57.635, -25.282], s: 'l' }
  ],
  img: [
   { f: 'img/paraguai/humaita.jpg', fr: 'quadro', tl: 'A passagem de Humaitá', c: 'A passagem de Humaitá pintada por Victor Meirelles entre 1868 e 1872. O governo mandou o pintor ao Paraguai para fazer estudos. Repare nos navios escuros, quase rentes à água, e no céu iluminado pelos tiros e pelos incêndios.', a: 'Victor Meirelles, _Passagem de Humaitá_, 1868–1872 · Museu Histórico Nacional · domínio público, via Wikimedia Commons' },
   { f: 'img/paraguai/avai.jpg', fr: 'quadro', tl: 'A Batalha do Avaí', c: 'A Batalha do Avaí pintada por Pedro Américo entre 1872 e 1877. O quadro tem uns 11 metros de largura, um dos maiores do Brasil. O pintor não viu a batalha: montou a cena com relatos e imaginação.', a: 'Pedro Américo, _Batalha do Avaí_, 1872–1877 · Museu Nacional de Belas Artes · domínio público, via Wikimedia Commons' },
   { f: 'img/paraguai/assuncao.jpg', fr: 'quadro', tl: 'Assunção ocupada', c: 'Tropas aliadas em Assunção ocupada, em aquarela de José Ignacio Garmendia, oficial do exército argentino, por volta de 1870. Repare nos soldados em fila diante dos prédios do governo.', a: 'José Ignacio Garmendia, c. 1870 · domínio público, via Wikimedia Commons' }
  ],
  cam: [-58.25, -26.95, 60],
  lines: [
   { k: 'w', n: 'Rio Paraguai', at: .1, arrow: false, b: 0, p: [[-57.635, -25.282], [-57.56, -25.51], [-57.62, -25.85], [-57.9, -26.3], [-58.3, -26.86], [-58.5, -27.07], [-58.6, -27.3]] },
   { k: 'r', v: 'vapor', n: 'Encouraçados, 19 fev. 1868', np: [-58.25, -26.98], b: 0, out: 2, p: [[-58.58, -27.22], [-58.53, -27.1], [-58.45, -26.98], [-58.3, -26.86]] },
   { k: 'r', v: 'tropa', n: 'Estrada do Chaco', np: [-57.85, -25.7], b: 2, p: [[-57.7, -25.85], [-57.68, -25.62], [-57.64, -25.45], [-57.56, -25.42]] },
   { k: 'r', v: 'tropa', n: 'Dezembro de 1868', np: [-57.62, -25.72], c: 1, b: 3, p: [[-57.56, -25.42], [-57.49, -25.44], [-57.47, -25.55], [-57.52, -25.65]] },
   { k: 's', v: 'pe', n: 'Fuga de López', at: .6, b: 4, out: 5, p: [[-57.52, -25.65], [-57.35, -25.55], [-57.15, -25.45]] }
  ],
  marks: [{ p: [-58.5, -27.07], n: 'Fortaleza de Humaitá', k: 'cap', at: 'l', b: 0, out: 2 }, { p: [-57.56, -25.51], n: 'Villeta', k: 'city', at: 'l', b: 2 },
   { p: [-57.49, -25.44], n: 'Itororó', k: 'battle', at: 'r', b: 3 }, { p: [-57.47, -25.55], n: 'Avaí', k: 'battle', at: 'r', b: 3 }, { p: [-57.52, -25.65], n: 'Lomas Valentinas', k: 'battle', at: 'r', b: 3 }]
 },
 {
  tt: [1869.3, 1870.17], y: '1869–1870', t: 'A caçada a López',
  beats: [
   { t: 'Em 1869, o comando brasileiro passou ao conde d’Eu, marido da princesa Isabel, filha do imperador. Sua missão: acabar com López.', cam: [-57.2, -25.4, 35], at: [-57.635, -25.282], s: 'l' },
   { t: 'Nas serras da [[Cordilheira|morros baixos a leste de Assunção]], López refez um pequeno exército, com velhos, feridos e meninos. Sua capital agora era a vila de Piribebuy.', at: [-56.93, -25.47], s: 'r' },
   { np: 1, t: 'Em 12 de agosto, os aliados tomaram Piribebuy. Quatro dias depois, em Acosta Ñu, que os brasileiros chamam de Campo Grande, enfrentaram uma tropa formada em boa parte por crianças e adolescentes.', cam: [-56.95, -25.42, 120], at: [-56.97, -25.37], s: 'l', img: { i: 0, at: [-56.5, -25.55], s: 'r' } },
   { t: 'Morreram centenas, talvez milhares, de paraguaios. Hoje, o Paraguai lembra o 16 de agosto como o Dia da Criança.', at: [-56.97, -25.37], s: 'l' },
   { np: 1, t: 'López fugiu para o norte, pela mata, com cada vez menos soldados e famílias. Muitos morreram de fome. Com medo de traição, ele já tinha mandado executar centenas de pessoas, até um dos próprios irmãos.', cam: [-56.4, -24.0, 8], at: [-55.6, -24.3], s: 'r', img: { off: 1 } },
   { t: 'Em 1º de março de 1870, tropas brasileiras alcançaram seu acampamento em Cerro Corá, perto da fronteira com o Brasil. Ferido de lança pelo cabo José Francisco Lacerda, o Chico Diabo, López foi morto à beira de um riacho.', cam: [-56.5, -22.9, 24], at: [-56.0, -22.65], s: 'r', img: { i: 1, at: [-57.0, -22.55], s: 'l' } },
   { t: 'Suas últimas palavras teriam sido “Morro com a minha pátria!”; a frase tem várias versões. Era o fim da guerra.', at: [-56.0, -22.65], s: 'r' }
  ],
  img: [
   { f: 'img/paraguai/campogrande.jpg', fr: 'quadro', tl: 'Campo Grande, ou Acosta Ñu', c: 'A batalha de Campo Grande, ou Acosta Ñu, pintada por Pedro Américo em 1871. No centro, no cavalo branco, o conde d’Eu. O quadro foi feito para celebrar a vitória e quase não mostra quem lutava do outro lado: em boa parte, meninos.', a: 'Pedro Américo, _Batalha de Campo Grande_, 1871 · Museu Imperial, Petrópolis · domínio público, via Wikimedia Commons' },
   { f: 'img/paraguai/cerrocora.jpg', fr: 'quadro', tl: 'A morte de López', c: 'A morte de Francisco Solano López à beira do riacho Aquidabán, em Cerro Corá, numa aquarela de 1870 do pintor Adolf Methfessel, que vivia em Buenos Aires. Ele não viu a cena, que só teve tropas brasileiras: ela foi imaginada a partir das notícias.', a: 'Adolf Methfessel, 1870 · Museo Roca, Buenos Aires · domínio público, via Wikimedia Commons' }
  ],
  lay: ['rios'],
  cam: [-57.2, -25.4, 35],
  zones: [{ poly: [[-57.25, -25.22], [-56.75, -25.12], [-56.6, -25.62], [-57.15, -25.68]], k: 's', ol: 0, n: 'Cordilheira', lab: [-56.75, -25.68], b: 1 }],
  lines: [
   { k: 's', v: 'pe', n: 'Fuga de López (aprox.)', at: .45, b: 4, p: [[-56.97, -25.37], [-56.7, -25.0], [-56.45, -24.6], [-56.2, -24.1], [-55.9, -23.6], [-55.7, -23.1], [-56.0, -22.68]] },
   { k: 'r', v: 'tropa', n: 'Tropas brasileiras', np: [-56.9, -23.25], b: 5, p: [[-57.43, -23.4], [-56.8, -23.0], [-56.3, -22.75], [-56.03, -22.66]] }
  ],
  marks: [{ p: [-56.93, -25.47], n: 'Piribebuy, 12 ago. 1869', k: 'battle', at: 'r', b: 1 }, { p: [-56.97, -25.37], n: 'Acosta Ñu, 16 ago. 1869', k: 'battle', at: 'l', b: 2 },
   { p: [-57.43, -23.4], n: 'Concepción', k: 'city', at: 'l', b: 5 }, { p: [-56.0, -22.65], n: 'Cerro Corá, 1º mar. 1870', k: 'battle', at: 'r', b: 5 }]
 },
 {
  kind: 'epi', y: '1870–hoje', t: 'O que os nomes das ruas não contam',
  beats: [
   { ask: 1 },
   { t: 'Agora dá para responder. Riachuelo, Humaitá e Tuiuti são batalhas da maior guerra entre países da América do Sul, vencidas pelo Império do Brasil. Em 1870, as cidades festejaram a volta dos soldados, e muitas ruas ganharam nomes das vitórias e dos Voluntários da Pátria.', cam: [-51, -24, 1.9], at: [-43.17, -22.9], s: 'r' },
   { np: 1, t: 'Para o Paraguai, a guerra foi uma catástrofe. Quantos morreram, ninguém sabe: as estimativas vão de menos de 10% a quase 70% da população. Muitos historiadores acham que o país perdeu mais da metade dos habitantes.', cam: [-57.5, -25, 4.2], at: [-57.635, -25.282], s: 'l', img: { i: 0, at: [-54.2, -26.5], s: 'r' } },
   { hist: 1880, t: 'O Paraguai também abriu mão das terras que disputava com o Brasil e a Argentina, e tropas brasileiras ficaram em Assunção até 1876.', at: [-54.2, -21.5], s: 'r', img: { off: 1 } },
   { np: 1, hist: 0, t: 'O Brasil perdeu de 50 a 60 mil homens, conforme a estimativa, e se endividou. Mas o exército saiu da guerra forte, e foram militares que, em 1889, derrubaram o imperador e proclamaram a República.', cam: [-49, -19, 2.0], at: [-43.17, -22.9], s: 'r', img: { off: 1 } },
   { t: 'Para os [[abolicionistas|pessoas que lutavam pelo fim da escravidão]] da época, a guerra mostrou uma contradição: homens negros lutaram por um país que escravizava suas famílias. A escravidão só acabou em 1888.', at: [-43.17, -22.9], s: 'r' },
   { np: 1, t: 'Muitos livros escolares diziam que a Inglaterra provocou a guerra. Os historiadores que estudaram os documentos não acharam provas disso: ela nasceu das disputas entre os países do Prata, da invasão do Uruguai pelo Brasil e da decisão de López de responder com a guerra.', cam: [-55, -27, 2.2], at: [-49, -31], s: 'r' },
   { t: 'No Paraguai, o 1º de março, dia da morte de López, é o Dia dos Heróis. Lá, as ruas também lembram a guerra, com outros nomes e outros heróis.', cam: [-57.5, -25, 4.2], at: [-57.635, -25.282], s: 'r', img: { i: 1, at: [-59.8, -25.8], s: 'l' } }
  ],
  quiz: [
   { q: 'Por que o Brasil precisava navegar livremente pelo rio Paraguai?', o: ['Porque era o caminho mais usado do Rio de Janeiro até Mato Grosso', 'Porque o rio levava ao oceano Pacífico', 'Porque a capital do Brasil ficava às margens dele'], a: 0, e: 'Por terra, chegar a Cuiabá levava meses. Pelos rios do Prata, os navios brasileiros chegavam mais depressa, mas tinham de passar pelo Paraguai.' },
   { q: 'O que levou López a atacar o Brasil no fim de 1864?', o: ['Uma ordem da Inglaterra', 'A invasão do Uruguai por tropas brasileiras, contra os aliados de López', 'A invasão de Assunção pelo exército brasileiro'], a: 1, e: 'Para López, a intervenção brasileira no Uruguai rompia o equilíbrio do Prata e ameaçava seus aliados, os blancos. Ele respondeu prendendo um navio brasileiro e invadindo Mato Grosso.' },
   { q: 'Por que tantas ruas brasileiras se chamam Riachuelo ou Humaitá?', o: ['São nomes de generais do Império', 'São nomes indígenas de rios brasileiros', 'São lugares de batalhas da Guerra do Paraguai, que o Brasil celebrou como vitórias'], a: 2, e: 'Riachuelo, Humaitá e Tuiuti ficam na Argentina e no Paraguai. Depois da guerra, as cidades brasileiras homenagearam as vitórias e os Voluntários da Pátria nos nomes das ruas. No Paraguai, a mesma guerra é lembrada como uma tragédia.' }
  ],
  img: [
   { f: 'img/paraguai/methfessel.jpg', fr: 'quadro', tl: 'O Paraguai depois da guerra', c: 'Um menino magro, quase sem roupa, ao lado de um tambor com as palavras “Viva la República del Paraguay” e “Vencer o morir”; no chão, um quepe e um fuzil. Com essa aquarela, o pintor Adolf Methfessel, que vivia em Buenos Aires, simbolizou o estado em que o Paraguai ficou depois da guerra. É uma imagem simbólica, não o retrato de uma pessoa real.', a: 'Aquarela de Adolf Methfessel, antes de 1909, Museo Udaondo (Luján, Argentina) · domínio público, via Wikimedia Commons' },
   { f: 'img/paraguai/familias.jpg', fr: 'foto', tl: 'Famílias paraguaias, 1867', c: 'Mulheres e crianças paraguaias sem casa, fotografadas em 1867, durante a guerra. Repare em quantas crianças há e em como quase não há homens adultos: eles estavam na guerra ou já tinham morrido.', a: 'Autor desconhecido, 1867 · Arquivo Nacional, fundo Polidoro da Fonseca Quintanilha Jordão · domínio público, via Wikimedia Commons' }
  ],
  lay: ['rios'],
  cam: [-51, -24, 1.9],
  hl: [{ id: 'BRA', k: 'r', b: 1, out: 2 }, { id: 'PRY', k: 's', b: 2 }],
  zones: [{ poly: [[-57.92, -21.1], [-56.9, -21.15], [-56.0, -21.6], [-55.6, -22.25], [-56.5, -22.12], [-57.95, -22.08]], k: 'r', n: 'Para o Brasil', lab: [-56.4, -20.75], b: 3, out: 4 },
   { poly: [[-62.3, -22.3], [-57.7, -25.3], [-58.6, -27.25], [-62.3, -24.4]], k: 'o', n: 'Para a Argentina (aprox.)', lab: [-60.6, -24.9], b: 3, out: 4 }]
 }
 ]
},
{
 id: 'mamore', cover: 'img/capas/mamore.jpg', thumb: 'img/capas/mamore-p.jpg', group: 'Rondônia', y0: 1907,
 som: ['misterio', 'viagem', 'tenso', 'calmo', 'calmo', 'viagem', 'triste', 'calmo', 'epico', 'misterio', 'triste'],
 title: 'Madeira-Mamoré, a ferrovia do diabo',
 period: '1907–1912',
 place: 'De Porto Velho a Guajará-Mirim',
 lead: 'Para contornar as cachoeiras do rio Madeira, trabalhadores de dezenas de países abriram 364 km de trilhos no meio da floresta. Muitos morreram de doenças, e a ferrovia ficou pronta quando a borracha que ela devia levar já perdia valor.',
 ask: 'Por que o Brasil construiu uma ferrovia no meio da floresta amazônica, e por que ela foi abandonada?',
 pin: { p: [-63.903, -8.762], n: 'Porto Velho' },
 legend: { r: 'Ferrovia', m: 'Trajeto' },
 lay: ['rios'],
 sources: 'Manoel Rodrigues Ferreira, _A ferrovia do diabo_; Francisco Foot Hardman, _Trem-fantasma: a ferrovia Madeira-Mamoré e a modernidade na selva_ (1988); Barbara Weinstein, _A borracha na Amazônia: expansão e decadência, 1850–1920_ (1993); Oswaldo Cruz, relatório sobre as condições sanitárias do rio Madeira (1910); fotografias de Dana B. Merrill, acervo do Museu Paulista da USP.',
 steps: [
 {
  kind: 'intro', y: 'hoje', t: 'Trilhos que saem de uma estação parada',
  beats: [
   { t: 'Na beira do rio Madeira, em Porto Velho, a capital de Rondônia, há uma estação de trem antiga, com locomotivas a vapor paradas. Os trilhos saem dali para o sul.', cam: [-63.95, -8.8, 60], at: [-63.903, -8.762], s: 'r', img: { i: 0, at: [-64.15, -8.85], s: 'l' } },
   { t: 'Eles acompanham o rio por 364 km, quase a distância em linha reta entre São Paulo e o Rio de Janeiro, até Guajará-Mirim, na fronteira com a Bolívia. É a Estrada de Ferro Madeira-Mamoré.', cam: [-64.6, -9.75, 11], at: [-65.34, -10.78], s: 'r', img: { off: 1 } },
   { np: 1, t: 'Ela foi aberta no meio da floresta entre 1907 e 1912, por milhares de trabalhadores vindos de dezenas de países. Muitos morreram de doenças, e a ferrovia ganhou um apelido: “ferrovia do diabo”. Sessenta anos depois de pronta, foi desativada.', at: [-64.4, -9.26], s: 'r' },
   { ask: 1 }
  ],
  img: [{ f: 'img/mamore/trem.jpg', fr: 'foto', tl: 'Trem na mata, c. 1910', c: 'Um trem passa sobre uma ponte de madeira, à direita, e a mata foi cortada para abrir caminho aos trilhos. A foto é de Dana Merrill, o fotógrafo americano que registrou a obra entre 1909 e 1912.', a: 'Dana B. Merrill, c. 1909–1912 · Acervo do Museu Paulista da USP, Coleção Dana Merrill · domínio público, via Wikimedia Commons' }],
  cam: [-63.95, -8.8, 60],
  hl: [{ id: 'BOL', k: 'o', b: 1 }],
  lines: [{ k: 'r', n: 'Ferrovia (traçado aprox.)', v: 'trem', b: 1, at: .45, p: [[-63.903, -8.762], [-63.95, -8.8], [-64.06, -8.86], [-64.4, -9.26], [-64.93, -9.6], [-65.36, -9.7], [-65.45, -9.95], [-65.33, -10.35], [-65.34, -10.78]] }],
  marks: [{ p: [-65.34, -10.78], n: 'Guajará-Mirim', k: 'city', at: 'r', b: 1 }]
 },
 {
  tt: [1846, 1870], y: 'século XIX', t: 'Um rio com vinte cachoeiras', nopin: 1, lay: ['rios', 'relevo'],
  beats: [
   { t: 'No norte da Bolívia, os grandes rios correm para o leste, rumo à Amazônia. Para os bolivianos, eles eram uma saída para o oceano Atlântico muito mais fácil que atravessar a cordilheira dos Andes até o Pacífico.', cam: [-60, -9, 1.9], at: [-64.5, -14], s: 'l' },
   { t: 'O caminho descia o rio Mamoré, depois o Madeira e o Amazonas, até Belém. Mas entre Guajará-Mirim e Santo Antônio, perto de onde hoje fica Porto Velho, o rio é cortado por umas 20 cachoeiras e corredeiras, conforme a contagem.', at: [-58.5, -6], s: 'r' },
   { np: 1, t: 'Nesse trecho, a carga tinha de ser descarregada e levada por terra para contornar cada cachoeira, e os barcos eram arrastados. Era lento, caro e perigoso.', cam: [-64.6, -9.75, 11], at: [-64.4, -9.26], s: 'r', img: { i: 0, at: [-66.3, -9.3], s: 'l' } },
   { t: 'Desde meados do século XIX, a ideia era sempre a mesma: construir uma ferrovia ao lado das cachoeiras.', at: [-64.4, -9.26], s: 'r' }
  ],
  img: [{ f: 'img/mamore/corredeiras.jpg', fr: 'foto', tl: 'Corredeiras do Madeira', c: 'Corredeiras do rio Madeira: repare nas pedras e na água branca de espuma. Barcos carregados não passavam por trechos assim, e a carga ia por terra. Foto de Dana Merrill, entre 1909 e 1912.', a: 'Dana B. Merrill, c. 1909–1912 · Acervo do Museu Paulista da USP, Coleção Dana Merrill · domínio público, via Wikimedia Commons' }],
  cam: [-60, -9, 1.9],
  hl: [{ id: 'BOL', k: 'o', b: 0 }],
  lines: [{ k: 'm', n: 'Mamoré, Madeira e Amazonas', v: 'vapor', b: 1, at: .55, p: [[-64.9, -14.83], [-65.1, -12.6], [-65.34, -10.78], [-65.38, -10.37], [-65.36, -9.7], [-64.4, -9.26], [-63.94, -8.8], [-63.02, -7.51], [-61.3, -5.81], [-59.59, -4.39], [-58.7, -3.4], [-58.44, -3.14], [-55.52, -1.9], [-54.7, -2.42], [-51.64, -1.4], [-48.5, -1.45]] }],
  zones: [{ poly: [[-65.55, -10.85], [-65.15, -10.85], [-65.18, -9.8], [-64.35, -9.12], [-63.85, -8.68], [-64.02, -8.62], [-64.48, -9.4], [-65.55, -9.85]], k: 'o', n: 'Trecho das cachoeiras', lab: [-65.9, -10.3], b: 2 }],
  marks: [{ p: [-63.94, -8.8], n: 'Santo Antônio', k: 'city', at: 'r', b: 1 }, { p: [-65.34, -10.78], n: 'Guajará-Mirim', k: 'city', at: 'r', b: 1 }, { p: [-48.5, -1.45], n: 'Belém', k: 'city', at: 'r', b: 1 }]
 },
 {
  tt: [1872, 1879], y: '1872–1879', t: 'A primeira tentativa', nopin: 1,
  beats: [
   { t: 'O primeiro a tentar foi George Earl Church, um engenheiro e militar americano. Ele conseguiu licenças da Bolívia e do Brasil e, em 1872, uma empresa inglesa começou a obra.', cam: [-64.3, -9.3, 9], at: [-63.94, -8.8], s: 'r' },
   { t: 'No ano seguinte, a empresa desistiu, dizendo que a obra levaria muito mais tempo e dinheiro do que o previsto.', at: [-63.94, -8.8], s: 'r' },
   { np: 1, t: 'Em 1878, Church tentou de novo, com uma firma da Filadélfia, nos Estados Unidos. Centenas de trabalhadores chegaram de navio a Santo Antônio.', cam: [-62, 12, 1.25], at: [-75.16, 39.95], s: 'r' },
   { t: 'Mas a malária derrubou boa parte deles, o dinheiro acabou, e em 1879 a obra parou com poucos quilômetros de trilhos.', cam: [-64.3, -9.3, 9], at: [-63.94, -8.8], s: 'r' },
   { t: 'Por quase 30 anos, ninguém mais tentou.', at: [-63.94, -8.8], s: 'r' }
  ],
  cam: [-64.3, -9.3, 9],
  lines: [{ k: 'm', n: 'De navio, 1878', v: 'vapor', b: 2, out: 3, at: .25, p: [[-75.1, 39.9], [-72, 34], [-60, 15], [-49, 1.5], [-50.2, -0.6], [-52, -1.5], [-54.7, -2.42], [-55.52, -1.9], [-58.44, -3.14], [-58.7, -3.4], [-59.59, -4.39], [-61.3, -5.81], [-63.02, -7.51], [-63.94, -8.8]] }],
  marks: [{ p: [-63.94, -8.8], n: 'Santo Antônio', k: 'star', at: 'r', b: 0 }, { p: [-75.16, 39.95], n: 'Filadélfia', k: 'city', at: 'r', b: 2, out: 3 }]
 },
 {
  tt: [1877, 1903], y: '1877–1903', t: 'A borracha e o Acre',
  beats: [
   { t: 'Enquanto isso, o mundo passou a querer muita borracha, para fazer pneus de bicicleta e, depois, de automóvel. E a árvore que dava a melhor borracha, a seringueira, crescia na Amazônia.', cam: [-58, -6, 2.1], at: [-60.02, -3.12], s: 'r', img: { i: 0, at: [-52.5, -8.5], s: 'r' } },
   { t: 'Para colher o [[látex|o líquido branco que escorre da casca da seringueira e vira borracha]], dezenas de milhares de nordestinos, muitos fugindo da grande seca de 1877 no Ceará, foram para a floresta como seringueiros.', cam: [-55, -6, 1.75], at: [-38.5, -3.72], s: 'b', img: { off: 1 } },
   { np: 1, t: 'Muitos se instalaram no Acre, que então pertencia à Bolívia. Quando a Bolívia quis cobrar impostos ali e arrendar a região a uma empresa estrangeira, os seringueiros brasileiros se revoltaram, em 1902.', cam: [-67.5, -9.5, 5.5], at: [-68.4, -10.3], s: 'r' },
   { t: 'Tropas do Brasil e da Bolívia foram para a região, e os dois países tiveram de negociar.', at: [-68.4, -10.3], s: 'r' }
  ],
  img: [{ f: 'img/mamore/vapor.jpg', fr: 'foto', tl: 'Vapor no rio Madeira', c: 'Um navio a vapor de carga no rio Madeira, com a roda de pás que o empurrava. Barcos assim levavam a borracha e as mercadorias pelos rios da Amazônia. Foto de Dana Merrill, entre 1909 e 1912.', a: 'Dana B. Merrill, c. 1909–1912 · Acervo do Museu Paulista da USP, Coleção Dana Merrill · domínio público, via Wikimedia Commons' }],
  cam: [-58, -6, 2.1],
  hl: [{ id: 'BOL', k: 'o', b: 2 }],
  lines: [{ k: 'm', n: 'Nordestinos rumo aos seringais', v: 'vapor', b: 1, at: .3, p: [[-38.5, -3.72], [-41.5, -2.6], [-44.3, -2.0], [-48.5, -1.45], [-51.64, -1.4], [-54.7, -2.42], [-55.52, -1.9], [-58.44, -3.14], [-60.02, -3.12], [-61.4, -3.7], [-63.5, -5.5], [-64.8, -7.26], [-67.4, -8.75], [-67.81, -9.97]] }],
  zones: [{ poly: [[-66.81, -9.81], [-66.99, -10.2], [-67.61, -10.56], [-68.33, -11.01], [-69.74, -10.97], [-70.62, -11.0], [-70.6, -9.61], [-71.21, -9.97], [-72.18, -9.78], [-73.08, -9.24], [-73.29, -8.62], [-73.77, -7.87], [-73.72, -7.33], [-72.66, -7.62], [-70.37, -8.14], [-68.62, -9.05]], k: 'o', n: 'Acre, então boliviano', lab: [-70.6, -8.6], b: 2 }],
  marks: [{ p: [-38.5, -3.72], n: 'Ceará', k: 'city', at: 'r', b: 1 }]
 },
 {
  tt: 1903, y: '17 nov. 1903', t: 'Um tratado com uma ferrovia dentro',
  beats: [
   { t: 'Quem negociou pelo Brasil foi o Barão do Rio Branco, o ministro das Relações Exteriores. Em 17 de novembro de 1903, em Petrópolis, perto do Rio de Janeiro, os dois países assinaram um tratado.', cam: [-53, -16, 1.9], at: [-43.18, -22.5], s: 'r' },
   { t: 'A Bolívia passou o Acre para o Brasil. Em troca, o Brasil pagou 2 milhões de libras, a moeda inglesa, deu à Bolívia pequenas áreas de fronteira e prometeu construir uma ferrovia em volta das cachoeiras do Madeira.', cam: [-67.5, -9.7, 5.5], at: [-64.4, -9.26], s: 'r' },
   { np: 1, t: 'Era o jeito de dar à Bolívia a saída para o Atlântico que ela buscava havia décadas. Desta vez, a obra teria de sair.', at: [-64.4, -9.26], s: 'r' },
   { box: 1, at: [-68.4, -10.3], s: 'r' }
  ],
  box: { t: 'O Acre depois do tratado', p: 'O Acre virou território federal em 1904 e estado em 1962. O nome da capital, Rio Branco, homenageia o barão que negociou o tratado.' },
  cam: [-53, -16, 1.9],
  hl: [{ id: 'BOL', k: 'o', b: 1 }],
  zones: [{ poly: [[-66.81, -9.81], [-66.99, -10.2], [-67.61, -10.56], [-68.33, -11.01], [-69.74, -10.97], [-70.62, -11.0], [-70.6, -9.61], [-71.21, -9.97], [-72.18, -9.78], [-73.08, -9.24], [-73.29, -8.62], [-73.77, -7.87], [-73.72, -7.33], [-72.66, -7.62], [-70.37, -8.14], [-68.62, -9.05]], k: 'r', n: 'Acre: passa ao Brasil', lab: [-70.6, -8.6], b: 1 }],
  lines: [{ k: 'r', n: 'Ferrovia prometida', b: 1, at: .45, arrow: false, p: [[-63.903, -8.762], [-63.95, -8.8], [-64.06, -8.86], [-64.4, -9.26], [-64.93, -9.6], [-65.36, -9.7], [-65.45, -9.95], [-65.33, -10.35], [-65.34, -10.78]] }],
  marks: [{ p: [-43.18, -22.5], n: 'Petrópolis', k: 'star', at: 'r', b: 0, out: 1 }]
 },
 {
  tt: 1907, y: '1907', t: 'Uma cidade nasce do canteiro de obras', nopin: 1,
  beats: [
   { t: 'A obra ficou com uma empresa do americano Percival Farquhar, um investidor que tinha negócios de ferrovias e portos no Brasil.', cam: [-63.93, -8.79, 140], at: [-63.903, -8.762], s: 'r' },
   { t: 'Em 1907, ela instalou seu porto e seus galpões num ponto do rio a 7 km de Santo Antônio. Ali nasceu Porto Velho.', at: [-63.903, -8.762], s: 'r' },
   { np: 1, t: 'Para abrir a mata e assentar os trilhos, a empresa contratou mais de 20 mil trabalhadores, de cerca de 50 países: brasileiros, gente das ilhas do Caribe, como Barbados, espanhóis, portugueses, gregos e muitos outros.', cam: [-35, 5, 1.05], at: [-30, 20], s: 'r' },
   { t: 'Eles viviam em acampamentos ao longo da linha, que avançava floresta adentro.', cam: [-64.3, -9.05, 16], at: [-64.2, -9.1], s: 'r', img: { i: 0, at: [-64.75, -9.1], s: 'l' } }
  ],
  img: [{ f: 'img/mamore/acampamento.jpg', fr: 'foto', tl: 'Acampamento na linha', c: 'Barracas de um acampamento de trabalhadores ao lado dos trilhos recém-assentados. Repare na mata derrubada dos dois lados e nos troncos pelo chão. Foto de Dana Merrill, entre 1909 e 1912.', a: 'Dana B. Merrill, c. 1909–1912 · Acervo do Museu Paulista da USP, Coleção Dana Merrill · domínio público, via Wikimedia Commons' }],
  cam: [-63.93, -8.79, 140],
  lines: [
   { k: 'm', n: 'Barbados', v: 'vapor', c: 1, b: 2, out: 3, at: .1, p: [[-59.6, 13.1], [-52, 5], [-48.5, 0.2], [-54.7, -2.42], [-58.7, -3.4], [-63.9, -8.76]] },
   { k: 'm', n: 'Espanha e Portugal', v: 'vapor', c: 1, b: 2, out: 3, at: .15, p: [[-9.1, 38.7], [-25, 20], [-45, 2], [-48.5, 0.2], [-54.7, -2.42], [-58.7, -3.4], [-63.9, -8.76]] },
   { k: 'm', n: 'Grécia', v: 'vapor', c: 1, b: 2, out: 3, at: .1, p: [[23.7, 37.9], [5, 37.5], [-6, 36], [-25, 20], [-45, 2], [-48.5, 0.2], [-54.7, -2.42], [-58.7, -3.4], [-63.9, -8.76]] },
   { k: 'm', n: 'Nordeste do Brasil', v: 'vapor', c: 1, b: 2, out: 3, at: .2, p: [[-38.5, -3.72], [-44.3, -2.0], [-48.5, -1.45], [-54.7, -2.42], [-58.7, -3.4], [-63.9, -8.76]] },
   { k: 'r', n: 'Trilhos avançando', v: 'trem', b: 3, at: .7, p: [[-63.903, -8.762], [-63.95, -8.8], [-64.06, -8.86], [-64.4, -9.26]] }
  ],
  marks: [{ p: [-63.903, -8.762], n: 'Porto Velho, 1907', k: 'star', at: 'r', b: 1 }, { p: [-63.95, -8.8], n: 'Santo Antônio', k: 'city', at: 'l', b: 1 }]
 },
 {
  tt: [1907, 1912], y: '1907–1912', t: 'Malária',
  beats: [
   { t: 'O maior inimigo era a [[malária|doença transmitida pela picada de mosquitos, que causa febre alta e pode matar]]. Havia também febre amarela, [[beribéri|doença causada pela falta de vitamina B1 na comida]] e outras doenças.', cam: [-63.925, -8.78, 380], at: [-63.92, -8.78], s: 'r' },
   { t: 'A empresa montou um grande hospital, o da Candelária, entre Santo Antônio e Porto Velho. E trazia gente nova o tempo todo, porque muitos adoeciam, morriam ou iam embora.', at: [-63.925, -8.781], s: 'r', img: { i: 0, at: [-63.99, -8.74], s: 'l' } },
   { np: 1, t: 'Quantos morreram? Ninguém sabe ao certo. Os registros do hospital contam cerca de 1.500 mortos; as estimativas para a obra toda vão de 6 mil a muito mais.', at: [-63.925, -8.781], s: 'r', img: { i: 1, at: [-63.99, -8.74], s: 'l' } },
   { t: 'Daí veio a lenda de que cada [[dormente|a peça de madeira atravessada embaixo dos trilhos]] custou uma vida. A conta não fecha: são centenas de milhares de dormentes. Mas a lenda mostra como a obra ficou marcada.', at: [-63.925, -8.781], s: 'r', img: { i: 2, at: [-63.99, -8.74], s: 'l' } }
  ],
  img: [
   { f: 'img/mamore/hospital.jpg', fr: 'foto', tl: 'Hospital da Candelária', c: 'Os prédios de madeira do Hospital da Candelária, que a empresa construiu entre Santo Antônio e Porto Velho. Foto de Dana Merrill, entre 1909 e 1912.', a: 'Dana B. Merrill, c. 1909–1912 · Acervo do Museu Paulista da USP, Coleção Dana Merrill · domínio público, via Wikimedia Commons' },
   { f: 'img/mamore/enfermaria.jpg', fr: 'foto', tl: 'Uma enfermaria', c: 'Uma enfermaria do Hospital da Candelária, com duas fileiras de camas ocupadas por doentes. Repare nos homens de branco no corredor. Foto de Dana Merrill, entre 1909 e 1912.', a: 'Dana B. Merrill, c. 1909–1912 · Acervo do Museu Paulista da USP, Coleção Dana Merrill · domínio público, via Wikimedia Commons' },
   { f: 'img/mamore/dormente.jpg', fr: 'foto', tl: 'Trilho e dormentes', c: 'Um trilho parafusado sobre os dormentes, as peças de madeira atravessadas embaixo dele. Cada quilômetro de ferrovia leva mais de mil dormentes. Foto de Dana Merrill, entre 1909 e 1912.', a: 'Dana B. Merrill, c. 1909–1912 · Acervo do Museu Paulista da USP, Coleção Dana Merrill · domínio público, via Wikimedia Commons' }
  ],
  cam: [-63.93, -8.79, 140],
  marks: [{ p: [-63.925, -8.781], n: 'Hospital da Candelária', k: 'city', at: 'r', b: 1 }, { p: [-63.95, -8.8], n: 'Santo Antônio', k: 'city', at: 'l', b: 1 }]
 },
 {
  tt: 1910, y: '1910', t: 'Oswaldo Cruz no rio Madeira',
  beats: [
   { t: 'Em 1910, a empresa chamou o médico Oswaldo Cruz, que tinha comandado o combate à febre amarela no Rio de Janeiro, a capital do país.', cam: [-53, -14, 1.8], at: [-43.17, -22.9], s: 'r' },
   { t: 'Ele percorreu a obra e escreveu um relatório. Mandou dar [[quinino|remédio tirado da casca de uma árvore, usado para prevenir e tratar a malária]] todos os dias, em doses maiores, e usar mosquiteiros para afastar os mosquitos.', cam: [-64.6, -9.75, 11], at: [-64.4, -9.26], s: 'r' },
   { np: 1, t: 'As medidas ajudavam, mas dependiam de cada trabalhador tomar o remédio todo dia, longe de tudo, no meio da mata. E, na época das cheias, o rio alagava o caminho dos trilhos.', at: [-64.4, -9.26], s: 'r', img: { i: 0, at: [-66.2, -9.4], s: 'l' } },
   { mw: 1, t: 'Na América Central, os Estados Unidos construíam na mesma época o Canal do Panamá, aberto em 1914. Lá também, o combate aos mosquitos que transmitem a febre amarela e a malária foi decisivo: uma tentativa francesa, anos antes, tinha fracassado, com milhares de mortos.', cam: [-79.7, 9.1, 5], at: [-79.7, 9.1], s: 'r', mk: { p: [-79.7, 9.1], n: 'Canal do Panamá' } }
  ],
  img: [{ f: 'img/mamore/inundacao.jpg', fr: 'foto', tl: 'Cheia sobre o traçado', c: 'Na cheia do rio Madeira, a água cobriu o caminho dos trilhos. Repare nos troncos espalhados e na mata dos dois lados. Foto de Dana Merrill, entre 1909 e 1912.', a: 'Dana B. Merrill, c. 1909–1912 · Acervo do Museu Paulista da USP, Coleção Dana Merrill · domínio público, via Wikimedia Commons' }],
  cam: [-53, -14, 1.8],
  lines: [
   { k: 'm', n: 'Viagem de Oswaldo Cruz (aprox.)', v: 'vapor', c: 1, b: 0, out: 1, at: .2, p: [[-43.17, -22.9], [-38.5, -13.5], [-34.8, -7], [-38.5, -3.5], [-44.3, -2.0], [-48.5, -1.45], [-54.7, -2.42], [-58.7, -3.4], [-61.3, -5.81], [-63.9, -8.76]] },
   { k: 'r', n: 'Trilhos em 1910', b: 1, at: .6, arrow: false, p: [[-63.903, -8.762], [-63.95, -8.8], [-64.06, -8.86], [-64.4, -9.26], [-64.93, -9.6]] }
  ],
  marks: [{ p: [-43.17, -22.9], n: 'Rio de Janeiro', k: 'city', at: 'r', b: 0, out: 1 }]
 },
 {
  tt: 1912, y: '1912', t: 'O último trilho',
  beats: [
   { t: 'Em 1912, depois de cinco anos de obra, os trilhos chegaram a Guajará-Mirim. No caminho ficaram muitas pontes de madeira sobre os [[igarapés|riachos da floresta amazônica]]. Do outro lado do rio Mamoré, já era a Bolívia.', cam: [-64.6, -9.75, 11], at: [-65.34, -10.78], s: 'r', img: { i: 0, at: [-66.6, -9.6], s: 'l' } },
   { t: 'Agora, a borracha boliviana podia descer o Mamoré de barco até Guajará-Mirim, seguir de trem até Porto Velho e, de lá, ir de navio pelo Madeira e pelo Amazonas até o oceano.', cam: [-59, -7, 2.3], at: [-58.5, -5.2], s: 'r', img: { off: 1 } },
   { np: 1, t: 'Só que, naquele mesmo ano, o preço da borracha já estava caindo. E a queda vinha de muito longe dali.', cam: [-64.6, -9.75, 11], at: [-63.903, -8.762], s: 'r', img: { i: 1, at: [-66.6, -9.6], s: 'l' } }
  ],
  img: [
   { f: 'img/mamore/obras.jpg', fr: 'foto', tl: 'Uma ponte de madeira', c: 'Operários sobre a estrutura de uma ponte de madeira em construção. Pontes assim levavam os trilhos por cima dos igarapés. Foto de Dana Merrill, entre 1909 e 1912.', a: 'Dana B. Merrill, c. 1909–1912 · Acervo do Museu Paulista da USP, Coleção Dana Merrill · domínio público, via Wikimedia Commons' },
   { f: 'img/mamore/autoridades.jpg', fr: 'foto', tl: 'Visita a um trecho pronto', c: 'Autoridades visitam um trecho pronto da ferrovia, sentadas num vagão aberto puxado por uma locomotiva a vapor. Foto de Dana Merrill, entre 1909 e 1912.', a: 'Dana B. Merrill, c. 1909–1912 · Acervo do Museu Paulista da USP, Coleção Dana Merrill · domínio público, via Wikimedia Commons' }
  ],
  cam: [-64.6, -9.75, 11],
  hl: [{ id: 'BOL', k: 'o', b: 0 }],
  lines: [
   { k: 'r', n: 'Ferrovia pronta (traçado aprox.)', v: 'trem', b: 0, at: .45, p: [[-63.903, -8.762], [-63.95, -8.8], [-64.06, -8.86], [-64.4, -9.26], [-64.93, -9.6], [-65.36, -9.7], [-65.45, -9.95], [-65.33, -10.35], [-65.34, -10.78]] },
   { k: 'm', n: 'De barco pelo Mamoré', v: 'vapor', b: 1, at: .4, p: [[-64.9, -14.83], [-65.1, -12.6], [-65.34, -10.78]] },
   { k: 'm', n: 'De navio até o oceano', v: 'vapor', b: 1, at: .5, p: [[-63.903, -8.762], [-63.02, -7.51], [-61.3, -5.81], [-59.59, -4.39], [-58.7, -3.4], [-58.44, -3.14], [-55.52, -1.9], [-54.7, -2.42], [-51.64, -1.4], [-48.5, -1.45]] }
  ],
  marks: [{ p: [-65.34, -10.78], n: 'Guajará-Mirim, 1912', k: 'star', at: 'r', b: 0 }, { p: [-48.5, -1.45], n: 'Belém', k: 'city', at: 'r', b: 1 }]
 },
 {
  tt: [1876, 1913], y: '1876–1913', t: 'Sementes do outro lado do mundo',
  beats: [
   { t: 'Décadas antes, em 1876, o inglês Henry Wickham tinha levado da Amazônia para Londres dezenas de milhares de sementes de seringueira.', cam: [-28, 24, 1.25], at: [-0.29, 51.48], s: 'b' },
   { t: 'As mudas foram plantadas em colônias britânicas na Ásia, como o Ceilão, hoje Sri Lanka, e a Malásia.', cam: [62, 22, 1.25], at: [80.7, 7.3], s: 'b' },
   { t: 'Lá, as seringueiras cresciam em fileiras, em grandes fazendas, e a colheita saía muito mais barata que na floresta, onde as árvores ficam espalhadas e longe umas das outras.', at: [95, 5], s: 'r' },
   { np: 1, t: 'Por volta de 1913, a Ásia já produzia mais borracha que a Amazônia, e o preço despencou. A ferrovia nova ficou quase sem carga.', cam: [-64.6, -9.75, 11], at: [-64.4, -9.26], s: 'r' },
   { t: 'Ela continuou funcionando, com prejuízo. Em 1931, o governo brasileiro assumiu a linha e, em 1972, com a chegada da rodovia BR-364, a desativou.', at: [-64.4, -9.26], s: 'r' }
  ],
  cam: [-28, 24, 1.25],
  lines: [
   { k: 'm', n: 'Sementes, 1876', v: 'vapor', b: 0, out: 3, at: .5, p: [[-54.7, -2.42], [-50, -0.2], [-35, 15], [-20, 38], [-8, 46], [-0.29, 51.48]] },
   { k: 'm', n: 'Mudas para a Ásia', v: 'vapor', b: 1, out: 3, at: .6, p: [[-0.29, 51.48], [-6, 45], [-6, 36], [12, 37], [32.4, 30.3], [43.4, 12.6], [60, 12], [80.7, 7.3], [95, 6], [101.7, 3.1]] },
   { k: 'r', n: 'Ferrovia (traçado aprox.)', b: 3, at: .45, arrow: false, p: [[-63.903, -8.762], [-63.95, -8.8], [-64.06, -8.86], [-64.4, -9.26], [-64.93, -9.6], [-65.36, -9.7], [-65.45, -9.95], [-65.33, -10.35], [-65.34, -10.78]] }
  ],
  marks: [{ p: [-54.7, -2.42], n: 'Santarém', k: 'city', at: 'l', b: 0, out: 3 }, { p: [-0.29, 51.48], n: 'Londres', k: 'city', at: 'r', b: 0, out: 3 }, { p: [80.7, 7.3], n: 'Ceilão', k: 'city', at: 'l', b: 1, out: 3 }, { p: [101.7, 3.1], n: 'Malásia', k: 'city', at: 'r', b: 1, out: 3 }]
 },
 {
  kind: 'epi', y: '1912–hoje', t: 'O que a ferrovia deixou',
  beats: [
   { ask: 1 },
   { t: 'Agora dá para responder. O Brasil construiu a Madeira-Mamoré porque tinha prometido à Bolívia, no tratado que trouxe o Acre para o Brasil. Ela devia levar a borracha boliviana e brasileira, contornando as cachoeiras do Madeira.', cam: [-64.6, -9.75, 11], at: [-64.4, -9.26], s: 'r' },
   { t: 'E foi abandonada porque chegou tarde: quando ficou pronta, a borracha plantada na Ásia já derrubava os preços. Depois, as estradas tomaram o lugar dos trens.', at: [-64.4, -9.26], s: 'r' },
   { np: 1, t: 'Mas a ferrovia deixou cidades. Porto Velho, nascida do canteiro de obras, virou a capital de Rondônia, e Guajará-Mirim cresceu na outra ponta da linha.', at: [-63.903, -8.762], s: 'r' },
   { t: 'Em Porto Velho, a estação, os galpões e as locomotivas são hoje patrimônio protegido pelo [[IPHAN|Instituto do Patrimônio Histórico e Artístico Nacional, o órgão federal que cuida do patrimônio]]. E as fotos de Dana Merrill guardam o rosto de quem fez a obra, mesmo sem guardar seus nomes.', cam: [-63.95, -8.8, 60], at: [-63.903, -8.762], s: 'r', img: { i: 0, at: [-64.15, -8.85], s: 'l' } }
  ],
  quiz: [
   { q: 'Por que o Brasil se comprometeu a construir a ferrovia?', o: ['Para cumprir o Tratado de Petrópolis, em que a Bolívia passou o Acre ao Brasil', 'Para levar soldados à Guerra do Paraguai', 'Para ligar Porto Velho ao oceano Pacífico'], a: 0, e: 'No tratado de 1903, a Bolívia cedeu o Acre. Em troca, o Brasil pagou 2 milhões de libras, cedeu pequenas áreas e prometeu a ferrovia, que daria à Bolívia uma saída para o Atlântico.' },
   { q: 'Por que a ferrovia acompanha o rio Madeira em vez de os barcos usarem o próprio rio?', o: ['Porque o rio secava o ano inteiro', 'Porque umas 20 cachoeiras e corredeiras impediam a navegação naquele trecho', 'Porque a Bolívia proibia barcos brasileiros'], a: 1, e: 'Entre Guajará-Mirim e Santo Antônio, as cachoeiras obrigavam a descarregar a carga e arrastar os barcos por terra. O trem contornava esse trecho.' },
   { q: 'Por que a ferrovia perdeu a razão de existir logo depois de pronta?', o: ['Porque a malária fechou Porto Velho', 'Porque a Bolívia devolveu o Acre', 'Porque a borracha plantada na Ásia derrubou o preço da borracha amazônica'], a: 2, e: 'Com sementes levadas da Amazônia, as plantações da Ásia passaram a produzir borracha mais barata. Por volta de 1913, já produziam mais que a Amazônia, e a ferrovia ficou quase sem carga.' }
  ],
  img: [{ f: 'img/mamore/trabalhadores.jpg', fr: 'foto', tl: 'Dois trabalhadores', c: 'Dois trabalhadores da ferrovia, fotografados por Dana Merrill entre 1909 e 1912. O arquivo não guardou os nomes deles nem de onde vinham: como a maioria dos que fizeram a obra, ficaram anônimos.', a: 'Dana B. Merrill, c. 1909–1912 · Acervo do Museu Paulista da USP, Coleção Dana Merrill · domínio público, via Wikimedia Commons' }],
  cam: [-64.6, -9.75, 11],
  lines: [{ k: 'r', n: 'Ferrovia (desativada em 1972)', b: 1, at: .45, arrow: false, p: [[-63.903, -8.762], [-63.95, -8.8], [-64.06, -8.86], [-64.4, -9.26], [-64.93, -9.6], [-65.36, -9.7], [-65.45, -9.95], [-65.33, -10.35], [-65.34, -10.78]] }],
  marks: [{ p: [-65.34, -10.78], n: 'Guajará-Mirim', k: 'city', at: 'r', b: 3 }]
 }
 ]
},
{
 id: 'rondon', cover: 'img/capas/rondon.jpg', thumb: 'img/capas/rondon-p.jpg', group: 'Rondônia', y0: 1907,
 som: ['misterio', 'calmo', 'viagem', 'tenso', 'viagem', 'viagem', 'tenso', 'epico', 'triste'],
 title: 'Rondon e a linha do telégrafo',
 period: '1907–1915',
 place: 'De Cuiabá a Porto Velho',
 lead: 'A comissão chefiada por Cândido Rondon abriu caminho e estendeu fios de telégrafo pela floresta, fez contato com povos indígenas e acabou dando nome ao estado.',
 ask: 'Por que o governo mandou estender um fio de telégrafo pela floresta, e o que ficou dele?',
 pin: { p: [-63.9, -8.76], n: 'Porto Velho' },
 legend: { t: 'Linha telegráfica', w: 'Rio', m: 'Trajeto' },
 lay: ['rios'],
 sources: 'Todd A. Diacon, _Stringing Together a Nation: Cândido Mariano da Silva Rondon and the Construction of a Modern Brazil, 1906–1930_ (2004); Larry Rohter, _Rondon: uma biografia_ (2019); Laura Antunes Maciel, _A nação por um fio: caminhos, práticas e imagens da Comissão Rondon_ (1998); Theodore Roosevelt, _Through the Brazilian Wilderness_ (1914); Claude Lévi-Strauss, _Tristes trópicos_ (1955).',
 steps: [
 {
  kind: 'intro', y: 'hoje', t: 'Cidades na beira de um fio',
  beats: [
   { t: 'Quem cruza Rondônia hoje pela rodovia BR-364, de sul a norte, passa por Vilhena, Pimenta Bueno, Ji-Paraná, Jaru e Ariquemes, até chegar a Porto Velho, a capital, na beira do rio Madeira.', cam: [-62.2, -10.7, 12], at: [-60.5, -9.6], s: 'r' },
   { t: 'Algumas dessas cidades, como Vilhena e Ji-Paraná, nasceram em volta de estações de [[telégrafo|aparelho que mandava mensagens por um fio elétrico, em pulsos curtos e longos: o código Morse]], casas simples no meio da mata, ligadas por um fio esticado em postes.', at: [-60.4, -11.5], s: 'r' },
   { np: 1, t: 'Esse fio foi estendido entre 1907 e 1915 por uma comissão do Exército chefiada por Cândido Rondon. O nome do estado, Rondônia, é uma homenagem a ele.', at: [-60.2, -12.4], s: 'r', img: { i: 0, at: [-65.2, -11.6], s: 'l' } },
   { ask: 1 }
  ],
  img: [{ f: 'img/rondon/retrato.jpg', fr: 'foto', tl: 'Cândido Rondon, c. 1910', c: 'Cândido Mariano da Silva Rondon, oficial do Exército, fotografado por volta de 1910, na época em que chefiava a comissão do telégrafo.', a: 'Autor desconhecido, c. 1910 · domínio público, via Wikimedia Commons' }],
  cam: [-62.2, -10.7, 12],
  hl: [{ id: 'RO', k: 'o' }],
  lines: [{ k: 't', n: 'Linha telegráfica (traçado aprox.)', b: 2, at: .55, p: [[-60.135, -12.74], [-60.7, -12.2], [-61.19, -11.67], [-61.5, -11.3], [-61.95, -10.885], [-62.466, -10.439], [-63.04, -9.913], [-63.5, -9.3], [-63.95, -8.8]] }],
  marks: [{ p: [-60.135, -12.74], n: 'Vilhena', k: 'city', at: 'l' }, { p: [-61.19, -11.67], n: 'Pimenta Bueno', k: 'city', at: 'l' }, { p: [-61.95, -10.885], n: 'Ji-Paraná', k: 'city', at: 'l' }, { p: [-62.466, -10.439], n: 'Jaru', k: 'city', at: 'l' }, { p: [-63.04, -9.913], n: 'Ariquemes', k: 'city', at: 'l' }]
 },
 {
  tt: [1865, 1890], y: '1865–1890', t: 'Um menino de Mato Grosso', nopin: 1,
  beats: [
   { t: 'Cândido Mariano da Silva Rondon nasceu em 5 de maio de 1865 no povoado de Mimoso, perto de Cuiabá, em Mato Grosso. A mãe, Claudina, tinha antepassados [[terenas e bororos|dois povos indígenas de Mato Grosso e do atual Mato Grosso do Sul]].', cam: [-56, -15.9, 14], at: [-55.8, -16.2], s: 'r' },
   { t: 'O pai morreu antes de ele nascer, e a mãe, quando ele tinha uns dois anos. O menino foi criado pelo avô e, a partir dos sete anos, por um tio, em Cuiabá.', at: [-56.1, -15.6], s: 'r' },
   { np: 1, t: 'Já rapaz, foi estudar na escola militar do Rio de Janeiro, então a capital do país. Entrou por volta de 1883 (as fontes divergem) e saiu oficial do Exército, formado em matemática e ciências.', cam: [-50, -19.5, 2.6], at: [-43.2, -22.9], s: 'l' },
   { t: 'Em 1890, voltou a Mato Grosso para trabalhar numa comissão que construía linhas de telégrafo. Era o começo de 24 anos explorando o oeste do Brasil.', cam: [-56, -15.6, 9], at: [-56.1, -15.6], s: 'r' }
  ],
  cam: [-56, -15.9, 14],
  lines: [{ k: 'm', n: 'Para estudar no Rio, c. 1883', v: 'pe', b: 2, at: .5, p: [[-56.1, -15.6], [-52, -17.5], [-47.5, -20.5], [-43.2, -22.9]] }],
  marks: [{ p: [-55.8, -16.2], n: 'Mimoso', k: 'star', at: 'r' }, { p: [-56.1, -15.6], n: 'Cuiabá', k: 'city', at: 'l', b: 1 }, { p: [-43.2, -22.9], n: 'Rio de Janeiro', k: 'cap', at: 'r', b: 2 }]
 },
 {
  tt: [1903, 1907], y: '1903–1907', t: 'Um fio para a fronteira',
  beats: [
   { t: 'No começo do século XX, o telégrafo já ligava Cuiabá ao Rio de Janeiro. Por um fio, uma mensagem cruzava o país em minutos.', cam: [-55, -12, 2.1], at: [-56.1, -15.6], s: 'r' },
   { t: 'Mais a noroeste, porém, ficava uma floresta enorme, sem estradas, onde o governo quase não chegava. Ali estava o Acre, que a Bolívia tinha passado ao Brasil em 1903, e o rio Madeira, onde começaria a ferrovia Madeira-Mamoré.', cam: [-65, -9.5, 5], at: [-63.5, -8.6], s: 'r' },
   { np: 1, t: 'Em 1907, o governo criou a Comissão de Linhas Telegráficas Estratégicas de Mato Grosso ao Amazonas e pôs Rondon no comando. Estratégicas porque deviam ligar à capital uma fronteira distante.', cam: [-60, -12.2, 7], at: [-56.5, -13.5], s: 'r' },
   { t: 'A tarefa era levar o fio de Cuiabá até Santo Antônio do Madeira, um povoado a uns 7 km de onde hoje fica Porto Velho, e mapear o caminho: rios, serras e distâncias que nenhum mapa do governo trazia.', at: [-63.95, -8.8], s: 'r' },
   { box: 1, at: [-56.1, -15.6], s: 'r' }
  ],
  box: { t: 'Como funcionava o telégrafo', p: 'Num posto, o telegrafista apertava uma chave que ligava e desligava a corrente elétrica no fio. No outro posto, um aparelho marcava os pulsos, curtos e longos, que formavam letras no código Morse. Por isso a linha precisava de um fio contínuo, apoiado em postes, e de postos com gente para receber e repassar as mensagens.' },
  cam: [-55, -12, 2.1],
  hl: [{ id: 'AC', k: 'o', b: 1 }],
  lines: [{ k: 'm', n: 'O fio a estender (aprox.)', b: 3, at: .45, p: [[-56.1, -15.6], [-58.28, -13.03], [-60.135, -12.74], [-61.95, -10.885], [-63.04, -9.913], [-63.95, -8.8]] }],
  marks: [{ p: [-56.1, -15.6], n: 'Cuiabá', k: 'city', at: 'l' }, { p: [-43.2, -22.9], n: 'Rio de Janeiro', k: 'cap', at: 'r' }, { p: [-63.95, -8.8], n: 'Santo Antônio do Madeira', k: 'star', at: 'l', b: 3 }],
  nopin: 1
 },
 {
  tt: [1907, 1910], y: '1907–1910', t: 'Flechas no caminho',
  dec: { b: 2, t: 'Responder às flechas?', quem: 'Cândido Rondon, 22 de outubro de 1907',
   c: 'A sua expedição foi atacada com flechas nas terras dos nambiquaras. Os soldados têm armas de fogo e querem revidar. Há pouca comida, e a linha do telégrafo precisa passar por ali.',
   o: [{ t: 'Revidar com tiros', r: 'Era o que quase todos faziam na época. Fecharia de vez a chance de um contato pacífico.' },
    { t: 'Proibir o revide e recuar', r: 'Atrasaria a obra e pareceria fraqueza aos olhos de muita gente.' },
    { t: 'Continuar avançando, com os homens armados à frente', r: 'O telégrafo não atrasaria, mas o próximo encontro seria quase certamente uma luta.' }],
   a: 1, w: 'Rondon proibiu os tiros, e a expedição voltou. No ano seguinte ele retornou à região e deixou presentes pelo caminho. O contato pacífico veio aos poucos, e a linha passou. Para os nambiquaras, ela trouxe também doenças e invasores.', f: 'Todd Diacon, Stringing Together a Nation (2004)' },
  beats: [
   { t: 'No caminho para o noroeste, a comissão entrou nas terras dos nambiquaras, um povo indígena que vivia entre os rios Juruena e Guaporé e que tinha tido pouco contato com os brancos.', cam: [-58.3, -13.6, 20], at: [-58.3, -13.1], s: 'r' },
   { t: 'Em 22 de outubro de 1907, uma parte da expedição foi atacada com flechas. Os relatos não concordam se uma delas acertou Rondon ou se cravou perto dele. A flecha foi guardada no Museu Nacional, no Rio de Janeiro.', at: [-59.0, -12.9], s: 'r' },
   { np: 1, t: 'Rondon proibiu que os soldados revidassem. Ficou famosa uma frase atribuída a ele, que aparece com pequenas diferenças nas fontes:', at: [-59.6, -13.0], s: 'r' },
   { q: 1, at: [-59.6, -13.0], s: 'r' },
   { np: 1, t: 'Com o tempo, a comissão conseguiu contato pacífico com grupos nambiquaras. Em 1910, o governo criou o Serviço de Proteção aos Índios, o SPI, e escolheu Rondon como primeiro diretor.', at: [-60.9, -13.6], s: 'l' },
   { box: 1, at: [-59.6, -13.0], s: 'r' }
  ],
  q: { t: 'Morrer, se preciso for; matar, nunca.', a: 'Lema atribuído a Rondon; a redação varia nas fontes' },
  box: { t: 'O que foi o SPI', p: 'O Serviço de Proteção aos Índios devia proteger os povos indígenas e, ao mesmo tempo, aproximá-los da sociedade brasileira, uma ideia de integração hoje muito criticada. O SPI durou até 1967, quando foi fechado em meio a denúncias de violência e corrupção e substituído pela Funai.' },
  cam: [-58.3, -13.6, 20],
  zones: [{ c: [-59.6, -13.0], r: 1.3, n: 'Terras nambiquaras (aprox.)', k: 'o' }],
  lines: [{ k: 'm', n: 'Caminho da comissão, 1907 (aprox.)', b: 1, at: .3, p: [[-56.1, -15.6], [-56.44, -14.41], [-57.5, -13.6], [-58.28, -13.03], [-59.0, -12.9]] }],
  marks: [{ p: [-56.1, -15.6], n: 'Cuiabá', k: 'city', at: 'l' }, { p: [-59.0, -12.9], n: 'Ataque, 22 out. 1907 (lugar aprox.)', k: 'battle', at: 't', b: 1 }],
  nopin: 1
 },
 {
  tt: 1909, y: '1909', t: 'Natal no rio Madeira',
  beats: [
   { t: 'Em maio de 1909, Rondon começou a expedição mais longa da comissão, para achar por onde o fio poderia chegar ao rio Madeira.', cam: [-61.8, -10.5, 11], at: [-60.135, -12.74], s: 'l' },
   { t: 'No caminho, cruzaram um rio grande que os mapas não mostravam. Como não sabiam para onde ele corria, Rondon o chamou de rio da Dúvida.', at: [-60.9, -11.0], s: 'r' },
   { np: 1, t: 'Quando chegaram ao rio Ji-Paraná, a comida tinha acabado. Os homens fizeram canoas e desceram o rio até o Madeira, aonde chegaram no dia de Natal, 25 de dezembro de 1909.', at: [-62.3, -9.6], s: 'l' },
   { t: 'A doença que mais pesou sobre a comissão, nessa e em outras viagens, foi a malária, transmitida por mosquitos. Muitos homens adoeceram, e muitos morreram.', at: [-62.88, -8.05], s: 't' }
  ],
  cam: [-61.8, -10.5, 11],
  lines: [
   { k: 'm', n: 'Expedição de 1909 (aprox.)', b: 0, at: .5, arrow: false, p: [[-58.28, -13.03], [-59.2, -12.85], [-60.135, -12.74], [-60.75, -12.05], [-61.4, -11.4], [-61.95, -10.885]] },
   { k: 'w', n: 'Rio da Dúvida (aprox.)', b: 1, at: .35, arrow: false, p: [[-60.65, -12.05], [-60.85, -11.4], [-60.95, -10.6], [-60.9, -9.8], [-60.75, -9.0]] },
   { k: 'm', n: 'De canoa, até o Natal (aprox.)', v: 'canoa', b: 2, at: .5, p: [[-61.95, -10.885], [-62.1, -10.2], [-62.25, -9.6], [-62.55, -8.9], [-62.88, -8.05]] }
  ],
  marks: [{ p: [-62.88, -8.05], n: 'Foz do Ji-Paraná no Madeira', k: 'star', at: 'r', b: 2 }],
  nopin: 1
 },
 {
  tt: [1910, 1914], y: '1910–1914', t: 'Postes, fio e estações',
  beats: [
   { t: 'Atrás dos exploradores vinham as turmas de construção. Abriam uma [[picada|caminho estreito aberto a facão no meio da mata]], fincavam postes e esticavam o fio entre eles, trecho por trecho.', cam: [-60.2, -12.2, 6.5], at: [-58.28, -13.03], s: 'b' },
   { t: 'De tempos em tempos, a comissão erguia uma estação, uma casa onde morava um telegrafista. A de Vilhena foi aberta em 12 de outubro de 1911.', at: [-60.135, -12.74], s: 'l', img: { i: 0, at: [-58.6, -14.6], s: 'r' } },
   { np: 1, t: 'Mais adiante surgiram as estações de Pimenta Bueno, Presidente Hermes, Presidente Pena, que hoje é Ji-Paraná, Jaru e Ariquemes. Afonso Pena e Hermes da Fonseca foram presidentes do Brasil.', cam: [-62.2, -10.6, 12], at: [-61.95, -10.885], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/rondon/estacao.jpg', fr: 'foto', tl: 'Estação de Vilhena, 1911', c: 'A estação telegráfica de Vilhena no ano em que foi aberta. Na frente da casa, de telhas e varanda de madeira, posam alguns homens e uma criança. À esquerda, ao fundo, aparecem postes.', a: 'Autor desconhecido, 1911 · domínio público, via Wikimedia Commons' }],
  cam: [-60.2, -12.2, 6.5],
  lines: [{ k: 't', n: 'Linha telegráfica (traçado aprox.)', at: .2, p: [[-56.1, -15.6], [-56.44, -14.41], [-57.5, -13.6], [-58.28, -13.03], [-58.75, -12.85], [-59.6, -12.75], [-60.135, -12.74], [-60.7, -12.2], [-61.19, -11.67], [-61.5, -11.3], [-61.95, -10.885], [-62.466, -10.439], [-63.04, -9.913], [-63.5, -9.3], [-63.95, -8.8]] }],
  marks: [{ p: [-56.1, -15.6], n: 'Cuiabá', k: 'city', at: 'l' }, { p: [-60.135, -12.74], n: 'Vilhena, 1911', k: 'star', at: 'r', b: 1 }, { p: [-61.19, -11.67], n: 'Pimenta Bueno', k: 'city', at: 'l', b: 2 }, { p: [-61.95, -10.885], n: 'Presidente Pena (Ji-Paraná)', k: 'city', at: 'l', b: 2 }, { p: [-62.466, -10.439], n: 'Jaru', k: 'city', at: 'l', b: 2 }, { p: [-63.04, -9.913], n: 'Ariquemes', k: 'city', at: 'l', b: 2 }]
 },
 {
  tt: 1914, y: '1913–1914', t: 'Um ex-presidente no rio da Dúvida',
  beats: [
   { t: 'No fim de 1913, Theodore Roosevelt, que tinha sido presidente dos Estados Unidos, chegou a Mato Grosso para uma expedição científica. Rondon foi encontrá-lo em Cáceres, no rio Paraguai.', cam: [-59.5, -12, 5.5], at: [-57.68, -16.07], s: 'r', img: { i: 0, at: [-53.5, -12.5], s: 'r' } },
   { t: 'Em 27 de fevereiro de 1914, começaram a descer o rio da Dúvida em sete canoas, para descobrir aonde ele levava.', cam: [-60.7, -9.8, 7.5], at: [-60.65, -12.05], s: 'l', img: { off: 1 } },
   { np: 1, t: 'Foram uns dois meses de corredeiras. Em muitas, as canoas tinham de ser arrastadas por terra. Um homem morreu afogado; outro foi morto por um companheiro, que fugiu para a mata.', at: [-60.95, -10.2], s: 'r', img: { i: 1, at: [-57.8, -9.5], s: 'r' } },
   { t: 'Roosevelt pegou uma infecção grave na perna e quase morreu. O rio, de uns 760 km, ganhou o nome de rio Roosevelt.', at: [-60.65, -7.6], s: 'l', img: { i: 2, at: [-64.4, -7.2], s: 'l' } },
   { mw: 1, hist: 1914, t: 'Na Europa, em 28 de julho de 1914, começou a Primeira Guerra Mundial. Um mês antes, o herdeiro do Império Austro-Húngaro tinha sido assassinado em Sarajevo. O mapa mostra a Europa em 1914.', cam: [15, 48, 4], at: [18.41, 43.86], s: 'r', mk: { p: [18.41, 43.86], n: 'Sarajevo, 1914' } }
  ],
  img: [
   { f: 'img/rondon/roosevelt.jpg', fr: 'foto', tl: 'Roosevelt e Rondon, 1914', c: 'Theodore Roosevelt, à esquerda, de chapéu na mão, e Rondon, de uniforme branco, num barco. A foto é de Kermit, filho de Roosevelt, que participou da expedição.', a: 'Kermit Roosevelt, 1913–1914 · publicada em _The American Museum Journal_ (1914) · domínio público, via Wikimedia Commons' },
   { f: 'img/rondon/canoas.jpg', fr: 'foto', tl: 'Canoas pela mata', c: 'Canoas puxadas sobre troncos por uma picada aberta na floresta, como a expedição fazia para contornar as corredeiras. Foto publicada no livro de Roosevelt sobre a viagem.', a: 'Expedição Roosevelt-Rondon, 1914 · Theodore Roosevelt, _Through the Brazilian Wilderness_ (1914) · domínio público, via Wikimedia Commons' },
   { f: 'img/rondon/marco.jpg', fr: 'foto', tl: 'Marco do rio Roosevelt', c: 'Membros da expedição ao lado de um marco de madeira com a placa “Rio Roosevelt”, o novo nome do rio da Dúvida.', a: 'Expedição Roosevelt-Rondon, 1914 · Theodore Roosevelt, _Through the Brazilian Wilderness_ (1914) · domínio público, via Wikimedia Commons' }
  ],
  cam: [-59.5, -12, 5.5],
  lines: [
   { k: 't', n: 'Linha telegráfica', arrow: false, at: .1, p: [[-56.1, -15.6], [-56.44, -14.41], [-57.5, -13.6], [-58.28, -13.03], [-58.75, -12.85], [-59.6, -12.75], [-60.135, -12.74], [-60.7, -12.2], [-61.19, -11.67], [-61.5, -11.3], [-61.95, -10.885], [-62.466, -10.439], [-63.04, -9.913], [-63.5, -9.3], [-63.95, -8.8]] },
   { k: 'm', n: 'De Cáceres ao rio, 1913–1914 (aprox.)', b: 0, at: .5, arrow: false, p: [[-57.68, -16.07], [-57.4, -14.6], [-57.6, -13.6], [-58.28, -13.03], [-59.6, -12.75], [-60.65, -12.05]] },
   { k: 'm', n: 'Descida do rio da Dúvida (aprox.)', v: 'canoa', b: 1, at: .4, p: [[-60.65, -12.05], [-60.85, -11.4], [-60.95, -10.6], [-60.9, -9.8], [-60.75, -9.0], [-60.6, -8.2], [-60.65, -7.6]] }
  ],
  marks: [{ p: [-57.68, -16.07], n: 'Cáceres', k: 'city', at: 'l', b: 0 }],
  nopin: 1
 },
 {
  tt: 1915, y: '1915', t: 'O fio chega ao Madeira',
  beats: [
   { t: 'Em 1º de janeiro de 1915, a linha foi inaugurada em Santo Antônio do Madeira. Agora, uma mensagem saída da beira do Madeira podia chegar pelo fio ao Rio de Janeiro.', cam: [-59.8, -12.2, 5], at: [-63.95, -8.8], s: 'l' },
   { t: 'No total, a comissão esticou mais de mil quilômetros de fio por uma região que, na época, se dividia entre Mato Grosso e o Amazonas: a atual Rondônia ainda não existia.', at: [-60.135, -12.74], s: 'r' },
   { np: 1, t: 'Pelo caminho, a comissão também mapeou rios e terras e recolheu plantas, animais e objetos dos povos indígenas, que foram parar em museus como o Museu Nacional.', cam: [-50, -17, 2.2], at: [-43.2, -22.9], s: 'l' }
  ],
  cam: [-59.8, -12.2, 5],
  hl: [{ id: 'RO', k: 'o', b: 1 }],
  lines: [{ k: 't', n: 'Linha telegráfica, 1915 (traçado aprox.)', arrow: false, at: .3, p: [[-56.1, -15.6], [-56.44, -14.41], [-57.5, -13.6], [-58.28, -13.03], [-58.75, -12.85], [-59.6, -12.75], [-60.135, -12.74], [-60.7, -12.2], [-61.19, -11.67], [-61.5, -11.3], [-61.95, -10.885], [-62.466, -10.439], [-63.04, -9.913], [-63.5, -9.3], [-63.95, -8.8]] }],
  marks: [{ p: [-63.95, -8.8], n: 'Santo Antônio, 1915', k: 'star', at: 'l' }, { p: [-56.1, -15.6], n: 'Cuiabá', k: 'city', at: 'l' }, { p: [-43.2, -22.9], n: 'Museu Nacional, Rio de Janeiro', k: 'cap', at: 'r', b: 2 }],
  nopin: 1
 },
 {
  kind: 'epi', y: 'depois', t: 'O fio caído e o nome que ficou',
  beats: [
   { t: 'Em 1938, o antropólogo francês Claude Lévi-Strauss viajou ao longo da linha. No livro _Tristes trópicos_, descreveu uma linha mal conservada, com o fio arriado até o chão em alguns trechos.', cam: [-62, -10.7, 10], at: [-60.135, -12.74], s: 'r' },
   { t: 'As estações, porém, viraram povoados. Em 1943, o governo criou ali o Território Federal do Guaporé, que em 1956 passou a se chamar Rondônia, em homenagem a Rondon, ainda vivo.', at: [-62.5, -11.2], s: 'l' },
   { t: 'Rondon morreu no Rio de Janeiro em 1958, aos 92 anos. Rondônia virou estado em 1981.', at: [-63.9, -8.76], s: 'r' },
   { np: 1, t: 'Então, por que o fio? Para ligar ao resto do país uma fronteira distante, onde o governo quase não chegava. O que mais durou foi o caminho: os mapas, as estações que viraram cidades e um nome no mapa.', at: [-61.95, -10.885], s: 'r' }
  ],
  quiz: [
   { q: 'Por que o governo quis um telégrafo de Cuiabá até o rio Madeira?', o: ['Para vender fios de telégrafo à Bolívia', 'Para ligar à capital uma fronteira distante, como o Acre e o Madeira, onde o governo quase não chegava', 'Para substituir a ferrovia Madeira-Mamoré'], a: 1, e: 'O nome da comissão dizia: linhas “estratégicas”. Elas deviam ligar ao Rio de Janeiro uma região de fronteira, perto do Acre, que o Brasil tinha acabado de receber da Bolívia.' },
   { q: 'Por que Rondon chamou um rio de “rio da Dúvida”?', o: ['Porque não se sabia para onde ele corria', 'Porque os soldados duvidavam de Rondon', 'Porque o rio mudava de lugar a cada ano'], a: 0, e: 'Em 1909, a expedição cruzou um rio grande que os mapas não mostravam. Em 1914, a descida com Roosevelt mostrou que ele corria para o norte, e o rio ganhou o nome de rio Roosevelt.' },
   { q: 'Por que várias cidades de Rondônia ficam ao longo de uma mesma linha?', o: ['Porque foram fundadas por bandeirantes no século XVII', 'Porque nasceram de portos no rio Guaporé', 'Porque surgiram em volta das estações do telégrafo'], a: 2, e: 'Vilhena e Ji-Paraná, por exemplo, começaram como estações da linha telegráfica. Hoje a rodovia BR-364 passa por elas.' }
  ],
  cam: [-62, -10.7, 10],
  hl: [{ id: 'RO', k: 'o', b: 1 }],
  lines: [{ k: 't', n: 'Antiga linha telegráfica (aprox.)', arrow: false, at: .2, p: [[-60.135, -12.74], [-60.7, -12.2], [-61.19, -11.67], [-61.5, -11.3], [-61.95, -10.885], [-62.466, -10.439], [-63.04, -9.913], [-63.5, -9.3], [-63.95, -8.8]] }],
  marks: [{ p: [-60.135, -12.74], n: 'Vilhena', k: 'city', at: 'l' }, { p: [-61.95, -10.885], n: 'Ji-Paraná', k: 'city', at: 'l', b: 1 }, { p: [-63.04, -9.913], n: 'Ariquemes', k: 'city', at: 'l', b: 1 }]
 }
 ]
},
{
 id: 'africa', cover: 'img/capas/africa.jpg', thumb: 'img/capas/africa-p.jpg', group: 'Impérios, guerras e revoluções', y0: 1884,
 som: ['misterio', 'calmo', 'tenso', 'misterio', 'triste', 'epico', 'epico', 'triste', 'tenso', 'calmo'],
 title: 'A partilha da África',
 period: '1884–1914',
 place: 'África',
 lead: 'Em trinta anos, potências europeias tomaram quase todo o continente africano e riscaram fronteiras que existem até hoje, sem consultar os africanos.',
 ask: 'Como a Europa passou a controlar quase toda a África em trinta anos, e por que as fronteiras daquela época continuam no mapa?',
 legend: { d: 'Fronteira em linha reta', m: 'Trajeto' },
 sources: 'Thomas Pakenham, _The Scramble for Africa_ (1991); Daniel R. Headrick, _The Tools of Empire_ (1981); Adam Hochschild, _O fantasma do rei Leopoldo_ (1998); Raymond Jonas, _The Battle of Adwa_ (2011); Ata Geral da Conferência de Berlim (1885); Resolução AHG/Res. 16(I) da Organização da Unidade Africana (Cairo, 1964).',
 steps: [
 {
  kind: 'intro', y: 'hoje', t: 'Linhas retas no mapa',
  beats: [
   { t: 'A África tem hoje 54 países. Entre o Egito e o Sudão, a fronteira segue por centenas de quilômetros uma linha reta: o paralelo de 22 graus norte.', cam: [28, 22, 5], at: [31, 22], s: 'b' },
   { t: 'Entre o Egito e a Líbia, outra reta, um meridiano. Retas assim não seguem rios nem montanhas, nem os lugares onde cada povo vive.', at: [25, 27], s: 'l' },
   { np: 1, t: 'Muitas dessas linhas foram traçadas por europeus entre 1884 e 1914, quando potências da Europa tomaram quase todo o continente e o repartiram entre si, sem consultar os africanos.', cam: [17, -5, 1.5], at: [20, 3], s: 'r' },
   { ask: 1 }
  ],
  cam: [28, 22, 5],
  hl: [{ id: 'EGY', k: 'o' }, { id: 'SDN', k: 'r' }, { id: 'LBY', k: 'r', b: 1 }],
  lines: [{ k: 'd', n: 'Paralelo 22° N', arrow: false, at: .2, p: par(22, 25, 36.9) }, { k: 'd', n: 'Meridiano 25° L', arrow: false, at: .6, b: 1, p: [[25, 31.5], [25, 22]] }]
 },
 {
  tt: 1880, y: '1880', t: 'A África em 1880', hist: 1880,
  beats: [
   { t: 'Em 1880, a maior parte da África ainda era governada por africanos, em reinos, impérios e sultanatos como o califado de Sokoto, o reino axânti e o reino de Buganda.', cam: [15, -5, 1.5], at: [5.24, 13.06], s: 'r' },
   { t: 'Os europeus ocupavam sobretudo trechos do litoral. A França governava a Argélia desde 1830. O Reino Unido tinha a Colônia do Cabo, no sul. Portugal mantinha cidades na costa de Angola e de Moçambique.', at: [-12, -12], s: 'l' },
   { np: 1, t: 'O interior era mal conhecido pelos europeus, e muitos dos que tentavam entrar morriam de doenças como a malária. Em trinta anos, esse mapa mudaria quase por inteiro.', at: [22, -3], s: 'r' }
  ],
  cam: [15, -5, 1.5],
  marks: [{ p: [5.24, 13.06], n: 'Sokoto', k: 'city', at: 'r' }, { p: [-1.62, 6.69], n: 'Kumasi (axântis)', k: 'city', at: 'l' }, { p: [32.58, 0.35], n: 'Buganda', k: 'city', at: 'r' },
   { p: [3.06, 36.75], n: 'Argel', k: 'city', at: 'r', b: 1 }, { p: [18.42, -33.92], n: 'Cidade do Cabo', k: 'city', at: 'r', b: 1 }, { p: [13.23, -8.84], n: 'Luanda', k: 'city', at: 'l', b: 1 }, { p: [40.73, -15.03], n: 'Ilha de Moçambique', k: 'city', at: 'r', b: 1 }]
 },
 {
  tt: [1867, 1884], y: '1867–1884', t: 'Por que a corrida começou',
  beats: [
   { t: 'Algumas mudanças facilitaram a entrada no interior. O [[quinino|remédio tirado da casca de uma árvore sul-americana, a quina]] passou a ser usado para prevenir a malária, e barcos a vapor e armas de fogo novas davam vantagem aos europeus.', cam: [17, -5, 1.5], at: [22, -3], s: 'r' },
   { t: 'A Europa, cheia de fábricas, queria matérias-primas, como borracha e óleo de palma, e novos mercados. Em 1867, foram achados diamantes perto de Kimberley, no sul.', cam: [24, -20, 3.2], at: [24.77, -28.74], s: 'r' },
   { np: 1, t: 'As potências também disputavam entre si. Em 1869 foi aberto o canal de Suez, que encurtou a viagem da Europa para a Índia. Em 1882, o Reino Unido ocupou o Egito.', cam: [17, -5, 1.5], at: [32.35, 30.6], s: 'r' },
   { t: 'E o rei Leopoldo II, da Bélgica, contratou o explorador Henry Morton Stanley para fazer acordos com chefes locais ao longo do rio Congo.', at: [20, -1], s: 'r' }
  ],
  cam: [17, -5, 1.5],
  hl: [{ id: 'EGY', k: 'r', b: 2 }],
  zones: [{ c: [21, -2], r: 7, n: 'Bacia do rio Congo (aprox.)', k: 'o', b: 3 }],
  marks: [{ p: [24.77, -28.74], n: 'Kimberley, 1867', k: 'star', at: 'r', b: 1 }, { p: [32.35, 30.6], n: 'Canal de Suez, 1869', k: 'star', at: 'r', b: 2 }]
 },
 {
  tt: [1884, 1885], y: '1884–1885', t: 'Uma mesa em Berlim',
  beats: [
   { t: 'Em 15 de novembro de 1884, representantes de 14 países, quase todos europeus, mais os Estados Unidos e o Império Otomano, se reuniram em Berlim, numa conferência organizada pelo chanceler alemão Otto von Bismarck.', cam: [13.4, 50, 5], at: [13.4, 52.52], s: 'r', img: { i: 0, at: [4, 47], s: 'l' } },
   { t: 'Nenhum africano foi convidado.', at: [13.4, 52.52], s: 'r' },
   { np: 1, t: 'Ao contrário do que muitos pensam, ali não se desenhou o mapa da África. Os países combinaram regras: quem tomasse um trecho da costa devia avisar os outros e manter ali uma autoridade de fato.', cam: [17, -5, 1.5], at: [8, 4], s: 'l', img: { off: 1 } },
   { t: 'Também declararam os rios Congo e Níger livres para o comércio e reconheceram o Estado Livre do Congo, de Leopoldo II. A conferência terminou em 26 de fevereiro de 1885.', at: [21, -2], s: 'r' }
  ],
  img: [{ f: 'img/africa/berlim.jpg', fr: 'quadro', tl: 'A Conferência de Berlim, 1884', c: 'Os delegados em volta da mesa, diante de um grande mapa da África pendurado na parede. No centro, de uniforme, o chanceler Otto von Bismarck. A gravura saiu numa revista alemã no ano da conferência.', a: 'Adalbert von Rößler, 1884 · domínio público, via Wikimedia Commons' }],
  cam: [13.4, 50, 5],
  hl: [{ id: 'COD', k: 'o', b: 3 }],
  lines: [{ k: 'w', n: 'Rio Congo', arrow: false, at: .5, b: 3, p: [[12.4, -6.0], [13.5, -5.8], [15.3, -4.3], [16.4, -2.2], [17.8, 0.5], [19.5, 1.8], [21.8, 1.6], [23.6, 0.9], [25.2, 0.5], [25.5, -1.2]] }, { k: 'w', n: 'Rio Níger', arrow: false, at: .3, b: 3, p: [[-10.5, 10.6], [-7.9, 12.6], [-4.2, 14.5], [-3, 16.8], [-0.04, 16.27], [1.5, 14.5], [3.5, 11.9], [5.6, 9.6], [6.7, 7.8], [6.4, 5.4]] }],
  marks: [{ p: [13.4, 52.52], n: 'Berlim', k: 'cap', at: 'r' }]
 },
 {
  tt: [1885, 1908], y: '1885–1908', t: 'O Congo de um rei',
  beats: [
   { t: 'O Estado Livre do Congo não era uma colônia da Bélgica: era propriedade pessoal de Leopoldo II, um território mais de 70 vezes maior que a própria Bélgica.', cam: [18, 0, 3.4], at: [23, -3], s: 'r', img: { i: 0, at: [8, -6], s: 'l' } },
   { t: 'Nos anos 1890, a borracha virou um grande negócio, por causa dos pneus de bicicleta e, depois, de automóvel. Aldeias inteiras eram obrigadas a entregar cotas de borracha.', at: [20, 1], s: 'r', img: { off: 1 } },
   { np: 1, t: 'Quem não cumpria era punido com violência: reféns, açoites, mortes e mãos cortadas. Quantas pessoas morreram é muito debatido, e as estimativas variam muito.', at: [24, -5], s: 'r' },
   { t: 'Denúncias de missionários e do diplomata britânico Roger Casement, em 1904, provocaram uma campanha internacional. Em 1908, a Bélgica tirou o Congo de Leopoldo e o transformou numa colônia, o Congo Belga.', at: [-12, 36], s: 'l', cam: [12, 30, 2.2] }
  ],
  img: [{ f: 'img/africa/leopoldo.jpg', fr: 'foto', tl: 'Leopoldo II, c. 1881–1891', c: 'Leopoldo II, rei da Bélgica de 1865 a 1909. Ele nunca esteve no Congo.', a: 'London Stereoscopic and Photographic Company, c. 1881–1891 · domínio público, via Wikimedia Commons' }],
  cam: [18, 0, 3.4],
  hl: [{ id: 'COD', k: 'o' }, { id: 'BEL', k: 'r', b: 3 }], cmp: [{ id: 'BEL', to: [18.6, -0.8], n: 'Bélgica (para comparar)', out: 2 }],
  marks: [{ p: [4.35, 50.85], n: 'Bruxelas', k: 'cap', at: 'r', b: 3 }]
 },
 {
  tt: [1890, 1899], y: '1890–1899', t: 'Do Cabo ao Cairo',
  beats: [
   { t: 'No sul, o britânico Cecil Rhodes, que tinha enriquecido com diamantes, sonhava com uma faixa britânica de ponta a ponta da África, ligada por trem e telégrafo, da Cidade do Cabo ao Cairo.', cam: [22, -6, 1.5], at: [18.42, -33.92], s: 'r' },
   { t: 'Em 1892, a revista inglesa _Punch_ o desenhou como um gigante com um pé em cada ponta do continente.', at: [31.24, 30.04], s: 'r', img: { i: 0, at: [-2, 2], s: 'l' } },
   { np: 1, t: 'A companhia de Rhodes ocupou as terras ao norte do rio Limpopo, que em 1895 ganharam o nome de Rodésia. Hoje são o Zimbábue e a Zâmbia.', cam: [28, -16, 4.5], at: [30, -18], s: 'r', img: { off: 1 } },
   { t: 'Os planos britânicos cruzavam os da França, que queria uma faixa de oeste a leste. Em 1898, tropas dos dois países se encontraram em Fachoda, no atual Sudão do Sul. A França recuou, e as fronteiras foram acertadas num acordo em 1899.', cam: [24, 6, 2.6], at: [32.11, 9.88], s: 'r' }
  ],
  img: [{ f: 'img/africa/colosso.jpg', fr: 'figurinha', tl: 'O Colosso de Rhodes, 1892', c: 'Rhodes de pé sobre a África, um pé na Cidade do Cabo e outro no Cairo, segurando um fio de telégrafo. A charge saiu na revista _Punch_ em 10 de dezembro de 1892, depois que ele anunciou o plano de uma linha de telégrafo e de trem entre as duas cidades.', a: 'Edward Linley Sambourne, revista _Punch_, 1892 · domínio público, via Wikimedia Commons' }],
  cam: [22, -6, 1.5],
  hl: [{ id: 'ZWE', k: 'r', b: 2 }, { id: 'ZMB', k: 'r', b: 2 }, { id: 'SSD', k: 'o', b: 3 }],
  lines: [{ k: 'm', n: 'Do Cabo ao Cairo (plano)', at: .45, p: [[18.42, -33.92], [25, -25], [28.5, -16], [31, -8], [32.5, 0.3], [32.5, 9], [32.5, 15.6], [31.24, 30.04]] }, { k: 'm', n: 'De oeste a leste (plano francês)', at: .3, b: 3, p: [[-17, 14.7], [0, 13], [15, 12], [25, 10.5], [32.11, 9.88], [43.1, 11.6]] }],
  marks: [{ p: [18.42, -33.92], n: 'Cidade do Cabo', k: 'city', at: 'r' }, { p: [31.24, 30.04], n: 'Cairo', k: 'city', at: 'r', b: 1 }, { p: [32.11, 9.88], n: 'Fachoda, 1898', k: 'star', at: 'r', b: 3 }]
 },
 {
  tt: 1896, y: '1896', t: 'Adwa: a Etiópia resiste',
  beats: [
   { t: 'A Itália, que em 1890 tinha transformado a Eritreia, no mar Vermelho, em colônia, queria a Etiópia, um império antigo nas montanhas, governado pelo imperador Menelik II.', cam: [39, 11, 6], at: [38.74, 9.03], s: 'r' },
   { t: 'Em 1º de março de 1896, perto da cidade de Adwa, o exército etíope derrotou o italiano. Foi uma das maiores derrotas de um exército europeu na África.', at: [38.9, 14.16], s: 'r', img: { i: 0, at: [30, 10], s: 'l' } },
   { np: 1, t: 'No mesmo ano, a Itália reconheceu a independência da Etiópia. Com a Libéria, fundada por negros libertos vindos dos Estados Unidos, ela seria um dos dois únicos países africanos independentes em 1914.', cam: [14, 8, 2.4], at: [-9.4, 6.4], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/africa/adwa.jpg', fr: 'quadro', tl: 'A batalha de Adwa', c: 'Pintura etíope tradicional da batalha: à esquerda, o exército etíope; à direita, os italianos. No alto aparece São Jorge, e legendas em amárico identificam o imperador Menelik, a imperatriz Taytu e o general italiano Baratieri. Foi pintada muito depois, entre 1965 e 1975.', a: 'Autor desconhecido, c. 1965–1975 · Tropenmuseum, Amsterdã · CC BY-SA 3.0, via Wikimedia Commons' }],
  cam: [39, 11, 6],
  hl: [{ id: 'ETH', k: 'o' }, { id: 'ERI', k: 'r' }, { id: 'LBR', k: 'o', b: 2 }],
  marks: [{ p: [38.74, 9.03], n: 'Adis Abeba', k: 'cap', at: 'r' }, { p: [38.9, 14.16], n: 'Adwa, 1896', k: 'battle', at: 'r', b: 1 }, { p: [-10.8, 6.3], n: 'Monróvia', k: 'cap', at: 'r', b: 2 }]
 },
 {
  tt: [1904, 1908], y: '1904–1908', t: 'Revoltas esmagadas',
  beats: [
   { t: 'Em muitos lugares houve resistência armada. No Sudoeste Africano Alemão, a atual Namíbia, os hereros se revoltaram em 1904 contra a perda de suas terras e de seu gado.', cam: [24, -16, 3.6], at: [17.2, -20.5], s: 'r' },
   { t: 'O general alemão Lothar von Trotha ordenou que nenhum herero fosse poupado. Muitos morreram no deserto, sem água, e depois em campos de prisioneiros. Os namas também foram perseguidos. Em 2021, a Alemanha reconheceu o massacre como genocídio.', at: [24, -19], s: 'r' },
   { np: 1, t: 'Na África Oriental Alemã, a atual Tanzânia, a revolta Maji Maji, entre 1905 e 1907, reuniu vários povos contra o trabalho forçado nas plantações de algodão. Também foi esmagada.', at: [36, -8], s: 'r' }
  ],
  cam: [24, -16, 3.6],
  hl: [{ id: 'NAM', k: 'o' }, { id: 'TZA', k: 'o', b: 2 }],
  zones: [{ c: [20, -21.5], r: 1.6, n: 'Deserto de Omaheke', k: 'r', b: 1 }],
  marks: [{ p: [17.2, -20.5], n: 'Waterberg, 1904', k: 'battle', at: 'l' }]
 },
 {
  tt: 1914, y: '1914', t: 'O mapa de 1914', hist: 1914,
  beats: [
   { t: 'Em 1914, quase toda a África estava repartida entre sete países europeus: França, Reino Unido, Alemanha, Bélgica, Portugal, Itália e Espanha.', cam: [17, -5, 1.5], at: [14, 4], s: 'r' },
   { t: 'Só a Etiópia e a Libéria continuavam independentes.', at: [38.74, 9.03], s: 'r' },
   { np: 1, t: 'Naquele ano começou a Primeira Guerra Mundial, e as colônias alemãs na África foram invadidas pelos inimigos da Alemanha. Depois da guerra, foram repartidas entre os vencedores.', at: [35, -6], s: 'r' }
  ],
  cam: [17, -5, 1.5],
  marks: [{ p: [38.74, 9.03], n: 'Adis Abeba', k: 'cap', at: 'r', b: 1 }, { p: [-10.8, 6.3], n: 'Monróvia', k: 'cap', at: 'l', b: 1 }]
 },
 {
  kind: 'epi', y: 'depois', t: 'Países novos, linhas velhas',
  beats: [
   { t: 'As colônias se tornaram independentes sobretudo entre os anos 1950 e 1970. Só em 1960, 17 países africanos ficaram independentes.', cam: [17, -5, 1.5], at: [14, 4], s: 'r' },
   { t: 'Em 1964, no Cairo, a Organização da Unidade Africana decidiu que os países manteriam as fronteiras herdadas das colônias, para evitar guerras por território.', at: [31.24, 30.04], s: 'r' },
   { np: 1, t: 'Então, como a Europa tomou quase toda a África em trinta anos? Com vantagens técnicas, como o quinino e as armas novas, com a disputa entre potências, que corriam para não ficar sem nada, e com muita violência contra quem resistia. E as fronteiras ficaram porque os novos países decidiram mantê-las.', at: [22, -3], s: 'r' }
  ],
  quiz: [
   { q: 'O que a Conferência de Berlim decidiu?', o: ['Desenhou todas as fronteiras atuais da África', 'Combinou regras para as potências tomarem a costa e reconheceu o Estado Livre do Congo', 'Deu independência à Etiópia e à Libéria'], a: 1, e: 'A conferência, de 1884 a 1885, não traçou o mapa. Ela criou regras para a ocupação, liberou os rios Congo e Níger ao comércio e reconheceu o Congo de Leopoldo II. As fronteiras vieram depois, em acordos entre as potências.' },
   { q: 'Por que a Etiópia continuou independente?', o: ['Porque nenhum país europeu tentou invadi-la', 'Porque o exército de Menelik II derrotou a Itália em Adwa, em 1896', 'Porque era protegida por Portugal'], a: 1, e: 'Em Adwa, o exército etíope venceu o italiano, e a Itália reconheceu a independência da Etiópia no mesmo ano.' },
   { q: 'Por que tantas fronteiras africanas são linhas retas?', o: ['Porque seguem rios e montanhas', 'Porque foram combinadas por europeus em mapas e acordos entre eles', 'Porque os reinos africanos já tinham fronteiras retas'], a: 1, e: 'Muitas linhas, como o paralelo 22 entre Egito e Sudão, foram acertadas entre potências europeias. Depois da independência, os novos países decidiram mantê-las.' }
  ],
  cam: [17, -5, 1.5],
  lines: [{ k: 'd', n: 'Paralelo 22° N', arrow: false, at: .2, p: par(22, 25, 36.9) }, { k: 'd', n: 'Meridiano 25° L', arrow: false, at: .6, p: [[25, 31.5], [25, 22]] }],
  marks: [{ p: [31.24, 30.04], n: 'Cairo, 1964', k: 'star', at: 'r', b: 1 }]
 }
 ]
},
/* Napoleão na Rússia: a ida (r) e a volta (s) seguem as cidades do gráfico de Minard; a volta corre um pouco ao sul da ida, como no gráfico. */
{
 id: 'napoleao', cover: 'img/capas/napoleao.jpg', thumb: 'img/capas/napoleao-p.jpg', group: 'Impérios, guerras e revoluções', y0: 1812,
 som: ['misterio', 'calmo', 'guerra', 'tenso', 'epico', 'triste', 'tenso', 'tenso', 'triste', 'calmo'],
 title: 'Napoleão na Rússia',
 period: '1806–1815',
 place: 'Do rio Neman a Moscou',
 lead: 'Em 1812, o maior exército que a Europa já tinha reunido entrou na Rússia. Seis meses depois, voltaram poucos milhares. Um gráfico de 1869 conta essa tragédia numa única imagem.',
 ask: 'Como o maior exército que a Europa já tinha reunido encolheu de 422 mil para uns 10 mil homens em seis meses?',
 pin: { p: [37.62, 55.75], n: 'Moscou' },
 legend: { r: 'Ida (avanço)', s: 'Volta (retirada)', m: 'Trajeto' },
 lay: ['rios'],
 sources: 'Charles Joseph Minard, _Carte figurative des pertes successives en hommes de l’Armée française dans la campagne de Russie 1812–1813_ (1869); Adam Zamoyski, _1812: Napoleon’s Fatal March on Moscow_ (2004); Dominic Lieven, _Russia Against Napoleon_ (2009); Edward Tufte, _The Visual Display of Quantitative Information_ (1983); Christian Wilhelm von Faber du Faur, desenhos da campanha (1812), publicados em _Blätter aus meinem Portefeuille_ (1831–1843).',
 steps: [
 {
  kind: 'intro', y: 'hoje', t: 'Uma faixa que fica fina',
  beats: [
   { t: 'Em 1869, um engenheiro francês aposentado, Charles Minard, de 88 anos, desenhou um gráfico sobre uma guerra que tinha acontecido quando ele era jovem.', cam: [31, 55.2, 18], at: [30.5, 56.3], s: 't', img: { i: 0 } },
   { t: 'A faixa clara é um exército marchando da fronteira da Rússia até Moscou. A faixa escura é o mesmo exército voltando. A largura mostra quantos homens restavam.', at: [24.5, 55.6], s: 'tr' },
   { np: 1, t: 'Pelos números de Minard, eram 422 mil na partida. Voltaram uns 10 mil: menos de três em cada cem.', at: [37.62, 55.75], s: 'tl' },
   { t: 'O exército era de Napoleão Bonaparte, imperador da França. A ida e a volta duraram menos de seis meses, em 1812.', at: [23.9, 54.9], s: 'tr' },
   { ask: 1 }
  ],
  img: [{ f: 'img/napoleao/minard.jpg', fr: 'doc', tl: 'O gráfico de Minard, 1869', c: 'A faixa bege é o exército indo, da fronteira (à esquerda) até Moscou (à direita); a preta, o exército voltando. Cada milímetro de largura valia 10 mil homens. Embaixo, a temperatura da volta. O especialista em gráficos Edward Tufte escreveu que talvez seja o melhor gráfico estatístico já desenhado.', a: 'Charles Joseph Minard, _Carte figurative des pertes successives en hommes de l’Armée française dans la campagne de Russie 1812–1813_, publicada em 20 de novembro de 1869 · domínio público, via Wikimedia Commons' }],
  cam: [31, 55.2, 18],
  lines: [{ k: 'r', n: 'Ida, jun.–set. 1812', b: 1, at: .35, p: NADV }, { k: 's', n: 'Volta, out.–dez. 1812', b: 1, at: .62, p: NRET }],
  marks: [{ p: [23.9, 54.9], n: 'Kovno', k: 'city', at: 'l', b: 1 }]
 },
 {
  tt: [1806, 1810.99], y: '1806–1810', t: 'Um bloqueio contra uma ilha', nopin: 1,
  beats: [
   { t: 'No começo do século XIX, Napoleão, um general que tinha se coroado imperador da França em 1804, dominava quase toda a Europa.', cam: [12, 49, 2.9], at: [2.35, 48.86], s: 'l', img: { i: 0 } },
   { t: 'Só não conseguia vencer o Reino Unido, protegido pelo mar e pela marinha mais forte do mundo.', at: [-1.5, 53.5], s: 'l' },
   { np: 1, t: 'Então, em 1806, tentou vencê-lo pelo bolso: proibiu a Europa sob seu controle e seus aliados de comprar e vender com os britânicos. Foi o [[Bloqueio Continental|a proibição, decretada por Napoleão em 1806, de todo comércio da Europa com o Reino Unido]].', at: [10, 51], s: 'r', img: { off: 1 } },
   { t: 'Portugal, velho aliado dos britânicos, não obedeceu. Em 1807, tropas francesas invadiram o país, e a família real portuguesa fugiu de navio para o Brasil.', cam: [-22, 14, 1.25], at: [-9.14, 38.72], s: 'r', img: { i: 1, at: [-30, 0], s: 'r' } },
   { np: 1, t: 'A Rússia tinha aderido ao bloqueio em 1807. Mas os russos vendiam trigo e madeira aos britânicos e perdiam dinheiro sem eles. No fim de 1810, o [[czar|título do imperador da Rússia]] Alexandre I voltou a abrir os portos russos a navios de outros países.', cam: [16, 52, 2.6], at: [30.32, 59.94], s: 'r', img: { i: 2 } },
   { t: 'Para Napoleão, era uma traição. E ele decidiu obrigar a Rússia, pela força, a voltar ao bloqueio.', at: [24, 55], s: 'l' }
  ],
  img: [{ f: 'img/napoleao/napoleao.jpg', fr: 'quadro', tl: 'Napoleão, 1812', c: 'Napoleão Bonaparte, imperador da França, em seu gabinete de trabalho no palácio das Tulherias, em Paris. O relógio marca quatro e treze da madrugada: o pintor quis mostrá-lo como alguém que trabalha a noite toda. Pintado em 1812, o ano da campanha da Rússia.', a: 'Jacques-Louis David, _O imperador Napoleão em seu gabinete nas Tulherias_, 1812 · National Gallery of Art, Washington · domínio público, via Wikimedia Commons' },
   { f: 'img/napoleao/corte.jpg', fr: 'quadro', tl: 'A corte parte para o Brasil', c: 'O príncipe regente dom João e a família real portuguesa embarcam em Lisboa, no fim de novembro de 1807, enquanto as tropas francesas se aproximam. Chegaram ao Brasil no começo de 1808. Gravura publicada em Londres em 1812.', a: 'Henri L’Évêque (desenho) e Francesco Bartolozzi (gravura), _Departure of H.R.H. the Prince Regent of Portugal for the Brazils_, em _Campaigns of the British Army in Portugal_, Londres, 1812 · domínio público, via Wikimedia Commons' },
   { f: 'img/napoleao/alexandre.jpg', fr: 'quadro', tl: 'O czar Alexandre I', c: 'Alexandre I, imperador da Rússia de 1801 a 1825. Retrato pintado em 1826, um ano depois da morte dele.', a: 'George Dawe, _Retrato de Alexandre I_, 1826 · Palácio de Peterhof · domínio público, via Wikimedia Commons' }],
  cam: [12, 49, 2.9],
  hl: [{ id: 'FRA', k: 'r' }, { id: 'GBR', k: 's', b: 1 }, { id: 'PRT', k: 'o', b: 3 }, { id: 'RUS', k: 'o', b: 4 }],
  lines: [{ k: 'm', n: 'A corte para o Brasil, 1807–1808', v: 'nau', b: 3, at: .5, p: [[-9.3, 38.6], [-17, 30], [-26, 10], [-33, -6], [-38.5, -12.97], [-43.17, -22.9]] }],
  marks: [{ p: [2.35, 48.86], n: 'Paris', k: 'cap', at: 'r' }, { p: [-0.13, 51.5], n: 'Londres', k: 'cap', at: 'l', b: 1 }, { p: [-9.14, 38.72], n: 'Lisboa', k: 'cap', at: 'l', b: 3 },
   { p: [-43.17, -22.9], n: 'Rio de Janeiro', k: 'city', at: 'r', b: 3 }, { p: [30.32, 59.94], n: 'São Petersburgo', k: 'cap', at: 'r', b: 4 }]
 },
 {
  tt: 1812.48, y: '24 jun. 1812', t: 'Um exército de muitos povos',
  cnt: [{ n: 'Homens (contas de Minard)', max: 422000, v: [[0, 422000]] }],
  beats: [
   { t: '24 de junho de 1812. Perto da cidade de Kovno, na atual Lituânia, soldados começaram a cruzar o rio Neman, a fronteira da Rússia, por pontes montadas para a ocasião.', cam: [26.4, 55, 19], at: [23.9, 54.9], s: 'b', img: { i: 0, at: [23.9, 54.9], s: 'tl' } },
   { t: 'Era a [[Grande Armée|o “Grande Exército”, nome do exército de Napoleão]]. Os números variam: Minard contou 422 mil homens; outros historiadores falam em uns 450 mil só nessa primeira leva.', at: [25, 54.2], s: 'b' },
   { np: 1, t: 'Menos da metade era francesa. Havia poloneses, alemães, italianos, austríacos e soldados de muitos outros povos que o império dominava ou tinha como aliados. Muitos não tinham escolhido estar ali.', at: [23, 53.4], s: 'b' },
   { np: 1, t: 'O plano de Napoleão era vencer depressa: derrotar o exército russo numa grande batalha perto da fronteira e forçar o czar a assinar a paz.', at: [25.28, 54.69], s: 'r', img: { off: 1 } },
   { t: 'Só que um exército desse tamanho precisava de toneladas de comida por dia, e as carroças de mantimentos não acompanhavam a marcha. E os russos não quiseram lutar.', at: [26.5, 55.4], s: 'tr' }
  ],
  img: [{ f: 'img/napoleao/niemen.jpg', fr: 'figurinha', tl: 'Na margem do Neman, 25 jun. 1812', c: 'Soldados na margem do Neman, no dia seguinte ao começo da travessia. O autor, Christian Wilhelm von Faber du Faur, era oficial de artilharia do reino de Württemberg, aliado de Napoleão, e desenhou o que viu durante a campanha. Os desenhos viraram gravuras entre 1831 e 1843.', a: 'Christian Wilhelm von Faber du Faur, _Aux bords du Niémen, le 25 juin 1812_ (desenho de 1812, gravura de 1831–1843; reprodução de 1895) · domínio público, via Wikimedia Commons' }],
  cam: [26.4, 55, 19],
  lines: [{ k: 'r', n: 'Ida', v: 'tropa', b: 3, at: .6, p: NADV.slice(0, 2) }],
  marks: [{ p: [23.9, 54.9], n: 'Kovno', k: 'city', at: 'l' }, { p: [25.28, 54.69], n: 'Vilna', k: 'city', at: 'b', b: 3 }]
 },
 {
  tt: [1812.5, 1812.63], y: 'jul.–ago. 1812', t: 'Um inimigo que recua',
  cnt: [{ n: 'Homens (contas de Minard)', max: 422000, v: [[0, 422000], [4, 145000]] }],
  beats: [
   { t: 'Os russos recuaram para o leste, sem aceitar a grande batalha que Napoleão queria. A Grande Armée foi atrás deles.', cam: [28.8, 55, 30], at: [27.69, 55.14], s: 't' },
   { t: 'Pelo caminho, os russos queimavam plantações, armazéns e aldeias, para que os invasores não achassem o que comer. É a [[terra arrasada|tática de destruir tudo o que possa servir ao inimigo antes de recuar]].', at: [29.2, 54.6], s: 'b' },
   { np: 1, t: 'Era verão, com calor forte e poeira. Os soldados bebiam água suja, e a [[disenteria|infecção do intestino, com diarreia forte, causada por água e comida contaminadas]] e o [[tifo|doença transmitida por piolhos, comum em exércitos amontoados e sem banho]] se espalharam. Milhares de cavalos morreram por falta de pasto.', at: [26.5, 54.4], s: 'b' },
   { np: 1, t: 'Em agosto, os russos defenderam Smolensk por dois dias e depois deixaram a cidade em chamas.', at: [32.05, 54.78], s: 'b', img: { i: 0, at: [32.05, 54.78], s: 'tr' } },
   { t: 'Pelos números de Minard, a coluna principal, que tinha 422 mil homens na fronteira, chegou a Smolensk com 145 mil. Parte tinha sido deixada para guardar o caminho; mas milhares tinham morrido de doença, fome e calor, ou desertado, e a grande batalha ainda não tinha acontecido.', at: [29, 54.3], s: 'b' }
  ],
  img: [{ f: 'img/napoleao/smol.jpg', fr: 'figurinha', tl: 'Smolensk, 18 ago. 1812', c: 'Artilheiros de Napoleão diante de uma torre da muralha de Smolensk, em 18 de agosto de 1812, quando a cidade já tinha sido abandonada pelos russos. Desenho de Faber du Faur, que estava lá.', a: 'Christian Wilhelm von Faber du Faur, _Smolensk, 18 de agosto de 1812_ (desenho de 1812; gravura publicada até 1857) · domínio público, via Wikimedia Commons' }],
  cam: [28.8, 55, 30],
  zones: [{ c: [29.4, 55.0], r: 1.2, n: 'Aldeias e campos queimados', k: 's', b: 1 }],
  lines: [{ k: 'r', n: 'Ida', arrow: false, p: NADV.slice(0, 2) }, { k: 'r', n: 'Ida', v: 'tropa', at: .4, p: NADV.slice(1, 8) }],
  marks: [{ p: [25.28, 54.69], n: 'Vilna', k: 'city', at: 'b' }, { p: [30.2, 55.19], n: 'Vitebsk', k: 'city', at: 't' }, { p: [32.05, 54.78], n: 'Smolensk, 16–18 ago.', k: 'battle', at: 'r', b: 3 }]
 },
 {
  tt: 1812.69, y: '7 set. 1812', t: 'Borodino, o dia mais sangrento',
  cnt: [{ n: 'Homens (contas de Minard)', max: 422000, v: [[0, 145000], [3, 100000]] }],
  beats: [
   { t: 'Os russos tinham um novo comandante, o velho general Mikhail Kutuzov, de 66 anos. Perto da aldeia de Borodino, a pouco mais de 100 km de Moscou, ele enfim aceitou a batalha.', cam: [35.3, 55.3, 40], at: [35.82, 55.52], s: 'b', img: { i: 0 } },
   { np: 1, t: '7 de setembro de 1812. Cerca de 250 mil soldados lutaram durante um dia inteiro. Ao anoitecer, havia mais de 70 mil mortos e feridos, somando os dois lados: o dia mais sangrento das guerras de Napoleão.', at: [35.4, 55.1], s: 'b', img: { i: 1, at: [35.82, 55.52], s: 'tl' } },
   { np: 1, t: 'Os russos recuaram, mas o exército deles não foi destruído. Então Kutuzov decidiu algo que chocou a Rússia: abandonar Moscou sem lutar, para salvar o que restava das tropas.', at: [37.62, 55.75], s: 'b', img: { off: 1 } },
   { t: 'Napoleão ia entrar na maior cidade russa. Mas o que ele encontraria lá?', at: [36.7, 55.2], s: 'b' }
  ],
  img: [{ f: 'img/napoleao/kutuzov.jpg', fr: 'quadro', tl: 'O general Kutuzov', c: 'Mikhail Kutuzov, comandante do exército russo a partir de agosto de 1812. Retrato pintado em 1829, para a galeria de heróis da guerra no Palácio de Inverno, em São Petersburgo.', a: 'George Dawe, _Retrato de Mikhail Kutuzov_, 1829 · Museu Hermitage, São Petersburgo · domínio público, via Wikimedia Commons' },
   { f: 'img/napoleao/boro.jpg', fr: 'figurinha', tl: 'Borodino, 7 set. 1812', c: 'O campo de batalha diante da aldeia de Semenovskoie, em Borodino: soldados, canhões e mortos no meio da fumaça. Desenho de Faber du Faur, que lutou ali.', a: 'Christian Wilhelm von Faber du Faur, _Sur le champ de bataille de la Moskowa devant Séménowskoï, le 7 septembre 1812_ (desenho de 1812, gravura de 1831–1843; reprodução de 1895) · domínio público, via Wikimedia Commons' }],
  cam: [35.3, 55.3, 40],
  lines: [{ k: 'r', n: 'Ida', arrow: false, p: NADV.slice(1, 8) }, { k: 'r', n: 'Ida', v: 'tropa', at: .5, p: NADV.slice(7, 12) }],
  marks: [{ p: [32.05, 54.78], n: 'Smolensk', k: 'city', at: 'b' }, { p: [35.82, 55.52], n: 'Borodino, 7 set.', k: 'battle', at: 'l' }]
 },
 {
  tt: [1812.71, 1812.8], y: 'set.–out. 1812', t: 'Moscou vazia, Moscou em chamas',
  cnt: [{ n: 'Homens (contas de Minard)', max: 422000, v: [[0, 100000]] }],
  dec: { b: 2, t: 'Esperar, voltar ou avançar?', quem: 'Napoleão, setembro de 1812',
   c: 'Você tomou a maior cidade da Rússia, mas ela está vazia e boa parte queimou. O czar não responde às suas cartas. Você tem uns 100 mil homens, está muito longe de casa e o inverno chega em poucas semanas.',
   o: [{ t: 'Esperar em Moscou a resposta do czar', r: 'Se a paz viesse, a campanha teria valido a pena. Se não viesse, cada semana perdida deixava o inverno mais perto.' },
    { t: 'Voltar logo, antes do frio', r: 'Salvaria boa parte do exército, mas pareceria uma derrota, e isso podia animar os inimigos na Europa.' },
    { t: 'Marchar contra São Petersburgo, a capital', r: 'Napoleão falou nisso e chegou a mandar as tropas se prepararem. Os seus marechais o convenceram de que não havia tempo, estradas nem comida.' }],
   a: 0, w: 'Ele esperou cerca de cinco semanas. Nenhuma resposta veio. Quando o exército enfim saiu, em 19 de outubro, o frio estava a poucos dias de distância.', f: 'Philippe-Paul de Ségur, História de Napoleão e do Grande Exército em 1812 (testemunha)' },
  beats: [
   { t: '14 de setembro de 1812. A Grande Armée entrou numa Moscou quase vazia: a maior parte dos moradores tinha fugido.', cam: [37.4, 55.6, 60], at: [37.62, 55.75], s: 'b' },
   { t: 'Na mesma noite começaram incêndios que duraram quatro dias e destruíram boa parte da cidade, talvez três quartos dela. A explicação mais aceita é que o governador russo, Fiódor Rostopchin, mandou atear o fogo, mas isso ainda se discute.', at: [37.62, 55.75], s: 'l', img: { i: 0, at: [37.62, 55.75], s: 'tr' } },
   { np: 1, t: 'Napoleão esperou mais de um mês no Kremlin, o palácio fortificado dos czares. Mandou propostas de paz a Alexandre I, em São Petersburgo. Nenhuma teve resposta.', cam: [34, 57.9, 20], at: [30.32, 59.94], s: 'r', img: { off: 1 } },
   { np: 1, t: 'Sem paz e sem comida para passar o inverno tão longe de casa, em 19 de outubro ele mandou o exército voltar. Pelos números de Minard, tinham chegado a Moscou uns 100 mil homens.', cam: [37.4, 55.6, 60], at: [37.0, 55.3], s: 'b' }
  ],
  img: [{ f: 'img/napoleao/mosc.jpg', fr: 'quadro', tl: 'Moscou em chamas', c: 'Napoleão e suas tropas diante de Moscou em chamas, numa pintura popular do século XIX, feita em guache com pedaços de tecido colados nas chamas. Talvez fosse uma atração de feira. É uma imagem imaginada, feita décadas depois.', a: 'Autor desconhecido, _Napoleão diante de Moscou em chamas_, século XIX · Dorotheum, Viena · domínio público, via Wikimedia Commons' }],
  cam: [37.4, 55.6, 60],
  zones: [{ c: [37.62, 55.75], r: .14, n: 'Incêndio, 14–18 set.', town: 2, b: 1 }],
  lines: [{ k: 'r', n: 'Ida', arrow: false, p: NADV.slice(7, 12) }, { k: 'r', n: 'Ida', v: 'tropa', at: .5, p: NADV.slice(11) }, { k: 'm', n: 'Propostas de paz', b: 2, out: 3, at: .5, p: [[37.62, 55.75], [34.5, 57.5], [30.32, 59.94]] }],
  marks: [{ p: [35.82, 55.52], n: 'Borodino', k: 'battle', at: 'l' }, { p: [30.32, 59.94], n: 'São Petersburgo', k: 'cap', at: 'r', b: 2 }]
 },
 {
  tt: [1812.81, 1812.88], y: 'out.–nov. 1812', t: 'A volta pelo caminho destruído',
  cnt: [{ n: 'Homens (contas de Minard)', max: 422000, v: [[0, 96000], [1, 87000], [2, 55000], [3, 37000]] }],
  beats: [
   { t: 'Napoleão queria voltar pelo sul, por terras que a guerra ainda não tinha devastado. Mas, em 24 de outubro, os russos o barraram em Maloyaroslavets.', cam: [36.6, 55.3, 50], at: [36.47, 55.01], s: 'b' },
   { t: 'Com isso, o exército teve de voltar pela mesma estrada da ida, onde já não havia quase nada para comer.', cam: [34.2, 55, 34], at: [34.3, 55.05], s: 'b' },
   { np: 1, t: 'No começo de novembro caiu a primeira neve. Os cavalos morriam de fome e de frio, e sem eles era preciso abandonar canhões e carroças. Grupos de [[cossacos|cavaleiros das estepes do sul da Rússia, famosos pelos ataques rápidos]] atacavam quem ficava para trás.', at: [32.6, 54.4], s: 'b', img: { i: 0, at: [31.43, 54.56], s: 'tl' } },
   { t: 'Perto de Smolensk, em 14 de novembro, Minard anotou 21 graus abaixo de zero na escala da época, a [[Réaumur|escala de temperatura usada na França no começo do século XIX; para ter graus Celsius, multiplica-se por 1,25]]: uns 26 graus negativos em Celsius.', at: [32.05, 54.6], s: 'b' }
  ],
  img: [{ f: 'img/napoleao/krasn.jpg', fr: 'figurinha', tl: 'Acampamento em Krasnói, 16 nov. 1812', c: 'Soldados enrolados em capotes e cobertas, num acampamento na neve perto de Krasnói, a oeste de Smolensk. Desenho de Faber du Faur, que fazia a retirada.', a: 'Christian Wilhelm von Faber du Faur, _Bivouac de Krasnoï, le 16 novembre 1812_ (desenho de 1812, gravura de 1831–1843; reprodução de 1895) · domínio público, via Wikimedia Commons' }],
  cam: [36.6, 55.3, 50],
  lines: [{ k: 'r', n: 'Ida', arrow: false, p: NADV }, { k: 's', n: 'Volta', v: 'tropa', at: .5, p: NRET.slice(0, 3) }, { k: 's', n: 'Volta', v: 'tropa', b: 1, at: .45, p: NRET.slice(2, 10) }],
  marks: [{ p: [36.47, 55.01], n: 'Maloyaroslavets, 24 out.', k: 'battle', at: 'b' }, { p: [34.3, 55.21], n: 'Viazma', k: 'city', at: 't', b: 1 }, { p: [32.05, 54.78], n: 'Smolensk', k: 'city', at: 't', b: 1 }, { p: [31.43, 54.56], n: 'Krasnói', k: 'city', at: 'b', b: 2 }]
 },
 {
  tt: 1812.9, y: '26–29 nov. 1812', t: 'As pontes do Berezina',
  cnt: [{ n: 'Homens (contas de Minard)', max: 422000, v: [[0, 50000], [3, 28000]] }], nopin: 1,
  beats: [
   { t: 'No fim de novembro, a coluna chegou ao rio Berezina. Os russos tinham queimado a ponte da cidade de Borisov, e dois exércitos russos se aproximavam, um de cada lado.', cam: [28.6, 54.3, 50], at: [28.5, 54.23], s: 'b' },
   { t: 'Perto da aldeia de Studianka, uns 400 [[pontoneiros|soldados especializados em construir pontes]], muitos deles holandeses, entraram na água gelada para montar duas pontes de madeira. Muitos morreram depois, de frio e exaustão.', at: [28.36, 54.32], s: 'l' },
   { np: 1, t: 'De 26 a 29 de novembro, o que restava do exército atravessou sob ataque.', at: [28.1, 54.45], s: 'l', img: { i: 0, at: [28.36, 54.32], s: 'tr' } },
   { t: 'Na manhã do dia 29, as pontes foram incendiadas para que os russos não as usassem. Milhares de pessoas ficaram do outro lado, entre elas feridos, doentes e civis que seguiam o exército.', at: [28.6, 54.05], s: 'b' }
  ],
  img: [{ f: 'img/napoleao/bere.jpg', fr: 'figurinha', tl: 'A travessia do Berezina, 28 nov. 1812', c: 'Soldados, cavalos e carroças se espremem na margem do Berezina, entre feridos e mortos, para chegar às pontes. Desenho de Faber du Faur, que atravessou ali.', a: 'Christian Wilhelm von Faber du Faur, _A travessia do Berezina, 28 de novembro de 1812_ (desenho de 1812, gravura de 1831–1834) · domínio público, via Wikimedia Commons' }],
  cam: [28.6, 54.3, 50],
  lines: [{ k: 's', n: 'Volta', v: 'tropa', at: .3, p: NRET.slice(9, 13) }],
  marks: [{ p: [28.5, 54.23], n: 'Borisov', k: 'city', at: 'b' }, { p: [28.36, 54.32], n: 'Studianka: as pontes', k: 'battle', at: 'l', b: 1 }]
 },
 {
  tt: 1812.95, y: 'dez. 1812', t: 'O que voltou',
  cnt: [{ n: 'Homens (contas de Minard)', max: 422000, v: [[0, 28000], [1, 12000], [2, 10000]] }], nopin: 1,
  beats: [
   { t: 'Em 5 de dezembro, em Smorgon, Napoleão deixou o exército e partiu de trenó para Paris. Queria chegar antes da notícia da derrota e reunir um exército novo.', cam: [14, 52, 9], at: [26.4, 54.48], s: 'b' },
   { t: 'No dia seguinte, o frio chegou ao pior ponto da retirada: Minard anotou 30 graus abaixo de zero na escala Réaumur, quase 38 graus negativos em Celsius.', cam: [25.6, 54.6, 52], at: [26.85, 54.31], s: 'b' },
   { np: 1, t: 'Em meados de dezembro, os últimos soldados da coluna principal cruzaram de volta o Neman, em Kovno. Pelos números de Minard, eram uns 10 mil.', at: [23.9, 54.9], s: 'l' },
   { t: 'Outros milhares voltaram por outros caminhos, e muitos foram feitos prisioneiros. As estimativas variam, mas a Grande Armée perdeu bem mais de 300 mil homens na Rússia.', at: [24.5, 54.0], s: 'b' },
   { np: 1, t: 'Do lado russo, morreram pelo menos 150 mil soldados e um número que ninguém sabe de camponeses, cujas aldeias ficaram no caminho dos dois exércitos.', cam: [31, 55.2, 18], at: [33, 54.4], s: 'b' }
  ],
  cam: [25.6, 54.6, 52],
  lines: [{ k: 'r', n: 'Ida', arrow: false, b: 4, p: NADV }, { k: 's', n: 'Volta', arrow: false, b: 4, p: NRET }, { k: 's', n: 'Volta', v: 'tropa', b: 1, at: .5, p: NRET.slice(12) }, { k: 'm', n: 'Napoleão volta a Paris', b: 0, out: 1, at: .5, p: [[26.4, 54.48], [21, 52.2], [13.4, 52.5], [8.7, 50.1], [2.35, 48.86]] }],
  marks: [{ p: [26.4, 54.48], n: 'Smorgon', k: 'city', at: 't' }, { p: [2.35, 48.86], n: 'Paris', k: 'cap', at: 'r', out: 1 }, { p: [26.85, 54.31], n: 'Molodechno', k: 'city', at: 'b', b: 1 }, { p: [23.9, 54.9], n: 'Kovno', k: 'city', at: 'l', b: 2 }]
 },
 {
  kind: 'epi', y: '1813–hoje', t: 'O frio chegou por último',
  beats: [
   { t: 'A derrota na Rússia animou os inimigos de Napoleão. A Prússia e a Áustria mudaram de lado, e em 1814 os exércitos aliados entraram em Paris. Napoleão perdeu o trono, voltou em 1815 e foi vencido de vez em Waterloo, na atual Bélgica.', cam: [12, 50, 2.9], at: [4.4, 50.68], s: 'l' },
   { t: 'Depois, os vencedores redesenharam o mapa da Europa. O mapa mostra agora as fronteiras de 1815.', hist: 1815, lado: 1, at: [16, 50], s: 'r' },
   { np: 1, t: 'E a família real portuguesa? Ficou no Brasil até 1821. Por treze anos, o Rio de Janeiro foi a sede da monarquia portuguesa.', hist: 0, cam: [-22, 14, 1.25], at: [-43.17, -22.9], s: 'r' },
   { ask: 1, cam: [31, 55.2, 18] },
   { np: 1, t: 'O inverno ajudou a destruir o exército, mas chegou no fim. A Grande Armée encolhia desde o verão: era grande demais para ser alimentada tão longe de casa, e a fome, as doenças e o calor mataram mais do que as balas.', at: [29, 56.2], s: 't' },
   { t: 'Os russos recuaram, destruíram o que havia pelo caminho e nunca aceitaram a paz. Quando a neve caiu, o que restava estava faminto, a pé e longe de tudo.', at: [34.5, 54.4], s: 'b' },
   { np: 1, t: 'Em francês, “c’est la Bérézina”, “é o Berezina”, ainda quer dizer “é um desastre completo”. E a faixa que afina no gráfico de Minard é usada até hoje para ensinar a contar histórias com números.', at: [28.36, 54.32], s: 'b' }
  ],
  quiz: [
   { q: 'Por que Napoleão invadiu a Rússia em 1812?', o: ['Porque a Rússia tinha invadido a França', 'Porque a Rússia voltou a comerciar com o Reino Unido e saiu do Bloqueio Continental', 'Porque queria o ouro de Moscou'], a: 1, e: 'Napoleão queria vencer o Reino Unido cortando o comércio dele com a Europa. Quando a Rússia reabriu os portos, ele resolveu obrigá-la pela força a voltar ao bloqueio.' },
   { q: 'Pelos números de Minard, quando a maior parte dos soldados se perdeu?', o: ['Já na ida, no verão, antes de chegar a Moscou', 'Só na volta, com a neve', 'Toda de uma vez, na batalha de Borodino'], a: 0, e: 'Dos 422 mil da partida, só uns 100 mil chegaram a Moscou. Fome, doenças, calor e deserções levaram a maioria antes de o inverno começar.' },
   { q: 'Por que o exército teve de voltar pela mesma estrada da ida?', o: ['Porque era o único caminho com pontes', 'Porque Napoleão queria passar de novo por Borodino', 'Porque os russos barraram o caminho do sul em Maloyaroslavets'], a: 2, e: 'Barrado em Maloyaroslavets, o exército voltou pela estrada que ele mesmo e os russos já tinham devastado na ida, onde não havia o que comer.' }
  ],
  cam: [12, 50, 2.9],
  lines: [{ k: 'r', n: 'Ida', arrow: false, b: 3, p: NADV }, { k: 's', n: 'Volta', arrow: false, b: 3, p: NRET }],
  marks: [{ p: [4.4, 50.68], n: 'Waterloo, 1815', k: 'battle', at: 'l' }, { p: [2.35, 48.86], n: 'Paris', k: 'cap', at: 'l' }, { p: [-43.17, -22.9], n: 'Rio de Janeiro', k: 'city', at: 'r', b: 2 }, { p: [28.36, 54.32], n: 'Berezina', k: 'battle', at: 'b', b: 3 }]
 }
 ]
},
/* A primeira volta ao mundo: rota pelas datas e lugares do diário de Antonio Pigafetta. */
{
 id: 'magalhaes', cover: 'img/capas/magalhaes.jpg', thumb: 'img/capas/magalhaes-p.jpg', group: 'Viagens e descobertas', y0: 1519,
 som: ['misterio', 'calmo', 'viagem', 'tenso', 'mar', 'triste', 'tenso', 'tenso', 'calmo', 'mar', 'calmo'],
 title: 'A primeira volta ao mundo',
 period: '1519–1522',
 place: 'Todos os oceanos',
 lead: 'Cinco navios saíram da Espanha atrás de um tempero que só nascia em umas poucas ilhas do outro lado do mundo. Três anos depois, um único navio voltou, com 18 homens, pelo lado oposto.',
 ask: 'Como uma viagem atrás de um tempero acabou dando a primeira volta ao mundo, e por que só 18 de uns 240 homens voltaram?',
 pin: { p: [-6.35, 36.78], n: 'Sanlúcar de Barrameda' },
 legend: { r: 'Viagem da frota', s: 'Volta da Victoria', m: 'Outros trajetos', d: 'Linha de Tordesilhas' },
 sources: 'Antonio Pigafetta, _Relazione del primo viaggio intorno al mondo_ (c. 1524–1525); carta de Juan Sebastián Elcano ao imperador Carlos V, 6 de setembro de 1522; Laurence Bergreen, _Over the Edge of the World_ (2003); Martín Fernández de Navarrete, _Colección de los viages y descubrimientos_ (1825–1837); Samuel Eliot Morison, _The European Discovery of America: The Southern Voyages_ (1974).',
 steps: [
 {
  kind: 'intro', y: 'hoje', t: 'Um navio, dezoito homens',
  beats: [
   { t: '6 de setembro de 1522. Um navio pequeno e estragado entrou no porto de Sanlúcar de Barrameda, no sul da Espanha. Chamava-se Victoria.', cam: [-6.35, 36.9, 30], at: [-6.35, 36.78], s: 'l', img: { i: 0 } },
   { t: 'Três anos antes, tinha partido dali com outros quatro navios e uns 240 homens. Voltava sozinho, com 18.', at: [-7.2, 36.3], s: 'b' },
   { np: 1, t: 'E voltava pelo lado oposto: tinha saído navegando para o oeste e chegava pelo leste. Era a primeira vez que alguém dava a volta inteira ao mundo.', cam: [-40, 0, 1], at: [-30, 5], s: 'r', img: { off: 1 } },
   { ask: 1 }
  ],
  img: [{ f: 'img/magalhaes/victoria.jpg', fr: 'doc', tl: 'A Victoria num mapa de 1590', c: 'A Victoria desenhada no oceano Pacífico de um mapa do cartógrafo flamengo Abraham Ortelius. Os versos em latim dizem, em resumo: “Fui a primeira a navegar em volta do mundo; meu nome é Victoria”.', a: 'Abraham Ortelius, detalhe do mapa _Maris Pacifici_, 1589–1590 · domínio público, via Wikimedia Commons' }],
  cam: [-6.35, 36.9, 30],
  lines: [{ k: 'r', n: 'A frota, 1519–1521', b: 2, arrow: false, p: MIDA }, { k: 's', n: 'A Victoria, 1521–1522', b: 2, arrow: false, p: MVOL }],
  marks: []
 },
 {
  tt: [1494, 1518.99], y: '1494–1518', t: 'Uma ilha de cravo', nopin: 1,
  beats: [
   { t: 'Na Europa daquele tempo, os temperos do Oriente valiam fortunas. O mais caro era o [[cravo|o botão seco da flor de uma árvore, usado para dar sabor e conservar alimentos e como remédio]], que só crescia em umas poucas ilhas do outro lado do mundo: as Molucas, na atual Indonésia.', cam: [127.4, 0.7, 4], at: [127.4, 0.7], s: 'l', img: { i: 0, at: [127.4, 0.7], s: 'r' } },
   { t: 'Em 1494, no Tratado de Tordesilhas, Portugal e Espanha tinham dividido entre si as terras a descobrir por uma linha que cortava o Atlântico.', cam: [-30, 10, 1], at: [-46.5, 0], s: 'r', img: { off: 1 } },
   { np: 1, t: 'Os portugueses chegaram ao Oriente pelo leste, contornando a África. Em 1512 já compravam cravo nas Molucas.', at: [8, -22], s: 'l' },
   { np: 1, t: 'Um deles era Fernão de Magalhães, um nobre português que tinha lutado na Índia e na Malásia. Brigado com o rei de Portugal, foi para a Espanha em 1517.', cam: [10, 25, 1.4], at: [-5.99, 37.39], s: 'l', img: { i: 1 } },
   { t: 'Lá, fez uma proposta ao rei Carlos I: chegar às Molucas navegando para o oeste. Do outro lado do mundo, ninguém sabia onde passava a linha de Tordesilhas, e Magalhães dizia que as ilhas ficavam na metade espanhola. Ninguém sabia, também, o tamanho do mar que havia no caminho.', at: [-3.7, 40.4], s: 'l' }
  ],
  img: [{ f: 'img/magalhaes/cravo.jpg', fr: 'quadro', tl: 'O cravo', c: 'Ramo do craveiro, a árvore do cravo, com botões e flores. O tempero é o botão colhido antes de abrir e posto para secar ao sol. Ilustração de uma revista inglesa de botânica de 1827.', a: 'Prancha 2749 da _Curtis’s Botanical Magazine_, Londres, 1827 · domínio público, via Wikimedia Commons (Biodiversity Heritage Library)' },
   { f: 'img/magalhaes/magalhaes.jpg', fr: 'quadro', tl: 'Fernão de Magalhães', c: 'Fernão de Magalhães com um globo e um compasso, numa gravura antiga. Não existe nenhum retrato dele feito em vida: todos foram imaginados depois.', a: 'Gravura, autor desconhecido · Library of Congress, Washington · domínio público, via Wikimedia Commons' }],
  cam: [127.4, 0.7, 4],
  hl: [{ id: 'IDN', k: 's' }, { id: 'PRT', k: 'r', b: 1 }, { id: 'ESP', k: 'o', b: 3 }],
  lines: [{ k: 'd', n: 'Linha de Tordesilhas, 1494', b: 1, p: [[-46.5, 75], [-46.5, -60]] }, { k: 'm', n: 'Os portugueses pelo leste', v: 'nau', b: 2, at: .5, p: [[-9.14, 38.72], [-18, 20], [-10, -5], [5, -28], [18.47, -35.2], [40, -25], [55, -5], [73.8, 15.5], [80, 4.5], [95, 6], [101.4, 2.2], [110, -5], [122, -5], [127.4, 0.7]] }],
  marks: [{ p: [127.4, 0.7], n: 'Molucas', k: 'star', at: 'r' }, { p: [-9.14, 38.72], n: 'Lisboa', k: 'cap', at: 'l', b: 2 }, { p: [-5.99, 37.39], n: 'Sevilha', k: 'city', at: 'b', b: 3 }]
 },
 {
  tt: [1519.6, 1519.99], y: 'ago.–dez. 1519', t: 'Cinco navios para o oeste',
  cnt: [{ n: 'Navios', max: 5, v: [[0, 5]] }, { n: 'Homens (cerca de)', max: 240, v: [[0, 240]] }],
  beats: [
   { t: 'Em 1519, Magalhães saiu de Sevilha com cinco navios: Trinidad, San Antonio, Concepción, Victoria e Santiago. Em 20 de setembro, deixaram o porto de Sanlúcar e entraram no mar.', cam: [-20, 15, 2.2], at: [-6.35, 36.78], s: 'r' },
   { t: 'Os homens eram uns 240 (as listas da época variam), de muitos lugares: espanhóis, portugueses, italianos, gregos, franceses, africanos e outros. Quase nenhum sabia direito para onde ia.', at: [-16.5, 28.3], s: 'r' },
   { np: 1, t: 'Um dos passageiros, o italiano Antonio Pigafetta, escrevia um diário. É dele quase tudo o que se sabe da viagem.', at: [-22, 12], s: 'r' },
   { np: 1, t: 'Em dezembro, a frota parou na baía onde hoje fica o Rio de Janeiro. Os indígenas tupis trocaram comida por anzóis, facas e espelhos. Depois, os navios seguiram para o sul, procurando uma passagem para o outro lado da América.', cam: [-43, -23, 14], at: [-43.17, -22.9], s: 'r' }
  ],
  cam: [-20, 15, 2.2],
  lines: [{ k: 'r', n: 'A frota', v: 'nau', at: .5, p: MIDA.slice(0, 6) }],
  marks: [{ p: [-16.5, 28.3], n: 'Canárias', k: 'city', at: 'l', b: 1 }, { p: [-43.17, -22.9], n: 'Baía de Guanabara, dez. 1519', k: 'city', at: 'r', b: 3 }]
 },
 {
  tt: [1520, 1520.65], y: 'jan.–ago. 1520', t: 'O inverno da Patagônia',
  cnt: [{ n: 'Navios', max: 5, v: [[0, 5], [3, 4]] }],
  beats: [
   { t: 'A frota entrou no rio da Prata achando que era a passagem. Era só a boca de um rio enorme.', cam: [-62, -42, 4.2], at: [-56.5, -35], s: 'r' },
   { t: 'Mais para o sul, o frio apertou. No fim de março de 1520, Magalhães mandou parar na baía de San Julián, na [[Patagônia|a região fria e ventosa do extremo sul da América do Sul]], para esperar o fim do inverno.', at: [-67.72, -49.3], s: 'r' },
   { np: 1, t: 'Na noite de 1º de abril, três capitães espanhóis se revoltaram contra o comandante português. Magalhães retomou os navios: um dos capitães morreu na luta, outro foi executado, e o terceiro foi abandonado ali, com um padre, quando a frota partiu.', at: [-66.5, -47.5], s: 'r' },
   { np: 1, t: 'O Santiago, mandado na frente para explorar, naufragou. E dois homens do povo [[tehuelche|indígenas caçadores da Patagônia, muito altos para os europeus; Pigafetta os chamou de gigantes]] foram presos à força para serem levados à Espanha. Nenhum dos dois chegou vivo.', at: [-68.8, -50.5], s: 'r' }
  ],
  cam: [-62, -42, 4.2],
  lines: [{ k: 'r', n: 'A frota', arrow: false, p: MIDA.slice(0, 6) }, { k: 'r', n: 'A frota', v: 'nau', at: .5, p: MIDA.slice(5, 9) }],
  marks: [{ p: [-56.5, -35], n: 'Rio da Prata', k: 'city', at: 'r' }, { p: [-67.72, -49.3], n: 'San Julián: o inverno e a revolta', k: 'battle', at: 'r', b: 1 }, { p: [-68.5, -50.1], n: 'Naufrágio do Santiago', k: 'battle', at: 'l', b: 3 }]
 },
 {
  tt: [1520.8, 1520.91], y: 'out.–nov. 1520', t: 'O estreito',
  cnt: [{ n: 'Navios', max: 5, v: [[0, 4], [2, 3]] }, { n: 'Dias no estreito', max: 38, v: [[0, 1], [1, 38]] }],
  dec: { b: 3, t: 'Seguir para um mar desconhecido?', quem: 'Fernão de Magalhães, novembro de 1520',
   c: 'Você achou a passagem que procurava. Mas um navio naufragou e outro, o que levava mais comida, desapareceu. Restam três. Ninguém sabe o tamanho do mar que vem depois. Você manda perguntar por escrito a opinião dos seus oficiais.',
   o: [{ t: 'Voltar à Espanha com a notícia da passagem', r: 'Era o que defendia Estêvão Gomes, piloto do navio que sumiu. Ele fez exatamente isso: voltou com o San Antonio.' },
    { t: 'Avançar só até janeiro, enquanto durar o verão', r: 'Foi o conselho escrito de Andrés de San Martín, o astrônomo da frota: seguir até meados de janeiro e, se preciso, dar meia-volta.' },
    { t: 'Seguir em frente, custe o que custar', r: 'Com pouca comida e sem mapa, era a opção de maior risco.' }],
   a: 2, w: 'Magalhães leu as respostas e mandou seguir. O mar era muito maior do que ele imaginava: a frota passou mais de três meses sem comida fresca.', f: 'Parecer de Andrés de San Martín, publicado por João de Barros (Décadas da Ásia)' },
  beats: [
   { t: '21 de outubro de 1520. Perto de um cabo que chamaram de Cabo das Virgens, a frota achou a entrada de um canal estreito entre montanhas.', cam: [-71.6, -53.3, 26], at: [-68.35, -52.33], s: 'b', img: { i: 0, at: [-68.35, -52.33], s: 'tr' } },
   { t: 'Durante 38 dias, os navios avançaram por um labirinto de canais e ilhas, uns 570 km, com ventos fortes e frio. À noite, viam fogueiras dos moradores nas margens: daí veio, mais tarde, o nome Terra do Fogo.', at: [-70.6, -53.9], s: 'b', img: { off: 1 } },
   { np: 1, t: 'Num desses dias, a tripulação do San Antonio, o navio com mais comida, prendeu o capitão e voltou escondida para a Espanha.', at: [-70.9, -53.15], s: 'r' },
   { np: 1, t: 'Em 28 de novembro, os três navios que restavam saíram do outro lado, num mar desconhecido. Como as águas estavam calmas, Magalhães o chamou de Pacífico.', at: [-75, -52.6], s: 'l', img: { i: 1 } }
  ],
  img: [{ f: 'img/magalhaes/estreito.jpg', fr: 'doc', tl: 'O primeiro mapa do estreito', c: 'O estreito no mapa desenhado por Pigafetta, com o sul para cima: o Atlântico (“Mare oceano”) à esquerda, o Pacífico à direita e o “Stretto patagonico” no alto. Cópia de uma edição de 1800 do diário.', a: 'Antonio Pigafetta, mapa do estreito, 1520, na edição de Carlo Amoretti do _Primo viaggio intorno al globo terracqueo_, Milão, 1800 · domínio público, via Wikimedia Commons (World Digital Library)' },
   { f: 'img/magalhaes/stradanus.jpg', fr: 'quadro', tl: 'Magalhães no estreito, uma alegoria', c: 'Gravura de uns 70 anos depois da viagem: Magalhães no navio, cercado de figuras da mitologia; na margem, um fogo e um indígena patagão. Não é uma cena real, é uma homenagem.', a: 'Jan van der Straet (Stradanus), _Ferdinandus Magalanes Lusitanus_, série _Americae Retectio_, c. 1592 · Biblioteca Nacional da Espanha · domínio público, via Wikimedia Commons' }],
  cam: [-71.6, -53.3, 26],
  lines: [{ k: 'r', n: 'A frota', v: 'nau', at: .5, p: MIDA.slice(8, 18) }, { k: 'm', n: 'O San Antonio volta à Espanha', v: 'nau', b: 2, at: .6, p: [[-70.9, -53.15], [-70.2, -52.7], [-69.5, -52.5], [-68.35, -52.33]] }],
  marks: [{ p: [-68.35, -52.33], n: 'Cabo das Virgens', k: 'city', at: 'r' }, { p: [-75, -52.6], n: 'Saída para o Pacífico', k: 'star', at: 'l', b: 3 }]
 },
 {
  tt: [1520.91, 1521.17], y: 'nov. 1520–mar. 1521', t: 'O mar que não acabava',
  cnt: [{ n: 'Navios', max: 5, v: [[0, 3]] }, { n: 'Dias sem terra habitada', max: 98, v: [[0, 1], [1, 98]] }],
  beats: [
   { t: 'Magalhães achava que as Molucas estavam perto. Mas o Pacífico é o maior oceano da Terra: cobre quase um terço do planeta.', cam: [-160, -5, 1.05], at: [-150, -10], s: 'r', img: { i: 0 } },
   { t: 'Foram 98 dias sem tocar terra habitada. Viram só duas ilhas pequenas e desertas, sem água nem comida.', at: [-138.8, -14.8], s: 'b', img: { off: 1 } },
   { np: 1, t: 'Pigafetta conta que comiam biscoito podre, cheio de bichos, o couro que protegia as cordas, amolecido no mar, e serragem. Os ratos eram vendidos a bordo.', at: [-170, 2], s: 'b' },
   { np: 1, t: 'Muitos tiveram [[escorbuto|doença causada pela falta de vitamina C, de frutas e verduras frescas: as gengivas incham, os dentes caem, e sem tratamento a pessoa morre]]. Pelas contas de Pigafetta, 19 homens morreram na travessia, e outros 25 ou 30 ficaram muito doentes.', at: [175, 9], s: 'b' }
  ],
  img: [{ f: 'img/magalhaes/ortelius.jpg', fr: 'doc', tl: 'O Pacífico num mapa de 1589', c: 'O primeiro mapa impresso só do oceano Pacífico, feito quase 70 anos depois da viagem. A Victoria aparece desenhada no meio do mar.', a: 'Abraham Ortelius, _Maris Pacifici_, Antuérpia, 1589 · domínio público, via Wikimedia Commons' }],
  cam: [-160, -5, 1.05],
  lines: [{ k: 'r', n: 'A frota', v: 'nau', at: .55, p: MIDA.slice(17, 25) }],
  marks: [{ p: [-138.8, -14.8], n: 'Ilha deserta, jan. 1521', k: 'city', at: 'b', b: 1 }, { p: [144.75, 13.45], n: 'Guam', k: 'city', at: 'l', b: 3 }]
 },
 {
  tt: [1521.17, 1521.25], y: 'mar. 1521', t: 'As ilhas dos Ladrões',
  beats: [
   { t: '6 de março de 1521. A frota chegou à ilha de Guam, no meio do Pacífico. Os moradores, o povo [[chamorro|os nativos das ilhas Marianas, navegadores em canoas muito rápidas]], vieram em canoas e levaram objetos dos navios, entre eles um bote.', cam: [134, 12, 6], at: [144.75, 13.45], s: 'l', img: { i: 0, at: [144.75, 13.45], s: 'r' } },
   { t: 'Não se sabe se para eles aquilo era roubo ou um jeito de trocar. Magalhães desembarcou com homens armados: segundo Pigafetta, queimaram de 40 a 50 casas e mataram sete pessoas. E deram ao lugar o nome de Ilhas dos Ladrões.', at: [145.2, 12.6], s: 'l', img: { off: 1 } },
   { np: 1, t: 'Dez dias depois, chegaram às ilhas que hoje formam as Filipinas. Ali, o escravo de Magalhães, Henrique, comprado anos antes na Malásia, conseguiu falar com os moradores em malaio.', cam: [128, 11, 9], at: [125.72, 10.73], s: 'l' },
   { t: 'Se Henrique tinha nascido naquela região, como alguns historiadores acham, foi ele o primeiro a voltar ao ponto de partida dando a volta ao mundo. Mas não há certeza sobre onde ele nasceu.', at: [125.07, 9.93], s: 'l' }
  ],
  img: [{ f: 'img/magalhaes/ladroes.jpg', fr: 'doc', tl: 'As ilhas dos Ladrões, por Pigafetta', c: 'Mapa das ilhas dos Ladrões (as atuais Marianas) no diário de Pigafetta, com uma das canoas dos chamorros, com vela e flutuador. Como nos outros mapas dele, o sul fica para cima.', a: 'Antonio Pigafetta, manuscrito da _Relazione del primo viaggio_, década de 1520 · domínio público, via Wikimedia Commons (Library of Congress, World Digital Library)' }],
  cam: [134, 12, 6],
  lines: [{ k: 'r', n: 'A frota', arrow: false, p: MIDA.slice(21, 25) }, { k: 'r', n: 'A frota', v: 'nau', b: 2, at: .5, p: MIDA.slice(24, 27) }],
  marks: [{ p: [144.75, 13.45], n: 'Guam', k: 'battle', at: 'r' }, { p: [125.72, 10.73], n: 'Homonhon', k: 'city', at: 'r', b: 2 }, { p: [125.07, 9.93], n: 'Limasawa', k: 'city', at: 'b', b: 3 }]
 },
 {
  tt: 1521.32, y: 'abr. 1521', t: 'Mactan',
  beats: [
   { t: 'Na ilha de Cebu, o rajá, o chefe local, Humabon, fez aliança com Magalhães. Ele e centenas de moradores foram batizados cristãos.', cam: [123.95, 10.2, 45], at: [123.9, 10.3], s: 'l' },
   { t: 'Magalhães quis que os outros chefes da região também obedecessem a Humabon e ao rei da Espanha. Lapulapu, chefe da ilha vizinha de Mactan, recusou.', at: [124.0, 10.3], s: 'r' },
   { np: 1, t: '27 de abril de 1521. Magalhães atacou Mactan com uns 50 homens. Os recifes impediram os navios de chegar perto, e os soldados tiveram de andar com água pela cintura até a praia.', at: [124.02, 10.27], s: 'r' },
   { t: 'Pigafetta, que estava lá e foi ferido, escreveu que os guerreiros de Lapulapu eram mais de 1.500. Magalhães foi morto na água, junto com alguns companheiros.', at: [124.05, 10.25], s: 'r' },
   { np: 1, t: 'Dias depois, num banquete em Cebu, os homens de Humabon mataram cerca de 27 europeus. Os motivos não estão claros. Hoje, Lapulapu é um herói nacional das Filipinas.', at: [123.9, 10.3], s: 'l' }
  ],
  cam: [123.95, 10.2, 45],
  lines: [{ k: 'r', n: 'A frota', v: 'nau', at: .6, p: MIDA.slice(26, 28) }, { k: 'm', n: 'O ataque', v: 'tropa', b: 2, at: .7, p: [[123.93, 10.31], [123.99, 10.29], [124.03, 10.27]] }],
  marks: [{ p: [123.9, 10.3], n: 'Cebu', k: 'city', at: 'l' }, { p: [124.03, 10.27], n: 'Mactan, 27 abr. 1521', k: 'battle', at: 'r', b: 1 }]
 },
 {
  tt: [1521.35, 1521.97], y: 'mai.–dez. 1521', t: 'O cravo de Tidore',
  cnt: [{ n: 'Navios', max: 5, v: [[0, 2], [3, 1]] }, { n: 'Homens (cerca de)', max: 240, v: [[0, 115], [3, 60]] }], nopin: 1,
  beats: [
   { t: 'Sobravam uns 115 homens, poucos para três navios. Queimaram o Concepción e seguiram com o Trinidad e a Victoria, perdidos por meses entre as ilhas, até a ilha de Bornéu.', cam: [121, 5, 6], at: [114.94, 4.89], s: 'l' },
   { np: 1, t: 'Enfim, em 8 de novembro de 1521, chegaram a Tidore, uma das ilhas Molucas. O sultão, que governava a ilha, recebeu bem os europeus. Encheram os porões de cravo.', at: [127.4, 0.68], s: 'r' },
   { np: 1, t: 'O Trinidad estava com água entrando no casco e ficou para o conserto. Mais tarde, tentou voltar pelo Pacífico, não conseguiu e foi capturado pelos portugueses.', at: [128.5, 2], s: 'r' },
   { np: 1, t: 'A Victoria partiria sozinha, com uns 60 homens, comandada por um espanhol do País Basco: Juan Sebastián Elcano, um dos revoltosos de San Julián, que Magalhães tinha perdoado.', at: [127.4, 0.68], s: 'l', img: { i: 0, at: [127.4, 0.68], s: 'r' } }
  ],
  img: [{ f: 'img/magalhaes/elcano.jpg', fr: 'quadro', tl: 'Juan Sebastián Elcano', c: 'Elcano numa gravura feita mais de 250 anos depois da viagem. Assim como de Magalhães, não há retrato dele feito em vida.', a: 'Luis Fernández Noseret (gravura), a partir de desenho de José López Enguídanos, 1791 · domínio público, via Wikimedia Commons' }],
  cam: [121, 5, 6],
  lines: [{ k: 'r', n: 'A frota', v: 'nau', at: .5, p: MIDA.slice(27) }],
  marks: [{ p: [124.2, 9.75], n: 'Concepción queimado', k: 'battle', at: 'r' }, { p: [114.94, 4.89], n: 'Bornéu', k: 'city', at: 'l' }, { p: [127.4, 0.68], n: 'Tidore', k: 'star', at: 'r', b: 1 }]
 },
 {
  tt: [1521.97, 1522.68], y: 'dez. 1521–set. 1522', t: 'A volta pelo caminho proibido',
  cnt: [{ n: 'Navios', max: 5, v: [[0, 1]] }, { n: 'Homens a bordo', max: 240, v: [[0, 60], [5, 18]] }],
  beats: [
   { t: 'Em 21 de dezembro de 1521, a Victoria deixou Tidore. Para voltar, Elcano escolheu o caminho dos portugueses: atravessar o oceano Índico e contornar a África.', cam: [60, -15, 1.25], at: [127.4, 0.68], s: 'l' },
   { t: 'Era um caminho perigoso para eles. Aqueles mares eram da metade portuguesa, e os portugueses prendiam os navios espanhóis. Por isso, a Victoria evitou todos os portos.', at: [80, -30], s: 'l' },
   { np: 1, t: 'Contornou o cabo da Boa Esperança em maio de 1522, com tempestades. A comida acabou, e o escorbuto voltou. Dezenas morreram.', at: [18.47, -34.36], s: 'r' },
   { np: 1, t: 'Em julho, desesperados, pararam nas ilhas de Cabo Verde, que eram portuguesas, dizendo que vinham da América. Descobertos, 13 homens foram presos em terra.', cam: [-15, 15, 2.4], at: [-23.5, 14.92], s: 'r' },
   { t: 'Ali, perceberam algo estranho: pelo diário de bordo era quarta-feira, mas em terra era quinta. Navegando sempre para o oeste, em volta do mundo, tinham “perdido” um dia.', at: [-23.5, 14.92], s: 'l' },
   { np: 1, t: 'Em 6 de setembro de 1522, a Victoria chegou a Sanlúcar, com 18 homens.', at: [-6.35, 36.78], s: 'r' }
  ],
  cam: [60, -15, 1.25],
  lines: [{ k: 's', n: 'A Victoria', v: 'nau', at: .4, p: MVOL.slice(0, 7) }, { k: 's', n: 'A Victoria', v: 'nau', b: 3, at: .5, p: MVOL.slice(6) }],
  marks: [{ p: [127.4, 0.68], n: 'Tidore', k: 'star', at: 'r' }, { p: [18.47, -34.36], n: 'Cabo da Boa Esperança', k: 'city', at: 'r', b: 2 }, { p: [-23.5, 14.92], n: 'Cabo Verde', k: 'battle', at: 'l', b: 3 }]
 },
 {
  kind: 'epi', y: '1522–hoje', t: 'O mundo era maior',
  beats: [
   { t: 'No dia da chegada, Elcano escreveu ao imperador Carlos V, o rei Carlos I: “chegamos apenas dezoito homens, com uma só das cinco naus”. Pelas contas da época, o cravo da Victoria pagou os gastos da viagem.', cam: [-6.35, 36.9, 30], at: [-6.35, 36.78], s: 'l', img: { i: 0 } },
   { t: 'Depois, os presos de Cabo Verde foram soltos, e alguns homens do Trinidad voltaram anos mais tarde. Mesmo assim, foram poucas dezenas de sobreviventes.', at: [-7.2, 36.3], s: 'b', img: { off: 1 } },
   { np: 1, t: 'Portugal e Espanha brigaram pelas Molucas até 1529. Pelo Tratado de Saragoça, a Espanha desistiu delas em troca de 350 mil ducados. Mas, a partir de 1565, conquistou as Filipinas, nome dado em honra do rei Filipe II.', cam: [120, 5, 3], at: [127.4, 0.68], s: 'r' },
   { ask: 1, cam: [-40, 0, 1] },
   { np: 1, t: 'A viagem queria só achar um caminho até o cravo. Ninguém imaginava que, no caminho, havia o maior oceano do planeta.', cam: [-150, -5, 1.05], at: [-150, -5], s: 'r' },
   { t: 'Foi essa distância que matou a maioria: fome e escorbuto nos meses sem terra, além das lutas, dos naufrágios e de um navio que fugiu. Mas os sobreviventes provaram, na prática, que todos os mares se ligam e que a Terra é bem maior do que se pensava.', cam: [-40, 0, 1], at: [-30, 10], s: 'r' }
  ],
  img: [{ f: 'img/magalhaes/carta.jpg', fr: 'doc', tl: 'A carta de Elcano', c: 'Começo da carta que Elcano escreveu ao imperador em Sanlúcar, em 6 de setembro de 1522. Em espanhol antigo, conta que voltaram dezoito homens com uma só das cinco naus.', a: 'Juan Sebastián Elcano, carta a Carlos V, 6 de setembro de 1522 · Archivo General de Indias, Sevilha · domínio público, via Wikimedia Commons' }],
  quiz: [
   { q: 'Por que a expedição foi para o oeste, e não pelo caminho da África?', o: ['Porque o caminho da África era mais longo', 'Porque o caminho da África ficava na metade portuguesa, e a Espanha queria chegar às Molucas pela sua metade', 'Porque Magalhães queria provar que a Terra era redonda'], a: 1, e: 'Pelo Tratado de Tordesilhas, o caminho pela África era dos portugueses. Magalhães propôs à Espanha chegar ao cravo pelo outro lado, e dizia que as Molucas ficavam na metade espanhola.' },
   { q: 'O que matou mais homens na travessia do Pacífico?', o: ['Fome e escorbuto, pela falta de comida fresca', 'Ataques de piratas', 'O frio'], a: 0, e: 'Foram 98 dias sem achar terra habitada. Sem frutas e verduras, os homens tiveram escorbuto, e a comida que havia estava podre.' },
   { q: 'Por que a Victoria evitou os portos no caminho de volta?', o: ['Porque não precisava de comida', 'Porque as cidades estavam em guerra entre si', 'Porque aqueles mares eram da metade portuguesa, e os portugueses prendiam os navios espanhóis'], a: 2, e: 'A volta pela África passava pela metade portuguesa do mundo. Quando, sem comida, a Victoria parou em Cabo Verde, 13 homens foram presos.' }
  ],
  cam: [-6.35, 36.9, 30],
  lines: [{ k: 'r', n: 'A frota', arrow: false, b: 3, p: MIDA }, { k: 's', n: 'A Victoria', arrow: false, b: 3, p: MVOL }],
  marks: [{ p: [127.4, 0.68], n: 'Molucas', k: 'star', at: 'r', b: 2 }]
 }
 ]
},
/* O Titanic: rota pela "rota do sul" de 1912 (do Fastnet até "a esquina", 42° N 47° O, e dali para Nova York); naufrágio na posição dos destroços. */
{
 id: 'titanic', cover: 'img/capas/titanic.jpg', thumb: 'img/capas/titanic-p.jpg', group: 'Desastres', y0: 1912,
 som: ['misterio', 'calmo', 'viagem', 'tenso', 'tenso', 'triste', 'triste', 'mar', 'calmo'],
 title: 'O Titanic',
 period: '10–15 abr. 1912',
 place: 'Atlântico Norte',
 lead: 'O maior navio do mundo saiu da Inglaterra para Nova York e afundou na quarta noite, depois de bater num iceberg. Morreram cerca de 1.500 pessoas, e o mar mudou de regras.',
 ask: 'Por que o maior navio do mundo, que muitos achavam quase impossível de afundar, afundou na primeira viagem, e por que morreu tanta gente?',
 pin: { p: [-49.95, 41.73], n: 'O naufrágio' },
 legend: { r: 'Viagem do Titanic', m: 'Rota planejada', s: 'Carpathia' },
 sources: 'Senado dos Estados Unidos, _“Titanic” Disaster: Hearings_ (1912); British Wreck Commissioner, _Report on the Loss of the “Titanic”_ (1912); Walter Lord, _A Night to Remember_ (1955); Robert Ballard, _The Discovery of the Titanic_ (1987); _Encyclopedia Titanica_.',
 steps: [
 {
  kind: 'intro', y: 'hoje', t: 'Um navio a 3.800 metros',
  beats: [
   { t: '1º de setembro de 1985. Uma equipe americana e francesa, chefiada por Robert Ballard e Jean-Louis Michel, filmou com uma câmera puxada por cabo o fundo do Atlântico Norte, a 3.800 metros de profundidade. Na tela apareceu uma caldeira de navio.', cam: [-49.95, 43.5, 7], at: [-49.95, 41.73], s: 'r' },
   { t: 'Era o Titanic, o maior navio do mundo em 1912. Tinha afundado na primeira viagem, 73 anos antes, a uns 600 km da ilha da Terra Nova, hoje parte do Canadá.', at: [-52.7, 47.56], s: 'r' },
   { np: 1, t: 'Das umas 2.220 pessoas a bordo, morreram cerca de 1.500. Sobreviveram uns 710.', at: [-49.95, 41.73], s: 'l', img: { i: 0 } },
   { ask: 1 }
  ],
  img: [{ f: 'img/titanic/naufragio.jpg', fr: 'quadro', tl: 'O naufrágio, imaginado em 1912', c: 'O Titanic afundando, desenhado pelo alemão Willy Stöwer para uma revista no mesmo ano do desastre. É uma cena imaginada: o artista não estava lá, e hoje se sabe que o navio se partiu em dois antes de sumir.', a: 'Willy Stöwer, _Der Untergang der Titanic_, revista _Die Gartenlaube_, 1912 · domínio público, via Wikimedia Commons' }],
  cam: [-49.95, 43.5, 7],
  marks: [{ p: [-52.7, 47.56], n: 'Terra Nova', k: 'city', at: 'r', b: 1 }]
 },
 {
  tt: [1909, 1912.2], y: '1909–1912', t: 'O maior navio do mundo', nopin: 1,
  beats: [
   { t: 'No começo do século XX, milhões de europeus atravessavam o Atlântico para tentar a vida nos Estados Unidos, e as empresas de navios disputavam esses passageiros, dos mais pobres aos milionários.', cam: [-35, 47, 2.2], at: [-35, 46], s: 'b' },
   { t: 'A companhia britânica White Star Line encomendou ao estaleiro Harland and Wolff, em Belfast, na Irlanda, então parte do Reino Unido, dois navios gigantes: o Olympic e o Titanic.', cam: [-4.5, 53, 13], at: [-5.93, 54.6], s: 'r', img: { i: 0, at: [-5.93, 54.6], s: 'l' } },
   { np: 1, t: 'O Titanic ficou pronto no começo de 1912. Tinha 269 metros de comprimento, quase três campos de futebol enfileirados, e era o maior navio do mundo.', at: [-6.5, 54.2], s: 'r' },
   { np: 1, t: 'O casco era dividido em 16 compartimentos, separados por paredes com portas que se fechavam por um botão na ponte de comando. Uma revista de engenharia chamou o navio de “praticamente inafundável”.', at: [-5.93, 54.6], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/titanic/dique.jpg', fr: 'foto', tl: 'O Titanic em Belfast, 1912', c: 'O Titanic no estaleiro Harland and Wolff, em Belfast, nos meses finais da construção. A foto é do fotógrafo oficial do estaleiro.', a: 'Robert John Welch, fevereiro–março de 1912 · domínio público, via Wikimedia Commons' }],
  cam: [-35, 47, 2.2],
  lines: [{ k: 'm', n: 'Europa–Nova York', b: 0, out: 1, at: .5, p: [[-8.3, 51.6], [-30, 47], [-50, 42.5], [-74, 40.6]] }],
  marks: [{ p: [-5.93, 54.6], n: 'Belfast', k: 'city', at: 'l', b: 1 }, { p: [-74, 40.7], n: 'Nova York', k: 'city', at: 'l', out: 1 }]
 },
 {
  tt: [1912.27, 1912.28], y: '10–11 abr. 1912', t: 'Três classes, um navio', nopin: 1,
  beats: [
   { t: '10 de abril de 1912, meio-dia. O Titanic partiu de Southampton, no sul da Inglaterra, rumo a Nova York.', cam: [-4.6, 51, 14], at: [-1.4, 50.9], s: 'r', img: { i: 0, at: [-1.4, 50.9], s: 'tr' } },
   { t: 'À noite, parou em Cherbourg, na França. Na manhã seguinte, em Queenstown, na Irlanda, hoje chamada Cobh. Depois, entrou no oceano.', at: [-8.29, 51.85], s: 'b', img: { off: 1 } },
   { np: 1, t: 'A bordo, havia umas 2.220 pessoas: cerca de 1.300 passageiros e 900 tripulantes. Os da primeira classe tinham salões, restaurantes e até piscina; muitos eram milionários.', at: [-4.5, 49.5], s: 'b' },
   { t: 'Na terceira classe, a mais barata, iam sobretudo emigrantes: irlandeses, ingleses, suecos, libaneses e gente de muitos outros lugares, que ia começar a vida na América.', at: [-8.29, 51.85], s: 'l' },
   { np: 1, t: 'O comandante era Edward Smith, de 62 anos, um dos capitães mais experientes da companhia.', at: [-6, 50.3], s: 'b', img: { i: 1 } }
  ],
  img: [{ f: 'img/titanic/partida.jpg', fr: 'foto', tl: 'A partida, 10 abr. 1912', c: 'O Titanic deixando Southampton, em 10 de abril de 1912, no começo da primeira e única viagem.', a: 'Francis Godolphin Osbourne Stuart, 10 de abril de 1912 · domínio público, via Wikimedia Commons' },
   { f: 'img/titanic/smith.jpg', fr: 'foto', tl: 'O comandante Edward Smith', c: 'Edward John Smith, comandante do Titanic. Morreu no naufrágio.', a: 'Autor desconhecido, 1912 · domínio público, via Wikimedia Commons' }],
  cam: [-4.6, 51, 14],
  lines: [{ k: 'r', n: 'Viagem do Titanic', v: 'vapor', at: .5, p: TIDA.slice(0, 10) }],
  marks: [{ p: [-1.4, 50.9], n: 'Southampton', k: 'city', at: 'r' }, { p: [-1.62, 49.65], n: 'Cherbourg', k: 'city', at: 'b', b: 1 }, { p: [-8.29, 51.85], n: 'Queenstown (Cobh)', k: 'city', at: 't', b: 1 }]
 },
 {
  tt: 1912.284, y: '14 abr. 1912', t: 'Avisos de gelo',
  beats: [
   { t: 'O navio tinha 20 botes salva-vidas, com lugar para 1.178 pessoas: metade de quem estava a bordo. Cumpria as regras britânicas, mas elas eram de 1894, feitas para navios bem menores.', cam: [-38, 48, 2.6], at: [-25, 47.3], s: 'b' },
   { t: 'Achava-se que os botes só levariam as pessoas, aos poucos, até um navio de socorro.', at: [-30, 46], s: 'b' },
   { np: 1, t: 'Na primavera de 1912, muitos icebergs soltos das geleiras da Groenlândia tinham descido com a corrente do Labrador até a rota dos navios.', at: [-55, 53], s: 'r' },
   { np: 1, t: 'Em 14 de abril, os operadores do rádio, Jack Phillips e Harold Bride, receberam vários avisos de gelo. Eles eram da empresa Marconi e passavam horas enviando mensagens dos passageiros. Pelo menos um aviso não chegou à ponte de comando.', cam: [-49.5, 42, 16], at: [-49.4, 41.9], s: 'r' },
   { t: 'Por volta das 23h, o operador do Californian, um navio parado no gelo ali perto, chamou o Titanic para avisar. Segundo ele, Phillips, ocupado, respondeu que se calasse.', at: [-50.12, 42.08], s: 'r' },
   { t: 'O Titanic seguia a uns 22 nós, cerca de 41 km/h, perto da velocidade máxima. Era comum, então, não diminuir à noite com o céu limpo.', at: [-49.4, 41.7], s: 'r' }
  ],
  cam: [-38, 48, 2.6],
  zones: [{ c: [-50.45, 41.95], r: .45, n: 'Campo de gelo', k: 'r', b: 3 }],
  lines: [{ k: 'r', n: 'Viagem do Titanic', v: 'vapor', at: .55, p: TIDA }, { k: 'w', n: 'Corrente do Labrador', b: 2, out: 3, at: .5, p: [[-62, 64], [-58, 57], [-53, 51], [-50.5, 44]] }],
  marks: [{ p: [-50.12, 42.08], n: 'Californian (parado)', k: 'city', at: 't', b: 4 }]
 },
 {
  tt: 1912.285, y: '14 abr., 23h40', t: 'Iceberg à frente',
  beats: [
   { t: 'Era uma noite sem lua, e o mar estava totalmente calmo. Sem ondas batendo na base dos icebergs, era mais difícil vê-los no escuro. Os vigias, no alto do mastro, não tinham binóculos.', cam: [-50, 41.8, 40], at: [-49.95, 41.73], s: 'r' },
   { t: 'Às 23h40, o vigia Frederick Fleet viu um iceberg bem à frente e avisou a ponte. O oficial William Murdoch mandou virar o navio. Ele virou, mas não o bastante.', at: [-49.95, 41.73], s: 'r', img: { i: 0, at: [-49.95, 41.73], s: 'l' } },
   { np: 1, t: 'O iceberg raspou o lado direito do casco por alguns segundos. Abriu rasgos e soltou chapas numa faixa de uns 90 metros.', at: [-49.95, 41.73], s: 'r', img: { off: 1 } },
   { np: 1, t: 'A água entrou em cinco ou seis compartimentos da frente. O navio aguentaria quatro. E, como as paredes entre eles não iam até o teto, a água transbordava de um para o seguinte, como numa forma de gelo inclinada.', at: [-49.95, 41.73], s: 'r', img: { i: 1 } },
   { t: 'O projetista do navio, Thomas Andrews, estava a bordo. Calculou que o Titanic afundaria em uma ou duas horas.', at: [-49.95, 41.73], s: 'l' }
  ],
  img: [{ f: 'img/titanic/iceberg.jpg', fr: 'foto', tl: 'O iceberg?', c: 'Iceberg fotografado na manhã de 15 de abril, perto do lugar do naufrágio, pelo chefe dos camareiros do navio Prinz Adalbert, que ainda não sabia do desastre. Ele viu uma mancha de tinta vermelha na base. Não há certeza de que seja o iceberg do Titanic.', a: 'Chefe dos camareiros do navio _Prinz Adalbert_, 15 de abril de 1912 · domínio público, via Wikimedia Commons' },
   { f: 'img/titanic/planta.jpg', fr: 'doc', tl: 'Os compartimentos', c: 'Corte lateral do Titanic, com as paredes que dividiam o casco (linhas vermelhas). As letras marcam os compartimentos, da proa (à direita) para a popa. O iceberg abriu os da frente.', a: 'Plano lateral publicado na revista _Engineering_, vol. 91, 1911, com legendas em inglês acrescentadas depois · domínio público, via Wikimedia Commons' }],
  cam: [-50, 41.8, 40],
  zones: [{ c: [-50.45, 41.95], r: .45, n: 'Campo de gelo', k: 'r' }],
  lines: [{ k: 'r', n: 'Viagem do Titanic', arrow: false, p: TIDA.slice(11) }],
  marks: [{ p: [-50.12, 42.08], n: 'Californian (parado)', k: 'city', at: 't' }]
 },
 {
  tt: 1912.2852, y: '15 abr., 0h–2h', t: 'Mulheres e crianças primeiro',
  beats: [
   { t: 'Pouco depois da meia-noite, o comandante Smith mandou preparar os botes e pedir socorro pelo rádio. Phillips e Bride enviaram os sinais de perigo da época, o CQD, e o novo SOS.', cam: [-49.9, 41.7, 22], at: [-49.95, 41.73], s: 'r' },
   { t: 'O navio que respondeu e veio foi o Carpathia, a 107 km. Levaria umas quatro horas para chegar.', at: [-49.2, 41.17], s: 'r' },
   { np: 1, t: 'O Californian estava mais perto, talvez a uns 30 km; a distância ainda se discute. Seu único operador de rádio tinha ido dormir. Os tripulantes viram foguetes no céu, mas o navio não foi ajudar.', at: [-50.12, 42.08], s: 'l' },
   { np: 1, t: 'O primeiro bote desceu à 0h45, com 28 pessoas em 65 lugares. Muitos passageiros não acreditavam que o navio fosse afundar e preferiam ficar no calor.', at: [-49.95, 41.73], s: 'r', img: { i: 0, at: [-49.95, 41.73], s: 'l' } },
   { t: 'Os oficiais seguiram a regra de “mulheres e crianças primeiro”. De um lado do navio, quase só elas subiam nos botes; do outro, homens também, quando sobrava lugar.', at: [-49.95, 41.73], s: 'r' }
  ],
  img: [{ f: 'img/titanic/bote.jpg', fr: 'foto', tl: 'Um bote do Titanic', c: 'O bote desmontável D, o último a sair do navio, chegando ao Carpathia na manhã de 15 de abril. Foto de um passageiro do Carpathia.', a: 'Louis M. Ogden, 15 de abril de 1912 · Arquivos Nacionais dos Estados Unidos · domínio público, via Wikimedia Commons' }],
  cam: [-49.9, 41.7, 22],
  zones: [{ c: [-50.45, 41.95], r: .45, n: 'Campo de gelo', k: 'r' }],
  lines: [{ k: 'r', n: 'Viagem do Titanic', arrow: false, p: TIDA.slice(11) }, { k: 'm', n: 'Pedido de socorro', b: 0, out: 1, at: .5, p: [[-49.95, 41.73], [-49.2, 41.17]] }],
  marks: [{ p: [-49.2, 41.17], n: 'Carpathia', k: 'city', at: 'r', b: 1 }, { p: [-50.12, 42.08], n: 'Californian (parado)', k: 'city', at: 't', b: 2 }]
 },
 {
  tt: 1912.2853, y: '15 abr., 2h20', t: 'Os que ficaram',
  beats: [
   { t: 'Os passageiros da terceira classe ficavam nos andares mais baixos, longe dos botes, num labirinto de corredores. Muitos chegaram tarde ao convés. Alguns sobreviventes contaram que portões foram fechados no caminho; até que ponto isso aconteceu ainda se discute.', cam: [-49.95, 41.73, 40], at: [-49.95, 41.73], s: 'r' },
   { t: 'Lá embaixo, maquinistas e foguistas mantiveram as caldeiras e as luzes funcionando até o fim. Nenhum dos oficiais das máquinas sobreviveu.', at: [-49.95, 41.73], s: 'l' },
   { np: 1, t: 'Às 2h20 de 15 de abril, o Titanic se partiu em dois e afundou. Mais de mil pessoas ficaram na água, a dois graus abaixo de zero. Quase todas morreram de frio em menos de meia hora.', at: [-49.95, 41.73], s: 'r' },
   { t: 'Só um bote voltou para buscar quem estava na água, e chegou tarde: tirou dela poucas pessoas vivas.', at: [-49.95, 41.73], s: 'l' },
   { np: 1, t: 'Sobreviveram 6 em cada 10 passageiros da primeira classe, 4 em cada 10 da segunda e só 1 em cada 4 da terceira. Da tripulação, menos de 1 em cada 4.', at: [-49.95, 41.73], s: 'r' }
  ],
  cam: [-49.95, 41.73, 40],
  zones: [{ c: [-50.45, 41.95], r: .45, n: 'Campo de gelo', k: 'r' }],
  lines: [{ k: 'r', n: 'Viagem do Titanic', arrow: false, p: TIDA.slice(11) }],
  marks: []
 },
 {
  tt: [1912.2855, 1912.3], y: '15–18 abr. 1912', t: 'O Carpathia',
  beats: [
   { t: 'O Carpathia, um navio de passageiros comandado por Arthur Rostron, correu a toda a velocidade durante a noite, desviando de icebergs.', cam: [-49.6, 41.5, 30], at: [-49.2, 41.17], s: 'r' },
   { t: 'No caminho, Rostron mandou preparar cobertores, bebidas quentes, camas e os três médicos de bordo para receber os náufragos.', at: [-49.5, 41.4], s: 'r' },
   { t: 'Chegou perto das 4h da manhã, quando o Titanic já tinha sumido. Até as 8h30, recolheu os botes, um por um: uns 710 sobreviventes.', at: [-49.95, 41.73], s: 'r', img: { i: 0, at: [-49.6, 41.4], s: 'r' } },
   { np: 1, t: 'Na noite de 18 de abril, o Carpathia chegou a Nova York. Uma multidão esperava no porto para saber quem estava vivo.', cam: [-62, 42, 4.2], at: [-74, 40.7], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/titanic/carpathia.jpg', fr: 'foto', tl: 'O Carpathia', c: 'O Carpathia, da companhia britânica Cunard. Fazia a viagem de Nova York para o mar Mediterrâneo quando ouviu o pedido de socorro.', a: 'Autor e data desconhecidos · Smithsonian, Museu Nacional de História Americana · domínio público, via Wikimedia Commons' }],
  cam: [-49.6, 41.5, 30],
  lines: [{ k: 's', n: 'Carpathia', v: 'vapor', at: .6, p: [[-49.2, 41.17], [-49.9, 41.7]] }, { k: 's', n: 'Carpathia', v: 'vapor', b: 3, at: .5, p: [[-49.95, 41.73], [-55, 41.4], [-62, 41], [-69, 40.4], [-74, 40.6]] }],
  marks: [{ p: [-74, 40.7], n: 'Nova York', k: 'city', at: 't', b: 3 }]
 },
 {
  kind: 'epi', y: '1912–hoje', t: 'Botes para todos',
  beats: [
   { t: 'Os Estados Unidos e o Reino Unido investigaram o desastre. Em 1914, vários países assinaram a primeira Convenção Internacional para a Salvaguarda da Vida Humana no Mar.', cam: [-35, 47, 2.2], at: [-30, 47], s: 'b' },
   { t: 'Dali em diante, os navios passaram a levar botes para todos a bordo e a manter o rádio ligado dia e noite. E foi criada a Patrulha Internacional do Gelo, que vigia os icebergs do Atlântico Norte até hoje.', at: [-50, 45], s: 'r' },
   { ask: 1, cam: [-49.95, 43.5, 7] },
   { np: 1, t: 'O Titanic afundou porque bateu num iceberg visto tarde demais, numa noite difícil, em alta velocidade, apesar dos avisos de gelo. E o casco não resistia a tantos compartimentos cheios.', at: [-49.95, 41.73], s: 'r' },
   { t: 'Morreu tanta gente porque havia botes para metade, muitos saíram meio vazios, o navio mais perto não ouviu o rádio e a água gelada matava em minutos. E morreram mais os que viajavam lá embaixo: a terceira classe e quem trabalhava nas máquinas.', at: [-49.95, 41.73], s: 'l' }
  ],
  quiz: [
   { q: 'Por que havia botes só para metade das pessoas?', o: ['Porque os botes ocupariam a piscina', 'Porque as regras eram antigas, feitas para navios menores, e se achava que os botes só levariam pessoas até outro navio', 'Porque os botes do Titanic eram os maiores do mundo'], a: 1, e: 'As regras britânicas eram de 1894. O Titanic tinha até mais botes do que elas pediam, mas só para 1.178 pessoas.' },
   { q: 'Por que o Californian, que estava perto, não ajudou?', o: ['Porque seu operador de rádio estava dormindo e o pedido de socorro não foi ouvido', 'Porque estava sem combustível', 'Porque estava proibido de navegar à noite'], a: 0, e: 'O rádio do Californian estava desligado. Os tripulantes viram foguetes, mas o navio não foi.' },
   { q: 'Por que morreram mais passageiros da terceira classe?', o: ['Porque eram menos numerosos', 'Porque não sabiam nadar', 'Porque ficavam nos andares mais baixos, longe dos botes, e muitos chegaram tarde ao convés'], a: 2, e: 'Os botes ficavam no alto do navio. Quem estava lá embaixo, num labirinto de corredores, chegou quando muitos botes já tinham saído.' }
  ],
  cam: [-35, 47, 2.2],
  lines: [{ k: 'r', n: 'Viagem do Titanic', arrow: false, p: TIDA }, { k: 'm', n: 'Rota planejada', arrow: false, p: [[-49.95, 41.73], [-60, 41], [-70, 40.4], [-74, 40.6]] }],
  marks: [{ p: [-74, 40.7], n: 'Nova York', k: 'city', at: 'l' }]
 }
 ]
},
/* Alexandre, o Grande: rota pelas cidades e batalhas citadas por Arriano (Anábase); a volta passa pelo Indo e pelo deserto da Gedrósia. */
{
 id: 'alexandre', cover: 'img/capas/alexandre.jpg', thumb: 'img/capas/alexandre-p.jpg', group: 'Antiguidade', y0: -334,
 som: ['misterio', 'antigo', 'epico', 'epico', 'guerra', 'epico', 'triste', 'tenso', 'triste', 'triste', 'calmo'],
 title: 'Alexandre, o Grande',
 period: '334–323 a.C.',
 place: 'Da Grécia à Índia',
 lead: 'Aos 21 anos, um rei da Macedônia atravessou para a Ásia com uns 37 mil soldados. Em onze anos, derrubou o maior império do mundo e chegou à Índia. Morreu aos 32, e o império se partiu.',
 ask: 'Como um rei de um reino pequeno do norte da Grécia conquistou o maior império do mundo em dez anos, e por que esse império se desfez logo depois da morte dele?',
 pin: { p: [44.42, 32.54], n: 'Babilônia' },
 legend: { r: 'Ida (334–326 a.C.)', s: 'Volta (326–323 a.C.)', m: 'Outros trajetos' },
 sources: 'Arriano, _Anábase de Alexandre_ (século II d.C.); Plutarco, _Vida de Alexandre_ (c. 100 d.C.); Quinto Cúrcio Rufo, _História de Alexandre_ (século I d.C.); Diodoro Sículo, _Biblioteca histórica_, livro 17; Robin Lane Fox, _Alexander the Great_ (1973); A. B. Bosworth, _Conquest and Empire_ (1988).',
 steps: [
 {
  kind: 'intro', y: 'hoje', t: 'Um rosto num mosaico',
  beats: [
   { t: 'Em 1831, escavando as ruínas de Pompeia, na Itália, arqueólogos acharam no chão de uma casa um mosaico enorme, feito de mais de um milhão de pedrinhas.', cam: [14.49, 40.75, 120], at: [14.49, 40.75], s: 'r' },
   { t: 'Ele mostra uma batalha. À esquerda, de cabeça descoberta, vem a cavalo um jovem rei: Alexandre, da Macedônia. Do outro lado, num carro de guerra, foge Dario III, o rei dos persas.', at: [14.49, 40.75], s: 'r', img: { i: 0 } },
   { np: 1, t: 'O mosaico foi feito por volta de 100 a.C., mais de 200 anos depois da batalha, talvez copiando uma pintura grega mais antiga.', at: [14.49, 40.75], s: 'r' },
   { np: 1, t: 'Em onze anos de guerra, Alexandre levou seu exército da Grécia até a Índia, numa marcha de mais de 20 mil quilômetros.', cam: [45, 33, 2.2], at: [50, 32], s: 'b', img: { off: 1 } },
   { ask: 1 }
  ],
  img: [{ f: 'img/alexandre/alexandre.jpg', fr: 'quadro', tl: 'Alexandre no mosaico', c: 'Detalhe do mosaico da Casa do Fauno, em Pompeia: Alexandre a cavalo, de armadura. O mosaico está hoje no Museu Arqueológico de Nápoles.', a: 'Mosaico de Alexandre, Casa do Fauno, Pompeia, c. 100 a.C. · Museu Arqueológico Nacional de Nápoles · domínio público, via Wikimedia Commons' }],
  cam: [14.49, 40.75, 120],
  lines: [{ k: 'r', n: 'Ida', b: 3, arrow: false, p: AIDA }, { k: 's', n: 'Volta', b: 3, arrow: false, p: AVOL }],
  marks: [{ p: [14.49, 40.75], n: 'Pompeia', k: 'city', at: 'l' }]
 },
 {
  tt: [-356, -335], y: '356–336 a.C.', t: 'O filho de Filipe', hist: -500,
  beats: [
   { t: 'No século IV antes de Cristo, a Grécia não era um país: era um monte de cidades independentes, como Atenas e Esparta, sempre em briga.', cam: [26, 39.5, 9], at: [23.73, 37.98], s: 'r' },
   { t: 'Ao norte ficava a Macedônia, um reino de pastores e cavaleiros. O rei Filipe II o transformou numa potência: criou a [[falange|formação de soldados de infantaria bem juntos, com lanças de uns 5 metros, a sarissa]] e, em 338 a.C., venceu as cidades gregas.', at: [22.52, 40.76], s: 'r' },
   { np: 1, t: 'O filho dele, Alexandre, nasceu em 356 a.C., na capital, Pela. Na adolescência, teve como professor o filósofo Aristóteles.', at: [22.52, 40.76], s: 'l', img: { i: 0 } },
   { np: 1, t: 'Do outro lado do mar Egeu estava o Império Persa, o maior do mundo, do Egito até a Índia. Fazia 150 anos, os persas tinham invadido a Grécia e queimado Atenas. Filipe preparava uma guerra contra eles.', cam: [45, 33, 2.2], at: [52.89, 29.93], s: 'b', img: { off: 1 } },
   { t: 'Em 336 a.C., Filipe foi assassinado numa festa. Alexandre virou rei aos 20 anos e herdou o plano do pai.', cam: [26, 39.5, 9], at: [22.52, 40.76], s: 'r' }
  ],
  img: [{ f: 'img/alexandre/busto.jpg', fr: 'foto', tl: 'Um retrato de Alexandre', c: 'Cabeça de mármore de Alexandre, uma cópia romana de um retrato grego. Os artistas o mostravam sempre jovem, sem barba e com a cabeleira jogada para trás.', a: 'Foto: Carole Raddato, 2013 · Ny Carlsberg Glyptotek, Copenhague · CC BY-SA 2.0, via Wikimedia Commons' }],
  cam: [26, 39.5, 9],
  zones: [{ c: [22.3, 40.6], r: 1.3, n: 'Macedônia', k: 's', ol: 0, b: 1 }],
  hh: [{ n: 'Império Aquemênida (Pérsia)', y: -500, k: 'o', lab: 'Império Persa', at: [60, 35.5], b: 3, out: 4 }],
  marks: [{ p: [23.73, 37.98], n: 'Atenas', k: 'city', at: 'r' }, { p: [22.43, 37.07], n: 'Esparta', k: 'city', at: 'l' }, { p: [22.52, 40.76], n: 'Pela', k: 'cap', at: 'l', b: 1 }, { p: [52.89, 29.93], n: 'Persépolis', k: 'cap', at: 'b', b: 3, out: 4 }]
 },
 {
  tt: [-334, -333], y: '334–333 a.C.', t: 'A travessia para a Ásia',
  beats: [
   { t: 'Na primavera de 334 a.C., Alexandre atravessou o estreito do Helesponto, hoje Dardanelos, com uns 37 mil soldados. Era a passagem da Europa para a Ásia.', cam: [29, 39.4, 10], at: [26.4, 40.15], s: 'r' },
   { t: 'Segundo os escritores antigos, ele parou nas ruínas de Troia, a cidade da Ilíada, o poema de Homero que levava consigo.', at: [26.24, 39.96], s: 'l' },
   { np: 1, t: 'Perto do rio Granico, venceu o primeiro exército persa. Depois, as cidades gregas da costa da atual Turquia, que os persas governavam, abriram as portas para ele.', at: [27.3, 40.2], s: 'b' },
   { np: 1, t: 'Em Górdio, conta-se que havia um nó tão complicado que quem o desatasse dominaria a Ásia. Alexandre o teria cortado com a espada. Os autores antigos contam a cena de jeitos diferentes, e ela pode ser só lenda.', at: [31.99, 39.65], s: 'r', img: { i: 0 } }
  ],
  img: [{ f: 'img/alexandre/gordio.jpg', fr: 'quadro', tl: 'O nó de Górdio, imaginado', c: 'Alexandre cortando o nó de Górdio, num desenho de 1898. É uma cena imaginada mais de 2.200 anos depois.', a: 'André Castaigne, _Alexander cutting the Gordian knot_, 1898–1899 · domínio público, via Wikimedia Commons' }],
  cam: [29, 39.4, 10],
  lines: [{ k: 'r', n: 'Ida', v: 'tropa', at: .5, p: AIDA.slice(0, 10) }],
  marks: [{ p: [26.24, 39.96], n: 'Troia', k: 'city', at: 'l', b: 1 }, { p: [27.3, 40.2], n: 'Granico, 334 a.C.', k: 'battle', at: 't', b: 2 }, { p: [31.99, 39.65], n: 'Górdio', k: 'city', at: 'r', b: 3 }]
 },
 {
  tt: -333.1, y: 'nov. 333 a.C.', t: 'Isso: o rei que fugiu',
  beats: [
   { t: 'O rei dos persas, Dario III, reuniu um exército muito maior. Os números dos autores antigos, de centenas de milhares de soldados, são certamente exagerados.', cam: [35.6, 37.2, 18], at: [36.2, 36.84], s: 'r' },
   { t: 'Em novembro de 333 a.C., os dois exércitos se enfrentaram em Isso, numa faixa estreita entre as montanhas e o mar, no sul da atual Turquia. Ali, o tamanho do exército persa não ajudava.', at: [36.2, 36.84], s: 'r', img: { i: 0 } },
   { np: 1, t: 'Alexandre atacou com a cavalaria bem na direção de Dario. O rei persa fugiu, e seu exército se desfez.', at: [36.4, 36.6], s: 'r', img: { off: 1 } },
   { t: 'Dario deixou para trás a mãe, a mulher e as filhas. Segundo os autores antigos, Alexandre as tratou com respeito, como rainhas.', at: [36.2, 36.84], s: 'l' }
  ],
  img: [{ f: 'img/alexandre/isso.jpg', fr: 'quadro', tl: 'O mosaico inteiro', c: 'O mosaico de Pompeia completo: Alexandre à esquerda e Dario, no carro, à direita. Talvez mostre a batalha de Isso, talvez a de Gaugamela; não se sabe.', a: 'Mosaico de Alexandre, Casa do Fauno, Pompeia, c. 100 a.C. · Museu Arqueológico Nacional de Nápoles · foto de Berthold Werner, domínio público, via Wikimedia Commons' }],
  cam: [35.6, 37.2, 18],
  lines: [{ k: 'r', n: 'Ida', arrow: false, p: AIDA.slice(0, 10) }, { k: 'r', n: 'Ida', v: 'tropa', at: .5, p: AIDA.slice(9, 13) }],
  marks: [{ p: [36.2, 36.84], n: 'Isso, 333 a.C.', k: 'battle', at: 'r' }]
 },
 {
  tt: [-332, -331.3], y: '332–331 a.C.', t: 'Tiro e o Egito',
  beats: [
   { t: 'Em vez de perseguir Dario, Alexandre desceu pela costa. Queria tomar os portos da marinha persa.', cam: [33.5, 32, 11], at: [35.6, 34.5], s: 'r' },
   { t: 'A cidade de Tiro, no atual Líbano, ficava numa ilha e se recusou a abrir as portas. Para chegar até ela, os macedônios construíram no mar um [[molhe|uma faixa de pedras e terra que avança mar adentro]] de quase um quilômetro. O cerco durou sete meses.', at: [35.2, 33.27], s: 'r' },
   { np: 1, t: 'Quando a cidade caiu, em 332 a.C., milhares de moradores foram mortos. Segundo o historiador Arriano, uns 30 mil, entre eles mulheres e crianças, foram vendidos como escravos. O molhe ficou, e Tiro deixou de ser ilha.', at: [35.2, 33.27], s: 'l' },
   { np: 1, t: 'No Egito, governado pelos persas, Alexandre foi recebido sem luta. Na costa, em 331 a.C., fundou uma cidade com seu nome: Alexandria.', at: [29.92, 31.2], s: 'l' },
   { t: 'Depois, atravessou o deserto até o oásis de Siuá, onde havia um templo do deus Amon. Segundo os autores antigos, ali ele foi saudado como filho do deus.', at: [25.52, 29.2], s: 'r' }
  ],
  cam: [33.5, 32, 11],
  lines: [{ k: 'r', n: 'Ida', arrow: false, p: AIDA.slice(9, 13) }, { k: 'r', n: 'Ida', v: 'tropa', at: .5, p: AIDA.slice(12, 19) }, { k: 'm', n: 'Ida a Siuá', v: 'pe', b: 4, at: .5, p: [[29.92, 31.2], [27.2, 31.35], [25.52, 29.2]] }],
  marks: [{ p: [35.2, 33.27], n: 'Tiro, cerco de 332 a.C.', k: 'battle', at: 'r', b: 1 }, { p: [34.45, 31.5], n: 'Gaza', k: 'city', at: 'r', b: 2 }, { p: [29.92, 31.2], n: 'Alexandria, 331 a.C.', k: 'star', at: 't', b: 3 }, { p: [31.25, 29.85], n: 'Mênfis', k: 'city', at: 'r', b: 3 }, { p: [25.52, 29.2], n: 'Siuá', k: 'church', at: 'b', b: 4 }]
 },
 {
  tt: -331.25, y: '1º out. 331 a.C.', t: 'Gaugamela',
  beats: [
   { t: 'Dario reuniu um novo exército e esperou numa planície perto de Gaugamela, no norte do atual Iraque. Tinha carros de guerra com lâminas nas rodas e até elefantes.', cam: [42, 34.5, 9], at: [43.45, 36.36], s: 'r' },
   { t: 'Em 1º de outubro de 331 a.C., Alexandre repetiu a tática de Isso: abriu caminho com a cavalaria na direção do rei.', cam: [43.4500, 36.3527, 1450], at: [43.4610, 36.3364], s: 'b' },
   { t: 'E Dario fugiu de novo.', at: [43.4681, 36.3340], s: 'r' },
   { np: 1, cam: [42, 34.5, 9], t: 'Era o fim do poder de Dario. Babilônia, uma das maiores cidades do mundo, abriu as portas sem lutar. Em Susa, a capital persa, Alexandre achou tesouros enormes de ouro e prata.', at: [44.42, 32.54], s: 'l' }
  ],
  cam: [42, 34.5, 9],
  bat: { p: [43.45, 36.36], nota: 'Cada ponto: uns mil homens. O número de persas é só uma estimativa. Esquema ampliado; a posição é aproximada.', np: [0, 1.62],
   u: [
    { n: 'Falange macedônia', k: 'r', s: 'p', q: 30, c: 15, l: 'b', f: { 1: [.1, .5, 1.6, .12, 180], 1.8: [.1, .1, 1.6, .12, 180], 2: [.1, -.1, 1.6, .12, 180] } },
    { n: 'Segunda linha', k: 'r', s: 'p', q: 10, c: 10, l: 't', f: { 1: [.1, 1.2, 1.3, .1, 180], 1.8: [.1, .9, 1.3, .1, 180] } },
    { n: 'Cavalaria de Parmênio', k: 'r', s: 'c', q: 4, c: 4, l: 't', f: { 1: [1.3, .5, .5, .1, 180] } },
    { n: 'Alexandre e a cavalaria', k: 'r', s: 'c', q: 3, c: 3, l: 't', f: { 1: [-1.05, .5, .3, .1, 180], 1.4: [-1.7, .2, .3, .1, -170], 1.8: [-.55, -.62, .3, .1, 135], 2: [-.2, -1.15, .3, .1, 150] } },
    { n: 'Infantaria persa', k: 's', s: 'p', q: 40, c: 20, l: 'b', f: { 1: [.85, -.55, 1.9, .14, 0], 2: [1, -.8, 1.9, .3, 0] }, d: { 2: .3 } },
    { n: '', k: 's', s: 'p', q: 20, c: 10, f: { 1: [-.8, -.55, .95, .14, 0], 1.4: [-1.35, -.55, .95, .14, 0], 2: [-1.5, -.9, 1, .3, 0] }, d: { 2: .3 } },
    { n: 'Dario', k: 's', s: 'c', q: 4, c: 4, l: 'b', f: { 1: [-.1, -.95, .3, .1, 0], 2: [-.3, -1.75, .3, .1, 180] } },
    { n: 'Cavalaria persa', k: 's', s: 'c', q: 8, c: 8, l: 'b', f: { 1: [2.2, -.55, .7, .1, 0], 1.8: [1.9, -0, .6, .1, 0] } },
    { n: 'Cavalaria persa', k: 's', s: 'c', q: 8, c: 8, l: 'b', f: { 1: [-1.8, -.55, .7, .1, 0], 1.4: [-2.2, -.3, .7, .1, 30] } }] },
  lines: [{ k: 'r', n: 'Ida', arrow: false, p: AIDA.slice(12, 19) }, { k: 'r', n: 'Ida', v: 'tropa', at: .5, p: AIDA.slice(18, 29), b: 3 }],
  marks: [{ p: [43.45, 36.36], n: 'Gaugamela, 331 a.C.', k: 'battle', at: 'r', out: 1 }, { p: [48.25, 32.19], n: 'Susa', k: 'cap', at: 'r', b: 3 }]
 },
 {
  tt: -330.3, y: '330 a.C.', t: 'Persépolis em chamas', nopin: 1,
  beats: [
   { t: 'No começo de 330 a.C., Alexandre chegou a Persépolis, a cidade dos grandes palácios dos reis persas, nas montanhas do atual Irã.', cam: [50, 31.5, 8], at: [52.89, 29.93], s: 'l', img: { i: 0, at: [52.89, 29.93], s: 'r' } },
   { t: 'Meses depois, os palácios foram incendiados. Por quê? Os autores antigos não concordam: vingança pela queima de Atenas pelos persas, um plano para mostrar que o império tinha caído, ou uma festa com muito vinho que acabou em fogo.', at: [52.89, 29.93], s: 'l' },
   { np: 1, t: 'No mesmo ano, Dario, em fuga para o leste, foi assassinado por um de seus próprios nobres, Besso.', at: [53.5, 36.2], s: 'r', img: { off: 1 } },
   { t: 'Alexandre passou a se apresentar como o novo rei da Ásia. Começou a usar roupas persas e a pôr nobres persas no governo, o que irritou muitos de seus soldados macedônios.', at: [50.5, 33.5], s: 'r' }
  ],
  img: [{ f: 'img/alexandre/persepolis.jpg', fr: 'foto', tl: 'Persépolis hoje', c: 'A Porta de Todas as Nações, nas ruínas de Persépolis, no Irã. Foi construída pelo rei persa Xerxes, uns 150 anos antes da chegada de Alexandre.', a: 'Foto: Arnf88, 2009 · CC BY-SA 4.0, via Wikimedia Commons' }],
  cam: [50, 31.5, 8],
  zones: [{ c: [52.89, 29.93], r: .2, town: 2, b: 1 }],
  lines: [{ k: 'r', n: 'Ida', arrow: false, p: AIDA.slice(18, 29) }, { k: 'r', n: 'Ida', v: 'tropa', at: .5, p: AIDA.slice(28, 30) }, { k: 'r', n: 'Ida', v: 'tropa', b: 2, at: .5, p: AIDA.slice(29, 33) }],
  marks: [{ p: [52.89, 29.93], n: 'Persépolis', k: 'cap', at: 'b' }, { p: [53.5, 36.2], n: 'Dario é morto, 330 a.C.', k: 'battle', at: 'r', b: 2 }]
 },
 {
  tt: [-329, -326], y: '329–326 a.C.', t: 'Até a Índia',
  beats: [
   { t: 'Por três anos, Alexandre lutou nas montanhas da Báctria e da Sogdiana, nos atuais Afeganistão, Uzbequistão e Tajiquistão, contra chefes locais que atacavam e sumiam.', cam: [66, 35.5, 5.5], at: [66.9, 36.76], s: 'l' },
   { t: 'Ali, casou-se com Roxana, filha de um nobre da região. E fundou várias cidades chamadas Alexandria, entre elas a mais distante, a Alexandria do Fim do Mundo.', at: [69.62, 40.28], s: 'l' },
   { np: 1, t: 'Em 326 a.C., atravessou as montanhas e entrou na Índia. Às margens do rio Hidaspes, no atual Paquistão, enfrentou o rei Poro, que tinha elefantes de guerra.', at: [73.73, 32.93], s: 'r', img: { i: 0 } },
   { t: 'Os cavalos tinham medo dos elefantes, e a batalha foi dura. Alexandre venceu e deixou Poro governar como seu aliado. Ali morreu também seu cavalo preferido, Bucéfalo.', at: [73.73, 32.93], s: 'r' }
  ],
  img: [{ f: 'img/alexandre/medalhao.jpg', fr: 'foto', tl: 'A moeda do elefante', c: 'Moeda de prata cunhada depois da campanha da Índia. De um lado, um cavaleiro, talvez o próprio Alexandre, ataca um elefante montado por dois guerreiros. Do outro, Alexandre com um raio na mão, como o deus Zeus.', a: 'Decadracma de Poro, c. 322 a.C. · foto: ILCNA, 2023 · CC BY-SA 4.0, via Wikimedia Commons' }],
  cam: [66, 35.5, 5.5],
  lines: [{ k: 'r', n: 'Ida', arrow: false, p: AIDA.slice(28, 33) }, { k: 'r', n: 'Ida', v: 'tropa', at: .5, p: AIDA.slice(32, 40) }, { k: 'r', n: 'Ida', v: 'tropa', b: 2, at: .5, p: AIDA.slice(39, 45) }],
  marks: [{ p: [66.9, 36.76], n: 'Bactra', k: 'city', at: 'b' }, { p: [66.97, 39.65], n: 'Maracanda (Samarcanda)', k: 'city', at: 'l' }, { p: [69.62, 40.28], n: 'Alexandria do Fim do Mundo', k: 'star', at: 'r', b: 1 }, { p: [73.73, 32.93], n: 'Hidaspes, 326 a.C.', k: 'battle', at: 'r', b: 2 }]
 },
 {
  tt: [-326, -324.5], y: '326–325 a.C.', t: 'O exército diz não',
  beats: [
   { t: 'Alexandre queria seguir para o leste. Mas, à beira do rio Hífase, o exército se recusou a continuar.', cam: [66, 28.5, 4.4], at: [75.3, 31.5], s: 'l' },
   { t: 'Fazia oito anos que os soldados estavam longe de casa. Tinham lutado em dezenas de batalhas, andavam com as roupas e as armas gastas, e as chuvas das monções não paravam havia semanas. Depois de dias de raiva, Alexandre cedeu.', at: [75.3, 31.5], s: 'l' },
   { np: 1, t: 'A volta foi por outro caminho. Uma frota desceu o rio Indo até o mar, e parte do exército seguiu por terra, pelo deserto da Gedrósia, no sul dos atuais Paquistão e Irã.', at: [64, 26], s: 'r', img: { i: 0 } },
   { np: 1, t: 'Foram uns dois meses de calor, sede e areia. Morreram soldados, animais e muitas das mulheres, crianças e servos que seguiam o exército. Arriano escreveu que ali eles sofreram mais do que em toda a guerra na Ásia.', at: [61, 26.6], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/alexandre/gedrosia.jpg', fr: 'mapa', tl: 'O caminho da volta num mapa de 1823', c: 'Mapa americano de 1823 com a rota de Alexandre no leste: a Báctria no alto, o rio Indo à direita e a Gedrósia, embaixo, à beira do mar.', a: 'Fielding Lucas Jr., parte do mapa _Alexandri Magni Itinera_, 1823 · domínio público, via Wikimedia Commons' }],
  cam: [66, 28.5, 4.4],
  lines: [{ k: 'r', n: 'Ida', arrow: false, p: AIDA.slice(32) }, { k: 's', n: 'Volta', v: 'canoa', at: .5, p: AVOL.slice(0, 6) }, { k: 's', n: 'Volta', v: 'pe', b: 2, at: .5, p: AVOL.slice(5, 10) }],
  marks: [{ p: [75.3, 31.5], n: 'Rio Hífase: o exército para', k: 'battle', at: 'r' }, { p: [68.4, 25.4], n: 'Pátala, foz do Indo', k: 'city', at: 'r', b: 2 }, { p: [62, 26.2], n: 'Deserto da Gedrósia', k: 'city', at: 't', b: 3 }]
 },
 {
  tt: [-324, -323.45], y: '324–323 a.C.', t: 'A morte na Babilônia',
  beats: [
   { t: 'De volta a Susa, em 324 a.C., Alexandre fez uma festa de casamentos: ele e uns 80 de seus oficiais se casaram com mulheres da nobreza persa. Queria unir os dois povos no governo do império.', cam: [49, 31.5, 6.5], at: [48.25, 32.19], s: 'r' },
   { t: 'Depois, foi para a Babilônia, que queria fazer de capital, e começou a planejar uma expedição à Arábia.', at: [44.42, 32.54], s: 'l' },
   { np: 1, t: 'Em junho de 323 a.C., depois de um banquete, caiu doente, com febre. Morreu dias depois, aos 32 anos.', at: [44.42, 32.54], s: 'l' },
   { t: 'Até hoje não se sabe do quê: malária, febre tifoide, uma infecção, o excesso de bebida e de ferimentos, ou veneno, como alguns diziam na época.', at: [44.42, 32.54], s: 'r' }
  ],
  cam: [49, 31.5, 6.5],
  lines: [{ k: 's', n: 'Volta', v: 'pe', at: .5, p: AVOL.slice(9) }],
  marks: [{ p: [48.25, 32.19], n: 'Susa, 324 a.C.', k: 'cap', at: 'r' }]
 },
 {
  kind: 'epi', y: '323 a.C.–hoje', t: 'Um império partido, uma língua espalhada',
  beats: [
   { t: 'Alexandre não deixou um herdeiro adulto. O filho dele com Roxana nasceu meses depois da sua morte. O mapa mostra agora o império no ano em que ele morreu.', cam: [45, 33, 2.2], hist: -323, at: [50, 33], s: 'b' },
   { t: 'Os generais disputaram o império por mais de 40 anos e o dividiram em reinos. O do general Ptolomeu, no Egito, durou até 30 a.C.: a última rainha dele foi Cleópatra.', at: [30, 29], s: 'l' },
   { np: 1, t: 'Mas a língua e a cultura gregas se espalharam do Egito ao Afeganistão. Alexandria virou um dos maiores centros de estudo do mundo antigo. E foi no grego comum dessa época que, séculos depois, foram escritos os livros do Novo Testamento.', hist: 0, at: [29.92, 31.2], s: 'l', img: { i: 0 } },
   { ask: 1 },
   { np: 1, t: 'Alexandre herdou do pai um exército treinado como nenhum outro. Atacava direto o rei inimigo, e duas vezes Dario fugiu, levando o exército persa a se desfazer. E muitas cidades, cansadas dos persas, abriram as portas.', at: [43.45, 36.36], s: 'r', img: { off: 1 } },
   { t: 'Mas o império dependia dele. Não havia herdeiro, nem leis comuns, nem um governo além do próprio rei. Quando ele morreu, os generais o repartiram entre si.', at: [44.42, 32.54], s: 'l' }
  ],
  img: [{ f: 'img/alexandre/moeda.jpg', fr: 'foto', tl: 'Uma moeda de Alexandre', c: 'Tetradracma de prata com o nome de Alexandre, cunhada depois da morte dele. Moedas assim circularam por todo o antigo império e ajudaram a espalhar a língua grega.', a: 'Tetradracma de Anfípolis, c. 315–294 a.C. · foto: Ancientcoincollector · CC BY-SA 4.0, via Wikimedia Commons' }],
  quiz: [
   { q: 'Por que, em Isso e em Gaugamela, o exército persa se desfez?', o: ['Porque os persas não tinham armas', 'Porque Alexandre atacou direto o rei Dario, que fugiu', 'Porque uma tempestade separou os persas'], a: 1, e: 'Nas duas batalhas, a cavalaria de Alexandre avançou na direção de Dario. Quando o rei fugiu, seu enorme exército perdeu o comando.' },
   { q: 'Por que Alexandre desistiu de seguir para o leste da Índia?', o: ['Porque Poro o derrotou', 'Porque o mar impedia a passagem', 'Porque os soldados, exaustos e longe de casa havia oito anos, se recusaram a continuar'], a: 2, e: 'À beira do rio Hífase, o exército disse não. Depois de dias, Alexandre aceitou voltar.' },
   { q: 'Por que o império se dividiu logo depois da morte dele?', o: ['Porque não havia herdeiro adulto nem governo além do próprio rei, e os generais o disputaram', 'Porque os persas o reconquistaram no ano seguinte', 'Porque Alexandre o dividiu em testamento entre os filhos'], a: 0, e: 'O filho de Alexandre nasceu depois da morte dele. Os generais lutaram entre si por décadas e criaram seus próprios reinos.' }
  ],
  cam: [45, 33, 2.2],
  lines: [{ k: 'r', n: 'Ida', arrow: false, b: 3, p: AIDA }, { k: 's', n: 'Volta', arrow: false, b: 3, p: AVOL }],
  hh: [{ n: 'Império de Alexandre', y: -323, k: 's', fill: .22, lab: 'O império de Alexandre em 323 a.C.', at: [63, 38.5], b: 0, out: 2 }],
  marks: [{ p: [29.92, 31.2], n: 'Alexandria', k: 'star', at: 'l', b: 2 }]
 }
 ]
},
/* Pompeia: erupção do Vesúvio em 79 d.C., segundo as duas cartas de Plínio, o Jovem, a Tácito e a arqueologia de Pompeia e Herculano. */
{
 id: 'pompeia', cover: 'img/capas/pompeia.jpg', thumb: 'img/capas/pompeia-p.jpg', group: 'Desastres', y0: 79,
 som: ['misterio', 'antigo', 'misterio', 'tenso', 'tenso', 'mar', 'triste', 'triste', 'misterio', 'calmo'],
 title: 'Pompeia: a cidade que o vulcão guardou',
 period: '62–79 d.C.',
 place: 'Baía de Nápoles, Itália',
 lead: 'Em 79 d.C., o Vesúvio enterrou Pompeia e Herculano. Um jovem do outro lado da baía escreveu o que viu, e as cidades ficaram guardadas debaixo da terra por quase 1.700 anos.',
 ask: 'Por que uma cidade inteira ficou guardada debaixo da terra por tanto tempo, e por que tanta gente não conseguiu fugir?',
 pin: { p: [14.485, 40.749], n: 'Pompeia' },
 legend: { s: 'Nuvens ardentes', r: 'Barcos de Plínio, o Velho' },
 sources: 'Plínio, o Jovem, _Cartas_, livro VI, 16 e 20 (c. 106–107 d.C.); Mary Beard, _Pompeii: The Life of a Roman Town_ (2008); Haraldur Sigurdsson e outros, “The eruption of Vesuvius in A.D. 79”, _National Geographic Research_ (1985); Parque Arqueológico de Pompeia; Pilli e outros, _Current Biology_ (2024).',
 steps: [
 {
  kind: 'intro', y: 'hoje', t: 'Gente feita de gesso',
  beats: [
   { t: 'Perto de Nápoles, no sul da Itália, milhões de turistas andam todo ano pelas ruas de uma cidade romana de quase 2 mil anos: Pompeia.', cam: [13.6, 41.2, 16], at: [14.485, 40.749], s: 'r' },
   { t: 'Há casas com pinturas nas paredes, padarias com fornos, bares com balcões de pedra e ruas com marcas de rodas de carroça.', cam: [14.45, 40.77, 420], at: [14.485, 40.749], s: 'r' },
   { np: 1, t: 'E há figuras de gesso de pessoas deitadas, encolhidas, algumas cobrindo o rosto. São moldes de quem morreu ali no ano 79 depois de Cristo, quando o vulcão Vesúvio, a 10 km da cidade, entrou em [[erupção|quando um vulcão lança para fora rocha derretida, pedras, cinzas e gases]].', at: [14.485, 40.749], s: 'r', img: { i: 0 } },
   { ask: 1 }
  ],
  img: [{ f: 'img/pompeia/moldes.jpg', fr: 'foto', tl: 'Moldes de vítimas', c: 'Moldes de gesso de vítimas da erupção, expostos em Pompeia. O gesso preencheu o buraco que cada corpo deixou nas cinzas endurecidas.', a: 'Photo2023, 2022 · CC BY 4.0, via Wikimedia Commons' }],
  cam: [13.6, 41.2, 16],
  marks: [{ p: [14.426, 40.821], n: 'Vesúvio', k: 'volcano', at: 't', b: 2 }]
 },
 {
  tt: [70, 79], y: 'século I d.C.', t: 'Uma cidade na baía',
  beats: [
   { t: 'No século I, Pompeia era uma cidade do Império Romano, cuja capital, Roma, ficava a uns 240 km. O imperador era Tito, que tinha assumido em junho de 79.', cam: [13.6, 41.2, 16], at: [12.5, 41.9], s: 'r', hist: 100 },
   { t: 'Pompeia ficava perto da foz do rio Sarno, numa baía cheia de portos e casas de campo de gente rica. Na época, o mar chegava mais perto da cidade do que hoje.', cam: [14.3, 40.77, 260], at: [14.485, 40.749], s: 'r', hist: 0 },
   { np: 1, t: 'Viviam ali talvez uns 10 mil moradores, mas as estimativas variam bastante. Uma parte deles era [[escravizada|pessoas tratadas como propriedade de outras, obrigadas a trabalhar sem salário e sem liberdade]].', at: [14.485, 40.749], s: 'r', img: { i: 0, at: [14.485, 40.749], s: 'b' } },
   { np: 1, t: 'A cidade vendia vinho e [[garum|molho salgado feito de peixe fermentado, muito usado pelos romanos]]. Nas paredes, os moradores pintavam propagandas de candidatos às eleições da cidade.', at: [14.485, 40.749], s: 'r', img: { off: 1 } },
   { t: 'Do outro lado da baía, em Miseno, ficava a base da principal frota de guerra romana. A oeste do Vesúvio ficava uma cidade menor, Herculano.', at: [14.083, 40.785], s: 'r' }
  ],
  img: [{ f: 'img/pompeia/vesuvio.jpg', fr: 'foto', tl: 'O Vesúvio visto de Pompeia', c: 'O fórum de Pompeia, a praça principal da cidade, com o Vesúvio ao fundo. O topo da montanha era diferente em 79: a erupção mudou sua forma.', a: 'Morn the Gorn, 1998 · CC BY-SA 3.0, via Wikimedia Commons' }],
  cam: [14.3, 40.77, 260],
  marks: [{ p: [12.5, 41.9], n: 'Roma', k: 'cap', at: 'l', out: 1 }, { p: [14.083, 40.785], n: 'Miseno', k: 'city', at: 'l', b: 4 }, { p: [14.348, 40.806], n: 'Herculano', k: 'city', at: 'l', b: 4 }, { p: [14.426, 40.821], n: 'Vesúvio', k: 'volcano', at: 't', b: 1 }, { p: [14.25, 40.84], n: 'Nápoles', k: 'city', at: 't', b: 1 }]
 },
 {
  tt: [62, 79.6], y: '62–79 d.C.', t: 'A montanha verde',
  beats: [
   { t: 'O Vesúvio era uma montanha coberta de vinhedos. Os moradores não sabiam que era um [[vulcão|abertura na crosta da Terra por onde sai rocha derretida do interior]]: ele não entrava em erupção havia séculos.', cam: [14.43, 40.805, 520], at: [14.426, 40.821], s: 'r', img: { i: 0 } },
   { t: 'O geógrafo grego Estrabão, que morreu décadas antes, achou que o topo parecia queimado e supôs que ali tinha havido fogo. Mas ninguém achava que ele podia voltar.', at: [14.426, 40.821], s: 'r' },
   { t: 'Em 62 ou 63, um terremoto forte derrubou casas e templos em Pompeia. Em 79, muitos prédios ainda estavam sendo consertados.', at: [14.485, 40.749], s: 'r' },
   { np: 1, t: 'Nos dias antes da erupção, a terra tremeu várias vezes. Segundo Plínio, o Jovem, ninguém se assustou muito, porque tremores eram comuns naquela região.', at: [14.485, 40.749], s: 'r' }
  ],
  img: [{ f: 'img/pompeia/baco.jpg', fr: 'quadro', tl: 'Baco e a montanha', c: 'Pintura de parede de uma casa de Pompeia: o deus do vinho, Baco, coberto de uvas, ao lado de uma montanha cheia de vinhedos. Muitos estudiosos acham que a montanha é o Vesúvio antes da erupção, mas não há certeza.', a: 'Casa do Centenário, Pompeia, século I · Museu Arqueológico Nacional de Nápoles · foto ArchaiOptix, CC BY-SA 4.0, via Wikimedia Commons' }],
  cam: [14.43, 40.805, 520],
  marks: [{ p: [14.426, 40.821], n: 'Vesúvio', k: 'volcano', at: 't' }]
 },
 {
  tt: 79.8, y: '79 d.C., 1º dia, 13h', t: 'Uma nuvem como um pinheiro', nopin: 1,
  beats: [
   { t: 'No começo da tarde, por volta das 13h, o Vesúvio explodiu. A data tradicional é 24 de agosto de 79, mas uma inscrição achada em 2018 fez muitos pesquisadores acharem que foi em outubro.', cam: [14.3, 40.77, 260], at: [14.426, 40.821], s: 'r' },
   { t: 'Em Miseno, a uns 30 km, estava Plínio, o Jovem, de 17 anos, com a mãe e o tio, Plínio, o Velho, comandante da frota e autor de uma enorme obra sobre a natureza.', at: [14.083, 40.785], s: 'r', img: { i: 0 } },
   { np: 1, t: 'A mãe viu uma nuvem de tamanho e forma estranhos. Plínio comparou a nuvem a um [[pinheiro-manso|árvore de tronco alto e reto que se abre em copa larga lá em cima]]: subia como um tronco e se abria no alto.', at: [14.426, 40.821], s: 'r' },
   { t: 'Uns 25 anos depois, ele contou tudo em duas cartas ao historiador Tácito. São o único relato de alguém que viu a erupção. Por causa delas, erupções assim hoje se chamam “plinianas”.', at: [14.083, 40.785], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/pompeia/plinio.jpg', fr: 'quadro', tl: 'Plínio, o Jovem, imaginado em 1785', c: 'Detalhe de um quadro da pintora suíça Angelica Kauffmann: Plínio, o Jovem, escreve enquanto a mãe aponta o perigo. É uma cena imaginada, feita a partir das cartas dele, mais de 1.700 anos depois.', a: 'Angelica Kauffmann, _Plínio, o Jovem, e sua mãe em Miseno, 79 d.C._, 1785 · Museu de Arte da Universidade de Princeton · domínio público, via Wikimedia Commons' }],
  cam: [14.3, 40.77, 260],
  zones: [{ c: [14.426, 40.821], r: .03, k: 'r', n: 'A nuvem da erupção', b: 2 }],
  marks: [{ p: [14.426, 40.821], n: 'Vesúvio', k: 'volcano', at: 't' }, { p: [14.083, 40.785], n: 'Miseno', k: 'city', at: 'l', b: 1 }]
 },
 {
  tt: 79.81, y: '1º dia, tarde e noite', t: 'Chuva de pedras',
  beats: [
   { t: 'O vento soprava para o sudeste, na direção de Pompeia. Sobre a cidade começou a cair [[pedra-pomes|pedra muito leve, cheia de buraquinhos, que se forma quando a lava esfria cheia de gás]] e cinza, e o dia ficou escuro.', cam: [14.45, 40.75, 360], at: [14.485, 40.749], s: 'r' },
   { t: 'A chuva de pedras durou umas 18 horas. A camada passou de 2,5 metros, e muitos telhados desabaram com o peso.', at: [14.485, 40.749], s: 'r' },
   { np: 1, t: 'Muita gente fugiu nessas horas, e os pesquisadores acham que a maioria dos moradores escapou. Outros se abrigaram dentro de casa, esperaram passar ou voltaram para buscar coisas.', at: [14.485, 40.749], s: 'r', img: { i: 0 } },
   { t: 'Ninguém sabia o que era aquilo nem o que viria depois. Não havia aviso, nem plano de fuga.', at: [14.485, 40.749], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/pompeia/briullov.jpg', fr: 'quadro', tl: 'O último dia de Pompeia, imaginado', c: 'Quadro do russo Karl Briullov, que visitou Pompeia em 1828. É uma cena imaginada, com raios, fogo e templos caindo; não mostra como foi de verdade.', a: 'Karl Briullov, _O último dia de Pompeia_, 1830–1833 · Museu Russo, São Petersburgo · domínio público, via Wikimedia Commons' }],
  cam: [14.45, 40.75, 360],
  zones: [{ c: [14.57, 40.69], r: .11, n: 'Onde caiu mais pedra-pomes (aproximado)' }],
  marks: [{ p: [14.426, 40.821], n: 'Vesúvio', k: 'volcano', at: 't' }]
 },
 {
  tt: 79.82, y: '1º e 2º dias', t: 'O almirante vai ao vulcão', nopin: 1,
  beats: [
   { t: 'Plínio, o Velho, quis ver a nuvem de perto. Então chegou um recado de Rectina, uma mulher cuja casa ficava ao pé da montanha, pedindo socorro.', cam: [14.3, 40.77, 260], at: [14.083, 40.785], s: 'r' },
   { t: 'Ele mandou sair os [[quadrirremes|grandes navios de guerra movidos a remo, com fileiras de remadores]] para salvar gente na costa. Perto de Herculano, a chuva de pedras e o mar raso impediram o desembarque.', at: [14.3, 40.785], s: 'b' },
   { np: 1, t: 'Seguiu então para Estábia, ao sul, à casa de um amigo, Pomponiano. Ali passaram a noite. Para sair, amarraram almofadas na cabeça, contra as pedras que caíam.', at: [14.48, 40.703], s: 'r' },
   { t: 'No dia seguinte, na praia, Plínio, o Velho, caiu e morreu. Pode ter sido pelos gases ou por um problema de saúde; não se sabe. O corpo foi achado dois dias depois.', at: [14.48, 40.703], s: 'r' }
  ],
  cam: [14.3, 40.77, 260],
  lines: [{ k: 'r', n: 'Barcos de Plínio, o Velho', v: 'nau', at: .5, b: 1, p: PLVE }],
  zones: [{ c: [14.57, 40.69], r: .11, n: 'Chuva de pedra-pomes' }],
  marks: [{ p: [14.426, 40.821], n: 'Vesúvio', k: 'volcano', at: 't' }, { p: [14.083, 40.785], n: 'Miseno', k: 'city', at: 'l' }, { p: [14.348, 40.806], n: 'Herculano', k: 'city', at: 'l', b: 1 }, { p: [14.48, 40.703], n: 'Estábia', k: 'city', at: 'r', b: 2 }]
 },
 {
  tt: 79.83, y: '2º dia, madrugada', t: 'Herculano, de noite', nopin: 1,
  beats: [
   { t: 'De madrugada, a coluna da erupção começou a desabar. Desceram pela montanha as [[nuvens ardentes|avalanches de gás muito quente, cinza e pedras que descem um vulcão a mais de 100 km/h]].', cam: [14.39, 40.81, 700], at: [14.426, 40.821], s: 'r' },
   { t: 'A primeira cidade atingida foi Herculano, mais perto da montanha. Centenas de pessoas tinham se juntado na praia e nos galpões de barcos, esperando socorro pelo mar.', at: [14.348, 40.806], s: 'l', img: { i: 0 } },
   { np: 1, t: 'O calor matou quase na hora. A partir de 1980, os arqueólogos acharam ali uns 300 esqueletos: homens, mulheres, crianças, gente livre e escravizada, muitos juntos uns dos outros.', at: [14.348, 40.806], s: 'l' },
   { t: 'Não tiveram escolha: o socorro não chegou, e não havia para onde correr.', at: [14.348, 40.806], s: 'l', img: { off: 1 } }
  ],
  img: [{ f: 'img/pompeia/herculano.jpg', fr: 'foto', tl: 'Os galpões de Herculano', c: 'Esqueletos de moradores que se abrigaram nos galpões de barcos da praia de Herculano. Ficaram como foram encontrados pelos arqueólogos.', a: 'Ad Meskens, 2019 · CC BY-SA 4.0, via Wikimedia Commons' }],
  cam: [14.39, 40.81, 700],
  lines: [{ k: 's', n: 'Nuvem ardente', p: [[14.426, 40.821], [14.39, 40.815], [14.352, 40.806]] }],
  marks: [{ p: [14.426, 40.821], n: 'Vesúvio', k: 'volcano', at: 't' }, { p: [14.348, 40.806], n: 'Herculano', k: 'town', at: 'l' }]
 },
 {
  tt: 79.84, y: '2º dia, manhã', t: 'A manhã em Pompeia',
  beats: [
   { t: 'De manhã, por volta das 7h ou 8h, as nuvens ardentes chegaram a Pompeia. Quem ainda estava ali morreu em minutos, pelo calor e pela falta de ar.', cam: [14.45, 40.78, 520], at: [14.485, 40.749], s: 'r' },
   { t: 'Até hoje foram achados uns 1.150 corpos na cidade. Como parte dela ainda não foi escavada, o total de mortos não se sabe.', at: [14.485, 40.749], s: 'r' },
   { np: 1, t: 'Num pomar perto de um dos portões, treze pessoas morreram juntas, tentando sair da cidade. Entre elas havia crianças.', at: [14.485, 40.749], s: 'r', img: { i: 0 } },
   { t: 'Do outro lado da baía, Plínio, o Jovem, e a mãe fugiram a pé no meio de uma multidão, numa escuridão total, e sobreviveram. Ele escreveu que muitos achavam que era o fim do mundo.', cam: [14.3, 40.77, 260], at: [14.083, 40.785], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/pompeia/fugitivos.jpg', fr: 'foto', tl: 'O Jardim dos Fugitivos', c: 'Moldes de vítimas no chamado Jardim dos Fugitivos, perto do portão de Nocera, em Pompeia.', a: 'Lancevortex · CC BY-SA 3.0, via Wikimedia Commons' }],
  cam: [14.45, 40.78, 520],
  lines: [{ k: 's', n: 'Nuvem ardente', p: [[14.426, 40.821], [14.455, 40.79], [14.48, 40.755]] }],
  marks: [{ p: [14.426, 40.821], n: 'Vesúvio', k: 'volcano', at: 't' }, { p: [14.083, 40.785], n: 'Miseno', k: 'city', at: 'l', b: 3 }]
 },
 {
  tt: [1738, 2024], y: '1738–2024', t: 'Moldes de gesso',
  beats: [
   { t: 'As cidades ficaram enterradas por quase 1.700 anos. Em 1738, o rei de Nápoles mandou escavar Herculano; em 1748, Pompeia. Uma inscrição achada em 1763 confirmou o nome da cidade.', cam: [14.45, 40.77, 420], at: [14.485, 40.749], s: 'r' },
   { t: 'No começo, os escavadores procuravam estátuas e pinturas para os palácios e museus. Muita coisa foi tirada do lugar.', at: [14.485, 40.749], s: 'r' },
   { np: 1, t: 'Em 1863, o arqueólogo Giuseppe Fiorelli notou que os corpos tinham apodrecido dentro das cinzas endurecidas, deixando buracos. Ele mandou encher esses buracos com gesso líquido.', at: [14.485, 40.749], s: 'r', img: { i: 0 } },
   { t: 'Assim surgiram os moldes, com a forma exata das pessoas no último momento.', at: [14.485, 40.749], s: 'r', img: { i: 1 } },
   { np: 1, t: 'Em 2024, um estudo de DNA mostrou que algumas histórias contadas sobre os moldes estavam erradas: quem se achava ser a mãe de uma criança era um homem sem parentesco com ela.', at: [14.485, 40.749], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/pompeia/fiorelli.jpg', fr: 'foto', tl: 'Giuseppe Fiorelli', c: 'O arqueólogo italiano Giuseppe Fiorelli, que dirigiu as escavações de Pompeia e criou a técnica dos moldes de gesso.', a: 'Autor desconhecido, século XIX · domínio público, via Wikimedia Commons' }, { f: 'img/pompeia/sommer.jpg', fr: 'foto', tl: 'Um molde, fotografado no século XIX', c: 'Molde de uma vítima achada em 1868, num cartão para ver em 3D, com duas fotos quase iguais lado a lado.', a: 'Giorgio Sommer, c. 1868–1870 · domínio público, via Wikimedia Commons' }],
  cam: [14.45, 40.77, 420],
  marks: [{ p: [14.426, 40.821], n: 'Vesúvio', k: 'volcano', at: 't' }, { p: [14.348, 40.806], n: 'Herculano', k: 'city', at: 'l' }]
 },
 {
  kind: 'epi', y: '79–hoje', t: 'O vulcão continua lá',
  beats: [
   { t: 'O Vesúvio entrou em erupção muitas outras vezes. A última foi em março de 1944, durante a Segunda Guerra Mundial: a lava destruiu vilas e danificou aviões dos Aliados num aeroporto perto dali.', cam: [14.3, 40.77, 260], at: [14.426, 40.821], s: 'r', img: { i: 0 } },
   { t: 'Hoje, mais de meio milhão de pessoas vivem na zona mais perigosa em volta dele. Cientistas vigiam a montanha dia e noite, e a Itália tem um plano para retirar essa gente se ela der sinais de erupção.', at: [14.426, 40.821], s: 'r', img: { off: 1 } },
   { ask: 1, cam: [14.45, 40.77, 420] },
   { np: 1, t: 'Pompeia ficou guardada porque metros de pedra-pomes e cinza a cobriram em menos de um dia e a lacraram. Casas, pães, pinturas e até a forma dos corpos ficaram ali.', at: [14.485, 40.749], s: 'r' },
   { t: 'E muitos não fugiram porque ninguém sabia que a montanha era um vulcão nem o que aconteceria. A chuva de pedras parecia algo de que se podia escapar dentro de casa; as nuvens ardentes vieram horas depois, rápidas demais. E nem todos podiam escolher: escravizados, doentes e crianças dependiam de outros.', at: [14.485, 40.749], s: 'r' }
  ],
  img: [{ f: 'img/pompeia/1944.jpg', fr: 'foto', tl: 'O Vesúvio em 1944', c: 'A erupção de março de 1944, vista de Nápoles. A foto foi feita por um militar americano durante a Segunda Guerra Mundial.', a: 'Melvin C. Shaffer, 1944 · DeGolyer Library, Southern Methodist University · sem restrições conhecidas, via Wikimedia Commons' }],
  quiz: [
   { q: 'Por que os moradores não fugiram logo que a montanha começou a tremer?', o: ['Porque tremores eram comuns na região e ninguém sabia que o Vesúvio era um vulcão', 'Porque o imperador proibiu a saída', 'Porque já sabiam a hora exata da erupção'], a: 0, e: 'O Vesúvio não entrava em erupção havia séculos. Plínio, o Jovem, conta que os tremores não assustaram muito, porque eram comuns.' },
   { q: 'O que matou quem ainda estava em Pompeia na manhã do segundo dia?', o: ['A lava que escorreu devagar pelas ruas', 'As nuvens ardentes, de gás muito quente e cinza, que desceram rápido a montanha', 'Uma onda gigante vinda do mar'], a: 1, e: 'As nuvens ardentes chegaram a mais de 100 km/h. Quem estava na cidade morreu em minutos, pelo calor e pela falta de ar.' },
   { q: 'Por que Pompeia ficou tão bem guardada?', o: ['Porque os romanos a abandonaram antes da erupção', 'Porque foi coberta por um lago', 'Porque metros de pedra-pomes e cinza a cobriram em menos de um dia e a lacraram'], a: 2, e: 'A camada de pedra-pomes e cinza lacrou a cidade, e ela ficou enterrada até as escavações começarem em 1748.' }
  ],
  cam: [14.3, 40.77, 260],
  zones: [{ c: [14.426, 40.821], r: .12, k: 'r', n: 'Zona de maior perigo (aproximada)', b: 1, out: 2 }],
  marks: [{ p: [14.426, 40.821], n: 'Vesúvio', k: 'volcano', at: 't' }, { p: [14.25, 40.84], n: 'Nápoles', k: 'city', at: 't' }, { p: [14.348, 40.806], n: 'Herculano', k: 'city', at: 'l' }]
 }
 ]
},
/* Mongóis: campanhas de Gêngis Khan e dos netos, segundo a História Secreta dos Mongóis, Juvaini e Rashid al-Din; datas e números das fontes medievais marcados como incertos quando é o caso. */
{
 id: 'mongois', cover: 'img/capas/mongois.jpg', thumb: 'img/capas/mongois-p.jpg', group: 'Impérios, guerras e revoluções', y0: 1206,
 som: ['misterio', 'oriente', 'epico', 'epico', 'tenso', 'triste', 'oriente', 'epico', 'tenso', 'oriente', 'calmo'],
 title: 'Gêngis Khan e o império mongol',
 period: '1206–1294',
 place: 'Da Mongólia à Europa',
 lead: 'Um chefe nômade unificou as tribos da Mongólia e, em duas gerações, seus cavaleiros formaram o maior império de terras contínuas da história, da Coreia à Hungria.',
 ask: 'Como um povo de pastores nômades, de talvez 1 milhão de pessoas, formou o maior império de terras contínuas da história, e por que ele se partiu tão depressa?',
 pin: { p: [102.83, 47.2], n: 'Karakorum' },
 legend: { r: 'Campanhas mongóis', w: 'Frota contra o Japão' },
 sources: '_História Secreta dos Mongóis_ (século XIII); Ata-Malik Juvaini, _História do Conquistador do Mundo_ (c. 1260); Rashid al-Din, _Jami al-Tawarikh_ (c. 1307); David Morgan, _The Mongols_ (2007); Timothy May, _The Mongol Conquests in World History_ (2012); Spyrou e outros, _Nature_ (2022).',
 steps: [
 {
  kind: 'intro', y: 'hoje', t: 'Um túmulo que ninguém achou', nopin: 1,
  beats: [
   { t: 'Na Mongólia, um país de uns 3,5 milhões de habitantes entre a Rússia e a China, o rosto de um homem está nas notas de dinheiro, no aeroporto da capital e em estátuas enormes: Gêngis Khan.', cam: [104, 46.5, 5], at: [106.9, 47.9], s: 'r' },
   { t: 'Ele morreu em 1227. Onde foi enterrado, ninguém sabe: o lugar foi mantido em segredo, e até hoje não foi achado.', at: [108.5, 48.5], s: 'r', img: { i: 0 } },
   { np: 1, t: 'Em menos de 70 anos, ele e seus descendentes formaram um império de uns 24 milhões de km², quase três vezes o Brasil, da Coreia à Hungria. Foi o maior império de terras contínuas da história.', cam: [80, 45, 1.6], hist: 1279, at: [90, 47], s: 'b', img: { off: 1 } },
   { ask: 1 }
  ],
  img: [{ f: 'img/mongois/genghis.jpg', fr: 'quadro', tl: 'Gêngis Khan', c: 'Retrato de Gêngis Khan feito na China no século XIV, décadas depois da morte dele. Ninguém sabe se ele era parecido.', a: 'Álbum de retratos dos imperadores Yuan, século XIV · Museu do Palácio Nacional, Taipé · domínio público, via Wikimedia Commons' }],
  cam: [104, 46.5, 5], hl: ['MNG'], cmp: [{ id: 'BRA', to: [56, 51], n: 'Brasil (para comparar)', b: 2 }],
  marks: [{ p: [106.9, 47.9], n: 'Ulan Bator (capital de hoje)', k: 'cap', at: 'b' }]
 },
 {
  tt: [1162, 1206], y: 'c. 1162–1206', t: 'O menino Temujin', nopin: 1,
  beats: [
   { t: 'Nas [[estepes|planícies enormes cobertas de capim, quase sem árvores]] da Mongólia viviam tribos de pastores [[nômades|povos que não moram num lugar fixo e mudam com os rebanhos]], em tendas de feltro, montados a cavalo desde crianças.', cam: [108, 47.5, 10], at: [104, 47], s: 'r' },
   { t: 'Perto do rio Onon, por volta de 1162 (a data é incerta), nasceu Temujin. Segundo a _História Secreta dos Mongóis_, escrita no século XIII, o pai dele foi envenenado por inimigos, os tártaros, quando ele tinha uns 9 anos.', at: [110.5, 48.8], s: 'r', img: { i: 0 } },
   { np: 1, t: 'O clã abandonou a família. A mãe e os filhos sobreviveram de raízes, frutos e peixes. Já adulto, Temujin fez alianças, venceu um rival atrás do outro e juntou as tribos sob seu comando.', at: [110.5, 48.8], s: 'r', img: { off: 1 } },
   { t: 'Em 1206, uma grande assembleia de chefes, perto da nascente do Onon, o aclamou com o título de Gêngis Khan. O sentido exato do nome é discutido: talvez “governante firme” ou “governante de todos”.', at: [108.9, 48.8], s: 'r' }
  ],
  img: [{ f: 'img/mongois/onon.jpg', fr: 'foto', tl: 'O rio Onon', c: 'O rio Onon no seu trecho russo, mais abaixo da região onde Temujin teria nascido. A ponte é moderna.', a: 'undugun, 2011 · CC BY-SA 2.0, via Wikimedia Commons' }],
  cam: [108, 47.5, 10], hl: ['MNG'],
  marks: [{ p: [110.5, 48.8], n: 'Rio Onon', k: 'city', at: 'b', b: 1 }, { p: [108.9, 48.8], n: 'Assembleia de 1206', k: 'star', at: 'l', b: 3 }]
 },
 {
  tt: [1206, 1210], y: '1206–1210', t: 'Um exército contado em dezenas', nopin: 1,
  beats: [
   { t: 'Gêngis Khan reorganizou o povo inteiro para a guerra. Os homens foram divididos em grupos de 10, 100, 1.000 e 10.000, cada um com um chefe.', cam: [104, 46.5, 6], at: [104, 46.5], s: 'r' },
   { t: 'As tribos derrotadas foram espalhadas por grupos novos, para quebrar as velhas lealdades. Muitos chefes subiam pela lealdade e pelo mérito, e não só por serem de família importante.', at: [104, 46.5], s: 'r' },
   { np: 1, t: 'Cada guerreiro levava cavalos de reserva e um arco curto e forte, que dava para usar galopando. O exército andava muito depressa e vivia do que levava e do que tomava pelo caminho.', at: [104, 46.5], s: 'r', img: { i: 0 } },
   { t: 'Ele também mandou escrever a língua mongol com a escrita de um povo vizinho, os uigures. Assim, as leis e as ordens podiam ser registradas.', at: [104, 46.5], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/mongois/cavaleiros.jpg', fr: 'quadro', tl: 'Cavaleiros mongóis', c: 'Cavaleiros mongóis com arcos numa batalha de 1221, no atual Afeganistão, numa pintura persa feita uns 200 anos depois.', a: 'Sayf al-Vahidi e outros, Herat, c. 1430 · cópia da _Jami al-Tawarikh_, de Rashid al-Din · domínio público, via Wikimedia Commons' }],
  cam: [104, 46.5, 6], hl: ['MNG']
 },
 {
  tt: [1209, 1215], y: '1209–1215', t: 'Além das muralhas', nopin: 1,
  beats: [
   { t: 'Ao sul ficavam reinos ricos, de cidades e campos cultivados. Primeiro, em 1209, os mongóis atacaram o reino de Xia Ocidental, que aceitou pagar tributo.', cam: [110, 43, 9], at: [106.27, 38.47], s: 'r' },
   { t: 'Em 1211, foi a vez do império Jin, que governava o norte da China e tinha muralhas para se proteger dos nômades. Os cavaleiros passaram por elas.', at: [113, 42.5], s: 'r' },
   { np: 1, t: 'Cavalos não derrubam muralhas. Os mongóis passaram a usar engenheiros chineses, capturados ou que mudaram de lado, para construir máquinas de cerco.', at: [116.4, 39.9], s: 'r', img: { i: 0 } },
   { t: 'Em 1215, depois de um longo cerco, caiu Zhongdu, a capital dos Jin, onde hoje fica Pequim. A cidade foi saqueada e incendiada.', at: [116.4, 39.9], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/mongois/cerco.jpg', fr: 'quadro', tl: 'Um cerco mongol', c: 'Mongóis atacam uma cidade com uma catapulta, numa ilustração feita uns 90 anos depois das primeiras conquistas.', a: 'Rashid al-Din, _Jami al-Tawarikh_, c. 1307 · Biblioteca da Universidade de Edimburgo · domínio público, via Wikimedia Commons' }],
  cam: [110, 43, 9],
  lines: [{ k: 'r', n: 'Contra Xia Ocidental, 1209', v: 'tropa', at: .5, p: [[107, 46], [106.5, 42], [106.27, 38.47]] }, { k: 'r', n: 'Contra os Jin, 1211–1215', v: 'tropa', at: .5, b: 1, p: [[110.5, 47.5], [111.5, 45.5], [113, 42.5], [115.5, 40.8], [116.4, 39.9]] }],
  marks: [{ p: [106.27, 38.47], n: 'Xia Ocidental', k: 'city', at: 'l' }, { p: [116.4, 39.9], n: 'Zhongdu (hoje Pequim), 1215', k: 'battle', at: 'r', b: 2 }]
 },
 {
  tt: [1218, 1220], y: '1218–1220', t: 'A caravana de Otrar', nopin: 1,
  beats: [
   { t: 'A oeste ficava o império de Corásmia, do xá Maomé II, com cidades ricas na [[Rota da Seda|caminhos de comércio que ligavam a China ao Oriente Médio e à Europa]], como Bucara e Samarcanda.', cam: [67.5, 41, 20], at: [66.96, 39.65], s: 'r' },
   { t: 'Em 1218, Gêngis Khan mandou uma caravana de uns 450 mercadores. Na cidade de Otrar, o governador acusou-os de espiões e mandou matá-los.', at: [68.3, 42.85], s: 'r', img: { i: 0 } },
   { np: 1, t: 'Gêngis Khan mandou embaixadores pedir que o governador fosse punido. O xá mandou matar o chefe deles e humilhar os outros. A resposta foi a guerra.', at: [68.3, 42.85], s: 'r', img: { off: 1 } },
   { t: 'Em 1219, os mongóis invadiram. Otrar caiu depois de meses de cerco; em 1220, caíram Bucara e Samarcanda. O xá fugiu e morreu numa ilha do mar Cáspio.', at: [64.42, 39.77], s: 'r' }
  ],
  img: [{ f: 'img/mongois/otrar.jpg', fr: 'foto', tl: 'As ruínas de Otrar', c: 'O que restou de Otrar, no atual Cazaquistão, visto do alto. A cidade foi reconstruída depois e abandonada séculos mais tarde.', a: 'Mikhail Gurulev, 2018 · CC BY 4.0, via Wikimedia Commons' }],
  cam: [67.5, 41, 20],
  lines: [{ k: 'r', n: 'Invasão, 1219–1220', v: 'tropa', at: .3, b: 3, p: [[76, 43.4], [72, 43.2], [68.3, 42.85], [64.42, 39.77], [66.96, 39.65]] }],
  marks: [{ p: [68.3, 42.85], n: 'Otrar', k: 'town', at: 'r', b: 1 }, { p: [64.42, 39.77], n: 'Bucara', k: 'city', at: 'l' }, { p: [66.96, 39.65], n: 'Samarcanda', k: 'city', at: 'r' }]
 },
 {
  tt: [1220, 1221], y: '1220–1221', t: 'Cidades em silêncio', nopin: 1,
  beats: [
   { t: 'Nos meses seguintes, os exércitos mongóis tomaram outras grandes cidades: Urgench, Merv e Nixapur, nos atuais Turcomenistão e Irã.', cam: [61.5, 39.3, 15], at: [61.83, 37.66], s: 'r' },
   { t: 'Cidades que resistiam eram arrasadas. Em Nixapur, onde um genro de Gêngis Khan tinha morrido num ataque, quase todos os moradores foram mortos, segundo o historiador persa Juvaini.', at: [58.8, 36.2], s: 'r' },
   { np: 1, t: 'Os cronistas da época falam em centenas de milhares de mortos em cada cidade. São números exagerados, mas a destruição foi real, e muitas cidades levaram séculos para se recuperar, ou nunca se recuperaram.', at: [61.83, 37.66], s: 'r', img: { i: 0 } },
   { t: 'Os artesãos costumavam ser poupados e levados à força para longe, para trabalhar para os novos senhores. Camponeses, mulheres e crianças não tinham para onde ir.', at: [59.15, 42.33], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/mongois/merv.jpg', fr: 'foto', tl: 'As ruínas de Merv', c: 'Camelos pastam nas ruínas de Merv, no atual Turcomenistão. Ao fundo, o mausoléu do sultão Sanjar, do século XII.', a: 'octopuzz, 2010 · CC BY 2.0, via Wikimedia Commons' }],
  cam: [61.5, 39.3, 15],
  lines: [{ k: 'r', n: 'Para Urgench', v: 'tropa', at: .5, p: [[66.96, 39.65], [62.5, 40.6], [59.15, 42.33]] }, { k: 'r', n: 'Para Merv e Nixapur', v: 'tropa', at: .4, p: [[66.96, 39.65], [63.5, 38.6], [61.83, 37.66], [58.8, 36.2]] }],
  marks: [{ p: [59.15, 42.33], n: 'Urgench', k: 'battle', at: 'l' }, { p: [61.83, 37.66], n: 'Merv', k: 'battle', at: 'r' }, { p: [58.8, 36.2], n: 'Nixapur', k: 'battle', at: 'l', b: 1 }, { p: [66.96, 39.65], n: 'Samarcanda', k: 'city', at: 'r' }]
 },
 {
  tt: [1227, 1235], y: '1227–1235', t: 'Uma capital na estepe',
  beats: [
   { t: 'Em 1227, durante uma nova guerra contra Xia Ocidental, Gêngis Khan morreu. A causa não se sabe: a _História Secreta_ conta que ele caiu do cavalo e ficou doente.', cam: [104.5, 42.8, 9], at: [106.27, 38.47], s: 'r' },
   { t: 'Antes de morrer, ele tinha escolhido o terceiro filho, Ogodei, como sucessor. Em 1229, uma assembleia confirmou Ogodei como Grande Khan.', at: [102.83, 47.2], s: 'r' },
   { np: 1, t: 'Ogodei mandou construir uma capital fixa, Karakorum, no centro da Mongólia, com muralhas terminadas em 1235. Ali chegavam embaixadores, mercadores e artesãos de todo o império.', at: [102.83, 47.2], s: 'r', img: { i: 0 } }
  ],
  img: [{ f: 'img/mongois/karakorum.jpg', fr: 'foto', tl: 'Uma tartaruga de pedra de Karakorum', c: 'Tartaruga de pedra perto das ruínas de Karakorum. Os estudiosos acham que marcava um dos limites da cidade. Ao fundo, o muro de um mosteiro construído séculos depois com pedras da antiga capital.', a: 'Frithjof Spangenberg, 2003 · CC BY-SA 2.5, via Wikimedia Commons' }],
  cam: [104.5, 42.8, 9],
  marks: [{ p: [106.27, 38.47], n: 'Xia Ocidental, 1227', k: 'battle', at: 'r' }]
 },
 {
  tt: [1236, 1242], y: '1236–1242', t: 'Até a Europa', nopin: 1,
  beats: [
   { t: 'Em 1236, um grande exército partiu para o oeste, comandado por Batu, neto de Gêngis Khan, e pelo general Subutai. Primeiro, venceram os povos do rio Volga.', cam: [36, 52, 6], at: [49.1, 54.98], s: 'r' },
   { t: 'Depois vieram os principados da Rus, os antepassados da Rússia e da Ucrânia de hoje: Riazan caiu em 1237, Vladimir em 1238 e Kiev em 1240.', at: [39.74, 54.63], s: 'r' },
   { np: 1, t: 'Em abril de 1241, com dois dias de diferença, os mongóis venceram um exército polonês e alemão em Legnica, na atual Polônia, e o exército do rei da Hungria em Mohi.', cam: [27, 50, 7], at: [16.16, 51.21], s: 'r', img: { i: 0 } },
   { t: 'Em 1242, de repente, voltaram para o leste. A explicação tradicional é que Ogodei tinha morrido em dezembro de 1241 e os chefes precisavam escolher o sucessor. Os historiadores ainda discutem se foi só isso.', at: [20.9, 47.95], s: 'l', img: { off: 1 } }
  ],
  img: [{ f: 'img/mongois/legnica.jpg', fr: 'quadro', tl: 'A batalha de Legnica', c: 'A batalha de Legnica, de 1241, desenhada mais de cem anos depois num livro sobre santa Edwiges, mãe do duque Henrique, que morreu na batalha.', a: '_Lenda de Santa Edwiges_, 1353 · Museu J. Paul Getty · domínio público, via Wikimedia Commons' }],
  cam: [36, 52, 6],
  lines: [{ k: 'r', n: 'Exército de Batu', v: 'tropa', at: .4, arrow: false, p: [[56, 52], [49.1, 54.98], [39.74, 54.63], [40.4, 56.13], [36, 53], [30.52, 50.45]] }, { k: 'r', n: 'Para a Polônia', v: 'tropa', at: .5, b: 2, p: [[30.52, 50.45], [24, 50.6], [16.16, 51.21]] }, { k: 'r', n: 'Para a Hungria', v: 'tropa', at: .5, b: 2, p: [[30.52, 50.45], [24.5, 48.5], [20.9, 47.95]] }],
  marks: [{ p: [49.1, 54.98], n: 'Bulgária do Volga', k: 'city', at: 'r' }, { p: [39.74, 54.63], n: 'Riazan, 1237', k: 'battle', at: 'r', b: 1 }, { p: [40.4, 56.13], n: 'Vladimir, 1238', k: 'battle', at: 'r', b: 1 }, { p: [30.52, 50.45], n: 'Kiev, 1240', k: 'battle', at: 'r', b: 1 }, { p: [16.16, 51.21], n: 'Legnica, 1241', k: 'battle', at: 'l', b: 2 }, { p: [20.9, 47.95], n: 'Mohi, 1241', k: 'battle', at: 'b', b: 2 }]
 },
 {
  tt: [1256, 1260], y: '1256–1260', t: 'O fim de Bagdá', nopin: 1,
  beats: [
   { t: 'Outro neto de Gêngis Khan, Hulegu, partiu para o Oriente Médio. Seu alvo era Bagdá, capital do [[califado|governo dos califas, considerados sucessores do profeta Maomé e chefes de muitos muçulmanos]] abássida e uma das maiores cidades do mundo.', cam: [50, 35, 6], at: [44.37, 33.31], s: 'r' },
   { t: 'Em fevereiro de 1258, depois de um cerco curto, Bagdá caiu e foi saqueada por dias. O último califa foi morto; os relatos sobre como ele morreu são diferentes.', cam: [44.37, 33.6, 22], at: [44.37, 33.31], s: 'r', img: { i: 0 } },
   { np: 1, t: 'Em 1260, um exército mongol entrou na Síria. Em Ain Jalut, no atual Israel, foi vencido pelos mamelucos, soldados que governavam o Egito. Foi a primeira grande derrota mongol, e o avanço para oeste parou.', cam: [42, 34, 8], at: [35.35, 32.55], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/mongois/bagda.jpg', fr: 'quadro', tl: 'O cerco de Bagdá', c: 'Os mongóis cercam Bagdá em 1258, numa pintura persa feita uns 170 anos depois.', a: 'Sayf al-Vahidi e outros, Herat, c. 1430 · domínio público, via Wikimedia Commons' }],
  cam: [50, 35, 6],
  lines: [{ k: 'r', n: 'Exército de Hulegu', v: 'tropa', at: .6, p: [[66.96, 39.65], [61.5, 37.5], [56, 36.5], [51.4, 35.7], [47, 34.5], [44.37, 33.31]] }, { k: 'r', n: 'Para a Síria', v: 'tropa', at: .6, b: 2, p: [[44.37, 33.31], [40, 35.8], [37.2, 36.2], [36.3, 33.5], [35.35, 32.55]] }],
  marks: [{ p: [44.37, 33.31], n: 'Bagdá, 1258', k: 'battle', at: 'r' }, { p: [35.35, 32.55], n: 'Ain Jalut, 1260', k: 'battle', at: 'l', b: 2 }]
 },
 {
  tt: [1260, 1294], y: '1260–1294', t: 'Kublai, imperador da China', nopin: 1,
  beats: [
   { t: 'Em 1260, outro neto, Kublai, tornou-se Grande Khan, depois de uma guerra contra o próprio irmão. Ele governou a partir da China e, em 1271, fundou ali uma nova dinastia, a Yuan.', cam: [116, 34.5, 7], at: [116.4, 39.9], s: 'r', img: { i: 0 } },
   { t: 'A capital passou a ser Dadu, onde hoje fica Pequim. Os mongóis levaram anos para vencer o império Song, no sul da China: a cidade de Xiangyang resistiu a um cerco de 1268 a 1273.', at: [112.1, 32.0], s: 'r', img: { off: 1 } },
   { np: 1, t: 'Em 1279, a última frota Song foi destruída em Yamen, perto de onde hoje fica Hong Kong. Pela primeira vez, toda a China era governada por estrangeiros. O mapa mostra o mundo nesse ano.', hist: 1279, cam: [113, 26.5, 8], at: [113.1, 22.2], s: 'r' },
   { t: 'Kublai tentou conquistar o Japão duas vezes, em 1274 e em 1281, com navios saídos da Coreia e, na segunda vez, também do sul da China. Em 1281, um tufão afundou boa parte da frota; em 1274, a frota também voltou com perdas, talvez por uma tempestade.', hist: 0, cam: [127.5, 35, 9], at: [130.35, 33.62], s: 'l', img: { i: 1 } },
   { t: 'Os japoneses viram nesses ventos uma ajuda dos deuses: o “vento divino”, em japonês kamikaze.', at: [130.35, 33.62], s: 'l', img: { off: 1 } }
  ],
  img: [{ f: 'img/mongois/kublai.jpg', fr: 'quadro', tl: 'Kublai Khan', c: 'Retrato de Kublai Khan feito depois da morte dele, que o mostra mais jovem do que era.', a: 'Atribuído a Anige (Araniko), c. 1294 · Museu do Palácio Nacional, Taipé · domínio público, via Wikimedia Commons' }, { f: 'img/mongois/japao.jpg', fr: 'quadro', tl: 'Samurais contra os mongóis', c: 'Samurais japoneses sobem num navio mongol em 1281, num rolo pintado a pedido de um dos guerreiros que lutaram.', a: 'Rolo das invasões mongóis, encomendado por Takezaki Suenaga, c. 1293 · Museu das Coleções Imperiais, Tóquio · domínio público, via Wikimedia Commons' }],
  cam: [116, 34.5, 7],
  lines: [{ k: 'r', n: 'Conquista do sul da China', v: 'tropa', at: .5, b: 1, p: [[116.4, 39.9], [114.5, 35], [112.1, 32.0], [114.3, 30.6], [118.8, 32.05], [120.2, 30.25], [117, 25], [113.1, 22.2]] }, { k: 'w', n: 'Frota contra o Japão', v: 'nau', at: .5, b: 3, p: [[128.57, 35.2], [129.3, 34.4], [130.35, 33.62]] }],
  marks: [{ p: [116.4, 39.9], n: 'Dadu (hoje Pequim)', k: 'cap', at: 'r' }, { p: [112.1, 32.0], n: 'Xiangyang, 1268–1273', k: 'battle', at: 'l', b: 1 }, { p: [113.1, 22.2], n: 'Yamen, 1279', k: 'battle', at: 'l', b: 2 }, { p: [130.35, 33.62], n: 'Baía de Hakata', k: 'city', at: 'r', b: 3 }]
 },
 {
  kind: 'epi', y: '1260–hoje', t: 'Quatro canatos e uma estrada aberta',
  beats: [
   { t: 'Depois de 1260, o império se partiu em quatro [[canatos|reinos governados por um khan]]: a Horda Dourada, na Rússia; o de Chagatai, na Ásia Central; o Ilcanato, na Pérsia; e a China dos Yuan. O mapa mostra 1279.', cam: [80, 45, 1.6], at: [80, 45], s: 'b', hist: 1279 },
   { t: 'Com tudo sob um mesmo poder, a Rota da Seda ficou mais segura. Havia postos de cavalos para os mensageiros e salvo-condutos para viajantes, como o veneziano Marco Polo, que disse ter vivido anos na corte de Kublai.', at: [100, 40], s: 'b', img: { i: 0 } },
   { np: 1, t: 'Pelas mesmas estradas viajavam também doenças. Um estudo de 2022 achou a bactéria da peste em túmulos de 1338 no atual Quirguistão; dali, ela provavelmente seguiu pelas rotas de comércio até a Europa.', at: [76, 42.5], s: 'b', img: { off: 1 } },
   { ask: 1, hist: 0, cam: [80, 45, 1.6] },
   { np: 1, t: 'Os mongóis venceram porque Gêngis Khan uniu as tribos sob um comando só e criou um exército organizado, rápido e disciplinado. Usaram engenheiros dos povos vencidos, o terror fez muitas cidades se renderem, e os inimigos estavam divididos.', at: [104, 46.5], s: 'b' },
   { t: 'E o império se partiu porque não havia regra clara para escolher o Grande Khan: cada morte trazia uma briga entre parentes. Os netos, espalhados por terras distantes, foram adotando as religiões e os costumes dos povos que governavam.', at: [80, 45], s: 'b' }
  ],
  img: [{ f: 'img/mongois/polo.jpg', fr: 'quadro', tl: 'Os Polo na corte de Kublai', c: 'Kublai Khan entrega aos irmãos Polo, pai e tio de Marco, uma placa de ouro que servia de salvo-conduto, num livro francês feito mais de cem anos depois. Parte do relato de Marco Polo é discutida até hoje.', a: '_Livro das Maravilhas_, c. 1410–1412 · Biblioteca Nacional da França · domínio público, via Wikimedia Commons' }],
  quiz: [
   { q: 'Por que Gêngis Khan espalhou as tribos vencidas por grupos novos do exército?', o: ['Para quebrar as velhas lealdades e fazer todos obedecerem a ele', 'Para que cada tribo aprendesse a língua das outras', 'Porque as tribos pediram'], a: 0, e: 'Misturando as tribos em grupos de 10, 100, 1.000 e 10.000, ele fez a lealdade principal ser ao chefe do grupo e ao khan, e não ao clã.' },
   { q: 'O que levou os mongóis à guerra contra o império de Corásmia?', o: ['Uma disputa por cavalos', 'A morte de uma caravana de mercadores em Otrar e o castigo aos embaixadores', 'Um terremoto na Mongólia'], a: 1, e: 'Em 1218, o governador de Otrar mandou matar uns 450 mercadores enviados por Gêngis Khan. O xá ainda mandou matar o chefe dos embaixadores.' },
   { q: 'Por que o império mongol se dividiu?', o: ['Porque perdeu todas as batalhas', 'Porque a peste matou todos os mongóis', 'Porque não havia regra clara para escolher o Grande Khan, e os netos brigaram entre si'], a: 2, e: 'Cada morte de um Grande Khan trazia uma disputa. Depois de 1260, o império se partiu em quatro canatos.' }
  ],
  cam: [80, 45, 1.6],
  marks: [{ p: [102.83, 47.2], n: 'Karakorum', k: 'cap', at: 'r' }, { p: [76, 42.5], n: 'Túmulos com peste, 1338', k: 'city', at: 'b', b: 2, out: 3 }]
 }
 ]
},
/* O Muro de Berlim: datas e números da Fundação do Muro de Berlim (Stiftung Berliner Mauer) e do Centro de Pesquisa de História Contemporânea de Potsdam (ZZF); o traçado do muro no mapa é aproximado. */
{
 id: 'muro', cover: 'img/capas/muro.jpg', thumb: 'img/capas/muro-p.jpg', group: 'Impérios, guerras e revoluções', y0: 1961,
 som: ['calmo', 'triste', 'viagem', 'misterio', 'tenso', 'tenso', 'triste', 'epico', 'epico', 'calmo'],
 title: 'O Muro de Berlim',
 period: '1945–1990',
 place: 'Berlim, Alemanha',
 lead: 'Durante 28 anos, um muro cortou uma cidade ao meio e virou o símbolo da Guerra Fria. Em 9 de novembro de 1989, numa só noite, ele se abriu.',
 ask: 'Por que um país construiu um muro no meio de uma cidade, e por que, depois de 28 anos, ele se abriu numa única noite?',
 pin: { p: [13.40, 52.52], n: 'Berlim' },
 legend: { s: 'Muro de Berlim (traçado aproximado)', r: 'Ponte aérea, 1948–1949', w: 'Fuga pela Hungria, 1989' },
 sources: 'Fundação do Muro de Berlim (Stiftung Berliner Mauer), _Die Todesopfer an der Berliner Mauer 1961–1989_ (2009, atualizado); Frederick Taylor, _The Berlin Wall_ (2006); Mary Elise Sarotte, _The Collapse_ (2014); Hope Harrison, _Driving the Soviets up the Wall_ (2003).',
 steps: [
 {
  kind: 'intro', y: 'hoje', t: 'Uma linha no chão', nopin: 1,
  beats: [
   { t: 'Berlim, a capital da Alemanha, tem uns 3,8 milhões de habitantes. Em várias ruas do centro, uma fileira dupla de pedras no chão atravessa calçadas e avenidas.', cam: [13.37, 52.51, 380], at: [13.39, 52.52], s: 'r' },
   { t: 'Essas pedras marcam onde ficava um muro. De 1961 a 1989, ele cercou a parte oeste da cidade e separou vizinhos, amigos e famílias.', at: [13.377, 52.516], s: 'r', img: { i: 0 } },
   { np: 1, t: 'Para entender por que alguém construiria um muro no meio de uma cidade, é preciso voltar ao fim da Segunda Guerra Mundial.', at: [13.39, 52.52], s: 'r', img: { off: 1 } },
   { ask: 1 }
  ],
  img: [{ f: 'img/muro/hoje.jpg', fr: 'foto', tl: 'Um trecho que ficou de pé', c: 'Um dos poucos trechos do muro que ainda estão no lugar, em Berlim, em 2024. Os buracos foram feitos por gente que levou pedaços de lembrança.', a: 'BindiS, 2024 · CC0, via Wikimedia Commons' }],
  cam: [13.37, 52.51, 380],
  zones: [WB(1), LBL('Berlim Oriental', [13.52, 52.53], 1)],
  lines: [{ k: 's', n: 'Onde ficava o muro', at: .55, arrow: false, b: 1, p: MURO }],
  marks: [{ p: [13.377, 52.516], n: 'Portão de Brandenburgo', k: 'star', at: 'l', b: 1 }]
 },
 {
  tt: 1945, y: '1945', t: 'Uma cidade dividida em quatro', nopin: 1, hist: 1945,
  beats: [
   { t: 'Em maio de 1945, a Alemanha nazista perdeu a guerra. Berlim, a capital, estava em ruínas depois de anos de bombardeios e de uma batalha nas ruas.', cam: [12, 51.5, 7], at: [13.40, 52.52], s: 'r', img: { i: 0 } },
   { t: 'Os vencedores (Estados Unidos, União Soviética, Reino Unido e França) dividiram a Alemanha em quatro zonas de ocupação, uma para cada país. Berlim ficou dentro da zona soviética, a uns 160 km da zona dos outros três.', at: [12.5, 51.8], s: 'r', img: { off: 1 } },
   { np: 1, t: 'Por ser a capital, a cidade também foi dividida em quatro partes, chamadas setores. Os setores americano, britânico e francês, a oeste, formavam o que depois seria chamado de Berlim Ocidental.', hist: 0, cam: [13.37, 52.5, 380], at: [13.29, 52.5], s: 'r' }
  ],
  img: [{ f: 'img/muro/ruinas.jpg', fr: 'foto', tl: 'Berlim em ruínas', c: 'Prédios e carros destruídos numa rua de Berlim, em fevereiro de 1945, três meses antes do fim da guerra.', a: 'Autor desconhecido, 1945 · Arquivo Federal da Alemanha (Bundesarchiv), Bild 183-J31347 · CC BY-SA 3.0 DE, via Wikimedia Commons' }],
  cam: [12, 51.5, 7],
  zones: [WB(2, [13.2, 52.43], 'Setores ocidentais (limite aproximado)'), LBL('Setor soviético', [13.5, 52.53], 2), LBL('Setor americano', [13.33, 52.46], 2), LBL('Setor britânico', [13.19, 52.51], 2), LBL('Setor francês', [13.29, 52.6], 2)],
  marks: [{ p: [13.40, 52.52], n: 'Berlim', k: 'cap', at: 'r', out: 2 }]
 },
 {
  tt: [1948, 1949], y: '1948–1949', t: 'Uma ponte no céu',
  dec: { b: 2, t: 'Como salvar uma cidade cercada?', quem: 'Harry Truman, presidente dos Estados Unidos, junho de 1948',
   c: 'Os soviéticos fecharam as estradas, os trilhos e os canais de Berlim Ocidental. Lá dentro há mais de 2 milhões de pessoas, com comida para poucas semanas. Um tiro errado pode começar uma terceira guerra mundial.',
   o: [{ t: 'Sair de Berlim e deixar a cidade para os soviéticos', r: 'Evitaria a guerra. Mas abandonaria milhões de pessoas e mostraria que o bloqueio funciona.' },
    { t: 'Mandar um comboio armado abrir a estrada', r: 'Era a proposta do general Lucius Clay, que comandava os americanos na Alemanha. Se os soviéticos atirassem, começaria uma guerra.' },
    { t: 'Levar tudo de avião', r: 'Ninguém tinha abastecido uma cidade desse tamanho pelo ar. No próprio governo, muita gente achava impossível.' }],
   a: 2, w: 'Truman escolheu os aviões: não recuava e deixava para os soviéticos a decisão de atirar primeiro. Eles não atiraram.', f: 'Truman Library e Departamento de Estado dos EUA, The Berlin Airlift' }, nopin: 1,
  beats: [
   { t: 'Logo os vencedores brigaram. De um lado, os Estados Unidos e seus aliados; do outro, a União Soviética, governada por comunistas. Começava a [[Guerra Fria|disputa de 1947 a 1991 entre os Estados Unidos e a União Soviética, sem guerra direta entre os dois]].', cam: [11, 52, 9], at: [13.40, 52.52], s: 'r' },
   { t: 'Em junho de 1948, os aliados ocidentais criaram uma moeda nova nas suas zonas. Em resposta, os soviéticos fecharam as estradas, os trilhos e os canais que levavam a Berlim Ocidental.', at: [13.40, 52.52], s: 'r' },
   { np: 1, t: 'Os aliados decidiram abastecer a cidade pelo ar. Durante quase um ano, aviões dos Estados Unidos e do Reino Unido pousaram em Berlim a cada poucos minutos, levando comida, remédios e carvão.', at: [11.5, 51.5], s: 'l', img: { i: 0 } },
   { t: 'Foram cerca de 278 mil voos e 2,3 milhões de toneladas de carga. Em maio de 1949, os soviéticos desistiram do bloqueio.', at: [13.40, 52.47], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/muro/c54.jpg', fr: 'foto', tl: 'Crianças olham um avião da ponte aérea', c: 'Crianças de Berlim assistem a um avião americano chegar ao aeroporto de Tempelhof, em 1948.', a: 'Henry Ries, Força Aérea dos EUA, 1948 · domínio público, via Wikimedia Commons' }],
  cam: [11, 52, 9],
  lines: [{ k: 'r', n: 'Ponte aérea', v: 'aviao', at: .5, b: 2, p: [[8.57, 50.03], [10.5, 51.0], [12.0, 51.8], [13.40, 52.473]] }, { k: 'r', v: 'aviao', b: 2, p: [[9.44, 52.46], [11.3, 52.47], [13.138, 52.474]] }, { k: 'r', v: 'aviao', b: 2, p: [[9.99, 53.63], [11.6, 53.1], [13.287, 52.56]] }],
  marks: [{ p: [13.40, 52.52], n: 'Berlim', k: 'cap', at: 'r' }, { p: [8.57, 50.03], n: 'Frankfurt', k: 'city', at: 'l', b: 2 }, { p: [9.99, 53.63], n: 'Hamburgo', k: 'city', at: 'l', b: 2 }, { p: [9.44, 52.46], n: 'Wunstorf', k: 'city', at: 'l', b: 2 }]
 },
 {
  tt: [1949, 1961], y: '1949–1961', t: 'A porta que ficou aberta', nopin: 1,
  beats: [
   { t: 'Em 1949 nasceram dois países. No oeste, a República Federal da Alemanha, a Alemanha Ocidental, com capital em Bonn. No leste, a República Democrática Alemã, a Alemanha Oriental, comunista e aliada da União Soviética.', hist: 1960, cam: [11, 51.3, 7], at: [7.1, 50.74], s: 'l' },
   { t: 'Na Alemanha Oriental, o governo controlava a economia, a imprensa e as eleições. Em 1952, fechou a fronteira com o oeste. Mas, em Berlim, ainda dava para passar de um lado para o outro de metrô.', at: [13.40, 52.52], s: 'r' },
   { np: 1, t: 'Por essa porta, de 1949 a 1961, saíram cerca de 2,7 milhões de pessoas, segundo as estimativas. Muitas eram jovens, médicos, engenheiros e operários qualificados.', at: [13.40, 52.52], s: 'r' },
   { t: 'Em 15 de junho de 1961, o chefe da Alemanha Oriental, Walter Ulbricht, disse a jornalistas: “Ninguém tem a intenção de construir um muro.”', at: [13.40, 52.52], s: 'r', img: { i: 0 } }
  ],
  img: [{ f: 'img/muro/ulbricht.jpg', fr: 'foto', tl: 'Walter Ulbricht', c: 'Walter Ulbricht, de pé, na entrevista em que negou que haveria um muro. Dois meses depois, a construção começou.', a: 'Autor desconhecido, 15 de junho de 1961 · Bundesarchiv, Bild 183-83911-0002 · CC BY-SA 3.0 DE, via Wikimedia Commons' }],
  cam: [11, 51.3, 7],
  marks: [{ p: [7.1, 50.74], n: 'Bonn', k: 'cap', at: 'l' }, { p: [13.40, 52.52], n: 'Berlim', k: 'cap', at: 'r' }]
 },
 {
  tt: 1961, y: '13 de agosto de 1961', t: 'A noite do arame farpado', nopin: 1,
  beats: [
   { t: 'Na madrugada de domingo, 13 de agosto de 1961, soldados e policiais da Alemanha Oriental cercaram Berlim Ocidental com arame farpado. Ruas e linhas de metrô foram cortadas.', cam: [13.37, 52.51, 380], at: [13.33, 52.6], s: 'r' },
   { t: 'Nos dias seguintes, o arame virou um muro de blocos de concreto. Quem morava de um lado e trabalhava, estudava ou tinha a família do outro ficou separado de uma hora para a outra.', at: [13.445, 52.502], s: 'r', img: { i: 0 } },
   { np: 1, t: 'Na rua Bernauer, as casas eram do lado oriental, mas a calçada da frente era do lado ocidental. Moradores pularam das janelas para o oeste. Em 22 de agosto, Ida Siekmann, de 58 anos, morreu ao pular do seu apartamento.', cam: [13.395, 52.535, 1600], at: [13.393, 52.537], s: 'r', img: { off: 1 } },
   { t: 'O governo da Alemanha Oriental chamou o muro de “muralha de proteção antifascista”. Mas ele servia, sobretudo, para impedir que os próprios cidadãos fossem embora.', at: [13.393, 52.537], s: 'r' }
  ],
  img: [{ f: 'img/muro/familia.jpg', fr: 'foto', tl: 'Uma despedida no arame', c: 'Uma família se despede por cima do arame farpado, no fim de agosto de 1961, na esquina das ruas Bernauer e Schwedter.', a: 'Agência Central de Inteligência dos EUA (CIA), livreto _A City Torn Apart_, 1961 · domínio público, via Wikimedia Commons' }],
  cam: [13.37, 52.51, 380],
  zones: [WB(0), LBL('Berlim Oriental', [13.52, 52.53], 0)],
  lines: [{ k: 's', n: 'O muro (traçado aproximado)', at: .3, arrow: false, p: MURO }],
  marks: [{ p: [13.393, 52.537], n: 'Rua Bernauer', k: 'city', at: 'r', b: 2 }]
 },
 {
  tt: [1961, 1963], y: '1961–1963', t: 'Tanques frente a frente', nopin: 1,
  beats: [
   { t: 'Os Estados Unidos protestaram, mas não derrubaram o muro: isso podia começar uma guerra com a União Soviética, e os dois tinham bombas atômicas.', cam: [13.37, 52.497, 900], at: [13.39, 52.507], s: 'r' },
   { t: 'Em outubro de 1961, uma briga sobre quem podia passar pela fronteira levou tanques americanos e soviéticos a ficar frente a frente no Checkpoint Charlie, um posto de passagem, por cerca de 16 horas. Depois, os dois lados recuaram.', cam: [13.39, 52.507, 2000], at: [13.3904, 52.5075], s: 'r', img: { i: 0 } },
   { np: 1, t: 'Em junho de 1963, o presidente americano John F. Kennedy visitou Berlim Ocidental. Diante de uma multidão enorme, disse em alemão: “Ich bin ein Berliner”, “eu sou um berlinense”.', cam: [13.37, 52.497, 900], at: [13.3443, 52.4851], s: 'l', img: { i: 1 } }
  ],
  img: [{ f: 'img/muro/tanque.jpg', fr: 'foto', tl: 'Um tanque americano no Checkpoint Charlie', c: 'Um tanque americano no Checkpoint Charlie em 1961, ano em que houve vários atritos ali entre americanos e a polícia da Alemanha Oriental.', a: 'Exército dos EUA, 1961 · domínio público, via Wikimedia Commons' }, { f: 'img/muro/jfk.jpg', fr: 'foto', tl: 'Kennedy em Berlim', c: 'A multidão diante da prefeitura de Schöneberg, em Berlim Ocidental, durante o discurso de John F. Kennedy, em 26 de junho de 1963.', a: 'Robert Knudsen, Casa Branca, 1963 · domínio público, via Wikimedia Commons' }],
  cam: [13.37, 52.497, 900],
  zones: [WB(0, [13.35, 52.5]), LBL('Berlim Oriental', [13.42, 52.515], 0)],
  lines: [{ k: 's', n: 'Muro', at: .62, arrow: false, p: MURO }],
  marks: [{ p: [13.3904, 52.5075], n: 'Checkpoint Charlie', k: 'battle', at: 'r', b: 1 }, { p: [13.3443, 52.4851], n: 'Discurso de Kennedy', k: 'star', at: 'l', b: 2 }]
 },
 {
  tt: [1961, 1989], y: '1961–1989', t: 'A faixa da morte', nopin: 1,
  beats: [
   { t: 'Com os anos, o muro cresceu. Cercava Berlim Ocidental por 155 km. Em muitos trechos eram dois muros, com uma faixa vazia no meio, cheia de holofotes, torres de vigia, cães e barreiras.', cam: [13.37, 52.51, 380], at: [13.15, 52.5], s: 'r', img: { i: 0 } },
   { t: 'Os guardas tinham ordem de atirar em quem tentasse fugir. Mesmo assim, cerca de 5 mil pessoas conseguiram passar, segundo as estimativas: por túneis, escondidas em carros ou pulando o muro.', at: [13.15, 52.5], s: 'r', img: { off: 1 } },
   { np: 1, t: 'Pelo menos 140 pessoas morreram no muro ou por causa dele, segundo a pesquisa da Fundação do Muro de Berlim. Uma delas foi Peter Fechter, de 18 anos, baleado em agosto de 1962.', cam: [13.393, 52.507, 2000], at: [13.3925, 52.5077], s: 'r' },
   { t: 'Ele ficou caído na faixa da morte por quase uma hora, sangrando, sem que ninguém o socorresse, diante de pessoas que olhavam do lado ocidental. Morreu ali.', at: [13.3925, 52.5077], s: 'r' }
  ],
  img: [{ f: 'img/muro/faixa.jpg', fr: 'foto', tl: 'A faixa da morte', c: 'A faixa entre os dois muros, com barreiras contra veículos e uma torre de vigia, perto da rua Friedrich, em 1977.', a: 'George Garrigues, 1977 · CC BY-SA 3.0, via Wikimedia Commons' }],
  cam: [13.37, 52.51, 380],
  zones: [WB(0), LBL('Berlim Oriental', [13.52, 52.53], 0)],
  lines: [{ k: 's', n: 'Muro, 155 km', at: .7, arrow: false, p: MURO }],
  marks: [{ p: [13.3925, 52.5077], n: 'Onde morreu Peter Fechter', k: 'city', at: 'r', b: 2 }]
 },
 {
  tt: [1985, 1989], y: '1985–1989', t: 'Rachaduras no bloco', nopin: 1,
  beats: [
   { t: 'Em 1985, Mikhail Gorbachev assumiu o governo da União Soviética, que estava em crise. Ele fez reformas e foi mostrando que não mandaria tanques para manter os governos comunistas aliados.', cam: [15.5, 50.2, 5.5], at: [13.40, 52.52], s: 'r' },
   { t: 'Em 1987, diante do Portão de Brandenburgo, o presidente americano Ronald Reagan pediu: “Senhor Gorbachev, derrube este muro!”', at: [13.40, 52.52], s: 'r', img: { i: 0 } },
   { np: 1, t: 'Em 1989, a Hungria, outro país comunista, começou a desmontar a cerca na fronteira com a Áustria. Milhares de alemães orientais foram para a Hungria como se fossem passar férias e fugiram por ali para o oeste.', cam: [17.6, 48.4, 16], at: [16.65, 47.76], s: 'r', img: { off: 1 } },
   { t: 'Na Alemanha Oriental, os protestos cresceram. Em Leipzig, em 9 de outubro, uns 70 mil marcharam pedindo liberdade. A polícia não atirou.', cam: [15.5, 50.2, 5.5], at: [12.37, 51.34], s: 'l', img: { i: 1 } }
  ],
  img: [{ f: 'img/muro/reagan.jpg', fr: 'foto', tl: 'Reagan no Portão de Brandenburgo', c: 'Ronald Reagan discursa diante do Portão de Brandenburgo, em 12 de junho de 1987. O muro passava logo atrás do palanque.', a: 'Autor desconhecido, 1987 · Arquivo Nacional dos EUA (NARA 198585) · domínio público, via Wikimedia Commons' }, { f: 'img/muro/leipzig.jpg', fr: 'foto', tl: 'Protesto em Leipzig', c: 'Manifestação de segunda-feira em Leipzig, em 23 de outubro de 1989, duas semanas depois da marcha de 9 de outubro.', a: 'Friedrich Gahlbeck, 1989 · Bundesarchiv, Bild 183-1989-1023-022 · CC BY-SA 3.0 DE, via Wikimedia Commons' }],
  cam: [15.5, 50.2, 5.5],
  lines: [{ k: 'w', n: 'Fuga pela Hungria', v: 'trem', at: .22, b: 2, p: [[13.40, 52.52], [13.74, 51.05], [14.42, 50.08], [16.6, 49.2], [17.11, 48.15], [19.04, 47.5], [16.65, 47.76], [16.37, 48.21]] }],
  marks: [{ p: [13.40, 52.52], n: 'Berlim', k: 'cap', at: 'r' }, { p: [19.04, 47.5], n: 'Budapeste', k: 'city', at: 'r', b: 2 }, { p: [16.65, 47.76], n: 'Fronteira aberta, perto de Sopron', k: 'star', at: 'b', b: 2 }, { p: [16.37, 48.21], n: 'Viena', k: 'city', at: 't', b: 2 }, { p: [12.37, 51.34], n: 'Leipzig', k: 'city', at: 'l', b: 3 }]
 },
 {
  tt: 1989, y: '9 de novembro de 1989', t: 'A noite em que o muro se abriu', nopin: 1,
  beats: [
   { t: 'Para acalmar o povo, o governo da Alemanha Oriental preparou uma lei nova, que facilitava as viagens ao exterior. Na noite de 9 de novembro, um dos chefes, Günter Schabowski, anunciou a novidade numa entrevista transmitida pela TV.', cam: [13.39, 52.53, 900], at: [13.392, 52.511], s: 'r', img: { i: 0 } },
   { t: 'Um jornalista perguntou quando a regra valia. Schabowski, que não tinha sido bem informado, olhou os papéis e respondeu: “imediatamente, sem demora”. Na verdade, a regra era para o dia seguinte.', at: [13.392, 52.511], s: 'r' },
   { np: 1, t: 'Milhares de pessoas foram para os postos de passagem. Na rua Bornholmer, por volta das 23h30, o oficial que comandava o posto, Harald Jäger, sem ordem dos chefes, mandou abrir a cancela.', at: [13.397, 52.5546], s: 'r', img: { off: 1 } },
   { t: 'Outros postos abriram em seguida. Gente do leste e do oeste se abraçou e subiu no muro diante do Portão de Brandenburgo. Ninguém levou tiro.', at: [13.377, 52.516], s: 'l', img: { i: 1 } }
  ],
  img: [{ f: 'img/muro/schab.jpg', fr: 'foto', tl: 'A entrevista de Schabowski', c: 'Jornalistas na entrevista de Günter Schabowski, ao fundo na mesa, na noite de 9 de novembro de 1989.', a: 'Thomas Lehmann, 1989 · Bundesarchiv, Bild 183-1989-1109-030 · CC BY-SA 3.0 DE, via Wikimedia Commons' }, { f: 'img/muro/nov.jpg', fr: 'foto', tl: 'O muro aberto', c: 'Um guarda da Alemanha Oriental em cima do muro já quebrado, diante do Portão de Brandenburgo, em novembro de 1989.', a: 'Stefan Richter, 1989 · CC BY-SA 3.0, via Wikimedia Commons' }],
  cam: [13.39, 52.53, 900],
  zones: [WB(0, [13.33, 52.535]), LBL('Berlim Oriental', [13.44, 52.53], 0)],
  lines: [{ k: 's', n: 'Muro', at: .1, arrow: false, p: MURO }],
  marks: [{ p: [13.392, 52.511], n: 'Entrevista de Schabowski', k: 'star', at: 'r' }, { p: [13.397, 52.5546], n: 'Posto da rua Bornholmer', k: 'city', at: 'r', b: 2 }, { p: [13.377, 52.516], n: 'Portão de Brandenburgo', k: 'city', at: 'l', b: 3 }]
 },
 {
  kind: 'epi', y: '1990–hoje', t: 'Uma cidade só de novo',
  beats: [
   { t: 'Em março de 1990, a Alemanha Oriental teve as primeiras eleições livres da sua história. Em 3 de outubro de 1990, os dois países se juntaram de novo numa Alemanha só.', hist: 1960, cam: [11, 51.3, 7], at: [13.40, 52.52], s: 'r' },
   { t: 'Quase todo o muro foi demolido. Hoje, pedaços dele estão em museus de vários países, e a linha de pedras no chão mostra onde ele passava.', hist: 0, cam: [13.37, 52.51, 380], at: [13.39, 52.52], s: 'r', img: { i: 0 } },
   { ask: 1, img: { off: 1 } },
   { np: 1, t: 'O muro foi construído porque a Alemanha Oriental estava perdendo a sua gente pela única porta aberta que restava, Berlim. Sem conseguir convencer as pessoas a ficar, o governo decidiu prendê-las.', at: [13.39, 52.52], s: 'r' },
   { t: 'E ele se abriu quando a União Soviética deixou de garantir os governos comunistas à força, quando milhares fugiram pela Hungria e protestaram nas ruas, e quando um anúncio confuso levou uma multidão aos portões numa só noite.', at: [13.39, 52.52], s: 'r' }
  ],
  img: [{ f: 'img/muro/aereo.jpg', fr: 'foto', tl: 'O muro visto do alto', c: 'Um trecho do muro e da faixa da morte visto de avião, em 1989. A faixa clara contorna um bairro de Berlim Ocidental.', a: 'Don Sutherland, Força Aérea dos EUA, 1989 · domínio público, via Wikimedia Commons' }],
  quiz: [
   { q: 'Por que a Alemanha Oriental construiu o muro em 1961?', o: ['Para se proteger de uma invasão dos Estados Unidos', 'Para impedir que os seus cidadãos continuassem fugindo para o oeste por Berlim', 'Para dividir a cidade entre os quatro vencedores da guerra'], a: 1, e: 'De 1949 a 1961, cerca de 2,7 milhões de pessoas deixaram a Alemanha Oriental, muitas por Berlim, onde ainda dava para passar.' },
   { q: 'Por que os aliados ocidentais abasteceram Berlim Ocidental de avião em 1948 e 1949?', o: ['Porque os soviéticos fecharam as estradas, os trilhos e os canais para a cidade', 'Porque o aeroporto era mais barato que os trens', 'Porque a cidade era uma ilha'], a: 0, e: 'Os soviéticos bloquearam os caminhos por terra e por água. Durante quase um ano, a cidade foi abastecida por uma ponte aérea.' },
   { q: 'O que fez as multidões irem aos postos do muro na noite de 9 de novembro de 1989?', o: ['Uma ordem dos Estados Unidos', 'A notícia de que a União Soviética tinha acabado', 'O anúncio de Schabowski, na TV, de que as viagens estavam liberadas “imediatamente”'], a: 2, e: 'Schabowski se enganou sobre quando a regra valia. Milhares foram aos postos, e os guardas acabaram abrindo as cancelas.' }
  ],
  cam: [11, 51.3, 7],
  lines: [{ k: 's', n: 'Onde ficava o muro', at: .55, arrow: false, b: 1, p: MURO }],
  marks: [{ p: [13.40, 52.52], n: 'Berlim, capital da Alemanha unida', k: 'cap', at: 'r', out: 1 }]
 }
 ]
},
/* Rússia e Ucrânia: números da ONU (ACNUR e Alto Comissariado para os Direitos Humanos), da Equipe Conjunta de Investigação do MH17 e de jornais; o conto foi escrito em dezembro de 2026 e as áreas no mapa são aproximadas. */
{
 id: 'ucrania', upd: 'dezembro de 2026', cover: 'img/capas/ucrania.jpg', thumb: 'img/capas/ucrania-p.jpg', group: 'Geopolítica hoje', y0: 2022,
 som: ['misterio', 'calmo', 'calmo', 'tenso', 'tenso', 'tenso', 'guerra', 'triste', 'tenso', 'calmo'],
 title: 'Rússia e Ucrânia',
 period: '1991–2026',
 place: 'Ucrânia',
 lead: 'Por que a Rússia anexou a Crimeia em 2014 e invadiu a Ucrânia em 2022? A resposta passa pelo fim da União Soviética, pela OTAN, pelo gás e pelo mar Negro.',
 ask: 'Por que a Rússia tomou a Crimeia em 2014 e invadiu a Ucrânia em 2022, e por que essa guerra é tão difícil de terminar?',
 pin: { p: [30.52, 50.45], n: 'Kiev' },
 legend: { s: 'Ataques russos, 2022', w: 'Contra-ataques ucranianos e fuga de refugiados', d: 'Gasodutos (simplificado)' },
 sources: 'Serhii Plokhy, _The Gates of Europe_ (2015) e _The Russo-Ukrainian War_ (2023); Assembleia Geral da ONU, resolução 68/262 (2014); Equipe Conjunta de Investigação do MH17 (2016–2023); ACNUR, dados sobre refugiados da Ucrânia; Alto Comissariado da ONU para os Direitos Humanos, relatórios sobre vítimas civis (2022–2025).',
 steps: [
 {
  kind: 'intro', y: 'hoje', t: 'Uma guerra na Europa', nopin: 1,
  beats: [
   { t: 'A Ucrânia é o maior país que fica inteiro dentro da Europa. Antes de 2022, tinha uns 41 milhões de habitantes. A capital é Kiev, ou Kyiv, como se escreve em ucraniano.', cam: [32, 48.6, 9], at: [30.52, 50.45], s: 'l' },
   { t: 'Em 24 de fevereiro de 2022, a vizinha Rússia invadiu o país. Começava a maior guerra na Europa desde a Segunda Guerra Mundial.', at: [36, 50], s: 'r', img: { i: 0 } },
   { np: 1, t: 'Este conto foi escrito em dezembro de 2026. Até ali, a guerra não tinha terminado e as conversas de paz continuavam; o que aconteceu depois pode ter mudado esta história.', at: [32, 48.6], s: 'r', img: { off: 1 } },
   { ask: 1 }
  ],
  img: [{ f: 'img/ucrania/maidan.jpg', fr: 'foto', tl: 'O centro de Kiev', c: 'A praça da Independência, o Maidan, no centro de Kiev, em 2018, quatro anos antes da invasão.', a: 'Andrew Milligan, 2018 · CC BY 2.0, via Wikimedia Commons' }],
  cam: [32, 48.6, 9], hl: ['UKR'],
  marks: [{ p: [30.52, 50.45], n: 'Kiev', k: 'cap', at: 'l' }]
 },
 {
  tt: [882, 1991], y: 'séculos IX–XX', t: 'Uma origem disputada', nopin: 1,
  beats: [
   { t: 'Por volta do século IX, em torno de Kiev, nasceu um reino de povos eslavos, a Rus de Kiev. Hoje, russos, ucranianos e bielorrussos dizem que ela é a origem dos seus povos.', hist: 1000, cam: [33, 52, 6], at: [30.52, 50.45], s: 'l', img: { i: 0 } },
   { t: 'Depois, as terras da Ucrânia foram disputadas por vizinhos: a Polônia e a Lituânia, o Império Otomano e o Império Russo, que dominou a maior parte delas a partir do século XVIII. O mapa mostra 1783.', hist: 1783, at: [32, 48.5], s: 'r', img: { off: 1 } },
   { np: 1, t: 'Em 1922, a Ucrânia virou uma das repúblicas da União Soviética, governada de Moscou. Em 1932 e 1933, a política soviética de tomar as colheitas causou uma fome que matou milhões de ucranianos: o Holodomor. A Ucrânia e dezenas de países a consideram um genocídio.', hist: 1938, at: [33, 49], s: 'r' }
  ],
  img: [{ f: 'img/ucrania/sofia.jpg', fr: 'foto', tl: 'Santa Sofia de Kiev', c: 'A catedral de Santa Sofia, em Kiev, começada no século XI, no tempo da Rus de Kiev. O prédio foi reformado muitas vezes depois.', a: 'Kachurovska, 2021 · CC BY-SA 4.0, via Wikimedia Commons' }],
  cam: [33, 52, 6],
  marks: [{ p: [30.52, 50.45], n: 'Kiev', k: 'cap', at: 'l' }, { p: [37.62, 55.75], n: 'Moscou', k: 'cap', at: 'r', b: 2 }]
 },
 {
  tt: [1991, 1997], y: '1991–1997', t: 'Um país novo e armas para entregar', nopin: 1,
  beats: [
   { t: 'Em 1991, a União Soviética se desfez em 15 países. Num referendo em dezembro, mais de 90% dos ucranianos votaram pela independência. Na Crimeia, a maioria também votou a favor, com uns 54%.', cam: [33, 48, 9], at: [30.52, 50.45], s: 'l', img: { i: 0 } },
   { t: 'A Ucrânia herdou milhares de armas nucleares soviéticas. Na época, era o terceiro maior arsenal atômico do mundo.', at: [30.52, 50.45], s: 'l', img: { off: 1 } },
   { np: 1, t: 'Em 1994, num acordo assinado em Budapeste, na Hungria, ela entregou essas armas. Em troca, a Rússia, os Estados Unidos e o Reino Unido se comprometeram a respeitar as fronteiras da Ucrânia.', at: [30.52, 50.45], s: 'l' },
   { t: 'A frota russa do mar Negro continuou na base de Sebastopol, na Crimeia, que a Rússia alugou da Ucrânia num acordo de 1997.', at: [33.52, 44.62], s: 'r' }
  ],
  img: [{ f: 'img/ucrania/cedula.jpg', fr: 'doc', tl: 'A cédula de 1991', c: 'A cédula do referendo de 1º de dezembro de 1991. Ela pergunta: “Você confirma o Ato de Proclamação da Independência da Ucrânia?”', a: 'Parlamento da Ucrânia (Verkhovna Rada), 1991 · domínio público, via Wikimedia Commons' }],
  cam: [33, 48, 9], hl: ['UKR'],
  marks: [{ p: [30.52, 50.45], n: 'Kiev', k: 'cap', at: 'l' }, { p: [33.52, 44.62], n: 'Sebastopol, base da frota russa', k: 'city', at: 'r', b: 3 }]
 },
 {
  tt: [1999, 2009], y: '1999–2009', t: 'Entre o leste e o oeste', nopin: 1,
  beats: [
   { t: 'Depois da Guerra Fria, países do leste da Europa que tinham sido dominados pelos soviéticos entraram na [[OTAN|aliança militar criada em 1949 pelos Estados Unidos e por países da Europa; um ataque a um membro é tratado como ataque a todos]]. No mapa: em azul-escuro, os membros de antes; em roxo, os que entraram depois de 1997.', cam: [24, 52, 4.5], at: [21, 52], s: 'l' },
   { t: 'O governo russo, chefiado por Vladimir Putin desde 2000, dizia que isso era uma ameaça. Em 2007, num discurso em Munique, na Alemanha, Putin criticou duramente a expansão da aliança.', at: [37.62, 55.75], s: 'r', img: { i: 0 } },
   { np: 1, t: 'Em 2008, numa reunião em Bucareste, a OTAN declarou que a Ucrânia e a Geórgia seriam membros um dia, sem marcar data. Meses depois, a Rússia entrou em guerra com a Geórgia.', at: [43.5, 42.2], s: 'r', img: { off: 1 } },
   { t: 'Havia também o gás. Os gasodutos que levavam gás russo para a Europa passavam pela Ucrânia. Em brigas sobre preços e dívidas, a Rússia cortou o gás em 2006 e em 2009, no meio do inverno.', cam: [30, 50, 6], at: [30.5, 49.6], s: 'r' }
  ],
  img: [{ f: 'img/ucrania/putin.jpg', fr: 'foto', tl: 'Putin em Munique', c: 'Vladimir Putin no discurso de 10 de fevereiro de 2007, na Conferência de Segurança de Munique.', a: 'Kai Mörk, 2007 · CC BY 3.0 DE, via Wikimedia Commons' }],
  cam: [24, 52, 4.5],
  hl: [...['GBR', 'FRA', 'DEU', 'ITA', 'NLD', 'BEL', 'LUX', 'DNK', 'NOR', 'ISL', 'PRT', 'ESP', 'GRC', 'TUR'].map(id => ({ id, k: 'r', out: 3 })), ...['POL', 'CZE', 'HUN', 'BGR', 'EST', 'LVA', 'LTU', 'ROU', 'SVK', 'SVN', 'ALB', 'HRV'].map(id => ({ id, k: 'o', out: 3 })), { id: 'GEO', k: 's', b: 2, out: 3 }],
  lines: [{ k: 'd', n: 'Gasodutos (simplificado)', arrow: false, at: .5, b: 3, p: [[40, 50.5], [36, 50.3], [30.5, 49.6], [26, 49.2], [22.3, 48.6], [19, 48.4]] }, { k: 'd', arrow: false, b: 3, p: [[36, 50.3], [33, 48], [29.8, 47.0], [28.2, 45.5]] }],
  marks: [{ p: [37.62, 55.75], n: 'Moscou', k: 'cap', at: 'r' }, { p: [26.1, 44.43], n: 'Bucareste, 2008', k: 'star', at: 'r', b: 2, out: 3 }]
 },
 {
  tt: [2013, 2014], y: '2013–2014', t: 'A praça da Independência', nopin: 1,
  beats: [
   { t: 'Em novembro de 2013, o presidente ucraniano Viktor Yanukovych, próximo da Rússia, desistiu de assinar um acordo com a União Europeia. Milhares de pessoas foram protestar na praça da Independência, o Maidan, em Kiev.', cam: [32.5, 49.6, 8], at: [30.52, 50.45], s: 'r', img: { i: 0 } },
   { t: 'Os protestos duraram meses, e a polícia tentou desfazê-los à força. Em fevereiro de 2014, policiais e atiradores abriram fogo: mais de cem pessoas morreram, a maioria manifestantes.', at: [30.52, 50.45], s: 'r', img: { off: 1 } },
   { np: 1, t: 'Yanukovych fugiu de Kiev, e o parlamento o tirou do cargo. Dias depois, ele reapareceu em Rostov do Don, na Rússia. O governo russo chamou a queda dele de golpe. Os manifestantes e o novo governo chamaram de revolução.', at: [39.72, 47.23], s: 'l' }
  ],
  img: [{ f: 'img/ucrania/euromaidan.jpg', fr: 'foto', tl: 'Os protestos do Maidan', c: 'Manifestantes de capacete frente a policiais em Kiev, na madrugada de 2 de dezembro de 2013.', a: 'Ilya, 2013 · CC BY-SA 3.0, via Wikimedia Commons' }],
  cam: [32.5, 49.6, 8], hl: ['UKR'],
  marks: [{ p: [30.52, 50.45], n: 'Maidan, em Kiev', k: 'star', at: 'l' }, { p: [39.72, 47.23], n: 'Rostov do Don, Rússia: Yanukovych reaparece', k: 'city', at: 'b', b: 2 }]
 },
 {
  tt: [2014, 2021], y: '2014–2021', t: 'A Crimeia e o Donbas', nopin: 1,
  beats: [
   { t: 'Dias depois, soldados sem identificação no uniforme tomaram prédios e bases na Crimeia. Em abril, Putin admitiu que eram militares russos.', cam: [34.3, 45.4, 22], at: [34.32, 44.84], s: 'r', img: { i: 0 } },
   { t: 'Em março de 2014, um referendo feito sob ocupação, sem observadores independentes, aprovou a união com a Rússia, que anexou a península. A Assembleia Geral da ONU declarou o referendo inválido: 100 países votaram a favor, 11 contra e 58 se abstiveram, entre eles o Brasil.', at: [34.1, 45.3], s: 'r', img: { off: 1 } },
   { np: 1, t: 'Em abril, no Donbas, as regiões de Donetsk e Luhansk, no leste, grupos armados apoiados pela Rússia tomaram cidades. Começou uma guerra com o exército ucraniano.', cam: [37.5, 48, 13], at: [38.6, 48.3], s: 'r' },
   { t: 'Em julho de 2014, um avião de passageiros, o voo MH17, foi derrubado ali, e 298 pessoas morreram. Uma investigação internacional concluiu que o míssil veio de uma unidade do exército russo. A Rússia nega.', at: [38.65, 48.13], s: 'r' },
   { t: 'Acordos assinados em Minsk, na Bielorrússia, diminuíram os combates, mas não os acabaram. Até 2021, cerca de 14 mil pessoas tinham morrido, segundo a ONU.', at: [38.6, 48.3], s: 'r' }
  ],
  img: [{ f: 'img/ucrania/crimeia.jpg', fr: 'foto', tl: 'Soldados sem insígnias', c: 'Soldados sem identificação diante de uma base ucraniana em Perevalne, na Crimeia, em 9 de março de 2014.', a: 'Anton Holoborodko, 2014 · CC BY-SA 3.0, via Wikimedia Commons' }],
  cam: [34.3, 45.4, 22],
  zones: [{ poly: CRIMEIA, k: 's', n: 'Crimeia, anexada pela Rússia em 2014', lab: [34.2, 45.75] }, { poly: DONBAS14, k: 's', n: 'Áreas separatistas, 2014–2022 (aproximado)', lab: [38.9, 48.95], b: 2 }],
  marks: [{ p: [33.52, 44.62], n: 'Sebastopol', k: 'city', at: 'l' }, { p: [37.8, 48.0], n: 'Donetsk', k: 'city', at: 'l', b: 2 }, { p: [39.31, 48.57], n: 'Luhansk', k: 'city', at: 'r', b: 2 }, { p: [38.65, 48.13], n: 'Queda do MH17', k: 'battle', at: 'b', b: 3 }]
 },
 {
  tt: 2022, y: '24 de fevereiro de 2022', t: 'A invasão', nopin: 1,
  beats: [
   { t: 'Em julho de 2021, Putin publicou um texto dizendo que russos e ucranianos são “um só povo”. No fim do ano, a Rússia juntou mais de 100 mil soldados perto da fronteira.', cam: [33.5, 49.3, 8], at: [37, 51], s: 'r' },
   { t: 'Em 24 de fevereiro de 2022, a Rússia atacou pelo norte, pelo leste e pelo sul. Putin disse que queria “desmilitarizar” e “desnazificar” a Ucrânia e impedir que ela entrasse na OTAN.', at: [36.23, 49.99], s: 'r' },
   { np: 1, t: 'Kiev não caiu. O presidente ucraniano, Volodymyr Zelensky, ficou na cidade. No fim de março, as tropas russas recuaram do norte, e em Bucha, perto da capital, foram encontrados os corpos de centenas de civis mortos durante a ocupação.', at: [30.21, 50.55], s: 'l', img: { i: 0 } },
   { t: 'Os Estados Unidos e os países europeus mandaram armas e dinheiro à Ucrânia, e muitos países aplicaram [[sanções|punições econômicas, como proibir o comércio ou congelar o dinheiro de um país no exterior]] à Rússia.', at: [30.52, 50.45], s: 'l', img: { off: 1 } }
  ],
  img: [{ f: 'img/ucrania/bucha.jpg', fr: 'foto', tl: 'Bucha depois da ocupação', c: 'Uma van crivada de balas em Bucha, em abril de 2022. Na frente está escrito “crianças”, em russo.', a: 'Vitali Sarantsev e Roman Drapak, ArmiyaInform, 2022 · CC BY 4.0, via Wikimedia Commons' }],
  cam: [33.5, 49.3, 8], hl: ['UKR'],
  lines: [{ k: 's', n: 'Ataque a Kiev', v: 'tropa', at: .4, b: 1, p: [[30.0, 52.0], [30.1, 51.3], [30.2, 50.7]] }, { k: 's', n: 'Ataque a Kharkiv', v: 'tropa', at: .5, b: 1, p: [[36.6, 50.6], [36.3, 50.1]] }, { k: 's', n: 'Ataques pelo sul', v: 'tropa', at: .1, b: 1, p: [[34.1, 45.9], [33.4, 46.4], [32.7, 46.6]] }, { k: 's', v: 'tropa', b: 1, p: [[34.4, 46.0], [35.4, 46.85], [36.7, 46.8], [37.5, 47.1]] }],
  marks: [{ p: [30.52, 50.45], n: 'Kiev', k: 'cap', at: 'r' }, { p: [36.23, 49.99], n: 'Kharkiv', k: 'city', at: 'r', b: 1 }, { p: [32.62, 46.64], n: 'Kherson', k: 'city', at: 'l', b: 1 }, { p: [30.21, 50.55], n: 'Bucha', k: 'battle', at: 'l', b: 2 }]
 },
 {
  tt: [2022, 2025], y: '2022–2025', t: 'Quem não decidiu a guerra', nopin: 1,
  beats: [
   { t: 'Mariupol, um porto no mar de Azov, ficou cercada por quase três meses. Em março de 2022, uma bomba atingiu o teatro da cidade, onde centenas de civis se abrigavam. Do lado de fora, estava escrito no chão, em russo: “crianças”.', cam: [37.55, 47.1, 40], at: [37.55, 47.1], s: 'r', img: { i: 0 } },
   { t: 'Grande parte da cidade foi destruída. Ninguém sabe ao certo quantos moradores morreram ali; as estimativas falam em milhares.', at: [37.55, 47.1], s: 'r', img: { off: 1 } },
   { np: 1, t: 'Milhões fugiram. Segundo a agência da ONU para refugiados, mais de 6 milhões de ucranianos viviam como refugiados em outros países, a maioria mulheres e crianças: os homens de 18 a 60 anos foram proibidos de sair.', cam: [28, 50, 7], at: [22.77, 49.78], s: 'l', img: { i: 1 } },
   { t: 'A ONU confirmou a morte de mais de 13 mil civis até 2025 e diz que o número real é maior. Em 2023, o Tribunal Penal Internacional pediu a prisão de Putin pela deportação de crianças ucranianas para a Rússia.', at: [30.52, 50.45], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/ucrania/mariupol.jpg', fr: 'foto', tl: 'O teatro de Mariupol', c: 'O teatro de Mariupol, destruído por um bombardeio em 16 de março de 2022.', a: 'Administração Militar Regional de Donetsk, 2022 · CC BY 4.0, via Wikimedia Commons' }, { f: 'img/ucrania/refugiados.jpg', fr: 'foto', tl: 'Refugiados na Polônia', c: 'Refugiados ucranianos comem perto da estação de Przemyśl, na Polônia, em 8 de março de 2022.', a: 'Pakkin Leung, 2022 · CC BY 4.0, via Wikimedia Commons' }],
  cam: [37.55, 47.1, 40],
  lines: [{ k: 'w', n: 'Fuga de refugiados', v: 'pe', at: .5, b: 2, p: [[30.52, 50.45], [26.5, 50.0], [24.03, 49.84], [22.77, 49.78]] }],
  marks: [{ p: [37.55, 47.1], n: 'Mariupol', k: 'battle', at: 'r' }, { p: [22.77, 49.78], n: 'Przemyśl, Polônia', k: 'city', at: 'l', b: 2 }, { p: [30.52, 50.45], n: 'Kiev', k: 'cap', at: 'r', b: 2 }]
 },
 {
  tt: [2022, 2025], y: '2022–2025', t: 'Uma linha que quase não se move', nopin: 1,
  beats: [
   { t: 'No fim de 2022, contra-ataques ucranianos retomaram a região de Kharkiv e a cidade de Kherson. Mesmo assim, a Rússia declarou anexadas quatro regiões que não controlava por inteiro: Donetsk, Luhansk, Zaporíjia e Kherson.', cam: [34.5, 48.2, 9], at: [36.6, 49.4], s: 'r' },
   { t: 'Em 2023, uma ofensiva ucraniana fracassou. A barragem de Nova Kakhovka, nas mãos dos russos, foi destruída e inundou cidades rio abaixo. A Ucrânia e vários investigadores culpam a Rússia, que nega.', at: [33.37, 46.78], s: 'l', img: { i: 0 } },
   { np: 1, t: 'A luta virou uma guerra de trincheiras e de [[drones|pequenos aviões sem piloto, controlados a distância]]. Em 2024 e 2025, a Rússia avançou devagar no Donbas, com perdas enormes. No fim de 2025, controlava cerca de um quinto da Ucrânia.', at: [37.6, 48.3], s: 'r', img: { off: 1 } },
   { t: 'No mar Negro, a Ucrânia afastou a frota russa com drones e mísseis, e os navios de grãos voltaram a sair de Odessa. O trigo e o milho ucranianos alimentam países da África e da Ásia.', at: [30.73, 46.48], s: 'l' }
  ],
  img: [{ f: 'img/ucrania/kherson.jpg', fr: 'foto', tl: 'Kherson inundada', c: 'O rio Dnipro inundando Kherson em 7 de junho de 2023, um dia depois da destruição da barragem de Nova Kakhovka. A ponte já estava destruída desde o ano anterior.', a: 'Dmytro Zavtonov, ArmiyaInform, 2023 · CC BY 4.0, via Wikimedia Commons' }],
  cam: [34.5, 48.2, 9],
  zones: [{ poly: OCUPADO25, k: 's', n: 'Áreas controladas pela Rússia, fim de 2025 (aproximado)', lab: [37.4, 45.95], b: 2 }],
  lines: [{ k: 'w', n: 'Contra-ataque de Kharkiv', v: 'tropa', at: .5, p: [[36.4, 49.6], [37.2, 49.6], [37.8, 49.1]] }, { k: 'w', n: 'Retomada de Kherson', v: 'tropa', at: .15, p: [[33.6, 47.4], [33.1, 47.0], [32.62, 46.64]] }],
  marks: [{ p: [36.23, 49.99], n: 'Kharkiv', k: 'city', at: 'l' }, { p: [32.62, 46.64], n: 'Kherson', k: 'city', at: 'l' }, { p: [33.37, 46.78], n: 'Barragem de Nova Kakhovka', k: 'battle', at: 'r', b: 1 }, { p: [30.73, 46.48], n: 'Odessa', k: 'city', at: 'l', b: 3 }]
 },
 {
  kind: 'epi', y: '2025–2026', t: 'Uma paz difícil',
  beats: [
   { t: 'Em 2025, o novo governo dos Estados Unidos pressionou por um acordo. Houve conversas e até um encontro de Putin com o presidente americano Donald Trump, no Alasca, em agosto. Em 2026, vieram novas rodadas de negociação e trocas de prisioneiros, mas até dezembro não havia acordo de paz.', cam: [33, 48.6, 9], at: [32, 48.6], s: 'r' },
   { t: 'A Rússia queria ficar com as terras que tomou e que a Ucrânia nunca entrasse na OTAN. A Ucrânia não aceitava entregar o próprio território e pedia garantias de que não seria invadida de novo.', at: [36.5, 47.8], s: 'r' },
   { ask: 1 },
   { np: 1, t: 'Segundo o governo russo, a causa foi a aproximação da Ucrânia com a OTAN. Para o governo ucraniano e para a maioria dos historiadores, a Rússia quis impedir que um vizinho, que Putin vê como parte da história russa, seguisse o próprio caminho rumo à Europa. A Crimeia guardava, além disso, a principal base da frota russa.', at: [34.1, 45.3], s: 'r' },
   { t: 'E a guerra é difícil de acabar porque os dois lados querem a mesma terra e nenhum confia que um acordo será cumprido. Os ucranianos lembram que, em 1994, a Rússia prometeu respeitar as fronteiras deles.', at: [32, 48.6], s: 'r' }
  ],
  quiz: [
   { q: 'O que a Ucrânia recebeu em troca de entregar as suas armas nucleares, em 1994?', o: ['Dinheiro para construir usinas', 'O compromisso da Rússia, dos Estados Unidos e do Reino Unido de respeitar as suas fronteiras', 'A entrada imediata na OTAN'], a: 1, e: 'No Memorando de Budapeste, os três países se comprometeram a respeitar as fronteiras da Ucrânia. Por isso os ucranianos desconfiam de novas promessas.' },
   { q: 'O que levou à crise de 2014 na Ucrânia?', o: ['O presidente Yanukovych desistiu de um acordo com a União Europeia, houve meses de protestos e ele fugiu para a Rússia', 'A Ucrânia atacou a Rússia', 'Uma eleição foi cancelada por causa de uma epidemia'], a: 0, e: 'Os protestos do Maidan derrubaram o presidente. Logo depois, a Rússia tomou a Crimeia e apoiou os separatistas do Donbas.' },
   { q: 'Por que a Crimeia é tão importante para a Rússia?', o: ['Porque tem as maiores minas de ouro da Europa', 'Porque é a única saída da Rússia para o mar', 'Porque abriga a base de Sebastopol, a principal da frota russa do mar Negro'], a: 2, e: 'A frota russa do mar Negro fica em Sebastopol desde o tempo do Império Russo; depois de 1991, ficou lá por um acordo de aluguel.' }
  ],
  cam: [33, 48.6, 9],
  zones: [{ poly: OCUPADO25, k: 's', n: 'Áreas controladas pela Rússia, fim de 2025 (aproximado)', lab: [37.4, 45.95] }]
 }
 ]
},
/* O estreito de Ormuz: números da EIA (agência de energia do governo dos EUA); 2026 segundo agências de notícias e a Organização Marítima Internacional, com a ressalva de que a crise continuava. */
{
 id: 'ormuz', upd: 'dezembro de 2026', cover: 'img/capas/ormuz.jpg', thumb: 'img/capas/ormuz-p.jpg', group: 'Geopolítica hoje', y0: 2019,
 som: ['misterio', 'viagem', 'calmo', 'tenso', 'tenso', 'triste', 'tenso', 'mar', 'tenso', 'calmo'],
 title: 'O estreito de Ormuz',
 period: '1507–2026',
 place: 'Golfo Pérsico',
 lead: 'Por um canal de uns 40 km de largura sai um quinto do petróleo do mundo. Os portugueses já tiveram uma fortaleza ali; hoje, cada crise entre o Irã e os Estados Unidos mexe no preço da gasolina.',
 ask: 'Por que um estreito de 40 km entre o Irã e Omã pode mexer no preço da gasolina do mundo inteiro?',
 pin: { p: [56.4, 26.6], n: 'Estreito de Ormuz' },
 legend: { r: 'Rotas dos navios', s: 'Ataques e ameaças', d: 'Oleodutos que evitam o estreito' },
 sources: 'EIA (Administração de Informação de Energia dos EUA), “World Oil Transit Chokepoints” (2024); Daniel Yergin, _O petróleo_ (1990); Ervand Abrahamian, _O golpe_ (2013); Lee Allen Zatarain, _Tanker War_ (2008); ICAO, relatório sobre o voo Iran Air 655 (1988); Organização Marítima Internacional, comunicados de 2026; agências Reuters e AP.',
 steps: [
 {
  kind: 'intro', y: 'hoje', t: 'Uma porta estreita', nopin: 1,
  beats: [
   { t: 'Este é o golfo Pérsico, que os árabes chamam de golfo Arábico. Em volta dele ficam o Irã, o Iraque, o Kuwait, a Arábia Saudita, o Bahrein, o Catar e os Emirados Árabes Unidos. Debaixo dessas terras está quase metade do petróleo conhecido do mundo.', cam: [52.5, 27.5, 11], at: [51.5, 27.3], s: 'r' },
   { t: 'O golfo só tem uma saída para o oceano: o estreito de Ormuz, entre o Irã e um pedaço de Omã, a península de Musandam. Na parte mais estreita, tem uns 39 km.', cam: [56.4, 26.5, 55], at: [56.4, 26.62], s: 'r', img: { i: 0 } },
   { np: 1, t: 'Em 2024, passavam por ali uns 20 milhões de barris de petróleo por dia, um quinto de todo o petróleo consumido no planeta, segundo a EIA, a agência de energia do governo americano. Os navios seguem duas faixas de 3 km de largura, uma para entrar e outra para sair.', at: [56.7, 26.2], s: 'r', img: { off: 1 } },
   { ask: 1 }
  ],
  img: [{ f: 'img/ormuz/estreito.jpg', fr: 'foto', tl: 'O estreito visto do espaço', c: 'O estreito de Ormuz fotografado da Estação Espacial Internacional em 2022. À esquerda, o golfo de Omã; à direita, o golfo Pérsico; embaixo, a península de Musandam.', a: 'NASA, 2022 · domínio público, via Wikimedia Commons' }],
  cam: [52.5, 27.5, 11], hl: ['IRN', 'OMN'],
  zones: [{ c: [56.4, 26.62], r: .0001, ol: 0, n: '≈ 39 km', b: 1 }],
  lines: [{ k: 'r', n: 'Saída dos petroleiros', v: 'vapor', at: .55, b: 2, p: [[50.6, 26.9], [53, 26.5], [55.5, 26.5], [56.35, 26.5], [56.75, 26.15], [57.3, 25.4], [58.6, 24.4]] }],
  marks: [{ p: [56.27, 27.18], n: 'Bandar Abbas', k: 'city', at: 't', b: 1 }, { p: [56.25, 26.15], n: 'Musandam (Omã)', k: 'city', at: 'l', b: 1 }]
 },
 {
  tt: [1507, 1622], y: '1507–1622', t: 'A fortaleza dos portugueses', nopin: 1,
  beats: [
   { t: 'Muito antes do petróleo, Ormuz já era rica. Na ilha de Ormuz ficava a capital de um pequeno reino que cobrava impostos de quem passava: cavalos da Pérsia e da Arábia, pérolas do golfo, especiarias e tecidos da Índia.', cam: [56.4, 26.8, 40], at: [56.46, 27.06], s: 'r' },
   { t: 'Em 1507, o comandante português Afonso de Albuquerque atacou a ilha e obrigou o rei a pagar tributo a Portugal. Em 1515, voltou de Goa, na Índia, e terminou uma fortaleza. Por mais de cem anos, Portugal controlou a porta do golfo.', cam: [64, 22, 4], at: [73.8, 15.5], s: 'l', img: { i: 0 } },
   { np: 1, t: 'Em 1622, o xá Abbas I, governante da Pérsia, atacou com a ajuda de navios da Companhia Inglesa das Índias Orientais, e os portugueses perderam Ormuz. O porto da costa em frente ganhou o nome do xá: Bandar Abbas, “o porto de Abbas”.', cam: [56.4, 26.8, 40], at: [56.27, 27.18], s: 'l', img: { i: 1 } }
  ],
  img: [{ f: 'img/ormuz/fortaleza.jpg', fr: 'doc', tl: 'A fortaleza de Ormuz', c: 'A cidade e a fortaleza portuguesa de Ormuz no século XVI, num desenho das _Lendas da Índia_, do cronista Gaspar Correia.', a: 'Gaspar Correia, século XVI (edição de 1858–1864) · domínio público, via Wikimedia Commons' }, { f: 'img/ormuz/abbas.jpg', fr: 'doc', tl: 'O xá Abbas I', c: 'O xá Abbas I, da Pérsia, num desenho atribuído ao pintor indiano Bishandas, por volta de 1617.', a: 'Atribuído a Bishandas, c. 1617 · domínio público, via Wikimedia Commons' }],
  cam: [56.4, 26.8, 40],
  lines: [{ k: 'r', n: 'Albuquerque volta de Goa, 1515', v: 'nau', at: .3, b: 1, out: 2, p: [[73.8, 15.5], [69, 19], [63, 22.6], [58.6, 24.6], [56.5, 26.6], [56.46, 27.0]] }],
  marks: [{ p: [56.46, 27.06], n: 'Ilha de Ormuz', k: 'church', at: 'r' }, { p: [73.83, 15.5], n: 'Goa (portuguesa desde 1510)', k: 'city', at: 'r', b: 1, out: 2 }, { p: [56.27, 27.18], n: 'Bandar Abbas', k: 'city', at: 'l', b: 2 }]
 },
 {
  tt: [1908, 1938], y: '1908–1938', t: 'O petróleo debaixo da areia', nopin: 1,
  beats: [
   { t: 'Em 1908, uma empresa britânica achou petróleo em Masjed Soleyman, no sudoeste da Pérsia, o Irã de hoje. Dela nasceu a Anglo-Persian Oil Company, a futura BP. Em 1914, o governo britânico comprou a maior parte da empresa: a sua marinha de guerra trocava o carvão pelo petróleo.', cam: [50, 28.5, 11], at: [49.29, 31.94], s: 'r' },
   { t: 'Vieram depois o Bahrein, em 1932, e a Arábia Saudita e o Kuwait, em 1938. Empresas americanas e britânicas tinham o direito de explorar quase todos os campos, e os países do golfo recebiam uma parte pequena do lucro.', at: [50.1, 26.4], s: 'l', img: { i: 0 } },
   { np: 1, t: 'Para chegar à Europa, aos Estados Unidos e, mais tarde, à Ásia, quase todo esse petróleo tinha de sair de navio pelo estreito de Ormuz.', at: [56.4, 26.6], s: 'l', img: { off: 1 } }
  ],
  img: [{ f: 'img/ormuz/dammam.jpg', fr: 'foto', tl: 'O poço Dammam nº 7', c: 'O poço Dammam nº 7, o primeiro a dar petróleo em quantidade comercial na Arábia Saudita, em 4 de março de 1938.', a: 'Autor desconhecido, 1938 · domínio público, via Wikimedia Commons' }],
  cam: [50, 28.5, 11],
  marks: [{ p: [49.29, 31.94], n: 'Masjed Soleyman, 1908', k: 'star', at: 'r' }, { p: [50.55, 26.07], n: 'Bahrein, 1932', k: 'star', at: 'b', b: 1 }, { p: [50.1, 26.4], n: 'Dammam, 1938', k: 'star', at: 'l', b: 1 }, { p: [47.97, 28.97], n: 'Kuwait, 1938', k: 'star', at: 'l', b: 1 }, { p: [56.4, 26.6], n: 'Estreito de Ormuz', k: 'city', at: 'b', b: 2 }]
 },
 {
  tt: [1951, 1979], y: '1951–1979', t: 'O Irã contra as potências', nopin: 1,
  beats: [
   { t: 'Em 1951, o primeiro-ministro do Irã, Mohammad Mossadegh, [[nacionalizou|passou para o governo do país uma empresa que pertencia a donos estrangeiros ou particulares]] o petróleo. A refinaria de Abadan, então uma das maiores do mundo, deixou de ser britânica.', cam: [51, 31, 9], at: [48.3, 30.34], s: 'r', img: { i: 0 } },
   { t: 'Em 1953, um golpe organizado pelos serviços secretos dos Estados Unidos, a CIA, e do Reino Unido derrubou Mossadegh. A CIA reconheceu o seu papel em documentos liberados em 2013. O xá Mohammad Reza Pahlavi, rei do Irã, passou a governar como aliado próximo dos americanos.', at: [51.39, 35.69], s: 'r', img: { off: 1 } },
   { np: 1, t: 'Em 1979, uma revolução derrubou o xá, e o líder religioso Ruhollah Khomeini criou a República Islâmica. Estudantes tomaram a embaixada americana em Teerã e mantiveram 52 americanos reféns por 444 dias. Desde então, o Irã e os Estados Unidos são inimigos.', at: [51.39, 35.69], s: 'r' }
  ],
  img: [{ f: 'img/ormuz/mossadegh.jpg', fr: 'foto', tl: 'Mohammad Mossadegh', c: 'Mohammad Mossadegh, primeiro-ministro do Irã, em 1951, ano em que nacionalizou o petróleo.', a: 'International News Photos, 1951 · domínio público, via Wikimedia Commons' }],
  cam: [51, 31, 9], hl: ['IRN'],
  marks: [{ p: [48.3, 30.34], n: 'Abadan', k: 'city', at: 'l' }, { p: [51.39, 35.69], n: 'Teerã', k: 'cap', at: 'l', b: 1 }]
 },
 {
  tt: [1980, 1988], y: '1980–1988', t: 'A guerra dos petroleiros', nopin: 1,
  beats: [
   { t: 'Em 1980, o Iraque de Saddam Hussein invadiu o Irã. A guerra durou oito anos e matou centenas de milhares de pessoas. A partir de 1984, o Iraque passou a atacar os navios que levavam petróleo iraniano, como os do terminal da ilha de Kharg.', cam: [52, 28, 9], at: [50.32, 29.24], s: 'r' },
   { t: 'O Irã respondeu atacando navios do Kuwait e da Arábia Saudita, que emprestavam dinheiro ao Iraque. Usou lanchas rápidas, mísseis e [[minas navais|bombas escondidas na água, que explodem quando um navio passa perto ou encosta nelas]]. Centenas de navios foram atingidos.', at: [52.5, 27], s: 'r' },
   { np: 1, t: 'Em 1987, os Estados Unidos puseram a bandeira americana em petroleiros do Kuwait e passaram a escoltá-los com navios de guerra. Em abril de 1988, depois que uma mina iraniana danificou a fragata USS Samuel B. Roberts, a marinha americana destruiu plataformas de petróleo e afundou navios do Irã.', at: [52.1, 26.8], s: 'l', img: { i: 0 } }
  ],
  img: [{ f: 'img/ormuz/comboio.jpg', fr: 'foto', tl: 'Um comboio escoltado', c: 'Navios de guerra americanos escoltam o petroleiro _Gas King_ no golfo Pérsico, em 21 de outubro de 1987.', a: 'PH2 Elliot, Marinha dos EUA, 1987 · domínio público, via Wikimedia Commons' }],
  cam: [52, 28, 9], hl: [{ id: 'IRQ', k: 's' }, 'IRN'],
  lines: [{ k: 'r', n: 'Comboios americanos, 1987–1988', v: 'vapor', at: .2, b: 2, p: [[48.3, 29.3], [49.5, 28.3], [51.2, 27.2], [53.5, 26.5], [55.5, 26.45], [56.35, 26.5], [56.8, 26.0]] }],
  marks: [{ p: [50.32, 29.24], n: 'Ilha de Kharg', k: 'battle', at: 'r' }, { p: [52.1, 26.8], n: 'Mina atinge o USS Samuel B. Roberts, 1988', k: 'battle', at: 'b', b: 2 }]
 },
 {
  tt: 1988, y: '3 de julho de 1988', t: 'O voo 655', nopin: 1,
  beats: [
   { t: 'Em 3 de julho de 1988, um avião de passageiros da Iran Air decolou de Bandar Abbas rumo a Dubai, uma viagem de menos de meia hora. Lá embaixo, o cruzador americano USS Vincennes trocava tiros com lanchas iranianas.', cam: [55.9, 26.4, 40], at: [56.27, 27.18], s: 'l' },
   { t: 'A tripulação do Vincennes confundiu o Airbus com um caça e o derrubou com dois mísseis. Morreram as 290 pessoas a bordo, entre elas dezenas de crianças.', at: [56.0, 26.68], s: 'r', img: { i: 0 } },
   { np: 1, t: 'Os Estados Unidos lamentaram as mortes, mas não pediram desculpas. Em 1996, aceitaram pagar 61,8 milhões de dólares às famílias, sem admitir culpa. Semanas depois da tragédia, o Irã aceitou o cessar-fogo da ONU, e a guerra com o Iraque acabou em agosto de 1988.', at: [56.0, 26.68], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/ormuz/vincennes.jpg', fr: 'foto', tl: 'O USS Vincennes', c: 'O cruzador USS Vincennes no mar, em 1988.', a: 'Marinha dos EUA, 1988 · domínio público, via Wikimedia Commons' }],
  cam: [55.9, 26.4, 40],
  lines: [{ k: 'm', n: 'Rota do voo 655', v: 'aviao', at: .6, p: [[56.27, 27.18], [56.0, 26.68]] }, { k: 'm', arrow: false, b: 2, p: [[56.0, 26.68], [55.36, 25.25]] }],
  marks: [{ p: [56.27, 27.18], n: 'Bandar Abbas', k: 'city', at: 'r' }, { p: [56.0, 26.68], n: 'Queda do voo 655', k: 'battle', at: 'l', b: 1 }, { p: [55.3, 25.25], n: 'Dubai, destino do voo', k: 'city', at: 'l', b: 2 }]
 },
 {
  tt: [2015, 2019], y: '2015–2019', t: 'Minas, drones e navios tomados', nopin: 1,
  beats: [
   { t: 'Em 2015, o Irã fez um acordo com as grandes potências: limitaria o seu programa nuclear, que poderia servir para fazer uma bomba atômica, e em troca as [[sanções|punições econômicas, como proibir o comércio com um país]] seriam suspensas. Em 2018, o presidente americano Donald Trump tirou os Estados Unidos do acordo.', cam: [56, 26, 22], at: [56.27, 27.18], s: 'l' },
   { t: 'Em 2019, explosões danificaram petroleiros perto de Fujairah e no golfo de Omã. Os Estados Unidos culparam o Irã, que negou. Em junho, o Irã derrubou um drone americano perto do estreito.', at: [57.2, 25.5], s: 'r', img: { i: 0 } },
   { np: 1, t: 'Em julho, o Reino Unido apreendeu um petroleiro iraniano em Gibraltar. Duas semanas depois, o Irã tomou no estreito o petroleiro britânico Stena Impero e o levou para Bandar Abbas.', at: [56.4, 26.5], s: 'l', img: { i: 1 } },
   { t: 'Em setembro, drones e mísseis atingiram Abqaiq, a maior usina de processamento de petróleo da Arábia Saudita, e cortaram por dias metade da produção do país. Os houthis, rebeldes do Iêmen aliados do Irã, assumiram o ataque; os Estados Unidos e os sauditas culparam o Irã.', cam: [52.5, 26, 10], at: [49.67, 25.94], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/ormuz/kokuka.jpg', fr: 'foto', tl: 'O Kokuka Courageous', c: 'O petroleiro japonês _Kokuka Courageous_ com o casco danificado, no golfo de Omã, em 13 de junho de 2019. As marcas em vermelho são da Marinha dos EUA, que divulgou a foto.', a: 'Marinha dos EUA, 2019 · domínio público, via Wikimedia Commons' }, { f: 'img/ormuz/stena.jpg', fr: 'foto', tl: 'O Stena Impero', c: 'O petroleiro britânico _Stena Impero_ ancorado perto de Bandar Abbas depois de ser tomado pelo Irã, em 21 de julho de 2019.', a: 'Abed Ghasemi, agência Fars, 2019 · CC BY 4.0, via Wikimedia Commons' }],
  cam: [56, 26, 22],
  lines: [{ k: 's', n: 'Stena Impero levado para Bandar Abbas', v: 'vapor', at: .5, b: 2, p: [[56.45, 26.45], [56.35, 26.8], [56.28, 27.1]] }],
  marks: [{ p: [56.33, 25.12], n: 'Fujairah', k: 'city', at: 'l', b: 1 }, { p: [57.2, 25.5], n: 'Petroleiros atacados, 2019', k: 'battle', at: 'r', b: 1 }, { p: [56.27, 27.18], n: 'Bandar Abbas', k: 'city', at: 'r' }, { p: [49.67, 25.94], n: 'Abqaiq', k: 'battle', at: 'l', b: 3 }]
 },
 {
  y: 'hoje', t: 'Quem depende da porta', nopin: 1,
  beats: [
   { t: 'Para onde vai esse petróleo? Segundo a EIA, mais de 80% do que passa pelo estreito vai para a Ásia, sobretudo para a China, a Índia, o Japão e a Coreia do Sul.', cam: [85, 18, 2.6], at: [100, 12], s: 'r' },
   { t: 'Existem desvios, mas são pequenos. A Arábia Saudita tem um oleoduto que atravessa o deserto até Yanbu, no mar Vermelho. Os Emirados têm outro até Fujairah, já fora do estreito. Juntos, eles levariam só uma parte do que passa por Ormuz.', cam: [48, 25, 7], at: [43, 24.3], s: 'r' },
   { np: 1, t: 'O Iraque, o Kuwait, o Catar e o Bahrein não têm outra saída. Também passa por ali cerca de um quinto do gás natural vendido em navios no mundo, quase todo do Catar.', at: [51.53, 25.9], s: 'r' },
   { t: 'Como o petróleo tem um preço mundial, um susto em Ormuz encarece o combustível em toda parte, até em países que produzem o próprio petróleo, como o Brasil.', at: [56.4, 26.6], s: 'r' }
  ],
  cam: [85, 18, 2.6],
  lines: [{ k: 'r', n: 'Para a Índia', v: 'vapor', at: .6, out: 1, p: [[56.6, 26.3], [58, 24.6], [63, 23.2], [69.6, 22.5]] }, { k: 'r', n: 'Para a China, o Japão e a Coreia', v: 'vapor', at: .45, out: 1, p: [[56.6, 26.3], [58.5, 24], [62, 21], [74, 8.5], [80.5, 5.5], [95, 6], [100.5, 3.5], [103.8, 1.3], [109, 8], [116, 20], [121.9, 29.9], [129, 33.5], [139.9, 35.4]] }, { k: 'd', n: 'Oleoduto Leste-Oeste', arrow: false, at: .5, b: 1, p: [[49.67, 25.94], [46.7, 24.8], [42.5, 24.4], [38.1, 24.1]] }, { k: 'd', n: 'Oleoduto até Fujairah', arrow: false, at: .5, b: 1, p: [[53.7, 23.8], [55.4, 24.5], [56.33, 25.12]] }],
  marks: [{ p: [38.06, 24.09], n: 'Yanbu', k: 'city', at: 'l', b: 1 }, { p: [56.33, 25.12], n: 'Fujairah', k: 'city', at: 'r', b: 1 }, { p: [51.53, 25.9], n: 'Catar', k: 'city', at: 'b', b: 2, out: 3 }]
 },
 {
  tt: [2025, 2026], y: '2025–2026', t: 'O estreito fechado', nopin: 1,
  beats: [
   { t: 'Em junho de 2025, Israel atacou o programa nuclear iraniano, e os Estados Unidos bombardearam a usina subterrânea de Fordow. O parlamento do Irã aprovou fechar o estreito, mas o governo não o fez, e a guerra parou em 12 dias.', cam: [53.5, 30, 8], at: [50.99, 34.88], s: 'r' },
   { t: 'Em 28 de fevereiro de 2026, os Estados Unidos e Israel lançaram uma guerra contra o Irã. Os primeiros ataques mataram o líder supremo, o aiatolá Ali Khamenei. O Irã respondeu com mísseis e avisou aos navios que não passariam por Ormuz. Pela primeira vez, o estreito ficou praticamente fechado.', at: [56.4, 26.6], s: 'l' },
   { np: 1, t: 'O tráfego quase parou e o preço do petróleo disparou. Navios foram atacados e minas foram lançadas na água. Segundo a Organização Marítima Internacional, até junho houve dezenas de ataques e mais de dez marinheiros mortos, e milhares de tripulantes ficaram presos no golfo por meses.', cam: [56.4, 26.4, 22], at: [56.7, 26.1], s: 'r' },
   { t: 'Em abril, um cessar-fogo mediado pelo Paquistão parou parte dos combates, e a marinha americana bloqueou os portos iranianos. Houve acordos, reaberturas e novos fechamentos ao longo do ano. Quando este conto foi escrito, em dezembro de 2026, a passagem ainda não tinha voltado ao normal.', at: [56.4, 26.6], s: 'l' }
  ],
  cam: [53.5, 30, 8], hl: ['IRN'],
  zones: [{ c: [56.4, 26.5], r: .55, k: 's', n: 'Passagem bloqueada, 2026', b: 1 }],
  marks: [{ p: [50.99, 34.88], n: 'Fordow, 2025', k: 'battle', at: 'r' }, { p: [51.39, 35.69], n: 'Teerã', k: 'cap', at: 'l' }, { p: [56.27, 27.18], n: 'Bandar Abbas', k: 'city', at: 't', b: 2 }]
 },
 {
  kind: 'epi', y: 'hoje', t: 'Uma porta que todos precisam',
  beats: [
   { ask: 1 },
   { np: 1, t: 'Primeiro, pela geografia: o golfo guarda quase metade do petróleo conhecido do mundo e só tem esta saída. Os oleodutos que a evitam carregam só uma parte da carga.', cam: [54, 26.5, 14], at: [52, 27], s: 'r', img: { i: 0 } },
   { t: 'Segundo, porque o Irã fica na margem norte. Com minas, lanchas, drones e mísseis lançados da costa, pode ameaçar navios sem ter uma grande marinha. E, desde 1979, o Irã e os Estados Unidos são inimigos.', at: [56.27, 27.18], s: 'l', img: { off: 1 } },
   { t: 'Terceiro, porque o petróleo tem um preço mundial. Quando os navios param, ou só ameaçam parar, o seguro e o frete sobem, e o preço do combustível sobe no mundo todo. Foi assim em 1984, em 2019 e, mais forte que nunca, em 2026.', at: [56.4, 26.6], s: 'r' }
  ],
  img: [{ f: 'img/ormuz/noite.jpg', fr: 'foto', tl: 'O estreito à noite', c: 'O estreito de Ormuz à noite, visto da Estação Espacial Internacional em 2016. As luzes são das cidades dos Emirados Árabes Unidos e de Omã.', a: 'NASA / Tim Kopra, 2016 · domínio público, via Wikimedia Commons' }],
  quiz: [
   { q: 'Por que o estreito de Ormuz é tão importante para o petróleo do mundo?', o: ['Porque é a única saída do golfo Pérsico, onde está quase metade do petróleo conhecido', 'Porque é o lugar mais fundo do oceano Índico', 'Porque é onde o petróleo é refinado'], a: 0, e: 'Por ali sai um quinto do petróleo consumido no mundo. Os oleodutos que evitam o estreito só levam uma parte dessa carga.' },
   { q: 'Por que o Irã e os Estados Unidos se tornaram inimigos?', o: ['Por causa de uma disputa de futebol', 'Pelo golpe de 1953, apoiado pelos americanos, e pela revolução de 1979, que tomou a embaixada americana', 'Porque os dois querem a mesma ilha no Caribe'], a: 1, e: 'Muitos iranianos nunca esqueceram o golpe que derrubou Mossadegh; os americanos, os 444 dias de reféns.' },
   { q: 'Por que uma crise em Ormuz encarece a gasolina até em países que produzem petróleo, como o Brasil?', o: ['Porque o Brasil compra todo o seu petróleo do Irã', 'Porque o petróleo tem um preço mundial, que sobe quando falta oferta', 'Porque os navios brasileiros são proibidos de navegar'], a: 1, e: 'Se 20% do petróleo do mundo fica preso, o preço sobe em toda parte, e quase todos os países sentem.' }
  ],
  cam: [54, 26.5, 14], hl: ['IRN', 'OMN']
 }
 ]
},
/* A Peste Negra: datas e números de Ole Benedictow e de Monica Green; o caminho no mapa é aproximado, como nos mapas dos historiadores. */
{
 id: 'peste', cover: 'img/capas/peste.jpg', thumb: 'img/capas/peste-p.jpg', group: 'Desastres', y0: 1347,
 som: ['misterio', 'viagem', 'tenso', 'mar', 'misterio', 'triste', 'triste', 'viagem', 'calmo', 'calmo'],
 title: 'A Peste Negra',
 period: '1338–1353',
 place: 'Da Ásia Central à Europa',
 lead: 'Navios saídos do mar Negro levaram uma doença que matou talvez um terço dos europeus em cinco anos. Pulgas, ratos e rotas de comércio explicam o caminho.',
 ask: 'Como uma doença que começou na Ásia Central chegou a quase toda a Europa em cinco anos, e o que ela mudou?',
 pin: { p: [15.55, 38.19], n: 'Messina' },
 legend: { s: 'Caminho da peste (aproximado)' },
 sources: 'Ole J. Benedictow, _The Black Death 1346–1353: The Complete History_ (2004); Monica H. Green (org.), _Pandemic Disease in the Medieval World_ (2015); Maria Spyrou e outros, “The source of the Black Death in fourteenth-century central Eurasia”, _Nature_ (2022); Rosemary Horrox, _The Black Death_ (1994), com os relatos de época; Giovanni Boccaccio, _Decamerão_ (c. 1353).',
 steps: [
 {
  kind: 'intro', y: '1347', t: 'Os navios de Messina', nopin: 1,
  beats: [
   { t: 'Em outubro de 1347, galés de Gênova, uma cidade de comerciantes do norte da Itália, chegaram ao porto de Messina, na ilha da Sicília. Vinham do mar Negro.', cam: [15.5, 40, 10], at: [15.55, 38.19], s: 'r' },
   { t: 'Segundo um frade da cidade, Michele da Piazza, os marinheiros traziam uma doença que passava de um para outro e matava em poucos dias. Em seguida, os moradores começaram a morrer.', at: [15.55, 38.19], s: 'r' },
   { np: 1, t: 'Era a peste, que a história chamaria de Peste Negra. Em cinco anos, ela mataria entre um terço e metade dos europeus, talvez mais de 25 milhões de pessoas, e milhões no norte da África e no Oriente Médio.', cam: [20, 46, 3.2], at: [12, 47], s: 'r' },
   { ask: 1 }
  ],
  cam: [15.5, 40, 10],
  marks: [{ p: [15.55, 38.19], n: 'Messina', k: 'town', at: 'r' }, { p: [8.93, 44.41], n: 'Gênova', k: 'city', at: 'l' }]
 },
 {
  tt: [1338, 1346], y: '1338–1346', t: 'Uma doença do centro da Ásia', nopin: 1, hist: 1279,
  beats: [
   { t: 'Em 2022, cientistas acharam o [[DNA|a molécula que guarda as instruções de um ser vivo; cada espécie tem o seu, e ele pode durar séculos nos ossos]] da bactéria da peste em túmulos de 1338 e 1339 no vale do Chüy, no Quirguistão de hoje. As lápides, de cristãos da região, falam de mortos por uma “pestilência”.', cam: [58, 45, 4.2], at: [75, 42.8], s: 'l' },
   { t: 'Para os cientistas, a doença vinha de roedores das montanhas da Ásia Central. Dali, ela seguiu para o oeste pelas rotas de comércio da Rota da Seda.', at: [62, 44], s: 'r' },
   { np: 1, t: 'Essas rotas cortavam a Horda Dourada, um dos reinos criados pelos netos de Gêngis Khan. As caravanas levavam seda, especiarias e peles até os portos do mar Negro, e com elas iam ratos, pulgas e pessoas doentes. O mapa mostra as fronteiras de 1279.', at: [47.4, 46.6], s: 'r' }
  ],
  cam: [58, 45, 4.2],
  lines: [{ k: 's', n: 'Caminho provável, 1338–1346', v: 'pe', at: .35, b: 1, p: [[75, 42.8], [69.2, 41.3], [62, 43], [55, 45.5], [47.4, 46.6], [41, 47.2], [35.38, 45.03]] }],
  marks: [{ p: [75, 42.8], n: 'Vale do Chüy, 1338', k: 'church', at: 'l' }, { p: [47.4, 46.6], n: 'Sarai, capital da Horda Dourada', k: 'city', at: 't', b: 2 }, { p: [35.38, 45.03], n: 'Caffa', k: 'city', at: 'l', b: 1 }]
 },
 {
  tt: 1346, y: '1346', t: 'O cerco de Caffa', nopin: 1,
  beats: [
   { t: 'Caffa, na península da Crimeia, era uma colônia de comércio de Gênova. Em 1346, o exército de Jani Beg, khan da Horda Dourada, cercava a cidade quando a peste atacou os sitiantes.', cam: [34, 44, 14], at: [35.38, 45.03], s: 'r', img: { i: 0 } },
   { t: 'Um tabelião italiano, Gabriele de’ Mussi, escreveu que os mongóis jogaram corpos de doentes por cima das muralhas com catapultas. Ele provavelmente não estava lá, e não se sabe se isso aconteceu. A doença também pode ter entrado com os ratos e as pulgas.', at: [35.38, 45.03], s: 'r', img: { off: 1 } },
   { np: 1, t: 'O certo é que navios genoveses saíram dos portos do mar Negro em 1347, passaram por Constantinopla, a grande capital do Império Bizantino, e espalharam a doença pelo mar Mediterrâneo.', cam: [24, 41, 6], at: [28.98, 41.01], s: 'r' }
  ],
  img: [{ f: 'img/peste/caffa.jpg', fr: 'foto', tl: 'A fortaleza de Caffa', c: 'Restos da fortaleza genovesa de Caffa, hoje Feodosia, na Crimeia, em foto de 2008.', a: 'Russianname, 2008 · CC BY 3.0, via Wikimedia Commons' }],
  cam: [34, 44, 14],
  lines: [{ k: 's', n: 'Galés genovesas, 1347', v: 'nau', at: .45, b: 2, p: [[35.38, 45.03], [32, 43.6], [29.2, 41.3], [28.98, 41.01], [26.3, 40.1], [24, 37.6], [20, 36.8], [15.6, 38.1]] }],
  marks: [{ p: [35.38, 45.03], n: 'Caffa', k: 'battle', at: 'l' }, { p: [28.98, 41.01], n: 'Constantinopla', k: 'cap', at: 't', b: 2 }, { p: [15.55, 38.19], n: 'Messina', k: 'town', at: 'l', b: 2 }]
 },
 {
  tt: [1347, 1348], y: '1347–1348', t: 'O Mediterrâneo doente', nopin: 1,
  beats: [
   { t: 'Do porto de Messina, a doença pulou para outros portos. Chegou a Alexandria, no Egito, no outono de 1347, e dali subiu o rio Nilo até o Cairo, então a maior cidade do mundo islâmico.', cam: [17, 39, 4.6], at: [29.92, 31.2], s: 'l' },
   { t: 'Em novembro, estava em Marselha, no sul da França. Em janeiro de 1348, em Gênova, Pisa e Veneza. Os navios eram o caminho mais rápido: a peste andava de porto em porto mais depressa do que pelas estradas.', at: [5.37, 43.3], s: 'r' },
   { np: 1, t: 'De Veneza a Damasco, as cidades portuárias tinham muita gente morando apertada, armazéns cheios de grãos e ratos, e navios chegando todo dia. Eram o lugar perfeito para a doença.', at: [12.33, 45.44], s: 'r' }
  ],
  cam: [17, 39, 4.6],
  lines: [{ k: 's', n: 'Para o Egito', v: 'nau', at: .5, p: [[15.6, 38.1], [20, 34.5], [26, 32], [29.9, 31.3]] }, { k: 's', v: 'canoa', p: [[29.92, 31.2], [30.9, 30.6], [31.24, 30.05]] }, { k: 's', n: 'Para Marselha e Gênova', v: 'nau', at: .5, b: 1, p: [[15.6, 38.1], [12, 39.5], [9.5, 41.5], [7, 42.6], [5.4, 43.25]] }, { k: 's', v: 'nau', b: 1, p: [[9.5, 41.5], [9.2, 43.4], [8.93, 44.35]] }, { k: 's', n: 'Para Veneza', v: 'nau', at: .5, b: 1, p: [[15.6, 38.1], [17.5, 39.6], [18.6, 40.5], [16, 42.8], [12.4, 45.35]] }],
  marks: [{ p: [15.55, 38.19], n: 'Messina', k: 'town', at: 'r' }, { p: [29.92, 31.2], n: 'Alexandria, 1347', k: 'city', at: 'l' }, { p: [31.24, 30.04], n: 'Cairo', k: 'city', at: 'r' }, { p: [5.37, 43.3], n: 'Marselha, 1347', k: 'city', at: 'l', b: 1 }, { p: [8.93, 44.41], n: 'Gênova, 1348', k: 'city', at: 't', b: 1 }, { p: [12.33, 45.44], n: 'Veneza, 1348', k: 'city', at: 'r', b: 1 }, { p: [36.3, 33.5], n: 'Damasco, 1348', k: 'city', at: 'r', b: 2 }]
 },
 {
  tt: 1348, y: 'a doença', t: 'Pulgas, ratos e ar ruim', nopin: 1,
  beats: [
   { t: 'Hoje sabemos que a peste é causada por uma [[bactéria|um ser vivo de uma célula só, pequeno demais para ser visto sem microscópio]], a _Yersinia pestis_. Ela vive em roedores e passa para as pulgas que os picam.', cam: [10, 45, 5], at: [10, 45], s: 'r', img: { i: 0 } },
   { t: 'Quando o rato morre, a pulga pica uma pessoa. Surgem febre e caroços doloridos, chamados [[bubões|ínguas inchadas, no pescoço, nas axilas ou na virilha; deles vem o nome peste bubônica]]. Quando a bactéria chega aos pulmões, a pessoa tosse sangue e passa a doença aos outros pelo ar. Os historiadores ainda discutem qual dos caminhos pesou mais.', at: [10, 45], s: 'r', img: { i: 1 } },
   { np: 1, t: 'Em 1348, ninguém conhecia micróbios. Os médicos da Universidade de Paris disseram que a causa era um encontro dos planetas Saturno, Júpiter e Marte, em 1345, que teria estragado o ar. Muitos padres diziam que era um castigo de Deus.', at: [2.35, 48.85], s: 'l', img: { i: 2 } }
  ],
  img: [{ f: 'img/peste/pulga.jpg', fr: 'foto', tl: 'A pulga do rato', c: 'Uma pulga de rato, _Xenopsylla cheopis_, infectada com a bactéria da peste, em foto de laboratório de 1948. A mancha escura é o sangue com as bactérias.', a: 'CDC / Dr. Pratt, 1948 · domínio público, via Wikimedia Commons' }, { f: 'img/peste/doentes.jpg', fr: 'quadro', tl: 'Doentes cobertos de feridas', c: 'Pintura de 1411, da Bíblia de Toggenburg, na Suíça. Ela mostra as úlceras, uma das pragas do Egito contadas na Bíblia; o pintor não diz que pintou a peste, mas a imagem é muito usada para mostrar como eram os doentes.', a: 'Autor desconhecido, 1411 · domínio público, via Wikimedia Commons' }, { f: 'img/peste/clemente.jpg', fr: 'quadro', tl: 'O papa Clemente VI', c: 'O papa Clemente VI, que vivia em Avinhão, no sul da França, durante a peste, num afresco de Matteo Giovannetti no palácio dos papas.', a: 'Matteo Giovannetti, século XIV · domínio público, via Wikimedia Commons' }],
  cam: [10, 45, 5],
  marks: [{ p: [2.35, 48.85], n: 'Paris', k: 'cap', at: 'r', b: 2 }, { p: [4.81, 43.95], n: 'Avinhão, a cidade do papa', k: 'church', at: 'l', b: 2 }]
 },
 {
  tt: 1348, y: '1348', t: 'O ano da grande mortandade', nopin: 1,
  beats: [
   { t: 'Em 1348, a peste subiu pela Itália e pela França. Em Florença, morreu talvez metade dos moradores. O escritor Giovanni Boccaccio, que estava lá, contou que os mortos eram tantos que eram enterrados em valas, uns por cima dos outros.', cam: [5, 47, 5], at: [11.25, 43.77], s: 'l' },
   { t: 'No verão, chegou a Paris. Em junho, um navio a levou ao porto de Melcombe, no sul da Inglaterra, e no outono ela estava em Londres.', at: [-0.1, 51.5], s: 'l' },
   { np: 1, t: 'Famílias abandonavam os doentes por medo, e faltavam padres para os enterros e médicos para os doentes. Em muitas aldeias, quase ninguém sobrou para colher o trigo.', at: [3.39, 50.6], s: 'r', img: { i: 0 } }
  ],
  img: [{ f: 'img/peste/tournai.jpg', fr: 'quadro', tl: 'Os enterros de Tournai', c: 'Moradores de Tournai, na atual Bélgica, enterram os mortos da peste, numa pintura da crônica do abade Gilles Li Muisis, que viveu a epidemia.', a: 'Autor desconhecido, c. 1350 · domínio público, via Wikimedia Commons' }],
  cam: [5, 47, 5],
  lines: [{ k: 's', n: 'Pela Itália', v: 'pe', at: .5, p: [[8.93, 44.41], [10.4, 43.72], [11.25, 43.77]] }, { k: 's', n: 'Subindo o rio Ródano', v: 'pe', at: .5, p: [[5.37, 43.3], [4.81, 43.95], [4.85, 45.75], [3.5, 47.5], [2.35, 48.85]] }, { k: 's', n: 'Para a Inglaterra', v: 'nau', at: .5, b: 1, p: [[-1.5, 46.5], [-4.5, 48.2], [-3.5, 49.8], [-2.46, 50.61]] }, { k: 's', v: 'pe', b: 1, p: [[-2.46, 50.61], [-1.3, 51.1], [-0.1, 51.5]] }, { k: 's', v: 'pe', b: 2, p: [[2.35, 48.85], [3.0, 49.7], [3.39, 50.6]] }],
  marks: [{ p: [11.25, 43.77], n: 'Florença', k: 'city', at: 'r' }, { p: [2.35, 48.85], n: 'Paris', k: 'cap', at: 'r' }, { p: [-2.46, 50.61], n: 'Melcombe', k: 'city', at: 'l', b: 1 }, { p: [-0.1, 51.5], n: 'Londres', k: 'cap', at: 't', b: 1 }, { p: [3.39, 50.6], n: 'Tournai', k: 'city', at: 't', b: 2 }]
 },
 {
  tt: 1349, y: '1348–1349', t: 'A culpa jogada nos outros', nopin: 1,
  beats: [
   { t: 'Com medo e sem explicação, muita gente procurou culpados. Correu o boato de que os judeus envenenavam os poços. Era mentira: os judeus morriam de peste como todo mundo.', cam: [8, 49, 12], at: [7.75, 48.58], s: 'r' },
   { t: 'Mesmo assim, comunidades judaicas inteiras foram massacradas. Em Estrasburgo, em fevereiro de 1349, centenas de judeus foram queimados vivos; um cronista da cidade falou em 2 mil. Houve matanças em Basileia, Mainz, Colônia e muitas outras cidades.', at: [7.75, 48.58], s: 'r' },
   { np: 1, t: 'Em 1348, o papa Clemente VI escreveu que os judeus não tinham culpa, já que morriam também e a peste chegava a lugares onde não vivia nenhum judeu. Poucos o ouviram.', at: [8.27, 50.0], s: 'r' },
   { t: 'Outros andavam em procissão de cidade em cidade chicoteando as próprias costas, para pedir perdão a Deus. Eram os [[flagelantes|grupos que se chicoteavam em público como penitência; o papa os condenou em 1349]].', at: [3.39, 50.6], s: 'l', img: { i: 0 } }
  ],
  img: [{ f: 'img/peste/flagelantes.jpg', fr: 'quadro', tl: 'Os flagelantes', c: 'Flagelantes em Tournai, em 1349, numa pintura de Pierart dou Tielt para a crônica de Gilles Li Muisis.', a: 'Pierart dou Tielt, c. 1350 · domínio público, via Wikimedia Commons' }],
  cam: [8, 49, 12],
  marks: [{ p: [7.75, 48.58], n: 'Estrasburgo, fev. 1349', k: 'battle', at: 'l' }, { p: [7.59, 47.56], n: 'Basileia', k: 'battle', at: 'l', b: 1 }, { p: [8.27, 50.0], n: 'Mainz', k: 'battle', at: 'l', b: 1 }, { p: [6.96, 50.94], n: 'Colônia', k: 'battle', at: 'l', b: 1 }, { p: [3.39, 50.6], n: 'Tournai', k: 'city', at: 'l', b: 3 }]
 },
 {
  tt: [1349, 1353], y: '1349–1353', t: 'Até o norte gelado', nopin: 1,
  beats: [
   { t: 'Em 1349, um navio inglês levou a peste a Bergen, na Noruega. Ela atravessou a Alemanha, a Escandinávia e o mar Báltico.', cam: [15, 54, 3.6], at: [5.32, 60.39], s: 'r' },
   { t: 'Em 1351 e 1352, chegou ao noroeste da Rússia, a Pskov e Novgorod. Em 1353, matou em Moscou o grão-príncipe Simeão, o governante da cidade. Ela tinha dado quase uma volta inteira: começou a leste da Horda Dourada e voltou para as terras vizinhas, desta vez pelo norte.', at: [37.62, 55.75], s: 'l' },
   { np: 1, t: 'Alguns lugares escaparam ou sofreram menos, como partes da Polônia e de Flandres; os historiadores discutem por quê. Mas, em cinco anos, quase toda a Europa tinha sido atingida.', at: [19, 51.5], s: 'r' }
  ],
  cam: [15, 54, 3.6],
  lines: [{ k: 's', n: 'Para a Noruega, 1349', v: 'nau', at: .5, p: [[-0.1, 51.5], [2, 54], [4, 58], [5.3, 60.3]] }, { k: 's', n: 'Pela Alemanha e pelo Báltico', v: 'pe', at: .5, p: [[7.75, 48.58], [9.5, 51], [10.7, 53.9], [14, 54.5], [18.6, 54.4], [24.1, 56.9], [28.3, 57.8], [31.3, 58.5]] }, { k: 's', v: 'pe', b: 1, p: [[31.3, 58.5], [35, 57], [37.6, 55.8]] }],
  marks: [{ p: [5.32, 60.39], n: 'Bergen, 1349', k: 'city', at: 'r' }, { p: [28.33, 57.82], n: 'Pskov, 1352', k: 'city', at: 'l', b: 1 }, { p: [31.27, 58.52], n: 'Novgorod', k: 'city', at: 'r', b: 1 }, { p: [37.62, 55.75], n: 'Moscou, 1353', k: 'city', at: 'r', b: 1 }]
 },
 {
  tt: [1377, 1423], y: '1377–1423', t: 'Quarenta dias', nopin: 1,
  beats: [
   { t: 'A peste voltou muitas vezes. Em 1377, a cidade de Ragusa, a Dubrovnik de hoje, no mar Adriático, decidiu que quem chegasse de um lugar com peste ficaria 30 dias isolado fora da cidade antes de entrar.', cam: [16, 43.5, 14], at: [18.11, 42.64], s: 'r' },
   { t: 'Veneza fez algo parecido: em 1423, abriu numa ilha um hospital só para os doentes de peste, o lazareto. Com o tempo, o isolamento passou a ser de 40 dias. Do italiano _quaranta giorni_, “quarenta dias”, vem a palavra quarentena.', at: [12.33, 45.44], s: 'l' },
   { np: 1, t: 'Ninguém sabia por que funcionava, mas funcionava em parte: separar os recém-chegados dava tempo para a doença aparecer antes que eles entrassem na cidade.', at: [18.11, 42.64], s: 'r', img: { i: 0 } }
  ],
  img: [{ f: 'img/peste/lazareti.jpg', fr: 'foto', tl: 'Os lazaretos de Dubrovnik', c: 'Os lazaretos de Dubrovnik, prédios construídos nos séculos XVI e XVII para isolar quem chegava, em foto de 2009.', a: 'Lasta, 2009 · domínio público, via Wikimedia Commons' }],
  cam: [16, 43.5, 14],
  marks: [{ p: [18.11, 42.64], n: 'Ragusa (Dubrovnik), 1377', k: 'church', at: 'r' }, { p: [12.33, 45.44], n: 'Veneza, 1423', k: 'church', at: 'l', b: 1 }]
 },
 {
  kind: 'epi', y: 'depois', t: 'Um mundo com menos gente',
  beats: [
   { ask: 1 },
   { np: 1, t: 'A peste correu tão depressa porque a Europa e a Ásia estavam ligadas pelo comércio. Da Ásia Central, ela seguiu as caravanas até o mar Negro; dali, os navios genoveses a levaram de porto em porto. Pulgas, ratos e pessoas doentes viajavam juntos.', cam: [20, 46, 3.2], at: [35.38, 45.03], s: 'r' },
   { t: 'E o que mudou? Com menos gente para trabalhar, os camponeses que sobreviveram passaram a pedir salários maiores. Na Inglaterra, uma lei de 1351 tentou proibir os aumentos. A raiva acumulada ajudou a causar a Revolta dos Camponeses de 1381.', at: [-0.1, 51.5], s: 'r', img: { i: 0 } },
   { t: 'A peste voltou de tempos em tempos até o século XVIII. Só em 1894 o médico Alexandre Yersin descobriu a bactéria. Hoje a doença ainda existe em alguns lugares, mas é curada com antibióticos.', at: [12, 47], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/peste/tyler.jpg', fr: 'quadro', tl: 'A Revolta dos Camponeses', c: 'A morte de Wat Tyler, líder da Revolta dos Camponeses de 1381, diante do rei Ricardo II, numa pintura das _Crônicas_ de Jean Froissart feita por volta de 1483.', a: 'Crônicas de Froissart, c. 1483 · domínio público, via Wikimedia Commons' }],
  quiz: [
   { q: 'Por que a peste se espalhou tão depressa pelo Mediterrâneo?', o: ['Porque o vento levava a doença por cima do mar', 'Porque viajava nos navios de comércio, com ratos, pulgas e marinheiros doentes, de porto em porto', 'Porque os exércitos mongóis invadiram a Itália'], a: 1, e: 'Os navios genoveses saídos do mar Negro levaram a doença a Constantinopla, Messina, Alexandria, Marselha e Veneza em poucos meses.' },
   { q: 'Por que comunidades judaicas foram massacradas em 1348 e 1349?', o: ['Porque um boato falso dizia que os judeus envenenavam os poços', 'Porque os judeus não pegavam a peste', 'Porque o papa mandou'], a: 0, e: 'Era mentira: os judeus morriam também. O próprio papa Clemente VI escreveu que eles não tinham culpa.' },
   { q: 'Por que os camponeses que sobreviveram passaram a ganhar mais?', o: ['Porque os reis distribuíram ouro', 'Porque a peste deixou a terra mais fértil', 'Porque, com tantos mortos, faltava gente para trabalhar'], a: 2, e: 'Com menos trabalhadores, quem sobrou podia pedir salários maiores, apesar das leis que tentavam impedir.' }
  ],
  cam: [20, 46, 3.2],
  lines: [{ k: 's', arrow: false, p: [[75, 42.8], [62, 43], [47.4, 46.6], [35.38, 45.03], [29, 41], [15.55, 38.19], [5.37, 43.3], [2.35, 48.85], [-0.1, 51.5], [5.32, 60.39]] }]
 }
 ]
},
/* Aníbal: as fontes antigas são Políbio (que conversou com quem viveu a guerra) e Tito Lívio (romano, escreveu dois séculos depois); números e o caminho nos Alpes são incertos. */
{
 id: 'anibal', cover: 'img/capas/anibal.jpg', thumb: 'img/capas/anibal-p.jpg', group: 'Antiguidade', y0: -218,
 som: ['epico', 'mar', 'antigo', 'viagem', 'epico', 'guerra', 'triste', 'tenso', 'epico', 'calmo'],
 title: 'Aníbal e os elefantes nos Alpes',
 period: '218–202 a.C.',
 place: 'Da Espanha à Itália',
 lead: 'Para atacar Roma por onde ninguém esperava, um general de Cartago atravessou os Pireneus e os Alpes com um exército e dezenas de elefantes de guerra.',
 ask: 'Como Aníbal levou um exército com elefantes até a Itália e venceu Roma tantas vezes, e por que, mesmo assim, perdeu a guerra?',
 pin: { p: [10.32, 36.85], n: 'Cartago' },
 legend: { s: 'Aníbal e Cartago', r: 'Roma' },
 sources: 'Políbio, _Histórias_, livros III a XV (c. 150 a.C.); Tito Lívio, _História de Roma_, livros XXI a XXX (c. 25 a.C.); Adrian Goldsworthy, _The Fall of Carthage_ (2000); Dexter Hoyos, _Hannibal’s Dynasty_ (2003); Richard Miles, _Carthage Must Be Destroyed_ (2010).',
 steps: [
 {
  kind: 'intro', y: '218 a.C.', t: 'Elefantes na neve', nopin: 1,
  beats: [
   { t: 'No outono de 218 a.C., um exército subiu as montanhas mais altas da Europa, os Alpes. Levava soldados da África e da Espanha, cavalos e 37 elefantes de guerra.', cam: [8, 45.5, 13], at: [7, 45.15], s: 'r' },
   { t: 'O comandante era Aníbal, de 29 anos, general de Cartago, uma cidade rica do norte da África. O inimigo era Roma, que ficava do outro lado das montanhas.', cam: [10, 41, 5], at: [10.32, 36.85], s: 'r', img: { i: 0 } },
   { np: 1, t: 'Quase tudo o que sabemos vem de dois historiadores antigos: o grego Políbio, que conversou com pessoas que viveram a guerra, e o romano Tito Lívio, que escreveu quase dois séculos depois. Os dois contam a história do lado de Roma.', at: [12.48, 41.89], s: 'r', img: { off: 1 } },
   { ask: 1 }
  ],
  img: [{ f: 'img/anibal/busto.jpg', fr: 'foto', tl: 'Um retrato de Aníbal?', c: 'Busto de mármore achado em Cápua, na Itália, que por muito tempo foi chamado de retrato de Aníbal. Não se sabe se é mesmo ele.', a: 'Foto de H. L. Havell, _Republican Rome_ (1914) · domínio público, via Wikimedia Commons' }],
  cam: [8, 45.5, 13], lay: ['relevo'],
  marks: [{ p: [7, 45.15], n: 'Alpes', k: 'city', at: 'b' }, { p: [10.32, 36.85], n: 'Cartago', k: 'cap', at: 'r', b: 1 }, { p: [12.48, 41.89], n: 'Roma', k: 'cap', at: 'r', b: 1 }]
 },
 {
  tt: [-264, -241], y: '264–241 a.C.', t: 'Duas cidades, um mar', nopin: 1, hist: -323,
  beats: [
   { t: 'Cartago foi fundada por fenícios, um povo de navegadores do atual Líbano. Por volta de 300 a.C., dominava o norte da África, o sul da Espanha, a Sardenha e parte da Sicília. Vivia do comércio pelo mar e tinha a maior frota do Mediterrâneo.', cam: [9, 39, 5.5], at: [10.32, 36.85], s: 'r', img: { i: 0 } },
   { t: 'Roma era uma cidade da Itália central que, pouco a pouco, tinha dominado quase toda a península. O mapa mostra 323 a.C., quando Roma ainda era pequena.', at: [12.48, 41.89], s: 'r', img: { off: 1 } },
   { np: 1, t: 'Em 264 a.C., as duas brigaram pela Sicília, a ilha entre elas. Foi a Primeira Guerra Púnica (os romanos chamavam os cartagineses de _poeni_, “fenícios”). Durou 23 anos. Roma construiu uma frota do nada, venceu e tomou a ilha; pouco depois, tomou também a Sardenha e a Córsega.', at: [14.2, 37.5], s: 'r' }
  ],
  img: [{ f: 'img/anibal/cartago.jpg', fr: 'foto', tl: 'Os portos de Cartago', c: 'O que restou do porto militar de Cartago, que era redondo e guardava os navios de guerra, perto de Túnis, em 2024.', a: 'Sharon Hahn Darlin, 2024 · CC BY 2.0, via Wikimedia Commons' }],
  cam: [9, 39, 5.5],
  hh: [{ n: 'Império Cartaginês', y: -323, k: 's', lab: 'Cartago', at: [3, 33.5] }, { n: 'Roma', y: -323, k: 'r', lab: 'Roma em 323 a.C.', at: [13.2, 43.2], b: 1 }],
  marks: [{ p: [10.32, 36.85], n: 'Cartago', k: 'cap', at: 'r' }, { p: [12.48, 41.89], n: 'Roma', k: 'cap', at: 'r', b: 1 }, { p: [14.2, 37.5], n: 'Sicília', k: 'battle', at: 'r', b: 2 }]
 },
 {
  tt: [-237, -219], y: '237–219 a.C.', t: 'Um juramento na Espanha', nopin: 1,
  beats: [
   { t: 'Para compensar o que tinha perdido, o general cartaginês Amílcar Barca foi conquistar terras na Espanha, ricas em minas de prata. Levou junto o filho Aníbal, então com 9 anos.', cam: [-1, 39.5, 9], at: [-0.98, 37.6], s: 'r' },
   { t: 'Segundo Políbio, o próprio Aníbal contou, muitos anos depois, que o pai o fez jurar diante de um altar que nunca seria amigo de Roma.', at: [-0.98, 37.6], s: 'r', img: { i: 0 } },
   { np: 1, t: 'O cunhado dele fundou Cartago Nova, a Cartagena de hoje. Em 221 a.C., Aníbal, com 25 anos, assumiu o comando. Em 219, cercou por oito meses Sagunto, uma cidade aliada de Roma, e a tomou. Roma declarou guerra: começava a Segunda Guerra Púnica.', at: [-0.27, 39.68], s: 'l', img: { i: 1 } }
  ],
  img: [{ f: 'img/anibal/juramento.jpg', fr: 'quadro', tl: 'O juramento de Aníbal', c: '_O juramento de Aníbal_, como o imaginou o pintor Benjamin West em 1770, quase dois mil anos depois.', a: 'Benjamin West, 1770 · Royal Collection · domínio público, via Wikimedia Commons' }, { f: 'img/anibal/sagunto.jpg', fr: 'foto', tl: 'O morro de Sagunto', c: 'O castelo de Sagunto, perto de Valência, na Espanha, construído muito depois, no mesmo morro da cidade que Aníbal cercou.', a: 'Diego Delso, 2015 · CC BY-SA 4.0, via Wikimedia Commons' }],
  cam: [-1, 39.5, 9],
  marks: [{ p: [-0.98, 37.6], n: 'Cartago Nova', k: 'city', at: 'r' }, { p: [-0.27, 39.68], n: 'Sagunto, 219 a.C.', k: 'battle', at: 'r', b: 2 }]
 },
 {
  tt: -218, y: 'primavera e verão de 218 a.C.', t: 'Pelos Pireneus e pelo Ródano', nopin: 1,
  beats: [
   { t: 'Roma esperava lutar na Espanha e na África, onde tinha a frota. Aníbal fez o contrário: em 218 a.C., foi por terra até a Itália. Políbio diz que ele saiu com cerca de 90 mil soldados de infantaria e 12 mil cavaleiros; o número talvez seja exagerado.', cam: [2.5, 42.5, 6], at: [-0.98, 37.6], s: 'r' },
   { t: 'Atravessou o rio Ebro e os Pireneus, as montanhas entre a Espanha e a França de hoje, lutando com os povos do caminho e deixando tropas para trás.', at: [2.9, 42.45], s: 'r' },
   { np: 1, t: 'No sul da Gália, a França de hoje, chegou ao largo rio Ródano. Os soldados cruzaram em barcos e canoas. Para os elefantes, construíram grandes jangadas cobertas de terra, para que parecessem chão firme.', at: [4.7, 43.95], s: 'r', img: { i: 0 } }
  ],
  img: [{ f: 'img/anibal/rodano.jpg', fr: 'doc', tl: 'Elefantes no Ródano', c: 'A travessia dos elefantes pelo rio Ródano, numa gravura de Carl Emil Doepler de 1849.', a: 'Carl Emil Doepler, 1849 · domínio público, via Wikimedia Commons' }],
  cam: [2.5, 42.5, 6], lay: ['relevo'],
  lines: [{ k: 's', n: 'Marcha de Aníbal', v: 'tropa', at: .45, p: [[-0.98, 37.6], [-0.4, 39.4], [0.6, 40.7], [2.2, 41.6], [2.9, 42.45], [3.3, 43.2], [4.7, 43.95]] }],
  marks: [{ p: [-0.98, 37.6], n: 'Cartago Nova', k: 'city', at: 'r' }, { p: [2.9, 42.45], n: 'Pireneus', k: 'city', at: 'r', b: 1 }, { p: [4.7, 43.95], n: 'Travessia do Ródano', k: 'star', at: 'r', b: 2 }]
 },
 {
  tt: -218, y: 'outono de 218 a.C.', t: 'A travessia dos Alpes',
  cnt: [{ n: 'Soldados (Políbio)', max: 46000, v: [[0, 46000], [2, 26000]] }], nopin: 1,
  beats: [
   { t: 'Depois do Ródano vieram os Alpes. Não se sabe por qual passagem Aníbal subiu: os historiadores discutem isso há séculos, e o traçado no mapa é só uma hipótese.', cam: [7.5, 45.3, 15], at: [6.8, 45.1], s: 'r' },
   { t: 'Era outono, e já nevava no alto. Povos da montanha atacavam a coluna nos desfiladeiros; homens, cavalos e animais de carga caíam nos precipícios. Lívio conta que uma rocha bloqueou o caminho e foi quebrada com fogo e vinagre; muitos historiadores duvidam.', at: [7.0, 45.15], s: 'r', img: { i: 0 } },
   { np: 1, t: 'Cerca de 15 dias depois, o exército desceu para o vale do rio Pó, no norte da Itália. Segundo uma inscrição que o próprio Aníbal mandou gravar, chegaram uns 20 mil soldados a pé e 6 mil cavaleiros. Os elefantes sobreviveram à travessia.', at: [7.68, 45.07], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/anibal/alpes.jpg', fr: 'quadro', tl: 'Tempestade nos Alpes', c: '_Tempestade de neve: Aníbal e o seu exército atravessando os Alpes_, quadro do pintor inglês William Turner, de 1812. A tempestade escura quase esconde os soldados, lá embaixo.', a: 'J. M. W. Turner, 1812 · Tate, Londres · domínio público, via Wikimedia Commons' }],
  cam: [7.5, 45.3, 15], lay: ['relevo'],
  lines: [{ k: 's', n: 'Um caminho possível', v: 'tropa', at: .4, p: [[4.7, 43.95], [5.1, 44.4], [5.6, 44.85], [6.3, 45.1], [6.9, 45.2], [7.68, 45.07]] }],
  marks: [{ p: [7.68, 45.07], n: 'Vale do Pó (atual Turim)', k: 'city', at: 'r', b: 2 }]
 },
 {
  tt: [-218, -217], y: '218–217 a.C.', t: 'Trébia e Trasimeno', nopin: 1,
  beats: [
   { t: 'Em dezembro de 218 a.C., junto ao rio Trébia, Aníbal escondeu tropas numa vala e atraiu os romanos para uma travessia de água gelada. Atacados pelos lados e por trás, os romanos perderam milhares de homens. Muitos povos gauleses do norte da Itália passaram para o lado de Aníbal.', cam: [11.5, 43.5, 10], at: [9.6, 45.0], s: 'r' },
   { t: 'O inverno, porém, matou quase todos os elefantes. Lívio conta que Aníbal, doente de um olho, atravessou os pântanos da Toscana montado no último deles.', at: [11, 43.8], s: 'r' },
   { np: 1, t: 'Em junho de 217, junto ao lago Trasimeno, o exército do cônsul romano Flamínio marchava numa estrada estreita entre os morros e a água, na neblina. Aníbal o esperava escondido nos morros. Cerca de 15 mil romanos morreram, Flamínio entre eles.', at: [12.1, 43.15], s: 'r', img: { i: 0 } }
  ],
  img: [{ f: 'img/anibal/trasimeno.jpg', fr: 'foto', tl: 'O lago Trasimeno', c: 'O lago Trasimeno visto de Tuoro, perto de onde passava a estrada da emboscada, em 2021.', a: 'PROPOLI87, 2021 · CC BY-SA 4.0, via Wikimedia Commons' }],
  cam: [11.5, 43.5, 10],
  lines: [{ k: 's', n: 'Aníbal na Itália', v: 'tropa', at: .3, p: [[7.68, 45.07], [9.0, 45.1], [9.6, 45.0], [10.4, 44.5], [11, 43.8], [11.9, 43.3], [12.1, 43.15]] }],
  marks: [{ p: [9.6, 45.0], n: 'Trébia, dez. 218', k: 'battle', at: 'l' }, { p: [12.1, 43.15], n: 'Trasimeno, jun. 217', k: 'battle', at: 'r', b: 2 }, { p: [12.48, 41.89], n: 'Roma', k: 'cap', at: 'r', b: 2 }]
 },
 {
  tt: -216, y: '2 de agosto de 216 a.C.', t: 'Canas', nopin: 1,
  beats: [
   { t: 'Em 216 a.C., Roma juntou o maior exército da sua história, talvez 80 mil homens, e foi enfrentar Aníbal em Canas, no sul da Itália. Os cartagineses eram uns 50 mil.', cam: [15, 41.5, 12], at: [16.13, 41.3], s: 'r' },
   { t: 'Aníbal pôs no centro as tropas mais fracas, que recuaram de propósito.', cam: [16.1400, 41.3043, 1500], at: [16.1400, 41.2918], s: 'b' },
   { t: 'Os romanos avançaram e entraram fundo na linha inimiga.', at: [16.1400, 41.2918], s: 'b' },
   { t: 'Então os soldados africanos atacaram pelos lados, e a cavalaria fechou a saída por trás.', at: [16.1400, 41.2918], s: 'b' },
   { t: 'Os romanos ficaram cercados, apertados demais para lutar.', at: [16.1400, 41.2918], s: 'b' },
   { np: 1, t: 'Morreram dezenas de milhares de romanos num único dia: Políbio fala em 70 mil, Lívio em quase 50 mil. Quase toda família de Roma perdeu alguém. Até hoje, Canas é estudada nas escolas militares.', at: [16.13, 41.3], s: 'r', img: { i: 0 } }
  ],
  img: [{ f: 'img/anibal/canas.jpg', fr: 'foto', tl: 'O campo de Canas', c: 'A planície de Canas, na Apúlia, vista do morro onde ficava a cidade, com uma coluna que lembra a batalha, em 2010.', a: 'Jörg Schulz, 2010 · CC BY-SA 3.0, via Wikimedia Commons' }],
  cam: [15, 41.5, 12],
  bat: { p: [16.14, 41.31], nota: 'Cada ponto: uns mil homens. Esquema ampliado; o lugar exato é discutido.', np: [0, 1.62], rio: [[-4.6, -2.4], [-3.7, -1.5], [-3.2, -.5], [-2.95, .4], [-2.4, 1.3], [-1.3, 2.1], [.4, 2.9], [1.6, 3.6]], rn: ['Rio Ofanto', [-3.6, .5]],
   u: [
    { n: 'Infantaria romana', k: 'r', s: 'p', q: 72, c: 12, l: 't', f: { 1: [0, .75, 1.7, .55, 180], 2: [0, .32, 1.35, .62, 180], 3: [0, .1, 1.1, .6, 180], 4: [0, .08, .86, .46, 180] }, d: { 4.6: .3, 5: .75 } },
    { n: 'Centro: gauleses e iberos', k: 's', s: 'p', q: 24, c: 12, l: 'b', f: { 1: [0, -.12, 1.7, .14, 0, .34], 1.5: [0, -.32, 1.7, .14, 0, 0], 2: [0, -.42, 1.7, .14, 0, -.36], 3: [0, -.5, 1.4, .14, 0, -.3], 4: [0, -.42, 1.1, .14, 0, -.2] }, d: { 5: .2 } },
    { n: 'Africanos', k: 's', s: 'p', q: 6, c: 2, l: 'b', f: { 1: [-1.12, -.4, .16, .3, 0], 3: [-.8, .06, .14, .46, 0], 4: [-.62, .06, .13, .42, 0] } },
    { n: 'Africanos', k: 's', s: 'p', q: 6, c: 2, l: 'b', f: { 1: [1.12, -.4, .16, .3, 0], 3: [.8, .06, .14, .46, 0], 4: [.62, .06, .13, .42, 0] } },
    { n: 'Cavalaria romana', k: 'r', s: 'c', q: 3, c: 3, l: 't', out: 2, f: { 1: [-1.95, .75, .3, .1, 180], 2: [-2, 1.3, .3, .1, 0] } },
    { n: 'Cavalaria de Aníbal', k: 's', s: 'c', q: 6, c: 3, l: 't', f: { 1: [-1.95, -.35, .3, .14, 0], 2: [-1.95, .6, .3, .14, 0], 3: [0, .78, 1, .1, 180], 4: [0, .6, .8, .1, 180] } },
    { n: 'Cavalaria aliada de Roma', k: 'r', s: 'c', q: 4, c: 4, l: 't', out: 3, f: { 1: [1.95, .75, .36, .1, 180], 3: [2.7, 1.4, .36, .1, 40] } },
    { n: 'Cavaleiros da Numídia', k: 's', s: 'c', q: 4, c: 4, l: 'b', f: { 1: [1.95, -.35, .36, .1, 0], 2: [1.95, .2, .36, .1, 0], 3: [2.3, .85, .36, .1, 40] } }] },
  lines: [{ k: 's', v: 'tropa', out: 1, p: [[12.1, 43.15], [13.5, 42.4], [15, 41.8], [16.13, 41.3]] }],
  marks: [{ p: [16.13, 41.3], n: 'Canas', k: 'battle', at: 'r', out: 1 }, { p: [12.48, 41.89], n: 'Roma', k: 'cap', at: 'l' }]
 },
 {
  tt: [-216, -203], y: '216–203 a.C.', t: 'Quinze anos na Itália',
  dec: { b: 0, t: 'Marchar sobre Roma?', quem: 'Aníbal, agosto de 216 a.C., depois de Canas',
   c: 'Você acaba de destruir o maior exército que Roma já juntou. A cidade está a uns 400 km, atrás de muralhas altas, e você não trouxe máquinas de cerco. Segundo o historiador Lívio, Maárbal, o chefe da sua cavalaria, quer partir já: promete que em cinco dias vocês jantarão em Roma.',
   o: [{ t: 'Marchar já sobre Roma', r: 'Roma estava em pânico. Mas os soldados estavam exaustos, e um cerco sem máquinas podia durar meses, com o seu exército parado em terra inimiga.' },
    { t: 'Ficar no sul e atrair os aliados de Roma', r: 'Roma vivia dos soldados das cidades aliadas. Sem elas, cairia sem cerco. O plano dependia de que quase todas mudassem de lado.' },
    { t: 'Oferecer a paz', r: 'Quase todo povo daquele tempo aceitaria negociar depois de uma derrota assim.' }],
   a: 1, w: 'Aníbal não marchou. Ficou no sul e também mandou oferecer a paz, mas o Senado nem recebeu o enviado. Lívio conta que Maárbal reclamou: “Você sabe vencer, Aníbal, mas não sabe usar a vitória”. Até hoje se discute quem tinha razão.', f: 'Tito Lívio, História de Roma, livro XXII' }, nopin: 1,
  beats: [
   { t: 'Depois de Canas, todos esperavam que Aníbal atacasse Roma. Ele não atacou: não tinha máquinas para derrubar muralhas tão grandes. Apostou que os aliados de Roma na Itália se rebelariam. Alguns passaram para o lado dele, como Cápua, mas a maioria continuou fiel a Roma.', cam: [14, 41.5, 7], at: [14.25, 41.08], s: 'r' },
   { t: 'Roma não pediu paz. Seguiu o plano do general Fábio Máximo: evitar batalhas grandes e cansar o inimigo, cortando a comida dele.', at: [12.48, 41.89], s: 'b' },
   { np: 1, t: 'Quem mais sofreu foram os camponeses do sul da Itália. Por 15 anos, os dois exércitos queimaram plantações, levaram o gado e destruíram aldeias para não deixar comida ao inimigo. Cidades que mudaram de lado foram punidas: quando Roma retomou Cápua, em 211 a.C., executou os seus líderes e vendeu muitos moradores como escravos.', at: [15.5, 40.8], s: 'r', img: { i: 0 } },
   { t: 'Em 207 a.C., o irmão de Aníbal, Asdrúbal, também atravessou os Alpes com reforços, mas foi derrotado e morto no rio Metauro antes de encontrá-lo.', at: [12.95, 43.75], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/anibal/moeda.jpg', fr: 'foto', tl: 'Uma moeda com elefante', c: 'Moeda de prata de Cartago, cunhada entre 213 e 210 a.C., durante a guerra, provavelmente para pagar os soldados. No verso, um elefante.', a: 'ArchaiOptix, 2022 · British Museum · CC BY-SA 4.0, via Wikimedia Commons' }],
  cam: [14, 41.5, 7],
  lines: [{ k: 's', n: 'Asdrúbal, 207 a.C.', v: 'tropa', at: .5, b: 3, p: [[7.68, 45.07], [9.7, 45.05], [11.3, 44.5], [12.95, 43.75]] }],
  marks: [{ p: [14.25, 41.08], n: 'Cápua', k: 'city', at: 'r' }, { p: [12.48, 41.89], n: 'Roma', k: 'cap', at: 'l', b: 1 }, { p: [12.95, 43.75], n: 'Metauro, 207 a.C.', k: 'battle', at: 'r', b: 3 }]
 },
 {
  tt: [-209, -202], y: '209–202 a.C.', t: 'Cipião vira o jogo', nopin: 1,
  beats: [
   { t: 'Roma encontrou um general à altura: Públio Cornélio Cipião, que tinha uns 25 anos. Em vez de perseguir Aníbal, ele atacou as bases de Cartago. Em 209 a.C., tomou Cartago Nova; em 206, expulsou os cartagineses da Espanha.', cam: [6, 39.5, 4.6], at: [-0.98, 37.6], s: 'r' },
   { t: 'Em 204, Cipião desembarcou na África, perto de Cartago. Desesperada, Cartago chamou Aníbal de volta. Depois de 15 anos na Itália, ele embarcou com o seu exército em 203.', at: [10.06, 37.06], s: 'r' },
   { np: 1, t: 'Em 202 a.C., os dois se enfrentaram em Zama, ao sul de Cartago.', cam: [10, 36.7, 14], at: [9.45, 36.3], s: 'l', img: { i: 0 } },
   { t: 'Aníbal tinha 80 elefantes, mas os romanos abriram corredores nas suas fileiras e deixaram os animais passar.', cam: [9.45, 36.2899, 1500], at: [9.4500, 36.2764], s: 'b', img: { off: 1 } },
   { t: 'A cavalaria de Masinissa, um rei da Numídia aliado de Roma, decidiu a batalha. Aníbal perdeu.', at: [9.4500, 36.2764], s: 'b' }
  ],
  img: [{ f: 'img/anibal/zama.jpg', fr: 'doc', tl: 'A batalha de Zama', c: 'A batalha de Zama, numa gravura de 1567 de Cornelis Cort, feita a partir de um desenho do pintor Giulio Romano. Os elefantes aparecem com torres nas costas.', a: 'Cornelis Cort, 1567 · Art Institute of Chicago · domínio público, via Wikimedia Commons' }],
  cam: [6, 39.5, 4.6],
  bat: { p: [9.45, 36.3], nota: 'Cada ponto: uns mil homens; cada elefante: uns dez. Esquema ampliado; o lugar exato é discutido.', np: [0, 1.62],
   u: [
    { n: '', k: 'r', s: 'p', q: 6, c: 2, l: 't', f: { 3: [-0.8, .75, .14, .62, 180], 4: [-0.68, .05, .17, .3, 180] } },
    { n: '', k: 'r', s: 'p', q: 6, c: 2, l: 't', f: { 3: [-0.4, .75, .14, .62, 180], 4: [-0.34, .05, .17, .3, 180] } },
    { n: 'Infantaria romana', k: 'r', s: 'p', q: 6, c: 2, l: 't', f: { 3: [0, .75, .14, .62, 180], 4: [0.0, .05, .17, .3, 180] } },
    { n: '', k: 'r', s: 'p', q: 6, c: 2, l: 't', f: { 3: [0.4, .75, .14, .62, 180], 4: [0.34, .05, .17, .3, 180] } },
    { n: '', k: 'r', s: 'p', q: 6, c: 2, l: 't', f: { 3: [0.8, .75, .14, .62, 180], 4: [0.68, .05, .17, .3, 180] } },
    { n: '', k: '#5d6b78', s: 'e', q: 2, c: 1, l: 'b', out: 4, f: { 3: [-0.6, .02, .2, .2, 0], 3.4: [-0.6, 1.3, .2, .2, 0] } },
    { n: '', k: '#5d6b78', s: 'e', q: 2, c: 1, l: 'b', out: 4, f: { 3: [-0.2, .02, .2, .2, 0], 3.4: [-0.2, 1.3, .2, .2, 0] } },
    { n: '', k: '#5d6b78', s: 'e', q: 2, c: 1, l: 'b', out: 4, f: { 3: [0.2, .02, .2, .2, 0], 3.4: [0.2, 1.3, .2, .2, 0] } },
    { n: '', k: '#5d6b78', s: 'e', q: 2, c: 1, l: 'b', out: 4, f: { 3: [0.6, .02, .2, .2, 0], 3.4: [0.6, 1.3, .2, .2, 0] } },
    { n: '80 elefantes', k: '#5d6b78', s: 'e', q: 1, c: 1, l: 'l', out: 4, f: { 3: [-1, .02, .2, .1, 0], 3.4: [-1.02, 1.3, .2, .1, 0] } },
    { n: '', k: 's', s: 'p', q: 12, c: 12, f: { 3: [0, -.45, 1.9, .1, 0], 4: [0, -.3, 1.6, .1, 0] }, d: { 4.5: .7 } },
    { n: 'Infantaria de Cartago', k: 's', s: 'p', q: 12, c: 12, l: 'r', f: { 3: [0, -.7, 1.9, .1, 0], 4: [0, -.48, 1.7, .1, 0] }, d: { 4.5: .6 } },
    { n: 'Veteranos de Aníbal', k: 's', s: 'p', q: 14, c: 14, l: 'r', f: { 3: [0, -1.15, 1.9, .1, 0], 4: [0, -.7, 1.8, .1, 0] }, d: { 4.5: .5 } },
    { n: 'Cavalaria de Masinissa', k: 'r', s: 'c', q: 4, c: 4, l: 'l', f: { 3: [-1.8, .7, .4, .1, 180], 3.5: [-2.1, -1, .4, .1, 180], 4: [-.5, -1.02, .5, .1, 0] } },
    { n: 'Cavalaria romana', k: 'r', s: 'c', q: 2, c: 2, l: 'r', f: { 3: [1.8, .7, .2, .1, 180], 3.5: [2.1, -1, .2, .1, 180], 4: [.5, -1.02, .25, .1, 0] } },
    { n: '', k: 's', s: 'c', q: 2, c: 2, out: 4, f: { 3: [-1.8, -.5, .2, .1, 0], 3.5: [-2.6, -1.6, .2, .1, 180] } },
    { n: '', k: 's', s: 'c', q: 2, c: 2, out: 4, f: { 3: [1.8, -.5, .2, .1, 0], 3.5: [2.6, -1.6, .2, .1, 180] } }] },
  lines: [{ k: 'r', n: 'Cipião na Espanha, 209 a.C.', v: 'nau', at: .5, out: 1, p: [[12.48, 41.89], [9, 41], [4, 40], [0.5, 38.5], [-0.98, 37.6]] }, { k: 'r', n: 'Cipião na África, 204', v: 'nau', at: .5, b: 1, p: [[12.44, 37.8], [11.4, 37.5], [10.06, 37.06]] }, { k: 's', n: 'Aníbal volta, 203', v: 'nau', at: .5, b: 1, p: [[17.13, 39.08], [15, 37], [12.5, 36], [10.64, 35.83]] }],
  marks: [{ p: [-0.98, 37.6], n: 'Cartago Nova, 209', k: 'battle', at: 'r', out: 1 }, { p: [10.32, 36.85], n: 'Cartago', k: 'cap', at: 'r', b: 1 }, { p: [10.06, 37.06], n: 'Útica', k: 'city', at: 'l', b: 1 }, { p: [9.45, 36.3], n: 'Zama, 202 a.C.', k: 'battle', at: 'r', b: 2, out: 3 }]
 },
 {
  kind: 'epi', y: 'depois', t: 'O fim de Cartago',
  beats: [
   { t: 'A paz de 201 a.C. foi dura: Cartago perdeu a Espanha e quase toda a frota, pagou uma enorme indenização por 50 anos e ficou proibida de fazer guerra sem a permissão de Roma. O mapa mostra 200 a.C.', cam: [12, 39, 4], hist: -200, at: [10.32, 36.85], s: 'r' },
   { t: 'Aníbal ainda governou Cartago por um tempo, mas teve de fugir dos romanos e morreu no exílio, na atual Turquia, por volta de 183 a.C. Segundo os autores antigos, tomou veneno para não ser entregue.', at: [10.32, 36.85], s: 'r' },
   { np: 1, t: 'Em 146 a.C., depois de uma terceira guerra, Roma destruiu Cartago e vendeu os sobreviventes como escravos. A terra de Cartago virou uma província romana. O mapa mostra 100 a.C.', hist: -100, at: [12.48, 41.89], s: 'r' },
   { t: 'Roma continuou crescendo. Por volta do ano 1 a.C., já cercava o Mediterrâneo inteiro, que os romanos chamavam de _mare nostrum_, “nosso mar”.', hist: -1, at: [12.48, 41.89], s: 'r' },
   { ask: 1 },
   { np: 1, t: 'Aníbal chegou à Itália porque fez o que ninguém esperava: foi por terra, pelos Alpes. Venceu porque usava o terreno, as emboscadas e a cavalaria melhor do que os romanos.', hist: 0, at: [7, 45.15], s: 'r' },
   { t: 'Mas perdeu porque Roma não se rendeu nem depois de Canas: tinha mais gente para recrutar, a maioria dos aliados italianos ficou do lado dela, e Cipião atacou as bases de Cartago em vez de perseguir Aníbal.', at: [12.48, 41.89], s: 'b' }
  ],
  quiz: [
   { q: 'Por que Aníbal foi para a Itália por terra, atravessando os Alpes?', o: ['Porque Roma dominava o mar e esperava a guerra na Espanha e na África', 'Porque os elefantes não podiam viajar de navio', 'Porque o caminho pelos Alpes era o mais curto e fácil'], a: 0, e: 'Depois da primeira guerra, Roma tinha a frota mais forte. Pelos Alpes, Aníbal pegou os romanos de surpresa.' },
   { q: 'Por que Aníbal não conseguiu vencer a guerra, mesmo depois de Canas?', o: ['Porque os elefantes fugiram', 'Porque Roma não se rendeu, a maioria dos aliados italianos ficou fiel a ela e Aníbal não tinha como derrubar as muralhas', 'Porque Cartago mandou reforços demais'], a: 1, e: 'Aníbal apostava numa rebelião dos aliados de Roma. Ela não aconteceu, e Roma continuou formando exércitos.' },
   { q: 'Por que Aníbal deixou a Itália em 203 a.C.?', o: ['Porque Cipião desembarcou na África, e Cartago o chamou para defendê-la', 'Porque ficou doente', 'Porque conquistou Roma e voltou para casa'], a: 0, e: 'Cipião atacou as bases de Cartago: primeiro a Espanha, depois a própria África. Foi isso que tirou Aníbal da Itália.' }
  ],
  cam: [12, 39, 4],
  lines: [{ k: 's', arrow: false, p: [[-0.98, 37.6], [0.6, 40.7], [2.9, 42.45], [4.7, 43.95], [6.3, 45.1], [7.68, 45.07], [9.6, 45.0], [12.1, 43.15], [16.13, 41.3]] }],
  hh: [{ n: 'Roma', y: -200, k: 'r', lab: 'Roma em 200 a.C.', at: [13.5, 44.6], b: 0, out: 5 }, { n: 'Cartago', y: -200, k: 's', lab: 'Cartago em 200 a.C.', at: [9.6, 33.6], b: 0, out: 2 },
   { n: 'República Romana', y: -100, k: 'r', fill: .18, lab: 'Roma em 100 a.C.', at: [24, 41.4], b: 2, out: 5 }, { n: 'Império Romano', y: -1, k: 'r', fill: .1, lab: 'Roma em 1 a.C.', at: [27, 31.5], b: 3, out: 5 }],
  marks: [{ p: [12.48, 41.89], n: 'Roma', k: 'cap', at: 'r' }]
 }
 ]
},
/* Constantinopla: as fontes principais são cronistas que viveram o cerco ou escreveram logo depois (Nicolò Barbaro, Jorge Esfrantzes, Ducas, Critobulo, Leonardo de Quios); os números variam muito entre eles. */
{
 id: 'constantinopla', cover: 'img/capas/constantinopla.jpg', thumb: 'img/capas/constantinopla-p.jpg', group: 'Impérios, guerras e revoluções', y0: 1453,
 som: ['misterio', 'antigo', 'tenso', 'tenso', 'epico', 'guerra', 'mar', 'epico', 'triste', 'calmo'],
 title: 'A queda de Constantinopla',
 period: '1451–1453',
 place: 'Istambul',
 lead: 'A cidade de muralhas que resistiu por mil anos caiu diante de canhões gigantes e de navios arrastados por terra. Acabava o Império Bizantino.',
 ask: 'Como uma cidade que resistiu a cercos por mais de mil anos caiu em menos de dois meses?',
 pin: { p: [28.98, 41.008], n: 'Constantinopla' },
 legend: { s: 'Otomanos', r: 'Bizantinos' },
 sources: 'Nicolò Barbaro, _Diário do cerco de Constantinopla_ (1453); Jorge Esfrantzes, _Crônica_; Ducas, _História_; Critobulo de Imbros, _Vida de Maomé, o Conquistador_; Steven Runciman, _The Fall of Constantinople 1453_ (1965); Roger Crowley, _Constantinople: The Last Great Siege, 1453_ (2005); Jonathan Harris, _The End of Byzantium_ (2010).',
 steps: [
 {
  kind: 'intro', y: 'abril de 1453', t: 'A cidade das muralhas', nopin: 1,
  beats: [
   { t: 'Na primavera de 1453, um exército enorme acampou diante de Constantinopla, a cidade que hoje se chama Istambul, na Turquia. Ela fica num triângulo de terra entre dois mares, onde a Europa quase encosta na Ásia.', cam: [28.97, 41.02, 900], at: [28.98, 41.008], s: 'r' },
   { t: 'Do lado da terra, a cidade era protegida por muralhas que tinham mil anos e nunca tinham sido rompidas. Do lado de fora estava o sultão Maomé II, chefe do Império Otomano. Tinha 21 anos.', at: [28.925, 41.012], s: 'r' },
   { ask: 1 }
  ],
  cam: [28.97, 41.02, 900],
  lines: [{ k: 'w', n: 'Chifre de Ouro', arrow: false, at: .6, p: [[28.983, 41.02], [28.973, 41.0207], [28.966, 41.023], [28.9632, 41.0265], [28.9596, 41.03], [28.9554, 41.0335], [28.9492, 41.037], [28.947, 41.0405], [28.9419, 41.044], [28.9387, 41.0475], [28.9373, 41.051], [28.9387, 41.0545]] }, { k: 'r', n: 'Muralhas de terra', arrow: false, at: .5, b: 1, p: [[28.9405, 41.0365], [28.932, 41.026], [28.925, 41.012], [28.921, 40.996]] }],
  marks: [{ p: [28.98, 41.008], n: 'Constantinopla', k: 'cap', at: 'r' }]
 },
 {
  tt: [330, 1204], y: '330–1204', t: 'A Nova Roma', nopin: 1, hist: 400,
  beats: [
   { t: 'No ano 330, o imperador romano Constantino fez da pequena cidade grega de Bizâncio a nova capital do Império Romano e lhe deu o próprio nome: Constantinopla. O mapa mostra o ano 400, com o império já dividido em duas metades.', cam: [22, 40, 3.2], at: [28.98, 41.008], s: 'r' },
   { t: 'A metade de Roma, no ocidente, caiu no século V. A do oriente, com capital em Constantinopla, durou mais mil anos. Os historiadores a chamam de Império Bizantino; os seus habitantes falavam grego, eram cristãos ortodoxos e se diziam romanos.', at: [12.48, 41.89], s: 'r' },
   { np: 1, t: 'No ano 537, o imperador Justiniano terminou a Santa Sofia, a maior igreja do mundo cristão por quase mil anos. Mas, em 1204, a cidade foi saqueada por cruzados, cavaleiros cristãos vindos do ocidente. Nunca mais recuperou a força de antes.', cam: [28.97, 41.02, 900], at: [28.98, 41.008], s: 'r', img: { i: 0 } }
  ],
  img: [{ f: 'img/constantinopla/sofia.jpg', fr: 'foto', tl: 'A Santa Sofia', c: 'A Santa Sofia em 2013. A grande cúpula é do século VI; os minaretes, as torres finas em volta, foram acrescentados pelos otomanos depois de 1453.', a: 'Arild Vågen, 2013 · CC BY-SA 3.0, via Wikimedia Commons' }],
  cam: [22, 40, 3.2],
  marks: [{ p: [28.98, 41.008], n: 'Constantinopla', k: 'cap', at: 'r' }, { p: [12.48, 41.89], n: 'Roma', k: 'city', at: 'l', b: 1 }, { p: [28.98, 41.008], n: 'Santa Sofia', k: 'church', at: 'r', b: 2 }]
 },
 {
  tt: [1354, 1451], y: '1354–1451', t: 'Uma ilha cercada', nopin: 1, hist: 1400,
  beats: [
   { t: 'Enquanto o Império Bizantino encolhia, crescia o dos otomanos, um povo turco muçulmano da Anatólia, a parte asiática da Turquia de hoje. O nome vem do fundador da família, Osman.', cam: [26, 40, 7], at: [29.06, 40.19], s: 'r' },
   { t: 'Em 1354, os otomanos atravessaram para a Europa por Galípoli. Conquistaram a Grécia do norte, a Bulgária e a Sérvia, e mudaram a capital para Edirne. O mapa mostra o ano 1400: Constantinopla tinha virado uma ilha cercada por terras otomanas.', at: [26.555, 41.677], s: 'r' },
   { np: 1, t: 'Em 1451, um novo sultão subiu ao trono: Maomé II, de 19 anos. Desde o começo, ele queria uma coisa: tomar Constantinopla.', at: [26.555, 41.677], s: 'r', img: { i: 0 } }
  ],
  img: [{ f: 'img/constantinopla/mehmed.jpg', fr: 'quadro', tl: 'Maomé II', c: 'Maomé II pintado em 1480 por Gentile Bellini, um pintor de Veneza que passou mais de um ano na corte do sultão.', a: 'Gentile Bellini, 1480 · National Gallery, Londres · domínio público, via Wikimedia Commons' }],
  cam: [26, 40, 7],
  marks: [{ p: [29.06, 40.19], n: 'Bursa', k: 'city', at: 'r' }, { p: [26.67, 40.41], n: 'Galípoli, 1354', k: 'battle', at: 'l', b: 1 }, { p: [26.555, 41.677], n: 'Edirne', k: 'cap', at: 'l', b: 1 }, { p: [28.98, 41.008], n: 'Constantinopla', k: 'city', at: 'r', b: 1 }]
 },
 {
  tt: 1452, y: '1452', t: 'O castelo que corta a garganta', nopin: 1,
  beats: [
   { t: 'Constantinopla recebia comida pelo mar, principalmente pelo Bósforo, o estreito que liga o mar Negro ao Mediterrâneo. Em 1452, Maomé mandou construir um castelo na margem europeia do estreito, em frente a outro que os otomanos já tinham do lado asiático.', cam: [29.02, 41.05, 320], at: [29.056, 41.085], s: 'l' },
   { t: 'Milhares de trabalhadores o levantaram em uns quatro meses. Os otomanos o chamavam de “corta-garganta”: com canhões nas duas margens, nenhum navio passava sem permissão.', at: [29.056, 41.085], s: 'l', img: { i: 0 } },
   { np: 1, t: 'Em novembro, um navio de Veneza tentou passar sem parar e foi afundado a tiros de canhão. Segundo os cronistas, o capitão foi executado. Era o aviso de que a guerra tinha começado.', at: [29.06, 41.1], s: 'l' }
  ],
  img: [{ f: 'img/constantinopla/rumeli.jpg', fr: 'foto', tl: 'O castelo no Bósforo', c: 'O castelo de Rumeli, construído por Maomé II em 1452 na margem europeia do Bósforo, em 2005.', a: 'Dennis G. Jarvis, 2005 · CC BY-SA 2.0, via Wikimedia Commons' }],
  cam: [29.02, 41.05, 320],
  lines: [{ k: 'w', n: 'Bósforo', arrow: false, at: .2, p: [[29.13, 41.22], [29.06, 41.1], [29.05, 41.075], [29.0, 41.03], [28.99, 41.015]] }],
  marks: [{ p: [29.056, 41.085], n: 'Castelo de Rumeli, 1452', k: 'battle', at: 'l' }, { p: [29.066, 41.082], n: 'Castelo da Anatólia', k: 'city', at: 'r' }, { p: [28.98, 41.008], n: 'Constantinopla', k: 'cap', at: 'l' }]
 },
 {
  tt: [413, 1453], y: 'inverno de 1452–1453', t: 'Muralhas contra canhões', nopin: 1,
  beats: [
   { t: 'As muralhas do lado da terra tinham sido construídas no século V, no tempo do imperador Teodósio II. Eram três barreiras, uma atrás da outra: um fosso, uma muralha menor e uma muralha maior, cheia de torres, de um mar até o outro.', cam: [28.95, 41.02, 900], at: [28.928, 41.02], s: 'r', img: { i: 0 } },
   { t: 'Mas o mundo tinha mudado: havia canhões. Um fundidor de canhões chamado Urbano, talvez húngaro, ofereceu os seus serviços primeiro ao imperador bizantino, que não podia pagá-lo. Foi então trabalhar para o sultão.', at: [26.555, 41.677], cam: [27.9, 41.3, 18], s: 'r' },
   { np: 1, t: 'Urbano fundiu para Maomé um canhão gigante. Segundo os cronistas, tinha uns 8 metros e atirava pedras de várias centenas de quilos; foi puxado de Edirne até Constantinopla por dezenas de bois. Atirava poucas vezes por dia, mas cada tiro derrubava pedaços da muralha.', cam: [28.95, 41.02, 900], at: [28.925, 41.012], s: 'r', img: { i: 1 } }
  ],
  img: [{ f: 'img/constantinopla/muralha.jpg', fr: 'foto', tl: 'As muralhas de Teodósio', c: 'Um trecho das muralhas de terra de Constantinopla, em Istambul, em 2017.', a: 'Carole Raddato, 2017 · CC BY-SA 2.0, via Wikimedia Commons' }, { f: 'img/constantinopla/canhao.jpg', fr: 'foto', tl: 'Um canhão como o de Urbano', c: 'O Grande Canhão dos Dardanelos, fundido para os otomanos em 1464, onze anos depois do cerco, no mesmo estilo dos canhões de Urbano. Hoje está na Inglaterra.', a: 'The Land, 2007 · domínio público, via Wikimedia Commons' }],
  cam: [28.95, 41.02, 900],
  lines: [{ k: 'w', arrow: false, p: [[28.983, 41.02], [28.973, 41.0207], [28.966, 41.023], [28.9632, 41.0265], [28.9596, 41.03], [28.9554, 41.0335], [28.9492, 41.037], [28.947, 41.0405], [28.9419, 41.044], [28.9387, 41.0475], [28.9373, 41.051], [28.9387, 41.0545]] }, { k: 'r', n: 'Muralhas de Teodósio', arrow: false, at: .5, p: [[28.9405, 41.0365], [28.932, 41.026], [28.925, 41.012], [28.921, 40.996]] }, { k: 's', n: 'O canhão gigante', v: 'tropa', at: .5, b: 1, out: 2, p: [[26.555, 41.677], [27.2, 41.4], [27.9, 41.15], [28.5, 41.05], [28.92, 41.016]] }],
  marks: [{ p: [26.555, 41.677], n: 'Edirne', k: 'cap', at: 'r', b: 1, out: 2 }, { p: [28.925, 41.012], n: 'Porta de São Romano', k: 'battle', at: 'l', b: 2 }]
 },
 {
  tt: 1453, y: 'abril de 1453', t: 'O cerco começa', nopin: 1,
  beats: [
   { t: 'No começo de abril de 1453, o exército otomano cercou a cidade. Os historiadores de hoje calculam entre 50 mil e 80 mil soldados; os cronistas da época falam em muito mais. No mar havia uma frota de mais de cem navios.', cam: [28.95, 41.02, 900], at: [28.915, 41.02], s: 'l' },
   { t: 'Dentro estava o imperador Constantino XI. Um dos seus ministros, Jorge Esfrantzes, contou os homens capazes de lutar: menos de 5 mil gregos e uns 2 mil estrangeiros. Entre estes estava o genovês Giovanni Giustiniani, que chegou com 700 soldados e assumiu a defesa das muralhas.', at: [28.98, 41.008], s: 'r', img: { i: 0 } },
   { np: 1, t: 'A entrada do Chifre de Ouro, o braço de mar que forma o porto da cidade, foi fechada com uma grande corrente de ferro, presa a boias de madeira. Os navios otomanos não conseguiram rompê-la.', at: [28.978, 41.02], s: 'r', img: { i: 1 } }
  ],
  img: [{ f: 'img/constantinopla/constantino.jpg', fr: 'doc', tl: 'Constantino XI', c: 'Constantino XI, o último imperador bizantino, num manuscrito do século XV.', a: 'Artista bizantino desconhecido, século XV · Biblioteca Estense, Módena · domínio público, via Wikimedia Commons' }, { f: 'img/constantinopla/corrente.jpg', fr: 'foto', tl: 'A corrente do Chifre de Ouro', c: 'Elos de uma corrente exposta no Museu Militar de Istambul como a que fechava o Chifre de Ouro em 1453. Não se sabe ao certo se é a mesma.', a: 'Dosseman, 2016 · CC BY-SA 4.0, via Wikimedia Commons' }],
  cam: [28.95, 41.02, 900],
  zones: [{ c: [28.905, 41.018], r: .012, k: 's', n: 'Exército otomano' }],
  lines: [{ k: 'w', b: 2, arrow: false, p: [[28.983, 41.02], [28.973, 41.0207], [28.966, 41.023], [28.9632, 41.0265], [28.9596, 41.03], [28.9554, 41.0335], [28.9492, 41.037], [28.947, 41.0405], [28.9419, 41.044], [28.9387, 41.0475], [28.9373, 41.051], [28.9387, 41.0545]] }, { k: 'r', arrow: false, p: [[28.9405, 41.0365], [28.932, 41.026], [28.925, 41.012], [28.921, 40.996]] }, { k: 'r', n: 'Corrente', arrow: false, at: .5, b: 2, p: [[28.981, 41.0165], [28.976, 41.0225]] }],
  marks: [{ p: [28.98, 41.008], n: 'Constantinopla', k: 'cap', at: 'r', b: 1 }, { p: [28.98, 41.0195], n: 'Entrada do porto', k: 'city', at: 'l', b: 2 }]
 },
 {
  tt: 1453, y: '22 de abril de 1453', t: 'Navios por terra', nopin: 1,
  beats: [
   { t: 'Do outro lado do Chifre de Ouro ficava Gálata, uma cidade murada de comerciantes de Gênova, oficialmente neutra.', cam: [28.97, 41.03, 1100], at: [28.974, 41.026], s: 'r' },
   { t: 'Como não conseguia romper a corrente, Maomé mandou abrir um caminho por trás de Gálata. Na noite de 21 para 22 de abril, cerca de 70 navios foram puxados por terra, morro acima, sobre troncos untados de gordura, e desceram na água do Chifre de Ouro.', at: [28.98, 41.044], s: 'r', img: { i: 0 } },
   { np: 1, t: 'Para os defensores, foi um golpe enorme. Agora também tinham de vigiar as muralhas do lado do porto, e os poucos soldados ficaram ainda mais espalhados.', at: [28.955, 41.03], s: 'b', img: { off: 1 } }
  ],
  img: [{ f: 'img/constantinopla/tavernier.jpg', fr: 'doc', tl: 'O cerco numa pintura de 1455', c: 'O cerco de Constantinopla pintado por Jean Le Tavernier pouco depois de 1455. Do lado esquerdo, aparecem navios sendo levados por terra.', a: 'Jean Le Tavernier, depois de 1455 · Biblioteca Nacional da França · domínio público, via Wikimedia Commons' }],
  cam: [28.97, 41.03, 1100],
  lines: [{ k: 'w', n: 'Chifre de Ouro', arrow: false, at: .6, p: [[28.983, 41.02], [28.973, 41.0207], [28.966, 41.023], [28.9632, 41.0265], [28.9596, 41.03], [28.9554, 41.0335], [28.9492, 41.037], [28.947, 41.0405], [28.9419, 41.044], [28.9387, 41.0475], [28.9373, 41.051], [28.9387, 41.0545]] }, { k: 'r', arrow: false, p: [[28.981, 41.0165], [28.976, 41.0225]] }, { k: 's', n: 'Navios por terra', v: 'nau', at: .5, b: 1, p: [[29.0, 41.038], [28.99, 41.046], [28.978, 41.046], [28.966, 41.039], [28.96, 41.031]] }],
  marks: [{ p: [28.974, 41.026], n: 'Gálata', k: 'city', at: 'r' }]
 },
 {
  tt: 1453, y: '29 de maio de 1453', t: 'O último ataque',
  dec: { b: 1, t: 'Entregar a cidade?', quem: 'Constantino XI, último imperador bizantino, maio de 1453',
   c: 'O cerco já dura semanas. Restam poucos milhares de defensores contra um exército dez vezes maior, e a ajuda prometida não chega. O sultão manda um recado: se a cidade se entregar, os moradores serão poupados, e você poderá partir.',
   o: [{ t: 'Entregar a cidade e salvar os moradores', r: 'Pela lei da guerra daquele tempo, uma cidade que se rendia era poupada; uma cidade tomada à força podia ser saqueada por três dias.' },
    { t: 'Fugir pelo mar e buscar ajuda fora', r: 'Segundo alguns relatos, os conselheiros pediram que ele fizesse isso.' },
    { t: 'Ficar e lutar', r: 'As muralhas tinham resistido mil anos. Mas nunca tinham enfrentado canhões como aqueles.' }],
   a: 2, w: 'Constantino ofereceu pagar tributo, mas recusou a entrega. Segundo o cronista Ducas, respondeu que dar a cidade não cabia a ele nem a nenhum dos seus habitantes.', f: 'Ducas, História; Steven Runciman, The Fall of Constantinople 1453' }, nopin: 1,
  beats: [
   { t: 'O cerco durou sete semanas. Os canhões abriam buracos na muralha durante o dia; à noite, soldados e moradores os tapavam com pedras, terra e madeira. Os otomanos cavaram túneis por baixo das muralhas, e os defensores cavaram outros para encontrá-los.', cam: [28.95, 41.02, 900], at: [28.925, 41.012], s: 'r' },
   { t: 'Antes do amanhecer de 29 de maio, Maomé lançou o ataque final, em três ondas. A última foi a dos janízaros, a tropa de elite do sultão.', at: [28.925, 41.012], s: 'r', img: { i: 0 } },
   { np: 1, t: 'Giustiniani foi ferido e levado para fora da muralha; os seus homens recuaram, e os otomanos entraram. Constantino XI morreu lutando, mas ninguém sabe ao certo como, e o corpo nunca foi identificado com certeza.', at: [28.925, 41.012], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/constantinopla/muralha2.jpg', fr: 'foto', tl: 'A muralha restaurada', c: 'Um trecho restaurado das muralhas de Teodósio, em 2019, com o fosso e as duas linhas de muros.', a: 'Middle East Minorities, 2019 · CC BY 4.0, via Wikimedia Commons' }],
  cam: [28.95, 41.02, 900],
  lines: [{ k: 'w', arrow: false, p: [[28.983, 41.02], [28.973, 41.0207], [28.966, 41.023], [28.9632, 41.0265], [28.9596, 41.03], [28.9554, 41.0335], [28.9492, 41.037], [28.947, 41.0405], [28.9419, 41.044], [28.9387, 41.0475], [28.9373, 41.051], [28.9387, 41.0545]] }, { k: 'r', arrow: false, p: [[28.9405, 41.0365], [28.932, 41.026], [28.925, 41.012], [28.921, 40.996]] }, { k: 's', n: 'Ataque final', v: 'tropa', at: .3, b: 1, p: [[28.905, 41.016], [28.918, 41.013], [28.935, 41.012], [28.955, 41.011]] }],
  marks: [{ p: [28.925, 41.012], n: 'Porta de São Romano', k: 'battle', at: 'l' }]
 },
 {
  tt: 1453, y: '29 de maio de 1453', t: 'O dia do saque', nopin: 1,
  beats: [
   { t: 'Os soldados tinham recebido a promessa de saquear a cidade. Casas, igrejas e mosteiros foram roubados. Os cronistas da época dizem que milhares de pessoas foram mortas.', cam: [28.96, 41.015, 1100], at: [28.96, 41.015], s: 'r' },
   { t: 'Muitos moradores correram para a Santa Sofia, esperando um milagre. Foram presos lá dentro. Quem mais sofreu foram as pessoas comuns: segundo os cronistas, a maior parte da população, talvez dezenas de milhares de homens, mulheres e crianças, foi levada como escrava e vendida.', at: [28.98, 41.008], s: 'r', img: { i: 0 } },
   { np: 1, t: 'No mesmo dia, Maomé entrou na cidade e foi à Santa Sofia. Mandou transformá-la numa mesquita. Passou a ser chamado de Fatih, “o Conquistador”.', at: [28.98, 41.008], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/constantinopla/deesis.jpg', fr: 'foto', tl: 'Um mosaico da Santa Sofia', c: 'Mosaico do século XIII na galeria da Santa Sofia, com Jesus no centro. Depois de 1453, os mosaicos foram cobertos; muitos foram redescobertos no século XX.', a: 'Osama Shukir Muhammed Amin, 2018 · CC BY-SA 4.0, via Wikimedia Commons' }],
  cam: [28.96, 41.015, 1100],
  lines: [{ k: 'w', n: 'Chifre de Ouro', arrow: false, at: .6, p: [[28.983, 41.02], [28.973, 41.0207], [28.966, 41.023], [28.9632, 41.0265], [28.9596, 41.03], [28.9554, 41.0335], [28.9492, 41.037], [28.947, 41.0405], [28.9419, 41.044], [28.9387, 41.0475], [28.9373, 41.051], [28.9387, 41.0545]] }],
  marks: [{ p: [28.98, 41.008], n: 'Santa Sofia', k: 'church', at: 'r' }]
 },
 {
  kind: 'epi', y: 'depois', t: 'De Constantinopla a Istambul',
  beats: [
   { t: 'Maomé fez da cidade a capital do Império Otomano. Trouxe gente de outras partes do império para repovoá-la, muçulmanos, cristãos e judeus, e nomeou um patriarca, o chefe da Igreja Ortodoxa grega.', cam: [28.97, 41.02, 300], at: [28.98, 41.008], s: 'r' },
   { t: 'O Império Otomano durou até 1922. A cidade passou a se chamar oficialmente Istambul em 1930. A Santa Sofia virou museu em 1934 e voltou a ser mesquita em 2020.', at: [28.98, 41.008], s: 'r', img: { i: 0 } },
   { np: 1, t: 'Muitos historiadores usam 1453 para marcar o fim da Idade Média.', at: [28.98, 41.008], s: 'r', img: { off: 1 } },
   { ask: 1 },
   { np: 1, t: 'A cidade caiu porque estava sozinha: o império tinha encolhido até quase só a cidade, e a ajuda do ocidente cristão foi pequena. Os defensores eram talvez dez vezes menos que os atacantes.', cam: [28.95, 41.02, 900], at: [28.98, 41.008], s: 'r' },
   { t: 'E as armas tinham mudado: os canhões abriram as muralhas que tinham resistido por mil anos, e os navios levados por terra obrigaram os poucos soldados a se espalhar.', at: [28.925, 41.012], s: 'r' }
  ],
  img: [{ f: 'img/constantinopla/buondelmonti.jpg', fr: 'mapa', tl: 'Constantinopla antes da queda', c: 'Mapa de Constantinopla desenhado por volta de 1420 pelo viajante italiano Cristoforo Buondelmonti, cerca de 30 anos antes do cerco. Gálata aparece do outro lado da água, no alto.', a: 'Cristoforo Buondelmonti, c. 1420 · Biblioteca Nacional da França · domínio público, via Wikimedia Commons' }],
  quiz: [
   { q: 'Por que Maomé II construiu o castelo de Rumeli, no Bósforo?', o: ['Para controlar os navios e cortar a comida que chegava à cidade pelo mar Negro', 'Para morar perto da cidade', 'Para proteger Constantinopla dos cruzados'], a: 0, e: 'Com canhões nas duas margens do estreito, nenhum navio passava sem permissão do sultão.' },
   { q: 'Por que as muralhas de Teodósio, que resistiram por mil anos, não bastaram em 1453?', o: ['Porque tinham sido demolidas pelos cruzados', 'Porque os otomanos tinham canhões gigantes que abriam buracos nelas', 'Porque os bizantinos abriram as portas de propósito'], a: 1, e: 'As muralhas foram feitas antes da pólvora. Os canhões de Urbano derrubavam trechos inteiros.' },
   { q: 'Por que levar navios por terra até o Chifre de Ouro ajudou os otomanos?', o: ['Porque assim os navios ficavam mais leves', 'Porque Gálata se rendeu', 'Porque os defensores, que já eram poucos, tiveram de se espalhar também pelas muralhas do porto'], a: 2, e: 'A corrente protegia o porto. Com os navios lá dentro, os bizantinos precisaram vigiar mais muralhas com o mesmo número de homens.' }
  ],
  cam: [28.97, 41.02, 300],
  lines: [{ k: 'r', n: 'Muralhas', arrow: false, at: .5, b: 5, p: [[28.9405, 41.0365], [28.932, 41.026], [28.925, 41.012], [28.921, 40.996]] }, { k: 'w', arrow: false, p: [[28.983, 41.02], [28.973, 41.0207], [28.966, 41.023], [28.9632, 41.0265], [28.9596, 41.03], [28.9554, 41.0335], [28.9492, 41.037], [28.947, 41.0405], [28.9419, 41.044], [28.9387, 41.0475], [28.9373, 41.051], [28.9387, 41.0545]] }],
  marks: [{ p: [28.98, 41.008], n: 'Istambul', k: 'cap', at: 'r' }]
 }
 ]
},
/* Vikings na América: as fontes escritas são duas sagas islandesas do século XIII (a dos Groenlandeses e a de Érico, o Vermelho), que divergem; a arqueologia de L'Anse aux Meadows confirma a viagem e a data de 1021 (Kuitems et al., Nature, 2021). */
{
 id: 'vikings', cover: 'img/capas/vikings.jpg', thumb: 'img/capas/vikings-p.jpg', group: 'Viagens e descobertas', y0: 1000,
 som: ['misterio', 'guerra', 'mar', 'viagem', 'mar', 'calmo', 'tenso', 'misterio', 'triste', 'calmo'],
 title: 'Vikings na América',
 period: 'c. 985–1021',
 place: 'Da Noruega à Terra Nova',
 lead: 'Quinhentos anos antes de Colombo, navegadores nórdicos foram da Islândia à Groenlândia e chegaram à América. Uma madeira cortada em 1021 prova a data.',
 ask: 'Como navegadores vindos do norte da Europa chegaram à América quase 500 anos antes de Colombo, e por que não ficaram?',
 pin: { p: [-55.53, 51.6], n: "L'Anse aux Meadows" },
 legend: { s: 'Nórdicos' },
 sources: '_Saga dos Groenlandeses_ e _Saga de Érico, o Vermelho_ (escritas no século XIII); Ari Thorgilsson, _Livro dos islandeses_ (c. 1130); Helge Ingstad e Anne Stine Ingstad, _The Viking Discovery of America_ (2001); Margot Kuitems et al., “Evidence for European presence in the Americas in AD 1021”, _Nature_ (2021); Birgitta Wallace, _Westward Vikings_ (2006); Parks Canada, L’Anse aux Meadows.',
 steps: [
 {
  kind: 'intro', y: '1021', t: 'Uma casa de turfa na Terra Nova', nopin: 1,
  beats: [
   { t: 'Na ponta norte da Terra Nova, uma ilha grande do Canadá, há um lugar chamado L’Anse aux Meadows. Ali, por volta do ano 1000, gente vinda do norte da Europa construiu casas de madeira cobertas de turfa, a camada de capim e raízes do chão.', cam: [-56.5, 51, 14], at: [-55.53, 51.6], s: 'r', img: { i: 0 } },
   { t: 'Num pedaço de madeira cortado ali, os cientistas acharam o ano exato do corte: 1021. É a prova mais antiga de europeus na América, quase 500 anos antes de Cristóvão Colombo.', at: [-55.53, 51.6], s: 'r', img: { off: 1 } },
   { ask: 1 }
  ],
  img: [{ f: 'img/vikings/turfa.jpg', fr: 'foto', tl: 'Uma casa de turfa', c: 'Reconstrução de uma casa nórdica em L’Anse aux Meadows, feita no lugar onde os arqueólogos acharam as originais, em 2011.', a: 'SemanticsDavid, 2011 · CC BY-SA 3.0, via Wikimedia Commons' }],
  cam: [-56.5, 51, 14],
  marks: [{ p: [-55.53, 51.6], n: "L'Anse aux Meadows", k: 'town', at: 'r' }]
 },
 {
  tt: [793, 1066], y: '793', t: 'Os homens do norte', nopin: 1,
  beats: [
   { t: 'Os vikings eram homens da Escandinávia, a região da Noruega, da Suécia e da Dinamarca de hoje. Eram camponeses e pescadores, mas alguns partiam pelo mar para saquear, comerciar ou procurar terras novas. A palavra “viking” queria dizer essa expedição pelo mar.', cam: [5, 58, 5], at: [5.3, 60.4], s: 'r' },
   { t: 'Em 793, atacaram o mosteiro de Lindisfarne, numa ilha da Inglaterra. Foi o primeiro grande ataque registrado pelos cronistas. Por quase três séculos, os vikings assustaram as costas da Europa.', at: [-1.8, 55.67], s: 'r', img: { i: 0 } },
   { np: 1, t: 'O segredo deles eram os navios: compridos, estreitos e leves, com vela e remos. Podiam cruzar o mar aberto e também subir rios rasos.', at: [10.7, 59.9], s: 'r', img: { i: 1 } }
  ],
  img: [{ f: 'img/vikings/lindisfarne.jpg', fr: 'foto', tl: 'O mosteiro de Lindisfarne', c: 'As ruínas do priorado de Lindisfarne, na Inglaterra, em 2016. A igreja que se vê foi construída no século XII, no lugar do mosteiro atacado em 793.', a: 'August Schwerdfeger, 2016 · CC BY 4.0, via Wikimedia Commons' }, { f: 'img/vikings/gokstad.jpg', fr: 'foto', tl: 'Um navio viking', c: 'O navio de Gokstad, do fim do século IX, achado num túmulo na Noruega. Tem 23 metros de comprimento. Hoje está num museu em Oslo.', a: 'Colgill, 2012 · CC BY-SA 4.0, via Wikimedia Commons' }],
  cam: [5, 58, 5],
  zones: [{ c: [15, 63.5], r: .0001, ol: 0, n: 'ESCANDINÁVIA' }],
  marks: [{ p: [-1.8, 55.67], n: 'Lindisfarne, 793', k: 'battle', at: 'l', b: 1 }, { p: [10.7, 59.9], n: 'Oslo', k: 'city', at: 'r', b: 2 }]
 },
 {
  tt: [870, 930], y: 'c. 870–930', t: 'Ilhas no meio do mar', nopin: 1,
  beats: [
   { t: 'Para o oeste, no oceano Atlântico, os nórdicos foram de ilha em ilha. Primeiro chegaram às ilhas Faroé. Por volta de 870, começaram a se mudar para a Islândia, uma ilha grande e quase vazia.', cam: [-12, 62, 7], at: [-7, 62], s: 'r' },
   { t: 'Em poucas décadas, milhares de famílias da Noruega se instalaram lá, com o seu gado. Segundo os livros islandeses, muitos fugiam do poder de um rei que estava unificando a Noruega.', at: [-21.9, 64.1], s: 'r' },
   { np: 1, t: 'Por volta de 930, os chefes islandeses criaram o Althing, uma assembleia que se reunia todo verão ao ar livre para fazer leis e julgar brigas. É uma das assembleias mais antigas do mundo.', at: [-21.1, 64.26], s: 'r', img: { i: 0 } }
  ],
  img: [{ f: 'img/vikings/thingvellir.jpg', fr: 'foto', tl: 'O campo da assembleia', c: 'Thingvellir, na Islândia, o vale onde o Althing se reunia todo verão, em 2026.', a: 'Holger Uwe Schmitt, 2026 · CC BY-SA 4.0, via Wikimedia Commons' }],
  cam: [-12, 62, 7],
  lines: [{ k: 's', v: 'nau', p: [[5.3, 60.4], [-1, 61.5], [-7, 62]] }, { k: 's', v: 'nau', b: 1, p: [[-7, 62], [-14, 63.2], [-21.9, 64.1]] }],
  hl: [{ id: 'ISL', k: 's', b: 1 }],
  marks: [{ p: [-7, 62], n: 'Ilhas Faroé', k: 'city', at: 'r' }, { p: [-21.1, 64.26], n: 'Thingvellir', k: 'star', at: 'r', b: 2 }]
 },
 {
  tt: [982, 986], y: 'c. 982–986', t: 'Érico, o Vermelho', nopin: 1,
  beats: [
   { t: 'Érico, o Vermelho, era um norueguês que vivia na Islândia. Segundo os livros islandeses, matou homens numa briga e foi expulso da ilha por três anos. Aproveitou o castigo para explorar uma terra enorme que tinha sido vista a oeste.', cam: [-35, 63, 5], at: [-23, 65.1], s: 'r' },
   { t: 'Ao voltar, chamou a terra de Groenlândia, “terra verde”. O historiador islandês Ari Thorgilsson escreveu que ele escolheu o nome para que as pessoas quisessem ir para lá. Quase toda a ilha é coberta de gelo.', at: [-42, 72], s: 'r' },
   { np: 1, t: 'Por volta de 985, Érico partiu com 25 navios cheios de colonos. Segundo uma saga, só 14 chegaram. Ele se instalou num fiorde do sul, um braço de mar entre montanhas, numa fazenda chamada Brattahlíð.', at: [-45.52, 61.15], s: 'r', img: { i: 0 } }
  ],
  img: [{ f: 'img/vikings/brattahlid.jpg', fr: 'foto', tl: 'As ruínas de Brattahlíð', c: 'Ruínas de pedra da fazenda de Érico, o Vermelho, em Brattahlíð, no sul da Groenlândia, em 2008.', a: 'PederM, 2008 · CC BY-SA 2.5, via Wikimedia Commons' }],
  cam: [-35, 63, 5],
  lines: [{ k: 's', n: 'Érico, c. 985', v: 'nau', at: .5, b: 2, p: [[-23, 65.1], [-30, 64.5], [-37, 63], [-42.5, 61], [-45.52, 61.15]] }],
  hl: [{ id: 'ISL', k: 's', out: 1 }, { id: 'GRL', k: 's', b: 1 }],
  marks: [{ p: [-45.52, 61.15], n: 'Brattahlíð', k: 'town', at: 'l', b: 2 }]
 },
 {
  tt: [986, 1000], y: 'c. 986–1000', t: 'Terra a oeste', nopin: 1,
  beats: [
   { t: 'Segundo a _Saga dos Groenlandeses_, um navegador chamado Bjarni se perdeu no nevoeiro a caminho da Groenlândia e viu terras desconhecidas mais a oeste. Não desembarcou.', cam: [-55, 59, 4], at: [-58, 56], s: 'r' },
   { t: 'Por volta do ano 1000, Leif Eriksson, filho de Érico, comprou o navio de Bjarni e foi procurar essas terras. A saga conta que ele deu nome a três: Helluland, “terra das pedras chatas”; Markland, “terra das florestas”; e Vinland, “terra das uvas”.', at: [-65, 64], s: 'r', img: { i: 0 } },
   { np: 1, t: 'Hoje, os historiadores acham que Helluland era a ilha de Baffin, Markland era o Labrador, e Vinland ficava em volta da Terra Nova e do golfo de São Lourenço, no atual Canadá. Não há certeza.', at: [-58, 54], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/vikings/krohg.jpg', fr: 'quadro', tl: 'Leif avista a América', c: '_Leif Eriksson descobre a América_, como o imaginou o pintor norueguês Christian Krohg em 1893, quase 900 anos depois.', a: 'Christian Krohg, 1893 · Museu Nacional, Oslo · domínio público, via Wikimedia Commons' }],
  cam: [-55, 59, 4],
  lines: [{ k: 's', n: 'Leif Eriksson, c. 1000', v: 'nau', at: .35, b: 1, p: [[-45.52, 61.15], [-52, 63.5], [-60, 64], [-65, 63], [-62, 58], [-59, 55], [-56.5, 52.5], [-55.53, 51.6]] }],
  zones: [{ c: [-58, 57], r: .0001, ol: 0, n: 'Terras vistas por Bjarni?', out: 1 }, { c: [-68, 66], r: 3, k: 's', n: 'Helluland?', b: 2 }, { c: [-61, 55.5], r: 2.3, k: 's', n: 'Markland?', b: 2 }, { c: [-60, 49.5], r: 3, k: 's', n: 'Vinland?', b: 2 }],
  marks: [{ p: [-45.52, 61.15], n: 'Brattahlíð', k: 'town', at: 'r' }]
 },
 {
  tt: [1000, 1020], y: 'c. 1000–1020', t: 'Duas sagas, duas versões', nopin: 1,
  beats: [
   { t: 'Quase tudo o que se sabe dessas viagens vem de duas sagas, histórias contadas de geração em geração e escritas na Islândia uns 200 anos depois, no século XIII.', cam: [-40, 60, 3.6], at: [-21.9, 64.1], s: 'r', img: { i: 0 } },
   { t: 'As duas não concordam em tudo. Falam de várias viagens: de Leif, do seu irmão Thorvald e de um comerciante chamado Thorfinn Karlsefni, que teria ido com a mulher, Gudrid, e umas 60 pessoas, e até levado gado.', at: [-55.53, 51.6], s: 'r', img: { off: 1 } },
   { np: 1, t: 'Segundo as sagas, Gudrid teve um filho na nova terra, chamado Snorri. Se for verdade, foi a primeira criança de família europeia nascida na América.', at: [-55.53, 51.6], s: 'r' }
  ],
  img: [{ f: 'img/vikings/flateyjarbok.jpg', fr: 'doc', tl: 'Um livro de sagas', c: 'Uma página do _Flateyjarbók_, um grande livro copiado na Islândia entre 1387 e 1394. É o único manuscrito antigo que guarda a _Saga dos Groenlandeses_.', a: 'Jón Þórðarson e Magnús Þórhallsson, 1387–1394 · Instituto Árni Magnússon · CC BY 4.0, via Wikimedia Commons' }],
  cam: [-40, 60, 3.6],
  lines: [{ k: 's', arrow: false, p: [[-21.9, 64.1], [-30, 64.5], [-37, 63], [-42.5, 61], [-45.52, 61.15], [-52, 63.5], [-60, 64], [-65, 63], [-62, 58], [-59, 55], [-56.5, 52.5], [-55.53, 51.6]] }],
  hl: [{ id: 'ISL', k: 's', out: 1 }],
  marks: [{ p: [-55.53, 51.6], n: 'Vinland', k: 'town', at: 'r', b: 1 }]
 },
 {
  tt: [1000, 1020], y: 'c. 1000–1020', t: 'Os que já estavam lá', nopin: 1,
  beats: [
   { t: 'A América não estava vazia. As sagas chamam os moradores de _skrælingar_, uma palavra de desprezo. Não se sabe ao certo que povos eram; talvez antepassados dos beotuques, da Terra Nova, ou dos innus, do Labrador.', cam: [-58, 52, 10], at: [-56, 50], s: 'r' },
   { t: 'A _Saga dos Groenlandeses_ conta que os homens de Thorvald acharam nove pessoas dormindo sob barcos de couro e mataram oito. Depois, os nativos voltaram em muitos barcos e atacaram; Thorvald morreu com uma flecha.', at: [-57.5, 51.2], s: 'r' },
   { np: 1, t: 'Com Karlsefni, houve comércio: os nativos trocavam peles por pano vermelho. Mas também houve brigas e mortes. Segundo as sagas, foi por causa desses conflitos que os nórdicos desistiram de viver em Vinland.', at: [-55.53, 51.6], s: 'r', img: { i: 0 } }
  ],
  img: [{ f: 'img/vikings/encontro.jpg', fr: 'foto', tl: 'O encontro de dois mundos', c: '_O encontro de dois mundos_, escultura de bronze de Luben Boykov e Richard Brixel em L’Anse aux Meadows. Lembra o encontro entre os nórdicos e os povos que já viviam na América.', a: 'Foto de Gordon Leggett, 2022 · CC BY 4.0, via Wikimedia Commons' }],
  cam: [-58, 52, 10],
  zones: [{ c: [-56, 49], r: 1.6, k: 's', n: 'Terra Nova' }, { c: [-61, 53.5], r: .0001, ol: 0, n: 'Labrador' }],
  marks: [{ p: [-55.53, 51.6], n: "L'Anse aux Meadows", k: 'town', at: 'r' }]
 },
 {
  tt: [1960, 2021], y: '1960–2021', t: 'A prova enterrada', nopin: 1,
  beats: [
   { t: 'Durante séculos, muita gente achou que as sagas eram só lendas. Em 1960, o explorador norueguês Helge Ingstad e a sua mulher, a arqueóloga Anne Stine Ingstad, procuravam Vinland pela costa e chegaram a L’Anse aux Meadows. Um morador os levou a uns montinhos cobertos de mato.', cam: [-56.5, 51, 14], at: [-55.53, 51.6], s: 'r' },
   { t: 'Eram restos de oito construções nórdicas, com uma ferraria e objetos de metal. Acharam também nozes de uma árvore que não cresce ali, só bem mais ao sul. Os nórdicos tinham ido mais longe.', cam: [-60, 49, 6], at: [-55.53, 51.6], s: 'r', img: { i: 0 } },
   { np: 1, t: 'Em 2021, cientistas descobriram o ano em que a madeira foi cortada. Em 993, uma tempestade no Sol deixou uma marca em todos os anéis das árvores daquele ano. Contando os anéis a partir dela, chegaram a 1021.', cam: [-60, 49, 6], at: [-55.53, 51.6], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/vikings/reconstrucao.jpg', fr: 'foto', tl: 'O sítio de L’Anse aux Meadows', c: 'Casas reconstruídas em L’Anse aux Meadows, na Terra Nova, em 2003. Desde 1978, o lugar é Patrimônio Mundial da Unesco.', a: 'Dylan Kereluk, 2003 · CC BY 2.0, via Wikimedia Commons' }],
  cam: [-56.5, 51, 14],
  zones: [{ c: [-65.5, 46.5], r: 1.8, k: 's', n: 'Onde crescem as nozes', b: 1 }],
  marks: [{ p: [-55.53, 51.6], n: "L'Anse aux Meadows", k: 'town', at: 'r' }]
 },
 {
  tt: [1000, 1450], y: 'c. 1000–1450', t: 'O fim da Groenlândia nórdica', nopin: 1,
  beats: [
   { t: 'A colônia da América durou pouco, mas a da Groenlândia durou uns 450 anos. Talvez 2 a 3 mil pessoas viviam em duas áreas da costa oeste, criando gado e caçando morsas. O marfim das presas de morsa era vendido na Europa.', cam: [-45, 63, 6], at: [-45.52, 61.15], s: 'r' },
   { t: 'Os groenlandeses ainda iam à América buscar madeira, que faltava na ilha. Um livro islandês conta que, em 1347, um navio que tinha ido a Markland chegou à Islândia levado pelo vento.', at: [-61, 55.5], cam: [-52, 60, 4.5], s: 'r' },
   { np: 1, t: 'A última notícia escrita é de um casamento na igreja de Hvalsey, em 1408. Depois, as colônias desapareceram. Os historiadores apontam várias causas possíveis: o clima mais frio, o fim do comércio de marfim e o isolamento. O povo inuíte, que tinha chegado do norte, continuou vivendo na ilha.', cam: [-45, 63, 6], at: [-45.6, 60.82], s: 'r', img: { i: 0 } }
  ],
  img: [{ f: 'img/vikings/hvalsey.jpg', fr: 'foto', tl: 'A igreja de Hvalsey', c: 'As ruínas da igreja de pedra de Hvalsey, no sul da Groenlândia, onde foi registrado o último casamento nórdico conhecido, em 1408.', a: 'Number 57, 2014 · CC0, via Wikimedia Commons' }],
  cam: [-45, 63, 6],
  zones: [{ c: [-45.5, 61], r: 1.1, k: 's', n: 'Assentamento do Leste' }, { c: [-50.8, 64.3], r: .8, k: 's', n: 'Assentamento do Oeste' }],
  lines: [{ k: 's', n: 'Madeira de Markland', v: 'nau', at: .5, b: 1, out: 2, p: [[-61, 55.5], [-57, 58.5], [-51, 61], [-45.52, 61.15]] }],
  marks: [{ p: [-45.6, 60.82], n: 'Hvalsey, 1408', k: 'church', at: 'l', b: 2 }]
 },
 {
  kind: 'epi', y: 'depois', t: 'Uma descoberta esquecida',
  beats: [
   { t: 'Em 1492, Cristóvão Colombo chegou ao Caribe, muito mais ao sul. Cinco anos depois, o navegador João Caboto chegou à Terra Nova. A viagem dos nórdicos tinha ficado guardada nas sagas da Islândia.', cam: [-40, 50, 2.6], at: [-74.5, 24], s: 'r' },
   { t: 'No século XVI, um professor islandês desenhou um mapa com a Groenlândia, Helluland, Markland e o “cabo de Vinland”, a partir das sagas.', at: [-40, 63], s: 'r', img: { i: 0 } },
   { ask: 1 },
   { np: 1, t: 'Os nórdicos chegaram à América indo de ilha em ilha, da Noruega às Faroé, à Islândia, à Groenlândia, em navios feitos para o mar aberto. De lá, a América ficava a poucos dias de viagem.', at: [-45.52, 61.15], s: 'r', img: { off: 1 } },
   { t: 'Não ficaram porque eram poucos, estavam muito longe de casa e brigavam com os povos que já viviam lá. A própria Groenlândia, de onde vinham, era pequena e isolada.', at: [-55.53, 51.6], s: 'r' }
  ],
  img: [{ f: 'img/vikings/skalholt.jpg', fr: 'mapa', tl: 'O mapa de Skálholt', c: 'Mapa desenhado por volta de 1570 pelo islandês Sigurður Stefánsson, a partir das sagas, numa cópia feita depois. À esquerda, Helluland, Markland e o “Promontorium Winlandiae”, o cabo de Vinland.', a: 'Sigurður Stefánsson, c. 1570 (cópia de Bjørn Jonsen) · domínio público, via Wikimedia Commons' }],
  quiz: [
   { q: 'Por que os nórdicos conseguiram chegar à América tão cedo?', o: ['Porque foram de ilha em ilha pelo norte do Atlântico, em navios feitos para o mar aberto', 'Porque tinham bússolas modernas', 'Porque Colombo lhes mostrou o caminho'], a: 0, e: 'Noruega, Faroé, Islândia, Groenlândia: cada etapa era curta. Da Groenlândia, a América fica perto.' },
   { q: 'Por que, segundo as sagas, os nórdicos desistiram de viver em Vinland?', o: ['Porque não havia madeira', 'Por causa dos conflitos com os povos que já viviam lá', 'Porque o rei da Noruega proibiu'], a: 1, e: 'As sagas contam trocas, mas também ataques e mortes dos dois lados. Os nórdicos eram poucos e estavam longe de casa.' },
   { q: 'Como os cientistas descobriram que a madeira de L’Anse aux Meadows foi cortada em 1021?', o: ['Por uma inscrição numa pedra', 'Por uma moeda achada no chão', 'Pela marca que uma tempestade solar de 993 deixou nos anéis das árvores'], a: 2, e: 'A tempestade solar marcou os anéis de 993 no mundo todo. Contando os anéis depois dela, chegaram ao ano do corte.' }
  ],
  cam: [-40, 50, 2.6],
  lines: [{ k: 's', arrow: false, p: [[5.3, 60.4], [-7, 62], [-21.9, 64.1], [-30, 64.5], [-37, 63], [-42.5, 61], [-45.52, 61.15], [-52, 63.5], [-60, 64], [-65, 63], [-62, 58], [-59, 55], [-56.5, 52.5], [-55.53, 51.6]] }],
  marks: [{ p: [-74.5, 24], n: 'Colombo, 1492', k: 'star', at: 'r' }, { p: [-55.53, 51.6], n: "L'Anse aux Meadows", k: 'town', at: 'r' }]
 }
 ]
},
/* Tenochtitlan: as fontes são as cartas de Cortés, a crônica de Bernal Díaz del Castillo (soldado da expedição), o Códice Florentino (relatos mexicas reunidos por Bernardino de Sahagún) e o Lienzo de Tlaxcala; números de população e de mortos são estimativas muito incertas. */
{
 id: 'tenochtitlan', cover: 'img/capas/tenochtitlan.jpg', thumb: 'img/capas/tenochtitlan-p.jpg', group: 'Impérios, guerras e revoluções', y0: 1519,
 som: ['misterio', 'calmo', 'mar', 'tenso', 'misterio', 'tenso', 'triste', 'guerra', 'triste', 'calmo'],
 title: 'Tenochtitlan: astecas e espanhóis',
 period: '1519–1521',
 place: 'Vale do México',
 lead: 'Uma cidade construída sobre um lago era maior que qualquer cidade da Espanha. Em dois anos, uma aliança de espanhóis e povos inimigos dos astecas, e uma epidemia, a derrubaram.',
 ask: 'Como algumas centenas de espanhóis derrubaram, em dois anos, a cidade mais poderosa da América?',
 pin: { p: [-99.133, 19.434], n: 'Tenochtitlan' },
 legend: { s: 'Espanhóis e aliados', r: 'Mexicas' },
 sources: 'Hernán Cortés, _Cartas de relação_ (1519–1526); Bernal Díaz del Castillo, _História verdadeira da conquista da Nova Espanha_ (c. 1568); Bernardino de Sahagún, _Códice Florentino_, livro XII (c. 1577); Miguel León-Portilla, _A visão dos vencidos_ (1959); Hugh Thomas, _The Conquest of Mexico_ (1993); Matthew Restall, _When Montezuma Met Cortés_ (2018); Camilla Townsend, _Fifth Sun_ (2019).',
 steps: [
 {
  kind: 'intro', y: '8 de novembro de 1519', t: 'Uma cidade no meio do lago', nopin: 1,
  beats: [
   { t: 'Em 8 de novembro de 1519, algumas centenas de soldados espanhóis atravessaram uma longa estrada de terra construída sobre a água. No fim dela estava Tenochtitlan, a capital dos mexicas, que costumamos chamar de astecas.', cam: [-99.08, 19.43, 160], at: [-99.13, 19.38], s: 'r' },
   { t: 'A cidade ficava numa ilha no meio de um grande lago, onde hoje está a Cidade do México. Os espanhóis nunca tinham visto nada parecido. Dois anos depois, ela estava em ruínas.', at: [-99.133, 19.434], s: 'r', img: { i: 0 } },
   { ask: 1 }
  ],
  img: [{ f: 'img/tenochtitlan/nuremberg.jpg', fr: 'mapa', tl: 'O primeiro mapa da cidade', c: 'Tenochtitlan no meio do lago, num mapa impresso na Alemanha em 1524, junto com uma carta de Cortés. Foi feito a partir de um desenho de alguém que tinha visto a cidade.', a: 'Friedrich Peypus, Nuremberg, 1524 · domínio público, via Wikimedia Commons' }],
  cam: [-99.08, 19.43, 160],
  zones: [{ poly: [[-99.17, 19.48], [-99.1, 19.6], [-99.02, 19.62], [-98.95, 19.57], [-98.9, 19.5], [-98.95, 19.42], [-99.02, 19.36], [-99.08, 19.33], [-99.13, 19.36], [-99.18, 19.4]], k: 'w', n: 'Lago de Texcoco', lab: [-98.98, 19.48] }, { poly: [[-99.15, 19.3], [-99.05, 19.33], [-98.95, 19.3], [-98.85, 19.27], [-98.87, 19.22], [-98.98, 19.24], [-99.1, 19.25], [-99.16, 19.27]], k: 'w' }, { c: [-99.133, 19.434], r: .022, town: 1, n: '' }],
  lines: [{ k: 's', n: 'Estrada sobre a água', arrow: false, at: .4, p: [[-99.1, 19.355], [-99.13, 19.36], [-99.133, 19.415]] }],
  marks: [{ p: [-99.133, 19.434], n: 'Tenochtitlan', k: 'cap', at: 'r', b: 1 }]
 },
 {
  tt: [1325, 1519], y: '1325–1519', t: 'A cidade sobre o lago', nopin: 1,
  beats: [
   { t: 'Segundo a tradição dos mexicas, a cidade foi fundada em 1325, numa ilha pantanosa do lago de Texcoco. Eles ganharam terra no lago com as chinampas, canteiros feitos de lama e plantas, e ligaram a ilha às margens por três estradas elevadas.', cam: [-99.08, 19.43, 160], at: [-99.133, 19.434], s: 'r', img: { i: 0 } },
   { t: 'Em 1519, Tenochtitlan talvez tivesse uns 200 mil habitantes, segundo estimativas incertas. Nenhuma cidade da Espanha chegava perto.', at: [-99.133, 19.434], s: 'r', img: { off: 1 } },
   { np: 1, t: 'Os mexicas, aliados a duas outras cidades, dominavam boa parte do México central. Os povos dominados pagavam tributos e entregavam prisioneiros, que eram sacrificados aos deuses nos templos. Muitos desses povos odiavam os mexicas.', cam: [-98.3, 19.2, 14], at: [-97.5, 19], s: 'r' }
  ],
  img: [{ f: 'img/tenochtitlan/mendoza.jpg', fr: 'doc', tl: 'A fundação da cidade', c: 'A fundação de Tenochtitlan no _Códice Mendoza_, um livro pintado por artistas indígenas por volta de 1541. No centro, a águia sobre o cacto, símbolo que hoje está na bandeira do México.', a: 'Códice Mendoza, c. 1541 · Biblioteca Bodleiana, Oxford · domínio público, via Wikimedia Commons' }],
  cam: [-99.08, 19.43, 160],
  zones: [{ poly: [[-99.17, 19.48], [-99.1, 19.6], [-99.02, 19.62], [-98.95, 19.57], [-98.9, 19.5], [-98.95, 19.42], [-99.02, 19.36], [-99.08, 19.33], [-99.13, 19.36], [-99.18, 19.4]], k: 'w', n: 'Lago de Texcoco', lab: [-98.98, 19.48] }, { poly: [[-99.15, 19.3], [-99.05, 19.33], [-98.95, 19.3], [-98.85, 19.27], [-98.87, 19.22], [-98.98, 19.24], [-99.1, 19.25], [-99.16, 19.27]], k: 'w' }, { c: [-99.133, 19.434], r: .022, town: 1, n: '' }, { c: [-98.6, 19.0], r: 2.1, k: 'r', n: 'Domínio dos mexicas (aproximado)', b: 2 }],
  lines: [{ k: 'r', arrow: false, p: [[-99.133, 19.434], [-99.13, 19.36], [-99.1, 19.355]] }, { k: 'r', arrow: false, p: [[-99.133, 19.434], [-99.19, 19.455]] }, { k: 'r', arrow: false, p: [[-99.133, 19.434], [-99.12, 19.49]] }],
  marks: [{ p: [-99.133, 19.434], n: 'Tenochtitlan', k: 'cap', at: 'r' }]
 },
 {
  tt: 1519, y: 'fevereiro a agosto de 1519', t: 'Os que vieram de Cuba', nopin: 1,
  beats: [
   { t: 'Os espanhóis tinham chegado ao Caribe com Colombo, em 1492, e dominavam ilhas como Cuba. Em fevereiro de 1519, Hernán Cortés partiu de Cuba com 11 navios, uns 500 soldados e 16 cavalos, contra a ordem do governador da ilha.', cam: [-89, 20.5, 5], at: [-80, 22], s: 'r', img: { i: 0 } },
   { t: 'No caminho, recebeu de presente dos maias uma jovem escravizada que falava a língua dos maias e a dos mexicas. Os espanhóis a chamavam de dona Marina; os mexicas, de Malintzin. Ela virou a intérprete de Cortés, e sem ela o resto não teria acontecido.', at: [-92.6, 18.5], s: 'r', img: { i: 1 } },
   { np: 1, t: 'Em abril, a expedição desembarcou perto da atual Veracruz e fundou uma vila. Para que ninguém pensasse em voltar, Cortés mandou encalhar os navios.', at: [-96.4, 19.6], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/tenochtitlan/cortes.jpg', fr: 'quadro', tl: 'Hernán Cortés', c: 'Retrato de Hernán Cortés pintado no século XVIII, copiando um retrato que o próprio Cortés tinha enviado a um escritor italiano.', a: 'Artista desconhecido, século XVIII · domínio público, via Wikimedia Commons' }, { f: 'img/tenochtitlan/malinche.jpg', fr: 'doc', tl: 'Malintzin e Cortés', c: 'Cortés, sentado, e Malintzin, de pé ao lado dele, recebem presentes de um povo do caminho. Desenho do _Lienzo de Tlaxcala_, pintado pelos tlaxcaltecas no século XVI.', a: 'Lienzo de Tlaxcala, cópia de Diego Muñoz Camargo, c. 1585 · domínio público, via Wikimedia Commons' }],
  cam: [-89, 20.5, 5],
  lines: [{ k: 's', n: 'Cortés, 1519', v: 'nau', at: .4, p: [[-80, 22], [-84.9, 21.8], [-86.95, 20.43], [-89.5, 21.6], [-91.5, 19.4], [-92.6, 18.5], [-94.5, 18.3], [-96.4, 19.6]] }],
  marks: [{ p: [-80, 22], n: 'Cuba', k: 'city', at: 'b' }, { p: [-92.6, 18.5], n: 'Terra dos maias', k: 'city', at: 'b', b: 1 }, { p: [-96.4, 19.6], n: 'Veracruz', k: 'town', at: 'r', b: 2 }]
 },
 {
  tt: 1519, y: 'agosto a outubro de 1519', t: 'Aliados contra os mexicas', nopin: 1,
  beats: [
   { t: 'Logo no começo, os totonacas, um povo da costa que pagava tributo aos mexicas, se aliaram aos espanhóis. Em agosto, Cortés marchou para o interior.', cam: [-97.6, 19.35, 22], at: [-96.41, 19.44], s: 'r' },
   { t: 'No caminho ficava Tlaxcala, uma terra de povos que lutavam contra os mexicas havia décadas e nunca tinham sido vencidos por eles. Primeiro, os tlaxcaltecas atacaram os espanhóis; depois de várias batalhas, viraram os seus aliados mais importantes.', at: [-98.24, 19.32], s: 'r' },
   { np: 1, t: 'Em outubro, na cidade sagrada de Cholula, aliada dos mexicas, espanhóis e tlaxcaltecas mataram milhares de pessoas desarmadas. Cortés disse que tinha descoberto uma emboscada; não se sabe se ela existia.', at: [-98.3, 19.06], s: 'b', img: { i: 0 } }
  ],
  img: [{ f: 'img/tenochtitlan/cholula.jpg', fr: 'doc', tl: 'O massacre de Cholula', c: 'O massacre de Cholula no _Lienzo de Tlaxcala_. Malintzin aparece à direita; um cavaleiro espanhol ataca no centro.', a: 'Lienzo de Tlaxcala, século XVI · domínio público, via Wikimedia Commons' }],
  cam: [-97.6, 19.35, 22],
  lines: [{ k: 's', n: 'Marcha de Cortés', v: 'tropa', at: .3, p: [[-96.4, 19.6], [-96.41, 19.44], [-96.9, 19.53], [-97.5, 19.4], [-98.24, 19.32], [-98.3, 19.06]] }],
  marks: [{ p: [-96.41, 19.44], n: 'Cempoala', k: 'city', at: 'b' }, { p: [-98.24, 19.32], n: 'Tlaxcala', k: 'city', at: 't', b: 1 }, { p: [-98.3, 19.06], n: 'Cholula', k: 'battle', at: 'l', b: 2 }]
 },
 {
  tt: [1519, 1520], y: 'novembro de 1519', t: 'O encontro',
  dec: { b: 0, t: 'Receber os estranhos?', quem: 'Moctezuma II, governante dos mexicas, outubro de 1519',
   c: 'Homens desconhecidos, com cavalos e armas que cospem fogo, marcham para a sua capital. São poucas centenas, mas trazem milhares de guerreiros de Tlaxcala, seus inimigos, e acabam de matar milhares de pessoas em Cholula. Você reúne o conselho.',
   o: [{ t: 'Fechar a cidade e lutar', r: 'Foi o que defendeu Cuitláhuac, o seu irmão: não ponha dentro de casa quem vai tirar você dela.' },
    { t: 'Recebê-los como enviados de um rei distante', r: 'Foi o que defendeu Cacama, o seu sobrinho: uma cidade tão poderosa não precisa ter medo de ouvir embaixadores.' },
    { t: 'Mandar presentes e pedir que não venham', r: 'Moctezuma já tinha tentado isso várias vezes. O ouro só aumentou a vontade de chegar.' }],
   a: 1, w: 'Moctezuma os recebeu na cidade. Meses depois, foi Cuitláhuac quem comandou a luta que expulsou os espanhóis.', f: 'Fernando de Alva Ixtlilxóchitl, História da nação chichimeca; frei Bernardino de Sahagún, Códice Florentino' }, nopin: 1,
  beats: [
   { t: 'Os espanhóis passaram entre dois vulcões, o Popocatépetl e o Iztaccíhuatl, e desceram para o vale. Em 8 de novembro de 1519, o governante dos mexicas, Moctezuma II, os recebeu na estrada do sul, à entrada da cidade.', cam: [-98.85, 19.25, 40], at: [-98.63, 19.1], s: 'r' },
   { t: 'Moctezuma hospedou os espanhóis e os seus aliados num palácio e lhes deu comida e ouro. Ninguém sabe ao certo o que ele pretendia: os relatos foram escritos depois, pelos vencedores e pelos vencidos, e se contradizem.', cam: [-99.08, 19.43, 160], at: [-99.133, 19.434], s: 'r', img: { i: 0 } },
   { np: 1, t: 'Poucos dias depois, Cortés prendeu Moctezuma no próprio palácio e passou a governar por meio dele.', at: [-99.133, 19.434], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/tenochtitlan/presentes.jpg', fr: 'doc', tl: 'Comida para os visitantes', c: 'Enviados mexicas levam tortilhas, aves e outros alimentos para Cortés, os seus soldados e os cavalos. Cena do _Lienzo de Tlaxcala_.', a: 'Lienzo de Tlaxcala, século XVI · domínio público, via Wikimedia Commons' }],
  cam: [-98.85, 19.25, 40],
  zones: [{ poly: [[-99.17, 19.48], [-99.1, 19.6], [-99.02, 19.62], [-98.95, 19.57], [-98.9, 19.5], [-98.95, 19.42], [-99.02, 19.36], [-99.08, 19.33], [-99.13, 19.36], [-99.18, 19.4]], k: 'w', n: 'Lago de Texcoco', lab: [-98.98, 19.48] }, { poly: [[-99.15, 19.3], [-99.05, 19.33], [-98.95, 19.3], [-98.85, 19.27], [-98.87, 19.22], [-98.98, 19.24], [-99.1, 19.25], [-99.16, 19.27]], k: 'w' }, { c: [-99.133, 19.434], r: .022, town: 1, n: '' }],
  lines: [{ k: 's', v: 'tropa', at: .5, out: 1, p: [[-98.3, 19.06], [-98.63, 19.1], [-98.8, 19.22], [-98.95, 19.29], [-99.1, 19.355], [-99.13, 19.36], [-99.133, 19.415]] }],
  marks: [{ p: [-98.62, 19.02], n: 'Popocatépetl', k: 'volcano', at: 'r', out: 1 }, { p: [-98.64, 19.18], n: 'Iztaccíhuatl', k: 'volcano', at: 'r', out: 1 }, { p: [-99.133, 19.434], n: 'Tenochtitlan', k: 'cap', at: 'r' }]
 },
 {
  tt: 1520, y: 'maio a julho de 1520', t: 'A noite triste', nopin: 1,
  beats: [
   { t: 'Em maio de 1520, Cortés saiu da cidade para lutar contra outros espanhóis, mandados de Cuba para prendê-lo. Na ausência dele, durante uma grande festa religiosa no Templo Maior, os espanhóis atacaram os mexicas desarmados e mataram muitos, talvez milhares, entre eles boa parte dos nobres.', cam: [-99.08, 19.43, 160], at: [-99.133, 19.434], s: 'r', img: { i: 0 } },
   { t: 'A cidade se revoltou. Moctezuma morreu nesses dias. Os espanhóis disseram que ele foi atingido por pedras do próprio povo; relatos indígenas dizem que os espanhóis o mataram.', at: [-99.133, 19.434], s: 'r', img: { off: 1 } },
   { np: 1, t: 'Na noite de 30 de junho, os espanhóis fugiram pela estrada do oeste, carregados de ouro. Atacados de canoas, centenas de espanhóis e milhares de aliados morreram, muitos afogados. Os espanhóis chamaram aquela noite de “noite triste”.', at: [-99.17, 19.45], s: 'r' }
  ],
  img: [{ f: 'img/tenochtitlan/templo.jpg', fr: 'foto', tl: 'O Templo Maior', c: 'Esculturas na escadaria do Templo Maior de Tenochtitlan, encontradas nas escavações no centro da Cidade do México, em 2007.', a: 'Simon Burchell, 2007 · CC BY-SA 4.0, via Wikimedia Commons' }],
  cam: [-99.08, 19.43, 160],
  zones: [{ poly: [[-99.17, 19.48], [-99.1, 19.6], [-99.02, 19.62], [-98.95, 19.57], [-98.9, 19.5], [-98.95, 19.42], [-99.02, 19.36], [-99.08, 19.33], [-99.13, 19.36], [-99.18, 19.4]], k: 'w', n: 'Lago de Texcoco', lab: [-98.98, 19.48] }, { poly: [[-99.15, 19.3], [-99.05, 19.33], [-98.95, 19.3], [-98.85, 19.27], [-98.87, 19.22], [-98.98, 19.24], [-99.1, 19.25], [-99.16, 19.27]], k: 'w' }, { c: [-99.133, 19.434], r: .022, town: 1, n: '' }],
  lines: [{ k: 's', n: 'A fuga, 30 de junho', v: 'tropa', at: .5, b: 2, p: [[-99.133, 19.434], [-99.16, 19.445], [-99.19, 19.455], [-99.25, 19.47]] }],
  marks: [{ p: [-99.133, 19.434], n: 'Templo Maior', k: 'church', at: 'r' }]
 },
 {
  tt: 1520, y: 'outubro a dezembro de 1520', t: 'A doença', nopin: 1,
  beats: [
   { t: 'Os espanhóis sobreviventes se refugiaram em Tlaxcala. Pouco depois, chegou ao vale uma doença que ninguém ali conhecia: a varíola, trazida da Europa com os navios.', cam: [-98.7, 19.35, 30], at: [-98.24, 19.32], s: 'r' },
   { t: 'Os povos da América nunca tinham tido contato com ela e não tinham nenhuma defesa. Um relato mexica, recolhido anos depois, conta que os doentes ficavam deitados, cobertos de feridas, sem conseguir se mexer, e que muitos morreram de fome porque não havia quem cuidasse deles.', at: [-99.133, 19.434], s: 'r', img: { i: 0 } },
   { np: 1, t: 'Quem mais sofreu foram as pessoas comuns, que não tinham decidido nada. Uma parte enorme da população de Tenochtitlan morreu, entre ela o novo governante, Cuitláhuac, irmão de Moctezuma. Quem assumiu foi o seu primo Cuauhtémoc, ainda jovem.', at: [-99.133, 19.434], s: 'r' }
  ],
  img: [{ f: 'img/tenochtitlan/variola.jpg', fr: 'doc', tl: 'A varíola', c: 'Doentes de varíola no _Códice Florentino_, livro feito por volta de 1577 com relatos mexicas reunidos pelo frade Bernardino de Sahagún.', a: 'Códice Florentino, c. 1577 · Biblioteca Medicea Laurenziana, Florença · domínio público, via Wikimedia Commons' }],
  cam: [-98.7, 19.35, 30],
  zones: [{ poly: [[-99.17, 19.48], [-99.1, 19.6], [-99.02, 19.62], [-98.95, 19.57], [-98.9, 19.5], [-98.95, 19.42], [-99.02, 19.36], [-99.08, 19.33], [-99.13, 19.36], [-99.18, 19.4]], k: 'w' }, { poly: [[-99.15, 19.3], [-99.05, 19.33], [-98.95, 19.3], [-98.85, 19.27], [-98.87, 19.22], [-98.98, 19.24], [-99.1, 19.25], [-99.16, 19.27]], k: 'w' }, { c: [-99.0, 19.42], r: .35, k: 's', n: 'A epidemia', b: 1 }],
  marks: [{ p: [-98.24, 19.32], n: 'Tlaxcala', k: 'city', at: 'r' }, { p: [-99.133, 19.434], n: 'Tenochtitlan', k: 'cap', at: 'l', b: 1 }]
 },
 {
  tt: 1521, y: 'abril a julho de 1521', t: 'Navios no lago', nopin: 1,
  beats: [
   { t: 'Cortés aprendeu com a noite triste: no lago, quem tinha canoas mandava. Em Tlaxcala, mandou construir 13 bergantins, pequenos navios a vela e remo. Milhares de carregadores tlaxcaltecas os levaram em pedaços, pelas montanhas, até Texcoco, na margem leste do lago.', cam: [-98.75, 19.42, 32], at: [-98.88, 19.51], s: 'r' },
   { t: 'Em maio de 1521, começou o cerco. Os bergantins dominaram o lago, e os exércitos atacaram pelas três estradas. Do lado de Cortés lutavam talvez dezenas de milhares de guerreiros indígenas, de Tlaxcala, de Texcoco e de outras cidades: eram a maior parte do exército.', cam: [-99.08, 19.43, 160], at: [-99.04, 19.46], s: 'r', img: { i: 0 } },
   { np: 1, t: 'Os sitiantes cortaram o aqueduto que trazia água doce do morro de Chapultepec. Dentro da cidade, faltavam comida e água potável, e a doença continuava.', at: [-99.19, 19.42], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/tenochtitlan/conquista.jpg', fr: 'quadro', tl: 'O cerco da cidade', c: 'O ataque a Tenochtitlan, com bergantins no lago e soldados nas estradas, num quadro pintado no México na segunda metade do século XVII.', a: 'Artista desconhecido, século XVII · Biblioteca do Congresso dos EUA (coleção Kislak) · domínio público, via Wikimedia Commons' }],
  cam: [-98.75, 19.42, 32],
  zones: [{ poly: [[-99.17, 19.48], [-99.1, 19.6], [-99.02, 19.62], [-98.95, 19.57], [-98.9, 19.5], [-98.95, 19.42], [-99.02, 19.36], [-99.08, 19.33], [-99.13, 19.36], [-99.18, 19.4]], k: 'w', n: 'Lago de Texcoco', lab: [-98.98, 19.56] }, { poly: [[-99.15, 19.3], [-99.05, 19.33], [-98.95, 19.3], [-98.85, 19.27], [-98.87, 19.22], [-98.98, 19.24], [-99.1, 19.25], [-99.16, 19.27]], k: 'w' }, { c: [-99.133, 19.434], r: .022, town: 1, n: '' }],
  lines: [{ k: 's', n: 'Bergantins em pedaços', v: 'pe', at: .25, out: 1, p: [[-98.24, 19.32], [-98.45, 19.45], [-98.7, 19.5], [-98.88, 19.51]] }, { k: 's', n: 'Bergantins', v: 'nau', at: .5, b: 1, p: [[-98.9, 19.5], [-98.98, 19.47], [-99.06, 19.45], [-99.12, 19.437]] }, { k: 's', v: 'tropa', b: 1, p: [[-99.19, 19.455], [-99.145, 19.438]] }, { k: 's', v: 'tropa', b: 1, p: [[-99.1, 19.355], [-99.13, 19.36], [-99.133, 19.42]] }],
  marks: [{ p: [-98.24, 19.32], n: 'Tlaxcala', k: 'city', at: 'r', out: 1 }, { p: [-98.88, 19.51], n: 'Texcoco', k: 'city', at: 't' }, { p: [-99.19, 19.42], n: 'Chapultepec', k: 'city', at: 'l', b: 2 }]
 },
 {
  tt: 1521, y: '13 de agosto de 1521', t: 'A queda', nopin: 1,
  beats: [
   { t: 'O cerco durou uns 80 dias. Os sitiantes avançavam derrubando as casas, uma por uma, e usando as pedras para tapar os canais. Os defensores foram empurrados para Tlatelolco, a parte norte da ilha.', cam: [-99.12, 19.44, 420], at: [-99.137, 19.451], s: 'r' },
   { t: 'Em 13 de agosto de 1521, Cuauhtémoc tentou fugir de canoa e foi capturado. A resistência acabou. Os cronistas falam em dezenas de milhares de mortos no cerco, pela fome, pela doença e pelas armas.', at: [-99.12, 19.455], s: 'r', img: { i: 0 } },
   { np: 1, t: 'Os sobreviventes deixaram a cidade em ruínas. Os aliados indígenas de Cortés, que tinham lutado para se livrar dos mexicas, logo passariam a ser governados pelos espanhóis.', at: [-99.133, 19.434], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/tenochtitlan/tlatelolco.jpg', fr: 'foto', tl: 'As ruínas de Tlatelolco', c: 'Ruínas dos templos de Tlatelolco e a igreja de Santiago, construída pelos espanhóis em cima delas, na Cidade do México, em 2020.', a: 'Juan Carlos Fonseca Mata, 2020 · CC BY-SA 4.0, via Wikimedia Commons' }],
  cam: [-99.12, 19.44, 420],
  zones: [{ poly: [[-99.17, 19.48], [-99.1, 19.6], [-99.02, 19.62], [-98.95, 19.57], [-98.9, 19.5], [-98.95, 19.42], [-99.02, 19.36], [-99.08, 19.33], [-99.13, 19.36], [-99.18, 19.4]], k: 'w' }, { c: [-99.133, 19.434], r: .022, town: 2, n: '' }],
  lines: [{ k: 's', v: 'canoa', n: 'Fuga de Cuauhtémoc', at: .5, b: 1, p: [[-99.135, 19.452], [-99.12, 19.455], [-99.1, 19.46]] }],
  marks: [{ p: [-99.137, 19.451], n: 'Tlatelolco', k: 'battle', at: 'l' }]
 },
 {
  kind: 'epi', y: 'depois', t: 'A cidade debaixo da cidade', nopin: 1,
  beats: [
   { t: 'Sobre as ruínas, os espanhóis construíram a Cidade do México, capital da Nova Espanha, a colônia que durou 300 anos. A catedral foi erguida ao lado de onde ficava o Templo Maior.', cam: [-99.08, 19.43, 160], at: [-99.133, 19.434], s: 'r', img: { i: 0 } },
   { t: 'No século XVI, a população indígena do centro do México caiu muitíssimo, principalmente por novas epidemias; as estimativas variam muito. Ao longo dos séculos, o lago foi drenado e hoje quase não existe.', at: [-98.98, 19.48], s: 'r', img: { off: 1 } },
   { np: 1, t: 'Em 1978, operários que cavavam no centro da cidade acharam uma enorme pedra esculpida. Era parte do Templo Maior, que foi escavado e hoje pode ser visitado.', at: [-99.133, 19.434], s: 'r', img: { i: 1 } },
   { ask: 1 },
   { np: 1, t: 'Os espanhóis não estavam sozinhos: a maior parte do exército era de povos indígenas que odiavam o domínio dos mexicas, como os tlaxcaltecas. Sem Malintzin, nem conseguiriam conversar com eles.', at: [-98.24, 19.32], cam: [-98.75, 19.4, 28], s: 'r', img: { off: 1 } },
   { t: 'A varíola matou uma parte enorme da cidade, e até o seu governante. E os bergantins e o cerco cortaram a comida e a água. As armas de aço, os cavalos e os canhões ajudaram, mas não teriam bastado.', at: [-99.133, 19.434], s: 'r' }
  ],
  img: [{ f: 'img/tenochtitlan/templo3.jpg', fr: 'foto', tl: 'O Templo Maior e a catedral', c: 'As ruínas do Templo Maior, com a catedral da Cidade do México ao fundo, em 2007.', a: 'Simon Burchell, 2007 · CC BY-SA 4.0, via Wikimedia Commons' }, { f: 'img/tenochtitlan/biombo.jpg', fr: 'quadro', tl: 'A cidade nova', c: 'A Cidade do México no século XVII, ainda cortada por canais, num biombo (painel dobrável) pintado na época.', a: 'Artista desconhecido, século XVII · coleção particular · foto CC BY-SA 4.0, via Wikimedia Commons' }],
  quiz: [
   { q: 'Por que tantos povos indígenas lutaram ao lado dos espanhóis?', o: ['Porque os espanhóis os pagavam em ouro', 'Porque eram dominados pelos mexicas, ou eram seus inimigos, e queriam se livrar deles', 'Porque já eram cristãos'], a: 1, e: 'Os povos dominados pagavam tributos e entregavam prisioneiros para os sacrifícios. Tlaxcala lutava contra os mexicas havia décadas.' },
   { q: 'Por que a varíola foi tão mortal em Tenochtitlan?', o: ['Porque os povos da América nunca tinham tido contato com ela e não tinham defesa', 'Porque os espanhóis a espalharam de propósito com flechas', 'Porque a cidade era suja'], a: 0, e: 'A doença veio da Europa. Sem defesas no corpo, uma parte enorme da população morreu, até o governante Cuitláhuac.' },
   { q: 'Por que Cortés mandou construir bergantins para o cerco?', o: ['Para voltar a Cuba', 'Para levar ouro para a Espanha', 'Porque a cidade ficava num lago, e quem dominasse a água podia cercá-la'], a: 2, e: 'Na noite triste, as canoas mexicas derrotaram os espanhóis. Com os bergantins, o lago passou a ser dos sitiantes.' }
  ],
  cam: [-99.08, 19.43, 160],
  zones: [{ poly: [[-99.17, 19.48], [-99.1, 19.6], [-99.02, 19.62], [-98.95, 19.57], [-98.9, 19.5], [-98.95, 19.42], [-99.02, 19.36], [-99.08, 19.33], [-99.13, 19.36], [-99.18, 19.4]], k: 'w', n: 'Onde era o lago', lab: [-98.98, 19.48], out: 2 }],
  marks: [{ p: [-99.133, 19.434], n: 'Cidade do México', k: 'cap', at: 'r' }, { p: [-98.24, 19.32], n: 'Tlaxcala', k: 'city', at: 'r', b: 4 }]
 }
 ]
},
/* Pirâmides: datas do Reino Antigo são aproximadas (variam umas décadas entre os egiptólogos). Fontes: escavações de Mark Lehner e Zahi Hawass em Gizé (vila e cemitério dos trabalhadores) e os papiros de Wadi al-Jarf, publicados por Pierre Tallet. */
{
 id: 'piramides', cover: 'img/capas/piramides.jpg', thumb: 'img/capas/piramides-p.jpg', group: 'Antiguidade', y0: -2560, lay: ['rios'],
 som: ['misterio', 'antigo', 'viagem', 'epico', 'misterio', 'antigo', 'mar', 'tenso', 'misterio', 'calmo'],
 title: 'Quem construiu as pirâmides',
 period: 'c. 2600–2500 a.C.',
 place: 'Gizé, Egito',
 lead: 'Não foram escravos nem extraterrestres: as vilas dos trabalhadores, os diários de um barqueiro e as pedreiras contam como o Egito ergueu as maiores construções do mundo antigo.',
 ask: 'Quem construiu as pirâmides de Gizé, e como conseguiram levantar montanhas de pedra há 4.500 anos?',
 pin: { p: [31.134, 29.979], n: 'Gizé' },
 legend: { s: 'Caminho das pedras' },
 sources: 'Mark Lehner, _The Complete Pyramids_ (1997); Mark Lehner e Zahi Hawass, _Giza and the Pyramids_ (2017); Pierre Tallet, _Les papyrus de la mer Rouge I: le journal de Merer_ (2017); Heródoto, _Histórias_, livro II (c. 430 a.C.); A. Fall et al., “Sliding friction on wet and dry sand”, _Physical Review Letters_ (2014); E. Ghoneim et al., “The Egyptian pyramid chain was built along the now abandoned Ahramat Nile branch”, _Communications Earth & Environment_ (2024).',
 steps: [
 {
  kind: 'intro', y: 'c. 2560 a.C.', t: 'Montanhas feitas à mão', nopin: 1,
  beats: [
   { t: 'Na beira do deserto, perto do Cairo, a capital do Egito, há três pirâmides enormes. Foram construídas há uns 4.500 anos, quando ainda não existiam ferro, roldanas nem rodas para carga pesada.', cam: [31.3, 29.98, 220], at: [31.134, 29.979], s: 'r', img: { i: 0 } },
   { t: 'A maior, a de Quéops, foi a construção mais alta feita por gente durante quase 4 mil anos. Durante séculos, muita gente achou que só escravos, ou até seres de outro planeta, poderiam tê-la construído.', at: [31.134, 29.979], s: 'r', img: { off: 1 } },
   { ask: 1 }
  ],
  img: [{ f: 'img/piramides/gize.jpg', fr: 'foto', tl: 'As pirâmides de Gizé', c: 'As três grandes pirâmides de Gizé: da direita para a esquerda, as de Quéops, Quéfren e Miquerinos, com três pirâmides menores na frente, em 2006.', a: 'Ricardo Liberato, 2006 · CC BY-SA 2.0, via Wikimedia Commons' }],
  cam: [31.3, 29.98, 220],
  marks: [{ p: [31.134, 29.979], n: 'Pirâmides de Gizé', k: 'town', at: 'l' }, { p: [31.24, 30.05], n: 'Cairo', k: 'cap', at: 'r' }]
 },
 {
  tt: [-3100, -2700], y: 'c. 3100–2700 a.C.', t: 'Um rio no meio do deserto', nopin: 1,
  beats: [
   { t: 'O Egito é quase todo deserto. Só há vida numa faixa estreita de cada lado do rio Nilo. Todo verão, o rio enchia e cobria os campos de lama fértil; quando a água baixava, os camponeses plantavam.', cam: [31.5, 27, 5.5], at: [31.2, 27.2], s: 'r', img: { i: 0 } },
   { t: 'Por volta de 3100 a.C., o vale foi unido sob um único rei, o faraó. Os egípcios acreditavam que ele era um intermediário entre os deuses e os homens, e que a sua vida depois da morte garantia a ordem do mundo.', at: [31.25, 29.85], s: 'r', img: { off: 1 } },
   { np: 1, t: 'Por isso, o túmulo do faraó era a obra mais importante do reino. Os primeiros eram construções baixas e retangulares de tijolos de barro.', at: [31.25, 29.85], s: 'r' }
  ],
  img: [{ f: 'img/piramides/aerea1904.jpg', fr: 'foto', tl: 'Onde o verde acaba', c: 'As pirâmides vistas de um balão em 1904. Embaixo, os campos irrigados pelo Nilo; em cima, o deserto. As pirâmides ficam exatamente na fronteira entre os dois.', a: 'Eduard Spelterini, 1904 · domínio público, via Wikimedia Commons' }],
  cam: [31.5, 27, 5.5],
  zones: [{ c: [30.7, 27.4], r: .0001, ol: 0, n: 'Rio Nilo' }],
  marks: [{ p: [31.25, 29.85], n: 'Mênfis, a capital', k: 'cap', at: 'r', b: 1 }]
 },
 {
  tt: [-2650, -2580], y: 'c. 2650–2580 a.C.', t: 'Degraus para o céu', nopin: 1,
  beats: [
   { t: 'Por volta de 2650 a.C., o arquiteto Imhotep construiu para o faraó Djoser, em Saqqara, um túmulo de pedra em seis degraus, um em cima do outro. Foi a primeira grande construção de pedra do mundo.', cam: [31.18, 29.65, 90], at: [31.216, 29.871], s: 'r', img: { i: 0 } },
   { t: 'Uns 50 anos depois, o faraó Snefru tentou fazer uma pirâmide de lados lisos. Em Meidum e em Dahshur, os construtores foram aprendendo com os erros.', at: [31.157, 29.388], s: 'r', img: { off: 1 } },
   { np: 1, t: 'Na pirâmide Curvada, de Dahshur, a inclinação muda no meio do caminho: os construtores devem ter percebido que o ângulo era perigoso demais. Logo ao lado, Snefru fez a pirâmide Vermelha, a primeira de lados lisos que deu certo.', at: [31.206, 29.79], s: 'r', img: { i: 1 } }
  ],
  img: [{ f: 'img/piramides/djoser.jpg', fr: 'foto', tl: 'A pirâmide de degraus', c: 'A pirâmide de degraus de Djoser, em Saqqara, em 2007.', a: 'Charles J. Sharp, 2007 · CC BY-SA 3.0, via Wikimedia Commons' }, { f: 'img/piramides/curvada.jpg', fr: 'foto', tl: 'A pirâmide Curvada', c: 'A pirâmide Curvada de Snefru, em Dahshur, em 2012. Ela ainda tem boa parte do revestimento liso original.', a: 'Jorge Láscar, 2012 · CC BY 2.0, via Wikimedia Commons' }],
  cam: [31.18, 29.65, 90],
  marks: [{ p: [31.216, 29.871], n: 'Saqqara: Djoser', k: 'town', at: 'r' }, { p: [31.157, 29.388], n: 'Meidum', k: 'city', at: 'r', b: 1 }, { p: [31.206, 29.79], n: 'Dahshur: Curvada e Vermelha', k: 'city', at: 'r', b: 1 }, { p: [31.134, 29.979], n: 'Gizé', k: 'city', at: 'l', b: 2 }]
 },
 {
  tt: [-2589, -2566], y: 'c. 2589–2566 a.C.', t: 'A Grande Pirâmide', nopin: 1,
  beats: [
   { t: 'O filho de Snefru, o faraó Khufu, que os gregos chamavam de Quéops, escolheu um planalto de rocha em Gizé, na beira do deserto. Ali foi erguida a Grande Pirâmide.', cam: [31.2, 29.97, 700], at: [31.134, 29.979], s: 'r' },
   { t: 'Ela tinha 146 metros de altura, como um prédio de quase 50 andares, e é feita de uns 2,3 milhões de blocos de pedra, que pesam em média mais de duas toneladas cada. A base é quase um quadrado perfeito.', at: [31.134, 29.979], s: 'r' },
   { np: 1, t: 'Curiosamente, a única estátua inteira conhecida de Quéops é uma figurinha de marfim com menos de 8 centímetros. O filho dele, Quéfren, e o neto, Miquerinos, construíram as outras duas grandes pirâmides de Gizé e a Esfinge.', at: [31.134, 29.979], s: 'r', img: { i: 0 } }
  ],
  img: [{ f: 'img/piramides/queops.jpg', fr: 'foto', tl: 'O pequeno Quéops', c: 'Estatueta de marfim de Quéops, com 7,5 centímetros, achada em Abidos, no sul do Egito. Está no Museu Egípcio do Cairo.', a: 'Olaf Tausch, 2019 · CC BY 3.0, via Wikimedia Commons' }],
  cam: [31.2, 29.97, 700],
  marks: [{ p: [31.134, 29.979], n: 'Grande Pirâmide', k: 'town', at: 'r' }]
 },
 {
  tt: -430, y: 'c. 430 a.C. a hoje', t: 'A lenda dos escravos', nopin: 1,
  beats: [
   { t: 'Uns 2 mil anos depois de Quéops, o historiador grego Heródoto visitou o Egito. Escreveu que Quéops obrigou o povo a trabalhar para ele, em turnos de 100 mil homens, durante 20 anos. Ouviu isso de sacerdotes, muito tempo depois da obra.', cam: [27, 33, 4], at: [23.7, 37.98], s: 'r' },
   { t: 'Séculos mais tarde, livros e filmes espalharam a imagem de multidões de escravos chicoteados. Alguns imaginaram até que os construtores eram os hebreus da Bíblia, que não menciona as pirâmides.', at: [31.134, 29.979], s: 'r', img: { i: 0 } },
   { np: 1, t: 'Em 1990, um cavalo de turista tropeçou num muro de tijolos ao sul das pirâmides. Era um cemitério dos trabalhadores, com centenas de túmulos, enterrados com pão e cerveja para a outra vida, perto do túmulo do rei. Escravos dificilmente teriam essa honra.', cam: [31.2, 29.97, 700], at: [31.137, 29.97], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/piramides/roberts.jpg', fr: 'quadro', tl: 'O olhar dos viajantes', c: 'A Esfinge e as pirâmides, desenhadas pelo pintor escocês David Roberts em 1839, quando a Esfinge ainda estava meio enterrada na areia.', a: 'David Roberts, 1839 · domínio público, via Wikimedia Commons' }],
  cam: [27, 33, 4],
  marks: [{ p: [23.7, 37.98], n: 'Grécia de Heródoto', k: 'city', at: 'r', out: 2 }, { p: [31.134, 29.979], n: 'Gizé', k: 'town', at: 'r', out: 2 }, { p: [31.137, 29.97], n: 'Cemitério dos trabalhadores', k: 'church', at: 'r', b: 2 }]
 },
 {
  tt: [-2589, -2500], y: 'c. 2589–2500 a.C.', t: 'A cidade dos trabalhadores', nopin: 1,
  beats: [
   { t: 'Perto dali, os arqueólogos Mark Lehner e Zahi Hawass escavaram a cidade onde os trabalhadores viviam. Tinha padarias, cervejarias, dormitórios e uma enorme quantidade de ossos de bois, cabras e peixes: os operários comiam bem.', cam: [31.2, 29.97, 700], at: [31.138, 29.966], s: 'r', img: { i: 0 } },
   { t: 'Os especialistas, como pedreiros e escultores, trabalhavam o ano inteiro. Muitos outros eram camponeses convocados por turnos, uma espécie de imposto pago em trabalho. Não eram escravos, mas também não eram todos voluntários.', at: [31.138, 29.966], s: 'r', img: { off: 1 } },
   { np: 1, t: 'O trabalho era pesado e perigoso. Os esqueletos do cemitério mostram costas gastas, ossos quebrados que foram tratados e até amputações que cicatrizaram: havia quem cuidasse dos feridos. As equipes se davam nomes como “Amigos de Quéops”, pintados nas pedras.', at: [31.137, 29.97], s: 'r' }
  ],
  img: [{ f: 'img/piramides/esfinge.jpg', fr: 'foto', tl: 'A Esfinge', c: 'A Esfinge de Gizé, esculpida na própria rocha do planalto, provavelmente no tempo de Quéfren, em 2023. A cidade dos trabalhadores ficava logo ao sul dela.', a: 'Petar Milošević, 2023 · CC BY-SA 4.0, via Wikimedia Commons' }],
  cam: [31.2, 29.97, 700],
  zones: [{ c: [31.138, 29.966], r: .004, town: 1, n: '' }],
  marks: [{ p: [31.134, 29.979], n: 'Grande Pirâmide', k: 'town', at: 'r' }, { p: [31.14, 29.965], n: 'Cidade dos trabalhadores', k: 'city', at: 'r' }, { p: [31.135, 29.97], n: 'Cemitério', k: 'church', at: 'l', b: 2 }]
 },
 {
  tt: -2563, y: 'c. 2563 a.C.', t: 'O diário de Merer', nopin: 1,
  beats: [
   { t: 'Em 2013, o arqueólogo francês Pierre Tallet achou, num antigo porto do mar Vermelho chamado Wadi al-Jarf, os papiros escritos mais antigos que se conhecem. Entre eles estava o diário de um inspetor chamado Merer.', cam: [31.9, 29.5, 30], at: [32.61, 28.92], s: 'r' },
   { t: 'Merer chefiava uma equipe de uns 40 homens no 27.º ano do reinado de Quéops. Durante meses, anotou o trabalho dia a dia: buscavam blocos de calcário branco nas pedreiras de Tura, do outro lado do Nilo, e os levavam de barco até Gizé.', at: [31.29, 29.93], s: 'r', img: { i: 0 } },
   { np: 1, t: 'Na época da cheia, a água chegava perto do planalto, e canais levavam os barcos até o pé das pirâmides. Cada viagem de ida e volta levava uns poucos dias.', cam: [31.2, 29.97, 700], at: [31.15, 29.975], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/piramides/pedreira.jpg', fr: 'foto', tl: 'As pedreiras do outro lado do rio', c: 'Galerias das pedreiras de calcário de Tura e Masara, de onde saíram os blocos brancos do revestimento da Grande Pirâmide, numa foto de 1904.', a: 'Underwood & Underwood, 1904 · CC BY-SA 2.5, via Wikimedia Commons' }],
  cam: [31.9, 29.5, 30],
  lines: [{ k: 's', n: 'Barcos de Merer', v: 'canoa', at: .5, b: 1, p: [[31.29, 29.93], [31.24, 29.95], [31.19, 29.965], [31.15, 29.975]] }],
  marks: [{ p: [32.61, 28.92], n: 'Wadi al-Jarf', k: 'star', at: 'r', out: 2 }, { p: [31.29, 29.93], n: 'Pedreiras de Tura', k: 'city', at: 'r', b: 1 }, { p: [31.134, 29.979], n: 'Gizé', k: 'town', at: 'l' }]
 },
 {
  tt: [-2589, -2500], y: 'c. 2589–2500 a.C.', t: 'Pedras pelo rio e pela areia', nopin: 1,
  beats: [
   { t: 'Os blocos comuns eram cortados ali mesmo no planalto, com ferramentas de cobre e de pedra. O granito da câmara do rei veio de Assuã, uns 800 quilômetros ao sul, descendo o Nilo em barcos.', cam: [31.8, 27, 5.5], at: [32.9, 24.09], s: 'r' },
   { t: 'Em terra, as pedras eram arrastadas em trenós de madeira. Uma pintura de um túmulo egípcio mostra um homem jogando água na areia na frente de um trenó com uma estátua enorme. Em 2014, físicos mostraram que a areia molhada reduz o esforço à metade.', cam: [31.2, 29.97, 700], at: [31.134, 29.979], s: 'r', img: { i: 0 } },
   { np: 1, t: 'Como os blocos subiam até o alto, ninguém sabe ao certo. A explicação mais aceita são rampas de terra e entulho, mas há várias hipóteses sobre o formato delas.', at: [31.134, 29.979], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/piramides/treno.jpg', fr: 'doc', tl: 'Uma estátua num trenó', c: 'Cópia de uma pintura do túmulo de Djehutihotep, feita uns 600 anos depois de Quéops: dezenas de homens puxam uma estátua gigante num trenó, e um homem na frente joga água na areia.', a: 'Desenho de Percy E. Newberry, 1895 · domínio público, via Wikimedia Commons' }],
  cam: [31.8, 27, 5.5],
  lines: [{ k: 's', n: 'Granito de Assuã', v: 'canoa', at: .45, out: 1, p: [[32.9, 24.09], [32.6, 25.7], [32.7, 26.0], [31.9, 26.4], [31.2, 27.2], [30.8, 28.1], [31.1, 29.0], [31.2, 29.7], [31.134, 29.979]] }],
  marks: [{ p: [32.9, 24.09], n: 'Assuã', k: 'city', at: 'r', out: 1 }, { p: [31.134, 29.979], n: 'Gizé', k: 'town', at: 'r' }]
 },
 {
  tt: [-2500, 1400], y: 'depois de 2500 a.C.', t: 'O brilho perdido', nopin: 1,
  beats: [
   { t: 'As pirâmides não eram amareladas como hoje. Eram cobertas de blocos lisos de calcário branco e polido, que brilhavam ao sol. Só a ponta da pirâmide de Quéfren ainda guarda um pouco desse revestimento.', cam: [31.2, 29.97, 700], at: [31.131, 29.976], s: 'r', img: { i: 0 } },
   { t: 'Dentro delas ficavam as câmaras onde deviam estar os corpos dos faraós, com riquezas. Todas foram saqueadas na Antiguidade; a múmia de Quéops nunca foi encontrada.', at: [31.134, 29.979], s: 'r', img: { off: 1 } },
   { np: 1, t: 'Na Idade Média, muitos blocos do revestimento foram retirados para construir prédios no Cairo. Sem eles, aparecem os degraus dos blocos de dentro.', at: [31.24, 30.05], s: 'r', img: { i: 1 } }
  ],
  img: [{ f: 'img/piramides/quefren.jpg', fr: 'foto', tl: 'A ponta de Quéfren', c: 'A pirâmide de Quéfren, em 2008. No alto, o que resta do revestimento liso original.', a: 'Jerome Bon, 2008 · CC BY 2.0, via Wikimedia Commons' }, { f: 'img/piramides/revestimento.jpg', fr: 'foto', tl: 'Um bloco do revestimento', c: 'Um bloco do revestimento de calcário da Grande Pirâmide, hoje no Museu Britânico, em Londres.', a: 'CaptMondo, 2008 · CC BY 2.5, via Wikimedia Commons' }],
  cam: [31.2, 29.97, 700],
  marks: [{ p: [31.131, 29.976], n: 'Pirâmide de Quéfren', k: 'town', at: 'l' }, { p: [31.24, 30.05], n: 'Cairo', k: 'cap', at: 'r', b: 2 }]
 },
 {
  kind: 'epi', y: 'hoje', t: 'A última maravilha', nopin: 1,
  beats: [
   { t: 'Os gregos fizeram uma lista das Sete Maravilhas do mundo antigo. A Grande Pirâmide era a mais velha delas, e é a única que ainda está de pé.', cam: [31.2, 29.97, 300], at: [31.134, 29.979], s: 'r', img: { i: 0 } },
   { t: 'Em 2024, geólogos mostraram, com imagens de satélite, que um braço do Nilo hoje seco passava junto à linha de pirâmides do deserto. Isso ajuda a explicar por que elas foram construídas ali.', at: [31.1, 29.6], cam: [31.1, 29.6, 40], s: 'r', img: { off: 1 } },
   { ask: 1 },
   { np: 1, t: 'Quem construiu as pirâmides foram egípcios: alguns milhares de especialistas e dezenas de milhares de camponeses em turnos, bem alimentados e organizados em equipes, e não escravos.', cam: [31.2, 29.97, 700], at: [31.138, 29.966], s: 'r' },
   { t: 'E conseguiram porque o Egito era um reino rico e organizado, que podia alimentar essa multidão, e porque o Nilo servia de estrada para as pedras, com barcos, canais e trenós na areia molhada.', at: [31.134, 29.979], s: 'r' }
  ],
  img: [{ f: 'img/piramides/aerea.jpg', fr: 'foto', tl: 'Gizé vista do alto', c: 'As pirâmides de Gizé vistas de um avião em 2008. Ao fundo, a cidade do Cairo, que cresceu até a beira do planalto.', a: 'Raimond Spekking, 2008 · CC BY-SA 4.0, via Wikimedia Commons' }],
  quiz: [
   { q: 'Por que os arqueólogos acham que os construtores não eram escravos?', o: ['Porque foram enterrados com honras perto das pirâmides, comiam bem e eram tratados quando se feriam', 'Porque Heródoto disse que eram voluntários', 'Porque as pirâmides foram feitas por máquinas'], a: 0, e: 'O cemitério e a cidade dos trabalhadores mostram gente organizada, alimentada e cuidada, embora muitos fossem convocados por turnos.' },
   { q: 'Por que o diário de Merer é tão importante?', o: ['Porque mostra o mapa do interior da pirâmide', 'Porque registra, dia a dia, o transporte de pedras de Tura até Gizé pelo Nilo', 'Porque conta onde está a múmia de Quéops'], a: 1, e: 'É o papiro escrito mais antigo que se conhece, e foi escrito por alguém que trabalhou na obra de Quéops.' },
   { q: 'Por que jogavam água na areia na frente dos trenós?', o: ['Para refrescar os trabalhadores', 'Para fazer a areia brilhar', 'Porque a areia molhada diminui o atrito e o trenó desliza com menos esforço'], a: 2, e: 'Uma pintura egípcia mostra isso, e um experimento de 2014 confirmou que a areia úmida reduz o esforço à metade.' }
  ],
  cam: [31.2, 29.97, 300],
  lines: [{ k: 'w', n: 'Antigo braço do Nilo', arrow: false, at: .5, b: 1, out: 3, p: [[31.0, 29.25], [31.12, 29.45], [31.17, 29.65], [31.19, 29.8], [31.16, 29.92], [31.13, 30.0]] }],
  marks: [{ p: [31.134, 29.979], n: 'Gizé', k: 'town', at: 'r' }, { p: [31.216, 29.871], n: 'Saqqara', k: 'city', at: 'r', b: 1, out: 3 }, { p: [31.206, 29.79], n: 'Dahshur', k: 'city', at: 'r', b: 1, out: 3 }, { p: [31.157, 29.388], n: 'Meidum', k: 'city', at: 'r', b: 1, out: 3 }]
 }
 ]
},
/* Dia D: números de soldados, navios e baixas são os mais citados (Beevor, Wieviorka, Exército dos EUA); as baixas alemãs e as civis são só estimativas. */
{
 id: 'diad', cover: 'img/capas/diad.jpg', thumb: 'img/capas/diad-p.jpg', group: 'Impérios, guerras e revoluções', y0: 1944,
 som: ['tenso', 'tenso', 'misterio', 'misterio', 'tenso', 'guerra', 'epico', 'triste', 'triste', 'calmo'],
 title: 'O Dia D',
 period: '6 jun. 1944',
 place: 'Normandia, França',
 lead: 'Na maior invasão por mar da história, cerca de 156 mil soldados aliados desembarcaram em cinco praias da Normandia para abrir uma frente contra a Alemanha nazista.',
 ask: 'Como os aliados conseguiram desembarcar na França ocupada pelos nazistas, e por que escolheram a Normandia?',
 pin: { p: [-0.75, 49.35], n: 'Praias da Normandia' },
 legend: { r: 'Aliados', s: 'Alemanha nazista e áreas ocupadas' },
 sources: 'Antony Beevor, _O Dia D: a batalha pela Normandia_ (2009); Olivier Wieviorka, _Histoire du débarquement en Normandie_ (2007); Cornelius Ryan, _O mais longo dos dias_ (1959); Exército dos EUA, _Omaha Beachhead_ (1945); Mémorial de Caen e The D-Day Story (Portsmouth).',
 steps: [
 {
  kind: 'intro', y: '6 jun. 1944', t: 'A maior invasão por mar', nopin: 1,
  beats: [
   { t: 'Na madrugada de 6 de junho de 1944, durante a Segunda Guerra Mundial, a maior frota de invasão da história atravessou o canal da Mancha, o braço de mar entre a Inglaterra e a França.', cam: [-1, 50.1, 30], at: [-1, 50.1], s: 'r', img: { i: 0 } },
   { t: 'Ao fim do dia, cerca de 156 mil soldados americanos, britânicos, canadenses e de outros países aliados tinham chegado à costa da Normandia, no norte da França, por mar e pelo ar.', at: [-0.75, 49.35], s: 'b', img: { off: 1 } },
   { ask: 1 }
  ],
  img: [{ f: 'img/diad/omaha.jpg', fr: 'foto', tl: '“Nas mandíbulas da morte”', c: 'Soldados americanos saem de um barco de desembarque e avançam pela água até a praia de Omaha, na manhã de 6 de junho de 1944.', a: 'Robert F. Sargent, Guarda Costeira dos EUA, 1944 · domínio público, via Wikimedia Commons' }],
  cam: [-1, 50.1, 30],
  marks: [{ p: [-0.75, 49.35], n: 'Normandia', k: 'battle', at: 'b' }, { p: [-1.09, 50.8], n: 'Portsmouth', k: 'city', at: 'r' }],
  zones: [{ c: [-1.3, 50.25], r: .0001, ol: 0, n: 'Canal da Mancha' }]
 },
 {
  tt: [1940, 1943], y: '1940–1943', t: 'A Europa ocupada', nopin: 1,
  beats: [
   { t: 'Em 1940, a Alemanha nazista, governada pelo ditador Adolf Hitler, conquistou a França em seis semanas. O norte do país e toda a costa do oceano Atlântico ficaram ocupados por soldados alemães.', cam: [8, 51, 3.2], at: [2.35, 48.86], s: 'r', img: { i: 0 } },
   { t: 'Em 1941, Hitler atacou a União Soviética. Os soviéticos enfrentavam a maior parte do exército alemão e pediam aos seus aliados, o Reino Unido e os Estados Unidos, que abrissem uma segunda frente de combate, no oeste.', at: [37.6, 55.75], s: 'l', img: { off: 1 } },
   { np: 1, t: 'Para isso, era preciso atravessar o mar e desembarcar numa costa vigiada pelos alemães. Foram quase dois anos de preparação, com soldados e armas reunidos na Inglaterra.', at: [-1.5, 52], s: 'l' }
  ],
  img: [{ f: 'img/diad/hitler.jpg', fr: 'foto', tl: 'Hitler em Paris', c: 'Adolf Hitler diante da torre Eiffel, em Paris, em 23 de junho de 1940, logo depois da derrota da França.', a: 'Heinrich Hoffmann, 1940 · Bundesarchiv, CC BY-SA 3.0 DE, via Wikimedia Commons' }],
  cam: [8, 51, 3.2],
  hl: [{ id: 'DEU', k: 's' }, { id: 'FRA', k: 's' }, { id: 'GBR', k: 'r', b: 1 }],
  marks: [{ p: [13.4, 52.52], n: 'Berlim', k: 'cap', at: 'r' }, { p: [2.35, 48.86], n: 'Paris', k: 'city', at: 'r' }, { p: [37.6, 55.75], n: 'Moscou, União Soviética', k: 'cap', at: 'l', b: 1 }, { p: [-0.13, 51.5], n: 'Londres', k: 'cap', at: 'l', b: 1 }]
 },
 {
  tt: [1942, 1944], y: '1942–1944', t: 'A Muralha do Atlântico', nopin: 1,
  beats: [
   { t: 'Hitler mandou fortificar a costa ocupada, do norte da Noruega até a fronteira com a Espanha. Era a chamada Muralha do Atlântico: casamatas de concreto, canhões e ninhos de metralhadoras ao longo de milhares de quilômetros.', cam: [3, 55, 3.4], at: [-1.2, 46.2], s: 'l' },
   { t: 'No começo de 1944, o marechal Erwin Rommel, um dos generais alemães mais conhecidos, foi encarregado de reforçar as defesas no norte da França. Mandou espalhar milhões de minas e plantar nas praias obstáculos de madeira e de ferro, para furar e virar os barcos.', cam: [0, 49.8, 14], at: [-0.75, 49.35], s: 'b', img: { i: 0 } },
   { np: 1, t: 'Rommel achava que a invasão precisava ser derrotada logo na praia, antes que os aliados conseguissem trazer tanques e reforços.', at: [-0.75, 49.35], s: 'b', img: { off: 1 } }
  ],
  img: [{ f: 'img/diad/rommel.jpg', fr: 'foto', tl: 'Os obstáculos de Rommel', c: 'Erwin Rommel, com outros oficiais, inspeciona obstáculos de madeira numa praia da Muralha do Atlântico, em abril de 1944.', a: 'Jesse, 1944 · Bundesarchiv, CC BY-SA 3.0 DE, via Wikimedia Commons' }],
  cam: [3, 55, 3.4],
  lines: [{ k: 's', n: 'Muralha do Atlântico', arrow: false, at: .3, p: [[-1.8, 43.4], [-1.3, 44.6], [-1.2, 46.2], [-2.2, 47.2], [-4.5, 48.4], [-1.6, 49.6], [0.2, 49.5], [1.6, 50.4], [2.5, 51.1], [4.2, 52.0], [4.8, 53.0], [7.0, 53.6], [8.6, 55.5], [8.1, 57.1], [5.5, 58.9], [5.0, 61.0], [10.0, 64.5], [14.0, 68.0], [18.5, 70.0]] }]
 },
 {
  tt: [1943, 1944], y: '1943–1944', t: 'Onde desembarcar?', nopin: 1,
  beats: [
   { t: 'O lugar mais óbvio era Calais, onde o canal da Mancha tem só uns 33 quilômetros de largura. Por isso mesmo, era ali que os alemães mais esperavam a invasão e mais concentravam soldados.', cam: [1.3, 51, 70], at: [1.86, 50.95], s: 'r' },
   { t: 'Os aliados escolheram a Normandia: mais longe, mas com praias largas, defesas mais fracas e perto do porto de Cherbourg, de que iriam precisar para trazer suprimentos.', cam: [0, 50.3, 20], at: [-0.75, 49.35], s: 'b' },
   { np: 1, t: 'Para enganar Hitler, criaram um exército falso no sudeste da Inglaterra, bem em frente a Calais, com tanques de borracha, mensagens de rádio inventadas e espiões duplos que passavam informações falsas aos alemães. Foi a Operação Fortitude.', at: [0.9, 51.2], s: 'l', img: { i: 0 } }
  ],
  img: [{ f: 'img/diad/tanque.jpg', fr: 'foto', tl: 'Um tanque de borracha', c: 'Um tanque americano de mentira, inflável, como os usados para enganar os alemães durante a Segunda Guerra Mundial.', a: 'Exército dos EUA · domínio público, via Wikimedia Commons' }],
  cam: [0, 50.3, 20],
  lines: [{ k: 'd', n: '33 km', arrow: false, at: .5, p: [[1.31, 51.13], [1.86, 50.95]] }],
  zones: [{ c: [0.9, 51.2], r: .25, k: 'o', n: 'Exército falso', b: 2 }],
  marks: [{ p: [1.86, 50.95], n: 'Calais', k: 'city', at: 'r' }, { p: [1.31, 51.13], n: 'Dover', k: 'city', at: 't' }, { p: [-0.75, 49.35], n: 'Normandia', k: 'battle', at: 'b', b: 1 }, { p: [-1.62, 49.64], n: 'Cherbourg', k: 'city', at: 'l', b: 1 }]
 },
 {
  tt: 1944, y: '4–5 jun. 1944', t: 'Uma brecha no mau tempo',
  dec: { b: 1, t: 'Invadir com mau tempo?', quem: 'Dwight Eisenhower, noite de 4 de junho de 1944',
   c: 'A maior invasão pelo mar da história está pronta, e você já a adiou por um dia por causa de uma tempestade. O meteorologista prevê uma melhora curta na manhã do dia 6, sem garantia. Se perder essa data, as marés só voltam a servir em duas semanas.',
   o: [{ t: 'Atacar no dia 6, com a previsão incerta', r: 'Se o tempo piorasse, barcos virariam e os aviões não teriam como ajudar: milhares morreriam na água.' },
    { t: 'Adiar para o período seguinte, por volta de 19 de junho', r: 'Mais de 150 mil soldados já sabiam para onde iam. Em duas semanas, o segredo podia vazar.' }],
   a: 0, w: 'Eisenhower arriscou o dia 6. Foi por pouco: por volta de 19 de junho, justamente a outra data possível, uma das piores tempestades em décadas atingiu o canal da Mancha.', f: 'Royal Meteorological Society e National WWII Museum, sobre a previsão de James Stagg' }, nopin: 1,
  beats: [
   { t: 'O comandante das forças aliadas era o general americano Dwight Eisenhower. Nos portos do sul da Inglaterra, quase 7 mil navios e barcos e mais de 150 mil soldados estavam prontos, com milhares de aviões.', cam: [-1.2, 50.6, 60], at: [-1.09, 50.8], s: 'r' },
   { t: 'A invasão estava marcada para 5 de junho, mas uma tempestade obrigou a adiar. O meteorologista britânico James Stagg previu uma pequena melhora para o dia 6. Eisenhower decidiu arriscar: o próximo período de marés certas só viria semanas depois.', at: [-1.11, 50.875], s: 'r' },
   { np: 1, t: 'Na noite de 5 de junho, ele visitou paraquedistas americanos que iam saltar naquela madrugada. E escreveu um bilhete, para o caso de a invasão fracassar, assumindo sozinho toda a culpa.', at: [-1.11, 50.875], s: 'r', img: { i: 0 } }
  ],
  img: [{ f: 'img/diad/eisenhower.jpg', fr: 'foto', tl: 'Eisenhower e os paraquedistas', c: 'O general Eisenhower conversa com paraquedistas da 101.ª Divisão Aerotransportada dos EUA, na Inglaterra, em 5 de junho de 1944, horas antes do salto.', a: 'Exército dos EUA, 1944 · domínio público, via Wikimedia Commons' }],
  cam: [-1.2, 50.6, 60],
  zones: [{ c: [-1.4, 50.85], r: .3, k: 'r', n: '' }, { c: [-1.4, 50.45], r: .0001, ol: 0, n: 'Portos do sul da Inglaterra' }],
  marks: [{ p: [-1.09, 50.8], n: 'Portsmouth', k: 'city', at: 'r' }, { p: [-1.11, 50.875], n: 'Quartel-general de Eisenhower', k: 'star', at: 'l', b: 1 }]
 },
 {
  tt: 1944, y: 'noite de 5 para 6 jun.', t: 'Os primeiros a chegar', nopin: 1,
  beats: [
   { t: 'Pouco depois da meia-noite, planadores britânicos, aviões sem motor rebocados até ali, pousaram no escuro ao lado de uma ponte sobre o canal de Caen. Em minutos, os soldados tomaram a ponte, que depois ganhou o nome de Pegasus.', cam: [-0.8, 49.75, 32], at: [-0.274, 49.242], s: 'r', img: { i: 0 } },
   { t: 'Ao mesmo tempo, mais de 20 mil paraquedistas e soldados de planadores, americanos no oeste e britânicos no leste, desceram atrás das praias para tomar pontes e cruzamentos. Muitos caíram longe do lugar certo, espalhados pelos campos.', at: [-1.316, 49.408], s: 'l', img: { off: 1 } },
   { np: 1, t: 'Os paraquedistas americanos tomaram a vila de Sainte-Mère-Église, uma das primeiras da França a ser libertada.', at: [-1.316, 49.408], s: 'l' }
  ],
  img: [{ f: 'img/diad/pegasus.jpg', fr: 'foto', tl: 'A ponte Pegasus', c: 'A ponte de Bénouville, sobre o canal de Caen, em 9 de junho de 1944. Ela foi rebatizada de ponte Pegasus, por causa do símbolo dos paraquedistas britânicos.', a: 'Sgt. Christie, Unidade de Filme e Fotografia do Exército Britânico, 1944 · domínio público, via Wikimedia Commons' }],
  cam: [-0.8, 49.75, 32],
  lines: [{ k: 'r', n: 'Paraquedistas americanos', v: 'aviao', at: .5, p: [[-1.9, 50.6], [-1.7, 50.0], [-1.316, 49.408]] }, { k: 'r', n: 'Britânicos', v: 'aviao', at: .5, p: [[-0.6, 50.7], [-0.4, 50.0], [-0.274, 49.242]] }],
  marks: [{ p: [-0.274, 49.242], n: 'Ponte Pegasus', k: 'star', at: 'r' }, { p: [-1.316, 49.408], n: 'Sainte-Mère-Église', k: 'town', at: 'l', b: 1 }]
 },
 {
  tt: 1944, y: '6 jun. 1944, manhã', t: 'As cinco praias', nopin: 1,
  beats: [
   { t: 'Ao amanhecer, depois de bombardeios de aviões e navios, as tropas chegaram às praias. Cada uma tinha um nome em código: Utah e Omaha para os americanos, Gold e Sword para os britânicos e Juno para os canadenses.', cam: [-0.75, 49.45, 140], at: [-0.75, 49.35], s: 'b' },
   { t: 'Os soldados iam em barcos de desembarque, com a frente que se abria como uma rampa. A travessia durou horas num mar agitado, e muitos chegaram enjoados e encharcados.', at: [-0.43, 49.33], s: 't', img: { i: 0 } },
   { np: 1, t: 'Em Utah, a correnteza levou os barcos para um trecho menos defendido, e houve poucas perdas. Em Gold, Juno e Sword, os combates foram duros, mas as tropas avançaram vários quilômetros terra adentro.', at: [-0.29, 49.29], s: 't', img: { i: 1 } }
  ],
  img: [{ f: 'img/diad/juno.jpg', fr: 'foto', tl: 'A caminho de Juno', c: 'Soldados canadenses num barco de desembarque a caminho da praia de Juno, em 6 de junho de 1944.', a: 'Autor desconhecido, 1944 · domínio público, via Wikimedia Commons' }, { f: 'img/diad/sword.jpg', fr: 'foto', tl: 'Saindo de Sword', c: 'Soldados britânicos da Marinha Real avançam para o interior a partir da praia de Sword, em 6 de junho de 1944.', a: 'Capt. J. L. Evans, Unidade de Filme e Fotografia do Exército Britânico, 1944 · domínio público, via Wikimedia Commons' }],
  cam: [-0.75, 49.45, 140],
  lines: [{ k: 'r', v: 'nau', p: [[-1.05, 49.62], [-1.18, 49.43]] }, { k: 'r', v: 'nau', p: [[-0.86, 49.62], [-0.86, 49.38]] }, { k: 'r', v: 'nau', p: [[-0.57, 49.62], [-0.57, 49.35]] }, { k: 'r', v: 'nau', p: [[-0.43, 49.62], [-0.43, 49.34]] }, { k: 'r', v: 'nau', p: [[-0.27, 49.62], [-0.29, 49.3]] }],
  marks: [{ p: [-1.18, 49.42], n: 'Utah', k: 'battle', at: 'l' }, { p: [-0.86, 49.37], n: 'Omaha', k: 'battle', at: 'b' }, { p: [-0.57, 49.34], n: 'Gold', k: 'battle', at: 'b' }, { p: [-0.43, 49.33], n: 'Juno', k: 'battle', at: 'b' }, { p: [-0.29, 49.29], n: 'Sword', k: 'battle', at: 'b' }, { p: [-0.37, 49.18], n: 'Caen', k: 'city', at: 'b' }]
 },
 {
  tt: 1944, y: '6 jun. 1944', t: 'Omaha', nopin: 1,
  beats: [
   { t: 'Em Omaha, quase tudo deu errado. Por causa das nuvens, as bombas dos aviões caíram longe das defesas, e muitos tanques que flutuavam afundaram antes de chegar. Do alto das encostas, os alemães atiravam na praia aberta.', cam: [-0.9, 49.37, 500], at: [-0.86, 49.37], s: 'b', img: { i: 0 } },
   { t: 'Durante horas, os soldados ficaram presos na areia, atrás dos obstáculos. Aos poucos, pequenos grupos subiram as encostas e, no fim do dia, os americanos tinham um pedaço de terra firme.', at: [-0.86, 49.37], s: 'b', img: { off: 1 } },
   { np: 1, t: 'Só em Omaha, os americanos tiveram uns 2.400 mortos, feridos e desaparecidos. Somando tudo, os aliados tiveram mais de 10 mil baixas no Dia D, cerca de 4.400 delas mortos. Do lado alemão, os números são incertos: alguns milhares.', at: [-0.86, 49.37], s: 'b', img: { i: 1 } }
  ],
  img: [{ f: 'img/diad/barco.jpg', fr: 'foto', tl: 'Um barco em chamas', c: 'Um barco de desembarque solta fumaça diante da praia de Omaha, em 6 de junho de 1944.', a: 'Robert F. Sargent, Guarda Costeira dos EUA, 1944 · domínio público, via Wikimedia Commons' }, { f: 'img/diad/feridos.jpg', fr: 'foto', tl: 'Feridos em Omaha', c: 'Soldados americanos feridos esperam ao pé das falésias de Omaha, em 6 de junho de 1944.', a: 'Taylor, Exército dos EUA, 1944 · domínio público, via Wikimedia Commons' }],
  cam: [-0.9, 49.37, 500],
  zones: [{ c: [-0.86, 49.355], r: .0001, ol: 0, n: 'encostas defendidas' }],
  marks: [{ p: [-0.86, 49.37], n: 'Omaha', k: 'battle', at: 'r' }, { p: [-0.989, 49.396], n: 'Pointe du Hoc', k: 'city', at: 'l' }]
 },
 {
  tt: 1944, y: 'jun.–ago. 1944', t: 'Os moradores da Normandia', nopin: 1,
  beats: [
   { t: 'Os moradores da Normandia não escolheram estar no meio da batalha. Para impedir que os alemães trouxessem reforços, os aliados bombardearam estradas, pontes e cidades, como Caen, Saint-Lô e Lisieux.', cam: [-0.5, 49.15, 55], at: [-0.37, 49.18], s: 'r' },
   { t: 'Estima-se que uns 3 mil civis franceses morreram só no Dia D e perto de 20 mil em toda a batalha da Normandia, que durou até o fim de agosto. Caen, que os aliados queriam tomar no primeiro dia, só foi conquistada em julho, quase toda destruída.', at: [-0.37, 49.18], s: 'r', img: { i: 0 } },
   { np: 1, t: 'Milhares de famílias perderam a casa e viraram refugiadas dentro do próprio país, abrigadas em igrejas, porões e acampamentos.', at: [-0.6, 49.28], s: 'l', img: { i: 1 } }
  ],
  img: [{ f: 'img/diad/caen.jpg', fr: 'foto', tl: 'Caen em ruínas', c: 'Dois moradores olham uma escavadeira canadense limpando os escombros de casas destruídas na rua de Bayeux, em Caen, em 10 de julho de 1944. Ao fundo, as torres da abadia, que ficaram de pé.', a: 'Arquivos Nacionais do Canadá, 1944 · domínio público, via Wikimedia Commons' }, { f: 'img/diad/refugiados.jpg', fr: 'foto', tl: 'Refugiados', c: 'Um oficial canadense com uma menina francesa, entre famílias refugiadas abrigadas no setor canadense da Normandia, em 10 de junho de 1944.', a: 'Capt. Knight, Unidade de Filme e Fotografia do Exército Britânico, 1944 · domínio público, via Wikimedia Commons' }],
  cam: [-0.5, 49.15, 55],
  zones: [{ c: [-0.37, 49.18], r: .03, town: 2, n: '' }],
  marks: [{ p: [-0.37, 49.18], n: 'Caen', k: 'city', at: 'r' }, { p: [-1.09, 49.12], n: 'Saint-Lô', k: 'city', at: 'l' }, { p: [0.23, 49.15], n: 'Lisieux', k: 'city', at: 'r' }]
 },
 {
  kind: 'epi', y: '1944–1945', t: 'Da Normandia a Berlim', nopin: 1,
  beats: [
   { t: 'Para trazer comida, combustível e munição, os aliados rebocaram pela Mancha portos inteiros, feitos de grandes blocos de concreto: os portos Mulberry. O de Arromanches funcionou durante meses.', cam: [-0.75, 49.45, 140], at: [-0.62, 49.34], s: 'b', img: { i: 0 } },
   { t: 'Em agosto, os aliados romperam as linhas alemãs na Normandia. Paris foi libertada em 25 de agosto de 1944. Em 8 de maio de 1945, cercada pelos aliados no oeste e pelos soviéticos no leste, a Alemanha se rendeu.', cam: [6, 50.5, 4], at: [2.35, 48.86], s: 'b', img: { off: 1 } },
   { ask: 1 },
   { np: 1, t: 'Os aliados conseguiram desembarcar porque reuniram uma força enorme durante anos, enganaram os alemães sobre o lugar e arriscaram uma brecha no mau tempo, que pegou o inimigo de surpresa.', cam: [-0.75, 49.45, 140], at: [-0.75, 49.35], s: 'b' },
   { t: 'E escolheram a Normandia porque Calais, o ponto mais perto, era justamente o mais defendido. O preço foi alto: acima da praia de Omaha, um cemitério guarda mais de 9 mil soldados americanos.', at: [-0.855, 49.359], s: 'b', img: { i: 1 } }
  ],
  img: [{ f: 'img/diad/mulberry.jpg', fr: 'foto', tl: 'O porto artificial', c: 'O porto Mulberry de Arromanches visto do alto, em setembro de 1944, com os blocos de concreto, os cais flutuantes e os navios.', a: 'Sgt. Harrison, Unidade de Filme e Fotografia do Exército Britânico, 1944 · domínio público, via Wikimedia Commons' }, { f: 'img/diad/cemiterio.jpg', fr: 'foto', tl: 'O cemitério de Colleville', c: 'O cemitério americano da Normandia, em Colleville-sur-Mer, acima da praia de Omaha, em 2013.', a: 'Myrabella, 2013 · CC BY-SA 3.0, via Wikimedia Commons' }],
  quiz: [
   { q: 'Por que os aliados não desembarcaram em Calais, o ponto mais perto da Inglaterra?', o: ['Porque era onde os alemães mais esperavam a invasão e mais se defendiam', 'Porque o mar ali era fundo demais', 'Porque Calais ficava num país neutro'], a: 0, e: 'Justamente por ser o caminho mais curto, Calais era o lugar mais vigiado. A Normandia era mais longe, mas menos defendida.' },
   { q: 'Para que servia o exército falso, com tanques de borracha, montado em frente a Calais?', o: ['Para treinar soldados novos', 'Para fazer os alemães acreditarem que o ataque principal seria em Calais', 'Para proteger Londres de bombardeios'], a: 1, e: 'A Operação Fortitude fez os alemães manterem tropas esperando em Calais mesmo depois do desembarque na Normandia.' },
   { q: 'Por que Eisenhower arriscou desembarcar no dia 6, mesmo com mau tempo?', o: ['Porque os alemães já sabiam o lugar', 'Porque a Alemanha estava prestes a se render', 'Porque havia uma pequena melhora prevista, e a próxima época de marés certas só viria semanas depois'], a: 2, e: 'A previsão de James Stagg mostrou uma brecha. Esperar significava semanas de atraso e o risco de o segredo vazar.' }
  ],
  cam: [-0.75, 49.45, 140],
  lines: [{ k: 'r', n: 'Avanço aliado', v: 'tropa', at: .5, b: 1, out: 3, p: [[-0.6, 49.2], [0.5, 49.0], [1.6, 48.9], [2.35, 48.86], [4.5, 49.6], [7.0, 50.5], [10.5, 51.8], [12.5, 52.4]] }],
  marks: [{ p: [-0.62, 49.34], n: 'Arromanches', k: 'city', at: 't', out: 1 }, { p: [2.35, 48.86], n: 'Paris', k: 'cap', at: 'b', b: 1, out: 3 }, { p: [13.4, 52.52], n: 'Berlim', k: 'cap', at: 'r', b: 1, out: 3 }, { p: [-0.855, 49.359], n: 'Cemitério americano', k: 'church', at: 'b', b: 3 }]
 }
 ]
},
/* Haiti: números da população de 1789, do tráfico e das mortes são estimativas dos historiadores (Geggus, Dubois). A cerimônia de Bois Caïman é contada por fontes tardias: detalhes incertos. */
{
 id: 'haiti', cover: 'img/capas/haiti.jpg', thumb: 'img/capas/haiti-p.jpg', group: 'Impérios, guerras e revoluções', y0: 1791,
 som: ['misterio', 'calmo', 'triste', 'tenso', 'epico', 'calmo', 'guerra', 'triste', 'epico', 'calmo'],
 title: 'Haiti: a revolta que venceu',
 period: '1791–1804',
 place: 'Saint-Domingue (Haiti)',
 lead: 'Na colônia mais rica do mundo, pessoas escravizadas se rebelaram, venceram os exércitos da França e fundaram o primeiro país livre da escravidão nas Américas.',
 ask: 'Como pessoas escravizadas conseguiram derrotar a França e fundar o Haiti, e por que isso assustou os donos de escravos de toda a América?',
 pin: { p: [-72.2, 19.76], n: 'Cap-Français' },
 legend: { s: 'Colônia francesa / França', r: 'Revoltosos e o Haiti livre' },
 sources: 'Laurent Dubois, _Avengers of the New World: the story of the Haitian Revolution_ (2004); C. L. R. James, _Os jacobinos negros_ (1938); David Geggus, _Haitian Revolutionary Studies_ (2002); Sudhir Hazareesingh, _Black Spartacus: the epic life of Toussaint Louverture_ (2020); Banco de dados do tráfico transatlântico de escravos (slavevoyages.org).',
 steps: [
 {
  kind: 'intro', y: '1791–1804', t: 'A colônia que virou país', nopin: 1,
  beats: [
   { t: 'No mar do Caribe, a ilha de Hispaniola é dividida hoje entre dois países: a República Dominicana, a leste, e o Haiti, a oeste. No século 18, o lado oeste era uma colônia da França chamada Saint-Domingue.', cam: [-71, 19, 20], at: [-72.6, 19], s: 'r', img: { i: 0 } },
   { t: 'Ali, entre 1791 e 1804, aconteceu algo que nunca tinha acontecido: pessoas escravizadas se revoltaram, venceram os exércitos de grandes potências e criaram o seu próprio país.', at: [-72.6, 19], s: 'r', img: { off: 1 } },
   { ask: 1 }
  ],
  img: [{ f: 'img/haiti/mapa.jpg', fr: 'mapa', tl: 'A ilha de Saint-Domingue', c: 'Mapa da ilha de Hispaniola, que os franceses chamavam de Saint-Domingue, feito pelo cartógrafo francês Jacques-Nicolas Bellin em 1758.', a: 'Jacques-Nicolas Bellin, 1758 · domínio público, via Wikimedia Commons (Biblioteca do Congresso dos EUA)' }],
  cam: [-71, 19, 20],
  hl: [{ id: 'HTI', k: 's' }],
  marks: [{ p: [-72.2, 19.76], n: 'Cap-Français', k: 'city', at: 'r' }, { p: [-72.34, 18.54], n: 'Port-au-Prince', k: 'city', at: 'r' }, { p: [-69.9, 18.48], n: 'Santo Domingo (Espanha)', k: 'city', at: 'r' }]
 },
 {
  tt: [1697, 1789], y: '1697–1789', t: 'A colônia mais rica do mundo', nopin: 1,
  beats: [
   { t: 'A França ficou com o oeste da ilha em 1697. Em menos de cem anos, Saint-Domingue virou a colônia mais lucrativa do mundo: dava perto de 40% do açúcar e mais da metade do café consumidos na Europa.', cam: [-72.6, 19, 26], at: [-72.3, 19.4], s: 'r' },
   { t: 'Toda essa riqueza vinha do trabalho de pessoas escravizadas nos engenhos de açúcar e nas fazendas de café. Em 1789, eram cerca de 500 mil escravizados, para uns 30 mil brancos e uns 28 mil negros e mulatos livres.', at: [-72.27, 19.68], s: 'r', img: { i: 0 } },
   { np: 1, t: 'Os brancos ricos tinham terras e escravos; os brancos pobres, pouco. Os negros e mulatos livres, mesmo os ricos, não tinham os mesmos direitos dos brancos. E os escravizados não tinham direito nenhum.', at: [-72.2, 19.76], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/haiti/engenho.jpg', fr: 'doc', tl: 'Um engenho no Caribe', c: 'Pessoas escravizadas trabalham num engenho de açúcar movido a vento na ilha britânica de Antígua, no Caribe, em 1823. Os engenhos de Saint-Domingue funcionavam de modo parecido.', a: 'William Clark, 1823 · domínio público (CC0), via Wikimedia Commons (Biblioteca Britânica)' }],
  cam: [-72.6, 19, 26],
  hl: [{ id: 'HTI', k: 's' }],
  zones: [{ c: [-72.27, 19.62], r: .12, k: 's', n: '' }, { c: [-72.3, 19.35], r: .0001, ol: 0, n: 'Planície do Norte: engenhos' }],
  marks: [{ p: [-72.2, 19.76], n: 'Cap-Français', k: 'city', at: 'r' }]
 },
 {
  tt: [1700, 1790], y: 'século 18', t: 'Uma colônia que devorava gente', nopin: 1,
  beats: [
   { t: 'O trabalho nos canaviais era tão duro, e a comida tão pouca, que muitos escravizados morriam poucos anos depois de chegar. Nasciam menos crianças do que morriam adultos.', cam: [-30, 8, 1.6], at: [-72.3, 19.2], s: 'l' },
   { t: 'Para repor os mortos, navios traziam cada vez mais gente da África. No fim da década de 1780, chegavam dezenas de milhares de africanos por ano. Por isso, em 1791, a maioria dos escravizados da colônia tinha nascido na África.', at: [5, 2], s: 'r', img: { i: 0 } },
   { np: 1, t: 'Muitos fugiam para as montanhas, onde formavam grupos livres, os marrons. E falavam uma língua nova, nascida da mistura do francês com línguas africanas: o crioulo haitiano, hoje a língua do país.', cam: [-72.6, 19, 26], at: [-72.6, 19.2], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/haiti/navio.jpg', fr: 'doc', tl: 'Um navio negreiro', c: 'Desenho do navio negreiro britânico Brookes, publicado em 1787 por quem lutava contra a escravidão, para mostrar como os africanos eram amontoados na travessia.', a: 'James Phillips, Londres, 1787 · domínio público, via Wikimedia Commons (Biblioteca Britânica)' }],
  cam: [-30, 8, 1.6],
  lines: [{ k: 's', n: 'Tráfico de escravizados', v: 'nau', at: .5, b: 1, out: 2, p: [[2.1, 6.3], [-10, 5], [-30, 8], [-50, 13], [-65, 17], [-72.2, 19.76]] }, { k: 's', v: 'nau', b: 1, out: 2, p: [[12.3, -6], [0, -4], [-25, 2], [-50, 12], [-72.2, 19.6]] }],
  zones: [{ c: [-72.4, 18.85], r: .0001, ol: 0, n: 'montanhas: refúgio dos marrons', b: 2 }],
  marks: [{ p: [2.1, 6.3], n: 'Golfo do Benim', k: 'city', at: 'r', b: 1, out: 2 }, { p: [12.3, -6], n: 'Costa do Congo', k: 'city', at: 'r', b: 1, out: 2 }]
 },
 {
  tt: [1789, 1791], y: '1789–1791', t: 'A noite de agosto', nopin: 1,
  beats: [
   { t: 'Em 1789, começou a Revolução Francesa, que proclamou que os homens nascem livres e iguais em direitos. Em Saint-Domingue, os negros e mulatos livres exigiram os mesmos direitos dos brancos e foram reprimidos.', cam: [-72.6, 19, 26], at: [-72.2, 19.76], s: 'r' },
   { t: 'Na noite de 22 de agosto de 1791, milhares de escravizados da Planície do Norte se levantaram ao mesmo tempo. Dias antes, segundo relatos tardios, houve uma reunião religiosa secreta num lugar chamado Bois Caïman. Os detalhes são incertos.', cam: [-72.3, 19.6, 90], at: [-72.27, 19.68], s: 'r', img: { i: 0 } },
   { np: 1, t: 'Os revoltosos incendiaram centenas de engenhos e mataram senhores e capatazes. Os brancos responderam com massacres. Em poucas semanas, a planície mais rica do mundo estava em chamas.', at: [-72.27, 19.68], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/haiti/revolta.jpg', fr: 'doc', tl: 'A planície em chamas', c: 'O incêndio da Planície do Norte, numa gravura francesa de 1833. O título original fala só no massacre de brancos pelos negros: mostra o ponto de vista dos colonos.', a: 'Aaron Martinet e Alphonse-Charles Masson, 1833 · domínio público, via Wikimedia Commons' }],
  cam: [-72.6, 19, 26],
  zones: [{ c: [-72.27, 19.65], r: .1, town: 2, n: '', b: 1 }, { c: [-72.5, 19.55], r: .0001, ol: 0, n: 'Planície do Norte', b: 1 }],
  marks: [{ p: [-72.2, 19.76], n: 'Cap-Français', k: 'city', at: 'r' }, { p: [-72.25, 19.7], n: 'Bois Caïman (local incerto)', k: 'star', at: 'l', b: 1 }]
 },
 {
  tt: [1791, 1798], y: '1791–1798', t: 'Toussaint Louverture', nopin: 1,
  beats: [
   { t: 'Entre os líderes da revolta apareceu Toussaint Louverture, um homem que tinha nascido escravizado, conseguira a liberdade e trabalhava como cocheiro. Sabia ler e escrever, coisa rara entre os escravizados, e mostrou ser um grande comandante.', cam: [-72.6, 19, 26], at: [-72.3, 19.5], s: 'r', img: { i: 0 } },
   { t: 'A França, em guerra com a Espanha e com a Grã-Bretanha, precisava dos ex-escravizados para defender a colônia. Em 1793, os enviados franceses aboliram a escravidão em Saint-Domingue, e em 1794 a França a aboliu em todas as suas colônias.', cam: [-30, 30, 1.6], at: [2.35, 48.86], s: 'l', img: { off: 1 } },
   { np: 1, t: 'Toussaint, que tinha lutado do lado espanhol, passou para o lado francês. Nos anos seguintes, derrotou os espanhóis e expulsou os britânicos, que tinham invadido a ilha e perderam milhares de soldados para a febre amarela.', cam: [-72.6, 19, 26], at: [-72.34, 18.54], s: 'r' }
  ],
  img: [{ f: 'img/haiti/toussaint.jpg', fr: 'doc', tl: 'Toussaint Louverture', c: 'Toussaint Louverture numa gravura alemã de 1806, feita para uma história do Haiti. Não se conhece nenhum retrato dele feito ao vivo.', a: 'Gravura de 1806 · digitalização de Regge & Meineck, CC BY-SA 4.0, via Wikimedia Commons' }],
  cam: [-72.6, 19, 26],
  hl: [{ id: 'HTI', k: 'r' }, { id: 'FRA', k: 's', b: 1, out: 2 }],
  marks: [{ p: [-72.2, 19.76], n: 'Cap-Français', k: 'city', at: 'r' }, { p: [2.35, 48.86], n: 'Paris', k: 'cap', at: 'r', b: 1, out: 2 }, { p: [-72.34, 18.54], n: 'Port-au-Prince', k: 'city', at: 'r', b: 2 }, { p: [-77.3, 18.1], n: 'Jamaica (britânica)', k: 'city', at: 'b', b: 2 }]
 },
 {
  tt: [1798, 1801], y: '1798–1801', t: 'O governador', nopin: 1,
  beats: [
   { t: 'Em 1801, Toussaint governava a colônia quase como um país independente. Ocupou também o lado espanhol da ilha e fez uma constituição que proibia a escravidão para sempre e o nomeava governador pelo resto da vida.', cam: [-71, 19, 20], at: [-69.9, 18.48], s: 'l', img: { i: 0 } },
   { t: 'Para salvar a economia, ele obrigou os ex-escravizados a continuar trabalhando nas fazendas, agora em troca de parte da colheita. Eram livres, mas não podiam sair de onde estavam. Muitos se revoltaram contra isso.', at: [-72.3, 19.4], s: 'r', img: { off: 1 } },
   { np: 1, t: 'Do outro lado do oceano, porém, o novo governante da França, Napoleão Bonaparte, não aceitava perder o controle da colônia mais rica do mundo.', cam: [-30, 30, 1.6], at: [2.35, 48.86], s: 'l' }
  ],
  img: [{ f: 'img/haiti/toussaint2.jpg', fr: 'doc', tl: 'O general Toussaint', c: 'Retrato de Toussaint Louverture com uniforme de general, gravura feita entre 1802 e 1810.', a: 'Anônimo, c. 1802–1810 · domínio público (CC0), via Wikimedia Commons (Rijksmuseum)' }],
  cam: [-71, 19, 20],
  hl: [{ id: 'HTI', k: 'r' }, { id: 'DOM', k: 'r' }],
  marks: [{ p: [-69.9, 18.48], n: 'Santo Domingo', k: 'city', at: 'r' }, { p: [2.35, 48.86], n: 'Paris: Napoleão', k: 'cap', at: 'r', b: 2 }]
 },
 {
  tt: 1802, y: '1802–1803', t: 'A expedição de Napoleão', nopin: 1,
  beats: [
   { t: 'No começo de 1802, uma grande frota francesa chegou com mais de 20 mil soldados, comandados pelo general Charles Leclerc, cunhado de Napoleão. Os revoltosos queimaram Cap-Français antes de recuar para as montanhas.', cam: [-50, 30, 1.8], at: [-72.2, 19.76], s: 'r' },
   { t: 'Houve batalhas duríssimas, como a do forte de Crête-à-Pierrot, onde poucos defensores resistiram durante semanas a milhares de franceses. Em maio, Toussaint aceitou um acordo de paz.', cam: [-72.6, 19, 26], at: [-72.48, 19.13], s: 'r', img: { i: 0 } },
   { np: 1, t: 'Em junho, ele foi chamado para uma reunião, preso à traição e mandado para a França. Morreu em abril de 1803 numa cela gelada do forte de Joux, nas montanhas perto da Suíça.', cam: [-30, 30, 1.6], at: [6.39, 46.87], s: 'l', img: { i: 1 } }
  ],
  img: [{ f: 'img/haiti/crete.jpg', fr: 'doc', tl: 'Crête-à-Pierrot', c: 'Combate no forte de Crête-à-Pierrot, em março de 1802, numa gravura francesa de 1839.', a: 'Auguste Raffet e Ernest Hébert, 1839 · domínio público, via Wikimedia Commons' }, { f: 'img/haiti/joux.jpg', fr: 'foto', tl: 'A cela de Toussaint', c: 'Busto de Toussaint Louverture na cela onde ele morreu, no forte de Joux, na França, em 2011.', a: 'Christophe Finot, 2011 · CC BY-SA 3.0, via Wikimedia Commons' }],
  cam: [-50, 30, 1.8],
  lines: [{ k: 's', n: 'Frota de Leclerc', v: 'nau', at: .4, out: 1, p: [[-4.5, 48.4], [-20, 40], [-45, 28], [-65, 21], [-72.2, 19.76]] }, { k: 'd', n: 'Toussaint, preso', v: 'nau', at: .5, b: 2, p: [[-72.6, 19.4], [-60, 30], [-30, 42], [-4.5, 48.4], [6.39, 46.87]] }],
  marks: [{ p: [-72.2, 19.76], n: 'Cap-Français', k: 'city', at: 'r', out: 1 }, { p: [-72.48, 19.13], n: 'Crête-à-Pierrot', k: 'battle', at: 'r', b: 1, out: 2 }, { p: [6.39, 46.87], n: 'Forte de Joux', k: 'church', at: 'r', b: 2 }]
 },
 {
  tt: [1802, 1803], y: '1802–1803', t: 'A guerra sem piedade', nopin: 1,
  beats: [
   { t: 'Em 1802, chegou a notícia de que Napoleão tinha restabelecido a escravidão na Guadalupe, outra colônia francesa no Caribe. Em Saint-Domingue, todos entenderam que o mesmo os esperava, e a guerra recomeçou.', cam: [-66, 18, 9], at: [-61.55, 16.25], s: 'l' },
   { t: 'Os soldados franceses, recém-chegados da Europa, morriam aos milhares de febre amarela, uma doença transmitida por mosquitos. O próprio Leclerc morreu dela em novembro de 1802.', cam: [-72.6, 19, 26], at: [-72.2, 19.76], s: 'r', img: { off: 1 } },
   { np: 1, t: 'O general que o substituiu, Rochambeau, travou uma guerra de terror: afogamentos em massa, execuções e cães de caça trazidos de Cuba para atacar prisioneiros. Os dois lados cometeram atrocidades, e quem mais sofreu foi a gente comum da colônia.', cam: [-75.5, 20, 12], at: [-72.2, 19.76], s: 'r', img: { i: 0 } }
  ],
  img: [{ f: 'img/haiti/caes.jpg', fr: 'doc', tl: 'Cães de guerra', c: 'Gravura de um livro britânico de 1805 sobre a guerra, mostrando o treino dos cães de caça usados pelas tropas francesas contra os revoltosos.', a: 'Marcus Rainsford, 1805 · domínio público, via Wikimedia Commons' }],
  cam: [-66, 18, 9],
  marks: [{ p: [-61.55, 16.25], n: 'Guadalupe', k: 'city', at: 'r', out: 1 }, { p: [-72.2, 19.76], n: 'Cap-Français', k: 'city', at: 'r', b: 1 }, { p: [-79.5, 21.8], n: 'Cuba (espanhola)', k: 'city', at: 'l', b: 2 }]
 },
 {
  tt: [1803, 1804], y: '1803–1804', t: 'Vertières e a independência', nopin: 1,
  beats: [
   { t: 'O novo líder dos revoltosos era Jean-Jacques Dessalines, que também tinha nascido escravizado. Em 18 de novembro de 1803, o seu exército venceu a batalha de Vertières, na entrada de Cap-Français, e os franceses se renderam e foram embora.', cam: [-72.4, 19.5, 60], at: [-72.21, 19.73], s: 'r', img: { off: 1 } },
   { t: 'Em 1.º de janeiro de 1804, na cidade de Gonaïves, Dessalines proclamou a independência. O país recebeu o nome de Haiti, como os povos indígenas taínos chamavam a ilha antes da chegada dos europeus.', cam: [-72.6, 19, 26], at: [-72.69, 19.45], s: 'r', img: { i: 0 } },
   { np: 1, t: 'Nos meses seguintes, Dessalines mandou matar a maioria dos franceses que tinham ficado no país, alguns milhares de pessoas, entre elas mulheres e crianças. Foi uma vingança terrível, e os inimigos do Haiti a usaram durante muito tempo contra ele.', at: [-72.34, 18.54], s: 'r' }
  ],
  img: [{ f: 'img/haiti/ato.jpg', fr: 'doc', tl: '“Liberdade ou morte”', c: 'Primeira página do Ato de Independência do Haiti, impresso em 1804. No alto, o lema “Liberdade ou morte” e “Exército indígena”, como se chamava o exército de Dessalines.', a: 'Impresso em Port-au-Prince, 1804 · domínio público, via Wikimedia Commons' }],
  cam: [-72.4, 19.5, 60],
  hl: [{ id: 'HTI', k: 'r' }],
  marks: [{ p: [-72.21, 19.73], n: 'Vertières', k: 'battle', at: 'r' }, { p: [-72.69, 19.45], n: 'Gonaïves', k: 'star', at: 'l', b: 1 }, { p: [-72.34, 18.54], n: 'Port-au-Prince', k: 'city', at: 'r', b: 2 }]
 },
 {
  kind: 'epi', y: '1804 em diante', t: 'O preço da liberdade', nopin: 1,
  beats: [
   { t: 'O Haiti nasceu cercado. Os Estados Unidos, a Grã-Bretanha e a Espanha, que tinham escravos nas suas terras, se recusaram a reconhecer o novo país. Com medo de uma volta dos franceses, os haitianos ergueram fortalezas nas montanhas, como a Cidadela.', cam: [-72.6, 19, 26], at: [-72.244, 19.573], s: 'r', img: { i: 0 } },
   { t: 'Em 1825, navios de guerra franceses exigiram uma indenização enorme, de 150 milhões de francos, para pagar os antigos donos de terras e de escravos. O Haiti aceitou e passou mais de um século pagando essa dívida e os empréstimos feitos para pagá-la.', cam: [-40, 30, 1.6], at: [2.35, 48.86], s: 'l', img: { off: 1 } },
   { t: 'Em toda a América, inclusive no Brasil, os donos de escravos passaram a temer “um novo Haiti”. O medo levou a leis mais duras, mas também mostrou que a escravidão podia ser vencida.', cam: [-55, 2, 1.2], at: [-43.2, -22.9], s: 'r' },
   { ask: 1 },
   { np: 1, t: 'Os escravizados venceram porque eram muitos, estavam organizados por líderes como Toussaint e Dessalines, conheciam as montanhas e lutavam pela própria liberdade. A febre amarela matou boa parte dos soldados franceses.', cam: [-72.6, 19, 26], at: [-72.6, 19.2], s: 'r' },
   { t: 'E o Haiti assustou os donos de escravos porque provou que a escravidão podia acabar pela força dos próprios escravizados, e não só por uma lei dos governos.', at: [-72.6, 19.2], s: 'r' }
  ],
  img: [{ f: 'img/haiti/cidadela.jpg', fr: 'foto', tl: 'A Cidadela', c: 'A Cidadela Laferrière, no alto de uma montanha do norte do Haiti, construída entre 1805 e 1820 para defender o país de uma nova invasão. Foto de 2010.', a: 'Gibran Torres, Exército dos EUA, 2010 · domínio público, via Wikimedia Commons' }],
  quiz: [
   { q: 'Por que havia tantos africanos recém-chegados em Saint-Domingue em 1791?', o: ['Porque os escravizados morriam tanto que os senhores traziam mais gente da África o tempo todo', 'Porque os africanos vinham por vontade própria trabalhar nos engenhos', 'Porque a França tinha proibido o tráfico'], a: 0, e: 'O trabalho brutal matava muitos em poucos anos, e as mortes eram repostas com novos africanos trazidos pelo tráfico.' },
   { q: 'Por que a guerra recomeçou em 1802, depois que Toussaint aceitou a paz?', o: ['Porque Toussaint fugiu da prisão', 'Porque Napoleão restabeleceu a escravidão na Guadalupe, e os ex-escravizados entenderam que seriam os próximos', 'Porque a Espanha invadiu a ilha'], a: 1, e: 'A notícia da volta da escravidão numa colônia vizinha mostrou o que a França planejava, e os ex-escravizados voltaram a lutar.' },
   { q: 'O que ajudou os revoltosos a vencer o exército de Napoleão?', o: ['O apoio da marinha francesa', 'A ajuda dos Estados Unidos', 'A febre amarela, que matou milhares de soldados europeus, e o conhecimento das montanhas'], a: 2, e: 'Os soldados vindos da Europa não tinham defesa contra a doença, enquanto os revoltosos lutavam no seu terreno.' }
  ],
  cam: [-72.6, 19, 26],
  hl: [{ id: 'HTI', k: 'r' }],
  marks: [{ p: [-72.244, 19.573], n: 'Cidadela Laferrière', k: 'church', at: 'r', out: 1 }, { p: [2.35, 48.86], n: 'Paris', k: 'cap', at: 'r', b: 1, out: 2 }, { p: [-43.2, -22.9], n: 'Rio de Janeiro', k: 'cap', at: 'r', b: 2, out: 3 }]
 }
 ]
},
/* Rota da Seda: o nome é do século XIX (Richthofen, 1877). Datas da viagem de Zhang Qian e da origem da peste são aproximadas. */
{
 id: 'seda', cover: 'img/capas/seda.jpg', thumb: 'img/capas/seda-p.jpg', group: 'Viagens e descobertas', y0: -130,
 som: ['viagem', 'oriente', 'viagem', 'misterio', 'viagem', 'antigo', 'misterio', 'epico', 'triste', 'calmo'],
 title: 'A Rota da Seda',
 period: 'séc. II a.C. a séc. XV',
 place: 'Da China ao Mediterrâneo',
 lead: 'Por mais de mil anos, caravanas levaram seda, especiarias, papel, religiões e doenças entre a China e a Europa. Marco Polo foi um de muitos viajantes.',
 ask: 'O que viajava pela Rota da Seda, além da seda, e por que ela mudou o mundo?',
 pin: { p: [66.97, 39.65], n: 'Samarcanda' },
 legend: { s: 'Rotas das caravanas' },
 sources: 'Valerie Hansen, _The Silk Road: a new history_ (2012); Peter Frankopan, _O coração do mundo: uma nova história universal a partir da Rota da Seda_ (2015); Susan Whitfield, _Silk, Slaves, and Stupas_ (2018); Étienne de la Vaissière, _Sogdian Traders_ (2005); Plínio, o Velho, _História Natural_, livro XII; M. Spyrou et al., “The source of the Black Death in fourteenth-century central Eurasia”, _Nature_ (2022).',
 steps: [
 {
  kind: 'intro', y: 'séc. II a.C. a séc. XV', t: 'Uma rede de caminhos', nopin: 1,
  beats: [
   { t: 'A Rota da Seda não era uma estrada só. Era uma rede de caminhos por terra, com mais de 6 mil quilômetros, que ligava a China ao mar Mediterrâneo, atravessando desertos, montanhas e cidades no meio de oásis.', cam: [68, 38, 2.4], at: [66.97, 39.65], s: 'b', img: { i: 0 } },
   { t: 'O nome foi inventado em 1877 por um geógrafo alemão, Ferdinand von Richthofen. Quem viajava por esses caminhos nunca os chamou assim.', at: [66.97, 39.65], s: 'b', img: { off: 1 } },
   { ask: 1 }
  ],
  img: [{ f: 'img/seda/caravana.jpg', fr: 'mapa', tl: 'Uma caravana', c: 'Uma caravana com camelos e cavaleiros a caminho da China, desenhada no _Atlas Catalão_, um mapa-múndi feito na ilha de Maiorca em 1375.', a: 'Atribuído a Abraham Cresques, 1375 · Biblioteca Nacional da França · domínio público, via Wikimedia Commons' }],
  cam: [68, 38, 2.4],
  lines: [{ k: 's', n: 'Rota da Seda', v: 'pe', at: .55, p: [[108.94, 34.34], [103.8, 36.06], [94.66, 40.14], [89.19, 42.95], [82.9, 41.7], [75.99, 39.47], [71.8, 40.4], [66.97, 39.65], [62.19, 37.66], [59.6, 36.3], [51.4, 35.7], [44.36, 33.31], [36.3, 33.5], [36.16, 36.2], [28.98, 41.01]] }],
  marks: [{ p: [108.94, 34.34], n: 'Chang’an (Xi’an)', k: 'cap', at: 'r' }, { p: [66.97, 39.65], n: 'Samarcanda', k: 'city', at: 't' }, { p: [28.98, 41.01], n: 'Constantinopla', k: 'city', at: 'l' }]
 },
 {
  tt: [-1000, 600], y: 'antes da rota', t: 'O fio de uma lagarta', nopin: 1,
  beats: [
   { t: 'A seda é um tecido feito com o fio do casulo de uma lagarta, o bicho-da-seda, que come folhas de amoreira. Os chineses a produziam havia milhares de anos, e por muito tempo só eles sabiam fazê-la.', cam: [108, 33, 6], at: [108.94, 34.34], s: 'r', img: { i: 0 } },
   { t: 'Era leve, macia, brilhante e cara. Vestia os ricos, servia de presente para reis estrangeiros e, na China, chegou a ser usada como dinheiro, para pagar impostos e soldados.', at: [108.94, 34.34], s: 'r', img: { off: 1 } },
   { np: 1, t: 'O segredo saiu da China aos poucos. Segundo o historiador bizantino Procópio, no século 6 dois monges levaram ovos de bicho-da-seda escondidos até Constantinopla.', cam: [68, 38, 2.4], at: [28.98, 41.01], s: 'r' }
  ],
  img: [{ f: 'img/seda/bichos.jpg', fr: 'quadro', tl: 'Criando bichos-da-seda', c: 'Mulheres põem bichos-da-seda em bandejas com folhas de amoreira, num rolo chinês do século 13 que mostra cada etapa da fabricação da seda.', a: 'Atribuído a Liang Kai, século 13 · domínio público, via Wikimedia Commons' }],
  cam: [108, 33, 6],
  marks: [{ p: [108.94, 34.34], n: 'Chang’an', k: 'cap', at: 'r' }, { p: [28.98, 41.01], n: 'Constantinopla', k: 'city', at: 'l', b: 2 }]
 },
 {
  tt: [-138, -125], y: 'c. 138–125 a.C.', hist: -1, t: 'O enviado do imperador', nopin: 1,
  beats: [
   { t: 'Em 138 a.C., o imperador Wu, da dinastia Han, mandou um enviado chamado Zhang Qian para o oeste. A missão era achar aliados contra os xiongnu, um povo nômade que atacava a China.', cam: [92, 38, 3.6], at: [108.94, 34.34], s: 'r', img: { i: 0 } },
   { t: 'Zhang Qian foi capturado pelos xiongnu e ficou preso uns dez anos. Fugiu, continuou a viagem e só voltou por volta de 125 a.C. Não conseguiu aliados, mas contou sobre reinos ricos e cavalos fortes no vale de Fergana.', at: [71.8, 40.4], s: 'l', img: { off: 1 } },
   { np: 1, t: 'A partir daí, a China passou a mandar soldados, enviados e caravanas para o oeste, e as trocas pelo caminho cresceram.', at: [94.66, 40.14], s: 'r' }
  ],
  img: [{ f: 'img/seda/zhang.jpg', fr: 'quadro', tl: 'A partida de Zhang Qian', c: 'Zhang Qian se despede do imperador Wu antes da viagem, numa pintura feita uns 900 anos depois na parede de uma gruta de Mogao, perto de Dunhuang.', a: 'Gruta 323 de Mogao, dinastia Tang, c. século 8 · domínio público, via Wikimedia Commons' }],
  cam: [92, 38, 3.6],
  lines: [{ k: 'd', n: 'Viagem de Zhang Qian', v: 'pe', at: .5, p: [[108.94, 34.34], [103.8, 36.06], [94.66, 40.14], [89.19, 42.95], [82.9, 41.7], [75.99, 39.47], [71.8, 40.4]] }],
  marks: [{ p: [108.94, 34.34], n: 'Chang’an', k: 'cap', at: 'r' }, { p: [71.8, 40.4], n: 'Fergana', k: 'city', at: 'l', b: 1 }]
 },
 {
  tt: [1, 200], y: 'séc. I–II', hist: 100, t: 'Roma e a seda', nopin: 1,
  beats: [
   { t: 'Na outra ponta do caminho, os romanos se apaixonaram pela seda. O escritor romano Plínio, o Velho, reclamou que o império gastava fortunas todo ano com luxos vindos do Oriente.', cam: [60, 38, 2.2], at: [12.5, 41.9], s: 'r' },
   { t: 'Mas romanos e chineses quase nunca se encontraram. A seda passava de mão em mão: os partos, que dominavam a Pérsia, e outros povos no meio compravam e revendiam, cada um com o seu lucro.', at: [44.58, 33.09], s: 'r' },
   { np: 1, t: 'Por isso a seda chegava a Roma muito mais cara, e cada povo sabia pouco sobre quem estava na outra ponta. Os romanos chamavam os chineses de seres, “o povo da seda”.', at: [108.94, 34.34], s: 'l' }
  ],
  cam: [60, 38, 2.2],
  marks: [{ p: [12.5, 41.9], n: 'Roma', k: 'cap', at: 'r' }, { p: [44.58, 33.09], n: 'Ctesifonte (partos)', k: 'city', at: 'b', b: 1 }, { p: [108.94, 34.34], n: 'Luoyang e Chang’an (Han)', k: 'cap', at: 'l', b: 2 }]
 },
 {
  tt: [100, 1400], y: 'séc. I–XIV', t: 'De oásis em oásis', nopin: 1,
  beats: [
   { t: 'Entre a China e a Ásia Central fica o deserto de Taklamakan, um dos mais secos do mundo. As caravanas o contornavam pelo norte ou pelo sul, de oásis em oásis, parando em cidades como Dunhuang, Turfan e Kashgar.', cam: [86, 39, 6.5], at: [83, 38.9], s: 'b' },
   { t: 'Os camelos de duas corcovas aguentavam o frio, o calor e dias sem beber. Para o oeste iam seda e, mais tarde, porcelana e papel; para o leste, cavalos, vidro, prata, lã e especiarias da Índia.', at: [94.66, 40.14], s: 'r', img: { i: 0 } },
   { np: 1, t: 'Quase ninguém fazia a viagem inteira: as mercadorias trocavam de dono várias vezes, de cidade em cidade. Nas paradas, os viajantes dormiam em caravançarais, grandes pousadas com um pátio onde cabiam pessoas, animais e cargas.', at: [75.99, 39.47], s: 'l', img: { i: 1 } }
  ],
  img: [{ f: 'img/seda/camelo.jpg', fr: 'foto', tl: 'Um camelo de cerâmica', c: 'Camelo de duas corcovas com o seu condutor, em cerâmica colorida, feito na China por volta do ano 723 e achado em Xi’an, a antiga Chang’an.', a: 'Museu Nacional da China · foto de Gary Todd, 2011 · CC0, via Wikimedia Commons' }, { f: 'img/seda/caravancarai.jpg', fr: 'foto', tl: 'Um caravançarai', c: 'O pátio de um caravançarai em Kerman, no Irã, construído séculos depois do auge da rota, mas com o mesmo formato das pousadas mais antigas. Foto de 2016.', a: 'Bernard Gagnon, 2016 · CC BY-SA 4.0, via Wikimedia Commons' }],
  cam: [86, 39, 6.5],
  lines: [{ k: 's', n: 'Rota do norte', v: 'pe', at: .5, p: [[94.66, 40.14], [89.19, 42.95], [82.9, 41.7], [79.3, 41.2], [75.99, 39.47]] }, { k: 's', n: 'Rota do sul', v: 'pe', at: .5, p: [[94.66, 40.14], [88.2, 39.0], [82.7, 37.1], [79.9, 37.1], [77.3, 38.4], [75.99, 39.47]] }],
  zones: [{ c: [83, 38.9], r: .0001, ol: 0, n: 'Deserto de Taklamakan' }],
  marks: [{ p: [94.66, 40.14], n: 'Dunhuang', k: 'city', at: 'r' }, { p: [89.19, 42.95], n: 'Turfan', k: 'city', at: 't' }, { p: [75.99, 39.47], n: 'Kashgar', k: 'city', at: 'l' }]
 },
 {
  tt: [300, 800], y: 'séc. IV–VIII', t: 'Os mercadores de Samarcanda', nopin: 1,
  beats: [
   { t: 'Os comerciantes mais famosos da rota eram os sogdianos, de cidades como Samarcanda e Bucara, no atual Uzbequistão. Eles formavam colônias por todo o caminho, até dentro da China.', cam: [80, 39, 3.6], at: [66.97, 39.65], s: 'r', img: { i: 0 } },
   { t: 'Em 1907, o explorador Aurel Stein achou, perto de Dunhuang, um saco de cartas de comerciantes sogdianos do começo do século 4. Numa delas, uma mulher abandonada pelo marido em Dunhuang reclama que não tem dinheiro para voltar para casa.', at: [94.66, 40.14], s: 'r', img: { off: 1 } },
   { np: 1, t: 'As cartas nunca chegaram: parecem ter sido perdidas ou apreendidas no caminho. Elas mostram que a rota também era feita de famílias separadas por milhares de quilômetros.', at: [94.66, 40.14], s: 'r' }
  ],
  img: [{ f: 'img/seda/sogdianos.jpg', fr: 'quadro', tl: 'Mercadores sogdianos', c: 'Homens que os estudiosos identificam como mercadores sogdianos, numa pintura do século 9 nas grutas budistas de Bezeklik, perto de Turfan.', a: 'Grutas de Bezeklik, século 9 · domínio público, via Wikimedia Commons' }],
  cam: [80, 39, 3.6],
  zones: [{ c: [65.5, 39.6], r: 1.6, k: 's', n: '' }, { c: [65.6, 37.6], r: .0001, ol: 0, n: 'SOGDIANA' }],
  marks: [{ p: [66.97, 39.65], n: 'Samarcanda', k: 'city', at: 'r' }, { p: [64.42, 39.77], n: 'Bucara', k: 'city', at: 'l' }, { p: [94.66, 40.14], n: 'Dunhuang', k: 'city', at: 'r', b: 1 }]
 },
 {
  tt: [100, 1000], y: 'séc. I–X', t: 'Viajavam também as ideias', nopin: 1,
  beats: [
   { t: 'Pela rota viajavam também religiões. O budismo, nascido na Índia, chegou à China levado por monges e mercadores. Perto de Dunhuang, fiéis pintaram centenas de grutas, as grutas de Mogao.', cam: [88, 33, 3.6], at: [94.8, 40.04], s: 'r' },
   { t: 'Uma delas foi fechada por volta do ano 1000 e só foi reaberta em 1900. Lá dentro havia milhares de manuscritos e o livro impresso mais antigo com data que se conhece: o Sutra do Diamante, de 868.', at: [94.8, 40.04], s: 'r', img: { i: 0 } },
   { np: 1, t: 'O papel, inventado na China, fez o caminho para o oeste: no século 8 já era fabricado em Samarcanda, e dali chegou ao mundo árabe e à Europa. O cristianismo e o islã, por sua vez, viajaram para o leste.', cam: [68, 38, 2.4], at: [66.97, 39.65], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/seda/sutra.jpg', fr: 'doc', tl: 'O Sutra do Diamante', c: 'O começo do Sutra do Diamante, um texto budista impresso com blocos de madeira em 868, achado numa gruta de Mogao. Está na Biblioteca Britânica.', a: 'China, 868 · Biblioteca Britânica · domínio público (CC0), via Wikimedia Commons' }],
  cam: [88, 33, 3.6],
  lines: [{ k: 's', n: 'Caminho do budismo', v: 'pe', at: .5, p: [[82.9, 25.3], [73.0, 33.7], [75.99, 39.47], [82.9, 41.7], [94.8, 40.04], [108.94, 34.34]] }, { k: 's', n: 'Caminho do papel', v: 'pe', at: .78, b: 2, p: [[108.94, 34.34], [94.66, 40.14], [75.99, 39.47], [66.97, 39.65], [44.36, 33.31], [36.3, 33.5]] }],
  marks: [{ p: [82.9, 25.3], n: 'Índia', k: 'city', at: 'r' }, { p: [94.8, 40.04], n: 'Grutas de Mogao', k: 'church', at: 'r' }, { p: [66.97, 39.65], n: 'Samarcanda', k: 'city', at: 'b', b: 2 }, { p: [44.36, 33.31], n: 'Bagdá', k: 'city', at: 'b', b: 2 }]
 },
 {
  tt: [1250, 1350], y: 'séc. XIII–XIV', hist: 1279, t: 'Marco Polo e os mongóis', nopin: 1,
  beats: [
   { t: 'No século 13, os mongóis conquistaram quase toda a rota, da China até a Rússia e a Pérsia. Com um só império no caminho, viajar ficou mais seguro do que nunca.', cam: [75, 42, 2.2], at: [102.8, 47.2], s: 'r' },
   { t: 'Foi nessa época que o veneziano Marco Polo viajou com o pai e o tio até a corte do imperador mongol Kublai Khan, na China. Saiu de Veneza em 1271 e só voltou em 1295.', at: [116.4, 39.9], s: 'l', img: { i: 0 } },
   { np: 1, t: 'O livro que contou a viagem fez a Europa sonhar com as riquezas do Oriente. Parte do que ele conta é discutida até hoje, mas muitas descrições batem com fontes chinesas e persas.', at: [12.33, 45.44], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/mongois/polo.jpg', fr: 'quadro', tl: 'Os Polo na corte de Kublai', c: 'Kublai Khan entrega aos irmãos Polo, pai e tio de Marco, uma placa de ouro que servia de salvo-conduto, num livro francês feito mais de cem anos depois.', a: '_Livro das Maravilhas_, c. 1410–1412 · Biblioteca Nacional da França · domínio público, via Wikimedia Commons' }],
  cam: [75, 42, 2.2],
  lines: [{ k: 'r', n: 'Viagem dos Polo', v: 'pe', at: .45, b: 1, p: [[12.33, 45.44], [26.5, 38.5], [36.16, 36.2], [44.0, 38.0], [56.3, 27.2], [62.19, 37.66], [66.97, 39.65], [75.99, 39.47], [94.66, 40.14], [103.8, 36.06], [116.4, 39.9]] }],
  marks: [{ p: [116.4, 39.9], n: 'Khanbaliq (Pequim)', k: 'cap', at: 'l', b: 1 }, { p: [12.33, 45.44], n: 'Veneza', k: 'city', at: 'r', b: 1 }]
 },
 {
  tt: [600, 1350], y: 'séc. VII–XIV', t: 'Pessoas e doenças', nopin: 1,
  beats: [
   { t: 'Pela rota também se vendiam pessoas. Contratos do século 7 achados em Turfan registram a venda de escravizados, muitas vezes meninas, de um mercador para outro.', cam: [75, 42, 2.4], at: [89.19, 42.95], s: 'r' },
   { t: 'E os caminhos que levavam mercadorias levavam doenças. Pesquisas recentes indicam que a peste negra começou na Ásia Central, perto do lago Issyk-Kul, por volta de 1338, e seguiu as rotas de comércio para o oeste.', at: [77.3, 42.4], s: 'r', img: { off: 1 } },
   { np: 1, t: 'Em 1346, a doença chegou ao porto de Caffa, na Crimeia, e de lá navios a levaram ao Mediterrâneo. Entre 1347 e 1351, matou de um terço à metade dos europeus.', cam: [40, 45, 2.6], at: [35.38, 45.03], s: 'r', img: { i: 0 } }
  ],
  img: [{ f: 'img/peste/tournai.jpg', fr: 'quadro', tl: 'Os enterros de Tournai', c: 'Moradores de Tournai, na atual Bélgica, enterram os mortos da peste, numa pintura da crônica do abade Gilles Li Muisis, que viveu a epidemia.', a: 'Autor desconhecido, c. 1350 · domínio público, via Wikimedia Commons' }],
  cam: [75, 42, 2.4],
  lines: [{ k: 's', n: 'Caminho da peste', v: 'pe', at: .5, b: 1, p: [[77.3, 42.4], [70, 43], [60, 45], [51.4, 46.5], [47.5, 46.3], [40, 46], [35.38, 45.03]] }, { k: 's', v: 'nau', b: 2, p: [[35.38, 45.03], [29, 41.1], [26, 38], [15.1, 37.5], [5.37, 43.3]] }],
  marks: [{ p: [89.19, 42.95], n: 'Turfan', k: 'city', at: 'r' }, { p: [77.3, 42.4], n: 'Lago Issyk-Kul', k: 'star', at: 'b', b: 1 }, { p: [35.38, 45.03], n: 'Caffa', k: 'city', at: 'r', b: 2 }]
 },
 {
  kind: 'epi', y: 'séc. XV a hoje', t: 'O fim das caravanas', nopin: 1,
  beats: [
   { t: 'No século 15, o Império Mongol já tinha se desfeito, e os otomanos controlavam a passagem para a Europa. Os europeus foram buscar outro caminho, pelo mar: em 1498, Vasco da Gama chegou à Índia contornando a África.', cam: [40, 20, 1.3], at: [75.78, 11.25], s: 'l' },
   { t: 'Samarcanda continuou bela. A praça do Registão, com três grandes escolas religiosas construídas entre os séculos 15 e 17, lembra a riqueza das caravanas. Hoje, a China chama de “Nova Rota da Seda” um plano de estradas, ferrovias e portos lançado em 2013.', cam: [68, 38, 2.4], at: [66.97, 39.65], s: 'b', img: { i: 0 } },
   { ask: 1 },
   { np: 1, t: 'Pela Rota da Seda viajaram seda, cavalos, papel, porcelana e especiarias, mas também religiões como o budismo, pessoas escravizadas e a peste negra.', at: [66.97, 39.65], s: 'b' },
   { t: 'Ela mudou o mundo porque, durante séculos, foi o principal laço entre civilizações que mal se conheciam: cada uma recebeu das outras coisas, ideias e também doenças.', at: [66.97, 39.65], s: 'b' }
  ],
  img: [{ f: 'img/seda/registao.jpg', fr: 'foto', tl: 'O Registão', c: 'A praça do Registão, em Samarcanda, no Uzbequistão, com as suas três escolas religiosas islâmicas, construídas entre 1417 e 1660. Foto de 2010.', a: 'Stomac, 2010 · CC BY-SA 2.0 FR, via Wikimedia Commons' }],
  quiz: [
   { q: 'Por que a seda chegava tão cara a Roma?', o: ['Porque passava pelas mãos de muitos comerciantes no caminho, e cada um ganhava a sua parte', 'Porque os romanos pagavam um imposto à China', 'Porque era levada de avião'], a: 0, e: 'Quase ninguém fazia a viagem inteira. Partos e outros povos revendiam a seda, e o preço subia a cada troca.' },
   { q: 'Como o budismo, nascido na Índia, chegou à China?', o: ['Por um decreto do imperador romano', 'Levado por monges e mercadores que viajavam pelas rotas de comércio', 'Pelos navios de Vasco da Gama'], a: 1, e: 'As mesmas rotas que levavam mercadorias levavam pessoas e ideias. As grutas de Mogao, em Dunhuang, mostram como o budismo se espalhou.' },
   { q: 'Por que a peste negra conseguiu ir da Ásia Central até a Europa?', o: ['Porque o vento levou a doença', 'Porque os europeus foram buscá-la', 'Porque viajou com as caravanas e os navios de comércio, que ligavam lugares muito distantes'], a: 2, e: 'A doença seguiu os caminhos do comércio até Caffa, na Crimeia, e de lá navios a levaram ao Mediterrâneo.' }
  ],
  cam: [40, 20, 1.3],
  lines: [{ k: 'r', n: 'Vasco da Gama', v: 'nau', at: .5, out: 1, p: [[-9.14, 38.72], [-17, 15], [-10, -5], [5, -25], [18.5, -34.6], [32, -26], [40.5, -15], [39.7, -4], [50, 5], [75.78, 11.25]] }],
  marks: [{ p: [75.78, 11.25], n: 'Calicute', k: 'city', at: 'r', out: 1 }, { p: [66.97, 39.65], n: 'Samarcanda', k: 'city', at: 'b', b: 1 }]
 }
 ]
},
/* Israel e Palestina: conto de geopolítica atual, conferido na web em dezembro de 2026 (cessar-fogo de out. 2025, reféns, governo Eisenkot). Os números de mortos em Gaza são do Ministério da Saúde local, considerados em geral confiáveis pela ONU; não separam civis de combatentes. */
{
 id: 'israel', upd: 'dezembro de 2026', cover: 'img/capas/israel.jpg', thumb: 'img/capas/israel-p.jpg', group: 'Geopolítica hoje', y0: 2023,
 som: ['misterio', 'antigo', 'tenso', 'triste', 'triste', 'tenso', 'calmo', 'tenso', 'triste', 'calmo'],
 title: 'Israel e Palestina',
 period: '1917–hoje',
 place: 'Terra Santa',
 lead: 'Duas nações reivindicam a mesma faixa de terra entre o rio Jordão e o mar. O mapa mudou em 1948, em 1967 e muitas vezes depois: o conto mostra como e por quê.',
 ask: 'Por que israelenses e palestinos disputam a mesma terra, e por que tem sido tão difícil dividi-la?',
 pin: { p: [35.23, 31.78], n: 'Jerusalém' },
 legend: { r: 'Israel', o: 'Territórios palestinos', s: 'Ocupação e guerra' },
 sources: 'Benny Morris, _1948: a history of the first Arab-Israeli war_ (2008); Rashid Khalidi, _The Hundred Years’ War on Palestine_ (2020); Ian Black, _Enemies and Neighbours_ (2017); ONU, Resolução 181 (1947); ONU-OCHA, relatórios sobre Gaza (2023–2026); reportagens da NPR, Al Jazeera e Times of Israel (2025–2026).',
 steps: [
 {
  kind: 'intro', y: 'hoje', t: 'Uma terra pequena', nopin: 1,
  beats: [
   { t: 'Entre o rio Jordão e o mar Mediterrâneo há uma faixa de terra mais ou menos do tamanho do estado de Alagoas. Hoje ela é dividida entre Israel e os territórios palestinos: a Cisjordânia e a Faixa de Gaza.', cam: [33.9, 31.4, 19], at: [35, 31.6], s: 'r', img: { i: 0 } },
   { t: 'Dois povos, os judeus israelenses e os árabes palestinos, dizem que essa terra é sua. A disputa já dura mais de cem anos e causou várias guerras.', at: [35.23, 31.78], s: 'r', img: { off: 1 }, cam: [35, 31.5, 40] },
   { ask: 1 }
  ],
  img: [{ f: 'img/israel/jerusalem.jpg', fr: 'foto', tl: 'Jerusalém', c: 'O Muro das Lamentações, lugar sagrado para os judeus, e logo acima a cúpula dourada do Domo da Rocha, sagrado para os muçulmanos, em Jerusalém, em 2012.', a: 'Lee Thompson, 2012 · CC BY 3.0, via Wikimedia Commons' }],
  cam: [35, 31.5, 40],
  hl: [{ id: 'ISR', k: 'r' }, { id: 'PSE', k: 'o' }], cmp: [{ id: 'AL', to: [32.6, 31.7], n: 'Alagoas (para comparar)', out: 1 }],
  zones: [{ c: [35.3, 32.0], r: .0001, ol: 0, n: 'Cisjordânia' }, { c: [34.2, 31.2], r: .0001, ol: 0, n: 'Gaza' }],
  marks: [{ p: [35.23, 31.78], n: 'Jerusalém', k: 'cap', at: 'r' }, { p: [34.78, 32.08], n: 'Tel Aviv', k: 'city', at: 'l' }]
 },
 {
  tt: [1517, 1917], y: 'até 1917', hist: 1900, t: 'Uma terra sagrada para muitos', nopin: 1,
  beats: [
   { t: 'Jerusalém é sagrada para três religiões. Para os judeus, foi ali o seu antigo templo. Para os cristãos, foi onde Jesus morreu. Para os muçulmanos, é de onde, segundo a tradição, o profeta Maomé subiu aos céus.', cam: [35, 31.6, 40], at: [35.23, 31.78], s: 'r', img: { i: 0 } },
   { t: 'De 1517 a 1917, a região fez parte do Império Otomano, dos turcos. A grande maioria da população era de árabes muçulmanos e cristãos, e havia pequenas comunidades judaicas, sobretudo em Jerusalém.', at: [35, 31.6], s: 'r', img: { off: 1 } },
   { np: 1, t: 'No fim do século 19, judeus da Europa, perseguidos pelo antissemitismo, criaram o sionismo: um movimento que queria um Estado judeu na terra dos seus antepassados. Imigrantes começaram a chegar e a comprar terras.', cam: [25, 42, 2.6], at: [16.37, 48.21], s: 'r' }
  ],
  img: [{ f: 'img/israel/jerusalem1900.jpg', fr: 'foto', tl: 'Jerusalém em 1900', c: 'A cidade velha de Jerusalém, com as muralhas, o Domo da Rocha e a mesquita de Al-Aqsa, fotografada por volta de 1900.', a: 'Departamento de Fotografia da Colônia Americana de Jerusalém, c. 1900 · domínio público, via Wikimedia Commons (Biblioteca do Congresso dos EUA)' }],
  cam: [35, 31.6, 40],
  marks: [{ p: [35.23, 31.78], n: 'Jerusalém', k: 'church', at: 'r' }, { p: [16.37, 48.21], n: 'Viena: o sionismo de Theodor Herzl', k: 'city', at: 'r', b: 2 }]
 },
 {
  tt: [1917, 1939], y: '1917–1939', hist: 1920, t: 'A promessa britânica', nopin: 1,
  beats: [
   { t: 'Na Primeira Guerra Mundial, os britânicos tomaram a região dos otomanos. Em 1917, o governo britânico prometeu, numa carta assinada pelo ministro Arthur Balfour, apoiar um “lar nacional para o povo judeu” na Palestina.', cam: [35, 31.6, 40], at: [35.23, 31.78], s: 'r', img: { i: 0 } },
   { t: 'A mesma carta dizia que os direitos das comunidades não judaicas deviam ser respeitados. Mas os árabes da Palestina, que eram a maioria, não foram consultados.', at: [35.23, 31.78], s: 'r', img: { off: 1 } },
   { np: 1, t: 'Com o governo britânico, a imigração judaica cresceu, principalmente depois que os nazistas subiram ao poder na Alemanha, em 1933. Entre 1936 e 1939, os árabes palestinos se revoltaram contra os britânicos e a imigração, e foram duramente reprimidos.', at: [35, 32.2], s: 'r' }
  ],
  img: [{ f: 'img/israel/balfour.jpg', fr: 'doc', tl: 'A Declaração Balfour', c: 'A carta de 2 de novembro de 1917 em que o ministro britânico Arthur Balfour prometeu apoio a um “lar nacional para o povo judeu” na Palestina.', a: 'Governo do Reino Unido, 1917 · domínio público, via Wikimedia Commons' }],
  cam: [35, 31.6, 40],
  marks: [{ p: [35.23, 31.78], n: 'Jerusalém', k: 'city', at: 'r' }]
 },
 {
  tt: [1939, 1947], y: '1939–1947', t: 'A partilha da ONU', nopin: 1,
  beats: [
   { t: 'Na Segunda Guerra Mundial, os nazistas mataram cerca de 6 milhões de judeus na Europa: o Holocausto. Depois da guerra, muitos sobreviventes queriam ir para a Palestina, e cresceu no mundo o apoio a um Estado judeu.', cam: [22, 42, 3], at: [19.2, 50.03], s: 'r' },
   { t: 'Em 1947, a ONU, a Organização das Nações Unidas, aprovou um plano para dividir a Palestina em dois Estados, um judeu e um árabe, com Jerusalém sob controle internacional. O brasileiro Oswaldo Aranha presidiu a sessão que aprovou o plano.', cam: [35, 31.6, 40], at: [35, 31.6], s: 'r', img: { i: 0 } },
   { np: 1, t: 'Os líderes judeus aceitaram. Os líderes árabes recusaram: diziam que a maioria árabe perderia mais da metade da terra. Logo começaram os combates entre os dois lados.', at: [35, 31.6], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/israel/partilha.jpg', fr: 'mapa', tl: 'O plano de partilha', c: 'O mapa do plano de partilha da ONU de 1947: em laranja, o Estado árabe; em azul, o Estado judeu; Jerusalém ficaria sob controle internacional.', a: 'ONU, Resolução 181, 1947 · domínio público, via Wikimedia Commons' }],
  cam: [22, 42, 3],
  marks: [{ p: [19.2, 50.03], n: 'Auschwitz', k: 'church', at: 'r', out: 1 }, { p: [35.23, 31.78], n: 'Jerusalém (internacional)', k: 'city', at: 'r', b: 1 }]
 },
 {
  tt: [1948, 1949], y: '1948–1949', t: '1948: independência e Nakba', nopin: 1,
  beats: [
   { t: 'Em 14 de maio de 1948, David Ben-Gurion proclamou o Estado de Israel. No dia seguinte, exércitos do Egito, da Jordânia, da Síria, do Iraque e do Líbano entraram na guerra. Israel venceu e ficou com cerca de 78% da antiga Palestina.', cam: [35.3, 31.8, 26], at: [34.78, 32.08], s: 'l', img: { i: 0 } },
   { t: 'Cerca de 700 mil palestinos fugiram ou foram expulsos das suas casas, e centenas de aldeias foram destruídas. Os palestinos chamam isso de Nakba, “a catástrofe”. Os refugiados e os seus descendentes são hoje milhões.', at: [35.3, 32.9], s: 'r', img: { i: 1 } },
   { np: 1, t: 'A Cisjordânia ficou com a Jordânia, e Gaza, com o Egito. Nos anos seguintes, centenas de milhares de judeus deixaram os países árabes, muitos sob pressão, e foram viver em Israel.', at: [35.3, 32.0], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/israel/bengurion.jpg', fr: 'foto', tl: 'A independência de Israel', c: 'David Ben-Gurion lê a declaração de independência de Israel no museu de Tel Aviv, em 14 de maio de 1948.', a: 'Rudi Weissenstein, 1948 · CC BY-SA 3.0, via Wikimedia Commons (Gabinete de Imprensa do Governo de Israel)' }, { f: 'img/israel/refugiados.jpg', fr: 'foto', tl: 'Refugiados palestinos', c: 'Refugiados palestinos saem da Galileia a caminho do Líbano, em outubro ou novembro de 1948.', a: 'Fred Csasznik, 1948 · domínio público, via Wikimedia Commons' }],
  cam: [35.3, 31.8, 26],
  hl: [{ id: 'ISR', k: 'r' }, { id: 'PSE', k: 'o', b: 2 }],
  lines: [{ k: 's', n: 'Refugiados', v: 'pe', at: .5, b: 1, out: 2, p: [[35.3, 32.9], [35.4, 33.2], [35.5, 33.6]] }, { k: 's', v: 'pe', b: 1, out: 2, p: [[34.75, 31.9], [34.6, 31.6], [34.42, 31.45]] }, { k: 's', v: 'pe', b: 1, out: 2, p: [[34.95, 31.95], [35.15, 32.0], [35.6, 32.0], [35.95, 31.95]] }],
  zones: [{ c: [35.3, 32.0], r: .0001, ol: 0, n: 'Cisjordânia (Jordânia)', b: 2 }, { c: [34.2, 31.2], r: .0001, ol: 0, n: 'Gaza (Egito)', b: 2 }],
  marks: [{ p: [34.78, 32.08], n: 'Tel Aviv', k: 'cap', at: 'l' }, { p: [35.5, 33.6], n: 'Líbano', k: 'city', at: 'r', b: 1, out: 2 }, { p: [35.95, 31.95], n: 'Amã, Jordânia', k: 'city', at: 'r', b: 1, out: 2 }]
 },
 {
  tt: [1967, 1982], y: '1967–1982', t: 'A Guerra dos Seis Dias', nopin: 1,
  beats: [
   { t: 'Em junho de 1967, depois de semanas de tensão com o Egito, Israel atacou primeiro e, em seis dias, venceu o Egito, a Jordânia e a Síria. Tomou a Cisjordânia e Jerusalém Oriental, a Faixa de Gaza, a península do Sinai e as colinas de Golã.', cam: [34.6, 31, 14], at: [35.3, 32.0], s: 'r', img: { i: 0 } },
   { t: 'Desde então, milhões de palestinos vivem sob ocupação militar israelense. Israel começou a construir colônias, os assentamentos, nos territórios ocupados. A ONU e a maioria dos países consideram os assentamentos ilegais; Israel discorda.', cam: [35.3, 31.8, 26], at: [35.25, 31.95], s: 'r', img: { off: 1 } },
   { np: 1, t: 'Em 1979, Israel e Egito assinaram a paz, e o Sinai foi devolvido aos egípcios em 1982. A Cisjordânia, Gaza e o Golã continuaram com Israel.', cam: [34.6, 31, 14], at: [33.8, 29.6], s: 'l' }
  ],
  img: [{ f: 'img/israel/1967.jpg', fr: 'mapa', tl: 'A frente da Jordânia', c: 'Mapa militar americano dos combates entre Israel e Jordânia, de 5 a 7 de junho de 1967, que terminaram com a Cisjordânia nas mãos de Israel.', a: 'Academia Militar dos EUA (West Point) · domínio público, via Wikimedia Commons' }],
  cam: [34.6, 31, 14],
  hl: [{ id: 'ISR', k: 'r' }, { id: 'PSE', k: 's' }],
  zones: [{ c: [35.75, 33.0], r: .18, k: 's', n: 'Golã' }, { c: [33.8, 29.6], r: 1.1, k: 's', n: 'Sinai (devolvido em 1982)', out: 1 }],
  marks: [{ p: [35.23, 31.78], n: 'Jerusalém Oriental', k: 'city', at: 'r', b: 1 }]
 },
 {
  tt: [1987, 2005], y: '1987–2005', t: 'Intifadas e a paz de Oslo', nopin: 1,
  beats: [
   { t: 'Em 1987, os palestinos dos territórios ocupados se levantaram contra Israel, com greves, protestos e pedras: a primeira intifada, palavra árabe para “sacudida”.', cam: [35.3, 31.8, 26], at: [35.3, 32.0], s: 'r' },
   { t: 'Em 1993, nos Acordos de Oslo, o primeiro-ministro israelense Yitzhak Rabin e o líder palestino Yasser Arafat se reconheceram e criaram a Autoridade Palestina, para governar partes dos territórios. Em 1995, Rabin foi assassinado por um extremista israelense contrário ao acordo.', cam: [-30, 30, 1.6], at: [-77.04, 38.9], s: 'r', img: { i: 0 } },
   { np: 1, t: 'As negociações finais fracassaram em 2000, e veio a segunda intifada, com atentados suicidas em Israel e operações militares nos territórios. Israel ergueu uma barreira de muros e cercas em volta e dentro da Cisjordânia.', cam: [35.3, 31.8, 26], at: [35.2, 31.72], s: 'r', img: { i: 1 } }
  ],
  img: [{ f: 'img/israel/oslo.jpg', fr: 'foto', tl: 'O aperto de mão', c: 'Yitzhak Rabin e Yasser Arafat se cumprimentam diante do presidente americano Bill Clinton, na Casa Branca, em 13 de setembro de 1993.', a: 'Vince Musi, Casa Branca, 1993 · domínio público, via Wikimedia Commons' }, { f: 'img/israel/barreira.jpg', fr: 'foto', tl: 'A barreira em Belém', c: 'Um trecho de muro e uma torre de vigia da barreira israelense, vistos de Belém, na Cisjordânia, em 2009.', a: 'Daniel Case, 2009 · CC BY-SA 3.0, via Wikimedia Commons' }],
  cam: [35.3, 31.8, 26],
  hl: [{ id: 'ISR', k: 'r' }, { id: 'PSE', k: 'o' }],
  marks: [{ p: [-77.04, 38.9], n: 'Washington', k: 'cap', at: 'r', b: 1, out: 2 }, { p: [35.2, 31.72], n: 'Belém', k: 'city', at: 'r', b: 2 }]
 },
 {
  tt: [2005, 2023], y: '2005–2023', t: 'Gaza cercada', nopin: 1,
  beats: [
   { t: 'A Faixa de Gaza tem uns 40 quilômetros de comprimento, e cerca de 2 milhões de pessoas. Em 2005, Israel retirou os seus colonos e soldados de lá.', cam: [34.45, 31.42, 200], at: [34.42, 31.45], s: 'r' },
   { t: 'Em 2006, o Hamas, um grupo islâmico armado que não reconhece Israel, venceu as eleições palestinas. Em 2007, depois de combates com o partido rival, o Fatah, tomou o controle de Gaza. Muitos países, como os Estados Unidos e os da União Europeia, consideram o Hamas um grupo terrorista.', at: [34.42, 31.45], s: 'r' },
   { np: 1, t: 'Israel e o Egito passaram a controlar e bloquear as fronteiras de Gaza. Houve guerras em 2008, 2012, 2014 e 2021, com foguetes lançados contra Israel e bombardeios israelenses sobre Gaza.', at: [34.42, 31.45], s: 'r', img: { off: 1 } }
  ],
  cam: [34.45, 31.42, 200],
  hl: [{ id: 'PSE', k: 'o' }],
  marks: [{ p: [34.46, 31.52], n: 'Cidade de Gaza', k: 'city', at: 'l' }, { p: [34.25, 31.29], n: 'Rafah (fronteira com o Egito)', k: 'city', at: 'l', b: 2 }]
 },
 {
  tt: [2023, 2025], y: 'out. 2023 – out. 2025', t: 'O 7 de outubro e a guerra', nopin: 1,
  beats: [
   { t: 'Em 7 de outubro de 2023, combatentes do Hamas e de outros grupos atravessaram a cerca de Gaza e atacaram cidades, kibutzim e uma festa de música no sul de Israel. Mataram cerca de 1.200 pessoas, na maioria civis, e levaram 251 reféns.', cam: [34.45, 31.42, 200], at: [34.4, 31.31], s: 'r', img: { i: 0 } },
   { t: 'Israel respondeu com uma guerra de dois anos em Gaza. Segundo o Ministério da Saúde local, ligado ao Hamas, mais de 70 mil palestinos morreram, muitos deles crianças. A ONU considera esses números em geral confiáveis.', at: [34.42, 31.45], s: 'r', img: { i: 1 } },
   { np: 1, t: 'Quase toda a população foi forçada a deixar a casa, e a maior parte dos prédios foi danificada ou destruída. Em 2025, especialistas ligados à ONU declararam fome na Cidade de Gaza. A África do Sul acusou Israel de genocídio na Corte Internacional de Justiça; Israel nega, e o caso ainda não foi julgado.', at: [34.46, 31.52], s: 'l' }
  ],
  img: [{ f: 'img/israel/niroz.jpg', fr: 'foto', tl: 'Nir Oz depois do ataque', c: 'Casas queimadas no kibutz Nir Oz, perto de Gaza, depois do ataque de 7 de outubro de 2023. Um quarto dos moradores foi morto ou sequestrado.', a: 'Zeev Stein, 2023 · CC BY 2.5, via Wikimedia Commons (PikiWiki Israel)' }, { f: 'img/israel/gaza.jpg', fr: 'foto', tl: 'Gaza bombardeada', c: 'Prédios destruídos por bombardeios israelenses no bairro de Rimal, na Cidade de Gaza, em 10 de outubro de 2023.', a: 'WAFA (APAimages), 2023 · CC BY-SA 3.0, via Wikimedia Commons' }],
  cam: [34.45, 31.42, 200],
  hl: [{ id: 'PSE', k: 's' }],
  marks: [{ p: [34.4, 31.31], n: 'Nir Oz', k: 'battle', at: 'r' }, { p: [34.46, 31.52], n: 'Cidade de Gaza', k: 'city', at: 'l', b: 1 }]
 },
 {
  kind: 'epi', y: 'out. 2025 a dez. 2026', t: 'Um cessar-fogo frágil', nopin: 1,
  beats: [
   { t: 'Em 10 de outubro de 2025, começou um cessar-fogo negociado pelos Estados Unidos, com Egito, Catar e Turquia. Os reféns vivos foram libertados três dias depois, em troca de quase 2 mil presos palestinos. O corpo do último refém foi devolvido em janeiro de 2026.', cam: [34.45, 31.42, 200], at: [34.42, 31.45], s: 'r', img: { i: 0 } },
   { t: 'Mas a paz não chegou. Em dezembro de 2026, tropas israelenses ainda ocupavam mais da metade de Gaza, atrás de uma linha chamada de “linha amarela”, e os ataques continuavam: mais de 1.700 palestinos foram mortos depois do cessar-fogo, segundo as autoridades locais.', at: [34.4, 31.4], s: 'r', img: { off: 1 } },
   { t: 'Em 2025, países como França, Reino Unido, Canadá e Austrália reconheceram o Estado da Palestina, como o Brasil já tinha feito em 2010. Em 10 de dezembro de 2026, depois de uma eleição, Gadi Eisenkot tomou posse como primeiro-ministro de Israel, no lugar de Benjamin Netanyahu.', cam: [35, 31.5, 40], at: [35.23, 31.78], s: 'r' },
   { ask: 1 },
   { np: 1, t: 'Israelenses e palestinos disputam a mesma terra porque os dois povos têm nela a sua história, a sua religião e as suas casas, e cada um viveu a perda ou o medo de perder o seu lugar.', at: [35.23, 31.78], s: 'r' },
   { t: 'E tem sido difícil dividi-la por causa das guerras e dos ataques, dos assentamentos, dos refugiados que querem voltar e de Jerusalém, que os dois querem como capital. Quando este conto foi escrito, em dezembro de 2026, não havia acordo de paz.', at: [35.23, 31.78], s: 'r' }
  ],
  img: [{ f: 'img/israel/khanyunis.jpg', fr: 'foto', tl: 'Ruínas em Khan Yunis', c: 'Palestinos andam entre as ruínas de um prédio destruído por bombardeios em Khan Yunis, no sul de Gaza, em 8 de outubro de 2023.', a: 'Mahmoud Fareed, WAFA (APAimages), 2023 · CC BY-SA 3.0, via Wikimedia Commons' }],
  quiz: [
   { q: 'Por que os líderes árabes recusaram o plano de partilha da ONU de 1947?', o: ['Porque achavam que a maioria árabe perderia mais da metade da terra', 'Porque queriam que Jerusalém fosse de Israel', 'Porque o plano não criava nenhum Estado judeu'], a: 0, e: 'O plano dava ao Estado judeu mais da metade do território, embora os judeus fossem cerca de um terço da população.' },
   { q: 'O que aconteceu com a Cisjordânia e Gaza depois da guerra de 1967?', o: ['Viraram um Estado palestino independente', 'Passaram a ser ocupadas por Israel', 'Foram devolvidas ao Egito e à Jordânia'], a: 1, e: 'Israel tomou os dois territórios em 1967 e passou a ocupá-los, construindo assentamentos na Cisjordânia.' },
   { q: 'Por que é tão difícil chegar a um acordo de paz?', o: ['Porque a região não tem nenhum valor', 'Porque os dois lados já concordam em tudo', 'Porque há disputas sobre fronteiras, assentamentos, refugiados e Jerusalém, além da desconfiança deixada pelas guerras'], a: 2, e: 'Cada um desses pontos é difícil por si só, e décadas de violência fazem cada lado desconfiar das intenções do outro.' }
  ],
  cam: [34.45, 31.42, 200],
  hl: [{ id: 'PSE', k: 'o' }],
  lines: [{ k: 'd', n: 'Linha amarela (aproximada)', arrow: false, at: .5, b: 1, out: 2, p: [[34.5, 31.57], [34.45, 31.48], [34.38, 31.4], [34.32, 31.33], [34.28, 31.27]] }],
  marks: [{ p: [34.46, 31.52], n: 'Cidade de Gaza', k: 'city', at: 'l', out: 2 }, { p: [35.23, 31.78], n: 'Jerusalém', k: 'cap', at: 'r', b: 2 }, { p: [34.78, 32.08], n: 'Tel Aviv', k: 'city', at: 'l', b: 2 }]
 }
 ]
},
/* China e Taiwan: conto de geopolítica atual, conferido na web em dezembro de 2026 (cúpula Trump–Xi de maio de 2026, eleições locais de 28 nov. 2026, manobras chinesas). Números de vítimas do 28 de fevereiro e do Terror Branco são estimativas e vêm marcados como tais. */
{
 id: 'taiwan', upd: 'dezembro de 2026', cover: 'img/capas/taiwan.jpg', thumb: 'img/capas/taiwan-p.jpg', group: 'Geopolítica hoje', y0: 2024,
 som: ['misterio', 'mar', 'oriente', 'tenso', 'triste', 'tenso', 'calmo', 'epico', 'tenso', 'calmo'],
 title: 'China e Taiwan',
 period: '1949–hoje',
 place: 'Estreito de Taiwan',
 lead: 'Uma ilha a 130 km da China tem governo, exército e eleições próprios, e fabrica a maior parte dos chips avançados do mundo. Pequim diz que ela é parte da China.',
 ask: 'Por que a China quer Taiwan, e por que uma guerra ali preocuparia o mundo inteiro?',
 pin: { p: [121.56, 25.04], n: 'Taipé' },
 legend: { r: 'Taiwan', s: 'República Popular da China', o: 'Manobras e ameaças' },
 sources: 'Jonathan Manthorpe, _Forbidden Nation: a history of Taiwan_ (2005); Tonio Andrade, _How Taiwan Became Chinese_ (2008); Shelley Rigger, _Why Taiwan Matters_ (2011); Chris Miller, _A guerra dos chips_ (2022); Executive Yuan, relatório sobre o Incidente de 28 de Fevereiro (1992); ONU, Resolução 2758 (1971); reportagens da CNBC, Al Jazeera, Focus Taiwan e Taipei Times (2025–2026).',
 steps: [
 {
  kind: 'intro', y: 'hoje', t: 'Uma ilha diante da China', nopin: 1,
  beats: [
   { t: 'Taiwan é uma ilha um pouco menor que o estado do Rio de Janeiro, com cerca de 23 milhões de habitantes. Fica a uns 130 quilômetros da China, do outro lado de um braço de mar, o estreito de Taiwan.', cam: [119.8, 24.4, 16], at: [120.9, 23.7], s: 'r', img: { i: 0 } },
   { t: 'A ilha tem presidente, exército, moeda e eleições próprios. Mas o governo da China, em Pequim, diz que Taiwan é uma província chinesa e que um dia vai voltar a ser governada por ele, à força se for preciso.', cam: [116, 30, 5], at: [116.4, 39.9], s: 'r', img: { off: 1 } },
   { ask: 1 }
  ],
  img: [{ f: 'img/taiwan/taipe.jpg', fr: 'foto', tl: 'Taipé à noite', c: 'Taipé, a capital de Taiwan, à noite, em 2018. O prédio mais alto é o Taipei 101, de 508 metros.', a: 'Heeheemalu, 2018 · CC BY-SA 4.0, via Wikimedia Commons' }],
  cam: [119.8, 24.4, 16],
  hl: [{ id: 'TWN', k: 'r' }, { id: 'CHN', k: 's', b: 1 }], cmp: [{ id: 'RJ', to: [117.2, 23.9], n: 'Rio de Janeiro (para comparar)', out: 1 }],
  zones: [{ c: [119.6, 24.2], r: .0001, ol: 0, n: 'Estreito de Taiwan' }],
  marks: [{ p: [121.56, 25.04], n: 'Taipé', k: 'cap', at: 'r' }, { p: [116.4, 39.9], n: 'Pequim', k: 'cap', at: 'r', b: 1 }]
 },
 {
  tt: [1624, 1683], y: '1624–1683', hist: 1650, t: 'Povos da ilha, holandeses e chineses', nopin: 1,
  beats: [
   { t: 'Os primeiros moradores de Taiwan foram povos indígenas, que vivem lá há milhares de anos. Muitos linguistas acreditam que as línguas da família austronésia, faladas hoje do Havaí até Madagascar, nasceram nessa ilha.', cam: [120.9, 23.7, 30], at: [121.0, 23.5], s: 'r', img: { i: 0 } },
   { t: 'Em 1624, a Companhia Holandesa das Índias Orientais construiu o forte Zeelândia, no sudoeste, e passou a trazer lavradores chineses da província de Fujian, do outro lado do estreito.', cam: [120.2, 23.6, 30], at: [120.16, 23.0], s: 'r', img: { i: 1 } },
   { np: 1, t: 'Em 1662, Zheng Chenggong, conhecido como Koxinga, um chefe chinês fiel à antiga dinastia Ming, expulsou os holandeses. Em 1683, a nova dinastia da China, a Qing, tomou a ilha. Os imigrantes chineses viraram a maioria.', cam: [119.6, 24.0, 18], at: [118.09, 24.48], s: 'l', img: { i: 2 } }
  ],
  img: [{ f: 'img/taiwan/bunun.jpg', fr: 'foto', tl: 'Os bunun', c: 'Homens do povo bunun, um dos povos indígenas de Taiwan, no começo do século 20.', a: 'autor desconhecido, início do século 20 (restauração de ralph repo) · CC BY 2.0, via Wikimedia Commons' }, { f: 'img/taiwan/zeelandia.jpg', fr: 'foto', tl: 'O forte Zeelândia', c: 'O que restou do forte Zeelândia, construído pelos holandeses, em Anping, na cidade de Tainan, em 2015. A torre é de uma reforma posterior.', a: 'Uwe Aranas (CEphoto), 2015 · CC BY-SA 3.0, via Wikimedia Commons' }, { f: 'img/taiwan/koxinga.jpg', fr: 'quadro', tl: 'Koxinga', c: 'Retrato de Zheng Chenggong, o Koxinga, pintado em meados do século 17.', a: 'autor desconhecido, c. 1650 · domínio público, via Wikimedia Commons' }],
  cam: [120.9, 23.7, 30],
  lines: [{ k: 's', n: 'Koxinga, 1661', v: 'nau', at: .5, b: 2, p: [[118.09, 24.48], [119.0, 23.9], [119.6, 23.5], [120.1, 23.05]] }],
  marks: [{ p: [120.16, 23.0], n: 'Forte Zeelândia', k: 'church', at: 'l', b: 1 }, { p: [118.09, 24.48], n: 'Xiamen, Fujian', k: 'city', at: 'l', b: 2 }]
 },
 {
  tt: [1895, 1945], y: '1895–1945', hist: 1914, t: 'Cinquenta anos de Japão', nopin: 1,
  beats: [
   { t: 'Em 1895, o Japão venceu a China numa guerra. No tratado de paz, assinado na cidade japonesa de Shimonoseki, a China entregou Taiwan aos japoneses.', cam: [127, 31, 5], at: [130.94, 33.95], s: 'r', img: { i: 0 } },
   { t: 'Durante cinquenta anos, Taiwan foi uma colônia do Japão. Os japoneses reprimiram revoltas com violência, mas também construíram ferrovias, portos e escolas, e a ilha passou a exportar arroz e açúcar.', cam: [120.9, 23.7, 30], at: [120.9, 23.7], s: 'r', img: { off: 1 } },
   { np: 1, t: 'Em 1945, o Japão perdeu a Segunda Guerra Mundial e teve de devolver a ilha. Quem a recebeu foi o governo da República da China, chefiado pelo general Chiang Kai-shek e pelo seu partido, o Kuomintang, os nacionalistas.', at: [121.56, 25.04], s: 'r' }
  ],
  img: [{ f: 'img/taiwan/shimonoseki.jpg', fr: 'doc', tl: 'O tratado de Shimonoseki', c: 'Gravura japonesa da época que mostra os enviados da China e do Japão na assinatura do tratado de Shimonoseki, em 1895.', a: 'gravura japonesa, c. 1895 · domínio público, via Wikimedia Commons' }],
  cam: [125, 29, 7],
  marks: [{ p: [130.94, 33.95], n: 'Shimonoseki', k: 'city', at: 'r', out: 1 }, { p: [121.56, 25.04], n: 'Taipé', k: 'city', at: 'r', b: 1 }]
 },
 {
  tt: [1945, 1950], y: '1945–1950', hist: 1945, t: 'A fuga para a ilha', nopin: 1,
  beats: [
   { t: 'Na China, os nacionalistas de Chiang Kai-shek lutavam havia anos contra os comunistas de Mao Tsé-tung. Depois da Segunda Guerra, a guerra civil voltou, e os comunistas venceram.', cam: [114, 31, 4.5], at: [118.78, 32.06], s: 'r', img: { i: 0 } },
   { t: 'Em 1º de outubro de 1949, Mao proclamou em Pequim a República Popular da China. Em dezembro, Chiang levou o seu governo para Taiwan, com tropas e cerca de 1 a 2 milhões de pessoas, e prometeu um dia retomar o continente.', cam: [114, 36, 4.5], at: [116.4, 39.9], s: 'r', img: { i: 1 } },
   { np: 1, t: 'Desde então existem dois governos que se dizem chineses: a República Popular da China, no continente, e a República da China, em Taiwan. A guerra civil nunca terminou com um tratado de paz.', cam: [119.8, 26, 9], at: [121.56, 25.04], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/taiwan/chiang.jpg', fr: 'foto', tl: 'Chiang Kai-shek', c: 'O general Chiang Kai-shek, chefe dos nacionalistas chineses, nos anos 1940.', a: 'autor desconhecido, década de 1940 · domínio público, via Wikimedia Commons' }, { f: 'img/taiwan/mao.jpg', fr: 'foto', tl: 'Mao proclama a nova China', c: 'Mao Tsé-tung proclama a República Popular da China em Pequim, em 1º de outubro de 1949 (foto retocada, divulgada pelo governo chinês).', a: 'autor desconhecido, 1949 · domínio público, via Wikimedia Commons' }],
  cam: [114, 31, 4.5],
  hl: [{ id: 'CHN', k: 's', b: 1 }, { id: 'TWN', k: 'r', b: 2 }],
  lines: [{ k: 'r', n: 'A retirada, 1949', v: 'vapor', at: .45, b: 1, p: [[118.78, 32.06], [121.5, 31.2], [122.4, 28.5], [121.75, 25.15]] }],
  marks: [{ p: [118.78, 32.06], n: 'Nanquim, a capital nacionalista', k: 'city', at: 'r', out: 2 }, { p: [116.4, 39.9], n: 'Pequim', k: 'cap', at: 'r', b: 1 }, { p: [121.56, 25.04], n: 'Taipé', k: 'cap', at: 'r', b: 1 }]
 },
 {
  tt: [1947, 1987], y: '1947–1987', t: 'O 28 de fevereiro e o Terror Branco', nopin: 1,
  beats: [
   { t: 'Os moradores da ilha logo se decepcionaram com o novo governo, acusado de corrupção. Em 27 de fevereiro de 1947, em Taipé, fiscais agrediram uma vendedora de cigarros, e um homem foi morto a tiros na confusão. No dia seguinte, os protestos se espalharam pela ilha.', cam: [120.9, 23.7, 30], at: [121.56, 25.04], s: 'r' },
   { t: 'O governo mandou tropas do continente. Na repressão, milhares de pessoas foram mortas: um relatório oficial de 1992 estimou entre 18 mil e 28 mil, mas o número exato é desconhecido. Muitos eram estudantes, advogados e professores.', at: [121.0, 23.8], s: 'r' },
   { np: 1, t: 'Em 1949, o governo decretou a lei marcial, que durou 38 anos. Nesse período, o Terror Branco, dezenas de milhares de pessoas foram presas por motivos políticos, e milhares foram executadas. Falar do 28 de fevereiro era proibido.', at: [121.49, 22.66], s: 'r' }
  ],
  cam: [120.9, 23.7, 30],
  hl: [{ id: 'TWN', k: 's' }],
  marks: [{ p: [121.56, 25.04], n: 'Taipé', k: 'battle', at: 'r' }, { p: [120.31, 22.62], n: 'Kaohsiung', k: 'battle', at: 'l', b: 1 }, { p: [120.45, 23.48], n: 'Chiayi', k: 'battle', at: 'l', b: 1 }, { p: [121.49, 22.66], n: 'Ilha Verde, prisão política', k: 'town', at: 'r', b: 2 }]
 },
 {
  tt: [1950, 1979], y: '1950–1979', t: 'Duas Chinas no mundo', nopin: 1,
  beats: [
   { t: 'Em 1950, começou a Guerra da Coreia, e os Estados Unidos mandaram navios de guerra para o estreito, para impedir uma invasão. Em 1954 e em 1958, a China bombardeou as ilhas de Kinmen e Matsu, pertinho do continente e controladas por Taiwan.', cam: [119.8, 24.8, 18], at: [118.35, 24.44], s: 'r', img: { i: 0 } },
   { t: 'Durante vinte anos, a ONU reconheceu o governo de Taiwan como o governo da China. Em 1971, uma votação deu a cadeira da China ao governo de Pequim, e Taiwan saiu da organização. Em 1972, o presidente americano Richard Nixon visitou a China.', cam: [110, 33, 2.4], at: [116.4, 39.9], s: 'r', img: { i: 1 } },
   { np: 1, t: 'Em 1979, os Estados Unidos reconheceram oficialmente Pequim. Mas uma lei americana daquele ano manteve a venda de armas a Taiwan. O Brasil já tinha reconhecido Pequim em 1974. Hoje, só cerca de doze países reconhecem Taiwan.', at: [121.56, 25.04], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/taiwan/lexington.jpg', fr: 'foto', tl: 'Navios no estreito', c: 'O porta-aviões americano USS Lexington e outros navios durante a crise do estreito de Taiwan, em setembro de 1958.', a: 'Marinha dos EUA, 1958 · domínio público, via Wikimedia Commons' }, { f: 'img/taiwan/nixon.jpg', fr: 'foto', tl: 'Nixon em Pequim', c: 'O presidente americano Richard Nixon brinda com o primeiro-ministro chinês Zhou Enlai em Pequim, em 25 de fevereiro de 1972.', a: 'fotógrafo da Casa Branca, 1972 · domínio público, via Wikimedia Commons' }],
  cam: [119.8, 24.8, 18],
  hl: [{ id: 'TWN', k: 'r' }, { id: 'CHN', k: 's', b: 1 }],
  zones: [{ c: [118.35, 24.44], r: .15, k: 's', n: '', out: 1 }, { c: [119.95, 26.2], r: .12, k: 's', n: '', out: 1 }],
  marks: [{ p: [118.35, 24.44], n: 'Kinmen', k: 'battle', at: 'l', out: 1 }, { p: [119.95, 26.2], n: 'Matsu', k: 'battle', at: 'r', out: 1 }, { p: [116.4, 39.9], n: 'Pequim', k: 'cap', at: 'r', b: 1 }]
 },
 {
  tt: [1987, 2000], y: '1987–2000', t: 'A ilha vira democracia', nopin: 1,
  beats: [
   { t: 'Em 1987, o presidente Chiang Ching-kuo, filho de Chiang Kai-shek, acabou com a lei marcial. Partidos de oposição foram permitidos, e os presos políticos foram soltos aos poucos.', cam: [120.9, 23.7, 30], at: [121.56, 25.04], s: 'r', img: { i: 0 } },
   { t: 'Em 1996, os taiwaneses elegeram o presidente pelo voto direto pela primeira vez. Antes da votação, a China lançou mísseis no mar perto da ilha, e os Estados Unidos mandaram dois grupos de porta-aviões para a região.', cam: [120.3, 24, 18], at: [120.3, 23.9], s: 'r', img: { off: 1 } },
   { np: 1, t: 'Em 2000, a oposição, o Partido Democrático Progressista, ganhou a presidência pela primeira vez. Esse partido defende que Taiwan já é um país à parte. Desde então, o poder passa de um partido a outro pelo voto.', cam: [120.9, 23.7, 30], at: [121.56, 25.04], s: 'r' }
  ],
  img: [{ f: 'img/taiwan/leimarcial.jpg', fr: 'foto', tl: 'O fim da lei marcial', c: 'Aviso da televisão taiwanesa CTV, de 14 de julho de 1987: o presidente anuncia o fim da lei marcial à meia-noite do dia seguinte.', a: 'China Television (CTV), 1987 · domínio público, via Wikimedia Commons' }],
  cam: [120.9, 23.7, 30],
  hl: [{ id: 'TWN', k: 'r' }],
  zones: [{ c: [121.95, 25.25], r: .2, k: 'o', n: 'Mísseis, 1996', b: 1, out: 2 }, { c: [120.0, 22.4], r: .2, k: 'o', n: 'Mísseis, 1996', b: 1, out: 2 }],
  marks: [{ p: [121.56, 25.04], n: 'Taipé', k: 'cap', at: 'l' }]
 },
 {
  tt: [1987, 2026], y: '1987–hoje', t: 'A fábrica de chips do mundo', nopin: 1,
  beats: [
   { t: 'Em 1987, o engenheiro Morris Chang fundou na cidade de Hsinchu a TSMC, uma empresa que fabrica chips, os pequenos circuitos que fazem funcionar celulares, computadores, carros e armas.', cam: [120.9, 24.3, 50], at: [120.97, 24.8], s: 'r', img: { i: 0 } },
   { t: 'Hoje, segundo as estimativas mais citadas, Taiwan fabrica cerca de 90% dos chips mais avançados do mundo. Os Estados Unidos, a China, a Europa e o Brasil dependem dessas fábricas.', cam: [130, 25, 1.3], at: [120.97, 24.8], s: 'r', img: { off: 1 } },
   { np: 1, t: 'Por isso, alguns chamam os chips de “escudo de silício”: uma guerra ali pararia boa parte da indústria do planeta, e todos teriam interesse em evitá-la. Outros acham que isso também torna a ilha ainda mais cobiçada.', at: [120.97, 24.8], s: 'r' }
  ],
  img: [{ f: 'img/taiwan/tsmc.jpg', fr: 'foto', tl: 'Uma fábrica da TSMC', c: 'Prédios de fábricas de chips da TSMC no parque científico de Hsinchu, em Taiwan.', a: '曾 成訓 · CC BY 2.0, via Wikimedia Commons' }],
  cam: [120.9, 24.3, 50],
  hl: [{ id: 'TWN', k: 'r' }],
  lines: [{ k: 'r', n: 'chips para os EUA', v: 'aviao', b: 1, at: .12, p: [[120.97, 24.8], [-77.0, 38.9]] }, { k: 'r', n: 'para a Europa', v: 'aviao', b: 1, at: .2, p: [[120.97, 24.8], [8.7, 50.1]] }, { k: 'r', n: 'para o Brasil', v: 'aviao', b: 1, at: .15, p: [[120.97, 24.8], [-46.6, -23.5]] }],
  marks: [{ p: [120.97, 24.8], n: 'Hsinchu', k: 'star', at: 'r' }]
 },
 {
  tt: [2012, 2025], y: '2012–2025', t: 'A pressão aumenta', nopin: 1,
  beats: [
   { t: 'Desde 2012, a China é governada por Xi Jinping. Ele diz que a “reunificação” com Taiwan é inevitável e não descarta usar a força. A China propõe para a ilha o modelo de Hong Kong: “um país, dois sistemas”.', cam: [116, 27, 6], at: [114.17, 22.3], s: 'r' },
   { t: 'Mas em Hong Kong, depois dos grandes protestos de 2019, Pequim impôs em 2020 uma lei de segurança que prendeu opositores e fechou jornais. Em Taiwan, pesquisas mostraram que poucos querem aquele modelo.', at: [114.17, 22.3], s: 'r' },
   { np: 1, t: 'Em 2022, depois da visita de uma líder do Congresso americano, Nancy Pelosi, a China fez manobras militares em volta da ilha. Elas se repetiram depois da eleição do presidente Lai Ching-te, em 2024, e de novo em 2025, simulando um cerco.', cam: [123.2, 23.7, 20], at: [125.2, 23.6], s: 'r', img: { i: 0 } }
  ],
  img: [{ f: 'img/taiwan/lai.jpg', fr: 'foto', tl: 'A posse de Lai Ching-te', c: 'Lai Ching-te recebe o selo da República da China e toma posse como presidente de Taiwan, em 20 de maio de 2024.', a: 'Gabinete da Presidência de Taiwan, 2024 · CC BY 2.0, via Wikimedia Commons' }],
  cam: [116, 27, 6],
  hl: [{ id: 'TWN', k: 'r' }, { id: 'CHN', k: 's' }],
  zones: [{ c: [121.9, 25.7], r: .35, k: 'o', n: '', b: 2 }, { c: [122.6, 24.3], r: .35, k: 'o', n: '', b: 2 }, { c: [121.6, 21.7], r: .35, k: 'o', n: '', b: 2 }, { c: [119.9, 22.4], r: .35, k: 'o', n: '', b: 2 }, { c: [119.5, 24.6], r: .35, k: 'o', n: '', b: 2 }, { c: [120.9, 20.9], r: .0001, ol: 0, n: 'Áreas de manobras, 2022 (aproximadas)', b: 2 }],
  marks: [{ p: [114.17, 22.3], n: 'Hong Kong', k: 'city', at: 'l', out: 2 }]
 },
 {
  kind: 'epi', y: '2025–2026', t: 'Uma paz armada', nopin: 1,
  beats: [
   { t: 'Em dezembro de 2025, os Estados Unidos aprovaram a maior venda de armas da história para Taiwan, de 11 bilhões de dólares. Em maio de 2026, numa reunião em Pequim com Donald Trump, Xi Jinping avisou que um erro sobre Taiwan poderia causar um “conflito”.', cam: [116, 30, 5], at: [116.4, 39.9], s: 'r' },
   { t: 'Em novembro de 2026, segundo o governo de Taiwan, a China reuniu mais de cem navios militares e da guarda costeira na região, sem anunciar manobras. No dia 28, os taiwaneses votaram em eleições locais, e os dois grandes partidos dividiram as prefeituras.', cam: [119.8, 24.4, 16], at: [120.9, 23.7], s: 'r', img: { i: 0 } },
   { ask: 1 },
   { np: 1, t: 'A China quer Taiwan porque vê a ilha como a última parte da China perdida na guerra civil de 1949 e porque ela fica numa posição estratégica, no meio das rotas do Pacífico. Os taiwaneses, que vivem numa democracia, em geral preferem manter as coisas como estão.', at: [121.56, 25.04], s: 'r', img: { off: 1 } },
   { t: 'E uma guerra ali preocuparia o mundo porque poderia envolver a China e os Estados Unidos, duas grandes potências com armas nucleares, e porque pararia as fábricas de chips de que o planeta inteiro depende.', at: [120.97, 24.8], s: 'r' }
  ],
  img: [{ f: 'img/taiwan/taipe.jpg', fr: 'foto', tl: 'Taipé à noite', c: 'Taipé, a capital de Taiwan, onde vivem, com a região em volta, quase 7 milhões de pessoas.', a: 'Heeheemalu, 2018 · CC BY-SA 4.0, via Wikimedia Commons' }],
  quiz: [
   { q: 'Por que existem dois governos que se dizem chineses?', o: ['Porque os nacionalistas perderam a guerra civil para os comunistas em 1949 e se refugiaram em Taiwan', 'Porque o Japão dividiu a China ao meio em 1945', 'Porque a ONU criou dois países em 1971'], a: 0, e: 'Chiang Kai-shek levou o governo da República da China para Taiwan, e a guerra civil nunca terminou com um acordo.' },
   { q: 'Por que os chips de Taiwan importam para o mundo inteiro?', o: ['Porque Taiwan compra quase todos os chips do mundo', 'Porque a ilha fabrica a maior parte dos chips mais avançados, usados em celulares, carros e computadores', 'Porque os chips só funcionam em Taiwan'], a: 1, e: 'Empresas como a TSMC fabricam cerca de 90% dos chips mais avançados, segundo estimativas, e não há substituto rápido.' },
   { q: 'Por que poucos taiwaneses aceitam o modelo “um país, dois sistemas”?', o: ['Porque o modelo proíbe exportações', 'Porque Taiwan já é governada por Hong Kong', 'Porque, em Hong Kong, Pequim restringiu liberdades depois de 2019, e Taiwan é uma democracia'], a: 2, e: 'A lei de segurança de 2020 em Hong Kong levou opositores à prisão, o que tornou a proposta pouco atraente para os taiwaneses.' }
  ],
  cam: [119.8, 24.4, 16],
  hl: [{ id: 'TWN', k: 'r' }, { id: 'CHN', k: 's' }],
  zones: [{ c: [119.6, 24.0], r: .0001, ol: 0, n: 'Mais de 100 navios chineses (nov. 2026)', b: 1, out: 2 }],
  marks: [{ p: [116.4, 39.9], n: 'Pequim', k: 'cap', at: 'r', out: 1 }, { p: [121.56, 25.04], n: 'Taipé', k: 'cap', at: 'r', b: 1 }, { p: [120.97, 24.8], n: 'Hsinchu', k: 'star', at: 'l', b: 4 }]
 }
 ]
},
/* A corrida para a Lua: o globo é a Terra, então o mapa mostra de onde os foguetes partiram, onde caíram e quem acompanhou; a Lua aparece nas imagens. Artemis II (abril de 2026) conferida na web em dezembro de 2026. */
{
 id: 'lua', cover: 'img/capas/lua.jpg', thumb: 'img/capas/lua-p.jpg', group: 'Ciência', y0: 1969,
 som: ['espaco', 'triste', 'tenso', 'epico', 'epico', 'espaco', 'triste', 'espaco', 'epico', 'calmo'],
 title: 'A corrida para a Lua',
 period: '1942–1969',
 place: 'Baikonur e Cabo Canaveral',
 lead: 'Em doze anos, a disputa entre Estados Unidos e União Soviética levou do primeiro satélite, o Sputnik, aos primeiros passos de um ser humano na Lua.',
 ask: 'Por que dois países rivais disputaram a ida à Lua, e como os americanos chegaram primeiro?',
 pin: { p: [-80.6, 28.57], n: 'Cabo Canaveral' },
 legend: { r: 'Estados Unidos', s: 'União Soviética', o: 'Acidentes e perdas' },
 sources: 'Andrew Chaikin, _A Man on the Moon_ (1994); Asif Siddiqi, _Challenge to Apollo: the Soviet Union and the space race_ (NASA, 2000); Michael Neufeld, _Von Braun: dreamer of space, engineer of war_ (2007); NASA History Office, cronologias das missões Mercury, Gemini e Apollo; Memorial de Mittelbau-Dora; reportagens da AP sobre a Artemis II (abril de 2026).',
 steps: [
 {
  kind: 'intro', y: '20 de julho de 1969', t: 'Um passo na Lua', nopin: 1,
  beats: [
   { t: 'Em 20 de julho de 1969, dois americanos, Neil Armstrong e Buzz Aldrin, pousaram na Lua. Centenas de milhões de pessoas, pelo mundo todo, assistiram pela televisão às primeiras imagens.', cam: [-20, 30, 1.4], at: [-80.6, 28.57], s: 'r', img: { i: 0 } },
   { t: 'Aquilo foi o fim de uma corrida que tinha começado doze anos antes, entre os Estados Unidos e a União Soviética, os dois países mais poderosos do mundo depois da Segunda Guerra.', at: [63.3, 45.92], s: 'r', img: { off: 1 } },
   { ask: 1 }
  ],
  img: [{ f: 'img/lua/aldrin.jpg', fr: 'foto', tl: 'Um homem na Lua', c: 'Buzz Aldrin na Lua, em 20 de julho de 1969. No visor do capacete aparecem refletidos Neil Armstrong, que tirou a foto, e o módulo lunar.', a: 'Neil Armstrong, NASA, 1969 · domínio público, via Wikimedia Commons' }],
  cam: [-20, 30, 1.4],
  hl: [{ id: 'USA', k: 'r' }, { id: 'RUS', k: 's', b: 1 }],
  marks: [{ p: [-80.6, 28.57], n: 'Cabo Canaveral', k: 'star', at: 'l' }, { p: [63.3, 45.92], n: 'Baikonur', k: 'star', at: 'r', b: 1 }]
 },
 {
  tt: [1942, 1945], y: '1942–1945', t: 'Os foguetes de Hitler', nopin: 1,
  beats: [
   { t: 'Os primeiros foguetes capazes de chegar ao espaço foram feitos na Alemanha nazista, na Segunda Guerra. Em Peenemünde, no litoral do mar Báltico, engenheiros liderados por Wernher von Braun criaram o V-2, uma arma que caía sobre as cidades inimigas.', cam: [8, 52, 9], at: [13.8, 54.14], s: 'r', img: { i: 0 } },
   { t: 'Os V-2 atingiram Londres e Antuérpia e mataram milhares de pessoas. Mas foram fabricados por prisioneiros, em túneis cavados numa montanha perto de Nordhausen. Segundo os historiadores, morreram mais pessoas construindo esses foguetes do que atingidas por eles.', at: [10.75, 51.53], s: 'r', img: { i: 1 } },
   { np: 1, t: 'Quando a guerra acabou, em 1945, os Estados Unidos levaram von Braun e mais de cem engenheiros alemães. A União Soviética levou outros especialistas, peças e fábricas. Os dois lados queriam os foguetes.', cam: [-30, 45, 1.8], at: [-77.04, 38.9], s: 'r', img: { i: 2 } }
  ],
  img: [{ f: 'img/lua/v2.jpg', fr: 'foto', tl: 'Um V-2 decola', c: 'Um foguete V-2 quatro segundos depois de decolar da base de testes de Peenemünde, na Alemanha, no verão de 1943.', a: 'autor desconhecido, 1943 · Arquivo Federal da Alemanha (Bild 141-1880), CC BY-SA 3.0 DE, via Wikimedia Commons' }, { f: 'img/lua/dora.jpg', fr: 'foto', tl: 'Os túneis de Dora', c: 'Entrada de um dos túneis do complexo de Mittelbau-Dora, onde prisioneiros fabricavam peças dos foguetes, fotografada por soldados americanos em 1945.', a: 'Walter Victor, Exército dos EUA, 1945 · domínio público, via Wikimedia Commons' }, { f: 'img/lua/braun.jpg', fr: 'foto', tl: 'Wernher von Braun', c: 'Wernher von Braun em 1960, já como diretor de um centro da NASA nos Estados Unidos.', a: 'NASA, Centro Marshall, 1960 · domínio público, via Wikimedia Commons' }],
  cam: [8, 52, 9],
  lines: [{ k: 's', n: 'Ataques com V-2', v: 'foguete', at: .5, b: 1, out: 2, p: [[13.8, 54.14], [8, 53.2], [2.5, 52.2], [-0.13, 51.5]] }, { k: 's', v: 'foguete', b: 1, out: 2, p: [[6.3, 52.3], [5.2, 51.7], [4.4, 51.22]] }, { k: 'r', n: 'Engenheiros para os EUA', v: 'vapor', at: .5, b: 2, p: [[10.75, 51.53], [3, 50], [-20, 45], [-50, 40], [-74, 40.6]] }],
  marks: [{ p: [13.8, 54.14], n: 'Peenemünde', k: 'star', at: 'r' }, { p: [10.75, 51.53], n: 'Mittelbau-Dora, Nordhausen', k: 'town', at: 'r', b: 1 }, { p: [-0.13, 51.5], n: 'Londres', k: 'battle', at: 'l', b: 1, out: 2 }, { p: [4.4, 51.22], n: 'Antuérpia', k: 'battle', at: 'b', b: 1, out: 2 }]
 },
 {
  tt: [1957, 1957], y: '1957', hist: 1960, t: 'O bipe do Sputnik', nopin: 1,
  beats: [
   { t: 'Depois da guerra, Estados Unidos e União Soviética viraram rivais na Guerra Fria. Não lutavam diretamente, mas disputavam armas, aliados e prestígio. Um foguete que chegasse ao espaço também podia levar uma bomba atômica ao outro lado do mundo.', cam: [30, 50, 1.6], at: [37.62, 55.75], s: 'r' },
   { t: 'Em 4 de outubro de 1957, os soviéticos lançaram de Baikonur, no Cazaquistão, o Sputnik, o primeiro satélite artificial: uma bola de metal com antenas que dava uma volta na Terra a cada hora e meia, emitindo um bipe que qualquer rádio captava.', cam: [63, 45, 4], at: [63.3, 45.92], s: 'r', img: { i: 0 } },
   { np: 1, t: 'Um mês depois, o Sputnik 2 levou a cadela Laika, o primeiro animal a entrar em órbita. Ela morreu poucas horas depois do lançamento, por causa do calor. Nos Estados Unidos, o susto foi grande: os soviéticos pareciam estar na frente.', at: [63.3, 45.92], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/lua/sputnik.jpg', fr: 'foto', tl: 'O Sputnik', c: 'Uma réplica do Sputnik 1, o primeiro satélite artificial, lançado em 1957. O original tinha 58 centímetros de diâmetro.', a: 'Soyuz235 · domínio público, via Wikimedia Commons' }],
  cam: [30, 50, 1.6],
  hl: [{ id: 'USA', k: 'r' }],
  marks: [{ p: [37.62, 55.75], n: 'Moscou', k: 'cap', at: 'r', out: 1 }, { p: [-77.04, 38.9], n: 'Washington', k: 'cap', at: 'r', out: 1 }, { p: [63.3, 45.92], n: 'Baikonur', k: 'star', at: 'r', b: 1 }]
 },
 {
  tt: [1961, 1961], y: '12 de abril de 1961', hist: 1960, t: 'Gagarin dá a volta na Terra', nopin: 1,
  beats: [
   { t: 'Em 12 de abril de 1961, o soviético Iuri Gagarin, um piloto de 27 anos, foi o primeiro ser humano a ir ao espaço. A nave Vostok 1 partiu de Baikonur e deu uma volta inteira na Terra em cerca de 108 minutos.', cam: [60, 35, 1.3], at: [63.3, 45.92], s: 'r' },
   { t: 'Gagarin voltou de paraquedas, depois de saltar da cápsula, e pousou num campo perto do rio Volga. Virou herói mundial.', cam: [52, 49, 6], at: [45.92, 51.27], s: 'r' },
   { np: 1, t: 'Nos meses seguintes, ele visitou vários países. Em julho de 1961, esteve no Brasil, onde foi recebido por multidões e condecorado pelo presidente Jânio Quadros.', cam: [-43, -15, 2.4], at: [-43.2, -22.9], s: 'r', img: { i: 0 } }
  ],
  img: [{ f: 'img/lua/gagarin.jpg', fr: 'foto', tl: 'Gagarin no Brasil', c: 'Iuri Gagarin acena ao chegar ao Brasil, em 1961.', a: 'Agência Nacional, 1961 · Arquivo Nacional, domínio público, via Wikimedia Commons' }],
  cam: [60, 35, 1.3],
  lines: [{ k: 's', n: 'A volta de Gagarin (aproximada)', v: 'foguete', at: .3, out: 2, p: [[63.3, 45.92], [90, 54], [125, 58], [160, 50], [-170, 35], [-140, 12], [-110, -12], [-80, -35], [-55, -50], [-20, -42], [5, -20], [20, 5], [32, 28], [42, 43], [45.92, 51.27]] }],
  marks: [{ p: [63.3, 45.92], n: 'Baikonur', k: 'star', at: 'r', out: 2 }, { p: [45.92, 51.27], n: 'Pouso de Gagarin', k: 'star', at: 'r', b: 1, out: 2 }, { p: [-43.2, -22.9], n: 'Rio de Janeiro', k: 'city', at: 'r', b: 2 }, { p: [-47.93, -15.78], n: 'Brasília', k: 'cap', at: 'r', b: 2 }]
 },
 {
  tt: [1961, 1962], y: '1961–1962', t: '“Escolhemos ir à Lua”', nopin: 1,
  beats: [
   { t: 'Semanas depois do voo de Gagarin, em 25 de maio de 1961, o presidente americano John Kennedy pediu ao Congresso dinheiro para levar um homem à Lua antes do fim da década, e trazê-lo de volta em segurança.', cam: [-88, 33, 7], at: [-77.04, 38.9], s: 'r' },
   { t: 'Em 1962, num discurso em Houston, no Texas, ele disse que os americanos escolhiam ir à Lua “não porque é fácil, mas porque é difícil”. Em Houston ficou o centro de controle das missões.', at: [-95.09, 29.56], s: 'l', img: { i: 0 } },
   { np: 1, t: 'O programa Apollo chegou a reunir cerca de 400 mil pessoas, entre funcionários da NASA, a agência espacial, e de milhares de empresas. Em Huntsville, no Alabama, von Braun projetava o foguete gigante Saturno V, que partiria do cabo Canaveral, na Flórida.', at: [-86.6, 34.73], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/lua/kennedy.jpg', fr: 'foto', tl: 'Kennedy em Houston', c: 'O presidente John Kennedy discursa na Universidade Rice, em Houston, em 12 de setembro de 1962.', a: 'NASA, 1962 · domínio público, via Wikimedia Commons' }],
  cam: [-88, 33, 7],
  hl: [{ id: 'USA', k: 'r' }],
  marks: [{ p: [-77.04, 38.9], n: 'Washington', k: 'cap', at: 'r' }, { p: [-95.09, 29.56], n: 'Houston, controle das missões', k: 'star', at: 'l', b: 1 }, { p: [-86.6, 34.73], n: 'Huntsville', k: 'city', at: 'l', b: 2 }, { p: [-80.6, 28.57], n: 'Cabo Canaveral', k: 'star', at: 'r', b: 2 }]
 },
 {
  tt: [1963, 1966], y: '1963–1966', hist: 1960, t: 'Os soviéticos na frente', nopin: 1,
  beats: [
   { t: 'Os soviéticos continuaram a chegar primeiro. Em 1963, Valentina Tereshkova foi a primeira mulher no espaço. Em março de 1965, Alexei Leonov saiu da nave e flutuou no espaço, preso por um cabo, por cerca de doze minutos.', cam: [63, 45, 4], at: [63.3, 45.92], s: 'r', img: { i: 0 } },
   { t: 'Quem comandava o programa soviético era o engenheiro Sergei Korolev, mas o nome dele era segredo de Estado. Ele morreu em janeiro de 1966, depois de uma cirurgia, e só então o mundo soube quem ele era.', at: [37.62, 55.75], s: 'r', img: { off: 1 } },
   { np: 1, t: 'Enquanto isso, as naves americanas Gemini, com dois astronautas, treinaram as manobras necessárias para ir à Lua: ficar dias no espaço e encontrar outra nave em órbita.', cam: [-30, 40, 1.6], at: [-80.6, 28.57], s: 'r' }
  ],
  img: [{ f: 'img/lua/leonov.jpg', fr: 'foto', tl: 'Alexei Leonov', c: 'O cosmonauta Alexei Leonov, o primeiro a sair de uma nave no espaço, em 1965. Esta foto é de 1974.', a: 'NASA, 1974 · domínio público, via Wikimedia Commons' }],
  cam: [63, 45, 4],
  marks: [{ p: [63.3, 45.92], n: 'Baikonur', k: 'star', at: 'r' }, { p: [37.62, 55.75], n: 'Moscou', k: 'cap', at: 'r', b: 1 }, { p: [-80.6, 28.57], n: 'Cabo Canaveral', k: 'star', at: 'r', b: 2 }]
 },
 {
  tt: [1967, 1967], y: '1967', t: 'O ano das tragédias', nopin: 1,
  beats: [
   { t: 'Em 27 de janeiro de 1967, num ensaio no cabo Canaveral, um incêndio tomou a cápsula da Apollo 1. Os três astronautas, Gus Grissom, Ed White e Roger Chaffee, morreram em poucos minutos. A cabine estava cheia de oxigênio puro, e a porta não abria rápido.', cam: [-80.6, 28.57, 30], at: [-80.6, 28.57], s: 'r', img: { i: 0 } },
   { t: 'Três meses depois, em 24 de abril, a nave soviética Soyuz 1 voltava do espaço quando o paraquedas falhou. Ela caiu perto da cidade de Orsk, e o cosmonauta Vladimir Komarov morreu.', cam: [58, 50, 5], at: [59.55, 51.36], s: 'r', img: { off: 1 } },
   { np: 1, t: 'Os dois programas pararam por mais de um ano para mudar as naves. A corrida continuou, mas ficou claro o tamanho do perigo.', cam: [-10, 40, 1.3], at: [-80.6, 28.57], s: 'r' }
  ],
  img: [{ f: 'img/lua/apollo1.jpg', fr: 'foto', tl: 'A tripulação da Apollo 1', c: 'Gus Grissom, Ed White e Roger Chaffee num treino dentro da cápsula, em janeiro de 1967, dias antes do incêndio.', a: 'NASA, 1967 · domínio público, via Wikimedia Commons' }],
  cam: [-80.6, 28.57, 30],
  marks: [{ p: [-80.6, 28.57], n: 'Apollo 1', k: 'town', at: 'r' }, { p: [59.55, 51.36], n: 'Queda da Soyuz 1', k: 'town', at: 'r', b: 1 }]
 },
 {
  tt: [1968, 1968], y: 'dezembro de 1968', t: 'A Terra vista da Lua', nopin: 1,
  beats: [
   { t: 'Em 21 de dezembro de 1968, a Apollo 8 partiu do cabo Canaveral com três astronautas. Pela primeira vez, seres humanos saíram da órbita da Terra e viajaram até a Lua, a uns 380 mil quilômetros.', cam: [-60, 25, 1.6], at: [-80.6, 28.57], s: 'r' },
   { t: 'Na véspera do Natal, eles deram dez voltas em torno da Lua. Numa delas, o astronauta Bill Anders fotografou a Terra surgindo no horizonte lunar. A foto, chamada “Nascer da Terra”, ficou famosa no mundo inteiro.', at: [-80.6, 28.57], s: 'r', img: { i: 0 } },
   { np: 1, t: 'A cápsula voltou em 27 de dezembro e caiu no oceano Pacífico, onde um navio americano resgatou os astronautas. Faltava só pousar.', cam: [-160, 15, 3], at: [-165.0, 8.1], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/lua/nascerdaterra.jpg', fr: 'foto', tl: 'Nascer da Terra', c: 'A Terra surge no horizonte da Lua, numa foto de Bill Anders da Apollo 8, em 24 de dezembro de 1968.', a: 'Bill Anders, NASA, 1968 · domínio público, via Wikimedia Commons' }],
  cam: [-60, 25, 1.6],
  marks: [{ p: [-80.6, 28.57], n: 'Cabo Canaveral', k: 'star', at: 'l' }, { p: [-165.0, 8.1], n: 'Volta da Apollo 8', k: 'star', at: 'r', b: 2 }]
 },
 {
  tt: [1969, 1969], y: '16 a 21 de julho de 1969', t: 'A Apollo 11',
  dec: { b: 1, t: 'Pousar com o tanque no fim?', quem: 'Neil Armstrong, 20 de julho de 1969, a poucas centenas de metros da Lua',
   c: 'O computador do módulo disparou alarmes durante a descida, mas o controle em Houston mandou seguir. Agora você olha pela janela: o piloto automático está levando a nave para um campo de pedras do tamanho de carros. O combustível está acabando.',
   o: [{ t: 'Desistir e voltar para a órbita', r: 'É seguro, mas a nave não consegue tentar de novo: a missão acaba sem pouso.' },
    { t: 'Confiar no piloto automático', r: 'Ele funcionou até aqui, mas não enxerga pedras. Se uma perna do módulo tombar, vocês não voltam.' },
    { t: 'Assumir o controle e procurar um lugar plano', r: 'Cada segundo de voo gasta o combustível que falta.' }],
   a: 2, w: 'Armstrong assumiu o controle, passou por cima das pedras e pousou com menos de um minuto de combustível antes da hora de desistir.', f: 'NASA, Apollo 11 Lunar Surface Journal' }, nopin: 1,
  beats: [
   { t: 'Em 16 de julho de 1969, o Saturno V, um foguete da altura de um prédio de 36 andares, decolou do cabo Canaveral com Neil Armstrong, Buzz Aldrin e Michael Collins. Quatro dias depois, chegaram à Lua.', cam: [-80.6, 28.57, 30], at: [-80.6, 28.57], s: 'r', img: { i: 0 } },
   { t: 'Collins ficou em órbita na nave Columbia. Armstrong e Aldrin desceram no módulo lunar Eagle e pousaram numa planície chamada mar da Tranquilidade, com pouco combustível de sobra.', at: [-80.6, 28.57], s: 'r', img: { i: 1 } },
   { np: 1, t: 'Na hora em que Armstrong desceu a escada, a Lua estava no céu da Austrália. Foram as antenas de Honeysuckle Creek e de Parkes que receberam as imagens e as mandaram para o mundo. Armstrong disse: “É um pequeno passo para um homem, um salto gigante para a humanidade.”', cam: [140, -25, 2.4], at: [148.98, -35.58], s: 'r', img: { i: 2 } }
  ],
  img: [{ f: 'img/lua/lancamento.jpg', fr: 'foto', tl: 'A decolagem', c: 'O foguete Saturno V decola com a Apollo 11 do cabo Canaveral, na Flórida, em 16 de julho de 1969.', a: 'NASA, 1969 · domínio público, via Wikimedia Commons' }, { f: 'img/lua/tripulacao.jpg', fr: 'foto', tl: 'Os três da Apollo 11', c: 'Neil Armstrong, Michael Collins e Buzz Aldrin, a tripulação da Apollo 11, em abril de 1969.', a: 'NASA, Centro Johnson, 1969 · domínio público, via Wikimedia Commons' }, { f: 'img/lua/pegada.jpg', fr: 'foto', tl: 'Uma pegada na Lua', c: 'Uma pegada de Buzz Aldrin no solo da Lua, em 20 de julho de 1969.', a: 'Buzz Aldrin, NASA, 1969 · domínio público, via Wikimedia Commons' }],
  cam: [-80.6, 28.57, 30],
  lines: [{ k: 'r', n: 'Para a Lua', v: 'foguete', at: .6, out: 2, p: [[-80.6, 28.57], [-70, 29.5], [-55, 30], [-40, 29]] }],
  marks: [{ p: [-80.6, 28.57], n: 'Cabo Canaveral', k: 'star', at: 'l', out: 2 }, { p: [148.98, -35.58], n: 'Honeysuckle Creek', k: 'star', at: 'r', b: 2 }, { p: [148.26, -33.0], n: 'Parkes', k: 'star', at: 'r', b: 2 }]
 },
 {
  kind: 'epi', y: '1969–2026', t: 'Depois da corrida', nopin: 1,
  beats: [
   { t: 'Em 24 de julho de 1969, a cápsula da Apollo 11 caiu no oceano Pacífico, a sudoeste do Havaí, e o porta-aviões Hornet resgatou os astronautas. Até 1972, outras cinco missões pousaram, e doze homens andaram na Lua.', cam: [-160, 15, 3], at: [-169.15, 13.32], s: 'r', img: { i: 0 } },
   { t: 'O foguete lunar soviético, o N1, explodiu nos quatro testes, um deles em Baikonur, duas semanas antes da Apollo 11. Os soviéticos desistiram de pousar pessoas na Lua. Em 1975, uma nave americana e uma soviética se uniram em órbita, e Leonov apertou a mão dos americanos.', cam: [63, 45, 4], at: [63.3, 45.92], s: 'r', img: { off: 1 } },
   { t: 'Em abril de 2026, depois de mais de cinquenta anos, quatro astronautas da missão americana Artemis II deram a volta na Lua e voltaram à Terra no Pacífico, perto de San Diego. A China anunciou que quer levar pessoas à Lua até 2030.', cam: [-118, 30, 6], at: [-118.0, 32.6], s: 'r', img: { i: 1 } },
   { ask: 1 },
   { np: 1, t: 'Estados Unidos e União Soviética disputaram a Lua por causa da Guerra Fria: chegar primeiro mostrava ao mundo qual dos dois sistemas era mais capaz, e os foguetes eram também armas.', cam: [-20, 30, 1.4], at: [-77.04, 38.9], s: 'r', img: { off: 1 } },
   { t: 'Os soviéticos venceram as primeiras etapas, mas os americanos chegaram à Lua primeiro. Segundo os historiadores, ajudaram o enorme orçamento do Apollo, o trabalho de centenas de milhares de pessoas e o sucesso do Saturno V, enquanto o programa soviético se dividia, perdia Korolev e via o N1 falhar.', at: [-80.6, 28.57], s: 'r' }
  ],
  img: [{ f: 'img/lua/hornet.jpg', fr: 'foto', tl: 'A volta da Apollo 11', c: 'A cápsula da Apollo 11 é içada para o porta-aviões Hornet, no Pacífico, em 24 de julho de 1969.', a: 'NASA, 1969 · domínio público, via Wikimedia Commons' }, { f: 'img/lua/artemis.jpg', fr: 'foto', tl: 'A tripulação da Artemis II', c: 'Christina Koch, Victor Glover, Reid Wiseman e Jeremy Hansen, a tripulação da Artemis II, que deu a volta na Lua em abril de 2026.', a: 'Josh Valcarcel, NASA, 2023 · domínio público, via Wikimedia Commons' }],
  quiz: [
   { q: 'Por que a ida ao espaço preocupava tanto os dois países na Guerra Fria?', o: ['Porque um foguete capaz de chegar ao espaço também podia levar uma bomba atômica ao outro lado do mundo', 'Porque a Lua tinha petróleo', 'Porque o espaço era território da ONU'], a: 0, e: 'Os mesmos foguetes serviam para lançar satélites e para atacar, e o sucesso no espaço também dava prestígio.' },
   { q: 'Por que Kennedy decidiu mandar americanos à Lua?', o: ['Porque os soviéticos já tinham pousado lá', 'Porque os soviéticos estavam na frente, com o Sputnik e Gagarin, e os Estados Unidos queriam uma vitória que todos vissem', 'Porque a NASA já tinha um foguete pronto em 1961'], a: 1, e: 'O pedido ao Congresso veio semanas depois do voo de Gagarin, quando os Estados Unidos pareciam atrás.' },
   { q: 'Por que as imagens dos primeiros passos chegaram ao mundo pela Austrália?', o: ['Porque a NASA tinha sede lá', 'Porque Armstrong era australiano', 'Porque naquela hora a Lua estava no céu da Austrália, e as antenas de lá podiam captá-la'], a: 2, e: 'As antenas precisam “ver” a Lua; com a Terra girando, cabia a uma estação diferente em cada hora.' }
  ],
  cam: [-160, 15, 3],
  marks: [{ p: [-169.15, 13.32], n: 'Volta da Apollo 11', k: 'star', at: 'r', out: 1 }, { p: [63.3, 45.92], n: 'Baikonur: explosões do N1', k: 'town', at: 'r', b: 1, out: 2 }, { p: [-118.0, 32.6], n: 'Volta da Artemis II, 2026', k: 'star', at: 'l', b: 2, out: 4 }, { p: [-77.04, 38.9], n: 'Washington', k: 'cap', at: 'r', b: 4 }, { p: [37.62, 55.75], n: 'Moscou', k: 'cap', at: 'r', b: 4 }, { p: [-80.6, 28.57], n: 'Cabo Canaveral', k: 'star', at: 'l', b: 5 }],
  hl: [{ id: 'USA', k: 'r', b: 4 }, { id: 'RUS', k: 's', b: 4 }]
 }
 ]
},
/* Chernobyl: números de vítimas de longo prazo são muito discutidos e aparecem como estimativas. Situação do arco de proteção conferida na web em dezembro de 2026 (relatório da AIEA de dezembro de 2025). */
{
 id: 'chernobyl', cover: 'img/capas/chernobyl.jpg', thumb: 'img/capas/chernobyl-p.jpg', group: 'Desastres', y0: 1986, lay: ['rios'],
 som: ['misterio', 'calmo', 'tenso', 'triste', 'triste', 'tenso', 'tenso', 'triste', 'calmo', 'misterio'],
 title: 'Chernobyl',
 period: '26 abr. 1986',
 place: 'Pripyat, Ucrânia',
 lead: 'Um teste noturno numa usina nuclear soviética terminou na explosão de um reator. A nuvem radioativa cruzou a Europa, e uma cidade inteira foi abandonada.',
 ask: 'Como um teste numa usina terminou no pior acidente nuclear da história, e por que uma região inteira continua vazia?',
 pin: { p: [30.0997, 51.3894], n: 'Usina de Chernobyl' },
 legend: { s: 'Contaminação e perigo', r: 'União Soviética', o: 'Zona de exclusão' },
 sources: 'Serhii Plokhy, _Chernobyl: history of a tragedy_ (2018); Adam Higginbotham, _Meia-noite em Chernobyl_ (2019); AIEA, INSAG-7 (1992); UNSCEAR, relatórios de 2000 e 2008; OMS, _Health effects of the Chernobyl accident_ (2006); AIEA, comunicados sobre o arco de proteção (2025); reportagens da Reuters e da AP (2022–2025).',
 steps: [
 {
  kind: 'intro', y: '26 de abril de 1986', t: 'Uma noite de abril', nopin: 1,
  beats: [
   { t: 'À 1h23 da madrugada de 26 de abril de 1986, o reator número 4 da usina nuclear de Chernobyl explodiu. A usina ficava no norte da Ucrânia, que na época fazia parte da União Soviética.', cam: [30.6, 50.9, 60], at: [30.0997, 51.3894], s: 'r' },
   { t: 'Foi o pior acidente nuclear da história. Hoje, quase quarenta anos depois, uma área em volta da usina do tamanho de um país pequeno continua quase sem moradores. Segundo os relatos, a roda-gigante da cidade vizinha nunca chegou a funcionar para o público.', cam: [30.1, 51.35, 300], at: [30.054, 51.405], s: 'r', img: { i: 0 } },
   { ask: 1 }
  ],
  img: [{ f: 'img/chernobyl/roda.jpg', fr: 'foto', tl: 'A roda-gigante de Pripyat', c: 'A roda-gigante do parque de diversões de Pripyat, que seria inaugurado em 1º de maio de 1986, cinco dias depois do acidente. A cidade foi esvaziada antes.', a: 'Hnapel, 2018 · CC BY-SA 4.0, via Wikimedia Commons' }],
  cam: [30.6, 50.9, 60],
  hl: [{ id: 'UKR', k: 'r' }],
  zones: [{ c: [30.0997, 51.3894], r: .27, k: 'o', n: '', b: 1 }],
  marks: [{ p: [30.0997, 51.3894], n: 'Usina de Chernobyl', k: 'star', at: 'r' }, { p: [30.52, 50.45], n: 'Kiev', k: 'cap', at: 'r', out: 1 }, { p: [30.054, 51.405], n: 'Pripyat', k: 'city', at: 't', b: 1 }]
 },
 {
  tt: [1970, 1986], y: '1970–1986', hist: 1960, t: 'A cidade da usina', nopin: 1,
  beats: [
   { t: 'A União Soviética começou a construir a usina em 1970, à beira do rio Pripyat, uns 100 quilômetros ao norte de Kiev, a capital da Ucrânia. Ela tinha quatro reatores, que produziam eletricidade a partir da energia do urânio.', cam: [30.4, 51.0, 40], at: [30.0997, 51.3894], s: 'r' },
   { t: 'Para os trabalhadores, foi construída uma cidade nova, Pripyat, a 3 quilômetros da usina. Em 1986, viviam lá cerca de 50 mil pessoas, muitas delas jovens casais com filhos. Era uma cidade moderna para os padrões soviéticos.', cam: [30.08, 51.39, 450], at: [30.054, 51.405], s: 'l', img: { i: 0 } },
   { np: 1, t: 'Os reatores eram de um tipo soviético chamado RBMK. Ele tinha defeitos de projeto conhecidos por alguns especialistas, mas não pelos operadores das usinas.', at: [30.0997, 51.3894], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/chernobyl/placa.jpg', fr: 'foto', tl: 'Pripyat, 1970', c: 'O letreiro na entrada de Pripyat, com o ano de fundação da cidade, 1970, fotografado em 2010.', a: 'AIEA (IAEA Imagebank), 2010 · CC BY-SA 2.0, via Wikimedia Commons' }],
  cam: [30.4, 51.0, 40],
  marks: [{ p: [30.0997, 51.3894], n: 'Usina de Chernobyl', k: 'star', at: 'r' }, { p: [30.52, 50.45], n: 'Kiev', k: 'cap', at: 'r', out: 1 }, { p: [30.054, 51.405], n: 'Pripyat', k: 'city', at: 't', b: 1 }]
 },
 {
  tt: [1986, 1986], y: '25 e 26 de abril de 1986', t: 'O teste que deu errado', nopin: 1,
  beats: [
   { t: 'Na noite de 25 para 26 de abril, a equipe do reator 4 fazia um teste de segurança: queria saber se, num corte de energia, as turbinas ainda girando conseguiriam alimentar as bombas de água por alguns segundos.', cam: [30.09, 51.39, 900], at: [30.0997, 51.3894], s: 'r' },
   { t: 'O teste começou atrasado, com o reator em potência muito baixa e instável, e várias regras de segurança foram desrespeitadas. Quando a equipe tentou desligar o reator, um defeito das barras de controle fez a potência disparar em segundos.', at: [30.0997, 51.3894], s: 'r' },
   { np: 1, t: 'Duas explosões arrancaram a enorme tampa de aço e concreto do reator e espalharam pedaços de combustível radioativo em volta. Por anos, o governo culpou só os operadores. Uma investigação internacional de 1992 deu peso maior aos defeitos do projeto.', at: [30.0997, 51.3894], s: 'r', img: { i: 0 } }
  ],
  img: [{ f: 'img/chernobyl/reator.jpg', fr: 'foto', tl: 'O reator destruído', c: 'O prédio do reator 4 de Chernobyl, destruído pelas explosões, numa foto aérea de 1986.', a: 'AIEA (IAEA Imagebank), acervo ucraniano, 1986 · CC BY-SA 2.0, via Wikimedia Commons' }],
  cam: [30.09, 51.39, 900],
  marks: [{ p: [30.0997, 51.3894], n: 'Reator 4', k: 'volcano', at: 't' }]
 },
 {
  tt: [1986, 1986], y: 'abril a julho de 1986', t: 'Os primeiros a chegar', nopin: 1,
  beats: [
   { t: 'Bombeiros da usina e de Pripyat chegaram em minutos para apagar o fogo no teto. Quase ninguém sabia que o reator estava aberto. Eles trabalharam sem nenhuma proteção contra a radiação, uma energia invisível que destrói as células do corpo.', cam: [30.09, 51.39, 600], at: [30.0997, 51.3894], s: 'r' },
   { t: 'Dois trabalhadores morreram naquela noite. Nos meses seguintes, 134 bombeiros e funcionários tiveram a doença aguda da radiação, e 28 deles morreram, a maioria num hospital de Moscou, para onde foram levados de avião.', cam: [34, 53.5, 6], at: [37.62, 55.75], s: 'r' },
   { np: 1, t: 'Eles não tinham escolhido estar ali naquela noite. Muitos eram jovens, com pouco mais de vinte anos, e os nomes deles estão hoje em memoriais na Ucrânia e na Rússia.', at: [37.62, 55.75], s: 'r' }
  ],
  cam: [30.09, 51.39, 600],
  lines: [{ k: 's', n: 'Feridos levados para Moscou', v: 'aviao', at: .5, b: 1, p: [[30.0997, 51.3894], [32.5, 53], [35, 54.6], [37.62, 55.75]] }],
  marks: [{ p: [30.0997, 51.3894], n: 'Reator 4', k: 'volcano', at: 't' }, { p: [37.62, 55.75], n: 'Moscou, Hospital nº 6', k: 'church', at: 'r', b: 1 }]
 },
 {
  tt: [1986, 1986], y: '27 de abril de 1986', t: 'Três dias que viraram para sempre',
  dec: { b: 0, t: 'Quando esvaziar a cidade?', quem: 'Comissão do governo soviético em Pripyat, 26 de abril de 1986',
   c: 'O reator explodiu de madrugada. A 3 km dali, 50 mil pessoas passam o sábado na rua, sem saber de nada. A radiação sobe, mas ainda está abaixo do limite que obriga a evacuar. Os cientistas da comissão pressionam; outros têm medo do pânico.',
   o: [{ t: 'Retirar todos nesta noite', r: 'Cada hora a menos ali reduz a dose de radiação. Mas seriam 50 mil pessoas no escuro, sem ônibus suficientes na cidade.' },
    { t: 'Preparar os ônibus e retirar todos amanhã', r: 'Dá tempo de organizar. Mas as crianças passam mais uma manhã brincando na rua, se ninguém avisar.' },
    { t: 'Esperar e ver se a radiação baixa', r: 'Evita o pânico e a vergonha. Se a radiação não baixar, o dano já estará feito.' }],
   a: 1, w: 'Mais de mil ônibus foram reunidos durante a noite, mas a retirada só começou no começo da tarde do dia 27. Até lá, a maioria dos moradores não foi avisada do perigo.', f: 'Documentos do Partido Comunista da Ucrânia (Wilson Center, Digital Archive); relatos de Valery Legasov' }, nopin: 1,
  beats: [
   { t: 'Em Pripyat, no dia 26, a vida seguiu quase normal: crianças foram à escola e houve casamentos. Só na tarde do dia 27, 36 horas depois da explosão, mais de mil ônibus levaram todos os moradores.', cam: [30.08, 51.39, 450], at: [30.054, 51.405], s: 'l', img: { i: 0 } },
   { t: 'O aviso dizia que seria só por três dias. Por isso, as pessoas deixaram quase tudo em casa. Ninguém voltou para morar.', at: [30.054, 51.405], s: 'l' },
   { np: 1, t: 'Nos dias seguintes, o governo esvaziou uma área de 30 quilômetros em volta da usina, incluindo a cidade de Chernobyl, que deu nome à usina. Em 1986, cerca de 116 mil pessoas foram retiradas. Nos anos seguintes, mais de 200 mil tiveram de se mudar na Ucrânia, na Belarus e na Rússia.', cam: [30.2, 51.3, 120], at: [30.22, 51.27], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/chernobyl/pripyat.jpg', fr: 'foto', tl: 'Pripyat hoje', c: 'Pripyat vista do alto de um prédio de 16 andares, em 2009: prédios vazios no meio do mato. Ao fundo, a usina.', a: 'Matti Paavonen, 2009 · CC BY-SA 3.0, via Wikimedia Commons' }],
  cam: [30.08, 51.39, 450],
  zones: [{ c: [30.0997, 51.3894], r: .27, k: 'o', n: 'Zona de 30 km', b: 2 }],
  marks: [{ p: [30.054, 51.405], n: 'Pripyat', k: 'town', at: 't' }, { p: [30.0997, 51.3894], n: 'Usina', k: 'star', at: 'r' }, { p: [30.22, 51.27], n: 'Chernobyl (cidade)', k: 'town', at: 'l', b: 2 }]
 },
 {
  tt: [1986, 1986], y: 'abril e maio de 1986', t: 'A nuvem que a Suécia viu', nopin: 1,
  beats: [
   { t: 'Por dez dias, o reator queimou e soltou poeira radioativa no ar. O vento levou a primeira nuvem para o norte, sobre a Belarus, a vizinha que recebeu a maior parte da contaminação.', cam: [25, 56, 4.5], at: [27.56, 53.9], s: 'r' },
   { t: 'Na manhã de 28 de abril, na usina sueca de Forsmark, a mais de mil quilômetros, os alarmes de radiação dispararam nas roupas dos funcionários. A Suécia descobriu que a radiação vinha da União Soviética, e o governo soviético teve de admitir o acidente naquela noite.', at: [18.17, 60.4], s: 'r', img: { i: 0 } },
   { np: 1, t: 'Depois, com a mudança do vento, a poeira caiu também sobre a Polônia, a Alemanha, a Áustria, a Itália e outros países. Em vários deles, foi proibido vender leite, verduras e carne de certas regiões.', cam: [20, 50, 3.4], at: [16.37, 48.2], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/chernobyl/satelite.jpg', fr: 'foto', tl: 'Visto do espaço', c: 'A primeira imagem pública do acidente, feita pelo satélite francês SPOT-1 em 1º de maio de 1986: a usina fica à direita, ao lado do lago de resfriamento.', a: 'CNES, satélite SPOT-1, 1986 · Licence Ouverte, via Wikimedia Commons' }],
  cam: [25, 56, 4.5],
  hl: [{ id: 'BLR', k: 's' }, { id: 'POL', k: 's', b: 2 }, { id: 'DEU', k: 's', b: 2 }, { id: 'AUT', k: 's', b: 2 }, { id: 'ITA', k: 's', b: 2 }],
  lines: [{ k: 'd', n: 'Primeira nuvem (aproximada)', at: .55, p: [[30.1, 51.39], [28.5, 53.5], [25, 56.5], [21, 59], [18.17, 60.4]] }, { k: 'd', n: 'Nuvens seguintes', at: .5, b: 2, p: [[30.1, 51.39], [24, 50.5], [18, 49.5], [13, 47.8], [11, 45]] }],
  marks: [{ p: [30.0997, 51.3894], n: 'Chernobyl', k: 'volcano', at: 'r' }, { p: [18.17, 60.4], n: 'Forsmark, Suécia', k: 'star', at: 'r', b: 1 }, { p: [27.56, 53.9], n: 'Minsk', k: 'cap', at: 'r' }]
 },
 {
  tt: [1986, 1990], y: '1986–1990', t: 'Os liquidadores', nopin: 1,
  beats: [
   { t: 'Para apagar o reator, helicópteros jogaram sobre ele milhares de toneladas de areia, argila, chumbo e boro. Os pilotos passavam segundos sobre a boca do reator, recebendo muita radiação.', cam: [30.09, 51.39, 600], at: [30.0997, 51.3894], s: 'r', img: { i: 0 } },
   { t: 'Soldados, mineiros e trabalhadores de toda a União Soviética foram mandados para a limpeza: os liquidadores. Entre 1986 e 1990, foram cerca de 600 mil pessoas, segundo as estimativas. No teto da usina, homens corriam por menos de um minuto para jogar fora pedaços de grafite radioativo.', at: [30.0997, 51.3894], s: 'r' },
   { np: 1, t: 'Em novembro de 1986, o reator foi fechado dentro de um enorme caixão de concreto e aço, o sarcófago. Ele foi feito às pressas, para durar uns trinta anos.', at: [30.0997, 51.3894], s: 'r', img: { i: 1 } }
  ],
  img: [{ f: 'img/chernobyl/helicoptero.jpg', fr: 'foto', tl: 'Um helicóptero sobre a usina', c: 'Um helicóptero espalha líquido de descontaminação perto do reator 4, em 13 de junho de 1986.', a: 'AIEA (IAEA Imagebank), acervo ucraniano, 1986 · CC BY-SA 2.0, via Wikimedia Commons' }, { f: 'img/chernobyl/sarcofago.jpg', fr: 'foto', tl: 'O sarcófago', c: 'O sarcófago de concreto em volta do reator 4 e o memorial aos que o construíram, em 2009.', a: 'Matti Paavonen, 2009 · CC BY-SA 3.0, via Wikimedia Commons' }],
  cam: [30.09, 51.39, 600],
  marks: [{ p: [30.0997, 51.3894], n: 'Reator 4', k: 'volcano', at: 't' }]
 },
 {
  tt: [1986, 2006], y: '1986–2006', t: 'O preço', nopin: 1,
  beats: [
   { t: 'Muitas crianças beberam leite com iodo radioativo nas primeiras semanas. Na Ucrânia, na Belarus e na Rússia, milhares delas tiveram depois câncer de tireoide, que na maioria dos casos foi tratado com sucesso.', cam: [30, 52, 12], at: [30.98, 52.44], s: 'r' },
   { t: 'Quantas pessoas morreram por causa do acidente ainda é discutido. A Organização Mundial da Saúde estimou que até 4 mil mortes por câncer poderiam acontecer entre os mais expostos; outros estudos chegam a números bem maiores.', at: [30.0997, 51.3894], s: 'r', img: { i: 0 } },
   { np: 1, t: 'O acidente também abalou a confiança no governo soviético, que tinha escondido o perigo. Em 1991, a União Soviética acabou, e a Ucrânia ficou independente com a zona contaminada dentro do seu território.', cam: [30.6, 50.9, 30], at: [30.52, 50.45], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/chernobyl/floresta.jpg', fr: 'foto', tl: 'A Floresta Vermelha', c: 'Árvores secas na Floresta Vermelha, perto da usina, em 2019. Em 1986, os pinheiros dali morreram e ficaram avermelhados com a radiação.', a: 'ArticCynda, 2019 · CC BY-SA 4.0, via Wikimedia Commons' }],
  cam: [30, 52, 12],
  hl: [{ id: 'BLR', k: 's' }, { id: 'UKR', k: 'r', b: 2 }],
  zones: [{ c: [30.4, 51.9], r: .9, k: 's', n: 'Áreas mais contaminadas (aproximadas)', out: 2 }],
  marks: [{ p: [30.98, 52.44], n: 'Gomel', k: 'city', at: 'r', out: 2 }, { p: [30.0997, 51.3894], n: 'Chernobyl', k: 'volcano', at: 'l' }, { p: [30.52, 50.45], n: 'Kiev', k: 'cap', at: 'r', b: 2 }]
 },
 {
  tt: [1986, 2026], y: '1986–hoje', t: 'A zona de exclusão', nopin: 1,
  beats: [
   { t: 'Sem gente, a zona de exclusão virou uma reserva natural sem querer. Lobos, alces, javalis e ursos voltaram. Em 1998, foram soltos ali cavalos-de-przewalski, uma espécie selvagem ameaçada.', cam: [30.0, 51.35, 120], at: [29.8, 51.5], s: 'l', img: { i: 0 } },
   { t: 'A radiação ainda é alta em alguns pontos, e os animais carregam parte dela. Mas, segundo os cientistas, a ausência de pessoas pesou mais para a vida selvagem do que a radiação.', at: [29.8, 51.5], s: 'l', img: { off: 1 } },
   { np: 1, t: 'Em 2016, um arco gigante de aço, o Novo Confinamento Seguro, foi deslizado por cima do velho sarcófago, para guardar o reator por cem anos. Foi pago por dezenas de países.', cam: [30.09, 51.39, 900], at: [30.0997, 51.3894], s: 'r', img: { i: 1 } }
  ],
  img: [{ f: 'img/chernobyl/cavalos.jpg', fr: 'foto', tl: 'Cavalos na zona', c: 'Cavalos-de-przewalski na zona de exclusão de Chernobyl, em 2022.', a: 'Quintin Soloviev, 2022 · CC BY 4.0, via Wikimedia Commons' }, { f: 'img/chernobyl/arco.jpg', fr: 'foto', tl: 'O novo arco', c: 'O Novo Confinamento Seguro, o arco de aço que cobre o reator 4, em agosto de 2016.', a: 'Cls14, 2016 · CC BY-SA 4.0, via Wikimedia Commons' }],
  cam: [30.0, 51.35, 120],
  zones: [{ c: [30.0997, 51.3894], r: .27, k: 'o', n: 'Zona de exclusão', out: 2 }],
  marks: [{ p: [30.0997, 51.3894], n: 'Novo Confinamento Seguro', k: 'star', at: 'r', b: 2 }]
 },
 {
  kind: 'epi', y: '2022–2026', t: 'A guerra chega à usina', nopin: 1,
  beats: [
   { t: 'Em 24 de fevereiro de 2022, no primeiro dia da invasão russa da Ucrânia, tropas russas vindas da Belarus tomaram a usina. Ficaram até o fim de março e cavaram trincheiras na Floresta Vermelha, um dos lugares mais contaminados.', cam: [30.2, 51.7, 40], at: [30.0997, 51.3894], s: 'r' },
   { t: 'Em 14 de fevereiro de 2025, um drone atingiu o arco de proteção e abriu um buraco no teto. Segundo a Agência Internacional de Energia Atômica, não houve vazamento de radiação, mas o arco perdeu a função principal de isolar o reator. Consertos começaram a ser planejados para 2026.', cam: [30.09, 51.39, 900], at: [30.0997, 51.3894], s: 'r', img: { i: 0 } },
   { ask: 1 },
   { np: 1, t: 'O acidente aconteceu porque um reator com defeitos de projeto foi operado num teste mal planejado, com regras de segurança desrespeitadas, num país que escondia os riscos dos próprios técnicos.', at: [30.0997, 51.3894], s: 'r', img: { off: 1 } },
   { t: 'E a região continua vazia porque parte da poeira radioativa, como o césio, leva décadas para perder a força, e alguns elementos levam milhares de anos. Partes da zona vão continuar perigosas para morar por muito tempo.', cam: [30.0, 51.35, 120], at: [30.054, 51.405], s: 'l' }
  ],
  img: [{ f: 'img/chernobyl/arco.jpg', fr: 'foto', tl: 'O arco de proteção', c: 'O arco do Novo Confinamento Seguro, atingido por um drone em fevereiro de 2025. A foto é de 2016.', a: 'Cls14, 2016 · CC BY-SA 4.0, via Wikimedia Commons' }],
  quiz: [
   { q: 'Por que a explosão aconteceu?', o: ['Porque um terremoto atingiu a usina', 'Porque o reator tinha defeitos de projeto e foi operado num teste arriscado, desrespeitando regras de segurança', 'Porque a usina foi bombardeada'], a: 1, e: 'A combinação de um projeto perigoso com um teste mal conduzido fez a potência disparar em segundos.' },
   { q: 'Por que o mundo soube do acidente pela Suécia?', o: ['Porque os alarmes de uma usina sueca detectaram a radiação trazida pelo vento, e o governo soviético não tinha avisado ninguém', 'Porque a usina era sueca', 'Porque jornalistas suecos estavam em Pripyat'], a: 0, e: 'Só depois do alerta sueco, em 28 de abril, a União Soviética admitiu o acidente.' },
   { q: 'Por que Pripyat nunca foi reocupada?', o: ['Porque a cidade foi destruída pela explosão', 'Porque o governo vendeu a cidade', 'Porque a contaminação radioativa demora décadas ou mais para diminuir'], a: 2, e: 'Elementos como o césio levam décadas para perder a força, e outros, muito mais.' }
  ],
  cam: [30.2, 51.7, 40],
  hl: [{ id: 'BLR', k: 's', out: 1 }, { id: 'UKR', k: 'r', out: 1 }],
  lines: [{ k: 's', n: 'Tropas russas, 2022', v: 'tropa', at: .5, out: 1, p: [[29.9, 52.3], [30.0, 51.9], [30.08, 51.5], [30.0997, 51.3894]] }],
  marks: [{ p: [30.0997, 51.3894], n: 'Usina de Chernobyl', k: 'battle', at: 'r' }, { p: [30.03, 51.385], n: 'Floresta Vermelha', k: 'town', at: 'b', out: 1 }, { p: [30.054, 51.405], n: 'Pripyat', k: 'town', at: 'l', b: 4 }]
 }
 ]
},
/* Inconfidência Mineira: o que se sabe vem sobretudo dos Autos de Devassa, o processo aberto pela Coroa; os planos dos conjurados são conhecidos pelos depoimentos, dados sob prisão. Não há retrato de Tiradentes feito em vida. */
{
 id: 'inconfidencia', cover: 'img/capas/inconfidencia.jpg', thumb: 'img/capas/inconfidencia-p.jpg', group: 'Brasil', y0: 1789,
 som: ['triste', 'calmo', 'tenso', 'viagem', 'misterio', 'tenso', 'triste', 'triste', 'calmo', 'calmo'],
 title: 'Inconfidência Mineira',
 period: '1789–1792',
 place: 'Minas Gerais',
 lead: 'Em Vila Rica, uma conspiração contra os impostos sobre o ouro foi denunciada antes de começar. Tiradentes foi enforcado no Rio de Janeiro.',
 ask: 'Por que homens ricos de Minas conspiraram contra Portugal, e por que só Tiradentes foi executado?',
 pin: { p: [-43.504, -20.386], n: 'Vila Rica (Ouro Preto)' },
 legend: { r: 'Minas Gerais', s: 'Repressão e castigo', o: 'Planos dos conjurados' },
 sources: 'Kenneth Maxwell, _A devassa da devassa_ (1977); João Pinto Furtado, _O manto de Penélope_ (2002); Autos de Devassa da Inconfidência Mineira (edição da Câmara dos Deputados e do Governo de Minas, 1976–1983); Lilia Schwarcz e Heloisa Starling, _Brasil: uma biografia_ (2015); José Murilo de Carvalho, _A formação das almas_ (1990).',
 steps: [
 {
  kind: 'intro', y: '21 de abril de 1792', t: 'O feriado de 21 de abril', nopin: 1,
  beats: [
   { t: 'Todo 21 de abril é feriado no Brasil. Ele lembra o dia de 1792 em que Joaquim José da Silva Xavier, o Tiradentes, foi enforcado no Rio de Janeiro, condenado por tramar contra o governo de Portugal, que então mandava no Brasil.', cam: [-44, -21.5, 22], at: [-43.18, -22.905], s: 'r', img: { i: 0 } },
   { t: 'A conspiração tinha nascido em Vila Rica, hoje Ouro Preto, a cidade mais rica da capitania de Minas Gerais por causa do ouro. Os portugueses a chamaram de Inconfidência, palavra que quer dizer traição ao rei.', at: [-43.504, -20.386], s: 'r', img: { off: 1 } },
   { ask: 1 }
  ],
  img: [{ f: 'img/inconfidencia/tiradentes.jpg', fr: 'quadro', tl: 'Tiradentes imaginado', c: 'Tiradentes pintado por Oscar Pereira da Silva em 1922, com a corda no pescoço. Não existe nenhum retrato feito em vida: a barba e o cabelo longos são invenção dos pintores do século 19.', a: 'Oscar Pereira da Silva, 1922 · Museu Paulista da USP, domínio público, via Wikimedia Commons' }],
  cam: [-44, -21.5, 22],
  hl: [{ id: 'MG', k: 'r', b: 1 }],
  marks: [{ p: [-43.18, -22.905], n: 'Rio de Janeiro', k: 'cap', at: 'r' }, { p: [-43.504, -20.386], n: 'Vila Rica (Ouro Preto)', k: 'city', at: 'r', b: 1 }]
 },
 {
  tt: [1693, 1780], y: '1693–1780', t: 'A corrida do ouro', nopin: 1,
  beats: [
   { t: 'No fim do século 17, bandeirantes paulistas acharam ouro nos rios das montanhas de Minas. Dezenas de milhares de pessoas correram para lá, e em poucos anos nasceram vilas como Vila Rica, Mariana, Sabará e São João del-Rei.', cam: [-43.9, -20.6, 60], at: [-43.504, -20.386], s: 'r' },
   { t: 'Quem fazia o trabalho pesado eram africanos escravizados, trazidos à força pelo Rio de Janeiro. Eles passavam o dia com água pela cintura, lavando o cascalho dos rios em busca de pepitas. Em 1786, quase metade dos moradores de Minas era de escravizados.', at: [-43.416, -20.378], s: 'r', img: { i: 0 } },
   { np: 1, t: 'O ouro de Minas fez de Portugal, por algumas décadas, um dos reinos mais ricos da Europa. Ele também mudou o centro do Brasil: em 1763, a capital da colônia passou de Salvador para o Rio, o porto por onde o ouro saía.', cam: [-25, 6, 2.0], at: [-9.14, 38.72], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/inconfidencia/lavagem.jpg', fr: 'doc', tl: 'Lavando ouro', c: 'Escravizados lavam cascalho em busca de ouro perto do pico do Itacolomi, ao lado de Vila Rica, numa gravura de Rugendas feita por volta de 1820.', a: 'Johann Moritz Rugendas, c. 1820–1825 · domínio público, via Wikimedia Commons' }],
  cam: [-43.9, -20.6, 60],
  hl: [{ id: 'MG', k: 'r' }],
  lines: [{ k: 's', n: 'O ouro para Lisboa', v: 'nau', at: .5, b: 2, p: [[-43.504, -20.386], [-43.18, -22.905], [-35, -18], [-28, 5], [-20, 25], [-9.14, 38.72]] }],
  marks: [{ p: [-43.504, -20.386], n: 'Vila Rica', k: 'city', at: 't' }, { p: [-43.416, -20.378], n: 'Mariana', k: 'city', at: 'b' }, { p: [-43.806, -19.886], n: 'Sabará', k: 'city', at: 'r' }, { p: [-44.262, -21.136], n: 'São João del-Rei', k: 'city', at: 'l' }, { p: [-9.14, 38.72], n: 'Lisboa', k: 'cap', at: 'l', b: 2 }, { p: [-38.5, -12.97], n: 'Salvador', k: 'city', at: 'r', b: 2 }]
 },
 {
  tt: [1750, 1788], y: '1750–1788', t: 'O quinto e a derrama', nopin: 1,
  beats: [
   { t: 'A Coroa portuguesa ficava com um quinto de todo o ouro: era o imposto chamado quinto. A partir de 1750, Minas tinha de entregar pelo menos 100 arrobas por ano, cerca de 1.500 quilos.', cam: [-43.6, -20.5, 120], at: [-43.504, -20.386], s: 'r', img: { i: 0 } },
   { t: 'Mas o ouro fácil dos rios foi acabando, e as entregas ficaram abaixo da meta. A dívida chegou a centenas de arrobas. Para cobrá-la, a lei previa a derrama: o governo podia dividir o que faltava entre todos os moradores e tomar seus bens.', at: [-43.504, -20.386], s: 'r', img: { off: 1 } },
   { np: 1, t: 'Em 1788, chegou um novo governador, o visconde de Barbacena, com ordens da rainha Maria I de Portugal para cobrar a dívida. Os mais ricos da capitania, que deviam impostos e empréstimos à Coroa, seriam os mais atingidos.', at: [-43.504, -20.386], s: 'r', img: { i: 1 } }
  ],
  img: [{ f: 'img/inconfidencia/vilarica.jpg', fr: 'doc', tl: 'Vila Rica', c: 'Vila Rica, a capital de Minas Gerais, entre os morros, numa gravura de Rugendas de cerca de 1820.', a: 'Johann Moritz Rugendas, c. 1820–1825 · domínio público, via Wikimedia Commons' }, { f: 'img/inconfidencia/maria1.jpg', fr: 'quadro', tl: 'A rainha Maria I', c: 'Maria I, rainha de Portugal de 1777 a 1816, num retrato de 1783 atribuído a Giuseppe Troni.', a: 'Giuseppe Troni (atribuído), 1783 · domínio público, via Wikimedia Commons' }],
  cam: [-43.6, -20.5, 120],
  marks: [{ p: [-43.504, -20.386], n: 'Vila Rica', k: 'city', at: 'r' }]
 },
 {
  tt: [1776, 1788], y: '1776–1788', t: 'Notícias de liberdade', nopin: 1,
  beats: [
   { t: 'Em 1776, as treze colônias inglesas da América do Norte declararam independência e criaram os Estados Unidos, uma república sem rei. A notícia chegou ao Brasil pelos navios e pelos livros, apesar da censura portuguesa.', cam: [-40, 25, 1.6], at: [-75.16, 39.95], s: 'r' },
   { t: 'Muitos filhos de famílias ricas do Brasil estudavam em Coimbra, em Portugal, e em outras cidades da Europa, onde liam autores que criticavam o poder absoluto dos reis. Em 1787, o estudante brasileiro José Joaquim da Maia encontrou-se na França com Thomas Jefferson, embaixador americano, para pedir apoio a uma revolta no Brasil.', cam: [-10, 38, 4], at: [4.36, 43.84], s: 'r' },
   { np: 1, t: 'Jefferson não prometeu nada. Mas um jovem de Vila Rica, José Álvares Maciel, voltou da Europa em 1788 com essas ideias e as levou para as conversas de Minas.', cam: [-30, 0, 1.6], at: [-43.504, -20.386], s: 'r' }
  ],
  cam: [-40, 25, 1.6],
  hl: [{ id: 'USA', k: 'o', out: 1 }],
  lines: [{ k: 'r', n: 'Ideias que atravessaram o mar', v: 'nau', at: .5, b: 2, p: [[-8.43, 40.21], [-15, 30], [-25, 10], [-34, -8], [-39, -17], [-43.18, -22.905]] }],
  marks: [{ p: [-75.16, 39.95], n: 'Filadélfia, 1776', k: 'star', at: 'r', out: 1 }, { p: [-8.43, 40.21], n: 'Coimbra', k: 'church', at: 'l', b: 1 }, { p: [4.36, 43.84], n: 'Nîmes, 1787', k: 'star', at: 'r', b: 1, out: 2 }, { p: [-43.504, -20.386], n: 'Vila Rica', k: 'city', at: 'r', b: 2 }]
 },
 {
  tt: [1788, 1789], y: '1788–1789', t: 'Os conjurados', nopin: 1,
  beats: [
   { t: 'Em Vila Rica, um grupo começou a se reunir: os poetas Cláudio Manuel da Costa e Tomás Antônio Gonzaga, que era juiz, o poeta e minerador Alvarenga Peixoto, padres, fazendeiros e o comandante da tropa da capitania. Vários deles deviam muito dinheiro à Coroa.', cam: [-43.8, -20.9, 70], at: [-43.504, -20.386], s: 'r', img: { i: 0 } },
   { t: 'O mais ativo era o alferes, um posto baixo de oficial, Joaquim José da Silva Xavier. Nascido perto de São João del-Rei, ele também arrancava e tratava dentes; por isso, o apelido Tiradentes. Era o único sem fortuna, e viajava espalhando a ideia de revolta.', at: [-44.18, -21.11], s: 'l' },
   { np: 1, t: 'Pelos depoimentos, o plano era se levantar no dia da derrama e criar uma república, com capital em São João del-Rei e uma universidade em Vila Rica. A bandeira teria o lema em latim “Libertas quae sera tamen”, “liberdade ainda que tardia”. Falou-se em libertar só os escravizados nascidos no Brasil, mas não houve acordo.', at: [-44.262, -21.136], s: 'l', img: { i: 1 } }
  ],
  img: [{ f: 'img/inconfidencia/gonzaga.jpg', fr: 'doc', tl: 'Tomás Antônio Gonzaga', c: 'O poeta e juiz Tomás Antônio Gonzaga, numa gravura do século 19.', a: 'autor desconhecido, século 19 · domínio público, via Wikimedia Commons' }, { f: 'img/inconfidencia/marilia.jpg', fr: 'doc', tl: 'Marília de Dirceu', c: 'Capa de uma edição de 1824 de “Marília de Dirceu”, os poemas de amor de Gonzaga, um dos livros mais lidos da língua portuguesa no século 19.', a: 'Tomás Antônio Gonzaga, edição de Lisboa, 1824 · domínio público, via Wikimedia Commons' }],
  cam: [-43.8, -20.9, 70],
  marks: [{ p: [-43.504, -20.386], n: 'Vila Rica', k: 'city', at: 'r' }, { p: [-44.18, -21.11], n: 'Pombal, onde nasceu Tiradentes', k: 'town', at: 'l', b: 1, out: 2 }, { p: [-44.262, -21.136], n: 'São João del-Rei, a capital planejada', k: 'star', at: 'b', b: 2 }]
 },
 {
  tt: [1789, 1789], y: 'março a julho de 1789', t: 'A denúncia', nopin: 1,
  beats: [
   { t: 'Em 15 de março de 1789, o coronel Joaquim Silvério dos Reis, que também devia muito ao fisco e tinha participado das conversas, contou tudo ao governador. Em troca, recebeu o perdão das suas dívidas.', cam: [-43.6, -20.5, 120], at: [-43.504, -20.386], s: 'r' },
   { t: 'O visconde de Barbacena suspendeu a derrama, e o plano ficou sem o motivo para a revolta. Tiradentes estava no Rio de Janeiro e foi preso lá, em 10 de maio. Em Minas, os outros foram presos nas semanas seguintes.', cam: [-43.8, -21.8, 30], at: [-43.18, -22.905], s: 'r' },
   { np: 1, t: 'Cláudio Manuel da Costa foi levado para a Casa dos Contos, em Vila Rica, onde se cobravam os impostos. Em 4 de julho, foi encontrado morto na cela. A versão oficial foi suicídio; até hoje há dúvidas.', cam: [-43.6, -20.5, 120], at: [-43.504, -20.386], s: 'r', img: { i: 0 } }
  ],
  img: [{ f: 'img/inconfidencia/contos.jpg', fr: 'foto', tl: 'A Casa dos Contos', c: 'A Casa dos Contos, em Ouro Preto, vista do alto em 2026. Ali se recolhiam os impostos, e ali morreu preso Cláudio Manuel da Costa.', a: 'Rkieferbaum, 2026 · CC BY-SA 4.0, via Wikimedia Commons' }],
  cam: [-43.6, -20.5, 120],
  lines: [{ k: 's', n: 'Presos levados ao Rio', v: 'tropa', at: .5, b: 1, p: [[-43.504, -20.386], [-43.79, -20.66], [-43.77, -21.22], [-43.35, -21.76], [-43.29, -22.16], [-43.18, -22.905]] }],
  marks: [{ p: [-43.504, -20.386], n: 'Vila Rica', k: 'city', at: 'l' }, { p: [-43.18, -22.905], n: 'Rio: prisão de Tiradentes', k: 'battle', at: 'r', b: 1, out: 2 }, { p: [-43.51, -20.383], n: 'Casa dos Contos', k: 'town', at: 'l', b: 2 }]
 },
 {
  tt: [1789, 1792], y: '1789–1792', t: 'O processo', nopin: 1,
  beats: [
   { t: 'O processo, chamado devassa, durou quase três anos. Os presos foram interrogados muitas vezes no Rio de Janeiro. A maioria negou ou diminuiu sua participação. Tiradentes acabou assumindo toda a responsabilidade.', cam: [-43.18, -22.9, 300], at: [-43.18, -22.905], s: 'r', img: { i: 0 } },
   { t: 'Em abril de 1792, a sentença foi lida: onze réus condenados à morte. Logo depois, leu-se uma carta da rainha Maria I que trocava a pena de todos, menos a de Tiradentes, por exílio perpétuo na África.', at: [-43.18, -22.905], s: 'r', img: { off: 1 } },
   { np: 1, t: 'Gonzaga foi mandado para Moçambique, onde se casou e viveu até morrer. Alvarenga Peixoto morreu pouco depois em Angola. Os padres foram presos em Lisboa.', cam: [-8, 2, 1.25], at: [40.74, -15.03], s: 'l' }
  ],
  img: [{ f: 'img/inconfidencia/sentenca.jpg', fr: 'quadro', tl: 'A leitura da sentença', c: 'A leitura da sentença dos inconfidentes, numa pintura de Eduardo de Sá. Tiradentes aparece de pé, no centro.', a: 'Eduardo de Sá (atribuída), sem data · Museu Histórico Nacional, domínio público, via Wikimedia Commons' }],
  cam: [-43.18, -22.9, 300],
  lines: [{ k: 's', n: 'Exílio na África', v: 'nau', at: .4, b: 2, p: [[-43.18, -22.905], [-25, -20], [0, -14], [13.23, -8.84]] }, { k: 's', v: 'nau', b: 2, p: [[-43.18, -22.905], [-10, -30], [18.4, -36], [33, -30], [40.74, -15.03]] }, { k: 's', v: 'nau', b: 2, p: [[-43.18, -22.905], [-30, 5], [-15, 30], [-9.14, 38.72]] }],
  marks: [{ p: [-43.18, -22.905], n: 'Rio de Janeiro', k: 'cap', at: 'r' }, { p: [13.23, -8.84], n: 'Angola', k: 'town', at: 'r', b: 2 }, { p: [40.74, -15.03], n: 'Moçambique', k: 'town', at: 'r', b: 2 }, { p: [-9.14, 38.72], n: 'Lisboa', k: 'town', at: 'r', b: 2 }]
 },
 {
  tt: [1792, 1792], y: '21 de abril de 1792', t: 'A execução', nopin: 1,
  beats: [
   { t: 'Na manhã de 21 de abril de 1792, Tiradentes foi levado em cortejo até o Campo da Lampadosa, no centro do Rio, hoje praça Tiradentes, e enforcado diante da tropa e de uma multidão.', cam: [-43.18, -22.9, 300], at: [-43.183, -22.907], s: 'r', img: { i: 0 } },
   { t: 'Para servir de exemplo, o corpo foi cortado em pedaços, que foram pendurados em postes ao longo do caminho para Minas. A cabeça foi exposta numa praça de Vila Rica. A casa dele foi derrubada, e o chão, salgado para que nada nascesse ali.', cam: [-43.6, -21.6, 30], at: [-43.77, -21.22], s: 'l', img: { off: 1 } },
   { np: 1, t: 'A sentença declarou infames, isto é, desonrados, os seus filhos e netos. A mensagem da Coroa era clara: quem tramasse contra a rainha teria o mesmo fim.', at: [-43.504, -20.386], s: 'r' }
  ],
  img: [{ f: 'img/inconfidencia/martirio.jpg', fr: 'quadro', tl: 'O martírio de Tiradentes', c: 'O martírio de Tiradentes, de Aurélio de Figueiredo (1893): Tiradentes no cadafalso, ao lado de um frade e do carrasco.', a: 'Aurélio de Figueiredo, 1893 · Museu Histórico Nacional, domínio público, via Wikimedia Commons' }],
  cam: [-43.18, -22.9, 300],
  lines: [{ k: 's', n: 'O caminho dos restos', v: 'tropa', at: .55, b: 1, p: [[-43.18, -22.905], [-43.29, -22.16], [-43.35, -21.76], [-43.77, -21.22], [-43.79, -20.66], [-43.504, -20.386]] }],
  marks: [{ p: [-43.183, -22.907], n: 'Campo da Lampadosa', k: 'battle', at: 'r', out: 1 }, { p: [-43.29, -22.16], n: '', k: 'town', b: 1 }, { p: [-43.35, -21.76], n: '', k: 'town', b: 1 }, { p: [-43.77, -21.22], n: 'Postes no caminho', k: 'town', at: 'l', b: 1 }, { p: [-43.504, -20.386], n: 'Vila Rica: a cabeça', k: 'town', at: 'r', b: 1 }]
 },
 {
  tt: [1792, 1942], y: '1792–1942', t: 'Um herói inventado depois', nopin: 1,
  beats: [
   { t: 'Durante o Império, quando o Brasil já era independente, Tiradentes foi quase esquecido: os imperadores Pedro I e Pedro II eram netos e bisnetos da rainha que o condenara.', cam: [-44, -21.5, 22], at: [-43.18, -22.905], s: 'r' },
   { t: 'Com a República, proclamada em 1889, tudo mudou. Os republicanos precisavam de um herói, e em 1890 o 21 de abril virou feriado. Os pintores passaram a mostrá-lo parecido com Jesus Cristo, como neste quadro de Pedro Américo, de 1893.', at: [-43.18, -22.905], s: 'r', img: { i: 0 } },
   { np: 1, t: 'Em Vila Rica, que voltou a se chamar Ouro Preto, a antiga Câmara e cadeia virou o Museu da Inconfidência. Nos anos 1930, os restos de inconfidentes que morreram na África foram trazidos para lá.', cam: [-43.6, -20.5, 120], at: [-43.504, -20.386], s: 'r', img: { i: 1 } }
  ],
  img: [{ f: 'img/inconfidencia/esquartejado.jpg', fr: 'quadro', tl: 'Tiradentes esquartejado', c: 'Tiradentes esquartejado, de Pedro Américo (1893): os pedaços do corpo sobre o cadafalso, numa composição que lembra a de Cristo descido da cruz.', a: 'Pedro Américo, 1893 · Museu Mariano Procópio, domínio público, via Wikimedia Commons' }, { f: 'img/inconfidencia/museu.jpg', fr: 'foto', tl: 'O Museu da Inconfidência', c: 'O Museu da Inconfidência, na antiga Casa de Câmara e Cadeia de Ouro Preto.', a: 'Ministério da Cultura, 2006 · CC BY 2.0, via Wikimedia Commons' }],
  cam: [-44, -21.5, 22],
  marks: [{ p: [-43.18, -22.905], n: 'Rio de Janeiro', k: 'cap', at: 'r', out: 2 }, { p: [-43.504, -20.386], n: 'Museu da Inconfidência', k: 'church', at: 'r', b: 2 }]
 },
 {
  kind: 'epi', y: 'hoje', t: 'Liberdade ainda que tardia', nopin: 1,
  beats: [
   { t: 'Ouro Preto foi a capital de Minas até 1897 e, em 1980, a UNESCO a declarou patrimônio da humanidade. Suas igrejas e ladeiras ainda lembram a cidade do ouro. O lema dos conjurados está hoje na bandeira de Minas Gerais.', cam: [-44, -19.5, 14], at: [-43.504, -20.386], s: 'r', img: { i: 0 } },
   { ask: 1 },
   { np: 1, t: 'Eles conspiraram porque o ouro estava acabando, a Coroa ameaçava cobrar as dívidas com a derrama, e as ideias de liberdade vindas dos Estados Unidos e da Europa mostravam que uma colônia podia virar república.', at: [-43.504, -20.386], s: 'r', img: { off: 1 } },
   { t: 'E só Tiradentes foi executado porque assumiu a culpa, era o único sem fortuna nem parentes poderosos, e a rainha quis dar um exemplo com uma só morte, poupando os outros com o exílio.', cam: [-44, -21.5, 22], at: [-43.18, -22.905], s: 'r' }
  ],
  img: [{ f: 'img/inconfidencia/ouropreto.jpg', fr: 'foto', tl: 'Ouro Preto', c: 'Vista de Ouro Preto num cartão-postal do começo do século 20.', a: 'cartão-postal, início do século 20 · Museu Paulista da USP, domínio público, via Wikimedia Commons' }],
  quiz: [
   { q: 'O que era a derrama, que assustava os ricos de Minas?', o: ['A cobrança forçada, de todos os moradores, do ouro que faltava para completar o imposto', 'Uma festa religiosa', 'Uma lei que libertava os escravizados'], a: 0, e: 'Se a meta de 100 arrobas não fosse cumprida, o governo podia dividir a dívida entre a população e tomar bens.' },
   { q: 'Por que a revolta nem chegou a começar?', o: ['Porque os conjurados desistiram por medo da chuva', 'Porque Joaquim Silvério dos Reis denunciou o plano, e o governador suspendeu a derrama', 'Porque Portugal deu independência ao Brasil em 1789'], a: 1, e: 'Sem a derrama, faltou o motivo para o levante, e as prisões começaram logo depois da denúncia.' },
   { q: 'Por que Tiradentes virou herói nacional só cem anos depois?', o: ['Porque só então se descobriu o processo', 'Porque ele voltou do exílio', 'Porque a República, criada em 1889, precisava de um herói contra a monarquia'], a: 2, e: 'No Império, os imperadores descendiam da rainha que o condenou; a República fez de Tiradentes seu símbolo e do 21 de abril um feriado.' }
  ],
  cam: [-44, -19.5, 14],
  hl: [{ id: 'MG', k: 'r' }],
  marks: [{ p: [-43.504, -20.386], n: 'Ouro Preto', k: 'city', at: 'r' }, { p: [-43.18, -22.905], n: 'Rio de Janeiro', k: 'cap', at: 'r', b: 3 }]
 }
 ]
},
/* O Real Forte Príncipe da Beira: medidas e datas da obra seguem o IPHAN e a historiografia regional; números de trabalhadores e de mortos na construção não são conhecidos com precisão. */
{
 id: 'forte', cover: 'img/capas/forte.jpg', thumb: 'img/capas/forte-p.jpg', group: 'Rondônia', y0: 1776, lay: ['rios'],
 som: ['misterio', 'viagem', 'tenso', 'triste', 'epico', 'triste', 'calmo', 'calmo'],
 title: 'O Real Forte Príncipe da Beira',
 period: '1776–1783',
 place: 'Rio Guaporé, Costa Marques',
 lead: 'No meio da floresta, à beira do Guaporé, Portugal ergueu a maior fortaleza que construiu no Brasil para vigiar a fronteira com as terras espanholas.',
 ask: 'Por que Portugal construiu uma fortaleza gigante no meio da floresta, tão longe do mar?',
 pin: { p: [-64.418, -12.426], n: 'Forte Príncipe da Beira' },
 legend: { r: 'Terras portuguesas', s: 'Terras espanholas', o: 'Quilombos e resistência' },
 sources: 'IPHAN, Real Forte Príncipe da Beira (processo de tombamento, 1950); Virgílio Corrêa Filho, _História de Mato Grosso_ (1969); Jovam Vilela da Silva, _Mistura de cores_ (1995); Luiza Rios Ricci Volpato, _A conquista da terra no universo da pobreza_ (1987); Comissão Rondon, relatórios (1913–1915).',
 steps: [
 {
  kind: 'intro', y: 'hoje', t: 'Uma fortaleza na floresta', nopin: 1,
  beats: [
   { t: 'Na fronteira de Rondônia com a Bolívia, à beira do rio Guaporé, há uma fortaleza de pedra em forma de estrela, com muralhas de cerca de 10 metros de altura. É o Real Forte Príncipe da Beira, terminado em 1783.', cam: [-64.0, -12.0, 14], at: [-64.418, -12.426], s: 'r', img: { i: 0 } },
   { t: 'Foi a maior fortaleza que Portugal construiu no Brasil. E fica a mais de 2 mil quilômetros do litoral brasileiro, num lugar onde, naquela época, quase não havia moradores europeus.', cam: [-58, -12, 4], at: [-64.418, -12.426], s: 'r', img: { off: 1 } },
   { ask: 1 }
  ],
  img: [{ f: 'img/forte/aerea.jpg', fr: 'foto', tl: 'O forte visto do alto', c: 'O Real Forte Príncipe da Beira visto do alto, em 2021: os quatro baluartes, as pontas da estrela, e, à direita, o rio Guaporé.', a: 'Israelvalejr, 2021 · CC BY-SA 4.0, via Wikimedia Commons' }],
  cam: [-64.0, -12.0, 14],
  hl: [{ id: 'RO', k: 'r' }, { id: 'BOL', k: 's' }],
  marks: [{ p: [-64.418, -12.426], n: 'Forte Príncipe da Beira', k: 'star', at: 'r' }]
 },
 {
  tt: [1718, 1752], y: '1718–1752', t: 'Ouro no fim do mundo', nopin: 1,
  beats: [
   { t: 'Pelo Tratado de Tordesilhas, de 1494, quase todo o oeste da América do Sul era da Espanha. Mas bandeirantes de São Paulo foram para o oeste em busca de ouro e de indígenas para escravizar. Acharam ouro perto de Cuiabá, em 1718, e no vale do Guaporé, nos anos 1730.', cam: [-55, -16, 5], at: [-56.1, -15.6], s: 'r' },
   { t: 'Em 1750, Portugal e Espanha assinaram o Tratado de Madri. Ele trocou a linha de Tordesilhas por uma regra nova: cada reino ficava com as terras que já ocupava. O rio Guaporé virou fronteira.', cam: [-55, -15, 2.6], at: [-63.5, -13.5], s: 'r', img: { i: 0 } },
   { np: 1, t: 'Para marcar presença, Portugal criou a capitania de Mato Grosso e fundou, em 1752, a capital Vila Bela da Santíssima Trindade, à beira do Guaporé. Hoje restam ruínas da sua igreja.', cam: [-61, -13.5, 9], at: [-59.95, -15.0], s: 'r', img: { i: 1 } }
  ],
  img: [{ f: 'img/forte/cortes.jpg', fr: 'mapa', tl: 'O Mapa das Cortes', c: 'O “Mapa das Cortes”, de 1749, desenhado para as negociações do Tratado de Madri. Ele mostra o Brasil maior do que Tordesilhas permitia.', a: 'cartógrafos portugueses, 1749 (cópia impressa) · domínio público, via Wikimedia Commons' }, { f: 'img/forte/vilabela.jpg', fr: 'foto', tl: 'As ruínas de Vila Bela', c: 'Ruínas da igreja matriz de Vila Bela da Santíssima Trindade, a primeira capital de Mato Grosso, em 2007.', a: 'Pedro Spoladore, 2007 · CC BY-SA 3.0, via Wikimedia Commons' }],
  cam: [-55, -16, 5],
  hl: [{ id: 'MT', k: 'r' }, { id: 'RO', k: 'r', b: 1 }, { id: 'BOL', k: 's', b: 1 }],
  lines: [{ k: 'r', n: 'Bandeirantes e monções', v: 'canoa', at: .5, out: 1, p: [[-46.63, -23.55], [-48.6, -22.5], [-51.4, -20.67], [-54.04, -19.53], [-56.1, -15.6]] }],
  marks: [{ p: [-56.1, -15.6], n: 'Cuiabá, 1718', k: 'city', at: 'r' }, { p: [-46.63, -23.55], n: 'São Paulo', k: 'city', at: 'r', out: 1 }, { p: [-59.95, -15.0], n: 'Vila Bela, 1752', k: 'cap', at: 'r', b: 2 }]
 },
 {
  tt: [1752, 1766], y: '1752–1766', t: 'Vizinhos desconfiados', nopin: 1,
  beats: [
   { t: 'O Guaporé descia para o norte até o Mamoré e o Madeira, e por eles se chegava ao Amazonas e a Belém. Nos anos 1750, Portugal liberou essa rota de canoas, que ligava Mato Grosso ao Pará.', cam: [-58, -9, 4], at: [-65.3, -10.8], s: 'l', img: { i: 0 } },
   { t: 'Do outro lado do rio ficavam as missões dos jesuítas espanhóis de Moxos, povoados de indígenas cristianizados. Em 1761, os dois reinos anularam o Tratado de Madri, e a fronteira voltou a ser disputada.', cam: [-64, -13.2, 14], at: [-64.9, -14.83], s: 'l' },
   { np: 1, t: 'Os portugueses ergueram um forte de madeira e barro à beira do Guaporé, mais tarde chamado Forte de Bragança. Em 1763 e 1766, tropas espanholas vindas de Santa Cruz de la Sierra o atacaram e foram repelidas. Mas as cheias do rio o danificaram.', at: [-64.33, -12.47], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/forte/guapore.jpg', fr: 'foto', tl: 'O rio Guaporé', c: 'O rio Guaporé em Pontes e Lacerda, Mato Grosso, em 2007.', a: 'Pedro Spoladore, 2007 · CC BY-SA 3.0, via Wikimedia Commons' }],
  cam: [-58, -9, 4],
  hl: [{ id: 'BOL', k: 's', b: 1 }],
  lines: [{ k: 'r', n: 'A rota do Guaporé ao Pará', v: 'canoa', at: .45, out: 1, p: [[-59.95, -15.0], [-62.2, -13.6], [-64.4, -12.43], [-65.3, -11.9], [-65.33, -10.78], [-64.5, -9.4], [-63.9, -8.76], [-60.5, -5.0], [-58.8, -3.4], [-55, -2.2], [-51.65, -1.4], [-48.5, -1.45]] }, { k: 's', n: 'Ataques espanhóis', v: 'tropa', at: .5, b: 2, p: [[-63.18, -17.78], [-63.6, -15.5], [-64.0, -13.6], [-64.33, -12.47]] }],
  marks: [{ p: [-48.5, -1.45], n: 'Belém', k: 'city', at: 'r', out: 1 }, { p: [-64.9, -14.83], n: 'Missões de Moxos', k: 'church', at: 'l', b: 1 }, { p: [-63.18, -17.78], n: 'Santa Cruz de la Sierra', k: 'city', at: 'r', b: 2 }, { p: [-64.33, -12.47], n: 'Forte de Bragança', k: 'battle', at: 'r', b: 2 }]
 },
 {
  tt: [1740, 1770], y: 'c. 1740–1770', t: 'O quilombo de Tereza de Benguela', nopin: 1,
  beats: [
   { t: 'Nas minas do Guaporé, o trabalho era feito por africanos escravizados. Muitos fugiram para a mata e formaram quilombos, comunidades livres e escondidas. O maior deles, perto de Vila Bela, era o Quilombo do Quariterê, também chamado do Piolho.', cam: [-60.0, -14.7, 70], at: [-59.7, -14.6], s: 'r' },
   { t: 'Depois da morte do marido, José Piolho, o quilombo passou a ser liderado por Tereza de Benguela. Segundo os documentos da época, lá viviam africanos, indígenas e seus filhos, que plantavam, criavam animais e trabalhavam o ferro.', at: [-59.7, -14.6], s: 'r' },
   { np: 1, t: 'Em 1770, uma expedição mandada pelo governador destruiu o quilombo. Dezenas de pessoas foram mortas ou levadas de volta à escravidão. Tereza foi presa e, segundo os relatos, morreu poucos dias depois. Hoje, 25 de julho é o Dia Nacional de Tereza de Benguela.', at: [-59.95, -15.0], s: 'r' }
  ],
  cam: [-60.0, -14.7, 70],
  zones: [{ c: [-59.7, -14.6], r: .25, k: 'o', n: 'Quilombo do Quariterê (local aproximado)' }],
  lines: [{ k: 's', n: 'Expedição de 1770', v: 'tropa', at: .5, b: 2, p: [[-59.95, -15.0], [-59.85, -14.85], [-59.75, -14.68]] }],
  marks: [{ p: [-59.95, -15.0], n: 'Vila Bela', k: 'cap', at: 'l' }]
 },
 {
  tt: [1772, 1776], y: '1772–1776', t: 'Uma fortaleza de pedra', nopin: 1,
  beats: [
   { t: 'Em 1772, chegou a Mato Grosso um novo governador, Luís de Albuquerque de Melo Pereira e Cáceres. Ele achava que a fronteira só estaria segura com uma fortaleza de verdade, de pedra, num ponto alto onde as cheias não chegassem.', cam: [-64.4, -12.45, 120], at: [-64.418, -12.426], s: 'r', img: { i: 0 } },
   { t: 'Em 20 de junho de 1776, foi lançada a pedra fundamental. O forte recebeu o nome de Príncipe da Beira, título do herdeiro do trono de Portugal.', at: [-64.418, -12.426], s: 'r', img: { off: 1 } },
   { np: 1, t: 'O projeto seguia o estilo das fortalezas europeias da época: um quadrado com quatro baluartes, pontas de onde os canhões cobriam todos os lados das muralhas. O perímetro tem quase um quilômetro.', cam: [-64.418, -12.426, 1400], at: [-64.418, -12.426], s: 'r', img: { i: 1 } }
  ],
  img: [{ f: 'img/forte/caceres.jpg', fr: 'quadro', tl: 'O governador Cáceres', c: 'Luís de Albuquerque de Melo Pereira e Cáceres, governador de Mato Grosso de 1772 a 1789, num retrato de cerca de 1770.', a: 'pintor não identificado, c. 1770 · domínio público, via Wikimedia Commons' }, { f: 'img/forte/baluartes.jpg', fr: 'foto', tl: 'Os baluartes', c: 'O forte visto de cima: as muralhas, o fosso e as pontas dos baluartes, em 2021.', a: 'Israelvalejr, 2021 · CC BY-SA 4.0, via Wikimedia Commons' }],
  cam: [-64.4, -12.45, 120],
  marks: [{ p: [-64.418, -12.426], n: 'Forte Príncipe da Beira', k: 'star', at: 't' }, { p: [-64.33, -12.47], n: 'Forte de Bragança', k: 'town', at: 'r', out: 2 }]
 },
 {
  tt: [1776, 1783], y: '1776–1783', t: 'Sete anos de obra', nopin: 1,
  beats: [
   { t: 'A obra durou sete anos. Trabalharam nela soldados, operários, indígenas e africanos escravizados. A pedra era cortada em pedreiras na região e levada até o rio; as ferramentas e a pólvora vinham de Belém, em viagens de meses pelos rios.', cam: [-64.4, -12.45, 120], at: [-64.418, -12.426], s: 'r', img: { i: 0 } },
   { t: 'As febres, sobretudo a malária, mataram muitos trabalhadores; não se sabe quantos. O primeiro engenheiro da obra, o italiano Domingos Sambucetti, morreu em 1780.', at: [-64.418, -12.426], s: 'r', img: { off: 1 } },
   { np: 1, t: 'O engenheiro Ricardo Franco de Almeida Serra terminou o forte, inaugurado em 20 de agosto de 1783. Dentro das muralhas havia quartéis, casa do comandante, capela, armazéns e cisterna.', at: [-64.418, -12.426], s: 'r', img: { i: 1 } }
  ],
  img: [{ f: 'img/forte/frente.jpg', fr: 'foto', tl: 'O portão do forte', c: 'A muralha e o portão principal do Real Forte Príncipe da Beira, em 2018.', a: 'Ubeatan Gomes dos Reis, 2018 · CC BY-SA 4.0, via Wikimedia Commons' }, { f: 'img/forte/ruinas.jpg', fr: 'foto', tl: 'Dentro das muralhas', c: 'As ruínas dos prédios dentro do forte: quartéis, armazéns e a casa do comandante, em 2013.', a: 'Itatibamario, 2013 · CC BY-SA 4.0, via Wikimedia Commons' }],
  cam: [-64.4, -12.45, 120],
  lines: [{ k: 'r', n: 'Ferramentas e pólvora de Belém', v: 'canoa', at: .3, b: 0, out: 1, p: [[-48.5, -1.45], [-51.65, -1.4], [-55, -2.2], [-58.8, -3.4], [-60.5, -5.0], [-63.9, -8.76], [-64.5, -9.4], [-65.33, -10.78], [-65.3, -11.9], [-64.418, -12.426]] }],
  marks: [{ p: [-64.418, -12.426], n: 'Forte Príncipe da Beira', k: 'star', at: 'r' }]
 },
 {
  tt: [1777, 1950], y: '1777–1950', t: 'Um forte sem guerra', nopin: 1,
  beats: [
   { t: 'Em 1777, o Tratado de Santo Ildefonso confirmou o Guaporé como fronteira. O forte nunca foi atacado: a guerra que ele esperava não veio.', cam: [-60, -12, 4], at: [-64.418, -12.426], s: 'r' },
   { t: 'Com o fim do ouro, Mato Grosso perdeu moradores, e a capital mudou de Vila Bela para Cuiabá em 1835. No século 19, o forte foi ficando sem soldados até ser abandonado, e a floresta cobriu as ruínas.', at: [-56.1, -15.6], s: 'r' },
   { np: 1, t: 'No começo do século 20, a Comissão Rondon, que abria linhas de telégrafo pela região, encontrou o forte tomado pela mata. Em 1950, ele foi tombado pelo patrimônio histórico nacional, o IPHAN.', cam: [-63, -11.5, 9], at: [-64.418, -12.426], s: 'r' }
  ],
  cam: [-60, -12, 4],
  hl: [{ id: 'BOL', k: 's', out: 1 }],
  marks: [{ p: [-64.418, -12.426], n: 'Forte Príncipe da Beira', k: 'star', at: 'r' }, { p: [-59.95, -15.0], n: 'Vila Bela', k: 'town', at: 'r', b: 1 }, { p: [-56.1, -15.6], n: 'Cuiabá, capital em 1835', k: 'cap', at: 'r', b: 1 }]
 },
 {
  kind: 'epi', y: 'hoje', t: 'O forte hoje', nopin: 1,
  beats: [
   { t: 'Hoje o forte pertence ao município de Costa Marques. Ao lado dele vivem um pelotão de fronteira do Exército e uma comunidade quilombola, descendente de pessoas escravizadas trazidas para a região. Muitos visitantes chegam pelo rio.', cam: [-64.3, -12.43, 60], at: [-64.23, -12.44], s: 'r', img: { i: 0 } },
   { ask: 1 },
   { np: 1, t: 'Portugal construiu o forte porque o Guaporé era a fronteira com a Espanha, as missões espanholas ficavam do outro lado, e o rio era o caminho das minas de Mato Grosso até Belém.', cam: [-60, -10, 4], at: [-64.418, -12.426], s: 'r', img: { off: 1 } },
   { t: 'Uma fortaleza de pedra ali dizia aos espanhóis que aquela terra tinha dono. A guerra nunca veio, mas a fronteira desenhada naquela época continua quase a mesma entre o Brasil e a Bolívia.', at: [-64.418, -12.426], s: 'r' }
  ],
  img: [{ f: 'img/forte/costamarques.jpg', fr: 'foto', tl: 'O Guaporé em Costa Marques', c: 'Um barco no rio Guaporé, em Costa Marques, Rondônia, em 2021.', a: 'Imagens de Rondônia, 2021 · domínio público, via Wikimedia Commons' }],
  quiz: [
   { q: 'Por que o rio Guaporé virou fronteira entre Portugal e Espanha?', o: ['Porque o Tratado de Madri, de 1750, deu a cada reino as terras que ele já ocupava, e os portugueses tinham chegado até lá atrás do ouro', 'Porque era o rio mais largo do mundo', 'Porque Tordesilhas passava por ali'], a: 0, e: 'Os bandeirantes e mineiros levaram os portugueses muito além de Tordesilhas; o Tratado de Madri reconheceu essa ocupação.' },
   { q: 'Por que o forte foi construído de pedra, num lugar alto?', o: ['Para servir de igreja', 'Porque o forte de madeira e barro anterior tinha sido danificado pelas cheias e Portugal queria uma defesa duradoura', 'Porque não havia madeira na região'], a: 1, e: 'O Forte de Bragança, mais frágil, sofreu com as cheias do Guaporé; o governador Cáceres quis uma fortaleza de verdade.' },
   { q: 'Por que tantos trabalhadores morreram na construção?', o: ['Por causa de ataques espanhóis', 'Por causa do frio', 'Por causa das febres, como a malária, e do trabalho pesado longe de tudo'], a: 2, e: 'O forte nunca foi atacado; foram as doenças da floresta e as condições da obra que mataram os trabalhadores.' }
  ],
  cam: [-64.3, -12.43, 60],
  hl: [{ id: 'RO', k: 'r', b: 2 }, { id: 'BOL', k: 's', b: 2 }],
  marks: [{ p: [-64.23, -12.44], n: 'Costa Marques', k: 'city', at: 'r', out: 2 }, { p: [-64.418, -12.426], n: 'Forte Príncipe da Beira', k: 'star', at: 'l' }]
 }
 ]
},
/* Os Soldados da Borracha: o número de recrutados (em torno de 55 mil) é estimativa; o de mortos não tem contagem confiável e varia muito entre os autores. */
{
 id: 'borracha', cover: 'img/capas/borracha.jpg', thumb: 'img/capas/borracha-p.jpg', group: 'Rondônia', y0: 1942, lay: ['rios'],
 som: ['triste', 'calmo', 'tenso', 'epico', 'viagem', 'triste', 'misterio', 'calmo', 'calmo'],
 title: 'Os Soldados da Borracha',
 period: '1942–1945',
 place: 'Do Nordeste à Amazônia',
 lead: 'Na Segunda Guerra, os Aliados precisavam de borracha. Dezenas de milhares de nordestinos foram levados para os seringais, e muitos nunca voltaram.',
 ask: 'Por que uma guerra do outro lado do mundo levou milhares de nordestinos para o meio da floresta amazônica?',
 pin: { p: [-63.9, -8.76], n: 'Porto Velho' },
 legend: { r: 'Seringais', s: 'Guerra', o: 'Origem dos recrutados' },
 sources: 'Lúcia Arrais Morales, _Vai e vem, vira e volta: as rotas dos soldados da borracha_ (2002); Seth Garfield, _In Search of the Amazon: Brazil, the United States, and the Nature of a Region_ (2013); Warren Dean, _A luta pela borracha no Brasil_ (1989); Greg Grandin, _Fordlândia_ (2009); Constituição de 1988, ADCT, art. 54; Emenda Constitucional 78 (2014).',
 steps: [
 {
  kind: 'intro', y: '1942–1945', t: 'Uma batalha na floresta', nopin: 1,
  beats: [
   { t: 'Durante a Segunda Guerra Mundial, o Brasil mandou soldados para lutar na Itália. Mas mandou muito mais gente para outro lugar: a floresta amazônica. Estima-se que cerca de 55 mil homens, a maioria nordestinos, foram levados para tirar borracha das árvores.', cam: [-55, -7, 3.2], at: [-63.9, -8.76], s: 'r', img: { i: 0 } },
   { t: 'O governo os chamou de soldados da borracha. Eles não usavam farda nem tinham armas, mas a borracha que tiravam ia para os pneus, os aviões e os equipamentos dos Aliados, os países que lutavam contra a Alemanha e o Japão.', at: [-63.9, -8.76], s: 'r', img: { off: 1 } },
   { ask: 1 }
  ],
  img: [{ f: 'img/borracha/latex.jpg', fr: 'foto', tl: 'O látex', c: 'O látex, um líquido branco, escorre do corte no tronco de uma seringueira para uma tigela. Seco e defumado, ele vira borracha.', a: 'AxelBoldt, 2004 · CC0, via Wikimedia Commons' }],
  cam: [-55, -7, 3.2],
  hl: [{ id: 'RO', k: 'r' }, { id: 'AC', k: 'r' }, { id: 'AM', k: 'r' }, { id: 'CE', k: 'o', b: 1 }],
  marks: [{ p: [-63.9, -8.76], n: 'Porto Velho', k: 'city', at: 'r' }, { p: [-38.52, -3.73], n: 'Fortaleza', k: 'city', at: 'r', b: 1 }]
 },
 {
  tt: [1879, 1912], y: '1879–1912', t: 'O primeiro ciclo da borracha', nopin: 1,
  beats: [
   { t: 'A borracha vem do látex da seringueira, uma árvore nativa da Amazônia. No século 19, com a invenção da bicicleta e do automóvel, o mundo passou a querer pneus, e a Amazônia era o único lugar com muitas seringueiras.', cam: [-60, -5, 4.5], at: [-60.02, -3.1], s: 'r', img: { i: 0 } },
   { t: 'Manaus e Belém ficaram ricas: Manaus ganhou luz elétrica, bondes e um teatro de ópera, inaugurado em 1896. Fugindo da grande seca de 1877, milhares de nordestinos foram para os seringais, muitos no Acre, que era boliviano e passou ao Brasil em 1903.', at: [-60.02, -3.1], s: 'r', img: { i: 1 } },
   { np: 1, t: 'Mas em 1876 o inglês Henry Wickham levou cerca de 70 mil sementes de seringueira para Londres. As mudas foram plantadas em fileiras no Sudeste da Ásia. Por volta de 1912, as plantações asiáticas já produziam mais e mais barato, e a borracha amazônica quebrou.', cam: [45, 18, 1.2], at: [101.7, 3.15], s: 'l', img: { off: 1 } }
  ],
  img: [{ f: 'img/borracha/hevea.jpg', fr: 'doc', tl: 'A seringueira', c: 'A seringueira, _Hevea brasiliensis_, numa ilustração botânica de 1897: folhas, flores e frutos com as sementes.', a: 'Franz Eugen Köhler, _Köhler’s Medizinal-Pflanzen_, 1897 · domínio público, via Wikimedia Commons' }, { f: 'img/borracha/teatro.jpg', fr: 'foto', tl: 'O Teatro Amazonas', c: 'O Teatro Amazonas, em Manaus, construído com o dinheiro da borracha e inaugurado em 1896. Foto de 2024.', a: 'Ridiculopathy, 2024 · CC0, via Wikimedia Commons' }],
  cam: [-60, -5, 4.5],
  hl: [{ id: 'AC', k: 'r', b: 1 }],
  lines: [{ k: 'r', n: 'Sementes de Wickham, 1876', v: 'nau', at: .3, b: 2, p: [[-54.7, -2.43], [-48.5, -1.45], [-30, 15], [-10, 45], [-0.3, 51.48]] }, { k: 'r', v: 'vapor', b: 2, p: [[-0.3, 51.48], [-5.6, 36], [32.5, 31.3], [43.4, 12.6], [79.86, 6.93]] }, { k: 'r', v: 'vapor', b: 2, p: [[79.86, 6.93], [95, 5.5], [103.8, 1.29]] }],
  marks: [{ p: [-60.02, -3.1], n: 'Manaus', k: 'city', at: 'r' }, { p: [-48.5, -1.45], n: 'Belém', k: 'city', at: 'r' }, { p: [-67.81, -9.97], n: 'Acre', k: 'town', at: 'l', b: 1, out: 2 }, { p: [-0.3, 51.48], n: 'Londres (Kew)', k: 'city', at: 'r', b: 2 }, { p: [79.86, 6.93], n: 'Ceilão', k: 'town', at: 'b', b: 2 }, { p: [101.7, 3.15], n: 'Malásia', k: 'town', at: 'l', b: 2 }]
 },
 {
  tt: [1928, 1942], y: '1928–1942', t: 'A guerra corta a borracha', nopin: 1,
  beats: [
   { t: 'Em 1928, o empresário americano Henry Ford tentou plantar seringueiras em fileiras na própria Amazônia, à beira do rio Tapajós, numa cidade que chamou de Fordlândia. Um fungo das folhas devastou as plantações, e o projeto fracassou.', cam: [-54, -3.5, 14], at: [-55.5, -3.83], s: 'r', img: { i: 0 } },
   { t: 'Em dezembro de 1941, o Japão atacou os Estados Unidos e, nos meses seguintes, conquistou a Malásia e as Índias Holandesas, hoje a Indonésia. Ali estava quase toda a borracha natural do mundo.', cam: [115, 8, 2.4], at: [103.8, 1.29], s: 'l', img: { off: 1 } },
   { np: 1, t: 'Sem borracha, os Aliados não teriam pneus para caminhões e aviões. A borracha artificial, feita de petróleo, ainda estava começando. A floresta amazônica, com suas seringueiras espalhadas e sem dono, voltou a ser importante.', cam: [-30, 5, 1.2], at: [-60.02, -3.1], s: 'r' }
  ],
  img: [{ f: 'img/borracha/fordlandia.jpg', fr: 'foto', tl: 'Fordlândia', c: 'Fordlândia vista de avião em 1934: casas, armazéns e o porto à beira do rio Tapajós.', a: 'Ford Motor Company, 1934 · domínio público, via Wikimedia Commons' }],
  cam: [-54, -3.5, 14],
  hl: [{ id: 'JPN', k: 's', b: 1 }, { id: 'MYS', k: 's', b: 1, out: 2 }, { id: 'IDN', k: 's', b: 1, out: 2 }],
  zones: [{ c: [105, 0], r: 12, k: 's', n: 'Seringais da Ásia ocupados pelo Japão', b: 1, out: 2 }],
  marks: [{ p: [-55.5, -3.83], n: 'Fordlândia', k: 'town', at: 'r', out: 1 }, { p: [-60.02, -3.1], n: 'Manaus', k: 'city', at: 'r', b: 2 }]
 },
 {
  tt: [1942, 1943], y: '1942–1943', t: 'Os Acordos de Washington', nopin: 1,
  beats: [
   { t: 'Em março de 1942, o governo de Getúlio Vargas assinou com os Estados Unidos os Acordos de Washington. Os americanos dariam dinheiro, empréstimos e equipamentos; o Brasil venderia a eles sua borracha e outros materiais para a guerra.', cam: [-60, 10, 1.6], at: [-77.04, 38.9], s: 'r' },
   { t: 'Em agosto, depois que submarinos alemães afundaram navios brasileiros, o Brasil declarou guerra à Alemanha e à Itália. Em janeiro de 1943, Vargas recebeu o presidente americano Franklin Roosevelt em Natal, onde os Estados Unidos tinham uma grande base aérea.', at: [-35.2, -5.79], s: 'r', img: { i: 0 } },
   { np: 1, t: 'Para produzir borracha, faltava gente. Os seringais estavam quase vazios desde o fim do primeiro ciclo. Era preciso levar trabalhadores para a floresta, e rápido.', cam: [-55, -7, 3.2], at: [-63.9, -8.76], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/borracha/roosevelt.jpg', fr: 'foto', tl: 'Vargas e Roosevelt', c: 'Franklin Roosevelt (de chapéu) e Getúlio Vargas num jipe em Natal, em janeiro de 1943, durante uma inspeção das tropas dos dois países.', a: 'Marinha dos Estados Unidos, 1943 · domínio público, via Wikimedia Commons' }],
  cam: [-60, 10, 1.6],
  hl: [{ id: 'USA', k: 's', out: 2 }, { id: 'BRA', k: 'o', out: 2 }],
  lines: [{ k: 'r', n: 'Borracha para os EUA', v: 'vapor', at: .5, b: 0, out: 1, p: [[-48.5, -1.45], [-55, 10], [-70, 28], [-74.0, 40.7]] }],
  marks: [{ p: [-77.04, 38.9], n: 'Washington', k: 'cap', at: 'r', out: 1 }, { p: [-35.2, -5.79], n: 'Natal', k: 'city', at: 'r', b: 1, out: 2 }, { p: [-63.9, -8.76], n: 'Porto Velho', k: 'city', at: 'r', b: 2 }]
 },
 {
  tt: [1942, 1945], y: '1942–1945', t: 'A viagem dos arigós', nopin: 1,
  beats: [
   { t: 'Em 1942, uma seca castigava o Ceará. No fim do ano, o governo criou em Fortaleza um serviço para recrutar trabalhadores para a Amazônia, o SEMTA. Cartazes e rádios prometiam boa vida e riqueza; para muitos jovens, também era um jeito de não ir para a guerra na Europa.', cam: [-42, -5.5, 9], at: [-38.52, -3.73], s: 'r' },
   { t: 'Os recrutados, chamados de arigós, viajavam de navio pelo litoral até Belém, com medo dos submarinos alemães. Dali subiam o Amazonas em barcos até Manaus, e depois os rios Madeira, Purus, Juruá e Acre até os seringais.', cam: [-55, -6, 3.6], at: [-48.5, -1.45], s: 'r' },
   { np: 1, t: 'A viagem podia levar meses. Muitos chegavam doentes. Alguns foram com a família, mas a maioria eram homens sozinhos, que nunca tinham visto a floresta.', at: [-67.81, -9.97], s: 'l' }
  ],
  cam: [-42, -5.5, 9],
  hl: [{ id: 'CE', k: 'o' }, { id: 'RN', k: 'o', out: 1 }, { id: 'PB', k: 'o', out: 1 }, { id: 'PI', k: 'o', out: 1 }],
  lines: [{ k: 'o', n: 'Pelo litoral', v: 'vapor', at: .5, b: 1, p: [[-38.52, -3.73], [-40.5, -2.6], [-43.5, -2.0], [-46.5, -0.6], [-48.5, -1.45]] }, { k: 'o', n: 'Subindo o Amazonas', v: 'vapor', at: .5, b: 1, p: [[-48.5, -1.45], [-51.65, -1.4], [-55, -2.2], [-58.8, -3.4], [-60.02, -3.1]] }, { k: 'o', v: 'canoa', b: 1, p: [[-60.02, -3.1], [-60.5, -5.0], [-63.9, -8.76]] }, { k: 'o', v: 'canoa', b: 1, p: [[-60.02, -3.1], [-61.6, -4.0], [-64.5, -6.5], [-67.5, -8.7], [-67.81, -9.97]] }],
  marks: [{ p: [-38.52, -3.73], n: 'Fortaleza', k: 'city', at: 'r' }, { p: [-48.5, -1.45], n: 'Belém', k: 'city', at: 'r', b: 1 }, { p: [-60.02, -3.1], n: 'Manaus', k: 'city', at: 't', b: 1 }, { p: [-63.9, -8.76], n: 'Porto Velho', k: 'city', at: 'r', b: 1 }, { p: [-67.81, -9.97], n: 'Rio Branco', k: 'city', at: 'b', b: 1 }]
 },
 {
  tt: [1943, 1945], y: '1943–1945', t: 'Presos pela dívida', nopin: 1,
  beats: [
   { t: 'No seringal, cada trabalhador cuidava de uma trilha de dezenas de seringueiras espalhadas pela mata. Saía de madrugada para cortar os troncos, voltava para recolher o látex e, à noite, o defumava em bolas de borracha sobre o fogo.', cam: [-66, -9.5, 14], at: [-67.81, -9.97], s: 'l', img: { i: 0 } },
   { t: 'Tudo que comia e usava vinha do barracão do dono do seringal, a preços altos, anotados como dívida. A borracha era paga barata. Assim, a dívida quase nunca acabava, e quem devia não podia ir embora. Esse sistema se chamava aviamento.', at: [-67.81, -9.97], s: 'l', img: { i: 1 } },
   { np: 1, t: 'Malária, febre amarela, picadas de cobra, fome e solidão mataram muitos. Quantos, ninguém sabe: não há registros confiáveis, e as estimativas variam de milhares a dezenas de milhares.', at: [-63.9, -8.76], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/borracha/sangria.jpg', fr: 'foto', tl: 'O corte da seringueira', c: 'O tronco de uma seringueira com os cortes em diagonal, por onde o látex escorre para a tigela.', a: 'Rojypala, 2010 · domínio público, via Wikimedia Commons' }, { f: 'img/borracha/barracao.jpg', fr: 'foto', tl: 'O barracão', c: 'Bolas de borracha defumada diante do barracão de um seringal no rio Acre, por volta de 1910. No barracão o dono vendia mercadorias e anotava as dívidas.', a: 'fotógrafo desconhecido, c. 1910 · CC BY-SA 4.0, via Wikimedia Commons' }],
  cam: [-66, -9.5, 14],
  zones: [{ c: [-68.5, -10.3], r: 1.1, k: 'r', n: 'Seringais do Acre' }, { c: [-64.3, -10.6], r: 1.0, k: 'r', n: 'Seringais do Guaporé e do Madeira' }],
  marks: [{ p: [-67.81, -9.97], n: 'Rio Branco', k: 'city', at: 'b' }, { p: [-63.9, -8.76], n: 'Porto Velho', k: 'city', at: 'r' }, { p: [-65.34, -10.78], n: 'Guajará-Mirim', k: 'town', at: 'b' }]
 },
 {
  tt: [1943, 1950], y: '1943–1950', t: 'Abandonados depois da guerra', nopin: 1,
  beats: [
   { t: 'Em 1943, para organizar a ocupação da fronteira, Vargas criou o Território Federal do Guaporé, com capital em Porto Velho, separado do Amazonas e de Mato Grosso. Ele é o começo do atual estado de Rondônia.', cam: [-63, -10.5, 9], at: [-63.9, -8.76], s: 'r', img: { i: 0 } },
   { t: 'Em 1945, a guerra acabou e os Estados Unidos, que voltaram a receber borracha da Ásia e fabricavam borracha artificial, deixaram de comprar. Os recrutas tinham ouvido a promessa de voltar para casa, mas para muitos a viagem nunca foi paga.', at: [-63.9, -8.76], s: 'r', img: { off: 1 } },
   { np: 1, t: 'Muitos ficaram na Amazônia, casaram e criaram famílias nos seringais e nas cidades. Seus filhos e netos estão hoje entre os moradores de Rondônia, do Acre e do Amazonas.', cam: [-63.5, -9, 6], at: [-63.9, -8.76], s: 'r' }
  ],
  img: [{ f: 'img/borracha/vargas.jpg', fr: 'foto', tl: 'Vargas em Porto Velho', c: 'Getúlio Vargas entre crianças em Porto Velho, em 1940, quando a cidade ainda pertencia ao Amazonas.', a: 'autor desconhecido, 1940 · domínio público, via Wikimedia Commons' }],
  cam: [-63, -10.5, 9],
  hl: [{ id: 'RO', k: 'r' }],
  marks: [{ p: [-63.9, -8.76], n: 'Porto Velho', k: 'cap', at: 'r' }, { p: [-65.34, -10.78], n: 'Guajará-Mirim', k: 'town', at: 'b' }]
 },
 {
  tt: [1970, 2014], y: '1970–2014', t: 'Os seringueiros se levantam', nopin: 1,
  beats: [
   { t: 'Os seringueiros continuaram na floresta depois da guerra. Nos anos 1970, fazendeiros começaram a derrubar a mata do Acre para criar gado. Em Xapuri, o seringueiro Chico Mendes organizou os trabalhadores para impedir as derrubadas, ficando de pé diante das motosserras.', cam: [-68, -10.4, 30], at: [-68.5, -10.65], s: 'r', img: { i: 0 } },
   { t: 'Chico Mendes ficou conhecido no mundo como defensor da floresta. Em 22 de dezembro de 1988, foi assassinado em casa, a mando de um fazendeiro. Depois, foram criadas as reservas extrativistas, áreas onde quem vive da floresta pode usá-la sem derrubá-la.', at: [-68.5, -10.65], s: 'r', img: { i: 1 } },
   { np: 1, t: 'Também em 1988, a nova Constituição deu aos soldados da borracha ainda vivos uma pensão de dois salários mínimos. Em 2014, uma emenda acrescentou uma indenização de 25 mil reais. Para muitos, veio tarde demais.', cam: [-63.5, -9, 6], at: [-63.9, -8.76], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/borracha/chicoseringa.jpg', fr: 'foto', tl: 'Chico Mendes', c: 'Chico Mendes mostra como cortar uma seringueira para tirar o látex, em julho de 1988, cinco meses antes de ser assassinado.', a: 'Miranda Smith, Miranda Productions, 1988 · CC BY-SA 3.0, via Wikimedia Commons' }, { f: 'img/borracha/chico.jpg', fr: 'foto', tl: 'Chico Mendes em casa', c: 'Chico Mendes em sua casa em Xapuri, no Acre, em 1988.', a: 'Miranda Smith, Miranda Productions, 1988 · CC BY-SA 3.0, via Wikimedia Commons' }],
  cam: [-68, -10.4, 30],
  zones: [{ c: [-69.3, -10.4], r: .6, k: 'r', n: 'Reserva Extrativista Chico Mendes', b: 1 }],
  marks: [{ p: [-68.5, -10.65], n: 'Xapuri', k: 'town', at: 'l', out: 2 }, { p: [-67.81, -9.97], n: 'Rio Branco', k: 'city', at: 'r', out: 2 }, { p: [-63.9, -8.76], n: 'Porto Velho', k: 'city', at: 'r', b: 2 }]
 },
 {
  kind: 'epi', y: 'hoje', t: 'A batalha esquecida', nopin: 1,
  beats: [
   { t: 'Hoje, os soldados da borracha que ainda vivem passam dos 100 anos. Em Rondônia e no Acre, há monumentos em sua memória, mas a história deles quase não aparece nos livros sobre a Segunda Guerra.', cam: [-55, -7, 3.2], at: [-63.9, -8.76], s: 'r' },
   { ask: 1 },
   { np: 1, t: 'Porque o Japão tomou os seringais da Ásia, e os Aliados precisavam de borracha para vencer. A Amazônia era o único lugar com seringueiras, e os Estados Unidos pagaram ao Brasil para produzir.', cam: [75, 10, 1.3], at: [103.8, 1.29], s: 'l' },
   { t: 'E foram os nordestinos porque a seca de 1942 os empurrava para fora de casa, e o governo os recrutou com promessas que, para muitos, não foram cumpridas.', cam: [-55, -7, 3.2], at: [-38.52, -3.73], s: 'r' }
  ],
  quiz: [
   { q: 'Por que, em 1942, os Aliados precisaram tanto da borracha da Amazônia?', o: ['Porque a borracha da Amazônia era mais barata', 'Porque o Japão tinha conquistado os seringais da Ásia, de onde vinha quase toda a borracha', 'Porque a Alemanha tinha comprado toda a borracha'], a: 1, e: 'A Malásia e as Índias Holandesas caíram em poder do Japão, e a borracha artificial ainda era pouca.' },
   { q: 'Por que a borracha amazônica tinha quebrado em 1912?', o: ['Porque as sementes levadas para a Ásia viraram plantações que produziam mais barato', 'Porque as seringueiras morreram de frio', 'Porque o Brasil proibiu a venda'], a: 0, e: 'As mudas das sementes de Wickham, plantadas em fileiras no Sudeste da Ásia, superaram as árvores espalhadas da floresta.' },
   { q: 'Por que tantos seringueiros não conseguiam sair dos seringais?', o: ['Porque eram proibidos por lei', 'Porque não sabiam o caminho', 'Porque deviam ao dono do seringal, e a dívida, feita de compras caras no barracão, quase nunca acabava'], a: 2, e: 'No aviamento, a borracha era paga barata e as mercadorias, cobradas caro; a dívida prendia o trabalhador.' }
  ],
  cam: [-55, -7, 3.2],
  hl: [{ id: 'RO', k: 'r' }, { id: 'AC', k: 'r' }, { id: 'CE', k: 'o', b: 3 }, { id: 'MYS', k: 's', b: 2, out: 3 }, { id: 'IDN', k: 's', b: 2, out: 3 }],
  marks: [{ p: [-63.9, -8.76], n: 'Porto Velho', k: 'city', at: 'r' }, { p: [-38.52, -3.73], n: 'Fortaleza', k: 'city', at: 'r', b: 3 }]
 }
 ]
},
/* A Primeira Guerra Mundial: números de mortos são estimativas e variam entre os autores; usamos valores arredondados e marcamos como aproximados. */
{
 id: 'ww1', cover: 'img/capas/ww1.jpg', thumb: 'img/capas/ww1-p.jpg', group: 'Impérios, guerras e revoluções', y0: 1914,
 som: ['triste', 'tenso', 'tenso', 'guerra', 'triste', 'triste', 'viagem', 'guerra', 'calmo', 'calmo'],
 title: 'A Primeira Guerra Mundial',
 period: '1914–1918',
 place: 'Europa',
 lead: 'Um tiro em Sarajevo arrastou as potências da Europa para uma guerra de trincheiras que matou cerca de 10 milhões de soldados e redesenhou o mapa.',
 ask: 'Como dois tiros em Sarajevo levaram o mundo inteiro à guerra, e por que ela durou mais de quatro anos?',
 pin: { p: [18.41, 43.86], n: 'Sarajevo' },
 legend: { r: 'Aliados (Entente)', s: 'Impérios Centrais', o: 'Frentes de batalha' },
 sources: 'Christopher Clark, _Os sonâmbulos_ (2012); Margaret MacMillan, _A guerra que acabou com a paz_ (2013); John Keegan, _A Primeira Guerra Mundial_ (1998); Eric Hobsbawm, _A era dos impérios_ (1987); Marinha do Brasil, histórico da Divisão Naval em Operações de Guerra (DNOG); Imperial War Museums (coleções on-line).',
 steps: [
 {
  kind: 'intro', y: '11 de novembro de 1918', t: 'A guerra que mudou o mundo', nopin: 1, hist: 1914,
  beats: [
   { t: 'Às 11 horas da manhã de 11 de novembro de 1918, os canhões pararam na França. Terminava a Primeira Guerra Mundial, que tinha durado mais de quatro anos e envolvido países de todos os continentes.', cam: [12, 48, 4.5], at: [2.9, 49.42], s: 'l', img: { i: 0 } },
   { t: 'Morreram cerca de 10 milhões de soldados e milhões de civis. Quatro impérios desapareceram, e o mapa da Europa foi redesenhado. Tudo tinha começado com dois tiros numa cidade dos Bálcãs, Sarajevo.', at: [18.41, 43.86], s: 'r', img: { off: 1 } },
   { ask: 1 }
  ],
  img: [{ f: 'img/ww1/passchendaele.jpg', fr: 'foto', tl: 'Na lama de Passchendaele', c: 'Soldados britânicos carregam um ferido na lama, perto de Ypres, na Bélgica, em agosto de 1917.', a: 'John Warwick Brooke, 1917 · Imperial War Museums, domínio público, via Wikimedia Commons' }],
  cam: [12, 48, 4.5],
  marks: [{ p: [2.9, 49.42], n: 'Compiègne', k: 'star', at: 'l', out: 1 }, { p: [18.41, 43.86], n: 'Sarajevo', k: 'battle', at: 'r', b: 1 }]
 },
 {
  tt: [1871, 1914], y: '1871–1914', t: 'Uma Europa de impérios', nopin: 1, hist: 1914,
  beats: [
   { t: 'Em 1914, a Europa era dominada por grandes impérios: o Alemão, o Austro-Húngaro, o Russo, o Britânico e o Otomano, além da França, uma república. Eles disputavam colônias, mercados e prestígio, e gastavam fortunas em exércitos e navios.', cam: [18, 50, 3.2], at: [13.4, 52.52], s: 'r', img: { i: 0 } },
   { t: 'Para se proteger, formaram dois blocos. De um lado, a Alemanha e a Áustria-Hungria, chamados depois de Impérios Centrais. Do outro, a França, a Rússia e o Reino Unido, a Entente. Um ataque a um país poderia arrastar todos os aliados.', at: [13.4, 52.52], s: 'r', img: { off: 1 } },
   { np: 1, t: 'Nos Bálcãs, povos como os sérvios queriam se livrar do domínio estrangeiro. Em 1908, a Áustria-Hungria tinha tomado a Bósnia, onde viviam muitos sérvios. A Sérvia, independente e apoiada pela Rússia, via isso como uma afronta.', cam: [19, 44.5, 9], at: [18.41, 43.86], s: 'r' }
  ],
  img: [{ f: 'img/ww1/kitchener.jpg', fr: 'doc', tl: '“Seu país precisa de você”', c: 'Cartaz britânico de 1914 com o ministro da Guerra, lorde Kitchener, chamando voluntários para o exército.', a: 'Alfred Leete, 1914 · domínio público, via Wikimedia Commons' }],
  cam: [18, 50, 3.2],
  hl: [{ id: 'DEU', k: 's', b: 1 }, { id: 'AUT', k: 's', b: 1 }, { id: 'HUN', k: 's', b: 1 }, { id: 'FRA', k: 'r', b: 1 }, { id: 'GBR', k: 'r', b: 1 }, { id: 'RUS', k: 'r', b: 1 }, { id: 'SRB', k: 'r', b: 2 }],
  marks: [{ p: [13.4, 52.52], n: 'Berlim', k: 'cap', at: 'r' }, { p: [16.37, 48.21], n: 'Viena', k: 'cap', at: 'r' }, { p: [2.35, 48.86], n: 'Paris', k: 'cap', at: 'l' }, { p: [-0.13, 51.5], n: 'Londres', k: 'cap', at: 'l' }, { p: [30.3, 59.94], n: 'São Petersburgo', k: 'cap', at: 'r' }, { p: [20.46, 44.82], n: 'Belgrado', k: 'cap', at: 'r', b: 2 }, { p: [18.41, 43.86], n: 'Sarajevo', k: 'city', at: 'l', b: 2 }]
 },
 {
  tt: [1914, 1914], y: 'junho a agosto de 1914', t: 'Os tiros de Sarajevo', nopin: 1, hist: 1914,
  beats: [
   { t: 'Em 28 de junho de 1914, o arquiduque Francisco Ferdinando, herdeiro do trono da Áustria-Hungria, visitava Sarajevo com a mulher, Sofia. Um estudante sérvio da Bósnia de 19 anos, Gavrilo Princip, atirou contra o carro e matou os dois.', cam: [18.41, 44.5, 18], at: [18.41, 43.86], s: 'r', img: { i: 0 } },
   { t: 'Princip fazia parte de um grupo que queria unir a Bósnia à Sérvia, e tinha recebido armas de oficiais sérvios. A Áustria-Hungria culpou a Sérvia e, em 28 de julho, declarou-lhe guerra.', at: [18.41, 43.86], s: 'r', img: { i: 1 } },
   { np: 1, t: 'Então as alianças funcionaram como dominós. A Rússia mobilizou seu exército para defender a Sérvia; a Alemanha declarou guerra à Rússia e à França; para atacar a França, invadiu a Bélgica, e o Reino Unido entrou na guerra. Em uma semana, a Europa inteira estava em guerra.', cam: [14, 50, 3.4], at: [13.4, 52.52], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/ww1/arquiduque.jpg', fr: 'foto', tl: 'O arquiduque em Sarajevo', c: 'Francisco Ferdinando e Sofia saem da prefeitura de Sarajevo e entram no carro, em 28 de junho de 1914, minutos antes de serem mortos.', a: 'autor desconhecido, 1914 · Imperial War Museums, domínio público, via Wikimedia Commons' }, { f: 'img/ww1/petitjournal.jpg', fr: 'doc', tl: 'O atentado no jornal', c: 'O atentado desenhado na capa do suplemento do jornal francês _Le Petit Journal_, em 12 de julho de 1914.', a: '_Le Petit Journal_, 1914 · domínio público, via Wikimedia Commons' }],
  cam: [18.41, 44.5, 18],
  hl: [{ id: 'DEU', k: 's', b: 2 }, { id: 'AUT', k: 's', b: 2 }, { id: 'HUN', k: 's', b: 2 }, { id: 'FRA', k: 'r', b: 2 }, { id: 'GBR', k: 'r', b: 2 }, { id: 'RUS', k: 'r', b: 2 }, { id: 'SRB', k: 'r', b: 2 }, { id: 'BEL', k: 'r', b: 2 }],
  lines: [{ k: 's', n: 'Invasão da Bélgica', v: 'tropa', at: .5, b: 2, p: [[6.6, 50.9], [5.6, 50.63], [4.35, 50.85], [3.7, 50.3]] }],
  marks: [{ p: [18.41, 43.86], n: 'Sarajevo, 28 de junho', k: 'battle', at: 'r', out: 2 }, { p: [13.4, 52.52], n: 'Berlim', k: 'cap', at: 'r', b: 2 }]
 },
 {
  tt: [1914, 1915], y: '1914–1915', t: 'Presos nas trincheiras', nopin: 1, hist: 1914,
  beats: [
   { t: 'Os generais alemães planejavam derrotar a França em poucas semanas, passando pela Bélgica, e depois virar contra a Rússia. Em setembro de 1914, a poucas dezenas de quilômetros de Paris, franceses e britânicos os pararam na batalha do Marne.', cam: [4, 49.6, 14], at: [3.4, 48.95], s: 'r' },
   { t: 'Os dois lados cavaram trincheiras para se proteger das metralhadoras e dos canhões. No fim de 1914, uma linha de trincheiras de cerca de 700 quilômetros ia do mar do Norte até a Suíça. Era a Frente Ocidental.', cam: [4.5, 49.5, 8], at: [5.38, 49.16], s: 'r', img: { i: 0 } },
   { np: 1, t: 'Entre as trincheiras inimigas ficava a terra de ninguém, cheia de arame farpado e crateras. Atacar significava correr por ela sob fogo. Por isso a frente quase não se mexeu durante três anos.', at: [2.88, 50.85], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/ww1/trincheira.jpg', fr: 'foto', tl: 'Uma trincheira', c: 'Soldados britânicos numa trincheira tomada dos alemães no Somme, em julho de 1916. Um vigia observa, os outros dormem.', a: 'John Warwick Brooke, 1916 · Imperial War Museums, domínio público, via Wikimedia Commons' }],
  cam: [4, 49.6, 14],
  lines: [{ k: 's', n: 'Avanço alemão', v: 'tropa', at: .6, out: 1, p: [[6.6, 50.9], [4.6, 50.6], [3.6, 49.9], [3.4, 49.2]] }, { k: 'd', n: 'Frente Ocidental', arrow: false, at: .55, b: 1, p: [[2.6, 51.12], [2.88, 50.85], [2.85, 50.4], [2.7, 50.0], [2.95, 49.6], [3.6, 49.4], [4.6, 49.25], [5.38, 49.16], [5.9, 48.9], [6.6, 48.6], [7.0, 48.1], [7.2, 47.55]] }],
  marks: [{ p: [3.4, 48.95], n: 'Marne', k: 'battle', at: 'r', out: 1 }, { p: [2.35, 48.86], n: 'Paris', k: 'cap', at: 'l' }, { p: [2.88, 50.85], n: 'Ypres', k: 'town', at: 'l', b: 1 }, { p: [5.38, 49.16], n: 'Verdun', k: 'town', at: 'r', b: 1 }]
 },
 {
  tt: [1915, 1916], y: '1915–1916', t: 'Verdun e o Somme', nopin: 1, hist: 1914,
  beats: [
   { t: 'Para romper a frente, os exércitos inventaram armas novas. Em abril de 1915, perto de Ypres, os alemães soltaram gás de cloro, que queimava os pulmões. Logo os dois lados usavam gás, e os soldados passaram a carregar máscaras.', cam: [4.2, 49.8, 14], at: [2.88, 50.85], s: 'r' },
   { t: 'Em fevereiro de 1916, a Alemanha atacou a cidade-fortaleza de Verdun. A batalha durou dez meses e matou cerca de 300 mil soldados franceses e alemães. O chão ficou tão bombardeado que parecia a superfície da Lua.', at: [5.38, 49.16], s: 'r', img: { i: 0 } },
   { np: 1, t: 'Em julho de 1916, britânicos e franceses atacaram no rio Somme. Só no primeiro dia, o exército britânico teve cerca de 57 mil baixas, entre mortos e feridos. Em setembro, apareceram ali os primeiros tanques. Em novembro, a frente tinha andado poucos quilômetros.', at: [2.7, 50.0], s: 'l', img: { i: 1 } }
  ],
  img: [{ f: 'img/ww1/douaumont.jpg', fr: 'foto', tl: 'O forte de Douaumont', c: 'O forte de Douaumont, perto de Verdun, fotografado de avião no fim de 1916: o terreno em volta é só cratera.', a: 'serviço fotográfico do exército alemão, 1916 · domínio público, via Wikimedia Commons' }, { f: 'img/ww1/tanque.jpg', fr: 'foto', tl: 'Um dos primeiros tanques', c: 'Um tanque britânico Mark I no Somme, em 25 de setembro de 1916, dez dias depois da estreia dos tanques.', a: 'Ernest Brooks, 1916 · Imperial War Museums, domínio público, via Wikimedia Commons' }],
  cam: [4.2, 49.8, 14],
  lines: [{ k: 'd', n: 'Frente Ocidental', arrow: false, at: .3, p: [[2.6, 51.12], [2.88, 50.85], [2.85, 50.4], [2.7, 50.0], [2.95, 49.6], [3.6, 49.4], [4.6, 49.25], [5.38, 49.16], [5.9, 48.9], [6.6, 48.6], [7.0, 48.1], [7.2, 47.55]] }],
  marks: [{ p: [2.88, 50.85], n: 'Ypres: gás, 1915', k: 'battle', at: 'l', out: 1 }, { p: [5.38, 49.16], n: 'Verdun, 1916', k: 'battle', at: 'r', b: 1 }, { p: [2.7, 50.0], n: 'Somme, 1916', k: 'battle', at: 'l', b: 2 }]
 },
 {
  tt: [1914, 1918], y: '1914–1918', t: 'Os que não escolheram', nopin: 1, hist: 1914,
  beats: [
   { t: 'Milhões de soldados eram jovens camponeses e operários chamados à força. Nas trincheiras conviviam com lama, ratos, piolhos e cadáveres. Muitos voltaram mutilados ou com traumas de guerra que, na época, mal se entendiam.', cam: [12, 45, 2.6], at: [2.88, 50.85], s: 'r', img: { i: 0 } },
   { t: 'Os impérios trouxeram soldados de suas colônias: mais de 1 milhão de indianos lutaram pelo Reino Unido, e centenas de milhares de africanos, pela França. Na África, milhões de carregadores foram forçados a levar suprimentos, e muitos morreram de fome e doença.', cam: [38, 16, 1.4], at: [77.2, 28.6], s: 'l', img: { i: 1 } },
   { np: 1, t: 'No Império Otomano, que entrou na guerra ao lado da Alemanha, o governo deportou e massacrou os armênios a partir de 1915, acusando-os de ajudar a Rússia. Morreram entre centenas de milhares e mais de 1 milhão de pessoas. É o genocídio armênio.', cam: [36, 40, 7], at: [39.5, 39.0], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/ww1/verdun.jpg', fr: 'foto', tl: 'Soldados franceses', c: 'Soldados franceses de infantaria numa trincheira da região de Verdun, em 1916.', a: 'Agence Rol, 1916 · Biblioteca Nacional da França, domínio público, via Wikimedia Commons' }, { f: 'img/ww1/indianos.jpg', fr: 'foto', tl: 'Soldados indianos', c: 'Soldados indianos feridos caminham por uma aldeia da França, em 1914.', a: 'autor desconhecido, 1914 · Imperial War Museums, domínio público, via Wikimedia Commons' }],
  cam: [12, 45, 2.6],
  hl: [{ id: 'IND', k: 'r', b: 1, out: 2 }, { id: 'SEN', k: 'r', b: 1, out: 2 }, { id: 'TUR', k: 's', b: 2 }],
  zones: [{ c: [40, 39], r: 3.2, k: 'o', n: 'Deportações e massacres de armênios', b: 2 }],
  lines: [{ k: 'r', n: 'Tropas das colônias', v: 'vapor', at: .45, b: 1, out: 2, p: [[72.88, 19.08], [58, 14], [43.4, 12.6], [32.5, 30.5], [20, 35], [5.4, 43.3]] }, { k: 'r', v: 'vapor', b: 1, out: 2, p: [[-17.44, 14.69], [-17, 25], [-10, 36], [-5.6, 36], [5.4, 43.3]] }],
  marks: [{ p: [2.88, 50.85], n: 'Frente Ocidental', k: 'battle', at: 'r', out: 1 }, { p: [72.88, 19.08], n: 'Índia', k: 'town', at: 'r', b: 1, out: 2 }, { p: [-17.44, 14.69], n: 'Senegal', k: 'town', at: 'l', b: 1, out: 2 }]
 },
 {
  tt: [1914, 1918], y: '1914–1918', t: 'Uma guerra mundial', nopin: 1, hist: 1914,
  beats: [
   { t: 'A guerra se espalhou. Em 1915, tropas britânicas, francesas, australianas e neozelandesas tentaram tomar o estreito de Dardanelos, a passagem para Constantinopla, a capital otomana. A campanha de Galípoli durou oito meses e fracassou.', cam: [27, 40.5, 30], at: [26.3, 40.25], s: 'l', img: { i: 0 } },
   { t: 'Lutou-se também no Oriente Médio, na África, no Pacífico e nos mares, onde os submarinos alemães afundavam navios mercantes. Em 1917, eles afundaram navios brasileiros, como o Paraná, perto da França.', cam: [-10, 20, 1.4], at: [-1.4, 49.9], s: 'l' },
   { np: 1, t: 'Em outubro de 1917, o Brasil declarou guerra à Alemanha, o único país da América do Sul a fazê-lo. Mandou uma missão médica à França e uma divisão naval, a DNOG. Em Dacar, na África, a gripe espanhola matou mais de cem marinheiros brasileiros.', at: [-17.44, 14.69], s: 'r', img: { i: 1 } }
  ],
  img: [{ f: 'img/ww1/gallipoli.jpg', fr: 'foto', tl: 'O desembarque em Galípoli', c: 'Soldados australianos desembarcam na enseada de Anzac, em Galípoli, em 25 de abril de 1915.', a: 'Brookes, 1915 · Biblioteca Estadual de Nova Gales do Sul, domínio público, via Wikimedia Commons' }, { f: 'img/ww1/bahia.jpg', fr: 'foto', tl: 'A divisão naval brasileira', c: 'O contratorpedeiro Piauí e o cruzador Bahia, navios da divisão naval brasileira, em Gibraltar, em 1919.', a: 'Marinha do Brasil, 1919 · CC BY-SA 2.0, via Wikimedia Commons' }],
  cam: [27, 40.5, 30],
  hl: [{ id: 'TUR', k: 's', out: 1 }, { id: 'BRA', k: 'r', b: 2 }],
  lines: [{ k: 'r', n: 'A divisão naval brasileira', v: 'vapor', at: .4, b: 2, p: [[-38.5, -12.97], [-35.2, -5.79], [-30, 3], [-20, 12], [-17.44, 14.69], [-14, 25], [-8, 34], [-5.35, 36.14]] }],
  marks: [{ p: [26.3, 40.25], n: 'Galípoli', k: 'battle', at: 'l', out: 1 }, { p: [28.98, 41.01], n: 'Constantinopla', k: 'cap', at: 'r', out: 1 }, { p: [-1.4, 49.9], n: 'Paraná, afundado em 1917', k: 'battle', at: 'l', b: 1, out: 2 }, { p: [-17.44, 14.69], n: 'Dacar', k: 'city', at: 'l', b: 2 }, { p: [-5.35, 36.14], n: 'Gibraltar', k: 'town', at: 'r', b: 2 }]
 },
 {
  tt: [1917, 1918], y: '1917–1918', t: 'Entram os EUA, sai a Rússia', nopin: 1, hist: 1914,
  beats: [
   { t: 'Em 1917, por causa dos ataques dos submarinos a seus navios, os Estados Unidos declararam guerra à Alemanha. Até o fim da guerra, mais de 2 milhões de soldados americanos atravessaram o Atlântico até a França.', cam: [-30, 45, 1.8], at: [-74, 40.7], s: 'r' },
   { t: 'Na Rússia, a guerra trouxe fome e milhões de mortos. Em 1917, o povo derrubou o czar e, em novembro, os bolcheviques de Lênin tomaram o poder. Em março de 1918, assinaram a paz de Brest-Litovsk com a Alemanha, entregando grandes territórios.', cam: [30, 55, 3.2], at: [30.3, 59.94], s: 'r' },
   { np: 1, t: 'Livre da frente russa, a Alemanha fez uma última grande ofensiva na França na primavera de 1918. Ela falhou. Com os americanos chegando, os Aliados contra-atacaram, e o exército alemão começou a recuar.', cam: [4.5, 49.6, 12], at: [3.4, 49.3], s: 'r' }
  ],
  cam: [-30, 45, 1.8],
  hl: [{ id: 'USA', k: 'r', out: 1 }, { id: 'RUS', k: 'r', b: 1, out: 2 }],
  lines: [{ k: 'r', n: 'Soldados americanos', v: 'vapor', at: .5, out: 1, p: [[-74, 40.7], [-50, 45], [-25, 47.5], [-4.49, 48.39]] }, { k: 'd', n: 'Frente Ocidental', arrow: false, at: .3, b: 2, p: [[2.6, 51.12], [2.88, 50.85], [2.85, 50.4], [2.7, 50.0], [2.95, 49.6], [3.6, 49.4], [4.6, 49.25], [5.38, 49.16], [5.9, 48.9], [6.6, 48.6], [7.0, 48.1], [7.2, 47.55]] }],
  marks: [{ p: [-4.49, 48.39], n: 'Brest', k: 'town', at: 'b', out: 1 }, { p: [30.3, 59.94], n: 'Petrogrado, 1917', k: 'star', at: 'r', b: 1, out: 2 }, { p: [23.7, 52.1], n: 'Brest-Litovsk', k: 'town', at: 'l', b: 1, out: 2 }, { p: [3.4, 49.3], n: 'Ofensiva de 1918', k: 'battle', at: 'r', b: 2 }]
 },
 {
  tt: [1918, 1923], y: '1918–1923', t: 'Um mapa novo', nopin: 1, hist: 1914,
  beats: [
   { t: 'Em 11 de novembro de 1918, num vagão de trem na floresta de Compiègne, a Alemanha assinou o armistício. O imperador alemão já tinha fugido para a Holanda, e a Alemanha virou república.', cam: [2.9, 49.42, 60], at: [2.9, 49.42], s: 'r', img: { i: 0 } },
   { hist: 1920, lado: 1, t: 'Em 28 de junho de 1919, cinco anos depois de Sarajevo, foi assinado o Tratado de Versalhes. A Alemanha perdeu territórios, teve de reduzir o exército e foi obrigada a aceitar a culpa pela guerra e a pagar enormes indenizações.', cam: [14, 50, 3.2], at: [2.12, 48.8], s: 'l', img: { i: 1 } },
   { np: 1, t: 'Os impérios Austro-Húngaro, Russo e Otomano se desfizeram. Surgiram ou renasceram países como a Polônia, a Tchecoslováquia, a Iugoslávia, a Finlândia e os países bálticos. Ao mesmo tempo, a gripe espanhola de 1918 matou mais gente do que a própria guerra.', cam: [20, 50, 2.8], at: [21, 52.2], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/ww1/vagao.jpg', fr: 'foto', tl: 'O vagão do armistício', c: 'O marechal francês Ferdinand Foch (ao centro) e outros oficiais aliados diante do vagão onde o armistício foi assinado, em Compiègne, em 11 de novembro de 1918.', a: 'autor desconhecido, 1918 · domínio público, via Wikimedia Commons' }, { f: 'img/ww1/versalhes.jpg', fr: 'quadro', tl: 'A paz de Versalhes', c: 'A assinatura do tratado de paz no Salão dos Espelhos do palácio de Versalhes, em 28 de junho de 1919, pintada por William Orpen.', a: 'William Orpen, 1919 · Imperial War Museums, domínio público, via Wikimedia Commons' }],
  cam: [2.9, 49.42, 60],
  hl: [{ id: 'POL', k: 'r', b: 2 }, { id: 'CZE', k: 'r', b: 2 }, { id: 'SVK', k: 'r', b: 2 }, { id: 'FIN', k: 'r', b: 2 }, { id: 'EST', k: 'r', b: 2 }, { id: 'LVA', k: 'r', b: 2 }, { id: 'LTU', k: 'r', b: 2 }],
  marks: [{ p: [2.9, 49.42], n: 'Compiègne', k: 'star', at: 'r', out: 1 }, { p: [2.12, 48.8], n: 'Versalhes', k: 'star', at: 'l', b: 1, out: 2 }]
 },
 {
  kind: 'epi', y: 'hoje', t: 'A guerra que não acabou com as guerras', nopin: 1,
  beats: [
   { t: 'Na época, muitos a chamaram de “a guerra para acabar com todas as guerras”. Vinte anos depois, a Alemanha, humilhada em Versalhes e governada por Hitler, começou a Segunda Guerra Mundial. Hoje, o 11 de novembro é feriado em vários países, que lembram seus mortos.', cam: [12, 48, 4.5], at: [2.9, 49.42], s: 'l' },
   { ask: 1 },
   { np: 1, t: 'Os tiros de Sarajevo viraram guerra mundial porque os impérios estavam presos a alianças: quando a Áustria atacou a Sérvia, a Rússia, a Alemanha, a França e o Reino Unido entraram em cadeia, e trouxeram suas colônias.', cam: [14, 48, 3.4], at: [18.41, 43.86], s: 'r' },
   { t: 'E ela durou tanto porque as metralhadoras, os canhões e as trincheiras favoreciam quem se defendia: atacar custava milhares de vidas por poucos metros. Só o cansaço, a entrada dos EUA e a saída da Rússia mudaram o equilíbrio.', cam: [4.5, 49.6, 9], at: [5.38, 49.16], s: 'r' }
  ],
  quiz: [
   { q: 'Por que o assassinato de um arquiduque virou uma guerra entre várias potências?', o: ['Porque os países estavam ligados por alianças, e a declaração de guerra a um puxava os outros', 'Porque o arquiduque era rei de todos esses países', 'Porque Princip era um general alemão'], a: 0, e: 'A Áustria atacou a Sérvia; a Rússia defendeu a Sérvia; a Alemanha, aliada da Áustria, atacou a Rússia e a França; a invasão da Bélgica trouxe o Reino Unido.' },
   { q: 'Por que a Frente Ocidental quase não se mexeu por três anos?', o: ['Porque os soldados se recusavam a lutar', 'Porque as trincheiras, as metralhadoras e o arame farpado tornavam os ataques suicidas', 'Porque a neve impedia os ataques'], a: 1, e: 'Defender era muito mais fácil do que atacar: em Verdun e no Somme, centenas de milhares morreram por poucos quilômetros.' },
   { q: 'Por que o Tratado de Versalhes ajudou a preparar uma nova guerra?', o: ['Porque deu a Alemanha à França', 'Porque proibiu a Alemanha de ter fronteiras', 'Porque humilhou a Alemanha, com perdas de território, culpa e indenizações, o que foi explorado depois por Hitler'], a: 2, e: 'O ressentimento contra Versalhes foi uma das bandeiras do nazismo, e a Segunda Guerra começou vinte anos depois.' }
  ],
  cam: [12, 48, 4.5],
  marks: [{ p: [2.9, 49.42], n: 'Compiègne', k: 'star', at: 'l' }, { p: [18.41, 43.86], n: 'Sarajevo', k: 'battle', at: 'r', b: 2 }, { p: [5.38, 49.16], n: 'Verdun', k: 'battle', at: 'r', b: 3 }]
 }
 ]
},
/* A Revolução Francesa: os números de vítimas do Terror e da guerra da Vendeia são estimativas e variam muito entre os historiadores. */
{
 id: 'revfrancesa', cover: 'img/capas/revfrancesa.jpg', thumb: 'img/capas/revfrancesa-p.jpg', group: 'Impérios, guerras e revoluções', y0: 1789,
 som: ['epico', 'calmo', 'tenso', 'epico', 'viagem', 'guerra', 'triste', 'misterio', 'calmo'],
 title: 'A Revolução Francesa',
 period: '1789–1799',
 place: 'Paris',
 lead: 'Um reino falido, o pão caro e ideias novas: em 1789, os franceses tomaram a Bastilha, declararam os direitos do homem e, quatro anos depois, guilhotinaram o rei.',
 ask: 'Por que o povo da França se revoltou contra o rei em 1789, e por que a revolução terminou com um general no poder?',
 pin: { p: [2.369, 48.853], n: 'A Bastilha' },
 legend: { r: 'França', s: 'Repressão e guerra', o: 'Ideias que se espalharam' },
 sources: 'Georges Lefebvre, _1789: o surgimento da Revolução Francesa_ (1939); François Furet e Mona Ozouf, _Dicionário crítico da Revolução Francesa_ (1988); Eric Hobsbawm, _A era das revoluções_ (1962); Peter McPhee, _The French Revolution, 1789–1799_ (2002); Declaração dos Direitos do Homem e do Cidadão (1789).',
 steps: [
 {
  kind: 'intro', y: '14 de julho de 1789', t: 'O dia da Bastilha', nopin: 1,
  beats: [
   { t: 'Todo 14 de julho é feriado nacional na França. A data lembra o dia de 1789 em que uma multidão de Paris tomou a Bastilha, uma velha fortaleza usada como prisão, símbolo do poder absoluto do rei.', cam: [2.35, 48.86, 500], at: [2.369, 48.853], s: 'r', img: { i: 0 } },
   { t: 'Foi o começo da Revolução Francesa. Em dez anos, ela acabou com a monarquia absoluta, proclamou que os homens nascem livres e iguais em direitos, executou um rei e espalhou ideias que mudaram o mundo, inclusive o Brasil.', cam: [2, 47, 8], at: [2.35, 48.86], s: 'r', img: { off: 1 } },
   { ask: 1 }
  ],
  img: [{ f: 'img/revfrancesa/bastilha.jpg', fr: 'quadro', tl: 'A tomada da Bastilha', c: 'A tomada da Bastilha, em 14 de julho de 1789, pintada no mesmo ano por Jean-Pierre Houël. No centro, a prisão do governador da fortaleza.', a: 'Jean-Pierre Houël, 1789 · Biblioteca Nacional da França, domínio público, via Wikimedia Commons' }],
  cam: [2.35, 48.86, 500],
  hl: [{ id: 'FRA', k: 'r', b: 1 }],
  marks: [{ p: [2.369, 48.853], n: 'A Bastilha', k: 'battle', at: 'r', out: 1 }, { p: [2.35, 48.86], n: 'Paris', k: 'cap', at: 'r', b: 1 }]
 },
 {
  tt: [1774, 1789], y: '1774–1789', t: 'Um reino de privilégios', nopin: 1, hist: 1783,
  beats: [
   { t: 'A França era o país mais populoso da Europa ocidental, com cerca de 28 milhões de pessoas. O rei Luís XVI governava com poder absoluto, do palácio de Versalhes, perto de Paris.', cam: [2, 47, 8], at: [2.12, 48.8], s: 'r', img: { i: 0 } },
   { t: 'A sociedade era dividida em três ordens, ou estados: o clero, a nobreza e o Terceiro Estado, todo o resto, mais de 95% da população. Clero e nobreza tinham privilégios e quase não pagavam impostos; os camponeses pagavam ao rei, à Igreja e aos senhores.', at: [2.35, 48.86], s: 'r', img: { i: 1 } },
   { np: 1, t: 'O reino estava falido, endividado pelas guerras, inclusive a ajuda à independência dos Estados Unidos. Em 1788, uma colheita ruim fez o preço do pão disparar, e muitas famílias gastavam mais da metade do que ganhavam só com pão.', at: [2.35, 48.86], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/revfrancesa/luis16.jpg', fr: 'quadro', tl: 'Luís XVI', c: 'Luís XVI, rei da França, com o manto da coroação, num retrato de Antoine-François Callet de 1779.', a: 'Antoine-François Callet, 1779 · domínio público, via Wikimedia Commons' }, { f: 'img/revfrancesa/ordens.jpg', fr: 'doc', tl: 'O peso dos privilégios', c: 'Caricatura de 1789: um camponês velho, o Terceiro Estado, carrega nas costas um padre e um nobre. A legenda diz, num francês de roça, que é preciso esperar que esse jogo acabe logo.', a: 'autor anônimo, 1789 · Museu Carnavalet, CC0, via Wikimedia Commons' }],
  cam: [2, 47, 8],
  hl: [{ id: 'FRA', k: 'r' }],
  marks: [{ p: [2.12, 48.8], n: 'Versalhes', k: 'star', at: 'l' }, { p: [2.35, 48.86], n: 'Paris', k: 'cap', at: 'r', b: 1 }]
 },
 {
  tt: [1789, 1789], y: 'maio e junho de 1789', t: 'O juramento do Jogo da Pela', nopin: 1, hist: 1783,
  beats: [
   { t: 'Sem dinheiro, o rei convocou os Estados Gerais, uma assembleia dos três estados que não se reunia desde 1614. Em maio de 1789, cerca de 1.200 deputados chegaram a Versalhes.', cam: [2.25, 48.83, 500], at: [2.12, 48.8], s: 'l' },
   { t: 'Cada estado tinha um voto, e o clero e a nobreza sempre podiam vencer o Terceiro Estado por dois a um. Os deputados do Terceiro Estado se recusaram a aceitar isso e, em 17 de junho, declararam-se Assembleia Nacional, representante de toda a nação.', at: [2.12, 48.8], s: 'l' },
   { np: 1, t: 'Em 20 de junho, encontraram a sala trancada e se reuniram numa quadra de jogo da pela, um antepassado do tênis. Ali juraram não se separar até dar à França uma Constituição, uma lei acima do próprio rei.', at: [2.123, 48.802], s: 'l', img: { i: 0 } }
  ],
  img: [{ f: 'img/revfrancesa/jeudepaume.jpg', fr: 'quadro', tl: 'O juramento', c: 'O juramento do Jogo da Pela, em 20 de junho de 1789, pintado por Jacques-Louis David. Os deputados erguem o braço; no centro, de pé, o presidente da assembleia lê o juramento.', a: 'Jacques-Louis David, década de 1790 · domínio público, via Wikimedia Commons' }],
  cam: [2.25, 48.83, 500],
  marks: [{ p: [2.12, 48.8], n: 'Palácio de Versalhes', k: 'star', at: 'l', out: 2 }, { p: [2.123, 48.802], n: 'Sala do Jogo da Pela', k: 'town', at: 'l', b: 2 }, { p: [2.35, 48.86], n: 'Paris', k: 'cap', at: 'r' }]
 },
 {
  tt: [1789, 1789], y: 'julho e agosto de 1789', t: 'A Bastilha e os direitos', nopin: 1, hist: 1783,
  beats: [
   { t: 'O rei juntou tropas em volta de Paris, e o povo temeu que a Assembleia fosse dissolvida à força. Em 14 de julho, uma multidão em busca de armas e pólvora atacou a Bastilha. O governador foi morto, e a fortaleza, demolida nos meses seguintes.', cam: [2.35, 48.86, 500], at: [2.369, 48.853], s: 'r' },
   { t: 'No campo, espalhou-se o Grande Medo: boatos de bandidos levaram camponeses a atacar castelos e queimar os papéis de suas dívidas com os senhores. Na noite de 4 de agosto, a Assembleia aboliu os privilégios da nobreza e do clero.', cam: [2, 47, 8], at: [3.5, 47], s: 'r' },
   { np: 1, t: 'Em 26 de agosto, aprovou a Declaração dos Direitos do Homem e do Cidadão. O primeiro artigo diz que os homens nascem e permanecem livres e iguais em direitos. As mulheres e os escravizados das colônias, porém, ficaram de fora.', at: [2.35, 48.86], s: 'r', img: { i: 0 } }
  ],
  img: [{ f: 'img/revfrancesa/declaracao.jpg', fr: 'quadro', tl: 'A Declaração', c: 'A Declaração dos Direitos do Homem e do Cidadão, pintada como se fosse uma lei gravada em pedra, por Jean-Jacques Le Barbier, em 1789.', a: 'Jean-Jacques Le Barbier, 1789 · Museu Carnavalet, domínio público, via Wikimedia Commons' }],
  cam: [2.35, 48.86, 500],
  hl: [{ id: 'FRA', k: 'r', b: 1 }],
  zones: [{ c: [3.5, 46.5], r: 2.2, k: 'o', n: 'O Grande Medo no campo', b: 1, out: 2 }],
  marks: [{ p: [2.369, 48.853], n: 'A Bastilha', k: 'battle', at: 'r', out: 1 }, { p: [2.35, 48.86], n: 'Paris', k: 'cap', at: 'r', b: 1 }]
 },
 {
  tt: [1789, 1791], y: '1789–1791', t: 'O rei levado a Paris', nopin: 1, hist: 1783,
  beats: [
   { t: 'Em 5 de outubro de 1789, milhares de mulheres de Paris, revoltadas com a falta de pão, marcharam até Versalhes. No dia seguinte, obrigaram o rei e a família a irem morar em Paris, no palácio das Tulherias, sob o olhar do povo.', cam: [2.25, 48.83, 500], at: [2.12, 48.8], s: 'l', img: { i: 0 } },
   { t: 'Em junho de 1791, a família real fugiu disfarçada, rumo à fronteira, onde esperava a ajuda de tropas fiéis e da Áustria, terra da rainha Maria Antonieta. Foi reconhecida e presa na cidadezinha de Varennes.', cam: [3.6, 49.0, 30], at: [5.03, 49.23], s: 'r', img: { off: 1 } },
   { np: 1, t: 'Desde então, muitos franceses deixaram de confiar no rei. Em setembro, ele jurou a primeira Constituição, que fazia da França uma monarquia com o poder do rei limitado.', at: [2.35, 48.86], s: 'r' }
  ],
  img: [{ f: 'img/revfrancesa/mulheres.jpg', fr: 'quadro', tl: 'A marcha das mulheres', c: 'A marcha das mulheres a Versalhes, imaginada pelo pintor inglês Valentine Prinsep, por volta de 1895.', a: 'Valentine Cameron Prinsep, c. 1895 · Museus de Sheffield, domínio público, via Wikimedia Commons' }],
  cam: [2.25, 48.83, 500],
  lines: [{ k: 'o', n: 'Marcha das mulheres', v: 'pe', at: .5, out: 1, p: [[2.33, 48.857], [2.25, 48.83], [2.17, 48.81], [2.12, 48.8]] }, { k: 's', n: 'A fuga do rei', v: 'tropa', at: .5, b: 1, out: 2, p: [[2.33, 48.86], [3.1, 48.9], [3.9, 48.97], [4.5, 49.0], [5.03, 49.23]] }],
  marks: [{ p: [2.12, 48.8], n: 'Versalhes', k: 'star', at: 'l', out: 1 }, { p: [2.33, 48.862], n: 'Tulherias', k: 'town', at: 'r', out: 1 }, { p: [5.03, 49.23], n: 'Varennes', k: 'battle', at: 'r', b: 1, out: 2 }, { p: [2.35, 48.86], n: 'Paris', k: 'cap', at: 'l', b: 1 }]
 },
 {
  tt: [1792, 1793], y: '1792–1793', t: 'Guerra e república', nopin: 1, hist: 1783,
  beats: [
   { t: 'Os reis da Europa temiam que a revolução se espalhasse. Em abril de 1792, a França declarou guerra à Áustria, logo apoiada pela Prússia. Voluntários de Marselha marcharam para Paris cantando um hino novo, que ficou conhecido como a Marselhesa.', cam: [6, 48, 4], at: [5.37, 43.3], s: 'r' },
   { t: 'Em agosto, acusando o rei de trair o país em favor do inimigo, o povo de Paris invadiu as Tulherias. Em 20 de setembro, o exército francês deteve os prussianos em Valmy. No dia seguinte, a monarquia foi abolida e proclamou-se a República.', at: [4.77, 49.08], s: 'r' },
   { np: 1, t: 'Luís XVI foi julgado por traição e condenado à morte. Em 21 de janeiro de 1793, foi guilhotinado numa praça de Paris, a atual praça da Concórdia, diante de uma multidão.', cam: [2.35, 48.86, 500], at: [2.321, 48.866], s: 'r', img: { i: 0 } }
  ],
  img: [{ f: 'img/revfrancesa/execucao.jpg', fr: 'doc', tl: 'A execução do rei', c: 'A execução de Luís XVI, em 21 de janeiro de 1793, cercada pela tropa, numa gravura de 1794.', a: 'Isidore Stanislas Helman, segundo Charles Monnet, 1794 · domínio público, via Wikimedia Commons' }],
  cam: [6, 48, 4],
  hl: [{ id: 'AUT', k: 's', out: 2 }, { id: 'DEU', k: 's', out: 2 }],
  lines: [{ k: 'o', n: 'Os voluntários de Marselha', v: 'pe', at: .5, out: 1, p: [[5.37, 43.3], [4.83, 45.76], [4.3, 47.0], [3.5, 48.2], [2.35, 48.86]] }, { k: 's', n: 'Invasão prussiana', v: 'tropa', at: .4, b: 1, out: 2, p: [[6.6, 49.8], [5.8, 49.5], [4.77, 49.08]] }],
  marks: [{ p: [5.37, 43.3], n: 'Marselha', k: 'city', at: 'r', out: 1 }, { p: [2.35, 48.86], n: 'Paris', k: 'cap', at: 'l', out: 2 }, { p: [4.77, 49.08], n: 'Valmy', k: 'battle', at: 'r', b: 1, out: 2 }, { p: [2.321, 48.866], n: 'Praça da Revolução, hoje Concórdia', k: 'battle', at: 'r', b: 2 }]
 },
 {
  tt: [1793, 1794], y: '1793–1794', t: 'O Terror', nopin: 1, hist: 1783,
  beats: [
   { t: 'Com guerra nas fronteiras e revoltas dentro do país, um pequeno grupo, o Comitê de Salvação Pública, tomou o poder. Seu líder mais conhecido era o advogado Maximilien Robespierre. Para eles, a república só sobreviveria eliminando os inimigos.', cam: [1.5, 47, 7], at: [2.35, 48.86], s: 'r', img: { i: 0 } },
   { t: 'Começou o Terror. Bastava uma suspeita para ir à guilhotina. Cerca de 17 mil pessoas foram condenadas à morte por tribunais, e muitas outras morreram nas prisões. A rainha Maria Antonieta e Olympe de Gouges, que escrevera uma declaração dos direitos da mulher, estavam entre elas.', at: [2.35, 48.86], s: 'r', img: { off: 1 } },
   { np: 1, t: 'Na Vendeia, no oeste, camponeses católicos se revoltaram contra a república. A repressão matou mais de 100 mil pessoas, muitas delas civis; em Nantes, presos foram afogados no rio Loire. Em julho de 1794, o próprio Robespierre foi derrubado e guilhotinado.', at: [-1.2, 46.7], s: 'r' }
  ],
  img: [{ f: 'img/revfrancesa/robespierre.jpg', fr: 'quadro', tl: 'Robespierre', c: 'Maximilien Robespierre, num retrato anônimo de cerca de 1790.', a: 'pintor anônimo, c. 1790 · Museu Carnavalet, CC0, via Wikimedia Commons' }],
  cam: [1.5, 47, 7],
  zones: [{ c: [-1.0, 46.8], r: .9, k: 's', n: 'Guerra da Vendeia', b: 2 }],
  marks: [{ p: [2.35, 48.86], n: 'Paris', k: 'cap', at: 'r' }, { p: [4.83, 45.76], n: 'Lyon', k: 'battle', at: 'r', b: 1 }, { p: [-1.55, 47.22], n: 'Nantes', k: 'battle', at: 'l', b: 2 }]
 },
 {
  tt: [1795, 1799], y: '1795–1799', t: 'O general', nopin: 1, hist: 1783,
  beats: [
   { t: 'Depois do Terror, a república passou a ser governada por um Diretório de cinco homens. O governo era fraco, havia corrupção e a guerra continuava. Os generais vitoriosos ganhavam cada vez mais prestígio.', cam: [6, 46, 3.2], at: [2.35, 48.86], s: 'r' },
   { t: 'O mais famoso era Napoleão Bonaparte, um oficial da Córsega. Em 1796 e 1797, ele derrotou os austríacos no norte da Itália; em 1798, levou um exército ao Egito.', cam: [15, 38, 2.2], at: [9.19, 45.46], s: 'r' },
   { np: 1, t: 'Em novembro de 1799, de volta à França, Napoleão deu um golpe de Estado com apoio da tropa. A Revolução terminava com um general no poder. Em 1804, ele se coroou imperador.', cam: [2.25, 48.83, 500], at: [2.22, 48.84], s: 'l', img: { i: 0 } }
  ],
  img: [{ f: 'img/revfrancesa/brumario.jpg', fr: 'quadro', tl: 'O golpe de Napoleão', c: 'Napoleão, de uniforme, cercado pelos deputados do Conselho dos Quinhentos em Saint-Cloud, durante o golpe de 1799, numa pintura de François Bouchot de 1840.', a: 'François Bouchot, 1840 · Palácio de Versalhes, domínio público, via Wikimedia Commons' }],
  cam: [6, 46, 3.2],
  lines: [{ k: 's', n: 'Campanhas de Napoleão', v: 'tropa', at: .5, b: 1, out: 2, p: [[7.26, 43.7], [8.4, 44.4], [9.19, 45.46], [11.0, 45.44]] }, { k: 's', v: 'nau', b: 1, out: 2, p: [[5.93, 43.12], [9.5, 41], [14.5, 36], [24, 33.6], [29.92, 31.2]] }],
  marks: [{ p: [2.35, 48.86], n: 'Paris', k: 'cap', at: 'r', out: 1 }, { p: [9.19, 45.46], n: 'Milão', k: 'city', at: 'r', b: 1, out: 2 }, { p: [29.92, 31.2], n: 'Egito', k: 'town', at: 'r', b: 1, out: 2 }, { p: [2.22, 48.84], n: 'Saint-Cloud', k: 'star', at: 'l', b: 2 }]
 },
 {
  kind: 'epi', y: 'hoje', t: 'Liberdade, igualdade, fraternidade', nopin: 1,
  beats: [
   { t: 'O lema “liberdade, igualdade, fraternidade” e a Marselhesa são hoje símbolos da França. A revolução também criou o sistema métrico, com o metro e o quilo. Em 1794 aboliu a escravidão nas colônias, depois da revolta do Haiti; Napoleão a restabeleceria em 1802.', cam: [-30, 25, 1.3], at: [2.35, 48.86], s: 'r' },
   { t: 'As ideias chegaram ao Brasil. Em 1798, na Conjuração Baiana, alfaiates, soldados e escravizados de Salvador pediram uma república e o fim da escravidão; quatro deles foram enforcados em 1799.', cam: [-30, 8, 1.3], at: [-38.5, -12.97], s: 'r' },
   { ask: 1 },
   { np: 1, t: 'O povo se revoltou porque o reino estava falido, o pão estava caro e os privilégios de poucos pesavam sobre a maioria, enquanto as ideias novas diziam que o poder vem da nação, não do rei.', cam: [2, 47, 8], at: [2.35, 48.86], s: 'r' },
   { t: 'E terminou com um general porque a guerra contra os reis da Europa, as revoltas internas e o Terror deixaram o país cansado e dividido. Um governo fraco abriu espaço para quem tinha o exército e as vitórias.', at: [2.22, 48.84], s: 'l' }
  ],
  quiz: [
   { q: 'Por que o rei convocou os Estados Gerais em 1789?', o: ['Porque o reino estava falido e ele precisava de novos impostos', 'Porque queria abdicar', 'Porque os Estados Unidos exigiram'], a: 0, e: 'As dívidas das guerras e a crise do pão levaram Luís XVI a chamar a assembleia, que não se reunia desde 1614.' },
   { q: 'Por que o Terceiro Estado se declarou Assembleia Nacional?', o: ['Porque o rei mandou', 'Porque, com um voto por estado, o clero e a nobreza sempre o venceriam, embora ele representasse mais de 95% do povo', 'Porque queria a volta dos privilégios'], a: 1, e: 'Ao se declarar a assembleia da nação inteira, o Terceiro Estado desafiou o poder do rei e das ordens privilegiadas.' },
   { q: 'Por que Napoleão conseguiu tomar o poder em 1799?', o: ['Porque era herdeiro do trono', 'Porque foi eleito pelo povo em 1789', 'Porque o governo era fraco e dividido, e ele tinha prestígio e o apoio do exército'], a: 2, e: 'Depois do Terror, o Diretório não tinha força; um general vitorioso, com tropas, deu o golpe.' }
  ],
  cam: [-30, 25, 1.3],
  hl: [{ id: 'FRA', k: 'r', out: 1 }, { id: 'HTI', k: 'o', out: 1 }, { id: 'BA', k: 'o', b: 1, out: 2 }],
  marks: [{ p: [2.35, 48.86], n: 'Paris', k: 'cap', at: 'r' }, { p: [-72.34, 18.54], n: 'Haiti', k: 'town', at: 'r', out: 1 }, { p: [-38.5, -12.97], n: 'Salvador, 1798', k: 'battle', at: 'r', b: 1, out: 2 }, { p: [2.22, 48.84], n: 'Saint-Cloud', k: 'star', at: 'l', b: 4 }]
 }
 ]
},
/* Gilgamesh: se o rei existiu é incerto (só aparece em listas e poemas posteriores). A epopeia é contada aqui como história, e não como fato; os lugares das aventuras são os que os próprios textos indicam, alguns só aproximados. */
{
 id: 'gilgamesh', cover: 'img/capas/gilgamesh.jpg', thumb: 'img/capas/gilgamesh-p.jpg', group: 'Antiguidade', y0: -2700, lay: ['rios'],
 som: ['misterio', 'antigo', 'calmo', 'epico', 'triste', 'mar', 'misterio', 'calmo'],
 title: 'Gilgamesh e as primeiras cidades',
 period: 'c. 3200–1200 a.C.',
 place: 'Mesopotâmia (Iraque)',
 lead: 'Entre os rios Tigre e Eufrates nasceram as primeiras cidades e a escrita. Numa delas, Uruk, reinou Gilgamesh, herói da história escrita mais antiga que conhecemos.',
 ask: 'Como uma história escrita em barro há mais de 3 mil anos chegou até nós, e por que ela conta um dilúvio parecido com o de Noé?',
 pin: { p: [45.64, 31.32], n: 'Uruk' },
 legend: { r: 'Mesopotâmia', s: 'Destruição', o: 'Aventuras de Gilgamesh' },
 sources: 'Andrew George, _The Epic of Gilgamesh_ (Penguin, 1999) e _The Babylonian Gilgamesh Epic_ (2003); Jacyntho Lins Brandão, _Ele que o abismo viu: epopeia de Gilgámesh_ (2017); David Damrosch, _The Buried Book_ (2007); Museu Britânico, Flood Tablet (K.3375); UNESCO, Ahwar do sul do Iraque (2016).',
 steps: [
 {
  kind: 'intro', y: '1872', t: 'Um dilúvio escrito em barro', nopin: 1,
  beats: [
   { t: 'Em 1872, em Londres, um jovem funcionário do Museu Britânico, George Smith, decifrava placas de barro cobertas de pequenos sinais em forma de cunha. Numa delas, leu a história de um homem que um deus mandou construir um barco para escapar de um dilúvio.', cam: [20, 42, 2.4], at: [-0.13, 51.52], s: 'r', img: { i: 0 } },
   { t: 'Era uma história parecida com a de Noé, na Bíblia, mas escrita muito antes, na Mesopotâmia, a terra entre os rios Tigre e Eufrates, onde hoje fica o Iraque. Fazia parte de um longo poema sobre um rei chamado Gilgamesh.', cam: [44, 33, 9], at: [45.64, 31.32], s: 'r', img: { off: 1 } },
   { ask: 1 }
  ],
  img: [{ f: 'img/gilgamesh/smith.jpg', fr: 'foto', tl: 'George Smith', c: 'George Smith (1840–1876), que começou como gravador de notas de dinheiro e aprendeu sozinho a ler a escrita cuneiforme.', a: 'autor desconhecido · domínio público, via Wikimedia Commons' }],
  cam: [20, 42, 2.4],
  hl: [{ id: 'IRQ', k: 'r', b: 1 }],
  marks: [{ p: [-0.13, 51.52], n: 'Museu Britânico, Londres', k: 'star', at: 'r', out: 1 }, { p: [45.64, 31.32], n: 'Uruk', k: 'city', at: 'r', b: 1 }]
 },
 {
  tt: [-3500, -2900], y: 'c. 3500–2900 a.C.', t: 'As primeiras cidades', nopin: 1,
  beats: [
   { t: 'No sul da Mesopotâmia quase não chove. Mas os rios trazem água e lama fértil. Há mais de 5 mil anos, os sumérios cavaram canais para irrigar os campos, colheram muita cevada e puderam alimentar muita gente num só lugar.', cam: [45.5, 32.2, 14], at: [45.9, 31.0], s: 'r' },
   { t: 'Assim nasceram as primeiras cidades do mundo, como Ur, Eridu, Nipur e Uruk. Por volta de 3000 a.C., Uruk tinha dezenas de milhares de moradores, templos enormes de tijolo e uma muralha de cerca de 9 quilômetros.', at: [45.64, 31.32], s: 'r', img: { i: 0 } },
   { np: 1, t: 'Numa cidade, nem todos plantavam: havia sacerdotes, artesãos, soldados, comerciantes e escravizados. Para governar tanta gente e tantos bens, os templos precisavam controlar o que entrava e saía dos armazéns.', at: [45.64, 31.32], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/gilgamesh/uruk.jpg', fr: 'foto', tl: 'As ruínas de Uruk', c: 'As ruínas de Uruk, hoje Warka, no deserto do sul do Iraque. Os rios mudaram de lugar e deixaram a cidade longe da água.', a: 'Andy Holmes, Real Força Aérea britânica, 2020 · Open Government Licence, via Wikimedia Commons' }],
  cam: [45.5, 32.2, 14],
  zones: [{ c: [45.7, 31.4], r: 1.3, k: 'r', n: 'Suméria' }],
  marks: [{ p: [45.64, 31.32], n: 'Uruk', k: 'city', at: 'r' }, { p: [46.1, 30.96], n: 'Ur', k: 'city', at: 'r', b: 1 }, { p: [45.99, 30.82], n: 'Eridu', k: 'city', at: 'b', b: 1 }, { p: [45.23, 32.13], n: 'Nipur', k: 'city', at: 'l', b: 1 }]
 },
 {
  tt: [-3200, -2600], y: 'c. 3200 a.C.', t: 'A invenção da escrita', nopin: 1,
  beats: [
   { t: 'Foi em Uruk, por volta de 3200 a.C., que apareceram as tabuinhas de escrita mais antigas que se conhecem. Os escribas apertavam uma ponta de junco no barro mole, desenhando sinais. Depois, o barro secava ao sol.', cam: [45.64, 31.32, 60], at: [45.64, 31.32], s: 'r', img: { i: 0 } },
   { t: 'No começo, a escrita servia para contas: quantos sacos de cevada, quantas ovelhas, quanto cada trabalhador recebia. Com o tempo, os sinais viraram cunhas e passaram a anotar sons e palavras. É a escrita cuneiforme, de cunha.', at: [45.64, 31.32], s: 'r', img: { off: 1 } },
   { np: 1, t: 'Com ela, escreveram-se leis, cartas, orações e histórias. Por quase 3 mil anos, povos diferentes da região, como babilônios e assírios, usaram a escrita cuneiforme.', cam: [43, 34, 5], at: [44.42, 32.54], s: 'r' }
  ],
  img: [{ f: 'img/gilgamesh/conta.jpg', fr: 'foto', tl: 'Uma conta de cevada', c: 'Uma tabuinha suméria de cerca de 3100 a.C. com a conta da distribuição de cevada e trigo. Os buracos redondos são números.', a: 'Museu Metropolitano de Arte de Nova York · CC0, via Wikimedia Commons' }],
  cam: [45.64, 31.32, 60],
  marks: [{ p: [45.64, 31.32], n: 'Uruk', k: 'city', at: 'r' }, { p: [44.42, 32.54], n: 'Babilônia', k: 'city', at: 'l', b: 2 }, { p: [43.15, 36.36], n: 'Assíria (Nínive)', k: 'city', at: 'r', b: 2 }]
 },
 {
  tt: [-2700, -2700], y: 'c. 2700 a.C. (segundo a lenda)', t: 'O rei e o homem selvagem', nopin: 1,
  beats: [
   { t: 'Uma antiga lista de reis diz que Gilgamesh governou Uruk. Se existiu, viveu por volta de 2700 a.C., mas não há nenhuma inscrição da época com seu nome. Séculos depois, os poetas fizeram dele o herói de uma epopeia, um longo poema.', cam: [45, 32, 10], at: [45.64, 31.32], s: 'r', img: { i: 0 } },
   { t: 'No poema, Gilgamesh é forte, mas tirano: obriga os homens de Uruk a trabalhar sem descanso e não respeita as famílias. O povo se queixa aos deuses, que criam um rival para ele: Enkidu, um homem selvagem que vivia com os animais.', at: [45.64, 31.32], s: 'r' },
   { np: 1, t: 'Os dois lutam, empatam e viram amigos inseparáveis. Juntos, viajam até a Floresta de Cedros, no oeste, onde hoje fica o Líbano, e matam seu guardião, o monstro Humbaba, para levar a madeira preciosa para Uruk.', cam: [40, 33.5, 5], at: [35.9, 34.25], s: 'r', img: { i: 1 } }
  ],
  img: [{ f: 'img/gilgamesh/heroi.jpg', fr: 'foto', tl: 'Um herói com um leão', c: 'Um herói segura um leão num relevo do palácio do rei assírio Sargão II, de cerca de 710 a.C. Muitas vezes ele é identificado com Gilgamesh, mas não há certeza.', a: 'artista assírio, c. 710 a.C. · Museu do Louvre, domínio público, via Wikimedia Commons' }, { f: 'img/gilgamesh/humbaba.jpg', fr: 'foto', tl: 'Humbaba', c: 'Uma máscara de barro do monstro Humbaba, achada em Ur, de cerca de 2000 a 1700 a.C.', a: 'Superraptor123, 2026 · CC BY-SA 4.0, via Wikimedia Commons' }],
  cam: [45, 32, 10],
  lines: [{ k: 'o', n: 'A viagem à Floresta de Cedros', v: 'pe', at: .5, b: 2, p: [[45.64, 31.32], [44.42, 32.54], [42.0, 34.5], [40.1, 35.3], [38.0, 35.2], [36.8, 34.7], [35.9, 34.25]] }],
  marks: [{ p: [45.64, 31.32], n: 'Uruk', k: 'city', at: 'r' }, { p: [35.9, 34.25], n: 'Floresta de Cedros', k: 'battle', at: 'l', b: 2 }]
 },
 {
  tt: [-2700, -2700], y: 'na epopeia', t: 'O medo da morte', nopin: 1,
  beats: [
   { t: 'De volta a Uruk, Gilgamesh recusa o amor da deusa Ishtar. Furiosa, ela manda o Touro do Céu atacar a cidade. Os amigos o matam, e os deuses decidem que um deles tem de morrer como castigo. Enkidu adoece e morre.', cam: [45.64, 31.32, 60], at: [45.64, 31.32], s: 'r' },
   { t: 'Gilgamesh chora o amigo durante sete dias e sete noites. Pela primeira vez, tem medo de morrer também. Decide procurar o único homem que, segundo a história, recebeu dos deuses a vida eterna: Utnapishtim.', at: [45.64, 31.32], s: 'r' },
   { np: 1, t: 'Atravessa montanhas, um túnel escuro sob a terra e as Águas da Morte. O poema não dá um lugar exato; muitos estudiosos pensam que Utnapishtim vivia num lugar lendário, “na foz dos rios”, talvez inspirado em Dilmun, a atual ilha de Bahrein.', cam: [48, 29, 7], at: [50.55, 26.07], s: 'l' }
  ],
  cam: [45.64, 31.32, 60],
  lines: [{ k: 'o', n: 'A busca de Gilgamesh (lendária)', v: 'pe', at: .5, b: 2, p: [[45.64, 31.32], [46.6, 30.6], [48.0, 29.6], [49.3, 27.8], [50.55, 26.07]] }],
  marks: [{ p: [45.64, 31.32], n: 'Uruk', k: 'city', at: 'r' }, { p: [50.55, 26.07], n: 'Dilmun? (Bahrein)', k: 'star', at: 'r', b: 2 }]
 },
 {
  tt: [-2700, -2700], y: 'na epopeia', t: 'O dilúvio', nopin: 1,
  beats: [
   { t: 'Utnapishtim conta seu segredo. Os deuses tinham decidido destruir a humanidade com um dilúvio. Mas o deus Ea o avisou: “derrube a casa, construa um barco”. Ele levou a família, os artesãos e animais de todas as espécies.', cam: [45, 33, 9], at: [45.3, 33.0], s: 'r', img: { i: 0 } },
   { t: 'Choveu durante seis dias e sete noites. O barco parou no alto de uma montanha, Nimush. Utnapishtim soltou uma pomba, uma andorinha e um corvo; quando o corvo não voltou, ele soube que havia terra seca. Na Bíblia, Noé também solta um corvo e uma pomba.', cam: [45, 34.5, 10], at: [45.2, 35.7], s: 'r', img: { off: 1 } },
   { np: 1, t: 'No fim, Gilgamesh ganha uma planta que devolve a juventude. Mas, enquanto ele se banha, uma cobra a come e troca de pele. Ele volta a Uruk sem a vida eterna e mostra as muralhas da cidade: é o que ficará dele.', cam: [45.64, 31.32, 60], at: [45.64, 31.32], s: 'r' }
  ],
  img: [{ f: 'img/gilgamesh/diluvio.jpg', fr: 'foto', tl: 'A Tabuinha do Dilúvio', c: 'A “Tabuinha do Dilúvio”, a 11.ª placa da epopeia de Gilgamesh, encontrada em Nínive e feita no século 7 a.C. Foi a que George Smith decifrou em 1872.', a: 'Osama Shukir Muhammed Amin, 2016 · Museu Britânico, CC BY-SA 4.0, via Wikimedia Commons' }],
  cam: [45, 33, 9],
  zones: [{ c: [45.6, 32.4], r: 1.6, k: 'w', n: 'O dilúvio, na lenda', out: 1 }],
  marks: [{ p: [45.2, 35.7], n: 'Monte Nimush (local provável)', k: 'star', at: 'r', b: 1, out: 2 }, { p: [45.64, 31.32], n: 'As muralhas de Uruk', k: 'city', at: 'r', b: 2 }]
 },
 {
  tt: [-1200, 1872], y: 'c. 1200 a.C. a 1872', t: 'Enterrada em Nínive', nopin: 1,
  beats: [
   { t: 'A história foi contada e recopiada por mais de mil anos. A versão mais completa, em 12 tabuinhas, foi guardada no século 7 a.C. em Nínive, capital da Assíria, na biblioteca do rei Assurbanipal, que reuniu milhares de textos.', cam: [43.5, 35, 8], at: [43.15, 36.36], s: 'r' },
   { t: 'Em 612 a.C., babilônios e medos destruíram Nínive. O palácio pegou fogo e desabou sobre a biblioteca. O fogo queimou a madeira, mas cozinhou o barro das tabuinhas, que ficaram enterradas e protegidas por mais de 2 mil anos.', at: [43.15, 36.36], s: 'r', img: { i: 0 } },
   { np: 1, t: 'Nos anos 1840 e 1850, arqueólogos como o inglês Austen Henry Layard e Hormuzd Rassam, nascido em Mossul, escavaram Nínive e mandaram dezenas de milhares de tabuinhas para Londres. Entre elas estava a do dilúvio, que George Smith leria vinte anos depois.', cam: [15, 10, 1.3], at: [-0.13, 51.52], s: 'r' }
  ],
  img: [{ f: 'img/gilgamesh/ninive.jpg', fr: 'foto', tl: 'Os montes de Nínive', c: 'Kuyunjik, o grande monte de ruínas de Nínive, perto de Mossul, no Iraque, em 1990. Ali estava a biblioteca de Assurbanipal.', a: 'Fredarch, 1990 · CC BY-SA 3.0, via Wikimedia Commons' }],
  cam: [43.5, 35, 8],
  zones: [{ c: [43.15, 36.36], r: .35, k: 's', n: 'Destruída em 612 a.C.', b: 1, out: 2 }],
  lines: [{ k: 'r', n: 'Tabuinhas para Londres', v: 'vapor', at: .5, b: 2, p: [[43.15, 36.36], [44.4, 33.3], [47.8, 30.5], [50, 26], [56.5, 26.5], [58, 20], [52, 10], [45, -5], [40, -25], [20, -35.5], [10, -20], [-10, 0], [-20, 20], [-12, 40], [-5, 48], [-0.13, 51.52]] }],
  marks: [{ p: [43.15, 36.36], n: 'Nínive', k: 'city', at: 'r' }, { p: [-0.13, 51.52], n: 'Londres', k: 'star', at: 'r', b: 2 }]
 },
 {
  kind: 'epi', y: 'hoje', t: 'O poema mais antigo', nopin: 1,
  beats: [
   { t: 'A epopeia ainda está sendo completada: de tempos em tempos aparecem novos pedaços. Mas as guerras ameaçam esse passado. Em 2003, o Museu do Iraque, em Bagdá, foi saqueado; em 2016, o Estado Islâmico destruiu portas da muralha de Nínive.', cam: [44, 33.5, 6], at: [44.36, 33.31], s: 'r', img: { i: 0 } },
   { t: 'Uma tabuinha de Gilgamesh que saiu ilegalmente do Iraque e foi vendida nos Estados Unidos foi devolvida a Bagdá em 2021. Em 2016, Uruk e Ur viraram patrimônio da humanidade pela UNESCO.', at: [44.36, 33.31], s: 'r' },
   { ask: 1 },
   { np: 1, t: 'Ela chegou até nós porque foi escrita em barro, copiada por séculos, e porque o incêndio de Nínive cozinhou as tabuinhas e as enterrou até os arqueólogos do século 19.', cam: [43.5, 35, 8], at: [43.15, 36.36], s: 'r', img: { off: 1 } },
   { t: 'E ela lembra Noé porque as duas histórias vêm da mesma região, onde as cheias dos rios eram uma ameaça real. A história mesopotâmica do dilúvio é mais antiga, e muitos estudiosos pensam que a da Bíblia recebeu sua influência.', cam: [44, 33, 7], at: [45.64, 31.32], s: 'r' }
  ],
  img: [{ f: 'img/gilgamesh/sonho.jpg', fr: 'foto', tl: 'A tabuinha devolvida', c: 'A “Tabuinha do Sonho de Gilgamesh”, de cerca de 1700 a 1460 a.C., no Museu do Iraque, em Bagdá, depois de devolvida pelos Estados Unidos em 2021.', a: 'Osama Shukir Muhammed Amin, 2023 · CC BY-SA 4.0, via Wikimedia Commons' }],
  quiz: [
   { q: 'Por que as primeiras cidades surgiram no sul da Mesopotâmia?', o: ['Porque os canais de irrigação dos rios Tigre e Eufrates davam colheitas grandes o bastante para alimentar muita gente', 'Porque chovia muito o ano inteiro', 'Porque havia ouro no deserto'], a: 0, e: 'A cevada irrigada sustentava sacerdotes, artesãos e soldados que não plantavam, e assim nasceram as cidades.' },
   { q: 'Para que foi inventada a escrita em Uruk?', o: ['Para escrever poemas de amor', 'Para controlar contas, como sacos de cevada e ovelhas, nos templos', 'Para mandar cartas a outros continentes'], a: 1, e: 'As tabuinhas mais antigas são quase todas contas; as histórias, como a de Gilgamesh, vieram depois.' },
   { q: 'Por que tantas tabuinhas de Nínive sobreviveram?', o: ['Porque eram de ouro', 'Porque ficaram num museu desde 612 a.C.', 'Porque o incêndio da cidade endureceu o barro e os escombros as protegeram'], a: 2, e: 'O fogo que destruiu Nínive em 612 a.C. cozinhou as tabuinhas, que ficaram enterradas até o século 19.' }
  ],
  cam: [44, 33.5, 6],
  hl: [{ id: 'IRQ', k: 'r' }],
  marks: [{ p: [44.36, 33.31], n: 'Bagdá', k: 'cap', at: 'r', out: 3 }, { p: [43.15, 36.36], n: 'Nínive', k: 'city', at: 'r' }, { p: [45.64, 31.32], n: 'Uruk', k: 'city', at: 'r' }]
 }
 ]
},
/* Jerusalém e o exílio na Babilônia: fontes bíblicas (Reis, Jeremias, Ezequiel, Esdras, Salmos) e babilônicas (Crônica de Nabucodonosor, tabuinhas de ração, tabuinhas de Al-Yahudu). Datas como a da destruição do Templo (587 ou 586 a.C.) são discutidas; números de deportados, incertos. */
{
 id: 'babilonia', cover: 'img/capas/babilonia.jpg', thumb: 'img/capas/babilonia-p.jpg', group: 'Antiguidade', y0: -587, lay: ['rios'],
 som: ['misterio', 'antigo', 'tenso', 'triste', 'calmo', 'epico', 'calmo'],
 title: 'Jerusalém e o exílio na Babilônia',
 period: '597–538 a.C.',
 place: 'De Jerusalém à Babilônia',
 lead: 'A Bíblia e as crônicas babilônicas contam a mesma história de lados opostos: Nabucodonosor tomou Jerusalém, destruiu o Templo e levou o povo de Judá para a Babilônia.',
 ask: 'Por que o rei da Babilônia destruiu Jerusalém e levou seu povo embora, e como esse povo não desapareceu?',
 pin: { p: [44.42, 32.54], n: 'Babilônia' },
 legend: { r: 'Império Babilônico', s: 'Guerra e deportação', o: 'Reino de Judá' },
 sources: 'Bíblia: 2 Reis 24–25, Jeremias 39 e 52, Salmo 137, Esdras 1; Crônica babilônica ABC 5 (Museu Britânico); Laurie Pearce e Cornelia Wunsch, _Documents of Judean Exiles and West Semites in Babylonia_ (2014); Oded Lipschits, _The Fall and Rise of Jerusalem_ (2005); Irving Finkel (org.), _The Cyrus Cylinder_ (2013).',
 steps: [
 {
  kind: 'intro', y: '1899–1917', t: 'Uma porta azul no deserto', nopin: 1,
  beats: [
   { t: 'Entre 1899 e 1917, o arqueólogo alemão Robert Koldewey escavou as ruínas da Babilônia, no atual Iraque. Encontrou milhares de tijolos esmaltados de azul, com touros e dragões. Eram da Porta de Ishtar, que hoje está montada num museu de Berlim.', cam: [44.42, 32.54, 120], at: [44.42, 32.54], s: 'r', img: { i: 0 } },
   { t: 'Nas mesmas ruínas havia tabuinhas com listas de comida dada a prisioneiros estrangeiros. Uma delas cita “o rei da terra de Judá”. Era a prova, escrita pelos próprios babilônios, de uma história contada na Bíblia.', cam: [40, 32.5, 6], at: [35.23, 31.78], s: 'l', img: { off: 1 } },
   { ask: 1 }
  ],
  img: [{ f: 'img/babilonia/ishtar.jpg', fr: 'foto', tl: 'A Porta de Ishtar', c: 'A Porta de Ishtar, construída por Nabucodonosor por volta de 575 a.C., remontada com os tijolos originais no Museu Pergamon, em Berlim.', a: 'Sinoulpgc, 2019 · CC0, via Wikimedia Commons' }],
  cam: [44.42, 32.54, 120],
  marks: [{ p: [44.42, 32.54], n: 'Babilônia', k: 'city', at: 'r' }, { p: [35.23, 31.78], n: 'Jerusalém', k: 'city', at: 'l', b: 1 }]
 },
 {
  tt: [-605, -598], y: '605–598 a.C.', t: 'Entre dois impérios', nopin: 1,
  beats: [
   { t: 'Judá era um reino pequeno, nas montanhas em volta de Jerusalém. Ali ficava o Templo, construído segundo a Bíblia pelo rei Salomão, onde se adorava um só Deus. O reino ficava no caminho entre dois gigantes: o Egito e a Babilônia.', cam: [38, 32, 4.2], at: [35.23, 31.78], s: 'l' },
   { t: 'Em 605 a.C., o príncipe babilônio Nabucodonosor venceu os egípcios em Carquemis, na beira do rio Eufrates. Logo virou rei, e os pequenos reinos da região, como Judá, passaram a lhe pagar tributo.', at: [38.0, 36.83], s: 'r' },
   { np: 1, t: 'Mas os reis de Judá viviam em dúvida: obedecer à Babilônia ou se aliar ao Egito e se rebelar? O profeta Jeremias, segundo a Bíblia, aconselhava não se revoltar. Em 601 a.C., Judá parou de pagar.', at: [31.25, 29.85], s: 'l' }
  ],
  cam: [38, 32, 4.2],
  zones: [{ c: [35.1, 31.6], r: .45, k: 'o', n: 'Judá' }],
  lines: [{ k: 's', n: 'Avanço babilônio', v: 'tropa', at: .5, b: 1, p: [[44.42, 32.54], [42.5, 34.4], [40.1, 35.3], [38.0, 36.83]] }],
  marks: [{ p: [35.23, 31.78], n: 'Jerusalém', k: 'city', at: 'l' }, { p: [44.42, 32.54], n: 'Babilônia', k: 'cap', at: 'r' }, { p: [38.0, 36.83], n: 'Carquemis, 605 a.C.', k: 'battle', at: 'r', b: 1 }, { p: [31.25, 29.85], n: 'Egito', k: 'cap', at: 'l', b: 2 }]
 },
 {
  tt: [-597, -592], y: '597 a.C.', t: 'O rei levado para a Babilônia', nopin: 1,
  beats: [
   { t: 'Nabucodonosor marchou contra Jerusalém. Uma tabuinha babilônica, a Crônica, registra que ele tomou “a cidade de Judá” em março de 597 a.C. e pôs ali um rei escolhido por ele.', cam: [35.6, 32.2, 30], at: [35.23, 31.78], s: 'r' },
   { t: 'O jovem rei Joaquin foi levado para a Babilônia com a família, os nobres, os soldados e os artesãos. A estratégia era comum na época: levar a elite de um povo vencido para que ele não tivesse líderes para se revoltar.', cam: [40, 33, 5], at: [44.42, 32.54], s: 'r' },
   { np: 1, t: 'As tabuinhas de ração encontradas na Babilônia mostram Joaquin e seus filhos recebendo óleo do palácio por volta de 592 a.C. Ele estava vivo, preso, mas tratado como rei.', at: [44.42, 32.54], s: 'r', img: { i: 0 } }
  ],
  img: [{ f: 'img/babilonia/racao.jpg', fr: 'foto', tl: 'A tabuinha de ração', c: 'Uma tabuinha da Babilônia, de cerca de 592 a.C., que registra o óleo dado a Joaquin, “rei da terra de Judá”, e a seus cinco filhos. Museu Pergamon, Berlim.', a: 'Scallaham, 2011 · CC BY-SA 4.0, via Wikimedia Commons' }],
  cam: [35.6, 32.2, 30],
  lines: [{ k: 's', n: 'Os primeiros deportados', v: 'pe', at: .5, b: 1, p: [[35.23, 31.78], [36.29, 33.51], [36.7, 34.7], [37.9, 36.0], [40.1, 35.3], [42.5, 34.4], [44.42, 32.54]] }],
  marks: [{ p: [35.23, 31.78], n: 'Jerusalém, 597 a.C.', k: 'battle', at: 'r', out: 1 }, { p: [44.42, 32.54], n: 'Babilônia', k: 'cap', at: 'r', b: 1 }]
 },
 {
  tt: [-589, -586], y: '589–586 a.C.', t: 'A queda de Jerusalém', nopin: 1,
  beats: [
   { t: 'O rei posto pela Babilônia, Sedecias, também se rebelou. O exército babilônio voltou e cercou Jerusalém por mais de um ano. Cartas escritas em cacos de cerâmica, achadas em Laquis, mostram soldados de Judá vendo as cidades caírem uma a uma.', cam: [35.1, 31.7, 60], at: [34.85, 31.56], s: 'l' },
   { t: 'Dentro das muralhas, faltou comida. Em 587 ou 586 a.C., os babilônios abriram uma brecha e entraram. Queimaram o Templo, o palácio e as casas e derrubaram as muralhas. Sedecias fugiu, foi capturado e levado a Ribla, onde, segundo a Bíblia, mataram seus filhos e o cegaram.', cam: [35.6, 32.8, 18], at: [35.23, 31.78], s: 'r', img: { i: 0 } },
   { np: 1, t: 'Milhares de pessoas foram levadas a pé até a Babilônia, cerca de 1.500 quilômetros pelo Crescente Fértil, evitando o deserto. Muitos pobres ficaram em Judá para cuidar das vinhas e dos campos; outros fugiram para o Egito.', cam: [40, 33, 5], at: [40.1, 35.3], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/babilonia/fuga.jpg', fr: 'quadro', tl: 'A marcha dos prisioneiros', c: 'Os prisioneiros deixam Jerusalém em chamas, numa pintura de James Tissot feita por volta de 1900. É uma cena imaginada, a partir do relato da Bíblia.', a: 'James Tissot, c. 1896–1902 · Museu Judaico de Nova York, domínio público, via Wikimedia Commons' }],
  cam: [35.1, 31.7, 60],
  lines: [{ k: 's', n: 'O caminho do exílio', v: 'pe', at: .45, b: 2, p: [[35.23, 31.78], [36.29, 33.51], [36.55, 34.45], [37.9, 36.0], [40.1, 35.3], [42.5, 34.4], [44.42, 32.54]] }, { k: 'o', n: 'Fuga para o Egito', v: 'pe', at: .5, b: 2, p: [[35.23, 31.78], [34.4, 31.3], [32.6, 30.9], [31.25, 29.85]] }],
  marks: [{ p: [34.85, 31.56], n: 'Laquis', k: 'battle', at: 'l', out: 1 }, { p: [35.23, 31.78], n: 'Jerusalém', k: 'battle', at: 'r' }, { p: [36.55, 34.45], n: 'Ribla', k: 'town', at: 'r', b: 1 }, { p: [44.42, 32.54], n: 'Babilônia', k: 'cap', at: 'r', b: 2 }]
 },
 {
  tt: [-586, -539], y: '586–539 a.C.', t: 'Junto aos rios da Babilônia', nopin: 1,
  beats: [
   { t: 'A Babilônia de Nabucodonosor era uma das maiores cidades do mundo, com muralhas duplas, a Porta de Ishtar e um zigurate, uma torre de templo em degraus, de talvez 90 metros, que muitos ligam à história da Torre de Babel.', cam: [44.42, 32.54, 120], at: [44.42, 32.54], s: 'r', img: { i: 0 } },
   { t: 'Os exilados foram assentados em aldeias junto aos canais. Tabuinhas de um lugar chamado Al-Yahudu, “cidade de Judá”, mostram famílias de Judá plantando, pagando impostos e dando aos filhos nomes que lembravam seu Deus. Um salmo da Bíblia começa: “Junto aos rios da Babilônia, ali nos assentamos e choramos”.', cam: [44.8, 32.4, 40], at: [45.0, 32.25], s: 'r', img: { off: 1 } },
   { np: 1, t: 'Longe do Templo, eles mantiveram a identidade com o sábado, as leis e a memória escrita. Muitos estudiosos pensam que boa parte da Bíblia hebraica foi reunida e editada nesse exílio.', at: [45.0, 32.25], s: 'r' }
  ],
  img: [{ f: 'img/babilonia/ruinas.jpg', fr: 'foto', tl: 'As ruínas da Babilônia', c: 'Ruínas do Palácio Norte de Nabucodonosor II, na Babilônia, perto da cidade iraquiana de Hilla, em 2012.', a: 'Osama Shukir Muhammed Amin, 2012 · CC BY-SA 4.0, via Wikimedia Commons' }],
  cam: [44.42, 32.54, 120],
  zones: [{ c: [45.0, 32.25], r: .3, k: 'o', n: 'Região de Al-Yahudu (local exato desconhecido)', b: 1 }],
  marks: [{ p: [44.42, 32.54], n: 'Babilônia', k: 'cap', at: 'l' }]
 },
 {
  tt: [-539, -515], y: '539–515 a.C.', t: 'Ciro e a volta', nopin: 1, hist: -500,
  beats: [
   { t: 'Em 539 a.C., o rei persa Ciro, o Grande, que já tinha um império do Irã à Turquia, venceu o exército babilônio em Ópis e entrou na Babilônia quase sem luta. Para os exilados, a Babilônia caiu.', cam: [46, 32, 3], at: [44.42, 32.54], s: 'r' },
   { t: 'Num cilindro de barro, Ciro mandou escrever que devolveu as estátuas dos deuses a seus templos e deixou os povos deportados voltarem para casa. O cilindro não cita Judá, mas a Bíblia diz que, em 538 a.C., Ciro autorizou os judeus a reconstruir o Templo.', at: [44.42, 32.54], s: 'r', img: { i: 0 } },
   { np: 1, t: 'Parte dos exilados voltou a Jerusalém. O Segundo Templo foi terminado por volta de 515 a.C. Mas muitos preferiram ficar na Babilônia, onde já tinham casas, terras e negócios.', cam: [40, 32.5, 5], at: [35.23, 31.78], s: 'l', img: { off: 1 } }
  ],
  img: [{ f: 'img/babilonia/ciro.jpg', fr: 'foto', tl: 'O Cilindro de Ciro', c: 'O Cilindro de Ciro, escrito em babilônio por volta de 539 a.C., que conta a conquista da Babilônia pelos persas. Museu Britânico, Londres.', a: 'Mike Peel, 2010 · CC BY-SA 4.0, via Wikimedia Commons' }],
  cam: [46, 32, 3],
  lines: [{ k: 's', n: 'Ciro conquista a Babilônia', v: 'tropa', at: .5, out: 1, p: [[53.17, 30.2], [50.0, 32.0], [47.3, 33.2], [44.25, 33.4], [44.42, 32.54]] }, { k: 'o', n: 'A volta', v: 'pe', at: .5, b: 2, p: [[44.42, 32.54], [42.5, 34.4], [40.1, 35.3], [37.9, 36.0], [36.7, 34.7], [36.29, 33.51], [35.23, 31.78]] }],
  marks: [{ p: [53.17, 30.2], n: 'Pasárgada, capital de Ciro', k: 'cap', at: 'r', out: 1 }, { p: [44.25, 33.4], n: 'Ópis', k: 'battle', at: 'r', out: 1 }, { p: [44.42, 32.54], n: 'Babilônia', k: 'city', at: 'r' }, { p: [35.23, 31.78], n: 'Jerusalém', k: 'city', at: 'l', b: 2 }]
 },
 {
  kind: 'epi', y: 'hoje', t: 'Um povo que não desapareceu', nopin: 1,
  beats: [
   { t: 'Os judeus que ficaram na Babilônia formaram uma das comunidades judaicas mais importantes do mundo, que durou cerca de 2.500 anos. Por volta de 1950 e 1951, quase todos os judeus do Iraque, mais de 100 mil, deixaram o país, a maioria para Israel.', cam: [40, 32.5, 5], at: [44.36, 33.31], s: 'r' },
   { t: 'As ruínas da Babilônia viraram patrimônio da humanidade pela UNESCO em 2019. A expressão “exílio na Babilônia” passou a significar, em muitas línguas, viver longe da própria terra.', at: [44.42, 32.54], s: 'r' },
   { ask: 1 },
   { np: 1, t: 'Nabucodonosor destruiu Jerusalém porque Judá, um reino pequeno entre a Babilônia e o Egito, se rebelou duas vezes. Levar a elite embora era a forma de impedir novas revoltas.', at: [35.23, 31.78], s: 'l' },
   { t: 'E o povo não desapareceu porque manteve no exílio sua religião, suas leis e sua memória escrita, e porque os persas, ao vencer a Babilônia, deixaram os deportados voltarem.', at: [44.42, 32.54], s: 'r' }
  ],
  quiz: [
   { q: 'Por que Nabucodonosor atacou Jerusalém?', o: ['Porque Judá deixou de pagar tributo e se rebelou, apostando numa aliança com o Egito', 'Porque Jerusalém tinha ouro no subsolo', 'Porque Judá invadiu a Babilônia'], a: 0, e: 'Judá ficava entre o Egito e a Babilônia; suas revoltas, em 601 e em 589 a.C., provocaram os dois cercos.' },
   { q: 'Por que os babilônios levavam a elite dos povos vencidos?', o: ['Para torná-los reis da Babilônia', 'Para deixar o povo vencido sem líderes e evitar novas revoltas', 'Porque não havia comida em Judá'], a: 1, e: 'Nobres, soldados e artesãos foram levados; muitos camponeses pobres ficaram.' },
   { q: 'Por que parte dos exilados pôde voltar a Jerusalém?', o: ['Porque Nabucodonosor se arrependeu', 'Porque o Egito venceu a Babilônia', 'Porque o persa Ciro conquistou a Babilônia em 539 a.C. e deixou os deportados voltarem'], a: 2, e: 'Segundo a Bíblia, Ciro autorizou a reconstrução do Templo; o Cilindro de Ciro fala da volta dos povos deportados.' }
  ],
  cam: [40, 32.5, 5],
  hl: [{ id: 'IRQ', k: 'r', out: 2 }, { id: 'ISR', k: 'o', out: 1 }],
  marks: [{ p: [44.36, 33.31], n: 'Bagdá', k: 'cap', at: 'r', out: 1 }, { p: [44.42, 32.54], n: 'Babilônia', k: 'city', at: 'r', b: 1 }, { p: [35.23, 31.78], n: 'Jerusalém', k: 'city', at: 'l' }]
 }
 ]
},
/* A Biblioteca de Alexandria: quase tudo o que se sabe vem de autores antigos posteriores (Estrabão, Sêneca, Plutarco, Galeno, Ateneu, Amiano Marcelino) e muitos números são incertos. A história do califa Omar mandando queimar os livros só aparece por escrito no século 13 e é considerada lenda. */
{
 id: 'alexandria', cover: 'img/capas/alexandria.jpg', thumb: 'img/capas/alexandria-p.jpg', group: 'Ciência', y0: -290,
 som: ['misterio', 'epico', 'antigo', 'calmo', 'triste', 'tenso', 'triste', 'calmo'],
 title: 'A Biblioteca de Alexandria',
 period: 'séc. III a.C. – séc. IV',
 place: 'Alexandria, Egito',
 lead: 'Os reis do Egito quiseram juntar todos os livros do mundo numa só cidade. Ali se mediu o tamanho da Terra. E o fim da biblioteca não foi um incêndio só.',
 ask: 'Se a Biblioteca de Alexandria não acabou num único grande incêndio, o que fez ela desaparecer?',
 pin: { p: [29.91, 31.205], n: 'Alexandria' },
 legend: { r: 'Egito dos Ptolomeus', s: 'Guerra e destruição', o: 'Livros e sábios' },
 sources: 'Estrabão, _Geografia_ 17.1; Sêneca, _Da tranquilidade da alma_ 9; Plutarco, _César_ 49; Galeno, comentário às _Epidemias_ de Hipócrates; Ateneu, _Banquete dos sábios_ 4.184; Amiano Marcelino 22.16; Roger Bagnall, “Alexandria: Library of Dreams” (2002); Roy MacLeod (org.), _The Library of Alexandria_ (2000); Edward J. Watts, _Hypatia_ (2017).',
 steps: [
 {
  kind: 'intro', y: '2002', t: 'Uma biblioteca nova sobre a antiga', nopin: 1,
  beats: [
   { t: 'Em 2002, o Egito inaugurou em Alexandria, à beira do mar Mediterrâneo, uma biblioteca enorme, com lugar para milhões de livros: a Bibliotheca Alexandrina. Ela foi construída perto de onde, há mais de 2 mil anos, existiu a biblioteca mais famosa da Antiguidade.', cam: [29.91, 31.2, 500], at: [29.909, 31.209], s: 'r', img: { i: 0 } },
   { t: 'Da biblioteca antiga não sobrou nenhuma parede, nenhum livro, nem um desenho do prédio. Sabemos dela pelo que escreveram autores da época. E muitos dizem que ela sumiu num grande incêndio. Mas a história verdadeira é mais longa.', cam: [28, 33, 6], at: [29.92, 31.2], s: 'r', img: { off: 1 } },
   { ask: 1 }
  ],
  img: [{ f: 'img/alexandria/nova.jpg', fr: 'foto', tl: 'A Bibliotheca Alexandrina', c: 'O grande salão de leitura da Bibliotheca Alexandrina, inaugurada em 2002 em homenagem à biblioteca antiga.', a: 'Mono Abo-Abda, 2018 (edição de Radomianin) · CC BY-SA 4.0, via Wikimedia Commons' }],
  cam: [29.91, 31.2, 500],
  hl: [{ id: 'EGY', k: 'r', b: 1 }],
  marks: [{ p: [29.909, 31.209], n: 'Bibliotheca Alexandrina', k: 'star', at: 'r', out: 1 }, { p: [29.92, 31.2], n: 'Alexandria', k: 'city', at: 'r', b: 1 }]
 },
 {
  tt: [-331, -283], y: '331–283 a.C.', t: 'A cidade de Alexandre', nopin: 1,
  beats: [
   { t: 'Em 331 a.C., o rei macedônio Alexandre, o Grande, conquistou o Egito e fundou uma cidade com seu nome, na costa, entre o mar e um lago. Oito anos depois, ele morreu na Babilônia, e seu império foi dividido entre seus generais.', cam: [29, 35, 3.6], at: [29.92, 31.2], s: 'r', hist: -323 },
   { t: 'O Egito ficou com o general Ptolomeu. Ele virou rei e fez de Alexandria sua capital. Seus descendentes, os Ptolomeus, governaram o Egito por quase 300 anos. Eram gregos e falavam grego, mas se apresentavam aos egípcios como faraós.', cam: [29.91, 31.2, 300], at: [29.91, 31.205], s: 'r', hist: 0, img: { i: 0 } },
   { np: 1, t: 'Na entrada do porto, numa ilha chamada Faros, os Ptolomeus ergueram um farol de talvez mais de 100 metros, uma das Sete Maravilhas do Mundo Antigo. E, perto do palácio, criaram o Museu, casa das Musas, onde sábios viviam pagos pelo rei. Junto dele ficava a biblioteca.', at: [29.885, 31.214], s: 'r', img: { i: 1 } }
  ],
  img: [{ f: 'img/alexandria/ptolomeu.jpg', fr: 'foto', tl: 'Ptolomeu I', c: 'Busto de Ptolomeu I, general de Alexandre e primeiro rei grego do Egito, feito no século 3 a.C.', a: 'escultor desconhecido · Museu do Louvre, foto de Marie-Lan Nguyen, domínio público, via Wikimedia Commons' }, { f: 'img/alexandria/farol.jpg', fr: 'doc', tl: 'O Farol de Alexandria', c: 'O Farol de Alexandria, desenhado em 1909 pelo arqueólogo alemão Hermann Thiersch a partir de descrições e moedas antigas. É uma reconstrução imaginada.', a: 'Hermann Thiersch, 1909 · domínio público, via Wikimedia Commons' }],
  cam: [29, 35, 3.6],
  lines: [{ k: 'r', n: 'Alexandre chega ao Egito', v: 'tropa', at: .45, out: 1, p: [[22.52, 40.76], [26.4, 40.2], [30.5, 39.6], [34.6, 37.2], [36.2, 36.84], [35.2, 33.27], [34.45, 31.5], [32.3, 31.03], [29.92, 31.2]] }],
  marks: [{ p: [22.52, 40.76], n: 'Macedônia', k: 'cap', at: 'l', out: 1 }, { p: [29.92, 31.2], n: 'Alexandria', k: 'city', at: 'r' }, { p: [29.885, 31.214], n: 'Farol, na ilha de Faros', k: 'star', at: 't', b: 2 }, { p: [29.91, 31.205], n: 'Palácio, Museu e Biblioteca', k: 'cap', at: 'r', b: 2 }]
 },
 {
  tt: [-285, -222], y: 'século 3 a.C.', t: 'Todos os livros do mundo', nopin: 1,
  beats: [
   { t: 'Os Ptolomeus queriam ter todos os livros escritos em grego, e também obras de outros povos. Os livros eram rolos de papiro, uma folha feita de uma planta que crescia nas margens do Nilo. Cada rolo tinha de ser copiado à mão.', cam: [29.91, 31.2, 300], at: [29.91, 31.205], s: 'r' },
   { t: 'Segundo o médico Galeno, os navios que chegavam ao porto eram revistados: os livros a bordo eram copiados, e o rei ficava com o original. Ptolomeu III pediu emprestados a Atenas os textos oficiais das grandes tragédias gregas, deixou uma fortuna em garantia e nunca os devolveu.', cam: [27, 35, 5], at: [23.73, 37.98], s: 'l' },
   { np: 1, t: 'Diz a tradição que ali a Bíblia hebraica foi traduzida para o grego. Autores antigos dão números muito diferentes de rolos, de 40 mil a 700 mil. Ninguém sabe o total verdadeiro, mas era o maior acervo do seu tempo. A rival era Pérgamo, no atual território da Turquia.', at: [27.18, 39.13], s: 'r' }
  ],
  cam: [29.91, 31.2, 300],
  lines: [{ k: 'o', n: 'As tragédias de Atenas', v: 'nau', at: .5, b: 1, p: [[23.65, 37.94], [24.2, 36.6], [26.5, 34.6], [29.88, 31.22]] }],
  marks: [{ p: [29.91, 31.205], n: 'Biblioteca', k: 'cap', at: 'r' }, { p: [23.73, 37.98], n: 'Atenas', k: 'city', at: 'l', b: 1 }, { p: [27.18, 39.13], n: 'Pérgamo, a rival', k: 'city', at: 'r', b: 2 }]
 },
 {
  tt: [-300, -240], y: 'c. 300–240 a.C.', t: 'Medir a Terra', nopin: 1,
  beats: [
   { t: 'Os sábios do Museu estudavam de tudo. Por volta de 300 a.C., Euclides escreveu ali os Elementos, um livro de geometria usado nas escolas por mais de 2 mil anos. Médicos como Herófilo estudaram o corpo humano abrindo cadáveres, algo raro na Antiguidade.', cam: [29.91, 31.2, 300], at: [29.91, 31.205], s: 'r', img: { i: 0 } },
   { t: 'Por volta de 240 a.C., o chefe da biblioteca era Eratóstenes. Ele soube que, em Siene, no sul do Egito, ao meio-dia do dia mais longo do ano, o Sol iluminava o fundo dos poços: estava bem no alto. Em Alexandria, no mesmo momento, as sombras mostravam que o Sol estava inclinado cerca de 7 graus.', cam: [31, 27.6, 4.2], at: [32.9, 24.09], s: 'r', img: { off: 1 } },
   { np: 1, t: 'Sete graus é 1/50 de um círculo. Então a distância de Alexandria a Siene, que ele calculou em 5 mil estádios, seria 1/50 da volta da Terra: 250 mil estádios. Não sabemos o tamanho exato do estádio que ele usou, mas o resultado fica perto dos 40 mil quilômetros reais.', at: [31.4, 27.6], s: 'r' }
  ],
  img: [{ f: 'img/alexandria/euclides.jpg', fr: 'foto', tl: 'Os Elementos de Euclides', c: 'Um pedaço de papiro com um trecho dos Elementos de Euclides, copiado por volta do ano 100 e achado em Oxirrinco, no Egito.', a: 'Universidade da Pensilvânia · domínio público, via Wikimedia Commons' }],
  cam: [29.91, 31.2, 300],
  lines: [{ k: 'd', n: '5 mil estádios', arrow: false, at: .5, b: 1, p: [[29.92, 31.2], [32.9, 24.09]] }],
  marks: [{ p: [29.92, 31.2], n: 'Alexandria: sombra de 7°', k: 'city', at: 'r' }, { p: [32.9, 24.09], n: 'Siene (Assuã): sem sombra', k: 'star', at: 'r', b: 1 }]
 },
 {
  tt: [-145, -145], y: '145 a.C.', t: 'Os sábios expulsos', nopin: 1,
  beats: [
   { t: 'A biblioteca dependia do rei. Em 145 a.C., numa briga pelo trono, o rei Ptolomeu VIII perseguiu os grupos que tinham apoiado seus rivais. Entre eles estavam os sábios da cidade. O chefe da biblioteca, Aristarco, fugiu para a ilha de Chipre e morreu lá.', cam: [29.91, 31.2, 300], at: [29.91, 31.205], s: 'r' },
   { t: 'Professores, filósofos, médicos e gramáticos foram expulsos ou fugiram. Um autor antigo, Ateneu, escreveu com ironia que o rei “encheu as ilhas e cidades” de homens instruídos. Eles não decidiram a guerra, mas perderam casa, trabalho e alunos.', cam: [30, 34, 4.6], at: [28.22, 36.44], s: 'l' },
   { np: 1, t: 'A biblioteca continuou existindo, mas nunca mais teve o mesmo brilho. Outros centros, como Rodes, Pérgamo e, mais tarde, Roma, passaram a atrair os estudiosos.', at: [28.22, 36.44], s: 'l' }
  ],
  cam: [29.91, 31.2, 300],
  lines: [{ k: 's', n: 'Fuga dos sábios', v: 'nau', at: .5, b: 1, p: [[29.88, 31.22], [31.5, 33.2], [33.36, 34.92]] }, { k: 's', n: '', v: 'nau', at: .5, b: 1, p: [[29.88, 31.22], [28.4, 33.5], [28.22, 36.44]] }],
  marks: [{ p: [29.91, 31.205], n: 'Biblioteca', k: 'cap', at: 'r' }, { p: [33.36, 34.92], n: 'Chipre', k: 'town', at: 'r', b: 1 }, { p: [28.22, 36.44], n: 'Rodes', k: 'town', at: 'r', b: 1 }]
 },
 {
  tt: [-48, 272], y: '48 a.C. – 272 d.C.', t: 'Fogo no porto', nopin: 1,
  beats: [
   { t: 'Em 48 a.C., o general romano Júlio César se meteu numa guerra pelo trono do Egito, ao lado da rainha Cleópatra. Cercado em Alexandria, ele mandou incendiar os navios inimigos no porto. O fogo se espalhou para prédios perto do cais.', cam: [22, 37, 2.6], at: [29.92, 31.2], s: 'r', hist: -1 },
   { t: 'O filósofo Sêneca escreveu, um século depois, que 40 mil livros queimaram ali. Muitos estudiosos acham que eram rolos guardados em depósitos do porto, e não a biblioteca inteira: por volta de 25 a.C., o geógrafo Estrabão visitou o Museu e o descreveu funcionando.', cam: [29.91, 31.2, 500], at: [29.9, 31.212], s: 'r', hist: 0 },
   { np: 1, t: 'O Egito virou província romana. Em 272, numa guerra civil, o imperador Aureliano destruiu o bairro do palácio, onde ficavam o Museu e a biblioteca. Depois disso, as fontes antigas não falam mais dela como um lugar que existia.', at: [29.91, 31.205], s: 'r' }
  ],
  cam: [22, 37, 2.6],
  zones: [{ c: [29.904, 31.212], r: .006, k: 's', n: 'Incêndio no porto, 48 a.C.', b: 1, out: 2 }, { c: [29.913, 31.204], r: .007, k: 's', n: 'Bairro do palácio, destruído em 272', b: 2 }],
  lines: [{ k: 's', n: 'César chega de Roma', v: 'nau', at: .5, out: 1, p: [[12.5, 41.9], [15.6, 38.2], [20, 35.5], [26, 33], [29.88, 31.22]] }],
  marks: [{ p: [12.5, 41.9], n: 'Roma', k: 'cap', at: 'l', out: 1 }, { p: [29.92, 31.2], n: 'Alexandria', k: 'city', at: 'r', out: 1 }]
 },
 {
  tt: [391, 415], y: '391–415', t: 'O Serapeu e Hipátia', nopin: 1,
  beats: [
   { t: 'Havia ainda uma biblioteca menor no Serapeu, o grande templo do deus Serápis, numa colina da cidade. No fim do século 4, o cristianismo tinha virado a religião oficial do Império Romano, e o imperador Teodósio proibiu os cultos antigos.', cam: [29.9, 31.19, 900], at: [29.896, 31.182], s: 'r', img: { i: 0 } },
   { t: 'Em 391, depois de conflitos entre cristãos e pagãos, um grupo de cristãos liderado pelo bispo Teófilo destruiu o Serapeu. Não se sabe quantos livros ainda havia ali, nem se foram queimados ou já tinham se perdido. Hoje restam colunas e uma grande coluna de granito.', at: [29.896, 31.182], s: 'r' },
   { np: 1, t: 'Em 415, a filósofa e matemática Hipátia, uma das professoras mais respeitadas da cidade, foi assassinada por uma multidão de cristãos, no meio de uma disputa política entre o bispo Cirilo e o governador romano. Ela não morreu na biblioteca, mas sua morte virou símbolo do fim de uma era.', cam: [29.91, 31.2, 500], at: [29.905, 31.198], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/alexandria/serapeu.jpg', fr: 'foto', tl: 'As ruínas do Serapeu', c: 'Restos de colunas do Serapeu de Alexandria, o templo onde ficava a biblioteca menor, em 2017.', a: 'Hatem Moushir, 2017 · CC BY-SA 4.0, via Wikimedia Commons' }],
  cam: [29.9, 31.19, 900],
  zones: [{ c: [29.896, 31.182], r: .003, k: 's', n: 'Destruído em 391', b: 1 }],
  marks: [{ p: [29.896, 31.182], n: 'Serapeu', k: 'church', at: 'r' }]
 },
 {
  kind: 'epi', y: 'hoje', t: 'Um fim lento', nopin: 1,
  beats: [
   { t: 'Em 641, os árabes conquistaram Alexandria. Uma história famosa diz que o califa Omar mandou queimar os livros que sobravam. Mas ela só aparece por escrito uns 600 anos depois, e os historiadores a consideram uma lenda.', cam: [29.91, 31.2, 300], at: [29.91, 31.205], s: 'r' },
   { t: 'Muitos textos da biblioteca se perderam. Outros sobreviveram porque foram copiados e levados para outras cidades, como Constantinopla e Bagdá, e chegaram até nós por manuscritos gregos, árabes e latinos.', cam: [33, 36, 3.4], at: [29.92, 31.2], s: 'r' },
   { ask: 1 },
   { np: 1, t: 'A biblioteca morreu aos poucos. Dependia do dinheiro e do humor dos reis; perdeu seus sábios em 145 a.C.; sofreu com guerras, como a de César e a de Aureliano; e o Serapeu foi destruído em 391.', cam: [29.91, 31.2, 500], at: [29.91, 31.205], s: 'r' },
   { t: 'E o papiro dura pouco: cada rolo precisava ser recopiado a cada geração. Quando faltou quem pagasse e quem copiasse, os livros foram se perdendo, um a um.', at: [29.91, 31.205], s: 'r' }
  ],
  quiz: [
   { q: 'Por que a Biblioteca de Alexandria cresceu tanto?', o: ['Porque os reis Ptolomeus pagavam os sábios e mandavam copiar livros de todo lugar, até dos navios no porto', 'Porque era a única cidade com escrita', 'Porque os romanos a construíram'], a: 0, e: 'Os Ptolomeus usaram a biblioteca como sinal de poder e prestígio, e investiram muito dinheiro nela.' },
   { q: 'Como Eratóstenes conseguiu medir o tamanho da Terra sem sair do Egito?', o: ['Navegando em volta do mundo', 'Comparando a inclinação do Sol em Alexandria e em Siene no mesmo dia e usando a distância entre as duas', 'Perguntando aos viajantes'], a: 1, e: 'A diferença de cerca de 7 graus era 1/50 de um círculo, então a Terra teria 50 vezes a distância entre as cidades.' },
   { q: 'Por que se diz que a biblioteca teve um “fim lento”?', o: ['Porque um terremoto a derrubou devagar', 'Porque os livros foram vendidos para Roma', 'Porque perdeu o dinheiro dos reis e os sábios, sofreu várias guerras e os rolos de papiro não foram mais recopiados'], a: 2, e: 'Não houve um incêndio único: foram séculos de perdas, de 145 a.C. ao fim do Serapeu em 391.' }
  ],
  cam: [29.91, 31.2, 300],
  marks: [{ p: [29.91, 31.205], n: 'Alexandria', k: 'city', at: 'r' }, { p: [28.98, 41.01], n: 'Constantinopla', k: 'city', at: 'r', b: 1, out: 3 }, { p: [44.36, 33.31], n: 'Bagdá', k: 'city', at: 'r', b: 1, out: 3 }]
 }
 ]
},
/* As duas Coreias: números de mortos e de refugiados são estimativas e variam muito entre as fontes. Eventos recentes contados até meados de 2025. */
{
 id: 'coreias', upd: 'dezembro de 2026', cover: 'img/capas/coreias.jpg', thumb: 'img/capas/coreias-p.jpg', group: 'Geopolítica hoje', y0: 1953,
 som: ['tenso', 'misterio', 'guerra', 'epico', 'triste', 'calmo', 'misterio', 'tenso'],
 title: 'As duas Coreias',
 period: '1945–hoje',
 place: 'Península da Coreia',
 lead: 'Um paralelo escolhido às pressas em 1945 virou uma das fronteiras mais vigiadas do mundo. A guerra de 1950 a 1953 nunca terminou com um tratado de paz.',
 ask: 'Por que a Coreia continua dividida até hoje, se os combates pararam em 1953?',
 pin: { p: [126.68, 37.956], n: 'Panmunjom' },
 legend: { r: 'Norte e aliados', s: 'Linhas de divisão', o: 'Sul e aliados' },
 sources: 'Bruce Cumings, _The Korean War: A History_ (2010); Don Oberdorfer e Robert Carlin, _The Two Koreas_ (3.ª ed., 2014); Dean Rusk, _As I Saw It_ (1990); Acordo de Armistício Coreano (27/7/1953); Stephan Haggard e Marcus Noland, _Famine in North Korea_ (2007); Agência Internacional de Energia Atômica; Reuters e Yonhap (2024–2025).',
 steps: [
 {
  kind: 'intro', y: 'hoje', t: 'Cabanas azuis numa linha', nopin: 1,
  beats: [
   { t: 'Em Panmunjom, no meio da península da Coreia, há uma fileira de cabanas azuis. Uma linha de concreto no chão passa entre elas. De um lado ficam soldados da Coreia do Norte; do outro, soldados da Coreia do Sul e das Nações Unidas.', cam: [126.68, 37.956, 300], at: [126.68, 37.956], s: 'r', img: { i: 0 } },
   { t: 'Em volta, uma faixa de 4 quilômetros de largura atravessa a península de um mar a outro, cheia de minas e cercas. É a Zona Desmilitarizada. Ela separa um mesmo povo, com a mesma língua e a mesma história, em dois países inimigos.', cam: [127.6, 37.9, 30], at: [127.6, 38.3], s: 'r', img: { off: 1 } },
   { ask: 1 }
  ],
  img: [{ f: 'img/coreias/jsa.jpg', fr: 'foto', tl: 'Panmunjom', c: 'Soldados do Comando das Nações Unidas diante das cabanas azuis da Área de Segurança Conjunta, em Panmunjom, onde as duas Coreias se encontram.', a: 'Brendan Trembath, Comando das Nações Unidas · domínio público, via Wikimedia Commons' }],
  cam: [126.68, 37.956, 300],
  lines: [{ k: 's', n: 'Zona Desmilitarizada', arrow: false, b: 1, p: [[126.1, 37.75], [126.68, 37.956], [127.05, 38.25], [127.6, 38.32], [128.05, 38.27], [128.37, 38.61]] }],
  marks: [{ p: [126.68, 37.956], n: 'Panmunjom', k: 'star', at: 'r' }, { p: [126.98, 37.57], n: 'Seul', k: 'cap', at: 'r', b: 1 }, { p: [125.75, 39.02], n: 'Pyongyang', k: 'cap', at: 'l', b: 1 }]
 },
 {
  tt: [1910, 1948], y: '1910–1948', t: 'Uma linha em meia hora', nopin: 1,
  beats: [
   { t: 'De 1910 a 1945, a Coreia foi colônia do Japão. Os coreanos foram obrigados a usar nomes japoneses e a trabalhar para o império. Em agosto de 1945, o Japão perdeu a Segunda Guerra Mundial, e o Exército soviético entrou pelo norte da Coreia.', cam: [132, 38, 9], at: [127.5, 40], s: 'l', hist: 1938 },
   { t: 'Em Washington, dois oficiais americanos, Dean Rusk e Charles Bonesteel, receberam a tarefa de propor onde dividir a ocupação. Com um mapa da revista National Geographic, escolheram em cerca de meia hora o paralelo 38: uma linha reta no mapa, que deixava a capital, Seul, do lado americano.', cam: [127.5, 38, 32], at: [126.98, 37.57], s: 'r', hist: 0 },
   { np: 1, t: 'Os soviéticos aceitaram. Era para ser temporário, mas os dois lados não chegaram a acordo. Em 1948 nasceram dois países: no sul, a República da Coreia, de Syngman Rhee, apoiada pelos Estados Unidos; no norte, a República Popular Democrática da Coreia, de Kim Il-sung, apoiada pela União Soviética.', at: [125.75, 39.02], s: 'l' }
  ],
  cam: [132, 38, 9],
  hl: [{ id: 'PRK', k: 'r', b: 2 }, { id: 'KOR', k: 'o', b: 2 }],
  lines: [{ k: 's', n: 'Paralelo 38', arrow: false, b: 1, p: [[124.6, 38], [129.0, 38]] }],
  marks: [{ p: [139.7, 35.7], n: 'Tóquio', k: 'cap', at: 'r', out: 1 }, { p: [126.98, 37.57], n: 'Seul', k: 'cap', at: 'r', b: 1 }, { p: [125.75, 39.02], n: 'Pyongyang', k: 'cap', at: 'l', b: 2 }]
 },
 {
  tt: [1950, 1950], y: 'junho a setembro de 1950', t: 'A invasão', nopin: 1,
  beats: [
   { t: 'Em 25 de junho de 1950, com a aprovação de Stalin, o líder soviético, o exército norte-coreano cruzou o paralelo 38 com tanques. Em três dias tomou Seul. O exército do sul, mal armado, recuou.', cam: [127.5, 37, 30], at: [126.98, 37.57], s: 'r' },
   { t: 'As Nações Unidas condenaram a invasão, e os Estados Unidos mandaram tropas. Outros 15 países enviaram soldados, entre eles Reino Unido, Turquia, Canadá, Austrália e Colômbia. Ainda assim, em agosto, as forças do sul só controlavam um canto da península, em volta do porto de Busan.', cam: [127.8, 36.2, 30], at: [129.04, 35.18], s: 'r' }
  ],
  cam: [127.5, 37, 30],
  hl: [{ id: 'PRK', k: 'r' }, { id: 'KOR', k: 'o' }],
  zones: [{ c: [128.7, 35.6], r: .65, k: 'o', n: 'O canto de Busan', b: 1 }],
  lines: [{ k: 'r', n: 'Avanço do Norte', v: 'tropa', at: .55, p: [[126.8, 38.3], [126.98, 37.57], [127.3, 36.6], [127.9, 35.9]] }, { k: 'r', n: '', v: 'tropa', at: .5, b: 1, p: [[127.3, 36.6], [127.2, 35.3], [127.9, 35.0]] }],
  marks: [{ p: [126.98, 37.57], n: 'Seul, tomada em 28/6', k: 'battle', at: 'l' }, { p: [129.04, 35.18], n: 'Busan', k: 'city', at: 'r', b: 1 }]
 },
 {
  tt: [1950, 1951], y: 'setembro de 1950 – 1951', t: 'Inchon e a China', nopin: 1,
  beats: [
   { t: 'Em 15 de setembro de 1950, o general americano Douglas MacArthur desembarcou tropas em Inchon, perto de Seul, atrás das linhas do Norte. O exército norte-coreano foi cortado ao meio e desmoronou.', cam: [127.5, 37, 30], at: [126.62, 37.46], s: 'l', img: { i: 0 } },
   { t: 'As tropas da ONU passaram o paralelo 38, tomaram Pyongyang e chegaram perto do rio Yalu, a fronteira com a China. Em outubro, a China comunista mandou centenas de milhares de soldados, que empurraram a ONU de volta para o sul.', cam: [127, 39, 22], at: [124.4, 40.1], s: 'r' },
   { np: 1, t: 'Seul mudou de mãos quatro vezes. Em meados de 1951, a linha de combate parou perto do paralelo 38, onde tudo começou. Por mais dois anos, os exércitos lutaram por morros e trincheiras sem grandes avanços.', cam: [127.6, 37.9, 30], at: [127.6, 38.3], s: 'r' }
  ],
  img: [{ f: 'img/coreias/inchon.jpg', fr: 'foto', tl: 'O desembarque de Inchon', c: 'Navios de desembarque americanos na praia de Inchon, encalhados na maré baixa, em 16 de setembro de 1950, um dia depois do desembarque.', a: 'fuzileiro naval dos EUA, 1950 · Marinha dos EUA, domínio público, via Wikimedia Commons' }],
  cam: [127.5, 37, 30],
  lines: [{ k: 'o', n: 'Desembarque', v: 'nau', at: .5, out: 1, p: [[129.04, 35.18], [128.3, 34.4], [126.4, 34.3], [125.7, 35.6], [126.2, 37.0], [126.62, 37.46]] }, { k: 'o', n: 'Avanço da ONU', v: 'tropa', at: .5, b: 1, out: 2, p: [[126.98, 37.57], [125.75, 39.02], [125.2, 39.8], [124.6, 40.1]] }, { k: 'r', n: 'Entrada da China', v: 'tropa', at: .5, b: 1, out: 2, p: [[124.4, 40.6], [125.5, 39.6], [126.3, 38.6], [126.98, 37.57]] }, { k: 's', n: 'Linha de combate, 1951–1953', arrow: false, b: 2, p: [[126.1, 37.75], [126.68, 37.956], [127.05, 38.25], [127.6, 38.32], [128.05, 38.27], [128.37, 38.61]] }],
  marks: [{ p: [126.62, 37.46], n: 'Inchon', k: 'battle', at: 'l' }, { p: [125.75, 39.02], n: 'Pyongyang', k: 'cap', at: 'l', b: 1 }, { p: [124.4, 40.1], n: 'Rio Yalu (China)', k: 'town', at: 'l', b: 1, out: 2 }]
 },
 {
  tt: [1950, 1953], y: '1950–1953', t: 'Os que fugiam', nopin: 1,
  beats: [
   { t: 'A cada avanço e recuo, milhões de pessoas fugiam a pé pelas estradas geladas, carregando crianças e o que cabia nas costas. Os bombardeiros americanos destruíram a maior parte das cidades do Norte.', cam: [127.3, 37.7, 22], at: [126.83, 37.6], s: 'r', img: { i: 0 } },
   { t: 'Os dois lados mataram civis acusados de apoiar o inimigo, em massacres que por décadas não puderam ser lembrados em público. As estimativas falam em cerca de 3 milhões de mortos na guerra, muitos deles civis.', at: [127.3, 38.3], s: 'r' },
   { np: 1, t: 'Quando a linha se fechou, famílias ficaram separadas: pais de um lado, filhos do outro, sem cartas nem telefonemas. Só a partir de 1985 alguns puderam se reencontrar, por poucas horas, em encontros sorteados. A maioria morreu sem rever os parentes.', cam: [127.6, 37.9, 30], at: [127.6, 38.3], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/coreias/refugiada.jpg', fr: 'foto', tl: 'Uma menina e o irmão', c: 'Uma menina coreana com o irmão nas costas passa por um tanque americano parado em Haengju, perto de Seul, em 9 de junho de 1951.', a: 'Major R. V. Spencer, Marinha dos EUA, 1951 · domínio público, via Wikimedia Commons' }],
  cam: [127.3, 37.7, 22],
  lines: [{ k: 's', n: 'A linha que separou as famílias', arrow: false, b: 2, p: [[126.1, 37.75], [126.68, 37.956], [127.05, 38.25], [127.6, 38.32], [128.05, 38.27], [128.37, 38.61]] }],
  marks: [{ p: [126.83, 37.6], n: 'Haengju', k: 'town', at: 'l' }]
 },
 {
  tt: [1953, 1953], y: '27 de julho de 1953', t: 'Um armistício, não a paz', nopin: 1,
  beats: [
   { t: 'As conversas para parar a guerra duraram dois anos. O ponto mais difícil eram os prisioneiros: muitos chineses e norte-coreanos capturados não queriam voltar para casa. Por fim, decidiu-se que ninguém seria mandado de volta à força.', cam: [126.68, 37.956, 120], at: [126.68, 37.956], s: 'r' },
   { t: 'Em 27 de julho de 1953, em Panmunjom, generais americanos, norte-coreanos e chineses assinaram um armistício: um acordo para parar os combates. O presidente do Sul, Syngman Rhee, que queria continuar a guerra, não assinou.', at: [126.68, 37.956], s: 'r', img: { i: 0 } },
   { np: 1, t: 'A linha de combate virou fronteira, com 2 quilômetros de zona desmilitarizada de cada lado, ao longo de 248 quilômetros. Um tratado de paz nunca foi assinado. Oficialmente, as duas Coreias ainda estão em guerra.', cam: [127.6, 37.9, 30], at: [127.6, 38.3], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/coreias/armisticio.jpg', fr: 'foto', tl: 'A assinatura do armistício', c: 'O general americano William Harrison (sentado à esquerda) e o general norte-coreano Nam Il (sentado à direita) assinam o armistício em Panmunjom, em 27 de julho de 1953.', a: 'F. Kazukaitis, Marinha dos EUA, 1953 · domínio público, via Wikimedia Commons' }],
  cam: [126.68, 37.956, 120],
  lines: [{ k: 's', n: 'Linha do armistício', arrow: false, b: 2, p: [[126.1, 37.75], [126.68, 37.956], [127.05, 38.25], [127.6, 38.32], [128.05, 38.27], [128.37, 38.61]] }],
  marks: [{ p: [126.68, 37.956], n: 'Panmunjom', k: 'star', at: 'r' }]
 },
 {
  tt: [1953, 2017], y: '1953–2017', t: 'Dois países opostos', nopin: 1,
  beats: [
   { t: 'O Sul viveu ditaduras militares até 1987, quando protestos de estudantes e trabalhadores conquistaram eleições livres. Ao mesmo tempo, virou uma potência industrial, com empresas de carros, navios e celulares conhecidas no mundo inteiro.', cam: [127.5, 37.5, 22], at: [126.98, 37.57], s: 'r' },
   { t: 'O Norte ficou nas mãos de uma só família: Kim Il-sung, depois o filho Kim Jong-il, a partir de 1994, e o neto Kim Jong-un, desde 2011. Nos anos 1990, uma fome matou centenas de milhares de pessoas, talvez mais. Quem critica o governo pode ir para campos de prisioneiros.', at: [125.75, 39.02], s: 'l', img: { i: 0 } },
   { np: 1, t: 'Para não ser derrubado, o regime do Norte investiu em armas nucleares. Fez seis testes nucleares entre 2006 e 2017 e mísseis capazes, segundo especialistas, de chegar aos Estados Unidos. A ONU respondeu com sanções.', cam: [127.5, 39.5, 14], at: [129.08, 41.28], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/coreias/noite.jpg', fr: 'foto', tl: 'As Coreias à noite', c: 'A península da Coreia vista do espaço à noite, em 2016. O Sul brilha; no Norte, quase só aparece a capital, Pyongyang.', a: 'NASA Earth Observatory, Joshua Stevens, 2016 · domínio público, via Wikimedia Commons' }],
  cam: [127.5, 37.5, 22],
  hl: [{ id: 'KOR', k: 'o', out: 1 }, { id: 'PRK', k: 'r', b: 1 }],
  marks: [{ p: [126.98, 37.57], n: 'Seul', k: 'cap', at: 'r' }, { p: [125.75, 39.02], n: 'Pyongyang', k: 'cap', at: 'l', b: 1 }, { p: [129.08, 41.28], n: 'Punggye-ri, testes nucleares', k: 'star', at: 'r', b: 2 }]
 },
 {
  kind: 'epi', y: 'hoje', t: 'Uma guerra sem fim', nopin: 1,
  beats: [
   { t: 'Em 2018, os líderes das duas Coreias se abraçaram em Panmunjom, e Kim Jong-un se encontrou com o presidente americano Donald Trump. Mas as conversas não chegaram a um acordo sobre as armas nucleares.', cam: [126.68, 37.956, 120], at: [126.68, 37.956], s: 'r' },
   { t: 'Em 2024, o Norte declarou o Sul um “Estado hostil”, desistiu oficialmente da reunificação e explodiu estradas que ligavam os dois lados. Também mandou soldados para lutar ao lado da Rússia contra a Ucrânia.', cam: [127.5, 38.5, 14], at: [125.75, 39.02], s: 'l' },
   { ask: 1 },
   { np: 1, t: 'O armistício de 1953 só parou os tiros; nunca resolveu a disputa. Cada Coreia diz ser o governo legítimo da península, e cada uma tem aliados poderosos: o Sul, os Estados Unidos; o Norte, a China e a Rússia.', cam: [127.6, 37.9, 30], at: [127.6, 38.3], s: 'r' },
   { t: 'Com o tempo, os dois lados ficaram cada vez mais diferentes. O regime do Norte teme ser engolido pelo Sul, muito mais rico, e usa as armas nucleares como garantia. Por isso, a linha traçada em meia hora em 1945 continua ali.', at: [127.6, 38.3], s: 'r' }
  ],
  quiz: [
   { q: 'Por que a Coreia foi dividida no paralelo 38 em 1945?', o: ['Porque havia um rio nessa linha', 'Porque americanos e soviéticos dividiram a ocupação depois da derrota do Japão, com uma linha reta escolhida às pressas', 'Porque os coreanos votaram pela divisão'], a: 1, e: 'Dois oficiais americanos escolheram a linha em cerca de meia hora, olhando um mapa.' },
   { q: 'Por que a guerra de 1950 a 1953 ainda não acabou oficialmente?', o: ['Porque só foi assinado um armistício para parar os combates, e nunca um tratado de paz', 'Porque a ONU proibiu a paz', 'Porque o Japão não aceitou'], a: 0, e: 'O armistício de Panmunjom parou a luta, mas a disputa entre os dois governos continuou.' },
   { q: 'Por que o Norte investe tanto em armas nucleares?', o: ['Para produzir energia barata', 'Porque o Sul pediu', 'Porque o regime teme ser derrubado e vê as armas como garantia contra o Sul e os Estados Unidos'], a: 2, e: 'Seis testes nucleares entre 2006 e 2017 trouxeram sanções, mas o regime os considera sua proteção.' }
  ],
  cam: [126.68, 37.956, 120],
  hl: [{ id: 'PRK', k: 'r', b: 1 }, { id: 'KOR', k: 'o', b: 3 }],
  lines: [{ k: 's', n: 'Zona Desmilitarizada', arrow: false, b: 3, p: [[126.1, 37.75], [126.68, 37.956], [127.05, 38.25], [127.6, 38.32], [128.05, 38.27], [128.37, 38.61]] }],
  marks: [{ p: [126.68, 37.956], n: 'Panmunjom', k: 'star', at: 'r' }, { p: [125.75, 39.02], n: 'Pyongyang', k: 'cap', at: 'l', b: 1 }, { p: [126.98, 37.57], n: 'Seul', k: 'cap', at: 'r', b: 3 }]
 }
 ]
},
/* Mar Vermelho: números de tráfego e de custos variam entre as fontes (Autoridade do Canal de Suez, UNCTAD, FMI). A situação de 2026 é contestada entre as fontes; o texto fica no que elas têm em comum. */
{
 id: 'marvermelho', upd: 'dezembro de 2026', cover: 'img/capas/marvermelho.jpg', thumb: 'img/capas/marvermelho-p.jpg', group: 'Geopolítica hoje', y0: 2024,
 som: ['mar', 'epico', 'tenso', 'mar', 'triste', 'tenso', 'calmo'],
 title: 'Mar Vermelho: o atalho do comércio',
 period: '1869–hoje',
 place: 'De Suez a Bab el-Mandeb',
 lead: 'Navios entre a Ásia e a Europa cortam caminho pelo canal de Suez e pelo mar Vermelho. Desde o fim de 2023, ataques a navios obrigaram muitos a dar a volta na África.',
 ask: 'Por que ataques de um grupo rebelde do Iêmen fizeram navios do mundo todo darem a volta na África?',
 pin: { p: [43.4, 12.6], n: 'Bab el-Mandeb' },
 legend: { r: 'Rota pelo canal de Suez', s: 'Guerras e ataques', o: 'Rota pela África' },
 sources: 'Zachary Karabell, _Parting the Desert: The Creation of the Suez Canal_ (2003); Autoridade do Canal de Suez; UNCTAD, _Review of Maritime Transport_ (2024); FMI, PortWatch (2024–2025); ONU, Painel de Peritos sobre o Iêmen; Reuters, AP e The National (2023–2026); UKMTO, avisos de segurança marítima (2026).',
 steps: [
 {
  kind: 'intro', y: '2024', t: 'Dar a volta na África', nopin: 1,
  beats: [
   { t: 'Um navio que leva mercadorias da China para a Europa costuma passar pelo mar Vermelho e pelo canal de Suez, no Egito. Em 2024, muitos deixaram de fazer isso. Em vez de cortar caminho, deram a volta inteira na África, pelo cabo da Boa Esperança.', cam: [55, 10, 1.15], at: [43.4, 12.6], s: 'r' },
   { t: 'A volta acrescenta milhares de quilômetros e cerca de dez dias de viagem. O motivo: mísseis e drones lançados do Iêmen contra navios que passavam por ali.', at: [18.47, -34.36], s: 'r' },
   { ask: 1 }
  ],
  cam: [55, 10, 1.15],
  lines: [{ k: 'r', n: 'Por Suez', v: 'vapor', at: .3, p: [[121.5, 31.2], [115, 12], [103.8, 1.3], [95, 6], [80.5, 5.6], [60, 12], [51, 12.5], [45, 12.4], [43.4, 12.6], [40, 17], [36, 23], [33.6, 27.6], [32.55, 29.95], [32.3, 31.3], [25, 34], [12, 37.5], [-5.6, 35.95], [-9.6, 38.5], [-9.5, 43.2], [-5, 48.5], [1.5, 50.5], [4.1, 51.95]] }, { k: 'o', n: 'Pela África', v: 'vapor', at: .35, b: 1, p: [[103.8, 1.3], [95, -5], [75, -20], [50, -33], [20, -36.2], [11, -25], [2, -5], [-18, 10], [-18, 22], [-12, 33], [-9.6, 38.5], [-9.5, 43.2], [-5, 48.5], [1.5, 50.5], [4.1, 51.95]] }],
  marks: [{ p: [121.5, 31.2], n: 'Xangai', k: 'city', at: 'r' }, { p: [4.4, 51.9], n: 'Roterdã', k: 'city', at: 'l' }, { p: [32.4, 30.5], n: 'Canal de Suez', k: 'star', at: 'l' }, { p: [18.47, -34.36], n: 'Cabo da Boa Esperança', k: 'star', at: 'r', b: 1 }]
 },
 {
  tt: [1859, 1869], y: '1859–1869', t: 'Um canal no deserto', nopin: 1,
  beats: [
   { t: 'Já os faraós tinham aberto canais entre o Nilo e o mar Vermelho, mas eles se encheram de areia. Em 1854, o francês Ferdinand de Lesseps conseguiu do governante do Egito, Said Paxá, o direito de cavar um canal ligando o mar Mediterrâneo ao mar Vermelho.', cam: [32.4, 30.5, 40], at: [32.3, 31.26], s: 'r' },
   { t: 'As obras começaram em 1859. Nos primeiros anos, dezenas de milhares de camponeses egípcios foram obrigados a trabalhar, por turnos, cavando com as mãos e cestos, no calor, com pouca água. Muitos morreram de doenças, mas não se sabe quantos. Em 1864, o trabalho forçado foi proibido, e máquinas a vapor passaram a cavar.', at: [32.28, 30.6], s: 'r' },
   { np: 1, t: 'Em 17 de novembro de 1869, o canal foi inaugurado com uma grande festa em Porto Said. Com 164 quilômetros, ele encurtou em cerca de 8 mil quilômetros a viagem entre Londres e a Índia.', cam: [32.4, 30.6, 60], at: [32.3, 31.26], s: 'r', img: { i: 0 } }
  ],
  img: [{ f: 'img/marvermelho/suez1869.jpg', fr: 'quadro', tl: 'A inauguração do canal', c: 'A festa de inauguração do canal de Suez em Porto Said, em 17 de novembro de 1869, pintada por Édouard Riou para o álbum da imperatriz francesa Eugênia.', a: 'Édouard Riou, 1869 · domínio público, via Wikimedia Commons' }],
  cam: [32.4, 30.5, 40],
  lines: [{ k: 'r', n: 'O canal', arrow: false, b: 1, p: [[32.3, 31.26], [32.3, 30.85], [32.28, 30.6], [32.38, 30.33], [32.55, 29.97]] }],
  marks: [{ p: [32.3, 31.26], n: 'Porto Said', k: 'city', at: 'r' }, { p: [32.28, 30.6], n: 'Ismailia', k: 'town', at: 'l', b: 1 }, { p: [32.55, 29.97], n: 'Suez', k: 'city', at: 'r', b: 1 }]
 },
 {
  tt: [1875, 1975], y: '1875–1975', t: 'Quem manda no canal', nopin: 1,
  beats: [
   { t: 'Endividado, o Egito vendeu em 1875 sua parte do canal à Grã-Bretanha, que queria um caminho curto até a Índia, sua colônia. Em 1882, tropas britânicas ocuparam o Egito. Por mais de 70 anos, o canal foi administrado por estrangeiros.', cam: [22, 32, 3.2], at: [32.4, 30.5], s: 'r' },
   { t: 'Em 1956, o presidente egípcio Gamal Abdel Nasser nacionalizou o canal: tomou-o para o Egito. Grã-Bretanha, França e Israel atacaram. Os Estados Unidos e a União Soviética pressionaram, e os invasores tiveram de recuar. O canal ficou com o Egito.', cam: [32.4, 30.5, 25], at: [32.3, 31.26], s: 'r' },
   { np: 1, t: 'Em 1967, numa guerra entre Israel e o Egito, o canal virou linha de frente e foi fechado. Quinze navios ficaram presos no Grande Lago Amargo por oito anos, até a reabertura em 1975. Suas tripulações se revezavam e até organizaram uma olimpíada entre elas.', at: [32.38, 30.33], s: 'r' }
  ],
  cam: [22, 32, 3.2],
  lines: [{ k: 'r', n: 'Rota para a Índia', v: 'vapor', at: .5, out: 1, p: [[-0.1, 51.5], [-5, 48.5], [-9.5, 43.2], [-9.6, 38.5], [-5.6, 35.95], [12, 37.5], [25, 34], [32.3, 31.3], [32.55, 29.95], [33.6, 27.6], [36, 23], [40, 17], [43.4, 12.6], [51, 13], [62, 16], [72.8, 18.9]] }, { k: 'r', n: 'O canal', arrow: false, b: 1, p: [[32.3, 31.26], [32.3, 30.85], [32.28, 30.6], [32.38, 30.33], [32.55, 29.97]] }],
  marks: [{ p: [-0.1, 51.5], n: 'Londres', k: 'cap', at: 'l', out: 1 }, { p: [72.8, 18.9], n: 'Bombaim (Índia)', k: 'city', at: 'r', out: 1 }, { p: [32.3, 31.26], n: 'Porto Said, 1956', k: 'battle', at: 'r', b: 1 }, { p: [32.38, 30.33], n: 'Grande Lago Amargo', k: 'star', at: 'r', b: 2 }]
 },
 {
  tt: [2021, 2023], y: '2021 e hoje', t: 'Um gargalo do mundo', nopin: 1,
  beats: [
   { t: 'Hoje passam pelo canal de Suez cerca de 12% de todo o comércio por mar do mundo: petróleo, gás, carros, roupas, eletrônicos. Mas, para chegar a ele vindo da Ásia, os navios precisam passar pelo estreito de Bab el-Mandeb, entre o Iêmen e o Djibuti, com uns 30 quilômetros de largura.', cam: [43.4, 12.6, 30], at: [43.4, 12.6], s: 'r', img: { i: 0 } },
   { t: 'Em árabe, Bab el-Mandeb quer dizer algo como “Portão das Lágrimas”. Quem controla as margens de um estreito assim pode ameaçar todos os navios que passam.', at: [43.4, 12.6], s: 'r' },
   { np: 1, t: 'Em março de 2021, um navio gigante de contêineres, o Ever Given, de 400 metros, encalhou atravessado no canal durante uma tempestade de areia. Por seis dias, centenas de navios ficaram parados. O mundo viu como esse atalho é frágil.', cam: [32.4, 30.3, 40], at: [32.58, 30.02], s: 'r', img: { i: 1 } }
  ],
  img: [{ f: 'img/marvermelho/bab.jpg', fr: 'foto', tl: 'O estreito de Bab el-Mandeb', c: 'O estreito de Bab el-Mandeb visto da Estação Espacial Internacional em 2020. À direita, o Iêmen; à esquerda, o Djibuti e a Eritreia, na África.', a: 'NASA, Expedição 62, 2020 · domínio público, via Wikimedia Commons' }, { f: 'img/marvermelho/evergiven.jpg', fr: 'foto', tl: 'O Ever Given encalhado', c: 'O navio Ever Given atravessado no canal de Suez, visto por satélite em 24 de março de 2021.', a: 'dados do satélite Copernicus Sentinel processados por Pierre Markuse, 2021 · CC BY 2.0, via Wikimedia Commons' }],
  cam: [43.4, 12.6, 30],
  hl: [{ id: 'YEM', k: 's', out: 2 }, { id: 'DJI', k: 'o', out: 2 }],
  marks: [{ p: [43.4, 12.6], n: 'Bab el-Mandeb', k: 'star', at: 'r', out: 2 }, { p: [32.58, 30.02], n: 'Ever Given, 2021', k: 'battle', at: 'r', b: 2 }, { p: [32.3, 31.26], n: 'Porto Said', k: 'city', at: 'r', b: 2 }]
 },
 {
  tt: [2014, 2023], y: '2014–2023', t: 'A guerra do Iêmen', nopin: 1,
  beats: [
   { t: 'O Iêmen, na margem leste do estreito, é o país mais pobre do mundo árabe. Em 2014, um movimento rebelde do norte, os houthis, tomou a capital, Sanaa. Em 2015, a Arábia Saudita e aliados começaram a bombardear os houthis, que recebiam apoio do Irã.', cam: [45, 15, 14], at: [44.21, 15.35], s: 'r' },
   { t: 'Os iemenitas comuns foram os que mais sofreram. Bombardeios, bloqueios de portos, cólera e fome mataram centenas de milhares de pessoas, segundo estimativas da ONU, a maioria por falta de comida e de remédios. Milhões tiveram de deixar suas casas.', at: [44.21, 15.35], s: 'r' },
   { np: 1, t: 'Em outubro de 2023 começou a guerra entre Israel e o Hamas, em Gaza. Os houthis anunciaram que atacariam navios ligados a Israel. Em 19 de novembro, sequestraram o cargueiro Galaxy Leader com um helicóptero; seus 25 tripulantes ficaram presos por mais de um ano.', at: [42.5, 15.0], s: 'l' }
  ],
  cam: [45, 15, 14],
  hl: [{ id: 'YEM', k: 's' }, { id: 'SAU', k: 'o', out: 2 }],
  marks: [{ p: [44.21, 15.35], n: 'Sanaa', k: 'cap', at: 'r' }, { p: [46.7, 24.7], n: 'Arábia Saudita', k: 'cap', at: 'r', out: 2 }, { p: [42.95, 14.8], n: 'Hodeida', k: 'city', at: 'r', b: 2 }, { p: [42.5, 15.0], n: 'Galaxy Leader, 19/11/2023', k: 'battle', at: 'l', b: 2 }]
 },
 {
  tt: [2023, 2025], y: '2023–2025', t: 'Navios sob ataque', nopin: 1,
  beats: [
   { t: 'Nos meses seguintes, os houthis lançaram mísseis e drones contra dezenas de navios, muitos sem ligação nenhuma com Israel. Marinhas de vários países mandaram navios de guerra, e os Estados Unidos e o Reino Unido bombardearam o Iêmen a partir de janeiro de 2024.', cam: [41, 15, 9], at: [40.5, 17.5], s: 'l', img: { i: 0 } },
   { t: 'Quem estava a bordo dos cargueiros não tinha nada a ver com a guerra. Em março de 2024, três marinheiros morreram no navio True Confidence. Até 2025, alguns navios afundaram, como o Rubymar e o Eternity C, e outros tripulantes foram mortos ou feitos prisioneiros.', at: [44.3, 12.2], s: 'r', img: { off: 1 } },
   { np: 1, t: 'As grandes empresas de navegação desviaram os navios para o sul da África. Em 2024, a passagem de navios por Suez caiu mais ou menos pela metade, e o Egito perdeu bilhões de dólares em taxas. Fretes e seguros ficaram mais caros, e parte desse custo chegou aos preços das lojas.', cam: [40, 5, 1.6], at: [32.4, 30.5], s: 'r' }
  ],
  img: [{ f: 'img/marvermelho/carney.jpg', fr: 'foto', tl: 'Mísseis no mar Vermelho', c: 'O destróier americano USS Carney derruba mísseis e drones lançados pelos houthis no mar Vermelho, em 19 de outubro de 2023.', a: 'Aaron Lau, Marinha dos EUA, 2023 · domínio público, via Wikimedia Commons' }],
  cam: [41, 15, 9],
  zones: [{ c: [41.5, 15.5], r: 2.2, k: 's', n: 'Zona de ataques', out: 2 }],
  lines: [{ k: 'o', n: 'Desvio pela África', v: 'vapor', at: .5, b: 2, p: [[51, 10], [52, 0], [45, -15], [40, -30], [20, -36.2], [11, -25], [2, -5], [-18, 10]] }],
  marks: [{ p: [44.3, 12.2], n: 'True Confidence, 2024', k: 'battle', at: 'r', b: 1, out: 2 }, { p: [43.3, 12.95], n: 'Rubymar, 2024', k: 'battle', at: 'l', b: 1, out: 2 }, { p: [32.4, 30.5], n: 'Canal de Suez', k: 'star', at: 'r', b: 2 }]
 },
 {
  kind: 'epi', y: 'hoje', t: 'Um atalho frágil', nopin: 1,
  beats: [
   { t: 'Os ataques pararam e voltaram algumas vezes, acompanhando as tréguas e as guerras no Oriente Médio. Em 2026, ainda havia ameaças e ataques, e o número de navios no canal crescia, mas continuava abaixo do de antes de 2023.', cam: [41, 20, 4.6], at: [43.4, 12.6], s: 'r' },
   { ask: 1 },
   { np: 1, t: 'Porque o mar Vermelho só tem duas portas: o canal de Suez, ao norte, e o estreito de Bab el-Mandeb, ao sul, com uns 30 quilômetros de largura. Da costa do Iêmen, mísseis e drones baratos alcançam qualquer navio que passe.', at: [43.4, 12.6], s: 'r' },
   { t: 'E porque, para as empresas, um navio afundado ou uma tripulação sequestrada custam muito mais do que dez dias a mais de viagem. Enquanto houver risco, muitas preferem a volta longa, e o mundo inteiro paga um pouco mais.', cam: [55, 10, 1.15], at: [43.4, 12.6], s: 'r' }
  ],
  quiz: [
   { q: 'Por que o canal de Suez é tão importante?', o: ['Porque encurta em milhares de quilômetros a viagem por mar entre a Ásia e a Europa', 'Porque é o único lugar onde se produz petróleo', 'Porque liga o oceano Atlântico ao Pacífico'], a: 0, e: 'Sem ele, os navios precisam dar a volta na África, pelo cabo da Boa Esperança.' },
   { q: 'Por que os houthis conseguem ameaçar tantos navios?', o: ['Porque têm a maior marinha do mundo', 'Porque controlam o canal de Suez', 'Porque estão na margem do estreito de Bab el-Mandeb, por onde os navios são obrigados a passar, e usam mísseis e drones baratos'], a: 2, e: 'Uma passagem estreita é fácil de ameaçar a partir da costa, mesmo sem navios de guerra.' },
   { q: 'Por que os ataques no mar Vermelho encareceram produtos no mundo todo?', o: ['Porque as lojas fecharam', 'Porque a volta pela África deixa a viagem mais longa e o frete e o seguro mais caros', 'Porque o Egito proibiu a passagem'], a: 1, e: 'Mais dias de viagem significam mais combustível, mais salários e seguros mais altos, e parte disso chega aos preços.' }
  ],
  cam: [41, 20, 4.6],
  hl: [{ id: 'YEM', k: 's' }, { id: 'EGY', k: 'r' }],
  marks: [{ p: [43.4, 12.6], n: 'Bab el-Mandeb', k: 'star', at: 'r' }, { p: [32.4, 30.5], n: 'Canal de Suez', k: 'star', at: 'r' }]
 }
 ]
},
/* A partilha da Índia: os números de mortos (de 200 mil a 2 milhões) e de deslocados (de 10 a 20 milhões) são estimativas muito discutidas. A Linha Radcliffe no mapa é aproximada. Eventos recentes até meados de 2025. */
{
 id: 'india', cover: 'img/capas/india.jpg', thumb: 'img/capas/india-p.jpg', group: 'Impérios, guerras e revoluções', y0: 1947,
 som: ['misterio', 'antigo', 'tenso', 'tenso', 'epico', 'triste', 'triste', 'tenso'],
 title: 'A partilha da Índia',
 period: '1947',
 place: 'Índia e Paquistão',
 lead: 'Quando os britânicos saíram, uma linha traçada em poucas semanas dividiu a Índia em dois países. Milhões de pessoas fugiram de um lado para o outro.',
 ask: 'Por que a saída dos britânicos da Índia terminou numa das maiores migrações da história e em dois países inimigos?',
 pin: { p: [74.56, 31.6], n: 'Fronteira do Punjab' },
 legend: { r: 'Índia', s: 'Violência', o: 'Paquistão' },
 sources: 'Yasmin Khan, _The Great Partition_ (2007; 2.ª ed. 2017); Ian Talbot e Gurharpal Singh, _The Partition of India_ (2009); Urvashi Butalia, _The Other Side of Silence_ (1998); Lucy Chester, _Borders and Conflict in South Asia: The Radcliffe Boundary Commission_ (2009); Ramachandra Guha, _India after Gandhi_ (2007); Reuters e BBC (2025).',
 steps: [
 {
  kind: 'intro', y: 'julho de 1947', t: 'Uma linha em cinco semanas', nopin: 1,
  beats: [
   { t: 'Em 8 de julho de 1947, um advogado inglês chamado Cyril Radcliffe chegou a Nova Délhi. Ele nunca tinha estado na Índia. Recebeu uma tarefa enorme: em cerca de cinco semanas, traçar a fronteira entre dois países novos, a Índia e o Paquistão.', cam: [77.21, 28.61, 9], at: [77.21, 28.61], s: 'r', img: { i: 0 } },
   { t: 'Com mapas velhos e números de um censo de 1941, ele dividiu duas grandes províncias, o Punjab, no oeste, e Bengala, no leste. Do lado errado da linha ficaram milhões de pessoas.', cam: [80, 27, 4.6], at: [74.56, 31.6], s: 'r', img: { off: 1 } },
   { ask: 1 }
  ],
  img: [{ f: 'img/india/radcliffe.jpg', fr: 'mapa', tl: 'A linha no Punjab', c: 'Mapa britânico de 1948 com a fronteira traçada por Cyril Radcliffe no Punjab. A parte riscada ficou com a Índia.', a: 'Departamento de Pesquisa do Ministério das Relações Exteriores britânico, 1948 · domínio público, via Wikimedia Commons' }],
  cam: [77.21, 28.61, 9],
  lines: [{ k: 's', n: 'Linha Radcliffe (Punjab)', arrow: false, b: 1, p: [[75.3, 32.5], [74.75, 32.1], [74.56, 31.62], [74.6, 31.1], [74.1, 30.7], [73.4, 29.95]] }, { k: 's', n: 'Linha Radcliffe (Bengala)', arrow: false, b: 1, p: [[88.1, 26.4], [88.75, 25.2], [88.45, 24.6], [88.7, 24.2], [88.9, 23.2], [88.95, 22.5], [89.1, 21.7]] }],
  marks: [{ p: [77.21, 28.61], n: 'Nova Délhi', k: 'cap', at: 'r' }]
 },
 {
  tt: [1858, 1940], y: '1858–1940', t: 'A joia do império', nopin: 1,
  beats: [
   { t: 'Desde 1858, a Índia era governada diretamente pela Grã-Bretanha. A Índia britânica incluía o que hoje são a Índia, o Paquistão e Bangladesh. Lá viviam, nos anos 1940, cerca de 400 milhões de pessoas, mais que em toda a Europa ocidental.', cam: [78, 23, 2.8], at: [78, 23], s: 'r', hist: 1938, img: { i: 0 } },
   { t: 'A maioria era hindu. Cerca de um quarto era muçulmano, e havia sikhs, cristãos e outros. Em muitas aldeias, vizinhos de religiões diferentes viviam lado a lado havia séculos. Mas, no Punjab e em Bengala, os muçulmanos eram maioria em algumas regiões e minoria em outras, misturados.', cam: [80, 27, 4.6], at: [74.35, 31.55], s: 'r', hist: 0 },
   { np: 1, t: 'Desde os anos 1920, Mohandas Gandhi liderava um movimento pela independência sem violência, com greves, boicotes e marchas. Ao seu lado estava Jawaharlal Nehru. Os dois queriam uma só Índia, livre e com todas as religiões.', at: [77.21, 28.61], s: 'r', img: { i: 1 } }
  ],
  img: [{ f: 'img/india/mapa1909.jpg', fr: 'mapa', tl: 'O Império da Índia', c: 'O Império da Índia britânico num atlas de 1909. As partes em rosa eram governadas pelos britânicos; as amarelas, por príncipes indianos sob controle britânico.', a: 'J. G. Bartholomew, Imperial Gazetteer of India, 1909 · domínio público, via Wikimedia Commons' }, { f: 'img/india/gandhinehru.jpg', fr: 'foto', tl: 'Gandhi e Nehru', c: 'Mohandas Gandhi (à direita) conversa com Jawaharlal Nehru numa reunião do Partido do Congresso em Bombaim, em julho de 1946.', a: 'Max Desfor, Acme Newspictures, 1946 · domínio público, via Wikimedia Commons' }],
  cam: [78, 23, 2.8],
  zones: [{ c: [74.5, 31], r: 2.2, k: 'o', n: 'Punjab', b: 1 }, { c: [89.2, 23.8], r: 2.0, k: 'o', n: 'Bengala', b: 1 }],
  marks: [{ p: [77.21, 28.61], n: 'Délhi', k: 'cap', at: 'r' }, { p: [74.35, 31.55], n: 'Lahore', k: 'city', at: 'l', b: 1 }, { p: [88.36, 22.57], n: 'Calcutá', k: 'city', at: 'l', b: 1 }]
 },
 {
  tt: [1940, 1946], y: '1940–1946', t: 'Uma nação ou duas?', nopin: 1,
  beats: [
   { t: 'O líder da Liga Muçulmana, Muhammad Ali Jinnah, temia que, numa Índia independente, os muçulmanos fossem sempre minoria e ficassem sem poder. Em 1940, em Lahore, a Liga pediu um país separado para as regiões de maioria muçulmana: o Paquistão.', cam: [74.35, 31.55, 20], at: [74.35, 31.55], s: 'r', img: { i: 0 } },
   { t: 'Em agosto de 1946, Jinnah convocou um “Dia da Ação Direta”. Em Calcutá, os protestos viraram uma matança entre hindus e muçulmanos: em poucos dias, milhares de pessoas foram mortas. A violência se espalhou para Noakhali, em Bengala, e depois para Bihar e o Punjab.', cam: [88.5, 23.5, 12], at: [88.36, 22.57], s: 'l' },
   { np: 1, t: 'Gandhi, então com 77 anos, foi a pé de aldeia em aldeia em Noakhali, pedindo paz. Mas muitos já achavam que hindus e muçulmanos não conseguiriam viver no mesmo país.', at: [91.1, 22.87], s: 'r' }
  ],
  img: [{ f: 'img/india/jinnah.jpg', fr: 'foto', tl: 'Jinnah no rádio', c: 'Muhammad Ali Jinnah anuncia pela All India Radio a criação do Paquistão, em 3 de junho de 1947.', a: 'autor desconhecido, 1947 · domínio público, via Wikimedia Commons' }],
  cam: [74.35, 31.55, 20],
  marks: [{ p: [74.35, 31.55], n: 'Lahore, 1940', k: 'city', at: 'r', out: 1 }, { p: [88.36, 22.57], n: 'Calcutá, agosto de 1946', k: 'battle', at: 'l', b: 1 }, { p: [91.1, 22.87], n: 'Noakhali', k: 'battle', at: 'r', b: 1 }]
 },
 {
  tt: [1947, 1947], y: 'fevereiro a agosto de 1947', t: 'A pressa', nopin: 1,
  beats: [
   { t: 'A Grã-Bretanha saiu da Segunda Guerra Mundial endividada e cansada. Em fevereiro de 1947, anunciou que deixaria a Índia até junho de 1948. O novo vice-rei, Lorde Mountbatten, concluiu que não havia acordo possível e aceitou dividir o país.', cam: [78, 26, 3.4], at: [77.21, 28.61], s: 'r' },
   { t: 'Em 3 de junho de 1947, o plano foi anunciado. E a data da saída foi antecipada em quase um ano, para agosto de 1947. Sobraram poucas semanas para dividir exército, trens, dinheiro, funcionários e até os livros das bibliotecas.', at: [77.21, 28.61], s: 'r' },
   { np: 1, t: 'O Paquistão nasceu em dois pedaços, separados por cerca de 1.600 quilômetros de território indiano: o Paquistão Ocidental, em volta do rio Indo, e o Paquistão Oriental, na parte leste de Bengala.', cam: [80, 25, 2.8], at: [80, 25], s: 'r' }
  ],
  cam: [78, 26, 3.4],
  hl: [{ id: 'IND', k: 'r', b: 2 }, { id: 'PAK', k: 'o', b: 2 }, { id: 'BGD', k: 'o', b: 2 }],
  lines: [{ k: 's', n: 'Linha Radcliffe (Punjab)', arrow: false, b: 2, p: [[75.3, 32.5], [74.75, 32.1], [74.56, 31.62], [74.6, 31.1], [74.1, 30.7], [73.4, 29.95]] }, { k: 's', n: 'Linha Radcliffe (Bengala)', arrow: false, b: 2, p: [[88.1, 26.4], [88.75, 25.2], [88.45, 24.6], [88.7, 24.2], [88.9, 23.2], [88.95, 22.5], [89.1, 21.7]] }],
  marks: [{ p: [77.21, 28.61], n: 'Délhi', k: 'cap', at: 'r' }, { p: [67.0, 24.86], n: 'Karachi, capital do Paquistão', k: 'cap', at: 'l', b: 2 }, { p: [90.41, 23.81], n: 'Daca (Paquistão Oriental)', k: 'city', at: 'r', b: 2 }]
 },
 {
  tt: [1947, 1947], y: '14 a 17 de agosto de 1947', t: 'Meia-noite', nopin: 1,
  beats: [
   { t: 'Em 14 de agosto de 1947, o Paquistão ficou independente, com Jinnah como governador-geral. À meia-noite, começou o 15 de agosto, e a Índia também. Em Nova Délhi, Nehru, o primeiro primeiro-ministro, disse num discurso que, enquanto o mundo dormia, a Índia despertava para a liberdade.', cam: [77.21, 28.61, 12], at: [77.21, 28.61], s: 'r', img: { i: 0 } },
   { t: 'Mas ninguém sabia ainda onde ficava a fronteira. O mapa de Radcliffe só foi divulgado em 17 de agosto, dois dias depois da independência. Cidades inteiras descobriram de repente que estavam no país “errado”.', cam: [74.6, 31.3, 14], at: [74.56, 31.6], s: 'r' },
   { np: 1, t: 'Lahore, uma grande cidade com muitos hindus e sikhs, ficou no Paquistão. Amritsar, cidade sagrada dos sikhs, a apenas 50 quilômetros dali, ficou na Índia. Radcliffe voltou para a Inglaterra e, segundo se conta, queimou suas anotações.', at: [74.87, 31.63], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/india/nehru.jpg', fr: 'foto', tl: 'O primeiro discurso', c: 'Jawaharlal Nehru fala à multidão no Forte Vermelho, em Délhi, no primeiro Dia da Independência da Índia, 15 de agosto de 1947.', a: 'autor desconhecido, 1947 · domínio público, via Wikimedia Commons' }],
  cam: [77.21, 28.61, 12],
  hl: [{ id: 'IND', k: 'r' }, { id: 'PAK', k: 'o' }],
  lines: [{ k: 's', n: 'Linha Radcliffe', arrow: false, b: 1, p: [[75.3, 32.5], [74.75, 32.1], [74.56, 31.62], [74.6, 31.1], [74.1, 30.7], [73.4, 29.95]] }],
  marks: [{ p: [77.21, 28.61], n: 'Forte Vermelho, Délhi', k: 'cap', at: 'r', out: 1 }, { p: [74.35, 31.55], n: 'Lahore', k: 'city', at: 'l', b: 1 }, { p: [74.87, 31.63], n: 'Amritsar', k: 'city', at: 'r', b: 1 }]
 },
 {
  tt: [1947, 1947], y: 'agosto a dezembro de 1947', t: 'A grande fuga', nopin: 1,
  beats: [
   { t: 'Com medo, milhões de pessoas deixaram tudo para trás. Hindus e sikhs fugiram do Paquistão para a Índia; muçulmanos fizeram o caminho contrário. Foram a pé, em carros de boi e em trens tão cheios que as pessoas viajavam no teto.', cam: [74.6, 31.3, 14], at: [74.35, 31.55], s: 'l', img: { i: 0 } },
   { t: 'Bandos armados atacavam colunas de refugiados e trens. Alguns trens chegavam ao destino carregados só de mortos. Dezenas de milhares de mulheres foram sequestradas, estupradas ou mortas, às vezes pelas próprias famílias, que preferiam isso a vê-las capturadas.', at: [74.87, 31.63], s: 'r', img: { i: 1 } },
   { np: 1, t: 'Ninguém sabe quantos morreram: as estimativas vão de 200 mil a 2 milhões. Entre 10 e 20 milhões de pessoas mudaram de país. Délhi e Lahore se encheram de campos de refugiados, com filas para pegar água.', cam: [76, 30, 7], at: [77.21, 28.61], s: 'r', img: { i: 2 } }
  ],
  img: [{ f: 'img/india/trem.jpg', fr: 'foto', tl: 'Um trem de refugiados', c: 'Um trem lotado de refugiados, com gente até no teto, durante a partilha de 1947.', a: 'autor desconhecido, 1947 · domínio público, via Wikimedia Commons' }, { f: 'img/india/colunas.jpg', fr: 'foto', tl: 'Colunas de refugiados', c: 'Colunas de refugiados hindus e sikhs, com carros de boi, saem do Punjab paquistanês em direção à Índia, em setembro de 1947.', a: 'Divisão de Fotografia do Governo da Índia, 1947 · domínio público, via Wikimedia Commons' }, { f: 'img/india/agua.jpg', fr: 'foto', tl: 'Fila por água', c: 'Refugiados fazem fila para pegar água num campo em Nova Délhi, em 1947.', a: 'autor desconhecido, 1947 · domínio público, via Wikimedia Commons' }],
  cam: [74.6, 31.3, 14],
  zones: [{ c: [74.6, 31.3], r: .9, k: 's', n: 'Massacres no Punjab', b: 1 }],
  lines: [{ k: 'r', n: 'Hindus e sikhs para a Índia', v: 'trem', at: .75, p: [[73.1, 31.4], [74.35, 31.55], [74.87, 31.63], [75.9, 31.0], [77.21, 28.61]] }, { k: 'o', n: 'Muçulmanos para o Paquistão', v: 'pe', at: .45, p: [[77.0, 29.4], [75.9, 30.4], [74.95, 30.95], [74.2, 31.05], [73.1, 30.8]] }],
  marks: [{ p: [74.35, 31.55], n: 'Lahore', k: 'city', at: 'l' }, { p: [74.87, 31.63], n: 'Amritsar', k: 'city', at: 'r' }, { p: [77.21, 28.61], n: 'Délhi', k: 'cap', at: 'r', b: 2 }]
 },
 {
  tt: [1947, 1949], y: '1947–1949', t: 'Gandhi e a Caxemira', nopin: 1,
  beats: [
   { t: 'Gandhi não comemorou a independência. Fez jejuns em Calcutá e em Délhi, recusando comer até que a violência parasse. Em 30 de janeiro de 1948, em Délhi, foi morto a tiros por Nathuram Godse, um nacionalista hindu que o acusava de favorecer os muçulmanos.', cam: [77.21, 28.61, 12], at: [77.21, 28.61], s: 'r', img: { i: 0 } },
   { t: 'No norte, a Caxemira, um reino de maioria muçulmana governado por um marajá hindu, ainda não tinha escolhido um lado. Em outubro de 1947, guerreiros tribais vindos do Paquistão a invadiram. O marajá pediu ajuda e assinou a entrada na Índia.', cam: [75, 33.5, 9], at: [74.8, 34.08], s: 'r', img: { off: 1 } },
   { np: 1, t: 'Começou a primeira guerra entre a Índia e o Paquistão. Em 1949, a ONU arranjou um cessar-fogo. A linha onde os exércitos pararam ainda divide a Caxemira entre os dois países.', at: [74.2, 34.0], s: 'r' }
  ],
  img: [{ f: 'img/india/noakhali.jpg', fr: 'foto', tl: 'Gandhi em Noakhali', c: 'Gandhi caminha pelas aldeias de Noakhali, em Bengala, pedindo paz entre hindus e muçulmanos, entre 1946 e 1947.', a: 'autor desconhecido · domínio público, via Wikimedia Commons' }],
  cam: [77.21, 28.61, 12],
  lines: [{ k: 'o', n: 'Invasão tribal, 1947', v: 'tropa', at: .5, b: 1, out: 2, p: [[71.6, 34.0], [73.0, 34.3], [73.47, 34.37], [74.8, 34.08]] }, { k: 's', n: 'Linha de cessar-fogo, 1949', arrow: false, b: 2, p: [[73.9, 32.8], [74.2, 33.3], [74.0, 33.9], [74.4, 34.4], [75.3, 34.7], [76.6, 34.9], [77.6, 35.4]] }],
  marks: [{ p: [77.21, 28.61], n: 'Délhi', k: 'cap', at: 'r', out: 1 }, { p: [74.8, 34.08], n: 'Srinagar (Caxemira)', k: 'city', at: 'r', b: 1 }]
 },
 {
  kind: 'epi', y: 'hoje', t: 'Vizinhos inimigos', nopin: 1,
  beats: [
   { t: 'Em 1971, o Paquistão Oriental, que se sentia dominado pelo Ocidental, se separou depois de uma guerra e virou Bangladesh. A Índia e o Paquistão lutaram ainda em 1965, 1971 e 1999, e desde 1998 os dois têm bombas atômicas.', cam: [78, 26, 2.8], at: [90.41, 23.81], s: 'l' },
   { t: 'Em maio de 2025, depois de um atentado que matou 26 turistas na Caxemira, os dois países trocaram ataques com mísseis e drones por quatro dias, até um cessar-fogo. Todo fim de tarde, na fronteira de Wagah, perto de Lahore, soldados dos dois lados fazem uma cerimônia barulhenta para baixar as bandeiras.', cam: [75, 32, 6], at: [74.57, 31.6], s: 'r', img: { i: 0 } },
   { ask: 1 },
   { np: 1, t: 'Primeiro, porque os britânicos saíram com muita pressa: a fronteira foi traçada em semanas e divulgada depois da independência, sem plano para proteger quem ficou do lado errado.', at: [74.56, 31.6], s: 'r', img: { off: 1 } },
   { t: 'Segundo, porque os líderes não se entenderam sobre como dividir o poder entre hindus e muçulmanos, e o medo virou violência. E a disputa pela Caxemira, nunca resolvida, mantém os dois países como inimigos até hoje.', cam: [76, 31, 4.6], at: [74.8, 34.08], s: 'r' }
  ],
  img: [{ f: 'img/india/wagah.jpg', fr: 'foto', tl: 'A cerimônia de Wagah', c: 'A cerimônia diária de baixar as bandeiras na fronteira de Wagah, entre o Paquistão e a Índia, vista do lado paquistanês em 2007.', a: 'Kamran Ali, 2007 · CC BY-SA 3.0, via Wikimedia Commons' }],
  quiz: [
   { q: 'Por que a Liga Muçulmana, de Jinnah, pediu um país separado?', o: ['Porque temia que os muçulmanos, minoria numa Índia unida, ficassem sem poder', 'Porque os britânicos exigiram', 'Porque queria se juntar ao Afeganistão'], a: 0, e: 'Cerca de um quarto da Índia britânica era muçulmano; Jinnah temia o domínio da maioria hindu.' },
   { q: 'Por que tanta gente fugiu em 1947?', o: ['Por causa de uma seca', 'Porque a fronteira saiu de repente, e hindus, sikhs e muçulmanos que ficaram do lado “errado” passaram a ser atacados', 'Porque os trens eram de graça'], a: 1, e: 'A linha só foi divulgada dois dias depois da independência, e a violência explodiu nas duas direções.' },
   { q: 'Por que a Índia e o Paquistão continuam inimigos?', o: ['Porque falam línguas totalmente diferentes', 'Porque disputam o rio Amazonas', 'Por causa das memórias da partilha e, sobretudo, da disputa pela Caxemira, dividida desde 1949'], a: 2, e: 'A Caxemira foi o motivo de várias guerras e ainda causa crises, como a de maio de 2025.' }
  ],
  cam: [78, 26, 2.8],
  hl: [{ id: 'IND', k: 'r' }, { id: 'PAK', k: 'o' }, { id: 'BGD', k: 'o', out: 1 }],
  marks: [{ p: [90.41, 23.81], n: 'Bangladesh, 1971', k: 'cap', at: 'r', out: 1 }, { p: [74.57, 31.6], n: 'Wagah', k: 'star', at: 'r', b: 1 }, { p: [74.8, 34.08], n: 'Caxemira', k: 'battle', at: 'r', b: 1 }]
 }
 ]
},
/* Revolução Farroupilha: o que aconteceu em Porongos (1844) e o destino dos lanceiros negros depois da paz são debatidos pelos historiadores; a autenticidade da carta atribuída a Caxias é contestada. */
{
 id: 'farroupilha', cover: 'img/capas/farroupilha.jpg', thumb: 'img/capas/farroupilha-p.jpg', group: 'Brasil', y0: 1835, lay: ['rios'],
 som: ['epico', 'calmo', 'guerra', 'epico', 'mar', 'triste', 'calmo', 'calmo'],
 title: 'Revolução Farroupilha',
 period: '1835–1845',
 place: 'Rio Grande do Sul',
 lead: 'Estancieiros gaúchos se rebelaram contra o Império, proclamaram a República Rio-Grandense e resistiram por dez anos.',
 ask: 'Por que uma briga sobre impostos virou uma guerra de dez anos no sul do Brasil, e quem pagou o preço mais alto por ela?',
 pin: { p: [-51.23, -30.03], n: 'Porto Alegre' },
 legend: { r: 'Farrapos (republicanos)', s: 'Batalhas', o: 'Império do Brasil' },
 sources: 'Sandra Jatahy Pesavento, _A Revolução Farroupilha_ (1985); Spencer Leitman, _Raízes socioeconômicas da Guerra dos Farrapos_ (1979); Moacyr Flores, _República Rio-Grandense: realidade e utopia_ (2002); Margaret Bakos e outros, estudos sobre os lanceiros negros; Juremir Machado da Silva, _História regional da infâmia_ (2010); Tratado de Ponche Verde (1845); Arquivo Histórico do Rio Grande do Sul.',
 steps: [
 {
  kind: 'intro', y: '20 de setembro de 1835', t: 'Os farrapos entram em Porto Alegre', nopin: 1,
  beats: [
   { t: 'Todo 20 de setembro, gaúchos desfilam a cavalo pelo Rio Grande do Sul. Eles lembram o dia de 1835 em que tropas lideradas pelo estancieiro Bento Gonçalves entraram em Porto Alegre e expulsaram o presidente da província, nomeado pelo governo do Rio de Janeiro.', cam: [-53, -30.5, 26], at: [-51.23, -30.03], s: 'r', img: { i: 0 } },
   { t: 'Começava a Revolução Farroupilha, ou Guerra dos Farrapos. O nome vem de “farrapos”, trapos: era como os inimigos chamavam os rebeldes, para debochar. Eles adotaram o apelido com orgulho. A guerra durou dez anos, a mais longa revolta do Brasil.', at: [-53.5, -30.5], s: 'r', img: { off: 1 } },
   { ask: 1 }
  ],
  img: [{ f: 'img/farroupilha/carga.jpg', fr: 'quadro', tl: 'Uma carga farroupilha', c: 'Uma carga de cavalaria farroupilha imaginada pelo pintor Guilherme Litran em 1893, quase 50 anos depois da guerra.', a: 'Guilherme Litran, 1893 · Museu Júlio de Castilhos, domínio público, via Wikimedia Commons' }],
  cam: [-53, -30.5, 26],
  hl: [{ id: 'RS', k: 'r', b: 1 }],
  marks: [{ p: [-51.23, -30.03], n: 'Porto Alegre', k: 'cap', at: 'r' }]
 },
 {
  tt: [1820, 1835], y: '1820–1835', t: 'O charque e os impostos', nopin: 1,
  beats: [
   { t: 'O Rio Grande do Sul vivia do gado. Nas estâncias, enormes fazendas de criação, os peões tocavam rebanhos. Nas charqueadas, perto de Pelotas, trabalhadores escravizados matavam o gado e salgavam a carne, que secava ao sol: era o charque.', cam: [-52.5, -31.2, 30], at: [-52.34, -31.77], s: 'r', img: { i: 0 } },
   { t: 'O charque era vendido para outras províncias, onde alimentava sobretudo pessoas escravizadas. Mas o charque do Uruguai e da Argentina entrava no Brasil pagando pouco imposto e era mais barato. Os gaúchos reclamavam que o governo cobrava caro deles e protegia os concorrentes.', cam: [-52, -31, 10], at: [-56.19, -34.9], s: 'r' },
   { np: 1, t: 'Havia ainda outra queixa: o presidente da província era escolhido no Rio de Janeiro. E o Brasil vivia a Regência, um governo provisório enquanto o imperador Pedro II era criança, com revoltas em várias províncias.', cam: [-48, -27, 5], at: [-43.2, -22.9], s: 'r' }
  ],
  img: [{ f: 'img/farroupilha/charqueada.jpg', fr: 'doc', tl: 'Uma charqueada', c: 'Uma charqueada gaúcha desenhada por Jean-Baptiste Debret por volta de 1820: a carne fica estendida em varais para secar ao sol.', a: 'Jean-Baptiste Debret, c. 1820 · domínio público, via Wikimedia Commons' }],
  cam: [-52.5, -31.2, 30],
  lines: [{ k: 'o', n: 'Charque para o resto do Brasil', v: 'nau', at: .5, b: 1, p: [[-52.1, -32.03], [-50.5, -31.5], [-48, -28], [-46, -24.8], [-43.2, -22.9]] }, { k: 's', n: 'Charque do rio da Prata', v: 'nau', at: .5, b: 1, p: [[-56.19, -34.9], [-54, -34.8], [-52, -33.5], [-50.5, -31.5]] }],
  marks: [{ p: [-52.34, -31.77], n: 'Pelotas, as charqueadas', k: 'town', at: 'r' }, { p: [-56.19, -34.9], n: 'Montevidéu', k: 'cap', at: 'l', b: 1 }, { p: [-43.2, -22.9], n: 'Rio de Janeiro, capital', k: 'cap', at: 'r', b: 2 }]
 },
 {
  tt: [1835, 1837], y: '1835–1837', t: 'A cidade perdida e o chefe preso', nopin: 1,
  beats: [
   { t: 'Bento Gonçalves era um rico estancieiro e coronel, que conhecia a guerra desde jovem, nas lutas contra os espanhóis e uruguaios. Depois de tomar Porto Alegre, em 1835, os farrapos controlaram quase toda a província.', cam: [-52.5, -30.3, 30], at: [-51.23, -30.03], s: 'r', img: { i: 0 } },
   { t: 'Mas, em junho de 1836, as tropas do Império retomaram Porto Alegre. A cidade nunca mais caiu nas mãos dos rebeldes, mesmo cercada por anos. Os farrapos dominavam o campo, mas não tinham portos.', at: [-51.23, -30.03], s: 'r' },
   { np: 1, t: 'Em outubro de 1836, Bento foi capturado na ilha do Fanfa, no rio Jacuí, e levado preso para o Rio de Janeiro e depois para Salvador. Em 1837, fugiu do Forte do Mar nadando, segundo a tradição, e voltou ao sul.', cam: [-46, -24, 3.2], at: [-38.5, -12.97], s: 'r' }
  ],
  img: [{ f: 'img/farroupilha/bento.jpg', fr: 'quadro', tl: 'Bento Gonçalves', c: 'Bento Gonçalves da Silva (1788–1847), líder dos farrapos e presidente da República Rio-Grandense, pintado por Guilherme Litran no século 19.', a: 'Guilherme Litran · Museu Júlio de Castilhos, foto de Ricardo André Frantz, domínio público, via Wikimedia Commons' }],
  cam: [-52.5, -30.3, 30],
  lines: [{ k: 'o', n: 'Bento preso', v: 'nau', at: .5, b: 2, p: [[-51.6, -29.95], [-51.23, -30.03], [-51.1, -31], [-52.1, -32.03], [-50, -31], [-47.5, -27], [-43.2, -22.9], [-40, -20], [-38.5, -12.97]] }, { k: 'r', n: 'A fuga', v: 'nau', at: .5, b: 2, p: [[-38.5, -12.97], [-37, -16], [-39, -21], [-43, -24], [-47, -27.5], [-49.5, -29.5], [-51.23, -30.03]] }],
  marks: [{ p: [-51.23, -30.03], n: 'Porto Alegre, retomada em 1836', k: 'battle', at: 'r', b: 1 }, { p: [-51.6, -29.95], n: 'Ilha do Fanfa', k: 'battle', at: 'l', b: 2 }, { p: [-38.5, -12.97], n: 'Forte do Mar, Salvador', k: 'star', at: 'r', b: 2 }]
 },
 {
  tt: [1836, 1836], y: 'setembro de 1836', t: 'Uma república no pampa', nopin: 1,
  beats: [
   { t: 'Em 10 de setembro de 1836, o general farrapo Antônio de Souza Netto venceu as tropas do Império no Seival, perto de Bagé. No dia seguinte, num campo, proclamou a República Rio-Grandense, independente do Brasil.', cam: [-53.5, -31, 34], at: [-53.75, -31.4], s: 'r' },
   { t: 'A capital foi primeiro a pequena vila de Piratini, depois Caçapava e Alegrete, conforme a guerra. Bento Gonçalves, mesmo preso, foi eleito presidente. A república tinha bandeira, ministros e jornal, mas quase nenhum dinheiro e nenhum país a reconheceu.', at: [-53.1, -31.45], s: 'r', img: { i: 0 } },
   { np: 1, t: 'As cores da bandeira, verde, vermelho e amarelo, são as mesmas da bandeira atual do Rio Grande do Sul, que nasceu dela.', at: [-53.1, -31.45], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/farroupilha/bandeira.jpg', fr: 'figurinha', tl: 'A bandeira farroupilha', c: 'A bandeira da República Rio-Grandense, com as faixas verde, vermelha e amarela. Uma versão dela, com o brasão, é hoje a bandeira do Rio Grande do Sul.', a: 'reconstrução de Nathan.rpk · CC0, via Wikimedia Commons' }],
  cam: [-53.5, -31, 34],
  marks: [{ p: [-53.75, -31.4], n: 'Seival, 10/9/1836', k: 'battle', at: 'l' }, { p: [-53.1, -31.45], n: 'Piratini, a capital', k: 'cap', at: 'r', b: 1 }, { p: [-53.49, -30.51], n: 'Caçapava', k: 'town', at: 'r', b: 1 }, { p: [-55.79, -29.78], n: 'Alegrete', k: 'town', at: 'r', b: 1 }]
 },
 {
  tt: [1839, 1839], y: '1839', t: 'Barcos sobre rodas', nopin: 1,
  beats: [
   { t: 'Para chegar ao mar, os farrapos precisavam de um porto. Um italiano exilado, Giuseppe Garibaldi, construiu lanchões na Lagoa dos Patos. Em 1839, como a saída da lagoa estava nas mãos do Império, ele pôs dois barcos sobre carretas puxadas por dezenas de bois e os levou por terra, por cerca de 100 quilômetros, até o mar em Tramandaí.', cam: [-50.5, -30, 40], at: [-50.52, -30.14], s: 'l' },
   { t: 'Um dos barcos naufragou numa tempestade. Com o outro, os farrapos atacaram Laguna, em Santa Catarina, em julho de 1839, e proclamaram ali a República Juliana. Ela durou só quatro meses.', cam: [-49.8, -29.2, 30], at: [-48.78, -28.48], s: 'r' },
   { np: 1, t: 'Em Laguna, Garibaldi conheceu Ana Maria de Jesus Ribeiro, que entrou para a história como Anita Garibaldi. Ela lutou ao lado dele no Brasil, no Uruguai e depois na Itália, onde morreu em 1849, durante uma fuga.', at: [-48.78, -28.48], s: 'r', img: { i: 0 } }
  ],
  img: [{ f: 'img/farroupilha/anita.jpg', fr: 'quadro', tl: 'Anita Garibaldi', c: 'Anita Garibaldi pintada por Gaetano Gallino em Montevidéu, em 1845. É o único retrato dela feito ao vivo.', a: 'Gaetano Gallino, 1845 · domínio público, via Wikimedia Commons' }],
  cam: [-50.5, -30, 40],
  hl: [{ id: 'SC', k: 'r', b: 1 }],
  lines: [{ k: 'r', n: 'Barcos levados por terra', v: 'tropa', at: .5, p: [[-50.52, -30.14], [-50.35, -30.05], [-50.13, -29.98]] }, { k: 'r', n: 'Ataque a Laguna', v: 'nau', at: .5, b: 1, p: [[-50.13, -29.98], [-49.6, -29.4], [-49.1, -28.9], [-48.78, -28.48]] }],
  marks: [{ p: [-50.52, -30.14], n: 'Capivari, na Lagoa dos Patos', k: 'town', at: 'l' }, { p: [-50.13, -29.98], n: 'Tramandaí', k: 'town', at: 'r' }, { p: [-48.78, -28.48], n: 'Laguna, julho de 1839', k: 'battle', at: 'r', b: 1 }]
 },
 {
  tt: [1836, 1844], y: '1836–1844', t: 'Os lanceiros negros', nopin: 1,
  beats: [
   { t: 'Os farrapos defendiam a república e a liberdade, mas muitos eram donos de escravos. Mesmo assim, precisavam de soldados. Prometeram liberdade aos homens escravizados que lutassem por eles. Assim nasceram os lanceiros negros, cavaleiros armados de lanças, temidos nas batalhas.', cam: [-53.5, -31.2, 30], at: [-53.5, -31.2], s: 'r' },
   { t: 'Na madrugada de 14 de novembro de 1844, no cerro de Porongos, as tropas do Império atacaram de surpresa o acampamento do general farrapo David Canabarro. Os lanceiros negros, que estavam separados e com pouca munição, foram massacrados; morreram dezenas, talvez mais de cem.', cam: [-53.4, -31.6, 60], at: [-53.38, -31.58], s: 'r' },
   { np: 1, t: 'Até hoje se discute se foi traição. Uma carta, atribuída ao comandante imperial, sugere um acordo com Canabarro para enfraquecer os lanceiros antes da paz. Muitos historiadores a consideram verdadeira; outros duvidam. O certo é que esses homens lutaram por uma liberdade que muitos não tiveram.', at: [-53.38, -31.58], s: 'r' }
  ],
  cam: [-53.5, -31.2, 30],
  zones: [{ c: [-53.38, -31.58], r: .12, k: 's', n: 'Massacre de Porongos', b: 1 }],
  marks: [{ p: [-53.38, -31.58], n: 'Porongos, 14/11/1844', k: 'battle', at: 'r', b: 1 }]
 },
 {
  tt: [1842, 1845], y: '1842–1845', t: 'A paz de Ponche Verde', nopin: 1,
  beats: [
   { t: 'Em 1840, Pedro II assumiu o trono, com 14 anos, e o Império ficou mais forte. Em 1842, mandou ao sul o general Luís Alves de Lima e Silva, o barão de Caxias. Ele combinou pressão militar com negociação. Os farrapos, cansados e sem dinheiro, aceitaram conversar.', cam: [-54, -30.5, 30], at: [-51.23, -30.03], s: 'r', img: { i: 0 } },
   { t: 'Em 1.º de março de 1845, em Ponche Verde, perto de Dom Pedrito, a guerra acabou com um acordo: perdão para os rebeldes, os oficiais farrapos entrariam para o exército do Império, as dívidas da república seriam pagas, e o charque estrangeiro passaria a pagar um imposto maior.', cam: [-54.6, -30.9, 40], at: [-54.67, -30.98], s: 'r', img: { i: 1 } },
   { np: 1, t: 'O acordo dizia que os escravizados que lutaram seriam livres. Mas, segundo vários historiadores, muitos lanceiros foram entregues ao Império e levados para o Rio de Janeiro, e não se sabe quantos realmente ganharam a liberdade.', cam: [-48, -27, 5], at: [-43.2, -22.9], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/farroupilha/caxias.jpg', fr: 'quadro', tl: 'Caxias', c: 'Luís Alves de Lima e Silva, depois duque de Caxias, num detalhe de uma pintura de Victor Meirelles de 1875, já idoso.', a: 'Victor Meirelles, 1875 · domínio público, via Wikimedia Commons' }, { f: 'img/farroupilha/paz.jpg', fr: 'doc', tl: 'O anúncio da paz', c: 'A proclamação de Caxias aos rio-grandenses anunciando o fim da guerra, em 1.º de março de 1845.', a: 'Luís Alves de Lima e Silva, 1845 · Arquivo Nacional, domínio público, via Wikimedia Commons' }],
  cam: [-54, -30.5, 30],
  lines: [{ k: 'o', n: 'Lanceiros levados ao Rio', v: 'nau', at: .5, b: 2, p: [[-52.1, -32.03], [-50, -31], [-47.5, -27], [-45, -24.2], [-43.2, -22.9]] }],
  marks: [{ p: [-51.23, -30.03], n: 'Porto Alegre', k: 'cap', at: 'r', out: 1 }, { p: [-54.67, -30.98], n: 'Ponche Verde, 1/3/1845', k: 'star', at: 'r', b: 1 }, { p: [-43.2, -22.9], n: 'Rio de Janeiro', k: 'cap', at: 'r', b: 2 }]
 },
 {
  kind: 'epi', y: 'hoje', t: 'A guerra que virou símbolo', nopin: 1,
  beats: [
   { t: 'O Rio Grande do Sul continuou no Brasil. Mas a guerra virou o grande símbolo da identidade gaúcha: o 20 de setembro é feriado no estado, a bandeira estadual vem da bandeira farroupilha, e o hino canta a revolução.', cam: [-53, -30.5, 26], at: [-51.23, -30.03], s: 'r' },
   { t: 'Desde os anos 2000, movimentos negros pedem que os lanceiros negros também sejam lembrados. Em Porto Alegre, uma travessa ganhou o nome deles, e o massacre de Porongos ganhou novos estudos e homenagens.', at: [-51.23, -30.03], s: 'r' },
   { ask: 1 },
   { np: 1, t: 'A briga começou pelos impostos sobre o charque e pelo direito de a província escolher seus governantes, num momento em que o Império estava fraco. Durou dez anos porque os farrapos dominavam o campo, mas o Império tinha os portos e o dinheiro.', cam: [-53, -30.5, 26], at: [-53.1, -31.45], s: 'r' },
   { t: 'No fim, os estancieiros saíram perdoados e com o charque protegido. Quem pagou o preço mais alto foram os soldados pobres e, sobretudo, os lanceiros negros, mortos em Porongos ou sem a liberdade prometida.', at: [-53.38, -31.58], s: 'r' }
  ],
  quiz: [
   { q: 'Qual foi uma das principais queixas que levaram à Revolução Farroupilha?', o: ['Os impostos que deixavam o charque gaúcho mais caro que o do Uruguai e da Argentina', 'A proibição de criar gado', 'A falta de chuva no pampa'], a: 0, e: 'Os estancieiros também queriam escolher o presidente da própria província.' },
   { q: 'Por que Garibaldi levou barcos por terra em 1839?', o: ['Para vendê-los no Uruguai', 'Porque a saída da Lagoa dos Patos estava nas mãos do Império, e os farrapos precisavam chegar ao mar', 'Porque os barcos eram pequenos demais para a lagoa'], a: 1, e: 'Por terra até Tramandaí, os lanchões puderam atacar Laguna, em Santa Catarina.' },
   { q: 'Por que se diz que os lanceiros negros pagaram o preço mais alto?', o: ['Porque tiveram de pagar os impostos da guerra', 'Porque perderam suas estâncias', 'Porque foram massacrados em Porongos e muitos não receberam a liberdade prometida'], a: 2, e: 'A paz de Ponche Verde perdoou os estancieiros, mas o destino dos lanceiros é até hoje motivo de debate.' }
  ],
  cam: [-53, -30.5, 26],
  hl: [{ id: 'RS', k: 'r' }],
  marks: [{ p: [-51.23, -30.03], n: 'Porto Alegre', k: 'cap', at: 'r' }, { p: [-53.38, -31.58], n: 'Porongos', k: 'battle', at: 'r', b: 3 }, { p: [-53.1, -31.45], n: 'Piratini', k: 'town', at: 'l', b: 3 }]
 }
 ]
},
/* Brasília: o número de mortos no episódio da GEB (carnaval de 1959) é incerto (a versão oficial fala em um morto; trabalhadores e pesquisadores citam muitos mais). O Quadrilátero Cruls no mapa é aproximado. */
{
 id: 'brasilia', cover: 'img/capas/brasilia.jpg', thumb: 'img/capas/brasilia-p.jpg', group: 'Brasil', y0: 1956,
 som: ['epico', 'misterio', 'viagem', 'viagem', 'epico', 'triste', 'epico', 'calmo'],
 title: 'Brasília: uma capital no meio do mapa',
 period: '1956–1960',
 place: 'Planalto Central',
 lead: 'Como e por que o Brasil levou a capital do litoral para o cerrado, numa cidade erguida em poucos anos.',
 ask: 'Por que o Brasil construiu uma capital nova no meio do cerrado em menos de quatro anos, e quem a ergueu?',
 pin: { p: [-47.86, -15.8], n: 'Brasília' },
 legend: { r: 'A nova capital', s: 'Violência', o: 'Caminhos até o Planalto' },
 sources: 'Constituição de 1891, art. 3.º; Relatório da Comissão Exploradora do Planalto Central (Comissão Cruls, 1894); Juscelino Kubitschek, _Por que construí Brasília_ (1975); Lúcio Costa, _Relatório do Plano Piloto de Brasília_ (1957); Gustavo Lins Ribeiro, _O capital da esperança_ (2008); Arquivo Público do Distrito Federal; IBGE, Censo 2022; UNESCO (1987).',
 steps: [
 {
  kind: 'intro', y: '21 de abril de 1960', t: 'Uma cidade em três anos e meio', nopin: 1,
  beats: [
   { t: 'Em 21 de abril de 1960, o presidente Juscelino Kubitschek inaugurou Brasília, a nova capital do Brasil. Três anos e meio antes, ali só havia cerrado: árvores baixas e retorcidas, capim e quase nenhuma estrada.', cam: [-47.86, -15.8, 120], at: [-47.86, -15.8], s: 'r', img: { i: 0 } },
   { t: 'A capital saiu do Rio de Janeiro, à beira do mar, e foi para o meio do mapa, a mais de 900 quilômetros dali. Foi uma das maiores obras já feitas no país.', cam: [-46, -19, 6], at: [-43.2, -22.9], s: 'r', img: { off: 1 } },
   { ask: 1 }
  ],
  img: [{ f: 'img/brasilia/chaves.jpg', fr: 'foto', tl: 'As chaves da cidade', c: 'Juscelino Kubitschek recebe as chaves de Brasília diante do Palácio da Alvorada, no início das festas de inauguração, em abril de 1960.', a: 'Agência Nacional, 1960 · Arquivo Nacional, domínio público, via Wikimedia Commons' }],
  cam: [-47.86, -15.8, 120],
  hl: [{ id: 'DF', k: 'r', b: 1 }],
  lines: [{ k: 'o', n: 'A capital muda de lugar', v: 'aviao', at: .5, b: 1, p: [[-43.2, -22.9], [-45.6, -19.3], [-47.86, -15.8]] }],
  marks: [{ p: [-47.86, -15.8], n: 'Brasília', k: 'cap', at: 'r' }, { p: [-43.2, -22.9], n: 'Rio de Janeiro', k: 'city', at: 'r', b: 1 }]
 },
 {
  tt: [1813, 1922], y: '1813–1922', t: 'Uma ideia antiga', nopin: 1,
  beats: [
   { t: 'A ideia de uma capital no interior é antiga. Em 1813, o jornalista Hipólito José da Costa defendeu que a sede do governo saísse do litoral, longe de ataques pelo mar e mais perto do centro do país. Em 1823, José Bonifácio chegou a sugerir o nome Brasília.', cam: [-46, -19, 6], at: [-43.2, -22.9], s: 'r' },
   { t: 'A primeira Constituição da República, de 1891, reservou no Planalto Central uma área para a futura capital. Em 1892, o astrônomo Luís Cruls chefiou uma expedição que foi de trem até Uberaba e depois a cavalo pelo sertão, e demarcou um retângulo de cerca de 14 mil quilômetros quadrados.', cam: [-47.5, -17.5, 14], at: [-47.93, -19.75], s: 'l' },
   { np: 1, t: 'Em 1922, no centenário da Independência, uma pedra fundamental foi posta perto de Planaltina. Depois disso, a ideia ficou parada por mais de 30 anos.', cam: [-47.8, -15.7, 60], at: [-47.66, -15.61], s: 'r' }
  ],
  cam: [-46, -19, 6],
  lines: [{ k: 'o', n: 'Comissão Cruls: de trem', v: 'trem', at: .5, b: 1, p: [[-43.2, -22.9], [-44.5, -22.5], [-46.6, -21.8], [-47.93, -19.75]] }, { k: 'o', n: 'a cavalo pelo sertão', v: 'pe', at: .5, b: 1, p: [[-47.93, -19.75], [-48.3, -18.4], [-48.0, -17.0], [-47.7, -15.9]] }, { k: 'd', n: 'Quadrilátero Cruls (aprox.)', arrow: false, b: 1, p: [[-48.4, -15.3], [-46.9, -15.3], [-46.9, -16.1], [-48.4, -16.1], [-48.4, -15.3]] }],
  marks: [{ p: [-43.2, -22.9], n: 'Rio de Janeiro, a capital', k: 'cap', at: 'r' }, { p: [-47.93, -19.75], n: 'Uberaba', k: 'town', at: 'l', b: 1 }, { p: [-47.66, -15.61], n: 'Pedra fundamental, 1922', k: 'star', at: 'r', b: 2 }]
 },
 {
  tt: [1955, 1957], y: '1955–1957', t: 'Cinquenta anos em cinco', nopin: 1,
  beats: [
   { t: 'Em 1955, em campanha para presidente, Juscelino Kubitschek fez um comício em Jataí, Goiás. Um morador perguntou se ele cumpriria a Constituição e mudaria a capital. JK prometeu que sim. Eleito, fez da nova capital a meta principal do seu plano de governo: “50 anos de progresso em 5”.', cam: [-49, -17, 14], at: [-51.71, -17.88], s: 'r' },
   { t: 'Para JK, a capital no centro levaria estradas, cidades e empregos para o interior, onde quase ninguém morava, e uniria o país. Em 1956, o governo criou uma empresa pública, a Novacap, para construir a cidade.', cam: [-50, -13, 3.2], at: [-47.86, -15.8], s: 'r' },
   { np: 1, t: 'Em 1957, o urbanista Lúcio Costa venceu o concurso para o desenho da cidade: dois eixos que se cruzam, como um sinal da cruz, que muitos comparam a um avião. O arquiteto Oscar Niemeyer desenhou os palácios e os prédios públicos.', cam: [-47.88, -15.79, 160], at: [-47.88, -15.794], s: 'r' }
  ],
  cam: [-49, -17, 14],
  lines: [{ k: 'r', n: 'Eixo Monumental', arrow: false, b: 2, p: [[-47.94, -15.78], [-47.86, -15.8]] }, { k: 'r', n: 'Eixo Rodoviário', arrow: false, b: 2, p: [[-47.9, -15.72], [-47.885, -15.76], [-47.882, -15.794], [-47.895, -15.83], [-47.92, -15.86]] }],
  marks: [{ p: [-51.71, -17.88], n: 'Jataí, 1955', k: 'town', at: 'r', out: 1 }, { p: [-47.86, -15.8], n: 'Praça dos Três Poderes', k: 'cap', at: 'r', b: 1 }]
 },
 {
  tt: [1957, 1960], y: '1957–1960', t: 'Os candangos', nopin: 1,
  beats: [
   { t: 'Para erguer a cidade, chegaram dezenas de milhares de trabalhadores, muitos do Nordeste, de Minas Gerais e de Goiás. Vinham em caminhões “pau de arara”, sentados em tábuas na carroceria, por dias de viagem. Ficaram conhecidos como candangos.', cam: [-44, -13, 4.6], at: [-40.5, -9.4], s: 'r' },
   { t: 'Trabalhavam em turnos, de dia e de noite, sob refletores, para cumprir o prazo. Moravam em acampamentos de madeira das construtoras ou na Cidade Livre, um povoado de comércio que deveria ser desmontado depois da obra. Acidentes eram comuns.', cam: [-47.9, -15.8, 90], at: [-47.97, -15.87], s: 'r', img: { i: 0 } },
   { np: 1, t: 'Muitos trouxeram as famílias e não quiseram ir embora. Para tirá-los do Plano Piloto, o governo criou em 1958 Taguatinga, a primeira cidade-satélite, a cerca de 20 quilômetros do centro.', at: [-48.06, -15.83], s: 'r', img: { i: 1 } }
  ],
  img: [{ f: 'img/brasilia/acampamento.jpg', fr: 'foto', tl: 'Os acampamentos', c: 'Casas de madeira dos acampamentos de obra em Brasília, em 1959.', a: 'autor desconhecido, 1959 · Arquivo Nacional, domínio público, via Wikimedia Commons' }, { f: 'img/brasilia/acidentes.jpg', fr: 'foto', tl: 'Posto de acidentes', c: 'O posto de atendimento a acidentes de trabalho nas obras de Brasília, em 1959.', a: 'autor desconhecido, 1959 · Arquivo Nacional, domínio público, via Wikimedia Commons' }],
  cam: [-44, -13, 4.6],
  lines: [{ k: 'o', n: 'Do Nordeste', v: 'caminhao', at: .5, p: [[-38.5, -3.7], [-39.3, -7.2], [-40.5, -9.4], [-43.5, -12.2], [-46, -14.2], [-47.86, -15.8]] }, { k: 'o', n: 'De Minas', v: 'caminhao', at: .5, p: [[-43.94, -19.92], [-44.5, -18], [-46.5, -16.8], [-47.86, -15.8]] }],
  marks: [{ p: [-40.5, -9.4], n: 'Juazeiro (BA)', k: 'town', at: 'r', out: 1 }, { p: [-47.97, -15.87], n: 'Cidade Livre', k: 'town', at: 'l', b: 1 }, { p: [-48.06, -15.83], n: 'Taguatinga, 1958', k: 'town', at: 'l', b: 2 }, { p: [-47.86, -15.8], n: 'Plano Piloto', k: 'cap', at: 'r', b: 1 }]
 },
 {
  tt: [1958, 1960], y: '1958–1960', t: 'Concreto no cerrado', nopin: 1,
  beats: [
   { t: 'No começo, quase tudo chegava de avião, porque não havia estradas boas. Depois, o governo abriu rodovias, como a Belém–Brasília, de cerca de 2 mil quilômetros pela floresta e pelo cerrado, aberta em 1959. Caminhões traziam cimento, ferro e vidro.', cam: [-48, -9, 3.4], at: [-48.5, -1.45], s: 'r' },
   { t: 'Em 1958 ficou pronto o Palácio da Alvorada, a casa do presidente. Ao lado da Praça dos Três Poderes subiram o Congresso Nacional, com suas duas torres, o Palácio do Planalto e o Supremo Tribunal Federal. Ao longo do Eixo Monumental, ficaram os prédios dos ministérios.', cam: [-47.86, -15.8, 160], at: [-47.864, -15.8], s: 'r', img: { i: 0 } },
   { np: 1, t: 'Um lago artificial, o Paranoá, foi formado com uma barragem para deixar o clima menos seco. A obra custou tanto que ajudou a aumentar a inflação e a dívida do país nos anos seguintes.', cam: [-47.85, -15.8, 70], at: [-47.83, -15.78], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/brasilia/congresso.jpg', fr: 'foto', tl: 'O Congresso em obras', c: 'As duas torres do Congresso Nacional em construção, em 1959, visitadas por engenheiros.', a: 'autor desconhecido, 1959 · Arquivo Nacional, domínio público, via Wikimedia Commons' }],
  cam: [-48, -9, 3.4],
  lines: [{ k: 'o', n: 'Rodovia Belém–Brasília', v: 'caminhao', at: .5, out: 1, p: [[-48.5, -1.45], [-47.5, -4.3], [-47.4, -7.2], [-48.3, -10.2], [-49.1, -13.0], [-48.6, -15.0], [-47.86, -15.8]] }],
  marks: [{ p: [-48.5, -1.45], n: 'Belém', k: 'city', at: 'r', out: 1 }, { p: [-47.86, -15.8], n: 'Congresso e Três Poderes', k: 'cap', at: 'r', b: 1 }, { p: [-47.83, -15.78], n: 'Lago Paranoá', k: 'star', at: 'r', b: 2 }]
 },
 {
  tt: [1959, 1959], y: 'carnaval de 1959', t: 'O que não foi comemorado', nopin: 1,
  beats: [
   { t: 'A pressa tinha um preço para os trabalhadores. A comida dos refeitórios era muitas vezes ruim, as jornadas eram longas, e reclamar podia custar o emprego. A Guarda Especial de Brasília, a GEB, policiava os acampamentos com dureza.', cam: [-47.9, -15.8, 90], at: [-47.9, -15.78], s: 'r' },
   { t: 'No carnaval de 1959, num acampamento da construtora Pacheco Fernandes, operários protestaram contra a comida. A GEB chegou atirando. A versão oficial falou em um morto; operários que estavam lá contaram que foram muitos mais e que corpos foram escondidos. Até hoje não se sabe o número.', at: [-47.9, -15.78], s: 'r' },
   { np: 1, t: 'O caso quase não saiu nos jornais da época. Só décadas depois, pesquisadores e jornalistas, entrevistando antigos candangos, voltaram a investigá-lo.', at: [-47.9, -15.78], s: 'r' }
  ],
  cam: [-47.9, -15.8, 90],
  zones: [{ c: [-47.9, -15.78], r: .012, k: 's', n: 'Acampamento da Pacheco Fernandes (local aproximado)', b: 1 }],
  marks: [{ p: [-47.86, -15.8], n: 'Obras dos palácios', k: 'cap', at: 'b' }]
 },
 {
  tt: [1960, 1960], y: '21 de abril de 1960', t: 'A inauguração', nopin: 1,
  beats: [
   { t: 'A data escolhida foi 21 de abril, dia de Tiradentes. Na véspera e no dia, houve missa, desfiles e festa. Muitos prédios ainda não estavam prontos, e boa parte dos funcionários públicos continuou no Rio de Janeiro por anos.', cam: [-47.86, -15.8, 160], at: [-47.86, -15.8], s: 'r', img: { i: 0 } },
   { t: 'O antigo Distrito Federal, no Rio, virou o estado da Guanabara. Só nos anos 1970, durante a ditadura militar, a maioria dos ministérios e das embaixadas se mudou de vez para Brasília.', cam: [-46, -19, 6], at: [-43.2, -22.9], s: 'r' },
   { np: 1, t: 'JK deixou a presidência em 1961. Depois do golpe de 1964, teve os direitos políticos cassados pelos militares. Morreu num acidente de carro em 1976 e está sepultado em Brasília, num memorial com seu nome.', cam: [-47.86, -15.8, 120], at: [-47.91, -15.784], s: 'r' }
  ],
  img: [{ f: 'img/brasilia/esplanada.jpg', fr: 'foto', tl: 'A Esplanada em 1959', c: 'Visitantes passam pelas obras do Congresso Nacional e da Esplanada dos Ministérios, em 1959.', a: 'autor desconhecido, 1959 · Arquivo Nacional, domínio público, via Wikimedia Commons' }],
  cam: [-47.86, -15.8, 160],
  marks: [{ p: [-47.86, -15.8], n: 'Praça dos Três Poderes', k: 'cap', at: 'r' }, { p: [-43.2, -22.9], n: 'Guanabara (Rio)', k: 'city', at: 'r', b: 1, out: 2 }, { p: [-47.91, -15.784], n: 'Memorial JK', k: 'star', at: 'l', b: 2 }]
 },
 {
  kind: 'epi', y: 'hoje', t: 'A capital de 2,8 milhões', nopin: 1,
  beats: [
   { t: 'Brasília virou patrimônio da humanidade pela UNESCO em 1987. O Distrito Federal tem hoje cerca de 2,8 milhões de moradores, mas a maioria não vive no Plano Piloto desenhado por Lúcio Costa, e sim nas cidades em volta, que cresceram a partir dos acampamentos dos candangos.', cam: [-47.95, -15.8, 40], at: [-48.06, -15.83], s: 'r', img: { i: 0 } },
   { t: 'Em 8 de janeiro de 2023, apoiadores do ex-presidente Jair Bolsonaro, que não aceitavam o resultado da eleição, invadiram e depredaram o Congresso, o Palácio do Planalto e o Supremo Tribunal Federal. Os prédios foram restaurados.', cam: [-47.86, -15.8, 160], at: [-47.86, -15.8], s: 'r', img: { i: 1 } },
   { ask: 1 },
   { np: 1, t: 'O Brasil construiu Brasília para levar o desenvolvimento ao interior e unir o país, uma ideia antiga que a Constituição já mandava cumprir. JK a fez em menos de quatro anos para terminar a obra no seu mandato, antes que outro presidente pudesse desistir dela.', cam: [-50, -15, 3.2], at: [-47.86, -15.8], s: 'r', img: { off: 1 } },
   { t: 'E quem a ergueu foram os candangos, trabalhadores migrantes que enfrentaram jornadas duras, acidentes e violência, e que acabaram morando nas cidades em volta da capital que construíram.', cam: [-47.95, -15.8, 40], at: [-48.06, -15.83], s: 'r' }
  ],
  img: [{ f: 'img/brasilia/eixo.jpg', fr: 'foto', tl: 'Brasília hoje', c: 'O Eixo Monumental de Brasília visto da Torre de TV, em 2025. Ao fundo, a Esplanada dos Ministérios e o Congresso Nacional.', a: 'Da Vinte, 2025 · CC BY-SA 4.0, via Wikimedia Commons' }, { f: 'img/brasilia/candangos.jpg', fr: 'foto', tl: 'Os Candangos', c: 'A escultura “Os Guerreiros”, de Bruno Giorgi, conhecida como “Os Candangos”, na Praça dos Três Poderes, em homenagem aos construtores da cidade.', a: 'Guilherme Rocha, 2017 · CC BY-SA 4.0, via Wikimedia Commons' }],
  quiz: [
   { q: 'Por que se queria uma capital no interior do Brasil?', o: ['Para levar estradas, cidades e empregos para o interior e unir o país', 'Porque o Rio de Janeiro tinha ficado sem água', 'Porque o mar ia subir'], a: 0, e: 'A ideia era antiga: já estava na Constituição de 1891, e JK a transformou na sua meta principal.' },
   { q: 'Por que JK construiu Brasília com tanta pressa?', o: ['Porque havia uma guerra', 'Para inaugurá-la no seu mandato, antes que outro presidente pudesse desistir da obra', 'Porque o cerrado ia pegar fogo'], a: 1, e: 'A cidade foi inaugurada em 21 de abril de 1960, menos de quatro anos depois do início das obras.' },
   { q: 'Por que a maioria dos moradores do Distrito Federal vive fora do Plano Piloto?', o: ['Porque o Plano Piloto é uma floresta', 'Porque é proibido morar lá', 'Porque os candangos e outros migrantes foram mandados para cidades-satélites, que cresceram muito mais do que o centro'], a: 2, e: 'Taguatinga, criada em 1958, foi a primeira de muitas cidades em volta da capital.' }
  ],
  cam: [-47.95, -15.8, 40],
  hl: [{ id: 'DF', k: 'r' }],
  marks: [{ p: [-47.86, -15.8], n: 'Plano Piloto', k: 'cap', at: 'r' }, { p: [-48.06, -15.83], n: 'Taguatinga', k: 'town', at: 'l' }]
 }
 ]
},
/* A BR-364: populações do IBGE (censos de 1970, 1980, 1991 e 2022). A queda da população Paiter Suruí depois do contato é uma estimativa. O traçado da estrada no mapa é simplificado. */
{
 id: 'br364', cover: 'img/capas/br364.jpg', thumb: 'img/capas/br364-p.jpg', group: 'Rondônia', y0: 1968, lay: ['rios'],
 som: ['viagem', 'misterio', 'viagem', 'epico', 'triste', 'triste', 'calmo'],
 title: 'A BR-364 e a corrida para Rondônia',
 period: '1960–1990',
 place: 'BR-364',
 lead: 'A estrada que liga Cuiabá a Porto Velho trouxe centenas de milhares de migrantes do Sul e do Sudeste em busca de terra. Cidades surgiram em poucos anos, e a floresta recuou.',
 ask: 'Como uma estrada transformou Rondônia em poucos anos, e quem ganhou e quem perdeu com isso?',
 pin: { p: [-61.95, -10.88], n: 'Ji-Paraná' },
 legend: { r: 'A BR-364', s: 'Conflitos e doenças', o: 'Caminhos dos migrantes' },
 sources: 'IBGE, Censos Demográficos de 1970, 1980, 1991 e 2022; Banco Mundial, avaliação do Polonoroeste (1992); Marianne Schmink e Charles Wood, _Contested Frontiers in Amazonia_ (1992); Betty Mindlin, _Nós Paiter: os Suruí de Rondônia_ (1985); INPE, PRODES; NASA Earth Observatory, “Fires and Deforestation on the Amazon Frontier, Rondonia” (2007); Comissão Pastoral da Terra, relatórios sobre Corumbiara (1995).',
 steps: [
 {
  kind: 'intro', y: '1984', t: 'Asfalto na floresta', nopin: 1,
  beats: [
   { t: 'Em 1984, terminou o asfaltamento da BR-364, de Cuiabá, em Mato Grosso, até Porto Velho, a capital de Rondônia: mais de 1.400 quilômetros. Pela estrada desciam ônibus e caminhões cheios de famílias, com móveis, galinhas e ferramentas.', cam: [-60, -12.2, 9], at: [-61.44, -11.43], s: 'r', img: { i: 0 } },
   { t: 'Em 1970, Rondônia tinha cerca de 111 mil moradores. Em 1991, mais de 1,1 milhão: dez vezes mais em vinte anos. Era uma das maiores migrações da história do Brasil, em busca de terra.', at: [-61.95, -10.88], s: 'r', img: { off: 1 } },
   { ask: 1 }
  ],
  img: [{ f: 'img/br364/estrada.jpg', fr: 'foto', tl: 'A BR-364', c: 'Um trecho da BR-364 em Rondônia, com o asfalto gasto e buracos, em 2012.', a: 'Agência CNT de Notícias, 2012 · CC BY 2.0, via Wikimedia Commons' }],
  cam: [-60, -12.2, 9],
  hl: [{ id: 'RO', k: 'r', b: 1 }],
  lines: [{ k: 'r', n: 'BR-364', v: 'caminhao', at: .5, p: [[-56.1, -15.6], [-57.5, -14.6], [-59.0, -13.5], [-60.15, -12.74], [-61.19, -11.67], [-61.44, -11.43], [-61.95, -10.88], [-63.03, -9.91], [-63.9, -8.76]] }],
  marks: [{ p: [-56.1, -15.6], n: 'Cuiabá', k: 'cap', at: 'r' }, { p: [-63.9, -8.76], n: 'Porto Velho', k: 'cap', at: 'r' }]
 },
 {
  tt: [1907, 1960], y: '1907–1960', t: 'Uma picada no sertão', nopin: 1,
  beats: [
   { t: 'O caminho da estrada já tinha sido aberto, em parte, pela linha do telégrafo de Cândido Rondon, no começo do século 20. Ao longo dela ficaram pequenas estações, como a de Vilhena, aberta em 1911.', cam: [-60.5, -12, 14], at: [-60.15, -12.74], s: 'r', img: { i: 0 } },
   { t: 'Por décadas, a região quase não teve gente além dos povos indígenas, de seringueiros e de garimpeiros. Para ir de Porto Velho ao resto do Brasil, o jeito era descer os rios ou usar avião.', at: [-63.9, -8.76], s: 'r' },
   { np: 1, t: 'Em 1960, o governo de Juscelino Kubitschek abriu uma estrada de terra ligando Cuiabá a Porto Velho, a BR-29. Em 1968, ela passou a se chamar BR-364. Na chuva, virava lama; na seca, poeira. Uma viagem podia levar semanas.', cam: [-60, -12.2, 9], at: [-61.44, -11.43], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/rondon/estacao.jpg', fr: 'foto', tl: 'Estação de Vilhena, 1911', c: 'A estação telegráfica de Vilhena no ano em que foi aberta, numa casa de telhas e varanda de madeira.', a: 'autor desconhecido, 1911 · domínio público, via Wikimedia Commons' }],
  cam: [-60.5, -12, 14],
  lines: [{ k: 'r', n: 'Estrada de terra, 1960', v: 'caminhao', at: .5, b: 2, p: [[-56.1, -15.6], [-57.5, -14.6], [-59.0, -13.5], [-60.15, -12.74], [-61.19, -11.67], [-61.44, -11.43], [-61.95, -10.88], [-63.03, -9.91], [-63.9, -8.76]] }],
  marks: [{ p: [-60.15, -12.74], n: 'Vilhena', k: 'town', at: 'r' }, { p: [-63.9, -8.76], n: 'Porto Velho', k: 'cap', at: 'r', b: 1 }, { p: [-56.1, -15.6], n: 'Cuiabá', k: 'cap', at: 'r', b: 2 }]
 },
 {
  tt: [1970, 1980], y: 'anos 1970', t: 'Terra para quem vier', nopin: 1,
  beats: [
   { t: 'Nos anos 1970, o governo militar quis ocupar a Amazônia. O órgão de reforma agrária, o Incra, criou projetos de colonização ao longo da BR-364, como Ouro Preto do Oeste, em 1970, e Ariquemes. Cada família podia receber um lote de cerca de 100 hectares.', cam: [-62, -10.6, 18], at: [-62.25, -10.72], s: 'r' },
   { t: 'No Paraná, as máquinas da soja e a grande geada de 1975, que matou os cafezais, deixaram milhares de pequenos agricultores sem trabalho. Muitos venderam o pouco que tinham e partiram. Vieram também famílias de Minas Gerais, do Espírito Santo e de Mato Grosso do Sul.', cam: [-53, -17, 4.2], at: [-53.46, -24.95], s: 'r' },
   { np: 1, t: 'Chegavam muito mais pessoas do que o Incra conseguia assentar. Muitas esperavam meses em acampamentos, ou entravam na mata por conta própria para abrir uma roça.', cam: [-62, -10.6, 18], at: [-63.03, -9.91], s: 'r' }
  ],
  cam: [-62, -10.6, 18],
  lines: [{ k: 'o', n: 'Do Paraná', v: 'caminhao', at: .5, b: 1, p: [[-53.46, -24.95], [-54.6, -22.2], [-55.5, -19], [-56.1, -15.6], [-59.0, -13.5], [-61.95, -10.88]] }, { k: 'o', n: 'Do Espírito Santo e de Minas', v: 'caminhao', at: .5, b: 1, p: [[-40.3, -20.3], [-44, -19.9], [-49.25, -16.68], [-56.1, -15.6]] }],
  marks: [{ p: [-62.25, -10.72], n: 'Ouro Preto do Oeste, 1970', k: 'town', at: 'r' }, { p: [-63.03, -9.91], n: 'Ariquemes', k: 'town', at: 'r' }, { p: [-53.46, -24.95], n: 'Oeste do Paraná', k: 'town', at: 'r', b: 1, out: 2 }]
 },
 {
  tt: [1977, 1991], y: '1977–1991', t: 'Cidades em poucos anos', nopin: 1,
  beats: [
   { t: 'Povoados de beira de estrada viraram cidades quase de um dia para o outro. Vila de Rondônia virou Ji-Paraná; surgiram Cacoal, Pimenta Bueno, Rolim de Moura. Serrarias, postos de gasolina, igrejas e escolas se espalharam pela BR.', cam: [-61.7, -11.2, 30], at: [-61.95, -10.88], s: 'r', img: { i: 0 } },
   { t: 'Em 1981, Rondônia, que era um território federal, virou estado. Em 1984, com dinheiro do Banco Mundial, num programa chamado Polonoroeste, o asfalto chegou a Porto Velho. A viagem que levava semanas passou a levar dias, e a migração aumentou ainda mais.', cam: [-60, -12.2, 9], at: [-63.9, -8.76], s: 'r' },
   { np: 1, t: 'De estradas menores, as “linhas”, abertas a cada poucos quilômetros a partir da BR, os colonos derrubavam a floresta para plantar café, cacau, arroz e, cada vez mais, pasto para o gado.', cam: [-61.7, -11.2, 30], at: [-61.44, -11.43], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/br364/jiparana.jpg', fr: 'foto', tl: 'Ji-Paraná', c: 'Uma avenida de Ji-Paraná, a segunda maior cidade de Rondônia, em 2007. Nos anos 1970, ela era a pequena Vila de Rondônia.', a: 'Braulio Gerhardt, 2007 · domínio público, via Wikimedia Commons' }],
  cam: [-61.7, -11.2, 30],
  marks: [{ p: [-61.95, -10.88], n: 'Ji-Paraná', k: 'city', at: 'r' }, { p: [-61.44, -11.43], n: 'Cacoal', k: 'town', at: 'r' }, { p: [-61.19, -11.67], n: 'Pimenta Bueno', k: 'town', at: 'r' }, { p: [-61.78, -11.72], n: 'Rolim de Moura', k: 'town', at: 'l' }]
 },
 {
  tt: [1975, 1995], y: '1975–1995', t: 'Lama, malária e conflito', nopin: 1,
  beats: [
   { t: 'Para muitos colonos, a vida foi muito mais dura do que a propaganda prometia. Os lotes ficavam longe da estrada, no meio da mata. Na chuva, não havia como levar a colheita para vender. Muitos solos eram fracos e se esgotavam em poucos anos.', cam: [-62, -10.8, 22], at: [-62.25, -10.72], s: 'r' },
   { t: 'A malária atacou milhares de famílias que nunca tinham visto a doença. Nos anos 1980, Rondônia tinha uma das maiores taxas de malária do Brasil. Muitos migrantes desistiram, venderam o lote barato e seguiram para mais longe, ou voltaram.', at: [-63.03, -9.91], s: 'r' },
   { np: 1, t: 'A disputa pela terra também virou violência entre fazendeiros, grileiros e sem-terra. Em agosto de 1995, em Corumbiara, um despejo feito pela polícia numa fazenda ocupada por sem-terra terminou com pelo menos 12 mortos, entre eles uma menina de 7 anos.', cam: [-61, -12.6, 22], at: [-60.6, -13.2], s: 'r' }
  ],
  cam: [-62, -10.8, 22],
  zones: [{ c: [-62.6, -10.3], r: .9, k: 's', n: 'Malária', b: 1, out: 2 }],
  marks: [{ p: [-62.25, -10.72], n: 'Ouro Preto do Oeste', k: 'town', at: 'r', out: 2 }, { p: [-63.03, -9.91], n: 'Ariquemes', k: 'town', at: 'r', out: 2 }, { p: [-60.6, -13.2], n: 'Corumbiara, 1995', k: 'battle', at: 'r', b: 2 }]
 },
 {
  tt: [1969, 2007], y: '1969–2007', t: 'Os donos antigos', nopin: 1,
  beats: [
   { t: 'A floresta não estava vazia. Nela viviam povos indígenas como os Paiter Suruí, os Cinta Larga, os Uru-eu-wau-wau e os Nambikwara. Os Suruí foram contatados em 1969, perto de onde surgiria Cacoal.', cam: [-61.2, -11, 30], at: [-61.0, -11.0], s: 'r' },
   { t: 'Nos anos seguintes, doenças trazidas de fora, como sarampo e gripe, contra as quais eles não tinham defesa, mataram a maior parte do povo. Segundo estimativas, de alguns milhares de Suruí restaram cerca de 250 pessoas. Colonos e madeireiros invadiam suas terras.', at: [-61.0, -11.0], s: 'r' },
   { np: 1, t: 'Hoje, os Suruí têm uma terra demarcada e cresceram de novo. Em 2007, o líder Almir Narayamoga Suruí fez uma parceria com o Google para mostrar, em mapas de satélite, as invasões e o desmatamento no território do seu povo.', at: [-61.0, -11.0], s: 'r', img: { i: 0 } }
  ],
  img: [{ f: 'img/br364/almir.jpg', fr: 'foto', tl: 'Almir Suruí', c: 'Almir Narayamoga Suruí, líder dos Paiter Suruí, ao receber uma homenagem do Ministério da Cultura em 2012.', a: 'Ministério da Cultura, 2012 · CC BY 2.0, via Wikimedia Commons' }],
  cam: [-61.2, -11, 30],
  zones: [{ c: [-61.0, -11.0], r: .35, k: 'o', n: 'Terra dos Paiter Suruí (aprox.)' }],
  marks: [{ p: [-61.44, -11.43], n: 'Cacoal', k: 'town', at: 'r' }]
 },
 {
  kind: 'epi', y: 'hoje', t: 'A espinha de peixe', nopin: 1,
  beats: [
   { t: 'Vista do espaço, a região da BR-364 tem um desenho que lembra uma espinha de peixe: a estrada no meio e as “linhas” saindo dos lados, com a floresta derrubada em volta. Rondônia virou uma das regiões mais desmatadas da Amazônia.', cam: [-62, -10.6, 14], at: [-62.5, -10.2], s: 'r', img: { i: 0 } },
   { t: 'Hoje, o estado tem cerca de 1,6 milhão de moradores e vive do gado, da soja, do café e do comércio. A BR-364 continua até o Acre e chega a Cruzeiro do Sul, perto do Peru.', cam: [-64, -10.5, 5], at: [-67.81, -9.97], s: 'r', img: { off: 1 } },
   { ask: 1 },
   { np: 1, t: 'A estrada, somada à promessa de terra do governo, trouxe em vinte anos centenas de milhares de famílias que não tinham onde plantar no Sul e no Sudeste. Muitas construíram cidades e uma vida nova.', cam: [-60, -12.2, 9], at: [-61.95, -10.88], s: 'r' },
   { t: 'Mas pagaram caro os povos indígenas, que perderam terras e vidas, os colonos que adoeceram ou foram expulsos, e a floresta, derrubada para abrir pastos e roças.', at: [-61.0, -11.0], s: 'r' }
  ],
  img: [{ f: 'img/br364/espinha.jpg', fr: 'foto', tl: 'A espinha de peixe', c: 'Imagem de satélite de Rondônia em 2007: a floresta intacta aparece em verde-escuro; as áreas derrubadas, em bege, formam o desenho de espinha de peixe ao longo das estradas. As manchas brancas são fumaça de queimadas.', a: 'Jesse Allen e Robert Simmon, NASA Earth Observatory, 2007 · domínio público, via Wikimedia Commons' }],
  quiz: [
   { q: 'Por que tantos agricultores do Paraná foram para Rondônia nos anos 1970 e 1980?', o: ['Porque perderam trabalho com as máquinas da soja e a geada de 1975, e o governo prometia terra em Rondônia', 'Porque Rondônia tinha praias', 'Porque o Paraná ficou sem cidades'], a: 0, e: 'O Incra oferecia lotes de cerca de 100 hectares ao longo da BR-364.' },
   { q: 'Por que o asfaltamento da BR-364, em 1984, aumentou ainda mais a migração?', o: ['Porque a estrada passou a ter pedágio', 'Porque a viagem, que levava semanas na lama, passou a levar poucos dias', 'Porque proibiram os aviões'], a: 1, e: 'O asfalto, pago em parte pelo Banco Mundial, encurtou a viagem e barateou o transporte.' },
   { q: 'Por que a região da BR-364 tem desenho de “espinha de peixe” visto do espaço?', o: ['Porque é um rio muito torto', 'Porque ali havia um lago', 'Porque as estradas menores saem da BR dos dois lados, e a floresta foi derrubada ao longo delas'], a: 2, e: 'Cada “linha” aberta pelos colonos virou uma faixa de desmatamento.' }
  ],
  cam: [-62, -10.6, 14],
  hl: [{ id: 'RO', k: 'r' }],
  lines: [{ k: 'r', n: 'BR-364 até o Acre', v: 'caminhao', at: .5, b: 1, p: [[-63.9, -8.76], [-65.3, -9.45], [-66.8, -9.9], [-67.81, -9.97], [-69.5, -9.0], [-71.0, -8.2], [-72.67, -7.63]] }],
  marks: [{ p: [-61.95, -10.88], n: 'Ji-Paraná', k: 'city', at: 'r' }, { p: [-67.81, -9.97], n: 'Rio Branco', k: 'cap', at: 'r', b: 1 }, { p: [-72.67, -7.63], n: 'Cruzeiro do Sul', k: 'town', at: 'r', b: 1 }]
 }
 ]
},
/* Do Território do Guaporé ao estado: datas das leis (Decreto-Lei 5.812/1943, Lei 2.731/1956, Lei 6.448/1977, Lei Complementar 41/1981). A área dos garimpos de cassiterita no mapa é aproximada. */
{
 id: 'estado', cover: 'img/capas/estado.jpg', thumb: 'img/capas/estado-p.jpg', group: 'Rondônia', y0: 1943, lay: ['rios'],
 som: ['calmo', 'tenso', 'calmo', 'tenso', 'viagem', 'epico', 'calmo'],
 title: 'Do Território do Guaporé ao estado',
 period: '1943–1982',
 place: 'Rondônia',
 lead: 'Criado em 1943 como Território Federal do Guaporé, rebatizado de Rondônia em 1956, virou estado em 1981 e ganhou seu primeiro governo em 1982.',
 ask: 'Por que Rondônia começou como um território governado de longe, e por que levou quase 40 anos para virar estado?',
 pin: { p: [-63.9, -8.76], n: 'Porto Velho' },
 legend: { r: 'Rondônia', s: 'Garimpos e conflitos', o: 'Territórios federais' },
 sources: 'Decreto-Lei n.º 5.812 (13/9/1943); Lei n.º 2.731 (17/2/1956); Lei n.º 6.448 (11/10/1977); Lei Complementar n.º 41 (22/12/1981); Marco Antônio Domingues Teixeira e Dante Ribeiro da Fonseca, _História regional: Rondônia_ (1998); Governo de Rondônia, histórico oficial; IBGE, Censos Demográficos.',
 steps: [
 {
  kind: 'intro', y: '4 de janeiro de 1982', t: 'Um estado novo', nopin: 1,
  beats: [
   { t: 'Em 4 de janeiro de 1982, em Porto Velho, foi instalado o estado de Rondônia, o 23.º do Brasil. Até ali, Rondônia era um território federal: uma área sem governador eleito, administrada por alguém escolhido pelo presidente da República.', cam: [-63.2, -9.6, 22], at: [-63.9, -8.76], s: 'r', img: { i: 0 } },
   { t: 'A história tinha começado quase 40 anos antes, quando nem o nome Rondônia existia, e a região estava dividida entre os estados do Amazonas e de Mato Grosso.', cam: [-62, -10.5, 7], at: [-62.8, -10.9], s: 'r', img: { off: 1 } },
   { ask: 1 }
  ],
  img: [{ f: 'img/estado/palacio.jpg', fr: 'foto', tl: 'O Palácio Getúlio Vargas', c: 'O Palácio Getúlio Vargas, em Porto Velho, por décadas sede do governo do território e depois do estado, em 2009.', a: 'Cleber Rech, 2009 · CC BY 2.0, via Wikimedia Commons' }],
  cam: [-63.2, -9.6, 22],
  hl: [{ id: 'RO', k: 'r', b: 1 }, { id: 'AM', k: 'o', b: 1 }, { id: 'MT', k: 'o', b: 1 }],
  marks: [{ p: [-63.9, -8.76], n: 'Porto Velho', k: 'cap', at: 'r' }]
 },
 {
  tt: [1940, 1943], y: '1940–1943', t: 'Um território na fronteira', nopin: 1,
  beats: [
   { t: 'Antes de 1943, Porto Velho pertencia ao Amazonas, e Guajará-Mirim, a Mato Grosso. Eram cidades pequenas, que tinham crescido com a ferrovia Madeira-Mamoré e com a borracha, muito longe das capitais dos seus estados.', cam: [-62, -10.5, 7], at: [-65.34, -10.78], s: 'l' },
   { t: 'O presidente Getúlio Vargas queria ocupar o interior do país, na chamada Marcha para o Oeste, e proteger as fronteiras durante a Segunda Guerra Mundial. Em 1940, visitou Porto Velho. Em 13 de setembro de 1943, um decreto criou cinco territórios federais nas fronteiras, governados diretamente pelo Rio de Janeiro, então a capital.', cam: [-55, -12, 2.4], at: [-63.9, -8.76], s: 'r', img: { i: 0 } },
   { np: 1, t: 'Um deles foi o Território Federal do Guaporé, formado com pedaços do Amazonas e de Mato Grosso, com capital em Porto Velho. O primeiro governador foi o major Aluízio Ferreira, que antes dirigia a ferrovia Madeira-Mamoré.', cam: [-62, -10.5, 7], at: [-63.9, -8.76], s: 'r' }
  ],
  img: [{ f: 'img/estado/vargas.jpg', fr: 'foto', tl: 'Vargas em Porto Velho', c: 'Getúlio Vargas cercado de crianças durante a visita a Porto Velho, em 1940, quando a cidade ainda pertencia ao Amazonas.', a: 'autor desconhecido, 1940 · CC0, via Wikimedia Commons' }],
  cam: [-62, -10.5, 7],
  hl: [{ id: 'AM', k: 'o', out: 2 }, { id: 'MT', k: 'o', out: 2 }, { id: 'RO', k: 'r', b: 2 }],
  marks: [{ p: [-63.9, -8.76], n: 'Porto Velho', k: 'cap', at: 'r' }, { p: [-65.34, -10.78], n: 'Guajará-Mirim', k: 'town', at: 'l' }, { p: [-51.07, 0.03], n: 'Amapá', k: 'town', at: 'r', b: 1, out: 2 }, { p: [-60.67, 2.82], n: 'Rio Branco (hoje Roraima)', k: 'town', at: 'r', b: 1, out: 2 }, { p: [-55.72, -22.53], n: 'Ponta Porã', k: 'town', at: 'r', b: 1, out: 2 }, { p: [-52.42, -25.41], n: 'Iguaçu', k: 'town', at: 'r', b: 1, out: 2 }, { p: [-43.2, -22.9], n: 'Rio de Janeiro, a capital', k: 'cap', at: 'r', b: 1, out: 2 }]
 },
 {
  tt: [1956, 1958], y: '1956', t: 'O nome de Rondon', nopin: 1,
  beats: [
   { t: 'Em 17 de fevereiro de 1956, uma lei mudou o nome do território para Rondônia, em homenagem ao marechal Cândido Rondon. Ele tinha aberto, no começo do século, a linha do telégrafo que atravessava a região e foi o primeiro a mapear boa parte dela.', cam: [-62, -10.5, 7], at: [-62.8, -10.9], s: 'r', img: { i: 0 } },
   { t: 'Rondon estava vivo e tinha 90 anos. Ficou conhecido também por defender os povos indígenas, com o lema “morrer se preciso for, matar nunca”. Morreu em janeiro de 1958, no Rio de Janeiro.', at: [-62.8, -10.9], s: 'r' }
  ],
  img: [{ f: 'img/rondon/retrato.jpg', fr: 'foto', tl: 'Cândido Rondon', c: 'Cândido Mariano da Silva Rondon por volta de 1910, quando chefiava a comissão do telégrafo.', a: 'autor desconhecido, c. 1910 · domínio público, via Wikimedia Commons' }],
  cam: [-62, -10.5, 7],
  hl: [{ id: 'RO', k: 'r' }],
  marks: [{ p: [-63.9, -8.76], n: 'Porto Velho', k: 'cap', at: 'r' }]
 },
 {
  tt: [1952, 1971], y: 'anos 1950 a 1971', t: 'A febre da cassiterita', nopin: 1,
  beats: [
   { t: 'Nos anos 1950, foi descoberta em Rondônia a cassiterita, uma pedra escura de onde se tira o estanho, metal usado em latas, soldas e ligas. Milhares de garimpeiros chegaram para cavar os leitos de rios e igarapés, perto de onde hoje fica Ariquemes.', cam: [-63.1, -9.8, 22], at: [-63.03, -9.91], s: 'r', img: { i: 0 } },
   { t: 'Em 1970 e 1971, o governo militar proibiu o garimpo manual de cassiterita e entregou as jazidas a grandes empresas de mineração. Os garimpeiros, que viviam dali, foram expulsos, muitas vezes pela polícia. Muitos ficaram sem trabalho, longe de casa.', at: [-63.03, -9.91], s: 'r', img: { off: 1 } },
   { np: 1, t: 'Ao mesmo tempo, garimpeiros e mineradoras avançavam sobre terras indígenas, e os seringueiros perdiam espaço. Quem já vivia na floresta foi o primeiro a sentir a mudança.', at: [-63.03, -9.91], s: 'r' }
  ],
  img: [{ f: 'img/estado/cassiterita.jpg', fr: 'foto', tl: 'Cassiterita', c: 'Cristais de cassiterita, o minério de onde se extrai o estanho.', a: 'Serviço Geológico dos EUA · domínio público, via Wikimedia Commons' }],
  cam: [-63.1, -9.8, 22],
  zones: [{ c: [-63.1, -9.8], r: .5, k: 's', n: 'Garimpos de cassiterita (região aproximada)' }],
  marks: [{ p: [-63.03, -9.91], n: 'Ariquemes', k: 'town', at: 'r' }]
 },
 {
  tt: [1970, 1981], y: '1970–1981', t: 'Gente demais para um território', nopin: 1,
  beats: [
   { t: 'Nos anos 1970, com a abertura da BR-364 e os projetos de colonização do governo, centenas de milhares de migrantes chegaram de outras regiões. Em 1970, o território tinha cerca de 111 mil moradores; em 1980, quase 500 mil.', cam: [-62, -10.5, 7], at: [-61.95, -10.88], s: 'r' },
   { t: 'Até 1977, Rondônia tinha só dois municípios: Porto Velho e Guajará-Mirim. Naquele ano, uma lei criou mais cinco, nas novas cidades da estrada: Ariquemes, Ji-Paraná, Cacoal, Pimenta Bueno e Vilhena.', at: [-61.44, -11.43], s: 'r' },
   { np: 1, t: 'Mas os moradores não podiam eleger o próprio governador nem uma assembleia. As decisões vinham de Brasília. Políticos, empresários e moradores começaram a pedir que Rondônia virasse estado.', cam: [-55, -13, 3.2], at: [-47.86, -15.8], s: 'r' }
  ],
  cam: [-62, -10.5, 7],
  hl: [{ id: 'RO', k: 'r' }],
  lines: [{ k: 'o', n: 'Migrantes pela BR-364', v: 'caminhao', at: .5, p: [[-56.1, -15.6], [-59.0, -13.5], [-60.15, -12.74], [-61.44, -11.43], [-61.95, -10.88], [-63.03, -9.91]] }],
  marks: [{ p: [-63.9, -8.76], n: 'Porto Velho', k: 'cap', at: 'r' }, { p: [-65.34, -10.78], n: 'Guajará-Mirim', k: 'town', at: 'l' }, { p: [-63.03, -9.91], n: 'Ariquemes', k: 'town', at: 'r', b: 1 }, { p: [-61.95, -10.88], n: 'Ji-Paraná', k: 'town', at: 'r', b: 1 }, { p: [-61.44, -11.43], n: 'Cacoal', k: 'town', at: 'r', b: 1 }, { p: [-61.19, -11.67], n: 'Pimenta Bueno', k: 'town', at: 'r', b: 1 }, { p: [-60.15, -12.74], n: 'Vilhena', k: 'town', at: 'r', b: 1 }, { p: [-47.86, -15.8], n: 'Brasília', k: 'cap', at: 'r', b: 2 }]
 },
 {
  tt: [1981, 1987], y: '1981–1987', t: 'Nasce o estado', nopin: 1,
  beats: [
   { t: 'Em 22 de dezembro de 1981, o presidente João Figueiredo, o último da ditadura militar, assinou a lei que transformou Rondônia em estado. Em 4 de janeiro de 1982, o estado foi instalado em Porto Velho.', cam: [-63.2, -9.6, 22], at: [-63.9, -8.76], s: 'r' },
   { t: 'O primeiro governador, Jorge Teixeira de Oliveira, o “Teixeirão”, não foi eleito: era o governador do território desde 1979 e foi nomeado pelo presidente. Ele organizou o novo governo, a assembleia e a justiça do estado.', at: [-63.9, -8.76], s: 'r', img: { i: 0 } },
   { np: 1, t: 'Em 1982, os rondonienses elegeram pela primeira vez deputados e senadores do estado. Em 1986, elegeram o primeiro governador, Jerônimo Santana, que tomou posse em 1987.', at: [-63.9, -8.76], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/estado/teixeira.jpg', fr: 'foto', tl: 'Jorge Teixeira', c: 'Jorge Teixeira de Oliveira, governador do território e primeiro governador do estado de Rondônia, em 1979.', a: 'Rosinaldo Machado, 1979 · CC0, via Wikimedia Commons' }],
  cam: [-63.2, -9.6, 22],
  marks: [{ p: [-63.9, -8.76], n: 'Porto Velho, capital do estado', k: 'cap', at: 'r' }]
 },
 {
  kind: 'epi', y: 'hoje', t: 'Rondônia hoje', nopin: 1,
  beats: [
   { t: 'Hoje, Rondônia tem 52 municípios e cerca de 1,6 milhão de moradores. A maioria descende de migrantes que chegaram nos anos 1970 e 1980. Porto Velho, na beira do rio Madeira, é a maior cidade.', cam: [-63, -10.6, 10], at: [-63.9, -8.76], s: 'r', img: { i: 0 } },
   { ask: 1 },
   { np: 1, t: 'Rondônia começou como território porque, em 1943, o governo Vargas queria controlar diretamente as fronteiras e ocupar uma região quase vazia de não indígenas, longe das capitais do Amazonas e de Mato Grosso.', cam: [-62, -10.5, 7], at: [-62.8, -10.9], s: 'r', img: { off: 1 } },
   { t: 'E levou quase 40 anos para virar estado porque, para isso, precisava de gente, cidades e economia próprias. Isso só veio com a cassiterita, a BR-364 e a grande migração dos anos 1970.', at: [-61.95, -10.88], s: 'r' }
  ],
  img: [{ f: 'img/estado/portovelho.jpg', fr: 'foto', tl: 'Porto Velho', c: 'Porto Velho e o rio Madeira vistos do alto, em 2009. À esquerda, em azul e branco, o Palácio Getúlio Vargas.', a: 'Cleber Rech, 2009 · CC BY 2.0, via Wikimedia Commons' }],
  quiz: [
   { q: 'Por que Vargas criou territórios federais nas fronteiras em 1943?', o: ['Para controlar diretamente e ocupar regiões de fronteira quase vazias, durante a Segunda Guerra', 'Para vendê-los a outros países', 'Porque os estados pediram para perder terras'], a: 0, e: 'Guaporé, Amapá, Rio Branco, Ponta Porã e Iguaçu ficaram sob o governo do Rio de Janeiro.' },
   { q: 'Por que o território passou a se chamar Rondônia em 1956?', o: ['Por causa de um rio chamado Rondônia', 'Em homenagem a Cândido Rondon, que abriu a linha do telégrafo e mapeou a região', 'Porque era o nome de uma cidade indígena'], a: 1, e: 'Rondon ainda estava vivo, com 90 anos.' },
   { q: 'O que tornou possível transformar Rondônia em estado em 1981?', o: ['A descoberta de petróleo', 'A mudança da capital do Brasil para Porto Velho', 'O enorme crescimento da população e das cidades com a BR-364 e a migração dos anos 1970'], a: 2, e: 'De 111 mil moradores em 1970, Rondônia passou a quase 500 mil em 1980.' }
  ],
  cam: [-63, -10.6, 10],
  hl: [{ id: 'RO', k: 'r' }],
  marks: [{ p: [-63.9, -8.76], n: 'Porto Velho', k: 'cap', at: 'r' }]
 }
 ]
},
/* O mar do Sul da China: o traçado da linha de nove traços no mapa é aproximado. Números de mortos em 1974 e 1988 segundo fontes vietnamitas e chinesas, que variam. A área aterrada (cerca de 1.200 hectares) é a estimativa do Departamento de Defesa dos EUA (2015) e da AMTI/CSIS. */
{
 id: 'marsul', upd: 'dezembro de 2026', cover: 'img/capas/marsul.jpg', thumb: 'img/capas/marsul-p.jpg', group: 'Geopolítica hoje', y0: 2016,
 som: ['mar', 'oriente', 'tenso', 'tenso', 'epico', 'triste', 'tenso'],
 title: 'O mar do Sul da China',
 period: '1947–hoje',
 place: 'Mar do Sul da China',
 lead: 'Uma linha de nove traços desenhada num mapa chinês reivindica quase um mar inteiro. Ilhas artificiais, pescadores e porta-aviões disputam recifes e rotas.',
 ask: 'Por que seis países disputam recifes quase sem terra no mar do Sul da China, e por que a disputa não acaba?',
 pin: { p: [114, 12], n: 'Mar do Sul da China' },
 legend: { r: 'China', s: 'Choques e ataques', o: 'Os outros países' },
 sources: 'Tribunal Arbitral sob a Convenção da ONU sobre o Direito do Mar, sentença do caso Filipinas contra China (12/7/2016); Convenção das Nações Unidas sobre o Direito do Mar (1982); Bill Hayton, _The South China Sea: The Struggle for Power in Asia_ (2014); CSIS, Asia Maritime Transparency Initiative (AMTI); Departamento de Defesa dos EUA, _Asia-Pacific Maritime Security Strategy_ (2015); CSIS ChinaPower, “How much trade transits the South China Sea?” (2017); reportagens da Reuters, Al Jazeera, USNI News e The Defense Post (2024–2026).',
 steps: [
 {
  kind: 'intro', y: '12 de julho de 2016', t: 'Uma sentença em Haia', nopin: 1,
  beats: [
   { t: 'Em 12 de julho de 2016, em Haia, na Holanda, um tribunal internacional deu razão às Filipinas contra a China. Disse que a China não tinha base legal para reivindicar quase todo o mar do Sul da China.', cam: [60, 30, 1.2], at: [4.3, 52.08], s: 'r', img: { i: 0 } },
   { t: 'A China não participou do processo e disse que a sentença era “nula e sem efeito”. Continuou ocupando os recifes e patrulhando o mar como antes. Para entender por quê, é preciso olhar o mapa.', cam: [114, 13, 4.2], at: [114, 12], s: 'r', img: { off: 1 } },
   { ask: 1 }
  ],
  img: [{ f: 'img/marsul/haia.jpg', fr: 'foto', tl: 'O Palácio da Paz', c: 'O Palácio da Paz, em Haia, sede da Corte Permanente de Arbitragem, que organizou o tribunal do caso Filipinas contra China.', a: 'Karen Rustad Tölva, 2006 · CC BY 2.0, via Wikimedia Commons' }],
  cam: [60, 30, 1.2],
  hl: [{ id: 'PHL', k: 'o' }, { id: 'CHN', k: 'r' }],
  marks: [{ p: [4.3, 52.08], n: 'Haia', k: 'city', at: 'r' }]
 },
 {
  tt: [1947, 1982], y: '1947–1982', t: 'Nove traços num mapa', nopin: 1,
  beats: [
   { t: 'O mar do Sul da China fica entre a China, o Vietnã, as Filipinas, a Malásia, Brunei e Taiwan. No meio dele há centenas de recifes, bancos de areia e ilhotas, como as ilhas Paracel, ao norte, e as Spratly, ao sul. Quase nenhuma tem água doce.', cam: [114, 13, 4.2], at: [114, 10], s: 'r' },
   { t: 'Em 1947, o governo da China, então da República da China, publicou um mapa com uma linha de onze traços em forma de U, quase até a costa da Malásia. Em 1949, os comunistas venceram a guerra civil e mantiveram a linha; nos anos 1950, tiraram dois traços. Ficou a “linha de nove traços”.', at: [112.3, 4], s: 'r' },
   { np: 1, t: 'Em 1982, a ONU aprovou a Convenção sobre o Direito do Mar. Cada país passou a ter uma zona econômica exclusiva de até 200 milhas náuticas, cerca de 370 quilômetros, a partir da sua costa, onde só ele pode pescar e explorar petróleo. As zonas dos vizinhos ficam em boa parte dentro da linha chinesa.', at: [118.5, 12], s: 'r' }
  ],
  cam: [114, 13, 4.2],
  hl: [{ id: 'CHN', k: 'r' }, { id: 'TWN', k: 'r' }, { id: 'VNM', k: 'o' }, { id: 'PHL', k: 'o' }, { id: 'MYS', k: 'o' }, { id: 'BRN', k: 'o' }],
  zones: [{ c: [112.0, 16.5], r: 1.1, k: 'o', n: 'Ilhas Paracel' }, { c: [114.2, 9.8], r: 2.2, k: 'o', n: 'Ilhas Spratly' }, { c: [118.0, 12.5], r: 3.0, k: 'o', n: 'Zona das Filipinas (aprox.)', b: 2 }],
  lines: [{ k: 'd', n: 'Linha de nove traços (aprox.)', arrow: false, at: .3, b: 1, p: [[108.4, 18.6], [109.6, 16.6], [110.3, 13.2], [109.9, 9.6], [109.6, 6.6], [112.3, 3.9], [115.4, 6.2], [117.4, 8.6], [118.9, 11.6], [119.3, 15.4], [119.9, 18.6], [121.0, 20.6]] }]
 },
 {
  tt: [1974, 1995], y: '1974–1995', t: 'Recifes tomados à força', nopin: 1,
  beats: [
   { t: 'Em janeiro de 1974, a marinha chinesa lutou contra a do Vietnã do Sul nas ilhas Paracel. A China venceu e tomou o arquipélago inteiro. Morreram dezenas de marinheiros sul-vietnamitas. Hoje, na maior ilha, a Woody, há uma cidade administrativa chinesa e uma pista de pouso.', cam: [112.5, 13, 9], at: [112.33, 16.83], s: 'r', img: { i: 0 } },
   { t: 'Em março de 1988, no recife Johnson Sul, nas Spratly, navios chineses atiraram contra soldados vietnamitas que estavam em pé no recife, com água pelos joelhos. Morreram 64 vietnamitas. A China ficou com seis recifes.', cam: [114.2, 10, 14], at: [114.28, 9.72], s: 'r', img: { off: 1 } },
   { np: 1, t: 'Em 1995, as Filipinas descobriram construções chinesas no recife Mischief, a cerca de 250 quilômetros da sua ilha de Palawan, dentro da zona filipina. A China disse que eram abrigos para pescadores.', at: [115.53, 9.9], s: 'r' }
  ],
  img: [{ f: 'img/marsul/paracel.jpg', fr: 'mapa', tl: 'A batalha das Paracel', c: 'Mapa das ilhas Paracel com o lugar da batalha de 1974 entre as marinhas da China e do Vietnã do Sul.', a: 'STSC, a partir de mapa da CIA, 2015 · domínio público, via Wikimedia Commons' }],
  cam: [112.5, 13, 9],
  marks: [{ p: [112.33, 16.83], n: 'Batalha das Paracel, 1974', k: 'battle', at: 'r', out: 1 }, { p: [114.28, 9.72], n: 'Johnson Sul, 1988', k: 'battle', at: 'r', b: 1 }, { p: [115.53, 9.9], n: 'Mischief, 1995', k: 'star', at: 'r', b: 2 }, { p: [118.7, 9.7], n: 'Palawan', k: 'town', at: 'r', b: 2 }]
 },
 {
  tt: [2012, 2016], y: '2012–2016', t: 'Scarborough e o tribunal', nopin: 1,
  beats: [
   { t: 'Em abril de 2012, um navio da marinha filipina tentou prender pescadores chineses no banco de Scarborough, um atol a cerca de 220 quilômetros da ilha filipina de Luzon. Navios do governo chinês chegaram para impedir. Depois de dois meses de impasse, os filipinos saíram; os chineses ficaram.', cam: [117.7, 15, 14], at: [117.76, 15.15], s: 'r', img: { i: 0 } },
   { t: 'Desde então, a guarda costeira chinesa controla a entrada do atol, e pescadores filipinos que tiravam dali o seu sustento passaram a ser expulsos, às vezes com canhões de água.', at: [117.76, 15.15], s: 'r' },
   { np: 1, t: 'Em 2013, as Filipinas levaram o caso a um tribunal arbitral previsto na convenção da ONU, em Haia. Em 2016, os juízes decidiram que a linha de nove traços não tinha base legal e que recifes como o Mischief ficavam na zona filipina. A sentença é obrigatória, mas não há nenhuma força para fazê-la cumprir.', cam: [117, 12.5, 7], at: [115.53, 9.9], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/marsul/scarborough.jpg', fr: 'foto', tl: 'O banco de Scarborough', c: 'O banco de Scarborough fotografado da Estação Espacial Internacional em 2015: um anel de recifes com uma lagoa no meio.', a: 'NASA, Expedição 45 da Estação Espacial Internacional, 2015 · domínio público, via Wikimedia Commons' }],
  cam: [117.7, 15, 14],
  marks: [{ p: [117.76, 15.15], n: 'Banco de Scarborough', k: 'star', at: 'r' }, { p: [120.98, 14.6], n: 'Manila', k: 'cap', at: 'r' }, { p: [115.53, 9.9], n: 'Mischief', k: 'star', at: 'l', b: 2 }],
  zones: [{ c: [118.0, 12.5], r: 3.0, k: 'o', n: 'Zona das Filipinas (aprox.)', b: 2 }]
 },
 {
  tt: [2013, 2018], y: '2013–2018', t: 'Ilhas feitas de areia', nopin: 1,
  beats: [
   { t: 'Ao mesmo tempo, a China começou a construir ilhas artificiais nas Spratly. Dragas sugavam areia e coral do fundo do mar e despejavam sobre os recifes. Em cerca de três anos, criou cerca de 1.200 hectares de terra nova, segundo os Estados Unidos.', cam: [114.2, 10, 12], at: [114.08, 10.92], s: 'r', img: { i: 0 } },
   { t: 'Nos recifes Fiery Cross, Subi e Mischief surgiram pistas de pouso de cerca de 3 quilômetros, portos, radares e hangares. O presidente chinês, Xi Jinping, disse em 2015 que a China não pretendia militarizar as ilhas. Depois, chegaram mísseis e aviões militares.', at: [112.89, 9.55], s: 'r' },
   { np: 1, t: 'O Vietnã também aterrou recifes que ocupa, em escala menor. Os Estados Unidos passaram a enviar navios de guerra perto das ilhas, em “operações de liberdade de navegação”, para mostrar que não reconhecem aquelas águas como chinesas.', at: [114, 8], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/marsul/subi.jpg', fr: 'foto', tl: 'Recife Subi, 2015', c: 'O recife Subi, nas Spratly, em maio de 2015, durante a construção da ilha artificial chinesa: as dragas trabalham na lagoa e a areia branca já cobre o recife.', a: 'Marinha dos EUA, 2015 · domínio público, via Wikimedia Commons' }],
  cam: [114.2, 10, 12],
  marks: [{ p: [114.08, 10.92], n: 'Subi', k: 'star', at: 'r' }, { p: [112.89, 9.55], n: 'Fiery Cross', k: 'star', at: 'l' }, { p: [115.53, 9.9], n: 'Mischief', k: 'star', at: 'r' }]
 },
 {
  tt: [1999, 2026], y: 'os pescadores e os marinheiros', t: 'Quem vive no meio da briga', nopin: 1,
  beats: [
   { t: 'Quem mais sofre com a disputa são pescadores, que não decidiram nada. Em junho de 2019, no banco Reed, um barco chinês bateu num pequeno barco de pesca filipino, que afundou. Os 22 pescadores ficaram horas na água até serem resgatados por pescadores vietnamitas.', cam: [116, 11, 10], at: [116.83, 11.42], s: 'r' },
   { t: 'Pescadores vietnamitas também tiveram barcos afundados ou apreendidos perto das Paracel. Muitas famílias de pescadores dos dois países pescam ali há gerações.', at: [112.0, 16.5], s: 'r' },
   { np: 1, t: 'No banco Second Thomas, as Filipinas encalharam de propósito, em 1999, um velho navio de guerra, o Sierra Madre. Um pequeno grupo de fuzileiros vive nele até hoje. Barcos levam comida e água, e a guarda costeira chinesa tenta bloquear. Em junho de 2024, num desses choques, um marinheiro filipino perdeu um dedo.', cam: [115.9, 9.7, 18], at: [115.87, 9.72], s: 'r', img: { i: 0 } }
  ],
  img: [{ f: 'img/marsul/sierra.jpg', fr: 'foto', tl: 'O Sierra Madre', c: 'A bandeira das Filipinas no navio Sierra Madre, encalhado no banco Second Thomas, em 2017.', a: 'Marinha das Filipinas, 2017 · domínio público, via Wikimedia Commons' }],
  cam: [116, 11, 10],
  marks: [{ p: [116.83, 11.42], n: 'Banco Reed, 2019', k: 'battle', at: 'r', out: 2 }, { p: [112.0, 16.5], n: 'Paracel', k: 'star', at: 'r', b: 1, out: 2 }, { p: [115.87, 9.72], n: 'Second Thomas', k: 'battle', at: 'r', b: 2 }]
 },
 {
  kind: 'epi', y: 'hoje', t: 'Um mar disputado', nopin: 1,
  beats: [
   { t: 'Em 2025 e 2026, os choques continuaram: canhões de água, colisões entre navios e exercícios militares chineses perto de Scarborough. Em dezembro de 2026, as Forças Armadas filipinas relataram dezenas de navios chineses parados em recifes da sua zona.', cam: [116, 12, 6], at: [117.76, 15.15], s: 'r', img: { i: 0 } },
   { t: 'O que está em jogo não é a terra dos recifes. Por esse mar passa, segundo estimativas, cerca de um terço do comércio marítimo do mundo, inclusive o petróleo que vai para a China, o Japão e a Coreia. Embaixo dele pode haver petróleo e gás, e suas águas estão entre as mais pescadas do planeta.', cam: [112, 12, 2.6], at: [101.5, 2.8], s: 'r', img: { off: 1 } },
   { ask: 1 },
   { np: 1, t: 'Seis governos disputam os recifes porque quem é dono de uma ilha pode reclamar o mar em volta: pesca, petróleo, gás e controle de uma das rotas de navios mais movimentadas do mundo.', cam: [114, 13, 4.2], at: [114, 10], s: 'r' },
   { t: 'E a disputa não acaba porque a China, muito mais forte que os vizinhos, não aceita a sentença de 2016 e já ocupa os recifes. Os outros países não têm força para tirá-la, e os Estados Unidos, aliados das Filipinas, também não querem uma guerra.', at: [112.3, 4], s: 'r' }
  ],
  img: [{ f: 'img/marsul/canhao.jpg', fr: 'foto', tl: 'Canhão de água', c: 'Um navio da guarda costeira chinesa dispara um canhão de água contra um navio da guarda costeira filipina perto do banco Second Thomas, em agosto de 2023.', a: 'Guarda Costeira das Filipinas, 2023 · domínio público, via Wikimedia Commons' }],
  quiz: [
   { q: 'Por que os países disputam recifes onde quase não há terra nem água doce?', o: ['Porque quem é dono de uma ilha pode reclamar o mar em volta, com pesca, petróleo, gás e rotas', 'Porque os recifes têm grandes cidades', 'Porque ali se planta muito arroz'], a: 0, e: 'A convenção da ONU dá a cada país uma zona de até 200 milhas a partir da costa.' },
   { q: 'Por que a sentença de 2016 não acabou com a disputa?', o: ['Porque o tribunal deu razão à China', 'Porque a China a rejeitou e não há força internacional para fazê-la cumprir', 'Porque as Filipinas desistiram do caso'], a: 1, e: 'A sentença é obrigatória pelo direito internacional, mas a China já ocupava os recifes.' },
   { q: 'Por que a China construiu ilhas artificiais nas Spratly?', o: ['Para criar praias para turistas', 'Para plantar florestas', 'Para ter pistas de pouso, portos e radares que firmam o seu controle sobre o mar em volta'], a: 2, e: 'Em Fiery Cross, Subi e Mischief há pistas de cerca de 3 quilômetros.' }
  ],
  cam: [116, 12, 6],
  hl: [{ id: 'CHN', k: 'r' }, { id: 'VNM', k: 'o' }, { id: 'PHL', k: 'o' }, { id: 'MYS', k: 'o' }, { id: 'BRN', k: 'o' }],
  lines: [{ k: 'o', n: 'Rota do petróleo', v: 'vapor', at: .4, b: 1, out: 3, p: [[97, 4.5], [101.5, 2.8], [104.5, 1.4], [107, 5], [111, 10], [114.5, 17], [117.5, 21.5], [121, 26], [124, 30]] }, { k: 'd', n: 'Linha de nove traços (aprox.)', arrow: false, at: .3, b: 3, p: [[108.4, 18.6], [109.6, 16.6], [110.3, 13.2], [109.9, 9.6], [109.6, 6.6], [112.3, 3.9], [115.4, 6.2], [117.4, 8.6], [118.9, 11.6], [119.3, 15.4], [119.9, 18.6], [121.0, 20.6]] }],
  marks: [{ p: [117.76, 15.15], n: 'Scarborough', k: 'star', at: 'r', out: 1 }, { p: [115.87, 9.72], n: 'Second Thomas', k: 'star', at: 'r', out: 1 }, { p: [101.5, 2.8], n: 'Estreito de Malaca', k: 'town', at: 'l', b: 1, out: 3 }]
 }
 ]
},
/* A corrida pelo Ártico: as estimativas de petróleo e gás são do USGS (2008). A redução de distância pela Rota do Mar do Norte depende do porto de partida e de chegada. O traçado das rotas e da dorsal de Lomonosov é aproximado. Groenlândia: situação até o começo de 2026. */
{
 id: 'artico', upd: 'dezembro de 2026', cover: 'img/capas/artico.jpg', thumb: 'img/capas/artico-p.jpg', group: 'Geopolítica hoje', y0: 2025,
 som: ['misterio', 'calmo', 'viagem', 'tenso', 'triste', 'tenso', 'calmo'],
 title: 'A corrida pelo Ártico',
 period: '2007–hoje',
 place: 'Oceano Ártico',
 lead: 'Com o gelo derretendo, rotas de navegação, petróleo e bases militares fazem o polo Norte valer cada vez mais. Até a Groenlândia virou assunto de presidentes.',
 ask: 'Por que o derretimento do gelo fez o Ártico, um oceano gelado e quase vazio de gente, virar disputa entre grandes potências?',
 pin: { p: [0, 90], n: 'Polo Norte' },
 legend: { r: 'Rússia', s: 'Bases e disputas', o: 'Os outros países do Ártico' },
 sources: 'NSIDC e NASA Earth Observatory, extensão mínima do gelo marinho (2012 e 2026); Serviço Geológico dos EUA (USGS), _Circum-Arctic Resource Appraisal_ (2008); Conselho do Ártico, Declaração de Ottawa (1996); Comissão de Limites da Plataforma Continental da ONU, pedidos da Rússia (2001, 2015), da Dinamarca (2014) e do Canadá (2019); Suprema Corte da Dinamarca, caso Thule (2003); Governo da China, _Política Ártica da China_ (2018); reportagens da AP, PBS e Axios sobre a Groenlândia (janeiro de 2026).',
 steps: [
 {
  kind: 'intro', y: '2 de agosto de 2007', t: 'Uma bandeira no fundo do mar', nopin: 1,
  beats: [
   { t: 'Em 2 de agosto de 2007, dois minissubmarinos russos desceram mais de 4 mil metros, até o fundo do oceano Ártico, exatamente embaixo do polo Norte. Com um braço mecânico, deixaram ali uma bandeira da Rússia feita de titânio.', cam: [20, 82, 2.2], at: [0, 90], s: 'r' },
   { t: 'A bandeira não dava à Rússia nenhum direito sobre o lugar, mas o recado foi entendido. O Canadá respondeu que não se estava mais no século 15, quando bastava fincar uma bandeira para tomar uma terra.', at: [0, 90], s: 'r' },
   { ask: 1 }
  ],
  cam: [20, 82, 2.2],
  hl: [{ id: 'RUS', k: 'r' }, { id: 'CAN', k: 'o', b: 1 }],
  marks: [{ p: [0, 90], n: 'Polo Norte', k: 'star', at: 'r' }]
 },
 {
  tt: [1979, 2026], y: '1979–2026', t: 'O gelo que encolhe', nopin: 1,
  beats: [
   { t: 'O Ártico é um oceano no topo do planeta, coberto por uma camada de gelo marinho que cresce no inverno e diminui no verão. Em volta dele ficam oito países: Rússia, Canadá, Estados Unidos, pelo Alasca, Dinamarca, pela Groenlândia, Noruega, Islândia, Suécia e Finlândia.', cam: [20, 78, 1.6], at: [0, 90], s: 'r' },
   { t: 'Desde 1979, satélites medem o gelo. Com o aquecimento global, o gelo de setembro, o mínimo do ano, encolheu muito. O recorde negativo foi em 2012, com cerca de 3,4 milhões de quilômetros quadrados, menos da metade do que havia no começo dos anos 1980.', at: [0, 90], s: 'r', img: { i: 0 } },
   { np: 1, t: 'Em 2026, o mínimo foi de cerca de 4,6 milhões de quilômetros quadrados, um dos mais baixos já medidos. Os 20 verões desde 2007 estão entre os 20 de menos gelo registrados. Para quem vive ali, como os povos inuítes, isso muda a caça, a pesca e as viagens sobre o gelo.', at: [0, 90], s: 'r' }
  ],
  img: [{ f: 'img/artico/gelo.jpg', fr: 'mapa', tl: 'O gelo em 1984 e em 2012', c: 'Comparação do gelo marinho do Ártico no mínimo de setembro: em cima, 14 de setembro de 2012, o recorde negativo; embaixo, 14 de setembro de 1984.', a: 'Jesse Allen, NASA Earth Observatory, 2012 · domínio público, via Wikimedia Commons' }],
  cam: [20, 78, 1.6],
  hl: [{ id: 'RUS', k: 'r' }, { id: 'CAN', k: 'o' }, { id: 'USA', k: 'o' }, { id: 'GRL', k: 'o' }, { id: 'NOR', k: 'o' }, { id: 'ISL', k: 'o' }, { id: 'SWE', k: 'o' }, { id: 'FIN', k: 'o' }]
 },
 {
  tt: [2009, 2026], y: '2009–hoje', t: 'Um atalho pelo norte', nopin: 1,
  beats: [
   { t: 'Com menos gelo, navios conseguem passar no verão pela costa norte da Rússia, na chamada Rota do Mar do Norte. De Roterdã, na Holanda, a Yokohama, no Japão, ela é cerca de 40% mais curta que o caminho pelo canal de Suez.', cam: [80, 60, 1.1], at: [100, 78], s: 'r' },
   { t: 'Mesmo assim, ainda é uma rota difícil: só fica aberta poucos meses por ano, muitas vezes exige um quebra-gelo na frente e tem poucos portos de socorro. Em 2026, ainda levava só uma pequena fração do comércio que passa por Suez.', at: [130, 75], s: 'r', img: { i: 0 } },
   { np: 1, t: 'A Rússia tem a maior frota de quebra-gelos do mundo, incluindo navios movidos a energia nuclear. Na península de Yamal, abriu em 2017 uma grande usina de gás liquefeito, em Sabetta, que manda gás por essa rota para a Europa e a Ásia.', cam: [60, 72, 3], at: [72.05, 71.27], s: 'r' }
  ],
  img: [{ f: 'img/artico/quebragelo.jpg', fr: 'foto', tl: 'Quebra-gelo no polo Norte', c: 'O quebra-gelo nuclear russo 50 Let Pobedy, “50 anos da Vitória”, parado sobre o gelo no polo Norte, em 2015, numa viagem com turistas.', a: 'Christopher Michel, 2015 · CC BY 3.0, via Wikimedia Commons' }],
  cam: [80, 60, 1.1],
  lines: [{ k: 'r', n: 'Rota do Mar do Norte', v: 'vapor', at: .45, p: [[4.48, 51.92], [5, 62], [15, 70.5], [33, 71], [55, 74], [75, 75.5], [100, 78], [130, 75], [160, 71.5], [-175, 67.5], [-169, 65.8], [-172, 60], [165, 52], [150, 43], [139.64, 35.44]] }, { k: 'o', n: 'Pelo canal de Suez', v: 'vapor', at: .55, out: 2, p: [[4.48, 51.92], [-5, 48], [-9.5, 38.5], [-5.6, 36], [12, 37.5], [32.3, 31.3], [32.55, 30], [38, 20], [43.4, 12.6], [52, 12], [73, 7], [80.5, 5.8], [95, 5.5], [103.8, 1.3], [110, 10], [122, 24], [139.64, 35.44]] }],
  marks: [{ p: [4.48, 51.92], n: 'Roterdã', k: 'city', at: 'l', out: 2 }, { p: [139.64, 35.44], n: 'Yokohama', k: 'city', at: 'r', out: 2 }, { p: [72.05, 71.27], n: 'Sabetta', k: 'town', at: 'r', b: 2 }]
 },
 {
  tt: [2001, 2026], y: '2001–hoje', t: 'De quem é o fundo do mar?', nopin: 1,
  beats: [
   { t: 'Pela convenção da ONU sobre o Direito do Mar, cada país pode explorar o fundo do mar até 200 milhas náuticas da costa, e mais longe se provar que ali continua a sua plataforma continental, a borda submersa do continente.', cam: [20, 82, 2.2], at: [0, 90], s: 'r' },
   { t: 'No meio do Ártico passa a dorsal de Lomonosov, uma cordilheira submarina que vai da Sibéria até perto da Groenlândia e do Canadá. Rússia, Dinamarca e Canadá pediram à ONU para estendê-la como parte do seu território submarino. Os três pedidos chegam ao polo Norte.', at: [0, 88], s: 'r' },
   { np: 1, t: 'O interesse é grande: em 2008, o Serviço Geológico dos EUA estimou que o Ártico pode guardar cerca de 13% do petróleo e 30% do gás natural ainda não descobertos do mundo, a maior parte em águas perto da costa.', at: [72, 74], s: 'r' }
  ],
  cam: [20, 82, 2.2],
  hl: [{ id: 'RUS', k: 'r' }, { id: 'GRL', k: 'o' }, { id: 'CAN', k: 'o' }],
  lines: [{ k: 'd', n: 'Dorsal de Lomonosov (aprox.)', arrow: false, at: .3, b: 1, p: [[142, 80.5], [150, 83], [170, 86], [0, 89.5], [-60, 86.5], [-70, 84.5]] }],
  zones: [{ c: [72, 74], r: 4, k: 'o', n: 'Gás de Yamal e do mar de Kara', b: 2 }],
  marks: [{ p: [0, 90], n: 'Polo Norte', k: 'star', at: 'r' }]
 },
 {
  tt: [1951, 2003], y: '1951–2003', t: 'Os que tiveram de sair', nopin: 1,
  beats: [
   { t: 'O Ártico também é lugar de bases militares. Em 1951, durante a Guerra Fria, os Estados Unidos construíram, com permissão da Dinamarca, a base aérea de Thule, no noroeste da Groenlândia. Ela fica no caminho mais curto entre a Rússia e os Estados Unidos, por cima do polo.', cam: [-60, 76, 6], at: [-68.7, 76.53], s: 'r', img: { i: 0 } },
   { t: 'Ali perto vivia o povo inuíte inughuit, no povoado de Uummannaq. Em maio de 1953, para ampliar a base, as autoridades dinamarquesas mandaram as 27 famílias saírem em poucos dias. Elas foram levadas para Qaanaaq, cerca de 100 quilômetros ao norte, onde no começo viveram em barracas.', cam: [-68.5, 77, 22], at: [-69.23, 77.47], s: 'r' },
   { np: 1, t: 'Em 2003, a Suprema Corte da Dinamarca reconheceu que a remoção foi uma grave injustiça e mandou pagar indenizações pequenas. Em 1999, o governo dinamarquês já tinha pedido desculpas. A base, chamada hoje Pituffik, continua em funcionamento.', at: [-68.7, 76.53], s: 'r', img: { off: 1 } }
  ],
  img: [{ f: 'img/artico/thule.jpg', fr: 'foto', tl: 'A base de Thule', c: 'Vista aérea da base de Thule, hoje Pituffik, no noroeste da Groenlândia, em 1989, com a pista de pouso e o fiorde ao fundo.', a: 'Lee E. Schading, Força Aérea dos EUA, 1989 · domínio público, via Wikimedia Commons' }],
  cam: [-60, 76, 6],
  hl: [{ id: 'GRL', k: 'o' }],
  lines: [{ k: 'o', n: 'Famílias levadas, 1953', v: 'pe', at: .5, b: 1, p: [[-68.9, 76.55], [-69.6, 77.0], [-69.23, 77.47]] }],
  marks: [{ p: [-68.7, 76.53], n: 'Base de Thule (Pituffik)', k: 'star', at: 'r' }, { p: [-69.23, 77.47], n: 'Qaanaaq', k: 'town', at: 'r', b: 1 }]
 },
 {
  tt: [2010, 2026], y: '2010–2026', t: 'Soldados e presidentes', nopin: 1,
  beats: [
   { t: 'Nos anos 2010, a Rússia reabriu e modernizou bases da época soviética no Ártico, como nas ilhas Francisco José e na Nova Sibéria. Perto de Murmansk, em Severomorsk, fica a Frota do Norte, a mais poderosa da marinha russa, com submarinos nucleares.', cam: [60, 75, 2.4], at: [33.42, 69.07], s: 'r' },
   { t: 'Depois da invasão russa da Ucrânia, a Finlândia, em 2023, e a Suécia, em 2024, entraram na Otan, a aliança militar ocidental. Hoje, sete dos oito países do Ártico estão na Otan; só a Rússia não está. A China, que se diz um país “quase ártico”, quer usar as novas rotas e investir na região.', cam: [20, 75, 1.6], at: [26, 64], s: 'r' },
   { np: 1, t: 'Em 2019, o presidente americano Donald Trump propôs comprar a Groenlândia. Em 2025 e 2026, voltou a dizer que os Estados Unidos precisavam controlá-la. Groenlândia e Dinamarca responderam que a ilha não está à venda; em janeiro de 2026, os três criaram um grupo para negociar.', cam: [-45, 70, 3], at: [-51.72, 64.18], s: 'r', img: { i: 0 } }
  ],
  img: [{ f: 'img/artico/nuuk.jpg', fr: 'foto', tl: 'Nuuk', c: 'O porto de Nuuk, a capital da Groenlândia, em 2010.', a: 'Algkalv, 2010 · CC BY-SA 3.0, via Wikimedia Commons' }],
  cam: [60, 75, 2.4],
  hl: [{ id: 'RUS', k: 'r', out: 1 }, { id: 'FIN', k: 'o', b: 1, out: 2 }, { id: 'SWE', k: 'o', b: 1, out: 2 }, { id: 'GRL', k: 'o', b: 2 }],
  marks: [{ p: [33.42, 69.07], n: 'Severomorsk', k: 'star', at: 'r', out: 1 }, { p: [52, 80.6], n: 'Ilhas Francisco José', k: 'star', at: 'r', out: 1 }, { p: [139, 75.3], n: 'Nova Sibéria', k: 'star', at: 'r', out: 1 }, { p: [-51.72, 64.18], n: 'Nuuk', k: 'cap', at: 'r', b: 2 }, { p: [-68.7, 76.53], n: 'Pituffik', k: 'star', at: 'r', b: 2 }]
 },
 {
  kind: 'epi', y: 'hoje', t: 'Um oceano que se abre', nopin: 1,
  beats: [
   { t: 'Desde 1996, os oito países do Ártico conversam no Conselho do Ártico, junto com representantes dos povos indígenas, sobre meio ambiente e salvamento no mar. Mas, depois da invasão da Ucrânia, em 2022, os encontros com a Rússia ficaram quase parados.', cam: [20, 78, 1.6], at: [0, 90], s: 'r' },
   { ask: 1 },
   { np: 1, t: 'Enquanto estava coberto de gelo, o Ártico era difícil de atravessar e de explorar. Com o derretimento, ficaram mais perto do alcance rotas mais curtas entre a Europa e a Ásia, petróleo, gás e minérios.', at: [100, 78], s: 'r' },
   { t: 'E o polo é o caminho mais curto entre a Rússia e a América do Norte, o que o torna valioso para bases e mísseis. Por isso, potências como a Rússia, os Estados Unidos e a China disputam o Ártico, enquanto os povos que vivem ali há milhares de anos veem seu mundo mudar.', at: [0, 90], s: 'r' }
  ],
  quiz: [
   { q: 'Por que o derretimento do gelo aumentou o interesse pelo Ártico?', o: ['Porque abriu rotas de navios mais curtas e facilitou chegar a petróleo, gás e minérios', 'Porque o Ártico virou um continente', 'Porque acabou o inverno no polo'], a: 0, e: 'A Rota do Mar do Norte é cerca de 40% mais curta entre Roterdã e Yokohama.' },
   { q: 'Por que Rússia, Dinamarca e Canadá disputam o fundo do mar perto do polo Norte?', o: ['Porque ali há grandes cidades', 'Porque cada um diz que a dorsal de Lomonosov é continuação da sua plataforma continental', 'Porque o polo é uma ilha'], a: 1, e: 'Pela convenção da ONU, a plataforma continental pode estender os direitos de um país além das 200 milhas.' },
   { q: 'Por que os inughuit tiveram de deixar Uummannaq em 1953?', o: ['Por causa de uma tempestade', 'Porque o gelo derreteu', 'Porque as autoridades dinamarquesas os removeram para ampliar a base americana de Thule'], a: 2, e: 'Em 2003, a Suprema Corte da Dinamarca reconheceu a injustiça.' }
  ],
  cam: [20, 78, 1.6],
  hl: [{ id: 'RUS', k: 'r' }, { id: 'CAN', k: 'o' }, { id: 'USA', k: 'o' }, { id: 'GRL', k: 'o' }, { id: 'NOR', k: 'o' }, { id: 'ISL', k: 'o' }, { id: 'SWE', k: 'o' }, { id: 'FIN', k: 'o' }],
  marks: [{ p: [0, 90], n: 'Polo Norte', k: 'star', at: 'r' }]
 }
 ]
},
{
 id: 'shackleton', cover: 'img/capas/shackleton.jpg', thumb: 'img/capas/shackleton-p.jpg', group: 'Viagens e descobertas', y0: 1914,
 som: ['misterio', 'viagem', 'mar', 'tenso', 'triste', 'tenso', 'misterio', 'mar', 'epico', 'tenso', 'calmo'],
 title: 'Shackleton: presos no gelo', period: '1914–1916', place: 'Antártida',
 lead: 'Um navio parte para a primeira travessia a pé da Antártida e fica preso no mar congelado antes de chegar. O gelo o esmaga. Sobram 28 homens, três botes e nenhum meio de pedir socorro.',
 ask: 'Como 28 homens sem navio e sem rádio para pedir ajuda conseguiram sair vivos do mar congelado da Antártida?',
 legend: { r: 'Viagem do navio e dos botes', m: 'Deriva: levados pelo gelo', s: 'Tentativas de resgate' },
 sources: 'Ernest Shackleton, _South_ (1919), com trechos dos diários da tripulação; Frank Worsley, _Endurance_ (1931); Royal Geographical Society, linha do tempo da expedição; Falklands Maritime Heritage Trust, expedição Endurance22 (2022). As rotas no mapa seguem as posições anotadas no livro de Shackleton; entre uma e outra, o traço é aproximado.',
 steps: [
 { kind: 'intro', y: 'março de 2022', t: 'O nome ainda está na popa',
  cam: [-52.4, -67.2, 9],
  marks: [{ p: [-52.44, -68.72], n: 'O navio, a 3.008 metros', k: 'star', at: 'r' }],
  zones: [SHICE(1)],
  img: [{ f: 'img/shackleton/popa.jpg', fr: 'foto', tl: 'A popa do Endurance, em 2022', c: 'A parte de trás do navio, com o nome ENDURANCE e uma estrela ainda legíveis depois de 106 anos. Naquela água gelada não vivem os animais que comem madeira.', a: 'Endurance22, Falklands Maritime Heritage Trust, 2022 · CC BY-SA 4.0, via Wikimedia Commons' }],
  beats: [
   { t: 'Março de 2022. No mar de Weddell, na Antártida, um robô desce a 3.008 metros de profundidade. A câmera mostra um navio de madeira, de pé, quase inteiro. Na popa, a parte de trás, ainda se lê um nome: Endurance.', at: [-52.44, -68.72], s: 'l', img: { i: 0 } },
   { t: 'Em inglês, a palavra quer dizer “resistência”. Mas quem resistiu não foi o navio. Em 1915, o gelo que cobre este mar o apertou até quebrá-lo e o levou para o fundo.', at: [-50, -66.2], s: 'r' },
   { np: 1, t: 'Havia 28 homens a bordo. Eles ficaram em pé sobre o mar congelado, com três botes, algumas barracas e quase 50 cachorros. O rádio do navio só recebia, e não captava nada. Ninguém no mundo sabia onde eles estavam.', at: [-52.44, -68.72], s: 'l' },
   { ask: 1 }
  ] },
 { tt: [1914.6, 1914.93], y: 'ago.–dez. 1914', t: 'Um plano no mesmo dia da guerra',
  cam: [-30, -8, 1.15],
  lines: [{ k: 'r', v: 'vapor', n: 'Viagem do Endurance', at: .4, b: 1, p: [[-4.14, 50.3], [-10, 45], [-20, 25], [-28, 5], [-33, -8], [-38, -22], [-48, -33], [-56, -35.4], [-58.2, -34.7]] },
   { k: 'r', v: 'vapor', b: 3, p: [[-58.2, -34.7], [-56, -35.4], [-52, -42], [-44, -50], [-36.4, -54.2]] },
   { k: 'd', arrow: false, n: 'A travessia planejada', at: .35, b: 0, out: 1, p: [[-35, -77.8], [-35, -84], [-35, -89.5], [168, -89], [168, -84], [167, -77.9]] }],
  marks: [{ p: [-35, -77.8], n: 'Chegada pelo mar de Weddell', at: 'r', b: 0, out: 1 }, { p: [0, -90], n: 'Polo Sul', k: 'star', at: 'r', b: 0, out: 1 }, { p: [167, -77.9], n: 'Mar de Ross', at: 'l', b: 0, out: 1 },
   { p: [-4.14, 50.37], n: 'Plymouth', at: 'l', b: 1 }, { p: [-58.4, -34.6], n: 'Buenos Aires', k: 'cap', at: 'l', b: 2 }, { p: [-36.5, -54.28], n: 'Geórgia do Sul', k: 'star', at: 'b', b: 3 }],
  img: [{ f: 'img/shackleton/retrato.jpg', fr: 'foto', tl: 'Ernest Shackleton', c: 'Shackleton com os arreios de puxar trenó, na época da expedição. Ele tinha 40 anos na partida e já havia chegado a cerca de 180 km do Polo Sul, em 1909.', a: 'Frank Hurley, c. 1915 · domínio público, via Wikimedia Commons' }],
  beats: [
   { t: 'O irlandês Ernest Shackleton queria fazer o que ninguém tinha feito: atravessar a Antártida a pé e com cães, de um mar ao outro, passando pelo Polo Sul. Eram uns 2.900 km, mais que a distância de São Paulo a Manaus.', cam: [-30, -79, 3.1], at: [-35, -84], s: 'l', img: { i: 0, s: 'r' } },
   { np: 1, t: 'O navio estava saindo da Inglaterra quando a Primeira Guerra Mundial começou. Shackleton ofereceu os homens e os navios ao governo. A Marinha respondeu com uma palavra: “Prossigam”.', cam: [-30, 5, 1.15], at: [-4.14, 50.37], s: 'r' },
   { t: 'Então eles prosseguiram. Muita gente achava que a guerra acabaria em seis meses. Em Buenos Aires, um rapaz chamado Blackborow entrou escondido a bordo. Com ele, eram 28.', at: [-58.4, -34.6], s: 'r' },
   { np: 1, t: 'A última parada foi a Geórgia do Sul, uma ilha gelada onde noruegueses caçavam baleias. Os baleeiros avisaram: naquele ano, o gelo no mar estava muito pior que o normal. Em 5 de dezembro de 1914, o Endurance seguiu para o sul mesmo assim.', cam: [-46, -45, 2.6], at: [-36.5, -54.28], s: 'r' }
  ] },
 { tt: [1914.95, 1915.4], y: 'dez. 1914–set. 1915', t: 'O mar vira chão',
  cam: [-27, -66, 3.8],
  zones: [SHICE(0)],
  lines: [{ k: 'r', v: 'vapor', n: 'Viagem do Endurance', at: .3, b: 0, p: SHV }, { k: 'm', n: 'Deriva: levados pelo gelo', at: .6, b: 3, p: SHD }],
  marks: [{ p: [-36.5, -54.28], n: 'Geórgia do Sul', at: 'l' }, { p: [-35, -77.85], n: 'Lugar do desembarque', at: 'b', b: 1 }, { p: [-31.5, -76.57], n: 'Preso em 19 jan. 1915', k: 'star', at: 'r', b: 1 }],
  cnt: [{ n: 'Dias desde que o gelo prendeu o navio', max: 589, v: [[0, 0], [3, 160], [4, 240]] }],
  img: [{ f: 'img/shackleton/vela.jpg', fr: 'foto', tl: 'O Endurance abre caminho', c: 'O navio com as velas abertas tenta furar o gelo. É uma foto colorida de verdade, feita em chapas especiais: a cor não foi pintada depois.', a: 'Frank Hurley, 1915 · State Library of New South Wales · domínio público, via Wikimedia Commons' },
   { f: 'img/shackleton/noite.jpg', fr: 'foto', tl: 'O navio na noite polar', c: 'No inverno antártico, o sol some por semanas. O fotógrafo Frank Hurley iluminou o navio com cerca de vinte explosões de pó de magnésio para fazer esta foto.', a: 'Frank Hurley, 1915 · State Library of New South Wales · domínio público, via Wikimedia Commons' },
   { f: 'img/shackleton/crean.jpg', fr: 'foto', tl: 'Tom Crean e os filhotes', c: 'O marinheiro irlandês Tom Crean com quatro filhotes nascidos a bordo: Roger, Nell, Toby e Nelson.', a: 'Frank Hurley, 1915 · National Library of Australia · domínio público, via Wikimedia Commons' }],
  box: { t: 'O mar congela?', p: 'Congela. No inverno, a superfície do mar em volta da Antártida vira placas de gelo de um metro ou mais, que se juntam, se quebram e são empurradas pelo vento e pela corrente. Parece terra firme, mas está sempre andando.' },
  beats: [
   { t: 'Dois dias depois, o Endurance encontrou as primeiras placas de gelo. O navio era de madeira muito grossa, feito para isso: empurrava, recuava e empurrava de novo. Assim avançou por seis semanas.', at: [-18, -61], s: 'r', img: { i: 0, s: 'l' } },
   { t: 'Em 19 de janeiro de 1915, a uns 160 km do lugar do desembarque, o gelo fechou em volta do casco. Não havia água à vista em direção nenhuma. Os homens tentaram abrir caminho com serras e picaretas. Não deu.', cam: [-31, -74.5, 8], at: [-31.5, -76.57], s: 'r' },
   { box: 1 },
   { np: 1, t: 'O navio agora fazia parte do gelo, e o gelo andava. Ele levava todos para longe do destino. Shackleton mandou apagar as caldeiras e se preparar para o inverno.', cam: [-40, -72, 6], at: [-42, -75.4], s: 'l', img: { i: 1, s: 'r' } },
   { t: 'Durante o inverno, com semanas inteiras sem sol, eles jogaram futebol sobre o mar, treinaram os cães, fizeram corridas de trenó e tocaram banjo. Era de propósito: Shackleton temia o desânimo tanto quanto o frio. Mas o gelo começava a gemer.', at: [-48, -72.43], s: 'r', img: { i: 2, s: 'l' } }
  ] },
 { tt: [1915.78, 1915.89], y: 'out.–nov. 1915', t: 'O gelo aperta',
  cam: [-49, -69.5, 13],
  zones: [SHICE(0, { n: '' })],
  lines: [{ k: 'm', n: 'Deriva: levados pelo gelo', at: .75, b: 0, p: SHD }, { k: 'm', b: 4, arrow: false, p: [[-51.5, -69.08], [-52.44, -68.65]] }],
  marks: [{ p: [-51.5, -69.08], n: 'Abandonado em 27 out.', k: 'star', at: 'r', b: 1 }, { p: [-52.44, -68.65], n: 'Afunda em 21 nov.', k: 'battle', at: 'l', b: 4 }],
  cnt: [{ n: 'Dias desde que o gelo prendeu o navio', max: 589, v: [[0, 278], [1, 281], [4, 306]] }],
  img: [{ f: 'img/shackleton/gelo.jpg', fr: 'foto', tl: 'Preso, na luz da manhã', c: 'O Endurance parado no gelo, com o sol baixo. A cor é da própria chapa fotográfica.', a: 'Frank Hurley, 1915 · State Library of New South Wales · domínio público, via Wikimedia Commons' },
   { f: 'img/shackleton/fim.jpg', fr: 'foto', tl: 'O fim do navio', c: 'Os cães de trenó diante do Endurance esmagado, com os mastros caídos. Hurley salvou as melhores chapas da água e quebrou centenas de outras, porque não havia como carregar tudo.', a: 'Frank Hurley, nov. 1915 · State Library of New South Wales · domínio público, via Wikimedia Commons' }],
  beats: [
   { t: 'Em outubro, com a volta do sol, as placas se soltaram e começaram a se chocar. O navio estava no meio. Em 24 de outubro, o casco entortou e a água entrou. Todos bombearam por três dias.', at: [-49.2, -71.2], s: 'r', img: { i: 0, s: 'l' } },
   { t: 'No dia 27, o gelo arrancou o leme e as vigas começaram a estalar como tiros. Às cinco da tarde, Shackleton mandou todos descerem para o gelo.', at: [-51.5, -69.08], s: 'r' },
   { np: 1, t: 'Cada um podia levar cerca de um quilo de objetos seus. As moedas de ouro ficaram na neve. As fotografias da família, não: Shackleton achava que elas ajudariam a aguentar. O banjo também foi salvo, para animar o grupo.', at: [-51.5, -69.08], s: 'l' },
   { t: 'Mas não havia comida para todos os animais. Os filhotes menores e a gata do carpinteiro, chamada Mrs. Chippy, foram mortos a tiro.', at: [-51.5, -69.08], s: 'l' },
   { np: 1, t: 'O navio quebrado ainda ficou quase um mês pendurado no gelo. Em 21 de novembro, ouviu-se um grito no acampamento: “Ele está indo, rapazes!”. O Endurance afundou de proa, a parte da frente, e o gelo se fechou por cima.', at: [-52.44, -68.65], s: 'r', img: { i: 1, s: 'l' } }
  ] },
 { tt: [1915.95, 1916.26], y: 'dez. 1915–abr. 1916', t: 'Andar é pior que esperar',
  cam: [-53.5, -66.2, 13],
  zones: [SHICE(0, { n: '' })],
  lines: [{ k: 'r', v: 'pe', n: 'Marcha de 7 dias', b: 1, out: 2, np: [-53.6, -68.0], p: [[-52.3, -67.85], [-52.5, -67.83], [-52.65, -67.8]] }, { k: 'm', n: 'Deriva: levados pelo gelo', at: .5, b: 2, p: SHD2 }],
  marks: [{ p: [-55.79, -63.58], n: 'Ilha Paulet: comida guardada', at: 'l', b: 0 }, { p: [-52.44, -68.65], n: 'Aqui afundou o navio', at: 'r', b: 0 }, { p: [-55.1, -61.15], n: 'Ilha Elefante', at: 'l', b: 5 }],
  cnt: [{ n: 'Dias desde que o gelo prendeu o navio', max: 589, v: [[0, 338], [2, 344], [3, 400], [5, 446]] }],
  img: [{ f: 'img/shackleton/serras.jpg', fr: 'foto', tl: 'Serras de gelo', c: 'Shackleton (à direita) e Frank Wild entre blocos empurrados uns contra os outros. Era por este terreno que os botes precisavam ser arrastados.', a: 'Frank Hurley, 1915 · domínio público, via Wikimedia Commons' },
   { f: 'img/shackleton/acampamento.jpg', fr: 'foto', tl: 'Morar no gelo', c: 'O primeiro acampamento, com barracas, trenós e cães. Embaixo da neve há uma placa de gelo e, embaixo dela, milhares de metros de água.', a: 'Frank Hurley, nov.–dez. 1915 · National Maritime Museum, Greenwich · sem restrições conhecidas, via Wikimedia Commons' }],
  beats: [
   { t: 'A esperança era a ilha Paulet, onde uma expedição antiga tinha deixado uma cabana com comida. Ficava a centenas de quilômetros. Em 23 de dezembro, eles começaram a andar, puxando dois botes em cima de trenós.', at: [-55.79, -63.58], s: 'r', img: { i: 0, s: 'r' } },
   { t: 'Cada bote com a carga pesava perto de uma tonelada, e a neve estava mole. Depois de sete dias de esforço, tinham avançado uns 12 km. Nesse ritmo, a viagem levaria mais de 300 dias. Havia comida para 42.', cam: [-52.8, -67.7, 34], at: [-52.65, -67.8], s: 'l' },
   { np: 1, t: 'Então Shackleton mudou de plano: parar e deixar o gelo levá-los para o norte, de graça. Eles chamaram o lugar de Acampamento Paciência e ficaram ali mais de três meses.', cam: [-53.5, -65.5, 13], at: [-52.4, -67.0], s: 'r', img: { i: 1, s: 'l' } },
   { t: 'Comiam focas e pinguins, e queimavam a gordura para cozinhar. Quando a caça rareou, os cães foram mortos. Shackleton escreveu que foi o pior trabalho de toda a expedição. A ilha Paulet passou ao longe, e não havia como chegar.', at: [-53.3, -64.3], s: 'r' },
   { mw: 1, t: 'Fevereiro de 1916. A guerra que deveria durar seis meses já tinha um ano e meio. Na França, começava a batalha de Verdun, que duraria dez meses. Os 28 homens no gelo não sabiam de nada.', cam: [5, 47, 5], at: [5.38, 49.16], s: 'r', mk: { p: [5.38, 49.16], n: 'Verdun' } },
   { np: 1, t: 'Em abril, a placa em que moravam tinha encolhido para um triângulo de uns 100 metros de lado, balançando nas ondas. No dia 9, ela rachou bem embaixo da barraca de Shackleton. Era hora dos botes.', cam: [-54, -62.6, 18], at: [-53.8, -61.95], s: 'r' }
  ] },
 { tt: 1916.28, y: '9–15 abr. 1916', t: 'Sete dias em três botes',
  cam: [-54, -61.75, 42],
  zones: [SHICE(0, { n: '' })],
  lines: [{ k: 'r', v: 'canoa', n: 'Os três botes', at: .3, b: 0, p: SHB }],
  marks: [{ p: [-53.8, -61.95], n: 'Saída, 9 de abril', at: 'r', b: 0 }, { ...SHEL, b: 2 }],
  cnt: [{ n: 'Dias desde que o gelo prendeu o navio', max: 589, v: [[0, 446], [1, 449], [3, 452]] }],
  img: [{ f: 'img/shackleton/worsley.jpg', fr: 'foto', tl: 'Frank Worsley', c: 'O capitão do Endurance, nascido na Nova Zelândia. Sabia calcular a posição de um barco com uma olhada rápida no sol.', a: 'Frank Hurley, c. 1914–1916 · National Library of Australia · domínio público, via Wikimedia Commons' }],
  beats: [
   { t: 'Os três botes abertos remaram entre blocos de gelo que podiam esmagá-los. De noite, os homens puxavam os botes para cima de alguma placa e tentavam dormir. Numa delas, o gelo abriu e um marinheiro caiu no mar dentro do saco de dormir. Shackleton o puxou.', at: [-53.8, -61.95], s: 'r' },
   { t: 'No terceiro dia, o sol apareceu. O capitão, Frank Worsley, mediu a posição e contou baixinho a Shackleton: depois de tanto remar, a corrente os tinha levado para trás. Shackleton não disse o número aos outros.', at: [-53.2, -62.25], s: 'b', img: { i: 0, s: 'l' } },
   { np: 1, t: 'O vento mudou, e eles viraram para a ilha Elefante, um rochedo coberto de geleiras. Molhados, sem dormir e com sede, passaram a última noite numa tempestade em que os botes se perderam uns dos outros.', at: [-54.3, -61.4], s: 'r' },
   { t: 'De manhã, os três chegaram à mesma praia. Era a primeira terra firme em 16 meses. Alguns riam sem parar; outros deixavam as pedrinhas correrem entre os dedos. Só que nenhum navio passava por ali.', at: [-54.9, -61.1], s: 'b' }
  ] },
 { tt: 1916.31, y: '24 abr. 1916', t: 'Quem vai buscar ajuda?',
  cam: [-48, -57.5, 6.2],
  lines: [{ k: 'd', arrow: false, n: '1.000 km, contra o vento', at: .55, b: 1, out: 2, p: [[-54.9, -61.0], [-57.6, -51.9]] }, { k: 'd', arrow: false, n: '1.300 km, a favor do vento', at: .5, b: 1, out: 4, p: SHJ }, { k: 'r', v: 'canoa', n: 'James Caird', at: .3, b: 4, p: SHJ.slice(0, 4) }],
  marks: [{ ...SHEL }, { p: [-57.85, -51.7], n: 'Ilhas Malvinas', at: 'l', b: 1 }, { p: [-36.8, -54.35], n: 'Geórgia do Sul', at: 'r', b: 1 }],
  cnt: [{ n: 'Dias desde que o gelo prendeu o navio', max: 589, v: [[0, 455], [4, 461]] }],
  dec: { b: 2, t: 'Para onde ir?', quem: 'Ernest Shackleton, abril de 1916', c: 'Vocês são 28 numa praia de pedra onde ninguém vai procurá-los. Há comida para cinco semanas, talvez três meses com porções menores. O inverno está chegando, e o gelo pode fechar o mar em volta da ilha a qualquer dia. O maior bote tem uns 7 metros.',
   o: [{ t: 'Esperar a primavera na ilha', r: 'Evitava o mar no pior mês do ano. Mas dependia de caçar bastante no inverno, e ninguém sabia que eles estavam ali.' },
    { t: 'Ir às ilhas Malvinas, a 1.000 km', r: 'Era o porto mais perto. Só que o vento daquela região sopra quase sempre do oeste, e o bote não conseguiria avançar contra ele.' },
    { t: 'Ir à Geórgia do Sul, a 1.300 km', r: 'Era mais longe, com o mar mais bravo do mundo no caminho e uma ilha pequena como alvo. Mas o vento empurrava para lá, e havia gente morando na ilha.' }],
   a: 2, w: 'Shackleton escolheu a Geórgia do Sul. Se não chegassem em um mês, escreveu ele, morreriam de qualquer jeito. Se falhassem, Wild deveria tentar levar os outros à ilha Deception na primavera.', f: 'Ernest Shackleton, _South_, capítulo 9' },
  img: [{ f: 'img/shackleton/adeus.jpg', fr: 'foto', tl: 'A despedida na praia', c: 'Os homens acenam para o bote que parte, um pontinho no mar. Durante anos, a foto foi mostrada como se fosse a chegada do resgate, mas é a partida do James Caird.', a: 'Frank Hurley, 24 abr. 1916 · State Library of New South Wales · domínio público, via Wikimedia Commons' }],
  beats: [
   { t: 'Vários homens estavam no limite. Blackborow, o rapaz que tinha embarcado escondido, estava com os pés congelados. Alguém precisava buscar socorro.', at: [-54.9, -61.1], s: 'r' },
   { t: 'O porto mais perto ficava nas ilhas Malvinas, chamadas de Falkland pelos britânicos. A Geórgia do Sul, com os baleeiros, era mais longe.', at: [-57.85, -51.7], s: 'r' },
   { np: 1, t: 'Shackleton escolheu a Geórgia do Sul, por causa do vento. Iria no maior bote, o James Caird. O carpinteiro cobriu o casco com lona, tampas de caixote e pedaços de trenó.', at: [-46.5, -57.3], s: 'b' },
   { t: 'Ele levou cinco homens, entre eles Worsley, para achar o caminho, e Tom Crean, que implorou para ir. Quem ficou no comando dos outros 22 foi Frank Wild, o homem em quem Shackleton mais confiava.', at: [-54.9, -61.1], s: 'r' },
   { t: 'Em 24 de abril, seis homens partiram. Os que ficaram deram três vivas e acenaram até o bote sumir.', at: [-52.5, -59.6], s: 'r', img: { i: 0, s: 'r' } }
  ] },
 { tt: 1916.34, y: '24 abr.–10 maio 1916', t: 'Um alvo minúsculo no oceano',
  cam: [-46, -57.6, 7],
  lines: [{ k: 'r', v: 'canoa', n: 'James Caird, 16 dias', at: .45, b: 0, p: SHJ }],
  marks: [{ ...SHEL }, { p: [-36.8, -54.35], n: 'Geórgia do Sul', at: 'r', b: 0 }, { p: [-37.4, -54.17], n: 'Desembarque', k: 'star', at: 'l', b: 5 }, { p: [-36.71, -54.16], n: 'Baleeiros', at: 'r', b: 5 }],
  cnt: [{ n: 'Dias desde que o gelo prendeu o navio', max: 589, v: [[0, 461], [2, 468], [3, 472], [4, 475], [5, 477]] }],
  box: { t: 'Como achar uma ilha sem GPS', p: 'Com um [[sextante|instrumento que mede o ângulo entre o sol e o horizonte]], o navegador mede a altura do sol e, com um relógio e tabelas, calcula onde está. Num bote que sobe e desce ondas, com nuvens quase o tempo todo, um erro pequeno faz passar direto pela ilha.' },
  img: [{ f: 'img/shackleton/bote.jpg', fr: 'foto', tl: 'O James Caird', c: 'O bote existe até hoje, numa escola de Londres. Tem uns 7 metros, mais ou menos o tamanho de dois carros pequenos em fila.', a: 'Rumping, 2008 · domínio público, via Wikimedia Commons' }],
  beats: [
   { t: 'O caminho passava por um dos mares mais violentos do mundo. A distância era um pouco maior que a do Rio de Janeiro a Salvador. Os seis se revezavam: três cuidavam do bote, três tentavam dormir em sacos encharcados.', at: [-50, -58.6], s: 'b', img: { i: 0, s: 'r' } },
   { box: 1 },
   { np: 1, t: 'O respingo congelava e cobria o bote de gelo, tão pesado que ele quase afundou. Os homens rastejavam na lona, no meio das ondas, para quebrar o gelo a machadadas.', at: [-46.5, -57.3], s: 't' },
   { t: 'Na 11ª noite, Shackleton viu uma faixa clara no céu e avisou que o tempo estava abrindo. Então percebeu: era a crista de uma onda gigante. Ele escreveu que, em 26 anos de mar, nunca tinha visto outra igual. O bote ficou cheio de água pela metade, mas não virou.', at: [-41.5, -55.5], s: 't' },
   { np: 1, t: 'Catorze dias depois da partida, por uma fresta nas nuvens, apareceram os rochedos da Geórgia do Sul. Worsley tinha acertado o alvo. Só que uma tempestade os impediu de encostar por mais dois dias, e a água de beber já tinha acabado.', at: [-38.3, -54.35], s: 'b' },
   { t: 'Em 10 de maio, desembarcaram. Do lado errado da ilha: os baleeiros moravam na outra costa, e o bote não aguentaria dar a volta.', cam: [-37, -54.35, 60], at: [-37.4, -54.17], s: 'b' }
  ] },
 { tt: 1916.38, y: '19–20 maio 1916', t: 'Trinta e seis horas a pé',
  cam: [-36.95, -54.17, 270],
  lines: [{ k: 'r', v: 'pe', n: 'A travessia', at: .4, b: 1, p: SHX }],
  marks: [{ p: [-37.15, -54.135], n: 'Partida', at: 'l', b: 0 }, { p: [-36.715, -54.16], n: 'Stromness', k: 'star', at: 'r', b: 3 }],
  cnt: [{ n: 'Dias desde que o gelo prendeu o navio', max: 589, v: [[0, 486], [3, 487]] }],
  q: { t: '“A guerra não acabou. Milhões estão sendo mortos. A Europa está louca. O mundo está louco.”', a: 'O gerente Sørlle, em maio de 1916, segundo Shackleton (_South_, 1919)' },
  beats: [
   { t: 'Entre eles e os baleeiros havia montanhas e geleiras que ninguém tinha atravessado. O mapa da ilha só mostrava o litoral; o meio era um branco. Dois homens estavam fracos demais, e um terceiro ficou para cuidar deles.', at: [-37.15, -54.135], s: 'b' },
   { t: 'Shackleton, Worsley e Crean partiram às três da manhã, com lua cheia, uma corda de 15 metros, uma ferramenta de carpinteiro e parafusos do bote enfiados na sola das botas. Não levaram sacos de dormir: a ideia era não parar.', at: [-36.98, -54.115], s: 't' },
   { np: 1, t: 'Subiram, erraram o caminho, voltaram, subiram de novo. Num fim de tarde, com a neblina chegando, sentaram na neve e escorregaram uns 270 metros no escuro. De manhã, ouviram um apito: a fábrica dos baleeiros chamando para o trabalho.', at: [-36.86, -54.125], s: 't' },
   { np: 1, t: 'Depois de 36 horas, três homens de barba e cabelo compridos entraram em Stromness. Dois meninos fugiram ao vê-los. O gerente, Thoralf Sørlle, conhecia Shackleton, mas não o reconheceu. “Quando a guerra acabou?”, perguntou Shackleton.', at: [-36.715, -54.16], s: 'b' },
   { q: 1 }
  ] },
 { tt: 1916.66, y: 'maio–30 ago. 1916', t: 'Quatro tentativas',
  cam: [-55, -56.8, 5],
  zones: [{ poly: suave([[-64, -62.6], [-61, -60.9], [-58.5, -60.9], [-56, -59.5], [-53, -59.9], [-50, -59.4], [-47, -60.6], [-43, -60.5], [-42, -63], [-48, -64], [-55, -63.9], [-62, -63.8]]), cor: 'rgba(255,255,255,.55)', ol: 0, n: 'Mar congelado', lab: [-49.5, -61.6], b: 0, out: 3 }],
  lines: [{ k: 's', v: 'vapor', n: '1ª, maio', at: .4, b: 0, p: [[-36.6, -54.1], [-42, -56], [-50, -59.3], [-53.5, -59.3], [-57.6, -51.9]] }, { k: 's', v: 'vapor', n: '2ª, junho', at: .45, b: 1, p: [[-57.6, -51.9], [-55.8, -56], [-54.8, -59.8]] }, { k: 's', v: 'nau', n: '3ª, julho', at: .5, b: 1, p: [[-70.9, -53.2], [-70.6, -53.7], [-68.2, -52.5], [-64, -55], [-58, -59.7]] },
   { k: 'r', v: 'vapor', n: '4ª, agosto: o Yelcho', at: .55, b: 3, p: [[-70.9, -53.2], [-71, -53.9], [-70, -54.9], [-66.8, -55.4], [-61, -58.5], [-55.2, -61.0]] }],
  marks: [{ ...SHEL }, { p: [-36.8, -54.35], n: 'Geórgia do Sul', at: 'r', b: 0 }, { p: [-57.85, -51.7], n: 'Ilhas Malvinas', at: 'r', b: 0 }, { p: [-70.9, -53.16], n: 'Punta Arenas (Chile)', at: 't', b: 1 }],
  cnt: [{ n: 'Dias desde que o gelo prendeu o navio', max: 589, v: [[0, 490], [1, 540], [2, 570], [3, 589]] }],
  img: [{ f: 'img/shackleton/praia.jpg', fr: 'foto', tl: 'Os que ficaram', c: 'Parte dos homens da ilha Elefante, duas semanas depois da partida do bote. Eles moraram mais de quatro meses embaixo de dois botes virados.', a: 'Frank Hurley, 10 maio 1916 · domínio público, via Wikimedia Commons' },
   { f: 'img/shackleton/resgate.jpg', fr: 'foto', tl: 'O resgate, 30 de agosto', c: 'O bote do Yelcho busca os homens; o rebocador aparece ao fundo. A foto era em preto e branco; o azul foi pintado para uma projeção.', a: 'Frank Hurley, 1916 · State Library of New South Wales · domínio público, via Wikimedia Commons' },
   { f: 'img/shackleton/pardo.jpg', fr: 'foto', tl: 'O piloto Pardo', c: 'Monumento ao chileno Luis Pardo, que comandou o Yelcho. O navio era um rebocador pequeno, que não tinha sido feito para o gelo.', a: 'AndrewDeAngelo, 2023 · CC BY-SA 4.0, via Wikimedia Commons' }],
  beats: [
   { t: 'Três dias depois, Shackleton já estava num navio baleeiro a caminho dos companheiros. O gelo em volta da ilha Elefante não deixou passar.', at: [-50, -59.3], s: 't' },
   { t: 'A Grã-Bretanha, em guerra, só teria um navio em outubro. Então ajudaram os vizinhos do sul: o Uruguai emprestou um barco de pesca, e os britânicos que moravam no sul do Chile pagaram uma escuna. O gelo barrou os dois.', at: [-64, -55], s: 'b' },
   { np: 1, t: 'Na ilha, os 22 esperavam embaixo de dois botes virados, no escuro, comendo pinguim, foca e algas. Os médicos amputaram os dedos de um pé de Blackborow. A cada manhã, Wild mandava enrolar os sacos de dormir: “O chefe pode chegar hoje”.', cam: [-55, -60.2, 16], at: [-54.9, -61.1], s: 'b', img: { i: 0, s: 'r' } },
   { np: 1, t: 'Em 30 de agosto, o vento abriu uma passagem. O Yelcho, um pequeno rebocador da Marinha do Chile comandado por Luis Pardo, chegou à praia. “Estão todos bem?”, gritou Shackleton. “Todos bem, chefe”, respondeu Wild. Em uma hora, todos estavam a bordo.', cam: [-60, -58, 6], at: [-55.2, -61.0], s: 'b', img: { i: 1, s: 'r' } }
  ] },
 { kind: 'epi', y: '1916–hoje', t: 'O que segurou 28 vidas',
  cam: [-48, -62, 3],
  lines: [{ k: 'r', arrow: false, p: SHV }, { k: 'm', arrow: false, n: 'Deriva no gelo', at: .5, p: [...SHD, ...SHD2.slice(1)] }, { k: 'r', arrow: false, p: SHB }, { k: 'r', arrow: false, n: 'James Caird', at: .5, p: SHJ }],
  marks: [{ ...SHEL }, { p: [-36.8, -54.35], n: 'Geórgia do Sul', at: 'r' }, { p: [-52.44, -68.72], n: 'O navio, achado em 2022', at: 'l' }, { p: [167, -77.9], n: 'Mar de Ross', k: 'star', at: 'r', b: 0, out: 1 }],
  beats: [
   { t: 'Dos 28 do Endurance, ninguém morreu na expedição. Mas havia um segundo grupo, do outro lado da Antártida. Ele deixou comida pelo caminho para a travessia que nunca aconteceu, e três dos seus homens morreram.', cam: [175, -78, 3.2], at: [167, -77.9], s: 'l' },
   { t: 'Quase todos os que voltaram foram para a guerra. Tim McCarthy, que tinha atravessado o oceano no bote, foi morto no mar menos de um ano depois. Shackleton morreu do coração em 1922, na Geórgia do Sul, no começo de outra viagem. Está enterrado lá.', cam: [-48, -62, 3], at: [-36.8, -54.35], s: 'b' },
   { np: 1, t: 'Em 2022, o Endurance foi achado a menos de 8 km do ponto que Worsley tinha anotado em 1915, medindo o sol em cima do gelo.', at: [-52.44, -68.72], s: 'r' },
   { ask: 1 },
   { np: 1, t: 'Eles saíram vivos porque mudaram de objetivo a tempo. Atravessar o continente deixou de importar; o novo plano era não perder ninguém. Quando andar não funcionou, usaram a deriva do gelo. Quando o gelo acabou, usaram o vento.', at: [-50, -65], s: 'r' },
   { t: 'E porque ninguém fez tudo sozinho: um capitão que achava uma ilha com o sol, um carpinteiro que refez um bote, um segundo homem que segurou 22 na praia e um piloto chileno que foi buscá-los. Também tiveram sorte, e Shackleton sabia disso.', at: [-54.9, -61.1], s: 'l' }
  ],
  quiz: [
   { q: 'Por que eles pararam de andar e acamparam no gelo?', o: ['Porque encontraram uma cabana com comida', 'Porque o avanço era tão lento que a comida acabaria muito antes, e o próprio gelo os levava para o norte', 'Porque os cães se recusaram a puxar os trenós'], a: 1, e: 'Em sete dias, avançaram uns 12 km. Faltavam centenas. A deriva do gelo fazia o trabalho sem gastar força.' },
   { q: 'Por que Shackleton não foi para as ilhas Malvinas, que ficavam mais perto?', o: ['Porque o vento soprava contra, e o bote não conseguiria avançar', 'Porque as ilhas estavam ocupadas pelos alemães', 'Porque ele não sabia que elas existiam'], a: 0, e: 'Naquela região o vento vem quase sempre do oeste. Ir à Geórgia do Sul era mais longe, mas com o vento ajudando.' },
   { q: 'Por que o resgate só funcionou na quarta tentativa?', o: ['Porque os três primeiros navios se perderam', 'Porque os homens tinham mudado de ilha', 'Porque o mar em volta da ilha estava congelado, e só em agosto o vento abriu uma passagem'], a: 2, e: 'Os quatro navios sabiam para onde ir. O problema era o gelo, que abriu por pouco tempo no fim de agosto.' }
  ] }
 ]
},
{
 id: 'colera', cover: 'img/capas/colera.jpg', thumb: 'img/capas/colera-p.jpg', group: 'Ciência', y0: 1854,
 som: ['misterio', 'tenso', 'triste', 'misterio', 'misterio', 'misterio', 'tenso', 'epico', 'misterio', 'triste', 'calmo'],
 title: 'O mapa que achou a cólera', period: '1854', place: 'Londres, Inglaterra',
 lead: 'Em dez dias, mais de 500 pessoas morrem em volta de uma mesma rua de Londres. Os especialistas culpam o ar. Um médico conta os mortos, casa por casa, e passa a desconfiar da água.',
 ask: 'Como um médico descobriu de onde vinha a cólera quase trinta anos antes de a ciência reconhecer o micróbio?',
 legend: { r: 'Caminho da água ou da doença', s: 'Canos de esgoto novos' },
 sources: 'John Snow, _On the Mode of Communication of Cholera_, 2ª edição (1855); Henry Whitehead, relatório ao Comitê de Investigação da Cólera (1855), no arquivo John Snow da Universidade Estadual de Michigan; Museu de Londres; Organização Mundial da Saúde, _Weekly Epidemiological Record_ (2026). As ruas e as mortes no mapa vêm do mapa de Snow, digitalizado por Rusty Dodson e Waldo Tobler (1992) e encaixado no mapa de hoje com os pontos de Robin Wilson (2011). Rio Tâmisa: OpenStreetMap.',
 steps: [
 { kind: 'intro', y: '3 de setembro de 1854', t: 'A água parecia limpa',
  cam: [-.1364, 51.5131, 36000], pl: CSOHO, nopin: 1,
  marks: [CBOM()],
  img: [{ f: 'img/colera/bomba.jpg', fr: 'foto', tl: 'A bomba, hoje', c: 'Uma cópia da bomba, sem a alavanca, fica na mesma rua, que agora se chama Broadwick Street. O bar ao lado se chama John Snow.', a: 'Whispyhistory, 2023 · CC BY-SA 4.0, via Wikimedia Commons' }],
  beats: [
   { t: 'Londres, noite de 3 de setembro de 1854. Numa rua do bairro do Soho, um médico recolhe água de uma bomba pública e examina. Ele procura alguma sujeira. Quase não acha.', at: BOMBA, s: 'l', img: { i: 0, s: 'r' } },
   { t: 'Em volta dele, o bairro está se esvaziando. A cólera chegou três noites antes. Em dez dias, vai matar mais de 500 pessoas, quase todas a menos de 230 metros daquela bomba.', at: BOMBA, s: 'r' },
   { np: 1, t: 'Os especialistas dizem que a doença vem do ar. O médico, John Snow, desconfia da água. Mas a água parece limpa, e ele não tem como mostrar o que há nela.', at: BOMBA, s: 'l' },
   { ask: 1 }
  ] },
 { tt: [1831.8, 1849.9], y: '1831–1849', t: 'Beber o próprio esgoto',
  cam: [40, 38, 1.7],
  lines: [{ k: 'r', n: 'A cólera chega à Europa', at: .5, b: 0, out: 1, p: [[88.4, 22.6], [77.2, 28.6], [69, 34], [60, 37], [51.4, 36], [48, 46.3], [37.6, 55.75], [30.3, 59.9], [21, 52.2], [10, 53.55], [-1.38, 54.9], [-.13, 51.5]] }, { ...CTAM, b: 2 }],
  marks: [{ p: [88.4, 22.6], n: 'Bengala', at: 'b', b: 0, out: 1 }, { p: [-.13, 51.51], n: 'Londres', k: 'cap', at: 't', b: 0 }],
  img: [{ f: 'img/colera/monstro2.jpg', fr: 'doc', tl: '“Sopa de monstros”', c: 'Nesta gravura cômica, uma mulher vê num microscópio o que havia na água do Tâmisa e deixa cair a xícara. É de 1828, antes de a cólera chegar.', a: 'William Heath, 1828 · domínio público, via Wikimedia Commons' }, { f: 'img/colera/rei.jpg', fr: 'doc', tl: 'A corte do Rei Cólera', c: 'Um beco lotado de Londres, com lixo na rua, numa charge da revista _Punch_. O título trata a cólera como um rei, e o beco como o seu palácio.', a: 'John Leech, _Punch_, 1852 · Wellcome Collection · CC BY 4.0, via Wikimedia Commons' }],
  box: { t: 'O que a cólera faz', p: 'A cólera ataca o intestino. A pessoa perde tanta água, por diarreia e vômito, que o sangue engrossa. Sem tratamento, pode morrer em poucas horas. Com água, sal e açúcar na medida certa, quase todos se salvam, mas em 1854 os médicos não sabiam disso.' },
  beats: [
   { t: 'A cólera era antiga na região de Bengala, entre a Índia e Bangladesh de hoje. No século XIX, ela viajou com comerciantes, soldados e navios. Chegou à Inglaterra em 1831.', cam: [40, 38, 1.7], at: [51.4, 36], s: 'r' },
   { box: 1, at: [77, 20], s: 'b' },
   { np: 1, t: 'Londres era a maior cidade do mundo, com cerca de 2,4 milhões de pessoas. O esgoto ia para fossas embaixo das casas ou direto para o rio Tâmisa. E várias empresas tiravam do Tâmisa a água que vendiam para beber.', cam: [-.13, 51.49, 620], at: [-.02, 51.49], s: 'b', img: { i: 0, s: 'r' } },
   { t: 'Só na epidemia de 1848 e 1849, mais de 14 mil londrinos morreram. Os médicos culpavam o [[miasma|ar ruim, com cheiro de coisa podre, que se acreditava causar doenças]]. Fazia sentido: a doença era pior nos bairros que cheiravam pior.', at: [-.13, 51.51], s: 'l', img: { i: 1, s: 'r' } },
   { np: 1, t: 'Snow achou um furo nessa ideia. Se o veneno entrasse pelo ar, por que a doença começava no intestino, e não nos pulmões? Em 1849, ele escreveu que a cólera era engolida. Quase ninguém se convenceu.', at: [-.13, 51.51], s: 'r' }
  ] },
 { tt: 1854.665, y: '31 ago.–2 set. 1854', t: 'Três noites no Soho',
  cam: [-.1364, 51.5131, 34000], pl: CSOHO,
  marks: [CBOM({ b: 1 })],
  cnt: [{ n: 'Mortes na região da bomba', max: 616, v: [[0, 9], [1, 12], [2, 209]] }],
  beats: [
   { t: 'No fim de agosto de 1854, havia alguns casos de cólera no Soho, um bairro apertado de oficinas, bares e quartos alugados. Nada fora do comum naquele verão.', at: [-.1385, 51.5122], s: 'l' },
   { t: 'Então, na noite de 31 de agosto, tudo mudou. Snow contou 56 pessoas que adoeceram naquele dia, quase todas tarde da noite. No dia seguinte, foram mais 143.', at: BOMBA, s: 'r' },
   { np: 1, t: 'Muitos morriam em poucas horas. No fim do segundo dia de setembro, já eram mais de 200 mortos em poucos quarteirões. Snow escreveu que nem a peste devia ter matado tanta gente, tão depressa, num lugar tão pequeno.', at: BOMBA, s: 'l' },
   { t: 'Quem podia, fugiu. Em menos de seis dias, três de cada quatro moradores das ruas mais atingidas tinham ido embora. Ficaram lojas fechadas e carros fúnebres na rua. Snow morava ali perto. Ele foi na direção contrária: para dentro do bairro.', at: BOMBA, s: 'r' }
  ] },
 { tt: 1854.68, y: '3–7 set. 1854', t: '83 nomes numa lista',
  cam: [-.1364, 51.5129, 29000], pl: CSOHO,
  marks: [CBOM(), ...CBOMS(2)],
  cnt: [{ n: 'Mortes na região da bomba', max: 616, v: [[0, 285], [4, 470]] }],
  img: [{ f: 'img/colera/snow.jpg', fr: 'foto', tl: 'John Snow', c: 'Snow era filho de um trabalhador de York. Ficou famoso por outro motivo: foi ele quem deu clorofórmio à rainha Vitória, para aliviar a dor de um parto, em 1853.', a: 'Autotipia de 1856, publicada em 1887 · domínio público, via Wikimedia Commons' }],
  beats: [
   { t: 'O exame da água não provava nada. Então Snow mudou de método: em vez de olhar para a água, foi olhar para os mortos. Pediu ao cartório a lista de quem tinha morrido de cólera ali. Eram 83 nomes em três dias.', at: BOMBA, s: 'l', img: { i: 0, s: 'r' } },
   { t: 'Ele foi de porta em porta com uma pergunta: de onde vinha a água que essa pessoa bebia? Quase todas as casas da lista ficavam perto da bomba de Broad Street.', at: BOMBA, s: 'r' },
   { np: 1, t: 'Dez não ficavam. Essas famílias moravam mais perto de outras bombas. Uma teoria errada costuma quebrar em casos assim. Snow foi perguntar.', at: [-.13592, 51.51154], s: 'r' },
   { t: 'Cinco famílias mandavam buscar água em Broad Street, porque gostavam mais dela. Em outras três, quem morreu foi uma criança que ia à escola perto da bomba.', at: [-.13592, 51.51154], s: 'r' },
   { np: 1, t: 'No total, 61 dos mortos bebiam daquela água, às vezes ou sempre. Só seis, com certeza, não bebiam. Os casos estranhos não derrubaram a ideia. Eles a deixaram mais forte.', at: BOMBA, s: 'l' }
  ] },
 { tt: 1854.69, y: 'set. 1854', t: 'Quem não morreu também conta',
  cam: [-.1353, 51.5130, 34000], pl: CSOHO, pts: [{ d: 'soho', b: 0 }],
  marks: [CBOM({ at: 'b' }), { p: [-.13764, 51.51418], n: 'Asilo de pobres', k: 'town', at: 't', b: 1 }, { p: [-.13557, 51.51333], n: 'Cervejaria', k: 'town', at: 'r', b: 2 }, { p: [-.13677, 51.51308], n: 'Fábrica: 18 mortos', k: 'town', at: 'l', b: 3 }],
  img: [{ f: 'img/colera/mapa.jpg', fr: 'mapa', tl: 'O mapa de John Snow', c: 'Cada barra preta é uma morte, desenhada em frente à casa da pessoa. As barras se empilham em volta da bomba de Broad Street, no centro.', a: 'John Snow, 1854, impresso por C. F. Cheffins · domínio público, via Wikimedia Commons' }],
  beats: [
   { t: 'Meses depois, Snow pôs as mortes num mapa, uma barra para cada uma. É o mapa que você vê aqui, com um ponto no lugar de cada barra. Elas se amontoam em volta da bomba e rareiam onde outra bomba fica mais perto.', at: [-.1322, 51.5124], s: 'r', img: { i: 0, s: 'l' } },
   { np: 1, t: 'O mapa também mostra buracos. No asilo de pobres, cercado de mortes por três lados, viviam 535 pessoas. Morreram cinco. Se o problema fosse o ar, dizia Snow, teriam sido mais de cem. O asilo tinha um poço próprio.', at: [-.13764, 51.51418], s: 'l' },
   { t: 'Na cervejaria, quase ao lado da bomba, trabalhavam mais de 70 homens. Nenhum morreu. Eles tinham outro poço e recebiam cerveja todo dia. O dono achava que nunca bebiam água.', at: [-.13557, 51.51333], s: 'r' },
   { t: 'Já numa fábrica da mesma rua, havia dois tonéis com água da bomba para quem tivesse sede. Dos cerca de 200 empregados, 18 morreram. O ar era o mesmo. A água, não.', at: [-.13677, 51.51308], s: 'b' }
  ] },
 { tt: 1854.695, y: '31 ago.–2 set. 1854', t: 'Uma garrafa em Hampstead',
  cam: [-.15, 51.5275, 1750], pl: CSOHO,
  lines: [{ k: 'r', v: 'carroca', n: 'A carroça diária', at: .5, b: 1, p: [[-.13667, 51.5135], [-.1435, 51.518], [-.153, 51.523], [-.168, 51.5325], [-.179, 51.5415], [-.191, 51.5495]] }, { k: 'd', arrow: false, n: 'Volta para casa', at: .5, b: 3, p: [[-.191, 51.5495], [-.15, 51.549], [-.103, 51.541]] }],
  marks: [CBOM({ at: 'b' }), { p: [-.191, 51.55], n: 'Casa da viúva', k: 'star', at: 'l', b: 0 }, { p: [-.103, 51.541], n: 'Islington', at: 'r', b: 3 }],
  beats: [
   { t: 'O caso que mais convenceu Snow estava longe dali. No registro de mortes havia uma viúva de 59 anos, moradora de Hampstead, a uns 5 km da bomba. Ali não havia cólera, e ela não ia ao Soho fazia meses.', at: [-.191, 51.55], s: 'r' },
   { t: 'O filho dela explicou. A família tinha uma fábrica em Broad Street, a mesma dos tonéis. A viúva sentia falta do gosto daquela água. Por isso uma carroça, que fazia o trajeto todo dia, levava uma garrafa grande para ela.', at: [-.168, 51.5325], s: 'l' },
   { np: 1, t: 'A água de 31 de agosto chegou na garrafa. Ela bebeu na quinta à noite e na sexta. No sábado, morreu.', at: [-.191, 51.55], s: 'r' },
   { t: 'Uma sobrinha, que estava de visita, bebeu também. Voltou para casa, em Islington, um lugar alto e saudável, onde não havia nenhum caso. Morreu de cólera. O ar do Soho não tinha viajado até lá. A água, sim.', at: [-.103, 51.541], s: 'b' }
  ] },
 { tt: 1854.7, y: '7–8 set. 1854', t: 'A alavanca',
  cam: [-.1364, 51.5131, 36000], pl: CSOHO, pts: [{ d: 'soho' }],
  marks: [CBOM()],
  cnt: [{ n: 'Mortes na região da bomba', max: 616, v: [[0, 470], [1, 500], [3, 616]] }, { n: 'Pessoas que adoeceram no dia', max: 143, v: [[0, 28], [1, 12], [2, 143], [3, 12]] }],
  dec: { b: 1, t: 'O que fazer com a bomba?', quem: 'O conselho da paróquia de St. James, noite de 7 de setembro de 1854', c: 'Quase 500 pessoas do bairro morreram em uma semana, e a doença continua. Os especialistas do governo culpam o ar ruim. Um médico chega com uma lista de nomes e diz que a culpa é da bomba de Broad Street. No vidro, a água parece limpa, e muita gente a considera a melhor da região.',
   o: [{ t: 'Tirar a alavanca da bomba', r: 'Ninguém mais beberia dali. A rua perdia a sua água preferida por uma teoria que quase nenhum médico aceitava. Mas, se ele estivesse errado, o prejuízo era pequeno: havia outras bombas por perto.' },
    { t: 'Esperar uma prova', r: 'Parecia prudente: ninguém tinha visto nada na água. Mas a prova podia demorar anos, e as pessoas continuariam bebendo.' },
    { t: 'Cuidar só do ar e da sujeira', r: 'Era o que a teoria mais aceita pedia. Limpar as ruas não fazia mal, só que não mexia na água.' }],
   a: 0, w: 'O conselho mandou tirar a alavanca, e isso foi feito no dia seguinte, 8 de setembro. Aceitar a ordem não era o mesmo que aceitar a teoria: a maioria dos médicos continuou culpando o ar.', f: 'John Snow, _On the Mode of Communication of Cholera_ (1855)' },
  beats: [
   { t: 'Na noite de 7 de setembro, Snow pediu para falar com o conselho que cuidava do bairro. Ele levou a lista e contou o que tinha achado nas casas.', at: BOMBA, s: 'l' },
   { t: 'No dia seguinte, a alavanca da bomba foi retirada. Sem ela, ninguém conseguia puxar água.', at: BOMBA, s: 'r' },
   { np: 1, t: 'Muita gente conta que a epidemia acabou ali. Não foi assim, e quem avisou foi o próprio Snow. Olhe os números: 143 pessoas adoeceram em 1º de setembro.', at: BOMBA, s: 'l' },
   { t: 'No dia da alavanca, foram só 12. A doença já estava indo embora, em parte porque o bairro tinha fugido. Snow escreveu que era impossível saber se a água ainda fazia mal naquele dia. No fim, o bairro contou 616 mortos.', at: BOMBA, s: 'r' },
   { mw: 1, t: 'Em 14 de setembro, soldados britânicos e franceses desembarcaram na Crimeia para lutar contra a Rússia. A cólera foi com eles. Ela já tinha matado milhares de homens nos acampamentos, antes da primeira grande batalha.', cam: [31, 44, 9], at: [33.4, 45.1], s: 'l', mk: { p: [33.4, 45.1], n: 'Desembarque na Crimeia' } }
  ] },
 { tt: 1854.8, y: 'jul.–dez. 1854', t: 'Uma rua, duas águas',
  cam: [-.2, 51.448, 830],
  zones: [{ poly: suave([[-.128, 51.498], [-.105, 51.505], [-.075, 51.503], [-.058, 51.493], [-.066, 51.473], [-.088, 51.462], [-.118, 51.460], [-.142, 51.470], [-.138, 51.484]]), cor: 'rgba(138,79,176,.28)', ol: 0, n: 'As duas empresas', lab: [-.098, 51.481], b: 0 }],
  lines: [{ ...CTAM, at: .3 }, { k: 's', n: 'Água suja', at: .45, b: 1, p: [[-.150, 51.4835], [-.135, 51.478], [-.112, 51.478]] }, { k: 'r', n: 'Água de antes da cidade', at: .45, b: 2, p: [[-.317, 51.389], [-.26, 51.41], [-.19, 51.435], [-.112, 51.470]] }],
  marks: [{ p: [-.150, 51.4845], n: 'Battersea', at: 'l', b: 1 }, { p: [-.318, 51.3885], n: 'Thames Ditton', k: 'star', at: 'b', b: 2 }, { p: [-.13667, 51.5133], n: 'Soho', at: 't' }],
  cnt: [{ n: 'Mortes a cada 10 mil casas: água suja', max: 71, v: [[0, 0], [3, 71]] }, { n: 'Mortes a cada 10 mil casas: água limpa', max: 71, v: [[0, 0], [3, 5]] }],
  beats: [
   { t: 'Uma bomba só convencia pouca gente. Snow queria uma prova muito maior, e ela já existia, no sul de Londres. Ali, duas empresas vendiam água nas mesmas ruas. Uma casa era de uma, a casa do lado era da outra.', at: [-.098, 51.481], s: 'r' },
   { t: 'A primeira tirava água do Tâmisa em Battersea, no meio da cidade, onde o rio já vinha com esgoto.', at: [-.150, 51.4845], s: 'b' },
   { np: 1, t: 'A outra tinha mudado o ponto de coleta em 1852. Agora buscava água em Thames Ditton, rio acima, antes de o Tâmisa chegar a Londres.', at: [-.318, 51.3885], s: 'r' },
   { t: 'Eram 300 mil pessoas, ricas e pobres, no mesmo ar. Quase nenhuma sabia de que água bebia. Snow e um ajudante foram às casas onde alguém tinha morrido. Nas quatro primeiras semanas, a água suja matou 71 a cada 10 mil casas. A limpa, 5.', at: [-.098, 51.481], s: 'r' },
   { np: 1, t: 'Snow chamou aquilo de um experimento em grande escala, que ninguém tinha planejado. Comparar dois grupos iguais em tudo, menos numa coisa, é até hoje um jeito de descobrir o que causa uma doença.', at: [-.098, 51.481], s: 'r' }
  ] },
 { tt: 1855.26, y: '1854–1855', t: 'O padre que não acreditava',
  cam: [-.1366, 51.5132, 60000], pl: CSOHO, pts: [{ d: 'soho' }],
  marks: [CBOM({ at: 't' }), { p: [-.13655, 51.51324], n: 'Casa nº 40', k: 'town', at: 'r', b: 2 }],
  beats: [
   { t: 'Henry Whitehead, um jovem padre do bairro, conhecia muitas daquelas famílias. Quando ouviu falar da bomba, disse a um amigo que uma investigação cuidadosa ia derrubar a teoria de Snow. E foi investigar.', at: BOMBA, s: 'l' },
   { t: 'Ele voltou às casas, algumas delas várias vezes, e anotou quem bebia e quem não bebia. De 137 pessoas que bebiam a água da bomba, 80 adoeceram. De 299 que não bebiam, adoeceram 20.', at: BOMBA, s: 'r' },
   { np: 1, t: 'O padre mudou de ideia. Meses depois, procurando outra coisa nos registros, viu uma linha que tinha deixado passar: um bebê de cinco meses, uma menina, na casa número 40, bem ao lado da bomba. Ela tinha adoecido em 28 de agosto, três dias antes da noite em que tudo explodiu.', at: [-.13655, 51.51324], s: 'b' },
   { t: 'A mãe contou que tinha lavado os panos em baldes e jogado parte da água numa fossa na frente da casa. Abriram o chão. O tijolo da fossa estava estragado, e o líquido passava pela terra até o poço da bomba.', at: [-.13655, 51.51324], s: 'b' },
   { np: 1, t: 'Era o caminho que faltava. E havia um detalhe assustador: o pai da menina adoeceu em 8 de setembro, no dia em que a alavanca foi retirada. Ninguém sabe se a água teria ficado perigosa de novo.', at: [-.13655, 51.51324], s: 'b' }
  ] },
 { tt: [1855.5, 1866.6], y: '1855–1866', t: 'O fedor que convenceu o Parlamento',
  cam: [-.03, 51.502, 960],
  lines: [{ ...CTAM, at: .6 }, { k: 's', n: 'Esgoto do norte', at: .6, b: 2, p: [[-.21, 51.53], [-.13, 51.535], [-.07, 51.54], [-.02, 51.535], [.03, 51.527], [.08, 51.517]] }, { k: 's', n: 'Esgoto do sul', at: .55, b: 2, p: [[-.21, 51.462], [-.13, 51.468], [-.06, 51.476], [-.01, 51.479], [.06, 51.487], [.138, 51.508]] }],
  marks: [{ p: [-.1246, 51.4995], n: 'Parlamento', k: 'cap', at: 'l', b: 1 }, { p: [.138, 51.509], n: 'Crossness', at: 'b', b: 2 }],
  zones: [{ poly: suave([[-.07, 51.519], [-.055, 51.533], [-.02, 51.533], [.004, 51.52], [.0, 51.509], [-.03, 51.507], [-.06, 51.507]]), k: 's', n: 'Cólera de 1866', lab: [-.033, 51.521], b: 3 }],
  img: [{ f: 'img/colera/esgoto.jpg', fr: 'doc', tl: 'Túneis de tijolo', c: 'Operários constroem dois grandes canos de esgoto lado a lado, no leste de Londres.', a: '_Illustrated London News_, 27 ago. 1859 · domínio público, via Wikimedia Commons' }, { f: 'img/colera/cartaz.jpg', fr: 'doc', tl: '“Cólera e água”', c: 'Aviso aos moradores do leste de Londres: não bebam nenhuma água que não tenha sido fervida. É de 1º de agosto de 1866, doze anos depois da bomba.', a: 'Wellcome Collection, 1866 · CC BY 4.0, via Wikimedia Commons' }, { f: 'img/colera/bazalgette.jpg', fr: 'doc', tl: 'Joseph Bazalgette', c: 'O engenheiro que planejou a rede de esgoto de Londres. Boa parte dela ainda funciona.', a: 'George B. Black, 1863 · domínio público, via Wikimedia Commons' }],
  beats: [
   { t: 'Um relatório oficial de 1855 descartou a ideia de Snow. Ele morreu em junho de 1858, aos 45 anos, sem ver a maioria dos médicos aceitar a sua teoria.', at: [-.13, 51.51], s: 't' },
   { np: 1, t: 'Naquele mesmo verão, o calor fez o Tâmisa feder tanto que o Parlamento, na beira do rio, quase não conseguia trabalhar. Em poucas semanas, os políticos aprovaram o dinheiro para um esgoto novo.', at: [-.1246, 51.4995], s: 'b', img: { i: 2, s: 'r' } },
   { t: 'O engenheiro Joseph Bazalgette construiu canos enormes que levavam o esgoto para longe, rio abaixo. A ideia era acabar com o cheiro, que muitos ainda achavam ser a causa da doença. Pela razão errada, fizeram a coisa certa.', at: [.03, 51.527], s: 't', img: { i: 0, s: 'r' } },
   { np: 1, t: 'Em 1866, a cólera voltou, mas quase só numa parte do leste da cidade, onde a rede nova ainda não estava pronta. Dessa vez, o aviso nas ruas mandava ferver a água. Foi a última epidemia de cólera em Londres.', at: [-.033, 51.521], s: 'b', img: { i: 1, s: 'r' } }
  ] },
 { kind: 'epi', y: '1854–hoje', t: 'Contar para enxergar',
  cam: [-.1364, 51.5131, 34000], pl: CSOHO, pts: [{ d: 'soho' }],
  marks: [CBOM(), { p: [11.255, 43.77], n: 'Florença', b: 0 }, { p: [88.36, 22.57], n: 'Calcutá', b: 1 }],
  img: [{ f: 'img/colera/vibrio.jpg', fr: 'foto', tl: 'A bactéria da cólera', c: 'O _Vibrio cholerae_ visto num microscópio eletrônico. Cada bastãozinho mede menos de três milésimos de milímetro.', a: 'Dartmouth Electron Microscope Facility · uso livre, via Wikimedia Commons' }],
  beats: [
   { t: 'No mesmo ano de 1854, em Florença, na Itália, o médico Filippo Pacini viu no microscópio o micróbio da cólera e publicou o que tinha achado. Quase ninguém deu atenção.', cam: [30, 38, 2.2], at: [11.255, 43.77], s: 'b', img: { i: 0, s: 'r' } },
   { t: 'Só em 1884 o alemão Robert Koch, trabalhando em Calcutá, na Índia, convenceu o mundo de que uma bactéria causava a doença. Snow tinha morrido havia 26 anos.', cam: [50, 34, 2], at: [88.36, 22.57], s: 'l' },
   { np: 1, t: 'A cólera ainda existe. Em 2025, 47 países avisaram a Organização Mundial da Saúde de casos, com 7.870 mortes. O remédio é barato, e a prevenção é conhecida desde Snow: água limpa e esgoto tratado.', cam: [30, 12, 1.2], at: [30, 5], s: 'r' },
   { ask: 1 },
   { np: 1, t: 'Snow nunca viu a causa. Ele viu o padrão. Contou os mortos, perguntou o que eles tinham em comum e foi atrás justamente dos casos que pareciam desmentir a sua ideia: a viúva distante, a cervejaria, o asilo.', cam: [-.1364, 51.5131, 34000], at: BOMBA, s: 'l' },
   { t: 'E ele não acertou sozinho. Foi um padre que duvidava dele quem achou a peça que faltava. Até hoje, quando surge uma doença nova, alguém começa do mesmo jeito: com uma lista, um mapa e uma pergunta de porta em porta.', at: BOMBA, s: 'r' }
  ],
  quiz: [
   { q: 'Por que a cervejaria e o asilo ajudaram a teoria de Snow?', o: ['Porque ficavam perto da bomba, respiravam o mesmo ar, mas usavam outra água e quase não tiveram mortes', 'Porque ficavam longe do Soho', 'Porque os moradores tinham fugido antes da epidemia'], a: 0, e: 'Se a causa fosse o ar, eles deviam ter adoecido como os vizinhos. A diferença era a água.' },
   { q: 'Retirar a alavanca acabou com a epidemia?', o: ['Sim, os casos pararam no mesmo dia', 'Não, porque a bomba não tinha nada a ver com a doença', 'Não dá para saber: os casos já vinham caindo muito, em parte porque os moradores tinham fugido'], a: 2, e: 'De 143 pessoas adoecendo num dia, já eram só 12 quando a alavanca saiu. O próprio Snow escreveu que não dava para saber.' },
   { q: 'Por que as duas empresas de água formavam uma prova tão boa?', o: ['Porque uma delas só vendia para os ricos', 'Porque as casas eram vizinhas e parecidas em tudo, menos na água', 'Porque as duas tiravam água do mesmo lugar'], a: 1, e: 'Quando só uma coisa muda entre dois grupos, a diferença no resultado aponta para ela. Foi o que aconteceu com 300 mil pessoas.' }
  ] }
 ]
}
];

/* Próximos contos: aparecem na lista como "Em breve", com uma miniatura do mapa.
   at: [lon, lat] do alfinete e centro da miniatura; zoom: escala da miniatura; route: linhas opcionais */
window.STORIES_SOON = [
 /* Brasil */
 /* Rondônia */
 /* Mundo */
 /* Geopolítica hoje */
];

/* Contos ligados: no fim de cada conto, "Continue por aqui" sugere outros, com o motivo da ligação.
   Cada motivo é um fato curto e verdadeiro que liga as duas histórias. Ids que não existem são ignorados. */
window.STORY_LINKS = {
 colera: [['peste', 'Cinco séculos antes, uma doença que ninguém sabia explicar.'], ['alexandria', 'Outra descoberta feita só com perguntas e contas: o tamanho da Terra.'], ['gilgamesh', 'Outro enigma resolvido por alguém que olhou de novo.']],
 shackleton: [['ww1', 'A guerra que começou enquanto o navio partia.'], ['magalhaes', 'Outra viagem rumo a um mar sem mapa, quatro séculos antes.'], ['artico', 'O gelo do outro polo, hoje.']],
 tordesilhas: [['bandeirantes', 'Os bandeirantes levaram o Brasil muito além da linha.'], ['magalhaes', 'Uma frota de Castela foi buscar o outro lado da linha, na Ásia.'], ['forte', 'Um forte para guardar a nova fronteira do oeste.']],
 canudos: [['paraguai', 'A guerra em que o Exército brasileiro cresceu, trinta anos antes.'], ['farroupilha', 'Outra guerra dentro do Brasil, meio século antes.'], ['inconfidencia', 'Outro movimento que o governo esmagou.']],
 bandeirantes: [['tordesilhas', 'A linha que as bandeiras atravessaram.'], ['forte', 'Um forte no oeste que os bandeirantes abriram.'], ['rondon', 'Dois séculos depois, outra expedição pelo sertão.']],
 paraguai: [['farroupilha', 'Uma guerra no Sul, vinte anos antes.'], ['canudos', 'O Exército brasileiro, trinta anos depois, no sertão.'], ['haiti', 'Outra guerra que mudou um país inteiro.']],
 mamore: [['rondon', 'Na mesma época, Rondon abria o telégrafo na mesma região.'], ['borracha', 'A borracha volta a chamar gente, na Segunda Guerra.'], ['estado', 'Porto Velho, a cidade da ferrovia, vira capital.']],
 rondon: [['mamore', 'Na mesma época, a ferrovia na mesma região.'], ['br364', 'A estrada que seguiu, em parte, o caminho do telégrafo.'], ['estado', 'Como a região virou um estado.']],
 africa: [['india', 'Outra partilha feita por um império europeu.'], ['ww1', 'A disputa entre impérios que acabou em guerra.'], ['haiti', 'Antes da partilha: a colônia que se libertou.']],
 napoleao: [['revfrancesa', 'Como Napoleão chegou ao poder.'], ['haiti', 'O exército que Napoleão perdeu no Caribe.'], ['ww1', 'Cem anos depois, outra guerra que tomou a Europa.']],
 magalhaes: [['tordesilhas', 'O tratado que a viagem pôs à prova.'], ['tenochtitlan', 'No mesmo ano de 1519, Cortés chegava ao México.'], ['seda', 'As especiarias e a seda que todos buscavam.']],
 titanic: [['ww1', 'Dois anos depois, a guerra.'], ['mamore', 'No mesmo ano de 1912, a ferrovia na Amazônia ficava pronta.'], ['artico', 'O gelo do Norte, hoje.']],
 alexandre: [['alexandria', 'A cidade que Alexandre fundou no Egito.'], ['babilonia', 'A cidade onde Alexandre morreu, séculos antes.'], ['anibal', 'Outro general que levou um exército para longe de casa.']],
 pompeia: [['anibal', 'Roma, três séculos antes, quase vencida.'], ['alexandria', 'A grande cidade do mesmo mundo romano.'], ['chernobyl', 'Outra cidade que ficou vazia de uma vez.']],
 mongois: [['peste', 'A doença que viajou pelas rotas do império.'], ['seda', 'A estrada que os mongóis deixaram segura.'], ['constantinopla', 'O outro grande cerco da Idade Média.']],
 muro: [['ucrania', 'O que veio depois do fim da União Soviética.'], ['coreias', 'Outro país dividido pela Guerra Fria.'], ['lua', 'A Guerra Fria, no espaço.']],
 ucrania: [['chernobyl', 'A usina que explodiu na Ucrânia soviética.'], ['muro', 'O fim da Guerra Fria.'], ['napoleao', 'Outra invasão nas planícies do Leste europeu.']],
 ormuz: [['marvermelho', 'O outro estreito do petróleo.'], ['israel', 'A guerra que esquentou a região.'], ['marsul', 'Outro mar disputado por onde passa petróleo.']],
 peste: [['mongois', 'O império por onde a doença viajou.'], ['seda', 'As rotas que levavam mercadorias, e doenças.'], ['constantinopla', 'A cidade por onde a peste passou em 1347.']],
 anibal: [['alexandre', 'Outro general que levou um exército para longe de casa.'], ['pompeia', 'Roma, já dona do Mediterrâneo.'], ['napoleao', 'Outro general que atravessou os Alpes.']],
 constantinopla: [['seda', 'A cidade ficava no fim da rota.'], ['peste', 'A peste passou por ela em 1347.'], ['vikings', 'Vikings também desceram os rios até Constantinopla.']],
 vikings: [['artico', 'A Groenlândia de hoje, disputada.'], ['constantinopla', 'Vikings também desceram os rios até Constantinopla.'], ['magalhaes', 'Cinco séculos depois, a volta ao mundo.']],
 tenochtitlan: [['magalhaes', 'No mesmo 1519, a frota de Magalhães partia.'], ['tordesilhas', 'O tratado que deu essas terras a Castela.'], ['peste', 'Outra epidemia que mudou a história.']],
 piramides: [['gilgamesh', 'As primeiras cidades, na Mesopotâmia.'], ['alexandria', 'O Egito, dois mil anos depois.'], ['alexandre', 'O rei que conquistou o Egito.']],
 diad: [['ww1', 'A guerra anterior.'], ['muro', 'Como a Europa ficou dividida depois.'], ['borracha', 'A mesma guerra levou brasileiros à Amazônia.']],
 haiti: [['revfrancesa', 'A revolução em Paris que estourou dois anos antes.'], ['napoleao', 'O general que mandou o exército ao Haiti.'], ['africa', 'De onde vinham os escravizados.']],
 seda: [['mongois', 'O império que deixou a rota segura.'], ['peste', 'A doença que viajou pela rota.'], ['marvermelho', 'O caminho de hoje entre Ásia e Europa, pelo mar.']],
 israel: [['babilonia', 'Jerusalém, há 2.600 anos.'], ['marvermelho', 'O mar onde a guerra de Gaza chegou aos navios.'], ['india', 'No mesmo ano de 1947, outra partilha.']],
 taiwan: [['coreias', 'Outra divisão que veio da Guerra Fria na Ásia.'], ['marsul', 'O mar vizinho, também disputado pela China.'], ['muro', 'Outra cidade e outro país divididos.']],
 lua: [['muro', 'A Guerra Fria em terra.'], ['diad', 'A guerra em que nasceram os foguetes.'], ['chernobyl', 'A União Soviética, vinte anos depois.']],
 chernobyl: [['ucrania', 'A Ucrânia independente.'], ['muro', 'Três anos depois, o Muro caiu.'], ['pompeia', 'Outra cidade que ficou vazia de uma vez.']],
 inconfidencia: [['revfrancesa', 'No mesmo ano de 1789, a revolução na França.'], ['haiti', 'Em 1791, a revolta que venceu.'], ['farroupilha', 'Outra revolta, já no Brasil independente.']],
 forte: [['bandeirantes', 'Os que abriram o caminho para o oeste.'], ['tordesilhas', 'A linha que deixou de valer.'], ['estado', 'O nome Guaporé virou território.']],
 borracha: [['mamore', 'O primeiro ciclo da borracha e a ferrovia.'], ['diad', 'A mesma guerra, na Europa.'], ['estado', 'O território criado no mesmo ano de 1943.']],
 ww1: [['africa', 'A disputa entre impérios que veio antes.'], ['titanic', 'Dois anos antes, o naufrágio.'], ['diad', 'A guerra seguinte.']],
 revfrancesa: [['napoleao', 'O general que saiu da revolução.'], ['haiti', 'A revolução também chegou às colônias.'], ['inconfidencia', 'No mesmo ano de 1789, no Brasil.']],
 gilgamesh: [['babilonia', 'A mesma terra, muitos séculos depois.'], ['piramides', 'O Egito, na mesma época.'], ['alexandria', 'Onde se tentou guardar todos os livros.']],
 babilonia: [['israel', 'Jerusalém, hoje.'], ['gilgamesh', 'As primeiras cidades, na mesma terra.'], ['alexandre', 'O rei que morreu na Babilônia.']],
 alexandria: [['alexandre', 'O rei que fundou a cidade.'], ['piramides', 'O Egito antigo.'], ['seda', 'As ideias que viajavam com as mercadorias.']],
 coreias: [['taiwan', 'Outra divisão que veio da Guerra Fria na Ásia.'], ['muro', 'Outro país dividido.'], ['india', 'Outra linha traçada às pressas.']],
 marvermelho: [['ormuz', 'O outro estreito do petróleo.'], ['israel', 'A guerra que levou os ataques aos navios.'], ['seda', 'O comércio entre Ásia e Europa, antes.']],
 india: [['africa', 'Outra partilha feita por um império europeu.'], ['coreias', 'Outra linha traçada às pressas.'], ['israel', 'No mesmo ano de 1947, a ONU propôs dividir a Palestina.']],
 farroupilha: [['paraguai', 'Vinte anos depois, outra guerra no Sul.'], ['canudos', 'Outra guerra dentro do Brasil.'], ['inconfidencia', 'Outra revolta contra o governo.']],
 brasilia: [['br364', 'A estrada da mesma época que abriu Rondônia.'], ['estado', 'Outro pedaço do interior que mudou.'], ['rondon', 'A ideia de ocupar o interior, meio século antes.']],
 br364: [['estado', 'O que a estrada fez com o território.'], ['rondon', 'O telégrafo que veio antes.'], ['brasilia', 'A capital nova, da mesma época.']],
 estado: [['br364', 'A estrada que trouxe os migrantes.'], ['forte', 'O Guaporé, dois séculos antes.'], ['borracha', 'Os soldados da borracha, no mesmo ano de 1943.']],
 marsul: [['taiwan', 'A ilha no meio da disputa.'], ['ormuz', 'Outro mar por onde passa petróleo.'], ['artico', 'Outro mar disputado.']],
 artico: [['vikings', 'Os primeiros europeus na Groenlândia.'], ['marsul', 'Outro mar disputado.'], ['titanic', 'Um iceberg, gelo que desce do Norte, afundou o Titanic.']]
};

// miniaturas (gerado por build/miniaturas.py)
window.THUMBS = {"f": "img/capas/miniaturas.jpg", "c": 8, "r": 6, "i": ["img/capas/africa-p.jpg", "img/capas/alexandre-p.jpg", "img/capas/alexandria-p.jpg", "img/capas/anibal-p.jpg", "img/capas/artico-p.jpg", "img/capas/babilonia-p.jpg", "img/capas/bandeirantes-p.jpg", "img/capas/borracha-p.jpg", "img/capas/br364-p.jpg", "img/capas/brasilia-p.jpg", "img/capas/cantino-p.jpg", "img/capas/canudos-p.jpg", "img/capas/chernobyl-p.jpg", "img/capas/colera-p.jpg", "img/capas/constantinopla-p.jpg", "img/capas/coreias-p.jpg", "img/capas/diad-p.jpg", "img/capas/estado-p.jpg", "img/capas/farroupilha-p.jpg", "img/capas/forte-p.jpg", "img/capas/gilgamesh-p.jpg", "img/capas/haiti-p.jpg", "img/capas/inconfidencia-p.jpg", "img/capas/india-p.jpg", "img/capas/israel-p.jpg", "img/capas/lua-p.jpg", "img/capas/magalhaes-p.jpg", "img/capas/mamore-p.jpg", "img/capas/marsul-p.jpg", "img/capas/marvermelho-p.jpg", "img/capas/mongois-p.jpg", "img/capas/muro-p.jpg", "img/capas/napoleao-p.jpg", "img/capas/ormuz-p.jpg", "img/capas/paraguai-p.jpg", "img/capas/peste-p.jpg", "img/capas/piramides-p.jpg", "img/capas/pompeia-p.jpg", "img/capas/revfrancesa-p.jpg", "img/capas/rondon-p.jpg", "img/capas/seda-p.jpg", "img/capas/shackleton-p.jpg", "img/capas/taiwan-p.jpg", "img/capas/tenochtitlan-p.jpg", "img/capas/titanic-p.jpg", "img/capas/ucrania-p.jpg", "img/capas/vikings-p.jpg", "img/capas/ww1-p.jpg"]};
