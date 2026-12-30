// Debuxos propios: planos da Sabotaxe (un por lugar) e obxectos. Todo SVG plano, coas cores do lugar.
const PLSAB={
 nave:{r:[[30,68,66,114],[102,68,72,56],[256,99,62,52],[180,126,72,56],[180,68,72,56],[102,126,72,56]],
  f:`<g class="lx"><path d="M4 18h1M60 8h1M150 22h1M250 12h1M318 40h1M300 226h1M200 240h1M90 234h1M16 222h1M330 200h1" stroke-width="2.4"/><path d="M136 30l4 4-4 4-4-4zM282 216l3 3-3 3-3-3z"/></g>
  <path class="ca" d="M40 60 18 24h18l70 36zM40 190 18 226h18l70-36z"/>
  <path class="lm" d="M22 78H10l-9 9 9 9h12zM22 113H8l-8 12 8 12h14zM22 154H10l-9 9 9 9h12z"/>
  <path class="ca" d="M24 60H236C296 62 332 96 337 125C332 154 296 188 236 190H24Z"/>
  <path class="li" d="M24 76h6M24 174h6M96 60v130M252 68c26 6 44 20 56 30M252 182c26-6 44-20 56-30"/>
  <path class="lm" d="M322 114c4 4 5 8 5 11s-1 7-5 11z"/>`,
  d:`<g class="li"><circle cx="63" cy="140" r="17"/><circle cx="63" cy="140" r="6"/><path d="M63 123v-8M63 157v8M46 140h-8M80 140h8M51 128l-5-5M75 152l5 5M51 152l-5 5M75 128l5-5"/></g>`},
 galeon:{r:[[120,10,100,56],[44,126,100,52],[20,64,72,52],[86,182,168,52],[196,126,100,52],[20,6,64,52]],
  f:`<path class="ol" d="M0 206q10-8 20 0t20 0M300 206q10-8 20 0t20 0M0 224q10-8 20 0t20 0 20 0M280 224q10-8 20 0t20 0 20 0M0 242q10-8 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0"/>
  <path class="li" d="M108 120V4M232 120V22M270 120V58M318 118l20-20M108 6l16-4-16-2M232 26 334 100M270 60l64 40"/>
  <path class="ve" d="M112 70q-14 22 0 46h100q10-24 0-46zM236 34q22 26 4 80h26q30-26 50-16Q292 60 236 34z"/>
  <path class="ca" d="M14 62h84v58h220C312 180 290 240 250 240H100C50 240 20 200 14 120Z"/>
  <path class="li" d="M14 120h304M170 126v52M162 138h16M162 150h16M162 162h16M52 58V20M52 20h-8v-8h16v8z"/>`,
  d:''},
 caldeiras:{r:[[124,158,96,74],[200,34,78,54],[164,94,78,54],[40,158,78,54],[74,94,84,54],[10,92,56,54]],
  f:`<path class="ol" d="M0 226q10-8 20 0t20 0M300 226q10-8 20 0t20 0M0 244q10-8 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0"/>
  <path class="fu" d="M88 30q-10-10 0-18t-2-12M132 30q-10-10 0-18t-2-12"/>
  <path class="ca" d="M82 90V34h28v56zM126 90V34h28v56z"/><path class="lm" d="M82 42h28v10H82zM126 42h28v10H126z"/>
  <path class="li" d="M38 90V20M38 24l-14 6M300 150V70M300 76l14 6M38 30 300 80"/>
  <path class="ca" d="M70 90h176v60H70zM196 30h86v60h-86z"/>
  <path class="ca" d="M6 150h328l-26 90H32Z"/>
  <path class="li" d="M6 162h324M236 166v60M250 190h40M250 204h34M250 218h28"/><g class="li"><circle cx="262" cy="176" r="4"/><circle cx="280" cy="176" r="4"/><circle cx="298" cy="176" r="4"/></g>`,
  d:`<g class="li"><path d="M136 222v-16a10 10 0 0 1 20 0v16zM166 222v-16a10 10 0 0 1 20 0v16zM196 222v-16a10 10 0 0 1 16 0v16z"/></g><path class="lm" d="M146 220q-5-6 0-12 5 6 0 12zM176 220q-5-6 0-12 5 6 0 12zM204 220q-4-6 0-12 4 6 0 12z"/>`},
 xerador:{r:[[178,158,80,54],[90,158,82,54],[96,84,72,54],[200,60,72,54],[10,158,74,54],[264,158,70,54]],
  f:`<path class="ve" d="M0 214 50 120l34 50 40-90 50 100 56-130 60 110 50-70v124z"/>
  <path class="au" d="M6 40q40-30 80-6t90-14M20 60q40-24 70-6t60-8M250 20q30 16 84 0"/>
  <g class="lx"><path d="M30 100h1M70 20h1M180 110h1M300 110h1M320 50h1M150 46h1M10 140h1" stroke-width="2.4"/></g>
  <path class="li" d="M236 60V8M224 20l12-12 12 12M236 8l-16-4M214 114v44M258 114v44M214 136h44M132 138v20M124 138v20M124 148h8"/>
  <path class="lm" d="M218 6a14 14 0 0 1 20 14z"/>
  <path class="ca" d="M6 158q37-26 74 0zM86 158q41-30 82 0zM174 158q40-30 80 0zM260 158q35-26 70 0zM92 84q36-22 72 0z"/>
  <path class="ch" d="M0 214h340v42H0z"/><path class="li" d="M0 214h340M0 232q40-8 80 0t80 0 80 0 100 0M84 190h6M172 190h6M258 190h6"/>`,
  d:''}};
