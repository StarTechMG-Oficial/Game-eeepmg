        // ===== Efeitos: partículas, câmera suave, dicas de interação =====
let DT=.016,OA=0;
const PT=[],TF=[],BA={},CAM={x:0,y:0,m:null},PS={x:120,y:80},TS={t:'',c:'#fff',a:9},BN={t:'',a:9};
let KL=matchMedia('(pointer:coarse)').matches?'A':'E';const rnd=Math.random;
// letra de confirmar: E no teclado, A no controle ou no toque (muda sozinha conforme o último comando usado)
const HK='Setas/WASD: andar (duas teclas = diagonal) · E/Espaço: interagir · Enter: avançar · M: menu · Shift: correr · Esc: voltar',HP='Direcional: andar · A: interagir/avançar · B: voltar · X: trocar letras · Start: menu';
function setKL(v){if(KL==v)return;KL=v;const h=document.getElementById('h');if(h)h.textContent=v=='E'?HK:HP}
const pt = (x, y, vx, vy, life, c, s = 1, g = 0, sp = 0, o) => { if (PT.length < 400) PT.push({ x, y, vx, vy, life, max: life, c, s, g, sp, ...o }) };
        const burst = (x, y, c, n = 14, sp = 0) => { for (let i = 0; i < n; i++) { const a = rnd() * 6.283, v = 20 + rnd() * 40; pt(x, y, Math.cos(a) * v, Math.sin(a) * v - 20, .6 + rnd() * .5, i % 3 ? c : '#fff', 2, 90, sp) } };
        function enterMap(){PT.length=0;CAM.m=null;BN.t=RN[cur]||'';BN.a=0}
function stepFx(){const c=(MAPS[cur].m[P.y]||[])[P.x],sand=c=='s',run=Hd.sh;for(let i=0;i<(run?4:2);i++)pt(P.x*TSZ+7+rnd()*9,P.y*TSZ+21,(rnd()-.5)*24-DX[P.d]*12,-9-rnd()*12,.35+rnd()*.15,sand?(i%2?'#c9a86a':'#ecd9a8'):'#e8e0d0',1,45,0,{al:.8})}
function bumpFx() { const x = P.x * TSZ + 12 + DX[P.d] * 13, y = P.y * TSZ + 12 + DY[P.d] * 13; for (let i = 0; i < 4; i++) pt(x, y, (rnd() - .5) * 45, (rnd() - .5) * 45 - 9, .3, '#fff', 1, 60) }
function poke(fx, fy) { TF.push({ m: cur, x: fx, y: fy, t: .35 }); for (let i = 0; i < 5; i++) { const a = i * 1.2566; pt(fx * TSZ + 12, fy * TSZ + 12, Math.cos(a) * 42, Math.sin(a) * 42 - 12, .45, '#fff6b0', 3, 60) } }
function badgeFx(n) { BA[n.id] = tm; TS.t = n.b; TS.l = 'INSÍGNIA'; TS.c = n.c; TS.a = 0; A.arp(); burst(P.x * TSZ + 12, P.y * TSZ - 6, n.c, 45) }
        function tgt() {
            if (mode != 'play' || D || ov || F.d || P.mv) return null;
            const fx = P.x + DX[P.d], fy = P.y + DY[P.d], n = NP.find(n => n.m == cur && n.x == fx && n.y == fy);
            if (n) return { x: fx, y: fy, n };
            const c = (MAPS[cur].m[fy] || [])[fx];
            return c && (TX[cur + fx + ',' + fy] || TX[cur + c] || TX[c]) ? { x: fx, y: fy, c } : null
        }
        function birds() { X.strokeStyle = '#1c2a58'; X.lineWidth = 1; for (let i = 0; i < 3; i++) { const x = ((tm * (14 + i * 4) + i * 90) % (W + 40)) - 20, y = 18 + i * 14 + Math.sin(tm * 2 + i) * 3, f = Math.sin(tm * 10 + i * 2) * 2.2; X.beginPath(); X.moveTo(x - 4, y - f); X.lineTo(x, y); X.lineTo(x + 4, y - f); X.stroke() } }
        function drawPT(sp, cx = 0, cy = 0) { PT.forEach(p => { if (!!p.sp != !!sp) return; X.globalAlpha = Math.max(0, Math.min(1, p.life / p.max * 2, (p.max - p.life) * 5)) * (p.al == null ? 1 : p.al); R(p.c, p.x - cx, p.y - cy, p.s, p.s) }); X.globalAlpha = 1 }
