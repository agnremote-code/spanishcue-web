# Publication log

Every change the board publishes to production that a learner or teacher can see: lessons, levels, repairs and SEO pages. Newest first. An entry is added **only after production verification**. A PR that merged but whose deploy wasn't verified is listed under "Pending verification", never as published.

Entry format:

```
## YYYY-MM-DD — <title> (<unit type: new world | new level | repair | SEO/page>)
- URL(s): https://spanishcue.com/...
- Level(s) / objectives: ...
- PR / merged SHA / production deploy run: ...
- Production smoke evidence: ...
- Concept file / LQG review file: ...
- Built by / reviewed by: ...
- Known limitations: ...
```

## Pending verification

- **2027-01-01 — «La casa del reality» A1: the last conditional talk prompt and 9 site-repeat questions rewritten (repair).** https://spanishcue.com/la-casa-del-reality (PRO). PR #908, not merged at the time of writing. LQG: `docs/audits/la-casa-repair-a1-talk-20270101.md`; strings: `docs/board/content/la-casa-a1-repair-20270101.md`. Strings by Martin (fresh subagent); G4 by a separate fresh agent as Alejandro (APPROVE, 0 blockers). The Mon 01-04 run moves this into a full entry once the merge SHA and the production run are verified.

## 2026-12-25 — «La casa del reality» A1: student production and open questions back to A1 (repair)
- URL(s): https://spanishcue.com/la-casa-del-reality (PRO; anonymous users → /acceso). Changes A1 Conversación (one student option, its reply, one talk prompt) and three A1 Comprensión auditiva open questions.
- Level(s) / objectives: A1 only. The student option «¿tú eras feliz cuando ganaste?» and the talk prompt with «dejarías» now use the present, «querer + infinitivo» and «gustar»; the `patrocinador` and `prueba` open questions drop a B1 idiom, «aunque sea» and «aguantar + gerundio». No audio, dialogue line, multiple-choice or gap item changed.
- PR / merged SHA / production deploy run: PR #885 → `db833979e7b1cee2e79c0d175af35297ac449a15` (03:00:00Z). CI + Auto Merge 51709936244, Deploy Staging 51713491234, Deploy Production 51714171573 (success).
- Production smoke evidence: the workflow's "Production smoke" step passed (job 159865125826, 03:09:30Z), and the rollback was skipped. The PRO route was not smoked on its own, because the sandbox proxy refuses spanishcue.com (HTTP 403).
- Concept file / LQG review file: `docs/audits/la-casa-repair-a1-c2-20261225.md`. Strings: `docs/board/content/la-casa-a1-repair-20261225.md`.
- Built by / reviewed by: strings by Martin (fresh subagent); G4 by a separate fresh agent as Alejandro (APPROVE, 0 blockers); facilitator applied the G4 test-hardening note.
- Known limitations: the `prueba` talk «…o te gustaría hacer?» and the 12-02 audit's C3 remain for a later A1 pass.

## 2026-12-18 — «La casa del reality» A1 listening: past-tense open questions back to A1 (repair)
- URL(s): https://spanishcue.com/la-casa-del-reality (PRO; anonymous users → /acceso). Changes the A1 Comprensión auditiva open questions only.
- Level(s) / objectives: A1 only. 9 open-question pairs (question + model answer): 8 no longer use the indefinido or imperfecto (A2), including the `pasillo` tense mismatch; one model now says «Tomo una foto» instead of Peninsular «Hago una foto». They use the present, «hay» and «querer/poder + infinitivo». No audio, dialogue, multiple-choice or gap item changed.
- PR / merged SHA / production deploy run: PR #842 → `61601cd419652a0fdc4245878ea4d86738697700` (02:48:40Z). CI + Auto Merge 50209470180, Deploy Staging 50212296844, Deploy Production 50212885508 (success).
- Production smoke evidence: the workflow's "Production smoke" step passed (job 154861472746, 02:58:33–02:58:46Z, `"passed": true`), and the rollback was skipped. The PRO route was not smoked on its own, because the sandbox proxy refuses spanishcue.com (HTTP 403).
- Concept file / LQG review file: `docs/audits/la-casa-repair-a1-listening-20261218.md`. Strings: `docs/board/content/la-casa-a1-listening-repair-20261218.md`.
- Built by / reviewed by: strings by Martin (fresh subagent, 2 rounds); G4 by a separate fresh agent as Alejandro (APPROVE WITH CHANGES, 1 blocker fixed, follow-up RESOLVED); facilitator wrote the regression guard.
- Known limitations: `patrocinador` («se te queda», «aunque sea gratis») and the 12-02 audit's C2/C3 remain for a later A1 pass.

