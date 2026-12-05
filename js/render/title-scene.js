// ===== Cena do título: frente da escola (calçada, rua, muro verde e branco, grade verde), pixel art detalhada =====
let TSCN=null;
function titleScene(){if(TSCN)return TSCN;
const cv=document.createElement('canvas');cv.width=720;cv.height=480;const q=cv.getContext('2d'),rg=mkrng(4242);
const P=(x,y,w,h,col,a)=>{q.globalAlpha=a==null?1:a;q.fillStyle=col;q.fillRect(Math.round(x),Math.round(y),Math.max(1,Math.round(w)),Math.max(1,Math.round(h)))};
const N=(x,y,w,h,cols,n,a)=>{for(let i=0;i<n;i++)P(x+(rg()*w|0),y+(rg()*h|0),1,1,cols[(rg()*cols.length)|0],a)};
const D=(cx,cy,r,col,a)=>{for(let y=Math.ceil(cy-r);y<=Math.floor(cy+r);y++){const dy=y+.5-cy,w=Math.sqrt(Math.max(0,r*r-dy*dy));if(w>.4)P(cx-w,y,2*w,1,col,a)}};
const E=(cx,cy,rx,ry,col,a)=>{for(let y=Math.ceil(cy-ry);y<=Math.floor(cy+ry);y++){const dy=(y+.5-cy)/ry,w=rx*Math.sqrt(Math.max(0,1-dy*dy));if(w>.4)P(cx-w,y,2*w,1,col,a)}};
const BV=(x,y,w,h,hi,lo,a)=>{P(x,y,w,1,hi,a);P(x,y,1,h,hi,a);P(x,y+h-1,w,1,lo,a);P(x+w-1,y,1,h,lo,a)};
const hx=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),mix=(a,b,t)=>{const A=hx(a),B=hx(b);return '#'+A.map((v,i)=>('0'+Math.round(v+(B[i]-v)*t).toString(16)).slice(-2)).join('')};
const GRN='#2fa860',GH='#58d088',GD='#1d7a3e',GDD='#14592c';
// --- céu de fim de tarde
const stops=[[0,'#241268'],[110,'#4a2aa8'],[190,'#8a46d0'],[250,'#c870e0'],[310,'#f4a8d0']];
const sky=y=>{for(let i=1;i<stops.length;i++)if(y<=stops[i][0]){const a=stops[i-1],b=stops[i];return mix(a[1],b[1],(y-a[0])/(b[0]-a[0]))}return stops[4][1]};
for(let y=0;y<320;y++)P(0,y,720,1,sky(y));for(let y=0;y<320;y+=6)N(0,y,720,6,[sky(y+9)],30);
for(let i=0;i<56;i++){const y=rg()*170|0;P(rg()*720|0,y,rg()<.2?2:1,rg()<.2?2:1,rg()<.5?'#ffffff':'#ffd0f0',.4+rg()*.5)}
D(560,306,150,'#ffc8e8',.08);D(560,306,95,'#ffd8f0',.1);D(560,306,50,'#fff0f8',.12);
// linha de árvores ao fundo
for(let x=-10;x<740;x+=13){const r=12+rg()*15;D(x,292+rg()*7-r*.15,r,'#5a2e9a');}
for(let x=-6;x<740;x+=11){const r=9+rg()*11;D(x,300,r,'#46227e')}P(0,298,720,30,'#3a1a6a');
// --- prédio da escola
const rooftiles=(x0,x1,y0,rows)=>{P(x0,y0,x1-x0,rows*8,'#7a3220');for(let j=0;j<rows;j++)for(let x=x0-(j%2)*12;x<x1;x+=24){const c=sh('#b8583a',.9+rg()*.2);P(x,y0+j*8,23,7,c);P(x,y0+j*8,23,1,'#d87850');P(x+20,y0+j*8,3,7,'#8a3c26');P(x,y0+j*8+7,23,1,'#6a2c1a')}};
rooftiles(20,700,204,4);P(20,200,680,5,'#6a2c1a');P(20,200,680,2,'#a04830');
P(14,236,692,8,'#e8e4da');P(14,236,692,2,'#ffffff');P(14,242,692,2,'#9a9690');P(20,244,680,12,'#000000',.16);
P(20,244,680,58,'#f2eee2');N(20,244,680,58,['#e2ddcc','#fffdf4','#d8d2c0'],520);P(20,244,680,2,'#d8d4c4');P(20,288,680,14,GRN);P(20,288,680,2,GH);P(20,299,680,3,GD);
const win=(x)=>{const y=252;P(x-1,y-1,58,40,'#6a7078');P(x,y,56,38,'#ffffff');for(let j=0;j<28;j++)P(x+5,y+5+j,46,1,mix('#b8e4f8','#5aa0cc',j/28));P(x+5,y+5,46,28,'#ffffff',0);for(let i=0;i<8;i++){P(x+8+i*5,y+30-i*3,3,1,'#ffffff',.45);P(x+26+i*4,y+26-i*3,2,1,'#ffffff',.3)}P(x+27,y+5,2,28,'#ffffff');P(x+5,y+18,46,2,'#ffffff');BV(x+5,y+5,46,28,'#8a9098','#ffffff');P(x-3,y+38,62,4,'#d0ccc0');P(x-3,y+41,62,2,'#8a8680')};
[60,140,220,(720-60-56),(720-140-56),(720-220-56)].forEach(win);
// porta central com alpendre
rooftiles(252,468,192,4);P(252,188,216,5,'#6a2c1a');P(252,188,216,2,'#a04830');P(246,224,228,8,'#e8e4da');P(246,224,228,2,'#ffffff');P(246,230,228,2,'#9a9690');
P(262,232,196,32,'#14592c');P(264,234,192,28,'#1f7a3a');BV(264,234,192,28,'#58b078','#0e3c1e');
const GF2=GF;const bmp=(s,x,y,ps,col)=>{[...s].forEach((ch,gi)=>{(GF2[ch]||GF2['?']).split('/').forEach((r,ry)=>{for(let cx=0;cx<5;cx++)if(r[cx]=='1')P(x+gi*6*ps+cx*ps,y+ry*ps,ps,ps,col)})})};
bmp('EEEP COMENDADOR',360-(15*6*2-2)/2,235,2,'#ffffff');bmp('MIGUEL GURGEL',360-(13*6*2-2)/2,248,2,'#f8e070');
P(270,264,14,38,GRN);P(270,264,4,38,GH);P(280,264,4,38,GD);P(436,264,14,38,GRN);P(436,264,4,38,GH);P(446,264,4,38,GD);P(268,262,18,4,'#e8e4da');P(434,262,18,4,'#e8e4da');
P(288,266,144,36,'#14222a');for(const dx of[0,70]){P(292+dx,268,66,34,'#2a8a4e');P(294+dx,270,62,30,'#9fd8f0');for(let j=0;j<30;j++)P(294+dx,270+j,62,1,mix('#c8ecff','#6ab0d8',j/30));for(let i=0;i<9;i++)P(298+dx+i*5,296-i*4,3,1,'#ffffff',.5);P(323+dx,270,3,30,'#2a8a4e');P(294+dx,284,62,2,'#2a8a4e')}
// --- muro (metade de cima branca, metade de baixo verde) com grade verde
const WX=[[0,288],[432,720]];
WX.forEach(([a,b])=>{const w=b-a,fa=a==0?0:462,fb=a==0?258:720;
 // grade (lanças)
 P(a,258,w,38,'#000000',0);
 for(let x=fa+4;x<fb-6;x+=11){P(x,262,4,34,GD);P(x+1,262,2,34,GRN);P(x+1,262,1,34,GH);P(x-1,258,6,2,GRN);P(x,256,4,3,GRN);P(x+1,254,2,3,GH)}
 P(fa,266,fb-fa,5,GD);P(fa,267,fb-fa,3,GRN);P(fa,267,fb-fa,1,GH);P(fa,288,fb-fa,5,GD);P(fa,289,fb-fa,3,GRN);P(fa,289,fb-fa,1,GH);
 // muro
 P(a,296,w,8,'#d8d8d0');P(a,296,w,2,'#ffffff');P(a,302,w,2,'#8a8a82');
 P(a,304,w,26,'#f6f4ee');N(a,304,w,26,['#e6e2d6','#ffffff','#ddd8ca'],w*3);for(let i=0;i<14;i++)P(a+rg()*w,304+rg()*24,1+(rg()*2|0),6+(rg()*14|0),'#e0dccf',.55);
 P(a,330,w,2,GDD);P(a,332,w,28,GRN);P(a,332,w,3,GH);N(a,332,w,28,[GD,GH,'#34b062'],w*3);P(a,352,w,8,GD);P(a,356,w,4,GDD);for(let i=0;i<12;i++){const x=a+rg()*w,l=3+(rg()*8|0);P(x,352+rg()*4,2,l,GDD,.55)}
});
// pilastras e portão
const pil=(x)=>{P(x,268,18,92,'#f6f4ee');P(x,268,2,92,'#ffffff');P(x+16,268,2,92,'#c8c4b8');P(x-3,264,24,6,'#d8d8d0');P(x-3,264,24,2,'#ffffff');P(x,330,18,2,GDD);P(x,332,18,28,GRN);P(x,332,3,28,GH);P(x+15,332,3,28,GD);P(x,356,18,4,GDD);N(x,268,18,60,['#e6e2d6','#ffffff'],60)};
pil(286);pil(416);
for(let x=306;x<414;x+=9){P(x,274,4,82,GD);P(x+1,274,2,82,GRN);P(x+1,274,1,82,GH);P(x,270,4,5,GRN);P(x+1,267,2,4,GH)}
P(304,284,110,5,GD);P(304,285,110,3,GRN);P(304,312,110,5,GD);P(304,313,110,3,GRN);P(304,342,110,5,GD);P(304,343,110,3,GRN);P(358,272,3,86,GDD);
P(350,320,8,5,'#d8c040');P(362,320,8,5,'#d8c040');P(352,326,16,3,'#8a8a90');
// --- calçada
for(let y=360;y<420;y++)P(0,y,720,1,mix('#cfcfc7','#bdbdb5',(y-360)/60));
N(0,360,720,60,['#a8a8a0','#dcdcd4','#b0b0a8'],1500,.7);
P(0,360,720,12,'#000000',.2);P(0,372,720,6,'#000000',.08);
for(let x=40;x<720;x+=96){P(x,360,2,60,'#9a9a92');P(x+2,360,1,60,'#e0e0d8',.6)}P(0,388,720,2,'#9a9a92');P(0,390,720,1,'#e0e0d8',.6);
for(let i=0;i<8;i++){let x=20+rg()*680|0,y=392+rg()*20|0;for(let k=0;k<14;k++){P(x,y,1,1,'#8a8a82');y+=1;x+=rg()<.5?1:-1}}
for(let i=0;i<22;i++)P(rg()*720|0,362+rg()*56|0,2,1,'#6a8a3a',.7);
// --- meio-fio e rua
P(0,420,720,5,'#e4e4dc');P(0,420,720,1,'#ffffff');P(0,425,720,10,'#a8a8a0');P(0,425,720,2,'#8a8a82');P(0,433,720,2,'#5a5a56');
P(0,435,720,45,'#44444e');N(0,435,720,45,['#5a5a66','#2e2e36','#505060','#3a3a44'],3200);P(0,435,720,10,'#3a3a44');
for(let i=0;i<10;i++)P(rg()*720|0,438+rg()*6|0,3,2,'#6a8a3a',.8);
for(let x=10;x<720;x+=80){P(x,462,44,5,'#f4f4f0');P(x,462,44,1,'#ffffff');P(x,466,44,1,'#c8c8c0')}
// árvores na calçada e poste
const bt=bigTree();q.globalAlpha=1;q.drawImage(bt,70-66,392-156);q.drawImage(bt,672-66,392-156);
P(560,212,5,190,'#4a4e56');P(560,212,2,190,'#7a7e86');P(560,202,40,5,'#4a4e56');P(592,206,22,8,'#2a2e36');P(594,214,18,3,'#ffe8a0');D(603,224,16,'#ffe8a0',.08);
q.globalAlpha=1;return TSCN=cv}

