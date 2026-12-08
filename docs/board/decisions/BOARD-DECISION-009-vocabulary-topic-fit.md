# BOARD-DECISION-009: which classes a /material-ele vocabulary topic may list (Martin N4/N5)

- Date: 2026-12-08 (Tuesday SEO routine, W50 plan item 5, [assessments/2026-W49.md](../assessments/2026-W49.md) §6)
- Proposed by: Alejandro (CEO, technical SEO). Drafted by the facilitator in Alejandro's slot; Alejandro was not run as a separate agent (see §Votes).
- Status: **ADOPTED v2, 2 of 2 counted votes (Sofia, Martin), LOCKED 2026-12-08.** v1 drew APPROVE WITH CHANGES from Martin (allowlist changes) and from Sofia (three text changes, no blockers). All of them are applied in v2 (see §v2 changes and §Votes).
- Labels: every claim is VERIFIED (with its source), UNKNOWN or HYPOTHESIS. Generator facts come from running `app/material-ele/temas.ts` with esbuild on branch `claude/seo-tuesday-2026-12-08` (main `f4a4c5ab` plus docs). Search Console figures come from [evidence/2026-12-08-search-console.md](../evidence/2026-12-08-search-console.md) (28 days, 11-08..12-05).

## 1. The question
Martin's 11-24 audit raised two topic-fit notes (N4, N5): grammar class 429 «Subjuntivo tras verbos de influencia en pasado» appears under `vocabulario/emociones-y-sentimientos`, and conversation worlds appear under `cultura/fiestas-y-tradiciones` (VERIFIED, [transcripts/2026-11-24-tuesday-seo.md](../transcripts/2026-11-24-tuesday-seo.md) item 2; STATUS 11-24). The 12-01 run reworded the vocabulary intros so they name grammar classes by type (Sofia NB2), but it left the membership alone, because changing membership changes `lessonIds` and can retire level pages (STATUS 12-01).

The question: **should a vocabulary topic list grammar and phonetics classes at all?**

## 2. Evidence
**2.1 How membership works today (VERIFIED, `app/material-ele/temas.ts:225-230`).** A topic's classes are those whose text matches the topic's regex, minus `exclude`, plus `ids`. Only the **grammar** group filters by class type: «Grammar points are taught by grammar classes; conversation worlds only join a grammar topic when named explicitly» (`:227`). Vocabulary, functions and culture take every regex hit, whatever its type.

**2.2 Size (VERIFIED, generator run).**
| Group | Level pages | Level pages listing a grammar or phonetics class | Such listings | Level pages that would fall below 2 classes if those were removed |
|---|---|---|---|---|
| vocabulario | 97 | **58** | 117 | 3 (blanket filter); **1** under the §3.2 allowlist (Sofia, VERIFIED) |
| funciones | 79 | 57 | 135 | 0 |
| cultura | 49 | 13 | 23 | 3 (all `variedades-del-espanol`) |

The 12-01 run counted 45 vocabulary level pages; the catalogue has grown since. Vocabulary level-page listings by type: Conversación 1,126, Gramática 91, Fonética 26, Escucha 25, Vocabulario 3.

**2.3 The grammar hits are of two kinds (VERIFIED, generator run; topic → grammar classes).**
- **Regex accidents**, where a grammar point shares a word with the topic: 429 (influence verbs in the past) and 494 (indirect quotations) under emociones; 459 «Perífrasis aspectuales avanzadas» under números; 214, 219, 436 (conditionals) under trabajo; 401 (concessives) under compras; 211 «Y, o, pero, ni» under información personal; 350 (indefinido e imperfecto) under ropa; 148 and 37 (subjunctive) under tecnología. A teacher looking for vocabulary on that topic finds a grammar point that has nothing lexical to do with it.
- **Grammar classes that really teach the topic's vocabulary:** 551 «Los números cardinales», 338 «La hora, el día y la fecha», 45 «Cantidades: organizar una compra» and 549 «Las monedas del mundo hispano» (números, compras); 335 «Artículos con partes del cuerpo y ropa» and 375 «Ser, estar y llevar para descripciones cambiantes» (ropa, cuerpo); 362 «Gustar, interesar, doler, faltar» (cuerpo); 392 «Emociones y reacciones con que + subjuntivo» (emociones); 311 «Ser para identidad, profesión y procedencia» and 239 «Clase inicial: tu primer “hola”» (información personal). Removing these would strip the topic's best class: without them, `numeros-horas-y-fechas` drops from 10 classes to 2.

So a blanket type filter is wrong, and so is the status quo.

**2.4 Traffic at stake (VERIFIED, evidence §3).** Six vocabulary level pages had impressions in 28 days: 9 clicks and 78 impressions in total. `emociones-y-sentimientos/b2` (6 / 46) and `/c1` (1 / 9) each list one regex-accident grammar class (429 and 494). The only page that retires under §3 is `numeros-horas-y-fechas/b2` (0 clicks, 3 impressions), whose second class is the accident 459. It is the only retirement (Sofia's simulation and the implementation's generator diff, both VERIFIED). Vocabulary level pages bring under 2% of site clicks, so the traffic risk is small either way (HYPOTHESIS that a page losing one listed class keeps its rank).

## 3. Decision (proposed)
**3.1 Vocabulary topics follow the grammar rule in mirror form.** A vocabulary topic lists conversation, listening and vocabulary classes matched by its regex. A **grammar or phonetics class joins a vocabulary topic only when it is named explicitly in that topic's `ids`**, because it really teaches that topic's words. This is the same mechanism the grammar group already uses (`:230`).

