// ===== Fachada da escola em pixel art (menu > Fachada) =====
function drawFachada(){
const g=X.createLinearGradient(0,0,0,76);g.addColorStop(0,'#5ab8f8');g.addColorStop(1,'#d8f4ff');X.fillStyle=g;X.fillRect(0,0,W,H);
X.fillStyle='#fff6b0';X.beginPath();X.arc(208,24,13,0,7);X.fill();X.fillStyle='#ffe070';X.beginPath();X.arc(208,24,9,0,7);X.fill();
[[0,22,30],[100,34,22],[150,12,28]].forEach(([x0,y0,w],i)=>{const c=((x0+tm*(3+i*2))%(W+60))-30;rr('#ffffff',c,y0,w,8,4);rr('#ffffff',c+6,y0-4,w*.55,8,4)});
// calçada, rua
R('#d0d0c8',0,112,W,22);R('#b8b8b0',0,112,W,2);for(let x=0;x<W;x+=24)R('#b0b0a8',x,114,1,20);R('#9a9a92',0,132,W,2);
R('#4a4a56',0,134,W,26);R('#3a3a46',0,134,W,2);for(let x=4;x<W;x+=30)R('#f0e070',x,148,16,2);
// muro lateral e alas
R('#e8e6e0',0,92,W,20);R('#86dcc6',0,64,W,28);R('#2fbfae',0,88,W,4);
for(let x=0;x<W;x+=12)R('#d4d2cc',x,96,1,16);R('#d4d2cc',0,104,W,1);
// telhado
R('#8a3c26',0,52,W,12);for(let y=52;y<64;y+=4)for(let x=((y/4)%2)*6;x<W;x+=12){R('#b8583a',x,y,11,3);R('#d87850',x,y,11,1)}R('#6a2c1a',0,63,W,1);
// janelas das alas
[[10,70],[34,70],[190,70],[214,70]].forEach(([x,y])=>{R('#14161c',x,y,18,16);R('#9fd8f0',x+1,y+1,16,14);R('#d8f2ff',x+1,y+1,16,5);R('#6a8aa0',x+8,y+1,1,14);R('#d8d8e0',x-1,y+16,20,2)});
// bloco central (entrada)
R('#8a3c26',60,40,120,12);for(let y=40;y<52;y+=4)for(let x=60+((y/4)%2)*6;x<180;x+=12){R('#b8583a',x,y,11,3);R('#d87850',x,y,11,1)}R('#6a2c1a',60,51,120,1);
R('#e8e6e0',60,52,120,60);R('#f6f4ee',60,52,120,3);
[[62,52],[170,52]].forEach(([x])=>{R('#14161c',x-1,52,10,60);R('#2cbfae',x,52,8,60);R('#58e0d0',x,52,2,60);R('#1a8a7c',x+6,52,2,60)});
// placa com o nome da escola
R('#14161c',72,55,96,24);R('#ffffff',73,56,94,22);R('#2fbfae',73,56,94,2);R('#2fbfae',73,76,94,2);
gtx('EEEP COMENDADOR',120,59,1,'center',1);gtx('MIGUEL GURGEL',120,68,1,'center',1);
// portão
R('#14161c',92,82,56,30);R('#3a3e48',93,83,54,29);for(let x=96;x<146;x+=4){R('#14161c',x,84,2,28);R('#6a7080',x,84,1,28)}R('#14161c',93,92,54,2);R('#14161c',93,102,54,2);R('#14161c',119,83,2,29);R('#f0c840',117,98,2,3);R('#f0c840',121,98,2,3);
R('#d0d0c8',88,112,64,3);
// palmeiras
const palm=(x,by,h)=>{for(let i=0;i<h;i++){const ox=Math.round(Math.sin(i/h*2.2)*4);R('#5a3e20',x+ox-1,by-i,4,1);R('#8a6a40',x+ox-1,by-i,2,1)}
const tx0=x+Math.round(Math.sin(2.2)*4)+1,ty0=by-h;for(let k=0;k<8;k++){const a=-3.4+k*.62;for(let j=0;j<15;j++){const px=tx0+Math.cos(a)*j*1.3,py=ty0+Math.sin(a)*j*.8+j*j*.045;R(j<4?'#3aa84a':'#2e9a3a',px,py,2,2);if(j%3==0)R('#6ad070',px,py,1,1)}}R('#7a4a20',tx0-2,ty0+2,3,3);R('#7a4a20',tx0+1,ty0+3,3,3)};
palm(24,112,54);palm(216,112,48);
// arbustos
[[44,112,8],[196,112,8],[60,113,6],[176,113,6]].forEach(([x,y,r])=>{X.fillStyle='#2e8a3a';X.beginPath();X.arc(x,y,r,Math.PI,0);X.fill();X.fillStyle='#4aaa50';X.beginPath();X.arc(x-2,y-1,r*.55,Math.PI,0);X.fill()});
hero(120,134,AV.hero,'d',0,1.1);
// títulos
gtx('FACHADA DA ESCOLA',8,6,1,'left');
R('#2a1450',0,138,W,22);R('#8a4af0',0,138,W,1);
X.font='6px '+FN;X.textBaseline='top';X.textAlign='center';X.fillStyle='#f0e0ff';X.fillText('RUA JOSÉ BAIMA, 340',120,142);X.fillText('GUAJERU - FORTALEZA/CE',120,151);X.textAlign='left';
X.fillStyle='#d8c0ff';X.textAlign='right';X.fillText('M/'+KL+': fechar',234,6);X.textAlign='left'}
