/* Motor do xogo: regras puras, sen pantalla nin rede. Corre igual no navegador (proba) e no servidor (Edge Function).
   O servidor garda o estado enteiro; cada móbil só recibe o que devolve vista(). */
const MOTOR=(()=>{
const N_XENTE=20,N_ARMAS=8,N_CASOS=3,N_HIST=8,N_SEGR=24;
const SEGR_CRIME=[6,11,12,16]; // segredos que falan dunha vítima: non valen nos roubos
const REGRA=['clausulas','funcion','senluz','aforo','poxa','directo','clausulas','senluz']; // regra propia de cada historia
const RG=st=>st.nivel==='simple'?'':REGRA[st.h]; // na partida sinxela non hai regra propia, nin xiros, nin segredos, nin xogadas
// Trazos de cada cousa. Armas: dano, material, ruído, peso · Salas: chan, luz, temperatura · Botín: tamaño, material, brillo, fráxil (ver probas.js)
const COD={
 a:['0000 1011 2200 3400 1001 4010 1111 1010 0010 0001 3100 1300 4011 2011','1011 0300 0000 2201 1111 3400 1010 2000 0011 4010 2200 3111 0100 1311','1011 1001 0000 1110 3400 2200 3110 1010 4010 0001 1311 2011 3000 0110','0001 4010 1401 3401 2000 1010 3410 0011 0000 2200 3011 0110 1300 1011','1310 0001 3400 1311 1111 2000 1100 1011 0000 2200 4010 1301 3300 1001','1001 2200 1011 3410 1300 3400 1310 0011 0000 1111 4011 1000 1110 2010','0001 1111 2201 3400 4010 1001 2200 1311 0011 0000 3110 1300 2011 3100','0000 1001 2201 3400 4300 3300 2200 1010 0001 3411 2011 1301 0100 1310'].map(s=>s.split(' ')),
 s:['011 211 101 210 200 100 111 110 201 010','111 211 011 201 001 200 110 000 210 101','211 011 101 210 200 100 110 111 001 000','201 011 000 211 100 010 110 101 111 200','201 211 011 210 010 000 110 101 001 100','001 101 111 211 000 200 110 010 201 100','001 211 111 210 010 201 110 101 011 100','111 201 101 211 110 100 210 200 011 010'].map(s=>s.split(' ')),
 b:['0310 0301 1100 0011 1310 0010 2100 2401 2201 2010 0000 1311 1101 0401','1100 1010 1301 2100 1401 1201 0100 2210 1200 0311 2411 0101 0010 2300','1010 2200 0310 0100 1411 1100 0101 2400 0010 2010 2311 2401 1310 0200','1300 0011 1301 1100 1000 1101 0311 1001 2200 0301 1200 0010 2011 2100','1111 0010 2101 1010 2311 1101 1311 1401 2200 0101 2400 0310 1211 2401','2100 0100 1401 2010 1100 1210 1101 0101 1010 0010 2411 2210 0411 1200','0310 0100 1011 2200 1101 1010 1401 1311 1001 0000 2311 0010 2100 2201','1010 0010 2400 2200 1311 1101 1110 0301 1201 0011 2010 1400 0310 0200'].map(s=>s.split(' '))};
const CLAVE={q:'zrom',s:'cft',a:'dmrp',b:'tmbf'},NV={q:[3,3,3,2],s:[3,2,2],a:[5,5,2,2],b:[3,5,2,2]}; // trazos e cantos valores ten cada un
const le=(c,t)=>Object.fromEntries([...CLAVE[c]].map((k,i)=>[k,+t[i]]));
const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)];
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const AZ='ABCDEFGHJKMNPQRTUVWXY';
const cod=n=>Array.from({length:n},()=>AZ[rnd(AZ.length)]).join('');
const tok=()=>Array.from({length:22},()=>'abcdefghijkmnpqrstuvwxyz23456789'[rnd(32)]).join('');
const S=1000,lim=(v,a,b)=>Math.max(a,Math.min(b,v|0||a)),txt=(s,n)=>String(s??'').replace(/[<>]/g,'').trim().slice(0,n);

// xogo fixo de 30 tarxetas para agochar pola casa: imprímense unha vez e valen para todas as historias
const KIT=Array.from({length:30},(_,i)=>'Q'+'BDFGHJKLMNPRSTVWXZ'[i%18]+'AEIOU'[(i*3)%5]+'CGLMRTX'[(i*5)%7]);
function novo(o,now){
  const casa=o.modo!=='salon',usados=new Set();
  const salas=(Array.isArray(o.salas)?o.salas:[]).slice(0,10).map(s=>{let c=txt(s.cod,4).toUpperCase();while(c.length!==4||usados.has(c)||KIT.includes(c))c=cod(4);usados.add(c);
    return{tipo:lim(s.tipo,0,9),nome:txt(s.nome,24),cod:c}});
  return{cod:cod(4),modo:casa?'casa':'salon',quen:['infiltrado','clasico','sorpresa'].includes(o.quen)?o.quen:'infiltrado',
    contes:o.test===true||o.test==='true',
    h:lim(o.h,0,N_HIST-1),delito:o.delito==='roubo'?'roubo':'crime',caso:lim(o.caso,0,(o.delito==='roubo'?2:N_CASOS)-1),salas,ver:4,nivel:o.nivel==='completo'?'completo':'simple',obx:(Array.isArray(o.obx)?o.obx:[]).map(x=>({n:txt(x?.n,24),t:/^[0-4][0-4][01][01]$/.test(x?.t)?x.t:'1310'})).filter(x=>x.n).slice(0,N_ARMAS),
    ...(casa&&o.inm==='agochadas'&&salas.length>=5?{tarx:mix([...Array(Math.min(30,salas.length*3)).keys()]).map((n,i)=>({n,s:i%salas.length}))}:{}),
    roldas:lim(o.roldas||4,3,6),ritmo:[0.25,0.7,1,1.4].includes(o.ritmo)?o.ritmo:1,xiros:o.xiros!==false,xog:[],fase:'lobby',rolda:0,fin:0,pausa:0,creada:now};
}
const X=(st,id)=>st.xog.find(x=>x.id===id),eu=(st,t)=>t?st.xog.find(x=>x.tok===t):null;
const mal=x=>x.rol==='asasino'||x.rol==='complice';
function unir(st,nome,bot){
  nome=txt(nome,14);if(!nome)return{erro:'nome'};
  if(st.fase!=='lobby')return{erro:'empezada'};if(st.xog.length>=20)return{erro:'chea'};
  if(st.xog.some(x=>x.nome.toLowerCase()===nome.toLowerCase()))return{erro:'repetido'};
  let id;do id=cod(3);while(X(st,id));
  const x={id,tok:tok(),nome,bot:!!bot,pistas:[],vis:0};st.xog.push(x);return{x};
}
const NOMES=['Uxía','Brais','Noa','Antón','Sabela','Iago','Antía','Xoel','Carme','Martiño','Lúa','Roi','Icía','Breixo','Alba','Nuno','Marta','Teo','Sira','Leo'];

// equilibrio: canto axudan as probas segundo canta xente xoga (1 = o de sempre); sae de simulacións, ver equilibrio.cjs
// columnas: 4, 6, 8, 10, 14 e 20 persoas
const EQ={
 mor:{cs:[-0.56,-0.2,-0.13,0.82,1.23,1.48],cc:[-0.69,-0.4,-0.26,0.57,0.82,1.07],rs:[0.42,0.55,0.53,0.55,0.6,1.03],rc:[-0.78,0.55,0.55,0.55,0.57,0.94]},
 inf:{sangue:[0.72,1.32,1.9,2.12,3.1,4.32],gromo:[0.76,1.35,1.9,2.19,3.02,4.15],peste:[0.79,1.37,1.88,2.25,2.95,4.26],intruso:[0.8,1.35,1.92,2.25,3.02,4.26],lua:[0.3,1.06,1.54,1.89,3.02,3.78],tumba:[1.44,1.6,2.18,2.48,3.24,4.53],abismo:[0.72,1.34,1.82,2.17,3.13,4.26],cera:[0.3,1.35,1.82,2.19,3.06,4.26]},
 sab:{nave:[0.86,0.81,0.71,0.74,0.71,0.72],galeon:[0.85,0.81,0.71,0.75,0.71,0.72],caldeiras:[0.85,0.82,0.71,0.74,0.71,0.72],xerador:[0.86,0.81,0.71,0.74,0.71,0.72],dirixible:[0.99,0.93,0.84,0.87,0.85,0.85],presa:[0.69,0.67,0.6,0.65,0.64,0.67],circo:[0.86,0.82,0.71,0.74,0.71,0.72],asedio:[0.9,0.84,0.76,0.78,0.75,0.75]},
 sup:{illa:[0.64,0.58,0.21,0.35,0.28,0.08],inverno:[0.73,0.7,0.32,0.42,0.34,0.21],riada:[0.85,0.71,0.32,0.4,0.27,0.18],deserto:[0.76,0.66,0.32,0.35,0.35,0.16],balsa:[0.35,0.37,0.03,0.15,0.11,0.01],selva:[0.73,0.39,0.18,0.2,0.16,0.15],planeta:[0.7,0.58,0.28,0.34,0.32,0.21],apagon:[0.54,0.49,0.15,0.15,0.09,0.01]}},NQ=[4,6,8,10,14,20];
