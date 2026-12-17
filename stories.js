/* Contos do Atlas. Cada capítulo move a câmera e desenha camadas no mapa.
   cam: [longitude, latitude, zoom]
   hl: siglas de estados ou códigos de países em destaque
   zones: áreas circulares {c:[lon,lat], r: raio em graus, n: nome}
   lines: {p:[[lon,lat],...], k:'s' sertanejos | 'r' República | 'w' rio | 'm' rota neutra, n: rótulo, d: atraso 0..1, arrow:false}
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
   hl aceita {id, k: 's'|'r'|'o'} (cor de Portugal, Castela ou outros); zones aceitam k (cor) e ol: 0 (sem contorno); img aceita fr (moldura: quadro|foto|doc|mapa|figurinha) e tl (título curto).
   lines aceitam v: veículo que acompanha a ponta da seta: 'nau' | 'vapor' | 'trem' | 'tropa' | 'pe' | 'canoa'.
   pin (no conto): {p:[lon,lat], n} o lugar principal, com ícone de cidade, visível em todos os capítulos;
     no capítulo: nopin: 1 esconde, pinB = beat em que aparece, pinN = outro nome, pinAt = lado do rótulo. */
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

window.STORIES = [
/* Tordesilhas: a linha do tratado aparece em vários capítulos com a mesma definição (TL), assim ela fica na tela entre eles.
   Este conto tem roteiro para o modo filme (beats): cada beat é um trecho narrado, com câmera, âncora e elementos. */
{
 id: 'tordesilhas', cover: 'img/capas/cantino.jpg', thumb: 'img/capas/cantino-p.jpg', group: 'Brasil', y0: 1494, scale: 'lin',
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
   { np: 1, t: 'Castela, o vizinho maior, também queria o mar.', cam: [-12, 30, 2.1], at: [-3.7, 40.4], s: 'r' },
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
   { np: 1, t: 'Ali viviam os tupiniquins, que vieram até a praia ver os estrangeiros.', at: [-39.2, -16.1], s: 'l' },
   { t: 'O escrivão da frota, Pero Vaz de Caminha, contou tudo numa carta ao novo rei de Portugal, Dom Manuel.', at: [-39.0, -16.4], s: 'r' },
   { q: 1, at: [-39.0, -16.4], s: 'r' },
   { np: 1, t: 'Foi mesmo por acaso? Até hoje os historiadores discutem. Alguns acham que Portugal já desconfiava dessas terras, mas ninguém conseguiu provar.', cam: [-44, -12, 2.3], at: [-39.0, -16.4], s: 'r' },
   { t: 'Fosse como fosse, a terra ficava a leste da linha. Pelo tratado, era de Portugal.', at: [-38, -10], s: 'r' },
   { t: 'Cabral mandou um navio de volta a Lisboa com a notícia e, dez dias depois, seguiu viagem para a Índia, contornando a África.', cam: [22, -8, 1.12], at: [18.5, -36], s: 'bl' },
   { t: 'Para os portugueses, a terra nova parecia só uma parada no caminho.', at: [75.78, 11.25], s: 'tl' }
  ],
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
   { t: 'Ele contornou o sul da América por um estreito e cruzou o oceano Pacífico, imenso e desconhecido.', cam: [-150, -8, 1.02], at: [-140, 10], s: 't' },
   { t: 'Em 1521, a expedição chegou às Molucas, vinda do leste. Magalhães não estava mais nela: tinha morrido meses antes, numa luta nas Filipinas.', cam: [128, 4, 2.2], at: [127.38, 0.79], s: 'r' },
   { t: 'Agora, os dois reinos diziam que as ilhas eram suas. Como ninguém sabia medir a longitude, cada um puxava a linha para o seu lado.', at: [131.4, -6], s: 'r' },
   { np: 1, t: 'Em 1529, no Tratado de Saragoça, Castela vendeu a Portugal seus direitos sobre as Molucas por 350 mil [[ducados|moedas de ouro usadas na Europa da época]], e uma segunda linha foi traçada no Pacífico.', cam: [138, 5, 1.6], at: [144.5, 20], s: 'r' },
   { t: 'Mesmo assim, anos depois, a Espanha ocupou as Filipinas, que ficavam do lado português.', at: [120.98, 14.6], s: 'l' }
  ],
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
   { t: 'Todos acabaram expulsos, por tropas que reuniam portugueses, indígenas e africanos.', at: [-36, -12], s: 'r' },
   { np: 1, t: 'E houve quem nunca foi perguntado: os povos indígenas, que viviam naquelas terras havia milhares de anos.', cam: [-52, -12, 2.2], at: [-55, -8], s: 'l' },
   { t: 'Para eles, a linha não significava nada, até o dia em que os colonos chegaram.', at: [-48.6, -18], s: 'r' }
  ],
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
   { np: 1, t: 'Com isso, por mais de um século, os [[bandeirantes|grupos armados que saíam de São Paulo para explorar o interior]] avançaram para oeste.', cam: [-53, -16, 2.4], at: [-46.63, -23.55], s: 'b', img: { i: 0, at: [-44, -21], s: 'r' } },
   { t: 'Caçavam indígenas para escravizar e procuravam ouro e pedras preciosas.', at: [-52, -19], s: 'l' },
   { t: 'Atrás deles surgiram vilas como Cuiabá e Vila Boa de Goiás, muito além da linha.', at: [-56.1, -15.6], s: 'l' },
   { np: 1, t: 'Em 1750, o Tratado de Madri substituiu o de Tordesilhas.', cam: [-55, -14, 2.0], at: [-62, -8], s: 'l' },
   { t: 'O diplomata Alexandre de Gusmão, nascido em Santos, defendeu uma regra simples: a terra fica com quem a ocupa.', at: [-46.33, -23.96], s: 'b' },
   { t: 'Com ela, o Brasil ganhou um contorno parecido com o de hoje.', at: [-62, -8], s: 'l' }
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
   { np: 1, t: 'Então ele largou tudo e passou a andar pelo sertão como [[beato|homem que vivia de rezar e pregar, sem ser padre]], de barba longa, túnica azul e cajado.', at: [-39.6, -6.6], s: 'l' },
   { t: 'Por cerca de vinte anos, percorreu o Ceará, Pernambuco, Sergipe e a Bahia, sempre seguido por mais fiéis.', at: [-38.3, -9.2], s: 'r' },
   { t: 'Por onde passava, reconstruía igrejas, cemitérios e [[açudes|pequenas represas que guardam água para a seca]]. E, como dava conselhos a quem o procurava, o povo passou a chamá-lo de Conselheiro.', at: [-38.23, -11.31], s: 'r' }
  ],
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
   { box: 1, at: [-39.15, -9.95], s: 'l' }
  ],
  box: { t: 'Era mesmo um estado paralelo?', p: 'Belo Monte tinha regras próprias e não obedecia à República. Mas nunca declarou independência nem tentou crescer à força. A imagem de uma ameaça armada foi criada por jornais e políticos de Salvador e do Rio. Hoje os historiadores a descrevem como uma comunidade religiosa de sertanejos.' },
  img: [
   { f: 'img/canudos/village.jpg', fr: 'foto', tl: 'Casas de Belo Monte', c: 'Casas de taipa em Belo Monte, numa das raras fotos da cidade.', a: 'Autor desconhecido, fim do século XIX · domínio público, via Wikimedia Commons' },
   { f: 'img/canudos/planta.jpg', fr: 'mapa', tl: 'Planta da cidade, 1897', c: 'Planta do arraial desenhada pelo coronel Siqueira Menezes em 1897. O rio Vaza-Barris contorna a cidade; embaixo fica o Morro da Favela.', a: 'Siqueira Menezes, 1897 · domínio público, via Wikimedia Commons' }
  ],
  cam: [-39.15, -9.958, 1300], hl: ['BA'],
  zones: [{ c: [-39.15, -9.95], r: .022, n: 'Belo Monte (ilustração, área aproximada)', town: 1 }],
  lines: [{ k: 'w', n: 'Rio Vaza-Barris', at: .15, arrow: false, p: [[-39.22, -9.948], [-39.19, -9.962], [-39.15, -9.976], [-39.11, -9.986], [-39.07, -9.998]] }],
  marks: [{ p: [-39.153, -9.952], n: 'Igreja de Santo Antônio', k: 'church', at: 'l' }, { p: [-39.147, -9.953], n: 'Igreja Nova (Bom Jesus)', k: 'church', at: 'r' }]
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
   { t: 'Duas derrotas para sertanejos pobres viraram escândalo no país inteiro. Por isso, o governo federal mandou o coronel Antônio Moreira César.', cam: [-39.26, -10.2, 48], at: [-39.33, -10.44], s: 'r' },
   { t: 'Ele era famoso pela violência com que tinha esmagado uma revolta em Santa Catarina. Trazia cerca de 1.300 homens, com artilharia.', at: [-39.3, -10.25], s: 'r' },
   { np: 1, t: 'Em 3 de março de 1897, atacou a cidade de frente. Só que, nas ruelas de Belo Monte, os soldados se perderam e foram atacados de todos os lados.', at: [-39.15, -9.95], s: 'r' },
   { t: 'Moreira César foi ferido de morte. A tropa fugiu e largou armas e munição, que foram parar nas mãos dos sertanejos.', at: [-39.15, -9.95], s: 'r', img: { i: 0, at: [-39.32, -10.05], s: 'l' } },
   { np: 1, t: 'A notícia chocou o país. No Rio de Janeiro, multidões atacaram jornais monarquistas, pois achavam que eles apoiavam Canudos num plano para trazer o imperador de volta.', at: [-39.2, -10.3], s: 'r' }
  ],
  img: [{ f: 'img/canudos/combate.jpg', fr: 'doc', tl: 'Gravura de revista, 1897', c: 'A morte do capitão Salomão da Rocha, defendendo um canhão na retirada da terceira expedição. Gravura publicada no Rio de Janeiro em 1897, pelo lado do governo: os sertanejos aparecem como _fanáticos_.', a: 'Angelo Agostini, revista _Don Quixote_ nº 82, 1897 · domínio público, via Wikimedia Commons' }],
  cam: [-39.26, -10.2, 48], hl: ['BA'],
  lines: [{ k: 'r', v: 'tropa', n: '3ª expedição: cerca de 1.300 soldados', b: 1, p: [[-39.33, -10.44], [-39.3, -10.2], [-39.17, -9.98]] }],
  marks: [{ p: [-39.33, -10.44], n: 'Monte Santo', k: 'city', at: 'r', b: 0 }, { p: [-39.2, -10.02], n: 'Derrota da 3ª expedição', k: 'battle', at: 'l', b: 2 }]
 },
 {
  tt: [1897.45, 1897.76], y: 'jun.–out. 1897', t: 'A quarta expedição',
  beats: [
   { t: 'Agora era uma guerra nacional. Batalhões de quase todo o país chegaram de navio a Salvador.', cam: [-38.6, -12.2, 11], at: [-38.5, -12.97], s: 'r' },
   { t: 'De lá, seguiram de trem até Queimadas.', at: [-39.63, -10.98], s: 'l' },
   { np: 1, t: 'Sob o comando do general Artur Oscar, avançaram duas colunas: uma por Monte Santo, outra vinda de Sergipe, por Jeremoabo.', cam: [-38.6, -10.7, 15], at: [-38.47, -10.07], s: 'r' },
   { t: 'Ao todo, cerca de 10 mil soldados cercaram Belo Monte.', at: [-39.15, -9.95], s: 'tl', img: { i: 0, at: [-38.4, -10.9], s: 'br' } },
   { np: 1, t: 'O próprio ministro da Guerra, o marechal Bittencourt, foi a Monte Santo cuidar da comida e da munição da tropa.', at: [-39.33, -10.44], s: 'l' },
   { t: 'Enquanto isso, os canhões bombardeavam as igrejas da cidade, semana após semana.', at: [-39.15, -9.95], s: 'tl' }
  ],
  img: [{ f: 'img/canudos/batalhao.jpg', fr: 'foto', tl: 'Soldados diante de Canudos', c: 'O 40º Batalhão de Infantaria, vindo do Pará, no acampamento diante de Canudos. Vieram tropas de quase todo o país.', a: 'Flávio de Barros, 1897 · domínio público, via Wikimedia Commons' }],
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
   { np: 1, t: 'Muitos prisioneiros foram degolados depois de se render. Mulheres e crianças foram levadas, e algumas foram entregues como criadas.', at: [-39.16, -9.95], s: 'l', img: { i: 0, at: [-39.13, -9.95], s: 'r' } },
   { t: 'As estimativas falam em até 25 mil mortos, somando sertanejos e soldados.', at: [-39.16, -9.95], s: 'l' },
   { t: 'A cabeça do Conselheiro foi cortada e levada a Salvador, para que médicos procurassem nela sinais de loucura. Não encontraram nenhum.', at: [-39.16, -9.95], s: 'l' }
  ],
  q: { t: 'Canudos não se rendeu. Exemplo único em toda a história, resistiu até ao esgotamento completo. (...) Eram quatro apenas: um velho, dois homens feitos e uma criança, na frente dos quais rugiam raivosamente cinco mil soldados.', a: 'Euclides da Cunha, Os Sertões (1902)' },
  img: [{ f: 'img/canudos/prisioneiros.jpg', fr: 'foto', tl: 'Prisioneiras, 1897', c: 'Mulheres e crianças sobreviventes, presas pelo Exército no fim da guerra. Ao fundo, os soldados.', a: 'Flávio de Barros, fotógrafo da 4ª expedição, 1897 · domínio público, via Wikimedia Commons' }],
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
   { np: 1, t: 'Euclides da Cunha acompanhou o fim da guerra como repórter do jornal _O Estado de S. Paulo_. Em 1902, publicou _Os Sertões_, um dos livros mais importantes do Brasil.', cam: [-42.5, -16.5, 3.2], at: [-46.63, -23.55], s: 'l' },
   { t: 'O livro mudou o jeito como o litoral via o sertão: “O sertanejo é, antes de tudo, um forte.”', at: [-41, -12], s: 'r' },
   { np: 1, t: 'E a palavra “favela”? Soldados que voltaram ao Rio, à espera do pagamento, ergueram barracos num morro da cidade e o apelidaram de Morro da Favela.', at: [-43.19, -22.9], s: 'r' },
   { t: 'Era o nome de um morro perto de Canudos, coberto por uma planta chamada favela.', at: [-39.15, -9.95], s: 'r' },
   { np: 1, t: 'Em 1969, as águas do açude de Cocorobó cobriram as ruínas de Belo Monte. Nas secas fortes, elas reaparecem. Hoje, a região é um parque estadual.', at: [-39.15, -9.95], s: 'r', img: { i: 0, at: [-37.5, -13], s: 'r' } }
  ],
  quiz: [
   { q: 'Por que tanta gente se mudou para Belo Monte?', o: ['Porque o governo pagava para as pessoas morarem lá', 'Porque a cidade oferecia terra, trabalho e fé a sertanejos pobres, num sertão de seca e de coronéis', 'Porque lá tinham achado ouro'], a: 1, e: 'Vaqueiros, ex-escravizados, indígenas e famílias sem terra viam em Belo Monte um lugar para viver longe dos coronéis, perto do Conselheiro.' },
   { q: 'Por que a guerra cresceu até destruir a cidade?', o: ['Belo Monte tinha declarado independência do Brasil', 'Belo Monte atacou Salvador e o Rio de Janeiro', 'A cidade era vista como ameaça e, a cada derrota do Exército, a honra do governo ficava em jogo'], a: 2, e: 'Fazendeiros, Igreja e republicanos viam perigo em Belo Monte. Depois de três derrotas, o governo mandou 10 mil soldados.' },
   { q: 'De onde vem a palavra “favela”?', o: ['De um morro perto de Canudos, cujo nome os soldados levaram para o Rio', 'De um bairro antigo de Lisboa', 'De uma lei da República de 1889'], a: 0, e: 'O morro perto de Canudos era coberto pela planta favela. Os soldados que voltaram ao Rio deram esse nome ao morro onde foram morar.' }
  ],
  img: [{ f: 'img/canudos/ruinas.jpg', fr: 'foto', tl: 'Ruínas da Igreja Nova', c: 'Ruínas da Igreja Nova (Bom Jesus), derrubada pelos canhões em 1897. Hoje o lugar está sob as águas do açude de Cocorobó.', a: 'Flávio de Barros, 1897 · domínio público, via Wikimedia Commons' }],
  cam: [-42.5, -15.5, 3.4], hl: [{ id: 'BA', c: 1, b: 1, out: 3 }],
  lines: [{ k: 'r', v: 'vapor', n: 'Soldados voltam ao Rio', b: 5, p: [[-39.15, -9.95], [-39.63, -10.98], [-38.5, -12.97], [-38.3, -14.8], [-38.6, -17.9], [-40.1, -21.4], [-41.9, -23.2], [-43.19, -22.90]] }],
  marks: [{ p: [-43.19, -22.90], n: 'Morro da Providência: a primeira “favela”', k: 'city', at: 'r', b: 5 }, { p: [-46.63, -23.55], n: 'São Paulo: O Estado de S. Paulo', k: 'city', at: 'l', b: 3 }]
 }
 ]
},
/* Bandeiras: São Paulo é o lugar principal (pin). A rota de Raposo Tavares aparece em dois capítulos com a mesma definição (RAPOSO). */
{
 id: 'bandeirantes', cover: 'img/capas/bandeirantes.jpg', thumb: 'img/capas/bandeirantes-p.jpg', group: 'Brasil', y0: 1650, scale: 'lin',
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
   { np: 1, t: 'Primeiro, a bandeira foi até o rio Paraguai. Depois, chegou ao pé dos Andes, perto das terras espanholas da prata.', at: [-63.2, -17.8], s: 'l' },
   { t: 'Dali, desceu os rios Mamoré e Madeira até o Amazonas, e o Amazonas até Gurupá, perto de Belém, em 1651.', at: [-58, -3.5], s: 'b' },
   { np: 1, t: 'Foram mais de 10 mil quilômetros em três anos, mais que a distância de São Paulo a Lisboa.', at: [-56, -12], s: 'r' },
   { t: 'Dos que partiram, voltaram vivos só algumas dezenas, contam as fontes. Não acharam prata.', at: [-51.65, -1.4], s: 'r' },
   { t: 'Mas tinham dado uma volta enorme por dentro do continente, pelas beiradas do que hoje é o Brasil. E o rei de Portugal estava de olho no interior.', at: [-56, -12], s: 'r' }
  ],
  img: [{ f: 'img/bandeiras/raposo.jpg', fr: 'figurinha', tl: 'Raposo Tavares em mármore', c: 'Estátua de Raposo Tavares feita nos anos 1920 pelo escultor Luigi Brizzolara para o Museu Paulista, quase 300 anos depois da viagem. O rosto é imaginado: a mão na testa, olhando ao longe, mostra como o século XX quis lembrar os bandeirantes.', a: 'Luigi Brizzolara, década de 1920 · Museu Paulista da USP · foto de Rodrigo Tetsuo Argenton, 2018 · licença CC BY-SA 4.0, via Wikimedia Commons' }],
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
  cam: [-53, -17, 2.0],
  hl: [{ id: 'BRA', k: 's', b: 1, out: 2 }],
  lines: [{ ...TL, b: 1, out: 2 }],
  marks: [{ p: [-46.609, -23.585], n: 'Museu Paulista', k: 'church', at: 'r', b: 2, out: 5 }, { p: [-46.66, -23.585], n: 'Monumento às Bandeiras', k: 'star', at: 'l', b: 3, out: 5 },
   { p: [-46.703, -23.653], n: 'Estátua de Borba Gato', k: 'star', at: 'b', b: 4, out: 5 }]
 }
 ]
}
];

