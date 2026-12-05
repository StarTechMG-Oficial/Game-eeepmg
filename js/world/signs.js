// ---- textos de placas e portas trancadas ----
const CATS=[{m:'pat1',x:13,y:6,k:'orange',n:'Mel',ph:.1},{m:'pat1',x:2,y:7,k:'gray',n:'Cinza',ph:.5},{m:'quadra',x:2,y:3,k:'bw',n:'Pretinho',ph:.8}];CATS.push({m:'fora',x:54,y:57,k:'orange',n:'Caramelo',ph:.3},{m:'fora',x:51,y:73,k:'gray',n:'Nuvem',ph:.6},{m:'fora',x:55,y:50,k:'bw',n:'Pipoca',ph:.9,pat:[[50,54],[57,54]]});
{let ti=0;['pat1','quadra'].forEach(id=>MAPS[id].m.forEach(r=>r.forEach((c,x)=>{if(c=='r'){r[x]='tuim'[ti%4];ti++}})))}
Object.assign(TX,{t:'Uma árvore frutífera carregada de frutinhas vermelhas.',u:'Uma mangueira com mangas maduras penduradas nos galhos.',i:'Um ipê rosa florido. As pétalas caem e cobrem o chão.',m:'Uma laranjeira pequena, cheia de laranjinhas e flores brancas.'});
TX['ref226,13']='Coordenação. A porta está trancada. As inscrições serão divulgadas no Instagram oficial da escola.';
