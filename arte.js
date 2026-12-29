/* ESTILO: cartel art déco de teatro, anos 30. Campos planos de cor, luz e sombra en metades, raios e chanzos.
   Cada historia ten 5 cores fixas: f fondo, g fondo escuro, t tinta clara (texto), a acento, s apoio. Luz: arriba á esquerda. */
const CORES={ // noir: fondos case negros, luz óso e unha soa cor de acento por historia
 mordomo:{f:'#262221',g:'#0d0b0b',t:'#efe8dc',a:'#dcb25a',s:'#857a74',n:'#0d0b0b'},
 vontade:{f:'#1f2523',g:'#0b0d0c',t:'#ebe5d6',a:'#62c794',s:'#6c7671',n:'#0b0d0c'},
 telon:{f:'#3b121a',g:'#15070a',t:'#ffeadb',a:'#f4b765',s:'#b24a50',n:'#15070a'},
 via:{f:'#1b212b',g:'#0a0c10',t:'#e9ecf2',a:'#f2b83c',s:'#6d7686',n:'#0a0c10'},
 latitude:{f:'#232b2f',g:'#0b0f11',t:'#eef3f4',a:'#f0703a',s:'#7d8c92',n:'#0b0f11'},
 unha:{f:'#252027',g:'#0d0b0f',t:'#efe8ee',a:'#e56a9f',s:'#7b727f',n:'#0d0b0f'},
 directo:{f:'#192527',g:'#090e0f',t:'#e8f1f0',a:'#3fd3c6',s:'#6b7c7d',n:'#090e0f'}};
