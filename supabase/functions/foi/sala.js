// Partidas en liña de "Foi o mordomo". O navegador só pide accións; aquí gárdase o estado e devólvese só o que cada quen pode saber.
import { MOTOR as M } from './motor.js';
import './outros.js';
const T=t=>typeof t==='string'&&t.length<40?t:null,C=c=>typeof c==='string'&&/^[A-Z]{4}$/.test(c)?c:null;
export async function atende(d,db,agora=()=>Date.now()){
  if(d?.a==='crear'){
    const st=M.novo(d.o||{},agora()),r=st.org?{x:{tok:st.org}}:M.unir(st,d.nome);if(r.erro)return r;
    await db.limpar();
    for(let i=0;i<12;i++){if(await db.crear(st.cod,st))return{cod:st.cod,tok:r.x.tok};st.cod=M.cod(4)}
    return{erro:'servidor'};
  }
  const cod=C(d?.cod);if(!cod)return{erro:'nonhai'};
  for(let i=0;i<12;i++){ // se outro móbil gardou antes, vólvese ler e aplicar
    const f=await db.ler(cod);if(!f)return{erro:'nonhai'};const st=f.estado,now=agora();
    let muda=M.tick(st,now),erro=null,tok=T(d.tok),extra={};
    if(d.a==='unir'){const r=M.unir(st,d.nome);if(r.erro)return r;tok=r.x.tok;extra={tok};muda=true}
    else if(d.a==='facer'){erro=M.accion(st,tok,String(d.que),d.d,now);if(!erro){muda=true;M.tick(st,now)}}
    else if(d.a!=='vista')return{erro:'datos'};
    if(muda&&!await db.gardar(cod,f.v,st)){await new Promise(r=>setTimeout(r,20+Math.random()*90*(i+1)));continue}
    return{...extra,...(erro?{erro}:{}),v:f.v+(muda?1:0),vista:M.vista(st,tok,now)};
  }
  return{erro:'servidor'};
}
