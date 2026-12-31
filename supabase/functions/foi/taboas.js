const S=1000,rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)],mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const lim=(v,a,b)=>Math.max(a,Math.min(b,v|0||a)),txt=(s,n)=>String(s??'').replace(/[<>]/g,'').trim().slice(0,n);
const tok=()=>Array.from({length:22},()=>'abcdefghijkmnpqrstuvwxyz23456789'[rnd(32)]).join('');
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
function cad(st){for(const x of st.xog){const h=x.her;if(!h||h.vis)continue;h.vis=true;if(h.por)continue;let l=st.xog.filter(y=>!y.morto&&!st.xog.some(z=>z.her?.por===y.id));
  if(h.ex){h.solo=!st.xog.some(y=>y!==x&&y.que==='exp');l=l.filter(y=>y.que==='exp')}else{const g=l.filter(y=>y.noi?.q==='vixiar');if(g.length)l=g}
  if(!h.solo&&l.length&&(h.com||h.obx.length))h.por=pick(l).id}}
function legarT(st){for(const x of st.xog){const h=x.her,y=h?.por&&st.xog.find(z=>z.id===h.por);if(!h)continue;x.her=null;
  if(!h.solo){if(y&&!y.morto&&h.col!=null){y.nrou++;if(h.col==='com'){h.com--;if(h.dur>0){h.dur--;y.dur++}y.com++}else y.obx.push(h.obx.splice(h.obx.indexOf(h.col),1)[0])}
    st.pota+=h.com;st.pdur+=h.dur;st.arc.push(...h.obx)}
  st.leg.push({r:st.rolda,f:st.fase,x:x.id,...(h.solo?{solo:1}:{com:h.com,obx:h.obx})})}}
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
export const TB={levanta,visita,soUn,tolea,coida,manA,manB,manV,cad,legarT,S,rnd,pick,mix,lim,txt,tok,
COD:{
 a:['0000 1011 2200 3400 1001 4010 1111 1010 0010 0001 3100 1300 4011 2011','1011 0300 0000 2201 1111 3400 1010 2000 0011 4010 2200 3111 0100 1311','1011 1001 0000 1110 3400 2200 3110 1010 4010 0001 1311 2011 3000 0110','0001 4010 1401 3401 2000 1010 3410 0011 0000 2200 3011 0110 1300 1011','1310 0001 3400 1311 1111 2000 1100 1011 0000 2200 4010 1301 3300 1001','1001 2200 1011 3410 1300 3400 1310 0011 0000 1111 4011 1000 1110 2010','0001 1111 2201 3400 4010 1001 2200 1311 0011 0000 3110 1300 2011 3100','0000 1001 2201 3400 4300 3300 2200 1010 0001 3411 2011 1301 0100 1310'].map(s=>s.split(' ')),
 s:['011 211 101 210 200 100 111 110 201 010','111 211 011 201 001 200 110 000 210 101','211 011 101 210 200 100 110 111 001 000','201 011 000 211 100 010 110 101 111 200','201 211 011 210 010 000 110 101 001 100','001 101 111 211 000 200 110 010 201 100','001 211 111 210 010 201 110 101 011 100','111 201 101 211 110 100 210 200 011 010'].map(s=>s.split(' ')),
 b:['0310 0301 1100 0011 1310 0010 2100 2401 2201 2010 0000 1311 1101 0401','1100 1010 1301 2100 1401 1201 0100 2210 1200 0311 2411 0101 0010 2300','1010 2200 0310 0100 1411 1100 0101 2400 0010 2010 2311 2401 1310 0200','1300 0011 1301 1100 1000 1101 0311 1001 2200 0301 1200 0010 2011 2100','1111 0010 2101 1010 2311 1101 1311 1401 2200 0101 2400 0310 1211 2401','2100 0100 1401 2010 1100 1210 1101 0101 1010 0010 2411 2210 0411 1200','0310 0100 1011 2200 1101 1010 1401 1311 1001 0000 2311 0010 2100 2201','1010 0010 2400 2200 1311 1101 1110 0301 1201 0011 2010 1400 0310 0200'].map(s=>s.split(' '))},
EQ:{
 mor:{cs:[-0.56,-0.2,-0.13,0.82,1.23,1.48],cc:[-0.69,-0.4,-0.26,0.57,0.82,1.07],rs:[0.42,0.55,0.53,0.55,0.6,1.03],rc:[-0.78,0.55,0.55,0.55,0.57,0.94]},
 inf:{sangue:[0.72,1.32,1.9,2.12,3.1,4.32],gromo:[0.76,1.35,1.9,2.19,3.02,4.15],peste:[0.79,1.37,1.88,2.25,2.95,4.26],intruso:[0.8,1.35,1.92,2.25,3.02,4.26],lua:[0.3,1.06,1.54,1.89,3.02,3.78],tumba:[1.44,1.6,2.18,2.48,3.24,4.53],abismo:[0.72,1.34,1.82,2.17,3.13,4.26],cera:[0.3,1.35,1.82,2.19,3.06,4.26]},
 infm:{sangue:[0.87,1.57,2.02,2.5,3.5,4.8],gromo:[0.91,1.47,2.12,2.45,3.54,4.69],peste:[1.18,1.46,2,2.45,3.32,4.75],intruso:[0.87,1.46,2.04,2.4,3.39,4.75],lua:[0.46,1.22,1.66,2.17,3.24,4.26],tumba:[1.44,1.76,2.39,2.84,3.69,5.07],abismo:[0.87,1.5,2.02,2.5,3.5,4.75],cera:[0.52,1.51,2,2.45,3.43,4.75]},
 sab:{nave:[0.86,0.81,0.71,0.74,0.71,0.72],galeon:[0.85,0.81,0.71,0.75,0.71,0.72],caldeiras:[0.85,0.82,0.71,0.74,0.71,0.72],xerador:[0.86,0.81,0.71,0.74,0.71,0.72],dirixible:[0.99,0.93,0.84,0.87,0.85,0.85],presa:[0.69,0.67,0.6,0.65,0.64,0.67],circo:[0.86,0.82,0.71,0.74,0.71,0.72],asedio:[0.9,0.84,0.76,0.78,0.75,0.75]},
 sup:{illa:[0.64,0.58,0.21,0.35,0.28,0.08],inverno:[0.73,0.7,0.32,0.42,0.34,0.21],riada:[0.85,0.71,0.32,0.4,0.27,0.18],deserto:[0.76,0.66,0.32,0.35,0.35,0.16],balsa:[0.35,0.37,0.03,0.15,0.11,0.01],selva:[0.73,0.39,0.18,0.2,0.16,0.15],planeta:[0.7,0.58,0.28,0.34,0.32,0.21],apagon:[0.54,0.49,0.15,0.15,0.09,0.01]}},
NOMES:['Uxía','Brais','Noa','Antón','Sabela','Iago','Antía','Xoel','Carme','Martiño','Lúa','Roi','Icía','Breixo','Alba','Nuno','Marta','Teo','Sira','Leo'],
TEMAS:{inf:['sangue','gromo','peste','intruso','lua','tumba','abismo','cera'],sab:['nave','galeon','caldeiras','xerador','dirixible','presa','circo','asedio'],sup:['illa','inverno','riada','deserto','balsa','selva','planeta','apagon']},
DURO:{intro:30,medio:21,regras:75,papeis:30,noite:50,amencer:18,debate:150,voto:45,xuizo:14,quenda:50,parte:20,dia:50,achados:35,reparto:50,escuro:20},
DURA:{illa:[0,6],inverno:[1,2,6],riada:[1,5,6],deserto:[0,1],balsa:[0,6],selva:[2,6],planeta:[1,6],apagon:[0,1,3,6]},
DZE:[0,{8:[.4,.49,.57,.53,.54,.55],12:[.43,.51,.54,.55,.5,.53],16:[.5,.55,.58,.55,.49,.51]},{8:[.37,.47,.59,.51,.49,.57],12:[.38,.4,.42,.43,.38,.49],16:[.51,.44,.47,.45,.39,.47]}],
DZ:{8:[1.09,1,0.85,0.74,0.58,0.67],12:[0.76,0.87,0.67,0.63,0.52,0.5],16:[0.82,0.87,0.69,0.6,0.5,0.5]},
COMES:[[0,1,2,0,1,2,3,7,7,7],[0,0,1,1,2,2,3,3,4,4,4,5,6,7,7],[0,1,2,3,3,4,4,5,5,6,6,7]],
NIV:[[0,1,2,3],[4,5,6,7,8,9,10,11],[12,13,14,15,16]],
PROP:[[.4,.45,.15],[.25,.45,.3],[.2,.4,.4]],
PC:[[0,1,1,2,1,1],[0,1,2,1,1],[0,2,0,2,1]]
};