const raios=(x,y,n,r,a0,a1,c,o=1)=>{let p='';for(let i=0;i<n;i++){const d=(a1-a0)/n,A=(a0+d*i)*Math.PI/180,B=(a0+d*(i+.5))*Math.PI/180;p+=`M${x} ${y}L${(x+r*Math.cos(A)).toFixed(1)} ${(y+r*Math.sin(A)).toFixed(1)}L${(x+r*Math.cos(B)).toFixed(1)} ${(y+r*Math.sin(B)).toFixed(1)}Z`}return`<path d="${p}" fill="${c}" opacity="${o}"/>`};
const R=(x,y,w,h,f,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${e}/>`,P=(d,f,e='')=>`<path d="${d}" fill="${f}" ${e}/>`;
const PORTADA={
 mordomo(c){const N='#0a0909',L='#1b1918',C='#3d3836',V='#c2202f';return R(0,0,400,260,c.f)+raios(200,118,28,340,0,360,c.g,.7)+`<circle cx="200" cy="112" r="88" fill="${c.a}"/>`+P('M200 24A88 88 0 0 1 200 200Z',c.g,'opacity=".16"')
  +P('M258 192Q270 162 281 137L309 144Q315 184 326 230H258Z',N)+P('M258 192Q270 162 281 137L288 138.8Q277 166 267 198Z',C)+P('M279 131L311 139L309 149L277 141Z',c.t)+P('M295 135L311 139L309 149L293 145Z',c.g,'opacity=".22"')+P('M285 134Q283 116 296 115Q310 116 306 139Z',c.t)
  +P('M234 106H346Q344 115 290 115Q236 115 234 106Z',c.t)+P('M290 106H346Q344 115 290 115Z',c.g,'opacity=".25"')+P('M250 106A40 42 0 0 1 330 106Z',c.t)+P('M290 64A40 42 0 0 1 330 106H290Z',c.g,'opacity=".28"')+`<circle cx="290" cy="59" r="6" fill="${c.t}"/>`+P('M258 99A33 34 0 0 1 280 71',`none" stroke="${c.g}" stroke-width="2.4" stroke-linecap="round" opacity=".22`)
  +P('M334 113Q343 129 334 134Q325 129 334 113Z',V)+`<circle cx="334" cy="152" r="3.2" fill="${V}"/>`
  +P('M66 260Q72 196 146 178L180 164H220L254 178Q328 196 334 260Z',N)+P('M66 260Q72 196 146 178L180 164H200V260Z',C)
  +P('M180 164L200 246L220 164Z',c.t)+P('M200 164V246L220 164Z',c.g,'opacity=".2"')
  +P('M180 164L200 246L184 260H148L158 204L168 170Z',L)+P('M220 164L200 246L216 260H252L242 204L232 170Z','#141211')
  +`<ellipse cx="173.5" cy="118" rx="4.5" ry="8" fill="${c.t}"/><ellipse cx="226.5" cy="118" rx="4.5" ry="8" fill="${c.t}"/><ellipse cx="226.5" cy="118" rx="4.5" ry="8" fill="${c.g}" opacity=".3"/>`
  +P('M190 144H210V170H190Z',c.t)+P('M190 150Q200 158 210 150V144H190Z',c.g,'opacity=".3"')+P('M200 150H210V170H200Z',c.g,'opacity=".22"')
  +P('M187 158L200 172L182 177Z',c.t)+P('M213 158L200 172L218 177Z',c.t)+P('M213 158L200 172L218 177Z',c.g,'opacity=".2"')
  +P('M180 164L200 174L220 164V187L200 177L180 187Z',N)+R(196,170,8,11,N)
  +P('M175 106A25 30 0 0 1 225 106Q225 138 200 152Q175 138 175 106Z',c.t)+P('M200 76A25 30 0 0 1 225 106Q225 138 200 152Z',c.g,'opacity=".24"')
  +P('M175 111V100Q174 71 200 70Q226 71 225 100V111H222.4Q222.4 99 214 91Q206 97 195 93.5Q185 90.5 180 96.5Q177.6 102 177.6 111Z',N)
  +P('M182 113Q189 108 196 113Q189 115 182 113ZM204 113Q211 108 218 113Q211 115 204 113Z',N)+P('M180 105Q188 100 197 104L196 106Q188 103 181 107ZM203 101Q212 95 220 101L219 103Q212 99 204 103Z',N)
  +P('M200 115L197 129H202Z',c.g,'opacity=".4"')+P('M188 136Q200 129 212 136Q200 133 188 136Z',N)+P('M194 142Q200 144 206 142',`none" stroke="${N}" stroke-width="1.4" stroke-linecap="round`)
  +P('M72 258Q122 222 182 231V252Q130 244 98 260Z','#2a2624')+P('M116 221Q134 216 152 222V246L143 254L134 247L125 254L116 246Z',c.t)+P('M136 219Q145 219 152 222V246L143 254L136 249Z',c.g,'opacity=".22"')},
 vontade(c){let v='';for(const x of[92,124,156,236,268,300])for(const y of[150,186]){v+=P(`M${x} ${y+22}V${y+7}A7 7 0 0 1 ${x+14} ${y+7}V${y+22}Z`,(x===268&&y===150)||(x===124&&y===186)?c.a:c.g)}
  return R(0,0,400,260,c.f)+raios(200,150,26,330,180,360,c.g,.75)+`<circle cx="316" cy="52" r="24" fill="${c.t}"/><circle cx="325" cy="46" r="21" fill="${c.f}"/>`
  +P('M0 222Q60 196 110 222T230 220T400 214V260H0Z',c.g)
  +P('M78 138H322V224H78Z',c.s)+P('M200 138H322V224H200Z',c.g,'opacity=".28"')+P('M68 138L96 112H304L332 138Z',c.t)+P('M200 112H304L332 138H200Z',c.g,'opacity=".3"')
  +P('M172 224V96L200 70L228 96V224Z',c.t)+P('M200 70L228 96V224H200Z',c.s)+R(196,46,8,28,c.a)+P('M204 48H226L219 55L226 62H204Z',c.a)
  +P('M186 134V112A14 14 0 0 1 214 112V134Z',c.a)+P('M200 98A14 14 0 0 1 214 112V134H200Z',c.g,'opacity=".25"')+P('M187 224V176A13 13 0 0 1 213 176V224Z',c.g)+v
  +P('M160 224H240L252 232H148ZM144 236H256L270 246H130Z',c.t)
  +[24,50,350,376].map((x,i)=>P(`M${x} ${i%2?150:166}Q${x+13} 200 ${x+9} 232H${x-9}Q${x-13} 200 ${x} ${i%2?150:166}Z`,c.g)+P(`M${x} ${i%2?150:166}Q${x-13} 200 ${x-9} 232H${x-3}Q${x-5} 200 ${x} ${i%2?150:166}Z`,c.s,'opacity=".55"')).join('')},
 telon(c){let f='';for(let i=0;i<7;i++){const x=i*21;f+=P(`M${x} 0H${x+21}V${206-i*9}Q${x+10} ${222-i*9} ${x} ${206-i*9}Z`,i%2?c.f:c.s)+P(`M${x+13} 0H${x+21}V${206-i*9}Q${x+17} ${214-i*9} ${x+13} ${212-i*9}Z`,c.g,'opacity=".35"')}
  return R(0,0,400,260,c.g)+P('M200 -20L96 214H304Z',c.a,'opacity=".9"')+P('M200 -20L200 214H304Z',c.f,'opacity=".18"')+R(0,206,400,54,c.f)+P('M96 214A104 15 0 0 0 304 214A104 15 0 0 0 96 214Z',c.t)
  +P('M158 214C164 180 178 168 184 142C180 128 188 118 200 118C212 118 220 128 216 142C222 168 238 182 246 214Q200 222 158 214Z',c.f)+P('M200 118C212 118 220 128 216 142C222 168 238 182 246 214Q222 219 204 218C210 180 206 150 200 118Z',c.g)
  +P('M191 92A11 13 0 1 1 211 92Q210 106 204 109V120H195V109Q191 104 191 92Z',c.t)+`<circle cx="201" cy="74" r="5.5" fill="${c.g}"/>`+P('M189.6 97Q187 77 201 76.5Q215 77 212.4 97Q211 88 206 85Q199 87 194 85Q190.6 89 189.6 97Z',c.g)
  +P('M186 128Q160 116 146 88L152 85Q168 106 190 116ZM214 128Q240 118 250 88L256 91Q248 122 220 138Z',c.t)+`<circle cx="148" cy="85" r="5" fill="${c.t}"/><circle cx="254" cy="88" r="5" fill="${c.t}"/>`
  +f+`<g transform="translate(400 0) scale(-1 1)">${f}</g>`+P('M0 0H400V26Q384 46 366 26Q350 46 333 26Q316 46 300 26Q283 46 266 26Q250 46 233 26Q216 46 200 26Q183 46 166 26Q150 46 133 26Q116 46 100 26Q83 46 66 26Q50 46 33 26Q16 46 0 26Z',c.a)+R(0,0,400,8,c.t)
  +[...Array(9)].map((_,i)=>P(`M${26+i*40} 260V250A14 14 0 0 1 ${54+i*40} 250V260Z`,c.g)).join('')},
 via(c){let n='';for(let i=0;i<46;i++){const x=(i*89)%400,y=(i*53)%200;n+=`<circle cx="${x}" cy="${y}" r="${i%3?1.4:2.3}" fill="${c.t}" opacity="${i%2?.9:.5}"/>`}
  return R(0,0,400,260,c.f)+P('M0 150L70 74L116 122L176 50L244 128L300 82L400 160V260H0Z',c.s,'opacity=".55"')+P('M176 50L200 78L188 84L180 78L166 88L156 74ZM70 74L88 93L76 98L66 92L54 91Z',c.t)+P('M176 50L244 128L300 82L400 160V260H200Z',c.g,'opacity=".3"')
  +P('M0 206Q100 190 200 204T400 196V260H0Z',c.t)+P('M222 128L-20 76V120L222 168Z',c.a,'opacity="0"')
  +P('M150 214L-10 176V104L150 86Z',c.g)+[0,1,2,3].map(i=>P(`M${132-i*36} ${112-i*-1.5}V${142-i*-.6}L${108-i*36} ${143-i*-1}V${114-i*-1.5}Z`,c.a)).join('')+P('M150 170L-10 146V152L150 178Z',c.a)
  +P('M146 226V96Q146 66 200 60Q254 66 254 96V226Z',c.s)+P('M200 60Q254 66 254 96V226H200Z',c.g,'opacity=".55"')+P('M160 122V98Q162 82 200 78Q238 82 240 98V122Z',c.g)+P('M166 118V100Q168 88 196 84V118Z',c.a)+P('M204 84Q232 88 234 100V118H204Z',c.a,'opacity=".75"')
  +P('M196 60H204V226H196Z',c.t)+P('M146 140H254V148H146ZM146 156H254V160H146Z',c.a)+`<circle cx="200" cy="184" r="19" fill="${c.g}"/><circle cx="200" cy="184" r="14" fill="${c.t}"/><circle cx="200" cy="184" r="8" fill="${c.a}"/>`
  +P('M200 184L330 262H80Z',c.a,'opacity=".3"')+P('M132 226H268L286 246Q200 226 114 246Z',c.g)+P('M90 260Q120 224 160 238Q200 222 242 238Q286 224 312 260Z',c.t)+n},
 latitude(c){return R(0,0,400,260,c.f)+raios(300,176,22,380,180,360,c.t,.55)+`<circle cx="300" cy="120" r="34" fill="${c.a}"/>`+P('M0 176L54 128L92 150L150 104L214 160L262 138L330 168L400 134V260H0Z',c.s)+P('M150 104L214 160L176 170L150 150ZM54 128L92 150L70 164ZM400 134V178L352 168Z',c.g,'opacity=".25"')+P('M0 196Q120 180 220 194T400 186V260H0Z',c.t)
  +P('M88 212L98 190H104L98 212ZM150 212L146 190H152L160 212ZM208 212L214 190H220L216 212Z',c.g)+P('M70 190V160Q70 146 86 146H232Q250 146 254 162V190Z',c.a)+P('M70 172H254V190H70Z',c.g,'opacity=".28"')+[88,118,148,178,208].map((x,i)=>`<rect x="${x}" y="154" width="18" height="14" rx="4" fill="${i===3?'#ffe08a':c.g}"/>`).join('')
  +P('M284 206V112L292 60L300 112V206Z',c.g)+P('M280 130H304V134H280ZM276 154H308V158H276ZM272 178H312V182H272Z',c.g)+`<circle cx="292" cy="58" r="5" fill="${c.a}"/>`+P('M284 112L292 60V206H284Z',c.s)
  +P('M330 212Q326 184 340 178Q336 168 346 165Q357 168 353 178Q366 186 362 212Z',c.g)+P('M334 212Q333 192 344 184Q352 194 350 212Z',c.t)+P('M343 212Q344 196 344 184Q352 194 350 212Z',c.s,'opacity=".45"')+P('M345 171L336 175L346 177Z',c.a)+P('M0 232Q140 214 260 230T400 224V260H0Z',c.g)},
 unha(c){let m='';return R(0,0,400,260,c.f)+raios(200,120,30,320,0,360,c.g,.6)
  +P('M112 214L142 40H150L128 214ZM288 214L258 40H250L272 214Z',c.g)+R(104,38,192,140,c.a)+R(200,38,96,140,c.g,'opacity=".28"')+R(114,48,172,120,c.g)+R(120,54,160,108,c.t)
  +P('M120 162V126L158 92L184 118L214 80L280 140V162Z',c.s)+P('M214 80L280 140V162H214Z',c.f,'opacity=".55"')+`<circle cx="152" cy="80" r="13" fill="${c.a}"/>`+P('M100 178H300V188H100Z',c.g)
  +[[104,38],[296,38],[104,178],[296,178]].map(([x,y])=>`<path d="M${x-9} ${y}L${x} ${y-9}L${x+9} ${y}L${x} ${y+9}Z" fill="${c.t}"/>`).join('')
  +R(0,222,400,38,c.g)+P('M228 226A34 7 0 0 0 296 226A34 7 0 0 0 228 226Z',c.a)
  +`<g transform="rotate(-28 262 196)">`+R(258,150,8,66,c.t).replace('262','262')+P('M236 128H288V160H236Z',c.a)+P('M262 128H288V160H262Z',c.g,'opacity=".35"')+R(230,124,7,40,c.t)+R(287,124,7,40,c.t)+`</g>`
  +P('M52 222V204H64V190H92V204H104V222Z',c.a)+P('M78 190H92V204H104V222H78Z',c.g,'opacity=".3"')+`<text x="78" y="217" text-anchor="middle" font-family="Federo" font-size="15" fill="${c.g}">27</text>`},
 directo(c){return R(0,0,400,260,c.g)+[60,140,260,340].map((x,i)=>P(`M${x-8} 22H${x+8}L${x+(i<2?70:-20)} 214H${x+(i<2?-10:-90)}Z`,i%2?c.s:c.a,'opacity=".32"')).join('')+R(0,14,400,7,c.t,'opacity=".5"')+[60,140,260,340].map(x=>P(`M${x-13} 14H${x+13}L${x+9} 36H${x-9}Z`,c.t)).join('')
  +P('M0 206H400V260H0Z',c.f)+P('M96 206L112 178H288L304 206Z',c.s)+P('M200 178H288L304 206H200Z',c.g,'opacity=".25"')+P('M112 178L122 160H278L288 178Z',c.a)
  +raios(200,160,14,86,180,360,c.a,1)+P('M150 160A50 50 0 0 1 250 160Z',c.g)+P('M178 160V144Q178 130 200 130Q222 130 222 144V160Z',c.t)+R(195.5,124,9,8,c.t)+P('M195.5 126Q200 130 204.5 126V124H195.5Z',c.g,'opacity=".3"')+`<path d="M189 112A11 13 0 1 1 211 112Q209 127 200 127Q191 127 189 112Z" fill="${c.t}"/>`+P('M200 99A11 13 0 0 1 211 112Q209 127 200 127Z',c.g,'opacity=".22"')+P('M188.6 113Q186.5 97.5 200 97Q213.5 97.5 211.4 113Q210.6 106.5 206.5 103.5Q198 106.5 192.6 103Q189.6 106.5 188.6 113Z',c.g)+P('M196 131L200 136L204 131L203 152L200 156L197 152Z',c.g)
  +P('M30 260L52 170H58L48 260ZM92 260L64 170H58L82 260Z',c.t)+P('M22 122H86V170H22Z',c.f)+P('M22 146H86V170H22Z',c.g,'opacity=".4"')+P('M86 134L112 124V168L86 158Z',c.t)+`<circle cx="38" cy="110" r="15" fill="${c.a}"/><circle cx="70" cy="110" r="15" fill="${c.a}"/><circle cx="38" cy="110" r="5" fill="${c.g}"/><circle cx="70" cy="110" r="5" fill="${c.g}"/><circle cx="32" cy="132" r="4" fill="${c.s}"/>`
  +R(296,60,82,34,c.s)+`<text x="337" y="84" text-anchor="middle" font-family="Federo" font-size="19" fill="${c.g}">EN VIVO</text>`}};
const NOIR=`<radialGradient id="vin" cx=".5" cy=".46" r=".72"><stop offset=".5" stop-opacity="0"/><stop offset="1" stop-opacity=".7"/></radialGradient><rect width="400" height="260" fill="url(#vin)"/>`;
const portada=(id,cls='')=>`<svg class="portada ${cls}" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${PORTADA[id](CORES[id])}${NOIR}</svg>`;
// Medallóns: unha placa déco por personaxe, sempre a mesma cor para a mesma persoa dentro da partida
const MC=[['#e65f4b','#fff1d8'],['#2f7fb8','#e9f6ff'],['#e9b23a','#3a2405'],['#4a9b6a','#f0ffe9'],['#8a5bb0','#fbeeff'],['#d9708f','#fff0f4'],['#2b9c9c','#eaffff'],['#b0632c','#ffeedd'],['#6b7fd1','#f0f3ff'],['#98a63a','#1f2505'],['#c2453f','#ffe9e0'],['#38597a','#e6f2ff'],['#e8894a','#381703'],['#5e7d57','#f2ffea'],['#a83f7c','#ffeaf6'],['#5db4d6','#06283a'],['#7b5140','#ffeede'],['#c8a2e0','#2b1140'],['#3f8f86','#eafffb'],['#d5c25a','#2e2804']];
// Retratos: mesmo debuxo ca o mordomo da portada (metade en luz, metade en sombra). Cada personaxe ármase con pezas escollidas á man
// (peiteado h, sombreiro s, roupa r, pel k, cor do pelo c/w, barba b, bigote m, lentes g, extras x) e o resto (forma da cara, ollos, cellas, nariz, boca,
// inclinación da cabeza, ombreiros) sae do seu número, para que non haxa dúas caras iguais na mesma historia.
const RETR={
vontade:['h1 w g1 rw m xn','sb h3 c2 rs l','h0 b rt x1 xg','h7 c3 rf l e1','sg c1 rv m2','h16 rj c1 g5','h5 rd l e xr','st w o rb m1','sn c2 ra xf','h10 rb m xc','h4 rk g k1','h14 rw b1','h17 c3 rh e l','w rl b xk g3 h14','sl m2 rc xa','sd h9 c3 ra l','h5 w rt xa g4','h12 ra k1 b2','sk rd e1 l k1 xm','sp ru k2 m'],
telon:['h15 b1 rc','h3 c2 rd l','sh h8 c1 rj xn','h12 g1 rs c1','h1 rb m1','h0 w rt g5 xp','h5 w ra xa g3','sg ro b x1 k1','h16 rj l e','h14 g rs xa','h5 rd e1 l k1 xr','sw rh k2','h10 c4 rs l e','h9 w rf l xa','sf rt m xg','sm h2 ru c2 xf','h2 w rw b1','h4 c1 rv g4','si h7 rd e l','h13 w rc xa e'],
via:['sl o rw m1','sc c2 rc l','h10 c3 rv g5','sr h5 w rf e1 l xa','sb c1 rz m','sq ro b k1 x1','sx h8 c2 ra','sm w m2 rm xq','h3 rj k1 xh','sd w rc xa g3','sf h0 rt g2','h8 c1 g1 rl','h0 c3 rb xr','h16 rk l','h1 w rl b','su rc b2','h7 c1 rv e g4','sp c2 ru m','h15 c1 rw xc m','sk ro e1 k2'],
latitude:['sw b rp x1 c2','h12 g1 rv k2','sh h10 c2 rj m','sk ra l k1 e1','su g rp k1','h5 c1 rl xk g4','sg ro b2 c3 xq','h3 rl k1','h0 w rt xa','sb rs m1 k2 xh','h13 c2 rp l xf','h15 w b rh xa','h16 rz k1','h14 w b rf','h8 rj k1 e','sm ru m c1','h6 rh e1 k2','sf rc xc g2','sq h17 c3 rj','h1 w rl xa b1 g3'],
unha:['h0 c1 g1 rt','h11 rk e k1 l','h8 c2 ra l xn','sp ru m2 x1','h7 c3 rf l e1','rt m k1 g2 sl','h2 c3 ro b','h5 c1 rv g4','h10 m1 rb b1','sk rd e1 k2 l','h14 g rt','h17 c4 rh l e','h15 w b rw','h13 c1 rb l','sw rz x1','sd w rd e1 xa l','h12 b1 rj k1','sf h3 rc l c2','h1 m2 rc xc','h4 c3 rs xh'],
directo:['h9 c3 rd l e1','h12 g1 rh c1','rz xf c2 h17','h5 rt l g4','rj b c1 x1 sg xh','sr h7 c4 rf e1 l xa','h1 w g2 rc','h11 c2 ra e k1 l','sh h12 ro k2','h16 rc l e','h10 c3 rv xm','h13 rz xq','sw rh','h3 c1 rl g3','h0 rt m1 xc','sh h17 c2 rj','st rb m1 b1','h9 w g rv xa','h2 rs b2 c1 g5','sm h8 ru x1']};
const escurece=(c,k)=>'#'+[1,3,5].map(i=>Math.round(parseInt(c.slice(i,i+2),16)*k).toString(16).padStart(2,'0')).join('');
function retrato(hid,i,a,b){const sp=(RETR[hid]||[])[i];if(!sp)return'';const t=sp.split(' '),has=k=>t.includes(k),q=r=>{const z=t.find(x=>r.test(x));return z?z.slice(1):''},si=Object.keys(RETR).indexOf(hid),
  hp=q(/^h\d+$/),hat=q(/^s[a-z]$/),out=q(/^r[a-z]$/),k=+(q(/^k\d$/)||0),N='#0b0a0a',C='#3d3836',S=['#f1e6d6','#d2ac88','#8e6548'][k],HT='#161312',K=a,K2=escurece(a,.62),K3=escurece(a,.42),W='#f4efe6',
  HC=has('w')?'#a8a097':({1:'#5a3d2b',2:'#8a3b22',3:'#c8ac6e',4:'#e6e0d4'})[q(/^c\d$/)]||(k?N:[N,N,'#3b2a20',N,'#4a3324'][(i+si)%5]),
  fv=+(q(/^f\d$/)||(i*7+si*3)%5),ev=has('g2')?9:(i*3+si)%5,bv=(i*5+si*2)%5,nv=(i+si)%4,mv=(i*7+si)%5,til=[-4,-2,0,2,4][(i*2+si)%5],om=has('x1')?1:[0,2,0,3][(i+si*2)%4],
  c=(x,y,r,f,e='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`,sm=(d,o=.22,e='')=>P(d,'#000',`opacity="${o}" ${e}`),l=(d,col,w,e='')=>`<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${e}/>`,
  SH=['M134 186Q138 170 160 167L184 161H216L240 167Q262 170 266 186Z','M124 186Q128 167 156 164L184 160H216L244 164Q272 167 276 186Z','M142 186Q146 173 164 169L185 162H215L236 169Q254 173 258 186Z','M138 186Q146 176 166 170L186 162H214L234 170Q254 176 262 186Z'][om],
  FA=['M175 106A25 30 0 0 1 225 106Q225 138 200 152Q175 138 175 106Z','M174 108A26 28 0 0 1 226 108Q226 136 213 146Q200 153 187 146Q174 136 174 108Z','M175 106A25 30 0 0 1 225 106V132Q224 144 210 150.5H190Q176 144 175 132Z','M177 104A23 29 0 0 1 223 104Q223 140 200 156Q177 140 177 104Z','M174 104A26 29 0 0 1 226 104Q225 128 212 142L200 153L188 142Q175 128 174 104Z'][fv],ex=fv===3?2:0,
  gh=x=>`<g transform="rotate(${til} 200 150)">${x}</g>`,CL='clip-path="url(#rl)"',CR='clip-path="url(#rr)"';
  let o='',z='';
  // detrás da cabeza (xira coa cabeza)
  z={4:P('M169 186V100Q169 67 200 67Q231 67 231 100V186Z',HC),9:P('M167 186Q160 152 168 130Q162 100 175 82Q187 67 200 67Q213 67 225 82Q238 100 232 130Q240 152 233 186Z',HC),5:c(200,66,11,HC),6:c(200,90,33,HC)+c(176,104,14,HC)+c(224,104,14,HC)+c(184,76,14,HC)+c(216,76,14,HC),
    8:P('M222 84Q246 92 242 128Q238 150 229 158Q236 128 224 102Z',HC),3:P('M171 140V100Q171 68 200 68Q229 68 229 100V140Z',HC),11:c(168,98,11,HC)+c(232,98,11,HC),12:[[180,82,10],[193,75,11],[207,75,11],[220,82,10],[174,95,8],[226,95,8]].map(p=>c(p[0],p[1],p[2],HC)).join(''),
    13:[[229,112],[231,124],[230,136],[228,148],[225,160],[222,171]].map((p,j)=>`<ellipse cx="${p[0]}" cy="${p[1]}" rx="${6-j*.4}" ry="7.5" fill="${HC}"/>`).join('')+c(221,179,3,b),
    15:P('M171 152V100Q171 67 200 67Q229 67 229 100V152Q222 158 217 150V104H183V150Q178 158 171 152Z',HC),16:P('M172 132V100Q172 68 200 68Q228 68 228 100V118Z',HC)}[hp]||'';
  if(out==='p')z+=c(200,112,41,'#d8d0c3')+sm('M200 71A41 41 0 0 1 200 153Z',.18)+c(200,112,33,N);
  if(out==='h')z+=P('M166 150Q160 72 200 68Q240 72 234 150Z',K2)+sm('M200 68Q240 72 234 150H200Z',.25);
  if(hat==='d')z+=`<ellipse cx="200" cy="90" rx="50" ry="10" fill="${HT}"/>`;
  o+=gh(z);
  // ombreiros e roupa
  const lit=(col,cl)=>P(SH,col)+P(SH,cl,CL);
  o+={l:P(SH,'#ece5d9')+sm(SH,.2,CR),a:lit('#2a2624','#57514d'),w:P(SH,'#e9e2d6')+sm(SH,.2,CR),z:P(SH,'#e9e2d6')+sm(SH,.2,CR)+`<g clip-path="url(#rs)">${l('M120 171H280M120 178H280M120 185H280',N,2.6)}</g>`,f:lit(N,C)}[out]||lit(N,C);
  if(out!=='p'&&out!=='j')o+=R(190,144,20,22,S)+sm('M190 150Q200 158 210 150V144H190Z',.28)+sm('M200 150H210V166H200Z',.2);
  const cam=P('M186 161L200 186L214 161Z',W)+sm('M200 161V186L214 161Z',.18);
  o+={t:cam+P('M196.5 165H203.5L205.5 186H194.5Z',K2)+P('M196 163H204L202.5 169H197.5Z',K),
   b:cam+P('M187 162L200 169L213 162V177L200 171L187 177Z',N)+R(197.5,165.5,5,7,N),
   d:P('M183 161Q200 184 217 161Z',S)+sm('M200 161V173Q210 170 217 161Z',.2)+[[190,169],[195,173],[200,175],[205,173],[210,169]].map(p=>c(p[0],p[1],1.7,b)).join(''),
   c:P('M180 169L189 146L201 173Z','#57514d')+P('M220 169L211 146L199 173Z','#1f1c1b'),
   a:P('M178 186V170H222V186Z','#e9e2d6')+sm('M200 170H222V186H200Z',.16)+P('M178 170L186 161H190.5L183.5 170Z','#e9e2d6')+P('M222 170L214 161H209.5L216.5 170Z','#cfc8bc'),
   u:R(187,158,26,6,K2)+c(200,171,2.3,K)+c(200,180,2.3,K)+P('M146 171L164 166L165 170L147 175Z',K)+P('M254 171L236 166L235 170L253 175Z',K2),
   m:R(187,158,26,6,K2)+P('M176 163L226 186H212L170 168Z',K)+c(222,172,3,b)+c(230,174,3,b)+P('M146 171L164 166L165 170L147 175Z',b),
   s:P('M183 156Q200 168 217 156V170Q200 182 183 170Z',K2)+sm('M200 163Q209 162 217 156V170Q209 176 200 177Z',.2)+P('M203 173L216 172L213 186H202Z',K2),
   p:P('M176 173Q177 158 200 158Q223 158 224 173Q200 184 176 173Z','#d8d0c3')+sm('M200 158Q223 158 224 173Q212 178 200 179Z',.18)+R(199,178,2,8,K),
   j:R(188,149,24,17,C)+R(200,149,12,17,N)+l('M189 154H211M189 159H211','#000',.8),
   l:P('M187 161L200 186L213 161Z','#2a2624')+R(224,171,2.6,11,K),
   o:P('M172 186L180 164H188L183 186Z',K2)+P('M228 186L220 164H212L217 186Z',K3)+c(184,170,2,b)+c(216,170,2,b),
   f:P('M183 161Q200 180 217 161Z',S)+P('M168 186Q168 166 185 157Q193 172 200 176Q207 172 215 157Q232 166 232 186Z','#d8d0c3')+sm('M200 176Q207 172 215 157Q232 166 232 186H200Z',.2),
   v:P('M188 160L200 172L186 174Z',W)+P('M212 160L200 172L214 174Z','#d9d2c6')+P('M186 163L200 180L214 163L224 166L200 186L176 166Z',K2),
   k:P('M186 161Q200 176 214 161Z',S)+P('M183 160L210 186H196L178 165Z',K2)+P('M217 160L190 186H204L222 165Z',K3),
   h:l('M192 166V180M208 166V180',W,1.6)+P('M180 168Q200 156 220 168Q200 176 180 168Z',K3),
   w:cam+P('M174 186V169L187 161L200 181L213 161L226 169V186Z','#1f1c1b')+P('M197 164H203L204.5 181H195.5Z',K2),
   z:''}[out]||'';
  // cabeza
  z=`<ellipse cx="${173.5+ex}" cy="118" rx="4.5" ry="8" fill="${S}"/><ellipse cx="${226.5-ex}" cy="118" rx="4.5" ry="8" fill="${S}"/><ellipse cx="${226.5-ex}" cy="118" rx="4.5" ry="8" fill="#000" opacity=".3"/>`+P(FA,S)+sm(FA,k?.28:.19,CR);
  const BC=has('w')&&!k?'#6f6861':HC===N||k?N:escurece(HC,.7);
  z+=[P('M180 105Q188 100 197 104L196 106Q188 103 181 107ZM203 104Q212 100 220 105L219 107Q212 103 204 106Z',BC),l('M181 105.5Q189 99 197 104M203 104Q211 99 219 105.5',BC,1.7),P('M181 102.5H197V106H181ZM203 102.5H219V106H203Z',BC),l('M181 102L196.5 106M219 102L203.5 106',BC,2.2),l('M181 106.5L196.5 102.5M219 106.5L203.5 102.5',BC,2)][bv];
  const ol=(x)=>`<ellipse cx="${x}" cy="113.5" rx="5.6" ry="3.5" fill="#fff"/>`+c(x+.6,113.5,2.4,N)+l(`M${x-6.2} 112Q${x} 107.5 ${x+6.2} 112`,N,1.6);
  z+=ev===9?'':[P('M182 113Q189 108 196 113Q189 115 182 113ZM204 113Q211 108 218 113Q211 115 204 113Z',N),ol(189)+ol(211),l('M183 113H195M205 113H217',N,2.4)+l('M184 115.5Q189 117 194 115.5M206 115.5Q211 117 216 115.5',N,.9,'opacity=".5"'),c(189,113,3.8,'#fff',`stroke="${N}" stroke-width="1.1"`)+c(189.5,113,1.9,N)+c(211,113,3.8,'#fff',`stroke="${N}" stroke-width="1.1"`)+c(211.5,113,1.9,N),l('M183 114.5Q189 109 195 114.5M205 114.5Q211 109 217 114.5',N,2.1)][ev];
  z+=[sm('M200 115L197 129H202Z',.4),l('M201 111V127Q200 131 196 129.5',N,1.2,'opacity=".7"'),l('M196.5 127.5Q200 131.5 203.5 127.5',N,1.3,'opacity=".7"'),sm('M200 116L195 128Q200 132 205 128Z',.3)][nv];
  if(has('xa'))z+=l('M187.5 123Q185 129 187.5 135M212.5 123Q215 129 212.5 135M192 95.5H208',N,.9,'opacity=".28"');
  if(has('xf'))z+=[[184,122],[188,125],[192,122],[208,122],[212,125],[216,122],[196,124],[204,124]].map(p=>c(p[0],p[1],.9,'#8a5a3a','opacity=".8"')).join('');
  if(has('xq'))z+=l('M183 118L190 132M185 126L189 124',escurece(S,.6),1.3);
  if(has('xm'))z+=c(209,134,1.4,N);
  if(has('l'))z+=l('M182.5 112.5L179 110M217.5 112.5L221 110',N,1.3)+P('M193.5 139Q197 136 200 137.5Q203 136 206.5 139Q200 145.5 193.5 139Z','#b3323a');
  else if(!has('b'))z+=[l('M194 141Q200 143.5 206 141',N,1.5),l('M194 141.5Q201 143 207 138.5',N,1.5),l('M194 142.5Q200 140 206 142.5',N,1.5),l('M196.5 141H203.5',N,2.2),P('M193 139Q200 147 207 139Z','#3a1512')+P('M195 139.6H205L204 141.5H196Z','#fff')][mv];
  const MU=k=>[P('M188 136Q200 128.5 212 136Q200 133 188 136Z',HC),P('M184 133Q192 137 200 132Q208 137 216 133Q210 140 200 135.5Q190 140 184 133Z',HC),P('M187 131Q200 127 213 131L215 141Q207 136 200 137Q193 136 185 141Z',HC)][k];
  if(has('b'))z+=P('M176.5 120Q177 147 200 156Q223 147 223.5 120Q219 135 209 134Q200 130 191 134Q181 135 176.5 120Z',HC)+l('M195 142H205',has('w')?'#4a4541':'#3d3836',1.4);
  else if(has('b1'))z+=P('M191 136Q200 131 209 136L208 150Q200 158 192 150Z',HC)+l('M196 141.5H204',S,1.3);
  else if(has('b2'))z+=P('M175 112L181 114Q181 134 192 144L187 148Q176 138 175 112Z',HC)+P('M225 112L219 114Q219 134 208 144L213 148Q224 138 225 112Z',HC);
  if(has('m'))z+=MU(0);if(has('m1'))z+=MU(1);if(has('m2'))z+=MU(2);
  if(has('g'))z+=c(189,113,8.2,'rgba(255,255,255,.2)',`stroke="${N}" stroke-width="1.8"`)+c(211,113,8.2,'rgba(255,255,255,.2)',`stroke="${N}" stroke-width="1.8"`)+l('M197.2 112Q200 110.5 202.8 112M180.8 112L175.5 110M219.2 112L224.5 110',N,1.6);
  if(has('g1'))z+=`<rect x="180" y="106.5" width="17" height="13" rx="3.5" fill="rgba(255,255,255,.18)" stroke="${N}" stroke-width="2.6"/><rect x="203" y="106.5" width="17" height="13" rx="3.5" fill="rgba(255,255,255,.18)" stroke="${N}" stroke-width="2.6"/>`+l('M197 111H203M180 110L175.5 108.5M220 110L224.5 108.5',N,2.2);
  if(has('g2'))z+=P('M179.5 107H197.5V114Q197 120 189 120Q180 120 179.5 114ZM202.5 107H220.5V114Q220 120 211 120Q203 120 202.5 114Z',N)+l('M197 109H203M180 109L175.5 108M220 109L224.5 108',N,2)+l('M183 110L187 116M206 110L210 116','#fff',1.2,'opacity=".35"');
  if(has('g3'))z+=P('M181.5 115H196.5Q196.5 123 189 123Q181.5 123 181.5 115ZM203.5 115H218.5Q218.5 123 211 123Q203.5 123 203.5 115Z','rgba(255,255,255,.28)',`stroke="${N}" stroke-width="1.6"`)+l('M196.5 116Q200 114.5 203.5 116M181.5 115.5L175.5 112M218.5 115.5L224.5 112',N,1.4);
  if(has('g4'))z+=P('M177.5 105.5L197 109.5Q197.5 120 189 120Q181 120 180 113ZM222.5 105.5L203 109.5Q202.5 120 211 120Q219 120 220 113Z','rgba(255,255,255,.2)',`stroke="${K3}" stroke-width="2.6" stroke-linejoin="round"`)+l('M197 111.5H203',K3,2);
  if(has('g5'))z+=`<ellipse cx="189" cy="113.5" rx="6.6" ry="4.6" fill="rgba(255,255,255,.22)" stroke="#c2a24e" stroke-width="1.3"/><ellipse cx="211" cy="113.5" rx="6.6" ry="4.6" fill="rgba(255,255,255,.22)" stroke="#c2a24e" stroke-width="1.3"/>`+l('M195.6 113Q200 110.5 204.4 113','#c2a24e',1.3);
  if(has('xg'))z+=l('M205 142L222 140','#5a3d2b',4.2)+l('M222.5 140L224 139.8','#e0703a',4.2)+l('M226 135Q223 129 228 125Q232 121 228 115',W,1.2,'opacity=".6"');
  if(has('xp'))z+=l('M205 142Q213 147 219 143',N,2.4)+`<rect x="217" y="135" width="8" height="9" rx="1.5" fill="#5a3d2b"/>`+l('M221 131Q218 126 222 122',W,1.2,'opacity=".6"');
  if(has('o'))z+=c(211,113,8.6,'rgba(255,255,255,.22)',`stroke="${b}" stroke-width="2"`)+l('M219 117Q226 132 220 152',N,1);
  if(has('xc'))z+=l('M205 141.5L223 136',W,2)+l('M223 136L226 135.2','#e0703a',2.2)+l('M227 131Q224 126 229 122Q233 118 229 113',W,1.1,'opacity=".6"');
  // peiteado por diante
  z+={0:P('M175 111V100Q174 71 200 70Q226 71 225 100V111H222.4Q222.4 99 214 91Q206 97 195 93.5Q185 90.5 180 96.5Q177.6 102 177.6 111Z',HC),
   1:P('M174.6 116V103Q175 96 178.4 93V111Z',HC)+P('M225.4 116V103Q225 96 221.6 93V111Z',HC)+l('M188 84Q194 79 201 79',W,1.4,'opacity=".5"'),
   2:P('M175 110V100Q174 72 200 71Q226 72 225 100V110H222.5Q222 96 212 91Q200 88 188 91Q178 96 177.5 110Z',HC),
   3:P('M176 105Q176 78 200 76Q224 78 224 105Q212 99.5 200 99.5Q188 99.5 176 105Z',HC),
   4:P('M175.5 112Q174 80 200 75Q226 80 224.5 112Q220 92 200 86Q180 92 175.5 112Z',HC),
   5:P('M175.5 112Q174 80 200 75Q226 80 224.5 112Q220 92 200 86Q180 92 175.5 112Z',HC),
   6:P('M175 106Q175 76 200 74Q225 76 225 106Q213 92 200 92Q187 92 175 106Z',HC),
   7:P('M174.5 114Q170 73 200 70Q230 73 225.5 114Q224 101 216 96Q209 104 200 96Q191 104 184 96Q176 101 174.5 114Z',HC),
   8:P('M175.5 110Q174 76 200 73Q226 76 224.5 110Q220 92 204 89Q186 88 175.5 110Z',HC),
   9:P('M175.5 112Q173 80 200 75Q227 80 224.5 112Q221 93 207 88Q188 87 175.5 112Z',HC),
   10:P('M175 110V99Q175 80 188 70Q204 56 221 68Q229 78 225 110H222.5Q223 95 213 91Q198 93 187 88Q178 96 177.5 110Z',HC),
   11:P('M175.5 112Q174 80 200 75Q226 80 224.5 112Q220 92 200 86Q180 92 175.5 112Z',HC),
   12:P('M175 108Q175 84 200 82Q225 84 225 108Q214 94 200 94Q186 94 175 108Z',HC),
   13:P('M175.5 110Q174 76 200 73Q226 76 224.5 110Q220 92 204 89Q186 88 175.5 110Z',HC),
   14:l('M186 86Q193 79 202 78',W,1.6,'opacity=".55"'),
   15:P('M176 108Q176 78 200 76Q224 78 224 108Q220 92 200 89Q180 92 176 108Z',HC),
   16:P('M175 114Q171 74 200 72Q229 74 226 106Q216 88 202 95Q186 106 177 124Z',HC),
   17:P('M175 110Q173 92 178 84L182 74L188 82L194 68L200 80L207 67L212 80L219 73L222 85Q227 94 225 110Q222 96 212 92Q200 96 188 92Q178 96 175 110Z',HC)}[hp]||(hat&&!'kwcu'.includes(hat)?P('M174.6 116V101H178V111Z',HC)+P('M225.4 116V101H222V111Z',HC):'');
  if(has('xr'))z+=[0,72,144,216,288].map(g=>`<ellipse cx="222" cy="88" rx="3.4" ry="5.4" fill="${b}" transform="rotate(${g} 222 93)"/>`).join('')+c(222,93,2.6,K3);
  z+={f:`<ellipse cx="200" cy="90" rx="39" ry="7" fill="${HT}"/>`+P('M177 89Q175 63 190 60Q200 66 210 60Q225 63 223 89Z',HT)+R(177,82,46,6,K2),
   c:P('M172 106Q168 66 200 64Q232 66 228 106Q214 97 200 97Q186 97 172 106Z',HT)+P('M172.5 98Q186 89.5 200 89.5Q214 89.5 227.5 98L228 106Q214 97 200 97Q186 97 172 106Z',K2),
   b:`<ellipse cx="204" cy="77" rx="31" ry="13" transform="rotate(-10 204 77)" fill="${HT}"/>`+R(199,61,4,6,HT)+P('M176 90Q200 81 224 87L224.5 92Q200 86.5 176 94.5Z',HT),
   g:P('M174 94Q174 70 200 68Q228 70 228 90L238 97Q218 100 200 95Q186 93 174 94Z',HT)+c(201,69.5,2.6,K2),
   p:P('M175 90Q170 68 200 64Q230 68 225 90Z',HT)+R(175.5,84,49,6,K2)+P('M177 91Q200 97 223 91Q218 103 200 103Q182 103 177 91Z',HT)+c(200,76.5,4,b),
   m:P('M179 88V70Q200 64 221 70V88Z',HT)+R(179,82,42,6,K2)+P('M178 89Q200 94 222 89Q218 100 200 100Q182 100 178 89Z',HT)+c(200,75,3.4,b),
   x:P('M179 95V82Q169 79 173 71Q178 63 189 68Q200 61 211 68Q222 63 227 71Q231 79 221 82V95Z',W)+sm('M200 64.5Q206 64.5 211 68Q222 63 227 71Q231 79 221 82V95H200Z',.16)+sm('M179 88H221V91H179Z',.2),
   h:l('M173 112Q170 68 200 66Q230 68 227 112',HT,4)+`<rect x="166.5" y="106" width="9" height="19" rx="3" fill="${K2}"/><rect x="224.5" y="106" width="9" height="19" rx="3" fill="${K2}"/>`+l('M171 124Q172 141 189 142',HT,2.2)+c(190.5,142,2.8,HT),
   k:P('M173 108Q168 66 200 64Q232 66 227 108Q216 92 200 92Q184 92 173 108Z',K2)+sm('M200 64Q232 66 227 108Q216 92 200 92Z',.2)+c(200,90,4.5,b),
   w:P('M173.5 103Q170 66 200 64Q230 66 226.5 103Q200 94 173.5 103Z',K2)+P('M173 96Q200 87 227 96L226.5 104.5Q200 95.5 173.5 104.5Z',K3)+c(200,60,7,K3),
   r:P('M184 85L190 72L195 82L200 66L205 82L210 72L216 85Z',b),
   q:R(175,86.5,50,5,HT)+c(188,89,8,'#9fb3bd',`stroke="${HT}" stroke-width="2.6"`)+c(212,89,8,'#9fb3bd',`stroke="${HT}" stroke-width="2.6"`),
   t:`<ellipse cx="200" cy="86" rx="35" ry="5.5" fill="${HT}"/>`+R(180,50,40,36,HT)+R(180,77,40,6,K2)+sm('M200 50H220V83H200Z',.3),
   l:`<ellipse cx="200" cy="89" rx="37" ry="6" fill="${HT}"/>`+P('M178 88Q177 62 200 61Q223 62 222 88Z',HT)+R(178,81,44,5,K2),
   d:P('M180 88Q180 68 200 67Q220 68 220 88Z',HT)+P('M179.5 82H220.5V88H179.5Z',K2)+c(218,83,4.5,b),
   i:P('M184 86Q183 70 200 69Q217 70 216 86Z',K2)+sm('M200 69Q217 70 216 86H200Z',.2)+`<g opacity=".55">${l('M178 88L196 106M186 88L204 106M194 88L212 106M202 88L220 106M210 88L224 102M218 88L196 110M210 88L188 110M202 88L180 110M194 88L176 106',N,.7)}</g>`,
   u:P('M172 104Q168 64 200 62Q232 64 228 104L228 126Q222 130 220 110Q200 98 180 110Q178 130 172 126Z','#57514d')+P('M174 97Q200 85 226 97L227 106Q200 94 173 106Z','#d8d0c3'),
   n:P('M180 86Q183 66 200 66Q217 66 220 86Q200 79 180 86Z',W)+sm('M200 66Q217 66 220 86Q210 82 200 82Z',.16)+l('M181 86Q186 82 191 85Q196 81 200 84Q204 81 209 85Q214 82 219 86',W,2.4)}[hat]||'';
  if(has('xn'))z+=l('M224 100L234 121','#d9b25a',2.6)+l('M233.2 119.5L234 121',N,2.6);
  if(has('e'))z+=c(174+ex,128.5,2.8,b)+c(226-ex,128.5,2.8,b);
  if(has('e1'))z+=l(`M${174+ex} 126V134M${226-ex} 126V134`,b,1.2)+c(174+ex,137,3.4,b)+c(226-ex,137,3.4,b);
  o+=gh(z);
  if(has('xk'))o+=l('M187 163Q186 182 200 183Q214 182 213 163','#9aa5ab',2.2)+c(200,183,3.4,'#c9d2d6');
  if(has('xh'))o+=l('M186 161L212 186',K3,3.4)+`<rect x="204" y="176" width="16" height="11" rx="2" fill="${HT}"/>`+c(212,182,3.4,'#9fb3bd');
  return o}
