// Debuxos propios: planos da Sabotaxe (un por lugar) e obxectos. Todo SVG plano, coas cores do lugar.
const PLSAB={
 nave:{r:[[30,68,66,114],[102,68,72,56],[256,99,62,52],[180,126,72,56],[180,68,72,56],[102,126,72,56]],
  f:`<g class="lx"><path d="M4 18h1M60 8h1M150 22h1M250 12h1M318 40h1M300 226h1M200 240h1M90 234h1M16 222h1M330 200h1" stroke-width="2.4"/><path d="M136 30l4 4-4 4-4-4zM282 216l3 3-3 3-3-3z"/></g>
  <path class="ac" d="M40 60 18 24h18l70 36zM40 190 18 226h18l70-36z"/>
  <path class="lm" d="M22 78H10l-9 9 9 9h12zM22 113H8l-8 12 8 12h14zM22 154H10l-9 9 9 9h12z"/>
  <path class="ca" d="M24 60H236C296 62 332 96 337 125C332 154 296 188 236 190H24Z"/>
  <path class="sm" d="M24 125H337C332 154 296 188 236 190H24Z"/><path class="li" d="M24 76h6M24 174h6M252 68c26 6 44 20 56 30M252 182c26-6 44-20 56-30"/>
  <path class="lm" d="M322 114c4 4 5 8 5 11s-1 7-5 11z"/>`,
  d:`<g class="li"><circle cx="63" cy="140" r="17"/><circle cx="63" cy="140" r="6"/><path d="M63 123v-8M63 157v8M46 140h-8M80 140h8M51 128l-5-5M75 152l5 5M51 152l-5 5M75 128l5-5"/></g>`},
 galeon:{r:[[120,10,100,56],[44,126,100,52],[20,64,72,52],[86,182,168,52],[196,126,100,52],[20,6,64,52]],
  f:`<path class="ol" d="M0 206q10-8 20 0t20 0M300 206q10-8 20 0t20 0M0 224q10-8 20 0t20 0 20 0M280 224q10-8 20 0t20 0 20 0M0 242q10-8 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0"/>
  <path class="li" d="M108 120V4M232 120V22M270 120V58M318 118l20-20M108 6l16-4-16-2M232 26 334 100M270 60l64 40"/>
  <path class="ve" d="M112 70q-14 22 0 46h100q10-24 0-46zM236 34q22 26 4 80h26q30-26 50-16Q292 60 236 34z"/>
  <path class="ca" d="M14 62h84v58h220C312 180 290 240 250 240H100C50 240 20 200 14 120Z"/>
  <path class="sm" d="M17 170C24 215 60 240 100 240H250C282 240 300 205 310 170Z"/><path class="li" d="M14 120h304M52 58V20M52 20h-8v-8h16v8z"/>`,
  d:'',x:['M140 66V126','M206 66V126','M144 152H196']},
 caldeiras:{r:[[124,158,96,74],[200,34,78,54],[164,94,78,54],[40,158,78,54],[74,94,84,54],[10,92,56,54]],
  f:`<path class="ol" d="M0 226q10-8 20 0t20 0M300 226q10-8 20 0t20 0M0 244q10-8 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0"/>
  <path class="fu" d="M88 30q-10-10 0-18t-2-12M132 30q-10-10 0-18t-2-12"/>
  <path class="ca" d="M82 90V34h28v56zM126 90V34h28v56z"/><path class="lm" d="M82 42h28v10H82zM126 42h28v10H126z"/>
  <path class="li" d="M38 90V20M38 24l-14 6M300 150V70M300 76l14 6M38 30 300 80"/>
  <path class="ca" d="M70 90h176v60H70zM196 30h86v60h-86z"/>
  <path class="ca" d="M6 150h328l-26 90H32Z"/>
  <path class="sm" d="M19 196H321L308 240H32Z"/><path class="li" d="M6 162h324M236 166v60M250 190h40M250 204h34M250 218h28"/><g class="li"><circle cx="262" cy="176" r="4"/><circle cx="280" cy="176" r="4"/><circle cx="298" cy="176" r="4"/></g>`,
  d:`<g class="li"><path d="M136 222v-16a10 10 0 0 1 20 0v16zM166 222v-16a10 10 0 0 1 20 0v16zM196 222v-16a10 10 0 0 1 16 0v16z"/></g><path class="lm" d="M146 220q-5-6 0-12 5 6 0 12zM176 220q-5-6 0-12 5 6 0 12zM204 220q-4-6 0-12 4 6 0 12z"/>`},
 xerador:{r:[[178,158,80,54],[90,158,82,54],[96,84,72,54],[200,60,72,54],[10,158,74,54],[264,158,70,54]],
  f:`<path class="ve" d="M0 214 50 120l34 50 40-90 50 100 56-130 60 110 50-70v124z"/>
  <path class="au" d="M6 40q40-30 80-6t90-14M20 60q40-24 70-6t60-8M250 20q30 16 84 0"/>
  <g class="lx"><path d="M30 100h1M70 20h1M180 110h1M300 110h1M320 50h1M150 46h1M10 140h1" stroke-width="2.4"/></g>
  <path class="li" d="M236 60V8M224 20l12-12 12 12M236 8l-16-4M214 114v44M258 114v44M214 136h44"/>
  <path class="lm" d="M218 6a14 14 0 0 1 20 14z"/>
  <path class="ca" d="M6 158q37-26 74 0zM86 158q41-30 82 0zM174 158q40-30 80 0zM260 158q35-26 70 0zM92 84q36-22 72 0z"/>
  <path class="ch" d="M0 214h340v42H0z"/><path class="li" d="M0 214h340M0 232q40-8 80 0t80 0 80 0 100 0M84 190h6M172 190h6M258 190h6"/>`,
  d:'',x:['M132 138V158','M236 114V158']}};
