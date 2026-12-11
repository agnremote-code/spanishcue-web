# LQG audit (gated repair): «La casa del reality» A1 listening open questions back to A1

- **Unit type:** gated **repair** (BOARD-DECISION-001 §3.3) of a non-board world («La casa del reality», id 260, `/la-casa-del-reality`), A1 Comprensión auditiva. Not a new world or a new level.
- **Date / run:** 2026-12-11, Friday 3D + assessment routine, branch `claude/board-friday-2026-W50`, PR #796, base main `9ebb4879`.
- **Content author:** Martin (fresh subagent), [content/la-casa-a1-listening-repair-20261211.md](../board/content/la-casa-a1-listening-repair-20261211.md). 11 pairs written and applied by Martin; the 12th (`maquillaje`) is his wording, applied verbatim by the facilitator. **G4 reviewer:** a separate fresh agent acting as Alejandro. Martin did not review.
- **Source of the defect:** Martin's sampled A1 audit, [non-board-a1-sample-20261202.md](non-board-a1-sample-20261202.md) §2, finding C1 (rank 2 in §(a); it advised splitting the 18 items, conditional set first). W50 plan item 4.

## Defect (VERIFIED)
- In `app/escucha-3d/content/reality/a1.json`, open production prompts and their model answers used the **conditional** (B1 in this curriculum; «me gustaría» first appears in the B1 modules, `modules/b1/w08.ts`, per Martin) and one model used the **imperfect subjunctive** («Mi vecina me dijo que cocinara siempre para dos días.», B2).
- The audit listed 9 conditional pairs plus the subjunctive model. The new regression guard found **2 more conditional pairs** the audit had missed (`mudo`, `maquillaje`, both «me gustaría»). 12 pairs in total.

## Fix
- 12 `q`/`model` pairs rewritten with A1 forms: present, «querer + infinitivo», «poder + infinitivo», «ir a + infinitivo», «hay», and a simple command in quotes (`castigo`). Full table with old/new strings and reasons: the content file above.
- Each question keeps its link to its circle's dialogue and stays a personal open prompt; each item's three open questions stay distinct (asserted by Martin's script).
- **Out of scope (later repair):** the 9 indefinido/imperfecto items of C1 (`castigo`'s past was removed as part of the subjunctive fix, so 8 remain), and the Peninsular «Hago una foto» in `veredicto`.

## Evidence
- **Only `open[].q` and `open[].model` changed.** The facilitator compared every other field of every item with `origin/main` by script: identical, including `speakers`, `lines`, `choice` and `gaps`. 12 open pairs differ.
- **Audio unaffected:** `clip_digest` hashes `[VERSION, RATE[level], speakers, lines]` (`scripts/generate-escucha-3d-audio.py:56-60`). No audio or manifest file is in the diff.
- **Open answers are not graded:** `app/escucha-3d/Escucha.tsx` (around lines 268–277) shows the model only after «Ver una respuesta posible»; nothing scores or stores open answers (Martin; G4 to confirm).
- **Regression test:** `tests/la-casa-del-reality.test.mjs`, last test, «A1 listening open questions and models use no conditional or imperfect subjunctive». It runs in `npm test` through `scripts/test-worker.mjs`. With `origin/main`'s `a1.json` it fails, listing the conditional forms of all 11 conditional pairs and «cocinara»; on the branch it passes (16/16). The allowlist covers words that only look like a conditional («fría») and the imperfect «quería/querías» of the out-of-scope past-tense item `veredicto`.

## Gates
- **G1:** objectives unchanged. The A1 open prompts now elicit A1 production.
- **G3:** `npm run test:language` exit 0 (Martin, after this repair: 43/43; neutral-Spanish guard 0 findings across 3,505 files; English copy unchanged).
- **G4** (author ≠ reviewer): fresh agent as Alejandro, read-only, at `c598e548`: **APPROVE, 0 blockers.** It checked all 12 pairs (A1 forms per `objectives/a1.ts:169-170`, same form in question and model, link to each circle's dialogue, distinct questions), confirmed by script that main and branch are identical once `open[].q`/`model` are blanked, that open answers are not graded (`Escucha.tsx:270-275`), and that the guard finds 25 hits on main's file and 0 on the branch. Non-blocking notes: (1) the test comment's link to this file (the file was added in the same run); (2) the subjunctive check is a fixed word list, and the querer-imperfect allowlist entries should go when the past-tense repair lands; the dead `quieres` entry was removed; (3) optional: `nostalgia` «Quiero decir:» could read "I mean", «Quiero decirle:» is clearer (not applied: optional); (4) out of scope: `patrocinador` «aunque sea gratis» (present subjunctive as a chunk) and the 8 remaining past-tense items; (5) «entrar en» is correct everywhere.
- **G5:** not applicable (text only, no rendered layout change).
- **G6:** A1 stays in the catalogue `levels`; no H-severity finding.

## Checks (local, Linux)
- `node --test tests/la-casa-del-reality.test.mjs`: 16/16 on the branch; 1 fail with main's `a1.json`.
- `node scripts/check-escucha-3d.mjs reality A1`: «Escucha 3D: all files OK (1 checked)».
- `node --test tests/escucha-3d.test.mjs tests/escucha-3d-provable-gate.test.mjs`: 30/30 (Martin).
- Full `npm test`: NPM_RESULT
