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
   Em textos, _assim_ vira itálico. */
const TL = { k: 'd', n: 'Linha de Tordesilhas (aprox.)', arrow: false, at: .12, p: [[-48.6, 10], [-48.6, -36]] };

window.STORIES = [
/* Tordesilhas: a linha do tratado aparece em vários capítulos com a mesma definição (TL), assim ela fica na tela entre eles. */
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
  p: [
   'Olhe um mapa da América do Sul: quase todos os países falam espanhol. O Brasil, sozinho, fala português. A explicação começa com uma linha que ninguém nunca viu no chão.',
   'Em 1494, dois reinos da Europa, Portugal e Castela, fizeram um acordo para dividir entre si as terras que seus navegadores ainda iam encontrar do outro lado do oceano. Riscaram uma linha imaginária no meio do Atlântico, de polo a polo: o que ficasse a leste seria de Portugal; o que ficasse a oeste, de Castela.',
   'Nenhum dos dois reis tinha visto essas terras. E os milhões de pessoas que já viviam nelas nunca souberam do acordo.'
  ],
  cam: [-30, 12, 1.15], hl: ['PRT', 'ESP'],
  lines: [TL],
  marks: [{ p: [-5.0, 41.52], n: 'Tordesilhas', k: 'star', at: 'r' }]
 },
 {
  tt: 1479, y: '1479', t: 'Dois vizinhos de olho no mar',
  p: [
   'No século XV, a Europa queria [[especiarias|temperos como pimenta, cravo, canela e noz-moscada, vindos da Ásia]]. Elas davam sabor, ajudavam a conservar a comida e serviam de remédio, por isso valiam quase como ouro. Mas chegavam por terra, passando pelas mãos de muitos mercadores, e cada um cobrava a sua parte.',
   'Portugal, um reino pequeno virado para o mar, apostou num caminho por água até a Ásia. Durante décadas, seus navios desceram a costa da África, cabo por cabo. Em 1488, Bartolomeu Dias chegou à ponta sul do continente.',
   'Castela, o vizinho maior, também queria o mar. Depois de uma guerra, os dois assinaram em 1479 o Tratado de Alcáçovas: as ilhas Canárias ficavam com Castela, e o mar ao sul delas, com Portugal. Parecia resolvido.'
  ],
  box: { t: 'Castela e Espanha', p: 'Castela era o maior reino da Península Ibérica, ao lado de Portugal. Em 1469, a futura rainha Isabel de Castela casou com Fernando, herdeiro do reino de Aragão. A união dos dois reinos deu origem à Espanha. Por isso, neste conto, Castela é praticamente a Espanha.' },
  cam: [-6, 3, 1.18], hl: ['PRT', 'ESP'],
  zones: [{ poly: [[-19, 29.6], [-13, 29.6], [-13, 27.3], [-19, 27.3]], n: 'Canárias', lab: [-15.5, 29.4] }],
  lines: [
   { k: 's', n: 'Navegações portuguesas', at: .5, p: [[-9.14, 38.72], [-16.9, 32.6], [-17.5, 21], [-23.5, 15], [-17.5, 9], [-1.2, 4.9], [9.5, 2], [12, -6], [13, -16], [15.5, -27], [18.5, -34.4]] },
   { k: 'm', n: 'Alcáçovas: ao sul, Portugal', arrow: false, np: [-47, 27.3], p: [[-60, 27.3], [-13.5, 27.3]] }
  ],
  marks: [{ p: [-9.14, 38.72], n: 'Lisboa', k: 'cap', at: 'l' }, { p: [18.47, -34.36], n: 'Bartolomeu Dias, 1488', k: 'city', at: 'l' }]
 },
 {
  tt: 1492.6, y: '1492–1493', t: 'Colombo volta pelo caminho errado',
  p: [
   'Cristóvão Colombo, um navegador italiano, tinha uma ideia ousada: chegar à Ásia navegando sempre para oeste. Que a Terra era redonda, os sábios da época já sabiam. O erro de Colombo foi achar que ela era bem menor, e a Ásia, bem mais perto. Portugal recusou o plano. Os reis de Castela aceitaram.',
   'Ele saiu do porto de Palos em agosto de 1492. Em 12 de outubro, chegou a uma ilha das Bahamas, onde vivia o povo taíno. Achou que estava na Ásia. Na verdade, tinha chegado a um continente que os europeus não conheciam: a América.',
   'Na volta, uma tempestade empurrou seu navio para Lisboa. O rei de Portugal, Dom João II, recebeu Colombo e disse que as novas terras eram suas, por causa de Alcáçovas. Castela discordou. Quem ia decidir?'
  ],
  cam: [-42, 26, 1.55], hl: ['PRT', 'ESP'],
  lines: [
   { k: 'r', n: 'Ida, 1492', at: .55, p: [[-6.89, 37.23], [-17.24, 28.09], [-45, 26.5], [-74.5, 24.05]] },
   { k: 'r', n: 'Volta, 1493', at: .45, d: .25, p: [[-72, 19.9], [-50, 32], [-25.2, 37.0], [-9.14, 38.72]] }
  ],
  marks: [{ p: [-6.89, 37.23], n: 'Palos', k: 'city', at: 'b' }, { p: [-74.5, 24.05], n: 'Bahamas, 12 out. 1492', k: 'star', at: 'b' }, { p: [-9.14, 38.72], n: 'Lisboa', k: 'cap', at: 'l' }],
  img: [{ f: 'img/tordesilhas/colombo.jpg', c: 'A chegada de Colombo à América, numa pintura de 1862, quase 370 anos depois. Ele está ajoelhado, de vermelho, erguendo a bandeira dos reis de Castela. À esquerda, os taínos observam escondidos. Ninguém sabe ao certo como era o rosto dele: não há nenhum retrato confirmado feito em vida.', a: 'Dióscoro Puebla, _Primer desembarco de Cristóbal Colón en América_, 1862 · Museo del Prado, Madri · domínio público, via Wikimedia Commons' }]
 },
 {
  tt: 1493.35, y: '1493', t: 'O papa risca a primeira linha',
  p: [
   'Na Europa daquela época, quase todos os reinos eram católicos, e o papa, chefe da Igreja em Roma, era visto como uma autoridade acima dos reis. Castela correu até ele. O papa Alexandre VI, nascido no reino de Valência, hoje parte da Espanha, ficou do lado de Castela.',
   'Em maio de 1493, ele publicou uma [[bula|documento oficial assinado pelo papa]] chamada _Inter caetera_. Ela traçava uma linha de norte a sul, a cem [[léguas|antiga medida de distância; uma légua dava uns 6 km]] (cerca de 600 km) a oeste das ilhas dos Açores e de Cabo Verde. O que fosse encontrado além dela seria de Castela.',
   'Para Portugal, era um desastre: a linha passava tão perto da África que tirava dos portugueses quase todo o oceano. Dom João II não aceitou. Mas, em vez de guerra, propôs negociar direto com Castela.'
  ],
  img: [{ f: 'img/tordesilhas/alexandre.jpg', c: 'O papa Alexandre VI, num retrato do século XVI. No alto está escrito, em latim, "Alexandre VI, Sumo Pontífice", o título do chefe da Igreja.', a: "Cristofano dell'Altissimo, século XVI · domínio público, via Wikimedia Commons" }],
  cam: [-30, 15, 1.5], hl: ['PRT', 'ESP'],
  lines: [{ k: 'm', n: 'Bula de 1493: 100 léguas (aprox.)', arrow: false, at: .3, p: [[-38, 60], [-38, -50]] }],
  marks: [{ p: [12.45, 41.9], n: 'Roma', k: 'church', at: 'r' }, { p: [-27.5, 38.6], n: 'Açores', k: 'city', at: 'r' }, { p: [-23.6, 15.1], n: 'Cabo Verde', k: 'city', at: 'r' }]
 },
 {
  tt: 1494.43, y: '7 jun. 1494', t: 'O Tratado de Tordesilhas',
  p: [
   'Em 7 de junho de 1494, na cidade castelhana de Tordesilhas, representantes dos dois reinos assinaram o acordo. A linha andou para oeste: em vez de cem, ficaria a 370 léguas de Cabo Verde, uns 2 mil km, quase a distância entre São Paulo e Recife. A regra continuava: a leste, Portugal; a oeste, Castela.',
   'Por que Portugal insistiu tanto nas 270 léguas a mais? Para chegar ao sul da África, seus navios faziam uma grande curva para oeste no meio do Atlântico, atrás de ventos favoráveis. Com a linha perto demais, esse caminho ficava ameaçado.',
   'Alguns historiadores suspeitam que Portugal já sabia de terras a oeste. Não há prova. Mas foi graças a essas léguas que um pedaço da América do Sul ficou do lado português.'
  ],
  img: [{ f: 'img/tordesilhas/tratado.jpg', c: 'A primeira página do tratado, escrita à mão em castelhano. No alto, ela começa com "En el nombre de Dios todo poderoso" (em nome de Deus todo-poderoso). No meio, em letras maiores, aparecem os reis de Castela: "Don Fernando y doña Ysabel".', a: 'Manuscrito de 1494, exemplar da Biblioteca Nacional de Portugal, Lisboa · foto de Joserebelo · domínio público, via Wikimedia Commons' }],
  q: { t: 'Que se trace e assinale pelo dito mar Oceano uma raia ou linha direita de polo a polo (...) a trezentas e setenta léguas das ilhas de Cabo Verde, para a parte do poente.', a: 'Tratado de Tordesilhas, 1494 (tradução livre)' },
  cam: [-32, 8, 1.45], hl: ['PRT', 'ESP'],
  lines: [
   { k: 'm', n: 'Bula de 1493: 100 léguas (aprox.)', arrow: false, at: .3, p: [[-38, 60], [-38, -50]] },
   { k: 'm', n: '+270 léguas', p: [[-38.5, 14], [-48, 14]], d: .3 },
   TL
  ],
  marks: [{ p: [-5.0, 41.52], n: 'Tordesilhas', k: 'star', at: 'r' }, { p: [-23.6, 15.1], n: 'Cabo Verde', k: 'city', at: 'r' }]
 },
 {
  tt: 1494.6, y: '1494–1495', t: 'Onde fica a linha?',
  p: [
   'O tratado tinha um defeito: ninguém sabia onde a linha ficava de verdade. Ele não dizia de qual das ilhas de Cabo Verde começar a contar, e cada reino media a légua de um jeito.',
   'Pior: não havia como medir a [[longitude|a posição de um lugar na direção leste-oeste]] no mar. Pela altura do Sol, um piloto sabia o quanto estava ao norte ou ao sul. Mas, para saber o quanto tinha andado para leste ou oeste, precisaria de um relógio muito preciso, que só seria inventado no século XVIII.',
   'O tratado previa uma expedição de pilotos e astrônomos para marcar a linha. Ela nunca saiu. Hoje, as estimativas a colocam entre 46° e 50° oeste, e os livros costumam desenhá-la passando perto de Belém, no Pará, e de Laguna, em Santa Catarina.'
  ],
  img: [{ f: 'img/tordesilhas/cantino.jpg', c: 'O planisfério de Cantino (1502), o mapa mais antigo que sobrou com a linha de Tordesilhas. Repare na linha vertical que corta o Atlântico e passa pela ponta do Brasil. O mapa foi levado escondido de Lisboa para a Itália.', a: 'Autor português desconhecido, 1502 · Biblioteca Estense, Módena · domínio público, via Wikimedia Commons' }],
  cam: [-48.6, -11, 2.6],
  zones: [{ poly: [[-50, 6], [-46, 6], [-46, -35], [-50, -35]], n: 'Faixa das estimativas (46° a 50° O)', lab: [-48.3, 8.5] }],
  lines: [TL],
  marks: [{ p: [-48.48, -1.45], n: 'Belém', k: 'city', at: 'r' }, { p: [-48.78, -28.48], n: 'Laguna', k: 'city', at: 'r' }]
 },
 {
  tt: 1500.3, y: '22 abr. 1500', t: 'Cabral chega do lado certo',
  p: [
   'Seis anos depois do tratado, em março de 1500, 13 navios saíram de Lisboa rumo à Índia, sob o comando de um nobre português, Pedro Álvares Cabral. Como de costume, a frota fez a grande curva para oeste no Atlântico. Em 22 de abril, os marinheiros avistaram um monte, que chamaram de Pascoal, no sul da atual Bahia.',
   'Ali viviam os tupiniquins, que vieram até a praia ver os estrangeiros. O escrivão da frota, Pero Vaz de Caminha, contou tudo numa carta ao novo rei de Portugal, Dom Manuel.',
   'A terra ficava a leste da linha: pelo tratado, era de Portugal. Dez dias depois, a frota seguiu para a Índia, contornando a África. A terra nova parecia só uma parada no caminho.'
  ],
  q: { t: 'Águas são muitas, infindas. E em tal maneira é graciosa que, querendo-a aproveitar, dar-se-á nela tudo.', a: 'Pero Vaz de Caminha, carta ao rei Dom Manuel, 1º de maio de 1500' },
  cam: [-22, -8, 1.25], hl: ['PRT'],
  lines: [
   { k: 's', n: 'Frota de Cabral', at: .35, p: [[-9.14, 38.72], [-15.5, 28], [-24, 15], [-30, -2], [-39.0, -16.4]] },
   { k: 's', d: .35, p: [[-39.0, -16.4], [-20, -30], [18.5, -36], [40, -15], [55, 5], [75.78, 11.25]] },
   TL
  ],
  marks: [{ p: [-39.0, -16.4], n: 'Monte Pascoal, 22 abr. 1500', k: 'star', at: 'l' }, { p: [-9.14, 38.72], n: 'Lisboa', k: 'cap', at: 'r' }, { p: [75.78, 11.25], n: 'Calicute (Índia)', k: 'city', at: 'r' }]
 },
 {
  tt: 1529.3, y: '1529', t: 'E do outro lado do mundo?',
  p: [
   'Uma linha de polo a polo dá a volta inteira na Terra. Então, do outro lado do planeta, onde ela passava? Bem perto das ilhas Molucas, as ilhas das especiarias, o grande prêmio que os dois reinos disputavam.',
   'Em 1521, a expedição de Fernão de Magalhães, um navegador português a serviço de Castela, chegou às Molucas pelo outro lado, depois de atravessar o oceano Pacífico. Os dois reinos disseram que as ilhas eram suas.',
   'Em 1529, no Tratado de Saragoça, Castela vendeu a Portugal seus direitos sobre as Molucas por 350 mil [[ducados|moedas de ouro usadas na Europa da época]], e uma segunda linha foi traçada no Pacífico. Mesmo assim, anos depois, a Espanha ocupou as Filipinas, que ficavam do lado português.'
  ],
  cam: [138, 5, 1.6],
  lines: [{ k: 'd', n: 'Linha de Saragoça, 1529 (aprox.)', arrow: false, at: .35, p: [[144.5, 50], [144.5, -45]] }],
  marks: [{ p: [127.38, 0.79], n: 'Molucas', k: 'star', at: 'l' }, { p: [120.98, 14.6], n: 'Filipinas (espanholas)', k: 'city', at: 'l' }]
 },
 {
  tt: [1555, 1654], y: '1555–1654', t: 'Quem ficou de fora',
  p: [
   'O tratado só valia para quem o assinou. França, Inglaterra e Holanda nunca o aceitaram. O rei da França, Francisco I, teria perguntado onde estava a cláusula do testamento de Adão que o deixava fora da partilha do mundo.',
   'Os franceses tentaram se fixar no Rio de Janeiro e no Maranhão. Os holandeses, atraídos pelo açúcar, dominaram boa parte do Nordeste a partir de Recife por 24 anos. Todos acabaram expulsos, por tropas que reuniam portugueses, indígenas e africanos.',
   'E houve quem nunca foi perguntado: os povos indígenas, que viviam naquelas terras havia milhares de anos. Para eles, a linha não significava nada, até o dia em que os colonos chegaram.'
  ],
  cam: [-42, -13, 3.2], hl: ['BRA'],
  lines: [TL],
  marks: [{ p: [-44.3, -2.53], n: 'São Luís: França Equinocial (1612–1615)', k: 'battle', at: 'r' }, { p: [-34.88, -8.05], n: 'Recife: domínio holandês (1630–1654)', k: 'battle', at: 'l' }, { p: [-43.17, -22.91], n: 'Rio: França Antártica (1555–1567)', k: 'battle', at: 'r' }]
 },
 {
  tt: [1580, 1750], y: '1580–1750', t: 'A linha anda para oeste',
  p: [
   'Em 1580, o rei de Portugal morreu sem deixar herdeiro, e o rei da Espanha, Filipe II, herdou também a coroa portuguesa. Durante 60 anos, na chamada União Ibérica, os dois reinos tiveram o mesmo rei, e a linha quase perdeu o sentido.',
   'Desde então, e por mais de um século, os [[bandeirantes|grupos armados que saíam de São Paulo para explorar o interior]] avançaram para oeste. Caçavam indígenas para escravizar e procuravam ouro e pedras preciosas. Atrás deles surgiram vilas como Cuiabá e Vila Boa de Goiás, muito além da linha.',
   'Em 1750, o Tratado de Madri substituiu o de Tordesilhas. O diplomata Alexandre de Gusmão, nascido em Santos, defendeu uma regra simples: a terra fica com quem a ocupa. Com ela, o Brasil ganhou um contorno parecido com o de hoje.'
  ],
  img: [{ f: 'img/tordesilhas/bandeirantes.jpg', c: 'O bandeirante Domingos Jorge Velho (à frente), numa pintura feita em 1903, mais de 200 anos depois. Repare nas armas: pistola, faca, espada e espingarda. As bandeiras eram expedições de guerra, não só de exploração.', a: 'Benedito Calixto, _Domingos Jorge Velho e o loco-tenente Antônio Fernandes de Abreu_, 1903 · Museu Paulista · domínio público, via Wikimedia Commons' }],
  cam: [-53, -14, 2.4], hl: ['BRA'],
  lines: [
   TL,
   { k: 's', n: 'Bandeiras (ilustrativo)', at: .55, p: [[-46.63, -23.55], [-50.5, -20.5], [-54.5, -17.5], [-56.1, -15.6]] },
   { k: 's', d: .2, p: [[-46.63, -23.55], [-48.5, -19.5], [-50.1, -15.9]] }
  ],
  marks: [{ p: [-46.63, -23.55], n: 'São Paulo', k: 'city', at: 'r' }, { p: [-56.1, -15.6], n: 'Cuiabá (1719)', k: 'city', at: 'l' }, { p: [-50.14, -15.93], n: 'Vila Boa de Goiás (1727)', k: 'city', at: 'r' }]
 },
 {
  kind: 'epi', y: 'hoje', t: 'O que sobrou da linha',
  p: [
   'Agora dá para responder. O Brasil fala português porque a linha de Tordesilhas pôs a ponta leste da América do Sul do lado de Portugal, e foi ali que os portugueses chegaram e se instalaram. As terras a oeste foram colonizadas pela Espanha, e por isso os vizinhos falam espanhol.',
   'Mas o Brasil de hoje é muito maior que a parte portuguesa do tratado: pelas estimativas mais usadas, só cerca de um terço dele fica a leste da linha. O resto foi ocupado depois, muitas vezes à força, e reconhecido no Tratado de Madri.',
   'A linha nunca foi marcada no chão. Mesmo assim, deixou uma ideia que dura até hoje: a de que fronteiras podem ser decididas num papel, longe de quem vive nas terras divididas.'
  ],
  quiz: [
   { q: 'O que o Tratado de Tordesilhas dividia?', o: ['As terras da Europa entre Portugal e Castela', 'As terras já encontradas e as que ainda seriam encontradas fora da Europa', 'A fronteira entre o Brasil e a Argentina'], a: 1, e: 'A linha dividia o mundo fora da Europa: a leste, para Portugal; a oeste, para Castela. Quase tudo ainda era desconhecido pelos europeus.' },
   { q: 'Por que ninguém sabia exatamente por onde a linha passava?', o: ['Não havia jeito confiável de medir a longitude no mar', 'O papa escondeu o mapa original', 'A linha mudava de lugar todo ano'], a: 0, e: 'Sem relógios precisos, não dava para medir a posição leste-oeste no mar. E o tratado nem dizia de qual ilha de Cabo Verde contar as léguas.' },
   { q: 'Por que o Brasil atual é muito maior do que o lado português da linha?', o: ['Portugal comprou as terras da Espanha em 1494', 'A linha foi apagada pelo papa em 1500', 'Os colonos ocuparam o interior, e o Tratado de Madri aceitou que a terra fica com quem a ocupa'], a: 2, e: 'Bandeirantes e colonos avançaram muito além da linha. Em 1750, o Tratado de Madri reconheceu essa ocupação.' }
  ],
  cam: [-50, -15, 2.5], hl: ['BRA'],
  lines: [TL]
 }
 ]
},
{
 id: 'canudos', cover: 'img/capas/canudos.jpg', thumb: 'img/capas/canudos-p.jpg', group: 'Brasil', y0: 1893,
 title: 'Canudos: a cidade de Belo Monte',
 period: '1893–1897',
 place: 'Sertão da Bahia',
 lead: 'Uma comunidade religiosa de sertanejos pobres cresceu até virar uma das maiores cidades da Bahia. A República mandou quatro expedições militares para destruí-la.',
 legend: { s: 'Conselheiro e os sertanejos', r: 'Tropas da República', w: 'Rio', m: 'Trajeto' },
 sources: 'Euclides da Cunha, _Os Sertões_ (1902); José Calasans, estudos sobre Canudos; Walnice Nogueira Galvão, _No calor da hora_; Robert M. Levine, _O sertão prometido_. Números de população e de mortos são estimativas e variam entre os autores. Fotos: Flávio de Barros, fotógrafo do Exército em 1897, e outros autores, em domínio público no Wikimedia Commons.',
 steps: [
 {
  kind: 'intro', y: '1897', t: 'O “estado paralelo” que não era um estado',
  p: [
   'No fim do século XIX, no meio do sertão da Bahia, surgiu uma cidade que chegou a ter entre 10 e 25 mil habitantes, conforme a estimativa. Seus moradores a chamavam de Belo Monte; o resto do país, de Canudos.',
   'Ela não tinha exército regular nem declarou independência, e mesmo assim o governo mandou quatro expedições militares contra ela. É a história que muita gente conhece como o “estado paralelo” de Antônio Conselheiro. Vamos ver o que aconteceu de verdade.'
  ],
  cam: [-44, -13, 2.4], hl: ['BA'],
  marks: [{ p: [-39.15, -9.95], n: 'Canudos', k: 'star', at: 'r' }, { p: [-43.17, -22.91], n: 'Rio de Janeiro, capital', k: 'cap', at: 'r' }]
 },
 {
  tt: [1830, 1893], y: '1830–1893', t: 'O peregrino de túnica azul',
  p: [
   'Antônio Vicente Mendes Maciel nasceu em 1830 em Quixeramobim, no Ceará. Foi caixeiro, professor e rábula (advogado sem diploma). Depois de uma vida de perdas, passou a andar pelos sertões como beato, de barba longa, túnica azul e cajado.',
   'Durante cerca de vinte anos percorreu o Ceará, Pernambuco, Sergipe e a Bahia reconstruindo igrejas, capelas, cemitérios e açudes, sempre seguido por fiéis. O povo o chamava de Conselheiro pelos conselhos que dava.'
  ],
  cam: [-39.2, -8.4, 6], hl: ['CE', 'PE', 'SE', 'BA'],
  lines: [{ k: 's', n: 'Andanças (trajeto ilustrativo)', p: [[-39.29, -5.20], [-39.6, -6.6], [-38.6, -8.0], [-37.7, -9.4], [-37.6, -10.6], [-38.23, -11.31], [-38.6, -10.7]] }],
  marks: [{ p: [-39.29, -5.20], n: 'Quixeramobim (CE), 1830', k: 'city', at: 'r' }, { p: [-38.23, -11.31], n: 'Itapicuru (BA)', k: 'city', at: 'r' }]
 },
 {
  tt: [1888.36, 1890.1], y: '1888–1890', t: 'Um país que mudou de regime',
  p: [
   'Enquanto o Conselheiro peregrinava, o país mudou. Em 13 de maio de 1888 a Lei Áurea aboliu a escravidão, sem nenhuma política de terra, trabalho ou escola para os libertos. Um ano e meio depois, em 15 de novembro de 1889, militares no Rio de Janeiro derrubaram o imperador e proclamaram a República.',
   'A República separou a Igreja do Estado e criou o casamento civil (1890). Para muitos católicos do interior, isso soava como ataque à fé. No sertão nordestino, castigado pela Grande Seca de 1877–1879, quem mandava eram os coronéis donos de terra, e a maioria das pessoas vivia na pobreza.'
  ],
  cam: [-41.5, -12, 3.6], hl: ['BA', 'SE', 'PE', 'AL', 'PB', 'RN', 'CE', 'PI'],
  zones: [{ c: [-40, -8.6], r: 3.6, n: 'Sertão nordestino (aproximado)' }],
  marks: [{ p: [-43.17, -22.91], n: 'Rio de Janeiro: proclamação da República', k: 'cap', at: 'r' }]
 },
 {
  tt: 1893.3, y: '1893', t: 'Os editais queimados',
  p: [
   'Com a República, os municípios da Bahia passaram a cobrar novos impostos. Em 1893, na vila de Bom Conselho (hoje Cícero Dantas), o Conselheiro e seus seguidores arrancaram e queimaram os editais de cobrança em praça pública.',
   'Uma tropa policial enviada atrás deles foi derrotada em Masseté. O grupo então seguiu para o norte, até uma fazenda abandonada chamada Canudos, à beira do rio Vaza-Barris. Ali o Conselheiro fundou Belo Monte.'
  ],
  cam: [-38.85, -10.3, 40], hl: ['BA'],
  lines: [
   { k: 'w', n: 'Rio Vaza-Barris (traçado aproximado)', at: .92, arrow: false, p: [[-39.75, -9.75], [-39.4, -9.88], [-39.15, -9.96], [-38.8, -10.12], [-38.45, -10.35], [-38.0, -10.62], [-37.55, -10.85], [-37.17, -11.08]] },
   { k: 's', n: 'Rumo a Canudos', d: .2, np: [-38.98, -10.42], p: [[-38.38, -10.60], [-38.75, -10.3], [-39.15, -9.95]] }
  ],
  marks: [{ p: [-38.38, -10.60], n: 'Bom Conselho', k: 'city', at: 'r' }, { p: [-39.15, -9.95], n: 'Belo Monte (Canudos)', k: 'star', at: 't' }]
 },
 {
  tt: [1893.5, 1896.8], y: '1893–1896', t: 'Belo Monte',
  p: [
   'A cidade cresceu depressa, com milhares de casas de taipa em ruelas estreitas e duas igrejas. Chegavam vaqueiros, ex-escravizados, indígenas kiriri e kaimbé e famílias pobres de todo o sertão. A terra era trabalhada em comum, a cachaça e a prostituição eram proibidas e havia comércio com as vilas vizinhas.',
   'Para os fazendeiros da região, Belo Monte era um problema: tirava deles mão de obra barata. Para a Igreja oficial, um beato fora do controle. Para os republicanos, um foco de monarquistas.'
  ],
  box: { t: 'Era mesmo um estado paralelo?', p: 'Belo Monte tinha regras próprias e não reconhecia a autoridade da República. Mas nunca declarou independência, não tinha um projeto de país nem tentou se expandir. A imagem de uma ameaça monarquista armada foi construída por jornais e políticos de Salvador e do Rio. Hoje os historiadores a descrevem como uma comunidade religiosa de sertanejos.' },
  img: [
   { f: 'img/canudos/village.jpg', c: 'Casas de taipa em Belo Monte, numa das raras fotos da cidade.', a: 'Autor desconhecido, fim do século XIX · domínio público, via Wikimedia Commons' },
   { f: 'img/canudos/planta.jpg', c: 'Planta do arraial desenhada pelo coronel Siqueira Menezes em 1897. O rio Vaza-Barris contorna a cidade; embaixo fica o Morro da Favela.', a: 'Siqueira Menezes, 1897 · domínio público, via Wikimedia Commons' }
  ],
  cam: [-39.15, -9.958, 1300], hl: ['BA'],
  zones: [{ c: [-39.15, -9.95], r: .022, n: 'Belo Monte (ilustração, área aproximada)', town: 1 }],
  lines: [{ k: 'w', n: 'Rio Vaza-Barris', at: .15, arrow: false, p: [[-39.22, -9.948], [-39.19, -9.962], [-39.15, -9.976], [-39.11, -9.986], [-39.07, -9.998]] }],
  marks: [{ p: [-39.153, -9.952], n: 'Igreja de Santo Antônio', k: 'church', at: 'l' }, { p: [-39.147, -9.953], n: 'Igreja Nova (Bom Jesus)', k: 'church', at: 'r' }]
 },
 {
  tt: 1896.88, y: 'nov. 1896', t: 'A madeira que não chegou',
  p: [
   'Belo Monte encomendou e pagou madeira em Juazeiro para terminar a igreja nova, mas ela não foi entregue. Correu o boato de que os conselheiristas viriam buscá-la à força. O juiz de Juazeiro pediu tropas ao governador da Bahia.',
   'Cerca de cem soldados, sob o comando do tenente Manuel da Silva Pires Ferreira, partiram rumo a Canudos. Na madrugada de 21 de novembro de 1896, em Uauá, foram surpreendidos por sertanejos que avançavam rezando e carregando cruzes. A tropa recuou. Era a primeira expedição, e a primeira derrota.'
  ],
  cam: [-39.8, -9.68, 42], hl: ['BA'],
  lines: [
   { k: 'r', n: '1ª expedição: cerca de 100 soldados', p: [[-40.50, -9.41], [-40.0, -9.6], [-39.48, -9.84]] },
   { k: 's', n: 'Sertanejos', d: .35, np: [-39.33, -10.04], p: [[-39.15, -9.95], [-39.45, -9.86]] }
  ],
  marks: [{ p: [-40.50, -9.41], n: 'Juazeiro', k: 'city', at: 't' }, { p: [-39.48, -9.84], n: 'Uauá', k: 'battle', at: 't' }, { p: [-39.15, -9.95], n: 'Canudos', k: 'star', at: 'r' }]
 },
 {
  tt: 1897.04, y: 'jan. 1897', t: 'A emboscada do Cambaio',
  p: [
   'A segunda expedição veio maior: uns 550 soldados, com canhões, comandados pelo major Febrônio de Brito. A tropa seguiu de trem até Queimadas e de lá a pé, passando por Monte Santo.',
   'Na serra do Cambaio, em janeiro de 1897, os sertanejos conheciam cada pedra e cada trilha da caatinga. Atacaram de surpresa e a expedição, sem munição e sem comida, teve de voltar.'
  ],
  cam: [-39.4, -10.45, 38], hl: ['BA'],
  lines: [{ k: 'r', n: '2ª expedição: cerca de 550 soldados', at: .22, p: [[-39.63, -10.98], [-39.33, -10.44], [-39.24, -10.15]] }],
  marks: [{ p: [-39.63, -10.98], n: 'Queimadas (fim da ferrovia)', k: 'city', at: 'r' }, { p: [-39.33, -10.44], n: 'Monte Santo', k: 'city', at: 'r' }, { p: [-39.24, -10.15], n: 'Serra do Cambaio (aprox.)', k: 'battle', at: 'r' }, { p: [-39.15, -9.95], n: 'Canudos', k: 'star', at: 'r' }]
 },
 {
  tt: 1897.2, y: 'mar. 1897', t: 'A queda de Moreira César',
  p: [
   'O governo federal então mandou o coronel Antônio Moreira César, famoso pela repressão violenta à Revolução Federalista em Santa Catarina. Eram cerca de 1.300 homens, com artilharia.',
   'Em 3 de março de 1897 ele lançou um ataque direto contra a cidade. Nas ruelas, os soldados se perderam e foram atacados de todos os lados. Moreira César foi ferido de morte; a tropa fugiu e deixou para trás armas e munição, que acabaram nas mãos dos sertanejos.',
   'A derrota causou choque no país. No Rio, multidões depredaram jornais monarquistas, acusados de apoiar Canudos.'
  ],
  img: [{ f: 'img/canudos/combate.jpg', c: 'A morte do capitão Salomão da Rocha, defendendo um canhão na retirada da terceira expedição. Gravura publicada no Rio de Janeiro em 1897, pelo lado do governo: os sertanejos aparecem como _fanáticos_.', a: 'Angelo Agostini, revista _Don Quixote_ nº 82, 1897 · domínio público, via Wikimedia Commons' }],
  cam: [-39.26, -10.2, 48], hl: ['BA'],
  lines: [{ k: 'r', n: '3ª expedição: cerca de 1.300 soldados', p: [[-39.33, -10.44], [-39.3, -10.2], [-39.17, -9.98]] }],
  marks: [{ p: [-39.33, -10.44], n: 'Monte Santo', k: 'city', at: 'r' }, { p: [-39.15, -9.95], n: 'Canudos: derrota da 3ª expedição', k: 'battle', at: 'r' }]
 },
 {
  tt: [1897.45, 1897.76], y: 'jun.–out. 1897', t: 'A quarta expedição',
  p: [
   'Agora era uma guerra nacional. Batalhões de vários estados chegaram por mar a Salvador e seguiram de trem até Queimadas. Sob o comando do general Artur Oscar, avançaram duas colunas: uma por Monte Santo e outra partindo de Sergipe, por Jeremoabo.',
   'Ao todo, cerca de 10 mil soldados cercaram Belo Monte. O próprio ministro da Guerra, o marechal Carlos Machado Bittencourt, foi a Monte Santo organizar o abastecimento. Os canhões bombardearam as igrejas por semanas.'
  ],
  img: [{ f: 'img/canudos/batalhao.jpg', c: 'O 40º Batalhão de Infantaria, vindo do Pará, no acampamento diante de Canudos. Vieram tropas de quase todo o país.', a: 'Flávio de Barros, 1897 · domínio público, via Wikimedia Commons' }],
  cam: [-38.6, -11.3, 13], hl: ['BA', 'SE'],
  lines: [
   { k: 'm', n: 'Por mar, de outros estados', p: [[-38.6, -16.5], [-38.75, -14.6], [-38.5, -12.97]] },
   { k: 'r', n: 'Ferrovia até Queimadas', d: .15, p: [[-38.5, -12.97], [-38.95, -12.25], [-39.63, -10.98]] },
   { k: 'r', n: '1ª coluna', d: .35, np: [-39.85, -10.3], p: [[-39.63, -10.98], [-39.33, -10.44], [-39.17, -9.98]] },
   { k: 'r', n: '2ª coluna', d: .35, np: [-38.1, -10.75], p: [[-37.07, -10.91], [-38.47, -10.07], [-39.13, -9.96]] }
  ],
  marks: [{ p: [-38.5, -12.97], n: 'Salvador', k: 'cap', at: 'r' }, { p: [-39.63, -10.98], n: 'Queimadas', k: 'city', at: 'l' }, { p: [-39.33, -10.44], n: 'Monte Santo', k: 'city', at: 'l' }, { p: [-37.07, -10.91], n: 'Aracaju', k: 'cap', at: 'r' }, { p: [-38.47, -10.07], n: 'Jeremoabo', k: 'city', at: 'r' }, { p: [-39.15, -9.95], n: 'Canudos', k: 'star', at: 't' }]
 },
 {
  tt: 1897.76, y: '5 out. 1897', t: 'Canudos não se rendeu',
  p: [
   'Antônio Conselheiro morreu em 22 de setembro de 1897, provavelmente de disenteria. A resistência continuou casa por casa por mais duas semanas.',
   'Muitos prisioneiros foram degolados depois de se render. Mulheres e crianças foram levadas e algumas, distribuídas como criadas. A cidade foi incendiada. As estimativas falam em até 25 mil mortos, somando sertanejos e soldados. A cabeça do Conselheiro foi cortada e levada a Salvador para ser examinada por médicos.'
  ],
  q: { t: 'Canudos não se rendeu. Exemplo único em toda a história, resistiu até ao esgotamento completo. (...) Eram quatro apenas: um velho, dois homens feitos e uma criança, na frente dos quais rugiam raivosamente cinco mil soldados.', a: 'Euclides da Cunha, Os Sertões (1902)' },
  img: [{ f: 'img/canudos/prisioneiros.jpg', c: 'Mulheres e crianças sobreviventes, presas pelo Exército no fim da guerra. Ao fundo, os soldados.', a: 'Flávio de Barros, fotógrafo da 4ª expedição, 1897 · domínio público, via Wikimedia Commons' }],
  cam: [-39.15, -9.958, 1300], hl: ['BA'],
  zones: [{ c: [-39.15, -9.95], r: .022, n: 'Belo Monte incendiada (ilustração)', town: 2 }],
  lines: [{ k: 'w', n: 'Rio Vaza-Barris', at: .15, arrow: false, p: [[-39.22, -9.948], [-39.19, -9.962], [-39.15, -9.976], [-39.11, -9.986], [-39.07, -9.998]] }],
  marks: [{ p: [-39.15, -9.952], n: 'Último reduto, 5 de outubro', k: 'battle', at: 'r' }]
 },
 {
  kind: 'epi', y: '1897–hoje', t: 'O que ficou de Canudos',
  p: [
   'Euclides da Cunha cobriu o fim da guerra para o jornal _O Estado de S. Paulo_. Em 1902 publicou _Os Sertões_, um dos livros fundamentais do Brasil, que mudou a forma como o litoral via o sertão: “O sertanejo é, antes de tudo, um forte.”',
   'Soldados que voltaram ao Rio, à espera do soldo, ocuparam o morro da Providência e o apelidaram de Morro da Favela, nome de um morro perto de Canudos coberto pela planta favela. Daí vem a palavra “favela”.',
   'Em 1969 o açude de Cocorobó inundou as ruínas da cidade, que reaparecem nas secas. Hoje a região abriga o Parque Estadual de Canudos.'
  ],
  img: [{ f: 'img/canudos/ruinas.jpg', c: 'Ruínas da Igreja Nova (Bom Jesus), derrubada pelos canhões em 1897. Hoje o lugar está sob as águas do açude de Cocorobó.', a: 'Flávio de Barros, 1897 · domínio público, via Wikimedia Commons' }],
  cam: [-42.5, -15.5, 3.4],
  lines: [{ k: 'r', n: 'Soldados voltam ao Rio', p: [[-39.15, -9.95], [-39.63, -10.98], [-38.5, -12.97], [-38.3, -14.8], [-38.6, -17.9], [-40.1, -21.4], [-41.9, -23.2], [-43.19, -22.90]] }],
  marks: [{ p: [-39.15, -9.95], n: 'Canudos, sob o açude de Cocorobó', k: 'star', at: 'r' }, { p: [-43.19, -22.90], n: 'Morro da Providência: a primeira “favela”', k: 'city', at: 'r' }, { p: [-46.63, -23.55], n: 'São Paulo: O Estado de S. Paulo', k: 'city', at: 'l' }]
 }
 ]
}
];

/* Próximos contos: aparecem na lista como "Em breve", com uma miniatura do mapa.
   at: [lon, lat] do alfinete e centro da miniatura; zoom: escala da miniatura; route: linhas opcionais */
window.STORIES_SOON = [
 /* Brasil */
 { id: 'bandeirantes', cover: 'img/capas/bandeirantes.jpg', thumb: 'img/capas/bandeirantes-p.jpg', group: 'Brasil', y0: 1650, title: 'Bandeiras: o Brasil anda para oeste', period: 'séculos XVII e XVIII', place: 'Interior do Brasil', at: [-46.6, -23.5], zoom: 420, route: [[[-46.6, -23.5], [-50, -19], [-54, -16], [-56.1, -15.6]], [[-46.6, -23.5], [-44.5, -20.5], [-43.5, -20.4]]],
   lead: 'Expedições que saíam de São Paulo atrás de indígenas para escravizar, ouro e pedras empurraram a fronteira muito além da linha de Tordesilhas.' },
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
