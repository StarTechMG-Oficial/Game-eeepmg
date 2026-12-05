        // ----- controle (gamepad): no modo nome usa as ações da tela; nos demais, emula o teclado -----
        const GP = { prev: {}, rep: {}, sync: 0, last: 0 }, GK = { u: 'arrowup', d: 'arrowdown', l: 'arrowleft', r: 'arrowright' };
        function gpDown(k) {
            setKL('A');
            if (mode == 'name') { const m = { u: 'u', d: 'd', l: 'l', r: 'r', A: 'ok', B: 'back', X: 'page', Y: 'page', S: 'start' }[k]; if (m) nameAct(m); return }
            if (GK[k]) key(GK[k], 1); else if (k == 'A') key('enter', 1); else if (k == 'B') key('escape', 1); else if (k == 'X') key('m', 1); else if (k == 'Y') key('n', 1); else if (k == 'S') key('escape', 1)
        }
        function gpUp(k) { if (mode != 'name' && GK[k]) key(GK[k], 0) }
        // ----- mapeamento do controle: padrão (botões 12-15 / hat / A,B,X,Y,Start) ou aprendido na tela "Configurar controle" -----
        const PADK = 'eeepmg_pad', PSTEPS = [['u', 'CIMA'], ['d', 'BAIXO'], ['l', 'ESQUERDA'], ['r', 'DIREITA'], ['A', 'BOTÃO A (confirmar)'], ['B', 'BOTÃO B (voltar)'], ['X', 'BOTÃO X (trocar letras)'], ['S', 'START']];
        const hat = v => ({ t: 'h', i: 9, v }), DEF = { u: [{ t: 'b', i: 12 }, hat(-1), hat(-.714), hat(1)], d: [{ t: 'b', i: 13 }, hat(-.143), hat(.143), hat(.428)], l: [{ t: 'b', i: 14 }, hat(.428), hat(.714), hat(1)], r: [{ t: 'b', i: 15 }, hat(-.714), hat(-.428), hat(-.143)], A: [{ t: 'b', i: 0 }], B: [{ t: 'b', i: 1 }], X: [{ t: 'b', i: 2 }], Y: [{ t: 'b', i: 3 }], S: [{ t: 'b', i: 9 }] };
        let PMAP = null; try { const m = JSON.parse(localStorage.getItem(PADK)); if (m && PSTEPS.every(x => m[x[0]])) { PMAP = Object.assign({}, DEF); PSTEPS.forEach(x => PMAP[x[0]] = [m[x[0]]]) } } catch (e) { }
        const PC = { step: 0, base: null, hold: 0, end: 0, ret: 'title', t: {} };
        const rd = (p, b) => { if (b.t == 'b') return !!(p.buttons[b.i] && p.buttons[b.i].pressed); const v = p.axes[b.i]; if (v == null) return false; return b.t == 'a' ? v * b.s > .5 : Math.abs(v - b.v) < .1 };
        const padList = () => [...(navigator.getGamepads ? navigator.getGamepads() : [])].filter(q => q && q.connected);
        const padOn = p => p.buttons.some(b => b.pressed) || p.axes.some((v, i) => i < 8 && Math.abs(v) > .6);
        const padSnap = p => ({ b: p.buttons.map(b => !!b.pressed), a: [...p.axes] });
        function padDiff(p, s0) {
            for (let i = 0; i < p.buttons.length; i++) if (p.buttons[i].pressed && !s0.b[i]) return { t: 'b', i };
            for (let i = 0; i < p.axes.length; i++) { const v = p.axes[i], w = s0.a[i] == null ? 0 : s0.a[i]; if (Math.abs(v - w) > .5) return (i >= 8 || Math.abs(w) > 1.1) ? { t: 'h', i, v: +v.toFixed(3) } : { t: 'a', i, s: v > w ? 1 : -1 } }
            return null
        }
        function padOpen(ret) { PC.step = 0; PC.base = null; PC.hold = 0; PC.end = 0; PC.ret = ret; PC.t = {}; D = null; for (const k in Hd) Hd[k] = 0; mode = 'pad'; A.b(700, .03) }
        function padExit() { GP.sync = 1; if (PC.ret == 'title') showTitle(); else mode = 'play' }
        function padStep(p) {
            if (performance.now() < PC.end) return; if (PC.end) { PC.end = 0; padExit(); return }
            if (!PC.base) { PC.base = padSnap(p); return }
            const d = padDiff(p, PC.base); if (PC.hold) { if (!d) PC.hold = 0; return } if (!d) return;
            PC.t[PSTEPS[PC.step][0]] = d; PC.step++; PC.hold = 1; A.b(800, .05);
            if (PC.step >= PSTEPS.length) { try { localStorage.setItem(PADK, JSON.stringify(PC.t)) } catch (e) { } PMAP = Object.assign({}, DEF); PSTEPS.forEach(x => PMAP[x[0]] = [PC.t[x[0]]]); A.ok(); PC.end = performance.now() + 1500 }
        }
        function pdraw() {
            const g = X.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#3b2a8c'); g.addColorStop(1, '#14102e'); X.fillStyle = g; X.fillRect(0, 0, W, H);
            tx('CONFIGURAR CONTROLE', 120, 4, '#f8d030', 8, 'center'); const ps = padList();
            if (!ps.length) { tx('Nenhum controle detectado.', 120, 40, '#fff', 8, 'center'); tx('Ligue o dongle USB e aperte um botão', 120, 56, '#b794ff', 6, 'center'); tx('do controle para ele aparecer.', 120, 66, '#b794ff', 6, 'center') }
            else {
                tx(String(ps[0].id).slice(0, 44), 120, 16, '#8a7ac8', 5, 'center');
                if (PC.end) tx('Controle configurado!', 120, 64, '#7fe08a', 10, 'center');
                else { tx('Aperte no controle:', 120, 34, '#fff', 7, 'center'); tx(PSTEPS[PC.step][1], 120, 52, ((tm * 3) | 0) % 2 ? '#f8d030' : '#fff', 10, 'center'); tx('Use só o direcional e os botões (não o analógico).', 120, 76, '#b794ff', 5, 'center') }
                PSTEPS.forEach((st, i) => R(PC.end || i < PC.step ? '#7fe08a' : i == PC.step ? '#f8d030' : '#4a3a98', 40 + i * 20, 94, 16, 6))
            }
            tx('Esc ou Backspace: cancelar', 120, 140, '#8a7ac8', 6, 'center')
        }
        function gpPoll() {
            const ls = padList(); if (!ls.length) return; const p = ls.find(padOn) || ls[GP.last] || ls[0]; GP.last = ls.indexOf(p);
            if (mode == 'pad') { padStep(p); return }
            const map = PMAP || DEF, st = {}; for (const k in map) st[k] = map[k].some(b => rd(p, b));
            if (GP.sync) { GP.sync = 0; GP.prev = st; return }
            const now = performance.now();
            for (const k in st) { const was = GP.prev[k]; if (st[k] && !was) { gpDown(k); GP.rep[k] = now + 300 } else if (st[k] && was && GK[k] && mode == 'name' && now >= GP.rep[k]) { gpDown(k); GP.rep[k] = now + 100 } else if (!st[k] && was) gpUp(k); GP.prev[k] = st[k] }
        }
        setInterval(gpPoll, 16);

        document.querySelectorAll('[data-k]').forEach(b => { const ks = b.dataset.k.split('+'); let t1 = 0, t2 = 0; const stop = () => { clearTimeout(t1); clearInterval(t2) }; b.addEventListener('pointerdown', e => { e.preventDefault(); setKL('A'); if (mode == 'name') { if (ks.length > 1) return; key(ks[0], 1); if (ks[0].startsWith('arrow')) { stop(); t1 = setTimeout(() => { t2 = setInterval(() => { if (mode == 'name') key(ks[0], 1); else stop() }, 100) }, 300) } return } ks.forEach(k => key(k, 1)) });['pointerup', 'pointerleave', 'pointercancel'].forEach(t => b.addEventListener(t, () => { stop(); ks.forEach(k => key(k, 0)) })) });
const FS=document.getElementById('fsBtn');FS.addEventListener('click',()=>{const d=document.fullscreenElement||document.webkitFullscreenElement;if(d)d.exitFullscreen?d.exitFullscreen():d.webkitExitFullscreen();else C.requestFullscreen?C.requestFullscreen():C.webkitRequestFullscreen();A.init()});
document.addEventListener('fullscreenchange',()=>{FS.textContent=document.fullscreenElement?'⛶':'⛶'},false);