function planoSab(v,t,sel,p){const P=PLSAB[v.tema]||PLSAB.nave;
 if(!P.k){const ps=[...(P.x||[])];P.r.forEach((A,i)=>P.r.forEach((B,j)=>{
   if(i!==j&&B[0]-A[0]-A[2]>=0&&B[0]-A[0]-A[2]<=9){const y0=Math.max(A[1],B[1]),y1=Math.min(A[1]+A[3],B[1]+B[3]);if(y1-y0>=14)ps.push(`M${A[0]+A[2]} ${(y0+y1)/2}H${B[0]}`)}
   if(i!==j&&B[1]-A[1]-A[3]>=0&&B[1]-A[1]-A[3]<=11){const x0=Math.max(A[0],B[0]),x1=Math.min(A[0]+A[2],B[0]+B[2]);if(x1-x0>=14)ps.push(`M${(x0+x1)/2} ${A[1]+A[3]}V${B[1]}`)}}));
  P.k=ps.map(d=>`<path class="p0" d="${d}"/><path class="p1" d="${d}"/><path class="p2" d="${d}"/>`).join('')}
 return`<svg class="psab" viewBox="0 0 340 256" xmlns="http://www.w3.org/2000/svg">${P.f}${P.k}${v.sist.map((z,i)=>{const[x,y,w,h]=P.r[i],ch=z.p>=z.need,nm=LL(t.s[i]),q=p&&p[i];
  return`<g class="sr${ch?' chea':''}${sel&&U.xs.s===i?' on':''}${q&&q.sab?' sb':''}"${sel&&!ch?` data-a="xset" data-k="s" data-v="${i}" role="button" tabindex="0"`:''}><rect class="cx" x="${x}" y="${y}" width="${w}" height="${h}"/><rect class="tr" x="${x+4}" y="${y+h-7}" width="${w-8}" height="3"/><rect class="nv" x="${x+4}" y="${y+h-7}" width="${(w-8)*Math.min(1,z.p/z.need)}" height="3"/><g class="ic" transform="translate(${x+5} ${y+4}) scale(.72)">${ICX[t.ic[i]]}</g><text class="ct" x="${x+w-6}" y="${y+17}" text-anchor="end">${z.p}/${z.need}</text>${v.vento===i&&!ch?`<rect class="dob" x="${x+w/2-15}" y="${y-12}" width="30" height="15"/><text class="dox" x="${x+w/2}" y="${y}" text-anchor="middle">×2</text>`:''}<text class="nm${nm.length>9&&w<70?' ap':''}" x="${x+w/2}" y="${y+32}" text-anchor="middle">${nm}</text>${q&&(q.n||q.d)?`<text class="pt" x="${x+w/2}" y="${y+43}" text-anchor="middle">${q.d>0?'+':''}${q.d} · ${q.n} ${T('pers.','pers.')}</text>`:''}</g>`}).join('')}<g class="dc">${P.d}</g></svg>${p&&p.some(q=>q.sab)?`<p class="xsabo">${T('Sabotaxe en','Sabotaje en')}: <b>${p.map((q,i)=>q.sab?LL(t.s[i]):0).filter(Boolean).join(', ')}</b></p>`:''}`}