const eqm=(st)=>{const l=EQ.mor?.[(st.delito==='roubo'?'r':'c')+(st.modo==='salon'?'s':'c')],n=st.xog.length;if(!l||st.tipo!=='inf')return 1;for(let i=1;i<6;i++)if(n<=NQ[i]){const a=NQ[i-1],b=NQ[i];return l[i-1]+(l[i]-l[i-1])*Math.max(0,n-a)/(b-a)}return l[5]};
function iniciar(st,now,intro){
  const n=st.xog.length,simple=st.nivel==='simple';if(n<4)return'poucos';
  if(st.modo==='salon'||st.salas.length<5)delete st.tarx;
  if(st.modo==='salon'||st.salas.length<5)st.salas=Array.from({length:Math.min(10,n<7?8:9)},(_,i)=>({tipo:i,nome:'',cod:cod(4)}));
  // cada sala leva un nome da historia distinto (al), aínda que haxa dous dormitorios
  {const us=new Set(st.salas.map(s=>s.tipo)),vis=new Set(),lib=[...Array(10).keys()].filter(t=>!us.has(t));for(const s of st.salas){let t=s.tipo;if(vis.has(t))t=lib.shift();vis.add(t);s.al=t;s.t=le('s',COD.s[st.h][t])}}
  // obxectos: primeiro os da casa e despois os da historia, sen dous co mesmo perfil
  const rou=st.delito==='roubo',ca=rou?'b':'a',vis=new Set(),deCasa=t=>rou?`${t[3]==='1'?2:1}${[0,3,2,4,3][+t[1]]}0${t[1]==='1'?1:0}`:t;
  st.armas=[...st.obx.map(o=>({o:o.n,k:deCasa(o.t)})),...mix([...COD[ca][st.h].keys()]).map(i=>({i,k:COD[ca][st.h][i]}))].filter(a=>!vis.has(a.k)&&vis.add(a.k)).slice(0,8).map(({k,...a})=>({...a,t:le(ca,k)}));
  const xente=mix([...Array(N_XENTE).keys()]),rb=st.delito==='roubo',segr=mix([...Array(N_SEGR).keys()].filter(i=>!rb||!SEGR_CRIME.includes(i)));
  if(rb&&st.quen==='sorpresa')st.quen='infiltrado'; // nos roubos vense os equipos: non se pode agochar
  st.tipo=st.quen==='sorpresa'?(Math.random()<.6?'inf':'cla'):st.quen==='clasico'?'cla':'inf';
  const ords=mix(st.xog.map(x=>x.id)),q=ords[0],nc=st.tipo==='inf'?(rb?(n>=17?3:n>=12?2:n>=6?1:0):(n>=18?3:n>=13?2:n>=9?1:0)):0;
  st.equipos=rb&&st.tipo==='cla'?(n<=7?2:n<=11?3:n<=15?4:5):0;if(st.equipos)mix(st.xog).forEach((x,i)=>x.eq=i%st.equipos);
  const obxs=['so','salas','con','amosa','cala','sinal','limpo','destapa','mente','xoga'];if(st.modo==='casa'||st.roldas>4)obxs.push('volve');
  // perfís sen repetir. Con pouca xente úsanse menos valores, para que ninguén quede retratado cunha soa proba
  const v3=()=>mix([0,1,2]).slice(0,n>13?3:2),vz=v3(),vr=v3(),vo=mix([0,1,2]).slice(0,n>16?3:2),perfs=mix(vz.flatMap(z=>vr.flatMap(r=>vo.flatMap(o=>[0,1].map(m=>({z,r,o,m}))))));
  const baralla=['seguir','pinchar','carteirista','anonimo','pechar','detector','coartada'];if(st.tipo==='cla'&&st.quen!=='sorpresa')baralla.push('sementar','sementar');
  let bol=[],man=[];
  st.xog.forEach((x,i)=>{
    x.p=xente[i];x.t=perfs[i];x.man=[];while(!simple&&x.man.length<2){if(!man.length)man=mix(baralla);const m=man.pop();if(!x.man.includes(m))x.man.push(m)}x.notas=[];x.usadas=0;x.seg=segr[i%segr.length];x.rol=st.tipo==='cla'?'inocente':x.id===q?'asasino':ords.slice(1,1+nc).includes(x.id)?'complice':'inocente';
    if(!bol.length)bol=mix(obxs);x.obx=simple?null:bol.pop();
    if(x.obx==='sinal'&&mal(x))x.obx='limpo';
    if(x.obx==='con')x.obxx=pick(st.xog.filter(y=>y!==x)).id;
    x.tramp=x.rol==='asasino'?(n>=8?3:2):x.rol==='complice'?1:0;x.moedas=3;x.vant=x.rol==='asasino'?(x.bot||simple?{s:rnd(st.salas.length)}:null):undefined;x.listo=!!x.bot;x.pistas=[];x.vis=0;x.lidas=[];x.tx=0;x.ult=null;x.queima=st.tarx&&mal(x)?(x.rol==='asasino'?Math.ceil(n/4):1):0;
  });
  // con pouca xente é doado descartar: quen foi ten entón algunha proba falsa máis, e as probas falan menos da xente
  {const m=st.xog.find(x=>x.rol==='asasino'),e=(.2-eqm(st))*2;if(m&&e>0)m.tramp+=Math.floor(e+Math.random())}
  st.sol={q,s:rnd(st.salas.length),a:rnd(st.armas.length)};
  // a testemuña: unha persoa inocente sabe quen foi; se quen foi a sinala ao final, gaña aínda que o pillasen
  delete st.tes;delete st.caza;if(st.contes&&st.tipo==='inf'&&n>=7)st.tes=pick(st.xog.filter(x=>!mal(x))).id;
  st.visitas=[];st.trampas=[];st.amosadas=[];st.teorias=[];st.novas=[];st.destapados=[];st.pechadas=[];st.ditos=[];st.queimadas=[];
  st.clau=[pick(posibles(st,'a',1))]; // o primeiro informe: público e certo
  // xiros: 1 ou 2 por partida, en roldas distintas, a partir da segunda
  st.xiro={};
  if(st.xiros&&!simple){const l=mix(['apagon','pechada','chamada','rexistro',...(n>=8&&!rb?['pantasma']:[])]).filter(k=>!(st.h===2&&(k==='apagon'||k==='rexistro'))&&!(st.h===1&&k==='pechada')),rs=mix(Array.from({length:st.roldas-1},(_,i)=>i+2));
    for(let i=0;i<(n<8?1:2);i++)st.xiro[rs[i]]=l[i]}
  st.fase='intro';st.t0=now;st.fin=now+(intro||30*S);return null; // primeiro cóntase a historia; despois, os papeis
}
const DUR={casa:{busca:420,reunion:300,voto:60},salon:{busca:60,reunion:210,voto:60}};
const dur=(st,f)=>Math.max(f==='voto'?25:15,DUR[st.modo][f]*st.ritmo)*S;
const regDur=st=>Math.max(8,40*Math.min(1,st.ritmo))*S; // canto se tarda en rexistrar unha sala real
const maxVis=st=>st.modo==='casa'?2:1;
const aforo=st=>RG(st)==='aforo'?Math.max(2,Math.ceil(st.xog.length/st.salas.length)+(st.modo==='salon'?1:0)):99;
const topeAmosar=st=>2+Math.floor(st.xog.length/6);

// ---- probas: {c categoría, k trazo, v valor, n 1 se só descarta}
const grupo=(st,c)=>c==='q'?st.xog.map(x=>({e:x.id,t:x.t})):(c==='s'?st.salas:st.armas).map((z,i)=>({e:i,t:z.t}));
const verdade=(st,c)=>grupo(st,c).find(z=>z.e===st.sol[c]).t;
const encaixa=(t,p)=>(t[p.k]===p.v)!==!!p.n;
const descarta=(st,p)=>p.e.flatMap(e=>grupo(st,e.c).filter(z=>!encaixa(z.t,e)).map(z=>e.c+z.e));
const tabla=(st,c)=>c==='a'&&st.delito==='roubo'?'b':c;
// g 1: probas que só descartan un valor · g 2: probas que afirman un trazo. Só as que serven para algo
function posibles(st,c,g){const t=verdade(st,c),T=tabla(st,c),l=[];[...CLAVE[T]].forEach((k,i)=>{if(g>1)l.push({c,k,v:t[k],n:0});else if(NV[T][i]>2)for(let v=0;v<NV[T][i];v++)if(v!==t[k])l.push({c,k,v,n:1})});
  const u=l.filter(p=>grupo(st,c).some(z=>!encaixa(z.t,p)));return u.length?u:l}
