# Atlas interativo

Um globo que se desenrola num mapa-múndi, feito para aprender geografia e geopolítica brincando.
Página única (HTML + D3 em canvas), sem servidor e sem etapa de build para rodar.

## O que tem

- **Globo ⇄ Mapa** com transição animada e três projeções (Natural Earth, Equiretangular e Mercator)
- **Fichas** de 177 países e dos 27 estados do Brasil (todos com bandeira), com capital, área, idiomas, moeda, vizinhos
- **Régua** de distâncias pelo caminho mais curto (círculo máximo)
- **Camadas**: estilos de mapa (Atlas, Natural, Noite, Minimal), bandeiras, linhas notáveis, círculos de distorção, blocos (OTAN, UE, BRICS, Mercosul…)
- **Quiz** por nome ou por bandeira, por continente ou pelos estados do Brasil
- **Contos**: histórias reais narradas no mapa, com câmera, setas, linha do tempo e fotos de época. Prontos: Tratado de Tordesilhas e Guerra de Canudos. A lista é agrupada (Brasil, Rondônia, Mundo) e mostra os próximos como "Em breve"
  - Cada conto parte de uma pergunta central, explica termos com um glossário de toque e termina com "Teste sua memória"
  - Modo filme ("Assistir"): o conto vira um vídeo narrado. A câmera viaja pelo globo, setas e destaques aparecem no momento em que a narração fala deles, o texto surge em janelas perto do lugar e as imagens aparecem com moldura (quadro, documento, mapa antigo). Por enquanto, no conto de Tordesilhas
  - Leitura em voz alta: "Ouvir" lê o capítulo e "Automático" lê cada capítulo assim que ele abre, com a voz do próprio aparelho. O botão de velocidade (1×) abre a escolha de velocidade (0,75× a 2×) e de voz; o atlas escolhe sozinho a voz mais natural disponível
  - Todos seguem o [Guia de escrita dos contos](GUIA-DOS-CONTOS.md), escrito para um leitor que não sabe nada do assunto

## Rodar no seu computador

Os dados são carregados por `fetch`, então abra por um servidor local (não direto pelo arquivo):

```bash
python3 -m http.server 8000
# abra http://localhost:8000
```

## Estrutura

| Arquivo | O que é |
|---|---|
| `index.html` | O app inteiro (estilos, lógica e desenho) |
| `stories.js` | Os contos. O formato de cada capítulo está explicado no topo do arquivo |
| `GUIA-DOS-CONTOS.md` | O método para escrever e revisar os contos, com lista de verificação |
| `countries.json` | Países (110m) com propriedades em português |
| `countries50.json` | Contornos mais detalhados (50m), carregados ao aproximar |
| `states.json` | Estados do Brasil |
| `flags.png`, `flags.json`, `flags/` | Bandeiras: sprite pequeno para o mapa e PNGs grandes para fichas e quiz |
| `img/` | Imagens históricas usadas nos contos; `img/capas/` tem as capas e miniaturas da lista |
| `build/` | Scripts que geram os dados acima |
| `tests/` | Testes automáticos com Playwright: fluxo do modo filme e capturas de cada trecho para conferir a tela |
| `tools/` | Script para baixar as imagens pendentes do Wikimedia Commons |
| `CLAUDE.md` | Instruções para o Claude continuar o projeto em outro computador |

## Regenerar os dados

```bash
cd build
npm install
node build.js          # countries.json (países, 110m)
node caps_pt.js        # capitais em português
node flags_build.js    # flags.png + flags.json (usa Playwright)
node flags_big.js      # flags/*.png
node flags_states.js <pasta>  # bandeiras dos estados (pasta flags/uf do pacote flags-brasil)
```

- `countries50.json`: contornos 50m de `world-atlas/countries-50m.json`, indexados pelo mesmo `id` de `countries.json`.
- `states.json`: contornos de `brazil-states.geojson` (click_that_hood) simplificados com mapshaper (6%) e com a orientação dos anéis invertida para o D3; depois `node states_build.js` acrescenta capital, região, população, área e vizinhos.
- `img/`: fotos do Wikimedia Commons reduzidas com `python3 img_prep.py origem.jpg destino.jpg`.

## Créditos

- Contornos: [Natural Earth](https://www.naturalearthdata.com/) via [world-atlas](https://github.com/topojson/world-atlas) (domínio público)
- Contorno do Chifre de Ouro (Istambul): © colaboradores do [OpenStreetMap](https://www.openstreetmap.org/copyright) (ODbL)
- Fronteiras históricas: [historical-basemaps](https://github.com/aourednik/historical-basemaps), de André Ourednik (GPL-3.0)
- Dados dos países: [mledoze/countries](https://github.com/mledoze/countries) (ODbL)
- Estados do Brasil: [click_that_hood](https://github.com/codeforgermany/click_that_hood)
- Bandeiras dos países: [flag-icons](https://github.com/lipis/flag-icons) (MIT)
- Bandeiras dos estados: [flags-brasil](https://github.com/StrategicProjects/flags-brasil) (MIT), imagens do Wikimedia Commons em domínio público
- Imagens dos contos e das capas: Wikimedia Commons, domínio público ou licença livre (autoria indicada em cada imagem e em `img/capas/CREDITOS.md`)
- Capas: `python3 -I build/capas.py <pasta_com_originais> img/capas` recorta capa (820×315) e miniatura (128×96)
- Biblioteca: [D3](https://d3js.org/)
