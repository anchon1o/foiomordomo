/* A tableta de proba: nun só aparato vense á vez a pantalla común e un ou dous móbiles, todo dunha mesma partida con xente simulada.
   A partida vive na memoria da páxina que os xunta (window.LABST); cada marco ten a súa «sala» sobre ese mesmo estado. */
const labEspera=()=>`<div class="pag" style="place-content:center;text-align:center;${LAB==='t'?'font-size:3.4vh':''}"><p class="grande" style="${LAB==='t'?'font-size:6vh':''}">${LAB==='t'?T('A pantalla común','La pantalla común'):T('Segundo móbil','Segundo móvil')}</p><p class="sutil" style="font-size:inherit">${LAB==='t'?T('Aquí verase o que sae na tele cando empece a partida.','Aquí se verá lo que sale en la tele cuando empiece la partida.'):T('Para usalo, ao crear a partida leva ti dúas persoas ou máis.','Para usarlo, al crear la partida lleva tú a dos personas o más.')}</p></div>`;
function pLab(){const b=(a,t,on)=>`<button class="b p ${on?'':'g'}" data-a="${a}" aria-pressed="${on}">${t}</button>`;
  return`<div class="lab mesa"><div class="tcab"><h2>${T('Tableta de proba','Tablet de prueba')}</h2><span class="orgb">${b('labt',T('Pantalla común','Pantalla común'),true)}${b('labn',T('Dous móbiles','Dos móviles'),false)}<button class="b g p" data-a="labfora">${T('Saír','Salir')}</button></span></div>
  <div class="labs"><div class="mv lt"><iframe src="?lab=t" title="${T('Pantalla común','Pantalla común')}"></iframe></div><div class="lms"><div class="mv"><iframe src="?lab=m" title="${T('Móbil','Móvil')} 1"></iframe></div><div class="mv ln" hidden><iframe src="?lab=n" title="${T('Móbil','Móvil')} 2"></iframe></div></div></div></div>`}
const labAxusta=()=>document.querySelectorAll('.lab .mv').forEach(e=>{const w=e.clientWidth,h=e.clientHeight;if(!w||!h)return;const t=e.classList.contains('lt'),k=t?Math.min(1,w/1180):Math.min(w/380,h/660),f=e.firstElementChild;f.style.width=w/k+'px';f.style.height=h/k+'px';f.style.transform=`scale(${k})`});
function labArranca(){
  if(LAB==='1'){U.pax='lab';window.LABST=null;window.LABV=0;addEventListener('resize',labAxusta);return pinta()}
  document.documentElement.dataset.lab=LAB;
  let P;try{P=parent;if(P===window||!('LABV'in P))P=null}catch(e){P=null}
  if(!P){history.replaceState(null,'',location.pathname);return pinta()} // aberto solto, sen a páxina que o xunta
  // cada cambio feito dende un marco avisa aos demais
  for(const k of['tick','accion']){const f=MOTOR[k];MOTOR[k]=(...a)=>{const r=f(...a);if(k==='tick'?r:!r)P.LABV++;return r}}
  let vi=-1;
  if(LAB==='m'){pinta();setInterval(()=>{const st=U.S?.proba?U.S.st:null;if(P.LABST!==st){P.LABST=st;P.LABV++}if(U.S?.refresca&&vi!==P.LABV){vi=P.LABV;U.S.refresca()}},250);return}
  U.pax='xogo';U.tele=LAB==='t';let meu=null;pinta();
  setInterval(()=>{const l=gl('lang')||0;if(l!==U.lang)A.lingua(l);
    let st=P.LABST;if(st&&LAB==='n'&&(st.meus||[]).length<2)st=null;
    if(st!==meu){meu=st;U.S?.cerrar();U.S=null;U.V=null;capa.innerHTML='';
      if(st){U.xs={};U.voto={};U.tab='agora';U.virado=false;U.S=salaProba(null,'',0,recibe,st);if(LAB==='t')U.S.ollo(true);else U.S.asento(st.meus[1])}else pinta(1)}
    else if(U.S&&vi!==P.LABV){vi=P.LABV;if(LAB==='t'&&!U.tele){U.tele=true;U.S.ollo(true)}else U.S.refresca()}},250)}
{const p0=pinta;pinta=function(f){if(U.pax==='lab'){if(!$('.lab')){app.innerHTML=pLab();capa.innerHTML='';labAxusta()}return}p0(f)}
 const x0=pXogo;pXogo=function(){return(LAB==='t'||LAB==='n')&&!V()?labEspera():x0()}}
Object.assign(A,{lab(){location.href=location.pathname+'?lab=1'},labfora(){location.href=location.pathname},
 labt(_,b){const e=$('.lt'),on=e.hidden;e.hidden=!on;b.classList.toggle('g',!on);b.setAttribute('aria-pressed',on);labAxusta()},
 labn(_,b){const e=$('.ln'),on=e.hidden;e.hidden=!on;b.classList.toggle('g',!on);b.setAttribute('aria-pressed',on);$('.lab').classList.toggle('dous2',on);labAxusta()},
 // partida rápida: só fai falta saber cantos sodes; o resto vai co máis doado e a historia sae ao chou
 rapida(){const k=U.xg,n=U.cfg.xente||8;
  if(k==='mor'){Object.assign(U.cfg,{modo:'salon',inm:'carteis',nivel:'simple',quen:'infiltrado',delito:'calquera',ritmo:1,roldas:4,h:null});gardaCfg()}
  else{const t=Object.keys(XG[k].temas);U.cx={xogo:k,tema:t[Math.floor(Math.random()*t.length)],roldas:k==='sup'?8:5,ritmo:1,baixas:false,bots:7}}
  const a=k==='mor'?'fai':'xcrea',so=ARTEF||LAB;
  abre(`<h2>${T('Partida rápida','Partida rápida')}</h2><p><b>${LL(XG[k]?XG[k].n:FICHA[k][0])}</b> · ${n} ${T('persoas','personas')} · ${T('no salón, coa versión sinxela','en el salón, con la versión sencilla')}.</p><p class="sutil">${T('A historia sae ao chou. Explícase todo ao empezar.','La historia sale al azar. Se explica todo al empezar.')}</p>${so?'':`<label>${T('O teu nome','Tu nombre')}<input id="nome" maxlength="14" autocomplete="off" data-c="onome" value="${esc(gl('nome')||'')}"></label>`}<div class="fila">${so?'':`<button class="b" data-a="${a}">${T('Crear partida','Crear partida')}</button>`}<button class="b ${so?'':'g'}" data-a="${a}" data-p="1">${T('Probar a soas','Probar a solas')}</button></div>${pechaB()}`)}});
