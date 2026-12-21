# Atlas interativo: instruções para o Claude

Atlas educativo de geografia e história, no estilo Google Earth: um globo (e mapa plano) desenhado com D3 em canvas, com países, estados do Brasil, bandeiras, quiz e **contos**, histórias reais contadas no mapa.

O dono do projeto não programa. O Claude faz o trabalho criativo e técnico; o usuário dá ideias, aprova e critica.

## Regras de trabalho

- **Responda sempre em português do Brasil.**
- **Os contos seguem o [GUIA-DOS-CONTOS.md](GUIA-DOS-CONTOS.md).** Leia o guia antes de escrever ou revisar qualquer conto. Os pontos principais:
  - leitor totalmente leigo: apresente cada pessoa, lugar e palavra;
  - pergunta central (`ask`) respondida no epílogo;
  - voz de contador: conectores de causa e motivos só com fonte;
  - um elemento novo no mapa para cada coisa que o texto cita;
  - quiz de 3 perguntas sobre causas.
- **Rigor:** nada de cena, fala ou pensamento inventado. Incerteza marcada como incerteza.
- **Imagens:**
  - só de domínio público ou com licença livre (o repositório é público), com crédito completo na legenda;
  - **olhe cada imagem antes de usar**;
  - reduza com `python build/img_prep.py origem.jpg destino.jpg` (no máximo 960 px).
- **Privacidade:**
  - não ponha dados pessoais do usuário (e-mail, nome) em requisições a serviços externos;
  - para baixar do Wikimedia, use o User-Agent genérico `AtlasInterativoEdu/1.0 (personal educational map; low volume)`.
- **Git:**
  - o usuário autorizou commit e push direto na `main` deste repositório;
  - não abra pull request sem ele pedir;
  - mensagens de commit em português.

## Arquivos

| Arquivo | O que é |
|---|---|
| `index.html` | O app inteiro: CSS, HTML e JS num arquivo só, com D3 v7 pelo CDN. |
| `stories.js` | Os contos (`window.STORIES`) e os próximos contos, "Em breve" (`window.STORIES_SOON`). O comentário do topo documenta cada campo. |
| `GUIA-DOS-CONTOS.md` | Método de escrita, lista de verificação e resumo técnico dos campos. |
| `countries*.json`, `states.json`, `flags*` | Dados do mapa e das bandeiras, gerados pelos scripts em `build/`. As bandeiras grandes (40 px ou mais) saem de `flagsg.png` (`python build/flags_atlas.py`, a partir de `flags/`): o artifact aceita no máximo 512 arquivos, por isso a pasta `flags/` não vai para ele. A geometria dos estados vem do Natural Earth 50m (`node build/states_ne.js <ne_50m_admin_1_states_provinces.geojson>`), com o mesmo litoral de `countries50.json` (foz do Amazonas, Marajó). |
| `countries10.json` | Contorno mais detalhado (Natural Earth 10m) de alguns países, usado só com zoom alto (`G10K`), para closes como a baía de Nápoles. Gerado por `python build/countries10.py <ne_10m_admin_0_countries.geojson> countries10.json`; a lista de países fica em `PAISES`. |
| `build/crimeia.js`, `build/agua10.js` | Correções no mapa de base, a rodar de novo sempre que os `countries*.json` forem refeitos: a Crimeia vai da Rússia para a Ucrânia, como nos mapas da ONU (o aviso de ocupação aparece ao passar o mouse, em `showTip`), e o Chifre de Ouro, em Istambul, é recortado do contorno 10m da Turquia (água do OpenStreetMap, ODbL, em `build/agua/`). |
| `rivers.json`, `relief.json`, `climate.json` | Camadas de rios, relevo e clima (Natural Earth e Köppen), ligadas em Aparência. |
| `hist/*.json` | Fronteiras históricas de 500 a.C. a 1994 (30 anos, inclusive 200 e 100 a.C., 1300 e 1800; para acrescentar um ano: `node build/hist_build.js <pasta> <anos>`), de _historical-basemaps_ (André Ourednik, **GPL-3.0**; veja `hist/LEIAME.md`). Geradas por `node build/hist_build.js <pasta>`, com nomes traduzidos em `build/hist_nomes.js` e erros da origem corrigidos em `FIX` (ex.: 1880, Império do Brasil; 1914, Marrocos, Tunísia, Uganda, Lesoto e Suazilândia como protetorados). Se não houver a pasta de origem para refazer, corrija também o `hist/<ano>.json` direto. A África de 1900 está incompleta na origem: use 1914. |
| `geo.json` | Indicadores do Banco Mundial (CC BY 4.0) e áreas em disputa (Natural Earth). Gerado por `python build/geo_build.py <pasta_wb> <disputed.geojson>`. |
| `img/` | Capas (`img/capas/`, créditos em `CREDITOS.md`) e imagens de cada conto. |
| `tests/` | Testes automáticos com Playwright (veja abaixo). |
| `tools/` | `baixar-imagens.sh`, a lista `imagens-pendentes.txt` e `commons.py` (busca e baixa do Wikimedia Commons com crédito e licença: `python tools/commons.py cat "Category:..."`, `info "File:..."`, `baixa nome "File:..."`). |