/* Próximos contos: aparecem na lista como "Em breve", com uma miniatura do mapa.
   at: [lon, lat] do alfinete e centro da miniatura; zoom: escala da miniatura; route: linhas opcionais */
window.STORIES_SOON = [
 /* Brasil */
 { id: 'inconfidencia', cover: 'img/capas/inconfidencia.jpg', thumb: 'img/capas/inconfidencia-p.jpg', group: 'Brasil', y0: 1789, title: 'Inconfidência Mineira', period: '1789–1792', place: 'Minas Gerais', at: [-43.5, -20.4], zoom: 1500, route: [[[-43.5, -20.4], [-43.2, -22.9]]],
   lead: 'Em Vila Rica, uma conspiração contra os impostos sobre o ouro foi denunciada antes de começar. Tiradentes foi enforcado no Rio de Janeiro.' },
 { id: 'farroupilha', cover: 'img/capas/farroupilha.jpg', thumb: 'img/capas/farroupilha-p.jpg', group: 'Brasil', y0: 1835, title: 'Revolução Farroupilha', period: '1835–1845', place: 'Rio Grande do Sul', at: [-51.2, -30.0], zoom: 1300,
   lead: 'Estancieiros gaúchos se rebelaram contra o Império, proclamaram a República Rio-Grandense e resistiram por dez anos.' },
 { id: 'paraguai', cover: 'img/capas/paraguai.jpg', thumb: 'img/capas/paraguai-p.jpg', group: 'Brasil', y0: 1864, title: 'Guerra do Paraguai', period: '1864–1870', place: 'Bacia do Prata', at: [-57.6, -25.3], zoom: 900,
   lead: 'A maior guerra da história da América do Sul colocou Brasil, Argentina e Uruguai contra o Paraguai de Solano López.' },
 { id: 'brasilia', group: 'Brasil', y0: 1956, title: 'Brasília: uma capital no meio do mapa', period: '1956–1960', place: 'Planalto Central', at: [-47.9, -15.8], zoom: 700, route: [[[-43.2, -22.9], [-47.9, -15.8]]],
   lead: 'Como e por que o Brasil levou a capital do litoral para o cerrado, numa cidade erguida em poucos anos.' },
 /* Rondônia */
 { id: 'forte', group: 'Rondônia', y0: 1776, title: 'O Real Forte Príncipe da Beira', period: '1776–1783', place: 'Rio Guaporé, Costa Marques', at: [-64.42, -12.43], zoom: 1300, route: [[[-60.0, -15.0], [-62.5, -13.5], [-64.42, -12.43], [-65.3, -11.4]]],
   lead: 'No meio da floresta, à beira do Guaporé, Portugal ergueu a maior fortaleza que construiu no Brasil para vigiar a fronteira com as terras espanholas.' },
 { id: 'rondon', cover: 'img/capas/rondon.jpg', thumb: 'img/capas/rondon-p.jpg', group: 'Rondônia', y0: 1907, title: 'Rondon e a linha do telégrafo', period: '1907–1915', place: 'De Cuiabá a Porto Velho', at: [-61.0, -12.0], zoom: 700, route: [[[-56.1, -15.6], [-58.0, -14.0], [-60.15, -12.74], [-61.19, -11.67], [-61.95, -10.88], [-63.03, -9.91], [-63.9, -8.76]]],
   lead: 'A comissão chefiada por Cândido Rondon abriu caminho e estendeu fios de telégrafo pela floresta, fez contato com povos indígenas e acabou dando nome ao estado.' },
 { id: 'mamore', cover: 'img/capas/mamore.jpg', thumb: 'img/capas/mamore-p.jpg', group: 'Rondônia', y0: 1907, title: 'Madeira-Mamoré, a ferrovia do diabo', period: '1907–1912', place: 'De Porto Velho a Guajará-Mirim', at: [-64.6, -9.8], zoom: 1100, route: [[[-63.9, -8.76], [-64.4, -9.3], [-65.0, -9.6], [-65.35, -10.3], [-65.34, -10.78]]],
   lead: 'Trabalhadores de dezenas de países abriram 366 km de trilhos para escoar a borracha da Bolívia, contornando as cachoeiras do rio Madeira. Milhares morreram de malária no caminho.' },
 { id: 'borracha', group: 'Rondônia', y0: 1942, title: 'Os Soldados da Borracha', period: '1942–1945', place: 'Do Nordeste à Amazônia', at: [-52, -5], zoom: 330, route: [[[-38.5, -3.7], [-48.5, -1.45], [-60.0, -3.1], [-63.9, -8.76]]],
   lead: 'Na Segunda Guerra, os Aliados precisavam de borracha. Dezenas de milhares de nordestinos foram levados para os seringais, e muitos nunca voltaram.' },
 { id: 'estado', group: 'Rondônia', y0: 1943, title: 'Do Território do Guaporé ao estado', period: '1943–1982', place: 'Rondônia', at: [-62.8, -10.9], zoom: 1000, thumb: 'flags/RO.png',
   lead: 'Criado em 1943 como Território Federal do Guaporé, rebatizado de Rondônia em 1956, virou estado em 1981 e ganhou seu primeiro governo em 1982.' },
 { id: 'br364', group: 'Rondônia', y0: 1968, title: 'A BR-364 e a corrida para Rondônia', period: '1960–1990', place: 'BR-364', at: [-61.5, -11.5], zoom: 650, route: [[[-56.1, -15.6], [-59.0, -13.5], [-60.15, -12.74], [-61.44, -11.43], [-61.95, -10.88], [-63.03, -9.91], [-63.9, -8.76]]],
   lead: 'A estrada que liga Cuiabá a Porto Velho trouxe centenas de milhares de migrantes do Sul e do Sudeste em busca de terra. Cidades surgiram em poucos anos, e a floresta recuou.' },
 /* Mundo */
 { id: 'seda', group: 'Mundo', y0: -130, title: 'A Rota da Seda', period: 'séc. II a.C. a séc. XV', place: 'Da China ao Mediterrâneo', at: [65, 38], zoom: 180, route: [[[108.94, 34.34], [94.66, 40.14], [75.99, 39.47], [66.97, 39.65], [59.6, 36.3], [44.36, 33.31], [36.3, 33.5], [28.98, 41.01]]],
   lead: 'Por mais de mil anos, caravanas levaram seda, especiarias, papel, religiões e doenças entre a China e a Europa. Marco Polo foi um de muitos viajantes.' },
 { id: 'magalhaes', group: 'Mundo', y0: 1519, title: 'A primeira volta ao mundo', period: '1519–1522', place: 'Todos os oceanos', at: [-60, -20], zoom: 120, route: [[[-6.35, 36.78], [-25, 10], [-43.2, -22.9], [-67.5, -49.3], [-70.9, -53.5], [-90, -40]], [[150, 13], [123.9, 10.3], [127.4, 0.8], [100, -15], [18.5, -36], [-10, 10], [-6.35, 36.78]]],
   lead: 'Fernão de Magalhães partiu da Espanha com cinco navios e 239 homens. Três anos depois, um único navio voltou, com 18 sobreviventes: a Terra era redonda, e enorme.' },
 { id: 'napoleao', cover: 'img/capas/napoleao.jpg', thumb: 'img/capas/napoleao-p.jpg', group: 'Mundo', y0: 1812, title: 'Napoleão na Rússia', period: '1812', place: 'Do rio Neman a Moscou', at: [30, 55], zoom: 650, route: [[[23.9, 54.9], [25.3, 54.7], [30.2, 55.2], [32.05, 54.78], [35.9, 55.5], [37.62, 55.75]]],
   lead: 'Mais de 400 mil soldados entraram na Rússia; poucos milhares voltaram. Um famoso gráfico de 1869 conta essa tragédia numa única imagem.' },
 { id: 'africa', cover: 'img/capas/africa.jpg', thumb: 'img/capas/africa-p.jpg', group: 'Mundo', y0: 1884, title: 'A partilha da África', period: '1884–1914', place: 'África', at: [20, 2], zoom: 160,
   lead: 'Reunidas em Berlim, potências europeias dividiram um continente inteiro entre si, riscando fronteiras sem nenhum africano à mesa.' },
 { id: 'muro', group: 'Mundo', y0: 1961, title: 'O Muro de Berlim', period: '1961–1989', place: 'Berlim', at: [13.38, 52.52], zoom: 2200,
   lead: 'Durante 28 anos, um muro cortou uma cidade ao meio e virou o símbolo da Guerra Fria. Em 9 de novembro de 1989, multidões o derrubaram.' }
];
