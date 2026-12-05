// ===== Diálogo: fila de páginas, máquina de escrever, escolhas =====
const wrap=t=>{const r=[];let l='';t.split(' ').forEach(w=>{if((l+' '+w).trim().length>26){r.push(l);l=w}else l=(l+' '+w).trim()});r.push(l);return r};
function say(ls,done,ch,who){const pg=[];[].concat(ls).forEach(t=>{const r=wrap(t);for(let i=0;i<r.length;i+=3)pg.push(r.slice(i,i+3).join('\n'))});D={pg,i:0,n:0,done,ch:ch&&{...ch,s:0},who}}
function adv(){if(!D)return;const L=D.pg[D.i].length;if(D.n<L){D.n=L;return}
if(D.i<D.pg.length-1){D.i++;D.n=0;A.b(700,.04);return}
if(D.ch){const c=D.ch;D=null;A.ok();c.cb(c.s);return}const f=D.done;D=null;f&&f()}
function drawD() {
            if (!D) return; const eo = Math.pow(1 - Math.min(1, (D.age || 0) * 7), 2) * 26; X.save(); X.translate(0, eo); const t = D.pg[D.i], last = D.i == D.pg.length - 1, rdy = D.n >= t.length; X.textBaseline = 'top'; X.textAlign = 'left';
            if (t) {
                box(4, 102, 232, 54); if (D.who) { const w = D.who.length * 8 + 14; box(6, 90, w, 16); X.font = '8px ' + FN; X.fillStyle = '#7a2fd0'; X.fillText(D.who, 13, 94) }
                X.font = '8px ' + FN; X.fillStyle = '#2e1a54'; t.slice(0, D.n | 0).split('\n').forEach((l, j) => X.fillText(l, 12, 110 + j * 13));
                if (rdy && !(last && D.ch)) { const bo = Math.abs(Math.sin(tm * 5)) * 2.5; X.fillStyle = '#8a4af0'; X.beginPath(); X.moveTo(222, 142 + bo); X.lineTo(230, 142 + bo); X.lineTo(226, 147 + bo); X.fill() }
            }
            if (D.ch && last && rdy) { const o = D.ch.o, rh = o.length > 6 ? 10 : o.length > 4 ? 12 : 14, w = Math.max(...o.map(s => s.length)) * 8 + 28, h = o.length * rh + 12, y = Math.max(2, (t ? 98 : 150) - h); box(236 - w, y, w, h); X.font = '8px ' + FN; X.fillStyle = '#2e1a54'; o.forEach((s, j) => X.fillText((j == D.ch.s ? '>' : ' ') + s, 245 - w, y + 7 + j * rh)) } X.restore()
        }