## 2026-12-11 — «La casa del reality» A1 listening: open questions back to A1 (repair)
- URL(s): https://spanishcue.com/la-casa-del-reality (PRO; anonymous users → /acceso). Changes the A1 Comprensión auditiva open questions only.
- Level(s) / objectives: A1 only. 12 open-question pairs (question + model answer) no longer use the conditional (B1) or the imperfect subjunctive («cocinara», B2); they use the present, «querer/poder + infinitivo», «ir a» and «hay». No audio, dialogue, multiple-choice or gap item changed.
- PR / merged SHA / production deploy run: PR #796 → `4e84127c873b1b089fb0537aea7adfec4b6e5941` (02:56:06Z). CI + Auto Merge 48698453244, Deploy Staging 48701992777 (staging smoke passed, promoted), Deploy Production 48702695996 (success).
- Production smoke evidence: the workflow's "Production smoke" step passed (job 149705981384, 03:05:46–03:05:58Z, `"passed": true`, origin https://spanishcue.com), and the rollback was skipped. The PRO route was not smoked on its own, because the sandbox proxy refuses spanishcue.com (HTTP 403).
- Concept file / LQG review file: `docs/audits/la-casa-repair-a1-listening-20261211.md`. Strings: `docs/board/content/la-casa-a1-listening-repair-20261211.md`.
- Built by / reviewed by: Martin (strings; 11 applied by him, 1 applied verbatim by the facilitator). G4: a fresh agent as Alejandro, APPROVE, 0 blockers.
- Known limitations: the 8 remaining indefinido/imperfecto open items of the A1 listening (later repair); `veredicto` «Hago una foto» (Peninsular); `patrocinador` «aunque sea gratis» (present subjunctive as a chunk).

## 2026-12-08 — Material ELE vocabulary topics: grammar classes only when they teach the topic's words (SEO/page, repair)
- URL(s):
  - the 19 `https://spanishcue.com/material-ele/vocabulario/<tema>` topic pages and their level pages. lessonIds changed on 72 vocabulary pages (the class-count H1 on 54); no title or path changed; no page outside the vocabulary group changed (generator diff, facilitator and Sofia separately).
  - **Retired:** `/material-ele/vocabulario/numeros-horas-y-fechas/b2` now 308-redirects to `/material-ele/vocabulario/numeros-horas-y-fechas` (`retiredTemaLevelPaths`).
  - Example: `/material-ele/vocabulario/emociones-y-sentimientos/b2` no longer lists grammar class 429.
