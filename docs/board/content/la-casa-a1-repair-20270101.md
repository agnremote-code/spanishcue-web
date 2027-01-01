# «La casa del reality» A1: `prueba` conditional and site repeats (2027-01-01)

- Author: Martin (pedagogy/content). W52 assessment §6 item 7. Gated repair (BOARD-DECISION-001 §3.3) of a non-board world, id 260, `/la-casa-del-reality`. Not a new world and not a new level.
- Source findings:
  - docs/board/content/la-casa-a1-repair-20261225.md, "Logged, not fixed" item 1: `prueba` talk «¿Qué deporte cansado haces o te gustaría hacer?» (conditional «gustaría», above A1 in this curriculum; «deporte cansado» is unnatural);
  - the same file, item 3: the site repeats of A1 questions reported by `node scripts/check-la-casa-del-reality.mjs A1` (9 problems on 2027-01-01: 8 `talk` prompts and 1 listening `open[].q`).
- Files changed:
  - `app/la-casa-del-reality/levels/a1.mjs`: 9 `talk` prompts (all plain strings before and after; shape kept);
  - `app/escucha-3d/content/reality/a1.json`: 1 `open[].q` (item `entrada`). Its `model` («Respiro despacio y repito las primeras frases.») still answers the new question, so it is unchanged. No `lines`, `speakers`, `choice` or `gaps` changed, so `clip_digest` and the audio are unaffected. The file still equals `json.dumps(indent=1, ensure_ascii=False)` + newline (asserted before and after the edit).

## Target forms

- Same as the 12-25 repair: level header `levels/a1.mjs:1` (present, «ir a» + inf., «tener que», «hay», gustar, simple commands) and `app/autoestudio/curriculum/objectives/a1.ts`: present regular and irregular (g017–g020), «querer, poder, tener que + infinitivo» (g040), gustar (g032), «estar + gerundio» (g041, the only gerund periphrasis at A1).
- Not used: conditional (B1, including «me gustaría»), indefinido / imperfecto (A2), present subjunctive, other gerund periphrases.
- Every new string was read for these: none contains a past, conditional, subjunctive or gerund form. Infinitives appear only after «para», «sin», «poder», «querer», «aprender a».

## Changes

| Where | Old | New | Form | Reason |
|---|---|---|---|---|
| levels/a1.mjs `alianza` talk 5 | ¿Qué palabra amable usas para decir que no? | ¿Cómo dices que no a un amigo sin ser antipático? | present «decir» (g018), sin + inf. | Site repeat of app/la-vendimia (0.60). Keeps the circle's "saying no to an alliance politely" (option 3). |
| levels/a1.mjs `cocina` talk 2 | ¿Qué receta de tu abuela o tu abuelo sabes hacer? | ¿Qué comida de tu abuela quieres aprender a hacer? | querer + inf. (g040) | Site repeat of app/escucha-3d (0.60). Fela is the grandmother figure who cooks for everyone. |
| levels/a1.mjs `cocina` talk 4 | ¿Cuántas personas comen en tu mesa los fines de semana? | ¿Para cuántas personas puedes cocinar sin ayuda? | poder + inf. (g040), sin + inf. | Site repeat of app/refugio-de-montana (0.67). Links to Fela cooking for fourteen. |
| levels/a1.mjs `edad` talk 4 | ¿Qué haces cuando alguien cuenta tu secreto? | ¿Qué dices cuando alguien pregunta tu edad? | present | Site repeat of app/escucha-3d (0.67). The circle is about Nacho hiding his age; the old prompt was only loosely on theme. Distinct from talk 3 «¿Qué edad tienes por dentro?». |
| levels/a1.mjs `edad` talk 5 | ¿Qué aparato antiguo tienes todavía en un cajón? | ¿Qué aparato viejo guardas y ya no funciona? | present | Site repeat of app/la-vendimia (0.60). Keeps the walkman link. |
| levels/a1.mjs `prueba` talk 2 | ¿Qué deporte cansado haces o te gustaría hacer? | ¿Qué deporte difícil practicas o quieres practicar? | present + querer + inf. (g040) | Conditional «gustaría» above A1; «deporte cansado» unnatural. Same two-part idea (do now / want to do) in A1 forms. |
| levels/a1.mjs `prueba` talk 3 | ¿Cuántos minutos tardas en llegar a tu trabajo o escuela? | ¿Qué prefieres para ir a clase o al trabajo: la bicicleta o el coche? | present e→ie (g020), para + inf. | Site repeat of app/ultimo-crucero (0.71). Toño goes to work by bicycle and plays for a car. |
| levels/a1.mjs `prueba` talk 5 | ¿Qué haces por un compañero agotado después de un día largo? | ¿Cómo ayudas a un amigo muy cansado? | present | Site repeat of app/estudio-de-tatuajes (0.60). Keeps "helping an exhausted person" (option 2). |
| levels/a1.mjs `maquillaje` talk 2 | ¿Qué trabajo raro hace alguien de tu familia? | ¿Qué persona de tu familia tiene dos trabajos? | present | Site repeat of app/sabado-en-el-mercado (0.75). Paty works on TV and, on Sundays, at a funeral home. |
| reality/a1.json `entrada` open 3 q | ¿Cómo te preparas antes de hablar delante de mucha gente? | ¿Qué haces para calmar los nervios antes de un examen oral? | present, para + inf. | Site repeat of app/primer-dia-de-rebajas (0.71). Model unchanged; it still fits. Avoids a gendered «tranquilo/a». |

None of the new prompts match the SHOW regex, so each scene still has at most two "inside the show" prompts; the five prompts of each scene stay distinct.

### Rejected candidates (checked with the checker's index and threshold, `scripts/question-index.mjs` `repeats()` ≥ 0.6, same exclusions)

