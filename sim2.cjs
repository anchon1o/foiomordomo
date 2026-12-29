// Simulación dos outros xogos con xente simulada: node sim2.cjs [partidas]
const M=require('./motor.js');require('./outros.js');
const N=+process.argv[2]||300;let erros=0;
for(const xogo of ['inf','sab','sup'])for(const n of [4,6,8,10,14,20]){const c={},rs=[];let extra=0;
  for(let i=0;i<N;i++){let now=1e6;const st=M.novo({xogo,baixas:i%2===0,ritmo:.25},now),h=M.unir(st,'A',true).x;M.accion(st,h.tok,'bots',{n:n-1},now);
    const e=M.accion(st,h.tok,'iniciar',{},now);if(e){erros++;continue}
    let k=0;try{while(st.fase!=='fin'&&k++<4000){now+=700;M.tick(st,now);if(k%7===0)M.vista(st,st.xog[k%n].tok,now),M.vista(st,null,now)}}catch(err){erros++;console.log(xogo,n,st.fase,err.stack.split('\n').slice(0,3).join(' | '));continue}
    if(st.fase!=='fin'){erros++;console.log('atascada',xogo,n,st.fase);continue}
    M.vista(st,h.tok,now);c[st.gana]=(c[st.gana]||0)+1;rs.push(st.rolda);
    if(xogo==='sup')extra+=st.xog.filter(x=>!x.morto).length/n;if(xogo==='inf')extra+=st.xog.filter(x=>x.inf).length/n}
  console.log(xogo,String(n).padStart(2),Object.entries(c).map(([k,v])=>k+' '+Math.round(v/N*100)+'%').join('  '),'| roldas',(rs.reduce((a,b)=>a+b,0)/rs.length).toFixed(1),extra?'| '+(xogo==='sup'?'vivos ':'infectados ')+Math.round(extra/N*100)+'%':'')}
console.log('erros',erros);
