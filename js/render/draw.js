// ===== Desenho: tiles SVG, personagens SVG, UI =====
const TSZ=24;
const dr=(i,x,y,w,h,sm)=>{if(i.complete&&i.naturalWidth){X.imageSmoothingEnabled=true;X.drawImage(i,Math.round(x),Math.round(y),w,h)}};
const tl=(c,x,y,tx,ty,M,id,fc)=>{const isFloor=FLOS.includes(c),v=isFloor?((tx*3+ty*5)^(tx>>1)^(ty>>2))&3:0,k=c+'|'+fc+'|'+v+'|'+(M.wp||'')+(M.wc||'')+(M.cap||''),cv=TC[k]||(TC[k]=mkTile(c,v,fc,M));X.imageSmoothingEnabled=false;X.drawImage(cv,Math.round(x),Math.round(y),TSZ,TSZ);X.imageSmoothingEnabled=true};
function world(){const M=MAPS[cur],m=M.m,mw=m[0].length*TSZ,mh=m.length*TSZ,px=(P.x+(P.tx-P.x)*P.mv)*TSZ,py=(P.y+(P.ty-P.y)*P.mv)*TSZ;
const tcx=mw<=W?-(W-mw)/2:Math.max(0,Math.min(mw-W,px+12-W/2)),tcy=mh<=H?-(H-mh)/2:Math.max(0,Math.min(mh-H,py+12-H/2));if(CAM.m!=cur){CAM.m=cur;CAM.x=tcx;CAM.y=tcy}else{const kk=Math.min(1,DT*9);CAM.x+=(tcx-CAM.x)*kk;CAM.y+=(tcy-CAM.y)*kk}const cx=Math.round(CAM.x),cy=Math.round(CAM.y);
const y0=Math.max(0,cy/TSZ|0),y1=Math.min(m.length,(cy+H)/TSZ+1),x0=Math.max(0,cx/TSZ|0),x1=Math.min(m[0].length,(cx+W)/TSZ+1);
for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){const c=m[y][x],fc=M.f[y][x];tl(c,x*TSZ-cx,y*TSZ-cy,x,y,M,cur,fc);if(c=='Q'&&!isDoor(cur,x,y)&&(TX[cur+x+','+y]||'').includes('trancad')){const lx=x*TSZ-cx+14,ly=y*TSZ-cy+3;X.fillStyle='#f8d030';X.font='10px '+FN;X.fillText('\uD83D\uDD12',lx,ly)}}
drawTrail(cx,cy);
(OVT[cur]||[]).forEach(o=>{if(o[5]){X.save();X.translate(o[1]*TSZ-cx,o[2]*TSZ-cy);X.rotate(-Math.PI/2);tx(o[0],0,0,o[3],o[4],'center');X.restore()}else tx(o[0],o[1]*TSZ-cx,o[2]*TSZ-cy,o[3],o[4],'center')});
const bo=P.bt>0?Math.sin((1-P.bt/.16)*Math.PI)*1.6:0,E=[{y:py,f:()=>hero(px-cx+12+DX[P.d]*bo,py-cy+24+DY[P.d]*bo,AV.hero,P.d,P.mv>0?1:0,1,P.mv,P.fr)}];PS.x=px-cx+12;PS.y=py-cy+12;
NP.filter(n=>n.m==cur).forEach(n=>{const hp=n.hop>0?-Math.sin((1-n.hop/.32)*Math.PI)*4:0,tk=D&&D.who==n.n&&D.n<D.pg[D.i].length;E.push({y:n.y*TSZ,f:()=>npc(n.im,n.x*TSZ-cx+12,n.y*TSZ-cy+24,n.lh,hp+(tk?Math.sin(tm*20)*.8:Math.sin(tm*2.4+n.x)*.5))})});
CARS.forEach(c=>{if(c.m!=cur)return;const sx=c.x*TSZ-cx,sy=(c.y+2)*TSZ-cy;if(sx<-48||sx>W+24||sy<-12||sy>H+60)return;E.push({y:(c.y+1)*TSZ,f:()=>{X.imageSmoothingEnabled=false;X.drawImage(carImg(c.c),sx+1,sy-55,45,60);X.imageSmoothingEnabled=true}})});
TREES.forEach(t=>{if(t.m!=cur)return;const sx=t.x*TSZ-cx+12+((t.x*7+t.y*13)%5-2),sy=(t.y+1)*TSZ-cy+((t.x*5+t.y*11)%3-1)*2;if(sx<-39||sx>W+39||sy<0||sy-81>H)return;E.push({y:t.y*TSZ+13,f:()=>{X.imageSmoothingEnabled=false;X.drawImage(bigTree(),sx-33,sy-78,66,84);X.imageSmoothingEnabled=true}})});
CATS.forEach(c=>{if(c.m!=cur)return;if(c.pat){const u=(Math.sin(tm*.2+c.ph*9)+1)/2;c.fx=c.pat[0][0]+(c.pat[1][0]-c.pat[0][0])*u;c.fy=c.pat[0][1]+(c.pat[1][1]-c.pat[0][1])*u;c.x=Math.round(c.fx);c.y=Math.round(c.fy);c.fl=Math.cos(tm*.2+c.ph*9)*(c.pat[1][0]-c.pat[0][0])<0}const gx=c.fx!=null?c.fx:c.x,gy=c.fy!=null?c.fy:c.y,sx=gx*TSZ-cx,sy=gy*TSZ-cy;if(sx<-24||sx>W||sy<-24||sy>H)return;const near=Math.abs(P.x-c.x)+Math.abs(P.y-c.y)<=2,slp=!c.pat&&!near&&Math.sin(tm*.12+c.ph*13)>.55,fr=slp?8:c.pat?4+((tm*7|0)&1):(Math.sin(tm*(near?7:2.2)+c.ph*6)>0?1:0)+(((tm+c.ph*3)%3.4)<.15?2:0);E.push({y:gy*TSZ+9,f:()=>{X.imageSmoothingEnabled=true;const im=catImg(c.k,fr),oy=c.pat?6:1,br=(c.pat||slp)?1:1+Math.sin(tm*2.2+c.ph*6)*.03,hh=16*br,by=sy+oy+16;X.fillStyle='rgba(0,0,0,.22)';X.beginPath();X.ellipse(sx+12,by-.5,7,2,0,0,7);X.fill();if(c.fl){X.save();X.translate(sx+20,0);X.scale(-1,1);X.drawImage(im,0,by-hh,16,hh);X.restore()}else X.drawImage(im,sx+4,by-hh,16,hh);if(slp){const zz=(tm*4)%8;X.globalAlpha=1-zz/8;tx('z',sx+16+zz*.3,sy-zz,'#fff',5,'center');X.globalAlpha=1}}})});
E.sort((a,b)=>a.y-b.y).forEach(e=>e.f());fxWorld(cx,cy);
NP.filter(n=>n.b).forEach((n,i)=>{const ba=BA[n.id]!=null?tm-BA[n.id]:9,pz=ba<.8?Math.sin(ba/.8*Math.PI)*2:0;R('#000',219+i*10-pz,3-pz,9+pz*2,9+pz*2);R(G.b[n.id]?n.c:'#556',220+i*10-pz,4-pz,7+pz*2,7+pz*2);if(ba<.8){X.globalAlpha=1-ba/.8;R('#fff',220+i*10-pz,4-pz,7+pz*2,7+pz*2);X.globalAlpha=1}})}
function drawOv(){if(ov==2)return drawMap();if(ov==3)return drawAch();if(ov==4)return drawFachada();drawObj()}
        function drawObj() {
            box(8, 8, 224, 144); X.textBaseline = 'top'; X.textAlign = 'left'; X.font = '8px ' + FN; gtx('OBJETIVOS', 16, 15, 1); X.fillStyle = '#2e1a54';
            NP.forEach((n, i) => X.fillText((G.t[n.id] ? '[x] ' : '[ ] ') + n.n, 16, 30 + i * 11));
            NP.filter(n => n.b).forEach((n, i) => { const y = 100 + i * 14; R('#000', 16, y, 10, 10); R(G.b[n.id] ? n.c : '#aaa', 17, y + 1, 8, 8); X.fillStyle = '#2e1a54'; X.fillText(n.b, 32, y + 1) });
            X.fillText('M / ' + KL + ': fechar', 16, 134); hero(192, 88, AV.hero, 'd', 0, 2); tx(AV.name || 'Aluno', 192, 92, '#7a2fd0', 6, 'center')
        }
        const ACH=[['hard','Hardware','Fale com o Prof. Roberio','roberio'],['lei','LEI','Fale com o Prof. Jorge','jorge'],['quimica','Lab. Química','Fale com o Marcos','marcos']];