function fxWorld(cx,cy){
TF.forEach(f=>{if(f.m!=cur)return;const k=f.t/.35,sx=f.x*TSZ-cx,sy=f.y*TSZ-cy,g=(1-k)*6;X.globalAlpha=k*.55;R('#fff',sx,sy,24,24);X.globalAlpha=k;X.strokeStyle='#fff';X.lineWidth=1;X.strokeRect(sx-g+.5,sy-g+.5,23+g*2,23+g*2);X.globalAlpha=1});
const t = tgt();
NP.forEach(n => { if (n.m != cur || G.t[n.id] || (t && t.n == n)) return; const top = n.y * TSZ - cy + 24 - (n.im ? n.lh : 32); tx('!', n.x * TSZ - cx + 12, top - 13 - Math.abs(Math.sin(tm * 5 + n.x)) * 4, '#f8d030', 8, 'center') });
if (t) {
    const k = Math.abs(Math.sin(tm * 4)) * 3, sx = t.x * TSZ - cx + 12, top = t.n ? t.y * TSZ - cy + 24 - (t.n.im ? t.n.lh : 32) : t.y * TSZ - cy, by = Math.max(1, top - 21 - k);
    if (!t.n) { const x = t.x * TSZ - cx, y = t.y * TSZ - cy; X.globalAlpha = .55 + .4 * Math.sin(tm * 6); [[0, 0, 0, 0], [19, 0, 22, 0], [0, 22, 0, 19], [19, 22, 22, 22]].forEach(([a, b, c, d]) => { R('#fff', x + a, y + b, 4, 1); R('#fff', x + c, y + d, 1, 4) }); X.globalAlpha = 1 }
    X.fillStyle = '#000'; X.beginPath(); X.moveTo(sx - 4, by + 15); X.lineTo(sx + 4, by + 15); X.lineTo(sx, by + 21); X.fill(); rr('#000', sx - 9, by, 18, 16, 4); rr('#f6f0ff', sx - 7, by + 1, 14, 13, 3);
    X.fillStyle = '#f6f0ff'; X.beginPath(); X.moveTo(sx - 3, by + 15); X.lineTo(sx + 3, by + 15); X.lineTo(sx, by + 18.5); X.fill(); tx(KL, sx, by + 4, '#7a2fd0', 6, 'center')
}
drawPT(0,cx,cy)}
function drawBN(){if(mode!='play')return;X.textBaseline='top';X.textAlign='left';X.font='8px '+FN;
const bn=BN.t&&BN.a<2.8;
if(bn){const k=BN.a<.35?BN.a/.35:BN.a>2.4?(2.8-BN.a)/.4:1,y=-20+28*k*(2-k);box(6,y,BN.t.length*8+18,16);X.fillStyle='#7a2fd0';X.fillText(BN.t,15,y+4)}
const isAch=TS.l==='INSÍGNIA'||TS.l==='CONQUISTA',dur=isAch?5:3.2;
if(TS.t&&TS.a<dur){const k=TS.a<.35?TS.a/.35:TS.a>dur-.4?(dur-TS.a)/.4:1,w=(TS.t.length+11)*8+26,x=(W-w)/2,y=-24+34*k*(2-k)+(bn?18:0);box(x,y,w,18);R('#000',x+8,y+5,8,8);R(TS.c,x+9,y+6,6,6);X.fillStyle='#7a2fd0';X.fillText((TS.l||'INSÍGNIA')+': '+TS.t,x+22,y+5)}}
function fxUpdate(dt){
if(mode=='play'&&Math.random()<dt*6){const ts=TREES.filter(t=>t.m==cur&&Math.abs(t.x-P.x)<9&&Math.abs(t.y-P.y)<7);if(ts.length){const t=ts[(Math.random()*ts.length)|0],lc=['#58b856','#86d870','#b8d048','#d89a30'];pt(t.x*TSZ+4+Math.random()*16,t.y*TSZ-20+Math.random()*10,3+Math.random()*5,5+Math.random()*5,3.4,lc[(Math.random()*4)|0],2,3,0,{sw:3+Math.random()*2,sa:16,ph:Math.random()*6})}}
for(let i=PT.length-1;i>=0;i--){const p=PT[i];p.life-=dt;if(p.life<=0){PT.splice(i,1);continue}p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.sw)p.x+=Math.sin(tm*p.sw+p.ph)*p.sa*dt}
TS.a+=dt;BN.a+=dt;if(ASK>0&&mode=='play'&&!D&&!ov&&!F.d){ASK-=dt;if(ASK<=0)askContinue()}if(P.bt>0)P.bt=Math.max(0,P.bt-dt);OA=ov?Math.min(1,OA+dt*6):0;
for(let i=TF.length-1;i>=0;i--){TF[i].t-=dt;if(TF[i].t<=0)TF.splice(i,1)}
if (mode == 'title') { if (rnd() < dt * 8) pt(40 + rnd() * 160, 6 + rnd() * 44, 0, -4, .9, rnd() < .5 ? '#fff6b0' : '#fff', 1, 0, 1) }
            else if (mode == 'create') { if (rnd() < dt * 10) pt((AV.hero == 'girl' ? 14 : 126) + rnd() * 100, 24 + rnd() * 80, 0, -10, .8, '#f8d030', 1, 0, 1) }
            else if (mode == 'end') {
                if (rnd() < dt * 1.5) burst(20 + rnd() * 200, 14 + rnd() * 40, ['#f8d030', '#58e868', '#ff6a8a', '#7ab8ff'][rnd() * 4 | 0], 24, 1);
                if (rnd() < dt * 16) pt(rnd() * W, -2, 0, 22 + rnd() * 16, 6, ['#f8d030', '#58e868', '#ff6a8a', '#7ab8ff', '#fff'][rnd() * 5 | 0], 2, 0, 1, { sw: 4, sa: 10, ph: rnd() * 6 })
            }else if(mode=='play'){
NP.forEach(n=>{if(n.m!=cur)return;n.hop=Math.max(0,(n.hop||0)-dt);const dd=Math.abs(P.x-n.x)+Math.abs(P.y-n.y);if(dd<=3){if(!n.nr){n.nr=1;n.hop=.32;if(!G.t[n.id])A.pop()}}else if(dd>4)n.nr=0})}}
