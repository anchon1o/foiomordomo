/* A historia en escena: apertura (a persoa que grava e o narrador), escena de media partida, epílogo e a libreta de cadaquén. */
const MSD=v=>MSX[v.xogo?v.tema:HISTORIAS[v.h].id];
const semente=(v,np)=>[...(v.cod||'A')].reduce((a,c)=>a*31+c.charCodeAt(0)|0,7)+(np??v.np??0)*5+(v.caso||0)*3>>>0;
const variante=v=>semente(v,v.fase==='lobby'?(v.np||0)+1:v.np)%2;
const casoDe=o=>{const h=HISTORIAS[o.h];return(o.delito==='roubo'?h.roubo:h).casos[o.caso]};
// quen fala e que di: devolve {q persoa, n nome, o obxectos}
function quenFala(v,test){const M=MSD(v),i=v.xogo?null:(v.delito==='roubo'?3:0)+v.caso,W=test&&M.w;
  return{q:W?W.q:v.xogo?M.q:M.q[i],n:L(W?W.n:v.xogo?M.n:M.n[i]),o:{l:v.xogo?v.tema:HISTORIAS[v.h].id,c:CORES[v.xogo?v.tema:HISTORIAS[v.h].id],mesa:M.mesa,e:W?'candea':M.e,d:W?'taza':M.d,obx:M.obx},f:W?'papel':M.f,
    m:v.xogo?{cam:T('Vídeo gravado','Vídeo grabado'),cine:T('Rolo de película','Rollo de película'),cinta:T('Gravación atopada','Grabación encontrada'),papel:T('Carta atopada','Carta encontrada'),lume:T('Ao pé do lume','Junto al fuego')}[M.f]:W?T('Declaración','Declaración'):L(HISTORIAS[v.h].cinta.m)}}
function planI(o,vr=variante(o)){const g=[],H=o.xogo?null:HISTORIAS[o.h],h=HIST[o.xogo?o.tema:H.id].c,N=(x,k)=>g.push({k:'n',x:[].concat(x),p:k}),F=x=>g.push({k:'g',x:[x]});
  if(o.xogo){const M=MSX[o.tema];if(vr){N(LL(h[0]),0);N(LL(h[1]),1);N(LL(h[2]),2);F(LL(M.b))}else{F(LL(M.a));N(LL(h[2]),1)}}
  else{const c=casoDe(o),d=[L(c.i)];if(o.delito!=='roubo')d.push(T('O corpo apareceu á vista de todos. Pero non morreu aí: alguén o moveu.','El cuerpo apareció a la vista de todos. Pero no murió ahí: alguien lo movió.'));
    if(vr){N(L(h[0]),0);N(d,1);F(L(c.c))}else{F(L(c.c));N(L(h[0]),0);N(d,1)}}
  let t=3.4;const l=[],pl=[0];
  for(const s of g){s.ini=t;const fr=s.x.flatMap(partes);fr.forEach((x,i)=>{const d=Math.max(3.2,x.length*.062+1.5);if(s.k==='n'&&s.p&&(i===0||(!vr&&fr.length>2&&i===Math.ceil(fr.length/2)&&pl.length<3)))pl.push(t);l.push({t:x,ini:t,dur:d,c:s.k==='g'});t+=d+.2});s.fin=t;t+=.5}
  const cs=t;t+=elencoSeg(o);return{g:g.filter(s=>s.k==='g'),l,pl,cs,neg:t,total:t+(o.xogo?7:9)}}