- «¿Qué dices cuando no quieres ir a una fiesta?» ≈ «¿Qué dices si no quieres ir?» (app/modo-play-y-ahora-que, 0.67).
- «¿Qué plato de tu familia sabes cocinar?» ≈ «¿Qué plato típico sabes cocinar?» (app/argentina, 0.60).
- «¿Quién cocina en tu casa los domingos?» ≈ «¿Quién cocina los domingos en tu casa?» (app/escucha-3d, 1.00).
- «¿Con quién comes los sábados y los domingos?» ≈ «¿Qué comes los domingos?» (app/escucha-3d, 0.67).
- «¿Para cuántas personas cocinas normalmente?» ≈ «¿Para cuántas personas cocinas?» (app/refugio-de-montana, 0.75).
- «¿Cuántas personas comen contigo el domingo?» ≈ «¿Cuántas personas comen?» (app/escucha-3d, 0.60).
- «¿Quién pone la mesa en tu casa?» = app/dar-en-el-blanco (1.00).
- «¿Cuántas personas hay en tu mesa en una fiesta familiar?» ≈ «¿Cuántas personas caben en tu mesa en una fiesta?» (app/refugio-de-montana, 0.67).
- «¿A quién le cuentas tus secretos?» = app/estados-unidos-a2-b1 (1.00).
- «¿Qué objeto viejo no quieres tirar?» ≈ «¿Qué objeto viejo no quieres tirar nunca?» (app/noche-abierta, 0.80).
- «¿Qué aparato viejo guardas en casa?» ≈ «¿Qué aparato de tu casa es muy viejo?» (app/escucha-3d, 0.75).
- «¿Cómo vas a tu trabajo o a tu escuela?» = app/el-consorcio (1.00).
- «¿Cuánto tiempo necesitas para llegar a clase o al trabajo?» ≈ «¿Cuánto tiempo tardas en llegar al supermercado, al trabajo o a clase?» (app/estados-unidos-a2-b1, 0.63).
- «¿Vas al trabajo o a clase en bicicleta, a pie o en autobús?» ≈ «¿Vas al trabajo o a clase en autobús?» (app/conversation-worlds, 0.67).
- «¿Qué transporte usas todos los días?» ≈ «¿Lo usas todos los días?» (app/argentina, 0.75).
- «¿Cuántos kilómetros puedes ir en bicicleta?» ≈ «¿Cuántos kilómetros puedes caminar?» (app/refugio-de-montana, 0.60).
- «¿Qué deporte quieres probar este año?» ≈ «¿Qué deporte nuevo quieres probar?» (app/estados-unidos-a2-b1, 0.60).
- «¿Quién de tu familia tiene un trabajo raro?» ≈ «¿Tu familia tiene un trabajo tradicional?» (app/escucha-3d, 0.60).
- «¿Qué haces cuando estás nervioso antes de hablar en público?» ≈ «¿Te pones nervioso antes de hablar en público?» (app/mexico, 0.67).
- «¿Qué haces si tienes que hablar en público?» ≈ «¿De hablar en público?» (app/escucha-3d, 1.00).
- Passed the checker but not chosen (judgement): «¿Qué frase usas para decir que no con educación?» (too close in meaning to app/la-vendimia, though below 0.6), «¿Qué secreto de tu edad no cuentas a nadie?» (unnatural), «¿Qué cosa vieja guardas y no usas nunca?», «¿Qué deporte te cansa mucho?», «¿Qué haces para ayudar a un amigo muy cansado?», «¿Qué trabajo curioso tiene una persona de tu familia?», «¿Para cuántas personas puedes cocinar tú solo?» (gendered «solo»), «¿Qué prefieres para ir al trabajo: la bicicleta o el coche?» (dropped "clase"), «¿Cómo preparas una frase importante antes de decirla?», «¿Qué haces para estar tranquilo antes de un examen oral?» (gendered), «¿Qué haces antes de una presentación importante en clase o en el trabajo?».

## Checks (local, Linux)

- `node scripts/check-la-casa-del-reality.mjs A1`: **9 problems** before; after, «La casa: all levels OK» (0 problems).
- `node scripts/check-la-casa-del-reality.mjs` (all levels): **39 problems** before, **30** after (the 9 A1 ones gone; the remaining 30 are other levels, untouched).
- `node scripts/check-escucha-3d.mjs reality A1`: «Escucha 3D: all files OK (1 checked)» before and after.
- `reality/a1.json`: `json.dumps(indent=1, ensure_ascii=False)` + newline reproduced the file before the edit and was used to write it; `git diff` shows one changed line (the `q`).
- `node --test tests/la-casa-del-reality.test.mjs`: **19/19 pass** before the facilitator's test change; **20/20** after it (commit `500e2249`, G4 re-run).
- `npm run test:language`: node tests **54/54 pass**; neutral-Spanish guard **0 unresolved findings across 3855 source files**; «ENGLISH COPY: UNCHANGED (10882 strings in 126 files)».
- `node scripts/a1-lint.mjs`: 0 errors, 32 warnings (all warnings name other worlds, none la-casa).
- `git diff --check`: clean.

## Logged, not fixed (outside this scope)

1. ~~`tests/la-casa-del-reality.test.mjs:346` still exempts «¿Qué deporte cansado…»~~ Done by the facilitator in `500e2249`: the `logged` set is now empty, so any conditional in A1 production fails.
2. C3 of the 12-02 audit (receptive past density in A1 narration and replies, e.g. `cocina` line «Wendy encontró…», reply «no había nada») remains, as before.
3. The other 30 site repeats in levels A0, A2–C2 reported by the all-levels run of the checker.
