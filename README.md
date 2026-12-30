# Foi o mordomo

Xogo de misterio para 4 a 20 persoas: quen foi, onde e con que (asasinato) ou quen foi, que falta e onde está agochado (roubo). Cada quen co seu móbil e, se se quere, unha pantalla común (tele, iPad ou ordenador).

- **Pola casa**: rexístranse salas reais escaneando un cartel ou escribindo catro letras.
- **No salón**: sen erguerse, co plano da historia na pantalla.
- **Quen é o asasino**: infiltrado (sábeo e minte), clásico (ninguén o sabe) ou sen avisar.

## Ficheiros

| Ficheiro | Que ten |
|---|---|
| `datos.js` | O catálogo: 6 historias con 3 asasinatos e 2 roubos cada unha, regras, xiros, segredos e obxectivos |
| `probas.js` | Os trazos, os textos das probas, a descrición das armas e as xogadas |
| `arte.js` | Cores, portadas e planos (arriba, a ficha de ESTILO) |
| `historias.js` | A historia de cada lugar en tres partes e os seus catro rumores |
| `escenas.js` | Escenas do narrador e pantalla de «Como se xoga» |
| `mensaxes.js` | Quen grava en cada lugar e que di: dúas aperturas e dúas escenas de media partida |
| `gravacions.js` | O debuxo da persoa na mesa: cara, roupa, obxectos, 32 fondos e movemento |
| `gravui.js` | Apertura, media partida, epílogo e libreta |
| `motor.js` | As regras, sen pantalla nin rede |
| `app.js`, `tele.js` | O móbil e a pantalla común |
| `rede.js` | A conexión e a partida de proba |
| `supabase/` | A táboa `foi_salas` e a Edge Function `foi` (proxecto xogos) |
| `proba.cjs` | `node proba.cjs` xoga miles de partidas para comprobar regras e equilibrio |

Non hai que compilar nada. Se se cambia `motor.js`, hai que executar `sh copiar-motor.sh` e volver publicar a función `foi`.

## Estado (29-12-2026)

- Estética noir, cunha cor de acento por historia; portada co mordomo; 120 retratos feitos por pezas (`RETR` en `arte.js`).
- Introdución narrada coa mensaxe da vítima (`CINTAS`) e confesión final (`CONFESA`), ambas en `datos.js`.
- Pola casa: carteis por estancia e, se se quere, cousas agochadas de verdade: un mazo por lugar con 14 obxectos e 2 notas para sobres (`agochar.js`; códigos en `KIT`, `motor.js`).
- Equilibrio automático: proba falsa extra se o grupo vai ben, informe certo e rolda de prórroga se vai perdido.
- Cómplices segundo o número de persoas; variante coa testemuña (opción `test`).
- Pendente: frase propia e relación coa vítima para cada personaxe, universos novos (transatlántico, castelo), catalán, éuscaro e inglés, e refacer o PDF de exemplos.

## Ampliación (29-12-2026, tarde)

- Dúas historias novas: **A última travesía** (transatlántico, 1926) e **O banquete de voda** (castelo medieval). Cada unha co seu plano, portada, 20 retratos, 3 crimes, 2 roubos, mensaxes e confesións.
- Retratos doutras épocas e non humanos (`arte.js`): capucha, helmo, bufón, casco espacial…; peles verdes, azuis, lilas ou de metal; cairos, orellas en punta, cornos, antenas, un só ollo, robots. `retrato(…, mais)` pon trazos por riba (así se pinta a quen está contaxiado).
- **Máis xogos** (`outros.js` regras, `outros-ui.js` pantallas), coa mesma sala, rede e tele:
  - *Contaxio*: de noite cada quen visita a alguén; só se contaxia sendo a única visita; de día apártase a unha persoa. Temas: vampiros (hotel, 1897) e fungo (supermercado).
  - *Sabotaxe*: seis sistemas que reparar por quendas; a sabotaxe finxe ou estraga; vótase a quen encerrar. Opción con baixas. Temas: nave e galeón.
  - *Supervivencia*: cooperativo; vidas ao azar, pota común que reparte unha persoa distinta cada día, obxectos, cartas de noite, espíritos e obxectivo secreto. Temas: illa e inverno.
- `node sim2.cjs` simula os tres xogos con xente automática; `copiar-motor.sh` xunta `motor.js` e `outros.js` para a Edge Function.
- Pendente: probar con xente real (o equilibrio sae de simulacións), frase propia de cada personaxe, idiomas, PDF de exemplos.