function planoSab(v,t,sel,p){const P=PLSAB[v.tema]||PLSAB.nave;
 return`<svg class="psab" viewBox="0 0 340 256" xmlns="http://www.w3.org/2000/svg">${P.f}${v.sist.map((z,i)=>{const[x,y,w,h]=P.r[i],ch=z.p>=z.need,nm=LL(t.s[i]),q=p&&p[i];
  return`<g class="sr${ch?' chea':''}${sel&&U.xs.s===i?' on':''}${q&&q.sab?' sb':''}"${sel&&!ch?` data-a="xset" data-k="s" data-v="${i}" role="button" tabindex="0"`:''}><rect class="cx" x="${x}" y="${y}" width="${w}" height="${h}"/><rect class="tr" x="${x+4}" y="${y+h-7}" width="${w-8}" height="3"/><rect class="nv" x="${x+4}" y="${y+h-7}" width="${(w-8)*Math.min(1,z.p/z.need)}" height="3"/><g class="ic" transform="translate(${x+5} ${y+4}) scale(.72)">${ICX[t.ic[i]]}</g><text class="ct" x="${x+w-6}" y="${y+17}" text-anchor="end">${z.p}/${z.need}</text><text class="nm${nm.length>9&&w<70?' ap':''}" x="${x+w/2}" y="${y+32}" text-anchor="middle">${nm}</text>${q&&(q.n||q.d)?`<text class="pt" x="${x+w/2}" y="${y+43}" text-anchor="middle">${q.d>0?'+':''}${q.d} · ${q.n} ${T('pers.','pers.')}</text>`:''}</g>`}).join('')}<g class="dc">${P.d}</g></svg>${p&&p.some(q=>q.sab)?`<p class="xsabo">${T('Sabotaxe en','Sabotaje en')}: <b>${p.map((q,i)=>q.sab?LL(t.s[i]):0).filter(Boolean).join(', ')}</b></p>`:''}`}