const igual=(a,b)=>a.c===b.c&&a.k===b.k&&a.v===b.v&&!!a.n===!!b.n;
const valida=(st,d)=>{if(!d||!['q','s','a'].includes(d.c))return null;const T=tabla(st,d.c),i=CLAVE[T].indexOf(String(d.k));if(i<0||String(d.k).length!==1||!(+d.v>=0&&+d.v<NV[T][i]))return null;return{c:d.c,k:d.k,v:+d.v,n:0}};
function inventada(st){const c=pick(['q','q','s','a']),T=tabla(st,c),i=rnd(CLAVE[T].length),k=CLAVE[T][i],t=verdade(st,c),vs=[...new Set(grupo(st,c).map(z=>z.t[k]))].filter(v=>v!==t[k]);return vs.length?{c,k,v:pick(vs),n:0}:inventada(st)}
function darPista(st,x,o,now){
  const ten=x.pistas.flatMap(p=>p.e),novo=l=>l.filter(e=>!ten.some(z=>igual(z,e)));
  const menosq=Math.random()<.2-eqm(st),saca=g=>{for(const c of menosq?[...mix(['s','a']),'q']:mix(['q','s','a'])){const l=novo(posibles(st,c,g));if(l.length)return pick(l)}return pick(posibles(st,pick(['q','s','a']),g))};
  const e=o.falsa?[o.falsa.e||inventada(st)]:[saca(Math.min(2,o.k))];if(o.k>2){ten.push(e[0]);e.push(saca(2))}
  const p={id:st.cod+(st.nid=(st.nid||0)+1),r:st.rolda,s:o.s??null,f:!!o.f,t:rnd(2),e,via:o.via||'busca'};
  if(o.falsa){p.falsa=true;p.por=o.falsa.por}
  if(o.f&&st.nivel!=='simple'&&Math.random()<.4){const c=st.xog.filter(y=>y!==x&&!st.destapados.some(d=>d.x===y.id)&&!x.pistas.some(z=>z.seg===y.id));if(c.length)p.seg=pick(c).id}
  x.pistas.push(p);return p;
}
// o que se conta por aí dos movementos: unha coartada falsa cambia a historia
const conta=(st,v)=>{const x=X(st,v.x);if(x.coart?.r===v.r)return{r:v.r,x:v.x,s:x.coart.s,con:[]};return{r:v.r,x:v.x,s:v.s,con:v.con.filter(i=>X(st,i).coart?.r!==v.r)}};
function rematarVisita(st,v,now){
  const x=X(st,v.x);v.ok=true;
  v.con=[...new Set(st.visitas.filter(w=>w!==v&&w.r===v.r&&w.s===v.s&&w.x!==v.x&&w.t0<v.t1&&w.t1>v.t0).map(w=>w.x))];
  const f=!v.con.length||x.pantasma,i=mal(x)?-1:st.trampas.findIndex(t=>t.s===v.s&&t.r===st.rolda);
  let falsa=null;if(i>=0)falsa=st.trampas.splice(i,1)[0];
  v.p=darPista(st,x,{k:Math.random()<(st.tarx?0:f?(st.modo==='salon'?.8:.6):0)+(eqm(st)-1)?2:1,s:v.s,f,falsa},now).id;
}
function fase(st,f,now){
  st.fase=f;st.t0=now;
  if(f==='papeis')st.fin=now+120*S*Math.max(.25,Math.min(1,st.ritmo));
  if(f==='busca'){st.rolda++;st.trampas=[];
    const vt=st.rolda===1?st.xog.find(x=>x.vant!=null):null; // a vantaxe: unha proba falsa posta antes de que ninguén se mova
    if(vt){st.trampas.push({...vt.vant,por:vt.id,r:1});(st.hist=st.hist||[]).push({r:1,...vt.vant,por:vt.id,vant:1})}st.novas=[];st.poxa={};
    st.xog.forEach(x=>{x.vis=0;x.prox=now+(2+Math.random()*(st.modo==='casa'?25:6))*S*Math.max(.3,st.ritmo);x.elixe=null;x.amo=0;x.dixo=0;x.voto=null;x.listo=false});
    const xr=st.xiro[st.rolda],nS=st.salas.length;st.pechadas=[];
    if(RG(st)==='funcion')st.pechadas=mix([...Array(nS).keys()].filter(i=>i!==vt?.vant?.s)).slice(0,nS>=8?2:1);
    if(xr==='pechada')st.pechadas.push(rnd(nS));
    if(st.chave!=null){st.pechadas.push(st.chave);st.chave=null}st.pechadas=[...new Set(st.pechadas)].slice(0,Math.max(1,nS-3));
    if(xr==='pantasma'){const c=st.xog.filter(x=>!mal(x)&&!x.pantasma);if(c.length)pick(c).pantasma=st.rolda}
    if(xr==='chamada'){const x=pick(st.xog);darPista(st,x,{k:2,f:true,via:'chamada'},now)}
    st.fin=now+dur(st,'busca');
  }
  if(f==='reunion'){
    if(st.modo==='salon'){ // todos á vez
      for(const x of st.xog){if(x.elixe==null)x.elixe=pick(st.salas.map((_,i)=>i).filter(i=>!st.pechadas.includes(i)));st.visitas.push({r:st.rolda,x:x.id,s:x.elixe,t0:now-1,t1:now})}
      for(const x of st.xog)if(x.pon){const tr={s:x.elixe,por:x.id,r:st.rolda,e:x.pon===true?null:x.pon};st.trampas.push(tr);x.pon=false;x.tramp--;(st.hist=st.hist||[]).push(tr)}
      for(const v of mix(st.visitas.filter(v=>v.r===st.rolda)))rematarVisita(st,v,now);
    }else for(const v of st.visitas)if(!v.ok){if(v.t1<=now+15*S)rematarVisita(st,v,now);else v.nula=true}
    st.visitas=st.visitas.filter(v=>v.ok);
    // o que se ve na pantalla común
    const r=st.visitas.filter(v=>v.r===st.rolda).map(v=>conta(st,v)),xr=st.xiro[st.rolda],escuro=xr==='apagon'||(RG(st)==='senluz'&&st.rolda%2===0),ver=[];
    if(!escuro)mix(r).slice(0,Math.max(2,Math.ceil(r.length*.4))).forEach(v=>ver.push({x:v.x,s:v.s,con:v.con}));
    let cam=null;if(xr==='rexistro'){const c=pick(st.xog);cam={x:c.id,l:r.filter(v=>v.x===c.id).map(v=>({s:v.s,con:v.con}))}}
    let cla=null;if(RG(st)==='clausulas'){const c=mix([...posibles(st,'s',1),...posibles(st,'a',1)]).find(e=>!st.clau.some(z=>igual(z,e)));if(c){cla=c;st.clau.push(c)}}
    let ant=null;if(RG(st)==='directo'){const c=mix(st.xog.flatMap(x=>x.pistas.filter(p=>p.r===st.rolda&&!st.amosadas.some(a=>a.p===p.id)).map(p=>({x:x.id,p}))))[0];if(c)ant={x:c.x,p:pub(c.p)}}
    st.novas=[{r:st.rolda,escuro,ver,cam,cla,ant}];
    st.xog.forEach(x=>x.prox=now+(4+Math.random()*30)*S*Math.max(.3,st.ritmo));
    st.fin=now+dur(st,'reunion');
  }
  if(f==='voto'){
    if(RG(st)==='poxa'){const b=mix(Object.entries(st.poxa||{}).filter(e=>e[1]>0)).sort((a,b)=>b[1]-a[1])[0];
      if(b){const x=X(st,b[0]);x.moedas-=b[1];darPista(st,x,{k:3,f:true,via:'poxa'},now);st.novas[0].poxa={x:x.id,n:b[1]}}else st.novas[0].poxa=null}
    st.xog.forEach(x=>{x.voto=x.resolto?{...st.sol}:null;x.prox=now+(1+Math.random()*8)*S*Math.max(.3,st.ritmo)});st.fin=now+dur(st,'voto');
  }
  if(f==='teoria'){
    const vs=st.xog.filter(x=>x.voto),ac=v=>(v.q===st.sol.q)+(v.s===st.sol.s)+(v.a===st.sol.a);
    const conta=k=>{const m={};vs.forEach(x=>m[x.voto[k]]=(m[x.voto[k]]||0)+1);return Object.entries(m).sort((a,b)=>b[1]-a[1])};
    const t={r:st.rolda};st.fecho=false;
    if(!vs.length)t.nada=true;
    else if(st.tipo==='inf'){ // unha soa teoría do grupo: o máis votado de cada cousa
      const g={};for(const k of['q','s','a']){const c=conta(k),mx=c.filter(e=>e[1]===c[0][1]),e=pick(mx);g[k]=k==='q'?e[0]:+e[0];t['n'+k]=e[1]}
      Object.assign(t,g,{ac:ac(g),de:vs.length});if(t.ac===3)st.fecho=true;
      // a partida equilíbrase soa: se o grupo vai moi ben, quen foi gaña unha proba falsa; se vai perdido, chega un informe certo
      if(t.ac>=2&&st.rolda<st.roldas){const m=st.xog.find(x=>x.rol==='asasino');if(m&&m.tramp<4)m.tramp++}
      if(t.ac===0&&st.rolda>=2){const e=mix([...posibles(st,'s',1),...posibles(st,'a',1),...posibles(st,'q',1)]).find(e=>!st.clau.some(z=>igual(z,e)));if(e){st.clau.push(e);t.inf=e}}
      if(st.rolda>=st.roldas&&t.ac<=1&&!st.prorroga&&st.roldas<6){st.prorroga=true;st.roldas++;t.pro=true}
    }else if(st.equipos){ // unha teoría por equipo; só se fai pública a dun ao azar
      const eqs=votoEquipos(st);eqs.forEach((g,e)=>{if(!g)return;const n=ac(g);st.xog.filter(x=>x.eq===e).forEach(x=>{x.ac=(x.ac||[]).concat({r:st.rolda,...g,ac:n});if(n===3&&!x.resolto)x.resolto=st.rolda})});
      st.fecho=st.rolda>=st.roldas-1&&st.xog.some(x=>x.resolto);
      const cs=eqs.map((g,e)=>({g,e})).filter(z=>z.g),z=pick(cs);Object.assign(t,z.g,{eq:z.e,ac:ac(z.g),conta:[0,1,2,3].map(n=>cs.filter(y=>ac(y.g)===n).length)});
    }else{ // cada quen a súa; só se fai pública unha ao azar
      vs.forEach(x=>{x.ac=(x.ac||[]).concat({r:st.rolda,...x.voto,ac:ac(x.voto)});if(ac(x.voto)===3&&!x.resolto)x.resolto=st.rolda});
      st.fecho=st.rolda>=st.roldas-1&&st.xog.some(x=>x.resolto); // quen o sabe garda silencio ata a penúltima rolda
      const x=pick(vs);Object.assign(t,x.voto,{x:x.id,ac:ac(x.voto),conta:[0,1,2,3].map(n=>vs.filter(y=>ac(y.voto)===n).length)});
    }
    st.teorias.push(t);st.fin=now+30*S;
  }
  if(f==='final'){st.xog.forEach(x=>{x.voto=null;x.prox=now+(1+Math.random()*8)*S*Math.max(.3,st.ritmo);
      if(x.resolto)x.voto={...st.sol}});st.fin=now+Math.max(40,90*st.ritmo)*S}
  if(f==='caza'){const m=st.xog.find(x=>x.rol==='asasino');st.caza=null;st.fin=now+45*S;if(m&&m.bot){st.caza=Math.random()<.12?st.tes:pick(st.xog.filter(x=>!mal(x))).id;st.fin=now+5*S}}
  if(f==='fin'){reconto(st);st.fin=0}
}
// o máis votado dentro de cada equipo (nos empates, ao azar)
function votoEquipos(st){return Array.from({length:st.equipos},(_,e)=>{const vs=st.xog.filter(x=>x.eq===e&&x.voto);if(!vs.length)return null;const g={};
  for(const k of['q','s','a']){const m={};vs.forEach(x=>m[x.voto[k]]=(m[x.voto[k]]||0)+1);const mx=Math.max(...Object.values(m)),w=pick(Object.keys(m).filter(z=>m[z]===mx));g[k]=k==='q'?w:+w}return g})}
const pub=p=>({id:p.id,r:p.r,s:p.s,f:p.f,t:p.t,e:p.e,via:p.via});
function cumpre(st,x){
  const vs=st.visitas.filter(v=>v.x===x.id),d=new Set(vs.map(v=>v.s)),am=st.amosadas.filter(a=>a.x===x.id).length,ac=st.xog.filter(y=>y!==x&&y.voto?.q===x.id).length;
  switch(x.obx){case'so':return vs.filter(v=>!v.con.length).length>=2;case'salas':return d.size>=Math.min(4,st.roldas*maxVis(st));case'con':return vs.some(v=>v.con.includes(x.obxx));
    case'amosa':return am>=2;case'cala':return am===0;case'sinal':return ac>0;case'limpo':return ac===0;case'mente':return st.ditos.filter(d=>d.x===x.id&&d.ment).length>=2;case'xoga':return x.usadas>=2;
    case'destapa':return st.destapados.some(z=>z.por===x.id);
    case'volve':return[...d].some(s=>vs.filter(v=>v.s===s).length>=3)}return false}
function reconto(st){
  const inoc=st.xog.filter(x=>!mal(x));
  if(st.tipo==='inf'){ // píllase o asasino se é quen máis acusacións recibe (empatar non chega)
    const acerta=k=>{const c={};inoc.forEach(x=>{if(x.voto)c[x.voto[k]]=(c[x.voto[k]]||0)+1});const seu=c[st.sol[k]]||0;delete c[st.sol[k]];return seu>Math.max(0,...Object.values(c))};
    st.ben=['q','s','a'].filter(acerta); // nun roubo hai que acertar en grupo dúas das tres cousas
    st.gana=st.pechado||(st.delito==='roubo'?st.ben.length>=2:acerta('q'))?'inocentes':'asasino';
    if(st.gana==='inocentes'&&st.tes!=null&&st.caza===st.tes)st.gana='asasino'}
  if(st.equipos){const eqs=votoEquipos(st);st.xog.forEach(x=>{if(eqs[x.eq])x.voto=eqs[x.eq]})}
  st.xog.forEach(x=>{const v=x.voto;x.fin3=v?(v.q===st.sol.q)+(v.s===st.sol.s)+(v.a===st.sol.a):0;x.cumpriu=!!x.obx&&cumpre(st,x);x.salvo=!st.destapados.some(z=>z.x===x.id)});
  // Quen gaña. Con infiltrado: un bando enteiro. Sen el: quen máis acerta ao final (se empatan, quen o resolveu antes)
  if(st.tipo==='inf')st.xog.forEach(x=>x.gana=mal(x)?st.gana==='asasino':st.gana==='inocentes');
  else{const val=x=>x.fin3*10+(x.resolto?st.roldas+1-x.resolto:0),mx=Math.max(...st.xog.map(val));
    st.xog.forEach(x=>x.gana=x.fin3>0&&val(x)===mx);st.gana=st.xog.some(x=>x.gana)?'alguen':'ninguen'}
}
const SEG={intro:'papeis',papeis:'busca',busca:'reunion',reunion:'voto',voto:'teoria'};
function seguinte(st,now){
  if(st.fase==='teoria')return fase(st,st.pechado?'fin':st.fecho||st.rolda>=st.roldas?'final':'busca',now);
  if(st.fase==='final'){reconto(st);return fase(st,st.tes!=null&&st.gana==='inocentes'?'caza':'fin',now)}
  if(st.fase==='caza')return fase(st,'fin',now);
  if(SEG[st.fase])fase(st,SEG[st.fase],now);
}
function votoOk(st,d){const v={q:String(d.q),s:+d.s,a:+d.a};return X(st,v.q)&&st.salas[v.s]&&st.armas[v.a]?v:null}