## Mellora (30-12-2026)
- Mensaxes escritas tamén en «Foi o mordomo» (acción `falar`, no envoltorio de `outros.js`; as pantasmas non escriben).
- `debuxos.js`: plano debuxado de cada lugar da Sabotaxe (`PLSAB`, `planoSab`) e 73 debuxos de obxectos (`DBX`, `dbx`): armas e botíns (`ARMD`, `BOTD`), obxectos e cartas de noite da Supervivencia.
- Fóra a letra de máquina de escribir de pistas e confesión.
- Función `foi` v14.
- Planos refeitos: `planoExtra` (en `debuxos.js`) engade a cada sala parede a dúas luces, chan e moble (`MOB`, `PLX.mob`), e entre salas portas (automáticas entre veciñas), escaleiras (`PLX.st`) e pasos soltos ou túneles (`PLX.x`). Na Sabotaxe, corredores e escalas automáticos (`P.k`) e casco sombreado.

## Obxectos e rótulos (30-12-2026, tarde)
- `obxectos.js`: 14 armas e 14 botíns por historia (saen 8 por partida), 10 obxectos de Supervivencia, e un debuxo propio para cada un (`OB`, `dbo`). Os códigos de trazos van tamén en `COD` (motor.js); `node proba-obx.cjs` comproba que coincidan.
- Supervivencia: cantimplora, botas, machada, trampa e caixa estanca.
- `rotulo` (debuxos.js): nomes dos mapas con placa e a letra máis grande que caiba. Función `foi` v15.

## Contaxio: catro lugares máis (30-12-2026)
- `contaxio2.js`: Lúa chea (`lua`), A tumba selada (`tumba`), Baixo presión (`abismo`) e Cara de cera (`cera`): cores, portada, 20 personaxes, textos, narración e finais.
- Regra propia de cada un en `outros.js` (`chea`, `st.amu`, `st.sonar`, `st.brando`). Trazos de contaxiado en `retrato`: `vl`, `vs`, `vp`, `vc`. Función `foi` v16.

## Sabotaxe: catro lugares máis (30-12-2026)
- `sabotaxe2.js`: O último dirixible (`dirixible`), A presa (`presa`), A gran carpa (`circo`) e O asedio (`asedio`): cores, portada, plano, iconas, 20 personaxes, textos e finais.
- Regra propia de cada un en `outros.js` (`st.vento`, `st.fuga`, `st.foco`, `st.garda`; `FT` axusta o traballo total). Dúas tarefas novas para todos os lugares: `pares` e `agulla`; a tarefa dun sistema cambia de quenda en quenda. Función `foi` v17.

## Supervivencia: oito lugares, mapas e obxectos propios
- `supervivencia2.js`: A balsa, O avión caído, Mundo novo e O apagón (portada, 20 personaxes, narración, dous finais). Cada un ten a súa regra, en `outros.js`: banco de peixes, explorar en grupo, a comida que sobra medra, trocar obxectos por comida.
- `MAPA` e `planoSup`: o mapa dos oito lugares, coas catro zonas do día. No móbil tócase a zona; na tele vese quen foi a cada sitio.
- Obxectos 10 a 17: un propio de cada lugar (espello, corno, barca, mapa, vela, machete, raíz, radio), ademais dos 10 comúns.
- Plano do barco con cubertas máis altas e caixa de escaleira ata o observatorio da casona.

## Xogar sen xente, equilibrio, introducións e planos sen contornos
- **Un só aparato:** «Probar só» pregunta cantas persoas levas; `mesa.js` pon a fila de caras (`asentos`) e `salaProba` cambia de persoa. Con máis dunha, o reloxo agarda.
- **Varios aparatos (en liña):** `?mesa=COD&n=4` abre de 2 a 6 móbiles nunha pantalla; cada un é a mesma app con `?as=N` e garda o seu á parte. `?t=COD` é a pantalla común.
- **Equilibrio:** a táboa `EQ` de `motor.js` ten un número por lugar e cantidade de persoas; sae de `node equilibrio.cjs inf|sab|sup|mor`. A duración compénsase en `outros.js`. Unha vez por partida, se un bando vai moi afundido, chega unha axuda (`st.axuda`).
- **Introducións:** `escenas.js`. Cada lugar: portada e dúas escenas en SVG animado con CSS, sen contornos e con xente sen cara. Todo vai co reloxo da partida (`--el`). Os catro xogos teñen fase `intro`.
- **Estilo:** nada de trazos de contorno en planos, mapas nin escenas: manchas planas, metade en luz e metade en sombra.
