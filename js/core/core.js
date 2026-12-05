// ===== Núcleo: canvas, utilitários =====
const C=document.getElementById('c'),X=C.getContext('2d'),W=240,H=160,T=16,FN="'Press Start 2P',monospace";
// tela: ocupa o máximo da janela (proporção 3:2) e a resolução interna acompanha o tamanho, sem borrar
function fitScreen(){const fs=document.fullscreenElement||document.webkitFullscreenElement,coarse=matchMedia('(pointer:coarse)').matches,rv=fs?0:coarse?250:84;let w=Math.floor(Math.max(240,Math.min(innerWidth-(fs?0:10),(innerHeight-rv)*1.5)));C.style.width=w+'px';const k=Math.max(3,Math.min(10,Math.round(w*(devicePixelRatio||1)/240)));if(C.width!=W*k){C.width=W*k;C.height=H*k}X.setTransform(k,0,0,k,0,0)}
fitScreen();['resize','orientationchange','fullscreenchange','webkitfullscreenchange'].forEach(e=>addEventListener(e,fitScreen));document.addEventListener('fullscreenchange',fitScreen);
if(!X.roundRect)X.roundRect=function(x,y,w,h){this.rect(x,y,w,h)};
document.fonts&&document.fonts.load("8px 'Press Start 2P'");
const R=(c,x,y,w,h)=>{X.fillStyle=c;X.fillRect(x|0,y|0,w,h)};
const rr=(c,x,y,w,h,r)=>{X.fillStyle=c;X.beginPath();X.roundRect(x,y,w,h,r);X.fill()};
const box=(x,y,w,h)=>{rr('#000',x,y,w,h,5);rr('#8a4af0',x+1,y+1,w-2,h-2,4);rr('#f6f0ff',x+3,y+3,w-6,h-6,3)};
const tx=(s,x,y,c,f=8,al='left')=>{X.font=f+'px '+FN;X.textAlign=al;X.fillStyle='#000';X.fillText(s,x+1,y+1);X.fillStyle=c;X.fillText(s,x,y)};