function accion(st,t,a,d,now){ // devolve null se foi ben, ou un código de erro
  const x=eu(st,t);if(!x)return'quen';const host=st.xog[0]===x;d=d||{};
  if(st.pausa&&!['pausa','saír','listo'].includes(a))return'pausa';
  switch(a){
  case'iniciar':if(!host||st.fase!=='lobby')return'non';return iniciar(st,now,lim(d.intro,8,150)*S);
  case'bots':{if(!host||st.fase!=='lobby')return'non';let n=lim(d.n,0,19);while(n-->0&&st.xog.length<20){const nm=NOMES.find(m=>!st.xog.some(z=>z.nome===m));if(!nm)break;unir(st,nm,true)}return null}
  case'botar':if(!host||st.fase!=='lobby'||d.x===x.id)return'non';st.xog=st.xog.filter(y=>y.id!==d.x);return null;
  case'historia':if(!host||st.fase!=='lobby')return'non';st.h=lim(d.h,0,N_HIST-1);st.caso=lim(d.caso,0,N_CASOS-1);return null;
  case'outra':{if(!host||st.fase!=='fin')return'non';st.h=lim(d.h,0,N_HIST-1);st.caso=lim(d.caso,0,N_CASOS-1);st.fase='lobby';st.rolda=0;
    if(['crime','roubo'].includes(d.delito)){st.delito=d.delito;st.caso=Math.min(st.caso,d.delito==='roubo'?1:2)}
    if(st.prorroga)st.roldas--;
    for(const k of['tes','caza','prorroga','pechado','fecho','gana','ben','equipos','clau','hist','sol','poxa','ditos','chave'])delete st[k];
    st.xog=st.xog.map(y=>({id:y.id,tok:y.tok,nome:y.nome,bot:y.bot,pistas:[],vis:0}));return null}
  case'seguinte':if(!host||st.fase==='lobby'||st.fase==='fin'||(d.f&&d.f!==st.fase))return'non';seguinte(st,now);return null;
  case'pausa':if(!host||!st.fin)return'non';
    if(st.pausa){const q=now-st.pausa;st.fin+=q;st.xog.forEach(y=>{if(y.prox)y.prox+=q});(st.visitas||[]).forEach(v=>{if(!v.ok){v.t0+=q;v.t1+=q}});st.pausa=0}else st.pausa=now;return null;
  case'mais':if(!host||!st.fin)return'non';st.fin+=60*S;return null;
  case'listo':if(st.fase!=='papeis')return null;x.listo=true;return null;
  case'vantaxe':if(st.fase!=='papeis'||x.rol!=='asasino')return'non';{if(d.s==null||d.s===''){x.vant=null;return null}if(!st.salas[+d.s])return'non';const e=d.e?valida(st,d.e):null;if(e&&encaixa(verdade(st,e.c),e))return'verdade';x.vant={s:+d.s,e};return null}
  case'entrar':{ // rexistrar unha sala
    if(st.fase!=='busca')return'fase';
    if(st.tarx&&d.cod!=null){const n=KIT.indexOf(txt(d.cod,4).toUpperCase());if(n>=0){const k=st.tarx.find(z=>z.n===n);if(!k)return'tnon';if(x.tx===st.rolda)return'xatarx';if(x.lidas.includes(n))return'lida';
      x.tx=st.rolda;x.lidas.push(n);x.ult=n;{const tq=mal(x)?null:st.queimadas.find(q=>q.n===n);darPista(st,x,{k:k.n%10<3?2:1,s:k.s,via:'tarxeta',falsa:tq?{por:tq.por}:null},now)};return null}}
    let s;if(st.modo==='casa'){if(d.cod==null)return'codigo';s=st.salas.findIndex(z=>z.cod===txt(d.cod,4).toUpperCase());if(s<0)return'codigo'}else{s=+d.s;if(!st.salas[s])return'codigo'}
    if(st.pechadas.includes(s))return'pechada';
    if(st.modo==='salon'){if(st.xog.filter(y=>y!==x&&y.elixe===s).length>=aforo(st))return'chea';x.elixe=s;return null}
    const act=st.visitas.find(v=>v.x===x.id&&!v.ok);if(act){if(act.s===s)return null;return'ocupado'}
    if(x.vis>=maxVis(st))return'xa';if(st.visitas.some(v=>v.x===x.id&&v.r===st.rolda&&v.s===s))return'repetida';
    if(st.visitas.filter(v=>!v.ok&&v.s===s).length>=aforo(st))return'chea';
    x.vis++;st.visitas.push({r:st.rolda,x:x.id,s,t0:now,t1:now+regDur(st)});return null}
  case'queimar':{if(st.fase!=='busca'||!mal(x)||!(x.queima>0)||x.tx!==st.rolda||x.ult==null)return'non';st.queimadas.push({n:x.ult,por:x.id,r:st.rolda});x.queima--;x.ult=null;return null}
  case'cazar':{if(st.fase!=='caza'||x.rol!=='asasino')return'non';const y=st.xog.find(z=>z.id===d.x&&!mal(z));if(!y)return'datos';st.caza=y.id;st.fin=now+1*S;return null}
  case'deixar':{const i=(st.visitas||[]).findIndex(v=>v.x===x.id&&!v.ok);if(st.fase!=='busca'||i<0)return'non';st.visitas.splice(i,1);x.vis--;return null}
  case'trampa':{ // deixar unha proba falsa na sala onde está
    if(st.fase!=='busca'||!(x.tramp>0))return'non';const e=d.e?valida(st,d.e):null;if(e&&st.tipo==='inf'&&encaixa(verdade(st,e.c),e))return'verdade';
    if(st.modo==='salon'){x.pon=x.pon&&!d.e?false:e||true;return null}
    const v=st.visitas.filter(v=>v.x===x.id&&v.r===st.rolda).pop();if(!v)return'non';
    if(st.trampas.some(z=>z.s===v.s))return'xahai';
    const tr={s:v.s,por:x.id,r:st.rolda,e};st.trampas.push(tr);x.tramp--;(st.hist=st.hist||[]).push(tr);return null}
  case'dicir':{ // contar unha proba na pantalla, certa ou inventada
    if(st.fase!=='reunion')return'fase';if(x.dixo)return'xa';if(x.pantasma||st.nivel==='simple')return'non';const e=valida(st,d.e);if(!e)return'non';x.dixo=1;
    st.ditos.push({id:st.cod+(st.nid=(st.nid||0)+1),r:st.rolda,x:x.id,e,t:rnd(2),ment:!x.pistas.some(p=>p.e.some(z=>igual(z,e)))});return null}
  case'xogada':{ // d.k xogada, d.x persoa, d.s sala, d.e proba, d.d cousa dita
    const k=String(d.k);if(!x.man.includes(k))return'non';if(st.fase!==(k==='coartada'||k==='sementar'?'busca':'reunion'))return'fase';
    const y=d.x&&X(st,d.x),nota=o=>x.notas.push({r:st.rolda,k,...o});if(['seguir','pinchar','carteirista'].includes(k)&&(!y||y===x))return'non';
    if(k==='seguir')nota({x:y.id,l:st.visitas.filter(v=>v.x===y.id&&v.r===st.rolda).map(v=>conta(st,v)).map(v=>({s:v.s,con:v.con}))});
    if(k==='pinchar'){const p=y.pistas[y.pistas.length-1];if(!p)return'baleiro';nota({x:y.id,p:pub(p)});y.notas.push({r:st.rolda,k:'miraron'})}
    if(k==='carteirista'){const i=y.pistas.findLastIndex(p=>!st.amosadas.some(a=>a.p===p.id));if(i<0)return'baleiro';const p=y.pistas.splice(i,1)[0];x.pistas.push({...p,de:y.id});nota({x:y.id,p:pub(p)});y.notas.push({r:st.rolda,k:'roubaron'})}
    if(k==='anonimo'){const e=valida(st,d.e);if(!e)return'non';st.ditos.push({id:st.cod+(st.nid=(st.nid||0)+1),r:st.rolda,x:null,an:x.id,e,t:rnd(2),ment:!x.pistas.some(p=>p.e.some(z=>igual(z,e)))})}
    if(k==='pechar'){if(!st.salas[+d.s]||st.rolda>=st.roldas)return'non';st.chave=+d.s}
    if(k==='detector'){const t=st.ditos.find(z=>z.id===d.d&&z.r===st.rolda);if(!t)return'non';nota({d:{e:t.e,x:t.x,t:t.t},ment:t.ment})}
    if(k==='coartada'){if(!st.salas[+d.s])return'non';x.coart={r:st.rolda,s:+d.s}}
    if(k==='sementar'){x.tramp++;const er=accion(st,t,'trampa',{e:d.e},now);if(er){x.tramp--;return er}}
    x.man.splice(x.man.indexOf(k),1);x.usadas++;return null}
  case'amosar':{ // d.p = pista, d.que = 'pista' | 'segredo'
    if(st.fase!=='reunion')return'fase';if(x.amo)return'xa';
    if(st.amosadas.filter(z=>z.r===st.rolda).length>=topeAmosar(st))return'tope';
    const p=x.pistas.find(z=>z.id===d.p);if(!p)return'non';
    if(d.que==='segredo'){if(!p.seg||st.destapados.some(z=>z.x===p.seg))return'non';st.destapados.push({x:p.seg,por:x.id,r:st.rolda});st.amosadas.push({r:st.rolda,x:x.id,seg:p.seg})}
    else{if(st.amosadas.some(z=>z.p===p.id))return'xa';st.amosadas.push({r:st.rolda,x:x.id,p:p.id,d:pub(p)})}
    x.amo=1;return null}
  case'poxar':if(st.fase!=='reunion'||RG(st)!=='poxa')return'non';st.poxa[x.id]=Math.max(0,Math.min(x.moedas,d.n|0));return null;
  case'votar':{if(st.fase!=='voto'&&st.fase!=='final')return'fase';if(x.resolto)return'non';const v=votoOk(st,d);if(!v)return'non';x.voto=v;return null}
  }return'non';
}
// Persoas simuladas, para probar sen xuntar a ninguén
function botPensa(st,x){
  const D=p=>descarta(st,p),no=new Set([...(mal(x)?[]:x.pistas.flatMap(D)),...(x.eq!=null?st.xog.filter(y=>y.eq===x.eq).flatMap(y=>y.pistas.flatMap(D)):[]),
    ...(st.charla&&!mal(x)?st.xog.flatMap(y=>y.pistas.filter(()=>Math.random()<st.charla).flatMap(D)):[]),...st.amosadas.flatMap(a=>a.d?D(a.d):[]),...st.clau.flatMap(e=>D({e:[e]}))]);
  const el=(l,k)=>{const c=l.filter(e=>!no.has(k+e));return pick(c.length?c:l)};
  const v={q:el(st.xog.filter(y=>y!==x).map(y=>y.id),'q'),s:el(st.salas.map((_,i)=>i),'s'),a:el(st.armas.map((_,i)=>i),'a')};
  if(mal(x)){v.q=pick(st.xog.filter(y=>!mal(y))).id;v.s=pick(st.salas.map((_,i)=>i).filter(i=>i!==st.sol.s))}
  return v;
}
function bots(st,now){let c=false;
  for(const x of st.xog){if(!x.bot||!(x.prox<=now))continue;
    if(st.fase==='busca'){
      if(st.modo==='salon'){if(x.elixe==null){accion(st,x.tok,'entrar',{s:rnd(st.salas.length)},now);if(x.tramp>0&&!x.pon&&Math.random()<.5)x.pon=true;c=true}continue}
      if(st.tarx&&x.txi!==st.rolda&&(x.txi=st.rolda)&&Math.random()<.7){const k=mix(st.tarx).find(z=>!x.lidas.includes(z.n));if(k){accion(st,x.tok,'entrar',{cod:KIT[k.n]},now);if(mal(x)&&x.queima>0&&Math.random()<.6)accion(st,x.tok,'queimar',{},now);c=true}}
      if(st.visitas.some(v=>v.x===x.id&&!v.ok))continue;
      if(x.vis<maxVis(st)){if(mal(x)&&x.vis&&x.man.includes('coartada')&&Math.random()<.4)accion(st,x.tok,'xogada',{k:'coartada',s:rnd(st.salas.length)},now);
        if(x.tramp>0&&x.vis&&Math.random()<.5)accion(st,x.tok,'trampa',{},now);
        accion(st,x.tok,'entrar',{cod:pick(st.salas).cod},now);x.prox=now+(5+Math.random()*40)*S*Math.max(.25,st.ritmo);c=true}
    }else if(st.fase==='reunion'){x.prox=9e15;const p=x.pistas.filter(z=>z.r===st.rolda)[0];
      if(p&&!x.pantasma&&Math.random()<(st.tipo==='cla'?.12:.3)){accion(st,x.tok,'amosar',{p:p.id,que:p.seg&&Math.random()<.4?'segredo':'pista'},now)}
      const pp=x.pistas[x.pistas.length-1];if(!x.pantasma&&Math.random()<.45){const ment=mal(x)||st.tipo==='cla'?Math.random()<.6:Math.random()<.12,ok=pp?.e.find(e=>!e.n);if(ment||ok)accion(st,x.tok,'dicir',{e:ment?inventada(st):ok},now)}
      if(Math.random()<.25){const k=x.man.find(m=>['seguir','pinchar','carteirista','anonimo','pechar'].includes(m));if(k)accion(st,x.tok,'xogada',{k,x:pick(st.xog.filter(y=>y!==x)).id,s:rnd(st.salas.length),e:inventada(st)},now)}
      if(RG(st)==='poxa')st.poxa[x.id]=Math.min(x.moedas,rnd(3));c=true}
    else if((st.fase==='voto'||st.fase==='final')&&!x.voto){x.voto=botPensa(st,x);c=true}
  }return c}
