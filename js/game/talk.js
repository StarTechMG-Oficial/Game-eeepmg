        // ===== Conversa com NPCs e placas =====
const nm=s=>s.replace(/\[Nome\]/g,AV.name||'Aluno'),all=()=>NP.every(n=>G.t[n.id]);
function talk(n){say(n.l.map(nm),()=>{G.t[n.id]=1;save();
const fin=()=>{const a=ACH.find(x=>x[3]==n.id);if(a&&!G.c[a[0]]){G.c[a[0]]=1;TS.t=a[1];TS.l='CONQUISTA';TS.c='#f8d030';TS.a=0;A.ok();if(ACH.every(x=>G.c[x[0]])&&!G.asked){G.asked=1;ASK=1.6}save()}const g=nextGoal();say(g?'Muito bem! Próximo destino: '+g.name+'. Siga as setas douradas no chão!':'Muito bem! Aperte M para abrir o menu.')};
if(n.b&&!G.b[n.id]){G.b[n.id]=1;save();A.ok();badgeFx(n);say(`Você ganhou a insígnia ${n.b}!`,fin)}else fin()},0,n.n);D.sp=1;D.im=n.im;D.lh=n.lh}
function act(){const fx=P.x+DX[P.d],fy=P.y+DY[P.d],n=NP.find(n=>n.m==cur&&n.x==fx&&n.y==fy);
if(n){A.b(800,.05);return talk(n)}
const ct=CATS.find(c=>c.m==cur&&c.x==fx&&c.y==fy);if(ct)return catTalk(ct);
const c=(MAPS[cur].m[fy]||[])[fx],t=TX[cur+fx+','+fy]||TX[cur+c]||TX[c];if(t){A.b(800,.05);poke(fx,fy);say(t)}}
function menu(){const o=['Objetivos','Conquistas','Mapa','Fachada','Salvar','Mais...'];say('MENU',0,{o,cb:i=>{if(i==0)ov=1;if(i==1)ov=3;if(i==2)ov=2;if(i==3)ov=4;if(i==4){save();say('Jogo salvo!')}if(i==5)menu2()}})}
function menu2(){const o=['Personagem','Título','Controle','Quitar','Voltar'];say('MAIS',0,{o,cb:i=>{if(i==0)creator(1);if(i==1)showTitle();if(i==2)padOpen('play');if(i==3)quitGame();if(i==4)menu()}})}
function quitGame(){say('Deseja quitar o jogo? Seu progresso será salvo.',0,{o:['Sim, quitar','Não'],cb:i=>{if(i==0){save();mode='quit';ov=0;try{window.close()}catch(e){}}}})}
function quitScr(){R('#0c0a1c',0,0,W,H);for(let i=0;i<20;i++)R(((tm*1.2+i)|0)%3?'#fff':'#5a78c8',(i*53)%W,(i*37)%H,2,2);tx('JOGO ENCERRADO',120,40,'#f8d030',8,'center');tx('Seu progresso foi salvo.',120,62,'#fff',8,'center');tx('Você já pode fechar esta aba.',120,76,'#fff',8,'center');tx('Enter ou toque: voltar ao título',120,120,'#aab',6,'center')}
