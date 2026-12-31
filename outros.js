/* Os outros xogos da casa: infección, sabotaxe e supervivencia. Mesmas salas, mesma rede e mesmo reparto ca "Foi o mordomo":
   o estado enteiro vive no servidor (ou neste móbil, na proba) e cadaquén só recibe a súa vista.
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
const DUR={intro:30,medio:21,regras:75,papeis:30,noite:50,amencer:18,debate:150,voto:45,xuizo:14,quenda:50,parte:20,dia:50,achados:35,reparto:50,escuro:20};
const act=x=>!x.fora&&!x.ko&&!x.morto;

function novo(o,now){const g=o.xogo;
  return{xogo:g,tema:TEMAS[g].includes(o.tema)?o.tema:TEMAS[g][0],cod:M.cod(4),ver:4,xog:[],fase:'lobby',rolda:0,un:g==='sup'&&(o.un===true||o.un==='true'),mortes:g==='inf'&&o.mortes!==false&&o.mortes!=='false',roldas:g==='sup'?lim(o.roldas||12,5,16):lim(o.roldas||5,3,8),
    ritmo:[.25,.7,1,1.4].includes(+o.ritmo)?+o.ritmo:1,baixas:o.baixas===true||o.baixas==='true',gas:(Array.isArray(o.gas)?o.gas:[]).filter(i=>i>=0&&i<400).slice(0,120),fin:0,pausa:0,t0:0,creada:now}}
function unir(st,nome,bot){nome=txt(nome,14);if(!nome)return{erro:'nome'};
  if(st.fase!=='lobby')return{erro:'empezada'};if(st.xog.length>=20)return{erro:'chea'};
  if(st.xog.some(x=>x.nome.toLowerCase()===nome.toLowerCase()))return{erro:'repetido'};
  let id;do id=M.cod(3);while(X(st,id));
  const x={id,tok:tok(),nome,bot:!!bot};st.xog.push(x);return{x}}
const PRIMEIRA={inf:'noite',sab:'quenda',sup:'dia'};
// a media partida, unha escena curta antes da rolda seguinte (só unha vez)
function fase(st,f,now){if(f===PRIMEIRA[st.xogo]&&!st.med&&st.roldas>2&&st.rolda===Math.ceil(st.roldas/2)){st.med=1;st.fase='medio';st.t0=now;st.fin=now+DUR.medio*S;for(const x of st.xog){x.feito=!!x.bot;x.pb=now}return}
  st.fase=f;st.t0=now;st.fin=now+Math.max(8,DUR[f]*st.ritmo)*S;
  for(const x of st.xog){x.feito=false;x.pb=now+(1.2+Math.random()*3.5)*S*Math.min(1,st.ritmo*2)}
  G[st.xogo].entra(st,f,now)}
function remata(st,gana,now){st.gana=gana;st.fase='fin';st.fin=0;G[st.xogo].peche(st)}
// votación para apartar a alguén: fai falta maioría simple, máis votos ca "ninguén" e sen empate
function xulga(st){const vs=st.xog.filter(x=>act(x)&&x.voto!=null),c={};let non=0;for(const x of vs)x.voto?c[x.voto]=(c[x.voto]||0)+1:non++;
  const o=Object.entries(c).sort((a,b)=>b[1]-a[1]);
  if(o.length&&o[0][1]>=2&&o[0][1]>non&&(o.length<2||o[1][1]<o[0][1])){const y=X(st,o[0][0]);y.fora=st.rolda;return{x:y.id,v:o[0][1],non}}
  return{x:null,non}}

const G={};
// ---------- INFECCIÓN: quen está contaxiado? De noite cadaquén visita a alguén; de día fálase e apártase a unha persoa.
const chea=st=>st.tema==='lua'&&st.rolda%3===0;
const tope=st=>st.top??1;
const topeBase=n=>n<9?1:n<12?2:n<17?3:5; // canto máis xente, máis contaxios caben nunha noite // contaxios por noite, como moito
// regras propias: lúa (cada 3ª noite as testemuñas non salvan), tumba (amuleto), abismo (sónar), cera (se ninguén vai fóra, un contaxio máis)
const podeM=(st,x)=>!!x.inf;
const contaInf=(st,final)=>{const a=st.xog.filter(act),i=a.filter(x=>x.inf).length;return i===0?'sans':i===a.length?'inf':final?(i>=a.length-i?'inf':'sans'):null};
G.inf={
  inicia(st){const n=st.xog.length,q=eq(st.mortes?'infm':'inf',st.tema,n,n<7?1:n<13?2:3)*(1+(5-st.roldas)*(n<7?.12:.17)), // menos noites, máis contaxio de saída
    k=Math.max(1,Math.min(Math.floor(n*.4),azar(q)));st.forza=Math.min(1,q);mix(st.xog).forEach((x,i)=>{x.inf=i<k;x.orixe=i<k;x.kit=1;x.sabe=[];x.mt=0;x.mto=0});st.pista=null;st.sinal=null;st.hist=[];st.xz=null;st.amu=null;st.sonar=null;st.brando=false;st.axuda=null;st.top=1},
  entra(st,f){if(f==='noite'){st.rolda++;st.brando=st.tema==='cera'&&!!st.xz&&!st.xz.x;st.amu=st.tema==='tumba'?pick(st.xog.filter(x=>act(x)&&x.id!==st.amu)).id:null;st.sonar=null;for(const x of st.xog){x.vis=null;x.usa=false;x.mord=false;x.mata=false;x.voto=null;x.vin=[];x.viu=null}
      const n=st.xog.length,t=azar(topeBase(n)*(st.forza??1));st.top=Math.max(st.rolda===1?1:0,chea(st)?Math.max(1,t>>1):t+(st.brando?1:0))}},
  toca:(st,x)=>st.fase==='voto'?act(x):true,
  acc(st,x,a,d){
    if(a==='visitar'&&st.fase==='noite'){const y=X(st,d.x);if(!y||y===x||!act(y))return'non';x.vis=y.id;
      if(act(x)){x.usa=!!d.kit&&x.kit>0;x.mata=!!d.mata&&st.mortes&&!!x.inf&&!x.mt;x.mord=!x.mata&&!!d.mord&&podeM(st,x)}x.feito=true;return null}
    if(a==='votar'&&st.fase==='voto'&&act(x)){const y=d.x?X(st,d.x):null;if(d.x&&(!y||!act(y)||y===x))return'non';x.voto=y?y.id:0;x.feito=true;return null}
    return'non'},
  sae(st,now){switch(st.fase){
    case'papeis':return fase(st,'noite',now);
    case'noite':{const novos=new Set();let a=st.xog.filter(act);const nv={};for(const x of a)if(x.vis)nv[x.vis]=(nv[x.vis]||0)+1;
      const quen=new Set(mix(a.filter(x=>x.mord&&x.vis&&!X(st,x.vis).inf&&x.vis!==st.amu&&(nv[x.vis]===1||chea(st)))).slice(0,tope(st))); // só se contaxia sen testemuñas: sendo a única visita
      for(const x of a){const y=x.vis&&X(st,x.vis);if(!y)continue;y.vin.push(x.id);
        if(x.usa){x.kit--;x.sabe.push({r:st.rolda,x:y.id,inf:!!y.inf})}
        if(quen.has(x)&&novos.size<tope(st))novos.add(y)}
      // matar: unha vez por persoa contaxiada, sen testemuñas, e unha morte por noite (dúas con 13 ou máis). Queda unha pista: varios nomes, e un é o de quen foi
      st.pista=null;st.sinal=null;const caen=mix(a.filter(x=>x.mata&&x.vis&&!X(st,x.vis).inf&&x.vis!==st.amu&&nv[x.vis]===1)).slice(0,st.xog.length>12?2:1).map(x=>{const y=X(st,x.vis);x.mt=1;y.fora=y.mto=st.rolda;y.vin=[];return{x:y.id,l:mix([x.id,...mix(a.filter(z=>z!==x&&z!==y).map(z=>z.id)).slice(0,st.xog.length<7?1:2)])}});if(caen.length)st.pista=caen;
      for(const x of st.xog)if(x.fora&&x.mto!==st.rolda&&x.vis)x.viu={x:x.vis,a:X(st,x.vis).vis};
      {const m=st.xog.filter(x=>x.mto&&x.viu);if(m.length){const x=pick(m);st.sinal={de:x.id,...x.viu}}} // quen morreu non fala: o que ve sae na pantalla de todos
      if(st.tema==='abismo'){const s=a.filter(x=>x.vis);if(s.length){const x=pick(s);st.sonar={x:x.id,a:x.vis}}}
      for(const y of novos){y.inf=true;y.cando=st.rolda}
      for(const x of st.xog)x.log.push(x.fora?{r:st.rolda,k:'vx',x:x.viu?.x,a:x.viu?.a}:{r:st.rolda,k:'n',vis:x.vis,vin:x.vin,ki:x.usa&&x.vis?!!x.sabe.at(-1)?.inf:null,c:novos.has(x)});
      st.log.push({r:st.rolda,k:'n',n:novos.size,so:st.sonar});
      st.hist.push({r:st.rolda,n:novos.size,m:st.pista?.map(z=>z.x)||[]});
      // se o contaxio vai moi por diante, unha vez por partida aparece unha caixa de probas: todos os sans teñen unha comprobación máis
      {const v=st.xog.filter(act),q=v.filter(x=>x.inf).length/v.length;if(!st.axuda&&q>=.4&&q<1){st.axuda={r:st.rolda};for(const x of v)x.kit++}}const g=contaInf(st);return g?remata(st,g,now):fase(st,'amencer',now)}
    case'amencer':return fase(st,'debate',now);
    case'debate':return fase(st,'voto',now);
    case'voto':{st.xz=xulga(st);if(st.xz.x)st.xz.inf=!!X(st,st.xz.x).inf;st.log.push({r:st.rolda,k:'x',...st.xz});return fase(st,'xuizo',now)}
    case'xuizo':{const g=contaInf(st);return g?remata(st,g,now):st.rolda>=st.roldas?remata(st,contaInf(st,1),now):fase(st,'noite',now)}}},
  peche(st){for(const x of st.xog)x.gana=(st.gana==='inf')===!!x.inf},
  bot(st,x){const a=st.xog.filter(y=>act(y)&&y!==x);if(!a.length)return;
    if(st.fase==='noite'){const san=a.filter(y=>!y.inf);x.vis=(x.inf&&san.length?pick(san):pick(a)).id;if(act(x)){x.usa=!x.inf&&x.kit>0&&Math.random()<.45;x.mata=st.mortes&&!!x.inf&&!x.mt&&Math.random()<.22;x.mord=!x.mata&&podeM(st,x)&&Math.random()<.8}}
    if(st.fase==='voto'&&act(x)){const pos=x.sabe.find(s=>s.inf&&act(X(st,s.x)));
      if(x.inf){const san=a.filter(y=>!y.inf);x.voto=san.length&&Math.random()<.7?pick(san).id:0}
      else x.voto=pos?pos.x:st.bvoz&&act(X(st,st.bvoz))&&Math.random()<.75?st.bvoz:(l=>l.length&&Math.random()<.4?pick(l):Math.random()<.12?pick(a).id:0)((st.pista||[]).flatMap(z=>z.l).filter(i=>i!==x.id&&act(X(st,i))))}
    if(st.fase==='debate'&&!x.inf){const pos=x.sabe.find(s=>s.inf&&act(X(st,s.x)));if(pos)st.bvoz=pos.x}}, // un bot san que deu positivo dío en voz alta
  vista(st,x,o,fin){o.hist=st.hist;o.xz=st.fase==='xuizo'||fin?st.xz:null;o.soltos=st.xog.filter(act).length;o.tope=tope(st);o.chea=chea(st);o.brando=!!st.brando;o.sonar=st.fase==='noite'?null:st.sonar||null;o.mortes=!!st.mortes;o.pista=st.fase==='noite'?null:st.pista;o.sinal=st.fase==='noite'?null:st.sinal;
    o.xog.forEach((p,i)=>{const y=st.xog[i];p.fora=y.fora||0;p.mto=y.mto||0;if(y.fora||fin)p.inf=!!y.inf;if(fin){p.orixe=!!y.orixe;p.cando=y.cando||0;p.gana=y.gana}});
    if(x)Object.assign(o.eu,{amu:st.amu===x.id,inf:!!x.inf,orixe:!!x.orixe,novo:x.cando===st.rolda&&st.fase!=='noite',kit:x.kit,sabe:x.sabe,vin:st.fase==='noite'?[]:x.vin,vis:x.vis,usa:x.usa,mord:x.mord,mata:x.mata,podeK:st.mortes&&!!x.inf&&!x.mt&&act(x),mto:x.mto||0,pode:act(x)&&podeM(st,x),viu:x.viu,voto:x.voto,fora:x.fora||0,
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
      st.partes.push(parte);st.log.push({r:st.rolda,k:'q',p:parte.map(z=>({n:z.n,d:z.d,s:z.sab}))});for(const x of st.xog)if(x.onde!=null)x.log.push({r:st.rolda,k:'q',s:x.onde,con:x.con});
      if(st.tema==='circo'){const l=parte.map((z,i)=>i).filter(i=>parte[i].n>0);if(l.length){const s=pick(l);st.foco={s,x:st.xog.filter(x=>act(x)&&x.onde===s).map(x=>x.id)}}}
      if(st.sist.every(z=>z.p>=z.need))return remata(st,'trip',now);
      if(st.tema==='presa'){const l=st.sist.map((z,i)=>i).filter(i=>st.sist[i].p>0&&st.sist[i].p<st.sist[i].need).sort((a,b)=>st.sist[b].p-st.sist[a].p);if(l.length){st.sist[l[0]].p--;st.fuga={s:l[0]}}}
      // se as reparacións van moi atrasadas, unha vez por partida chega un recambio para o sistema que peor está
      {const p=st.sist.reduce((a,z)=>a+z.p,0),t=st.sist.reduce((a,z)=>a+z.need,0);if(!st.axuda&&st.rolda>=2&&st.rolda<st.roldas&&p/t<.62*st.rolda/st.roldas){const s=st.sist.map((z,i)=>i).sort((a,b)=>(st.sist[b].need-st.sist[b].p)-(st.sist[a].need-st.sist[a].p))[0],z=st.sist[s],n=Math.min(z.need-z.p,Math.max(1,Math.round(t*.07)));z.p+=n;st.axuda={r:st.rolda,s,n}}}
      const g=contaSab(st);return g?remata(st,g,now):fase(st,'parte',now)}
    case'parte':return fase(st,'debate',now);
    case'debate':return fase(st,'voto',now);
    case'voto':{st.xz=xulga(st);if(st.xz.x)st.xz.sab=!!X(st,st.xz.x).sab;st.log.push({r:st.rolda,k:'x',...st.xz});return fase(st,'xuizo',now)}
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

// ---------- SUPERVIVENCIA: todo o grupo contra a illa. De día cadaquén escolle que facer; ao solpor alguén reparte a pota; de noite pasa o que pasa.
// Cartas de noite: 17 por lugar, cada unha co seu nome e debuxo (noites.js); aquí só o que fan. As que feren tócanlle a unha persoa de cada 5.
// 0 calma, 1 comida, 2 leña, 3 folgos | 4 xeada, 5 choiva, 6 vento, 7 ladróns, 8 febre, 9 perdidos, 10 picada, 11 pesadelo | 12 besta, 13 manda, 14 treboada, 15 diluvio, 16 derrube
// Constrúese con leña e material: 0 refuxio (3 prazas), 1 barricada (para un ataque), 2 cepo (1 de comida cada noite), 3 despensa (a comida non se perde).
// Obxectos: 0 lanza, 1 manta, 2 menciña, 3 mistos, 4 rede, 5 cantimplora, 6 botas, 7 machada, 8 trampa, 9 caixa estanca.
// 10-17: o obxecto propio de cada lugar (espello, corno, barca, mapa, vela, machete, raíz, radio), na orde de TEMAS.sup
// regras propias: balsa (banco de peixes), selva (explorar en grupo), planeta (a comida que sobra medra), apagon (trocar obxectos)
const N_OBX=10,FP={balsa:-.2,selva:-.15,planeta:0,apagon:-.15};
// arcón (st.arc): obxectos de todos. O que serve ao grupo serve tamén dende o arcón. De noite pódese roubar del e da pota.
const ten=(st,o)=>(st.arc||[]).includes(o)||st.xog.some(x=>!x.morto&&x.obx.includes(o)),precisas=st=>Math.ceil(st.xog.length*.6)-(ten(st,10)?1:0);
// Partida sen final fixo: st.roldas é o máximo. A carta de rescate vai barallada nas tres últimas noites (st.rescate, que a vista non conta ata que sae).
// O mazo vai en tres tramos, cada un coa súa proporción de noites boas, malas e moi malas; non repite carta ata que se acaban. A comida do día (0 escasa, 1 normal, 2 abundante) tamén.
const NIV=[[0,1,2,3],[4,5,6,7,8,9,10,11],[12,13,14,15,16]],PROP=[[.4,.45,.15],[.25,.45,.3],[.2,.4,.4]],PC=[[0,1,1,2,1,1],[0,1,2,1,1],[0,2,0,2,1]];
const mazo=r=>{const a=Math.round(r/3),q=[a,r-2*a,a],o={n:[],c:[]},ms=NIV.map(mix);
  q.forEach((k,i)=>{const m=[Math.round(k*PROP[i][0]),0,Math.round(k*PROP[i][2])];m[1]=k-m[0]-m[2];const l=[];m.forEach((c,z)=>{while(c-->0){if(!ms[z].length)ms[z]=mix(NIV[z]);l.push(ms[z].pop())}});o.n.push(...mix(l));let c=[];while(c.length<k)c.push(...mix(PC[i]));o.c.push(...c.slice(0,k))});return o};
// comida: 0-2 pequena (1), 3-4 mediana (2), 5 grande (3), 6 cura, 7 risco
const COMES=[[0,1,2,0,1,2,3,7,7,7],[0,0,1,1,2,2,3,3,4,4,4,5,6,7,7],[0,1,2,3,3,4,4,5,5,6,6,7]],VAL=[1,1,1,2,2,3,1,0];
// dureza segundo as noites e a xente (NS), sacada de simulacións: con 8 noites o grupo gaña dúas de cada tres veces, con 12 a metade, con 16 catro de cada dez
const DZ={8:[1.09,1,0.85,0.74,0.58,0.67],12:[0.76,0.87,0.67,0.63,0.52,0.5],16:[0.82,0.87,0.69,0.6,0.5,0.5]};
const DZE=[0,{8:[.4,.49,.57,.53,.54,.55],12:[.43,.51,.54,.55,.5,.53],16:[.5,.55,.58,.55,.49,.51]},{8:[.37,.47,.59,.51,.49,.57],12:[.38,.4,.42,.43,.38,.49],16:[.51,.44,.47,.45,.39,.47]}];
const DUR3=st=>{const n=st.xog.length,h=l=>{for(let i=1;i<6;i++)if(n<=NS[i])return l[i-1]+(l[i]-l[i-1])*(n-NS[i-1])/(NS[i]-NS[i-1]);return l[5]},r=lim(st.roldas,8,16),a=r<12?8:12;const Z=st.est?DZE[st.est]:DZ;if(M.DUF!=null)return M.DUF;return(h(Z[a])+(h(Z[a+4])-h(Z[a]))*(r-a)/4)*({selva:1.25,deserto:.7,illa:1.03,inverno:.96,apagon:.9}[st.tema]||1)*(st.un?1:1.03+.012*Math.min(st.xog.length,16))};
const LUME=c=>c===4?3:c===6||c===14?2:1,CUSTO=[[3,3],[1,1],[2,2],[3,3]],feridos=st=>Math.max(1,Math.round(st.xog.filter(vivo).length*(st.un?.2+.15*st.rolda/st.roldas:1)*(st.un?1:Math.min(.45,.2+.25*st.du))));
const topeC=(st,q)=>[Math.ceil(st.xog.length/6),st.k+1,st.k,1][q],podeC=(st,q)=>st.cons[q]<topeC(st,q)&&st.lena>=CUSTO[q][0]&&st.mat>=CUSTO[q][1];
const constr=(st,q)=>{st.lena-=CUSTO[q][0];st.mat-=CUSTO[q][1];st.cons[q]++;(st.obras=st.obras||[]).push({r:st.rolda,q})};
const metas=(r,e)=>({exp:Math.ceil(r*(e===1?.7:e?.55:.4)),dar:Math.ceil(r*.6),des:Math.ceil(r*.3)});
// comida que aguanta (x.dur, st.pdur, parte de x.com e st.pota); o demais é fresco e o que sobra tras cear estrágase
const DURA={illa:[0,6],inverno:[1,2,6],riada:[1,5,6],deserto:[0,1],balsa:[0,6],selva:[2,6],planeta:[1,6],apagon:[0,1,3,6]};
M.DURA=DURA;
const garda=(x,t)=>{x.hai=x.hai||[];if(!x.hai.includes(t))x.hai.push(t)};
const poC=(st,x,t,n)=>{garda(x,t);x.com+=n;if(DURA[st.tema].includes(t))x.dur+=VAL[t]};
const quitaC=(x,n)=>{const f=x.com-x.dur,k=Math.max(0,n-f);x.com-=n;x.dur-=k;return k}; // sae antes o fresco
const quitaP=st=>{st.pota--;st.pdur=Math.min(st.pdur,st.pota)};
const daP=(st,x,n)=>{st.pdur+=quitaC(x,n);st.pota+=n;x.dadas+=n;x.pon=(x.pon||0)+n};
// Tres xeitos de explorar (st.est), segundo o lugar: 0 repartirse (sabedes onde está todo), 1 á sorte (un só mazo), 2 descubrir (o mazo e, ademais, sitios que van aparecendo e se esgotan)
const MODO={illa:1,inverno:1,balsa:1,selva:2,deserto:2,planeta:2};M.MODO=MODO;
const cabeL=st=>Math.max(1,Math.ceil(st.xog.length/5));
// @servidor: vai ao ficheiro das táboas, para que caiba a subida
// levanta n cartas do mazo: comida, leña, un obxecto, algo que fere, un sitio novo ou nada
function levanta(st,x,n,nex,d,h){const l=[],A=st.comes?.[st.rolda-1]??1,viv=st.xog.filter(y=>!y.morto).length,u=st.du,a={cs:l,c:0},tem=o=>x.obx.includes(o);
  let mal=.1+.09*u;if(st.tema==='selva')mal=nex>=Math.max(3,Math.ceil(viv/2))?0:nex===1?mal*1.5:mal;
  for(let i=0;i<n&&!x.morto;i++){let q=Math.random();
    if(q<mal){if(tem(12))l.push({n:1});else if(h.gasta(x,6))l.push({bo:1});else{const c={f:h.pick([10,10,12])};if(tem(13)){x.com+=2;a.c+=2;c.c=2}l.push(c);h.dano(st,x,1,'exp',d)}continue}
    q=(q-mal)/(1-mal);const oc=st.est===2?['rui','len','pes'].filter(k=>!st.lug[k]):[],ps=oc.length?.13:0,po=st.un?.15:.09,pc=Math.max(.12,.56-.2*u),pl=.27-.03*u;
    if(q<ps){const k=h.pick(oc);st.lug[k]=k==='rui'?Math.max(2,Math.round(st.xog.length*.35)):Math.max(3,Math.round(st.xog.length*.7));st.nov.push({r:st.rolda,k,x:x.id});l.push({p:k});continue}
    q=(q-ps)/(1-ps);
    if(q<po){const o=st.un&&Math.random()<.5?h.pick([0,7]):Math.random()<.18?h.propio(st):h.rnd(10);x.obx.push(o);a.o=o;l.push({o})}
    else if(q<po+pc)l.push(h.come(st,x,h.pick(h.COMES[A]),a));
    else if(q<po+pc+pl){const c={l:2+(tem(7)?1:0)+(tem(15)?1:0),m:1};st.lena+=c.l;st.mat++;l.push(c)}
    else l.push({n:1})}
  return a}
// un sitio xa descuberto: seguro, pero caben poucas persoas e esgótase (e entón hai que volver atopalo)
function visita(st,k,l,h){const c=h.cabeL(st);h.mix(l).forEach((x,i)=>{if(i>=c||st.lug[k]<1){x.achou={cs:[{t0:1}],c:0};return}
  st.lug[k]--;const a=x.achou={cs:[],c:0};
  if(k==='len'){const z={l:2+(x.obx.includes(7)?1:0),m:1};st.lena+=z.l;st.mat++;a.cs.push(z)}
  else if(k==='pes')a.cs.push(h.come(st,x,h.pick([3,4]),a));
  else{const o=st.un&&Math.random()<.5?h.pick([0,7]):h.rnd(10);x.obx.push(o);a.o=o;a.cs.push({o})}});
  if(l.length&&st.lug[k]<1)st.esg.push({r:st.rolda,k})}
// @fin
const come=(st,x,t,a)=>{if(t===7&&x.seta)t=0;const n=VAL[t]+(t!==7&&x.obx.includes(4)?1:0)+(t!==7&&st.banco?1:0),c={t,c:n};
  // o pequeno e fresco non dá para compartir: cómese no momento e dá vida
  if(t<3&&!DURA[st.tema].includes(t)){garda(x,t);x.vid=Math.min(7,x.vid+n);return{t,c:0,s:n}}
  poC(st,x,t,n);a.c+=n;if(t===6&&x.vid<7){x.vid++;c.v=1}if(t===7)x.seta=true;return c};
const axud=()=>({gasta,dano,pick,mix,rnd,COMES,come,cabeL,propio:st=>10+TEMAS.sup.indexOf(st.tema)});
// con 1 vida tócache unha manía (só a ve quen a ten); con 2 ou máis, pasa. A 0 son voces: ás veces din a verdade
// @servidor
// o que xa saíu queda gastado (st.gas) e non volve ata que se acaba a súa bolsa (e entón as últimas aínda agardan); quen crea a sala trae o gastado das partidas de antes
// 0+ manías · 100+ cousas que facer · 200+ comidas que son o remedio · 300+ o que provoca a manía
function saca(st,b,l){const g=st.gas=st.gas||[];let q=l.filter(i=>!g.includes(b+i));if(!q.length){const u=g.filter(i=>l.includes(i-b)),v=u.slice(0,u.length-Math.floor(l.length/3));st.gas=g.filter(i=>!v.includes(i));q=v.map(i=>i-b)}const i=pick(q);st.gas.push(b+i);return i}
function sen(x){x.tol=x.tod=x.cu=x.hac=x.gd=x.ops=null;x.fix=false;x.tdi=0}
// x.cu, como se cura: 0 adiviñar que o provoca (x.tod) · 1 darlle o remedio do lugar (st.ant, unha comida) · 2 conseguir que faga algo (x.hac), que só sabe outra persoa (x.gd)
function tolea(st,f){const n=k=>[...Array(k).keys()];if(f==='dia'&&st.rolda===1){st.ant=saca(st,200,[0,1,2,3,4,7]);st.sei=false;st.non=mix([0,1,2,3,4,7].filter(t=>t!==st.ant)).slice(0,2);st.mcu=[]}
  for(const x of st.xog){if(x.morto||x.vid>1){sen(x);continue}if(f==='dia')x.tdi=(x.tdi||0)+1;
    const c=st.cartas[f==='escuro'?st.rolda:st.rolda-1];if(f==='dia'||x.tol==null)x.tov=Math.random()<.5&&c!=null?c:rnd(17);if(x.tol!=null)continue;
    const v=st.xog.filter(y=>!y.morto&&y!==x);x.tox=v.length?pick(v).id:null;x.ntol=(x.ntol||0)+1;if(!st.un){if(!st.mcu.length)st.mcu=mix([0,1,2]);x.cu=st.mcu.pop()}
    if(x.cu===0){x.tol=rnd(16);x.tod=saca(st,300,n(12));x.ops=mix([x.tod,...mix(n(12).filter(i=>i!==x.tod)).slice(0,5)])}
    else{x.tol=saca(st,0,n(38));if(x.cu===2)x.hac=saca(st,100,n(x.tol===10?8:15).filter(i=>i!=={8:6,13:13,14:5,31:14}[x.tol]))}}
  for(const x of st.xog)if(x.cu===2&&!st.xog.some(y=>y.id===x.gd&&!y.morto)){const v=st.xog.filter(y=>!y.morto&&y!==x),a=v.filter(y=>y.cu==null),b=a.filter(y=>!y.bot),l=b.length?b:a.length?a:v;x.gd=l.length?pick(l).id:null;x.fix=false}}
// de noite: quen coida adiviña ou dá a probar unha comida, e non dorme. O que se conseguiu durante o día tamén conta agora. Curarse dá 1 vida
function coida(st,d){d.cura=[];d.nada=[];for(const x of st.xog){x.cur=null;const n=x.noi;if(x.morto||n?.q!=='coidar')continue;x.desc=false;const y=st.xog.find(z=>z.id===n.o);if(!y||y.morto||y.tol==null)continue;
    const re=y.cu===1,ok=re?n.m===st.ant:y.tod===n.m;if(re){if(ok)st.sei=true;else if(!st.non.includes(n.m)){st.non.push(n.m);d.nada.push(n.m)}}x.cur={x:y.id,ok};
    if(ok){const c=d.cura.find(z=>z.x===y.id);c?c.de.push(x.id):d.cura.push({x:y.id,de:[x.id],...(re?{m:n.m}:{})})}}
  for(const y of st.xog)if(!y.morto&&y.cu===2&&y.fix)d.cura.push({x:y.id,de:[y.gd],h:y.hac});
  for(const c of d.cura){const y=st.xog.find(z=>z.id===c.x);y.vid++;sen(y)}}
function manA(st,x,a,d){const y=st.xog.find(z=>z.id===d.x||z.id===d.o);if(!y||y===x||y.morto||x.morto||y.tol==null)return'non';
  if(a==='fixo'){if(y.gd!==x.id||!['dia','achados','reparto'].includes(st.fase))return'non';y.fix=!y.fix;return null}
  if(!(y.cu===0?y.ops:y.cu===1?x.hai||[]:[]).includes(+d.m))return'non';x.noi={q:'coidar',o:y.id,m:+d.m};x.feito=true;return null}
function manB(st,x){if(st.un)return false;if(st.fase!=='reparto'){for(const y of st.xog)if(y.gd===x.id&&!y.fix&&Math.random()<.5)y.fix=true;return false}
  const t=(x.hai||[]).filter(i=>st.sei?i===st.ant:!st.non.includes(i)),lo=st.xog.filter(y=>y!==x&&!y.morto&&(y.cu===0||(y.cu===1&&t.length)));if(!lo.length||Math.random()>(x.desc?.15:.4))return false;
  const y=pick(lo);x.noi={q:'coidar',o:y.id,m:y.cu===1?pick(t):Math.random()<.45?y.tod:pick(y.ops)};return true}
function manV(st,x,o,fin){o.ant=st.sei||fin?st.ant:null;o.non=st.non||[];if(fin)o.gas=st.gas;
  o.xog.forEach((p,i)=>{const y=st.xog[i];p.tolo=!y.morto&&y.tol!=null?1:0;if(p.tolo){p.tdi=Math.max(1,y.tdi||0);p.cu=y.cu;if(y!==x&&y.cu===0)p.ops=y.ops;if(y.bot&&y.tod!=null)p.tv=y.tod}if(fin)p.ntol=y.ntol||0});
  if(x)Object.assign(o.eu,{tol:x.morto?null:x.tol,tod:x.tod,cu:x.cu,hai:x.hai||[],gds:x.morto?[]:st.xog.filter(y=>y.gd===x.id&&!y.morto).map(y=>({x:y.id,h:y.hac,fix:y.fix})),tdi:Math.max(1,x.tdi||0),cur:st.fase==='escuro'?x.cur:null,tox:x.tox,tov:x.tol===0?x.tov:null})}
// @fin
const vivo=x=>!x.morto,gasta=(x,o)=>{const i=x.obx.indexOf(o);if(i<0)return false;x.obx.splice(i,1);return true};
function dano(st,x,n,causa,d){if(x.morto)return;if(x.escudo&&n>0){n--;x.escudo=false;d.gardas.push(x.id)}if(n<=0)return;x.vid-=n;d.danos.push({x:x.id,n,c:causa});
  if(x.vid<=0){x.vid=0;x.morto=st.rolda;d.mortos.push(x.id);x.her={com:x.com,dur:x.dur,obx:x.obx,ex:causa==='exp'};x.com=x.dur=0;x.obx=[]}}
// o que levaba quen morre. Se explorou sen compañía, pérdese. Se non, alguén atopa o corpo antes ca ninguén (quen explorou con el; no campamento, mellor quen vixía):
// pode coller unha cousa ás agachadas; o demais queda á vista e vai ao común. Todo se sabe no paso seguinte, collese algo ou non.
// @servidor
function cad(st){for(const x of st.xog){const h=x.her;if(!h||h.vis)continue;h.vis=true;if(h.por)continue;let l=st.xog.filter(y=>!y.morto&&!st.xog.some(z=>z.her?.por===y.id));
  if(h.ex){h.solo=!st.xog.some(y=>y!==x&&y.que==='exp');l=l.filter(y=>y.que==='exp')}else{const g=l.filter(y=>y.noi?.q==='vixiar');if(g.length)l=g}
  if(!h.solo&&l.length&&(h.com||h.obx.length))h.por=pick(l).id}}
function legarT(st){for(const x of st.xog){const h=x.her,y=h?.por&&st.xog.find(z=>z.id===h.por);if(!h)continue;x.her=null;
  if(!h.solo){if(y&&!y.morto&&h.col!=null){y.nrou++;if(h.col==='com'){h.com--;if(h.dur>0){h.dur--;y.dur++}y.com++}else y.obx.push(h.obx.splice(h.obx.indexOf(h.col),1)[0])}
    st.pota+=h.com;st.pdur+=h.dur;st.arc.push(...h.obx)}
  st.leg.push({r:st.rolda,f:st.fase,x:x.id,...(h.solo?{solo:1}:{com:h.com,obx:h.obx})})}}
// @fin
// SÓ PODE QUEDAR UN: cada amencer hai menos prazas e quen menos vidas ten queda atrás; na última noite só hai unha. Atácase ás mans (1) ou con arma (2), hai pactos de dous, e quen vai perdendo escolle como segue a historia (a noite e o xiro do día seguinte).
// @servidor
function soUn(h){const{X,vivo,dano,pick,mix,remata}=h;
const ARMAS=[0,7,15],armado=x=>x.obx.some(o=>ARMAS.includes(o)),socio=(st,x)=>{const y=x.pac&&X(st,x.pac);return y&&vivo(y)&&y.pac===x.id?y:null};
// xiros: 1 abundancia, 2 escaseza, 3 tregua, 4 sen lúa (vixiar non serve), 5 cartas á vista, 6 unha arma no arcón, 7 a pota sortéase, 8 festín
const maioria=l=>{const c={};for(const i of l)c[i]=(c[i]||0)+1;const m=Math.max(...Object.values(c));return l.length?+pick(Object.keys(c).filter(k=>c[k]===m)):null};
const prazas=(st,r)=>Math.max(1,Math.round(1+(st.xog.length-1)*(1-(r-1)/Math.max(1,st.roldas-1))));
// quen queda atrás: menos vidas; se hai empate, menos comida gardada; se segue, sorte
function atras(st,d){const n=prazas(st,st.rolda),l=st.xog.filter(vivo).map(x=>({x,r:Math.random()})).sort((a,b)=>a.x.vid-b.x.vid||a.x.com-b.x.com||a.r-b.r),k=l.length-n;d.praz=n;if(k<1)return;
  const a=l[k-1].x,b=l[k].x;d.sorte=a.vid===b.vid&&a.com===b.com;d.atras=l.slice(0,k).map(z=>z.x.id);const e={...d,danos:[]};for(const z of l.slice(0,k))dano(st,z.x,z.x.vid+1,'atras',e)}
function acabaU(st,now){const v=st.xog.filter(vivo),l=(v.length?v:st.xog.filter(x=>x.morto===st.rolda)).map(x=>({x,r:Math.random()})),k=x=>[v.length?x.vid:x.vn||0,x.com,x.obx.length];
  l.sort((a,b)=>{const p=k(a.x),q=k(b.x);return q[0]-p[0]||q[1]-p[1]||q[2]-p[2]||a.r-b.r});st.sorte=l.length>1&&k(l[0].x).join()===k(l[1].x).join();st.quedan=v.length;return remata(st,l[0].x.id,now)}
function ataques(st,d){const l=mix(st.xog.filter(x=>vivo(x)&&x.noi?.q==='atacar')),gar=st.xog.filter(x=>vivo(x)&&x.noi?.q==='vixiar');d.atk=[];if(st.giro===3)return;
  for(const x of l){const y=X(st,x.noi.o);if(!y||!vivo(y)){x.at={x:x.noi.o,n:-1};continue}const s=socio(st,x)===y,z=socio(st,y);let n=(armado(x)?2:1)+(s?1:0);
    if(y.noi?.q==='vixiar'&&!s&&st.giro!==4){n=0;y.viu.push({x:x.id,atk:y.id})}else if(z&&z!==x&&z.noi?.q!=='atacar')n--;
    if(s)x.pac=y.pac=null;x.at={x:y.id,n};d.atk.push({x:y.id,n});
    const ve=st.giro===4?[]:gar.filter(g=>g!==y&&Math.random()<.7);if(vivo(y)&&n&&Math.random()<.35)ve.push(y);for(const g of new Set(ve))g.viu.push({x:x.id,atk:y.id});
    if(n){dano(st,y,n,'atk',d);if(y.morto&&(y.her.com||y.her.obx.length)&&!st.xog.some(q=>q.her?.por===x.id))y.her.por=x.id}}}
return{ARMAS,armado,socio,maioria,prazas,atras,acabaU,ataques}}
// @fin
const{ARMAS,armado,socio,maioria,prazas,atras,acabaU,ataques}=soUn({X,vivo,dano,pick,mix,remata});
G.sup={
  inicia(st){const n=st.xog.length;st.est=MODO[st.tema]||0;st.lug=st.est===2?{rui:0,len:0,pes:0}:null;st.nov=[];st.esg=[];const nf=3; // 2 vidas fixas e 3 fichas ao aire: cada cara, unha vida máis. Vese na pantalla de todos.
    st.xog.forEach(x=>{x.fl=Array.from({length:nf},()=>rnd(2));x.vid=2+x.fl.reduce((a,b)=>a+b,0);
      x.v0=x.vid;x.com=x.dur=0;x.obx=[];x.nrou=0;x.viu=[];x.her=null;x.nexp=0;x.ndes=0;x.dadas=0;x.tol=x.cu=x.gd=null;x.hai=[];x.ntol=0});
    const ms=mix([0,1,2,3,4,5,6,7,8,0,1,2,3,4,5,7,8,1,2,4]);st.xog.forEach((x,i)=>{x.mis=ms[i];if(x.mis===1)x.prot=pick(st.xog.filter(y=>y!==x)).id;if(st.un)x.mis=x.prot=null;x.apo=x.pac=x.at=x.xi=null});st.giro=st.xg=0;st.gob=null;st.opN=st.opG=[];
    st.pota=Math.max(1,azar(n*(.8+(FP[st.tema]||0))));st.pdur=st.pota;st.arc=[];st.arl=[];st.leg=[];st.du=st.un?.7:DUR3(st);st.mat=0;st.cons=[0,0,0,0];st.obras=[];st.axuda=null;st.banco=false;st.lena=st.k=Math.max(1,Math.round(n/(n>9?3.5:4)));{const z=mazo(st.roldas);st.cartas=z.n;st.outra=z.n.map((c,i)=>n>7&&i&&Math.random()<(n>13?.65:n>8?.45:.35)?pick([10,12,13].filter(q=>q!==c)):null);st.comes=z.c;st.rescate=st.un?st.roldas:st.roldas-rnd(3)}if(st.un)st.outra=st.cartas.map((c,i)=>i&&Math.random()<.15+.4*i/st.roldas?pick([8,9,10,12,13].filter(q=>q!==c)):null);st.xefe=rnd(n);st.diario=[];st.rac=null},
  entra(st,f){
    if(f==='achados'||f==='escuro')cad(st);
    if(f!=='dia'&&f!=='papeis')tolea(st,f);
    if(st.un&&f==='escuro'){const m=st.xog.filter(x=>!vivo(x)),v=mix(st.xog.filter(vivo)).sort((a,b)=>a.vid-b.vid);st.gob=(m.length?m:v.slice(0,1)).map(x=>x.id);st.opG=mix([1,2,3,4,5,6,7,8].filter(g=>g!==st.giro)).slice(0,3);for(const x of st.xog)x.xi=null}
    if(f==='dia'){st.rolda++;st.banco=st.tema==='balsa'&&Math.random()<(st.xog.length>7?.16:.3);if(ten(st,16))st.lena++;st.aug=false;st.rac=null;for(const x of st.xog){x.que=null;x.gar=null;x.achou=null;x.pub=null;x.seta=false;x.noi=null;x.di=null;x.pon=0;x.viu=[];x.roubo=null;x.pod=0;x.esc=x.at=null;x.nc=0}tolea(st,f);
      if(st.un){st.giro=st.xg||0;st.xg=0;const g=st.giro,n=st.xog.filter(vivo).length;if(g===1)st.comes[st.rolda-1]=2;if(g===2)st.comes[st.rolda-1]=0;if(g===6)st.arc.push(pick([0,7]));if(g===8)st.pota+=Math.ceil(n*.6);st.opN=NIV.map(pick)}
      // se cae moita xente e non hai que comer, unha vez por partida aparece comida
      {const v=st.xog.filter(vivo).length;if(!st.un&&!st.axuda&&st.rolda>=3&&v<st.xog.length*.8&&st.pota<v*.6){const c=Math.ceil(v*.6);st.pota+=c;st.axuda={r:st.rolda,n:c}}}
      const n=st.xog.length;for(let i=1;i<=n;i++){const j=(st.xefe+i)%n;if(vivo(st.xog[j])){st.xefe=j;break}}}},
  toca:(st,x)=>st.fase==='dia'?true:st.fase==='reparto'?vivo(x):true,
  acc(st,x,a,d){
    if(a==='facer'&&st.fase==='dia'){
      if(vivo(x)){if(st.est){if(d.que==='exp')x.nc=lim(d.n||1,1,Math.min(3,x.vid));else if(d.que!=='des'&&!(st.lug&&st.lug[d.que]>0))return'non'}else if(!['exp','len','pes','des'].includes(d.que))return'non';x.que=d.que}
      else if(st.un){const c=+d.x;if(!st.opN.includes(c))return'non';x.que='esc';x.esc=c}
      else if(d.que==='aug')x.que='aug';else{const y=X(st,d.x);if(!y||!vivo(y))return'non';x.que='gar';x.gar=y.id}
      x.feito=true;return null}
    if(st.un&&a==='apostar'){const y=X(st,d.x);if(vivo(x)||x.apo||!y||!vivo(y))return'non';x.apo=y.id;return null}
    if(st.un&&a==='xiro'){if(st.fase!=='escuro'||!st.gob?.includes(x.id)||!st.opG.includes(+d.g))return'non';x.xi=+d.g;return null}
    if(st.un&&a==='pactar'){const y=d.x&&X(st,d.x);if(st.fase!=='achados'||!vivo(x)||(d.x&&(!y||y===x||!vivo(y))))return'non';x.pac=y?y.id:null;return null}
    if(a==='fixo')return manA(st,x,a,d);
    if(a==='corpo'){const h=st.xog.find(y=>y.her?.por===x.id)?.her;if(!h||!vivo(x))return'non';if(d.o==null){h.col=null;return null}const o=d.o==='com'?'com':+d.o;if(o==='com'?h.com<1:!h.obx.includes(o))return'non';h.col=o;return null}
    if(!['achados','reparto'].includes(st.fase)||!vivo(x))return'non';
    if(a==='seta'){if(!x.seta||!x.achou)return'non';x.seta=false;if(!d.come){x.achou.sr=0;return null}
      if(Math.random()<.5){x.vid=Math.min(7,x.vid+1);x.com+=2;x.achou.sr=1}else{x.achou.sr=2;dano(st,x,1,'seta',st.dia),cad(st);
        if(x.morto&&st.xog[st.xefe]===x){const n=st.xog.length;for(let i=1;i<=n;i++){const j=(st.xefe+i)%n;if(vivo(st.xog[j])){st.xefe=j;break}}}}
      st.setas=(st.setas||[]).concat({r:st.rolda,x:x.id,b:x.achou.sr===1});return null}
    if(a==='pota'){const n=lim(d.n,1,20);if(x.com<n)return'non';daP(st,x,n);return null}
    if(a==='dicir2'&&st.fase==='achados'){const k=+d.k;if(![0,1,2].includes(k))return'non';x.di=k;return null}
    if(a==='arcon'&&st.fase==='achados'){const i=x.obx.indexOf(+d.o);if(i<0)return'non';st.arc.push(x.obx.splice(i,1)[0]);st.arl.push({r:st.rolda,x:x.id,o:+d.o,k:'p'});return null}
    if(a==='coller'&&st.fase==='achados'){const i=st.arc.indexOf(+d.o);if(i<0)return'tarde';x.obx.push(st.arc.splice(i,1)[0]);st.arl.push({r:st.rolda,x:x.id,o:+d.o,k:'c'});return null}
    if(a==='noite'&&st.fase==='reparto'&&st.xog[st.xefe]!==x){if(st.un&&d.q==='atacar'){const y=X(st,d.o);if(st.giro===3||!y||y===x||!vivo(y))return'non';x.noi={q:'atacar',o:y.id};x.feito=true;return null}if(d.q==='coidar')return manA(st,x,a,d);if(!['durmir','vixiar','roubar'].includes(d.q)||(d.q==='roubar'&&d.o!=='com'&&!st.arc.includes(+d.o)))return'non';x.noi={q:d.q,o:d.q==='roubar'?(d.o==='com'?'com':+d.o):null};x.feito=true;return null}
    if(a==='dar'){const y=X(st,d.x),i=x.obx.indexOf(+d.o);if(!y||!vivo(y)||y===x||i<0)return'non';x.obx.splice(i,1);y.obx.push(+d.o);return null}
    if(a==='trocar'&&st.tema==='apagon'){const i=x.obx.indexOf(+d.o);if(i<0)return'non';x.obx.splice(i,1);st.pota+=2;st.trocos=(st.trocos||0)+1;return null}
    if(a==='curar'){const y=X(st,d.x),i=x.obx.indexOf(2),j=st.arc.indexOf(2);if(!y||!vivo(y)||(i<0&&j<0))return'non';if(i>=0)x.obx.splice(i,1);else st.arc.splice(j,1);y.vid=Math.min(7,y.vid+2);st.curas=(st.curas||[]).concat({r:st.rolda,de:x.id,a:y.id});return null}
    if(a==='construir'&&st.fase==='reparto'&&st.xog[st.xefe]===x){const q=+d.q;if(![0,1,2,3].includes(q)||!podeC(st,q))return'non';constr(st,q);return null}
    if(a==='racions'&&st.fase==='reparto'&&st.xog[st.xefe]===x){st.rac=[...new Set(Array.isArray(d.ids)?d.ids:[])].filter(i=>X(st,i)&&vivo(X(st,i))).slice(0,st.pota);x.feito=true;return null}
    return'non'},
  sae(st,now){switch(st.fase){
    case'papeis':return fase(st,'dia',now);
    case'dia':{const d={danos:[],mortos:[],gardas:[]},nex=st.xog.filter(x=>vivo(x)&&x.que==='exp').length,mal=(st.tema==='selva'?(nex>=Math.max(3,Math.ceil(st.xog.filter(vivo).length/2))?2:nex===1?.5:.68):.72)-.15*st.du;
      if(st.un){for(const x of st.xog)x.vn=x.vid;const c=maioria(st.xog.filter(x=>x.que==='esc').map(x=>x.esc));if(c!=null){st.cartas[st.rolda-1]=c;st.elix=st.rolda}}
      for(const x of st.xog){if(!vivo(x)){if(x.que==='aug')st.aug=true;if(x.que==='gar'&&X(st,x.gar))X(st,x.gar).escudo=true;continue}
        x.pub=x.que;const r=Math.random();
        if(st.est&&x.que&&x.que!=='des'){if(x.que==='exp'){x.nexp++;x.vid-=Math.max(0,x.nc-1);x.achou=levanta(st,x,x.nc,nex,d,axud())}continue}
        if(x.que==='exp'){x.nexp++;if(x.obx.includes(15))st.lena++;if(r>=mal&&!x.obx.includes(12)){if(x.obx.includes(13))x.com+=2;if(gasta(x,6))x.achou={bo:1};else{x.achou={f:1,c:x.obx.includes(13)?2:0};dano(st,x,1,'exp',d)}}
          else if(r<.36){const t=r<.13?5:3+rnd(2);poC(st,x,t,VAL[t]);x.achou={c:VAL[t],t}}else if(r<(st.un?.6:.52)){const o=st.un&&Math.random()<.5?pick([0,7]):Math.random()<.18?10+TEMAS.sup.indexOf(st.tema):rnd(N_OBX);x.obx.push(o);x.achou={o}}else{x.com++;st.lena++;st.mat+=2;x.achou={c:1,l:1,m:2}}}
        else if(x.que==='len'){const n=x.obx.includes(7)?3:2;st.lena+=n;st.mat++;x.achou={l:n,m:1}}
        else if(x.que==='pes'){const t=Math.random()<.8*st.du+(st.un?.35*st.rolda/st.roldas:0)?pick([0,1,2,7]):pick(COMES[st.comes?.[st.rolda-1]??1]),n=VAL[t]+(x.obx.includes(4)?1:0)+(st.banco?1:0);poC(st,x,t,n);x.achou={c:n,t};
          if(t===6&&x.vid<7){x.vid++;x.achou.v=1}if(t===7)x.seta=true}
        else if(x.que==='des'){x.ndes++;x.desc=true;x.achou={d:1}}else x.achou={}}
      if(st.est===2)for(const k of['rui','len','pes'])visita(st,k,st.xog.filter(x=>vivo(x)&&x.que===k),axud());
      st.log.push({r:st.rolda,k:'d',l:st.xog.filter(x=>x.que).map(x=>[x.id,x.que])});for(const x of st.xog)if(x.achou)x.log.push({r:st.rolda,k:'d',que:x.que,a:x.achou});
      st.dia=d;if(ten(st,17))st.aug=true;if(st.un&&st.xog.filter(vivo).length<2)return acabaU(st,now);return st.xog.some(vivo)?fase(st,'achados',now):remata(st,false,now)}
    case'achados':legarT(st);if(st.un&&st.xog.filter(vivo).length<2)return acabaU(st,now);return fase(st,'reparto',now);
    case'reparto':{const v=st.xog.filter(vivo),c=st.cartas[st.rolda-1],d={r:st.rolda,c,danos:[],mortos:[],gardas:[],caza:false,perde:0};
      // de noite, antes de cear: roubos. Todos ven que falta; quen foi, só quen vixía (7 de cada 10) ou, ás veces, alguén que esperta
      const rou=mix(v.filter(x=>x.noi?.q==='roubar')),gar=v.filter(x=>x.noi?.q==='vixiar');d.falta={c:0,o:[]};
      for(const x of rou){const o=x.noi.o;if(o==='com'){if(st.pota<1){x.roubo={n:1};continue}st.pota--;if(st.pdur>0){st.pdur--;x.dur++}x.com++;x.roubo={c:1};d.falta.c++}
        else{const i=st.arc.indexOf(o);if(i<0){x.roubo={n:1};continue}x.obx.push(st.arc.splice(i,1)[0]);x.roubo={o};d.falta.o.push(o)}
        x.nrou++;const ve=gar.filter(()=>Math.random()<.7),du=v.filter(y=>y!==x&&y.noi?.q!=='vixiar');if(du.length&&Math.random()<.3)ve.push(pick(du));for(const y of ve)y.viu.push({x:x.id,...x.roubo})}
      if(!st.un)coida(st,d);
      if(st.giro===4)for(const x of gar)x.viu=[];for(const x of gar)x.desc=false;if(st.un){for(const x of st.xog)x.vn=x.vid;if(st.giro===7)st.rac=mix(v).slice(0,st.pota).map(x=>x.id);if(st.elix===st.rolda)d.elix=true}
      if(!st.rac)st.rac=[...v].sort((a,b)=>(a.com>0)-(b.com>0)||a.vid-b.vid).slice(0,st.pota).map(x=>x.id);
      d.rac=[];
      for(const x of v){let comeu=false;if(st.rac.includes(x.id)&&st.pota>0){quitaP(st);d.rac.push(x.id);comeu=true}else if(x.com>0){quitaC(x,1);comeu=true}
        if(comeu){if(x.desc||(st.est&&x.nc>1))x.vid=Math.min(7,x.vid+1)}else if(gasta(x,5))d.auga=(d.auga||[]).concat(x.id);else dano(st,x,1,'fame',d);x.desc=false}
      if(!st.cons[3]){d.pod=st.pota-st.pdur;st.pota=st.pdur}
      for(const x of st.xog){x.pod=x.com-x.dur;x.com=x.dur}
      if(st.un)ataques(st,d);else for(const x of st.xog)if(vivo(x)&&x.tol!=null&&x.vid===1&&x.tdi>=3)dano(st,x,1,'tolo',d); // á terceira noite sen cura, vaise
      const pop=st.xog.filter(vivo).length,nv=feridos(st),fr=st.xog.filter(vivo).sort((a,b)=>a.vid-b.vid),den=new Set(fr.slice(0,st.cons[0]*3).map(x=>x.id)); // no refuxio dormen os que teñen menos vidas
      d.nv=nv;d.den=[...den];
      if(c===1){d.mais=Math.ceil(pop*.5);st.pota+=d.mais}
      if(c===2){d.mais=2*st.k;st.lena+=d.mais}
      if(c===3){d.sans=fr.slice(0,nv).map(x=>{x.vid=Math.min(7,x.vid+1);return x.id})}
      if(c===5)st.lena=Math.max(0,st.lena-2*st.k);
      if(c===14||c===7){if(st.cons[3]||ten(st,9))d.caixa=true;else{d.perde=Math.ceil(st.pota/(c===14?2:3));st.pota-=d.perde;st.pdur=Math.min(st.pdur,st.pota)}}
      if(c===15){d.w=0;d.lume=false;st.lena=Math.floor(st.lena/2)}
      else{const w=Math.max(0,LUME(c)*st.k-(ten(st,3)?1:0));d.w=w;d.lume=st.lena>=w;st.lena=d.lume?st.lena-w:0}
      if(!d.lume)for(const x of fr)if(vivo(x)&&!den.has(x.id)&&!x.obx.includes(1))dano(st,x,1,'frio',d);
      const fire=(l,n,k,besta)=>{for(const y of mix(l).slice(0,k)){if(!vivo(y))continue;if(besta&&y.obx.includes(0)){d.caza=(d.caza||[]).concat(y.id);y.com+=2;continue}if(besta&&st.cons[1]>0){st.cons[1]--;d.barr=(d.barr||0)+1;continue}if(besta&&st.arc.includes(0)){st.arc.splice(st.arc.indexOf(0),1);d.arl=(d.arl||0)+1;continue}dano(st,y,besta&&n>1&&ten(st,11)?n-1:n,'carta',d)}},
        vv=st.xog.filter(vivo),ex=vv.filter(x=>x.pub==='exp');
      const c2=st.outra[st.rolda-1];if(c2!=null)d.c2=c2; // con 8 persoas ou máis, algunhas noites veñen dous perigos
      for(const q of[c,c2]){
      if(q===8||(q===11&&!d.lume))fire(vv,1,nv);
      if(q===9)fire(ex,1,nv);
      if(q===10)fire(ex.length>=nv?ex:vv,1,nv,1);
      if(q===12)fire(ex.length>=nv?ex:vv,2,nv,1);
      if(q===13)fire(vv,1,d.lume?nv:nv*2,1);
      }
      if(c===16){if(st.cons[0]){st.cons[0]--;d.cae=true}else fire(vv,1,nv)}
      if((c===5||c===14||c===15)&&ten(st,14)){st.pota+=2;d.vela=true}
      if(st.cons[2]){st.pota+=st.cons[2];d.cepo=st.cons[2]}
      if(st.tema==='planeta'&&st.pota>0){st.pota++;d.medra=true}
      if(ten(st,8)){st.pota++;d.trampa=true}
      for(const x of st.xog)x.escudo=false;if(st.un)atras(st,d);st.diario.push(d);st.log.push({r:st.rolda,k:'e',c,x:st.xog[st.xefe].id,rac:d.rac,lume:d.lume,mortos:d.mortos});return fase(st,'escuro',now)}
    case'escuro':{legarT(st);const v=st.xog.filter(vivo).length;if(st.un){if(v<2||st.rolda>=st.rescate)return acabaU(st,now);st.xg=maioria(st.xog.filter(x=>x.xi).map(x=>x.xi))||0;return fase(st,'dia',now)}return!v?remata(st,false,now):st.rolda>=(st.rescate||st.roldas)?remata(st,v>=precisas(st),now):fase(st,'dia',now)}}},
  peche(st){if(st.un){for(const x of st.xog){x.acerta=!!x.apo&&x.apo===st.gana;x.gana=x.id===st.gana}return}for(const x of st.xog){const v=vivo(x);
    x.cumpre=[x.com>=2,X(st,x.prot)&&vivo(X(st,x.prot)),v&&x.nexp>=metas(st.roldas,st.est).exp,x.vid>=5,x.obx.length>=2,x.dadas>=metas(st.roldas,st.est).dar,!v&&x.morto<st.rolda&&!!st.gana,v&&x.ndes>=metas(st.roldas,st.est).des,x.nrou>=2][x.mis]?1:0;x.gana=!!st.gana}},
  bot(st,x){
    if(st.un){const v=st.xog.filter(y=>vivo(y)&&y!==x),fz=y=>y.vid+Math.random()*2;
      if(!vivo(x)&&!x.apo&&v.length)x.apo=[...v].sort((a,b)=>fz(b)-fz(a))[0].id;
      if(st.fase==='escuro'&&st.gob?.includes(x.id))x.xi=pick(st.opG);
      if(st.fase==='dia'&&!vivo(x)){x.que='esc';x.esc=pick(st.opN);return}
      if(st.fase==='achados'&&vivo(x)&&v.length>1&&!socio(st,x)&&Math.random()<.5){const p=v.filter(y=>y.pac===x.id);x.pac=(p.length?pick(p):pick(v)).id}
      if(st.fase==='reparto'&&st.xog[st.xefe]!==x&&st.giro!==3&&v.length&&Math.random()<(armado(x)?1:.6)*(.1+.5*st.rolda/st.roldas+(v.length<4?.2:0))){const s=socio(st,x),l=v.filter(y=>y!==s);x.noi={q:'atacar',o:(l.length?[...l].sort((a,b)=>fz(b)-fz(a))[0]:v[0]).id};return}}
    {const h=vivo(x)&&st.xog.find(y=>y.her?.por===x.id)?.her;if(h&&Math.random()<([4,8].includes(x.mis)?.6:.12))h.col=h.obx.length?pick(h.obx):'com'}
    if(st.fase==='dia'){if(!vivo(x)){const v=st.xog.filter(vivo);if(Math.random()<.4||!v.length)x.que='aug';else{x.que='gar';x.gar=[...v].sort((a,b)=>a.vid-b.vid)[0].id}return}
      const v=st.xog.filter(vivo),m=v.length,com=v.reduce((a,y)=>a+y.com,st.pota),A=st.comes?.[st.rolda-1],w=[['exp',1.1],['pes',com<m?2.2+(A===2?1:A===0?-.8:0):.7],['len',st.lena<3*st.k?1.6:st.mat<3?.8:.25],['des',x.vid<=2?1.8:x.vid<=3?.5:.05]];
      if(st.est){const a=com>=m&&st.lena>=2*st.k,L=st.lug?Object.keys(st.lug).filter(k=>st.lug[k]>0):[];
        if(Math.random()<(x.vid<=1?.75:x.vid===2?.4:x.vid===3?.12:.03)){x.que='des';return}
        if(L.length&&Math.random()<cabeL(st)*L.length/m*1.1){const f=L.filter(k=>k==='pes'?com<m*1.3:k==='len'?st.lena<3*st.k:true);if(f.length){x.que=pick(f);return}}
        x.que='exp';x.nc=x.vid>=4&&!a?(Math.random()<.3?3:2):x.vid>=3?(Math.random()<.75?2:1):x.vid===2&&Math.random()<.35?2:1;return}
      if(x.vid<=2)w[0][1]=.1;let r=Math.random()*w.reduce((a,z)=>a+z[1],0);x.que=w.find(z=>(r-=z[1])<=0)?.[0]||'pes'}
    if(st.fase==='achados'&&vivo(x)){manB(st,x);if(x.seta){x.seta=false;if(x.vid>=3||(x.vid===1&&x.com+st.pota<1)){if(Math.random()<.5){x.vid=Math.min(7,x.vid+1);x.com+=2;x.achou.sr=1}else{x.achou.sr=2;dano(st,x,1,'seta',st.dia),cad(st)}st.setas=(st.setas||[]).concat({r:st.rolda,x:x.id,b:x.achou.sr===1})}else x.achou.sr=0}if(!vivo(x))return;const g=x.mis===0?x.com-Math.min(2,x.dur):Math.random()<(st.un?.6:.12)?Math.max(0,x.com-1):x.com;if(g>0)daP(st,x,g);const ga=x.com>0;if(x.mis!==4)for(const o of[...x.obx])if(!(st.un&&(ARMAS.includes(o)||Math.random()<.5))&&[0,2,3,8,9,10,11,14,16,17].includes(o)&&Math.random()<.5){x.obx.splice(x.obx.indexOf(o),1);st.arc.push(o);st.arl.push({r:st.rolda,x:x.id,o,k:'p'})}
      if(['exp','pes','rui'].includes(x.pub))x.di=x.pon?1:ga?(Math.random()<.6?0:1):x.achou?.o!=null&&x.obx.includes(x.achou.o)?(Math.random()<.5?0:2):x.achou?.c?1:0;
      if(ten(st,2)&&(x.obx.includes(2)||st.arc.includes(2))){const m=[...st.xog.filter(vivo)].sort((a,b)=>a.vid-b.vid)[0];if(m.vid<=2){const l=x.obx.includes(2)?x.obx:st.arc;l.splice(l.indexOf(2),1);m.vid+=2;st.curas=(st.curas||[]).concat({r:st.rolda,de:x.id,a:m.id})}}
      if(st.tema==='apagon'&&st.pota<st.xog.filter(vivo).length){const i=x.obx.findIndex(o=>[0,4,5,7,9,17].includes(o));if(i>=0&&Math.random()<.6){x.obx.splice(i,1);st.pota+=2}}}
    if(st.fase==='reparto'&&st.xog[st.xefe]!==x){if(manB(st,x))return;const q=Math.random(),pr=x.mis===8&&x.nrou<2?.3:x.mis===4&&st.arc.length&&x.obx.length<2?.2:x.vid<=2&&x.com<1?.12:.03;
      x.noi=q<pr?{q:'roubar',o:st.arc.length&&(x.mis===4||x.mis===8&&Math.random()<.5)?pick(st.arc):'com'}:{q:q>.82&&!x.desc?'vixiar':'durmir',o:null}}
    if(st.fase==='reparto'&&st.xog[st.xefe]===x){const m=st.xog.filter(vivo).length;for(const q of[3,0,1,2,0,1])if(podeC(st,q)&&st.lena-CUSTO[q][0]>=st.k*(q===0?1:2)&&!(q===0&&st.cons[0]*3>=m))constr(st,q);st.rac=st.xog.filter(vivo).sort((a,b)=>(a.com>0)-(b.com>0)||a.vid-b.vid).slice(0,st.pota).map(y=>y.id)}},
  vista(st,x,o,fin){const sol=['achados','reparto','escuro'].includes(st.fase)||fin;
    Object.assign(o,{est:st.est||0,lug:st.lug,cabe:cabeL(st),nov:(st.nov||[]).filter(z=>z.r===st.rolda),esg:(st.esg||[]).filter(z=>z.r===st.rolda),un:!!st.un,praz:st.un?prazas(st,Math.max(1,st.rolda)):0,giro:st.giro||0,gob:st.un&&st.fase==='escuro'?st.gob:null,elix:st.elix===st.rolda,...(fin&&st.un?{sorte:!!st.sorte,quedan:st.quedan}:{}),come:st.comes?.[st.rolda-1]??1,chega:(st.fase==='escuro'||fin)&&st.rolda>=(st.rescate||st.roldas),banco:!!st.banco,pota:st.pota,lena:st.lena,k:st.k,xefe:st.xog[st.xefe]?.id,aug:st.aug&&st.fase!=='dia'&&st.fase!=='papeis'?st.cartas[st.rolda-1]:null,aug2:st.aug&&st.fase!=='dia'&&st.fase!=='papeis'?st.outra[st.rolda-1]:null,frio:3*st.k,arc:st.arc,leg:st.leg.filter(z=>st.fase==='reparto'?z.f==='achados'&&z.r===st.rolda:st.fase==='dia'&&z.f==='escuro'&&z.r===st.rolda-1),arl:st.arl.filter(z=>z.r===st.rolda),pfres:st.pota-st.pdur,mat:st.mat,cons:st.cons,custo:CUSTO,pode:[0,1,2,3].map(q=>podeC(st,q)),tope:[0,1,2,3].map(q=>st.cons[q]>=topeC(st,q)),nv:feridos(st),obras:(st.obras||[]).filter(z=>z.r===st.rolda).map(z=>z.q),metas:metas(st.roldas,st.est),
      diario:st.fase==='escuro'||fin?st.diario[st.diario.length-1]||null:null,dia:sol?st.dia:null,rac:st.rac,curas:(st.curas||[]).filter(c=>c.r===st.rolda),setas:(st.setas||[]).filter(c=>c.r===st.rolda),nf:st.xog[0]?.fl?.length||0});
    o.xog.forEach((p,i)=>{const y=st.xog[i];p.vid=y.vid;p.morto=y.morto||0;p.fl=y.fl;p.v0=y.v0;if(sol&&vivo(y)){p.di=y.di;p.pon=y.pon||0}p.que=sol&&vivo(y)?y.pub:null;p.nc=p.que==='exp'?y.nc:0;if(sol&&st.giro===5&&vivo(y)&&y.achou){const h=y.achou;p.ach=h.cs?{cs:h.cs}:{t:h.t,o:h.o,c:h.c,l:h.l,f:h.f}}if(fin){p.mis=y.mis;p.prot=y.prot;p.cumpre=y.cumpre;p.com=y.com;p.obx=y.obx;p.nrou=y.nrou;p.apo=y.apo;p.acerta=y.acerta;p.gana=y.gana}});
    manV(st,x,o,fin);if(x)Object.assign(o.eu,{nc:x.nc,vid:x.vid,v0:x.v0,com:x.com,dur:x.dur,corpo:(z=>z&&{x:z.id,com:z.her.com,obx:z.her.obx,col:z.her.col??null})(vivo(x)&&st.xog.find(y=>y.her?.por===x.id)),noi:x.noi,di:x.di,pod:x.pod,...(st.fase==='escuro'?{viu:x.viu,roubo:x.roubo,at:x.at}:{}),...(st.un?{apo:x.apo,pac:x.pac,soc:socio(st,x)?.id||null,pro:vivo(x)?st.xog.filter(y=>vivo(y)&&y.pac===x.id&&x.pac!==y.id).map(y=>y.id):[],arma:armado(x),opN:vivo(x)?[]:st.opN,esc:x.esc,opG:st.fase==='escuro'&&st.gob?.includes(x.id)?st.opG:[],xi:x.xi}:{}),obx:x.obx,mis:x.mis,prot:x.prot,que:x.que,gar:x.gar,achou:sol?x.achou:null,seta:!!x.seta,fl:x.fl,morto:x.morto||0})}};

// ---------- o común: sala de espera, reloxo, xente simulada e vista
function accion(st,t,a,d,now){const x=eu(st,t);if(!x)return'quen';const host=st.xog[0]===x,g=G[st.xogo];d=d||{};
  if(st.pausa&&a!=='pausa')return'pausa';
  switch(a){
  case'iniciar':{if(!host||st.fase!=='lobby')return'non';if(st.xog.length<4)return'poucos';const ps=M.repXente();st.xog.forEach((y,i)=>y.p=ps[i]);st.rolda=0;st.med=0;st.chat=[];st.log=[];st.np=(st.np||0)+1;for(const y of st.xog)y.log=[];g.inicia(st,now);
    if(d.intro){st.fase='intro';st.t0=now;st.fin=now+lim(d.intro,8,150)*S;for(const y of st.xog)y.feito=!!y.bot}else fase(st,'papeis',now);return null}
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
  for(const x of st.xog)if(x.bot&&!x.feito&&now>=x.pb){if(st.fase!=='medio'&&g.toca(st,x))g.bot(st,x,now);x.feito=true;c=true}
  const q=['intro','regras','medio'].includes(st.fase)?st.xog:st.xog.filter(x=>g.toca(st,x));
  if(q.length&&q.every(x=>x.feito)&&st.fin-now>2.5*S){st.fin=now+(st.fase==='debate'?1:2)*S;c=true}
  if(st.fin<=now){if(st.fase==='intro')fase(st,'regras',now);else if(st.fase==='regras')fase(st,'papeis',now);else if(st.fase==='medio')fase(st,PRIMEIRA[st.xogo],now);else g.sae(st,now);c=true}
  return c}
function vista(st,t,now){const x=eu(st,t),fin=st.fase==='fin',g=G[st.xogo];
  const o={xogo:st.xogo,tema:st.tema,cod:st.cod,fase:st.fase,rolda:st.rolda,roldas:st.roldas,fin:st.fin,t0:st.t0,pausa:st.pausa,agora:now,un:!!st.un,mortes:!!st.mortes,prox:st.pausa?0:st.fin,gana:fin?st.gana:undefined,
    xog:st.xog.map(y=>({id:y.id,nome:y.nome,bot:y.bot,p:y.p,feito:!!y.feito})),chat:(st.chat||[]).slice(-14),axuda:st.axuda&&st.axuda.r===st.rolda?st.axuda:null};
  if(x)o.eu={id:x.id,host:st.xog[0]===x,p:x.p,feito:!!x.feito};
  o.np=st.np||0;if(st.fase!=='lobby'&&st.fase!=='intro'&&st.fase!=='regras'){o.log=st.log||[];if(x)o.eu.log=x.log||[]}
  if(st.fase!=='lobby'&&st.fase!=='intro'&&st.fase!=='regras')g.vista(st,x,o,fin);
  return o}

const v0={novo:M.novo,unir:M.unir,accion:M.accion,tick:M.tick,vista:M.vista};
// Quen organiza sen xogar: crea a sala sen entrar nela. Co seu código manda (empezar, pausa, seguinte) e ve só o público.
const HOSTA=['iniciar','pausa','seguinte','mais','bots','botar','outra','historia'];
M.novo=(o,now)=>{const st=o&&G[o.xogo]?novo(o,now):v0.novo(o,now);if(o&&(o.org===true||o.org==='true'))st.org=tok()+tok().slice(0,8);return st};
M.unir=(st,n,b)=>st.xogo?unir(st,n,b):v0.unir(st,n,b);
M.accion=(st,t,a,d,now)=>{
  if(a==='falar'&&!st.xogo){const x=st.xog.find(y=>y.tok===t),m=String(d&&d.t||'').replace(/\s+/g,' ').trim().slice(0,90),k=st.fase+st.rolda;if(!x||!m||x.pantasma||st.fase==='lobby'||st.fase==='fin')return'non';
    if(x.ndf!==k){x.ndf=k;x.nd=0}if(x.nd>=6)return'moito';x.nd++;(st.chat=st.chat||[]).push({x:x.id,t:m,r:st.rolda});if(st.chat.length>40)st.chat.shift();return null}
  if(a==='agochar'){ // quen organiza, antes de empezar: cambia un sitio, marca unha sala como lista ou reparte todo de novo
    if(!st.tarx||st.fase!=='lobby'||!(st.org?t===st.org:st.xog[0]?.tok===t))return'non';d=d||{};
    if(d.novo){st.tarx=M.agocha(st.delito,st.salas.length,st.ncart||16);return null}
    if(d.s!=null){st.tarx.forEach(z=>{if(z.s===+d.s)z.f=d.f?1:0});return null}
    const z=st.tarx.find(z=>z.n===+d.n);if(!z)return'non';z.l=typeof d.l==='number'?Math.max(0,Math.min(9,d.l|0)):String(d.l??'').replace(/[<>]/g,'').trim().slice(0,50)||0;return null}
  if(a==='iniciar'&&!st.xogo)st.chat=[];
  if(st.org&&t===st.org){if(!HOSTA.includes(a)||!st.xog.length)return'non';t=st.xog[0].tok}return st.xogo?accion(st,t,a,d,now):v0.accion(st,t,a,d,now)};
const pon=st=>{st.log=st.log||[];for(const x of st.xog)x.log=x.log||[]}; // salas creadas antes de que houbese rexistro
M.tick=(st,now)=>st.xogo?(pon(st),tick(st,now)):v0.tick(st,now);
M.vista=(st,t,now)=>{const org=!!st.org&&t===st.org,o=st.xogo?vista(st,org?null:t,now):v0.vista(st,org?null:t,now);
  if(!st.xogo)o.chat=st.fase==='lobby'?[]:(st.chat||[]).slice(-14);
  if(st.org){if(o.eu)o.eu.host=false;delete o.prep;if(org){o.org=true;if(st.salas)o.salas.forEach((s,i)=>s.cod=st.salas[i].cod);if(st.tarx&&st.fase==='lobby')o.prep=st.tarx.map(z=>({n:z.n,s:z.s,l:z.l,f:z.f}))}}return o};
M.XOGOS=TEMAS;
})(typeof MOTOR!=='undefined'?MOTOR:require('./motor.js'));
