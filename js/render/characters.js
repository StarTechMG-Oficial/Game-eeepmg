        const HI = {}, gi = k => { let i = HI[k]; if (!i) { i = HI[k] = new Image(); i.src = SPR[k] } return i };
        const shd = (cx, by, r) => { X.fillStyle = 'rgba(0,0,0,.28)'; X.beginPath(); X.ellipse(cx, by - 1, r, r / 3, 0, 0, 7); X.fill() };
        // personagens jogáveis (pixel art): direção, passo (0 parado, 1 passo, 2 apoio), escala
        const LEGS={girl_f:[.56,40],girl_b:[.56,36],boy_f:[.55,32],boy_b:[.55,31]};
        function hero(cx, by, h, d, st, s = 1, ph = 0, ft = 0) {
            if (st && !ph) { ph = (tm * 2.2) % 1; ft = ((tm * 1.1) | 0) & 1 }
            const side = d == 'l' || d == 'r', mv = st > 0 && ph > 0, sw = mv ? Math.sin(Math.PI * ph) : 0;
            if (side) {
                const wk = mv && ph > .14 && ph < .86, k = h + '_' + (wk ? 'walk' : d), fl = wk && d == 'l', i = gi(k); if (!(i.complete && i.naturalWidth)) return;
                const w = i.naturalWidth * .165 * s, hh = i.naturalHeight * .165 * s, sq = mv ? 1 + sw * .012 : 1 + Math.sin(tm * 2.6) * .012;
                shd(cx, by, 6 * s); X.save(); X.translate(cx, by - sw * 1.3 * s); X.rotate(mv ? (d == 'r' ? .035 : -.035) * sw : 0); if (fl) X.scale(-1, 1); X.scale(2 - sq, sq); X.drawImage(i, -w / 2, -hh, w, hh); X.restore(); return
            }
            const k = h + '_' + (d == 'u' ? 'b' : 'f'), i = gi(k); if (!(i.complete && i.naturalWidth)) return;
            const iw = i.naturalWidth, ih = i.naturalHeight, sc = .165 * s, lg = LEGS[k.replace(/^(girl|boy)[NWL]/, '$1')] || [.55, iw >> 1], hp = Math.round(ih * lg[0]), sp = lg[1], lh = ih - hp, lift = sw * 15, bob = sw * 7, sway = (ft ? -1 : 1) * .035 * sw;
            shd(cx, by, 6 * s); X.save(); X.translate(cx, by); X.scale(sc, sc * (mv ? 1 : 1 + Math.sin(tm * 2.6) * .012));
            if (!mv) X.drawImage(i, -iw / 2, -ih);
            else {
                X.drawImage(i, 0, hp, sp, lh, -iw / 2, -lh, sp, ft ? lh : lh - lift);
                X.drawImage(i, sp, hp, iw - sp, lh, -iw / 2 + sp, -lh, iw - sp, ft ? lh - lift : lh);
                X.save(); X.translate(0, -lh - bob); X.rotate(sway); X.drawImage(i, 0, 0, iw, hp + 6, -iw / 2, -hp, iw, hp + 6); X.restore()
            }
            X.restore()
        }
        function npc(k, cx, by, lh, bob = 0) { const i = gi(k); if (!(i.complete && i.naturalWidth)) return; const w = i.naturalWidth * lh / i.naturalHeight; shd(cx, by, lh * .22); X.drawImage(i, cx - w / 2, by - lh + bob, w, lh) }