const segI=o=>Math.ceil(Math.max(planI(o,0).total,planI(o,1).total));
const introPlan=o=>({total:segI(o)}),introSeg=o=>segI(o.xog?o:{...o,xog:Array(U.cfg.xente||8)});
const PREG={inf:()=>[T('Quen leva algo dentro?','¿Quién lleva algo dentro?'),T('Alguén desta sala xa non é quen era.','Alguien de esta sala ya no es quien era.')],sab:()=>[T('Quen está a finxir?','¿Quién está fingiendo?'),T('Seis avarías. Alguén desta sala non quere arranxalas.','Seis averías. Alguien de esta sala no quiere arreglarlas.')],sup:()=>[T('Cantos chegaredes?','¿Cuántos llegaréis?'),T('Ou saídes xuntos, ou non sae ninguén.','O salís juntos, o no sale nadie.')]};
const capas=(l,d)=>l.map(f=>`<p class="icap ${f.c?'icx':''}" style="animation-duration:${f.dur.toFixed(2)}s;${d(f.ini)}">${f.c&&f.c!==2?'«':''}${esc(f.t)}${f.c&&f.c!==2?'»':''}</p>`).join('');
const cadro=(w,t0,t1,o={})=>`<div class="igrav" style="--s:${t0.toFixed(2)}s;animation-duration:${(t1-t0).toFixed(2)}s;animation-delay:calc(var(--el) + ${t0.toFixed(2)}s)"><div class="gsc">${GRAV.pinta(w.q,{...w.o,...o})}</div>${GRAV.MARCO[w.f]()}<div class="iquen"><b>${esc(w.n)}</b><small>${esc(w.m)}</small></div></div>`;
const tempoDe=v=>((v.pausa||agora())-v.t0)/1000,desdeS=s=>`animation-delay:calc(var(--el) + ${s.toFixed(2)}s)`;
function intro(v){const p=planI(v),h=v.xogo?null:H(),z=v.xogo?XT(v):h,LX=v.xogo?LL:L,w=quenFala(v),pr=v.xogo?PREG[v.xogo]():[RB()?T('Quen foi, que falta e onde está?','¿Quién ha sido, qué falta y dónde está?'):T('Quen foi, onde e con que?','¿Quién ha sido, dónde y con qué?'),T('Ninguén saíu de aquí. Foi alguén desta sala.','Nadie ha salido de aquí. Ha sido alguien de esta sala.')];
  return`<div class="intro ${h?'i-'+h.id:''}" style="--el:${(-tempoDe(v)).toFixed(2)}s;--T:${p.total.toFixed(1)}s${v.pausa?';--ps:paused':''}"><div class="ifondo">${ESC.planos(h?h.id:v.tema,p.pl)}</div>${p.g.map(s=>cadro(w,s.ini-.6,s.fin+.4,{sombra:(s.fin-s.ini)*.68})).join('')}${elenco(v,p.cs,p.neg)}<div class="inegro" style="${desdeS(p.neg)}"></div>
  <div class="ititulo"><h1>${LX(z.n)}</h1><p>${LX(z.l)}</p></div>${capas(p.l,desdeS)}<div class="ifin" style="${desdeS(p.neg+.5)}"><h1>${pr[0]}</h1><p>${pr[1]}</p>${!v.xogo&&v.clau[0]?`<div class="pista"><small>${T('Primeiro informe','Primer informe')}</small><p>${esc(dito(v.clau[0]))}</p></div>`:''}</div></div>`}
const introX=intro;
// ---- media partida: segunda parte da gravación, ou a declaración de alguén do lugar
function medioX(v){const w=quenFala(v,1),M=MSD(v),x=L((M.w||M).m[(semente(v)>>1)%2]),fr=partes(x),tot=fr.reduce((a,b)=>a+b.length,0);let t=1;const l=fr.map(y=>{const d=18.5*y.length/tot,z={t:y,ini:t,dur:d,c:1};t+=d;return z});
  w.m=v.xogo?T('Hai máis','Hay más')+' · '+w.m:w.m;
  return`<div class="intro medio" style="--el:${(-tempoDe(v)).toFixed(2)}s${v.pausa?';--ps:paused':''}">${cadro(w,0,60,{sombra:12})}${capas(l,desdeS)}</div>`}
