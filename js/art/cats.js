// ===== Gatinhos nos galhos (3 pelagens, 4 quadros de animação) =====
const CAT_COL={orange:['#e8943a','#c8742a','#f8c078','#fff0d8'],gray:['#9aa0aa','#6a707a','#c8ccd4','#f4f4f4'],bw:['#2a2a32','#14161c','#4a4a56','#f4f4f4']},CATC={};
function catImg(kind,fr){const k=kind+'|'+fr;if(CATC[k])return CATC[k];
// gato em 32x32 (o dobro de detalhe do antigo), com contorno automático, listras, pelo claro e olhos
const cv=document.createElement('canvas');cv.width=cv.height=32;const q=cv.getContext('2d');
const [m,d,l,w]=CAT_COL[kind],O='#14161c',PK='#f08aa0',EY='#78e068',tab=kind!='bw',WH='#f4f4f4';
const P=(x,y,c)=>{q.fillStyle=c;q.fillRect(x|0,y|0,1,1)};
const E=(cx,cy,rx,ry,c)=>{for(let y=Math.floor(cy-ry);y<=Math.ceil(cy+ry);y++)for(let x=Math.floor(cx-rx);x<=Math.ceil(cx+rx);x++){const dx=(x+.5-cx)/rx,dy=(y+.5-cy)/ry;if(dx*dx+dy*dy<=1)P(x,y,c)}};
const TRI=(A,B,C,c)=>{const sg=(p,a,b)=>(p[0]-b[0])*(a[1]-b[1])-(a[0]-b[0])*(p[1]-b[1]);for(let y=Math.min(A[1],B[1],C[1]);y<=Math.max(A[1],B[1],C[1]);y++)for(let x=Math.min(A[0],B[0],C[0]);x<=Math.max(A[0],B[0],C[0]);x++){const p=[x+.5,y+.5],d1=sg(p,A,B),d2=sg(p,B,C),d3=sg(p,C,A);if(!((d1<0||d2<0||d3<0)&&(d1>0||d2>0||d3>0)))P(x,y,c)}};
const LN=(x0,y0,x1,y1,c)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0))||1;for(let i=0;i<=n;i++)P(Math.round(x0+(x1-x0)*i/n),Math.round(y0+(y1-y0)*i/n),c)};
const outline=()=>{const a=q.getImageData(0,0,32,32).data,al=(x,y)=>x<0||y<0||x>31||y>31?0:a[(y*32+x)*4+3],o=[];for(let y=0;y<32;y++)for(let x=0;x<32;x++)if(!al(x,y)&&(al(x-1,y)||al(x+1,y)||al(x,y-1)||al(x,y+1)))o.push([x,y]);o.forEach(([x,y])=>P(x,y,O))};
const tr=fr&1,bl=fr&2,wk=fr&4,sl=fr&8;
if(sl){ // dormindo, enrolado
 [[7,25],[5,22],[6,19]].forEach(([x,y])=>E(x,y,2.4,2.4,m));E(15,23.5,11,6.5,m);E(14,19.5,8,2.2,l);E(15,27,9,2,d);
 if(tab)for(let x=8;x<=20;x+=3)LN(x,18,x+1,21,d);
 E(22,22.5,6,5,m);E(24,25,3,1.8,w);TRI([17,19],[18,13],[22,17],m);TRI([23,17],[27,13],[28,20],m);TRI([19,17],[19,15],[21,17],PK);E(19,26.5,3,1.6,w);
 outline();LN(19,22,22,23,O);LN(24,22,27,23,O);P(27,25,PK);P(26,25,PK);
}else if(wk){ // andando (olhando para a direita)
 const t0=tr?[[4,17],[2,15],[1,12],[2,9],[4,7]]:[[4,17],[2,15],[2,12],[3,9],[5,8]];t0.forEach(([x,y],i)=>E(x,y,1.9,1.9,i==4?d:m));
 const leg=(x,h,fr2)=>{for(let y=22;y<22+h;y++){P(x,y,fr2?d:m);P(x+1,y,fr2?d:m)}P(x,21+h,w);P(x+1,21+h,w);P(x+2,21+h,w)};
 leg(8,tr?5:7,1);leg(12,tr?7:5,1);E(14,18,9.5,5,m);E(14,15,7,1.6,l);E(14,21,6,1.8,w);leg(19,tr?7:5,0);leg(23,tr?5:7,0);
 if(tab)for(const x of[9,12,15,18])LN(x,13,x,16,d);E(20,15,4,4,m);E(24,12.5,6,5.5,m);TRI([20,9],[21,3],[25,7],m);TRI([23,7],[27,3],[28,9],m);TRI([21,8],[21,5],[23,7],PK);E(28,14.5,2.6,2,w);
 outline();if(bl)LN(25,11,27,11,O);else{E(26,11,1.4,1.7,EY);P(26,11,O);P(26,10,WH)}P(30,13,PK);LN(28,15,31,14,WH);LN(28,16,31,17,WH);
}else{ // sentado, de frente
 (tr?[[24,27],[27,25],[28,22],[27,19],[25,17]]:[[8,27],[5,25],[4,22],[5,19],[7,17]]).forEach(([x,y],i)=>E(x,y,2.1,2.1,i==4?d:m));
 E(16,25,8.8,6.5,m);E(9.5,26,3.6,4,m);E(22.5,26,3.6,4,m);E(16,25.5,4.4,5.2,w);if(tab){LN(8,21,11,22,d);LN(24,21,21,22,d);LN(7,24,10,24,d);LN(25,24,22,24,d)}
 E(12,26,2.3,4,m);E(20,26,2.3,4,m);E(12,29,2.8,1.8,w);E(20,29,2.8,1.8,w);
 TRI([7,10],[8,1],[14,6],m);TRI([25,10],[24,1],[18,6],m);TRI([9,8],[9,4],[12,6],PK);TRI([23,8],[23,4],[20,6],PK);
 E(16,13,8.2,7,m);E(8.5,15.5,2.4,2.4,m);E(23.5,15.5,2.4,2.4,m);E(16,10,6,2,l);E(16,16.5,3.8,2.8,w);
 if(tab){LN(16,6,16,9,d);LN(13,7,13,9,d);LN(19,7,19,9,d);LN(8,13,10,13,d);LN(8,15,10,14,d);LN(24,13,22,13,d);LN(24,15,22,14,d)}
 else{LN(16,7,16,10,w)}
 outline();
 for(const ex of[12,20]){if(bl)LN(ex-2,12,ex+2,12,O);else{E(ex,12,2,2.3,EY);P(ex,11,O);P(ex,12,O);P(ex,13,O);P(ex-1,11,WH)}}
 P(15,15,PK);P(16,15,PK);LN(15,16,15,17,O);LN(16,16,16,17,O);P(14,18,O);P(17,18,O);
 LN(8,16,3,15,WH);LN(8,17,3,18,WH);LN(24,16,29,15,WH);LN(24,17,29,18,WH);
}
return CATC[k]=cv}