// Obxectos debuxados (48×48). Cada trazo: clase:forma. a acento, t claro, s medio, g escuro, l liña fina, L liña grosa. «o x,y,r» é un círculo.
const DBX={
 espiral:'L:M24 25q-1-5 4-5t8 8-10 11-14-12T25 10t17 17-15 18',
 sitio:'s:M24 46L10 26Q6 6 24 4z|t:M24 46L38 26Q42 6 24 4z|g:o24,19,8|a:o24,19,4.5',
 nada:'s:o24,24,15|g:o24,24,10|L:M12 36L36 12',
 calma:'a:M28 4a20 20 0 1 0 16 28A17 17 0 0 1 28 4z|t:o38,10,1.500|t:o42,20,1.500|t:o34,18,1',
 xeada:'L:M24 4v40M6.700 14l34.600 20M6.700 34l34.600-20|l:M24 4l-5 5M24 4l5 5M24 44l-5-5M24 44l5-5M6.700 14l7 1M6.700 14l2 7M41.300 34l-7-1M41.300 34l-2-7M6.700 34l2-7M6.700 34l7-1M41.300 14l-7 1M41.300 14l-2 7',
 treboada:'s:M12 26a8 8 0 0 1 2-16 11 11 0 0 1 21 2 7 7 0 0 1 1 14z|a:M24 20l-8 13h7l-3 13 12-17h-7l4-9z',
 fera:'a:M10 6c6 10 8 22 4 36l-4-2c3-12 2-22-3-32zM22 4c6 12 8 26 4 40l-4-2c3-12 2-24-3-36zM34 6c6 10 8 22 4 36l-4-2c3-12 2-22-3-32z',
 febre:'t:M20 7a4 4 0 0 1 8 0v20a9.500 9.500 0 1 1-8 0z|a:o24,36,6|a:M22 16h4v18h-4z',
 choiva:'s:M12 24a8 8 0 0 1 2-16 11 11 0 0 1 21 2 7 7 0 0 1 1 14z|l:M16 30l-3 8M24 30l-3 8M32 30l-3 8M20 39l-2 6M28 39l-2 6',
 rescate:'l:M24 46V26M24 13V3M24 13l8-7M24 13l-8-7M24 13h12M24 13H12|a:o24,14,6|s:M20 27h8v19h-8z|t:M20 31h8v4h-8z',
 lena:'s:M6 30h26v10H6z|t:o32,35,5|a:o32,35,2|s:M14 18h26v10H14z|t:o40,23,5|a:o40,23,2|g:M6 30h4v10H6zM14 18h4v10h-4z',
 froitos:'l:M24 14V6M24 9q6-5 11-1|a:o16,31,7.500|a:o31,32,7.500|a:o24,20,7.500|t:o13.500,28.500,2|t:o28.500,29.500,2|t:o21.500,17.500,2',
 raices:'l:M24 17V6M24 13l-8-6M24 13l8-6|s:M16 17h16l-6 27h-4z|g:M18 25h12l-.600 3H18.600zM20 33h8l-.600 3h-6.800z',
 peza:'a:M5 24q11-13 25 0-14 13-25 0z|a:M28 24l14-10v20z|g:o13,22,1.600|t:M15 27q5 3 10 0-5-1-10 0z',
 mel:'a:M24 5l8.500 5v9.500L24 24.500 15.500 19.500V10z|s:M14 23l8.500 5v9.500L14 42.500 5.500 37.500V28z|a:M34 23l8.500 5v9.500L34 42.500 25.500 37.500V28z|t:M24 10l4 2.400v4.600L24 19.400 20 17v-4.600z',
 cogomelos:'t:M16 24h9v18h-9z|a:M5 25a15.500 14 0 0 1 31 0z|t:o13,18,2.200|t:o22,15,2.600|t:o29,20,1.900|t:M32 35h5v8h-5z|s:M26 36a8.500 8 0 0 1 17 0z',
 lata:'s:M12 11h24v28H12z|t:M12 11h24v5H12z|a:M12 20h24v11H12z|g:M12 37h24v2H12z',
 galletas:'t:M9 13h24v8H9z|s:M12 21h24v8H12z|t:M15 29h24v8H15z|g:o15,17,1|g:o21,17,1|g:o27,17,1|g:o21,33,1|g:o27,33,1|g:o33,33,1',
 caixa:'s:M6 13h36v27H6z|t:M6 13h36v4H6z|g:M6 23h36v2H6zM6 32h36v2H6z|a:M20 13h8v27h-8z',
 choco:'g:M10 10h28v28H10z|s:M12 12h11v11H12zM25 12h11v11H25zM12 25h11v11H12z|a:M25 25h13v13H25z|t:M27 27h9v2h-9z',
 latam:'s:M13 11h22l-3 14 3 14H13l3-14z|t:M13 11h22l-1 5H14z|a:o24,28,6|g:M23 24.500h2v4h-2zM23 30h2v2h-2z',
 lapas:'s:M24 42L5 22a19 15 0 0 1 38 0z|g:M24 42L15 9.500l3-1zM24 42l9-32.500-3-1zM24 42L6.500 17l2-2.500zM24 42l17.500-25-2-2.500z',
 algas:'L:M13 44q-8-12 0-20t0-18M24 44q8-12 0-20t0-16M35 44q-7-10 0-18t0-12',
 ovos:'t:M6 30a8.500 11.500 0 1 0 17 0a8.500 11.500 0 1 0-17 0z|a:M25 30a8.500 11.500 0 1 0 17 0a8.500 11.500 0 1 0-17 0z|s:M3 41h42v4H3z',
 globo:'l:M21 8V3M21 45v-5M8 13L5 10M8 35l-3 3M33 11l3-3M4 24H1|a:o21,24,13|a:M32 24l12-8v16z|g:o15,20,2|t:M12 28q5 3 10 0z',
 ferida:'t:M5 18h38v12H5z|s:M17 18h14v12H17z|g:o21,22,1|g:o27,22,1|g:o21,26,1|g:o27,26,1',
 descanso:'t:o38,10,4|a:M3 41L24 11l21 30z|g:M24 22l-8 19h16z',
 obx:'t:M8 16l16-8 16 8v18l-16 8-16-8z|s:M24 24l16-8v18l-16 8z|a:M8 16l16 8 16-8-16-8z'};
