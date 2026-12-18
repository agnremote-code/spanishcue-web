# «La casa del reality» A1 listening: open-question repair, past-tense set + «Hago una foto» (2026-12-18)

- Author: Martin (pedagogy/content). This is W51 plan item 4.
- Source finding: docs/audits/non-board-a1-sample-20261202.md §2, C1, the list "Past tenses (A2), 9 items", plus C4's «Hago una foto» (Peninsular; the neutral form is «Tomo una foto»). The 12-11 repair (docs/board/content/la-casa-a1-listening-repair-20261211.md, docs/audits/la-casa-repair-a1-listening-20261211.md) left both out of scope.
- File changed: `app/escucha-3d/content/reality/a1.json`. Only the `q` and `model` strings inside `open` arrays changed: **9 pairs**, 16 strings. In `secreto` and in the first `veredicto` pair, only the model changed.
- The audit's line numbers are stale. I found the items by id and text.
- The audit's list has 9 entries. One of them (:1444, `castigo`, «dio») was already fixed by the 12-11 subjunctive fix. That leaves 8 past-tense pairs, plus «Hago una foto», which is 9 pairs.

## Target forms

- The same as the 12-11 repair:
  - the level header, app/la-casa-del-reality/levels/a1.mjs:1: present tense, «ir a» + infinitive, «tener que», «hay», gustar, simple commands;
  - app/autoestudio/curriculum/objectives/a1.ts: «ir a + infinitivo» (g039) and «querer, poder, tener que + infinitivo» (g040).
- In a1.ts, no A1 objective covers the indefinido, the imperfecto or the pretérito perfecto. These are A2 forms (a2.ts:9, :19, :20, :29, as cited in the 12-02 audit).
- How each past question was rewritten:
  - as a present habit;
  - as «hay» + present;
  - or with «querer / poder + infinitivo».
- I did not use «me gustaría», and I did not use «desde hace», which no A1 objective covers.
- In every pair, the model answers in the same form as its question.

## Changes

| Item id | Old q | Old model | New q | New model | Form | Reason |
|---|---|---|---|---|---|---|
| entrada | ¿Qué error pequeño te hace reír cuando lo recuerdas? | Una vez saludé a una persona que no conocía. | ¿Qué error pequeño haces muchas veces y te hace reír? | Muchas veces saludo a una persona que no conozco. | present (habitual) | The question was in the present, but the model used the indefinido and the imperfect. Now both are present. It still links to Marga's «En la tele, los errores también gustan». |
| mudo | ¿Qué documento firmaste sin leer con atención? | Firmé el contrato del teléfono sin leerlo. | ¿Qué documentos firmas sin leer con atención? | Firmo los contratos del teléfono sin leerlos. | present (habitual) | Removes the indefinido. It still links to Mateo, a lawyer who read the contract. |
| prueba | ¿Qué prueba absurda viste en un programa de la tele? | Vi a gente comiendo limones sin hacer caras. | ¿Qué prueba absurda hay en los programas de la tele de tu país? | Hay una prueba de comer limones sin hacer caras. | hay + present | Removes the indefinido «viste/Vi». It still links to Toño's absurd seven-hour test. |
| pasillo | ¿Qué famoso de tu país desapareció de la tele? | Un cantante de mi infancia ahora vende casas. | ¿Qué famoso de tu país ya no sale en la tele? ¿Qué hace ahora? | Un cantante de mi infancia ya no sale en la tele. Ahora vende casas. | present | Removes «desapareció» and the tense mismatch (the question was past, the model present). The second question asks for what the old model already said. It still links to Chelo, a former winner who is now a producer. |
| abandono | ¿Qué habilidad tuya compartiste con un compañero o una compañera? | Le enseñé a nadar a un compañero de trabajo. | ¿Qué puedes enseñar tú a un compañero o a una compañera? | Puedo enseñarle a nadar a un compañero de trabajo. | poder + inf. | Removes «compartiste/enseñé». It still links to Fela's «Tú le enseñaste a leer a Toño». |
| secreto | ¿Qué secreto de familia sale en muchas películas? (unchanged) | Sale mucho el hermano que nadie conocía. | ¿Qué secreto de familia sale en muchas películas? (unchanged) | Sale mucho un padre o un hermano que nadie conoce. | present | The question was already in the present. The model's imperfect «conocía» is now «conoce». Adding «un padre» links it to Lucía's secret, since the presenter is her father. |
| veredicto | ¿Cómo te despides de un lugar que quieres? (unchanged) | Hago una foto y doy una vuelta despacio. | ¿Cómo te despides de un lugar que quieres? (unchanged) | Tomo una foto y doy una vuelta despacio. | present | 12-02 C4: «hacer una foto» is Peninsular. «Tomar una foto» is neutral and also correct in Spain. |
| veredicto | ¿Qué programa de televisión querías ver siempre de pequeño o pequeña? | Quería ver siempre los dibujos de la tarde. | ¿Qué serie o programa esperas toda la semana? | Espero toda la semana un programa de cocina de los domingos. | present | Removes the imperfect «querías/Quería». It still links to the scene: a weekly show (the Sunday gala) ends after seven years. G4 round 2 changed the wording (see below). |
| veredicto | ¿Qué noticia importante recibiste por correo o mensaje? | Me llegó por correo mi primer trabajo. | ¿Qué noticia importante quieres recibir por correo o por mensaje? | Quiero recibir una oferta de trabajo por correo. | querer + inf. | Removes «recibiste/llegó». It still links to the director's email that cancels the show. In G4 round 2 the model changed so that it names the news itself. |

