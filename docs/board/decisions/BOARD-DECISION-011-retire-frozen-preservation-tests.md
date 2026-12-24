# BOARD-DECISION-011: retire the frozen preservation assertions in three unwired tests

- Date: 2026-12-24 (Thursday run, W52 plan item 3, [assessments/2026-W51.md](../assessments/2026-W51.md):159)
- Proposed by: the facilitator, in Sofia's implementer role (recorded in STATUS 2026-12-24). Voters: Sofia, Alejandro, Martin.
- Status: **DRAFT, not voted.** No test was deleted and no assertion was removed. Nothing here takes effect until the vote and the one objection round (CONSTITUTION §2).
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

## 5. Votes
_Not taken. To be recorded verbatim from the voters' reports, with their timestamps._
