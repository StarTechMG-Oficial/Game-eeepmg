        // ===== Tela de digitação de nome (estilo Pokémon): teclado, controle e toque =====
        const NPG = [['ABCDEFGHIJ', 'KLMNOPQRST', "UVWXYZ.-'!", '?,;:()+&@#'], ['abcdefghij', 'klmnopqrst', "uvwxyz.-'!", '?,;:()+&@#'], ['0123456789', ".,:;!?'-_/", '()[]+=*&@#', '%$"~|<>/\\^_'], ['ÁÀÂÃÉÊÍÓÔÕ', 'ÚÇÑÜáàâãéê', 'íóôõúçñü¡¿', 'ªº°ÄÖäö«»·']], NPN = ['ABC', 'abc', '123', 'ÁÃÇ'], NMAX = 12, NS = { t: '', r: 0, c: 0, b: 0, p: 0, conf: 0, sel: 0, msg: '', mu: 0 };
        function openName() { NS.t = (AV.name || '').slice(0, NMAX); NS.r = 0; NS.c = 0; NS.b = 3; NS.p = 0; NS.conf = 0; NS.sel = 0; NS.mu = 0; for (const k in Hd) Hd[k] = 0; mode = 'name'; A.b(700, .03) }
        function nameWarn(m) { NS.msg = m; NS.mu = performance.now() + 1800; A.bad() }
        function nameAdd(ch) { if (NS.t.length >= NMAX) { nameWarn('Máximo de ' + NMAX + ' letras!'); return } if (ch == ' ' && (!NS.t.length || NS.t.endsWith(' '))) { A.bad(); return } NS.t += ch; A.b(800, .04) }
        function nameDel() { if (NS.t.length) { NS.t = NS.t.slice(0, -1); A.b(400, .05) } else { mode = 'create'; CR = 0; A.b(500, .04) } }
        function namePage(d = 1) { NS.p = (NS.p + d + 4) % 4; A.b(650, .04) }
        function nameOk() { const t = NS.t.trim(); if (!t) { nameWarn('Digite pelo menos 1 letra!'); return } NS.t = t; NS.conf = 1; NS.sel = 0; A.b(700, .05) }
        function nameMove(dx, dy) {
            if (NS.conf) { if (dx || dy) { NS.sel ^= 1; A.b(600, .03) } return }
            if (NS.r < 4) { if (dx) NS.c = (NS.c + dx + 10) % 10; if (dy) { NS.r += dy; if (NS.r > 4) NS.r = 0; if (NS.r < 0) NS.r = 4; if (NS.r == 4) NS.b = Math.min(3, Math.floor(NS.c * 4 / 10)) } }
            else { if (dx) NS.b = (NS.b + dx + 4) % 4; if (dy) { NS.r += dy; if (NS.r > 4) NS.r = 0; if (NS.r < 0) NS.r = 3; if (NS.r < 4) NS.c = [1, 3, 6, 8][NS.b] } }
            A.b(600, .03)
        }
        function nameSel() {
            if (NS.conf) { if (NS.sel == 0) { AV.name = NS.t; mode = 'create'; CR = 1; A.ok() } else { NS.conf = 0; A.b(500, .04) } return }
            if (NS.r < 4) nameAdd(NPG[NS.p][NS.r][NS.c]); else if (NS.b == 0) namePage(); else if (NS.b == 1) nameAdd(' '); else if (NS.b == 2) nameDel(); else nameOk()
        }
        function nameAct(a) {
            if (a == 'u') nameMove(0, -1); else if (a == 'd') nameMove(0, 1); else if (a == 'l') nameMove(-1, 0); else if (a == 'r') nameMove(1, 0);
            else if (a == 'ok') nameSel(); else if (a == 'back') { if (NS.conf) { NS.conf = 0; A.b(500, .04) } else nameDel() }
            else if (a == 'page') { if (!NS.conf) namePage() } else if (a == 'start') { if (NS.conf) nameSel(); else { NS.r = 4; NS.b = 3; A.b(700, .03) } }
        }
        function nameRaw(e) {
            const k = e.key; if (e.ctrlKey || e.metaKey || e.altKey) return; A.init();
            const m = { ArrowUp: 'u', ArrowDown: 'd', ArrowLeft: 'l', ArrowRight: 'r' }[k];
            if (m) { nameAct(m); e.preventDefault(); return }
            if (k == 'Backspace') { nameAct('back'); e.preventDefault(); return }
            if (e.repeat) { e.preventDefault(); return }
            if (k == 'Enter') { nameAct('ok'); e.preventDefault(); return }
            if (k == 'Escape') { nameAct('back'); e.preventDefault(); return }
            if (k == 'Tab') { nameAct('page'); e.preventDefault(); return }
            if (!NS.conf && k.length == 1 && /^[A-Za-zÀ-ÿ0-9 .,;:!?'()+&@#_\-\/]$/.test(k)) { nameAdd(k); e.preventDefault() }
        }
        function nameTap(e) {
            const r = C.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * W, y = (e.clientY - r.top) / r.height * H;
            if (NS.conf) { if (y >= 78 && y <= 98) { if (x >= 56 && x < 116) { NS.sel = 0; nameSel() } else if (x >= 124 && x < 184) { NS.sel = 1; nameSel() } } return }
            if (y >= 40 && y < 100 && x >= 20 && x < 220) { NS.r = Math.floor((y - 40) / 15); NS.c = Math.floor((x - 20) / 20); nameSel() }
            else if (y >= 104 && y < 120 && x >= 10 && x < 230) { const b = Math.floor((x - 10) / 56); if (b >= 0 && b < 4) { NS.r = 4; NS.b = b; nameSel() } }
        }
        function ndraw() {
            const g = X.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#3b2a8c'); g.addColorStop(1, '#14102e'); X.fillStyle = g; X.fillRect(0, 0, W, H);
            for (let i = 0; i < 18; i++)R(i % 2 ? '#b794ff' : '#fff', (i * 47 + tm * 6 * (i % 3 + 1)) % W, (i * 29) % 100, 2, 2);
            tx('QUAL É O SEU NOME?', 120, 3, '#f8d030', 8, 'center'); hero(24, 38, AV.hero, 'd', (tm * 4 | 0) % 2, 1.1);
            for (let i = 0; i < NMAX; i++) { const x = 44 + i * 13; if (NS.t[i]) tx(NS.t[i], x + 6, 20, '#fff', 8, 'center'); R(i == NS.t.length && ((tm * 3) | 0) % 2 ? '#f8d030' : '#b794ff', x + 1, 31, 11, 2) }
            NPG[NS.p].forEach((row, r) => { for (let c = 0; c < 10; c++) { const x = 20 + c * 20, y = 40 + r * 15, sl = !NS.conf && NS.r == r && NS.c == c; rr(sl ? '#f8d030' : '#6a5aa8', x, y, 19, 14, 3); rr(sl ? '#7a4ad8' : '#2a2060', x + 1, y + 1, 17, 12, 2); tx(row[c], x + 9.5, y + 3, '#fff', 7, 'center') } });
            const lb = [NPN[(NS.p + 1) % 4], 'ESPAÇO', 'APAGAR', 'OK'];
            lb.forEach((l, b) => { const x = 10 + b * 56, sl = !NS.conf && NS.r == 4 && NS.b == b; rr(sl ? '#f8d030' : '#6a5aa8', x, 104, 52, 14, 3); rr(sl ? '#7a4ad8' : '#2a2060', x + 1, 105, 50, 12, 2); tx(l, x + 26, 107, '#fff', 6, 'center') });
            if (performance.now() < NS.mu) tx(NS.msg, 120, 121, '#ff8080', 6, 'center');
            else { tx('ENTER/A: escolher    BACKSPACE/B: apagar', 120, 124, '#b794ff', 6, 'center'); tx('TAB/X/Y: trocar tipo    START: ir ao OK', 120, 133, '#b794ff', 6, 'center'); tx('Pode digitar direto no teclado', 120, 142, '#8a7ac8', 6, 'center') }
            if (NS.conf) {
                X.fillStyle = 'rgba(8,4,24,.7)'; X.fillRect(0, 0, W, H); rr('#000', 29, 33, 182, 76, 6); rr('#f8d030', 30, 34, 180, 74, 5); rr('#2a2060', 32, 36, 176, 70, 4);
                tx('O seu nome é', 120, 42, '#fff', 7, 'center'); tx(NS.t + '?', 120, 56, '#f8d030', 10, 'center');
                [['SIM', 56], ['NÃO', 124]].forEach(([l, x], i) => { const sl = NS.sel == i; rr(sl ? '#f8d030' : '#6a5aa8', x, 80, 60, 18, 3); rr(sl ? '#7a4ad8' : '#3a2a78', x + 1, 81, 58, 16, 2); tx(l, x + 30, 85, '#fff', 8, 'center') })
            }
        }
