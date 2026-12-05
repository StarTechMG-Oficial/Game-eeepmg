        function draw(){X.textBaseline='top';X.textAlign='left';R('#000',0,0,W,H);
if(mode=='title')title();else if(mode=='create')cdraw();else if(mode=='name')ndraw();else if(mode=='pad')pdraw();else if(mode=='end')endScr();else if(mode=='quit')quitScr();else{world();vg();if(ov){const e=1-Math.pow(1-OA,3);X.save();X.translate(120,80);X.scale(.85+.15*e,.85+.15*e);X.translate(-120,-80);X.globalAlpha=e;drawOv();X.restore()}}drawPT(1);drawBN();drawGoal();
if(D&&D.sp&&mode=='play'){const pe=Math.min(1,(D.age||0)*5),po=(1-pe)*(1-pe)*-50,ty=D.n<D.pg[D.i].length?Math.sin(tm*20)*.8:Math.sin(tm*2)*.6;if(D.im)npc(D.im,30+po,101,66,ty)}
drawD();if(F.a>0&&mode!='play'){X.globalAlpha=F.a;R('#000',0,0,W,H);X.globalAlpha=1}}
let last=performance.now(),rafId=0,paused=false;
function loop(t){if(paused){rafId=requestAnimationFrame(loop);return}const dt=Math.min((t-last)/1000,.05);last=t;update(dt);draw();rafId=requestAnimationFrame(loop)}
document.addEventListener('visibilitychange',()=>{paused=document.hidden;if(!paused){last=performance.now();rafId=requestAnimationFrame(loop)}});
loop(last);
showTitle();
