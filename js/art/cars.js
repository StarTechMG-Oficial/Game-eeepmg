// ===== Carros grandes (2x2 tiles), desenhados como sprite de 90x120 pixels =====
const CAR_COL=['#c83030','#3068c8','#e0e0e6','#34343c','#a8acb4','#e8b830'],CARC={};
function carImg(ci){const k=ci%6;if(CARC[k])return CARC[k];
const cv=document.createElement('canvas');cv.width=90;cv.height=120;const q=cv.getContext('2d');
const P=(x,y,w,h,col,a)=>{q.globalAlpha=a==null?1:a;q.fillStyle=col;q.fillRect(Math.round(x),Math.round(y),Math.max(1,Math.round(w)),Math.max(1,Math.round(h)))};
const E=(cx,cy,rx,ry,col,a)=>{for(let y=Math.ceil(cy-ry);y<=Math.floor(cy+ry);y++){const dy=(y+.5-cy)/ry,w=rx*Math.sqrt(Math.max(0,1-dy*dy));if(w>.4)P(cx-w,y,2*w,1,col,a)}};
const RR=(x,y,w,h,r,col,a)=>{for(let j=0;j<h;j++){const dy=Math.min(j,h-1-j),t=r-dy-.5,ins=dy<r?Math.round(r-Math.sqrt(Math.max(0,r*r-t*t))):0;P(x+ins,y+j,w-2*ins,1,col,a)}};
const b=CAR_COL[k],O='#14161c',hi=sh(b,1.3),lo=sh(b,.72);
E(45,111,42,8,'#000000',.34);
[[3,84],[77,84]].forEach(([x,y])=>{P(x,y,10,25,O);P(x+1,y+2,3,20,'#3a3e46');P(x+7,y+3,2,18,'#1c1e24');P(x,y+22,10,3,'#000000',.5)});
P(6,44,6,18,O);P(78,44,6,18,O);
// cabine
RR(13,8,64,54,11,O);RR(14,9,62,52,10,sh(b,1.12));P(22,12,46,3,sh(b,1.55),.85);P(18,16,54,10,sh(b,1.0));
RR(16,28,58,32,6,O);RR(17,29,56,30,5,'#8fd0f0');P(17,29,56,9,'#c8ecff');
for(let i=0;i<10;i++){P(24+i*2,50-i*3,5,1,'#ffffff',.45);P(46+i*2,56-i*3,3,1,'#ffffff',.3)}
P(17,29,3,30,O);P(70,29,3,30,O);P(39,31,12,6,O);P(40,32,10,4,'#2a2e36');
// retrovisores
P(5,46,10,8,O);P(6,47,8,6,b);P(6,47,8,2,hi);P(75,46,10,8,O);P(76,47,8,6,b);P(76,47,8,2,hi);
// frente
RR(3,56,84,54,9,O);RR(4,57,82,52,8,b);RR(6,58,78,5,3,hi,.9);
P(14,66,62,22,sh(b,1.08));P(14,66,62,1,hi);P(44,66,2,22,sh(b,.82));P(14,87,62,1,lo);P(14,66,1,22,lo);P(75,66,1,22,lo);
for(let i=0;i<10;i++)P(18+i*5,70+i%3*2,3,1,'#ffffff',.18);
// faróis
[[7,89],[63,89]].forEach(([x])=>{P(x,89,20,11,O);P(x+1,90,18,9,'#f4f4e8');P(x+1,90,18,3,'#ffffff');P(x+11,94,6,4,'#ffe878');P(x+1,98,18,1,'#c8c8b8')});
// grade
P(31,90,28,11,O);P(32,91,26,9,'#2a2e36');for(let i=0;i<4;i++)P(33,92+i*2,24,1,'#5a606a');P(42,94,6,3,'#d8d8e0');
// para-choque e placa
P(9,102,72,7,sh(b,.78));P(9,102,72,1,sh(b,1.15));P(33,102,24,8,O);P(34,103,22,6,'#f4f4f4');P(36,105,18,1,'#2a48d0');P(36,107,11,1,'#505860');
q.globalAlpha=1;return CARC[k]=cv}
