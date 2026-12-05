// ===== Estado, avatar e save =====
let G={b:{},t:{},v:{},c:{}},AV={name:'',hero:'girl'},cur='escola',mode='title',D=null,ov=0,tm=0,CR=0,CE=0;
const P={x:9,y:12,tx:9,ty:12,d:'u',mv:0,fr:0},F={a:0,d:0,cb:null},Hd={u:0,d:0,l:0,r:0};
const DX={l:-1,r:1,u:0,d:0},DY={u:-1,d:1,l:0,r:0},SK='eeepmg_save8';
const HEROES=[['girl','ANA'],['girlN','MARIA'],['girlW','CLARA'],['girlL','LUANA'],['boy','DAVI'],['boyN','JOÃO'],['boyW','PEDRO'],['boyL','LUCAS']],save=()=>{try{localStorage.setItem(SK,JSON.stringify({cur,x:P.x,y:P.y,d:P.d,G,AV,o:1,p:1}))}catch(e){}};
