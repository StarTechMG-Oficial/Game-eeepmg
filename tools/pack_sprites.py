#!/usr/bin/env python3
"""Empacota assets/sprites/*.png em js/data/sprites.js (objeto SPR com data URIs).

Os PNGs em assets/sprites são a fonte da verdade: edite-os e rode este script.
O jogo usa data URIs (e não arquivos soltos) para continuar funcionando ao abrir
index.html direto do disco (file://), sem servidor.

Uso:  python3 tools/pack_sprites.py
"""
import base64
import json
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
PASTA = RAIZ / "assets" / "sprites"
SAIDA = RAIZ / "js" / "data" / "sprites.js"
# A ordem das chaves segue o arquivo ordem.txt (se existir); o resto entra em ordem alfabética.
ORDEM = PASTA / "ordem.txt"


def main() -> None:
    nomes = [p.stem for p in PASTA.glob("*.png")]
    if ORDEM.exists():
        pref = [n for n in ORDEM.read_text(encoding="utf8").split() if n in nomes]
        nomes = pref + sorted(n for n in nomes if n not in pref)
    else:
        nomes.sort()
    spr = {}
    for n in nomes:
        b64 = base64.b64encode((PASTA / f"{n}.png").read_bytes()).decode("ascii")
        spr[n] = "data:image/png;base64," + b64
    cab = ("// ARQUIVO GERADO por tools/pack_sprites.py — não edite à mão.\n"
           "// Edite os PNGs em assets/sprites/ e rode o script novamente.\n")
    SAIDA.parent.mkdir(parents=True, exist_ok=True)
    SAIDA.write_text(cab + "const SPR = " + json.dumps(spr) + ";\n", encoding="utf8")
    print(f"{len(spr)} sprites -> {SAIDA.relative_to(RAIZ)}")


if __name__ == "__main__":
    main()
