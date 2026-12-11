# «La casa del reality» A1 listening: open-question repair, conditional set + worst item (2026-12-11)

- Author: Martin (pedagogy/content). This is W50 plan item 4.
- Source finding: docs/audits/non-board-a1-sample-20261202.md §2, C1. §(a) rank 2 of that audit said to split the repair and do the conditional set first.
- File changed: `app/escucha-3d/content/reality/a1.json`. Only the `q` and `model` strings inside `open` arrays changed: **12 pairs, 24 strings** (11 by Martin, plus `maquillaje`, his wording, applied by the facilitator).
- Addendum, same day: the facilitator's regression guard (`tests/la-casa-del-reality.test.mjs`, last test) found an 11th pair in `mudo` that uses «me gustaría». The audit's list had missed it. «Me gustaría» first appears at B1 in this repo (see below), so that pair joined this unit.
- Second addendum, same day (facilitator): the guard also flagged `maquillaje` («¿Qué oficio extraño te gustaría probar una semana?» / «Me gustaría probar camas en un hotel.»), the same kind of pair. Martin proposed the wording in his report; the facilitator applied it verbatim. The guard was narrowed so that «fría» and the imperfect «querías» (`veredicto`, a past-tense item) do not count as conditionals.
- Out of scope: the other 9 C1 items, which use the indefinido or imperfecto. They are in `entrada` (model «saludé… conocía»), `mudo`, `prueba` («viste»), `pasillo` («desapareció»), `abandono` («compartiste»), `secreto` (model «conocía») and `veredicto` (×2). A later repair will cover them. This run did not change them.

## Target forms

- The level header (app/la-casa-del-reality/levels/a1.mjs:1) defines A1 as: present tense, «ir a» + infinitive, «tener que», «hay», gustar, simple commands.
- The repo curriculum (app/autoestudio/curriculum/objectives/a1.ts) adds:
  - «querer, poder, tener que + infinitivo» (a1.ts:170, g040);
  - «ir a + infinitivo» (a1.ts:169).
- I did not use «me gustaría».
  - It appears in no A1 objective.
  - Under app/autoestudio/curriculum/ it first appears in B1 material (modules/b1/w08.ts:220, :1134, :1204, which teach polite requests).
  - The 12-02 audit tolerated it as a chunk, but these repairs avoid it.
- How each hypothetical was rewritten:
  - as a present-tense situation plus a question («Entras en… ¿Qué dices?»), which the 12-02 audit (C4) rated acceptable at A1;
  - or with «querer / poder + infinitivo»;
  - or with «ir a».
- In every pair, the model answers in the same form as its question.

## Changes

| Item id | Old q | Old model | New q | New model | Form | Reason |
|---|---|---|---|---|---|---|
| entrada | ¿Qué frase dirías al entrar en un programa de televisión? | Diría: «Hola, vengo a conocer gente». | Entras en un programa de televisión. ¿Qué frase dices? | Digo: «Hola, vengo a conocer gente». | present situation + present | Removes the conditional (B1). It still answers Marga's entrance line «Vengo a ganar». |
| mudo | ¿Qué palabras tuyas no te gustaría ver en un anuncio? | No me gustaría ver mis mensajes de amor. | ¿Qué palabras tuyas no quieres ver en un anuncio? | No quiero ver mis mensajes de amor. | querer + inf. | Removes «me gustaría» (conditional; B1 in this repo). It still links to Mateo, who stays silent because the contract lets the show use his words in any ad. Added in the addendum. |
| maquillaje | ¿Qué oficio extraño te gustaría probar una semana? | Me gustaría probar camas en un hotel. | ¿Qué oficio extraño quieres probar una semana? | Quiero probar camas en un hotel. | querer + infinitivo | Second addendum: the narrowed guard found a 12th «me gustaría» pair. Wording proposed by Martin in his second report; applied verbatim by the facilitator |
| nostalgia | ¿Qué saludo mandarías a tu familia por la tele? | Diría: «Mamá, como bien y duermo poco». | ¿Qué saludo quieres mandar a tu familia por la tele? | Quiero decir: «Mamá, como bien y duermo poco». | querer + inf. | Removes the conditional. It also fixes the old verb mismatch (asked «mandarías», answered «Diría»). It still links to Fela's «mañana le mandas un saludo por la cámara». |
| romance | ¿Qué harías por salir en la tele? | Cantaría en un concurso, pero no mentiría. | ¿Qué puedes hacer para salir en la tele? ¿Y qué no? | Puedo cantar en un concurso, pero no puedo mentir. | poder + inf. | Removes the conditional. It keeps the old item's limit (sing, yes; lie, no), which mirrors Sofi «Necesito salir en la tele» against Dani's honesty. |
| prueba | ¿Qué cosa aburrida harías por un buen premio? | Contaría arroz durante un día. | ¿Qué cosa aburrida puedes hacer por un buen premio? | Puedo contar arroz durante un día. | poder + inf. | Removes the conditional. It keeps the link to Toño's seven-hour test for a car. |
| patrocinador | ¿Qué producto anunciarías con gusto? | Anunciaría bicicletas, porque las uso mucho. | ¿Qué producto quieres anunciar en la tele? ¿Por qué? | Quiero anunciar bicicletas, porque las uso mucho. | querer + inf. | Removes the conditional. «¿Por qué?» brings out the honesty point of the scene: Chema advertises a yogurt he cannot eat. |
| nominaciones | ¿A quién votarías para salir de tu clase o tu oficina? | No votaría a nadie, me caen bien todos. | Hay nominaciones en tu clase o en tu oficina. ¿Por quién votas para salir? | No voto por nadie, me caen bien todos. | hay + present | Removes the conditional. It uses «votar por», which is standard across Latin America and also correct in Spain. «Votar a» leans Peninsular. |
| castigo | ¿Qué consejo práctico te dio una persona de otra generación? | Mi vecina me dijo que cocinara siempre para dos días. | ¿Qué consejo práctico te da siempre una persona mayor? | Mi vecina siempre me dice: «Cocina para dos días». | present + simple command (direct speech) | Removes the imperfect subjunctive (B2), which was the worst item in the audit, and the indefinido «dio». The advice now comes as a quoted tú command. It keeps the link to Fela, an older woman, teaching Wendy to knit. |
| pasillo | ¿En qué gastarías un premio grande de la tele? | Pagaría mi casa y viajaría con mi madre. | Ganas un premio grande en la tele. ¿Qué vas a hacer con el dinero? | Voy a pagar mi casa y voy a viajar con mi madre. | present situation + ir a | Removes the conditional. It still links to Chelo, who won the first season and lost the money. |
| abandono | ¿Qué dejarías por ir con tu familia? | Dejaría mi trabajo un tiempo. | Tu familia te necesita. ¿Qué dejas para ir con ella? | Dejo mi trabajo un tiempo. | present situation + present | Removes the conditional. «Tu familia te necesita» recreates Hugo's situation (his father is in hospital). |
| secreto | ¿Qué harías para ver a una persona querida? | Viajaría muchas horas en autobús. | ¿Qué haces tú para ver a una persona querida? | Viajo muchas horas en autobús. | present (habitual) | Removes the conditional. The question is now a real personal one. It mirrors Lucía, who entered the show to see her father. |

