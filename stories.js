/* Contos do Atlas. Cada capítulo move a câmera e desenha camadas no mapa.
   cam: [longitude, latitude, zoom]
   hl: siglas de estados ou códigos de países em destaque
   zones: áreas circulares {c:[lon,lat], r: raio em graus, n: nome}
   lines: {p:[[lon,lat],...], k:'s' sertanejos | 'r' República | 'w' rio | 'm' rota neutra, n: rótulo, d: atraso 0..1, arrow:false}
   marks: {p:[lon,lat], n: nome, k:'city'|'star'|'battle'|'cap'|'church', at:'r'|'l'|'t'|'b'}
   zones também aceitam town: 1 (casinhas) ou 2 (cidade incendiada); lines aceitam at (0..1, posição do rótulo) ou np:[lon,lat]
   kind: 'intro' | 'epi' (ficam fora do eixo do tempo); tt: ano decimal ou [início, fim] para posicionar na linha do tempo
   img: [{f: 'img/arquivo.jpg', c: 'legenda', a: 'crédito'}]
   Em textos, _assim_ vira itálico. */
window.STORIES = [
{
 id: 'canudos',
 title: 'Canudos: a cidade de Belo Monte',
 period: '1893–1897',
 place: 'Sertão da Bahia',
 cover: 'img/canudos/village.jpg',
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
 { id: 'tordesilhas', title: 'Tordesilhas: o mundo dividido ao meio', period: '1494', place: 'Oceano Atlântico', at: [-46.6, -5], zoom: 230, route: [[[-46.6, 12], [-46.6, -35]]],
   lead: 'Portugal e Espanha traçaram uma linha no meio do Atlântico para dividir as terras que ainda iam descobrir. O Brasil nasceu do lado português dessa linha.' },
 { id: 'bandeirantes', title: 'Bandeiras: o Brasil anda para oeste', period: 'séculos XVII e XVIII', place: 'Interior do Brasil', at: [-46.6, -23.5], zoom: 420, route: [[[-46.6, -23.5], [-50, -19], [-54, -16], [-56.1, -15.6]], [[-46.6, -23.5], [-44.5, -20.5], [-43.5, -20.4]]],
   lead: 'Expedições que saíam de São Paulo atrás de indígenas para escravizar, ouro e pedras empurraram a fronteira muito além da linha de Tordesilhas.' },
 { id: 'inconfidencia', title: 'Inconfidência Mineira', period: '1789–1792', place: 'Minas Gerais', at: [-43.5, -20.4], zoom: 1500, route: [[[-43.5, -20.4], [-43.2, -22.9]]],
   lead: 'Em Vila Rica, uma conspiração contra os impostos sobre o ouro foi denunciada antes de começar. Tiradentes foi enforcado no Rio de Janeiro.' },
 { id: 'farroupilha', title: 'Revolução Farroupilha', period: '1835–1845', place: 'Rio Grande do Sul', at: [-51.2, -30.0], zoom: 1300,
   lead: 'Estancieiros gaúchos se rebelaram contra o Império, proclamaram a República Rio-Grandense e resistiram por dez anos.' },
 { id: 'paraguai', title: 'Guerra do Paraguai', period: '1864–1870', place: 'Bacia do Prata', at: [-57.6, -25.3], zoom: 900,
   lead: 'A maior guerra da história da América do Sul colocou Brasil, Argentina e Uruguai contra o Paraguai de Solano López.' },
 { id: 'brasilia', title: 'Brasília: uma capital no meio do mapa', period: '1956–1960', place: 'Planalto Central', at: [-47.9, -15.8], zoom: 700, route: [[[-43.2, -22.9], [-47.9, -15.8]]],
   lead: 'Como e por que o Brasil levou a capital do litoral para o cerrado, numa cidade erguida em poucos anos.' }
];
