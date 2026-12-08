# Transcript: Tuesday SEO routine, 2026-12-08 (W50 item 5)

Scheduled cloud run. The facilitator (main session) did Alejandro's slot work itself: the Search Console pull, the evidence file and the BOARD-DECISION-009 draft. Alejandro was not run as a separate agent, so his draft is not counted as a vote. Two executives were convened as fresh subagents:
- **Martin**: pedagogical vote on the allowlist, then a delta vote.
- **Sofia**: engineering vote, then the code review of the implementation and a delta vote.

The executives never messaged each other; each talked only with the facilitator. The briefs below are compact re-typings of the facilitator's prompts and the replies are summaries of the agents' final reports. **None of this is byte-exact.** Times are UTC, approximate.

---

1. **Facilitator → Martin** and **Facilitator → Sofia** (about 02:13Z, in parallel). Vote on BOARD-DECISION-009 v1 (`24b93a04`). Martin: check the §3.2 allowlist class by class against the lesson content. Sofia: check implementability (filter, `ids` semantics, guards, sitemap, fixture), list the paths that would retire, the smoke script, H6 and whether the guard can fail on main. Read only.
2. **Martin → Facilitator** (about 02:15Z). **VOTE: APPROVE WITH CHANGES.** Move 338 from compras-y-dinero to viajes-y-transporte (it teaches time words at a train ticket desk, g338.ts:25-26,164) and keep it in números; add 311 to trabajo-y-profesiones, 332 to comida-y-restaurante and 361 to emociones-y-sentimientos. Checked and left out: 360, 312, 331, 327, 547; 499 as a HYPOTHESIS. §3.5 (functions and culture out of scope) is right.
3. **Sofia → Facilitator** (about 02:16Z). **VOTE: APPROVE WITH CHANGES**, 0 blockers. Under the allowlist exactly one path retires, `vocabulario/numeros-horas-y-fechas/b2`; the doc must not suggest three. Of the 117 grammar/phonetics listings, 102 fall outside the v1 allowlist. Add a free-class note (familia and ropa each lose their only free class). The filter is implementable next to the grammar branch; `ids` adds nothing because every listed class already matches its topic's regex; export the allowlist for the guard; no smoke-script change needed. About 10 pages show less copied goal/prompt text.
4. **Facilitator** (no message). Applied both votes in decision v2 (`9494469b`) and implemented them in `app/material-ele/temas.ts` with a guard test (`413aa652`). The guard fails when only the vocabulary filter is disabled (mutation) and on main's file. Generator diff main → branch: 474 → 473 pages; only the one retired path disappears; every change is on vocabulary pages.
5. **Facilitator → Sofia** (about 02:21Z). Code review of `24b93a04..413aa652 -- app tests` and delta vote on v2.
6. **Facilitator → Martin** (about 02:21Z). Delta vote on v2, and whether 239 «Clase inicial» belongs in `familia`.
7. **Martin → Facilitator** (about 02:22Z). **DELTA VOTE: APPROVE.** 239 does not join `familia`: it teaches the alphabet, pronouns and ser/estar; the grandparents are the setting, and no core family word is taught (g239.ts:17,44,47,58).
8. **Sofia → Facilitator** (about 02:23Z). **CODE: APPROVE. VOTE on v2: APPROVE.** Every non-vocabulary page is byte-identical to main; no class is added anywhere; the retirement is complete; free counts change on exactly the four §3.2a pages. Notes: (1) the 429 check could pass vacuously through optional chaining; (2) «102» was counted against the v1 list; (3) the regex-match claim holds for v2.
9. **Facilitator** (no message). Applied notes 1 and 2 (test asserts the pages exist; doc wording). Re-ran the three material-ele test files (36/36) and the mutation check.