function tick(st,now){let c=false;if(st.pausa||st.fase==='lobby'||st.fase==='fin')return c;
  if(bots(st,now))c=true;
  if(st.fase==='busca'&&st.modo==='casa')for(const v of st.visitas)if(!v.ok&&v.t1<=now){rematarVisita(st,v,now);c=true}
  // se xa están todos, non se agarda polo reloxo
  const xa=st.fase==='papeis'?st.xog.every(x=>x.listo):st.fase==='voto'||st.fase==='final'?st.xog.every(x=>x.voto):st.fase==='busca'?(st.modo==='salon'?st.xog.every(x=>x.elixe!=null):st.xog.every(x=>x.vis>=maxVis(st))&&st.visitas.every(v=>v.ok)):false;
  if(xa&&st.fin-now>6*S){st.fin=now+(st.fase==='busca'?6:2)*S;c=true}
  if(st.fin&&st.fin<=now){seguinte(st,now);c=true}
  return c}
function proximo(st){ // cando convén volver mirar
  if(st.pausa||!st.fin)return 0;let t=st.fin;
  if(st.fase==='busca')for(const v of st.visitas)if(!v.ok)t=Math.min(t,v.t1);
  for(const x of st.xog)if(x.bot&&x.prox&&x.prox<9e15&&!(st.fase==='busca'&&(x.vis>=maxVis(st)||x.elixe!=null))&&!((st.fase==='voto'||st.fase==='final')&&x.voto)&&st.fase!=='papeis'&&st.fase!=='teoria')t=Math.min(t,x.prox);
  return t}
function vista(st,t,now){
  const x=eu(st,t),fin=st.fase==='fin';
  const o={cod:st.cod,modo:st.modo,quen:st.quen,delito:st.delito||'crime',equipos:st.equipos||0,h:st.h,caso:st.caso,fase:st.fase,t0:st.t0||0,nivel:st.nivel||'completo',nmal:st.fase==='lobby'?0:st.xog.filter(mal).length,rolda:st.rolda,roldas:st.roldas,fin:st.fin,pausa:st.pausa,agora:now,prox:proximo(st),regra:RG(st),xiro:st.xiro?.[st.rolda]||null,
    salas:st.salas.map(s=>({tipo:s.tipo,nome:s.nome,al:s.al,t:s.t,...(x&&st.xog[0]===x?{cod:s.cod}:{})})),armas:st.armas||null,pechadas:st.pechadas||[],
    xog:st.xog.map(y=>({id:y.id,nome:y.nome,bot:y.bot,p:y.p,t:y.t,eq:y.eq,pant:y.pantasma||0,feito:st.fase==='papeis'?!!y.listo:st.fase==='voto'||st.fase==='final'?!!y.voto:st.fase==='busca'?(st.modo==='salon'?y.elixe!=null:y.vis>=maxVis(st)):false,
      ...(fin?{rol:y.rol,obx:y.obx,obxx:y.obxx,cumpriu:y.cumpriu,ment:(st.ditos||[]).filter(d=>(d.x||d.an)===y.id&&d.ment).length,seg:y.seg,gana:y.gana,fin3:y.fin3,salvo:y.salvo,voto:y.voto,resolto:y.resolto}:{})})),
    novas:st.novas||[],amosadas:st.amosadas||[],tope:st.xog.length?topeAmosar(st):0,teorias:st.teorias||[],clau:st.clau||[],ditos:(st.ditos||[]).map(d=>fin?d:{id:d.id,r:d.r,x:d.x,e:d.e,t:d.t}),
    inm:st.tarx?'agochadas':'carteis',ntarx:st.tarx?st.tarx.length:0,destap:(st.destapados||[]).map(d=>({...d,seg:X(st,d.x).seg})),maxvis:maxVis(st),aforo:aforo(st),regdur:regDur(st)};
  if(['teoria','final','fin'].includes(st.fase)||st.fase==='voto')o.tipoVoto=st.tipo==='cla'&&st.quen==='sorpresa'&&st.fase==='voto'?'?':st.tipo;
  if(st.quen!=='sorpresa')o.tipoVoto=st.tipo;
  o.haytes=st.tes!=null&&st.fase!=='lobby';
  if(fin){o.tes=st.tes;o.caza=st.caza;o.queimadas=st.queimadas||[];o.sol=st.sol;o.tipo=st.tipo;o.gana=st.gana;o.ben=st.ben||[];o.pechado=!!st.pechado;o.hist=st.hist||[];o.falsas=st.xog.flatMap(y=>y.pistas.filter(p=>p.falsa).map(p=>({x:y.id,por:p.por,r:p.r,s:p.s})))}
  if(x){const v=(st.visitas||[]).find(v=>v.x===x.id&&!v.ok);
    if(st.tarx&&st.xog[0]===x&&st.fase==='lobby')o.prep=st.tarx;
    o.eu={test:x.id===st.tes&&st.fase!=='lobby'?{q:st.sol.q}:undefined,tx:x.tx===st.rolda&&st.fase==='busca',queima:x.queima||0,podeq:mal(x)&&x.queima>0&&x.tx===st.rolda&&x.ult!=null,id:x.id,host:st.xog[0]===x,p:x.p,rol:st.tipo==='cla'?(st.quen==='sorpresa'?'inocente':'clasico'):x.rol,seg:x.seg,obx:x.obx,obxx:x.obxx,tramp:x.tramp,vant:x.vant,eq:x.eq,tpistas:x.eq!=null?st.xog.filter(y=>y.eq===x.eq&&y!==x).flatMap(y=>y.pistas.map(p=>({...pub(p),de:y.id}))):[],pon:!!x.pon,vis:x.vis,elixe:x.elixe??null,amo:x.amo,voto:x.voto||null,moedas:x.moedas,pant:!!x.pantasma,ac:x.ac||[],resolto:x.resolto||0,poxa:st.poxa?.[x.id]||0,listo:!!x.listo,
      man:x.man||[],notas:x.notas||[],dixo:x.dixo||0,coart:x.coart?.r===st.rolda?x.coart.s:null,
      pistas:x.pistas.map(p=>({...pub(p),de:p.de,seg:p.seg,segt:p.seg?X(st,p.seg).seg:null})),
      andar:(st.visitas||[]).filter(v=>v.x===x.id&&v.ok).map(v=>({r:v.r,s:v.s,con:v.con})),
      agora:v?{s:v.s,t0:v.t0,t1:v.t1,con:[...new Set(st.visitas.filter(w=>w!==v&&w.r===v.r&&w.s===v.s&&w.t1>v.t0).map(w=>w.x))]}:null};
    if(mal(x)){o.eu.sol=st.sol;o.eu.equipo=st.xog.filter(y=>mal(y)&&y!==x).map(y=>({id:y.id,rol:y.rol}));o.eu.postas=st.trampas.filter(z=>X(st,z.por)&&mal(X(st,z.por))).map(z=>z.s)}
  }return o}
return{EQ,KIT,CLAVE,NV,encaixa,novo,unir,iniciar,accion,tick,vista,cod,REGRA,mal};
})();
/* Os outros xogos da casa: infección, sabotaxe e supervivencia. Mesmas salas, mesma rede e mesmo reparto ca "Foi o mordomo":
   o estado enteiro vive no servidor (ou neste móbil, na proba) e cada quen só recibe a súa vista.
   Engánchase ao MOTOR: se a partida ten "xogo", mándase aquí; se non, é un caso do mordomo. */
(M=>{
const S=1000,rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)],mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const lim=(v,a,b)=>Math.max(a,Math.min(b,v|0||a)),txt=(s,n)=>String(s??'').replace(/[<>]/g,'').trim().slice(0,n);
const tok=()=>Array.from({length:22},()=>'abcdefghijkmnpqrstuvwxyz23456789'[rnd(32)]).join('');
const X=(st,id)=>st.xog.find(x=>x.id===id),eu=(st,t)=>t?st.xog.find(x=>x.tok===t):null;
const NOMES=['Uxía','Brais','Noa','Antón','Sabela','Iago','Antía','Xoel','Carme','Martiño','Lúa','Roi','Icía','Breixo','Alba','Nuno','Marta','Teo','Sira','Leo'];
const TEMAS={inf:['sangue','gromo','peste','intruso','lua','tumba','abismo','cera'],sab:['nave','galeon','caldeiras','xerador','dirixible','presa','circo','asedio'],sup:['illa','inverno','riada','deserto','balsa','selva','planeta','apagon']};
// equilibrio: un número por lugar e cantidade de persoas, sacado de simulacións para que gañe cada bando arredor da metade das veces (ver equilibrio.cjs)
const EQ=M.EQ=M.EQ||{},NS=[4,6,8,10,14,20];
const eq=(g,tema,n,def)=>{const l=EQ[g]?.[tema];if(!l)return def;for(let i=1;i<6;i++)if(n<=NS[i]){const a=NS[i-1],b=NS[i];return l[i-1]+(l[i]-l[i-1])*Math.max(0,n-a)/(b-a)}return l[5]};
const azar=v=>Math.floor(v+Math.random()); // 1,3 é 1 case sempre e 2 ás veces
const DUR={intro:30,papeis:30,noite:50,amencer:18,debate:150,voto:45,xuizo:14,quenda:50,parte:20,dia:50,achados:35,reparto:50,escuro:20};
const act=x=>!x.fora&&!x.ko&&!x.morto;

function novo(o,now){const g=o.xogo;
  return{xogo:g,tema:TEMAS[g].includes(o.tema)?o.tema:TEMAS[g][0],cod:M.cod(4),ver:4,xog:[],fase:'lobby',rolda:0,roldas:lim(o.roldas||(g==='sup'?6:5),3,8),
    ritmo:[.25,.7,1,1.4].includes(+o.ritmo)?+o.ritmo:1,baixas:o.baixas===true||o.baixas==='true',fin:0,pausa:0,t0:0,creada:now}}
function unir(st,nome,bot){nome=txt(nome,14);if(!nome)return{erro:'nome'};
  if(st.fase!=='lobby')return{erro:'empezada'};if(st.xog.length>=20)return{erro:'chea'};
  if(st.xog.some(x=>x.nome.toLowerCase()===nome.toLowerCase()))return{erro:'repetido'};
  let id;do id=M.cod(3);while(X(st,id));
  const x={id,tok:tok(),nome,bot:!!bot};st.xog.push(x);return{x}}
function fase(st,f,now){st.fase=f;st.t0=now;st.fin=now+Math.max(8,DUR[f]*st.ritmo)*S;
  for(const x of st.xog){x.feito=false;x.pb=now+(1.2+Math.random()*3.5)*S*Math.min(1,st.ritmo*2)}
  G[st.xogo].entra(st,f,now)}
