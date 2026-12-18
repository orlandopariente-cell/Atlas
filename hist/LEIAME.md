# Mapas históricos

Os arquivos desta pasta vêm do projeto [historical-basemaps](https://github.com/aourednik/historical-basemaps), de André Ourednik, distribuído sob a licença GPL-3.0 (cópia em `LICENSE-GPL-3.0.txt`).

Alterações feitas para o Atlas (script `build/hist_build.js`):
- contornos simplificados (Douglas-Peucker, 0,05 grau) e coordenadas com duas casas decimais;
- anéis reorientados para o d3;
- nomes traduzidos para o português (`build/hist_nomes.js`); o nome original fica no campo `o`.

Campos: `n` nome, `s` quem domina o território (quando é outro), `o` nome original, `pr` precisão da fronteira (1 aproximada, 2 moderada, 3 definida por tratado), `g` geometria.

O próprio autor avisa que os mapas são um trabalho em andamento: confira com outras fontes antes de usá-los num conto.
