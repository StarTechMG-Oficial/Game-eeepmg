// ===== Ambientes separados: cada lugar é um mapa próprio e só aparece quando você entra por uma porta =====
const MAPS={},DOORS=[],OVT={},RN={};
const L=(t,x,y,s=6,c='#fff')=>[t,x*16+8,y*16+4,c,s];
const c2=a=>a.map(r=>r.slice());
// cantos das linhas da quadra
[[8,22,'6'],[26,22,'7'],[8,48,'9'],[26,48,'0']].forEach(([x,y,c])=>{g[y][x]=c;ff[y][x]=c});
const cut=(x0,y0,w,h)=>({m:g.slice(y0,y0+h).map(r=>r.slice(x0,x0+w)),f:ff.slice(y0,y0+h).map(r=>r.slice(x0,x0+w))});
const put=(Z,c,x,y,w=1,h=1)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++){Z.m[y+j][x+i]=c;if(FLOS.includes(c))Z.f[y+j][x+i]=c}};
const TQ={wp:'#86dcc6',wc:'#e8e6e0',cap:'#2fbfae'};
const addZ=(id,name,Z,pal,ex)=>{MAPS[id]=Object.assign({name,m:Z.m,f:Z.f},pal||TQ,ex||{});RN[id]=name;OVT[id]=OVT[id]||[]};
const link=(a,ax,ay,aarr,b,bx,by,barr)=>{DOORS.push([a,ax,ay,b,barr[0],barr[1],barr[2]]);DOORS.push([b,bx,by,a,aarr[0],aarr[1],aarr[2]])};

// ---- pátio externo (fora): prédios fechados, sem interior visível ----
const FZ={m:c2(g),f:c2(ff)};
const CARS=[];{const vs=[];FZ.m.forEach((r,y)=>r.forEach((c,x)=>{if(c=='v')vs.push([x,y])}));vs.forEach(([x,y],i)=>{CARS.push({m:'fora',x,y,c:(x*7+y*3+i)%6});FZ.m[y][x+1]='v';FZ.m[y+1][x]='v';FZ.m[y+1][x+1]='v'})}
const roofK=(x,y,w,h)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)FZ.m[j][i]='K'};
roofK(33,13,41,30);          // x33..73, y13..42
roofK(37,43,37,14);          // x37..73, y43..56 (a coluna 36 é a fachada com a porta)
roofK(36,67,12,22);          // LEI e laboratório de hardware
for(let y=43;y<=56;y++)if(!'o'.includes(FZ.m[y][74]))FZ.m[y][74]='W';
FZ.m[47][74]='o';FZ.m[51][74]='o';
for(let y=48;y<=50;y++){FZ.m[y][74]='G';FZ.f[y][74]=',';}
for(let x=49;x<=58;x++)FZ.m[56][x]='W';FZ.m[56][53]='D';FZ.m[56][54]='D';
for(let y=91;y<=99;y++){for(let x=60;x<=69;x++)FZ.m[y][x]='K';FZ.m[y][59]='W'}
for(let x=59;x<=69;x++)FZ.m[100][x]=x==59?'W':'K';
FZ.m[95][59]='Q';
for(let y=48;y<=53;y++)if(FZ.m[y][36]=='8')FZ.m[y][36]='W';
for(let y=19;y<=51;y++)for(let x=5;x<=29;x++)FZ.m[y][x]='T';
FZ.m[46][30]='G';FZ.f[46][30]='c';
const TREES=[];{const pl=[];for(let y=0;y<FZ.m.length;y++)for(let x=0;x<FZ.m[0].length;x++)if(FZ.m[y][x]=='r'&&!pl.some(p=>Math.abs(p[0]-x)<3&&Math.abs(p[1]-y)<3))pl.push([x,y]);pl.forEach(([x,y])=>TREES.push({m:'fora',x,y}))}
addZ('fora','PÁTIO EXTERNO',FZ,TQ);
OVT.fora=[L('ESTACIONAMENTO',40,7),L('QUADRA',17,35,8),L('CTB 1',39.5,18),L('MULT 1',39.5,23),L('REFEITÓRIO 1',53.5,20),L('PÁTIO 1',53.5,36),L('BIBLIOTECA',39.5,34),L('REFEITÓRIO 2',55,50,8),
L('COZINHA',67,21),L('ALMOXARIFADO',67,33.5),L('SECRETARIA',67,39.5),L('PÁTIO 2',53.5,59),
L('GRÊMIO',43,58),L('QUÍMICA',43,63),L('LEI',50,72),L('HARDWARE',51.5,83),L('MULT 2',43,90),L('MÍDIA',43,95),L('AEE',65,58),L('DS1',65,63),L('DS2',65,68),L('REDES',65,73),L('CIÊNCIAS',65,78),L('CTB 2',65,85),L('MULT 3',42,102),L('CTB 3',52,102),L('DS 3',65,95),L('HORTA',15,91,8)];