function medalla(i,letra,tam=40,hid){const[a,b]=MC[i%20],k=i%4,oct='M12 1H28L39 12V28L28 39H12L1 28V12Z',r=hid?retrato(hid,i,a,b):'';
  const m=[raios(20,20,8,30,0,360,b,.22),P('M20 1H28L39 12V28L28 39H20Z',b,'opacity=".2"'),P('M1 28L20 14L39 28L28 39H12ZM1 18L20 4L39 18V21L20 8L1 21Z',b,'opacity=".2"'),raios(20,42,9,48,180,360,b,.22)][k];
  return`<svg class="med" width="${tam}" height="${tam}" viewBox="0 0 40 40" aria-hidden="true">${P(oct,a)}${m}${r?`<clipPath id="oc"><path d="${oct}"/></clipPath><clipPath id="rl"><rect x="100" y="0" width="100" height="300"/></clipPath><clipPath id="rr"><rect x="200" y="0" width="100" height="300"/></clipPath><clipPath id="rs"><rect x="120" y="160" width="160" height="40"/></clipPath><g clip-path="url(#oc)"><g transform="scale(.33333) translate(-140 -66)">${r}</g></g><path d="${oct}" fill="none" stroke="${b}" stroke-width="1.2" opacity=".55"/>`:`<path d="M13.5 4.5H26.5L35.5 13.5V26.5L26.5 35.5H13.5L4.5 26.5V13.5Z" fill="none" stroke="${b}" stroke-width="1.2" opacity=".7"/><text x="20" y="27.5" text-anchor="middle" font-family="Federo,serif" font-size="21" fill="${b}">${letra}</text>`}</svg>`}