// Obxectos debuxados (48×48). Cada trazo: clase:forma. a acento, t claro, s medio, g escuro, l liña fina, L liña grosa. «o x,y,r» é un círculo.
const DBX={
 daga:'t:M24 3 30 27H18z|s:M24 3 30 27h-6z|a:M14 27h20v4H14z|s:M21 31h6v10h-6z|a:M20 41h8v4h-8z',
 sable:'t:M38 4C40 18 30 32 16 38l-2-3C26 28 34 18 35 5z|a:M10 34l8 8-3 2-8-8z|s:M6 40l4 4-3 3-4-4z',
 agulla:'t:M22.500 12h3l-1.500 33z|a:o24,8,5|t:o22.500,6.500,1.500',
 busto:'t:o24,13,8|t:M10 36c0-10 6-14 14-14s14 4 14 14z|s:M24 5a8 8 0 0 1 0 16zM24 22c8 0 14 4 14 14H24z|a:M8 36h32v4H8zM12 40h24v5H12z',
 copa:'l:M12 9H6c0 8 4 10 8 10M36 9h6c0 8-4 10-8 10|a:M12 6h24c0 12-5 18-12 18S12 18 12 6z|s:M24 6h12c0 12-5 18-12 18z|a:M22 24h4v10h-4zM14 34h20v4H14z|t:M10 38h28v5H10z',
 coctel:'a:M11 12h26L24 26z|l:M7 8h34L24 26zM24 26v16M15 43h18|t:o32,6,3',
 botella:'s:M21 3h6v9l5 8v24H16V20l5-8z|t:M16 26h16v10H16z|a:M21 3h6v4h-6zM19 29h10v4H19z',
 frasco:'a:M20 4h8v5h-8z|t:M21 9h6v6l9 20c1 4-1 8-5 8H17c-4 0-6-4-5-8l9-20z|s:M14 33l3-6h14l3 6c2 5-1 10-5 10H17c-4 0-5-5-3-10z',
 taza:'l:M34 20h4c5 0 5 10 0 10h-4M15 10c-3-3 3-4 0-7M24 10c-3-3 3-4 0-7|t:M8 16h26v14c0 8-5 12-13 12S8 38 8 30z|s:M21 16h13v14c0 8-5 12-13 12z',
 corda:'L:o22,28,13|L:o22,28,6|L:M32 19c9-3 9-10 4-14|a:M32 1h8v5h-8z',
 cable:'L:o24,26,14|l:o24,26,9|l:o24,26,4|a:M36 8l6-6 4 4-6 6z|L:M34 16l5-5',
 atizador:'L:M10 40 36 10M36 10l6 1M30 17l8 3|a:M5 38l6 6-4 2-4-4z',
 chave:'t:M30 4a9 9 0 0 0-8 13L6 33l5 6 4 5 16-17a9 9 0 0 0 13-8l-6 5-6-5 1-7z|s:M22 17 6 33l4.500 5.500L27 22z',
 pa:'s:M22 6h4v22h-4z|t:M16 28h16v8c0 6-4 10-8 10s-8-4-8-10z|a:M17 2h14v5H17z|s:M24 28h8v8c0 6-4 10-8 10z',
 piolet:'s:M22 10h4v34h-4z|t:M5 16c8-9 27-10 38-3l-2 4c-9-5-23-4-32 3z|a:M21 39h6v6h-6z',
 gancho:'a:M16 3h16v5H16z|s:M22 8h4v12h-4z|L:M24 20c13 6 11 22-2 22-8 0-10-8-5-12',
 pistola:'t:M4 14h34v8H22l-2 4h-8z|s:M10 22h10l-4 18H8z|a:M36 12h6v10h-6z|l:M20 26c0 4 4 4 6 0',
 ballesta:'s:M22 8h4v36h-4z|L:M6 20c10-12 26-12 36 0|l:M6 20h36|a:M24 2l5 9H19z',
 candelabro:'l:M8 20c0 6 6 8 16 8s16-2 16-8|a:M22 20h4v20h-4zM14 40h20v4H14z|t:M6 11h4v9H6zM22 8h4v12h-4zM38 11h4v9h-4z|a:M8 3c2 2 2 5 0 7-2-2-2-5 0-7zM24 0c2 2 2 5 0 7-2-2-2-5 0-7zM40 3c2 2 2 5 0 7-2-2-2-5 0-7z',
 farol:'l:M18 9a6 6 0 0 1 12 0|s:M14 10h20v4H14z|t:M15 14h18l3 22H12z|a:M24 18c4 5 5 9 0 14-5-5-4-9 0-14z|s:M10 36h28v6H10z',
 foco:'s:M8 12h20l8 6v12l-8 6H8z|a:M36 18l10-5v22l-10-5z|t:M8 12h9v24H8z|l:M18 36v8M10 44h16',
 antorcha:'s:M20 24h8l-2 22h-4z|a:M24 2c9 8 11 16 4 22h-8c-7-6-3-11-1-15 2 3 3 4 5 4 2-4 2-7 0-11z|t:M24 14c3 4 3 7 1 10h-3c-2-3-1-6 2-10z',
 mazo:'s:M20 22l4-2 18 22-4 3z|t:M8 8h22v14H8z|s:M19 8h11v14H19z|a:M5 6h5v18H5zM28 6h5v18h-5z',
 peso:'l:o24,8,5|t:M14 14h20l6 30H8z|s:M24 14h10l6 30H24z|a:M18 26h12v6H18z',
 telescopio:'l:M22 28l-8 18M22 28l8 18M22 28v16|t:M4 30l26-16 4 7L8 37z|s:M30 14l8-5 5 9-9 5z|a:M2 31l4-3 4 7-4 3z',
 lupa:'s:M29 31l4-4 13 13-4 4z|t:o20,20,14|g:o20,20,10|a:M13 19a7 7 0 0 1 7-7v3a4 4 0 0 0-4 4z',
 marco:'a:M6 6h36v36H6z|g:M12 12h24v24H12z|s:M12 36l8-10 6 6 4-4 6 8z|t:o30,18,3',
 claqueta:'t:M6 18h36v24H6z|s:M4 8l36-6 1 7-36 6z|g:M6 18h36v5H6z|a:M10 28h20v3H10zM10 34h14v3H10z',
 reloxo:'a:M8 40h32v5H8z|t:M12 16c0-8 6-12 12-12s12 4 12 12v24H12z|g:o24,20,9|l:M24 20v-6M24 20l4 3',
 anfora:'l:M17 14c-8 0-8 10-3 12M31 14c8 0 8 10 3 12|t:M18 4h12v4l-2 4c8 4 10 12 6 22l-6 10h-8l-6-10c-4-10-2-18 6-22l-2-4z|s:M24 4h6v4l-2 4c8 4 10 12 6 22l-6 10h-4z|a:M14 22h20v3H14z',
 atril:'l:M12 45l12-5 12 5|s:M22 27h4v14h-4z|t:M8 6h32l-2 18H10z|s:M24 6h16l-2 18H24z|a:M8 24h32v3H8z',
 ventilador:'l:o24,20,17|t:M24 16c-6-10 6-12 4 0zM28 20c10-6 12 6 0 4zM24 24c6 10-6 12-4 0zM20 20c-10 6-12-6 0-4z|a:o24,20,4|s:M22 37h4v6h-4zM14 43h20v3H14z',
 almofada:'a:M3 9l8 5-5 3zM45 9l-8 5 5 3zM3 39l8-5-5-3zM45 39l-8-5 5-3z|t:M8 12c10 3 22 3 32 0 3 8 3 16 0 24-10-3-22-3-32 0-3-8-3-16 0-24z|s:M24 14c6 0 11-1 16-2 3 8 3 16 0 24-5-1-10-2-16-2z|g:o24,24,2',
 bengala:'l:M24 12V3M17 13l-5-6M31 13l5-6M14 18H7M34 18h7|s:M21 18h6v26h-6z|a:M21 18h6v5h-6z',
 tripode:'L:M24 12 10 44M24 12l14 32M24 12v30|t:M17 3h14v9H17z|a:M31 5h5v5h-5z',
 testigo:'t:M16 4h16v40H16z|s:M24 4h8v40h-8z|a:M16 14h16v3H16zM16 28h16v3H16z',
 lata:'s:M10 12h20l8 6v26H10z|t:M10 12h9v32h-9z|a:M22 5h10v7H22zM21 26h13v5H21z',
 xoia:'l:M8 5c0 24 32 24 32 0|a:M24 22l7 9-7 13-7-13z|t:M24 22l7 9H17z|t:o10,14,2.500|t:o38,14,2.500|t:o15,20,2.500|t:o33,20,2.500',
 coroa:'a:M6 16l8 8 10-14 10 14 8-8-4 22H10z|s:M24 10l10 14 8-8-4 22H24z|t:M10 34h28v5H10z|t:o6,14,3|t:o24,8,3|t:o42,14,3',
 ovo:'t:M24 4c9 0 14 14 14 24 0 9-6 16-14 16s-14-7-14-16C10 18 15 4 24 4z|s:M24 4c9 0 14 14 14 24 0 9-6 16-14 16z|a:M10 24h28v4H10z',
 papel:'t:M10 4h20l8 8v32H10z|s:M30 4l8 8h-8zM15 18h18v2H15zM15 24h18v2H15zM15 30h9v2h-9z|a:o31,36,5',
 folla:'t:M9 4h30v40H9z|s:M21 13h13v2H21zM21 22h13v2H21zM21 31h13v2H21z|a:M13 12l2 2 3-4 1 1-4 6-3-4zM13 21l2 2 3-4 1 1-4 6-3-4zM13 30h5v5h-5z',
 cheque:'t:M3 13h42v22H3z|s:M7 17h12v2H7zM7 22h8v2H7zM29 29h12v2H29z|a:o33,21,5',
 sobre:'t:M4 11h40v27H4z|s:M4 11h40L24 27z|a:o24,29,5',
 peto:'l:o24,7,4|a:o24,29,16|t:o24,29,12|g:M23 20h2v10h-2zM24 28h7v2h-7z',
 moeda:'a:o24,24,19|s:M24 5a19 19 0 0 1 0 38z|t:o24,24,12|a:M24 15l3 6h6l-5 4 2 7-6-4-6 4 2-7-5-4h6z',
 anel:'L:o24,31,12|a:M24 5l8 8-8 8-8-8z|t:M24 5l8 8H16z',
 violin:'t:M24 14c-8 0-10 8-6 12-6 4-6 16 6 18 12-2 12-14 6-18 4-4 2-12-6-12z|s:M24 14c8 0 10 8 6 12 6 4 6 16-6 18z|a:M22 2h4v24h-4z|g:M19 34h10v2H19z',
 saca:'t:M17 3l7 4 7-4-2 8H19z|t:M16 14h16c8 8 12 18 8 26-2 4-6 5-16 5s-14-1-16-5c-4-8 0-18 8-26z|s:M24 14h8c8 8 12 18 8 26-2 4-6 5-16 5z|a:M15 10h18v5H15z',
 mascara:'l:M8 30 4 45|a:M37 13l7-10 1 14z|t:M4 14c12-6 28-6 40 0 0 12-6 18-12 18-4 0-6-4-8-4s-4 4-8 4C10 32 4 26 4 14z|g:M10 18c4-3 8-2 10 2-4 3-8 2-10-2zM38 18c-4-3-8-2-10 2 4 3 8 2 10-2z',
 abano:'a:M24 42 4 20a28 28 0 0 1 40 0z|s:M24 42V12a28 28 0 0 1 20 8z|t:M23 12h2v30h-2zM11 15l2-1 12 28-2 1zM35 14l2 1-12 28-2-1z|t:o24,42,3',
 tea:'a:M10 8h28l6 34c-4 3-8 3-11 0-3 3-7 3-9 0-3 3-7 3-10 0-3 3-6 3-10 0z|s:M24 8h14l6 34c-4 3-8 3-11 0-3 3-6 3-9 0z|t:M10 5h28v6H10z',
 lingote:'a:M12 16h24l8 22H4z|s:M24 16h12l8 22H24z|t:M12 16h24l-3-5H15z',
 diamante:'t:M12 8h24l8 12H4z|s:M24 8h12l8 12H24z|a:M4 20h40L24 44z|t:M16 20h16l-8 24z',
 libro:'a:M8 6h28a4 4 0 0 1 4 4v32H12a4 4 0 0 1-4-4z|s:M12 38h28v6H12z|t:M16 12h18v8H16z',
 cofre:'a:M6 20c0-8 6-12 18-12s18 4 18 12z|s:M6 20h36v22H6z|t:M4 20h40v4H4zM20 22h8v10h-8z|g:o24,27,2',
 caixa:'l:M40 31h5v-6|a:M9 8h34l-3 14H6z|s:M6 22h36v20H6z|t:M6 22h36v4H6z',
 pedra:'s:M10 16l10-10 14 4 8 14-6 14-18 4-10-12z|t:M20 6l14 4-8 10-12-4z|a:o22,28,3|a:o32,32,2',
 disco:'t:o24,24,19|g:o24,24,5|s:o14,20,4|s:o34,20,4|s:o24,36,4',
 valvula:'s:M22 14h4v16h-4z|t:M4 30h40v12H4z|a:M10 10h28v5H10zM2 28h6v16H2zM40 28h6v16h-6z',
 telefono:'a:M28 2h4v12h-4z|s:M15 12h19v33H15z|t:M18 16h13v8H18z|t:o21,30,1.500|t:o24.500,30,1.500|t:o28,30,1.500|t:o21,35,1.500|t:o24.500,35,1.500|t:o28,35,1.500',
 perruca:'a:M24 4c12 0 18 8 18 20 0 8-2 14-6 20-2-6-2-10-2-16-6 0-14-2-18-8-2 4-4 6-4 10 0 6 0 10-2 14C6 38 4 32 6 24 6 12 12 4 24 4z|s:M24 4c12 0 18 8 18 20 0 8-2 14-6 20-2-6-2-10-2-16-4 0-8-1-10-3z',
 lanza:'s:M22 16h4v30h-4z|t:M24 1l7 15H17z|a:M19 16h10v4H19z',
 menciña:'a:M17 5h14v9H17z|t:M11 14h26v30H11z|a:M22 20h4v6h6v4h-6v6h-4v-6h-6v-4h6z',
 mistos:'s:M5 24h30v18H5z|t:M5 24h30v5H5z|t:M31 8l3 2-10 16-3-2z|a:o33.500,7,4',
 rede:'s:M30 31l3-3 13 13-3 3z|l:o20,20,15|l:M7 13l26 14M7 27l26-14M20 5v30M11 8l18 24M29 8 11 32',
 calma:'a:M28 4a20 20 0 1 0 16 28A17 17 0 0 1 28 4z|t:o38,10,1.500|t:o42,20,1.500|t:o34,18,1',
 xeada:'L:M24 4v40M6.700 14l34.600 20M6.700 34l34.600-20|l:M24 4l-5 5M24 4l5 5M24 44l-5-5M24 44l5-5M6.700 14l7 1M6.700 14l2 7M41.300 34l-7-1M41.300 34l-2-7M6.700 34l2-7M6.700 34l7-1M41.300 14l-7 1M41.300 14l-2 7',
 treboada:'s:M12 26a8 8 0 0 1 2-16 11 11 0 0 1 21 2 7 7 0 0 1 1 14z|a:M24 20l-8 13h7l-3 13 12-17h-7l4-9z',
 fera:'a:M10 6c6 10 8 22 4 36l-4-2c3-12 2-22-3-32zM22 4c6 12 8 26 4 40l-4-2c3-12 2-24-3-36zM34 6c6 10 8 22 4 36l-4-2c3-12 2-22-3-32z',
 febre:'t:M20 7a4 4 0 0 1 8 0v20a9.500 9.500 0 1 1-8 0z|a:o24,36,6|a:M22 16h4v18h-4z',
 choiva:'s:M12 24a8 8 0 0 1 2-16 11 11 0 0 1 21 2 7 7 0 0 1 1 14z|l:M16 30l-3 8M24 30l-3 8M32 30l-3 8M20 39l-2 6M28 39l-2 6',
 obx:'t:M8 16l16-8 16 8v18l-16 8-16-8z|s:M24 24l16-8v18l-16 8z|a:M8 16l16 8 16-8-16-8z'};