function remata(st,gana,now){st.gana=gana;st.fase='fin';st.fin=0;G[st.xogo].peche(st)}
// votación para apartar a alguén: fai falta maioría simple, máis votos ca "ninguén" e sen empate
function xulga(st){const vs=st.xog.filter(x=>act(x)&&x.voto!=null),c={};let non=0;for(const x of vs)x.voto?c[x.voto]=(c[x.voto]||0)+1:non++;
  const o=Object.entries(c).sort((a,b)=>b[1]-a[1]);
  if(o.length&&o[0][1]>=2&&o[0][1]>non&&(o.length<2||o[1][1]<o[0][1])){const y=X(st,o[0][0]);y.fora=st.rolda;return{x:y.id,v:o[0][1],non}}
  return{x:null,non}}

const G={};
// ---------- INFECCIÓN: quen está contaxiado? De noite cada quen visita a alguén; de día fálase e apártase a unha persoa.
const chea=st=>st.tema==='lua'&&st.rolda%3===0;
const tope=st=>st.top??1;
const topeBase=n=>n<9?1:n<12?2:n<17?3:5; // canto máis xente, máis contaxios caben nunha noite // contaxios por noite, como moito
// regras propias: lúa (cada 3ª noite as testemuñas non salvan), tumba (amuleto), abismo (sónar), cera (se ninguén vai fóra, un contaxio máis)
const podeM=(st,x)=>!!x.inf;
const contaInf=(st,final)=>{const a=st.xog.filter(act),i=a.filter(x=>x.inf).length;return i===0?'sans':i===a.length?'inf':final?(i>=a.length-i?'inf':'sans'):null};
G.inf={
  inicia(st){const n=st.xog.length,q=eq('inf',st.tema,n,n<7?1:n<13?2:3)*(1+(5-st.roldas)*(n<7?.12:.17)), // menos noites, máis contaxio de saída
    k=Math.max(1,Math.min(Math.floor(n*.4),azar(q)));st.forza=Math.min(1,q);mix(st.xog).forEach((x,i)=>{x.inf=i<k;x.orixe=i<k;x.kit=1;x.sabe=[]});st.hist=[];st.xz=null;st.amu=null;st.sonar=null;st.brando=false;st.axuda=null;st.top=1},
  entra(st,f){if(f==='noite'){st.rolda++;st.brando=st.tema==='cera'&&!!st.xz&&!st.xz.x;st.amu=st.tema==='tumba'?pick(st.xog.filter(x=>act(x)&&x.id!==st.amu)).id:null;st.sonar=null;for(const x of st.xog){x.vis=null;x.usa=false;x.mord=false;x.voto=null;x.vin=[];x.viu=null}
      const n=st.xog.length,t=azar(topeBase(n)*(st.forza??1));st.top=Math.max(st.rolda===1?1:0,chea(st)?Math.max(1,t>>1):t+(st.brando?1:0))}},
  toca:(st,x)=>st.fase==='voto'?act(x):true,
  acc(st,x,a,d){
    if(a==='visitar'&&st.fase==='noite'){const y=X(st,d.x);if(!y||y===x||!act(y))return'non';x.vis=y.id;
      if(act(x)){x.usa=!!d.kit&&x.kit>0;x.mord=!!d.mord&&podeM(st,x)}x.feito=true;return null}
    if(a==='votar'&&st.fase==='voto'&&act(x)){const y=d.x?X(st,d.x):null;if(d.x&&(!y||!act(y)||y===x))return'non';x.voto=y?y.id:0;x.feito=true;return null}
    return'non'},
  sae(st,now){switch(st.fase){
    case'papeis':return fase(st,'noite',now);
    case'noite':{const novos=new Set();let a=st.xog.filter(act);const nv={};for(const x of a)if(x.vis)nv[x.vis]=(nv[x.vis]||0)+1;
      const quen=new Set(mix(a.filter(x=>x.mord&&x.vis&&!X(st,x.vis).inf&&x.vis!==st.amu&&(nv[x.vis]===1||chea(st)))).slice(0,tope(st))); // só se contaxia sen testemuñas: sendo a única visita
      for(const x of a){const y=x.vis&&X(st,x.vis);if(!y)continue;y.vin.push(x.id);
        if(x.usa){x.kit--;x.sabe.push({r:st.rolda,x:y.id,inf:!!y.inf})}
        if(quen.has(x)&&novos.size<tope(st))novos.add(y)}
      for(const x of st.xog)if(x.fora&&x.vis)x.viu={x:x.vis,a:X(st,x.vis).vis};
      if(st.tema==='abismo'){const s=a.filter(x=>x.vis);if(s.length){const x=pick(s);st.sonar={x:x.id,a:x.vis}}}
      for(const y of novos){y.inf=true;y.cando=st.rolda}
      st.hist.push({r:st.rolda,n:novos.size});
      // se o contaxio vai moi por diante, unha vez por partida aparece unha caixa de probas: todos os sans teñen unha comprobación máis
      {const v=st.xog.filter(act),q=v.filter(x=>x.inf).length/v.length;if(!st.axuda&&q>=.4&&q<1){st.axuda={r:st.rolda};for(const x of v)x.kit++}}const g=contaInf(st);return g?remata(st,g,now):fase(st,'amencer',now)}
    case'amencer':return fase(st,'debate',now);
    case'debate':return fase(st,'voto',now);
    case'voto':{st.xz=xulga(st);if(st.xz.x)st.xz.inf=!!X(st,st.xz.x).inf;return fase(st,'xuizo',now)}
    case'xuizo':{const g=contaInf(st);return g?remata(st,g,now):st.rolda>=st.roldas?remata(st,contaInf(st,1),now):fase(st,'noite',now)}}},
  peche(st){for(const x of st.xog)x.gana=(st.gana==='inf')===!!x.inf},
  bot(st,x){const a=st.xog.filter(y=>act(y)&&y!==x);if(!a.length)return;
    if(st.fase==='noite'){const san=a.filter(y=>!y.inf);x.vis=(x.inf&&san.length?pick(san):pick(a)).id;if(act(x)){x.usa=!x.inf&&x.kit>0&&Math.random()<.45;x.mord=podeM(st,x)&&Math.random()<.8}}
    if(st.fase==='voto'&&act(x)){const pos=x.sabe.find(s=>s.inf&&act(X(st,s.x)));
      if(x.inf){const san=a.filter(y=>!y.inf);x.voto=san.length&&Math.random()<.7?pick(san).id:0}
      else x.voto=pos?pos.x:st.bvoz&&act(X(st,st.bvoz))&&Math.random()<.75?st.bvoz:Math.random()<.12?pick(a).id:0}
    if(st.fase==='debate'&&!x.inf){const pos=x.sabe.find(s=>s.inf&&act(X(st,s.x)));if(pos)st.bvoz=pos.x}}, // un bot san que deu positivo dío en voz alta
  vista(st,x,o,fin){o.hist=st.hist;o.xz=st.fase==='xuizo'||fin?st.xz:null;o.soltos=st.xog.filter(act).length;o.tope=tope(st);o.chea=chea(st);o.brando=!!st.brando;o.sonar=st.fase==='noite'?null:st.sonar||null;
    o.xog.forEach((p,i)=>{const y=st.xog[i];p.fora=y.fora||0;if(y.fora||fin)p.inf=!!y.inf;if(fin){p.orixe=!!y.orixe;p.cando=y.cando||0;p.gana=y.gana}});
    if(x)Object.assign(o.eu,{amu:st.amu===x.id,inf:!!x.inf,orixe:!!x.orixe,novo:x.cando===st.rolda&&st.fase!=='noite',kit:x.kit,sabe:x.sabe,vin:st.fase==='noite'?[]:x.vin,vis:x.vis,usa:x.usa,mord:x.mord,pode:act(x)&&podeM(st,x),viu:x.viu,voto:x.voto,fora:x.fora||0,
      socios:x.inf?st.xog.filter(y=>y.inf&&y!==x).map(y=>y.id):[]})}};