const CATL=['Miau! O gatinho te olha curioso lá do galho.','Prrrr... O gatinho ronrona enquanto você faz carinho.','O gatinho se espreguiça no galho e boceja.','Miau? Acho que ele quer um pouco de atenção!','O gatinho pisca devagar para você. Que fofo!'];
function catTalk(c){c.n2=(c.n2||0)+1;A.pop();burst(c.x*TSZ+16,c.y*TSZ+6,'#ff7a9a',21);say(c.n+': '+CATL[(c.n2+((c.ph*10)|0))%CATL.length])}
let ASK=0,TR={k:'',p:[]},DM=null;
const nextGoal=()=>{const a=ACH.find(x=>!G.c[x[0]]);return a?{z:a[0],name:a[1],npc:a[3]}:null};
const nearNpc=(g,m,x,y)=>{const n=NP.find(n=>n.id==g.npc);return!n||Math.abs(n.x-x)+Math.abs(n.y-y)==1};
function fr(m,x,y){const Z=MAPS[m].m;if(y<0||x<0||y>=Z.length||x>=Z[0].length)return 0;const c=Z[y][x];if('DQG'.includes(c))return isDoor(m,x,y)?1:0;if(solid.includes(c))return 0;return NP.some(n=>n.m==m&&n.x==x&&n.y==y)?0:1}
function trail(){const g=nextGoal();if(!g){TR={k:'',p:[]};return TR.p}const k=cur+','+P.tx+','+P.ty+','+g.z;if(TR.k==k)return TR.p;
if(!DM)DM=new Map(DOORS.map(d=>[d[0]+'|'+d[1]+'|'+d[2],d]));
const key=(m,x,y)=>m+'|'+x+'|'+y,par=new Map(),q=[[cur,P.tx,P.ty]];par.set(key(cur,P.tx,P.ty),null);let end=null;
for(let h=0;h<q.length;h++){const [m,x,y]=q[h];if(m==g.z&&nearNpc(g,m,x,y)){end=q[h];break}
const dr=DM.get(key(m,x,y));
if(dr){const n=[dr[3],dr[4],dr[5]],kk=key(...n);if(!par.has(kk)){par.set(kk,q[h]);q.push(n)}continue}
for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy;if(!fr(m,nx,ny))continue;const kk=key(m,nx,ny);if(par.has(kk))continue;par.set(kk,q[h]);q.push([m,nx,ny])}}
if(!end){TR={k,p:[]};return[]}const p=[];for(let n=end;n;n=par.get(key(...n)))p.push(n);p.reverse();TR={k,p};return p}
function drawTrail(cx,cy){if(mode!='play')return;const p=trail();if(p.length<2)return;let i0=p.findIndex(n=>n[0]==cur&&n[1]==P.tx&&n[2]==P.ty);if(i0<0)i0=0;
const pts=[[(P.x+(P.tx-P.x)*(P.mv||0))*TSZ+12-cx,(P.y+(P.ty-P.y)*(P.mv||0))*TSZ+12-cy]];let end=null;
for(let i=i0+1;i<p.length&&i<i0+70;i++){const n=p[i];if(n[0]!=cur)break;pts.push([n[1]*TSZ-cx+12,n[2]*TSZ-cy+12]);end=p[i+1]?(p[i+1][0]!=cur?'door':null):'goal'}
if(pts.length<2)return;
X.save();X.lineCap='round';X.lineJoin='round';let L=0;
for(let s=1;s<pts.length;s++){const a=pts[s-1],b=pts[s],len=Math.hypot(b[0]-a[0],b[1]-a[1]),f=Math.max(.2,.62-s*.014);
X.setLineDash([]);X.globalAlpha=f*.22;X.strokeStyle='#ffffff';X.lineWidth=1;X.beginPath();X.moveTo(a[0],a[1]);X.lineTo(b[0],b[1]);X.stroke();
X.setLineDash([3.3,7.2]);X.lineDashOffset=L-tm*13;
X.globalAlpha=f*.3;X.strokeStyle='#000000';X.lineWidth=4.8;X.beginPath();X.moveTo(a[0],a[1]+.5);X.lineTo(b[0],b[1]+.5);X.stroke();
X.globalAlpha=f;X.strokeStyle='#ffffff';X.lineWidth=2.5;X.beginPath();X.moveTo(a[0],a[1]);X.lineTo(b[0],b[1]);X.stroke();L+=len}
X.setLineDash([]);
for(let s=3;s<pts.length-1;s+=4){const a=pts[s-1],b=pts[s+1],ang=Math.atan2(b[1]-a[1],b[0]-a[0]),f=Math.max(.25,.7-s*.016);X.save();X.translate(pts[s][0],pts[s][1]);X.rotate(ang);X.globalAlpha=f*.35;X.strokeStyle='#000000';X.lineWidth=4.5;X.beginPath();X.moveTo(-3,-4.2);X.lineTo(2.1,0);X.lineTo(-3,4.2);X.stroke();X.globalAlpha=f;X.strokeStyle='#ffd84a';X.lineWidth=2.4;X.beginPath();X.moveTo(-3,-4.2);X.lineTo(2.1,0);X.lineTo(-3,4.2);X.stroke();X.restore()}
if(end){const q=pts[pts.length-1],r=7.5+2.4*Math.sin(tm*5);X.globalAlpha=.3;X.strokeStyle='#000000';X.lineWidth=4.8;X.beginPath();X.arc(q[0],q[1]+.5,r,0,6.283);X.stroke();X.globalAlpha=.7;X.strokeStyle='#ffd84a';X.lineWidth=2.2;X.beginPath();X.arc(q[0],q[1],r,0,6.283);X.stroke();
if(end=='door'){const bo=Math.abs(Math.sin(tm*5))*3.7;X.globalAlpha=.35;X.strokeStyle='#000000';X.lineWidth=4.8;X.beginPath();X.moveTo(q[0]-5.7,q[1]-21-bo);X.lineTo(q[0],q[1]-14.2-bo);X.lineTo(q[0]+5.7,q[1]-21-bo);X.stroke();X.globalAlpha=.7;X.strokeStyle='#ffd84a';X.lineWidth=2.7;X.beginPath();X.moveTo(q[0]-5.7,q[1]-21.7-bo);X.lineTo(q[0],q[1]-15-bo);X.lineTo(q[0]+5.7,q[1]-21.7-bo);X.stroke()}}
X.restore()}
function drawGoal(){if(mode!='play'||D||ov)return;const g=nextGoal();if(!g)return;const nn=NP.find(n=>n.id==g.npc),t='META: '+(cur==g.z&&nn?'falar com '+nn.n:g.name),w=t.length*6+10;X.globalAlpha=.6;R('#000',3,146,w,12);X.globalAlpha=1;tx(t,8,149,'#f8d030',6,'left')}
function drawAch(){box(8,8,224,144);X.textBaseline='top';X.textAlign='left';X.font='8px '+FN;gtx('CONQUISTAS',16,14,1);
const gl=nextGoal();
ACH.forEach((a,i)=>{const y=30+i*28,ok=G.c[a[0]],nx=gl&&gl.z==a[0];R('#000',16,y,208,25);R(ok?'#f8e8b0':nx?'#d8e8ff':'#e8e8e8',17,y+1,206,23);
R('#000',22,y+3,19,19);R(ok?'#f8d030':'#b0b0b8',23,y+4,17,17);R(ok?'#fff8c8':'#d0d0d8',25,y+6,5,5);if(ok){R('#2a8a3a',27,y+13,3,3);R('#2a8a3a',30,y+15,6,2);R('#2a8a3a',33,y+9,3,6)}
X.font='8px '+FN;X.fillStyle=nx?'#7a2fd0':'#2e1a54';X.fillText((i+1)+'. '+a[1].toUpperCase(),48,y+4);X.font='6px '+FN;X.fillStyle=ok?'#2a8a3a':nx?'#7a2fd0':'#888';X.fillText(ok?'CONCLUÍDA!':(nx?'> ':'')+a[2],48,y+16)});
const n=ACH.filter(a=>G.c[a[0]]).length;X.font='8px '+FN;X.fillStyle='#2e1a54';X.fillText('PROGRESSO: '+n+'/'+ACH.length,16,118);R('#000',16,129,208,8);R('#ddd',17,130,206,6);R('#48c860',17,130,Math.round(206*n/ACH.length),6);
X.font='6px '+FN;X.fillStyle=n==ACH.length?'#2a8a3a':'#888';X.fillText(n==ACH.length?'Todas concluídas!':'Fale com cada pessoa!',16,141);X.fillText('M/'+KL+': fechar',158,141)}
function askContinue(){say(['Parabéns, [Nome]! Você concluiu todas as conquistas: Hardware, LEI e Laboratório de Química.'].map(nm),0,{o:['Finalizar'],cb:()=>{mode='end';A.ok()}})}
