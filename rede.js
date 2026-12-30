/* Conexión. En liña: Edge Function "foi" (proxecto xogos de Supabase); o estado secreto nunca sae do servidor.
   Proba: o mesmo motor correndo dentro da páxina con xente simulada. */
const SB_URL='https://pmvbllviitutbnoqpnrs.supabase.co',SB_KEY='sb_publishable_TV9NN3ZpxWjBNnOTqs9-lw_jgS5EZff';
const espera=ms=>new Promise(r=>setTimeout(r,ms));
async function pide(url,corpo,ms=9000){const c=new AbortController(),t=setTimeout(()=>c.abort(),ms);
  try{const r=await fetch(SB_URL+url,{method:'POST',signal:c.signal,headers:{apikey:SB_KEY,'Content-Type':'application/json'},body:JSON.stringify(corpo)});if(!r.ok)throw Error(r.status);return await r.json()}finally{clearTimeout(t)}}
const funcion=c=>pide('/functions/v1/foi',c);
async function insiste(c,n=3){for(let i=0;;i++)try{return await funcion(c)}catch(e){if(i>=n-1)return{erro:'rede'};await espera(700*(i+1))}}
// Sala en liña: mira só o número de versión (moi barato) e pide a vista cando cambia ou cando toca
function salaRede(cod,tok,cb){let v=-1,prox=0,desf=0,vivo=true,mal=0,fila=Promise.resolve();
  const poñer=r=>{if(!vivo||!r)return;if(r.erro&&!r.vista)return cb(null,r.erro);if(r.v<v)return;v=r.v;desf=r.vista.agora-Date.now();prox=r.vista.prox?r.vista.prox-desf+250+Math.random()*500:0;mal=0;cb(r.vista,null,desf)};
  const mirar=async()=>{poñer(await funcion({a:'vista',cod,tok}))};
  (async()=>{while(vivo){try{
      if(v<0||(prox&&Date.now()>=prox)){prox=Date.now()+4000;await mirar()}
      else{const n=await pide('/rest/v1/rpc/foi_v',{p_cod:cod},6000);if(n===null)cb(null,'nonhai');else if(n!==v)await mirar();else if(mal){mal=0;cb(null,'volveu')}}
    }catch(e){if(++mal===2)cb(null,'rede')}
    await espera(document.hidden?4000:mal?2500:1600)}})();
  return{facer:(a,d)=>fila=fila.then(async()=>{const r=await insiste({a:'facer',cod,tok,que:a,d});if(r.vista)poñer(r);return r.erro||null}),
    cerrar(){vivo=false}}}
// Sala de proba: todo neste móbil
// meus: cantas persoas leva quen proba neste mesmo aparato (a primeira é quen organiza). Con máis dunha, o reloxo agarda por elas.
const DE_HOSTA=['iniciar','pausa','seguinte','mais','bots','botar','outra','historia'];
function salaProba(o,nome,nbots,cb,vello,meus=1){const st=vello||MOTOR.novo(o,Date.now());const x=vello?st.xog[0]:MOTOR.unir(st,nome).x;let eu=x,tv=false,vivo=true;
  if(!vello){MOTOR.accion(st,x.tok,'bots',{n:nbots},Date.now());st.meus=st.xog.slice(0,Math.max(1,meus)).map(y=>{y.bot=false;return y.id})}
  const deles=()=>(st.meus||[x.id]).map(i=>st.xog.find(y=>y.id===i)).filter(Boolean);
  const manda=()=>{if(!vivo)return;const v=MOTOR.vista(st,tv?null:eu.tok,Date.now());if(v.eu)v.eu.host=true;cb(v,null,0)};
  const pend=()=>{const v=MOTOR.vista(st,null,Date.now());return deles().filter(y=>!v.xog.find(z=>z.id===y.id)?.feito).map(y=>y.id)};
  const iv=setInterval(()=>{const now=Date.now();if(deles().length>1&&!st.pausa&&st.fin&&st.fin-now<9000&&!['intro','teoria','fin','lobby'].includes(st.fase)&&pend().length)st.fin=now+20000;if(MOTOR.tick(st,now)){eu=st.xog.find(y=>y.id===eu.id)||st.xog[0];manda()}},300);setTimeout(manda,0);
  return{proba:true,st,facer:async(a,d)=>{if(a==='listo'&&(st.fase==='regras'||st.fase==='medio'))deles().forEach(y=>MOTOR.accion(st,y.tok,'listo',{},Date.now()));const e=MOTOR.accion(st,(DE_HOSTA.includes(a)?st.xog[0]:eu).tok,a,d,Date.now());MOTOR.tick(st,Date.now());eu=st.xog.find(y=>y.id===eu.id)||st.xog[0];manda();return e},
    deles,pend,quen:()=>eu.id,asento(id){const y=st.xog.find(z=>z.id===id);if(y){eu=y;manda()}},
    ollo(tele){tv=tele;manda()},refresca(){eu=st.xog.find(y=>y.id===eu.id)||st.xog[0];manda()},cerrar(){vivo=false;clearInterval(iv)}}}
