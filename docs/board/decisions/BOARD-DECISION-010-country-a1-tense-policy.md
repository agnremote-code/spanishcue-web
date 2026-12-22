# BOARD-DECISION-010: is country A1 present-only?

- Date: 2026-12-22 (Tuesday run, W52 plan item 6, [assessments/2026-W51.md](../assessments/2026-W51.md):162)
- Proposed by: Martin (CLRQO). Voters: Alejandro, Sofia.
- Status: **ADOPTED 2026-12-22 (option A), 3–0** (Martin proposing; Alejandro and Sofia APPROVE WITH CHANGES, both changes applied in §5 by the facilitator). One objection round per CONSTITUTION §2; now LOCKED.
- Labels: every claim is VERIFIED (V, with path:line or the command that produced it) or HYPOTHESIS (H). Read-only run at main `2d5a657e` + the run-start marker `0ae83b2b`. This decision edits no content and no code.

## 1. The question
The A1 lint Phase 1 (`scripts/a1-lint.mjs`, `scripts/a1-past.mjs`, `tests/fixtures/a1-lint-baseline.json`) covers level, listening and HR files and leaves the 46 country files out "until the board decides whether country A1 is present-only" (V, scripts/a1-lint.mjs:29–31; scope report docs/audits/a1-lint-scope-20261216.md:116).

**Question: does the SpanishCue A1 tense rule (present only; past tenses start at A2) apply to the A1 level of the country 3D worlds (`app/*/mundo/contenido/*.mjs`), and if so, how does the lint enforce it?**

## 2. Evidence
**2.1 The A1 curriculum teaches no past tense (V).**
- `app/autoestudio/curriculum/objectives/a1.ts` has 44 `"gram"` objectives; none is a past tense (V, read of all 44 titles). Time tools are «hoy, primero, después» (a1.ts:123), «ir a + infinitivo» (a1.ts:169), «querer/poder/tener que + infinitivo» (a1.ts:170). g016 only asks the learner to *recognise* a verb's "momento" (a1.ts:74). «Gustar y encantar» is present only (a1.ts:140); **no A1 objective teaches «me gustó»** or any other past chunk.
- `pastForms()` from scripts/a1-past.mjs finds **0** past forms in the whole of a1.ts (V, `node -e` over the file).
- Past tenses start at A2: pretérito perfecto "novedades, **experiencias** y resultados" (a2.ts:9), indefinido regular (a2.ts:19) and irregular «fui, hice, tuve…» (a2.ts:20), imperfecto (a2.ts:29) (V).
- CLAUDE.md:180–182: "teach one tense at a time; regular forms first, then irregulars; keep progression clear from A1 through advanced levels" (V). It does not exempt any collection.
- CLAUDE.md:184 and :260: country content is a distinct collection that must not be collapsed into others (V). This is about collections and visuals; it says nothing about level definitions (my reading).