function dbx(k,tam){const d=DBX[k]||DBX.obx;return`<svg class="dbx" viewBox="0 0 48 48" width="${tam||40}" height="${tam||40}" aria-hidden="true">${d.split('|').map(z=>{const c=z[0],f=z.slice(2);if(f[0]==='o'){const[x,y,r]=f.slice(1).split(',');return`<circle class="d${c}" cx="${x}" cy="${y}" r="${r}"/>`}return`<path class="d${c}" d="${f}"/>`}).join('')}</svg>`}

// Mobles e pasos dos planos de «Foi o mordomo». Cada moble vai nunha caixa 20×8 pousada no chan (m medio, a acento, t claro, g escuro, l liña).
const MOB={
 sofa:'m:M2 8V4.500Q2 3.500 3 3.500H17Q18 3.500 18 4.500V8Z|a:M3.500 5.500H16.500V7H3.500Z|m:M1 8V5H3V8ZM17 8V5H19V8Z',
 mesa:'a:M1 8V5.500H2.800V8ZM17.200 8V5.500H19V8ZM9.700 2H10.300V4H9.700Z|m:M3 4H17V4.800H3ZM9.600 4.800H10.400V8H9.600ZM6.500 7.400H13.500V8H6.500Z|t:o10,1.600,.5',
 fogon:'m:M3 0H17L15.500 1.200H4.500ZM4 4.500H16V8H4ZM6 3H9V4.500H6ZM11 3.600H14.500V4.500H11Z|a:M5 5.500H9V7.300H5Z|l:M7.500 2.400V1.600M12.700 3V2.200',
 cama:'m:M2 8V2H3V5H18V8ZM18 8V4H19V8Z|t:M3.300 4H7V5H3.300Z|a:M7.300 4.300H18V5.600H7.300Z',
 cadros:'a:M1.500 1H6.500V7H1.500ZM8 2H12V6H8ZM13.500 1H18.500V7H13.500Z|g:M2.300 1.800H5.700V6.200H2.300ZM8.700 2.700H11.300V5.300H8.700ZM14.300 1.800H17.700V6.200H14.300Z',
 escada:'m:M2 8V6.400H5.200V4.800H8.400V3.200H11.600V1.600H14.800V0H18V8Z|l:M2 4.800L15 -1.500',
 plantas:'a:M4 8L3.300 5.600H6.700L6 8ZM14 8L13.300 5.600H16.700L16 8Z|m:M5 5.600Q2 4 1.500 1.500Q4 2.500 5 5.600Q5 2 6.500 .300Q7.500 3 5 5.600Q7 3.500 9 3.200Q8 5 5 5.600ZM15 5.600Q12 4 11.500 1.500Q14 2.500 15 5.600Q15 2 16.500 .300Q17.500 3 15 5.600Q17 3.500 19 3.200Q18 5 15 5.600Z',
 coche:'m:M1 6.800V4.600H5L6.500 2H12.500L14 4.600H18Q19 4.600 19 5.600V6.800Z|g:M7 2.700H9.300V4.600H6ZM10 2.700H12.100L13.200 4.600H10Z|a:o5,6.800,1.300|a:o15,6.800,1.300',
 libros:'m:M2 0H18V8H2Z|g:M3 1H17V3H3ZM3 3.600H17V5.600H3ZM3 6.200H17V7.400H3Z|a:M4 1.200H5V3H4ZM6 1.500H6.800V3H6ZM9 1.200H10.200V3H9ZM13 1.400H14V3H13ZM5 3.800H6V5.600H5ZM8 4H9V5.600H8ZM11.500 3.800H12.500V5.600H11.500ZM15 4H16V5.600H15Z',
 telescopio:'l:M10 5L7 8M10 5L13 8M10 5V8|m:M4 5.500L14.500 1L15.500 2.800L5 7Z|a:M14.500 1L16.500 .200L17.300 2L15.500 2.800Z',
 piano:'m:M3 3L9 .500V3ZM3 3H12Q16 3 17 5V5.800H3Z|a:M3 2.400H8V3H3Z|l:M4 5.800V8M16 5.800V8M10 5.800V8',
 barra:'m:M2 4.500H18V8H2ZM5 2H5.800V4H5ZM7 1.400H7.800V4H7ZM9.200 2.200H10V4H9.200Z|a:M1.500 4H18.500V4.800H1.500Z|t:M13 2.600H15L14.400 3.600H14.200V4H13.800V3.600H13.600Z',
 banco:'m:M2 0H18V.600H2ZM2 4.600H18V5.500H2ZM3 5.500H4V8H3ZM16 5.500H17V8H16Z|a:M5 3H9V4.600H5Z|l:M12 4.600L15 1.500M14.300 1L15.800 2.200M5 .600V1.800M8 .600V2.200M11 .600V1.600',
 espello:'a:M6 0H14V5.500H6Z|g:M6.800 .800H13.200V4.700H6.800Z|t:o5.200,.700,.4|t:o5.200,2.700,.4|t:o5.200,4.700,.4|t:o14.800,.700,.4|t:o14.800,2.700,.4|t:o14.800,4.700,.4|m:M4 5.500H16V6.300H4ZM8.500 6.800H11.500V8H8.500Z',
 focos:'m:M1 1.600H19V2.200H1ZM3 2.200H5.400L6 4.200H2.400ZM8.800 2.200H11.200L11.800 4.200H8.200ZM14.600 2.200H17L17.600 4.200H14Z|a:M2.400 4.200H6V4.800H2.400ZM8.200 4.200H11.800V4.800H8.200ZM14 4.200H17.600V4.800H14Z',
 cheminea:'m:M3 8V3H6V8ZM13 8V1.500H17V8Z|a:M2.500 2.400H6.500V3.400H2.500ZM12.500 .800H17.500V2H12.500Z|l:M9.500 8V4M8 5.200H11',
 atris:'l:M4 8V4M10 8V4M16 8V4M2.800 8H5.200M8.800 8H11.200M14.800 8H17.200|m:M2.500 1.500H5.500L5.200 4H2.800ZM8.500 1.500H11.500L11.200 4H8.800ZM14.500 1.500H17.500L17.200 4H14.800Z',
 escritorio:'m:M3 4.400H17V5.200H3ZM4 5.200H8V8H4ZM15 5.200H16V8H15ZM5 3.400H9V4.400H5Z|a:M5 5.800H7V6.500H5ZM12 2.600H15L14.300 3.600H12.700Z|l:M13.500 3.600V4.400',
 roupa:'l:M2 1H18M3 1V8M17 1V8|m:M5 1.500L7 2.500L7.800 7H4.200L5 2.500ZM13 1.500L15 2.500L15.800 7H12.200L13 2.500Z|a:M9 1.500L11 2.500L11.600 6.500H8.400L9 2.500Z',
 butacas:'m:M2 8V3.500H3.500V5.500H7V8ZM18 8V3.500H16.500V5.500H13V8ZM8.500 5H11.500V5.600H8.500ZM9.700 5.600H10.300V8H9.700Z|a:M3.500 5.500H7V6.500H3.500ZM13 5.500H16.500V6.500H13Z',
 litera:'m:M3 0H4V8H3ZM16 0H17V8H16ZM4 2.400H16V3.400H4ZM4 6H16V7H4Z|a:M4.500 1.600H8V2.400H4.500ZM4.500 5.200H8V6H4.500Z',
 caixas:'m:M2 4H8V8H2ZM9 3H16V8H9Z|a:M4.500 .800H9.500V4H4.500Z|l:M9 3L16 8M16 3L9 8',
 radio:'m:M4 3.500H14V8H4Z|g:M5 4.300H9V6.300H5Z|a:o11.500,5.300,.8|l:M15 8V.500M15 .500L17.500 2M15 .500L12.500 2M15 2.500L17 3.800',
 avion:'m:M2 5.500Q2 4.300 4 4.300H15L18.500 2V5.500Q17 6.600 15 6.600H4Q2 6.600 2 5.500Z|a:M7 5.200H13V5.800H7ZM1.200 3.500H1.800V7.500H1.200Z|l:M6 6.600V8M12 6.600V8',
 frascos:'m:M2 6.500H18V7.200H2ZM3 7.200H4V8H3ZM16 7.200H17V8H16Z|a:M5 6.500L6 4V2.500H7V4L8 6.500ZM13 6.500Q12.500 4.500 14 4V2.800H14.800V4Q16.300 4.500 15.800 6.500Z|t:M10 6.500V3H11.200V6.500Z',
 estrado:'m:M1 6.800H19V8H1ZM7.500 3H12.500L12 6.800H8Z|a:M7 2.400H13V3.200H7ZM13 0H15V1.200H13Z|l:M11 2.400L13.500 .800',
 cabalete:'l:M7 8L10 .500L13 8M10 .500V8|a:M6.500 1.500H13.500V5.500H6.500Z|g:M7.300 2.300H12.700V4.700H7.300Z|m:M6 5.500H14V6.100H6Z',
 estatua:'m:M7 6.500H13V8H7Z|a:o10,1.500,1.200|a:M8.300 6.500Q8 3 10 3Q12 3 11.700 6.500Z|m:M10 .300A1.200 1.200 0 0 1 10 2.700ZM10 3Q12 3 11.700 6.500H10Z',
 camara:'l:M10 4.500L7 8M10 4.500L13 8M10 4.500V8|m:M6 1.500H12.500V4.500H6ZM7 .300H9V1.500H7Z|a:M12.500 2.200L15.500 1.200V4.800L12.500 3.800Z',
 pantallas:'m:M2 1H7.500V4.500H2ZM8.500 1H13.500V4.500H8.500ZM14.500 1H18V4.500H14.500ZM2 5.800H18V6.600H2Z|a:M2.600 1.600H6.900V3.900H2.600ZM15.100 1.600H17.400V3.900H15.100Z|g:M9.100 1.600H12.900V3.900H9.100Z|l:M4 6.600V8M16 6.600V8',
 hamacas:'m:M2 6.800L6.500 3L7.200 3.700L4.200 6.300H9.500V7H2ZM11 6.800L15.500 3L16.200 3.700L13.200 6.300H18.500V7H11Z|l:M3.500 7V8M8.500 7V8M12.500 7V8M17.500 7V8',
 salvavidas:'l:M1 3H19M3 3V8M10 3V8M17 3V8M1 5.500H19|a:o10,4,2.600|g:o10,4,1.200',
 temon:'a:o10,3.600,2.400|g:o10,3.600,1.500|l:M10 .200V7M6.600 3.600H13.400M7.600 1.200L12.400 6M12.400 1.200L7.600 6|m:o10,3.600,.6|m:M8.500 7H11.500V8H8.500Z',
 trono:'m:M7 8V1L8.500 0L10 1L11.500 0L13 1V8ZM6 8V4.500H7V8ZM13 8V4.500H14V8ZM4 7.300H16V8H4Z|a:M8 4.500H12V6H8Z',
 pote:'l:M5 1.500Q10 -1 15 1.500|m:M5.500 2.500H14.500Q15.500 6.500 10 6.500Q4.500 6.500 5.500 2.500ZM5 2H15V2.800H5Z|a:M8 8Q7 7 8.500 6.200Q8.800 7 10 6Q11.200 7 11.500 6.200Q13 7 12 8Z',
 pozo:'m:M5 4.500H15V8H5ZM5 0H15V1H5ZM9.300 3H10.700V4H9.300Z|a:M4.500 4H15.500V4.800H4.500Z|l:M6 4V.800M14 4V.800M10 1.200V3',
 barril:'m:M3 3.500Q5.500 2.800 8 3.500V8H3ZM11 2Q14 1.200 17 2V8H11Z|a:M3 4.600H8V5.200H3ZM3 6.600H8V7.200H3ZM11 3.400H17V4H11ZM11 6.200H17V6.800H11Z',
 altar:'a:M8 5V2Q8 0 10 0Q12 0 12 2V5Z|g:M8.700 5V2.100Q8.700 .700 10 .700Q11.300 .700 11.300 2.100V5Z|l:M10 .700V5M8.700 2.800H11.300M5.500 6V4M14.500 6V4|m:M4 6H16V8H4Z|t:o5.500,3.600,.4|t:o14.500,3.600,.4',
 armas:'l:M5 .500L15 7.500M15 .500L5 7.500|a:M7 1H13V4.500Q13 6.500 10 7.500Q7 6.500 7 4.500Z|g:M10 1H13V4.500Q13 6.500 10 7.500Z'};