// ---- ambientes recortados da planta original ----
const PA=cut(46,30,16,14);for(let x=0;x<16;x++){PA.m[0][x]='W';PA.m[13][x]='W'}[7,8].forEach(x=>{PA.m[0][x]='D';PA.m[13][x]='D'});
addZ('pat1','PÁTIO 1',PA,TQ);OVT.pat1=[L('PÁTIO 1',7.5,2),L('BIBLIOTECA',3,5,5)];
const BI=cut(33,27,14,15);addZ('bib','BIBLIOTECA',BI,{wp:'#e8d8b0',wc:'#d8c8a8',cap:'#2fbfae'});OVT.bib=[['PESSOAS TÊM LIVROS',6.5*16+8,4,'#3aa83a',6]];
const LE=cut(36,67,13,11);addZ('lei','LEI - PROGRAMAÇÃO',LE,{wp:'#b8a8f0',wc:'#eae8e2',cap:'#2fbfae'});
const HW=cut(36,78,13,11);addZ('hard','LAB. DE HARDWARE',HW,{wp:'#f0c8a0',wc:'#eae8e2',cap:'#2fbfae'});

// ---- salas geradas (todas com a porta na parede de baixo) ----
const TH={
quimica:{w:11,h:9,fl:'.',pal:{wp:'#f2dc9c',wc:'#eae8e2',cap:'#2fbfae'},it:[['U',1,0],['B',2,0,2],['O',5,0],['B',6,0,2],['U',9,0],['Z',1,1,2],['M',8,1],['L',9,1],['I',1,3],['J',2,4,2],['J',7,4,2],['J',2,6,2],['J',7,6,2],['C',9,3],['z',1,7]]},
wc:{w:7,h:7,fl:'x',pal:{wp:'#bcd8e8',wc:'#f0f4f6',cap:'#2fbfae'},it:[['U',2,0],['U',4,0],['d',1,1],['d',2,1],['Q',4,1],['Q',5,1]]}
};
const genRoom=(id,name,th)=>{const t=TH[th],w=t.w,h=t.h,m=Array.from({length:h},(_,y)=>Array.from({length:w},(_,x)=>y==0||y==h-1||x==0||x==w-1?'W':t.fl)),f=Array.from({length:h},()=>Array(w).fill(t.fl)),dx=w>>1;
 m[h-1][dx]='Q';t.it.forEach(([c,x,y,a=1,b=1])=>{for(let j=0;j<b;j++)for(let i=0;i<a;i++)m[y+j][x+i]=c});
 addZ(id,name,{m,f},t.pal)};
// [id, nome, tema]
[['quimica','LAB. DE QUÍMICA','quimica'],['wc1','BANHEIRO','wc'],['wc2','BANHEIRO','wc']].forEach(([id,nm,th])=>genRoom(id,nm,th));
// salas fechadas (trancadas): continuam no mapa, mas não dá para entrar
[['fora',48,59,'Sala do Grêmio'],['fora',59,59,'AEE'],['fora',59,64,'DS 1'],['fora',59,69,'DS 2'],['fora',59,74,'Redes'],['fora',59,79,'Sala de Ciências'],['fora',59,86,'CTB 2'],['fora',59,95,'DS 3'],['fora',52,100,'CTB 3'],['fora',42,100,'MULT 3'],['fora',48,96,'Laboratório de Mídia'],['fora',48,91,'MULT 2']].forEach(([mp,x,y,nz])=>{TX[mp+x+','+y]=nz+'. A porta está trancada.'});

// ---- mapa compacto: sem estacionamento norte; mais decoração (bancos, canteiros, vasos) ----
const SHY=9;
{const dec=(c,l)=>l.forEach(([x,y])=>{if('sc'.includes(FZ.m[y][x]))FZ.m[y][x]=c});
dec('y',[[76,46],[77,46],[81,46],[82,46],[76,52],[77,52],[81,52],[82,52]]);dec('b',[[79,46],[79,52],[32,44],[32,48],[56,74],[53,90]]);
dec('z',[[75,46],[75,52],[34,44],[34,48],[51,70],[57,82],[51,86]]);
FZ.m.splice(2,SHY);FZ.f.splice(2,SHY);
for(let i=CARS.length-1;i>=0;i--){if(CARS[i].y<11)CARS.splice(i,1);else CARS[i].y-=SHY}
TREES.forEach(t=>t.y-=SHY);
Object.keys(TX).forEach(k=>{const m=/^fora(\d+),(\d+)$/.exec(k);if(m){const v=TX[k];delete TX[k];TX['fora'+m[1]+','+(m[2]-SHY)]=v}});
OVT.fora=OVT.fora.filter(l=>l[0]!='ESTACIONAMENTO');OVT.fora.forEach(l=>l[2]-=SHY*16)}
