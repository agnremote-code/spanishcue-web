# LQG audit (gated repair): «La casa del reality» A1 listening, past-tense set + «Hago una foto»

- **Unit type:** gated **repair** (BOARD-DECISION-001 §3.3) of a non-board world («La casa del reality», id 260, `/la-casa-del-reality`), A1 Comprensión auditiva. Not a new world or a new level.
- **Date / run:** 2026-12-18, Friday 3D + W51 assessment routine, branch `claude/board-friday-2026-W51`, base main `f1ed8a86`. W51 plan item 4.
- **Content author:** Martin (fresh subagent), [content/la-casa-a1-listening-repair-20261218.md](../board/content/la-casa-a1-listening-repair-20261218.md). **G4 reviewer:** a separate fresh agent acting as Alejandro (see §Gates). Martin did not review.
- **Source of the defect:** Martin's sampled A1 audit, [non-board-a1-sample-20261202.md](non-board-a1-sample-20261202.md) §2, C1 ("Past tenses (A2), 9 items") and C4 («Hago una foto», Peninsular). The 12-11 repair ([la-casa-repair-a1-listening-20261211.md](la-casa-repair-a1-listening-20261211.md)) fixed the conditional set and the imperfect subjunctive and left these out of scope.

## Defect (VERIFIED)
- In `app/escucha-3d/content/reality/a1.json`, 8 open production pairs used the indefinido or the imperfecto (A2 in this curriculum; no A1 objective in `app/autoestudio/curriculum/objectives/a1.ts` covers them), including the `pasillo` tense mismatch (question in the indefinido, model in the present). One model used Peninsular «Hago una foto».
- The audit listed 9 past items; one (`castigo`, «dio») was already removed by the 12-11 subjunctive fix, so 8 remained.

## Fix
- 9 pairs (16 strings) rewritten with A1 forms: present (habitual), «hay» + present, «querer / poder + infinitivo», and neutral «tomar una foto». Full old/new table with reasons: the content file above.
- Each question keeps its link to its circle's dialogue; each item's open questions stay distinct.
- **Out of scope:** `patrocinador` «aunque sea gratis» (present subjunctive as a chunk, noted by the 12-11 G4); C2 (`levels/a1.mjs:315`, `:160`) and C3 (receptive past density) of the 12-02 audit.

## Evidence
- **Only `open[].q` and `open[].model` changed** (Martin's script, comparing with `HEAD` after blanking those two fields: every other field of every item identical, including `speakers`, `lines`, `choice`, `gaps`). 9 pairs differ.
- **Audio unaffected:** `clip_digest` hashes `[VERSION, RATE[level], speakers, lines]` (`scripts/generate-escucha-3d-audio.py`). No audio or manifest file is in the diff.
- **Open answers are not graded** (`app/escucha-3d/Escucha.tsx`, step 2; established in the 12-11 file and its G4).
- **Regression test:** new last test in `tests/la-casa-del-reality.test.mjs`, «A1 listening open questions and models use no past tense or «hacer una foto»». It runs in `npm test` through `scripts/test-worker.mjs`. With `origin/main`'s `a1.json` it fails with 15 hits (every pair listed above); on the branch it passes (17/17). The 12-11 test lost its now-dead `quería/querías/querían` allowlist entries (12-11 G4 note 2), so with main's file it now fails too (it finds the imperfect «querías/quería» of the old `veredicto` pair).
- After the repair Martin read all 54 open pairs and scanned them for indefinido, imperfecto, irregular preterites and perfect participles: every hit was a false positive (e.g. «triste», «día», «divertido»).

## Gates
- **G1:** objectives unchanged; the A1 open prompts now elicit A1 production.
- **G3:** `npm run test:language` exit 0 (Martin: 43/43; neutral-Spanish guard 0 findings across 3,602 files; English copy unchanged).
- **G4** (author ≠ reviewer): fresh agent as Alejandro, read-only, at `255847f8`: **APPROVE WITH CHANGES, 1 blocker.**
  - Blocker 1: the new `veredicto` question «¿Qué programa de televisión ves todas las semanas?» added a site repeat: `node scripts/check-la-casa-del-reality.mjs A1` went from 6 problems on main to 7 («≈ «¿Qué programa de televisión ves?» (app/refugio-de-montana, 0.60)»), and it nearly duplicated `app/objetos-perdidos/levels/a1.mjs:279`. That checker is not in `npm test`. Fixed by Martin with the reviewer's wording: «¿Qué serie o programa esperas toda la semana?» / «Espero toda la semana un programa de cocina de los domingos.»
  - N1 (applied by Martin): the second `veredicto` model now says what the news is: «Quiero recibir una oferta de trabajo por correo.»
  - N2 (applied by the facilitator): the guard's not-past list (chiste, existe, consiste, insiste, resiste, persiste, asiste), a wider «hacer una foto» pattern, and a comment stating which forms the regexes do not catch.
  - N3 (logged, not fixed): `patrocinador` «¿Qué canción de un anuncio se te queda en la cabeza?» uses a B1 idiom, and its model names an advert, not a song. With «aunque sea gratis», it goes to the next A1 repair. Also noted: `prueba` «aguantas haciendo» (gerund), possibly borderline (not checked against PCIC).
  - **Follow-up at `aab85e97`: RESOLVED**, no blocker left. The checker is back to 6 (all older `talk` repeats in `levels/a1.mjs`); only `open[].q`/`model` differ from main (16 strings); 17/17 on the branch; with main's JSON tests 16 and 17 fail.
- **G5:** not applicable (text only, no rendered layout change).
- **G6:** A1 stays in the catalogue `levels`; no H-severity finding.

## Checks (local, Linux)
- `node scripts/check-escucha-3d.mjs reality A1`: «Escucha 3D: all files OK (1 checked)» (Martin).
- `node --test tests/la-casa-del-reality.test.mjs`: 17/17 on the branch; 2 fail with main's `a1.json` (facilitator, at `255847f8` and again at `aab85e97`).
- `node scripts/check-la-casa-del-reality.mjs A1`: 6 problems, the same 6 as on main (Martin and G4, after round 2).
- Full `npm test` (full history, fresh `npm ci`, `SPANISHCUE_TEST_WORKER_TIMEOUT_MS=180000`), started at `255847f8`: exit 0, **2,518 pass, 0 fail, 0 todo** across 50 test runs. The G4 round-2 commit (`aab85e97`: 3 strings in `a1.json`, the guard's word lists) landed while it ran, so `tests/la-casa-del-reality.test.mjs` was re-run at the final head: 17/17; `check-escucha-3d.mjs reality A1` OK.
