# «La casa del reality» A1: student-production repair (level file C2 + listening N3) (2026-12-25)

- Author: Martin (pedagogy/content). W51 assessment §6 item 4. Gated repair (BOARD-DECISION-001 §3.3) of a non-board world, id 260, `/la-casa-del-reality`. Not a new world and not a new level.
- Source findings:
  - docs/audits/non-board-a1-sample-20261202.md §2, **C2**: production above A1 in `app/la-casa-del-reality/levels/a1.mjs`;
  - docs/audits/la-casa-repair-a1-listening-20261218.md, G4 note **N3**: `patrocinador` «canción de un anuncio» (B1 idiom, model off-topic) and «aunque sea gratis» (present subjunctive chunk); `prueba` «aguantas haciendo» (gerund), to be judged.
- Files changed:
  - `app/la-casa-del-reality/levels/a1.mjs`: 1 `say` option, its `reply`, 1 `talk` prompt (3 strings);
  - `app/escucha-3d/content/reality/a1.json`: `open[].q` / `open[].model` only, 3 pairs (6 strings). No `lines`, `speakers`, `choice` or `gaps` changed, so `clip_digest` and the audio are unaffected;
  - `tests/la-casa-del-reality.test.mjs`: one new last test;
  - `tests/fixtures/a1-lint-baseline.json`: the A1-lint ratchet lowered by `node scripts/a1-lint.mjs --update-baseline` (la-casa level file P 2 → 0, R 13 unchanged). `npm run test:language` asks for this when production past forms fall.

## Target forms

- Level header, `levels/a1.mjs:1`: present tense, «ir a» + infinitive, «tener que», «hay», gustar, simple commands.
- `app/autoestudio/curriculum/objectives/a1.ts`: present regular and irregular (g017–g020), «querer, poder, tener que + infinitivo» (g040), gustar (g032), frequency (g030), direct object lo/la (g042), «estar + gerundio» (g041, the only gerund periphrasis at A1).
- Not used: conditional (B1, including «me gustaría»), indefinido / imperfecto (A2), present subjunctive, other gerund periphrases (llevar + gerundio is A2 g055, seguir + gerundio is B1 g107 in this curriculum).

## Changes

| Where | Old | New | Form | Reason |
|---|---|---|---|---|
| levels/a1.mjs `pasillo` option 3 `say` | Chelo, ¿tú eras feliz cuando ganaste? | Chelo, ¿tú eres feliz con el dinero del premio? | present of ser (g018) | Imperfecto + indefinido in student production (C2). The question still asks the former winner whether winning made her happy; «el dinero del premio» carries the "winning" idea without a past form. |
| levels/a1.mjs `pasillo` option 3 `reply` | Yo… gané mucho dinero. Y mi mejor amiga ya no me habla. | Yo… tengo mucho dinero. Pero mi mejor amiga ya no me habla. | present of tener (g018), pero (g025) | Minimal change so the reply answers the new question in the same tense. «Pero» marks the contrast money / friend. Receptive line, changed only for fit. The `end` («La ganadora de la primera temporada llora otra vez en el pasillo.») still follows and is unchanged. |
| levels/a1.mjs `espejo` talk 4 | ¿Qué trabajo dejarías por algo que te hace feliz? | ¿Qué trabajo quieres dejar un día para hacer algo que te gusta? | querer + inf. (g040), para + inf. (g026), gustar (g032) | Conditional (B1, C2). Keeps the circle's theme: Lalo, the cameraman who films toothbrushes and wants to go back to his penguins. Not a site repeat (checker count unchanged, see below). |
| reality/a1.json `patrocinador` open 1 q | ¿Qué canción de un anuncio se te queda en la cabeza? | ¿Qué frase de un anuncio repites en casa? | present, stem change e→i (g020) | «Quedarse en la cabeza» is a B1 idiom (N3). The dialogue is about Chema repeating a slogan («Yogur Vitalín, energía natural»), so the question now asks about a slogan. «¿Qué anuncio de la tele recuerdas?» was avoided: it is already `reality/a0.json`. |
| reality/a1.json `patrocinador` open 1 model | Recuerdo un anuncio de galletas con un perro. | Repito «¡Galletas Lulú, qué ricas!». Mi hermano se ríe mucho. | present | The old model named an advert, not a song (N3). The new one quotes an invented slogan and answers in the question's verb. |
| reality/a1.json `patrocinador` open 3 q | ¿Qué comida rechazas aunque sea gratis? | ¿Qué famoso de la tele anuncia algo que seguro no usa? | present, relative «que» + indicative | «aunque sea» is a present subjunctive chunk (N3). The new question links to the dialogue's joke: Chema is the face of a yogurt he cannot eat (lactose intolerant, empty spoon). It is distinct from open 2 («¿Qué producto quieres anunciar en la tele?»), which asks about the student. |
| reality/a1.json `patrocinador` open 3 model | Rechazo el hígado, aunque sea gratis. | Un futbolista anuncia una crema de noche. ¡Seguro que no la usa! | present, lo/la (g042) | Same form as the question. «Seguro que» is used as a lexical chunk (adverb), with the indicative. |
| reality/a1.json `prueba` open 2 q | ¿Cuánto tiempo aguantas haciendo algo difícil? | ¿Cuánto tiempo aguantas de pie sin descansar? | present + sin + inf. | See the decision below. Keeps «aguantar» (a glossed word of the circle, `levels/a1.mjs` `prueba` words) and Toño's seven-hour endurance test. |
| reality/a1.json `prueba` open 2 model | Aguanto una hora, luego necesito descansar. | Aguanto una hora de pie. Luego necesito una silla. | present | Matches the new question; avoids repeating «descansar» from the question. |