**3.2 The initial allowlist (Martin to confirm or change in his vote).**
| Vocabulary topic | Grammar classes kept via `ids` |
|---|---|
| informacion-personal | 239, 311 |
| compras-y-dinero | 45, 549, 551 |
| ropa-y-descripcion-fisica | 335, 375 |
| el-cuerpo-y-la-salud | 335, 362 |
| emociones-y-sentimientos | 361, 392 |
| numeros-horas-y-fechas | 45, 338, 549, 551 |
| comida-y-restaurante | 332 |
| trabajo-y-profesiones | 311 |
| viajes-y-transporte | 338 |

Every other grammar or phonetics listing leaves the vocabulary pages. Each of those classes is still listed on its grammar topic, so no class loses its way in.

**3.2a Free classes (Sofia change 3, VERIFIED).** Two topics lose their only free class: `familia` (239 and 312 leave; topic page and `familia/a1` go from 1 free class to 0) and `ropa-y-descripcion-fisica` (350 and 331 leave; topic page and `ropa/a2` go from 1 to 0). Every free-class sentence is computed from the list, so the copy stays true (H6). The loss of a free entry point is accepted: a class does not belong on a vocabulary page because it is free. Martin's delta vote: 239 «Clase inicial» does not belong in `familia` (see §Votes).

**3.3 URL stability (BOARD-DECISION-007 H7).** Any published vocabulary level page that drops below 2 classes is added to `retiredTemaLevelPaths` and 308-redirects to its topic page, in the same PR. The existing test (`tests/material-ele-copy-quality.test.mjs:79-91`) enforces this. No slug changes; no noindex.

**3.4 Guard.** A test fails if a vocabulary page lists a `Gramática` or `Fonética` class that is not in its topic's `ids`. It must fail on main's generator.

**3.5 Out of scope, on purpose.**
- **Functions** keep grammar classes. A communicative function is taught through its grammar (expressing feelings needs «me alegra que + subjuntivo»), so a grammar class is usually a true fit there. Accidents in that group are fixed one at a time with `exclude`.
- **Culture** keeps them too. `variedades-del-espanol` is taught mostly by grammar classes (voseo, leísmo, regional past tenses), and filtering would retire three of its level pages for no gain. The N5 note (conversation worlds under `fiestas-y-tradiciones`) is a regex fit question for single worlds, handled with `exclude` when Martin names them.
- The vocabulary intro copy keeps Sofia's NB2 wording. It stays true, because allowed grammar classes are still named by type.

**3.6 Implementation scope.** `app/material-ele/temas.ts` (the vocabulary filter, the `ids` above, new `retiredTemaLevelPaths` entries), the guard test, and the published-paths fixture only if a test requires it. Code review by Sofia. Ships through the normal pipeline once the decision is adopted.

## 4. What would change this decision
- Martin finds that a removed grammar class is the only class teaching a vocabulary topic at some level: add it to `ids`.
- A vocabulary level page with clicks loses rank after the change (re-measured at the BOARD-DECISION-007 date, 2027-02-16): reopen.

## v2 changes (2026-12-08)
- **Martin 1–5 (VERIFIED by Martin from `app/grammar-classroom/live/lessons/gNNN.ts`):** 338 moved from compras-y-dinero to viajes-y-transporte (it teaches time words at a train ticket desk, g338.ts:25-26,164) and kept in números; 311 added to trabajo-y-profesiones (g311.ts:17-18); 332 added to comida-y-restaurante (g332.ts:20-21, restaurant choice); 361 added to emociones-y-sentimientos (g361.ts:25-26, «se puso nerviosa»). Checked and left out: 360, 312, 331, 327, 547; 499 left as a HYPOTHESIS. §3.5 confirmed.
- **Sofia 1–2:** §2.2/§2.4 now say one page retires under the allowlist; 117 is the count of all grammar/phonetics listings on vocabulary level pages, of which 102 fall outside the **v1** allowlist on main (Sofia, VERIFIED; not recounted for v2, which allows four more, so the v2 number is a little lower).
- **Sofia 3:** §3.2a free-class note added.
- **Sofia engineering notes:** every allowlisted class already matches its topic's regex, so `ids` only stops it being filtered out (a future `ids` entry that does not match would add a class; the published-paths fixture test would catch a new level page). The allowlist is exported as `vocabularyGrammarIds` for the guard. About 10 pages show fewer copied goals, warm-ups or prompts (e.g. `tecnologia-y-medios/b1` prompts 8 → 0); SEO effect HYPOTHESIS. `numeros-horas-y-fechas/b2` joins the 2027-02-16 re-measure list. No smoke-script change needed.

## Votes
- Alejandro (proposer): the draft was written by the facilitator in Alejandro's slot, not by a separate Alejandro agent, so it is **not counted as a vote**. The decision is adopted only if both Sofia and Martin approve.
- Sofia: VOTE APPROVE WITH CHANGES on v1 (0 blockers; changes 1–3 applied in v2). DELTA VOTE APPROVE on v2 and **CODE APPROVE** on 413aa652, 0 blockers. Her notes: (1) the 429 check used optional chaining and could pass vacuously; fixed, the test now asserts both pages exist; (2) the «102» count is against the v1 allowlist; wording fixed in §v2 changes; (3) the regex-match claim holds for v2 too.
- Martin: VOTE APPROVE WITH CHANGES on v1 (changes 1–5 applied in v2). **DELTA VOTE APPROVE** on v2. 239 does **not** join `familia` (VERIFIED from g239.ts:17,44,47,58: it teaches the alphabet, pronouns and ser/estar; grandparents are the setting, and madre, padre, hermano, hijo, primo and tío never appear). A free family-vocabulary class would be a separate content decision.
- Result: adopted, 2 of 2 counted votes (the proposer's draft is not counted, see above).