- Level(s) / objectives: no lesson content changed. [BOARD-DECISION-009](decisions/BOARD-DECISION-009-vocabulary-topic-fit.md) (Martin N4/N5): a grammar or phonetics class joins a vocabulary topic only through its allowlist (9 topics).
- PR / merged SHA / production deploy run: PR #717 → `a529946a4cf8a58f5f4b940ad6fa9a63b7e51f05` (merged 02:52:03Z; tree identical to PR head `281fc6dc`). CI + Auto Merge [47971283647](https://github.com/agnremote-code/spanishcue-web/actions/runs/47971283647), Deploy Staging [47974272939](https://github.com/agnremote-code/spanishcue-web/actions/runs/47974272939) (staging smoke passed) and Deploy Production [47974877776](https://github.com/agnremote-code/spanishcue-web/actions/runs/47974877776): all succeeded.
- Production smoke evidence: "Production smoke" passed (job 147169712460, step 03:01:17–03:01:33Z, `"passed": true` twice: production and lesson-reports smoke, origin https://spanishcue.com), and the rollback was skipped. **The changed URLs, including the new 308, were not smoked individually.** The sandbox proxy refuses spanishcue.com (`CONNECT tunnel failed, response 403`).
- Concept file / LQG review file: not a lesson. Evidence: [evidence/2026-12-08-search-console.md](evidence/2026-12-08-search-console.md). Record: [transcripts/2026-12-08-tuesday-seo.md](transcripts/2026-12-08-tuesday-seo.md).
- Built by / reviewed by: facilitator (code). Sofia: CODE APPROVE (0 blockers, notes applied). Martin: allowlist and DELTA APPROVE.
- Known limitations: `familia` and `ropa-y-descripcion-fisica` no longer list a free class (accepted, §3.2a). About 10 vocabulary pages show fewer copied goals or prompts. Functions and culture topics are unchanged by design.

## 2026-12-01 — Material ELE level pages: no list-order claims, vocabulary intros that name grammar classes (SEO/page, repair)
- URL(s):
  - every `https://spanishcue.com/material-ele/<grupo>/<tema>/<nivel>` page (352). Order line changed on 183 pages, FAQ on 304, intro on 58 vocabulary pages. Meta description changed only on the 80 grammar level pages. No URL, title, H1 or lessonIds changed (verified on Sofia's regeneration).
  - Example: `/material-ele/vocabulario/compras-y-dinero/a1` («…; las otras cinco son clases de gramática»).
- Level(s) / objectives: no lesson content changed. Fixes Sofia's 11-24 notes: NB1 («Con la primera de la lista», «el orden del curso», «ordenadas de lo regular a lo irregular»), NB2 (vocabulary intros said every class is a scene on 45 pages that list grammar or phonetics classes) and NB4 (allowlist tests).
- PR / merged SHA / production deploy run: PR #616 → `d6ba46b38417c1760e4f156d8766ca2d1e6d70e7` (merged 03:01:45Z). CI + Auto Merge [46562834009](https://github.com/agnremote-code/spanishcue-web/actions/runs/46562834009), Deploy Staging [46566816286](https://github.com/agnremote-code/spanishcue-web/actions/runs/46566816286), Deploy Production [46567264160](https://github.com/agnremote-code/spanishcue-web/actions/runs/46567264160). All successful.
- Production smoke evidence: "Production smoke" passed (job 142369263950, step at 03:20:27–03:20:37Z, `"passed": true` twice: production and lesson-reports smoke), and the rollback was skipped. **The changed URLs were not smoked individually.** The sandbox proxy refuses spanishcue.com (`curl: (56) CONNECT tunnel failed, response 403`).
- Concept file / LQG review file: not a lesson. Evidence: [evidence/2026-12-01-search-console.md](evidence/2026-12-01-search-console.md). Record: [transcripts/2026-12-01-tuesday-seo.md](transcripts/2026-12-01-tuesday-seo.md).
- Built by / reviewed by: facilitator (code). Sofia did the code review: APPROVE WITH CHANGES (B1), then DELTA APPROVE.
- Known limitations: Martin's N4/N5 (should vocabulary topics list grammar classes at all?) is open and needs its own decision.

## 2026-11-24 — Material ELE level pages: true order claims, whole class names, intros that close (SEO/page, repair)
- URL(s):
  - every `https://spanishcue.com/material-ele/<grupo>/<tema>/<nivel>` page (350). Copy changed on 264 intros, 145 order lines and 309 FAQs, per Sofia's generator diff. No URL, title, description or H1 changed.
  - the materials guide that names the levels with three free grammar classes (`app/material-ele/guias.ts:636`, now with C1 and C2).
  - Example: `/material-ele/formatos/comprension-auditiva/a1`.
- Level(s) / objectives: no lesson content changed. What was fixed:
  - the false «de la clase más corta a la más larga» order claim on format pages, and the unverified order claim on vocabulary pages;
  - «El tren de las 23» now reads «El tren de las 23:40»;
  - the broken intro closing clause on format and culture pages;
  - «Para probar el formato» now reads «Para ver cómo funciona una clase completa».
- PR / merged SHA / production deploy run: PR #516 → `d94911ae985432e1e1f77d2c8cd7d3ba57c83957`; its tree is identical to PR head `121d72e7`. CI + Auto Merge [45312954318](https://github.com/agnremote-code/spanishcue-web/actions/runs/45312954318), Deploy Staging [45317809918](https://github.com/agnremote-code/spanishcue-web/actions/runs/45317809918), Deploy Production [45318278518](https://github.com/agnremote-code/spanishcue-web/actions/runs/45318278518). All successful.
- Production smoke evidence: "Production smoke" passed (job 138190325234, 03:20:00–03:20:17Z, `"passed": true`), and the rollback was skipped. **The changed URLs were not smoked individually.** The sandbox proxy refuses spanishcue.com (CONNECT 403), and WebFetch cannot resolve the host either.
- Concept file / LQG review file: not a lesson. Audit: [material-ele-top10-h1-h8-sample-20261124.md](../audits/material-ele-top10-h1-h8-sample-20261124.md). Decision: [BOARD-DECISION-007](decisions/BOARD-DECISION-007-generated-hub-pages.md) §3.4. Record: [transcripts/2026-11-24-tuesday-seo.md](transcripts/2026-11-24-tuesday-seo.md).
- Built by / reviewed by: facilitator (code), from Martin's audit. Sofia did the code review: CODE APPROVE, then DELTA APPROVE.
- Known limitations: Sofia's NB1, NB2 and NB4 (softer order wording on grammar, function and culture pages; «En cada clase» on vocabulary pages that list grammar classes) are follow-ups.

## 2026-11-17 — Material ELE level pages: only same-level teaching copy; activity level fallback (SEO/page, repair)
- URL(s):
  - every `https://spanishcue.com/material-ele/<grupo>/<tema>/<nivel>` page (377);
  - `https://spanishcue.com/material-ele/actividad/*` pages whose goal names no level.
  - Example: `/material-ele/formatos/comprension-auditiva/a1`.
- Level(s) / objectives: no lesson content changed. Level pages no longer show goals, warm-ups or prompts copied from multi-level classes (260 of 377 pages did). 189 pages now show only the class grid, intro and FAQ. Activities without their own level now say the range is the guide's.
- PR / merged SHA / production deploy run: PR #456 → `ca7fb3a0be036e1c4dd07836151e58245773ba0a`. CI + Auto Merge 44004217230, Deploy Staging 44006771795, Deploy Production 44007189157, all successful.
- Production smoke evidence: the workflow's "Production smoke" step passed (job 133785261271), and the rollback was skipped. **The changed URLs were not smoked individually** (the sandbox proxy refuses spanishcue.com).
- Concept file / LQG review file: not a lesson. Decision: [BOARD-DECISION-007](decisions/BOARD-DECISION-007-generated-hub-pages.md). Reviews: [transcripts/2026-11-17-tuesday-seo.md](transcripts/2026-11-17-tuesday-seo.md).
- Built by / reviewed by: facilitator (code), from Martin's finding / Sofia (code review, delta approve), Martin (delta approve).
- Known limitations: pages that lost copy may move in ranking (HYPOTHESIS); watched at W48. NB2/NB3 guards are follow-ups.

## 2026-11-03 — Material ELE: template Spanish, activity levels, video sitemap, grammar topic relevance (SEO/page)
- URL(s):
  - every `https://spanishcue.com/material-ele/<grupo>/<tema>` and `…/<nivel>` page;
  - `https://spanishcue.com/material-ele/actividad/*`;
  - `https://spanishcue.com/sitemap.xml` (video entries);
  - 308s from `/material-ele/gramatica/comparativos-y-superlativos/{c1,c2}` and `/material-ele/gramatica/oraciones-finales/a1` to their topic pages;
  - `https://spanishcue.com/madrid-infectada` (teacher instruction, PRO).
- Level(s) / objectives: no lesson content changed. Activity pages now state the level their goal names (32 pages).
- PR / merged SHA / production deploy run: PR #357 → `cb94f5e6591125a83f0a9f8e894b982dd5db45f5`. All successful: CI + Auto Merge 41567142244 (on PR head `7c20f768`), Deploy Staging 41568829220, Deploy Production 41569196779.
- Production smoke evidence: the workflow smoke on https://spanishcue.com returned `"passed": true` (job 125697889451) and the rollback was skipped. **The changed URLs were not smoked individually** (the sandbox cannot reach spanishcue.com, and the workflow smoke does not cover them), so this entry stays here until they are.
- Concept file / LQG review file: not a new lesson, level or teacher page, so N1 does not apply. Audits: `docs/audits/non-board-sample-g3-g6-20261103.md` (Martin) and the technical SEO audit (Alejandro, in `docs/board/transcripts/2026-11-03-tuesday-seo.md`).
- Built by / reviewed by: facilitator / Sofia (code review, REQUEST CHANGES B1, then DELTA APPROVE).
- Known limitations: the generated `/material-ele` families still fail the Indexable Teacher Page standard (§3.2), and a board decision is pending. SEO defects 4 (lesson 26 A1 link) and 5 (long resource titles) are open.

## Published

## 2026-12-04 — «HR Crisis» A1: no past tense required; listening option fixed (repair)
- URL(s): https://spanishcue.com/hr-crisis (PRO; anonymous users → /acceso). Changes A1 missions 5–6 and the A1 listening for mission 6.
- Level(s) / objectives: A1 only. HR1: m5-informe, m6-crisis and m6-mensaje no longer require the indefinido (an A2 objective); the past now earns a bonus. The m5 prompt asks for «Esta semana…». The m5 Portuguese help is level-neutral. HR5: the listening option «Que Carmen va con él» is now «Salir con Carmen». No audio changed.
- PR / merged SHA / production deploy run: PR #701 → `5f0291d671c1cc808eb60736aead2cf89b80066a` (03:00:17Z). CI + Auto Merge 47253159982, Deploy Staging 47255878334 (staging smoke passed, promoted), Deploy Production 47256527536 (success).
- Production smoke evidence: the workflow's "Production smoke" step passed (job 144785084999, 03:10:03–03:10:15Z, `"passed": true`, origin https://spanishcue.com), and the rollback was skipped. The PRO route was not smoked on its own, because the sandbox proxy refuses spanishcue.com.
- Concept file / LQG review file: `docs/audits/hr-crisis-repair-a1-past-20261204.md`. Strings: `docs/board/content/hr-crisis-a1-repair-20261202.md`.
- Built by / reviewed by: Martin (strings, 12-02), facilitator (applied). G4: a fresh agent as Alejandro, APPROVE WITH CHANGES (2 blockers, applied), then DELTA APPROVE.
- Known limitations: deferred evaluator notes (they affect every level): `dinero` misses «paga/cobran»; `numero` matches «una»; «pago» earns a false `pasado` bonus. Also open: the «Lucía» hint assumes the m1 hire; the m6 Portuguese help still says past; HR4 is inside `lines` and needs an audio rebuild.

## 2026-11-27 — «Madrid infectada»: finale boat freed; a lost WebGL context falls back to 2D (repair; recorded late on 2026-12-04)
- URL(s): https://spanishcue.com/madrid-infectada (PRO; anonymous users → /acceso).
- Level(s) / objectives: unchanged. No lesson content changed.
- PR / merged SHA / production deploy run: PR #598 → `f3d8c25dc57fadc497aeba513b0c36cd9973ace2` (2026-11-27 02:50Z). CI + Auto Merge 45929140123, Deploy Staging 45931325889 and Deploy Production 45931728881, all successful.
- Production smoke evidence: the workflow's "Production smoke" step succeeded (job 140285655452), and the rollback was skipped. The facilitator read both on 2026-12-04, because the release had never been recorded (W49 assessment §4).
- Concept file / LQG review file: `docs/audits/madrid-infectada-repair-boat-context-20261127.md`.
- Built by / reviewed by: facilitator / Alejandro (a fresh agent; APPROVE, NB1 applied).
- Known limitations: no real-device context-loss check; a harness flake on the 1280 px Metro-trip texture guard (it reproduces on main too).

## 2026-11-20 — «La boda» A1: back to the present tense (repair)
- URL(s): https://spanishcue.com/la-boda, level A1 (PRO; anonymous users → /acceso). Also https://spanishcue.com/el-mundo-en-blanco, level A1, one talk question.
- Level(s) / objectives: A1 only. Its objectives are unchanged: present tense, «ir a» + infinitive, «tener que», «hay», gustar. 18 strings on 15 lines no longer use past tenses above A1 (invitó, eras, estuvo, Montaste) or the present for past meaning. That includes «¿Cómo es?» about Facundo's dead father, which became condolence and an invitation to talk. In El mundo en blanco A1, the calque «hace un error» became «se equivoca en algo importante». Levels A0–C2 stay in the catalog.
- PR / merged SHA / production deploy run: PR #500 → `93bd5fccd1453e0def5f06d63a1230abc53277fc`. CI + Auto Merge 44662877622 (on PR head `1cc48a37`), Deploy Staging 44666258252 and Deploy Production 44666716304, all successful.
- Production smoke evidence: the production workflow's smoke against https://spanishcue.com (job 136057674568, 03:21Z) printed `"passed": true`, and the rollback was skipped. The A1 strings are PRO-only and were not smoked individually, so their evidence is the `pastAtA1` guard, the regression test (it fails on main's A1) and the deploy.
- Concept file / LQG review file: `docs/audits/la-boda-repair-a1-present-20261120.md`. Source audit: `docs/audits/non-board-sample-g3-g6-20261120.md`.
- Built by / reviewed by: Martin (audit and content), the facilitator (guard and test) / a fresh agent acting as Alejandro (G4: APPROVE WITH CHANGES with 1 blocker in the docs only, then DELTA APPROVE).
- Known limitations: the guard misses regular first-person preterites, -aba/-ía imperfects and «viste». The present used for past meaning is not machine-checkable. A0:69 «eras» and NB5 (:6, :194) are follow-ups. Only A1 was re-read.

## 2026-11-13 — «Más allá: cielo e infierno» A2: hypotheses at A2 level (repair)
- URL(s): https://spanishcue.com/mas-alla, level A2 (PRO; anonymous users → /acceso).
- Level(s) / objectives: A2 only. Its objectives are unchanged (past tenses, comparisons, habits, simple wishes). B1 forms were removed from 16 encounter strings and 6 voice questions: «si + imperfecto de subjuntivo», the condicional compuesto, and bare hypothetical conditionals. Levels A0–C2 stay in the catalog.
- PR / merged SHA / production deploy run: PR #422 → `428cae42073fc826a14e7f24ff341ac526559eba`. CI + Auto Merge 43353680039 (on PR head `e6f21c17`), Deploy Staging 43356369857 and Deploy Production 43356727091, all successful.
- Production smoke evidence: the production workflow's smoke against https://spanishcue.com (job 131660403137, 03:10:41Z) printed `"passed": true`, and the rollback was skipped. The A2 strings are PRO-only and were not smoked individually, so their evidence is the checker, the regression test and the deploy.
- Concept file / LQG review file: `docs/audits/mas-alla-repair-a2-hypothesis-20261113.md`.
- Built by / reviewed by: Martin (content), the facilitator (guard and test) / Alejandro as a fresh agent (G4: CHANGES REQUESTED with 4 blockers, then DELTA APPROVE).
- Known limitations: the guard does not catch bare hypothetical conditionals, and it has known rare misses (listed in the LQG file). Two near-duplicates in the A2 encounters predate this repair, and `conversation-quality` also flags three A2 voices. Only A2 was re-read.

## 2026-11-11 — «Madrid infectada»: unmount frees the GPU (repair)
- URL(s): https://spanishcue.com/madrid-infectada (PRO; anonymous users → /acceso).
- Level(s) / objectives: unchanged. No lesson content changed.
- PR / merged SHA / production deploy run: PR #406 → `c58b0f11092b3a85754abe7575ba73c034dadfff`; CI + Auto Merge 42948462378 (on PR head `bddf8e9f`), Deploy Staging 42951488259 and Deploy Production 42951903547, all successful.
- Production smoke evidence: the production workflow's smoke step against https://spanishcue.com (job 130297918067, 03:22Z) succeeded and printed `"passed": true`, and the rollback was skipped. This repair has no anonymous surface: the smoke shows that the release is healthy, not the GPU behaviour itself. The evidence for the fix is the SwiftShader count (`--madrid-gpu`, 6/6; main 4/6) and the regression test (LQG file).
- Concept file / LQG review file: `docs/audits/madrid-infectada-repair-gpu-20261111.md`.
- Built by / reviewed by: facilitator / Alejandro (a fresh agent; APPROVE, 0 blockers; NB2 and NB5 applied).
- Known limitations:
  - a replayed finale boat is only detached until unmount;
  - there is no `webglcontextlost` handler;
  - the particle-stock dispose is untested;
  - the counts come from SwiftShader, not a real device.

## 2026-11-06 — «Más allá: cielo e infierno»: place swaps and unmount free the GPU (repair)
- URL(s): https://spanishcue.com/mas-alla (PRO; anonymous users → /acceso).
- Level(s) / objectives: unchanged. No lesson content changed.
- PR / merged SHA / production deploy run: PR #395 → `ff92f4f0b42f94a27d29d57337f2823ee2aa2090`; CI + Auto Merge 42154987195 (on PR head `e325b65a`), Deploy Staging 42156815030 and Deploy Production 42157200876, all successful.
- Production smoke evidence: the production workflow's smoke step against https://spanishcue.com (job 127694072383, 03:43Z) succeeded and printed `"passed": true`, and the rollback was skipped. This repair has no anonymous surface: the smoke shows that the release is healthy, not the GPU behaviour itself. The evidence for the fix is the SwiftShader count and the regression test (LQG file).
- Concept file / LQG review file: `docs/audits/mas-alla-repair-gpu-20261106.md`.
- Built by / reviewed by: facilitator / Alejandro (fresh agent, APPROVE).
- Known limitations: SwiftShader counts only (no real device). There is no `webglcontextlost` handler. The kit's `disposeGroup` still misses instance buffers in other worlds.

## 2026-11-04 — «El bosque de los hongos gigantes»: the 3D world frees the GPU on unmount (repair)
- URL(s): https://spanishcue.com/bosque-de-los-hongos-gigantes (PRO; anonymous users → /acceso).
- Level(s) / objectives: unchanged. No lesson content changed.
- PR / merged SHA / production deploy run: PR #365 → `e91e2c7240614017a606226ef066ffcdecddd5e6`; CI + Auto Merge 41760989986 (on PR head `c4a7316a`), Deploy Staging 41763193244, Deploy Production 41763514434, all successful.
- Production smoke evidence: the production workflow's smoke against https://spanishcue.com (job 126356428367, 2026-11-04T02:56Z) returned `"passed": true`, and the rollback was skipped. This repair has no anonymous surface: the smoke shows that the release is healthy, not the unmount behaviour itself. The evidence for the fix is the SwiftShader count and the regression test (LQG file).
- Concept file / LQG review file: `docs/audits/bosque-de-los-hongos-gigantes-repair-gpu-20261104.md`.
- Built by / reviewed by: facilitator / Alejandro (code review APPROVE, delta APPROVE).
- Known limitations: SwiftShader counts only, no real-device memory check. The production smoke does not assert this world yet (row withdrawn because of #360's overlap).

## 2026-10-30 — «Hospital San Casi Vivo»: the 3D world frees the GPU on unmount (repair)
- URL(s): https://spanishcue.com/hospital-san-casi-vivo (PRO; anonymous users → /acceso).
- Level(s) / objectives: unchanged. No lesson content changed.
- PR / merged SHA / production deploy run: PR #293 → `285c2790cb417bfa755edec125c393875926bf6f`; CI + Auto Merge 40991519054, Deploy Staging 40992840393, Deploy Production 40993143516, all successful.
- Production smoke evidence: the production workflow's `scripts/production-smoke.mjs` run against https://spanishcue.com (job 123860031501, 2026-10-30T02:44Z) returned `"passed": true`, including `/hospital-san-casi-vivo` 302 and `/resources/spanish-conversation-activity-a0-c2-hospital-san-casi-vivo` 200. The lesson-reports smoke passed too, and the rollback was skipped.
- Concept file / LQG review file: [docs/audits/hospital-san-casi-vivo-repair-gpu-20261030.md](../audits/hospital-san-casi-vivo-repair-gpu-20261030.md).
- Built by / reviewed by: facilitator / Alejandro (code review APPROVE).
- Known limitations: client-side fix; the before/after evidence comes from the SwiftShader browser check, not a real device.

## 2026-10-28 — «La feria de Villaluz»: the 3D world frees the GPU on unmount (repair)
- URL(s): https://spanishcue.com/la-feria-de-villaluz (PRO; anonymous users → /acceso).
- Level(s) / objectives: A2, unchanged. No lesson content changed.
- PR / merged SHA / production deploy run: PR #287 → `bea20888c9e9cafaaf80beb98746667f4957a544`; CI + Auto Merge 40622898546 (attempt 2), Deploy Staging 40625198904, Deploy Production 40625458992, all successful (Worker version ac61fd17-9ab5-4855-8feb-cb44f7233f4e).
- Production smoke evidence: the production workflow's `scripts/production-smoke.mjs` run against https://spanishcue.com (job 122609179330, 2026-10-28T03:16Z) returned `"passed": true`, including `/la-feria-de-villaluz` 302, `/audio/escucha-3d/feria-a2-baile.mp3` 403 and `/resources/spanish-conversation-activity-a2-la-feria-de-villaluz` 200. The rollback was skipped.
- Concept file / LQG review file: [docs/audits/la-feria-de-villaluz-repair-gpu-20261028.md](../audits/la-feria-de-villaluz-repair-gpu-20261028.md).
- Built by / reviewed by: facilitator / Alejandro (code review APPROVE, delta APPROVE).
- Known limitations: the fix is client-side, so production smoke can show only that the release deployed and the world still gates and serves. The before/after evidence comes from the SwiftShader browser check, not from a real device.

## 2026-10-27 — 72 retired /resources URLs 308-redirect to their lesson page (SEO/page)
- URL(s): 72 old `https://spanishcue.com/resources/...` slugs listed in `app/resource-legacy-slugs.ts`. Example: `/resources/spanish-grammar-lesson-a1-a2-ser-estar-y-hay-describir-personas-y-lugares` → `/resources/spanish-grammar-lesson-a1-ser-estar-y-hay-describir-personas-y-lugares`.
- Level(s) / objectives: n/a. This is technical SEO: these URLs had been listed in the sitemap and were returning 404 or duplicate pages.
- PR / merged SHA / production deploy run: PR #284 → `c8975523e8450755bf0f5c39eb5c2d4c71a46f7b`; CI + Auto Merge 40438086546, Deploy Staging 40439807119, Deploy Production 40440088211, all successful (Worker version b3abc59f-a34e-4394-a2d1-9f9f201deac0).
- Production smoke evidence: the production workflow's `scripts/production-smoke.mjs` run against https://spanishcue.com (job 121978101510, 2026-10-27T02:46Z) returned `"passed": true`. The example path returned `status: 308`, and the script asserted a same-origin `Location` pointing at the current lesson page. The other 71 slugs are covered by the Worker-rendered test and the guard test, not by production smoke.
- Concept file / LQG review file: n/a (no lesson content).
- Built by / reviewed by: facilitator (audit by Alejandro) / Sofia (APPROVE).
- Known limitations: `?level=` is not carried through the redirect. Retired id 222 stays a 404.

## 2026-10-21 — LES-001 «La feria de Villaluz», A2 (new world)
- URL(s):
  - https://spanishcue.com/la-feria-de-villaluz (PRO; anonymous users → /acceso);
  - https://spanishcue.com/resources/spanish-conversation-activity-a2-la-feria-de-villaluz (teacher page).
- Level(s) / objectives: A2 only. The 8 circles and their objectives:

  | Circle | Objective |
  |---|---|
  | informacion | `a2.gram.relativo-que` |
  | churreria | `a2.gram.condicional-cortesia` |
  | tombola | `a2.fun.favores` |
  | noria | `a2.fun.reclamar` |
  | artesania | `a2.fun.comparar-elegir` |
  | escenario | `a2.gram.estar-gerundio` |
  | fotos | `a2.gram.imperativo-pronombres` |
  | baile | `a2.fun.anecdota` (closing) |

  Both modes are in the same world: Conversación (8 scenes, with «Busca y describe» at 1, 6 and 7 plus a transfer set) and Comprensión auditiva (8 own listenings, TTS).
- PR / merged SHA / production deploy run: PR #251 → `6383b3b6de1d09398523619bedca77602da7fd06`. CI + Auto Merge 39547852346 success; staging 39549313371 success; production 39549567404 success (2026-10-21 05:29 UTC).
- Production smoke evidence:
  - The workflow's own "Production smoke" step passed (`"passed": true`, origin https://spanishcue.com). Rollback was skipped.
  - That generic smoke did not cover the Feria URLs, and the 2026-10-21 routine could not reach spanishcue.com (egress proxy), so the entry stayed pending until the changed-URL smoke below.
- Concept file / LQG review file:
  - design: LESSON-DECISION-001 v5;
  - LQG: [docs/audits/la-feria-de-villaluz-pedagogy-20261021.md](../audits/la-feria-de-villaluz-pedagogy-20261021.md);
  - G4: [docs/audits/la-feria-de-villaluz-g4-review-20261021.md](../audits/la-feria-de-villaluz-g4-review-20261021.md).
- Built by / reviewed by:
  - built by: Martin (content) and Sofia (build, 2026-10-17 and 2026-10-21);
  - reviewed by: Alejandro (G4: APPROVE after R1–R7) and a fresh QA agent (RELEASE-READY at d7299793).
- Known limitations:
  - The Look contract was rated from a SwiftShader render, not a real device (G5(b) is outstanding, so it is not featured).
  - fps on a real Android has not been measured.
  - Nobody has listened to the TTS clips.
  - Busca candidates are small on 390 px portrait.
  - The AC12 pilot is post-launch.
- **Changed-URL smoke VERIFIED 2026-10-22** (recorded by the Friday 2026-10-23 routine): Production Smoke Monitor run [39857963446](https://github.com/agnremote-code/spanishcue-web/actions/runs/39857963446) on main `373e8b33` (production = `373e8b33`, deploy run 39829348447) passed its "Run production smoke" step against `https://spanishcue.com`. Since #266 that script (`scripts/production-smoke.mjs`) asserts, for both `/hospital-san-casi-vivo` and `/la-feria-de-villaluz`: anonymous → redirect to `/acceso`; for the Feria, `/audio/escucha-3d/feria-a2-baile.mp3` → 403; and each `/resources/…` teacher page → 200 with its 3D `<title>`, «Inside the 3D world» and a `BreadcrumbList`. The earlier monitor run 39723380150 on `97f263d` passed the same checks.

## 2026-10-20 — SEO fix 1: 3D world teacher pages, honest level range, breadcrumbs on /resources (SEO/page)
- URL(s): every `/resources/{slug}` page (BreadcrumbList, level range); the 5 3D world pages such as https://spanishcue.com/resources/spanish-conversation-activity-a0-c2-hospital-san-casi-vivo ("3D" title and description, "Inside the 3D world", "More 3D Spanish worlds").
- PR / merged SHA / deploy: PR #224 → `c06c01c325f5188fc2ca6d643eb1bfcc99e41d16`. CI + Auto Merge 39358483836 success; staging run 39359479235 success; production run 39359743902 success (2026-10-20 02:38 UTC).
- Production smoke evidence: the workflow's own "Production smoke" step passed (`"passed": true`, origin https://spanishcue.com; status checks including the billing/auth refusals, report-launcher and forged-owner checks). Rollback was skipped.
- Why it was pending until 2026-10-22: the 2026-10-20 routine's sandbox could not reach spanishcue.com (`connect_rejected`), so the changed-URL content smoke was not run then. The automated check below covers the title, «Inside the 3D world», the BreadcrumbList and the anonymous redirect. It does **not** assert the `educationalLevel` array; that one item is still unverified in production.
- Built by / reviewed by: Alejandro stream (2026-10-17 author) / Sofia (code, APPROVE at 5ea0bcc), Martin role as a fresh agent (QA: RELEASE-READY at 990d1366).
- Known limitations: no Search Console evidence of effect yet (Windsor reads blocked, STATUS R0). The 3D search-demand hypothesis is untested.
- **Changed-URL smoke VERIFIED 2026-10-22** (recorded by the Friday 2026-10-23 routine): Production Smoke Monitor run [39857963446](https://github.com/agnremote-code/spanishcue-web/actions/runs/39857963446) on main `373e8b33` (production = `373e8b33`, deploy run 39829348447) passed its "Run production smoke" step against `https://spanishcue.com`. Since #266 that script (`scripts/production-smoke.mjs`) asserts, for both `/hospital-san-casi-vivo` and `/la-feria-de-villaluz`: anonymous → redirect to `/acceso`; for the Feria, `/audio/escucha-3d/feria-a2-baile.mp3` → 403; and each `/resources/…` teacher page → 200 with its 3D `<title>`, «Inside the 3D world» and a `BreadcrumbList`. The earlier monitor run 39723380150 on `97f263d` passed the same checks.

## 2026-10-17 — PERF-001: ~1 s TTFB fixed on every Worker-served URL (repair)
- URL(s): all Worker-served URLs on https://spanishcue.com (pages, `/robots.txt`, `/sitemap.xml`, APIs, redirects).
- Change: the 120 paid client chunks (10.5 MB) moved out of the Worker bundle into AES-GCM-encrypted static blobs under `/_protected-client/`. They are served through the premium-audio decrypt path, after the same full-access check. Isolate heap went from 133.7 to 95.3 MiB (local workerd), below Cloudflare's 128 MB limit, so isolates are reused instead of being replaced after every request. Evidence: [perf-001-notes.md](perf-001-notes.md).
- PR / merged SHA / deploy: PR #221 → `e3c42f18efef335e6549ceb5afc1e61a9e644b78`. CI + Auto Merge 38936733505 success; staging run 38938666820 success; production run 38938998017 success.
- Production smoke evidence (2026-10-17 17:24 UTC, ×3): all 10 smoke URLs gave their expected status. The PRO route `/hospital-san-casi-vivo` gave 302 to `/acceso`, and `/api/progress` gave 401. Raw TTFB was 0.03–0.15 s (before: 0.92–2.97 s). The anonymous protected chunk `/assets/OutputPass-WUcxeEwl.js` gave 403 `private, no-store`, and a direct `/_protected-client/*.bin` request gave 404.
- Server time (TTFB − TLS, median of 10): spanishcue.com `/favicon.ico` 1.040 → 0.011 s and `/robots.txt` 1.085 → 0.012 s; staging workers.dev `/favicon.ico` 0.917 → 0.014 s and `/robots.txt` 0.922 → 0.012 s. The facilitator's independent check measured 12 ms and 7–9 ms. Alejandro's independent check (2026-10-17) measured 0.012 s / 0.012 s on production and 0.011 s / 0.013 s on staging, and found a protected chunk returning 403 to anonymous GET, forged-owner, HEAD and POST requests.
- Built by / reviewed by: Sofia / Alejandro (CHANGES on e81a7ee; APPROVE on 4badfa1).
- Known limitations: mechanism consistent with the outcome, but isolate memory was not directly observed. Authorized paid-chunk delivery cannot be smoked without a paid session (same decrypt path as premium audio; covered by a local decrypt test). Both vantage points are on the same client network, on different hostnames. Two local test files need ffmpeg, which the dev machine lacks; they passed in CI.

## 2026-10-16 — SEO-001: /argento hreflang fix + `?lang=` regression guard (SEO/page)
- URL(s): https://spanishcue.com/argento
- Change: removed the invalid English hreflang that pointed at the 301-redirecting `/argento?lang=en`, so only the canonical remains. A new test in `tests/seo-architecture.test.mjs` scans `app/` and fails on any `?lang=` in a canonical, hreflang, sitemap or absolute site URL. The language-pair test now compares normalized paths.
- PR / merged SHA / deploy: PR #217 → `6c7379bc832f0e35c95dfd2ec42e776840e77ad8`. Staging run 38926800649 success; production run 38927285596 success.
- Production smoke evidence (2026-10-16): `curl -s https://spanishcue.com/argento` → `<link rel="canonical" href="https://spanishcue.com/argento"/>`, with no alternate links.
- Built by / reviewed by: Alejandro / Sofia (APPROVE on c771c4a; three optional notes applied in b8fbfc7).
- Known limitations: two local test failures, caused by missing ffmpeg on the dev machine, passed in CI. Search impact won't be visible in Search Console for days to weeks.