// Planos para o modo salón: cada lugar ten a súa forma (casa en corte, teatro, tren, base, edificio, prato). Lenzo 160×90.
// s: as 10 salas na orde de TIPOS · d contorno · l [x,y,ancho] do rótulo · m [x,y de abaixo,ancho] das medallas · o rótulo fóra da sala · g raia que une rótulo e sala · r xiro do rótulo
const rc=(x,y,w,h,o={})=>({d:`M${x} ${y}h${w}v${h}h${-w}Z`,l:[x+w/2,y+h/2,w-2.6],m:[x+w/2,y+h-1,w-2],...o});
const vag=(x,alto,w=14.6)=>rc(x,40,w,20,{l:[x+w/2,alto?20.5:30,27],o:1,g:`${x+w/2} ${alto?25:34.5}V40`});
const L2=(d,c,w=.5,e='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${e}/>`;
const PLANOS={
 vontade:{ // unha mansión cortada pola metade, coma unha casa de bonecas
  f:c=>R(0,0,160,90,c.f)+raios(80,34,22,150,180,360,c.g,.5)+`<circle cx="142" cy="14" r="7" fill="${c.t}"/><circle cx="145.5" cy="12" r="6.2" fill="${c.f}"/>`+P('M0 80H160V90H0Z',c.g)
   +P('M36 34L48 22H112L124 34Z',c.a)+P('M80 22H112L124 34H80Z',c.g,'opacity=".3"')+R(52,14,5,9,c.s)+R(103,14,5,9,c.s)+P('M117 60L122 54H155L160 60Z',c.s)
   +[4,154].map(x=>P(`M${x} 80Q${x-4} 64 ${x} 48Q${x+4} 64 ${x} 80Z`,c.g)).join(''),
  s:[rc(40,58,28,22),rc(92,58,28,22),rc(120,60,18,20),rc(40,34,28,24),rc(68,34,24,24),rc(68,58,24,22),{d:'M10 80V66Q25 50 40 66V80Z',l:[25,69.5,24],m:[25,79,24]},rc(138,60,20,20),rc(92,34,28,24),{d:'M69 22V15A11 9 0 0 1 91 15V22Z',l:[80,16.4,19],m:[80,21.6,18]}],
  e:c=>L2('M17.5 80V61.5M25 80V58M32.5 80V61.5',c.a,.3,'opacity=".45"')+L2('M85 9L94 3',c.t,1.5)+L2('M70 79h3v-2.4h3v-2.4h3',c.a,.4,'opacity=".6"')},
 telon:{ // un teatro visto de fronte: público á esquerda, escenario no medio, bastidores á dereita
  f:c=>R(0,0,160,90,c.g)+raios(83,30,24,150,180,360,c.f,.55)+P('M0 80H160V90H0Z','#000','opacity=".3"')+P('M54 16L83 4L112 16Z',c.a)+P('M83 4L112 16H83Z',c.g,'opacity=".3"')
   +R(58,28,50,38,'#000','opacity=".45"')+P('M83 28L69 62H97Z',c.t,'opacity=".16"')+P('M79.5 62Q80.5 52.5 83 52.5Q85.5 52.5 86.5 62Z',c.t)+`<circle cx="83" cy="50" r="1.9" fill="${c.t}"/>`
   +P('M58 28H72Q68 46 60 62H58Z',c.s)+P('M108 28H94Q98 46 106 62H108Z',c.s)+P('M58 28H108V33.5Q101.75 38 95.5 33.5Q89.25 38 83 33.5Q76.75 38 70.5 33.5Q64.25 38 58 33.5Z',c.a)+R(58,62,50,4,c.a)+R(106,32.6,48,3.4,c.a)+R(6,20.6,40,3.4,c.a),
  s:[rc(8,58,36,22),rc(8,36,36,22),rc(130,58,22,22),rc(108,58,22,22),rc(58,16,50,12),rc(44,36,14,44),rc(8,24,36,12),rc(58,66,50,14),rc(130,36,22,22),rc(108,36,22,22)],
  e:c=>[64,73,83,93,102].map(x=>P(`M${x-1.6} 28h3.2l.9 2.6h-5Z`,c.t,'opacity=".8"')).join('')},
 via:{ // o tren enteiro, de lado, parado na neve; a locomotora diante
  f:c=>R(0,0,160,90,c.f)+[[12,8],[40,5],[66,11],[98,6],[128,10],[150,5],[24,14],[112,13]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r=".6" fill="${c.t}"/>`).join('')
   +P('M0 66L22 46L38 56L64 40L88 58L116 44L140 56L160 48V66Z',c.g,'opacity=".55"')+R(0,64,160,26,c.t)+R(0,64.4,160,.9,c.s)
   +[5,20.8,36.6,52.4,76.4,92.2,108].map(x=>`<circle cx="${x+3.2}" cy="62" r="2.3" fill="${c.g}"/><circle cx="${x+11.4}" cy="62" r="2.3" fill="${c.g}"/>`).join('')+[128,135,148].map(x=>`<circle cx="${x}" cy="61.6" r="2.7" fill="${c.g}"/>`).join('')
   +R(19,54,58,1.2,c.g)+R(90,54,36,1.2,c.g)+R(143.5,36,4,9,c.g)+P('M155 50L160 46V57Z',c.a,'opacity=".7"'),
  s:[vag(76.4,0),vag(92.2,1),vag(108,0),vag(52.4,0),vag(36.6,1),rc(68.2,47,7,13,{l:[71.7,20.5,27],o:1,g:'71.7 25V47',m:[71.7,59,7]}),rc(5,70,150,14),{d:'M123.8 60V40H139V45H149Q155 46 155 54V60Z',l:[139.5,20.5,27],o:1,g:'139.5 22.6V36',m:[136,59,20]},vag(20.8,0),vag(5,1)],
  e:c=>[5,20.8,36.6,52.4,76.4,92.2,108].map(x=>R(x+1.8,42.6,11,4.2,c.a,'opacity=".28"')).join('')+R(126,42.6,8.5,4.6,c.a,'opacity=".35"')+L2('M68.2 51h7M68.2 55h7',c.a,.35,'opacity=".7"')},
 latitude:{ // a base vista dende arriba: módulos unidos por túneles arredor da sala común
  f:c=>R(0,0,160,90,c.f)+P('M0 26Q40 16 80 26T160 24V30Q120 22 80 32T0 32Z','#fff','opacity=".7"')+P('M0 60Q30 54 60 62T110 60T160 64V70Q120 62 60 70T0 66Z','#fff','opacity=".7"')
   +L2('M71 45V22M71 45L107 22M71 45H48M71 45L44 62M71 45L74 66M30 24L38 36M127 58V68M85 45H112',c.s,2.6)+L2('M21 8V2',c.t,.8)+`<circle cx="21" cy="2" r="1.3" fill="${c.a}"/>`
   +P('M150 44Q147.5 36 150 33Q152.5 36 150 44Z',c.t)+`<circle cx="150" cy="32.4" r="1.5" fill="${c.t}"/>`+P('M149.3 44Q149 38 150 36.4Q151 38 150.7 44Z','#fff'),
  s:[{d:'M57 45a14 14 0 1 0 28 0a14 14 0 1 0 -28 0Z',l:[71,43.5,22],m:[71,57,20]},rc(58,5,26,17),rc(96,5,26,17),rc(20,36,28,18),rc(87,38,23,14),rc(10,8,22,16),rc(96,68,58,14,{l:[136,75,34],m:[108,81,22]}),{d:'M112 58V38Q127 24 142 38V58Z',l:[127,44,26],m:[127,57,26]},rc(30,62,26,18),rc(62,66,26,16)],
  e:c=>L2('M99 75h6M109 75h6',c.a,.5,'stroke-dasharray="none"')},
 unha:{ // a casa de poxas en corte: dous andares, soto coa cámara e o montacargas de arriba a abaixo
  f:c=>R(0,0,160,90,c.f)+raios(80,58,20,140,180,360,c.g,.5)+R(0,58,160,32,c.g)+R(0,58,160,32,'#000','opacity=".32"')+R(19,10.4,122,3.6,c.a)+R(80,10.4,61,3.6,c.g,'opacity=".3"')
   +P('M136 42L160 42V38.6H139Z',c.s)+P('M11 40L8.6 31.5H13.4Z',c.g)+`<circle cx="11" cy="29.6" r="2.1" fill="${c.g}"/>`,
  s:[rc(22,36,44,22),rc(66,36,30,22),rc(110,36,28,22),rc(22,14,36,22),rc(110,14,28,22),rc(96,14,14,66,{l:[103,42,48],r:-90,m:[103,79,12]}),rc(2,40,20,18),rc(138,42,20,16),rc(58,14,38,22),rc(22,58,74,22,{l:[66,69,44]})],
  e:c=>`<circle cx="36" cy="69" r="7" fill="none" stroke="${c.a}" stroke-width=".7" opacity=".7"/><circle cx="36" cy="69" r="2.2" fill="${c.a}" opacity=".7"/>`+L2('M36 62V64.6M36 73.4V76M29 69H31.6M40.4 69H43',c.a,.7,'opacity=".7"')},
 directo:{ // a planta do estudio: o prato no medio, realización arriba, o público abaixo e as unidades móbiles fóra
  f:c=>R(0,0,160,90,c.g)+R(5,5,130,80,c.f)+L2('M134 44H158M134 58H158',c.t,.3,'opacity=".35"'),
  s:[rc(44,31,56,35,{l:[72,37.5,50]}),rc(8,32,36,24),rc(8,56,36,26),rc(8,8,36,24),rc(44,22,56,9,{l:[66,26.5,40],m:[92,30.6,12]}),rc(44,66,56,16),rc(134,30,24,52,{l:[146,41,20]}),rc(100,30,32,52),rc(44,8,56,14),rc(100,8,32,22)],
  e:c=>`<circle cx="72" cy="52.5" r="9" fill="none" stroke="${c.a}" stroke-width=".6" opacity=".55"/><circle cx="72" cy="52.5" r="5" fill="${c.a}" opacity=".22"/>`
   +[[138,64],[148,64]].map(([x,y])=>`<rect x="${x}" y="${y}" width="7" height="13" rx="1.4" fill="${c.s}" opacity=".7"/><rect x="${x+1}" y="${y+1.2}" width="5" height="3" fill="${c.g}" opacity=".7"/>`).join('')
   +L2('M47 70.5Q72 77 97 70.5M49 74.5Q72 80.5 95 74.5',c.a,.5,'opacity=".4"')}};
if(typeof module!=='undefined')module.exports={PORTADA,CORES,portada,medalla,PLANOS,RETR};