// Por historia: mob moble de cada sala (orde de TIPOS) · st escaleiras [sala de arriba, sala de abaixo, x] · x pasos soltos [a,b,trazo,(t=túnel)] · b caixa das salas que non son rectángulos · top plano visto dende arriba
const PLX={
 vontade:{mob:['sofa','mesa','fogon','cama','cadros',0,'plantas','coche','libros','telescopio'],po:[86.800,22,6.600,12.200],st:[[4,5,69],[9,4,87.600]],b:{6:[10,58,30,22],9:[69,6,22,16]}},
 telon:{mob:['sofa','barra','banco','espello','focos',0,'cheminea','atris','escritorio','roupa'],st:[[6,1,8.800],[9,3,108.800],[8,2,148]],x:[[4,5,'M58 24H51V36']]},
 via:{mob:['butacas','mesa','fogon','litera',0,0,0,0,'escritorio','caixas'],x:[[5,6,'M71.700 60V70']],b:{7:[123.800,40,31.200,20]}},
 latitude:{top:1,mob:[0,'mesa','caixas','litera',0,'radio',0,'avion','frascos','caixas'],b:{0:[57,31,28,28],7:[112,31,30,27]},
  x:[[0,1,'M71 45V22','t'],[0,2,'M71 45L107 22','t'],[0,3,'M71 45H48','t'],[0,8,'M71 45L44 62','t'],[0,9,'M71 45L74 66','t'],[5,3,'M30 24L38 36','t'],[7,6,'M127 58V68','t'],[0,4,'M85 45H87','t'],[4,7,'M110 45H112','t']]},
 unha:{mob:['estrado','barra','cabalete','cama','cadros',0,'estatua','caixas','escritorio',0],st:[[3,0,22.800]]},
 directo:{top:1,mob:[0,'mesa','fogon','espello','camara',0,0,'banco','pantallas','libros']},
 travesia:{mob:['piano','mesa','fogon','cama','hamacas',0,'salvavidas',0,'temon','caixas'],st:[[3,0,66.200],[4,1,96.200],[1,5,70.800]]},
 voda:{mob:['trono','mesa','pote','cama',0,0,'pozo','barril','altar','armas'],st:[[9,3,82]]}};
