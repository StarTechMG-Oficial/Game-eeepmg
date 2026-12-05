function cdraw() {
            const g = X.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#3b2a8c'); g.addColorStop(1, '#14102e'); X.fillStyle = g; X.fillRect(0, 0, W, H);
            for (let i = 0; i < 18; i++)R(i % 2 ? '#b794ff' : '#fff', (i * 47 + tm * 6 * (i % 3 + 1)) % W, (i * 29) % 100, 2, 2);
            tx('ESCOLHA SEU PERSONAGEM', 120, 3, '#f8d030', 8, 'center');
            HEROES.forEach(([h, l], i) => {
                const cx = 5 + (i % 4) * 58, cy = 13 + ((i / 4) | 0) * 52, s = AV.hero == h, y = s ? cy - 2 + Math.sin(tm * 4) * 1 : cy;
                rr('#000', cx - 1, y - 1, 56, 50, 5); rr(s ? '#f8d030' : '#6a5aa8', cx, y, 54, 48, 4); rr(s ? '#b794ff' : '#2a2060', cx + 1, y + 1, 52, 46, 3);
                X.globalAlpha = s ? 1 : .55; hero(cx + 27, y + 45, h, s ? ['d', 'r', 'u', 'l'][(tm / 1.2 | 0) % 4] : 'd', 0, 1.05); X.globalAlpha = 1; tx(l, cx + 27, y + 3, s ? '#fff' : '#9a8ad8', 6, 'center')
            });
            X.textBaseline = 'top'; X.textAlign = 'left'; X.font = '8px ' + FN;
            X.fillStyle = CR == 0 ? '#f8d030' : '#fff'; X.fillText((CR == 0 ? '>' : ' ') + 'Nome: ' + (AV.name || '(digite)'), 14, 117);
            X.fillStyle = CR == 1 ? '#f8d030' : '#fff'; X.fillText((CR == 1 ? '>' : ' ') + 'COMEÇAR!', 14, 130);
            X.fillStyle = '#b794ff'; X.font = '6px ' + FN; X.fillText('< > personagem   ' + KL + ': escolher / nome', 14, 147)
        }
        function title() {
            X.imageSmoothingEnabled = false; X.drawImage(titleScene(), 0, 0, W, H); X.imageSmoothingEnabled = true;
            [[0, 22, 30], [90, 40, 22], [160, 16, 36]].forEach(([x, y, w], i) => { const c = ((x + tm * (4 + i * 2)) % (W + 60)) - 30; X.globalAlpha = .45; rr('#ffe4f8', c, y, w, 8, 4); rr('#ffe4f8', c + 6, y - 4, w * .55, 8, 4); X.globalAlpha = 1 });
            birds();
            hero(54, 131 - Math.max(0, Math.sin(tm * 3)) * 5, 'girl', 'd', 0, 1.1); hero(100, 131 - Math.max(0, Math.sin(tm * 3 + 2)) * 5, 'boy', 'd', 0, 1.1);
            gtx('EEEP', 120, 6, 4, 'center'); gtx('MIGUEL GURGEL', 120, 38, 2, 'center'); tx('Desenvolvimento de Sistemas', 120, 58, '#fff', 8, 'center')
        }
        function endScr() {
            R('#183060', 0, 0, W, H); for (let i = 0; i < 24; i++)R(((tm * 1.5 + i) | 0) % 3 ? '#fff' : '#5a78c8', (i * 53) % W, (i * 37) % H, 2, 2);
            tx('PARABÉNS, ' + (AV.name || 'Aluno') + '!', 120, 8, '#f8d030', 8, 'center'); hero(120, 98 - Math.abs(Math.sin(tm * 6)) * 5, AV.hero, 'd', (tm * 4 | 0) % 2, 2.5);
            tx('Siga o Instagram oficial', 120, 106, '#fff', 8, 'center'); tx('da EEEP Miguel Gurgel e', 120, 118, '#fff', 8, 'center'); tx('fique de olho nas inscrições!', 120, 130, '#58e868', 8, 'center'); tx('Enter: voltar ao título', 120, 148, '#aab', 6, 'center')
        }
        function vg() { const g = X.createRadialGradient(120, 80, 60, 120, 80, 150); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(10,8,30,.35)'); X.fillStyle = g; X.fillRect(0, 0, W, H) }
