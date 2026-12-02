# BOARD-DECISION-008: BOARD-DECISION-006 re-checked against the es-MX Dalia/Jorge voices

- Date: 2026-12-02 (Wednesday 3D routine, W49 plan item 3, [assessments/2026-W48.md](../assessments/2026-W48.md) §6)
- Drafted by: Alejandro (CEO)
- Status: **ADOPTED 2026-12-02, Part A 3 of 3 and Part B 3 of 3, LOCKED.** v2 (facilitator) adds Martin's two Part B changes and Alejandro's added point, which Alejandro accepted. Sofia voted on v2. Part B is a rule only; its checker commit (with a test) is still to be written and reviewed (§3.6), and no run uses it yet.
- Labels: every claim is VERIFIED (with its source) or HYPOTHESIS.

## 1. Why
- BOARD-DECISION-006 is LOCKED, so a rule changes only through a new decision with new evidence. #529 (merged 2026-11-25 04:52Z, `0093a15a`; voice commit `c2cbd6f6`) changed the voices that §2 describes. W48 §6 item 3 says no STT run counts until this is settled.
- What this draft asks: is only the factual §2 text out of date (an erratum), or does a rule need to change?

## 2. Facts
1. The generator now voices every woman with `es-MX-DaliaNeural` and every man with `es-MX-JorgeNeural`, with `VERSION = 3`. The pitch table `SHIFT` and `casting()` are byte-identical to the 11-13 version (VERIFIED, `scripts/generate-escucha-3d-audio.py:22,29-30,43-53`; `git show c2cbd6f6`). So BOARD-DECISION-006 §2.1 (line 16) and the words "Emma/Florian" in §3.6(i) (line 63) are stale.
2. Same-gender characters still share one base voice and differ only by pitch (VERIFIED, same lines). **Same-gender speaker discrimination is still UNPROVEN.** That cross-gender discrimination holds for Dalia vs Jorge is a **HYPOTHESIS**: nothing has measured it. The margins in BOARD-DECISION-003 §5 came from the Chilean voices.
3. §2.3 described the old checker on #282's branch. The checker on main is a different file. It imports the generator itself (`load_generator()`, `GEN = ...`) and builds seeds with `GEN.casting` and `GEN.clip`, and speaker references with `GEN.speak` at `GEN.RATE[level]`. It caches references per `(engine, pitch, level)` (VERIFIED, `scripts/check-escucha-3d-provable-stt.py:62-70,138-156,187-195`). It followed #529 with no logic change: only its docstring and report label changed (VERIFIED, `git show c2cbd6f6 -- scripts/check-escucha-3d-provable-stt.py`, 2 lines). So §3.6(i) is met on main, whichever engines the generator uses.
4. `node --test tests/escucha-3d-provable-gate.test.mjs` gave 18 pass, 0 fail this run. Test line 99 asserts Dalia/Jorge casts (VERIFIED, this run).
5. `--plan` smoke, this run. `hospital b1 --plan` exits 1, because no single-voice clip with gaps has every target. The six word seeds are listed as missing, and the speaker seed is cast `es-MX-DaliaNeural +20Hz` / `es-MX-JorgeNeural +13Hz`. So it fails closed, as §3.4 requires. `--content <Taller b1.json from 8a17cfa1> --plan` exits 0 with nothing missing. Word seeds go on `greda` (Dalia -14Hz) and the speaker seed on `mostrador` (Dalia +0Hz / Jorge -9Hz). The §3.2 lint (`provableKey`) returns no findings on that content (VERIFIED, this run).
6. **New gap exposed by #529.** The checker reads the real clips from disk (`:569-571`). It never compares their `audio-manifest.json` hash with the digest that the current generator would compute (VERIFIED, no `manifest`/`hash`/`VERSION` reference in the checker). The Taller branch shows this is a real case. It does not contain `c2cbd6f6`. Its generator is `VERSION = 2` (Emma/Florian), and its 8 clips were built on 11-23 (VERIFIED, `git merge-base`, `git show 8a17cfa1:scripts/generate-escucha-3d-audio.py:22,28`, `git log` on `taller-b1-greda.mp3`). If main is merged in and the run comes before the audio job rebuilds the clips, the seeds would be Dalia/Jorge while the real clips are still Emma/Florian. §3.1(b)'s "same code SHA" does not catch this.
7. AGENTS.md:93 still says Emma/Florian (VERIFIED). AGENTS.md is the owner's file, so the board does not edit it (CONSTITUTION §2).
8. No provable-STT workflow exists on main (VERIFIED, `grep -rl provable .github/` returns nothing), so §3.6(v) is still open. #510 and #282 are open drafts, with heads `8a17cfa1` and `3631534f` (VERIFIED, REST API, this run).