**2.2 The country files (V, recount by me in this run).** Method: a scratch script (session scratchpad, `country.mjs`) imports each of the 46 files, walks every `A1:` sub-tree, skips `en`/ids/names, and applies `pastForms()` from scripts/a1-past.mjs unchanged. Roles as in the scope report (:24, :34): P = `decide.options[].say`, `questions[].q/help/follow`; R = `scene`, `opener`, `decide.ask`, `then`, `twist`, `words`.
- 46 files, 11 countries, 230 A1 blocks; **every file has P > 0** (46/46). All 46 files use the ladder A0, A1, A2, B1, so country A1 is rung 2 of 4.
- **P = 512 tokens, R = 304.** The scope report has P 512 / R 303 (a1-lint-scope-20261216.md:78). P matches exactly and every per-country P matches its table (:73–78). R differs by 1, in australia (48 vs 47). No commit touched the australia content or the regex source since 12-15 (V, `git log --since=2026-12-15`; the only hit is the Phase 1 commit `8cdb5e24`, which moved the regex). The local clone is shallow, so this git check is weaker than it looks. Sofia's independent walker also gives australia R 48, so **the +1 is most likely a walker difference, not a content change** (H, two walkers agree).
- **Where the P tokens are:** `questions[].follow` 337, `questions[].q` 130, `questions[].help` 42, `decide.options[].say` 3.
- **How much of the speaking work asks for the past:** 920 A1 question items; **304 (33%)** have at least one past form in q/help/follow; in **126** the main question itself is past; in **38** the `help` line (the model answer the learner copies) is past.
- **What kind of past:** 139 distinct P tokens. The top ones are «fue» 66, «hiciste» 36, «era» 31, «enseñó» 28, «pasó» 23, «gustó» 22, «fuiste» 15, «visitaste» 14, «aprendiste» 12, «tuviste» 10. This is open indefinido plus imperfecto ("era", "estabas"), and «has trabajado» 7, not a handful of fixed formulae. The «¿…alguna vez?» experience question is the A2 week-1 objective (a2.ts:9).
- The count is a **lower bound.** `pastForms()` does not catch -aba/-ía imperfects or -é/-í first-person preterites (scripts/a1-past.mjs:9–12). Examples it misses: «¿Quién limpiaba?» (cordoba.mjs:48) and «¿sabías?» (cordoba.mjs:35).

**2.3 Spot checks (V).**
- `app/argentina/mundo/contenido/cordoba.mjs`. Its header says "four levels each … Every level is written on its own" (:1–3). The A1 opener is R: «Llegué de un pueblo de Catamarca hace dos años … ¿sabías?» (:35). The A1 questions are P: «¿Viviste alguna vez con otros estudiantes?», with help «Sí, estuve en una residencia…» and follow-ups «¿Era divertido?» and «¿Quién limpiaba?» (:48). Further P lines: «¿Probaste el mate alguna vez?», help «Sí, lo probé en…» (:223), and «¿Cuál fue tu viaje más largo?», help «Mi viaje más largo fue a… Duró…» (:398). So the learner is asked to *produce* indefinido and imperfecto.
- `app/suiza-en-relieve/mundo/contenido/zurich.mjs:48`: «¿Hiciste un taller alguna vez?», with follow-ups «¿Te gustó?» and «¿Qué hiciste?» (P).
- `app/mexico/mundo/contenido/cdmx.mjs:46–49`: three of four main questions are in the present. The fourth ends with the follow-up «¿Te perdiste alguna vez de niño…?» (:49, P). This is the typical pattern: a present main question with a past follow-up.
- Side finding, out of scope: the A1 `say` options in cordoba.mjs:39–41 use present subjunctive after an implied «decir que» («Que se quede a estudiar»). This decision does not cover it. I record it for a later rubric note.

**2.4 Why the collection drifted (H).** The country ladder stops at B1 and treats A1 as "rung 2". Authors seem to have written A1 as "elementary conversation", which naturally reaches for experiences («¿…alguna vez?»), not as the repo's A1. A teacher who picks A1 in a country world gets A2 speaking prompts about a third of the time (V for the 33%; H for the effect in class).

## 3. Options
- **A. Strict present-only, same tier as Phase 1.** Country A1 follows the same rule as every other A1 file. In the lint: P past forms are error tier against a ratchet baseline, so a baselined file may not rise and any new country file must have P = 0. R is baselined and warns only, as in Phase 1, where receptive past in narration is allowed (scope :110).
- **B. A plus a closed receptive chunk list.** Same P rule as A. In addition, a short closed list of fixed formulae (for example «hace N años», «llegué», «nací») is exempt from the R budget in country files, so narration may use them without warnings.
- **C. Country exempt, report-only.** The 46 files stay outside the error tier. The lint prints their counts and fails on nothing.
- (Rejected without a full write-up) **D. Relabel country A1 as A2.** This is a product and catalogue change, and relabelling only the badge is a "fake level variant", which CLAUDE.md:198 forbids. It is not in the board's gift here.