const medioTela=v=>medioX(v)+`<div class="pe">${v.eu&&!v.xog.find(x=>x.id===v.eu.id)?.feito?`<button class="b g p" data-a="listo">${T('Seguir','Seguir')}</button>`:`<p class="sutil" style="text-align:center">${T('Agardando polo resto','Esperando al resto')} · ${v.xog.filter(x=>x.feito).length}/${v.xog.length}</p>`}</div>`;
// ---- epílogo: en Foi o mordomo confesa quen foi; nos outros, a mesma mesa, xa baleira
function epilogoSe(){const v=V(),f=v?.fase;if(f==='fin'&&U.fant&&U.fant!=='fin'&&U.fant!=='lobby'&&!U.senEpi)epilogo(v);if(v)U.fant=f}
function epilogo(v){let s,x,quen,sub;const id=v.xogo?v.tema:H().id,c=CORES[id],M=MSD(v);
  if(v.xogo){const ben=v.xogo==='inf'?v.gana!=='inf':v.xogo==='sab'?v.gana!=='sab':!!v.gana;x=v.un?T(`Ao amencer só quedaba ${nomeX(v,v.gana)}.`,`Al amanecer solo quedaba ${nomeX(v,v.gana)}.`):finTxt(v,ben);quen=ben?T('Amence','Amanece'):T('Ninguén contesta','Nadie contesta');sub=quenFala(v).n;s=`<div class="gsc ${ben?'gben':'gmal'}">${GRAV.pinta(M.q,{...quenFala(v).o,baleira:1})}</div>`}
  else{const z=v.sol,k=xog(z.q),i=k?k.p:z.q,[a,b]=MC[i%20],cs=caso();x=L(cs.f||cs.m);quen=nq(z.q)+(k&&k.nome!==nq(z.q)?` (${k.nome})`:'');sub=T('Confesión','Confesión');s=`<div class="gsc">${GRAV.reo(retrato(id,i,a,b,'',k?ROUPA[k.t?.r]:null),c)}</div>`}
  const fr=partes(x);let t=.8;const l=fr.map(y=>{const d=Math.max(3.4,y.length*.062+1.6),q={t:y,ini:t,dur:d,c:v.xogo?2:1};t+=d;return q});l[l.length-1].dur=60;
  document.querySelector('.epi')?.remove();const e=document.createElement('div');e.className='epi';e.innerHTML=`<div class="intro" style="--el:0s"><div class="igrav fixo" style="--s:0s">${s}<div class="iquen"><b>${esc(quen)}</b><small>${esc(sub)}</small></div></div>${capas(l,desdeS)}</div><button class="b">${T('Ver o resultado','Ver el resultado')}</button>`;
  const fora=()=>e.remove();e.querySelector('button').onclick=fora;setTimeout(fora,(t+3)*1000);document.body.append(e)}