## Como o app funciona (resumo)

- **Globo e mapa:**
  - `S` guarda o estado (zoom `S.k`, modo, camadas) e é salvo no `localStorage`;
  - `camTo(lon, lat, k)` move a câmera com animação; `switchTo(chave, depois)` troca entre globo e projeções;
  - os estados do Brasil começam desligados (a ficha do Brasil tem o botão "Mostrar os estados").
- **Menu e janelas:**
  - a janela inicial é um menu (`intro()`): Contos, Demonstração e Quiz; o botão ☰ da barra abre e fecha o menu (`goMenu`);
  - modos (`S.mode`): `explore`, `measure`, `cmp`, `quiz`, `story`, `demo`, `hist`, `time`, `geo`; `setMode`, `toggleMode` e `leaveMode`;
  - **Comparar tamanhos** (`cmp`, botão na barra e no menu): clicar num país cria uma cópia (`CMP.list`, até 3) que se arrasta sem mudar de tamanho (`moveGeo` gira a esfera); o painel diz em cima de quem ela está e quantas vezes cabe (`cmpUnder`, `sizeRel`). Nos contos, o mesmo vem do campo `cmp` do capítulo (a cópia desliza do lugar real até `to`);
  - **Fronteiras na história** (`hist`): `HY` (os anos), `HNOTE` (o texto de cada ano), `HIST`, `histGo(i)`, `drawHist`; régua de anos embaixo (`#hbar`), setas ← → mudam o ano;
  - **Linha do tempo** (`time`): `WEV` (acontecimentos do mundo) e os contos ordenados por século em `timeBox()`; clicar num acontecimento leva a câmera até ele (`TMK`);
  - **Geopolítica** (`geo`): três abas (`GEO.tab`): mapas temáticos (`GIND`, quintis em `geoClasses`), estreitos do petróleo (`GSTR`, dados da EIA) e disputas (`GDSP`, com hachura);
  - **Aparência:** estilos do mapa e as camadas de rios, relevo e clima; projeção azimutal; arrastar um país para comparar tamanhos;
  - **Quiz** com repetição espaçada (o progresso fica em `SRS`, salvo à parte no `localStorage` como `atlas-srs`);
  - a largura da janela vem de `pwFor()`: maior nos contos e, em telas largas (ultrawide), nos modos `hist`, `time` e `geo`;
  - as janelas ficam em `#wins`: a principal (`#panel`) e a do bloco (`#bwin`, embaixo). Sem posição livre (`S.pf`), viram uma coluna à esquerda (`placePanel`); o mapa ocupa o resto (`CX` desloca o centro);
  - o menu tem capa com logo e título, o "?" de ajuda (no hover), Aprender (Contos, Demonstração, Quiz), Ferramentas (Medir, Estados brasileiros, Aparência) e o rodapé com a versão (`APP_VER`: aumente a cada entrega, junto com o `?v=` de `stories.js` no `<script>`, para o navegador não usar a cópia velha dos contos; o `validar.js` confere);
  - a janela solta (`S.pf`) também fica à esquerda;
  - quiz: primeiro as opções (pergunta, região, dificuldade `QDIFF`: Treino, Fácil 10, Médio 5, Difícil 3, Hardcore 1 erro) e o botão "Iniciar" (`Q.started`); depois o jogo, num cartão destacado (`.qarena`), com o aviso da pergunta sobre o mapa (`#qpill`) e o fim de jogo (`Q.over`; recordes em `S.qtop`). Durante o jogo, passar o mouse não mostra nomes;
  - demonstração da distorção: `DEMO` (passos), `demoGo(i)`, `drawDemo` (rotas aéreas com avião e a reta do mapa).