// ---------- SABOTAXE: a tripulación repara seis sistemas; algúns finxen ou estragan. Tras cada quenda, vótase a quen encerrar.
const FS=n=>n<7?.8:.74; // parte do traballo posible que fai falta para gañar
// regras propias: dirixible (un sistema vale dobre), presa (o máis adiantado perde 1), circo (vese quen estaba nun sitio), asedio (garda secreto)
const FT={dirixible:n=>1.17,presa:n=>n<10?.86:n<15?.89:.92,asedio:n=>1.03}; // axuste do traballo total para que a regra propia non regale nin rompa a partida
const contaSab=st=>{const s=st.xog.filter(x=>x.sab&&act(x)).length,t=st.xog.filter(x=>!x.sab&&act(x)).length;return s===0?'trip':s>=t?'sab':null};
G.sab={
  inicia(st){const n=st.xog.length,k=n<7?1:n<11?2:n<16?3:4;mix(st.xog).forEach((x,i)=>{x.sab=i<k;x.sosp={}});
    const T=Math.max(6,azar((n-k)*st.roldas*eq('sab',st.tema,n,FS(n)*(FT[st.tema]?.(n)||1))*(1+(st.roldas-5)*(st.roldas>5?.012:.035))));st.axuda=null;st.sist=Array.from({length:6},(_,i)=>({p:0,need:Math.floor(T/6)+(i<T%6?1:0)}));st.partes=[];st.xz=null;st.vento=st.garda=st.foco=null;st.fuga=null},
  entra(st,f){if(f==='quenda'){st.rolda++;st.foco=st.fuga=null;st.pillou=false;
    if(st.tema==='dirixible'){const l=st.sist.map((z,i)=>i).filter(i=>st.sist[i].p<st.sist[i].need&&i!==st.vento);st.vento=l.length?pick(l):st.sist.findIndex(z=>z.p<z.need)}
    if(st.tema==='asedio')st.garda=pick(st.xog.filter(x=>act(x)&&x.id!==st.garda)).id;for(const x of st.xog){x.onde=null;x.que=null;x.voto=null;x.con=[]}}},
  toca:(st,x)=>st.fase==='quenda'?!x.fora:st.fase==='voto'?act(x):true,
  acc(st,x,a,d){
    if(a==='ir'&&st.fase==='quenda'&&!x.fora){const s=+d.s;if(!(s>=0&&s<6))return'non';x.onde=s;
      x.que=x.sab&&act(x)&&['fin','sab','ko'].includes(d.que)&&(d.que!=='ko'||st.baixas)?d.que:'rep';x.feito=true;return null}
    if(a==='votar'&&st.fase==='voto'&&act(x)){const y=d.x?X(st,d.x):null;if(d.x&&(!y||!act(y)||y===x))return'non';x.voto=y?y.id:0;x.feito=true;return null}
    return'non'},
  sae(st,now){switch(st.fase){
    case'papeis':return fase(st,'quenda',now);
    case'quenda':{const parte=[];
      st.sist.forEach((z,s)=>{const pres=st.xog.filter(x=>act(x)&&x.onde===s),lonxe=st.xog.filter(x=>x.ko&&x.onde===s).length,
          sabs=pres.filter(x=>x.que==='sab').length,reps=pres.filter(x=>x.que==='rep').length+lonxe,kos=[];
        for(const x of pres)if(x.que==='ko'&&pres.length===2){const y=pres.find(p=>p!==x);if(!y.sab){y.ko=st.rolda;kos.push(y.id)}}
        const gd=st.garda&&pres.some(x=>x.id===st.garda&&!x.sab),dob=st.vento===s?2:1,d=reps*dob-(gd?0:2*sabs),antes=z.p;if(gd&&sabs)st.pillou=true;z.p=Math.max(0,Math.min(z.need,z.p+d));
        for(const x of pres){x.con=pres.filter(p=>p!==x).map(p=>p.id);
          if(!x.sab&&d<pres.length*dob&&pres.length>1)for(const y of pres)if(y!==x)x.sosp[y.id]=(x.sosp[y.id]||0)+(sabs&&!gd?2:gd&&sabs&&x.id===st.garda?4:1)/(pres.length-1)}
        parte.push({n:pres.length,d:z.p-antes,sab:sabs>0&&!gd,ko:kos,chea:z.p>=z.need})});
      st.partes.push(parte);
      if(st.tema==='circo'){const l=parte.map((z,i)=>i).filter(i=>parte[i].n>0);if(l.length){const s=pick(l);st.foco={s,x:st.xog.filter(x=>act(x)&&x.onde===s).map(x=>x.id)}}}
      if(st.sist.every(z=>z.p>=z.need))return remata(st,'trip',now);
      if(st.tema==='presa'){const l=st.sist.map((z,i)=>i).filter(i=>st.sist[i].p>0&&st.sist[i].p<st.sist[i].need).sort((a,b)=>st.sist[b].p-st.sist[a].p);if(l.length){st.sist[l[0]].p--;st.fuga={s:l[0]}}}
      // se as reparacións van moi atrasadas, unha vez por partida chega un recambio para o sistema que peor está
      {const p=st.sist.reduce((a,z)=>a+z.p,0),t=st.sist.reduce((a,z)=>a+z.need,0);if(!st.axuda&&st.rolda>=2&&st.rolda<st.roldas&&p/t<.62*st.rolda/st.roldas){const s=st.sist.map((z,i)=>i).sort((a,b)=>(st.sist[b].need-st.sist[b].p)-(st.sist[a].need-st.sist[a].p))[0],z=st.sist[s],n=Math.min(z.need-z.p,Math.max(1,Math.round(t*.07)));z.p+=n;st.axuda={r:st.rolda,s,n}}}
      const g=contaSab(st);return g?remata(st,g,now):fase(st,'parte',now)}
    case'parte':return fase(st,'debate',now);
    case'debate':return fase(st,'voto',now);
    case'voto':{st.xz=xulga(st);if(st.xz.x)st.xz.sab=!!X(st,st.xz.x).sab;return fase(st,'xuizo',now)}
    case'xuizo':{const g=contaSab(st);return g?remata(st,g,now):st.rolda>=st.roldas?remata(st,'sab',now):fase(st,'quenda',now)}}},
  peche(st){for(const x of st.xog)x.gana=(st.gana==='sab')===!!x.sab},
  bot(st,x){
    if(st.fase==='quenda'){const ab=st.sist.flatMap((z,i)=>Array(Math.max(0,z.need-z.p)).fill(i));x.onde=pick(ab.length?ab:[0]);x.que=x.sab&&act(x)?(Math.random()<.4?'sab':'fin'):'rep'}
    if(st.fase==='voto'&&act(x)){const a=st.xog.filter(y=>act(y)&&y!==x);
      if(x.sab){const t=a.filter(y=>!y.sab);x.voto=t.length&&Math.random()<.6?pick(t).id:0}
      else{const m=a.map(y=>[y.id,x.sosp[y.id]||0]).sort((p,q)=>q[1]-p[1])[0];x.voto=m&&m[1]>=1.5?m[0]:0}}},
  vista(st,x,o,fin){o.sist=st.sist;o.parte=st.partes[st.partes.length-1]||null;o.baixas=st.baixas;o.vento=st.vento??null;o.foco=st.foco||null;o.fuga=st.fuga||null;o.xz=st.fase==='xuizo'||fin?st.xz:null;o.nsab=st.xog.filter(y=>y.sab).length;
    o.xog.forEach((p,i)=>{const y=st.xog[i];p.fora=y.fora||0;p.ko=y.ko||0;if(y.fora||fin)p.sab=!!y.sab;if(fin)p.gana=y.gana});
    if(x)Object.assign(o.eu,{garda:st.garda===x.id,pillou:st.garda===x.id&&!x.sab&&!!st.pillou,sab:!!x.sab,onde:x.onde,que:x.que,con:st.fase==='quenda'?[]:x.con||[],voto:x.voto,fora:x.fora||0,ko:x.ko||0,
      socios:x.sab?st.xog.filter(y=>y.sab&&y!==x).map(y=>y.id):[]})}};

// ---------- SUPERVIVENCIA: todo o grupo contra a illa. De día cada quen escolle que facer; ao solpor alguén reparte a pota; de noite pasa o que pasa.
// cartas de noite: 0 calma, 1 frío, 2 treboada, 3 fera, 4 febre, 5 choiva. Obxectos: 0 lanza, 1 manta, 2 menciña, 3 mistos, 4 rede, 5 cantimplora, 6 botas, 7 machada, 8 trampa, 9 caixa estanca.
// 10-17: o obxecto propio de cada lugar (espello, corno, barca, mapa, vela, machete, raíz, radio), na orde de TEMAS.sup
// regras propias: balsa (banco de peixes), selva (explorar en grupo), planeta (a comida que sobra medra), apagon (trocar obxectos)
const N_OBX=10,FP={balsa:-.2,selva:-.15,planeta:0,apagon:-.15};
const ten=(st,o)=>st.xog.some(x=>!x.morto&&x.obx.includes(o)),precisas=st=>Math.ceil(st.xog.length*.6)-(ten(st,10)?1:0);
const LUME=[1,3,2,1,1,1];
const vivo=x=>!x.morto,gasta=(x,o)=>{const i=x.obx.indexOf(o);if(i<0)return false;x.obx.splice(i,1);return true};
function dano(st,x,n,causa,d){if(x.morto)return;if(x.escudo&&n>0){n--;x.escudo=false;d.gardas.push(x.id)}if(n<=0)return;x.vid-=n;d.danos.push({x:x.id,n,c:causa});
  if(x.vid<=0){x.vid=0;x.morto=st.rolda;d.mortos.push(x.id);st.pota+=x.com;x.com=0;const v=st.xog.filter(vivo);if(v.length)for(const o of x.obx)pick(v).obx.push(o);x.obx=[]}}
G.sup={
  inicia(st){const n=st.xog.length;st.xog.forEach(x=>{x.vid=Math.max(1,2+rnd(4)+azar((st.roldas-6)*.4)); // máis días, algo máis de vida de saída
      x.v0=x.vid;x.com=0;x.obx=[];x.nexp=0;x.ndes=0;x.dadas=0});
    const ms=mix([0,1,2,3,4,5,6,7,0,1,2,3,4,5,7,1,2,3,4,5]);st.xog.forEach((x,i)=>{x.mis=ms[i];if(x.mis===1)x.prot=pick(st.xog.filter(y=>y!==x)).id});
    st.pota=Math.max(1,azar(n*eq('sup',st.tema,n,.5+(FP[st.tema]||0))));st.axuda=null;st.banco=false;st.lena=st.k=Math.max(1,Math.round(n/4));st.cartas=Array.from({length:st.roldas},(_,i)=>i?pick([0,1,1,2,3,3,4,5,1,3]):0);st.xefe=rnd(n);st.diario=[];st.rac=null},
  entra(st,f){
    if(f==='dia'){st.rolda++;st.banco=st.tema==='balsa'&&Math.random()<(st.xog.length>7?.16:.3);if(ten(st,16))st.lena++;st.aug=false;st.rac=null;for(const x of st.xog){x.que=null;x.gar=null;x.achou=null;x.pub=null}
      // se cae moita xente e non hai que comer, unha vez por partida aparece comida
      {const v=st.xog.filter(vivo).length;if(!st.axuda&&st.rolda>=3&&v<st.xog.length*.8&&st.pota<v*.6){const c=Math.ceil(v*.6);st.pota+=c;st.axuda={r:st.rolda,n:c}}}
      const n=st.xog.length;for(let i=1;i<=n;i++){const j=(st.xefe+i)%n;if(vivo(st.xog[j])){st.xefe=j;break}}}},
  toca:(st,x)=>st.fase==='dia'?true:st.fase==='reparto'?st.xog[st.xefe]===x:true,
  acc(st,x,a,d){
    if(a==='facer'&&st.fase==='dia'){
      if(vivo(x)){if(!['exp','len','pes','des'].includes(d.que))return'non';x.que=d.que}
      else if(d.que==='aug')x.que='aug';else{const y=X(st,d.x);if(!y||!vivo(y))return'non';x.que='gar';x.gar=y.id}
      x.feito=true;return null}
    if(!['achados','reparto'].includes(st.fase)||!vivo(x))return'non';
    if(a==='pota'){const n=lim(d.n,1,9);if(x.com<n)return'non';x.com-=n;st.pota+=n;x.dadas+=n;return null}
    if(a==='dar'){const y=X(st,d.x),i=x.obx.indexOf(+d.o);if(!y||!vivo(y)||y===x||i<0)return'non';x.obx.splice(i,1);y.obx.push(+d.o);return null}
    if(a==='trocar'&&st.tema==='apagon'){const i=x.obx.indexOf(+d.o);if(i<0)return'non';x.obx.splice(i,1);st.pota+=2;st.trocos=(st.trocos||0)+1;return null}
    if(a==='curar'){const y=X(st,d.x),i=x.obx.indexOf(2);if(!y||!vivo(y)||i<0)return'non';x.obx.splice(i,1);y.vid=Math.min(7,y.vid+2);st.curas=(st.curas||[]).concat({r:st.rolda,de:x.id,a:y.id});return null}
    if(a==='racions'&&st.fase==='reparto'&&st.xog[st.xefe]===x){st.rac=[...new Set(Array.isArray(d.ids)?d.ids:[])].filter(i=>X(st,i)&&vivo(X(st,i))).slice(0,st.pota);x.feito=true;return null}
    return'non'},
  sae(st,now){switch(st.fase){
    case'papeis':return fase(st,'dia',now);
    case'dia':{const d={danos:[],mortos:[],gardas:[]},nex=st.xog.filter(x=>vivo(x)&&x.que==='exp').length,mal=st.tema==='selva'?(nex>=Math.max(3,Math.ceil(st.xog.filter(vivo).length/2))?2:nex===1?.5:.68):.72;
      for(const x of st.xog){if(!vivo(x)){if(x.que==='aug')st.aug=true;if(x.que==='gar'&&X(st,x.gar))X(st,x.gar).escudo=true;continue}
        x.pub=x.que;const r=Math.random();
        if(x.que==='exp'){x.nexp++;if(x.obx.includes(15))st.lena++;if(r>=mal&&!x.obx.includes(12)){if(x.obx.includes(13))x.com+=2;if(gasta(x,6))x.achou={bo:1};else{x.achou={f:1,c:x.obx.includes(13)?2:0};dano(st,x,1,'exp',d)}}
          else if(r<.34){x.com+=2;x.achou={c:2}}else if(r<.52){const o=Math.random()<.18?10+TEMAS.sup.indexOf(st.tema):rnd(N_OBX);x.obx.push(o);x.achou={o}}else{x.com++;st.lena+=2;x.achou={c:1,l:2}}}
        else if(x.que==='len'){const n=x.obx.includes(7)?3:2;st.lena+=n;x.achou={l:n}}
        else if(x.que==='pes'){const n=(x.obx.includes(4)?2:1)+(st.banco?1:0);x.com+=n;x.achou={c:n}}
        else if(x.que==='des'){x.ndes++;x.desc=true;x.achou={d:1}}else x.achou={}}
      st.dia=d;if(ten(st,17))st.aug=true;return st.xog.some(vivo)?fase(st,'achados',now):remata(st,false,now)}
    case'achados':return fase(st,'reparto',now);
    case'reparto':{const v=st.xog.filter(vivo),c=st.cartas[st.rolda-1],d={r:st.rolda,c,danos:[],mortos:[],gardas:[],caza:false,perde:0};
      if(!st.rac)st.rac=[...v].sort((a,b)=>(a.com>0)-(b.com>0)||a.vid-b.vid).slice(0,st.pota).map(x=>x.id);
      d.rac=st.rac;
      for(const x of v){let comeu=false;if(st.rac.includes(x.id)&&st.pota>0){st.pota--;comeu=true}else if(x.com>0){x.com--;comeu=true}
        if(comeu){if(x.desc)x.vid=Math.min(7,x.vid+1)}else if(gasta(x,5))d.auga=(d.auga||[]).concat(x.id);else dano(st,x,1,'fame',d);x.desc=false}
      if(c===5)st.lena=Math.max(0,st.lena-2*st.k);
      if(c===2&&st.xog.some(x=>vivo(x)&&x.obx.includes(9)))d.caixa=true;else if(c===2){d.perde=Math.ceil(st.pota/2);st.pota-=d.perde}
      const w=Math.max(0,LUME[c]*st.k-(st.xog.some(x=>vivo(x)&&x.obx.includes(3))?1:0));d.w=w;d.lume=st.lena>=w;
      if(d.lume)st.lena-=w;else{st.lena=0;for(const x of st.xog)if(vivo(x)&&!x.obx.includes(1))dano(st,x,1,'frio',d)}
      const vv=st.xog.filter(vivo);
      if(c===3&&vv.length){const e=vv.filter(x=>x.pub==='exp'),y=pick(e.length?e:vv);d.presa=y.id;if(y.obx.includes(0)){d.caza=true;st.pota+=2}else dano(st,y,ten(st,11)?1:2,'fera',d)}
      if(c===4&&vv.length)dano(st,pick(vv),1,'febre',d);
      if((c===2||c===5)&&ten(st,14)){st.pota+=2;d.vela=true}
      if(st.tema==='planeta'&&st.pota>0){st.pota++;d.medra=true}
      if(st.xog.some(x=>vivo(x)&&x.obx.includes(8))){st.pota++;d.trampa=true}
      for(const x of st.xog)x.escudo=false;st.diario.push(d);return fase(st,'escuro',now)}
    case'escuro':{const v=st.xog.filter(vivo).length;return!v?remata(st,false,now):st.rolda>=st.roldas?remata(st,v>=precisas(st),now):fase(st,'dia',now)}}},
  peche(st){for(const x of st.xog){const v=vivo(x);
    x.cumpre=[x.com>=2,X(st,x.prot)&&vivo(X(st,x.prot)),v&&x.nexp>=4,x.vid>=5,x.obx.length>=2,x.dadas>=5,!v&&x.morto<st.roldas&&!!st.gana,v&&x.ndes>=3][x.mis]?1:0;x.gana=!!st.gana}},
  bot(st,x){
    if(st.fase==='dia'){if(!vivo(x)){const v=st.xog.filter(vivo);if(Math.random()<.4||!v.length)x.que='aug';else{x.que='gar';x.gar=[...v].sort((a,b)=>a.vid-b.vid)[0].id}return}
      const falta=st.lena<LUME[1]*st.k;x.que=x.vid<=1?'des':falta&&Math.random()<.5?'len':x.vid<=2?pick(['pes','len','des']):pick(['exp','exp','exp','pes','len'])}
    if(st.fase==='achados'&&vivo(x)){const g=x.mis===0?Math.max(0,x.com-2):x.com;if(g>0){x.com-=g;st.pota+=g;x.dadas+=g}
      if(x.obx.includes(2)){const m=[...st.xog.filter(vivo)].sort((a,b)=>a.vid-b.vid)[0];if(m.vid<=2){x.obx.splice(x.obx.indexOf(2),1);m.vid+=2}}
      if(st.tema==='apagon'&&st.pota<st.xog.filter(vivo).length){const i=x.obx.findIndex(o=>[0,4,5,7,9,17].includes(o));if(i>=0&&Math.random()<.6){x.obx.splice(i,1);st.pota+=2}}}
    if(st.fase==='reparto'&&st.xog[st.xefe]===x)st.rac=st.xog.filter(vivo).sort((a,b)=>(a.com>0)-(b.com>0)||a.vid-b.vid).slice(0,st.pota).map(y=>y.id)},
  vista(st,x,o,fin){const sol=['achados','reparto','escuro'].includes(st.fase)||fin;
    Object.assign(o,{banco:!!st.banco,pota:st.pota,lena:st.lena,k:st.k,xefe:st.xog[st.xefe]?.id,aug:st.aug&&st.fase!=='dia'&&st.fase!=='papeis'?st.cartas[st.rolda-1]:null,frio:LUME[1]*st.k,
      diario:st.fase==='escuro'||fin?st.diario[st.diario.length-1]||null:null,dia:sol?st.dia:null,rac:st.rac,curas:(st.curas||[]).filter(c=>c.r===st.rolda)});
    o.xog.forEach((p,i)=>{const y=st.xog[i];p.vid=y.vid;p.morto=y.morto||0;p.nobx=y.obx?.length||0;p.que=sol&&vivo(y)?y.pub:null;if(fin){p.mis=y.mis;p.prot=y.prot;p.cumpre=y.cumpre;p.com=y.com;p.obx=y.obx}});
    if(x)Object.assign(o.eu,{vid:x.vid,v0:x.v0,com:x.com,obx:x.obx,mis:x.mis,prot:x.prot,que:x.que,gar:x.gar,achou:sol?x.achou:null,morto:x.morto||0})}};