## 3. Decision
**Part A, erratum (changes no rule).** In BOARD-DECISION-006, read §2.1 as: "Since 2026-11-25 (#529), every woman is voiced by `es-MX-DaliaNeural` and every man by `es-MX-JorgeNeural`. The pitch shifts are unchanged." Read §2.2 with "Dalia vs Jorge" in place of "Emma vs Florian". It is still a HYPOTHESIS. Read §2.3 as resolved on main (Fact 3). Read §3.6(i) as "the generator's current engines and per-clip pitch casting", which was its purpose: the checker must reproduce the canonical assembly.

**Part B, one tightening rule (new evidence: Fact 6).** This adds condition 3.1(d): every real clip's manifest `hash` must equal the digest that the checked-out generator computes for it (`VERSION`, `RATE`, speakers, lines). Any mismatch makes the run NOT VALID, and the report lists the stale clips. It lands first as a separate reviewed commit (§3.6), together with a test. It relaxes nothing.
- (v2, Martin change 1) A clip with no manifest entry, or an entry with no `hash`, counts as a mismatch, so the run fails closed.
- (v2, Martin change 2, with Alejandro's added point) The checker gets the expected digest by calling the imported generator (`GEN`), never by re-implementing it. The generator works out the digest inline in `main()` today (`scripts/generate-escucha-3d-audio.py:138`). So the same reviewed commit first moves that expression into a generator function, with no change in behaviour, and the checker calls it.

**Unchanged:** the §3.1(a)-(c) conditions, the §3.2 allowed types and lint, every §3.3 prohibition (including the clip-authoring rule against same-gender or 3+ speaker clips), the §3.4 seed set, per-level closure and minimum seed shape, §3.5, §3.6(ii)-(v), and all of BOARD-DECISION-003. Nothing in this re-check is evidence for relaxing the -s gap lint: the voice change does not show that the -s seed is now caught.

## 4. Consequences
- **Taller (#510):** its 8 clips are old-voice audio. Nothing heard or checked on them counts. Next comes W49 item 2: merge main, which regenerates the clips with Dalia/Jorge. Under Part B, a run before that rebuild is NOT VALID by design. The Taller B1 content already plans all seven seeds (Fact 5). The real gate is still a `--seeded` run (W49 item 4, blocked by R5) in which the speaker seed proves cross-gender discrimination for Dalia/Jorge at that level.
- **Ascensor (#282):** still held under BOARD-DECISION-003 (006 §3.5). Its branch still has the generator with es-CL identity voices (`VERSION = 1`, `3631534f`). If it merges main, every clip becomes Dalia/Jorge, its BOARD-DECISION-003 checker on that branch stops reproducing the assembly, and its same-gender escalera clip (BOARD-DECISION-003 §6 note (c)) would be unproven. That is no change from today.
- **Owner:** AGENTS.md:93 is stale. The board flags this in STATUS and does not edit the file.

## Votes
- Martin: Part A **APPROVE**. Part B **APPROVE WITH CHANGES** (the two v2 changes above, both applied). Reasons, as he gave them: Part A corrects only the facts, and Fact 3 shows the checker reproduces the assembly through the generator itself. Fact 6 is a real gap, shown by the Taller's old-voice clips, and Part B relaxes nothing.
- Alejandro (drafter): Part A **APPROVE**. Part B **APPROVE**, accepting both of Martin's changes and adding that the digest must first become a generator function (v2).
- Sofia (on v2): Part A **APPROVE**. Part B **APPROVE**. Her non-binding note: a matching manifest hash proves the entry is current, not that the MP3 on disk is that output (the generator also trusts "hash matches and file exists"). A later decision could add a check of the MP3 bytes.
- **Result: Part A ADOPTED 3 of 3; Part B ADOPTED 3 of 3. LOCKED.**
- Record of the messages: [transcripts/2026-12-02-wednesday-3d.md](../transcripts/2026-12-02-wednesday-3d.md).
