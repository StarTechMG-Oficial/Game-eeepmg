        // ===== Atualização (delta time) =====
        function update(dt) {
            tm += dt; DT = dt; fxUpdate(dt);
            if (F.d == 1) { F.a += dt * 3.6; if (F.a >= 1) { F.a = 1; const f = F.cb; F.cb = null; f && f() } } else if (F.d == -1) { F.a -= dt * 3.6; if (F.a <= 0) { F.a = 0; F.d = 0 } }
            if (D) { const L = D.pg[D.i].length; D.age = (D.age || 0) + dt; if (D.w > 0) D.w -= dt; else if (D.n < L) { const p = D.n | 0; D.n = Math.min(L, D.n + dt * 40); const q = D.n | 0; if (q > p) { const c_ = D.pg[D.i][q - 1]; if (q < L) { if ('.!?'.includes(c_)) D.w = .15; else if (c_ == ',') D.w = .07 } if (q % 3 == 0) A.txt() } } }
            if (mode != 'play') return;
            if (P.mv > 0) { P.mv += dt * (Hd.sh ? 9 : 5.5) / (P.dg ? 1.41 : 1); if (P.mv >= 1) { P.mv = 0; P.x = P.tx; P.y = P.ty; P.fr ^= 1; A.step(); stepFx(); arrive() } }
            if (!P.mv && !D && !ov && !F.d) {
                const vy = Hd.u ? -1 : Hd.d ? 1 : 0, hx = Hd.l ? -1 : Hd.r ? 1 : 0;
                if (vy || hx) {
                    let mx = hx, my = vy, dg = 0;
                    if (hx && vy) {
                        const cx = P.x + hx, cy = P.y + vy;
                        if (free(cx, cy) && !isDoor(cur, cx, cy) && free(cx, P.y) && free(P.x, cy)) dg = 1;
                        else if (free(cx, P.y)) my = 0; else if (free(P.x, cy)) mx = 0
                    }
                    P.d = mx ? (mx < 0 ? 'l' : 'r') : (my < 0 ? 'u' : 'd');
                    const nx = P.x + mx, ny = P.y + my;
                    if (free(nx, ny)) { P.tx = nx; P.ty = ny; P.dg = dg; P.mv = .001; P.bl = 0 } else if (!P.bl) { P.bl = 1; P.bt = .16; A.bump(); bumpFx() }
                } else P.bl = 0
            }
        }