### Rejected candidates (site repeats found by `node scripts/check-la-casa-del-reality.mjs A1`)

- «¿Qué comida nunca quieres probar?» ≈ «¿Qué comida quieres probar?» (app/estados-unidos-a2-b1, 0.75).
- «¿Qué comida dejas siempre en el plato?» = app/sabado-en-el-mercado/levels/a0.mjs:40 (1.00).
- «¿Qué comida no comes ni gratis?» ≈ «¿Hay comida que no comes?» (app/reino-unido-en-relieve, 0.67).
- Food questions were dropped after that: the level file already has «¿Qué alimento no puedes tomar o no te gusta?» in the same circle.

## Decision: «¿Cuánto tiempo aguantas haciendo algo difícil?»

**Not A1-acceptable; changed.** «aguantar + gerundio» is a verb + gerund periphrasis of duration. In this curriculum the only A1 gerund structure is «estar + gerundio» (a1.ts g041). The nearest structures, «llevar + gerundio» and «seguir + gerundio», are A2 (g055) and B1 (g107). The model already avoided the gerund («Aguanto una hora»), so the question asked for a structure that the answer did not need. The new question keeps «aguantar» + a time phrase, which A1 covers (present + «sin» + infinitive, as in the circle's talk prompt «¿Cuánto tiempo aguantas sin mirar el reloj?»). I did not check this against the PCIC text itself; the reason rests on the SpanishCue curriculum.

## Checks (local, Linux, fresh `npm ci`)

- `node --test tests/la-casa-del-reality.test.mjs`: **18/18 pass** on the branch.
- New test with origin/main's `levels/a1.mjs` and `reality/a1.json` swapped in (then restored, byte-checked): **17 pass, 1 fail** (the new test, first assertion «level a1 still has «¿tú eras feliz cuando ganaste?»»). With the string checks removed, the form scan alone finds on main exactly `dejarías`, `eras`, `ganaste` (3 hits) and on the branch 0. It walks 54 `say` options and 90 `talk` prompts.
- `node scripts/check-la-casa-del-reality.mjs A1`: **8 problems** before and after (all older `talk` repeats in `levels/a1.mjs`; none from this repair). The brief said 6: on base `6c14408e` the unmodified tree already gave 8, so the count did not rise.
- `node scripts/check-escucha-3d.mjs reality A1`: «Escucha 3D: all files OK (1 checked)».
- Only `open[].q` / `open[].model` differ in `reality/a1.json` (script: every other field of every item identical after blanking those two; 6 strings differ; each item's open questions distinct; `json.dumps(indent=1, ensure_ascii=False)` + newline reproduces the file).
- `npm run test:language`: the node tests **54/54 pass** (after the baseline update; before it, 3 a1-lint tests failed only because the ratchet requires lowering P 2 → 0). Neutral-Spanish guard: **0 unresolved findings across 3,734 source files**. `check-english-copy.mjs` then **could not run**: `git ls-tree` on its base commit `43e4b3eb` fails («not a tree object») because this clone is shallow. Not a content failure; the diff contains no English copy (the changed level strings are Spanish-only `say` / `reply` / `talk`).
- `git diff --check`: clean.

## Logged, not fixed (outside this scope)

1. `levels/a1.mjs` `prueba` talk «¿Qué deporte cansado haces o te gustaría hacer?»: conditional «gustaría» (B1 here; not in a1.ts) and «deporte cansado» is not natural (a sport is «cansador» regionally or «que cansa»). The new test exempts **this exact prompt only**; next A1 repair.
2. C3 of the 12-02 audit (receptive past density in narration and replies) remains, as before.
3. The 8 site repeats of the A1 `talk` prompts reported by the checker (not in `npm test`).
