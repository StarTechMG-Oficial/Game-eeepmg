# Arquitetura

Jogo em **JavaScript puro, sem módulos ES nem bundler**. Os arquivos de `js/` são *scripts clássicos* carregados
em sequência pelo `index.html`; todos compartilham o mesmo escopo global. Por isso **a ordem das tags
`<script>` importa**: um arquivo só pode usar, no momento em que é carregado, o que foi definido antes dele
(dentro de funções, qualquer coisa definida em qualquer arquivo já vale, pois elas rodam depois do carregamento).

## Ordem de carga e responsabilidade

| # | Arquivo | O que faz |
| - | --- | --- |
| 1 | `js/core/core.js` | Canvas, resolução lógica 240×160, ajuste de tela, helpers de desenho (`R`, `rr`, `box`, `tx`). |
| 2 | `js/core/audio.js` | Bipes 8-bit (Web Audio) e vibração. |
| 3 | `js/data/sprites.js` | `SPR`: sprites dos personagens/NPCs como data URIs. **Gerado** por `tools/pack_sprites.py`. |
| 4 | `js/render/characters.js` | Desenho dos personagens jogáveis e NPCs (`hero`, `npc`, sombras). |
| 5 | `js/art/tiles.js` | Texturas dos blocos 48×48 desenhadas por código (`mkTile`). |
| 6–8 | `js/art/cars.js`, `trees.js`, `cats.js` | Carros, árvores e gatos (32×32, 3 pelagens, andando/sentado/dormindo). |
| 9 | `js/world/school-map.js` | Planta contínua do pátio externo e textos de interação (`TX`). |
| 10 | `js/world/rooms.js` | `MAPS`, `DOORS`, `link()`, geração das salas simples e do pátio externo. |
| 11 | `js/world/interiors.js` | Ambientes internos conforme a planta: pátio 1, refeitórios, quadra, labs, banheiros e suas ligações. |
| 12 | `js/world/signs.js` | Placas e portas trancadas. |
| 13–17 | `js/game/npcs.js`, `state.js`, `dialog.js`, `talk.js`, `flow.js` | NPCs, estado (`G`, `AV`, `mode`), diálogos, conversa e fluxo (título, criador, `start()`). |
| 18–20 | `js/input/keyboard-touch.js`, `name-entry.js`, `gamepad.js` | Entrada: teclado/toque, tela de nome, controle e sua configuração. |
| 21–22 | `js/game/update.js`, `effects.js` | Atualização por *delta time*, câmera, partículas e gatos. |
| 23–28 | `js/render/draw.js`, `graffiti.js`, `facade.js`, `title-scene.js`, `screens.js` | Desenho do mundo e da interface, fonte de grafite, fachada, cena do título e telas. |
| 29 | `js/main.js` | `draw()` por modo, laço `requestAnimationFrame` e `showTitle()` inicial. |

## Modelo de dados

- **Mapas** — `MAPS[id] = { name, m, f, wp, wc, cap }`. `m` é uma grade de caracteres (um por bloco) e `f` o
  piso por baixo. Cada caractere é um tipo de bloco (`W` parede, `D` porta, `P` computador, `h` mesa…); os
  que bloqueiam o jogador ficam na string `solid` (`js/game/flow.js`). `FLOS` lista os caracteres que são só piso.
- **Portas** — `DOORS` guarda `[mapaOrigem, x, y, mapaDestino, xChegada, yChegada, direção]`. Use sempre
  `link(a, ax, ay, [chegadaVoltando], b, bx, by, [chegada])`, que cria as duas pontas de uma vez.
- **Textos de interação** — `TX[caractere]` vale para todo bloco daquele tipo; `TX['mapa x,y']` vale só para
  um bloco (ex.: `TX['ref10,4']` para a porta trancada do Refeitório 1).
- **NPCs / gatos** — `NP` (id, mapa, posição, falas) e `CATS` (mapa, posição, pelagem).
- **Estado** — `G` (progresso, locais visitados, conquistas), `AV` (nome e herói) e `mode`
  (`title`, `create`, `name`, `pad`, `play`, `end`…), que define o que `draw()` e `update()` fazem.

## Ambientes internos

Cada sala é um mapa próprio, criado em `js/world/interiors.js` com os mesmos tiles do jogo. A planta de
referência é a imagem "Ambientes internos — EEEP Miguel Gurgel". Para mudar uma sala: edite a grade
(`put(m, 'P', x, y, largura, altura)` coloca um tipo de bloco numa área), ajuste as portas no fim do arquivo
com `link(...)` e rode `python3 tests/smoke_test.py` — ele falha se algo ficar inalcançável ou preso.

## Arte

- **Tiles e objetos** são gerados por código (`js/art/`), em resolução 48×48 por bloco.
- **Personagens e NPCs** vêm de PNGs em `assets/sprites/`. Depois de editar, rode `tools/pack_sprites.py`.
  Os PNGs são embutidos como data URIs de propósito: assim `index.html` funciona ao abrir do disco (`file://`),
  onde o navegador bloquearia imagens externas lidas em canvas.

## Tela e entrada

- A resolução lógica é 240×160; `fitScreen()` (em `core.js`) ocupa o máximo da janela mantendo 3:2 e ajusta a
  resolução interna do canvas (múltiplos de 240×160) para ficar nítido.
- `key(tecla, pressionada)` (em `keyboard-touch.js`) é o ponto único de entrada: o teclado, os botões de toque e o
  controle chamam essa função. A tela de nome tem tratamento próprio por precisar de letras cruas.