const ARMD={vontade:['daga','busto','corda','botella','atizador','pistola','telescopio','candelabro'],telon:['peso','agulla','daga','corda','foco','frasco','atril','cable'],via:['pa','atizador','agulla','botella','frasco','corda','farol','chave'],latitude:['piolet','bengala','testigo','frasco','cable','chave','lata','lanza'],unha:['mazo','sable','frasco','marco','anfora','cable','lupa','reloxo'],directo:['copa','cable','tripode','frasco','peso','taza','claqueta','ventilador'],travesia:['gancho','botella','corda','coctel','pistola','chave','tea','pa'],voda:['daga','mazo','corda','copa','ballesta','antorcha','almofada','taza']};
const BOTD={vontade:['xoia','ovo','papel','peto','coroa','moeda','folla','violin'],telon:['papel','coroa','agulla','saca','mascara','abano','sobre','tea'],via:['lingote','saca','diamante','libro','marco','folla','frasco','cofre'],latitude:['pedra','disco','diamante','caixa','valvula','libro','frasco','telefono'],unha:['marco','anel','papel','mascara','anfora','libro','lupa','caixa'],directo:['cheque','sobre','disco','copa','libro','perruca','folla','papel'],travesia:['xoia','libro','peto','tea','papel','lingote','caixa','busto'],voda:['coroa','moeda','cofre','tea','caixa','sobre','libro','busto']};
const OBXD=['lanza','tea','menciña','mistos','rede'],CARTAD=['calma','xeada','treboada','fera','febre','choiva'];
function dbx(k,tam){const d=DBX[k]||DBX.obx;return`<svg class="dbx" viewBox="0 0 48 48" width="${tam||40}" height="${tam||40}" aria-hidden="true">${d.split('|').map(z=>{const c=z[0],f=z.slice(2);if(f[0]==='o'){const[x,y,r]=f.slice(1).split(',');return`<circle class="d${c}" cx="${x}" cy="${y}" r="${r}"/>`}return`<path class="d${c}" d="${f}"/>`}).join('')}</svg>`}
const dbxArma=(hid,a,rb,tam)=>dbx(a&&a.i!=null?(rb?BOTD:ARMD)[hid]?.[a.i]:'obx',tam);
