# BOARD-DECISION-011: retire the frozen preservation assertions in three unwired tests

- Date: 2026-12-24 (Thursday run, W52 plan item 3, [assessments/2026-W51.md](../assessments/2026-W51.md):159)
- Proposed by: the facilitator, in Sofia's implementer role (recorded in STATUS 2026-12-24). Voters: Sofia, Alejandro, Martin.
- Status: **VOTED 2026-12-29: Option A as amended in §6 (A′), 3–0 APPROVE WITH CHANGES.** Objection round held 2026-12-29: no objections. **LOCKED** (CONSTITUTION §2). No test was deleted and no assertion was removed by this document; the removal is a separate small PR (W01 plan item 2).
- Labels: every claim is VERIFIED (V, with path:line or the command that produced it) or HYPOTHESIS (H). Run at main `6ab024ff` on branch `claude/board-thu-review-20261224`.

## 1. The question
On 12-17, 15 orphaned test files could not be wired into `npm test` (STATUS 2026-12-17, the #840 entry). On 12-24, 12 of them were updated to the current product with the same strength and wired into `test:misc` (this run's PR). The other three were left for a board decision, because their failing assertions freeze historical bytes:

- `tests/wave2-preservation.test.mjs`
- `tests/wave3-preservation.test.mjs`
- `tests/wave3-grammar-interaction.test.mjs`

**Question: may the board remove the assertions that can never pass again, and wire in what is left?**

## 2. Evidence (V, `node --test` on each file at the branch head)
| File | Pass / fail | What fails | Why it can never pass again |
|---|---|---|---|
| `wave3-grammar-interaction` | 12 / 1 | Test 10, last line (`:71`): the SHA-256 of all of `app/lesson-catalog.ts` must equal `syntax-neutral-baseline.json` `catalogSource`, after the ledger edits are undone | `app/lesson-catalog.ts` has changed in **138 commits** since base `2b48f28b` (`git log 2b48f28bc..HEAD -- app/lesson-catalog.ts`). The helper fails at "one exact grammar edit in app/lesson-catalog.ts" (`tests/helpers/grammar-preservation.mjs:9`). With only that line removed, the file passes **13/13** (probe in this run, not committed) |
| `wave2-preservation` | 5 / 1 | Test 1 (`:17`): 70 files from base `e8f38659` (source, 32 MP3s, tests, docs, catalog, four thumbnails) must keep their exact bytes | These files are part of the live product and have been edited legitimately since (for example the voseo-to-tú copy in `42d74216f`). Test 2, which checks access, had one stale value: ARGENTO (16) is PRO since 12-03. That value was updated in this run, so test 2 now passes |
| `wave3-preservation` | 0 / 3 | (1) 239 records keep their historical bytes; (2) `app/Library.tsx` changes are limited to the ID38 link; (3) `git diff --name-only <base>` touches only the four authorised lessons (it fails first on `.env.example`) | All three freeze the repository as it was on the day of a past delivery. Every later commit breaks them |

None of these failures shows a product defect (V, per assertion above; the same conclusion as the 12-17 reviewer).

## 3. Options
- **A (proposed).** Remove only the frozen assertions and wire in the rest:
  - `wave3-grammar-interaction`: drop line `:71` (the whole-catalog hash) and keep the per-lesson checks in `:65–70` (route, metadata, render, id, title, level, PRO); wire the file in (13 tests);
  - `wave2-preservation`: drop test 1 and keep test 2 (IDs, routes, levels, access, audio privacy) and the four per-lesson manifest tests; wire the file in;
  - `wave3-preservation`: delete the file, since all three of its tests are freezes.
  - The fixtures (`tests/fixtures/wave2-preserved.json`, `tests/fixtures/wave3-preserved.json`) and `tests/helpers/wave3-preservation*` stay in place. Whether anything else reads them was not checked; removing them would be a separate cleanup.
- **B.** Delete all three files, as the 12-17 note proposed. This loses 18 working assertions (13 + 5), including access checks.
- **C.** Keep all three files unwired, as today. Nothing runs them, so they protect nothing.

## 4. Recommendation
Option A. It keeps every assertion that still describes the current product, and it removes only the checks that fail by construction. The risk is losing history: the frozen hashes stay readable in the fixtures and in git (H: nobody reads them today).

## 5. Votes (2026-12-29, Tuesday SEO routine)
Each voter was a fresh subagent with the same brief and no contact with the others. All three reports arrived by 02:13Z (per-message times not captured). The full reports are verbatim in [transcripts/2026-12-29-tuesday-seo.md](../transcripts/2026-12-29-tuesday-seo.md).

| Voter | Vote | Required changes (summary) |
|---|---|---|
| Sofia | APPROVE WITH CHANGES on A | (1) `:71` holds two assertions (catalog hash and an `app/access-policy.ts` byte comparison against `2b48f28b`): name both; (2) record that tests 2 and 10 need full git history; (3) add a follow-up for the fixtures cleanup |
| Alejandro | APPROVE WITH CHANGES on A | (1) say that dropping `:71` also drops the access-policy freeze and cite live coverage (`tests/wave3-routes.test.mjs:64-74`, `tests/phonetics-wave1-assets.test.mjs:67`, both in `test:misc`); (2) prove the kept results in CI (full history, dependencies installed) before merging |
| Martin | APPROVE WITH CHANGES on A | (a) as Sofia (1); (b) drop or relabel the `:66` `LegacyLesson.tsx` byte equality and test 2's base comparison as history-pinned freezes, keeping metadata, render and catalog checks; (c) correct the §2 pass/fail counts. **Objection:** without (b), A goes on calling frozen bytes "content protection" |

**Corrections to §2 found by the voters (V, their `node --test` runs at main `6dc2add5`, shallow clone):** `wave2-preservation` 5/1 (matches); `wave3-grammar-interaction` **11/2** in a shallow clone (tests 2 at `:22` and 10 at `:63` fail on `git show 2b48f28b…`), so the draft's 12/1 holds only with full history (H: CI uses `fetch-depth: 0`, `.github/workflows/ci-automerge.yml:30,77,189`, V); `wave3-preservation` fails at load (missing objects). The 138-commit count and the 13/13 probe could not be reproduced in a shallow clone (H).

## 6. Adopted text: Option A′ (A plus the voters' changes)
1. **`tests/wave3-grammar-interaction.test.mjs`:**
   - remove both assertions on `:71`: the whole-catalog SHA-256 and the `app/access-policy.ts` byte comparison with `2b48f28b`. PRO status stays checked by `isFreeLesson(id) === false` on `:70`, by `tests/wave3-routes.test.mjs:64-74` and by the `freeAudioPrefixes` allowlist test in `tests/phonetics-wave1-assets.test.mjs:67` (V, Alejandro);
   - remove the `:66` assertion that `LegacyLesson.tsx` equals `git show 2b48f28b:page.tsx` (history-pinned freeze; Martin (b)); keep the metadata, render and catalog-lookup checks of `:67–70`;
   - remove test 2 (`:22`, "all5 non-target lab SSR and visual source stay identical to base"): the whole test compares current files and renders with base bytes, so it is a freeze (Martin (b));
   - result: the file no longer reads git history, so it also runs in shallow clones (resolves Sofia (2)). Wire it into `test:misc`.
2. **`tests/wave2-preservation.test.mjs`:** remove test 1 (the 70-file byte freeze); keep the rest; wire it in.
3. **`tests/wave3-preservation.test.mjs`:** delete the file (all three tests are freezes; its only content-like check, the `/clase/38` link, already fails and route 38 is covered by `tests/wave3-routes.test.mjs:22-38`, V Martin).
4. **Keep** `tests/helpers/wave3-preservation*.mjs` (imported by both kept files, V Sofia) and the fixtures. **Follow-up (separate, later):** delete `tests/fixtures/wave3-preserved.json` and any helper exports nothing reads once the files above are wired (Sofia (3)).
5. **Merge bar:** the implementation PR shows the kept files passing in CI (full suite with the files wired) and in a local run; it states the pass counts it observed (Alejandro (2)). Fail-on-main is not required (the change removes assertions); instead the PR lists every removed assertion by line.
6. Option B and C are rejected (B loses working access and audio checks; C runs nothing).


## 7. Objection round (2026-12-29, about 02:15Z) and lock
- Sofia, Martin and Alejandro each replied **NO OBJECTION** to §6 (verbatim in the transcript). Each independently VERIFIED that `tests/wave3-grammar-interaction.test.mjs` calls git only on `:22`, `:66` and `:71`, so A′ removes every history read, and that the helper runs git only inside functions the kept tests do not call.
- Non-blocking implementer notes (all three): after the removals, `execFileSync`, `createHash`, `reconciledMain`/`reconciledMainPaths` and possibly the before-grammar helpers become unused imports; remove them and run `npm run lint`. If the helper is then no longer imported by a kept file, correct §6.4 in the implementation PR or move the helper to the follow-up (Sofia).
- **LOCKED.** It changes only with new evidence. Implementation: a small PR, Sofia → Alejandro (code), per the W01 plan (Thu 12-31 if time remains after G0b; otherwise the next free slot), after the open-PR and rule-3 check on `tests/` and `package.json` (open PRs #556 and #257 hold `package.json`, STATUS 12-28; if wiring needs it, record the block).