let MAPIMG=null;
const ZLOC={ref1:[53,21],pat1:[53,36],bib:[39,34],ref2:[55,50],quadra:[17,35],lei:[42,72],hard:[42,83],ctb1:[39,18],mult1:[39,23],cozinha:[67,21],gremio:[43,60],quimica:[43,64],mult2:[43,91],midia:[43,96],aee:[65,60],ds1:[65,64],ds2:[65,69],redes:[65,74],ctb2:[65,86],ciencias:[65,79],mult3:[42,103],ctb3:[52,103],ds3:[65,95],wc1:[40,52],wc2:[43,52]};Object.values(ZLOC).forEach(a=>a[1]-=SHY);
function drawMap(){
box(8,8,224,144);X.textBaseline='top';X.textAlign='left';X.font='8px '+FN;gtx('MAPA DA ESCOLA',16,14,1);
if(!MAPIMG){const m=MAPS.fora.m,cv=document.createElement('canvas');cv.width=m[0].length;cv.height=m.length;const q=cv.getContext('2d'),C={K:'#b0522f',W:'#8f9aa0',T:'#2fbfae',w:'#7a8088',F:'#a4a49c',s:'#e6c890',c:'#b6b6ae',p:'#bdbdb5',r:'#3f8a38',y:'#4a9a40',D:'#a05828',Q:'#4f6f94',G:'#e8c040',o:'#2cbfae',v:'#e9e2c8',U:'#9fd8f0',X:'#8f9aa0','8':'#f6f1e6',t:'#1a4a22',u:'#256a2c',i:'#33863a',m:'#48a244',b:'#7a3c26',l:'#f2dc9c',h:'#f0b8a0',j:'#f4e4a0',q:'#1f6a3a',d:'#4aa0e8',z:'#6a5a3a',e:'#f0ece0','%':'#2a6ab8',g:'#f4f4f4',x:'#dcdcd4'};
m.forEach((r,y)=>r.forEach((c,x)=>{const col=C[c]||'#8f9aa0';q.fillStyle=col;q.fillRect(x,y,1,1);if(c=='K'){q.fillStyle='#8a4020';q.fillRect(x,y,1,1)}else if(c=='T'){q.fillStyle='#1a6a34';q.fillRect(x,y,1,1)}else if(c=='w'){q.fillStyle='#5a6070';q.fillRect(x,y,1,1)}else if(c=='Q'){q.fillStyle='#2a4060';q.fillRect(x,y,1,1)}else if(c=='r'||c=='t'||c=='u'||c=='i'||c=='m'){q.fillStyle='#1a4a22';q.fillRect(x,y,1,1)}else if(c=='v'){q.fillStyle='#2a2a2a';q.fillRect(x,y,1,1);q.fillStyle='#4a4a4a';q.fillRect(x,y,1,1)}}));MAPIMG=cv}
const mx=16,my=26,mw=MAPS.fora.m[0].length,mh=MAPS.fora.m.length,scale=Math.min(176/mw,100/mh),dw=mw*scale,dh=mh*scale;
X.imageSmoothingEnabled=false;X.drawImage(MAPIMG,mx,my,dw,dh);X.imageSmoothingEnabled=true;
const pl=cur=='fora'?[P.x,P.y]:ZLOC[cur];if(pl&&((tm*3)|0)%2==0){R('#000',mx+pl[0]*scale-1,my+pl[1]*scale-1,scale+2,scale+2);R('#f8d030',mx+pl[0]*scale,my+pl[1]*scale,scale,scale)}
const gl=nextGoal();if(gl&&ZLOC[gl.z]&&((tm*2)|0)%2==0){const q=ZLOC[gl.z];R('#000',mx+q[0]*scale-2,my+q[1]*scale-2,scale+4,scale+4);R('#e03030',mx+q[0]*scale-1,my+q[1]*scale-1,scale+2,scale+2)}
const bt=(t,x,y,c,f)=>{X.font=f+'px '+FN;X.textAlign='left';X.fillStyle=c;X.fillText(t,x,y)};
bt('VOCÊ ESTÁ EM:',108,24,'#2e1a54',6);bt(RN[cur]||'',108,34,'#7a2fd0',6);
const nv=Object.keys(G.v||{}).length,tot=Object.keys(MAPS).length;bt('LOCAIS: '+nv+'/'+tot,108,48,'#2e1a54',6);R('#000',108,56,118,7);R('#ddd',109,57,116,5);R('#48c860',109,57,Math.round(116*nv/tot),5);
NP.forEach((n,i)=>bt((G.t[n.id]?'[x] ':'[ ] ')+n.n,108,74+i*12,'#2e1a54',6));
if(gl)bt('META: '+gl.name,108,112,'#7a2fd0',6);
const LEG=[['Prédio','#b0522f'],['Porta','#4f6f94'],['Meta','#e03030'],['Você','#f8d030']];
LEG.forEach(([t,c],i)=>{const lx=108+(i>1?58:0),ly=124+(i%2)*9;R('#000',lx-1,ly-1,8,8);R(c,lx,ly,6,6);bt(t,lx+10,ly,'#2e1a54',6)});
bt('N / M / '+KL+': fechar',108,144,'#7a2fd0',6);
}