function mob(k,x,y,s,c){const d=MOB[k];if(!d)return'';const F={m:c.s,a:c.a,t:c.t,g:c.g};
 return`<g transform="translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${s.toFixed(3)})" opacity=".8">${d.split('|').map(z=>{const q=z[0],f=z.slice(2);if(f[0]==='o'){const[a,b,r]=f.slice(1).split(',');return`<circle cx="${a}" cy="${b}" r="${r}" fill="${F[q]}"/>`}return q==='l'?`<path d="${f}" fill="none" stroke="${c.a}" stroke-width=".45" stroke-linecap="round"/>`:`<path d="${f}" fill="${F[q]}"/>`}).join('')}</g>`}
// Todo o que o plano engade a cada sala e entre salas. Devolve {pre, sala(t), pos}
function planoExtra(hid,P,c,act){const X=PLX[hid]||{},ts=P.s.map((_,i)=>i),fl=X.top?0:1.1,
  bb=t=>{const m=/^M([\d.]+) ([\d.]+)h([\d.]+)v([\d.]+)h/.exec(P.s[t].d);return m?m.slice(1).map(Number):X.b&&X.b[t]},on=t=>true,rcq=t=>/^M[\d.]+ [\d.]+h/.test(P.s[t].d);
 let pre='',pos='';const tol=X.top?2.2:1.4;
 (X.x||[]).forEach(([a,b,d,k])=>{if(!on(a)||!on(b))return;if(k==='t')pre+=`<path d="${d}" fill="none" stroke="${c.s}" stroke-width="3" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c.g}" stroke-width="1.6" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c.a}" stroke-width=".8" stroke-dasharray=".1 2" stroke-linecap="round"/>`;
  else pos+=`<path d="${d}" fill="none" stroke="${c.g}" stroke-width="2.2" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c.a}" stroke-width="1" stroke-dasharray=".1 1.9" stroke-linecap="round"/>`});
 ts.forEach(a=>ts.forEach(b=>{if(a===b)return;const L=bb(a),R=bb(b);if(!L||!R)return;
  if(Math.abs(L[0]+L[2]-R[0])<=tol){const y0=Math.max(L[1],R[1]),y1=Math.min(L[1]+L[3],R[1]+R[3]);if(y1-y0>=5){const xa=L[0]+L[2]-.75,wd=R[0]-L[0]-L[2]+1.5;
    if(X.top){const ym=(y0+y1)/2;pos+=`<rect x="${xa}" y="${ym-2.2}" width="${wd}" height="4.400" fill="${c.g}"/><rect x="${xa}" y="${ym-1.7}" width="${wd}" height="3.400" fill="${c.a}"/>`}
    else pos+=`<rect x="${xa}" y="${y1-fl-5.4}" width="${wd}" height="5.400" fill="${c.g}"/><rect x="${xa}" y="${y1-fl-5.4}" width="${wd}" height="5.400" fill="${c.a}"/>`}}
  if(X.top&&Math.abs(L[1]+L[3]-R[1])<=tol){const x0=Math.max(L[0],R[0]),x1=Math.min(L[0]+L[2],R[0]+R[2]);if(x1-x0>=5){const ya=L[1]+L[3]-.75,hd=R[1]-L[1]-L[3]+1.5,xm=x0+Math.min(7,(x1-x0)*.22);
    pos+=`<rect x="${xm-2.2}" y="${ya}" width="4.400" height="${hd}" fill="${c.g}"/><rect x="${xm-1.7}" y="${ya}" width="3.400" height="${hd}" fill="${c.a}"/>`}}}));
 if(X.po)pos+=`<rect x="${X.po[0]}" y="${X.po[1]}" width="${X.po[2]}" height="${X.po[3]}" fill="${c.g}"/>`;
 (X.st||[]).forEach(([u,l,x])=>{if(!on(u)||!on(l))return;const U=bb(u),W=bb(l);if(!U||!W)return;const yu=U[1]+U[3],yl=W[1]+W[3]-fl,n=Math.max(5,Math.round((yl-yu)/2.6)),dy=(yl-yu)/n;let d=`M${(x+n*.6).toFixed(2)} ${yl}`;for(let i=0;i<n;i++)d+=`v${(-dy).toFixed(2)}h-.600`;
  pos+=`<rect x="${x-.3}" y="${yu-1.5}" width="2.400" height="1.900" fill="${c.g}"/><path d="${d}V${yl}Z" fill="${c.a}" opacity=".85"/>`});
 const sala=(t,hl)=>{const B=bb(t),k=X.mob&&X.mob[t];if(!B)return'';const[x,y,w,h]=B,rc=rcq(t);let g='';
  if(rc)g+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c.s}" opacity=".34"/><rect x="${x+w/2}" y="${y}" width="${w/2}" height="${h}" fill="#000" opacity=".2"/>`+(fl?`<rect x="${x}" y="${y+h-fl}" width="${w}" height="${fl}" fill="${c.a}" opacity=".45"/>`:'');
  if(k){const s=Math.min((w-3)/20,(h-hl-.6-fl)/8,1.2);if(s>=.3)g+=mob(k,x+w/2-10*s,y+h-fl-(X.top?1:0)-8*s,s,c)}
  return g};
 return{pre,pos,sala,bb:t=>rcq(t)&&bb(t)}}

