# A1 lint: technical scope (report only), 2026-12-16

- Author: Sofia (CPIO). W51 plan item 5 (docs/board/assessments/2026-W50.md:108, :155), owed since W49. Builds on Martin's scoping note, docs/audits/non-board-a1-sample-20261202.md §(b).
- Read-only run on `claude/board-wednesday-20261216` at `8d1ae6b18`. I wrote only this file. Scratch scripts lived in the session scratchpad (`dryrun.mjs`, `gapcost.mjs`, `forced.mjs`, `other.mjs`); nothing under app/, scripts/, tests/ or package.json changed (`git status --short` → empty before this file).
- Labels: **V** = VERIFIED (path:line or command output). **H** = HYPOTHESIS. Every number below came from a command I ran. Nothing is estimated unless it is marked H.
- Curriculum anchor (V): A1 has no past tense or conditional objective. The time tools are «hoy, primero, después» (app/autoestudio/curriculum/objectives/a1.ts:123), «ir a + inf» (:169) and «querer/poder/tener que + inf» (:170). Past tenses start at A2 and the conditional at B1 (Martin's taxonomy, non-board-a1-sample-20261202.md:22–35).

## 1. Inventory (V, `ls`/`glob` + dynamic import of each file)

| Family | Paths | Files | Strings walked* | A1 unit |
|---|---|---|---|---|
| 3D level files | `app/*/levels/a1.mjs` | **21** | 9,947 | whole default export |
| 3D listening | `app/escucha-3d/content/*/a1.json` | **35** (22 worlds + 13 countries) | 13,912 | whole file |
| HR task files | `app/hr-crisis/misiones/m1-m2.mjs`, `m3-m4.mjs`, `m5-m6.mjs` | **3** | 193 | `levels.A1` of each task |
| Country 3D worlds | `app/*/mundo/contenido/*.mjs` (11 countries) | **46** | 7,160 | every `A1:` sub-tree |
| *Not dry-run (other shapes)* | `app/*/content/a1.mjs` (23), `red-flag-o-no/a1.mjs`, `conversation-worlds/data-a1.ts`, `choose-conversation/a1-data.ts`, `reino-unido-en-relieve/a1.ts`, `mas-alla/voces/a1.mjs`, `noche-abierta/pedagogy-a1.mjs`, `noche-abierta/street/words-a1.mjs` | 30 | — | raw text only: 74 `pastAtA1` tokens in total (V, `other.mjs`) |

\*Spanish strings only. `en` values, `mood`, ids, speaker ids, `voice/country/name` and `answer` are skipped.

- Real field names (V, key inventory over the dry-run files):
  - **Standard level shape** (15 of 21 files: title, line, dialogue, ask, `options[].say/reply/end`, talk, words). The others add extra keys: `el-mundo-en-blanco` and `mas-alla` (`q`, `options[].t/echo`); `gimnasio-la-estacion` (`drill[].see/say`); `madrid-infectada` (`quiz.q/options/why`); `marketing-de-casinos` (`money`, `line2`, `options2[].say/reply`); `noche-abierta` (its own shape: `premise`, `warmup`, `help.starters/chunks/vocab`, `activities[].prompt/task/close`…).
  - **Listening**: `items[].open[].q/model`, `items[].choice[].q/options`, `items[].lines[].text`, `glossary`, `context`, `gaps`.
  - **HR A1**: `line`, `prompt`, `hints[]`, `write.{need,extra,min,model}`, `good`, `part`, `options[].react`, `doc.lines[].t`.
  - **Countries**: `scene`, `opener`, `decide.ask`, `decide.options[].say/then`, `twist`, `questions[].q/help/follow`, `words`.
- **Existing A1 tense guards (V, grep of scripts/ and tests/ for pastAtA1, A1 + past/pasado/conditional):**
  1. **La boda, level file only.** `PAST_A1`/`pastAtA1` live at scripts/check-boda.mjs:64–78; the brief's ":66–80" is off by two. They are applied to A1 scene texts at :127–130 and tested at tests/la-boda.test.mjs:201–213. The boda **listening** A1 is not passed through it; :170–171 reads it only for duplicate open questions.
  2. **HR Crisis rubric.** tests/hr-crisis.test.mjs:210–216 checks that no A1 `write.need` contains `pasado`. This is the HR1 repair of 12-04.
  3. **La casa, A1 listening `open` q/model.** No -ría conditional and no imperfect subjunctive (tests/la-casa-del-reality.test.mjs:263–282, repair of 12-11). Its comment says past items are "a later repair".
  - No other world or country has an A1 tense guard. The `YOU` regexes in check-crucero/vendimia/refugio/objetos-perdidos (e.g. scripts/check-crucero.mjs:73) detect personal questions, not tense.

## 2. Dry run (V, `node dryrun.mjs`, 689 ms for all 105 files)

Method: `pastAtA1` imported unchanged from scripts/check-boda.mjs. Each string is tagged **P** (production: the student says, writes or answers it) or **R** (receptive).
- P fields: `talk`, `*.say`, `options[].t`, `open[].q/model`, `hints`, `prompt`, `write.model`, `questions[].q/help/follow`, `warmup`, `help.starters/chunks`, `task`, `close`.
- R fields: everything else.
- Cells give past-form tokens / strings with ≥1 token.

**Level files** (P | R). Zero in both: el-mundo-en-blanco, hospital-san-casi-vivo, la-boda, marketing-de-casinos, mas-alla, vuelo-cancelado.

| File | P | R | File | P | R |
|---|---|---|---|---|---|
| lluvia-de-estrellas | **14/12** | 8/8 | madrid-infectada | 3/3 | **32/28** |
| objetos-perdidos | 7/7 | 21/19 | noche-abierta | 2/2 | 21/14 |
| refugio-de-montana | 4/4 | 8/5 | la-casa-del-reality | 2/1 | 13/12 |
| la-vendimia | 1/1 | 4/4 | navidad-calle-de-la-estrella | 1/1 | 11/8 |
| ultimo-crucero | 1/1 | 5/3 | noche-de-los-museos | 0 | 8/7 |
| estudio-de-tatuajes | 0 | 5/5 | nochevieja-cuenta-atras-2027 | 0 | 3/3 |
| el-consorcio | 0 | 2/2 | el-tren-de-las-2340 | 0 | 2/1 |
| gimnasio-la-estacion | 0 | 2/2 | **Total (21 files)** | **35** | **145** |

**Listening** (P | R). Zero in both: argentina, boda, bosque, casino, espana, hospital, hr, israel, noche, papel, reino, suiza (12 files).

| File | P | R | File | P | R | File | P | R |
|---|---|---|---|---|---|---|---|---|
| perdidos | **15/15** | **77/69** | estrellas | 13/11 | 23/23 | refugio | 9/9 | 28/27 |
| consorcio | 8/8 | 50/48 | tatuajes | 8/8 | 17/15 | museos | 6/6 | 59/55 |
| gimnasio | 5/4 | 20/17 | reality | 5/5 | 25/25 | vendimia | 4/4 | 22/20 |
| mexico | 4/4 | 1/1 | usa | 4/4 | 2/2 | irlanda | 3/3 | 8/8 |
| australia | 2/2 | 0 | madrid | 1/1 | 12/12 | nochevieja | 1/1 | 17/16 |
| masalla | 1/1 | 4/4 | indonesia | 1/1 | 3/2 | navidad | 1/1 | 0 |
| uk | 0 | 3/3 | vuelo | 0 | 3/3 | suecia | 0 | 2/2 |
| crucero, tren | 0 | 1/1 each | | | | **Total (35)** | **91** | **378** |

**HR (A1 blocks):**
- m1-m2: P 1/1 (`hints` «¿Qué estudiaste?»), R 2/2.
- m3-m4: 0.
- m5-m6: P 2/2, R 0. Both P hits are `doc.lines[].t`, a document the student reads, so they are mis-tagged; see FP note.

**Countries (A1 blocks, summed per country; every one of the 46 files has P > 0):**

| Country (files) | P | R | Country (files) | P | R |
|---|---|---|---|---|---|
| australia (4) | 75 | 47 | suiza (4) | 62 | 29 |
| estados-unidos-a2-b1 (6) | 58 | 39 | irlanda (4) | 53 | 36 |
| argentina (4) | 49 | 12 | indonesia (4) | 47 | 35 |
| suecia (4) | 39 | 23 | espana (4) | 35 | 12 |
| israel (4) | 35 | 34 | reino-unido (4) | 31 | 26 |
| mexico (4) | 28 | 10 | **Total (46)** | **512** | **303** |

- In cordoba.mjs all 20 P hit strings sit in A1 `questions[].q/help/follow` (V; other countries not broken down), e.g. «¿Probaste el mate alguna vez?» and «¿Qué hiciste durante el viaje?» (argentina/mundo/contenido/cordoba.mjs, A1 questions).
- **Rubric check** (any A1 `need` array containing pasad*/condicional/subjunt*, over all 105 files): **0 hits** (V). HR1 is repaired, so this check is green today.
- **Cross-check against Martin's 12-02 counts:** the counts match file for file within ±1 token (La casa levels 15, Crucero 6, Estrellas levels 22, Perdidos listening 92, Estrellas listening 36). The differences come from Martin scanning raw lines (comments, `en`) where I scanned Spanish fields only.
- **Precision of `pastAtA1` (hand check):**
  - Seeded random sample of **50 hits**: **50/50 are real past forms. Regex false-positive rate observed: 0/50.** One of the 50 («se me perdió», objetos-perdidos) is a fixed formula that the level header allows, which is a policy exception, not a regex error.
  - Type-level read of all **345 distinct hit tokens**: I found none that is not a past form. The one ambiguous case, «era», was a verb in the only noun-like context the grep found.
  - **Role-tagging errors** are the real noise source. A global key map tagged HR `doc.lines[].t` as P (2 of 3 HR P hits). In noche-abierta, `prompt` «Llegó la cuenta» is situational text. So the implementer needs a **per-shape role map**, not one global key list (V, from these hits).

## 3. Proposed design (H, to implement in a later slot)

- **Files:**
  - `scripts/a1-lint.mjs`: the walker, role maps and report. About 180–220 lines, based on the 70-line scratch `dryrun.mjs` plus per-shape role maps, budgets and CLI output.
  - `scripts/a1-past.mjs`: the shared regex. Move `PAST_A1`/`PAST_A1_OK` there, and have check-boda.mjs re-export `pastAtA1` so tests/la-boda.test.mjs:15 keeps working.
  - `tests/a1-lint.test.mjs`: about 60 lines.
  - `tests/fixtures/a1-lint-baseline.json`: one entry per file with non-zero counts: 40 entries for Phase 1 (15 level, 23 listening, 2 HR); 86 if the 46 country files are also baselined for report-only tracking.
  - One-line change to package.json. In total that is 4 new files plus 2 edited, about 400 lines including the baseline.
- **Wiring:** add the test to `test:language` (package.json:23) and not to scripts/test-worker.mjs. It needs no build and no Worker, it is G3's home (BOARD-DECISION-001 §3.1), and it runs in under 1 s (V, 689 ms dry run).
- **Tiers:**
  - **Error:**
    - (a) rubric `need` with past/conditional/subjunctive at A1: zero today, so error from day 1;
    - (b) any P-field token in a file **not in the baseline**, i.e. every new A1 file;
    - (c) any baselined file whose P count **rises above** its baseline.
  - **Warn** (printed, never fails):
    - R-field counts above the file's baselined R (the budget);
    - forced-present candidates (see §4);
    - gap-regex hits.
- **Ratchet (the key point):**
  - The committed baseline stores `{file: {P, R}}` from the first run.
  - The test fails when a P count goes up. When a count goes down, it prints "lower the baseline to N" and also fails, so the ratchet cannot drift back up silently. A `--update-baseline` flag rewrites the file only downward and refuses any increase.
  - Fixing content is never the lint's job.
  - R is baselined too, but only warns, because receptive past is pedagogically allowed in narration (Martin C3/U5).
- **Allowlist:**
  - Global: keep the boda set (check-boda.mjs:75) minus «murió», which moves to La boda's per-file `fixed` list (it is a scene chunk, check-boda.mjs:67–68), plus `gustaría`/`encantaría` as a tolerated chunk (Martin, non-board-a1-sample-20261202.md:37).
  - Per-file: a `fixed` list, for example «se me perdió» (objetos-perdidos) and «murió» (la-boda). Each entry must cite the level-header line that permits it (objetos-perdidos/levels/a1.mjs:1–3).
- **Scope phases:**
  - **Phase 1**: level files + listening + HR (59 files).
  - **Countries (46 files, 512 P tokens) stay out of error tier** until the board decides whether country A1 follows the present-only rule. Every country file fails today, the collection is distinct (CLAUDE.md §6/§12), and the headers say "four levels each, written on its own" (e.g. cordoba.mjs:1–3). That makes this a product decision, not a lint setting. Report-only until then.
  - The other 30 files: phase 3, after someone writes per-shape role maps.
- **Risk:** low runtime risk. It is read-only and adds no build step. Main risks:
  - the role maps drift when a world adds a new key: mitigate by failing on unknown keys in P-capable shapes, as a warning;
  - the baseline becomes a rubber stamp: mitigate by reporting the baseline total in the weekly assessment;
  - parallel repairs edit the same baseline file: mitigate with one key per line, sorted.

## 4. Known gaps and what closing them costs (V, `gapcost.mjs`; all 105 files)

| Gap | Raw tokens | Noise (hand-classified by type) | Allowlist needed | Residual P / R |
|---|---|---|---|---|
| -é 1st-person preterite (hablé) | 5,349 | 5,162 (97%): «qué» 4,825, «café» 292, names, «carné», «bufé», 2 futures, «esté» | 12 words, or a min-length 4 rule plus names | 48 / 139 |
| -aba imperfect | 323 | 62 (19%): «graba(s/n)», «acaba(n)» (presents) | 5 | 101 / 160 |
| -ía imperfect | 2,118 | 1,472 (69%): «día(s)» 574, «Lucía», «todavía», -ería shops, «-logía» | **99** + 129 «gustaría» chunk | 263 / 254 |
| fui/dio/vi/puse/vino/fuera… | 280 | 122 (44%): «fuera» 63 + «vino» 59, all counted as noise (H: I read 6 of each in context; «fuera» was the adverb 6/6, «vino» was wine 5/6) | 2, or drop both forms | 32 / 126 |
| -ría conditional (subset of -ía) | 668 | 302 (45%), same noun list | 99 | 171 / 66 |

- Not measured: first-person -í preterites (nací, conocí, comí) and «di». The forced-present sample below found 3 of them that the base regex and the gap regexes all missed.
- **Cost (H):**
  - -aba is cheap to add: 5-word allowlist, 81% precision raw.
  - The strong-form list is cheap if «fuera»/«vino» are dropped.
  - -é is cheap with a 4-letter minimum plus a names list.
  - -ía/-ría is expensive. The allowlist (99 words) was fitted to **this** corpus, so new worlds will bring new -ería/-logía nouns. Ship it **warn-only**, or as a closed list of verb forms (tenía, quería, había, sabía, podía, hacía, vivía, -arías/-erías/-irías 2nd person), which is what tests/la-casa-del-reality.test.mjs:268–269 already does with `r(?:ía|ías…)` plus an allowlist.
- **Forced present** (Martin's (b)3: past-time marker with no past form): 154 strings flagged, 111 after removing strings with an -aba/-ía/-é form.
  - I hand-checked **25 random flags: 0 were forced-present defects.** Most were correct Spanish: «hace N años que + presente», «desde ayer», future years, answer fragments. 3 were real past forms the regexes missed («di», «comíamos/conocí», «nací»).
  - Conclusion (V for this sample): too noisy even for warn tier as specified. Leave forced present to human reads, as Martin predicted for the cases without an adverb.

## 5. Ownership caveat

- 99 of the 105 dry-run files are outside La boda (2) and HR (4 incl. its listening) (V, file lists above). H: most of them are non-board worlds or the country collection; per-world ownership is not recorded in a machine-readable file.
- The lint **never edits content**. It reports and blocks regressions only.
- Content fixes follow AGENTS.md:43 (rule 3, own your prefix) and the board repair process: each repair is its own slot with its own G4 review, like La casa on 12-11 (W50 :26).
- The baseline is what makes this safe. A non-board agent's existing world keeps passing CI. Only a *new* A1 file, or a *rise* in production past forms, turns red.
- The PR that adds the lint touches package.json and scripts/check-boda.mjs, so it needs the normal overlap check (AGENTS.md rule 5).

## Not done

- No code was written to the repo.
- The 30 other-shape A1 files got only a raw-text token count.
- I did not decide country A1 policy; that is for the board.
- `tsc`/`npm test` were not run, because this change is docs only.

## Review

- Martin (CLRQO), 2026-12-16: **APPROVE WITH CHANGES** at `222a3c2a`. He re-ran `dryrun.mjs`, and every total and spot-checked row matched. The four required corrections (the boda listening line, the audit line cites, the baseline size, «murió» moved out of the global allowlist) and the two optional notes (the R budget wording, the baseline merge-contention risk) were applied by the facilitator.
