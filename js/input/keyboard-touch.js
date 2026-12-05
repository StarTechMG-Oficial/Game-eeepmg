// ===== Entrada (teclado + toque) =====
        const K = { arrowup: 'u', w: 'u', arrowdown: 'd', s: 'd', arrowleft: 'l', a: 'l', arrowright: 'r', d: 'r' }, FL = ['skin', 'st', 'hair', 'shirt'], FC = [5, 2, 6, 6];
        function key(k, dn) {
            if (dn) A.init(); if (mode == 'pad') { if (dn && (k == 'escape' || k == 'backspace')) padExit(); return } if (mode == 'name') { if (dn) { const m = { arrowup: 'u', arrowdown: 'd', arrowleft: 'l', arrowright: 'r', w: 'u', s: 'd', a: 'l', d: 'r', enter: 'ok', e: 'ok', ' ': 'ok', escape: 'back' }[k]; if (m) nameAct(m) } return } if (k == 'shift') { Hd.sh = dn; return } const d = K[k];
            if (mode == 'create' && !D) {
                if (!dn) return;
                if (d == 'u' || d == 'd') { CR = (CR + 1) % 2; A.b(600, .03) }
                else if (d == 'l' || d == 'r') { const hi = HEROES.findIndex(x => x[0] == AV.hero); AV.hero = HEROES[(hi + (d == 'r' ? 1 : -1) + 8) % 8][0]; A.b(700, .03) }
                else if (k == ' ' || k == 'e' || k == 'enter') { if (CR == 0) openName(); else { A.ok(); if (!AV.name.trim()) AV.name = 'Aluno'; if (CE) { mode = 'play'; save() } else start() } }
                return
            }
            if (d) { Hd[d] = dn; if (dn && D && D.ch && D.i == D.pg.length - 1 && D.n >= D.pg[D.i].length && (d == 'u' || d == 'd')) { const c = D.ch; c.s = (c.s + (d == 'u' ? -1 : 1) + c.o.length) % c.o.length; A.b(600, .03) } return }
            if (!dn) return;
            if (k == ' ' || k == 'e' || k == 'enter') { if (D) adv(); else if (ov) ov = 0; else if (mode == 'end' || mode == 'quit') showTitle(); else if (mode == 'play' && !F.d && !P.mv) act() }
            else if (k == 'n' && mode == 'play' && !D && !F.d) { ov = ov == 2 ? 0 : 2 }
            else if (k == 'm' && mode == 'play' && !D && !F.d) { if (ov) ov = 0; else menu() }
            else if (k == 'escape' && mode == 'play' && !D) { if (ov) ov = 0; else menu() }
        }
        addEventListener('keydown', e => { setKL('E'); if (mode == 'name') { nameRaw(e); return } const k = e.key.toLowerCase(); if (e.repeat && !K[k]) return; key(k, 1); if (k == ' ' || k.startsWith('arrow')) e.preventDefault() });
        addEventListener('keyup', e => { if (mode != 'name') key(e.key.toLowerCase(), 0) });
        C.addEventListener('pointerdown', e => { if (e.target !== C) return; A.init(); if (e.pointerType != 'mouse') setKL('A'); if (mode == 'name') { nameTap(e); return } if (mode == 'quit') { showTitle(); return } if (mode != 'create' || D) return; const r = C.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * W, y = (e.clientY - r.top) / r.height * H; if (y < 113) { const col = Math.floor((x - 5) / 58), row = Math.floor((y - 11) / 52); if (col >= 0 && col < 4 && row >= 0 && row < 2) { AV.hero = HEROES[row * 4 + col][0]; A.b(700, .03) } } else if (y >= 125) { CR = 1; key('enter', 1) } else { CR = 0; openName() } });
        addEventListener('blur', () => { for (const k in Hd) Hd[k] = 0 });
