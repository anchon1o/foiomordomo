// Simula partidas enteiras con persoas de mentira para comprobar regras e equilibrio: node proba.cjs
const M=require('./motor.js');
function partida(o,n){let now=1e12;const st=M.novo(o,now);st.charla=o.charla;for(let i=0;i<n;i++)M.unir(st,'b'+i,true);const e=M.iniciar(st,now);if(e)throw e;let k=0;
  while(st.fase!=='fin'){now+=1000;M.tick(st,now);if(++k>20000)throw Error('atasco '+st.fase);
    if(k%50===0&&st.fase!=='fin'){const v=JSON.stringify(M.vista(st,null,now));if(/"sol"|falsa|"tok"|"rol"/.test(v))throw Error('filtración '+v.match(/"sol"|falsa|"tok"|"rol"/)[0]);
      const x=st.xog.find(y=>!M.mal(y));const w=JSON.stringify(M.vista(st,x.tok,now));if(/"sol"|falsa|"tok"|"equipo"|"ment":t|"an"/.test(w))throw Error('filtración móbil')}}
  for(const x of st.xog)for(const p of x.pistas){const V=c=>c==='q'?st.xog.find(y=>y.id===st.sol.q).t:c==='s'?st.salas[st.sol.s].t:st.armas[st.sol.a].t;if(p.e.every(e=>M.encaixa(V(e.c),e))===!!p.falsa)throw Error('proba mal '+JSON.stringify(p))}
  return st}
const salas=n=>Array.from({length:n},(_,i)=>({tipo:i,nome:'Sala '+i}));
for(const modo of['casa','salon'])for(const nivel of['simple','completo'])for(const delito of['crime','roubo'])for(const charla of[.3])for(const quen of['infiltrado','clasico'])for(const n of[4,6,8,10,14,20]){
  let g=0,pe=0,rs=0,fa=0,ac=0,obx=0,seg=0,min=0;const N=150;
  for(let i=0;i<N;i++){const st=partida({modo,quen,delito,nivel,h:i%6,caso:i%2,charla,salas:salas(n<8?6:8),roldas:4,ritmo:1},n);g+=st.gana==='inocentes';pe+=!!st.pechado;rs+=st.rolda;fa+=st.xog.flatMap(x=>x.pistas).filter(p=>p.falsa).length;
    const l=st.xog.filter(x=>!M.mal(x));ac+=l.filter(x=>x.voto?.q===st.sol.q).length/l.length;obx+=st.xog.filter(x=>x.cumpriu).length/n;seg+=st.destapados.length}
  console.log(nivel.padEnd(8),delito.padEnd(5),modo.padEnd(6),quen.padEnd(11),'charla',charla,String(n).padStart(2),'| gañan inocentes',(100*g/N|0)+'%','pechado',(100*pe/N|0)+'%','| roldas',(rs/N).toFixed(1),'| falsas',(fa/N).toFixed(1),'| acertan quen',(100*ac/N|0)+'%','| obxectivos',(100*obx/N|0)+'%','| segredos',(seg/N).toFixed(1));}
