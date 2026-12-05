// ===== Árvore grande (fora da escola): um único modelo, 44x56 px de jogo =====
let BTREE=null;
function bigTree(){if(BTREE)return BTREE;
const cv=document.createElement('canvas');cv.width=132;cv.height=168;const q=cv.getContext('2d'),rg=mkrng(777);
const P=(x,y,w,h,col,a)=>{q.globalAlpha=a==null?1:a;q.fillStyle=col;q.fillRect(Math.round(x),Math.round(y),Math.max(1,Math.round(w)),Math.max(1,Math.round(h)))};
const D=(cx,cy,r,col,a)=>{for(let y=Math.ceil(cy-r);y<=Math.floor(cy+r);y++){const dy=y+.5-cy,w=Math.sqrt(Math.max(0,r*r-dy*dy));if(w>.4)P(cx-w,y,2*w,1,col,a)}};
const E=(cx,cy,rx,ry,col,a)=>{for(let y=Math.ceil(cy-ry);y<=Math.floor(cy+ry);y++){const dy=(y+.5-cy)/ry,w=rx*Math.sqrt(Math.max(0,1-dy*dy));if(w>.4)P(cx-w,y,2*w,1,col,a)}};
E(66,154,52,10,'#000000',.22);E(66,154,40,7,'#000000',.2);
const bk='#5a3e28';
for(let y=96;y<=156;y++){const t=(y-96)/60,w=Math.round(9+t*3+(y>146?(y-146)*1.1:0));P(66-w-1,y,2*w+2,1,'#2a1c10');P(66-w,y,2*w,1,bk);P(66-w,y,Math.max(2,w*.7),1,sh(bk,1.3));P(66+w*.45,y,w*.55,1,sh(bk,.72))}
for(let i=0;i<34;i++){const y=100+rg()*54|0,x=58+rg()*16|0;P(x,y,1,3+(rg()*5|0),'#3a2818',.8)}
P(60,100,8,8,bk);
const pal=['#1a4a22','#256a2c','#33863a','#48a244','#68be54','#8ad868'],lobes=[[66,62,46],[34,72,28],[98,72,28],[66,34,34],[38,46,24],[94,46,24],[66,92,26]];
const lf=(cx,cy,r,n)=>{for(let i=0;i<n;i++){const t=rg()*6.283,d=Math.sqrt(rg())*r,x=cx+Math.cos(t)*d,y=cy+Math.sin(t)*d*.94,l=Math.max(0,Math.min(.999,.5-((x-cx)+(y-cy))/(r*2.2)+(rg()-.5)*.55)),c=pal[(l*pal.length)|0];P(x,y,4,3,c);if(l>.6)P(x,y,2,1,sh(c,1.3));else if(l<.22)P(x+1,y+2,3,1,sh(c,.7))}};
lobes.slice().sort((a,b)=>a[1]-b[1]).forEach(([cx,cy,r])=>{D(cx,cy,r+1.5,sh(pal[0],.55));D(cx,cy,r,pal[0]);D(cx-r*.1,cy-r*.15,r*.84,pal[1]);D(cx-r*.22,cy-r*.3,r*.55,pal[2]);lf(cx,cy,r,Math.round(r*r/5))});
lobes.forEach(([cx,cy,r])=>{for(let a=0;a<6.28;a+=.26){const x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r*.94;if(y>8)P(x-2,y-1,5,4,pal[a<3.9&&a>.6?0:1])}});
for(let i=0;i<46;i++){const t=rg()*6.283,d=Math.sqrt(rg())*44,x=66+Math.cos(t)*d,y=58+Math.sin(t)*d*.9;P(x,y,2,1,pal[5],.9)}
q.globalAlpha=1;return BTREE=cv}
