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
| `motor.js` | As regras, sen pantalla nin rede |
| `app.js`, `tele.js` | O móbil e a pantalla común |
| `rede.js` | A conexión e a partida de proba |
| `supabase/` | A táboa `foi_salas` e a Edge Function `foi` (proxecto xogos) |
| `proba.cjs` | `node proba.cjs` xoga miles de partidas para comprobar regras e equilibrio |

Non hai que compilar nada. Se se cambia `motor.js`, hai que executar `sh copiar-motor.sh` e volver publicar a función `foi`.

## Estado (29-12-2026)

- Estética noir, cunha cor de acento por historia; portada co mordomo; 120 retratos feitos por pezas (`RETR` en `arte.js`).
- Introdución narrada coa mensaxe da vítima (`CINTAS`) e confesión final (`CONFESA`), ambas en `datos.js`.
- Pola casa: carteis por estancia e, se se quere, 30 tarxetas numeradas para agochar (`KIT` en `motor.js`).
- Equilibrio automático: proba falsa extra se o grupo vai ben, informe certo e rolda de prórroga se vai perdido.
- Cómplices segundo o número de persoas; variante coa testemuña (opción `test`).
- Pendente: frase propia e relación coa vítima para cada personaxe, universos novos (transatlántico, castelo), catalán, éuscaro e inglés, e refacer o PDF de exemplos.