- **Contos:**
  - `ST` guarda o conto aberto (`ST.s`) e o capítulo atual (`ST.i`); `goStep(i)` troca de capítulo;
  - cada capítulo tem `cam`, `hl`, `zones`, `lines`, `marks`, `img`, `q`, `box` e `quiz`;
  - `lay: ['rios','relevo','clima']` liga camadas no capítulo (ou no conto inteiro);
  - fronteiras de época: `hist: 1492` no conto, no capítulo ou num trecho do roteiro (`hist: 0` volta às de hoje). O mapa de hoje fica por baixo, com as fronteiras atuais tracejadas; a troca é gradual (`storyHistFrame`, `drawStoryHist`). A legenda diz o ano e tem um botão para alternar (`ST.hv`, até o próximo trecho). O padrão é o mapa de hoje: use só onde a fronteira antiga explica algo;
  - no fim (último capítulo no Ler e tela "Fim do conto" no Assistir): "Continue por aqui" com os contos ligados (`window.STORY_LINKS` no fim de `stories.js`, `linksOf`, `nextHTML`; cada ligação tem um motivo curto e verdadeiro). Contos de atualidade têm `upd` (mês da última atualização), mostrado na lista e no fim (`updHTML`);
  - `hh` no capítulo pinta territórios de um mapa de época pelo nome (`drawEl`, tipo `h`), em camadas: é assim que um império cresce no conto (Aníbal, capítulo 10);
  - trechos `mw: 1` do roteiro são o "Enquanto isso, no mundo…": um acontecimento de outro lugar na mesma época, com `mk` (estrela no mapa).
- **Modo filme ("Assistir"):**
  - só para contos com `beats` em todos os capítulos;
  - o estado fica em `CIN`;
  - funções principais: `cineStart`, `cineBeat(r)`, `cineNext`, `cineLayout` (onde pôr as janelas, desviando dos rótulos, alfinetes e linhas que estão na tela) e `cineSay` (narração frase por frase pela Web Speech API);
  - o título do capítulo aparece centralizado no alto e some devagar (`cineHead`);
  - o botão "1× · voz" abre a velocidade e a voz (`#cSet`).
  - abrir um termo do glossário ou ampliar uma foto pausa o conto ao fim da janela de texto (`CIN.hold`, `CIN.lbHold`; no modo Ler, `TTS.hold` e `TTS.lbHold`); fechar continua. Pausado, o player fica azul;
  - voltar (←) no primeiro trecho de um capítulo cai no último trecho do anterior (`CIN.toLast`);
  - o player tem o botão Sair (fecha o conto); no modo Ler, o ✕ da janela vira "Sair do conto";
  - **trilha sonora** gerada no navegador (Web Audio, sem arquivos): `MUS`, `MOODS`, `musMood(clima)`, `musFor(capítulo, trecho)`, `musOpen`/`musClose` (sinos de abertura e de fim). O clima vem de `som` (no conto: lista, um por capítulo; ou no capítulo ou trecho). Climas: calmo, misterio, tenso, triste, epico, mar, viagem, guerra, antigo, oriente, espaco; cada um com escala, instrumentos (`INST`), percussão (`PERC`) e ganho (`gn`) próprios, agendados por `musSched`. Botão ♪ no player e tecla M (`S.mus`); volume em "voz" (`S.musVol`, 0 a 100, padrão 45). Para medir o volume de um clima sem tocar: `OfflineAudioContext` + `__atlas.musWire`, `musLayer(nome,0)`, `musSched`.
  - a narração lê abreviações por extenso em `speakable` (a.C., d.C., séc., c. 1900, EUA).
- **Desempenho do mapa:** cada quadro redesenha tudo. Por isso: rios e lagos têm círculo envolvente (`bc`, `br`) e são pulados fora da tela (`VIS`); os rios saem num traço por espessura; os dados usam `pr.precision(0)` (sem reamostragem; a azimutal e as linhas dos contos mantêm `.5`); `clipExtent` corta o que sai da tela; com o quadro lento durante um movimento (`DT` > 20 ms), `LOQ` deixa os rios menores e o contorno branco das divisas para quando a câmera parar. Com os rios ligados, as divisas dos estados são redesenhadas tracejadas por cima (`drawStateMesh`).
- **Para testes:** o app expõe `window.__atlas = {ST, CIN, cineList, storyStep, Q, byId}`.