// ---------- o común: sala de espera, reloxo, xente simulada e vista
function accion(st,t,a,d,now){const x=eu(st,t);if(!x)return'quen';const host=st.xog[0]===x,g=G[st.xogo];d=d||{};
  if(st.pausa&&a!=='pausa')return'pausa';
  switch(a){
  case'iniciar':{if(!host||st.fase!=='lobby')return'non';if(st.xog.length<4)return'poucos';const ps=mix([...Array(20).keys()]);st.xog.forEach((y,i)=>y.p=ps[i]);st.rolda=0;st.chat=[];g.inicia(st,now);
    if(d.intro){st.fase='intro';st.t0=now;st.fin=now+lim(d.intro,8,120)*S;for(const y of st.xog)y.feito=!!y.bot}else fase(st,'papeis',now);return null}
  case'bots':{if(!host||st.fase!=='lobby')return'non';let n=lim(d.n,0,19);while(n-->0&&st.xog.length<20){const nm=NOMES.find(m=>!st.xog.some(z=>z.nome===m));if(!nm)break;unir(st,nm,true)}return null}
  case'botar':if(!host||st.fase!=='lobby'||d.x===x.id)return'non';st.xog=st.xog.filter(y=>y.id!==d.x);return null;
  case'pausa':if(!host||st.fase==='lobby'||st.fase==='fin')return'non';if(st.pausa){const p=now-st.pausa;st.fin+=p;st.t0+=p;st.pausa=0}else st.pausa=now;return null;
  case'seguinte':if(!host||st.fase==='lobby'||st.fase==='fin')return'non';st.fin=now;return null;
  case'mais':if(!host||!st.fin)return'non';st.fin+=60*S;return null;
  case'outra':if(!host||st.fase!=='fin')return'non';st.fase='lobby';st.rolda=0;delete st.gana;
    st.xog=st.xog.map(({id,tok,nome,bot})=>({id,tok,nome,bot}));if(TEMAS[st.xogo].includes(d.tema))st.tema=d.tema;return null;
  case'listo':if(st.fase==='lobby'||st.fase==='fin')return'non';x.feito=true;return null}
  if(st.fase==='lobby'||st.fase==='fin')return'non';
  if(a==='dicir'){const m=txt(d.t,90),k=st.fase+st.rolda;if(!m)return'non';if(x.ndf!==k){x.ndf=k;x.nd=0}if(x.nd>=6)return'moito';x.nd++;(st.chat=st.chat||[]).push({x:x.id,t:m,r:st.rolda});if(st.chat.length>40)st.chat.shift();return null}
  return g.acc(st,x,a,d,now)}
function tick(st,now){if(st.pausa||st.fase==='lobby'||st.fase==='fin')return false;let c=false;const g=G[st.xogo];
  for(const x of st.xog)if(x.bot&&!x.feito&&now>=x.pb){if(g.toca(st,x))g.bot(st,x,now);x.feito=true;c=true}
  const q=st.fase==='intro'?st.xog:st.xog.filter(x=>g.toca(st,x));
  if(q.length&&q.every(x=>x.feito)&&st.fin-now>2.5*S){st.fin=now+(st.fase==='debate'?1:2)*S;c=true}
  if(st.fin<=now){if(st.fase==='intro')fase(st,'papeis',now);else g.sae(st,now);c=true}
  return c}
function vista(st,t,now){const x=eu(st,t),fin=st.fase==='fin',g=G[st.xogo];
  const o={xogo:st.xogo,tema:st.tema,cod:st.cod,fase:st.fase,rolda:st.rolda,roldas:st.roldas,fin:st.fin,t0:st.t0,pausa:st.pausa,agora:now,prox:st.pausa?0:st.fin,gana:fin?st.gana:undefined,
    xog:st.xog.map(y=>({id:y.id,nome:y.nome,bot:y.bot,p:y.p,feito:!!y.feito})),chat:(st.chat||[]).slice(-14),axuda:st.axuda&&st.axuda.r===st.rolda?st.axuda:null};
  if(x)o.eu={id:x.id,host:st.xog[0]===x,p:x.p,feito:!!x.feito};
  if(st.fase!=='lobby'&&st.fase!=='intro')g.vista(st,x,o,fin);
  return o}

const v0={novo:M.novo,unir:M.unir,accion:M.accion,tick:M.tick,vista:M.vista};
// Quen organiza sen xogar: crea a sala sen entrar nela. Co seu código manda (empezar, pausa, seguinte) e ve só o público.
const HOSTA=['iniciar','pausa','seguinte','mais','bots','botar','outra','historia'];
M.novo=(o,now)=>{const st=o&&G[o.xogo]?novo(o,now):v0.novo(o,now);if(o&&(o.org===true||o.org==='true'))st.org=tok()+tok().slice(0,8);return st};
M.unir=(st,n,b)=>st.xogo?unir(st,n,b):v0.unir(st,n,b);
M.accion=(st,t,a,d,now)=>{
  if(a==='falar'&&!st.xogo){const x=st.xog.find(y=>y.tok===t),m=String(d&&d.t||'').replace(/\s+/g,' ').trim().slice(0,90),k=st.fase+st.rolda;if(!x||!m||x.pantasma||st.fase==='lobby'||st.fase==='fin')return'non';
    if(x.ndf!==k){x.ndf=k;x.nd=0}if(x.nd>=6)return'moito';x.nd++;(st.chat=st.chat||[]).push({x:x.id,t:m,r:st.rolda});if(st.chat.length>40)st.chat.shift();return null}
  if(a==='iniciar'&&!st.xogo)st.chat=[];
  if(st.org&&t===st.org){if(!HOSTA.includes(a)||!st.xog.length)return'non';t=st.xog[0].tok}return st.xogo?accion(st,t,a,d,now):v0.accion(st,t,a,d,now)};
M.tick=(st,now)=>st.xogo?tick(st,now):v0.tick(st,now);
M.vista=(st,t,now)=>{const org=!!st.org&&t===st.org,o=st.xogo?vista(st,org?null:t,now):v0.vista(st,org?null:t,now);
  if(!st.xogo)o.chat=st.fase==='lobby'?[]:(st.chat||[]).slice(-14);
  if(st.org){if(o.eu)o.eu.host=false;if(org){o.org=true;if(st.salas)o.salas.forEach((s,i)=>s.cod=st.salas[i].cod);if(st.tarx&&st.fase==='lobby')o.prep=st.tarx}}return o};
M.XOGOS=TEMAS;
})(MOTOR);
export { MOTOR };
