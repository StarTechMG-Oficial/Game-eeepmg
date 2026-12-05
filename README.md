# EEEP Miguel Gurgel — Aventura em Desenvolvimento de Sistemas

RPG 2D em pixel art, feito em JavaScript puro (canvas), ambientado na **EEEP Miguel Gurgel**.
Você cria seu personagem, digita seu nome e explora a escola: conversa com as pessoas e visita, nesta ordem,
o **Laboratório de Hardware**, o **LEI** e o **Laboratório de Química**.

Sem frameworks, sem build e sem dependências para jogar — é só abrir o `index.html`.

## Como jogar

| Jeito | Passos |
| --- | --- |
| **Direto no navegador** | Abra o `index.html` com duplo clique. |
| **Servidor local** | `python3 -m http.server 8000` na raiz do projeto e acesse `http://localhost:8000`. |
| **Um arquivo só (offline)** | `python3 tools/build_single_file.py` gera `dist/eeep-miguel-gurgel.html`, com tudo embutido. |
| **GitHub Pages** | Ative *Settings → Pages → Source: GitHub Actions*; o workflow `pages.yml` publica a cada push na `main`. |

> A fonte *Press Start 2P* é carregada do Google Fonts; sem internet o jogo usa uma fonte monoespaçada no lugar.

## Controles

Teclado, toque e controle funcionam ao mesmo tempo. Resumo (detalhes em [`docs/CONTROLS.md`](docs/CONTROLS.md)):

- **Teclado:** setas/WASD andam · `E`/Espaço interagem · `Enter` avança · `M` menu · `N` mapa · `Shift` corre · `Esc` volta.
- **Controle:** direcional anda · `A` interage · `B` ou `Start` voltam/abrem o menu · `X` menu · `Y` mapa.
  Para controles genéricos (como os 2.4G com dongle USB), use **Configurar controle** no menu inicial.
- **Celular:** direcional e botões na tela.

## Estrutura do projeto

```
eeep-miguel-gurgel-rpg/
├── index.html              Página: canvas, botões de toque e a ordem de carga dos scripts
├── css/
│   └── style.css           Layout responsivo, botões de toque
├── js/
│   ├── core/               Canvas, utilitários e áudio 8-bit
│   ├── data/               Dados gerados (sprites.js — não editar à mão)
│   ├── art/                Arte desenhada por código: tiles 48×48, carros, árvores, gatos
│   ├── world/              Mapas, salas, portas, ambientes internos e placas
│   ├── game/               Estado, NPCs, diálogos, fluxo, atualização e efeitos
│   ├── input/              Teclado/toque, tela de nome (estilo Pokémon) e controle
│   ├── render/             Desenho do mundo, personagens, grafite, fachada, título e telas
│   └── main.js             Desenho por modo, laço principal e início do jogo
├── assets/
│   └── sprites/            PNGs dos personagens e NPCs (fonte da verdade da arte)
├── tools/
│   ├── pack_sprites.py     PNGs → js/data/sprites.js
│   └── build_single_file.py  Gera o jogo em um único HTML (dist/)
├── tests/
│   └── smoke_test.py       Teste automatizado (Playwright)
├── docs/                   ARCHITECTURE.md, CONTROLS.md
└── .github/workflows/      pages.yml (publicação) e ci.yml (testes)
```

## Desenvolvimento

```bash
# editou um PNG em assets/sprites/?  regenere o módulo de sprites:
python3 tools/pack_sprites.py

# testes (uma vez: pip install -r requirements-dev.txt && playwright install chromium)
python3 tests/smoke_test.py
```

O teste confere: carga sem erros, os 11 mapas, se **todas as portas, NPCs e gatos são alcançáveis** a pé,
o fluxo *Novo jogo → personagem → nome → mundo* e o controle (gamepad simulado).

Para entender como o código se encaixa, leia [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

## Licença

Defina a licença do projeto antes de publicar (por exemplo, MIT) adicionando um arquivo `LICENSE`.
