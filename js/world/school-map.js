// ===== Mapa único e contínuo da escola (sem troca de tela), seguindo a planta do Maps =====
// pisos: . cerâmica bege  , cerâmica clara  = madeira  c concreto  s areia  p calçada  k quadra  1-5 linhas da quadra
const mk=(w,h,f,o)=>{const m=Array.from({length:h},()=>Array(w).fill(f));o.forEach(([c,x,y,a=1,b=1])=>{for(let j=0;j<b;j++)for(let i=0;i<a;i++)m[y+j][x+i]=c});return m};
const GW=84,GH=112,g=Array.from({length:GH},()=>Array(GW).fill('s')),ff=Array.from({length:GH},()=>Array(GW).fill('s')),FLO='.,=cspkm12345';
const PP=(c,x,y,w=1,h=1)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++){g[y+j][x+i]=c;if(FLO.includes(c))ff[y+j][x+i]=c}};
const ring=(x,y,w,h)=>{PP('W',x,y,w);PP('W',x,y+h-1,w);PP('W',x,y,1,h);PP('W',x+w-1,y,1,h)};
const room=(x,y,w,h,f)=>{PP(f,x+1,y+1,w-2,h-2);ring(x,y,w,h)};
// muros, estacionamento (norte, leste, sudoeste) e árvores
PP('F',0,0,84,2);PP('F',0,110,84,2);PP('F',0,2,1,108);PP('F',83,2,1,108);
for(let x=3;x<=80;x+=3){PP('v',x,5);PP('v',x,9)}[8,20,35,50,65,78].forEach(x=>PP('r',x,12));
for(let y=16;y<=44;y+=3)PP('v',78,y);for(let x=4;x<=28;x+=3){PP('v',x,62);PP('v',x,66)}PP('y',6,92,18,1);[[10,75],[22,78],[14,86],[26,100],[8,102]].forEach(([x,y])=>PP('r',x,y));
// quadra (oeste), com portão para o refeitório 2
PP('w',4,18,27);PP('w',4,52,27);PP('w',4,18,1,35);PP('w',30,18,1,35);PP('p',6,20,23,31);PP('k',8,22,19,27);
PP('1',8,22,19);PP('2',8,48,19);PP('3',8,22,1,27);PP('4',26,22,1,27);PP('5',8,35,19);PP('g',15,20,4);PP('g',15,49,4);
[[5,19],[29,19],[5,51],[29,51],[5,35],[29,35]].forEach(([x,y])=>PP('r',x,y));PP('b',10,50);PP('b',22,50);PP('c',30,46,6,1);
// salas CTB 1 e MULT 1 (esquerda do refeitório 1) e biblioteca logo abaixo
PP('K',33,14,13,13);PP('W',46,14,1,28);PP('Q',46,18);PP('Q',46,23);PP('X',46,16);PP('X',46,21);
room(33,27,14,15,'.');PP('D',46,35);PP('E',35,28,9);PP('N',44,28);PP('Y',45,28);PP('E',34,30,1,7);PP('E',45,30,1,4);PP('E',35,40,9);PP('e',37,34);PP('%',45,38);
[[38,32],[42,32],[38,37],[42,37],[40,35]].forEach(([x,y])=>PP('R',x,y));
// refeitório 1 (mesas e cadeiras verde-água, pilares turquesa) e pátio 1
PP(',',47,14,14,16);PP('W',46,13,16);PP('a',52,13);PP('a',57,13);[[47,15],[47,22],[47,29],[60,15],[60,22],[60,29],[52,29],[56,29]].forEach(([x,y])=>PP('o',x,y));
[16,18,20,22,24,26].forEach(y=>{PP('h',49,y,4);PP('h',55,y,4)});
PP('c',47,30,14,13);[[49,33],[58,34],[49,39],[58,40]].forEach(([x,y])=>PP('r',x,y));PP('b',53,35);PP('b',54,38);PP('y',48,31,3,1);PP('y',56,31,3,1);PP('z',48,41);PP('z',59,41);
// cozinha (direita do refeitório 1) e, abaixo dela, almoxarifado e secretaria
PP('W',61,14,1,29);PP('K',62,14,11,16);PP('l',61,17);PP('l',61,20);PP('l',61,23);PP('Q',61,26);PP('F',61,30,12);
PP('K',62,31,11,6);PP('A',61,33);PP('X',61,31);PP('K',62,37,11,6);PP('S',61,40);PP('X',61,38);
// refeitório 2: corredor central, letreiro na parede oeste, portão principal a leste
room(36,43,39,14,',');PP(',',74,48,1,3);PP('c',75,48,8,3);PP('o',74,47);PP('o',74,51);
PP(',',51,43,6);PP(',',50,56,8);PP('D',36,46);PP('8',36,48,1,6);PP('d',38,44);PP('d',39,44);PP('Q',40,56);PP('Q',43,56);PP('a',42,43);PP('a',64,43);PP('a',69,43);
PP('U',66,56,3);PP('Q',70,56);PP('q',66,54,2,2);PP('K',65,57,9,10);
[47,49,51,53].forEach(y=>{PP('j',38,y,9);PP('j',59,y,8)});PP('o',37,55);PP('o',73,44);
// pátio 2, salas à esquerda (grêmio ... mídia) e à direita (aee ... ctb 2), sala de ciências e salas do 3º ano
PP('c',49,57,10,43);PP('K',38,57,10,10);PP('W',48,57,1,10);PP('Q',48,59);PP('Q',48,64);
room(36,67,13,11,'.');PP('D',48,72);room(36,78,13,11,'.');PP('D',48,83);
PP('K',38,89,10,10);PP('W',48,89,1,10);PP('Q',48,91);PP('Q',48,96);
PP('K',60,57,10,25);PP('W',59,57,1,25);[59,64,69,74,79].forEach(y=>PP('Q',59,y));PP('K',60,82,10,9);PP('W',59,82,1,9);PP('Q',59,86);
PP('K',36,101,34,5);PP('W',36,100,34,1);PP('Q',42,100);PP('Q',52,100);PP('Q',62,100);
[[52,62],[56,70],[51,78],[56,86],[52,94]].forEach(([x,y])=>PP('r',x,y));PP('b',54,66);PP('b',51,82);PP('y',50,97,8,1);PP('z',57,60);
PP('r',31,57,5,43);PP('r',71,67,11,40);PP('r',2,104,28,5);
// LEI (Prof. Jorge)
PP('B',40,67,5);PP('f',38,67);PP('a',46,67);[70,74].forEach(y=>{PP('P',38,y,4);PP('P',43,y,4)});
// laboratório de hardware (Prof. Roberio)
PP('B',40,78,4);PP('a',46,78);PP('f',38,78);PP('V',38,79,2);PP('C',40,79,2);PP('H',38,81,2,6);[80,81,85,86].forEach(y=>PP('P',46,y));
const TX={S:'Secretaria. A porta está fechada.',A:'Almoxarifado. A porta está trancada.',X:'Mural de avisos da escola.',a:'Ar-condicionado ligado.',f:'Ventilador de parede.',h:'Mesa do refeitório.',j:'Mesa do refeitório.',q:'Mesa de ping pong. A janela da coordenação fica logo atrás.',l:'A cozinha da escola, de onde vem o almoço!',E:'Estante da biblioteca: livros de Informática, Física, Química e muito mais.',R:'Mesa redonda para estudar em grupo.',e:'O esqueleto usado nas aulas de ciências.',Y:'Armário: NÃO ABRIR SEM PERMISSÃO.',N:'Armário: NÃO ABRIR SEM PERMISSÃO.',P:'Computador do laboratório. Aqui você programa projetos de verdade!',H:'Bancada com placas-mãe, fontes e cabos.',V:'Prateleira com componentes de computador.',C:'Armário de ferramentas do laboratório.',B:'Quadro branco da sala.',I:'Mesa de trabalho com computador.',Z:'Estante cheia de livros.',O:'Uma poltrona bem confortável.',r:'Uma árvore frondosa. Dá uma sombra ótima!',y:'Jardineira com plantas.',b:'Banco de concreto na sombra.',z:'Lixeira.',g:'Trave de futsal.',v:'Carro estacionado.',o:'Pilar pintado de turquesa.',d:'Bebedouro. Água geladinha!',U:'Janela de vidro da coordenação. As inscrições serão divulgadas no Instagram oficial da escola.','%':'Um globo terrestre.',K:'O telhado da escola.',w:'Cerca da quadra.',Q:'Porta de sala de aula. Está fechada.','8':'Letreiro: E.E.E.P COMENDADOR MIGUEL GURGEL.'};
