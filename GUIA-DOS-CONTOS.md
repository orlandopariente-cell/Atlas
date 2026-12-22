# Guia de escrita dos contos

Este guia é o método fixo para escrever e revisar todos os contos do Atlas. Ele junta o que a pesquisa sobre aprendizagem e o jornalismo narrativo sabem sobre fazer alguém ler até o fim e lembrar depois. As fontes estão no final.

Antes de publicar um conto, passe pela [lista de verificação](#lista-de-verificação).

---

## 1. Para quem escrevemos: o leitor leigo

**Regra principal: o leitor não sabe nada.** Não conhece o período, os personagens, os lugares, as palavras da época nem "o que todo mundo aprendeu na escola". Pense num adolescente curioso de 14 anos ou num adulto que nunca estudou o assunto. Ele é inteligente, mas chegou agora.

Na prática:

- **Apresente antes de usar.** Ninguém entra em cena sem uma apresentação de poucas palavras: "Dom João II, o rei de Portugal", "Castela, o reino que depois daria origem à Espanha". Um nome solto é um nome esquecido.
- **Toda palavra difícil é explicada na hora.** Use a explicação dentro da frase ("uma bula, documento oficial do papa") ou o glossário de toque (`[[bula|documento oficial assinado pelo papa]]`, veja a seção 9). Se dá para trocar por uma palavra comum, troque.
- **Diga o que as pessoas da época sabiam e o que não sabiam.** Muito do que parece estranho no passado só faz sentido quando o leitor entende os limites da época: não havia como medir a longitude, ninguém na Europa sabia que existia um continente no caminho da Ásia.
- **Explique o porquê das coisas que parecem óbvias.** Por que as especiarias valiam tanto? Por que o papa mandava nos reis? Uma frase de contexto resolve.
- **Números em escala humana.** "370 léguas, mais ou menos 2 mil km, quase a distância de São Paulo a Recife." Um número sem comparação não diz nada.
- **Poucas datas, e relativas.** O leitor não guarda uma fila de anos. Prefira "seis anos depois" e "na mesma época". O ano exato fica na pílula do capítulo e na linha do tempo.
- **Contexto curto vai para a caixa "Para entender".** Quando a explicação for maior que uma frase e interromper a ação, ela vai para a caixa do capítulo (campo `box`), com no máximo 50 palavras.

## 2. Todo conto começa com uma pergunta

A curiosidade surge quando a pessoa sabe *um pouco* e percebe que falta uma peça (teoria da lacuna de informação, de Loewenstein). Perguntas feitas *antes* da leitura também ajudam a lembrar o conteúdo depois (efeito das pré-perguntas).

- Cada conto tem uma **pergunta central** (campo `ask`), curta, concreta e ligada ao mundo do leitor. Exemplo: *"Por que o Brasil fala português, se quase todos os vizinhos falam espanhol?"*
- A pergunta aparece no capítulo de abertura e é **respondida no epílogo**, de forma explícita.
- Evite perguntas que o leitor não tem como querer saber ("Qual foi a importância do Tratado de Alcáçovas?"). Boas perguntas partem de algo que ele já vê: o mapa, a língua, uma cidade, uma notícia.

## 3. A estrutura: os quatro Cs

O psicólogo Daniel Willingham mostra que a memória trata histórias de um jeito privilegiado, desde que elas tenham quatro ingredientes:

1. **Causalidade.** Cada capítulo nasce do anterior. O conector certo é "por isso", "então", "mas"; nunca "e depois". Se dá para trocar dois capítulos de lugar sem perder nada, falta causa.
2. **Conflito.** Alguém quer algo e algo impede. Diga cedo quem quer o quê.
3. **Complicações.** A tentativa de resolver o problema cria um problema novo. É isso que puxa o leitor para o próximo capítulo.
4. **Personagem.** Gente concreta, com nome, motivo e escolha. Grupos também servem ("os sertanejos de Canudos"), desde que o leitor saiba o que eles queriam.

O arco de um conto: **situação → conflito → complicações → virada → consequências → hoje**.

## 4. Anatomia de um capítulo

- **Título que provoca**, não que rotula. "Colombo volta pelo caminho errado" é melhor que "A viagem de Colombo".
- **Primeira frase com algo acontecendo**: uma pessoa, um lugar, uma ação. A explicação vem depois da cena, não antes.
- **De 90 a 150 palavras**, em 2 ou 3 parágrafos curtos. Capítulos curtos, avançados pelo próprio leitor, ensinam melhor que um bloco longo (princípio da segmentação, de Mayer).
- **Uma ideia nova por capítulo.** Se tem duas, são dois capítulos.
- **Última frase com gancho**: uma pergunta, uma ameaça, um "mas". O leitor tem que querer apertar "Próximo capítulo".
- **No máximo uma citação de época**, curta, quando ela disser algo que nós não diríamos melhor.

## 5. Detalhe concreto, sim; detalhe sedutor, não

Um detalhe concreto (um preço, uma frase dita, um número de navios) faz a cena existir. Mas a pesquisa sobre *detalhes sedutores* mostra que curiosidades interessantes e **fora do assunto** atrapalham o aprendizado: o leitor gasta atenção com elas e as confunde com o principal.

Teste de cada detalhe: **ele ajuda a entender a ideia do capítulo?** Se não ajuda, sai, por mais divertido que seja.

## 6. O mapa conta junto com o texto

Os princípios de multimídia de Richard Mayer se aplicam direto ao Atlas:

- **Contiguidade:** tudo o que o texto cita pela primeira vez aparece no mapa *naquele* capítulo, com o mesmo nome. E o contrário: nada no mapa que o texto não explique.
- **Sinalização:** um destaque novo por capítulo. O que já foi visto pode continuar na tela, mas o novo é o que se move ou acende.
- **Coerência:** rótulos curtos (até 4 palavras, mais a data se precisar). A explicação fica no texto.
- **Pelo menos uma imagem por capítulo**, sempre que houver uma boa. No modo filme cabem duas ou três, uma por beat, se cada uma mostrar algo que o texto conta naquele momento: o rosto do personagem, a cena, o documento, o mapa da época. O leitor pediu mais imagens: na dúvida entre uma imagem boa e nenhuma, use.
- **A legenda diz o que olhar** e quando a imagem foi feita. Muitas pinturas famosas foram feitas séculos depois do fato: diga isso, porque é uma recriação, não uma fotografia ("pintada em 1860, 360 anos depois").
- **Preferência por domínio público** (obras antigas, quase sempre o caso em história), com crédito completo. O repositório do projeto é público.
- **Fronteiras de hoje por padrão.** O leitor se situa pelo mapa atual. Troque para as fronteiras da época (`hist` num beat) só no trecho em que a fronteira antiga explica algo (Castela e Aragão separadas, o Brasil português colado no litoral, a África repartida) e volte depois (`hist: 0`). Diga no texto de que ano é o mapa quando ele for muito diferente do ano da cena, e confira o que o mapa mostra ali: os dados são aproximados e, em alguns lugares, contradizem o texto (no Acre de 1900, por exemplo). Nesses casos, não use.

### O modo filme

No modo filme ("Assistir"), o conto vira um vídeo narrado: a câmera viaja, as setas e os destaques aparecem no momento em que a narração fala deles, e o texto surge em janelas perto do lugar onde a coisa acontece. É o princípio da contiguidade levado ao tempo: o leitor ouve e vê ao mesmo tempo, no mesmo lugar.

Para escrever o roteiro (`beats`):

- **Um beat por mudança visual.** Cada beat é uma ou duas frases do texto. Crie um beat novo só quando algo muda na tela: a câmera vai para outro lugar, um elemento aparece, a imagem surge. Frases seguidas sem mudança ficam no mesmo beat.
- **O elemento aparece quando é dito.** Se o texto fala "Castela correu até ele", a seta de Castela até Roma aparece nesse beat (`b`), não antes.
- **Saia de cena quando atrapalhar.** Um elemento que só servia para um momento (o plano de Colombo, por exemplo) sai com `out`, para não poluir o mapa. A imagem sai com `img: {off: 1}` no beat em que a câmera vai para longe dela.
- **Elementos só do filme (`c: 1`)** podem ilustrar o que o modo leitura só conta em palavras: a rota das especiarias, os povos que já viviam na América, os dois lados da linha.
- **Âncora do texto (`at`)** perto do lugar citado, com o lado (`s`) que não cobre o que importa. A imagem tem sua própria âncora.
- **Veículos nas setas (`v`).** Todo deslocamento ganha o ícone do meio de transporte na ponta da seta: `nau` (navio a vela), `vapor` (navio a vapor), `trem`, `tropa` (soldados marchando), `pe` (gente a pé), `canoa`, `aviao`, `foguete` ou `caminhao`. Se o texto diz "foram de trem", o mapa mostra o trem.
- **O lugar principal sempre à vista (`pin`).** Quando o conto gira em torno de um lugar (Canudos), ele ganha um alfinete com ícone de cidade que fica na tela em todos os capítulos. Esconda com `nopin: 1` só onde a câmera está longe e ele atrapalharia.
- **Moldura conforme o tipo:** `quadro` para pinturas, `foto` para fotografias, `doc` para documentos e manuscritos, `mapa` para mapas antigos, `figurinha` para ilustrações. O título curto (`tl`) vai na moldura; a legenda longa aparece no "?".
- **O texto é um só.** Num conto com roteiro, os parágrafos do modo leitura são montados a partir dos beats (`np: 1` começa um parágrafo novo). Nunca escreva o texto duas vezes.
- **Teste no celular e no computador**, trecho por trecho: nenhuma janela pode cobrir o ponto de que o texto fala.

## 7. Gente de verdade, vários lados

- **Mostre quem viveu a história, não só quem mandou.** Indígenas, africanos escravizados, soldados, gente comum. Diga quem nunca foi consultado.
- **Separe fato de dúvida.** "Teria dito", "os historiadores discordam", "a hipótese mais aceita é". Nunca invente diálogo, pensamento ou cena.
- **Sem heróis nem vilões prontos.** Mostre o que cada lado queria e deixe o leitor julgar. Adjetivos de opinião ("heroico", "cruel") ficam de fora; os fatos mostram.
- **Cuidado com a palavra "descobrir".** Para os europeus as terras eram novas; para os povos que viviam nelas, não. Diga isso ao menos uma vez.

## 8. O final: responder, ligar ao hoje, lembrar

- O **epílogo** responde à pergunta central em linguagem direta e mostra o que daquela história ainda está no mundo hoje.
- Depois do epílogo vem **"Teste sua memória"** (campo `quiz`): 3 perguntas de múltipla escolha, com 3 opções e uma explicação curta da resposta. Tentar lembrar fixa o conteúdo muito mais do que reler (efeito do teste, de Roediger e Karpicke).
- As perguntas cobram **as ideias principais e as causas**, não datas ou nomes decorados.
- As opções erradas são enganos plausíveis, não piadas.

## 9. Linguagem

- Frases curtas, voz ativa, verbos concretos. Uma ideia por frase.
- Português do Brasil, registro de boa revista de divulgação: claro, nunca infantil.
- Sem jargão acadêmico ("contexto sociopolítico", "dinâmicas de poder").
- Números até dez por extenso; acima, em algarismos. Datas como "7 de junho de 1494".
- Títulos de obras em itálico com `_assim_`.
- Glossário de toque: `[[termo|explicação curta]]` mostra a palavra sublinhada; ao tocar, a explicação aparece ao lado. Use para termos que o leitor pode já saber (assim não interrompe quem sabe) e explique direto no texto o que é essencial.

### Voz de contador

O texto deve soar como alguém contando uma história em voz alta, não como um verbete. Isso não é um enfeite: é a regra da causalidade (seção 3) aplicada à frase. Quando cada frase se liga à anterior, o leitor não precisa adivinhar por que uma coisa levou à outra.

- **Conectores de causa e de virada:** "então", "por isso", "com isso", "só que", "mas", "mesmo assim", "enquanto isso". Evite "e depois" e frases soltas, uma ao lado da outra.
- **Marcas de tempo que situam a cena:** "1893.", "seis anos depois", "na madrugada de 21 de novembro". Abrir um capítulo com o ano é bom de vez em quando; em todos, fica monótono.
- **O motivo de quem age:** "pois, para eles, a cobrança era injusta". Só quando o motivo estiver nas fontes. Se for interpretação, diga de quem ("para eles", "diziam os jornais", "os historiadores acham").
- **Sem exagero de narrador:** nada de "mal sabiam eles", suspense inventado ou pensamentos que ninguém registrou.
- **Leia em voz alta.** O modo filme lê o texto com voz sintética: se a frase tropeça na leitura, reescreva.

Exemplo, antes: "Com a República, os municípios da Bahia passaram a cobrar novos impostos. Em 1893, o Conselheiro queimou os editais." Depois: "1893. Com a República, os municípios da Bahia passaram a cobrar novos impostos. Só que o Conselheiro e seus seguidores não aceitaram, pois, para eles, a cobrança era injusta com quem já não tinha quase nada. Com isso, o governo mandou uma tropa da polícia atrás deles."

## 10. Rigor

- Toda afirmação tem que poder ser conferida nas fontes do conto (campo `sources`).
- Quando houver incerteza (posição da linha, números de mortos, frases atribuídas), diga que há incerteza.
- Imagens só de domínio público ou licença livre, com crédito completo e registradas em `img/capas/CREDITOS.md` ou na legenda.

---

## Lista de verificação

**Antes de tudo:** `node tests/validar.js <conto>` precisa dizer 0 erro. Ele confere lados das janelas, climas, veículos, molduras, países e estados, imagens, trechos `b`/`out` e o quiz.

**Leitor leigo**
- [ ] Todo personagem é apresentado na primeira vez que aparece.
- [ ] Toda palavra de época ou técnica é explicada no texto ou no glossário de toque.
- [ ] Todo número importante tem uma comparação do dia a dia.
- [ ] Um leitor sem nenhuma base entende cada capítulo sem ter estudado o assunto.

**História**
- [ ] O conto tem uma pergunta central (`ask`), respondida no epílogo.
- [ ] Dá para dizer quem quer o quê e o que impede, no primeiro terço.
- [ ] Cada capítulo é causa ou consequência do anterior.
- [ ] Cada capítulo termina com gancho (menos o epílogo).
- [ ] Pelo menos um capítulo mostra quem sofreu as consequências sem ter decidido nada.

**Capítulo**
- [ ] De 90 a 150 palavras, uma ideia nova.
- [ ] Primeira frase com ação ou cena.
- [ ] Nenhum detalhe que não ajuda a ideia do capítulo.
- [ ] Soa como alguém contando: frases ligadas por conectores de causa, motivos só com fonte. Lido em voz alta sem tropeço.

**Mapa**
- [ ] Tudo o que o texto cita pela primeira vez está no mapa, com o mesmo nome.
- [ ] Nada no mapa sem explicação no texto.
- [ ] Uma imagem por capítulo onde houver uma boa, com legenda que diz o que olhar e quando foi feita.
- [ ] Rótulos com até 4 palavras, sem sobreposição no celular e no computador.
- [ ] Roteiro do modo filme: cada elemento aparece no beat em que é citado, e nenhuma janela cobre o lugar de que o texto fala.

**Final e rigor**
- [ ] `quiz` com 3 perguntas sobre ideias e causas, cada uma com explicação.
- [ ] Incertezas marcadas como incertezas; nenhuma cena ou fala inventada.
- [ ] Fontes listadas; imagens com crédito e licença livre.
- [ ] Pensado: há uma decisão real para `dec`? Um número que cai para `cnt`? Retratos para `PESSOAS`? Em que trilha entra?

---

## Campos de um conto (resumo técnico)

| Campo | Onde | Para quê |
|---|---|---|
| `ask` | conto | Pergunta central, mostrada na abertura e retomada no epílogo |
| `box: {t, p}` | capítulo | Caixa "Para entender", até 50 palavras |
| `q: {t, a}` | capítulo | Citação de época com autoria |
| `img: [{f, c, a}]` | capítulo | Imagem, legenda (o que olhar) e crédito |
| `quiz: [{q, o: [..], a, e}]` | epílogo | Pergunta, opções, índice da certa (0, 1 ou 2) e explicação |
| `[[termo\|explicação]]` | qualquer texto | Glossário de toque |
| `beats: [{t, np, cam, at, s, img}]` | capítulo | Roteiro do modo filme; `{q: 1}`, `{box: 1}` e `{ask: 1}` mostram a citação, a caixa e a pergunta |
| `b`, `out`, `c: 1` | elementos do mapa | Beat em que aparece, beat em que sai, só no modo filme |
| `img: [{f, c, a, fr, tl}]` | capítulo | `fr`: moldura (quadro, foto, doc, mapa, figurinha); `tl`: título curto |
| `v` | linhas | Veículo na ponta da seta: `nau`, `vapor`, `trem`, `tropa`, `pe`, `canoa`, `aviao`, `foguete`, `caminhao`, `carroca`, `tanque`. Use em todo deslocamento |
| `hist` | conto, capítulo ou beat | Fronteiras de época (um ano da pasta `hist/`). No beat, vale dali em diante; `hist: 0` volta às de hoje; num beat `mw`, só durante ele. A legenda ganha um botão para alternar |
| `lay` | conto ou capítulo | Camadas: `rios`, `relevo`, `clima` |
| `hh` | capítulo | Território de um mapa de época, pelo nome: `[{n, y, k, lab, at, fill, b, out}]`. Vários, com `b` em sequência e `out` no mesmo trecho, mostram um império crescendo em camadas. Confira o nome e o desenho no mapa do ano (o `validar.js` acusa nome inexistente); os mapas de origem têm erros, por exemplo na Ásia Central de 1200. |
| `dec` | capítulo | "O que você faria?": `{b, t, quem, c, o: [{t, r}], a, w, f}`. O filme para antes do trecho `b`. Só para decisões que alguém tomou mesmo, com 2 a 4 opções que as fontes registram. A situação (`c`) usa só o que se sabia na hora; `r` diz o que estava em jogo; `w`, o que foi feito e no que deu, sem dizer que havia resposta certa. |
| `cnt` | capítulo | Contadores: `[{n, max, v: [[trecho, valor], ...]}]`. Use quando o conto é uma perda ou uma distância (navios, homens, dias). Só números do texto ou da fonte. |
| `bat` | capítulo | Batalha em movimento (veja `drawBat`). Uma frase do texto por trecho, e um movimento por frase. Câmera com zoom de uns 1500, um pouco ao sul do centro, para o texto caber embaixo. Diga na nota (`nota`) o que é estimativa. |
| `lado: 1` | trecho com `hist` | Em telas largas, mostra a época e hoje lado a lado. |
| `pl`, `pts` | capítulo | Planta de uma cidade, com ruas, e um ponto para cada caso (`plantas.js`). Para histórias que se decidem numa rua. |
| `PESSOAS` | `extras.js` | Rosto, nome e papel de cada personagem com retrato livre. O papel não conta o que vem depois. |
| `cmp` | capítulo | Comparar tamanhos: `[{id, to:[lon,lat], n, b, out}]`. A cópia de um país ou estado desliza do lugar real até `to`, no tamanho real. Use quando o texto compara áreas ("do tamanho de Alagoas"); ponha a cópia ao lado, não por cima, e afaste a câmera para os dois caberem. |
| `som` | conto (lista, um por capítulo) ou capítulo | Clima da música: `calmo`, `misterio`, `tenso`, `triste`, `epico`, `mar`, `viagem`, `guerra` (marcha com caixa), `antigo` (Antiguidade, Oriente Médio, Índia: alaúde e tambor), `oriente` (China, Japão, Coreia, Mongólia: escala pentatônica), `espaco` (espaço sideral) |
| `pin: {p, n}` | conto | Lugar principal, sempre visível com ícone de cidade. No capítulo: `nopin: 1`, `pinB`, `pinN`, `pinAt` |

Os campos de mapa (`cam`, `hl`, `zones`, `lines`, `marks`) estão descritos no começo de `stories.js`.

## Fontes do método

- Daniel T. Willingham, "Ask the Cognitive Scientist: The Privileged Status of Story", _American Educator_, verão de 2004 (aft.org). Os quatro Cs: causalidade, conflito, complicações, personagem.
- George Loewenstein, "The Psychology of Curiosity: A Review and Reinterpretation", _Psychological Bulletin_, 1994. A teoria da lacuna de informação.
- Shana Carpenter e colegas, estudos sobre pré-perguntas (por exemplo, Carpenter e Toftness, 2017, com um vídeo sobre a história da Ilha de Páscoa), e a meta-análise sobre pré-perguntas publicada em _Educational Psychology Review_, 2023.
- Henry L. Roediger III e Jeffrey D. Karpicke, "Test-Enhanced Learning", _Psychological Science_, 2006. O efeito do teste.
- Richard E. Mayer, _Multimedia Learning_ e "Research-Based Principles for Designing Multimedia Instruction": coerência, sinalização, contiguidade, segmentação.
- Pesquisa sobre detalhes sedutores: Garner e colegas (1989); meta-análises de Rey (2012) e de Sundararajan e Adesope (2020).
- Sam Wineburg, _Historical Thinking and Other Unnatural Acts_, 2001: fonte, contexto e comparação de versões.
- Jack Hart, _Storycraft: The Complete Guide to Writing Narrative Nonfiction_, 2011: protagonista, complicação, resolução; alternância entre cena e resumo.
