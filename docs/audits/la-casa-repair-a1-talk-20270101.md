# LQG audit (gated repair): «La casa del reality» A1, last conditional talk prompt + site repeats

- **Unit type:** gated **repair** (BOARD-DECISION-001 §3.3) of a non-board world («La casa del reality», id 260, `/la-casa-del-reality`), A1 Conversación and Comprensión auditiva. Not a new world or a new level.
- **Date / run:** 2027-01-01, Friday 3D + W01 assessment routine, branch `claude/board-fri-w01-20270101`, base main `3d535518`, PR #908. W52 §6 plan item 7.
- **Content author:** Martin (fresh subagent), [content/la-casa-a1-repair-20270101.md](../board/content/la-casa-a1-repair-20270101.md). **G4 reviewer:** a separate fresh agent acting as Alejandro. Martin did not review.
- **Source of the defect:** the "logged, not fixed" items 1 and 3 of [la-casa-repair-a1-c2-20261225.md](la-casa-repair-a1-c2-20261225.md).

## Defect (VERIFIED)
- `app/la-casa-del-reality/levels/a1.mjs` `prueba` talk «¿Qué deporte cansado haces o te gustaría hacer?»: conditional (not an A1 objective in `app/autoestudio/curriculum/objectives/a1.ts`) and unnatural («deporte cansado»).
- `node scripts/check-la-casa-del-reality.mjs A1` on base `3d535518`: **9 problems**, all site repeats (threshold 0.6): 8 A1 `talk` prompts and 1 listening `open[].q` (`entrada`). The 12-25 count was 8; the 9th (`entrada`) matches a question added by non-board #895 («Primer día de rebajas», 12-28).

## Fix
- 9 `talk` strings in the level file and 1 `open[].q` in `app/escucha-3d/content/reality/a1.json`. Old → new table with forms and reasons: the content file above.
- Test (`tests/la-casa-del-reality.test.mjs`): the 12-25 exemption set is emptied, and a new test pins the 10 repaired prompts. The site-wide repeat check stays in the checker, not in `npm test`, so a new question in another world cannot fail this world's test.
- **Out of scope, logged:** C3 of the 12-02 audit (receptive past density); 30 site repeats in the other La casa levels (A0, A2, B1, C1; checker, all levels).

## Evidence
- Scope: the JSON diff is one line (`entrada` `open[2].q`); no `lines`, `speakers`, `choice`, `gaps` or `model` changed, so `clip_digest` and the audio are unaffected. In the level file exactly 9 `talk` strings changed (G4, diff read).
- `node scripts/check-la-casa-del-reality.mjs A1`: 9 → **0** («La casa: all levels OK» for A1). `node scripts/check-escucha-3d.mjs reality A1`: «all files OK (1 checked)». Full checker, all levels: 39 → 30.
- **Regression test:** branch 20/20; with main's `levels/a1.mjs` and `reality/a1.json`, 18 pass, 2 fail (the two A1 tests). Reproduced by the facilitator and by the G4 in its own worktree.
- A1 lint: 0 errors, no la-casa warning (Martin); baseline unchanged.

## Gates
- **G1:** objectives unchanged; the A1 production prompts now elicit A1 forms (present, querer/poder + infinitive, gustar-free rewrites).
- **G3:** neutral-Spanish guard 0 unresolved findings; `npm run test:language` 54/54; English copy unchanged (Martin).
- **G4** (author ≠ reviewer), fresh agent as Alejandro, read-only, at `500e2249`: **APPROVE, 0 blockers.** Each of the 10 strings passed A1 form, natural neutral Spanish, scene fit and distinctness. Optional notes:
  - N1: the content file had two stale lines (the exemption and 19/19). **Applied** (docs only).
  - N2: `prueba` 3 offers only bicycle or car. Accepted for A1; wider wordings repeated questions elsewhere (Martin's rejected list).
  - N3: «¿Qué aparato viejo guardas aunque ya no funciona?» reads more smoothly. Not applied; check it for repeats first in a later repair.
  - N4: «sin ser antipático» uses the generic masculine. Minor and standard.