## What I checked

- **Only q and model changed.**
  - A Python script loaded the file and first asserted that `json.dumps(indent=1, ensure_ascii=False)` plus a trailing newline reproduces the file byte for byte.
  - It then matched each old (q, model) pair exactly once in its item, replaced it, asserted that each item's open questions are still distinct, and wrote the file back in the same format.
  - `git diff --stat`: 1 file, 16 insertions, 16 deletions.
  - A second script compared the file with `git show HEAD:app/escucha-3d/content/reality/a1.json`, with `open[].q` and `open[].model` blanked on both sides. Result: identical, so `speakers`, `lines`, `choice`, `gaps`, titles and contexts are unchanged. Exactly 9 open pairs differ.
  - `lines` is unchanged, so `clip_digest` does not change and no audio rebuild is needed.
- **Past-form scan of all 54 open pairs after the repair.** I read every q and model, then ran two regex scans:
  - indefinido -é/-ó/-aste/-iste; imperfect -aba/-ía/-ías/-ían; irregular fui/fue/vi/dio/hice/hizo/tuve/tuvo/puse/dije/dijo/estuve/pude/supe/vine;
  - perfect auxiliaries he/has/ha/hemos/han/había, and -ado/-ido words.
  - Every hit was a false positive: «Qué», «Todavía», «energía», «día(s)», «fría», «triste», and the adjectives or nouns «pesado», «divertido», «ruido», «descansado», «apellido».
  - No past form is left in any open q or model.
- **Extra finding, not fixed (out of scope; already noted by the 12-11 G4 reviewer):** in `patrocinador`, «¿Qué comida rechazas aunque sea gratis?» / «Rechazo el hígado, aunque sea gratis.» uses the present subjunctive «sea» as a chunk. That is above A1 by the strict forms list.
- **Regression guard:** `tests/la-casa-del-reality.test.mjs` (last test) allows «quería/querías/querían» only because of the old `veredicto` pair. Those forms are now gone from the file, so the allowlist entries can be removed (the 12-11 G4 reviewer's note 2). This is a test edit for the facilitator. I did not change the test.
- **Structure check.** `node scripts/check-escucha-3d.mjs reality A1` → `Escucha 3D: all files OK (1 checked)`, exit 0.
- **Tests.** `node --test tests/la-casa-del-reality.test.mjs` → 16 tests, 16 pass, 0 fail.
- **`npm run test:language`** (full history; `git rev-parse --is-shallow-repository` → `false`): exit 0.
  - `node --test`: 43 tests, 43 pass, 0 fail;
  - `Neutral Spanish guard: 0 unresolved findings across 3602 source files.`;
  - `ENGLISH COPY: UNCHANGED (10882 strings in 126 files; base 43e4b3eb1dc76031481d2406a62b9210f0dd97e2)`.
- `node_modules` was installed by the facilitator's `npm ci` during this run. My own `npm ci --ignore-scripts`, started at the same time, failed with ENOTEMPTY and installed nothing. All the checks above ran after the facilitator's install had finished.

## G4 round 2 (same day)

- **Review.** The G4 reviewer (a fresh agent acting as Alejandro) returned APPROVE WITH CHANGES, with 1 blocker. The facilitator relayed it to me.
- **Blocker.** The first round's `veredicto` question «¿Qué programa de televisión ves todas las semanas?» tripped the site-repeat check:
  - `node scripts/check-la-casa-del-reality.mjs A1` went from 6 problems to 7: «≈ «¿Qué programa de televisión ves?» (app/refugio-de-montana, 0.60)».
  - It also nearly duplicated app/objetos-perdidos/levels/a1.mjs:279 «¿Qué programa de televisión ves los domingos?».
- **Fix.** I used the reviewer's suggested wording:
  - new question: «¿Qué serie o programa esperas toda la semana?»;
  - new model: «Espero toda la semana un programa de cocina de los domingos.»
  - It is in the present, it is still linked to the weekly show that ends, and it is distinct from the item's other two questions.
- **N1, accepted.** The `veredicto` news model now says what the news is, not how it arrives: «Quiero recibir una oferta de trabajo por correo.»
- **N3, logged only, not fixed.** In `patrocinador`, the question «¿Qué canción de un anuncio se te queda en la cabeza?» asks about a song, but its model names an advert, not a song.
- **How I applied it.** The same format-preserving script (round-trip asserted, each pair matched exactly once, questions distinct) changed only these 2 q/model pairs. Comparing with `HEAD` (which already holds round 1), only `open[].q` and `open[].model` differ: 2 pairs. Every other field is identical.
- **Checks after round 2.**
  - `node scripts/check-la-casa-del-reality.mjs A1` → `6 problems`, exit 1. These are the same 6 that main reports, all site repeats in the `levels/a1.mjs` talk prompts, outside this file. The `veredicto` hit is gone.
  - `node scripts/check-escucha-3d.mjs reality A1` → `Escucha 3D: all files OK (1 checked)`, exit 0.
  - At the facilitator's request, I did not run the tests, `npm ci` or `npm test` again in this round.
