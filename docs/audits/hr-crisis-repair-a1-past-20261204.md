# LQG audit (gated repair): «HR Crisis» A1 no longer requires the past tense (HR1) and fixes an ungrammatical listening option (HR5)

- **Unit type:** gated **repair** (BOARD-DECISION-001 §3.3) of a non-board world (HR Crisis, id 258, `/hr-crisis`). It is not a new world or a new level.
- **Date / run:** 2026-12-04, Friday 3D + assessment routine, branch `claude/friday-assessment-20261204`, PR #701, base main `6fd26004`. Commits `e7a093b3` (HR1 + HR5 + test) and `6607e625` (G4 blockers).
- **Content author:** Martin (strings authored 2026-12-02, [content/hr-crisis-a1-repair-20261202.md](../board/content/hr-crisis-a1-repair-20261202.md)). **Applied by:** the facilitator, verbatim. **G4 reviewer:** a fresh agent acting as Alejandro. Martin did not review.
- **Source of the defects:** Martin's sampled A1 audit, [non-board-a1-sample-20261202.md](non-board-a1-sample-20261202.md) §1 (HR1, HR5). That audit ranked this repair first, because it is the only defect it found that grades correct A1 answers as wrong. W49 plan item 8 named it as the Friday unit. On 12-02 the session's permission check refused the edit. This run's session allowed it.

## Defects (VERIFIED)
1. **HR1.** The A1 variants of `m5-informe`, `m6-crisis` and `m6-mensaje` (`app/hr-crisis/misiones/m5-m6.mjs`) had `write.need` containing `'pasado'`.
   - The pretérito indefinido is an A2 objective (`app/autoestudio/curriculum/objectives/a2.ts:22-26`).
   - A1 is the world's default profile (`app/hr-crisis/config.mjs:43`).
   - On main, `evaluate()` graded correct present-tense A1 answers as `otra` (m5) or `casi` (m6-crisis, m6-mensaje). The facilitator re-ran this, and the G4 reviewer ran it again with more answers.
2. **HR5.** In the A1 listening (`app/escucha-3d/content/hr/a1.json`), the correct option to «¿Qué quiere Álvaro al final?» was «Que Carmen va con él». That is ungrammatical, because «querer que» takes the subjunctive.

## Fix
- **HR1:** Martin's strings, applied verbatim (line, prompt, hints, model, part, and `need`/`extra`). `pasado` moves to `extra`, so it now earns a bonus instead of being required. A2–C1 are unchanged; the G4 reviewer compared every field.
- **HR5:** the option becomes «Salir con Carmen». `answer: 2` stays. The clip ends with Álvaro's «Vale. Salgo, pero tú vienes conmigo.», which supports it.
- **G4 blocker 1** (`6607e625`): m5 still requires `fecha`, but the authored prompt never asked for a time word. So natural answers without one got `casi`. The prompt is now «Explica a Olga cómo está todo. Empieza con «Esta semana…» y di tres cosas y un número.»
- **G4 blocker 2** (`6607e625`): the Portuguese help is keyed by task, not by level (`HrGame.tsx:66`). For m5 it told every learner «Conte usando o passado», which contradicted the A1 prompt. Its `situacao` and `gramatica` are now level-neutral: A1 in the present, A2 and up in the past.

## Evidence
- **`evaluate()`** (G4 reviewer's tables in the PR record; the facilitator re-ran Martin's table):
  - On the branch, the new models and correct present-tense answers get `bien`.
  - Past-tense answers still get `bien`, with the `pasado` bonus.
  - «Hola.» gets `otra`.
  - Nothing that was `bien` on main got worse.
- **Regression test:** `tests/hr-crisis.test.mjs`, «A1 never requires the past tense…».
  - It fails on main's `m5-m6.mjs` («m5-informe A1 must not need the past tense»).
  - With main's `a1.json`, it fails on the HR5 assertion.
  - It passes on the branch, 16/16.
  - After the G4 blockers were fixed, it also checks: m5 without «Esta semana» gets `casi`, with it gets `bien`; the prompt asks for «Esta semana»; the PT help says A1 uses the present; and `options[answer]` is «Salir con Carmen».
- **Audio is unaffected.** The digest hashes `[VERSION, RATE[level], speakers, lines]` (`scripts/generate-escucha-3d-audio.py:138`). The G4 reviewer recomputed every hr/a1 digest on main and on the branch: all are equal, and `hr/a1-m6-crisis` = `07beb5b0a006213c7afd` = the manifest. No audio or manifest file is in the diff.

## Gates
- **G1:** objectives unchanged. The A1 tasks now assess A1 content (present, «hay», «estar», «ir a + infinitivo»).
- **G3:** `npm run test:language` exit 0 at `e7a093b3` and at `6607e625` (neutral Spanish guard 0 findings; English copy unchanged).
- **G4** (author ≠ reviewer): fresh agent as Alejandro.
  - First pass at `e7a093b3`: **APPROVE WITH CHANGES**. Two blockers (above), both applied in `6607e625`.
  - Delta at `6607e625`: see the PR #701 record and STATUS 12-04.
  - Non-blocking notes deferred to a follow-up. They are evaluator changes that affect every level, so they are out of scope for a text repair:
    - the `dinero` regex misses «paga / cobran»;
    - `numero` matches the article «una»;
    - «pago» earns a false `pasado` bonus;
    - the hint «una asistente nueva: Lucía» assumes the player hired Lucía in m1 (HYPOTHESIS: nobody checked whether that choice carries into m5);
    - the m6 Portuguese help still frames the task as past narration.
- **G5:** not applicable (no rendered change beyond text).
- **G6:** A1 stays in the catalogue `levels`. Martin's audit found no H-severity issue.
- **Left alone:** HR4 (`hr/a1.json:477`) is inside `lines`. Changing it would regenerate the audio.

## Checks (local, Linux)
- `node --test tests/hr-crisis.test.mjs`: 16/16 at both commits.
- `node scripts/check-escucha-3d.mjs hr A1`: OK (1 checked).
- eslint on the changed files: clean.
- `git diff --check`: clean.
- Full `npm test` at `e7a093b3`: see STATUS 12-04 (`SPANISHCUE_TEST_WORKER_TIMEOUT_MS=180000`, full history fetched).
