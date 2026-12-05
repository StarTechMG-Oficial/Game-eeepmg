#!/usr/bin/env python3
"""Gera dist/eeep-miguel-gurgel.html: o jogo inteiro em UM arquivo (CSS e JS embutidos).

Útil para mandar o jogo por mensagem/pendrive ou abrir offline com duplo clique.
A pasta dist/ não é versionada (veja .gitignore).

Uso:  python3 tools/build_single_file.py
"""
import re
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
SAIDA = RAIZ / "dist" / "eeep-miguel-gurgel.html"


def main() -> None:
    html = (RAIZ / "index.html").read_text(encoding="utf8")
    css = (RAIZ / "css" / "style.css").read_text(encoding="utf8")
    html = html.replace('<link rel="stylesheet" href="css/style.css">', f"<style>\n{css}</style>")

    def embutir(m: re.Match) -> str:
        js = (RAIZ / m.group(1)).read_text(encoding="utf8")
        return f"<script>\n{js}</script>"

    html = re.sub(r'<script src="([^"]+)"></script>', embutir, html)
    SAIDA.parent.mkdir(exist_ok=True)
    SAIDA.write_text(html, encoding="utf8")
    print(f"gerado: {SAIDA.relative_to(RAIZ)} ({SAIDA.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    main()