## 4. Recommendation: A
1. **The rule is the curriculum's, not the collection's.** No A1 objective teaches a past form (2.1), and CLAUDE.md:180–182 has no collection carve-out. Being "distinct" (CLAUDE.md:184, :260) justifies a country role map in the lint, not a country definition of A1.
2. **The defect is in production, not in reception.** 467 of the 512 P tokens are in the questions the learner must answer (q + follow), and 38 model answers are in the past (2.2). That is exactly the case the Phase 1 error tier exists for. Receptive past in openers and scenes stays allowed as a warn-tier budget, as in Phase 1.
3. **B adds an allowlist with no learner benefit.** R already only warns, so B changes nothing that fails CI. It would also invite a pseudo-curriculum of "A1 past chunks" that a1.ts does not contain. If a later repair needs one formula in a P line (like «se me perdió», scripts/a1-lint.mjs:55–58), the existing per-file `FIXED_PHRASES` route, with a header-line citation, is enough.
4. **C hides a known third.** Report-only for 46 files means new country worlds could ship A1 past prompts with no signal at all. The baseline already protects existing content, so A costs no red CI today.

## 5. Consequences
**Lint (Phase 2; to be implemented in its own gated slot, not by this decision):**
- Add a `country` shape to scripts/a1-lint.mjs. P = `decide.options[].say`, `questions[].q/help/follow`. R = `scene`, `opener`, `decide.ask`, `then`, `twist`, `words`. Unknown keys warn.
- Baseline all 46 files in tests/fixtures/a1-lint-baseline.json, one sorted key per line: 40 → 86 entries, as the scope report foresaw (:94). The P/R values are whatever the Phase 2 run records at its own HEAD. My recount (P 512, R 304) is a cross-check, not the baseline.
- The ratchet is unchanged: P may only go down, and `--update-baseline` refuses increases. A new country file with P > 0 is an error. R above baseline warns. The Phase 2 PR must state this rule where country authors read it (the content-file header convention or `docs/conversation-family-authoring.md`), and each repair slot re-runs the rule-3 check at its own HEAD (`git log origin/main --since=<7 days> -- app/<country>/mundo` plus open PRs) before Martin edits strings. (Added on Alejandro's vote.)
- The same Phase 2 PR inverts the "country worlds stay out" assertion (tests/a1-lint.test.mjs:26) and the scope comment (scripts/a1-lint.mjs:29–31). `country` is its own role function: the `level` shape tags `q` as R, so it cannot be reused. (Added on Sofia's vote.)
- The -aba/-ía gap stays as in Phase 1. The country numbers are a floor (2.2).

**Content:**
- **No content edits in this decision.** Each country repair is a later gated repair slot: rule-3 ownership check, Martin authors the strings, G4 by a fresh agent, baseline lowered in the same PR. The same applies to the side finding in 2.3.
- Suggested repair order (H): first the 38 past `help` models, then the 126 past main questions, then follow-ups. One country per slot.

## 6. What would change this decision
- An A1 objective that teaches a past chunk is added to a1.ts: reopen B for that chunk only.
- The owner decides that country worlds use a different level scale (option D): reopen.

## Vote
| Voter | Vote (APPROVE / APPROVE WITH CHANGES / REJECT) | Date | Notes |
|---|---|---|---|
| Alejandro | APPROVE WITH CHANGES | 2026-12-22 | Approve A. Recount reproduced (P 512 / R 304; 304 of 920 questions past) and cited lines check out. A1 is the curriculum's definition. Change: line 53 must tell non-board country authors about the new error tier; ownership re-checked per repair. |
| Sofia | APPROVE WITH CHANGES | 2026-12-22 | A is right. Recount matches: P 512, R 304, 46/46 files, 920/304/126/38. A country shape with a baseline at HEAD keeps CI green, and the role map is correct. Phase 2 must also invert tests/a1-lint.test.mjs:26, or CI goes red. |

Result: **option A adopted.** Both required changes are in §5. Votes were given independently by fresh agents in the executive roles; the executives did not message each other.
