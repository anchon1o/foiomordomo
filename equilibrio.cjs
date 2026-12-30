// node equilibrio.cjs inf|sab|sup|mor [partidas]  → números para EQ (motor.js)
// busca, por bisección con ruído, o número de cada lugar e cantidade de xente que deixa a vitoria do grupo en OBX
const D='./';const M=require(D+'motor.js');require(D+'outros.js');
const [,,g,N0]=process.argv,N=+N0||500,NS=[4,6,8,10,14,20],OB=.5;
function unha(g,tema,n){let now=1e6;let st;if(g==='mor'){st=M.novo({modo:tema[1]==='s'?'salon':'casa',quen:'infiltrado',delito:tema[0]==='r'?'roubo':'crime',nivel:Math.random()<.5?'simple':'completo',h:Math.random()*8|0,caso:0,salas:Array.from({length:n<8?6:8},(_,i)=>({tipo:i})),roldas:4,ritmo:1},now);st.charla=.3;for(let i=0;i<n;i++)M.unir(st,'b'+i,true);M.iniciar(st,now);let k=0;while(st.fase!=='fin'&&k++<20000){now+=2000;M.tick(st,now)}return st.gana==='inocentes'}
 st=M.novo({xogo:g,tema,ritmo:.25,baixas:Math.random()<.5,roldas:g==='sup'?6:5},now);for(let i=0;i<n;i++)M.unir(st,'b'+i,true);M.accion(st,st.xog[0].tok,'iniciar',{},now);let k=0;while(st.fase!=='fin'&&k++<4000){now+=1200;M.tick(st,now)}return['sans','trip',true].includes(st.gana)}
const rate=(t,n,N)=>{let w=0;for(let i=0;i<N;i++)w+=unha(g,t,n);return w/N};
const R={inf:[.45,7,-1],sab:[.35,1.5,-1],sup:[0,2.2,1],mor:[-1,1.9,1]}[g];const temas=process.argv[5]?process.argv[5].split(','):g==='mor'?['cs','cc','rs','rc']:M.XOGOS[g];
const out={},med={};M.EQ[g]=out;
for(const t of temas){out[t]=[1,1,1,1,1,1];med[t]=[];NS.forEach((n,i)=>{let a=R[0],b=R[1];if(g==='inf'){a=.3;b=n*.36}
  for(let k=0;k<7;k++){const m=(a+b)/2;out[t][i]=m;if(i<5)out[t][i+1]=m;const r=rate(t,n,k<3?N/2:N);if((r-OB)*R[2]>0)b=m;else a=m}
  out[t][i]=+((a+b)/2).toFixed(2);med[t].push(Math.round(100*rate(t,n,N*2)))});console.error(g,t,JSON.stringify(out[t]),med[t].join(' '))}
console.log(JSON.stringify(out));