// ---- a libreta. Non se enche soa: hai quen mente, así que cadaquén apunta o que ve e o que lle contan
const kLib=v=>'lib_'+v.cod+'_'+(v.np??'c'+v.h+(v.delito||'')+v.caso)+(U.S?.deles?.().length>1?'_'+U.S.quen():'');
const lib=v=>({m:{},n:{},a:[],...(gl(kLib(v))||{})});
function gardaLib(f){const v=V(),l=lib(v);f(l);try{for(const q of Object.keys(localStorage))if(q.startsWith(PRE+'lib_')&&!q.startsWith(PRE+'lib_'+v.cod+'_'))localStorage.removeItem(q)}catch(e){}ps(kLib(v),l)}
const MARC=()=>['',T('Fíome','Me fío'),T('Dúbida','Dudo'),T('Sospeito','Sospecho')];
const FRASES={inf:()=>[T('visitou a','visitó a'),T('quedou só','se quedó solo'),T('non saíu','no salió'),T('di que está san','dice que está sano')],sab:()=>[T('estaba en','estaba en'),...XT(V()).s.map(LL)],sup:()=>[T('garda comida','guarda comida'),T('foi explorar','fue a explorar'),T('non repartiu ben','no repartió bien'),T('dálle comida a','le da comida a')],mor:()=>[T('estaba en','estaba en'),T('di que atopou','dice que encontró'),T('estaba só','estaba solo'),T('non cadra','no cuadra')]};
const nomeN=(v,x)=>v.xogo?x.nome:nq(x.id);
function libreta(){const v=V(),l=lib(v),t=U.libt||'notas',Tt=[['notas',T('Notas','Notas')],['xente',T('A xente','La gente')],['hist',T('Historia','Historia')]],R=v.xogo?LL(XG[v.xogo].rolda):T('Rolda','Ronda');let h;
  if(t==='notas'){const q=U.libq||0,rs=[...new Set(l.a.map(z=>z.r))].sort((a,b)=>b-a);
    h=`<form class="libf" data-f="libn"><div class="op c2">${[T('Vino eu','Lo he visto yo'),T('Contáronmo','Me lo han dicho')].map((n,i)=>`<button type="button" data-a="libq" data-v="${i}" class="${q===i?'on':''}" aria-pressed="${q===i}">${n}</button>`).join('')}</div>
     <div class="libc">${v.xog.map(x=>`<button type="button" data-a="libp" data-v="${esc(nomeN(v,x))}">${v.xogo?mx(v,x,26):med(x.id,26)}${esc(nomeN(v,x))}</button>`).join('')}</div><div class="libc f">${FRASES[v.xogo||'mor']().map(f=>`<button type="button" data-a="libp" data-v="${esc(f)}">${esc(f)}</button>`).join('')}</div>
     <div class="fila"><input id="libtx" maxlength="120" autocomplete="off" placeholder="${T('Toca nomes e palabras, ou escribe','Toca nombres y palabras, o escribe')}" aria-label="${T('Nota nova','Nota nueva')}" value="${esc(U.libx||'')}"><button class="b p">${T('Apuntar','Apuntar')}</button></div></form>
     <div class="libl">${rs.map(r=>`<h3>${R} ${r||1}</h3>${l.a.map((z,i)=>z.r===r?`<div class="lnota ${z.q?'dito':''}"><i>${z.q?T('dixéronmo','me lo dijeron'):T('vino','lo vi')}</i><span>${esc(z.t)}</span><button data-a="libd" data-v="${i}" aria-label="${T('Borrar','Borrar')}">×</button></div>`:'').join('')}`).join('')||`<p class="sutil">${T('A app non apunta nada por ti: aquí hai quen mente. Separa o que viches do que che contaron.','La app no apunta nada por ti: aquí hay quien miente. Separa lo que has visto de lo que te han contado.')}</p>`}</div>`}
  else if(t==='xente')h=`<p class="sutil">${T('Toca a etiqueta para cambiala. Só o ves ti.','Toca la etiqueta para cambiarla. Solo lo ves tú.')}</p><div class="libx">${v.xog.filter(x=>x.id!==v.eu.id).map(x=>`<div class="${v.xogo&&forade(v,x)?'no':''}">${v.xogo?mx(v,x,38):med(x.id,38)}<span><b>${esc(nomeN(v,x))}</b><input data-c="libn" data-i="${x.id}" maxlength="60" autocomplete="off" placeholder="${T('apunta algo','apunta algo')}" aria-label="${T('Nota sobre','Nota sobre')} ${esc(nomeN(v,x))}" value="${esc(l.n[x.id]||'')}"></span><button data-a="libm" data-v="${x.id}" class="mk${l.m[x.id]||0}">${MARC()[l.m[x.id]||0]||'—'}</button></div>`).join('')}</div>`;
  else{const w=quenFala(v),M=MSD(v),c=v.xogo?null:caso();h=`${rumorX(v)}<div class="libg"><div class="gsc">${GRAV.pinta(w.q,w.o)}</div><p><b>${esc(w.n)}</b>«${esc(v.xogo?LL(variante(v)?M.b:M.a):L(c.c))}»</p></div>${histDe(v).c.map(c=>`<p>${L(c)}</p>`).join('')}${c?`<p>${L(c.i)}</p>`:''}${regPropia(v)}`}
  abre(`<h2>${T('A miña libreta','Mi libreta')}</h2><div class="op c3">${Tt.map(([k,n])=>`<button data-a="libt" data-v="${k}" class="${k===t?'on':''}" aria-pressed="${k===t}">${n}</button>`).join('')}</div>${h}${pechaB()}`)}
Object.assign(A,{libreta(){U.libt='notas';U.libx='';libreta()},libt(k){U.libt=k;libreta()},libm(id,b){let k;gardaLib(l=>{k=l.m[id]=((l.m[id]||0)+1)%4});b.className='mk'+k;b.textContent=MARC()[k]||'—'},
 libq(k){U.libx=$('#libtx')?.value||'';U.libq=+k;libreta()},libp(t){const i=$('#libtx');i.value=(i.value.trim()+' '+t).trim()+' ';U.libx=i.value},libd(i){gardaLib(l=>l.a.splice(+i,1));libreta()}});
document.addEventListener('submit',e=>{if(e.target.dataset?.f!=='libn')return;e.preventDefault();const t=$('#libtx').value.trim();if(!t)return;gardaLib(l=>l.a.push({r:V().rolda||1,t,q:U.libq||0}));U.libx='';libreta()});
document.addEventListener('input',e=>{const d=e.target.dataset;if(d.c==='libn')gardaLib(l=>{l.n[d.i]=e.target.value});if(e.target.id==='libtx')U.libx=e.target.value});
