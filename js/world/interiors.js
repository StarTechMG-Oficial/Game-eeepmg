// ===== AMBIENTES INTERNOS conforme a planta (PNG) — com os tiles originais do jogo =====
{
const mk=(w,h,fl)=>({m:Array.from({length:h},()=>Array(w).fill(fl)),f:Array.from({length:h},()=>Array(w).fill(fl))});
const ringW=(Z,c='W')=>{const h=Z.m.length,w=Z.m[0].length;for(let x=0;x<w;x++){Z.m[0][x]=c;Z.m[h-1][x]=c}for(let y=0;y<h;y++){Z.m[y][0]=c;Z.m[y][w-1]=c}};
const put=(m,c,x,y,a=1,b=1)=>{for(let j=0;j<b;j++)for(let i=0;i<a;i++)m[y+j][x+i]=c};
const clear=(M,x0,y0,x1,y1,c='.')=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)M.m[y][x]=c};
// PÁTIO 1: 4 árvores, 4 bancos
{const M=MAPS.pat1,m=M.m;for(let y=1;y<m.length-1;y++)for(let x=1;x<m[0].length-1;x++)if(m[y][x]=='r'||m[y][x]=='b'||m[y][x]=='t'||m[y][x]=='u'||m[y][x]=='i'||m[y][x]=='m')m[y][x]='c';
 [[4,4],[11,4],[4,9],[11,9]].forEach(([x,y])=>m[y][x]='r');[[4,5],[11,5],[4,10],[11,10]].forEach(([x,y])=>m[y][x]='b')}
// LEI: computadores 3+2 por fileira, armários, porta na 3ª linha
{const M=MAPS.lei,m=M.m;clear(M,1,1,11,9);put(m,'W',12,5);put(m,'D',12,2);
 [1,3,5,7,9].forEach(y=>put(m,'P',1,y,3));[3,5,7,9].forEach(y=>put(m,'P',10,y,2));put(m,'C',10,1,2)}
// LAB. DE HARDWARE
{const M=MAPS.hard,m=M.m;clear(M,1,1,11,9);put(m,'W',12,5);put(m,'D',12,8);
 put(m,'P',2,1,10);put(m,'P',11,2,1,6);put(m,'P',1,2,1,8);put(m,'H',5,3,2,5);put(m,'=',5,9,3);put(m,'P',6,8);put(m,'V',8,9,2);put(m,'C',10,9,2)}
// LAB. DE QUÍMICA
{const M=MAPS.quimica,m=M.m;clear(M,1,1,9,7);
 put(m,'Z',1,1,2);put(m,'J',3,1,5);put(m,'M',8,1);put(m,'L',9,1);put(m,'I',1,3);put(m,'C',9,3);
 put(m,'J',4,3,1,4);put(m,'J',6,3,1,4);put(m,'J',1,4,1,3);put(m,'J',9,4,1,4);put(m,'J',2,7,2);put(m,'J',7,7,2);put(m,'z',1,7)}
// REFEITÓRIO 1 (21x14)
{const Z=mk(21,14,',');ringW(Z);put(Z.m,'D',9,13,2);for(let c=3;c<=17;c+=2)put(Z.m,'h',c,4,1,8);
 [[1,2],[19,2],[1,11],[19,11],[5,12],[15,12]].forEach(([x,y])=>Z.m[y][x]='o');put(Z.m,'a',5,0);put(Z.m,'a',14,0);
 put(Z.m,'U',0,3);put(Z.m,'Q',0,4);put(Z.m,'U',0,8);put(Z.m,'Q',0,9);put(Z.m,'l',20,5,1,3);put(Z.m,'Q',20,11);
 addZ('ref1','REFEITÓRIO 1',Z,TQ);OVT.ref1=[]}
// REFEITÓRIO 2 (26x13)
{const Z=mk(26,13,',');ringW(Z);put(Z.m,'D',8,0,2);put(Z.m,'D',12,12,2);put(Z.m,'D',0,3);
 put(Z.m,'d',2,1,2);put(Z.m,'o',18,1);put(Z.m,'N',0,2);put(Z.m,'N',0,4);put(Z.m,'X',0,5,1,2);
 put(Z.m,'Q',2,12);put(Z.m,'Q',4,12);
 [3,5,7,9].forEach(y=>put(Z.m,'j',8,y,9));put(Z.m,'q',20,8,2,3);
 put(Z.m,'N',25,2);put(Z.m,'o',25,3);put(Z.m,'G',25,4,1,3);for(let y=4;y<=6;y++)Z.f[y][25]=',';put(Z.m,'o',25,8);put(Z.m,'U',25,9,1,3);
 addZ('ref2','REFEITÓRIO 2',Z,TQ);OVT.ref2=[L('← PÁTIO 1',11,1.2,5,'#7a2fd0')]}
// QUADRA (16x16)
{const Z=mk(16,16,'s');for(let y=2;y<=13;y++)for(let x=2;x<=13;x++){Z.m[y][x]='c';Z.f[y][x]='c'}
 for(let y=4;y<=11;y++)for(let x=4;x<=11;x++){const c=y==4?(x==4?'6':x==11?'7':'1'):y==11?(x==4?'9':x==11?'0':'2'):x==4?'3':x==11?'4':y==7?'5':'k';Z.m[y][x]=c;Z.f[y][x]=c}
 ringW(Z,'F');put(Z.m,'g',6,2,4);put(Z.m,'g',6,12,4);put(Z.m,'b',5,13);
 [[1,1],[14,1],[1,8],[14,8],[1,14],[14,14]].forEach(([x,y])=>Z.m[y][x]='r');put(Z.m,'G',15,11);Z.f[11][15]='c';
 addZ('quadra','QUADRA',Z,TQ);OVT.quadra=[]}
// ligações entre ambientes: link(mapa, x, y, [chegada ao voltar], destino, x, y, [chegada])
TX['ref10,4']='CTB 1. A porta está trancada.';TX['ref10,9']='MULT 1. A porta está trancada.';TX['ref120,11']='Cozinha. A porta está trancada.';
link('fora',48,55,[49,55,'r'],'quimica',5,8,[5,7,'u']);
link('fora',48,63,[49,63,'r'],'lei',12,2,[11,2,'l']);
link('fora',48,74,[49,74,'r'],'hard',12,8,[11,8,'l']);
[[74,39],[74,40],[74,41]].forEach(([x,y],i)=>link('fora',x,y,[x+1,y,'r'],'ref2',25,4+i,[24,4+i,'l']));
link('fora',36,37,[35,37,'l'],'ref2',0,3,[1,3,'r']);
link('fora',53,47,[53,48,'d'],'ref2',12,12,[12,11,'u']);link('fora',54,47,[54,48,'d'],'ref2',13,12,[13,11,'u']);
link('ref2',8,0,[8,1,'d'],'pat1',7,13,[7,12,'u']);link('ref2',9,0,[9,1,'d'],'pat1',8,13,[8,12,'u']);
link('pat1',7,0,[7,1,'d'],'ref1',9,13,[9,12,'u']);link('pat1',8,0,[8,1,'d'],'ref1',10,13,[10,12,'u']);
link('pat1',0,5,[1,5,'r'],'bib',13,8,[12,8,'l']);
link('fora',30,37,[31,37,'r'],'quadra',15,11,[14,11,'l']);
link('ref2',2,12,[2,11,'u'],'wc1',3,6,[3,5,'u']);link('ref2',4,12,[4,11,'u'],'wc2',3,6,[3,5,'u']);
}