// Rótulo dunha sala: busca o corte en liñas que permite a letra máis grande e ponlle placa escura detrás, sempre por riba dos mobles e das escaleiras.
const LARG=s=>[...s].reduce((a,c)=>a+('iíljtfr.I '.includes(c)?.29:'mwMW'.includes(c)?.8:c===c.toUpperCase()?.63:.53),0);
function rotulo(txt,z,B,pe){const w=(B?B[2]:z.l[2]+1.5)-1.2,hm=B?B[3]:z.r?14:z.o?9:14,pal=txt.split(' ');if(pe)pal[pal.length-1]+=' ✕';let me=null;
 for(let m=0;m<1<<(pal.length-1);m++){const li=[pal[0]];for(let i=1;i<pal.length;i++)if(m>>(i-1)&1)li.push(pal[i]);else li[li.length-1]+=' '+pal[i];
  if(li.length>3)continue;const an=Math.max(...li.map(LARG)),fs=Math.min(4.3,w/an,(hm-1.5)/(li.length*1.06)),v=fs-(li.length-1)*.12;if(!me||v>me.v)me={v,li,fs,an}}
 const fs=Math.max(3,me.fs),n=me.li.length,al=n*fs*1.06+.7,lw=me.an*fs+1.6,x=z.l[0],y=B?B[1]+.5:z.o?z.l[1]-al/2:z.l[1]-al/2;
 return{alto:B?al+.5:al,svg:c=>`<g${z.r?` transform="rotate(${z.r} ${x} ${z.l[1]})"`:''}><rect x="${(x-lw/2).toFixed(2)}" y="${y.toFixed(2)}" width="${lw.toFixed(2)}" height="${al.toFixed(2)}" rx=".7" fill="${z.o?c.f:c.g}" opacity=".86"/>${me.li.map((s,k)=>`<text x="${x}" y="${(y+.2+fs*.86+k*fs*1.06).toFixed(2)}" text-anchor="middle" font-size="${fs.toFixed(2)}" font-weight="600" fill="${c.t}">${esc(s)}</text>`).join('')}</g>`}}