## What I checked

- **Only q and model changed.** A Python script loaded the file, matched each old (q, model) pair exactly once in its item, replaced it, and wrote the file back with the file's own format (`indent=1`, `ensure_ascii=False`, trailing newline). Before writing, I confirmed that the file round-trips byte for byte in that format.
  - `git diff --stat`: 1 file, 20 insertions, 20 deletions. Classified: 10 `q` and 10 `model` lines removed and added. The addendum (the `mudo` pair) changed 2 more lines, 1 `q` and 1 `model`, and the same comparison against `HEAD` again found every non-`open` field identical.
  - A comparison script against `HEAD` found every non-`open` field identical in every item (`speakers`, `lines`, `choice`, `gaps`, titles, contexts).
  - `clip_digest` (scripts/generate-escucha-3d-audio.py:56–60) hashes only `speakers` and `lines`. No audio rebuild is needed.
- **How open answers are used.** In app/escucha-3d/Escucha.tsx:268–277 (step 2):
  - The student picks one of the three questions and answers aloud ("Ahora tú: responde con dos o tres frases").
  - The model appears only on request, under "Una respuesta posible".
  - **Nothing grades open answers.** There is no scoring, matching or storage. Only `choice` (step 1) and `gaps` (step 3) are checked.
  - The questions are used as React keys (`key={q.q}`). Each item's three new questions are distinct, and the script asserted this.
- **Structure check.** `node scripts/check-escucha-3d.mjs reality A1` → `Escucha 3D: all files OK (1 checked)`, exit 0.
  - The unfiltered run `node scripts/check-escucha-3d.mjs` reports 1 problem, and it is in another file: `app/escucha-3d/content/gimnasio/b1.json: title «Una dieta de internet» repeats A2/batidos`. It was not touched here.
- **Tests.** `node --test tests/escucha-3d.test.mjs tests/escucha-3d-provable-gate.test.mjs` → 30 tests, 30 pass, 0 fail.
- **`npm run test:language`.** In the first run the checkout was shallow, so the last stage, `check-english-copy.mjs`, failed with `fatal: not a tree object`. After the facilitator fetched full history, I reran it after the addendum, and it exits 0:
  - `node --test`: 43 tests, 43 pass, 0 fail;
  - `Neutral Spanish guard: 0 unresolved findings across 3505 source files.`;
  - `ENGLISH COPY: UNCHANGED (10882 strings in 126 files; base 43e4b3eb1dc76031481d2406a62b9210f0dd97e2)`.
- **Addendum checks.**
  - `node scripts/check-escucha-3d.mjs reality A1` → `Escucha 3D: all files OK (1 checked)`.
  - `node --test tests/la-casa-del-reality.test.mjs` → 16 tests: 15 pass, 1 fail. The failing test is the new guard. It flags no string from this repair. It still flags:
    - `maquillaje`: «¿Qué oficio extraño te gustaría probar una semana?» / «Me gustaría probar camas en un hotel.». This is a true «me gustaría» hit and is not yet repaired.
    - `veredicto`: «querías» / «Quería». This is the imperfect, matched by the `-rías` pattern. It belongs to the later past-tense repair.
    - two false positives on «fría»: `pasillo` q and `maquillaje` model.
- **Above-A1 grep.** A grep of the first 20 new strings for conditional, imperfect-subjunctive and «-é» preterite endings found only false positives («para», «días»).
