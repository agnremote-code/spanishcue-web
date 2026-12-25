# LQG audit (gated repair): «La casa del reality» A1, student production (C2) + listening open items (N3)

- **Unit type:** gated **repair** (BOARD-DECISION-001 §3.3) of a non-board world («La casa del reality», id 260, `/la-casa-del-reality`), A1 Conversación and Comprensión auditiva. Not a new world or a new level.
- **Date / run:** 2026-12-25, Friday 3D + W52 assessment routine, branch `claude/board-friday-2026-W52`, base main `6c14408e`, PR #885. W51 §6 plan item 4.
- **Content author:** Martin (fresh subagent), [content/la-casa-a1-repair-20261225.md](../board/content/la-casa-a1-repair-20261225.md). **G4 reviewer:** a separate fresh agent acting as Alejandro. Martin did not review.
- **Source of the defect:** [non-board-a1-sample-20261202.md](non-board-a1-sample-20261202.md) §C2, and note N3 of the 12-18 G4 ([la-casa-repair-a1-listening-20261218.md](la-casa-repair-a1-listening-20261218.md)).

## Defect (VERIFIED)
- `app/la-casa-del-reality/levels/a1.mjs`: a student `say` option used the imperfecto and the indefinido («Chelo, ¿tú eras feliz cuando ganaste?»), and a `talk` prompt used the conditional («¿Qué trabajo dejarías…?»). Neither is an A1 objective in `app/autoestudio/curriculum/objectives/a1.ts`.
- `app/escucha-3d/content/reality/a1.json`, `open[]`: a B1 idiom («se te queda en la cabeza», with a model that did not answer it), a present-subjunctive chunk («aunque sea gratis»), and aguantar + gerund (a gerund periphrasis; only estar + gerundio is A1 in this curriculum, g041).

## Fix
- 3 strings in the level file (the `say`, Chelo's `reply` so it answers in the present, and the `talk` prompt) and 3 `q`/`model` pairs in the listening file. Old → new table with forms and reasons: the content file above.
- **Out of scope, logged:** `prueba` talk «¿Qué deporte cansado haces o te gustaría hacer?» (`a1.mjs:227`, conditional and unnatural; exact-string exemption in the test, so any new «gustaría» fails); C3 of the 12-02 audit (receptive past density); the 8 older site repeats among A1 `talk` prompts.

## Evidence
- Scope (Martin's script and the G4's diff read): in the listening JSON only `open[].q`/`model` differ, 6 strings; no `lines`, `speakers`, `choice`, `gaps` or `glossary` changed, so `clip_digest` and the audio are unaffected. In the level file exactly 3 strings changed.
- `tests/fixtures/a1-lint-baseline.json`: la-casa level file P 2 → 0, R 13 unchanged (ratchet-down only, `--update-baseline`). Baseline total 126 → **124** P, R 540.
- **Regression test:** new last test in `tests/la-casa-del-reality.test.mjs`. On the branch 18/18; with main's test file swapped in for this one in a worktree at `origin/main`, 17 pass, 1 fail (the new test). With the string checks removed, the form scan alone finds exactly `dejarías`, `eras`, `ganaste` on main (G4).
- After the G4 (note N2, applied by the facilitator): the noun and not-past allowlists were widened (María, tontería, lavandería, pizzería, lotería, galería; graba, acaba, lava and their forms) and the past scan now covers `talk` prompts as well as `say`. Re-checked: 18/18 on the branch, 17/1 on main.

## Gates
- **G1:** objectives unchanged; the A1 production prompts now elicit A1 forms.
- **G3:** neutral-Spanish guard 0 findings (Martin, `npm run test:language` node part 54/54). The English-copy step could not run in Martin's shallow clone («not a tree object»); the clone was then unshallowed and the full `npm test` covers it (see Checks). The diff has no English copy.
- **G4** (author ≠ reviewer), fresh agent as Alejandro, read-only, at `15dcb0bf`: **APPROVE, 0 blockers.**
  - Fit: Chelo's evasive present-tense reply keeps the `end` («llora otra vez») and the `sad` mood coherent; the `espejo` prompt fits Lalo leaving penguins for toothbrushes; the new `patrocinador` items tie to Chema's slogan and the yogurt he cannot eat; the open questions in each item stay distinct and answerable.
  - «¡Seguro que no la usa!» accepted as an A1 chunk (precedent in A1 receptive lines of `museos`, `perdidos`, `refugio`). HYPOTHESIS: PCIC may place «seguro que» above A1; not checked against PCIC.
  - N1 (optional, not applied): «Creo que no la usa.» (g026) as a more curriculum-anchored model.
  - N2: test hardening, **applied** (above).
  - N3: the logged debt above stays open.
  - N4 (unverified, low): «Galletas Lulú» is not checked against real brands; it already appears elsewhere in app content.
- **G5:** not applicable (text only, no layout change).
- **G6:** A1 stays in the catalogue `levels`; no H-severity finding.

## Checks (local, Linux)
- `node scripts/check-la-casa-del-reality.mjs A1`: 8 problems on the branch and 8 on main `6c14408e` (G4, temporary worktree); none involves a changed string.
- `node scripts/check-escucha-3d.mjs reality A1`: all files OK (Martin and G4).
- `node --test tests/a1-lint.test.mjs`: 11/11 (G4).
- Full `npm test`: see STATUS.md 2026-12-25 entry.
