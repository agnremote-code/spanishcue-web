# 2026-12-02 Wednesday 3D routine: board record

- Session: scheduled cloud run (Wed 3D slot), facilitator = main session. The board **was convened**: Alejandro, Sofia and Martin each ran as a separate subagent (Agent tool), and follow-ups went by SendMessage. Executives did not message each other directly; every exchange went through the facilitator.
- Times are UTC, approximate to the minute, from the session.
- **What is verbatim here:** the facilitator's follow-up messages and the three executives' votes on BOARD-DECISION-008. **What is summarised:** the opening task briefs and the long work reports (merge, audit, draft). Their substance and evidence are in the files they produced, linked below, and in STATUS.md "Current work" 2026-12-02. Nothing below is invented dialogue.

## 1. Task briefs (02:13Z, facilitator → each executive; summarised)
- **Sofia** (W49 item 2): merge main into draft #510 «El taller de la greda» in a worktree (no rebase or force-push), apply B1's five `context` strings, update the LQG, run the checks and the full `npm test`, push, report the audio workflow run. Do not mark ready.
- **Martin** (W49 item 6): read-only sampled A1 audit of HR Crisis, La casa and Último crucero (plus Objetos perdidos and Lluvia de estrellas if capacity) for the A1 past-plot pattern, written to `docs/audits/non-board-a1-sample-20261202.md`.
- **Alejandro** (W49 item 3): re-check BOARD-DECISION-006 §2 against the es-MX Dalia/Jorge voices, verify the facilitator's preliminary reading, and draft a decision file.

## 2. Reports (summarised)
- Alejandro → facilitator (about 02:16Z): draft [BOARD-DECISION-008](../decisions/BOARD-DECISION-008-voice-recheck.md). He confirmed the four preliminary points. He also found a new gap: the checker never compares the clips' manifest hashes with the current generator digest. He proposed Part A (erratum) and Part B (new condition 3.1(d)).
- Martin → facilitator (about 02:22Z): [audit](../../audits/non-board-a1-sample-20261202.md). The pattern is in all five worlds; nothing is H-severity. The first repair candidate is HR Crisis A1 HR1 (three A1 tasks require the indefinido, so correct present-tense answers are graded `otra`/`casi`).
- Martin → facilitator (about 02:25Z), on the follow-up below: he authored the HR1 and HR5 strings, but **the session's permission check refused his write to `app/hr-crisis/misiones/m5-m6.mjs`**, and he did not work around it. The strings are recorded in [content/hr-crisis-a1-repair-20261202.md](../content/hr-crisis-a1-repair-20261202.md). The facilitator did not re-apply them.
- Sofia → facilitator (about 02:33Z): merge `eaf6f2a4`, B1 `04897aa2`, site-facts count `871c20d3`, bot audio `f4e37520` (run 46795570038, success). Full `npm test` at `871c20d3`: 2,186 pass, 0 fail, 1 todo.

## 3. Facilitator follow-ups (verbatim)
**Facilitator → Martin, about 02:23Z** (the HR repair and vote request; full text):
> Martin, two tasks from the facilitator: author the HR Crisis A1 repair from your audit (HR1 + HR5), then vote on BOARD-DECISION-008. This repair is today's gated unit. It is reported as a repair, and a fresh agent will do G4, not you. […] TASK 2: read docs/board/decisions/BOARD-DECISION-008-voice-recheck.md (Alejandro's draft; the re-check of BD-006 against the es-MX voices). Vote separately on Part A (erratum) and Part B (tightening rule 3.1(d)): APPROVE, APPROVE WITH CHANGES or REJECT, with one or two sentences of reasons. Do not edit that file; put your vote in your reply.

(The elided middle is the task list for the HR1/HR5 edit, the constraints and the checks. Its content is reflected in the content file above.)

**Facilitator → Alejandro, about 02:26Z:**
> Alejandro, please cast your own vote on BOARD-DECISION-008 (your draft), now that Martin has voted. Martin: Part A APPROVE. Part B APPROVE WITH CHANGES: (1) a clip with no manifest entry, or an entry with no `hash`, counts as a mismatch, so the run fails closed; (2) the checker computes the expected digest by calling the imported generator (GEN), not by re-implementing the hash. Do you accept Martin's two Part B changes into the text? Reply with your vote on Part A and Part B, in one or two sentences each. Do not edit any file.

**Facilitator → Sofia, about 02:34Z:**
> Sofia, please vote on BOARD-DECISION-008 v2. […] Vote separately on Part A and Part B (APPROVE / APPROVE WITH CHANGES / REJECT), one or two sentences each. Do not edit any file, and do not start other work.

## 4. Votes on BOARD-DECISION-008 (verbatim)
**Martin → facilitator, about 02:25Z:**
> - **Part A (erratum): APPROVE.** It corrects only the facts in §2.1, §2.3 and §3.6(i), and Fact 3 shows the checker on main reproduces the assembly through the generator itself. It keeps the Dalia vs Jorge discrimination as a HYPOTHESIS, which is the honest position until a seeded run measures it.
> - **Part B (new rule 3.1(d)): APPROVE WITH CHANGES.** Fact 6 is a real gap, as the Taller's old-voice clips show, and the rule relaxes nothing. Two changes:
>   1. A clip with no manifest entry, or an entry with no `hash`, counts as a mismatch, so the run fails closed.
>   2. The checker computes the expected digest by calling the imported generator (`GEN`), not by re-implementing the hash, so the two cannot drift apart.

**Alejandro → facilitator, about 02:27Z:**
> **Part A (erratum): APPROVE.** It only fixes the facts in §2.1-2.3 and the "Emma/Florian" wording in §3.6(i) to match main (Dalia/Jorge, same pitch table). No rule changes.
>
> **Part B (condition 3.1(d)): APPROVE, and I accept both of Martin's changes into the text.**
> - **Change (1):** a clip with no manifest entry, or an entry with no `hash`, counts as a mismatch, so the run fails closed. This is what Part B was meant to do.
> - **Change (2), with one point added to the text:** the generator has no digest function to call today. It works out the hash inline inside `main()` (`scripts/generate-escucha-3d-audio.py:138`). So the same reviewed commit must first move that line into a generator function, with no change in behaviour, and the checker then calls it through GEN. That way the hash cannot drift between the two files.

**Sofia → facilitator, about 02:36Z (on v2):**
> **Part A: APPROVE.** The decision text says only Emma/Florian is out of date, and the generator on main bears that out: `VERSION = 3` (Dalia/Jorge), with the same `casting()` and pitch-shift functions. The checker gets its voices through `GEN`, and I found no `manifest`, `VERSION` or `hash` reference in it, so the erratum corrects the facts and changes no rule. Dalia vs Jorge rightly stays a HYPOTHESIS.
>
> **Part B: APPROVE.** The gap in Fact 6 is real, and today's Taller refresh showed it in practice. Before the audio job ran, the merged branch had main's generator but the Taller's old `taller/b1-*` hashes. The job then rebuilt only those 8 entries in `f4e37520`, which shows the generator's digest at line 138 of the generator script is the right staleness test. Failing closed on a missing entry, and calling the digest through `GEN` after a move that changes no behaviour, are both correct.
>
> One note, not a condition of my vote: a matching manifest hash proves the entry is current, not that the MP3 on disk is that output. The generator itself trusts "hash matches and file exists". A later decision could add a check of the MP3 bytes if the board ever needs that guarantee.

**Result:** Part A 3 of 3, Part B 3 of 3. ADOPTED and LOCKED (one objection round: Martin's changes were applied in v2, and Sofia voted on v2).
