#!/usr/bin/env python3
"""Teste de fumaça do jogo (Playwright + servidor local).

Verifica: carga sem erros de JavaScript, mapas/portas/NPCs alcançáveis, fluxo
Novo jogo -> personagem -> tela de nome -> mundo, e o controle (gamepad simulado).

Uso:
    pip install -r requirements-dev.txt && playwright install chromium
    python3 tests/smoke_test.py
"""
import functools
import http.server
import socketserver
import sys
import threading
from pathlib import Path

from playwright.sync_api import sync_playwright

RAIZ = Path(__file__).resolve().parent.parent
SALAS = ["pat1", "bib", "lei", "hard", "quadra", "ref1", "ref2", "quimica", "wc1", "wc2"]
GAMEPAD = """window.__b=Array(17).fill(0);window.__ax=[0,0,0,0];
navigator.getGamepads=()=>[{connected:true,id:'Gamepad de teste',buttons:window.__b.map(v=>({pressed:!!v})),axes:window.__ax}];"""

# Para cada sala: BFS a partir da chegada da primeira porta; tudo que importa deve ser alcançável.
CONECTIVIDADE = """()=>{const out=[];for(const id of %s){const m=MAPS[id].m,h=m.length,w=m[0].length;
 const livre=(x,y)=>{if(x<0||y<0||x>=w||y>=h)return false;const c=m[y][x];if('DQG'.includes(c))return DOORS.some(d=>d[0]==id&&d[1]==x&&d[2]==y);
   return !solid.includes(c)&&!NP.some(n=>n.m==id&&n.x==x&&n.y==y)};
 const ent=DOORS.filter(d=>d[3]==id).map(d=>[d[4],d[5]]);if(!ent.length){out.push(id+': sem entrada');continue}
 const vis=new Set([ent[0].join()]),fila=[ent[0]];while(fila.length){const[x,y]=fila.shift();for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const k=(x+dx)+','+(y+dy);if(!vis.has(k)&&livre(x+dx,y+dy)){vis.add(k);fila.push([x+dx,y+dy])}}}
 const viz=(x,y)=>[[1,0],[-1,0],[0,1],[0,-1]].some(([dx,dy])=>vis.has((x+dx)+','+(y+dy)));
 ent.forEach(e=>{if(!vis.has(e.join()))out.push(id+': chegada inacessível '+e)});
 DOORS.filter(d=>d[0]==id).forEach(d=>{if(!viz(d[1],d[2]))out.push(id+': porta inacessível '+d[1]+','+d[2])});
 NP.filter(n=>n.m==id).forEach(n=>{if(!viz(n.x,n.y))out.push(id+': NPC inacessível '+n.id)});
 CATS.filter(c=>c.m==id).forEach(c=>{if(!vis.has(c.x+','+c.y))out.push(id+': gato inacessível '+c.n)})}
 return out}""" % SALAS


def servidor() -> tuple[socketserver.TCPServer, int]:
    class Silencioso(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *args, **kwargs):  # sem poluir a saída do teste
            pass

    srv = socketserver.TCPServer(("127.0.0.1", 0), functools.partial(Silencioso, directory=str(RAIZ)))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, srv.server_address[1]


def main() -> int:
    falhas: list[str] = []

    def checa(nome: str, ok: bool, detalhe: object = "") -> None:
        print(("  ok   " if ok else "  FALHOU ") + nome + (f"  {detalhe}" if not ok and detalhe != "" else ""))
        if not ok:
            falhas.append(nome)

    srv, porta = servidor()
    with sync_playwright() as p:
        nav = p.chromium.launch()
        pg = nav.new_page(viewport={"width": 1000, "height": 700})
        erros: list[str] = []
        pg.on("pageerror", lambda e: erros.append(str(e)))
        pg.add_init_script(GAMEPAD)
        pg.goto(f"http://127.0.0.1:{porta}/index.html")
        pg.wait_for_timeout(1200)
        ev = pg.evaluate

        print("Carga")
        checa("sem erros de JavaScript", not erros, erros)
        checa("menu inicial tem as opções esperadas", ev("()=>D&&D.ch&&D.ch.o.join('|')") == "Novo jogo|Configurar controle")

        print("Mundo")
        checa("11 mapas carregados", ev("()=>Object.keys(MAPS).length") == 11)
        prob = ev(CONECTIVIDADE)
        checa("portas, NPCs e gatos alcançáveis em todas as salas", not prob, prob)

        print("Fluxo de novo jogo (teclado)")
        pg.keyboard.press("Enter"); pg.wait_for_timeout(1300)
        checa("abre a escolha de personagem", ev("()=>mode") == "create")
        pg.keyboard.press("Enter")
        checa("abre a tela de nome", ev("()=>mode") == "name")
        pg.keyboard.type("Bia")
        for _ in range(4): pg.keyboard.press("ArrowDown")
        for _ in range(3): pg.keyboard.press("ArrowRight")
        pg.keyboard.press("Enter"); pg.keyboard.press("Enter"); pg.keyboard.press("Enter"); pg.wait_for_timeout(500)
        checa("nome confirmado e jogo iniciado", ev("()=>[mode,AV.name]") == ["play", "Bia"], ev("()=>[mode,AV.name]"))

        print("Portas")
        r = ev("()=>{say=()=>{};D=null;const bad=[];for(const d of DOORS){go(d);if(cur!=d[3])bad.push(d.join())}return bad}")
        checa("todas as portas levam ao destino certo", not r, r)

        print("Controle (gamepad simulado)")
        ev("()=>{creator(0);AV.name='';openName()}")
        def toque(botao: int) -> None:
            ev(f"()=>window.__b[{botao}]=1"); pg.wait_for_timeout(120)
            ev("()=>window.__b.fill(0)"); pg.wait_for_timeout(120)
        toque(15); toque(15)
        checa("direcional move o cursor da tela de nome", ev("()=>NS.c") == 2)
        toque(0)
        checa("botão A escolhe a letra", ev("()=>NS.t") == "C", ev("()=>NS.t"))
        toque(1)
        checa("botão B apaga a letra", ev("()=>NS.t") == "")

        nav.close()
    srv.shutdown()
    print(f"\n{'TUDO OK' if not falhas else str(len(falhas)) + ' FALHA(S): ' + ', '.join(falhas)}")
    return 1 if falhas else 0


if __name__ == "__main__":
    sys.exit(main())
