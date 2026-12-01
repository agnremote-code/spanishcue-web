# Tuesday SEO routine 2026-12-01: board record

Scheduled cloud run. The facilitator (the routine's main agent) did the data pull, the evidence file and the implementation. **Sofia** was convened as a fresh subagent for the independent code review. **Alejandro and Martin were not convened**: there was no vote and no content authoring this run. No other agent messages exist.

Times are approximate (UTC, from the session clock). Sofia's replies are reproduced as delivered, with light markdown cleanup; the facilitator's prompts are summarized, not byte-exact.

1. **Facilitator** (02:12Z). Run-start marker pushed (`77d20ba7`, first commit on `claude/seo-tuesday-20261201`). Monday 11-30: no marker found.
2. **Facilitator** (about 02:13–02:35Z). Windsor `searchconsole` pull, see [evidence/2026-12-01-search-console.md](../evidence/2026-12-01-search-console.md). Implemented NB1, NB2 and NB4 (commit `ce26ae1b`).
3. **Facilitator → Sofia** (about 02:40Z). Independent review of `ce26ae1b`: truth of every new sentence on every page it renders, no structural change, correctness of `vocabularyWhere` and the FREE_FIRST replace, and whether the tests fail on main.
4. **Sofia → Facilitator.** **APPROVE WITH CHANGES.**
   - Verified: the 3 new tests fail on main's `temas.ts` (16 pass / 3 fail) and pass on the branch (19/19). All 465 pages regenerated: paths, H1, title and lessonIds unchanged; descriptions changed only on the 80 grammar level pages (new lengths 140–161). «Free first» is true by construction (`lessonCards`); the card meta line shows level · category · duration. All 44 `vocabularyWhere` variants checked.
   - **Blocker B1** (`temas.ts:307`): the grammar faqStart «el título de cada clase dice qué parte del tema enseña» is false on 9 pages (presente-de-indicativo/a1, ser-y-estar/a1, pronombres-personales/a1, pronunciacion-y-entonacion/a1–c2), which list «Clase inicial», «La entonación cambia todo» or «Hablar sin cortar». Fix: point to the first FAQ, which lists every title, and pin it in a test.
   - NB1: from 11 classes the sentence starts with digits («14 de ellas…»); use «De ellas, 14 meten…».
   - NB2: the scene==0 branch is never reached and untested; guard it with an assertion.
   - NB3: the free-first assertion checks `p.lessonIds`, but the page renders `eleLessonCards`, which re-sorts; assert on `lessonCards(ids,'es')`.
   - NB4: the NB1 test is still a denylist; extend the allowlist to the «¿Con cuál empiezo?» openings.
   - NB5: the vocabulary check also scans the quoted titles; check only the text after them.
   - NB6 (optional): «vaya a necesitar antes» → «primero».
5. **Facilitator** (no message). Full `npm test` on `ce26ae1b` failed 1 test: `tests/material-ele-temas.test.mjs:89` requires the vocabulary and grammar list intros to differ, and both read the same. Applied B1, NB1–NB6 and a vocabulary-specific list intro (commit `fbe5a809`).
6. **Facilitator → Sofia.** Delta review of `fbe5a809`.
7. **Sofia → Facilitator.** **DELTA APPROVE**, 0 blockers. 26/26 tests; tests 17–19 still fail on main's `temas.ts`. B1 fixed (no grammar level page has seo-rewrite FAQs today). Non-blocking:
   - «la primera pregunta de esta página» stops being true once a seo-rewrite adds FAQs in front (`[nivel]/page.tsx:42`); say «la pregunta anterior».
   - The vocabulary list intro is heavy and slightly off on 3 pages with a «Vocabulario» card; suggested «Cada tarjeta indica el nivel, la duración y el tipo de clase: las de gramática y fonética no son escenas.»
8. **Facilitator** (no message). Applied both notes (commit `e3b3f746`); the facilitator checked that the page renders rewrite FAQs before the generated ones.