## Rodar e testar

```bash
python -m http.server 8765          # na pasta do projeto; abra http://localhost:8765
npm i -D playwright && npx playwright install chromium   # uma vez
node tests/validar.js [conto...]    # confere os campos dos contos sem navegador (rode antes de tudo)
node tests/fluxo.js                 # fluxo do modo filme (tocar, voz, fim, quiz, teclado)
node tests/filme.js tordesilhas todos D   # captura cada trecho no computador (M = celular)
python tests/folha.py "tests/out/tordesilhas_D_3_*.png" folha.png 3   # junta as capturas numa folha
node tests/telas.js                 # lista de contos e quiz, temas claro e escuro
node tests/hist.js U                # fronteiras na história (D computador, M celular, U ultrawide)
node tests/tempo.js U               # linha do tempo
node tests/geo.js U                 # geopolítica
node tests/camadas.js               # rios, relevo e clima (LAYS=tRelevo,... com os ids das caixas)
node tests/proj.js; node tests/srs.js   # projeção azimutal e arrastar país; repetição espaçada
node tests/fronteiras.js            # botão das fronteiras de época num conto
node tests/voltar.js                # voltar de capítulo cai no último trecho; foto ampliada pausa no fim do trecho
```

Depois de mudar um roteiro (`beats`), **inspecione as capturas** de todos os trechos alterados no computador (`D`) e no celular (`M`). Nenhuma janela pode cobrir o lugar de que o texto fala nem outra janela. O usuário pediu essa conferência visual.

## Publicação

- **GitHub:** https://github.com/orlandopariente-cell/Atlas. Todos os caminhos são relativos, então o site funciona no GitHub Pages. Para ligar, vá em Settings › Pages › Branch `main`, pasta `/ (root)`; o endereço fica https://orlandopariente-cell.github.io/Atlas/.
- **Artifact no claude.ai:**
  - também existe uma versão como artifact: slug `e591ad65-5296-42d3-b6bd-5a4c307251bc`;
  - para atualizar, use `publish_files` com `index.html`, `stories.js` e as imagens novas;
  - o artifact aceita no máximo 512 arquivos: as miniaturas dos contos vão juntas em `img/capas/miniaturas.jpg` (`python -I build/miniaturas.py`, depois de `build/capas.py`; a posição de cada uma fica em `window.THUMBS`, no fim de `stories.js`) e os mapas de época em `hist/pacote-N.json` (`node build/hist_pacotes.js`, depois de qualquer mudança em `hist/`; a tabela fica em `HPK`). Não mande para o artifact os `img/capas/*-p.jpg` nem os `hist/<ano>.json`: ficam no repositório como fonte. O `validar.js` acusa pacote ou miniatura desatualizados;
  - antes, chame `get_artifact` para obter o `base_version`.

## Pendências

1. **Imagens ainda possíveis** (as principais já entraram em Tordesilhas e Canudos). Busque com `tools/commons.py` e **olhe cada imagem** antes de usar; reduza com `build/img_prep.py`, escreva a legenda pelo guia e ponha no roteiro (`img: {i, at, s}`, com `fr` e `tl`).
   - Canudos, capítulo 3: _Proclamação da República_, de Benedito Calixto (1893), e uma foto da seca de 1877–1879 (a busca do Commons estava sobrecarregada).
   - Canudos: Febrônio de Brito, o canhão "Matadeira" e o "jagunço preso" só existem no Commons em versões pequenas (200 a 280 px). A foto "Chegada das forças… na Bahia" tem data (1902) e lugar duvidosos: não use sem confirmar.
   - Tordesilhas: _Primeira Missa no Brasil_ (Victor Meirelles, 1860) ficou de fora; o capítulo 7 já tem o desembarque de Cabral.
2. **Próximos contos:** estão em `STORIES_SOON`. Cada um precisa de texto pelo guia, roteiro `beats`, imagens e quiz.
3. **Ideias do usuário ainda não feitas:**
   - mapa de satélite (Blue Marble), adiado por enquanto;
   - avaliar uma versão sobre o Google Maps; a opinião dada foi continuar com o globo próprio.
