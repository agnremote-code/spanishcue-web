# HR Crisis A1 repair (HR1 + HR5): authored strings, NOT APPLIED

- Source: Martin's sampled A1 audit, [non-board-a1-sample-20261202.md](../../audits/non-board-a1-sample-20261202.md) §1 (HR1, HR5). W49 item 6 ranks it as the first Friday repair candidate, ahead of «El tren» A1 T1/T2.
- Author: Martin (CLRQO), 2026-12-02, Wednesday 3D routine. **Status: authored, not applied, not G4-reviewed.** The session's permission check refused Martin's write to `app/hr-crisis/misiones/m5-m6.mjs` as a destructive or unwanted action. Following the W48 precedent, the board did not work around the refusal, and the facilitator did not re-apply the edit. A later run whose permissions allow the edit applies these strings, runs the checks below, and gets a G4 review from someone other than Martin.
- The defect (VERIFIED by Martin, `evaluate()` read-only): three A1 tasks have `need: ['pasado']` (indefinido, A2 per `a2.ts:19-20`). A correct present-tense A1 answer gets `otra` (m5) or `casi` (m6) instead of `bien`. A1 is the world's default profile (`app/hr-crisis/config.mjs:43`).

## HR1: `app/hr-crisis/misiones/m5-m6.mjs`, A1 variants only
These stay the same: the `line` texts of m6-crisis and m6-mensaje, the m6-crisis `doc` lines (receptive «pagó/publicó», where `pasado` now earns a bonus), every `good` not listed below, and every `min`.

**m5-informe (:9–13)**
- line: «Buenos días, {nombre}. ¿Qué pasó esta semana en Recursos Humanos?» → «Buenos días, {nombre}. ¿Cómo va todo en Recursos Humanos esta semana?»
- prompt: «Cuenta a Olga tres cosas que pasaron esta semana. Usa el pasado.» → «Explica a Olga cómo está todo esta semana: tres cosas y un número.»
- hints: «El lunes hice dos entrevistas.» / «El martes hablé con Iván.» / «Ayer arreglé la nómina de Jimena.» → «Esta semana tenemos una asistente nueva: Lucía.» / «Iván ya no toca la trompeta en la oficina.» / «La nómina de Jimena ya está bien: son 1.300 euros.»
- write: `need: ['pasado'], extra: ['fecha', 'numero']` → `need: ['fecha', 'numero'], extra: ['pasado']`
- model: «El lunes hice dos entrevistas. El martes hablé con Iván y con Rafa. Ayer arreglé la nómina de Jimena.» → «Esta semana tenemos una asistente nueva: Lucía. Iván ya no toca la trompeta en la oficina. Y la nómina de Jimena ya está bien: son 1.300 euros.»
- part: «¿Y qué más pasó? Cuéntame en pasado: «hice», «hablé»…» → «¿Y qué más? Dime tres cosas de esta semana y un número.»

**m6-crisis (:135–145)**
- prompt: «Lee el mensaje. Marca los problemas urgentes. Después, explica al director qué pasó.» → «Lee el mensaje. Marca los problemas urgentes. Después, explica al director qué problemas hay.»
- hints 1–2: «El sistema pagó dos veces.» / «Bruno publicó un mensaje falso.» → «Hay un error: todos tienen la nómina dos veces.» / «En internet hay un mensaje falso de Bruno.» (hint 3 unchanged)
- write: `need: ['pasado', 'numero'], extra: ['negacion']` → `need: ['numero', 'dinero'], extra: ['negacion', 'pasado']`
- model: «Hay tres problemas. El sistema pagó dos veces la nómina. Bruno escribió un mensaje falso. Y hay un cliente enfadado en recepción.» → «Hay tres problemas urgentes. Hay un error en la nómina: todos la tienen dos veces. En internet hay un mensaje falso de Bruno. Y hay un cliente enfadado en recepción.»
- part: «¿Qué pasó exactamente? ¡Explícamelo!» → «¿Qué problemas hay exactamente? ¡Explícamelo!»

**m6-mensaje (:260–263)**
- prompt: «Habla a toda la empresa: qué pasó, qué vamos a hacer y gracias al equipo.» → «Habla a toda la empresa: cuál es el problema, qué vamos a hacer y gracias al equipo.»
- hints: «Hola a todos.» / «Hoy el sistema pagó dos veces.» / «Vamos a… Gracias por su trabajo.» → «Hola a todos.» / «Hoy hay un problema con la nómina: todos la tienen dos veces.» / «La empresa no cierra. Vamos a… Gracias por su trabajo.»
- write: `need: ['anuncio', 'pasado', 'futuro'], extra: ['feedback']` → `need: ['anuncio', 'dinero', 'futuro'], extra: ['feedback', 'negacion', 'pasado']`
- model: «Hola a todos. Hoy el sistema pagó la nómina dos veces. La empresa no cierra. Vamos a hablar con cada persona. Gracias por su trabajo y por su paciencia.» → «Hola a todos. Hoy hay un problema con la nómina: todos la tienen dos veces. La empresa no cierra. Vamos a hablar con cada persona. Gracias por su trabajo y por su paciencia.»
- part: «Silencio raro. Falta explicar qué pasó y qué vamos a hacer.» → «Silencio raro. Falta explicar el problema y qué vamos a hacer.»

**Why not «doble pago» (author's note):** the `pasado` check matches «pago» as if it were «pagó», so «Hay un doble pago» would earn a false «Usas el pasado» bonus. That is an evaluator false positive for G4 to note. «El sistema paga…» would be the forced-present defect, so the strings use result states instead.

## Martin's `evaluate()` evidence (read-only, against the new rubrics; not re-run by the facilitator)
| Answer | Verdict | Missing | Bonus |
|---|---|---|---|
| m5 new model | bien | – | – |
| m5, another correct present answer | bien | – | – |
| m5, old past-tense model | bien | – | pasado |
| m5 «Hola.» | otra | fecha, numero | – |
| m6-crisis new model | bien | – | – |
| m6-crisis, present answer | bien | – | – |
| m6-crisis, past answer | bien | – | pasado |
| m6-crisis «Hola.» | otra | numero, dinero | – |
| m6-mensaje new model | bien | – | feedback, negacion |
| m6-mensaje, present answer | bien | – | feedback, negacion |
| m6-mensaje «Hola.» | otra | anuncio, dinero, futuro | – |

## HR5: `app/escucha-3d/content/hr/a1.json:636`
- Change the correct option «Que Carmen va con él» (it should be «vaya» after «querer que») → «Salir con Carmen». `"answer": 2` stays.
- Audio-safe: the digest hashes only `[VERSION, RATE[level], speakers, lines]` (`scripts/generate-escucha-3d-audio.py:138`). The clip ends with Álvaro's «Vale. Salgo, pero tú vienes conmigo.», which supports the new option.

## Left alone
- HR4 (`hr/a1.json:477` «En septiembre tenemos cincuenta.») is inside `lines`. Changing it regenerates audio, so it is out of scope for a text repair.
- The Portuguese help for m5-informe (`ayuda.mjs:87–90`, «Conte usando o passado») applies to every level. It is out of the A1-only scope and is noted for the repair run.

## Checks owed when applied
`node --test tests/hr-crisis.test.mjs`; `node scripts/check-escucha-3d.mjs hr A1`; `npm run test:language`; `git diff --check`; full `npm test`; the `evaluate()` table re-run; G4 by a fresh agent or Alejandro (not Martin); an LQG repair audit file `docs/audits/hr-crisis-repair-a1-past-YYYYMMDD.md`.
