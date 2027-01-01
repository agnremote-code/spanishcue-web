# Board STATUS: the single source of truth for the next run

_Last updated: 2027-01-01 by the Friday 3D + W01 assessment routine (scheduled cloud run; fresh subagents Martin as author, Alejandro for G4, and Alejandro for the assessment). Previously: 2026-12-31 by the Thursday reliability routine (scheduled cloud run; facilitator as implementer, fresh subagents Sofia for the audit and Alejandro for code review). Previously: 2026-12-30 by the Wednesday 3D routine (scheduled cloud run; facilitator as implementer, one fresh subagent as Alejandro for code review). Previously: 2026-12-29 by the Tuesday SEO routine (scheduled cloud run; facilitator for data, fresh subagents Sofia, Alejandro and Martin for the BD-011 vote, and a fresh Alejandro for the evidence check). Previously: 2026-12-28 by the Monday 3D routine (scheduled cloud run; facilitator as implementer, one fresh subagent as Alejandro for code review). Previously: 2026-12-25 by the Friday 3D + W52 assessment routine (scheduled cloud run; fresh subagents Martin as author, Alejandro for G4, and Alejandro for the assessment). Previously: 2026-12-24 by the Thursday reliability routine (scheduled cloud run; facilitator as implementer, fresh subagents Sofia for the audit and Alejandro for code review). Previously: 2026-12-23 by the Wednesday 3D routine (scheduled cloud run; facilitator as implementer, one fresh subagent as Alejandro for code review). Previously: 2026-12-22 by the Tuesday SEO routine (scheduled cloud run; facilitator for data, fresh subagents Alejandro, Martin and Sofia). Previously: 2026-12-21 by the Monday 3D routine (scheduled cloud run; facilitator as implementer, fresh subagents Alejandro and Martin as reviewers). Previously: 2026-12-18 by the Friday 3D + assessment routine (scheduled cloud run; fresh subagents Martin and two as Alejandro). Previously: 2026-12-17 by the Thursday reliability routine (scheduled cloud run; fresh subagents Sofia and Alejandro). Previously: 2026-12-16 by the Wednesday 3D routine (scheduled cloud run; fresh subagents Sofia, Martin and one code reviewer). Previously: 2026-12-15 by the Tuesday SEO routine (scheduled cloud run; facilitator plus one fresh agent as Martin for review). Previously: 2026-12-14 by the Monday 3D routine (scheduled cloud run; fresh subagents Martin and one as Alejandro). Previously: 2026-12-11 by the Friday 3D + assessment routine (scheduled cloud run; fresh subagents Martin and two as Alejandro). Previously: 2026-12-10 by the Thursday reliability routine (scheduled cloud run; two fresh subagents, Sofia and Alejandro; see "Current work")._

## Owner decisions in force
| Date | Decision |
|---|---|
| 2026-10-02 | Full delivery authorization: implement → PR → CI + Auto Merge → deploy → smoke (AGENTS.md/CLAUDE.md header). |
| 2026-10-15 | New Conversation/Listening classes are 3D worlds with both modes (AGENTS.md). |
| 2026-10-16 | Executive Board constituted (OWNER-MANDATE-2026-10-16.md). |
| 2026-10-16 | "3 lessons/week" = **3 shipping units/week**: a new world, a genuinely authored new level, or a gated repair reported as a repair. |
| 2026-10-16 | Board PRs may merge and therefore **auto-deploy** (merge → staging → production) once the local checks pass and the independent review is resolved. This applies to scheduled routines too. |
| 2026-10-16 | **Full creative ownership of all future 3D lessons.** The board brainstorms, selects, designs, builds, tests, reviews and publishes original lessons on schedule. The owner will NOT supply topics, stories, characters, locations or ideas, and does not approve routine deployments. Priorities: pedagogical quality, originality, realistic environments, natural dialogue, listening, SEO. Existing production safeguards stay. Every publication is reported in [PUBLISHED.md](PUBLISHED.md). |
| 2026-10-16 | Owner, verbatim: "dont ask me anything just execute without breaking the website, thats the only condition, i trust your opinions just talk to each other and solve". **The board never asks the owner. It decides and ships**, including changes to the request path. The hard bars are: full tests, an independent review, staging and production smoke, and a revert PR as the default response to any regression. |
| 2026-10-16 | The owner reaffirmed **total autonomy** to publish the best classes without his authorization, and set the goal of working **better than ProfeDeELE.com** and every competitor. **ProfeDeELE.com is the primary competitive benchmark.** Its offer, the teacher searches it wins, and where SpanishCue can be clearly better are to be researched with real evidence (not yet done). |
| 2026-10-16 | Owner priority, verbatim: "give priority to grammar and 3d conversation/listening premier pro classes (keeping our style)". PRO grammar and PRO 3D Conversation/Listening come before GROW-001 and other SEO-led items ([BOARD-DECISION-002](decisions/BOARD-DECISION-002.md)). |
| 2026-10-17 | Owner rule, verbatim: "always save the work in case internet goes down". Commit after every coherent step and push the `claude/*` branch immediately (pushing never deploys). |
| 2026-10-17 | Owner directive: resume roles in **parallel streams**: technical SEO = Alejandro, immersive 3D = Sofia, QA/integration = Martin. No unnecessary debate; auto-claim the next task; coordinate files and branches; don't start what can't be finished. |
| 2026-10-17 | **No deploys this session.** Deploy permission was not granted, so every PR stays draft. Nobody marks ready, merges, dispatches workflows or pushes to main. QA marks "QA: RELEASE-READY at <sha>" in a PR comment, and the owner releases. |

## Critical facts (verified 2026-10-16)
- **Release rule: only one PR in the merge/deploy pipeline at a time.** Before marking a PR ready, check open ready PRs, running CI/Deploy workflows and that `refs/heads/automation/merge-lock` is absent. A missing check is a review blocker. (Origin: production run 38930549382 for `afe203f` refused safely because #219 held the merge-lock.)
- **Merging is a production deploy.** `ci-automerge.yml` dispatches `deploy-staging.yml` after a merge, and staging success dispatches `deploy-production.yml` (gate `OWNER_CLOUDFLARE_PRODUCTION_ENABLED=true`, no environment reviewer). Opening a PR as non-draft starts that chain.
- **Discoverability is the binding constraint.** In 90 days, 30 of 241 sitemap URLs had any impressions, with about 200 impressions and 3 clicks in total. Every 3D world redirects anonymous users and crawlers to `/acceso`.
- **TTFB fixed (PERF-001, 2026-10-17).** Every Worker-served URL used to take about 1 s because the isolate heap (133.7 MiB at startup in workerd) exceeded Cloudflare's 128 MB per-isolate limit, so a new isolate started for every request (mechanism consistent with the outcome; isolate memory not directly observed). With the paid chunk bodies moved out of the bundle, median server time is about 12 ms (see [perf-001-notes.md](perf-001-notes.md)). Heap headroom is about 25 MiB, guarded by the 36 MiB bundle budget in `tests/worker-startup.test.mjs`.
- **The GA4 property 553569142 returned 0 rows in 30 days.** Analytics fires only after consent (Alejandro, from code), so this needs R2.

## Backlog (BOARD-DECISION-002, locked 2026-10-17; supersedes the BOARD-DECISION-001 v3 §5 order)
Parallel streams: **3D = Sofia**, **technical SEO = Alejandro**, **QA/integration = Martin**. PRO order (updated 2026-10-23): LES-001 Feria shipped; next «El ascensor del cerro» B2 3D world; the «Gustar» class is dropped as a duplicate. GROW-001 is paused.

| Rank | Item | Owner → reviewer | State |
|---|---|---|---|
| 1 | LES-001 «La feria de Villaluz» A2 PRO 3D world (LESSON-DECISION-001 v5 + BOARD-DECISION-001 overlays) | Martin (content) → Sofia (build); G4 by Alejandro or a fresh agent; QA Martin | **Deployed 2026-10-21**: PR #251 → `6383b3b6`, production run 39549567404 (workflow smoke passed). The changed-URL smoke is still owed (see Current work). Open follow-ups: G5(b) real-device check (featured flag stays off until then), T5 fps on a real Android, the cover still shows the baile host in its old spot |
| 2 | **NEW 2026-10-23: «El ascensor del cerro», B2 PRO 3D world, Valparaíso** ([concept](concepts/2026-10-23-valparaiso-ascensor-del-cerro.md); selected 3 of 3) | Martin (content, after his cultural check) → Sofia (build) → G4 Alejandro or a fresh agent | **HELD on R4 (§9.2 listening).** Draft #282, renumbered to catalog id **246** on 2026-11-02 (243 went to «Más allá»). The BOARD-DECISION-003 speech-to-text check was NOT VALID on its first run (missed a seeded gap-word -s pair), and it flagged cafe («Yaneth» misheard; line 8 not located in the first model's transcript). **2026-11-16:** its G1 ids no longer exist in the regenerated curriculum, so it needs a remap; BOARD-DECISION-006 does not release it |
| 3 | **NEW 2026-11-16: «El taller de la greda», B1 PRO 3D world, Boyacá** ([concept](concepts/2026-11-16-boyaca-taller-de-la-greda.md); selected 2 of 3; first world under [BOARD-DECISION-006](decisions/BOARD-DECISION-006-provable-listening-gate.md)) | §3.6 checker PR (Sofia) → Martin (content) → Sofia (build) → G4 Alejandro or a fresh agent | **Built 11-25 in draft #510 (lesson 285). 12-14 pass: main `19c60e11` merged (count 384 → 385), G4 blocker 1 and note (b) titles fixed, LQG delta written, G4 delta APPROVE (0 blockers), full suite green at head `53abf91d`; `mergeable_state` clean. Open: B4 (cover art), B5 (unheard clips, no STT run, CPIO pending). STT workflow still BLOCKED by R5 (#209 and #282 hold `.github/workflows/**`).** Checker on main via #472 → `9f8258a8`. Dependencies: BOARD-DECISION-006 adopted (done); §3.6 (i)–(iv) done; (v) workflow open |
| — | ~~«También, tampoco, sí, no: reaccionar», A1 PRO grammar (`a1.gram.tambien-tampoco`)~~ | — | **DROPPED 2026-11-13** (Martin's duplicate check, facilitator re-verified): free A1 class 332 (G032) already teaches all eight reactions with 6 exercises (`app/grammar-classroom/live/lessons/g332.ts:129-146`; free per `app/access-policy.ts:1-2`), the A1 objective assesses it (`app/autoestudio/curriculum/objectives/a1.ts:140`) and G372 reuses it at A2. If more practice is wanted, add 2–4 exercises to that g332 section instead |
| — | ~~«Gustar y verbos como gustar» A1 PRO grammar class~~ | — | **DROPPED 2026-10-23** (Alejandro, on Martin's evidence): duplicates G032 «Gustar y encantar» (`g332.ts`) + G062 «Gustar, interesar, doler, faltar» (`g362.ts`), both live and PRO. The other gaps in BOARD-DECISION-002 §2 (superlativos, obligación, indefinidos) are also covered (369, 340/380, 370–372). Supersedes BOARD-DECISION-002 §3.1(2) on this point |
| P | Technical SEO, highest impact first (parallel stream) | Alejandro → Sofia (code review), Martin (QA) | First fix = PR #224, **merged `c06c01c` and deployed 2026-10-20** (production run 39359743902, workflow smoke passed). The changed-URL content smoke is still owed (PUBLISHED.md, Pending verification) |
| P+1 | COMP-001 ProfeDeELE.com benchmark (plan below) | Alejandro + Martin | after the first technical SEO fix |
| — | GROW-001 build | Sofia | **PAUSED** (content approved in #220, kept in `docs/board/content/`) |

### Previous backlog (BOARD-DECISION-001 v3 §5, for reference)
| Rank | Item | Owner → reviewer | State |
|---|---|---|---|
| 1 | SEO-001 /argento hreflang fix + `?lang=` regression guard | Alejandro → Sofia | **DONE**: PR #217, `6c7379b`, verified in production 2026-10-16 |
| 2 | PERF-001 TTFB root cause, time-boxed to 1 day | Sofia → Alejandro | **DONE**: PR #221, `e3c42f1`, verified in production 2026-10-17 (server time ~1.0 s → ~12 ms) |
| 3 | GROW-001 indexable Noche Abierta teacher page + one new LQG-passed free circle | Martin (content) → Sofia (build); G4 review by Alejandro or a fresh agent | **Content APPROVED** (G4 Alejandro, 2026-10-16, PR #220): A2 `a2.fun.favores`, «El ascensor no funciona». **Next: Sofia builds** after PERF-001 |
| 4 | LES-001 Feria A2 on the minimal kit (LESSON-DECISION-001 v5) | Martin → Sofia; G4 by Alejandro or a fresh agent | after GROW-001 |
| 5 | SEO-002 consolidation vs. cluster deepening, decided by R1 | Alejandro | blocked on R1 |
| 6 | PERF-002 CI chunk-size gate | Sofia | open |
| 7 | Cluster 3 "online tutors" (only if Search Console shows the demand) | Alejandro | blocked on evidence |
| 8 | Feria AC12 pilot design | Martin | post-launch |
| — | **COMP-001** ProfeDeELE.com benchmark: their offer, formats, pricing, the teacher queries they win, and the gaps SpanishCue can win with evidence. Feeds concept selection and SEO-002. | Alejandro (lead) + Martin (pedagogy) | next Tuesday SEO slot, or earlier if capacity allows |

## Owner data requests (open)
**Ranked list (W50 item 1, written 2026-12-11 by the Friday routine; state re-read this run). None of these is a board action; the details of each are in the entries below.**
0. **NEW 2026-12-31, HIGH: decide draft #906 (S1).** Guest homework is adopted into an account by email alone, so a third party can give their student links that account's PRO access. #906 accepts only the panel cookie; it reverses #905's email proof, so it waits for the owner (rule 15). Details in the 12-31 entry.
1. **R5: close or decide Codex PR #209** (still open, last updated 2026-10-16). It holds `.github/workflows/**` beside board draft #282, so the STT workflow for BOARD-DECISION-006 cannot land and «El taller de la greda» cannot pass its listening gate. Tenth week with no new board world (W44–W01; corrected 2027-01-01, the line said seventh).
2. **The level gate for featured non-board worlds (item iii below).** Ungated featured multi-level 3D worlds: **20** (19 at W52 plus «Primer día de rebajas», id 618, #895, 12-28, no LQG file, `app/lesson-catalog.ts:217`; 18 at W51 plus «Sábado en el mercado», id 612, #859, 12-21, no LQG file; 17 at W50 plus «La Noche de los Museos», id 606, #829, 12-15, no LQG file; 16 at W49, plus «Refugio de montaña», id 293, `featured:true` since 12-07, no LQG file in `docs/audits/`; VERIFIED from `app/lesson-catalog.ts:185` and the audits folder). AGENTS.md is the owner's file.
3. **Paddle.** The silence from 2026-12-11 13:49Z **ended**: smoke 51457463192 (12-23 22:51Z) shows `lastEventAt` 2026-12-19 11:50:52Z (VERIFIED, job log; 12-24 Thursday entry). Its cause is still unknown. The earlier silence ended 12-09. Still open: the destination check reports `paddle_api_403_forbidden`; M1 (now also the US$88 annual); N3 from 12-10 (guest referral discount for past subscribers and the commission base, a product decision).
4. **Close or decide #360 (board draft) and Codex #283** (billing, rule 6). They block M1, N2, L1 and F2.
5. **R4, or a person listening** to the 6 Ascensor clips and the 8 Taller clips.
6. **AGENTS.md:93** still names Emma/Florian; the generator uses es-MX Dalia/Jorge (`VERSION = 3`, BOARD-DECISION-008 Part A).
7. **R1** (indexing and Core Web Vitals reports) and **F5** policy.

- **R5 (NEW 2026-11-23, blocks the Taller listening gate): close or decide Codex PR #209.** #209 «Google Ads: connect verified subscription Purchase conversion» (non-draft, opened 2026-10-16, not updated since, `merge` job red) changes `.github/workflows/deploy-production.yml`. AGENTS.md rule 6 allows at most one open PR on `.github/workflows/**`, and #282 (board draft) holds `escucha-3d-stt.yml` as well, so that area already has two open PRs. The board may not touch Codex's PR (rule 3) and will not open a third. Until #209 is closed or merged, the STT workflow for BOARD-DECISION-006 cannot reach main or the Taller branch, so no VALID run can happen and «El taller de la greda» cannot ship. The W47 plan said #282 "holds the only open `.github/workflows/**` change" (W47 §6). That was wrong: the 11-23 run checked the files of all 8 other open PRs, excluding #509/#510 (VERIFIED). #209 also has merge conflicts (mergeable_state "dirty"), so closing it looks likelier than merging it.
- **W48 item 4 owner requests (restated 2026-11-23; none is a board action):** (i) check the Paddle delivery log for the silence since 11-04 (no stored live webhook during the promo week); (ii) close or decide #360 (board draft, prices US$19.90/US$199; main already ships US$19.90/US$150 per CLAUDE.md and `docs/billing-contract.md`) and Codex #283 (US$2 trial retirement), which block F2 under rule 6 (billing); (iii) whether new non-board worlds must pass a level check before `featured:true` (AGENTS.md is the owner's file); (iv) F5 policy. The plan asked for a factual comment on #360. It was **not posted**: this run's session instructions allow GitHub comments only when the owner asks (that rule is not in a repository file), so the fact is recorded here instead.
- **R0 RESOLVED 2026-11-13 (VERIFIED):** `get_connectors` lists `searchconsole` with account `sc-domain:spanishcue.com`, and reads return data (latest day 2026-11-10). The W46 indicators are in [assessments/2026-W46.md](assessments/2026-W46.md) §2. The history below is kept.
- **R0, STATE 2026-11-06 (superseded): Search Console was DISCONNECTED in Windsor.** `get_connectors` lists only `google_ads` (423-495-3611), and `get_data searchconsole` returns "No searchconsole accounts are configured". HYPOTHESIS: the extra accounts were removed for the Free plan, and Search Console went with them. The owner was pushed the reconnect link (`get_connector_connect_info searchconsole`) on 2026-11-06: re-authorize, then select `sc-domain:spanishcue.com` and click Finish. The history below is kept.
- **R0 (2026-10-20, blocking SEO measurement; STILL OPEN 2026-11-03, Windsor returned the same "reads are paused … 6 accounts connected" error):** Windsor.ai paused all reads: "reads are paused because you have 6 accounts connected and your Free plan includes 1 account". Every `searchconsole` query returns that placeholder row with 0 values. Fix: disconnect the 5 extra accounts at https://onboard.windsor.ai/app/ (keep `sc-domain:spanishcue.com`) or upgrade. The board may not buy paid plans. The owner was notified by push on 2026-10-20. Until this is fixed there is no fresh Search Console evidence; the last real numbers are from 2026-10-17 (PR #224 body).
- **R1:** Search Console Page-indexing report, Core Web Vitals report and per-query impressions. The Windsor connector exposes only search analytics and sitemaps.
- **R2:** GA Admin: which property `G-6C7DY2C5LN` reports to.
- **R4 (2026-10-26; restated 2026-11-02, the one access request BOARD-DECISION-003 §3.1 allows):** the Ascensor B2 clips need a person's listening (6 clips, about 7.7 min; first cafe lines 2, 3, 5 and 8), because the automatic check could not prove itself. Alternative: tell the board which speech-to-text host it may use from the sandbox. Until then #282 stays draft.
- **R3:** a weekly aggregate-only D1 query (new accounts, first payments, opened/completed per 3D lesson). Agents never query production D1.

## Scheduled routines (created 2026-10-16; manage at https://claude.ai/code/routines)
| Routine | ID | Cron (UTC) | Connectors |
|---|---|---|---|
| Mon 3D unit | trig_01Br4CeKuff8Hah7Ctjt3RMG | `0 2 * * 1` | none |
| Tue SEO | trig_013afuTHUqNwz6XsHqhCjnNL | `0 2 * * 2` | Windsor-ai |
| Wed 3D unit | trig_01U8ndh2v8paWfR4wDttphJT | `0 2 * * 3` | none |
| Thu reliability review | trig_01WH3JAAa6nP6JWfW8pPy7Xa | `0 2 * * 4` | Cloudflare (read-only use) |
| Fri 3D unit + assessment | trig_01HbNLv713jD5ZH4rn9qx6za | `0 2 * * 5` | Windsor-ai |

All five run on `claude-opus-5-5`, follow [ROUTINES.md](ROUTINES.md), and each is an isolated cloud session. **Limitations:**
- whether a cloud run can convene the three executives with Agent/SendMessage is unverified until the first run, and a run that cannot must say so;
- runs stop when subscription usage is exhausted;
- nothing runs between fires.

## Usage observations
- Subscription usage: **UNKNOWN**. Not exposed to any session.
- Board Session 1 cost about 25 research tool calls per executive and 35 inter-executive messages for deliberation plus the vote.
- Session 0 (lesson test) took 55 messages, about 15 of them caused by crossed messages over circle 6. That led to the lock rule.

## Current work and next action
- **2027-01-01 (Friday 3D + W01 assessment routine): 1 gated repair, «La casa del reality» A1, in PR #908** (branch `claude/board-fri-w01-20270101`, base main `3d535518`), plus the [2027-W01 assessment](assessments/2027-W01.md). Run-start marker `docs/board/runs/2027-01-01-friday.md` pushed at 02:09:48Z. Subscription usage: **UNKNOWN**.
  - **#907 release facts (VERIFIED, pulls and runs API; owed by this run under the W52 rule):** #907 merged 12-31 03:11:31Z as **`3d535518`** (PR head `2065777c`). CI + Auto Merge 52888051723 success; staging 52891973130 success; production [52893877111](https://github.com/agnremote-code/spanishcue-web/actions/runs/52893877111) success; Production Smoke Monitor 52913493385, 52981116339 and 53055638684 green. **main = production = `3d535518` at run start.** Changed URLs (`/audio/grammar-classroom/41.mp3`, `/audio/escucha-3d/usa-a0-florida.mp3`, `/audio/escucha-3d-libre/usa-a1-florida.mp3`) not smoked: the proxy refused spanishcue.com at 02:13Z.
  - **Board:** a fresh subagent as Martin wrote the strings; a separate fresh subagent as Alejandro did the G4; a third fresh subagent as Alejandro wrote the assessment from the facilitator's [facts sheet](evidence/2027-01-01-w01-facts.md). The facilitator did the integration and the test (Sofia's role, recorded). Sofia was not convened (no build). The executives did not message each other, so there is no transcript.
  - **Repair (W52 §6 item 7):** 9 A1 `talk` prompts in `app/la-casa-del-reality/levels/a1.mjs` (the last conditional prompt «¿Qué deporte cansado haces o te gustaría hacer?» and 8 site repeats) and 1 listening `open[].q` (`entrada`; its repeat came from non-board #895 on 12-28). `check-la-casa-del-reality.mjs A1`: 9 → 0. No `lines` changed, so no audio rebuild. Content file: [content/la-casa-a1-repair-20270101.md](content/la-casa-a1-repair-20270101.md); LQG file: [la-casa-repair-a1-talk-20270101.md](../audits/la-casa-repair-a1-talk-20270101.md).
    - **Test:** the 12-25 exemption is emptied, and a new test pins the 10 old prompts. On the branch 20/20; with main's two content files, 18 pass and 2 fail (facilitator, reproduced by the G4).
    - **Rule-3 and open-PR check (VERIFIED):** since 12-24 only board commits touched the La casa folders (`15dcb0bf`, `3eb71eb6`); none of the 13 open PRs touches La casa, `reality` or the A1 lint files.
    - **G4 (Alejandro, fresh agent, at `500e2249`): APPROVE, 0 blockers.** N1 (stale lines in the content file) applied in `cb98cb34`. N2–N4 are optional and were not applied (bicycle/car choice, «aunque ya no funciona», generic masculine).
  - **SEO ([evidence](evidence/2027-01-01-search-console.md), data through 12-30):** 28 days 12-03..12-30: 2,512 clicks / 128,606 impressions / position 16.31. BD-007 level pages: 77 / 179 clicks / 1,625 impressions / 8.96. 3D world routes: 0 clicks. Indexed count UNKNOWN (R1). Holiday data; no targets.
  - **Ungated featured multi-level 3D worlds: 20** (non-board #895, id 618, no LQG file). The owner list was refreshed: 20 worlds, and the R5 line now says tenth week.
  - **Checks (local, Linux):** full `npm test` at the `500e2249` code (full history, fresh `npm ci`, `SPANISHCUE_TEST_WORKER_TIMEOUT_MS=180000`): exit 0, **2,820 pass, 0 fail, 0 todo** across 52 test runs. `npx tsc --noEmit`: 4 errors in 3 files (`app/clasicas-ui/escenas/formatos.tsx`, `app/estados-unidos-a2-b1/data.ts`, `app/noche-abierta/voice.ts`), none changed here. `git diff --check` clean. Lint not run (string and test changes only). Martin: `npm run test:language` 54/54, neutral-Spanish guard 0 findings.
  - **Release:** pipeline check at 02:31:59Z: no workflow run in progress or queued, no `automation/merge-lock`, main `3d535518`. This STATUS commit was pushed first and its CI run registered before the PR was marked ready (the 12-31 race lesson); marked ready only after the full suite passed and the G4 was resolved. **#908's merge, staging and production facts are written by the Mon 01-04 run** (W52 rule), which must check that they exist. PUBLISHED.md: the repair is listed under "Pending verification"; the Mon 01-04 run turns it into a full entry with the verified release facts, as was done for the 12-25 La casa repair.
  - **Next action:**
    1. Mon 01-04: confirm that #908 is on main and write its merge, staging and production facts into STATUS (W52 rule). If #908 is still open, run the pipeline check and handle it.
    2. The W02 plan in [assessments/2027-W01.md](assessments/2027-W01.md) §6: Mon A1 lint Phase 2; Tue SEO read; Wed BD-011 implementation (check `package.json` holders #556 and #257 first); Thu BD-005 step A; Fri a La casa C3 repair (strings with no audio) or the A0/A2 site repeats.
    3. Owner: S1 (#906) first, then R5 and the rest of the owner list.
- **2026-12-31 (Thursday reliability routine): G0b repaired in this PR** (branch `claude/board-thu-review-20261231`, base main `afc8625f`), plus **S1, HIGH, in DRAFT PR #906** for the owner. Run-start marker `docs/board/runs/2026-12-31-thursday.md` committed at 02:05:08Z. Subscription usage: **UNKNOWN**.
  - **#901 release facts (VERIFIED, pulls and runs API; owed by this run under the W52 rule):** #901 merged 12-30 02:59:40Z as **`86951768`** (PR head `526d90c5`). CI + Auto Merge 52663353011 success; staging 52667257562 success; production 52668040665 success; Production Smoke Monitor 52692303161 (for `86951768`) green. Later non-board merges went through to production as well: `e0729021`, `1f31759a`, `640143dd` and `afc8625f` (#905). The last one is production run 52731558088. **main = production = `afc8625f` at run start.**
  - **Board:** the facilitator did the implementer role. A fresh subagent as Sofia did the read-only backend audit (`6ab024ff..afc8625f`, 142 commits), and a fresh subagent as Alejandro did the code review in its own worktree. Martin was not convened, because no content changed. The executives did not message each other, so there is no transcript.
  - **S1, HIGH, VERIFIED (Sofia; the facilitator re-read the code path), NOT merged: [draft #906](https://github.com/agnremote-code/spanishcue-web/pull/906).**
    - The flaw (live in production since #905): a third party types a teacher's email in `/api/newsletter` and gets the unverified trial cookie (G1). With it they open guest homework panels under that email, up to 6 learners × 3 panels (`app/autoestudio/share/server.ts:229-250`).
    - On that teacher's next sign-in, `adoptGuestLearners` (`db/guest-learners.ts`, called from `app/api/auth/session/route.ts:134-141`) moves every panel of the subscriber into the account on the Firebase-verified email alone.
    - Passes are signed by pass id, so the third party's `/s/` links then get that account's PRO or owner access with no end date (`app/jugar/student-pass.ts:48-59`, the Worker share checks). This contradicts `docs/deberes-sin-cuenta.md` §Seguridad.
    - Fix in #906: adopt only with the signed panel cookie. A regression test fails on main (8/1) and passes on the branch (9/9). Full `npm test` was not run on that branch.
    - **Draft because** #905 chose the email proof deliberately and asserted it in its test (AGENTS.md rule 15). The owner was notified by push during this run, before 02:38Z.
    - Whether any panel was already adopted that way in production is UNKNOWN; agents never query production D1.
  - **S2, LOW, VERIFIED:** with a G1 cookie, a third party can use up the 3 panels of another person's email and send that address up to 3 panel mails with an alias they chose. **S3, LOW, VERIFIED:** the panel-count check and the insert are not atomic, so parallel POSTs can exceed 3 (capped by the 10-per-subscriber rate limit). Both are reported only; they live in the same area as #906 (one writer).
  - **Madrid hypothesis (#901 review note 1): REFUTED** by Sofia. The touch controls stay mounted during travel; the intro runs only at mount; the finale opens from a spot panel, which has already cleared input (`app/madrid-infectada/World3D.tsx:104, :959`; `MadridGame.tsx:209, :270, :305`). No repair needed.
  - **G0b, MEDIUM, FIXED in this PR.** Since the owner's 12-03 free plan, lessons 41, 36 and 210 are PRO, but `grammar-free/41.mp3` and all 40 `escucha-3d-libre` clips were served unencrypted.
    - 41.mp3 moved to the protected `grammar-classroom` prefix. The owned-lesson audio rule (`worker/index.ts:440`) already covers that path.
    - Of the 40 world clips, the 12 that Material ELE prints stay public: `games.mjs` `publicClips`, which equals `scripts/build-ele-free-audios.mjs` PICKS. The other 28 moved to the protected `escucha-3d` prefix, which student passes already open.
    - Both generators follow the same set. The reviewer's blocker was `scripts/generate-grammar-classroom-audio.py:25`, applied in `133f90ba`.
    - The access-policy comment edit is recorded in the grammar preservation ledger (`d29a5a63`). The first full run failed 3 conversation-batch preservation tests on that edit, and the ledger entry fixed them.
    - Tests: `tests/material-ele-audios.test.mjs` adds 2 tests, which fail on main (the reviewer ran them: 1 pass, 2 fail) and pass here. `tests/teacher-access.test.mjs` adds Worker statuses (403 for the moved clips, 200 for the samples). Paths are updated in 5 other tests.
    - **Code review (Alejandro, fresh agent, at `f523f906`): APPROVE WITH CHANGES, 1 blocker (above), applied.** Notes, not applied:
      - (a) `grammar-free/40.mp3` stays public. That is justified, because the hub section renders today (`free` = [239]). But its copy calls 40 "the free nouns classroom" and links the now-PRO `/la-fabrica-de-los-nombres`; this needs a copy follow-up.
      - (b) `scripts/ale-voice-class-clips.mjs:30, :42` still label usa/mexico "FREE". Fixed in the comments; the `free` flag only orders the recording queue and is kept.
  - **CI and deploy health (VERIFIED, runs API, 125 runs since 12-24 03:00Z):** Deploy Production 23 success / 0 failure; Deploy Staging 23 / 0; Production Smoke Monitor 20 / 0; Escucha 3D audio 10 / 0; CI + Auto Merge 22 success, 6 failure, 1 cancelled, 20 skipped. All failures and the cancellation are on non-board feature branches (`claude/project-thread-73dwxg`, `claude/clasica-diaria-20261230`, `claude/project-thread-shpgwv`, `claude/project-thread-hthpqw`), none on `main`. The Cloudflare connector was not used.
  - **Checks (local, Linux):** full `npm test` at `d29a5a63` (full history, fresh `npm ci`, `SPANISHCUE_TEST_WORKER_TIMEOUT_MS=180000`): exit 0, **2,819 pass, 0 fail, 0 todo** across 53 test runs, including the new Worker test. A first run at `f523f906` stopped with 3 conversation-batch preservation failures (the unrecorded access-policy comment edit), fixed in `d29a5a63`. `npx tsc --noEmit`: 4 errors, the same files as on main, none changed here. `git diff --check` clean. Lint not run (path and data changes, plus tests). Changed-URL smoke: the proxy refuses spanishcue.com, as in every run since 12-16.
  - **Release:** pipeline check at 02:38:17Z: no workflow run in progress or queued, no `automation/merge-lock`, main `afc8625f`, PR `clean`; then marked ready at 02:38:46Z, after the full suite passed and the review was resolved. **CI race:** the ready event's run (52887846568, head `7ae7310d`) was cancelled by the concurrency group when the run for the `8e5dc8e8` push started, and that run was skipped (52887846848) because its payload still said draft. So no `verify` ran. The next real commit (review note (b), comments only) restarted CI. Lesson: push first, wait for the push run to register, then mark ready. The merge, staging and production facts are written by the **Fri 01-01 run** (W52 rule), which must check that they exist. Anyone who can reach spanishcue.com: an anonymous GET of `/audio/grammar-classroom/41.mp3` and `/audio/escucha-3d/usa-a0-florida.mp3` should give 403, and `/audio/escucha-3d-libre/usa-a1-florida.mp3` 200. Nothing goes in PUBLISHED.md (a security repair).
  - **Next action:**
    1. Owner: decide #906 (S1). If approved, mark it ready; it is the only auth-area PR. Then S2/S3 as a small follow-up in the same area.
    2. Check this PR's merge, staging and production facts (the Fri 01-01 run writes them).
    3. Fri 01-01: 3D unit + W01 assessment (the fallback repair is W01 item 5, A1 lint Phase 2).
    4. Thu 01-07: BD-005 step A or BD-011 implementation (one item); G0b note (a) copy.
    5. Owner list items 1–7, R5 first, now with S1 ahead of them.
- **2026-12-30 (Wednesday 3D routine): NO new 3D world or level. W01 item 1 remainder, NB5 in the last two worlds plus #889 review note (1), is a code repair in PR #901** (branch `claude/board-wed-nb5-20261230`, base main `42704d73`). Run-start marker `docs/board/runs/2026-12-30-wednesday.md` pushed at about 02:10Z. Subscription usage: **UNKNOWN**.
  - **#900 release facts (VERIFIED, pulls and runs API; owed by this run under the W52 rule):** #900 merged 12-29 03:04:36Z as **`42704d73`** (PR head `624dd9b0`). CI + Auto Merge 52434400196 success; staging [52438079828](https://github.com/agnremote-code/spanishcue-web/actions/runs/52438079828) success; production [52438751650](https://github.com/agnremote-code/spanishcue-web/actions/runs/52438751650) success. Production Smoke Monitor runs 52546399800 and 52637127305 (for `42704d73`) were also green. **main = production = `42704d73` at run start.** #890 was already on main (`6ede04ff`, 12-29 entry).
  - **Why no unit (VERIFIED):** every 3D backlog item is still blocked. Taller (#510) is held by R5 (Codex #209 is still open), B4 and B5; Ascensor (#282) is held by R4. A new world cannot pass §9.2 while the STT workflow is blocked. The weekly unit count is unchanged.
  - **Board:** the facilitator did Sofia's implementer role. One fresh subagent as Alejandro did the code review in its own worktree, following the 12-28 lesson. Martin was not convened, because no content changed. The executives did not message each other, so there is no transcript.
  - **Repair:**
    - (a) NB5 in `sabado-en-el-mercado` and `navidad-calle-de-la-estrella`: `clear()` now also sets `touchNitro.on = false`, the same one-line port as #836, #875 and #889. **No world with `touchNitro` is missing the fix now** (VERIFIED: `grep -L "touchNitro.on = false" $(grep -l touchNitro app/*/World3D.tsx)` prints nothing).
    - (b) #889 review note (1): in `gimnasio-la-estacion` and `nochevieja-cuenta-atras-2027`, the clear effect also fires on `props.finale`. The finale unmounts the touch controls, and closing it returns to free play, so a Nitro button held into the finale kept sprinting afterwards.
    - **Tests:** one fail-on-main test per world, in that world's existing test file. The reviewer VERIFIED it: against main's `app/`, 52 pass and 4 fail (exactly the 4 NB5 tests); with the branch, 56/56 pass.
    - **Rule-3 and open-PR check (VERIFIED):** the last non-board commits were 12-21 12:18Z (sabado) and 12-22 00:21Z (navidad). Since 12-20, gimnasio and nochevieja have only the board's `3eb71eb6`. None of the 12 open PRs touches these 8 files.
    - **Code review (Alejandro, fresh agent, at `f064f202`): APPROVE, 0 blockers.** Optional notes, not applied:
      - (1) `madrid-infectada`: its clear effect watches only `paused || spotOpen`, while `free` also depends on `cinematic` and `travel` (`World3D.tsx:588`), so the same stuck Nitro may happen there (HYPOTHESIS).
      - (2) `primer-dia-de-rebajas` is not affected (`finale={false}` always, VERIFIED).
  - **Checks (local, Linux):** full `npm test` at `f064f202` code (full history, `SPANISHCUE_TEST_WORKER_TIMEOUT_MS=180000`): exit 0, **2,803 pass, 0 fail, 0 todo** across 52 test runs. The first attempt in the shallow clone stopped at `check-english-copy.mjs` (`git ls-tree 43e4b3eb…`: not a tree object). After `git fetch --unshallow`, the suite was re-run. `npx tsc --noEmit`: 4 errors, the same 4 as on main, none in the changed files. `git diff --check` clean. Lint not run (one-line changes inside existing functions, plus tests).
  - **Release of #901:** pipeline check at 02:30:01Z: no workflow run in progress or queued, no `automation/merge-lock`, main `42704d73`, PR `clean`. It was marked ready after the suite passed and the review was resolved. Its merge, staging and production facts are written by the **Thu 12-31 run** (W52 rule), which must check that they exist. Changed-URL smoke: not possible from the sandbox (the proxy has refused spanishcue.com in every run since 12-16). The fix changes touch input, so it needs a real touch device anyway (HYPOTHESIS). Nothing goes in PUBLISHED.md, because this is a code repair.
  - **Next action:**
    1. Check #901's merge, staging and production facts. If it is still open, run the pipeline check and handle it.
    2. Thu 12-31: G0b (W01 item 3); BD-011 implementation if time remains; review note (1), the madrid-infectada check, as a small verified repair if confirmed.
    3. Fri 01-01: 3D unit + W01 assessment. W01 item 5 (A1 lint Phase 2) is the fallback repair if no world is unblocked.
    4. Owner list items 1–7, R5 first.
- **2026-12-29 (Tuesday SEO routine): PR #900** (branch `claude/board-tue-seo-20261229`, base main `6dc2add5`). Run-start marker `docs/board/runs/2026-12-29-tuesday.md` pushed at 02:10Z. Subscription usage: **UNKNOWN**.
  - **W01 item 0, #889 records (VERIFIED, runs and pulls API):** #889 merged 12-28 02:56:53Z as `c1412b29`; staging 52213194438 and production 52213785653 both success. Its records PR **#890** (docs only, non-draft) had not merged: CI + Auto Merge run 52214976595 `verify` passed, but the `merge` job was **cancelled after its "Check out exact PR head" step hung for 60 min** (03:25:53Z → 04:25:56Z; no other step ran; lock released). Codex/other PR #891's run 52222151238 was cancelled the same way at about the same time (not touched). Pipeline check at about 02:10Z: no workflow in progress or queued, no `automation/merge-lock`. The facilitator **re-ran the failed job** (rerun-failed-jobs, attempt 2); at about 02:20Z it had reached "Reverify against current main". **Outcome (VERIFIED):** the re-run succeeded and **#890 merged 12-29 02:25:17Z as `6ede04ff`**; staging 52432926390 success; **production 52433594516 success** (started 02:30:30Z). main = production = `6ede04ff` at that point.
  - **Board:** the facilitator pulled the data and wrote the evidence file. Three fresh subagents (Sofia, Alejandro, Martin) voted on BD-011 independently, then answered the one objection round. A fresh agent as Alejandro checked the evidence file against the raw pulls with his own script: **APPROVE WITH CHANGES**, every number correct; two missing 12-25 comparison values (1,848 impressions; 36 of 73 zero-click) and #894 added, all applied. The agents did not message each other; their reports are verbatim in [transcripts/2026-12-29-tuesday-seo.md](transcripts/2026-12-29-tuesday-seo.md).
  - **W01 item 6 DONE (light, method-only):** [evidence/2026-12-29-search-console.md](evidence/2026-12-29-search-console.md), data through **12-27**.
    - 28 days 11-30..12-27: **2,380 clicks / 130,633 impressions / position 16.34**. First complete W52 (12-21..12-27): **385 / 23,943 / 17.95** (W51 930 / 38,356 / 13.29). Holiday data, not read as an effect.
    - **`/conjugacion/` is included again**: the unfiltered page pull returned inline (2,602 rows, about 300 KB), so the 12-25 exclusion (forced by Windsor's 1 MB inline limit and the refused download host) was not needed. Why it fitted is HYPOTHESIS (967 `/conjugacion/` URLs with impressions vs 1,076 on 12-22). `/conjugacion/` is 41–48% of daily impressions in W52 (56–69% on 12-07..12-17), so site position keeps being read split.
    - BD-007 level pages: **75 pages, 192 clicks, 1,707 impressions, position 8.84** (8% of clicks). 3D formatos pages: 5 URLs, 1 click / 13 impressions (gap unchanged).
    - Indexed count UNKNOWN (R1). **No implementation:** the Material ELE stream changed `/material-ele` on 12-28 (#894, #897–#899), so linking changes there are a rule-3 conflict until 01-04.
  - **W01 item 2 DONE: [BOARD-DECISION-011](decisions/BOARD-DECISION-011-retire-frozen-preservation-tests.md) ADOPTED and LOCKED, Option A′ (3–0 APPROVE WITH CHANGES; objection round: no objections).**
    - Changes applied from the votes: `:71` holds **two** freezes (catalog hash and `app/access-policy.ts` vs `2b48f28b`), both removed; also removed are the `:66` `LegacyLesson.tsx` byte equality and test 2 (`:22`), so the kept file reads no git history; the merge bar is a CI run with the files wired; fixtures cleanup is a later follow-up.
    - Evidence corrections (V, voters): in a shallow clone `wave3-grammar-interaction` is 11/2, not 12/1; the 138-commit count and the 13/13 probe are unreproduced (H).
    - Implementation is a small PR, Sofia → Alejandro (code): remove unused imports, run lint; open-PR check on `package.json` first (#556, #257 hold it).
  - **Release of #900:** pipeline check at about 02:37Z: no `automation/merge-lock`, no workflow run in progress or queued, the other non-draft PRs (#209, #257, #275, #283, #324, #556, #756, #891) idle; then marked ready after the evidence review was resolved. Its merge, staging and production facts are written by the **Wed 12-30 run** (W52 rule: the run that defers names who writes them), which must check they exist.
  - **Owed smokes:** still owed; the proxy refuses spanishcue.com (`connect_rejected, HTTP 403`, about 02:20Z).
  - **Checks:** docs only; `git diff --check` clean. No `npm test` (no code).
  - **Next action:**
    1. If #890 or this PR is still open at the next run, run the pipeline check and mark/merge it (docs only). If #890's re-run failed again in checkout, record it as a CI-infrastructure incident (two hung checkouts) and retry once.
    2. Wed 12-30: W01 item 1 remainder (NB5 for `sabado-en-el-mercado` and `navidad-calle-de-la-estrella`, after the rule-3 re-check), then item 5 (A1 lint Phase 2) if time remains.
    3. Thu 12-31: G0b (item 3); BD-011 implementation only if time remains.
    4. Owner list items 1–7, R5 first.
- **2026-12-28 (Monday 3D routine): NO new 3D world or level. W01 item 1, NB5 batch 2, is a code repair in PR #889** (branch `claude/board-mon-nb5-20261228`, base main `171d7967`). Run-start marker `docs/board/runs/2026-12-28-monday.md` pushed at 02:08Z. Subscription usage: **UNKNOWN**.
  - **W01 item 0 (VERIFIED, pulls API):** #885 (`db833979`) and its records PR #886 (merged 12-25 03:37:53Z as `b5e1d144`) are on main. #861's release facts are already in the 12-25 entry (`d31ad972`, production 50958083259). No board PR was open and red.
  - **Why no unit (VERIFIED):** every 3D backlog item is still blocked. Taller (#510) is held by R5 (Codex #209 is still open, last updated 10-16), B4 and B5. Ascensor (#282) is held by R4. A new world cannot pass §9.2 while the STT workflow is blocked. The weekly unit count is unchanged.
  - **Board:** the facilitator did Sofia's implementer role, as recorded under the W52 rule. One fresh subagent as Alejandro reviewed the code. Martin was not convened because no content changed. The executives did not message each other, so there is no transcript.
  - **Repair:** in 19 worlds, `clear()` in `app/<world>/World3D.tsx` now also sets `touchNitro.on = false`. This is the same one-line port as #836 and #875. The worlds: el-consorcio, el-mundo-en-blanco, el-tren-de-las-2340, estudio-de-tatuajes, gimnasio-la-estacion, hr-crisis, la-boda, la-casa-del-reality, la-vendimia, lluvia-de-estrellas, marketing-de-casinos, mas-alla, mundo-3d, noche-de-los-museos, nochevieja-cuenta-atras-2027, objetos-perdidos, refugio-de-montana, ultimo-crucero and vuelo-cancelado.
    - **Tests:** one fail-on-main test per world, appended to that world's existing test file (`mundo-3d` in `tests/paises-3d.test.mjs`, `marketing-de-casinos` in `tests/casino-marketing-b1.test.mjs`). With the fix, 19 pass; with main's `app/` files, 19 fail. `package.json` is not touched, because open PRs #556 and #257 hold it.
    - **Selection (rule 3 and the open-PR check, VERIFIED):** no open PR touches any of the 19 `World3D.tsx` or test files. Since 12-21 02:05Z the only commit to these folders is the board's own La casa repair (`15dcb0bf`). **Skipped:** `sabado-en-el-mercado` (its last non-board commit was 12-21 12:18Z, so it is eligible from 12-28 12:18Z) and `navidad-calle-de-la-estrella` (eligible from 12-29 00:21Z). The reviewer confirmed that these two are the only unfixed `touchNitro` worlds left.
    - **Code review (Alejandro, fresh agent, at `3eb71eb6`): APPROVE, 0 blockers.** The reviewer re-ran the fail-on-main check (19 fail, then 19 pass) and ran the 19 test files in full (321/321 pass). Optional notes, not applied:
      - (1) In gimnasio and nochevieja, the finale hides the controls without calling `clear()`. It is reachable only by holding Nitro while tapping the manual finale button (a two-finger touch). Possible follow-up: add `props.finale` to the effect.
      - (2) The two skipped worlds still have the bug.
      - (3) Opening a list or map now also drops Nitro, the same as the keyboard.
      - (4) The source-regex tests are brittle, as in #836 and #875.
  - **Checks (local, Linux):** full `npm test` at `3eb71eb6` (full history, `SPANISHCUE_TEST_WORKER_TIMEOUT_MS=180000`): exit 0, **2,757 pass, 0 fail, 0 todo** across 51 test runs. `git diff --check` clean. `tsc --noEmit` and lint were not run (a one-line change inside an existing function, plus tests).
  - **Release of #889 (VERIFIED, runs and pulls API):**
    - Pipeline check at 02:25:44Z: no `automation/merge-lock`, no workflow run in progress or queued, and main `171d7967`. The other non-draft PRs (#209, #257, #275, #283, #324, #556, #756) are non-board and idle; the PR was `clean`. Marked ready at 02:25:45Z, after the full suite passed and the review was resolved.
    - Process slip, fixed before release: the reviewer's read-only `git checkout 3eb71eb6` left the facilitator's checkout detached, so the STATUS commit `a0dc62f5` first went nowhere. The branch was fast-forwarded and pushed before the PR was marked ready. Next time, give a reviewer its own worktree.
    - CI + Auto Merge [52209402502](https://github.com/agnremote-code/spanishcue-web/actions/runs/52209402502) succeeded. Merged at 02:56:53Z as **`c1412b29`**; its tree is identical to PR head `a0dc62f5`.
    - Staging [52213194438](https://github.com/agnremote-code/spanishcue-web/actions/runs/52213194438) succeeded.
    - Production [52213785653](https://github.com/agnremote-code/spanishcue-web/actions/runs/52213785653) (job 161463556478) succeeded: "Deploy production Worker" finished 03:07:22Z, "Production smoke" passed 03:07:49Z, and the rollback was skipped. **main = production = `c1412b29`.**
    - **Changed-URL smoke not done:** the proxy refuses spanishcue.com (`connect_rejected, HTTP 403`, 03:09Z). The fix changes touch input, so a page load would not show it anyway; it needs a real touch device (HYPOTHESIS). Nothing goes in PUBLISHED.md, because this is a code repair, not a lesson or level.
    - Records: this docs-only PR #890 from `claude/board-mon-records-20261228`. A fresh agent as Alejandro checked it against the REST API: APPROVE WITH CHANGES (#886 merged at 03:37:53Z, not :52Z), applied.
  - **Next action:**
    0. If this records PR is still a draft at the next run, run the pipeline check and mark it ready (docs only).
    1. NB5 for the last two worlds, `sabado-en-el-mercado` (eligible from 12-28 12:18Z) and `navidad-calle-de-la-estrella` (from 12-29 00:21Z): first action of Wed 12-30, after the rule-3 re-check. Review note (1) (`props.finale` in gimnasio and nochevieja) goes in that same small PR if time allows.
    2. Tue 12-29: W01 items 2 (BD-011 vote) and 6 (light SEO read).
    3. Owner list items 1–7, R5 first.
- **2026-12-25 (Friday 3D + W52 assessment routine): PR #885** (branch `claude/board-friday-2026-W52`, base main `6c14408e`). Run-start marker `docs/board/runs/2026-12-25-friday.md` pushed at 02:11Z. Thu 12-24 records are on main (#883, `50f709a2`). No board PR was open and red; no `automation/merge-lock`. At run start main = production = `6c14408e` (production run 51598782369). Subscription usage: **UNKNOWN**.
  - **Board:** convened as fresh subagents. Martin authored the repair; a separate fresh agent as Alejandro did the G4; a third fresh agent as Alejandro wrote the W52 assessment from the facilitator's facts sheet. Sofia was not convened (no build work). The executives did not message each other, so there is no transcript.
  - **Unit: gated repair, «La casa del reality» A1** (W51 §6 item 4). LQG file: [la-casa-repair-a1-c2-20261225.md](../audits/la-casa-repair-a1-c2-20261225.md); strings: [content/la-casa-a1-repair-20261225.md](content/la-casa-a1-repair-20261225.md).
    - Level file: the `pasillo` student option «¿tú eras feliz cuando ganaste?» → «¿tú eres feliz con el dinero del premio?» (and Chelo's reply in the present); `espejo` talk «¿Qué trabajo dejarías…?» → «¿Qué trabajo quieres dejar un día para hacer algo que te gusta?» (12-02 audit C2).
    - Listening `open[].q`/`model` only (no `lines`, no audio rebuild): `patrocinador` ×2 (B1 idiom «se te queda», «aunque sea gratis») and `prueba` «aguantas haciendo» (W51 G4 N3).
    - a1-lint baseline: la-casa level file P 2 → 0; total **P 124, R 540** (was 126/540).
    - New fail-on-main test (18/18 on the branch, 17/1 on main); hardened after the G4 (note N2) in `f972f229`.
    - **G4 (fresh agent as Alejandro, at `15dcb0bf`): APPROVE, 0 blockers.** N1 optional («Creo que no la usa»), not applied; N4 «Galletas Lulú» not checked against real brands.
    - Logged, not fixed: `prueba` talk «¿Qué deporte cansado haces o te gustaría hacer?» (`a1.mjs:227`; exact-string exemption in the test); C3; 8 older site repeats (the checker gives 8 on main `6c14408e`, not the 6 of 12-18).
  - **W52 assessment:** [assessments/2026-W52.md](assessments/2026-W52.md); facts in [evidence/2026-12-25-w52-facts.md](evidence/2026-12-25-w52-facts.md); Search Console in [evidence/2026-12-25-search-console.md](evidence/2026-12-25-search-console.md) (data through 12-23: 28 days 2,340 clicks / 131,339 impressions / position 16.14; level pages 73, 207 clicks, position 8.75; 3D worlds 0 clicks; indexed count UNKNOWN, R1).
  - **#861 release facts (missing since 12-22, VERIFIED now):** merged 12-22 02:47:53Z as `d31ad972`; Deploy Production 50958083259 success.
  - **NEW (non-board):** «Sábado en el mercado», id 612 (#859, 12-21; STATUS 12-23 said 611, the catalog says 612 at `app/lesson-catalog.ts:187`), `featured:true`, A0–C2, no LQG file. **Ungated featured multi-level 3D worlds: 19.**
  - **Checks (local, Linux):** full `npm test` (full history, fresh `npm ci`, `SPANISHCUE_TEST_WORKER_TIMEOUT_MS=180000`) started at `15dcb0bf`: exit 0, **2,733 pass, 0 fail, 0 todo** across 51 test runs; English copy UNCHANGED. Later commits changed only the La casa test (re-run 18/18; 17/1 against main's content) and docs. `check-la-casa-del-reality.mjs A1` 8 = 8 on main; `check-escucha-3d.mjs reality A1` OK; `git diff --check` clean. `tsc`/lint not run (strings, a test and docs).
  - **Release of #885 (VERIFIED, runs and pulls API):**
    - Pipeline check at 02:31:13Z: no `automation/merge-lock`, no workflow run in progress or queued, main `6c14408e`; the other non-draft PRs (#209, #257, #275, #283, #324, #556, #756) non-board and idle; PR `clean`. Marked ready at 02:31:33Z (timeline API), after the full suite and the G4 APPROVE.
    - CI + Auto Merge [51709936244](https://github.com/agnremote-code/spanishcue-web/actions/runs/51709936244) succeeded. Merged at 03:00:00Z as **`db833979`**; its tree is identical to PR head `bd7d6454`.
    - Staging [51713491234](https://github.com/agnremote-code/spanishcue-web/actions/runs/51713491234) succeeded.
    - Production [51714171573](https://github.com/agnremote-code/spanishcue-web/actions/runs/51714171573) (job 159865125826) succeeded: "Deploy production Worker" 03:08:56Z, "Production smoke" passed 03:09:30Z, rollback skipped. **main = production = `db833979`.**
    - The PRO route was not smoked on its own: the proxy refuses spanishcue.com (`connect_rejected, HTTP 403`, about 03:10Z). PUBLISHED.md lists the repair under "Pending verification".
    - Records: this docs-only PR #886 from `claude/board-friday-records-20261225`. A fresh agent as Alejandro checked it against the REST API: APPROVE WITH CHANGES (ready time 02:31:33Z, not :34Z), applied.
  - **Next action:** (1) If this records PR is still a draft at the next run, run the pipeline check and mark it ready (docs only). (2) 2027-W01 plan in [assessments/2026-W52.md](assessments/2026-W52.md) §6. (3) Owner list items 1–7, R5 first, plus G1.
- **2026-12-24 (Thursday reliability routine): PR #882** (branch `claude/board-thu-review-20261224`, base main `6ab024ff`; first commit `1849e7a7` at 02:11Z). Wed 12-23 records are on main (`claude/board-wed-records-20261223`, CI 51243439833 success, deployed in production run 51248801910 for `e6863ce1`). No board PR was open and red. Subscription usage: **UNKNOWN**.
  - **Board:** the facilitator did Sofia's implementer role. A fresh subagent as Sofia did the read-only backend audit, and a fresh subagent as Alejandro did the code review and its follow-up check. Martin was not convened, because no lesson content changed. The executives did not message each other, so there is no transcript.
  - **G0, MEDIUM, VERIFIED, FIXED in #882: PRO audio was public.** The owner's free-plan change of 12-03 (`47ee86417`) made lessons 105 «El hotel de lo imposible» and 201/202 (phonetics) PRO. But `hotel` and `phonetics` stayed in `freeAudioPrefixes` (`app/access-policy.ts:6`), so their 42 MP3s were published unencrypted (`scripts/protect-client-assets.mjs:420`) and the Worker served them to anyone (`worker/index.ts:389`).
    - Both prefixes were removed. The reviewer checked by grep that no public page, pass, gift or demo plays them.
    - The edit is in the grammar preservation ledger.
    - Regression test: `tests/phonetics-wave1-assets.test.mjs`. It fails on main and passes here.
    - The Worker test "only allowlisted free audio collections are public" (in `npm test`) now covers both prefixes as 403 and encrypted.
  - **G0b, open follow-up (Alejandro's review, VERIFIED):** two prefixes still in the allowlist also carry audio of PRO lessons. They are `grammar-free/41.mp3` (lesson 41) and the 40 `escucha-3d-libre` clips of Mexico 210 and USA 36. Only 12 of those clips are played on public pages (`app/material-ele/audios-gratis.json`). Neither prefix can simply be dropped: the clips that only the worlds use would have to move to a protected prefix first. The gap is named in the test and in the policy comment. **Next Thursday.**
  - **W52 item 3: 12 of the 15 stale test files are DONE and wired into `test:misc` (111 → 208 tests, all pass).**
    - Updated to the current product: phonetics-wave1(-assets), wave3-routes, the four syntax-lesson tests, wave2-argento, wave2-wordbank, wave3-mouth, audio-deck-wave1 and grammar-wave1-repair. Each change is explained in a code comment and its commit.
    - **What got weaker (reviewer notes 1–2, accepted):** the default Library no longer shows phonetics cards, or a Mouth Lab slide for full-access users. The old "a link exists" assertions in phonetics-wave1 and wave3-routes were therefore replaced by visitor-lock checks, which pass trivially today. This is said in the tests.
    - **Hash re-takes:**
      - wave2-wordbank: the only change since the freeze is `42d74216f`, voseo to tú (old hash = file before that commit; new hash = that commit).
      - grammar-wave1-repair: the data changed only through `62b1b9a28` («acá» → «aquí»). The facilitator rendered all 7 worlds at `ad427aab9` and at HEAD and diffed them. The visible text is identical apart from that word, and the only markup change is the brand monogram (SVG → WebP `<img>`, `bdf3cb7d4`).
    - `audio-deck-wave1`: the later seek, end and source-change assertions now run and pass, confirming the 12-17 HYPOTHESIS.
  - **The other 3 files: [BOARD-DECISION-011](decisions/BOARD-DECISION-011-retire-frozen-preservation-tests.md) DRAFT, not voted.** It proposes removing only the frozen byte assertions:
    - `wave3-grammar-interaction` would pass 13/13 without its whole-catalog hash line (the catalog has changed in 138 commits since that freeze);
    - `wave2-preservation` keeps its access test (ARGENTO 16 updated to PRO in #882);
    - `wave3-preservation` is all freezes.
    - The vote is still owed. The commit message of `acce0064a` says "no test or assertion removed". That is true for the three preservation files, but #882 does replace positive assertions in two other tests (see above).
  - **W52 item 7 (BD-005 step A): NOT DONE, moved to 2027-W01 Thu.** No open PR holds its files (VERIFIED, file lists of all 11 open PRs). The reason is capacity: step A changes owner-key reads across about 9 teacher-data files and needs its own review. It is not a file hold.
  - **Audit (Sofia, read-only, `a457c565..6ab024ff`, 167 commits). No HIGH finding.** The main new server surface is the 7-day email trial.
    - **G1, MEDIUM, VERIFIED, owner decision, not fixed.** `POST /api/newsletter` with any unverified address sets `__Host-sc-prueba` at once, which opens all PRO content for 7 days (`app/api/newsletter/route.ts:35-42`, `app/newsletter/server.ts:171-178`, `worker/index.ts:405-409`). The only brakes are a cookie the browser already holds and the per-IP rate limit, so a new address plus cleared cookies gives a new window. This matches the owner's wording («Quien deja su email… abre todo 7 días»). Option: set the cookie only from `/api/prueba/abrir` (the mailed link).
    - **G2, LOW, VERIFIED.** A third party can use up a teacher's account trial by signing up their email first (`db/trial.ts:31-36`).
    - **G3, LOW, HYPOTHESIS.** A teacher whose only trial is the email cookie issues student passes that open nothing (`worker/index.ts:405-409` vs `app/jugar/student-pass.ts:47-48`).
    - **G4, LOW, VERIFIED.** `app/api/billing/checkout-exit/route.ts:21-22` returns a raw 500 on a D1 error (analytics only). Billing area, rule 6 (#360 and #283 are open): report only.
    - F1–F5 unchanged. **F6 resolved** (the mailto line is gone).
    - Checked clean: header stripping (now also the trial headers), HMAC trial cookie, admin owner gate, bound SQL, additive grant writes, checkout guards, the redirect in `/api/prueba/abrir`.
  - **CI and deploy health (VERIFIED, runs API, 198 runs since 12-17 03:00Z):** Deploy Production 41 success / 0 failure; Deploy Staging 40 / 0; Production Smoke Monitor 22 / 0; CI + Auto Merge 40 success, 13 failure, 5 cancelled, 26 skipped, none of the failures on `main`; Escucha 3D audio 10 success, 1 failure (non-board branch `claude/escucha-3d-sabado-en-el-mercado`, 12-21). At run start, main = production = `6ab024ff` (production run 51306477670).
  - **Paddle: the silence has ended (VERIFIED).** Smoke 51457463192 (12-23 22:51Z) shows `lastEventAt` `1797681052` = 2026-12-19 11:50:52Z. Owner list item 3 is updated.
  - **Checks (local, Linux):** full `npm test` (fresh `npm ci`, full history, `SPANISHCUE_TEST_WORKER_TIMEOUT_MS=180000`) at `acce0064a`: exit 0, **2,732 pass, 0 fail, 0 todo**. Commit `26e5fd607` (test wording and a policy comment only) landed while it ran; its four affected files were re-run: 21/21. `git diff --check` is clean. `tsc --noEmit` and lint were not run (a one-line `Set` change, plus tests and docs).
  - **Code review (Alejandro, fresh agent): APPROVE WITH CHANGES, 1 blocker.** The blocker: the test called the remaining allowlist "reviewed" (G0b). It was applied in `26e5fd607`. **Follow-up check: RESOLVED.**
  - **Release of #882 (VERIFIED, runs and pulls API):**
    - Pipeline check at about 02:32Z: no `automation/merge-lock`, no workflow run in progress, main unchanged at `6ab024ff`; the open non-draft PRs (#209, #257, #275, #283, #324, #556, #756) are non-board and idle; PR `clean`. Marked ready at 02:32:31Z, after the full suite and the review RESOLVED.
    - CI + Auto Merge [51492357807](https://github.com/agnremote-code/spanishcue-web/actions/runs/51492357807): `verify` and `merge` succeeded. Merged at 03:05:56Z as **`e9c958c8`**; its tree equals PR head `a9b30951` for app, tests, package.json and docs.
    - Staging [51497325274](https://github.com/agnremote-code/spanishcue-web/actions/runs/51497325274) succeeded.
    - Production [51498157487](https://github.com/agnremote-code/spanishcue-web/actions/runs/51498157487) (job 159149998886) succeeded: "Deploy production Worker" 03:18:30Z, "Production smoke" passed 03:19:06Z, rollback skipped. **main = production = `e9c958c8`.** Its smoke still shows Paddle `lastEventAt` 2026-12-19 11:50:52Z.
    - **Changed-URL smoke not done:** the proxy refuses spanishcue.com (`connect_rejected, HTTP 403`, about 03:20Z) for `/audio/hotel/el-armario.mp3` and `/audio/phonetics/casa.mp3`. The CI Worker test asserts 403 and encryption for both prefixes. Copies already cached by browsers or third parties cannot be recalled (HYPOTHESIS). Nothing goes in PUBLISHED.md (a security repair, not a lesson).
    - Records: this docs-only PR from `claude/board-thu-records-20261224`.
  - **Next action:**
    1. If this records PR is still a draft at the next run, run the pipeline check and mark it ready (docs only). Anyone who can reach spanishcue.com: an anonymous HEAD of `/audio/hotel/el-armario.mp3` should return 403.
    2. BD-011 vote (Sofia, Alejandro, Martin), then remove the frozen assertions.
    3. G0b next Thursday. BD-005 step A in 2027-W01 Thu. F3 later.
    4. Owner: G1 (email-trial policy), plus owner list items 1–7, R5 first.
- **2026-12-23 (Wednesday 3D routine): NO new 3D world or level. W52 item 2, NB5 batch 1, is a code repair in PR #875** (branch `claude/board-wed-nb5-20261223`, base main `a5df16b6`). Tue 12-22 records are on main (#861 merged as `d31ad972`, VERIFIED, pulls API). No board PR was open and red. Subscription usage: **UNKNOWN**.
  - **Why no unit (VERIFIED):** every 3D backlog item is still blocked. Taller (#510) is held by R5 (Codex #209 still open, last updated 10-16), B4 and B5. Ascensor (#282) is held by R4. A new world cannot pass §9.2 (BOARD-DECISION-006 needs the STT workflow, which R5 blocks). The weekly unit count is unchanged.
  - **Board:** the facilitator did Sofia's implementer role, as recorded under the W52 rule. One fresh subagent as Alejandro reviewed the code. Martin was not convened because no content changed. The executives did not message each other, so there is no transcript.
  - **Repair:** `app/madrid-infectada/World3D.tsx:299` `clear()` now also sets `touchNitro.on = false`.
    - Bug path (VERIFIED by the reviewer): the touch controls render only while `!spotOpen && !intro && !finale && !paused` (`:959`). When a scene opens or the game pauses, the Nitro button unmounts and its `pointerup` is lost, so `nitro = input.nitro || touchNitro.on` (`:594`) keeps the player sprinting after the scene closes.
    - Test appended to `tests/madrid-infectada.test.mjs`. It fails on main (13 pass, 1 fail) and passes here (14/14; the GPU test also passes).
    - **Code review (Alejandro, fresh agent): APPROVE**, 0 blockers. Optional note, not applied: add `|| props.finale` to the effect at `:104`. The reviewer found the intro/finale path is not reachable with Nitro held: the finale starts from an open scene (`MadridGame.tsx:270`), and movement is blocked during cinematics (`:587-588`).
  - **Batch selection under the W52 item 2 rule (no open PR, and no non-board change in the last 7 days), VERIFIED:** 22 worlds still had the unfixed `clear()`: the 21 listed on 12-16, plus the new non-board `sabado-en-el-mercado` (611). No open PR touches any of their `World3D.tsx` or test files. Only `madrid-infectada` passes the 7-day rule. **Skipped:**
    - 19 worlds were changed by non-board #844 (WebGL context-loss fallback, merged 12-18 04:09Z): el-consorcio, el-mundo-en-blanco, el-tren-de-las-2340, estudio-de-tatuajes, gimnasio-la-estacion, hr-crisis, la-boda, la-casa-del-reality, la-vendimia, lluvia-de-estrellas, marketing-de-casinos, mas-alla, mundo-3d, noche-de-los-museos, nochevieja-cuenta-atras-2027, objetos-perdidos, refugio-de-montana, ultimo-crucero, vuelo-cancelado. They become eligible from 12-25 04:09Z.
    - `navidad-calle-de-la-estrella` (#844, plus a non-board commit on 12-22) becomes eligible from 12-29.
    - `sabado-en-el-mercado` (non-board commits on 12-21) becomes eligible from 12-28.
  - **Checks (local, Linux):** full `npm test` (fresh `npm ci`, full history, `SPANISHCUE_TEST_WORKER_TIMEOUT_MS=180000`) at `f3d89be1`: exit 0, **2,626 pass, 0 fail, 0 todo** across 51 test runs. `git diff --check` clean. `tsc --noEmit` not run (one-line change inside an existing function).
  - **Release of #875 (VERIFIED, runs and pulls API):**
    - Pipeline check at 02:36Z: two non-board CI + Auto Merge runs were in progress (#874, then `claude/peter-mejoras-ejercicios`), and each held `automation/merge-lock` in turn. The board waited and did not take the lock. At 03:21Z the pipeline was idle with no lock, and main was `dc5c0cf4`; no merged change touched the Madrid files. The other open non-draft PRs (#209, #257, #275, #283, #324, #556, #756) are non-board and idle. Marked ready at 03:25:05Z (timeline API), after the full suite passed and the review was resolved.
    - CI + Auto Merge [51237401058](https://github.com/agnremote-code/spanishcue-web/actions/runs/51237401058) succeeded. Merged at 03:50:59Z as **`d3acdd60`**; its Madrid files are identical to PR head `b3b3bff6`.
    - Staging [51241455753](https://github.com/agnremote-code/spanishcue-web/actions/runs/51241455753) succeeded.
    - Production [51242355631](https://github.com/agnremote-code/spanishcue-web/actions/runs/51242355631) (job 158281633254) succeeded. The Worker was deployed by 04:01:29Z, "Production smoke" passed at 04:02:02Z, and the rollback was skipped. **main = production = `d3acdd60`.**
    - **Changed-URL smoke not done:** the proxy refuses spanishcue.com (`connect_rejected, HTTP 403`, about 04:03Z). The fix changes touch input, so a page load would not show it anyway; it needs a real touch device (HYPOTHESIS). Nothing goes in PUBLISHED.md, because this is a code repair, not a lesson or level.
    - Records: this docs-only PR from `claude/board-wed-records-20261223`.
  - **Next action:**
    1. If this records PR is still a draft at the next run, run the pipeline check and mark it ready (docs only).
    2. NB5 batch 2: the 19 #844 worlds, from Mon 12-28 (after the rule-3 re-check), using the same one-line fix and a fail-on-main test per world.
    3. Thu 12-24: W52 items 3 and 7. Fri 12-25: item 4 (La casa C2) and the W52 assessment.
    4. Owner list items 1–7, R5 first.
- **2026-12-22 (Tuesday SEO routine): PR #861** (branch `claude/board-tue-seo-20261222`, base main `2d5a657e`). Run-start marker `0ae83b2b` pushed at 02:10Z. Mon 12-21 records are on main (#850, `5b15ad30`). No board PR was open and red. Subscription usage: **UNKNOWN**.
  - **Board:** convened as fresh subagents. The facilitator pulled the data. Alejandro (lead) verified every number against the raw pulls and wrote the reading; Martin drafted BOARD-DECISION-010; Sofia and Alejandro voted. The executives did not message each other, so there is no transcript. Martin did not review the evidence file this week (Alejandro did, as lead); recorded per the W52 convening rule.
  - **W52 item 5 DONE (measurement only, no targets):** [evidence/2026-12-22-search-console.md](evidence/2026-12-22-search-console.md), data through **12-20**.
    - 28 days 11-23..12-20: **2,157 clicks / 120,303 impressions / position 16.11**. First full W51: **930 / 38,356 / 13.29** (W50 820 / 40,164 / 15.79). Clicks were front-loaded (589 on 12-14..12-16, 215 on 12-18..12-20).
    - **H3 closed:** the per-section daily split shows the 12-16 low (9.24) in both `/conjugacion/` (15.70 → 9.35) and the rest of the site (11.75 → 9.02), and both reverted by 12-18. Not a single-section artefact; no decision value (Alejandro, HYPOTHESIS).
    - BD-007 level pages: **71 pages, 215 clicks, 1,954 impressions, position 8.63**; 10% of site clicks. `/descargas/material-ele-de-navidad` alone has 522 clicks (24%; seasonal, non-board).
    - Indexed count UNKNOWN (R1).
  - **Alejandro's lead reading (verbatim points, labels his):**
    - (V) The 3D worlds get almost no search exposure: `formatos/mundos-3d` + levels 4 URLs, 1 click / 11 impressions; world routes one row; landing pages about 22 impressions, 0 clicks.
    - (H) That is the one SEO gap the board owns; a future bounded test could link the 3D landings to the level-matched formatos and Comprensión auditiva level pages. No target; low demand is as likely as low discoverability.
    - (V) **No implementation this week:** every file such a change would touch was changed by other streams since 12-15 (`app/material-ele/temas.ts`, `[slug]/[tema]/[nivel]/page.tsx`, `app/sitemap.ts` on 12-21; `World3D.tsx` files 12-18), and open PRs #510, #282, #324 overlap (rules 3 and 5). Re-check in W02.
    - (H) Tue 12-29 should be a light, method-only read (holiday data); first readable normal week is likely W02 (01-05..01-11).
  - **Review:** Alejandro APPROVE WITH CHANGES on the evidence (1 blocker: the "no 3D world rows" line was wrong; plus hub labels, denominators, wording). All applied in `1d7fea28`; follow-up **RESOLVED / APPROVE**.
  - **W52 item 6 DONE: [BOARD-DECISION-010](decisions/BOARD-DECISION-010-country-a1-tense-policy.md) ADOPTED, option A (3–0): country A1 is present-only, enforced like Phase 1.**
    - Evidence (three independent recounts agree): 46 files, P 512 / R 304; 304 of 920 A1 question items contain a past form; 38 model `help` answers are in the past. No A1 objective in `a1.ts` teaches a past form.
    - Sofia and Alejandro: APPROVE WITH CHANGES; both changes applied to §5 (Phase 2 inverts `tests/a1-lint.test.mjs:26`; the new error tier is documented for country authors and each repair re-runs the rule-3 check).
    - No content or code changed. Phase 2 lint (country shape, baseline 40 → 86) is a later slot; repairs are later gated repairs, one country per slot.
    - Side finding (Martin): `cordoba.mjs:39–41` A1 `say` options use the present subjunctive. Logged, not fixed.
  - **Owed smokes:** still owed; the proxy refuses spanishcue.com (`connect_rejected, HTTP 403`, 02:10Z). The Windsor >1 MB download host (`mcp.windsor.ai`) is refused too.
  - **Checks:** docs only; `git diff --check` clean. No `npm test` (no code).
  - **Release:** see the PR #861 timeline; merge/deploy facts go in the follow-up records PR.
  - **Next action:**
    1. If #861 or its records PR is still open at the next run, run the pipeline check and mark it ready (docs only).
    2. Wed 12-23: W52 item 2 (NB5 batch).
    3. A1 lint Phase 2 (country shape per BD-010 §5): a later slot, Sofia → Alejandro.
    4. Owner list items 1–7, R5 first.
- **2026-12-21 (Monday 3D routine): PR #848** (branch `claude/board-monday-a1-lint-20261221`, base main `c76f0f4d`). Run-start marker pushed at 02:07Z. Fri 12-18 records are on main (#842 `61601cd4`, #843 `daa6bec7`). No board PR was open and red. Subscription usage: **UNKNOWN**.
  - **No 3D unit this run.** No 3D backlog item has its dependencies met: «El ascensor del cerro» (#282) is held on R4; «El taller de la greda» (#510) is held on R5 (Codex #209 still open, last updated 10-16). A new world cannot close §9.2 either (BOARD-DECISION-006 needs the STT workflow, blocked by R5). So the slot took **W52 plan item 1, A1 lint Phase 1**, which is tooling, not a unit. The weekly unit count is unchanged.
  - **Board:** the facilitator did Sofia's implementer role (recorded per the W52 rule). Two fresh subagents reviewed: one as Alejandro (code), one as Martin (rubric). The executives did not message each other, so there is no transcript.
  - **What landed in #848** (scope: [a1-lint-scope-20261216.md](../audits/a1-lint-scope-20261216.md) §3):
    - `scripts/a1-past.mjs`: the A1 past-form regex, moved out of `scripts/check-boda.mjs`. «murió» is now per-file (La boda adds it back; its `pastAtA1` behaves as before, la-boda test 14/14).
    - `scripts/a1-lint.mjs`: per-shape role maps (P production / R receptive) over 21 level files, 35 listening files and 3 HR task files at A1. **Errors:** P > 0 in a file not in the baseline; P above or below its baseline; R below its baseline; stale entries; an A1 HR rubric tag `pasado`/`condicional`/`subjuntivo` in `need`, `extra` or `must`. **Warnings:** R above its baseline, -aba candidates in P strings. `--update-baseline` only lowers. A key missing from a role map fails the test.
    - `tests/fixtures/a1-lint-baseline.json`: 40 files (15 level, 23 listening, 2 HR), **P 126, R 540**. Report this total in the weekly assessment so the baseline does not become a rubber stamp.
    - `tests/a1-lint.test.mjs` (11 tests), wired into `test:language`.
    - Countries stay out, pending W52 item 6. **No content was edited.**
  - **Deviations from the scope (both reviewers accepted them):**
    - noche-abierta P also covers `ask`, `ask2`, `followUps`, `prompts`, `reply` and `hypothetical`.
    - HR `doc.lines[].t`, `items` and `why` are R.
    - R falling below the baseline is an error, not just a warning.
    - Only an -aba warning is in place; no -ía/-é gap regexes and no forced-present check (scope §4).
  - **Reviews:**
    - **Alejandro (code): APPROVE**, no blockers. Notes 1–2 applied: a test that every unit yields strings, and known-key sets for noche and listening.
    - **Martin (rubric): APPROVE WITH CHANGES**, 3 blockers, all applied in `536e1fe8`:
      1. Check `extra` too, with an exact deny set. Three A1 HR tasks reward «pasado» as an extra today (m5-informe, m6-crisis, m6-mensaje); they are listed in `RUBRIC_EXTRA_KNOWN`, which may only shrink.
      2. Allow the phrase «se me perdió», not the word. «Rubén lo perdió» (`objetos-perdidos/levels/a1.mjs:272`, a `say` line) now counts. Applying this also exposed a `\b`-next-to-«ó» bug in the facilitator's regex, which was fixed.
      3. noche `reply` and `hypothetical` are P, and noche has a known-key set.
    - **Follow-up:** both reviewers said RESOLVED / still APPROVE. Their shared note (HR `must` sits on the level object) was applied in `9d14c5a2`.
  - **Logged, not fixed:**
    - Content: the 3 HR A1 «pasado» extras; la-vendimia lists «corté»/«vendimió» as A1 vocabulary (`a1.mjs:256,279`).
    - Content: about 95 student-voiced `'yo'` dialogue lines count as R; 2 of them hold past forms.
    - Content: noche-abierta's museo unit teaches «era»/«fue» on purpose, a policy question for the board.
    - Lint: A1 imperfects (-aba) only warn.
    - Lint: a deleted HR task leaves its `RUBRIC_EXTRA_KNOWN` entry behind silently.
    - Lint: noche `need` strings are skipped by the global SKIP list.
  - **Checks (local, Linux):**
    - Full `npm test` (full history, fresh `npm ci`, `SPANISHCUE_TEST_WORKER_TIMEOUT_MS=180000`) exited 0: **2,527 pass, 0 fail, 0 todo** across 50 runs. It started at `8cdb5e24`; the review commits changed only the lint files.
    - At head `9d14c5a2`: `npm run test:language` exit 0 (a1-lint 11/11); la-boda 14/14; eslint clean on the changed files; `git diff --check` clean. `tsc` not run (`.mjs` and JSON only).
    - **Local gotcha:** after a build, `test:language` fails locally, because the neutral-Spanish guard scans the gitignored `public/llms-full.txt` that the build generates (87 findings). CI runs `test:language` before the build, so this is local only. Moving the generated file aside makes it pass.
  - **Overlap:** `package.json` is also edited by non-board #556 and #257, but only on `test:seo`; this PR edits only `test:language`. `scripts/check-boda.mjs` had no non-board change in the last 7 days.
  - **Release (VERIFIED, pulls and runs API):**
    - Pipeline check at 02:27:06Z: no `automation/merge-lock`, no workflow run in progress or queued, main unchanged at `c76f0f4d`; the 7 other non-draft PRs (#209, #257, #275, #283, #324, #556, #756) are non-board and idle. Marked ready at 02:27:17Z, after the full suite and both reviews were resolved.
    - Merged at 02:55:09Z as **`2111aa2b`**; its tree is identical to PR head `c8544667`. CI + Auto Merge run 50714381260.
    - Staging [50717566037](https://github.com/agnremote-code/spanishcue-web/actions/runs/50717566037) succeeded.
    - Production [50718124784](https://github.com/agnremote-code/spanishcue-web/actions/runs/50718124784) succeeded (job 156503882457): Worker deploy 03:03:50–03:05:06Z, "Production smoke" passed 03:05:26–03:05:38Z, rollback skipped. **main = production = `2111aa2b`.**
    - There is no changed URL to smoke: the change is test tooling only, with nothing in the request path. Nothing goes in PUBLISHED.md, because no lesson was published.
    - Records: this follow-up docs PR from `claude/board-monday-records-20261221`.
  - **Next action:**
    1. If this records PR is still a draft at the next run, run the pipeline check and mark it ready (docs only).
    2. Tue 12-22: W52 items 5 and 6 (SEO measurement; the country-A1 decision, which decides whether the lint later covers the 46 country files).
    3. Wed 12-23: W52 item 2 (NB5 batch).
    4. A later gated HR repair: remove the 3 A1 «pasado» extras, then shrink `RUBRIC_EXTRA_KNOWN`.
    5. Owner list items 1–7, R5 first.
- **2026-12-18 (Friday 3D + W51 assessment routine): PR #842** (branch `claude/board-friday-2026-W51`, base main `f1ed8a86`). Run-start marker pushed at 02:09Z. Thu 12-17 records are on main (#841, `f1ed8a86`). No board PR was open and red. No `automation/merge-lock`. Subscription usage: **UNKNOWN**.
  - **Board:** convened as fresh subagents. Martin authored the strings (2 rounds). A separate fresh agent as Alejandro did the G4 review and its follow-up. A third fresh agent as Alejandro wrote the W51 assessment from the facilitator's facts sheet. Sofia was not convened (no build work). The facilitator relayed the G4 blocker to Martin; the executives did not message each other, so there is no transcript.
  - **Unit: gated repair, «La casa del reality» A1 listening, past-tense set** (W51 item 4). LQG file: [la-casa-repair-a1-listening-20261218.md](../audits/la-casa-repair-a1-listening-20261218.md); strings: [content/la-casa-a1-listening-repair-20261218.md](content/la-casa-a1-listening-repair-20261218.md).
    - 9 open `q`/`model` pairs in `app/escucha-3d/content/reality/a1.json`: the 8 remaining indefinido/imperfecto pairs of the 12-02 audit C1 (incl. the `pasillo` tense mismatch) and Peninsular «Hago una foto» → «Tomo una foto». Only `open[].q`/`model` changed, so no audio rebuild.
    - Regression guard: new last test in `tests/la-casa-del-reality.test.mjs`; fails on main's `a1.json` (15 hits), passes on the branch (17/17). The 12-11 test lost its dead `quería/querías/querían` allowlist entries.
    - **G4 (fresh agent as Alejandro): APPROVE WITH CHANGES, 1 blocker:** the new `veredicto` question added a site repeat (`node scripts/check-la-casa-del-reality.mjs A1` 6 → 7 problems; that checker is not in `npm test`). Martin fixed it, applied N1; the facilitator applied N2 (guard word lists). **Follow-up at `aab85e97`: RESOLVED.**
    - Logged for the next La casa A1 pass (not fixed): `patrocinador` «se te queda» (B1 idiom; model does not answer the question) and «aunque sea gratis»; `prueba` «aguantas haciendo» (possibly borderline); C2 (`levels/a1.mjs:315`, `:160`) and C3 of the 12-02 audit.
  - **W51 assessment:** [assessments/2026-W51.md](assessments/2026-W51.md); facts in [evidence/2026-12-18-w51-facts.md](evidence/2026-12-18-w51-facts.md); Search Console in [evidence/2026-12-18-search-console.md](evidence/2026-12-18-search-console.md) (data through 12-16: 28 days 1,864 clicks / 104,561 impressions / position 16.23; level-page cluster 68 pages, 224 clicks, position 8.64; indexed count UNKNOWN, R1).
  - **NEW (non-board):** «La Noche de los Museos», id 606 (#829, 12-15), `featured:true`, A0–C2, no LQG file. **Ungated featured multi-level 3D worlds: 18.**
  - **Paddle:** smoke 50167660097 (12-17 21:59Z) still shows `lastEventAt` 2026-12-11 13:49:59Z. The silence continues (owner list item 3).
  - **Checks (local, Linux):** full `npm test` started at `255847f8` (full history, fresh `npm ci`, `SPANISHCUE_TEST_WORKER_TIMEOUT_MS=180000`): exit 0, **2,518 pass, 0 fail, 0 todo** across 50 test runs. The round-2 commit landed while it ran, so the La casa test was re-run at head: 17/17. `check-escucha-3d.mjs reality A1` OK. `npm run test:language` exit 0 (Martin, round 1). `git diff --check` clean. `tsc --noEmit` not run (JSON, test and docs only).
  - **Release:** pipeline check at 02:26Z: no `automation/merge-lock`, no workflow run in progress or queued, main unchanged at `f1ed8a86`; the 7 open non-draft PRs (#209, #257, #275, #283, #324, #556, #756) are non-board and idle. Marked ready at 02:27:01Z (timeline API), after the full suite and the G4 RESOLVED. Then (VERIFIED, runs and pulls API):
    - Merged at 02:48:40Z as **`61601cd4`**; its tree is identical to PR head `d8a75037`. CI + Auto Merge [50209470180](https://github.com/agnremote-code/spanishcue-web/actions/runs/50209470180): `verify` and `merge` succeeded.
    - Staging [50212296844](https://github.com/agnremote-code/spanishcue-web/actions/runs/50212296844) succeeded.
    - Production [50212885508](https://github.com/agnremote-code/spanishcue-web/actions/runs/50212885508) succeeded (job 154861472746): Worker deploy 02:56:55–02:58:13Z, "Production smoke" passed 02:58:33–02:58:46Z (`"passed": true` twice), rollback skipped. **main = production = `61601cd4`.**
    - The PRO route was not smoked on its own: the proxy refuses spanishcue.com (`connect_rejected, HTTP 403`, about 03:00Z). PUBLISHED.md lists the repair under "Pending verification".
    - The production smoke still shows Paddle `lastEventAt` `1796996999` (12-11 13:49:59Z).
    - Records: follow-up docs PR #843 from `claude/board-friday-records-20261218` (STATUS, PUBLISHED.md, the assessment's release lines). A fresh agent as Alejandro checked it against the REST API: APPROVE WITH CHANGES (drop the stale conditional in the W51 counts sentence), applied.
  - **Next action:** (1) If the records PR is still a draft at the next run, run the pipeline check and mark it ready (docs only). (2) W52 plan in [assessments/2026-W51.md](assessments/2026-W51.md) §6. (3) Owner list items 1–7 (R5 first).
- **2026-12-17 (Thursday reliability routine): PR #840** (branch `claude/thursday-review-20261217`, base main `eb898350`). Run-start marker pushed at 02:04Z. Wed 12-16 records are on main (#836, `3aa11960`). No board PR was open and red. Subscription usage: **UNKNOWN**.
  - **Board:** two fresh subagents. Sofia did the read-only audit of every backend surface changed since `88ffd142` (the last Thursday merge; 83 server-side files). A fresh agent as Alejandro did the independent code review of the T1 commit and led the BD-005 review. Martin was not convened, because no content changed. The executives did not message each other; the facilitator briefed them and read their reports. No inter-executive messages, so no transcript.
  - **W51 item 3, T1: DONE in #840.** 24 of the 39 orphaned `tests/*.test.mjs` files now run in `npm test` through the new `test:misc` script (111 tests), which runs before `npm run build`. 22 pass unchanged.
    - `wave2-listening` passes with full git history (it calls `git show` on an old commit). It failed only in this sandbox's first, shallow clone. CI checks out with `fetch-depth: 0`, so it runs there.
    - `email-verification` asserted the old voseo copy (`Usá`). The app uses tú (`app/i18n/messages.ts:255,259,271`, `docs/LANGUAGE_POLICY.md`, changed in `705bc1ef`), so the regex now follows the current copy, with the same strength.
    - **Code review (Alejandro): APPROVE WITH CHANGES, 2 blockers, both applied:** (1) wire `wave2-listening` in; (2) the commit message said the failing files were listed here, and they were not (the list follows). He also suggested a neutral script name (applied: `test:misc`). **Follow-up check at `a0e51de9`: RESOLVED**, no blocker left (111/111 pass).
    - **The 15 files still unwired, with reasons (VERIFIED by Alejandro; none points to a product defect):**
      - `phonetics-wave1`, `phonetics-wave1-assets`, `wave3-routes`: they expect `/clase/201` to be FREE. The owner's free-plan change of 2026-12-03 (`app/access-policy.ts:1`) made it PRO. `wave3-routes` also expects an old title.
      - `a1-syntax-lessons`, `a2-time-condition-lessons`, `b1-contrast-relative-lessons`, `b2-hypothesis-concession-lessons`: they expect `<SyntaxLab>` pages and the old catalog titles. The pages now use `LegacyLesson` (`4b862b33`).
      - `wave2-argento`: it looks for «mantenlos juntos.» in `page.tsx`. The text moved to `LegacyLesson.tsx:1087`, still neutral tú.
      - `wave2-wordbank`, `wave3-mouth`: they expect voseo («colgá», «Contrastá»). The language policy changed that copy to tú.
      - `audio-deck-wave1`: it expects the old error copy. The new copy is «No se pudo reproducir el audio. Pulsa Reintentar.» Its later assertions (seek, end, source change) no longer run (HYPOTHESIS: they would pass).
      - `grammar-wave1-repair`: stale content-hash baselines.
      - `wave2-preservation`, `wave3-preservation`, `wave3-grammar-interaction`: they freeze historical bytes or "exactly one edit" and can never pass again. Retire them rather than repair them.
      - Next step (a later slot, not this run): update the stale-copy and stale-path assertions to the current product with the same strength, then wire them in. Delete the three preservation tests only with a recorded board decision.
  - **W51 item 2, BOARD-DECISION-005 review: DONE.** No §4 trigger fired in code. Counts (a) and (b) are **UNKNOWN** (R3 never answered). The decision stays as is. Alejandro recommends step A (the code-only `[accountId, uid]` read fallback) as an ordinary PR in W52 or 2027-W01, because free Homework (`2364160b`) widened the group of teachers with UID-keyed data. Next review: **Thu 2027-01-14**. Full table in [BOARD-DECISION-005 §6](decisions/BOARD-DECISION-005-uid-rekeying.md).
  - **Audit findings (Sofia, read-only). Found, NOT fixed this run.** There is no HIGH finding: no premium leak, no unbound SQL, no trusted browser header.
    - **F1, MEDIUM, VERIFIED. The `sc_alumno` student-view cookie is never cleared.** `worker/index.ts:252` (the `/s/<token>` redeem) and `:570` set it with a 400-day Max-Age. No code clears it. `app/marketing/marketing.css:97` uses it to hide the checkout and pricing links, and `PromoStickyBar`, `FichaPassBar` and `SiteExitOffer` stop showing. Failure path: a teacher opens their own student link to preview it, and then sees no checkout for 400 days, even when signed in and after the pass is revoked. A redeem that fails without a redirect (429 or 410) also sets it. Fix: do not set it for a request with a verified account; clear it (`Max-Age=0`) on a GET with the cookie and no pass; set it only on a 3xx without `error=`. **Not fixed because open PR #556 holds `worker/index.ts` (rule 5).**
    - **F2, MEDIUM, VERIFIED. All-level students do not get their progress saved outside their own level.** Since `e5ca91bb` (12-11), students of a full-access teacher can open every level. But the client syncs only weeks of the pass's level (`app/autoestudio/progress/server-adapter.ts:46`) and still shows "saved"; `putProgress` answers `403 outside_level` (`app/autoestudio/share/server.ts:277`); and reads and the teacher summary filter by level (`:172,246,294`). A B2 week done on an A1 pass stays in that browser, and the teacher never sees it. This is not a security issue. The fix needs the all-levels flag in the progress identity, which the Worker sets in `worker/index.ts` (held by #556), plus `server.ts`, the client and the teacher summary. **Not fixed, for the same reason.**
    - **F3, LOW–MEDIUM, VERIFIED. Anyone can write to `/api/balance-2026` without an overall limit (`app/balance-2026/review.ts:136-145`).** `listReviews` reads only the newest 500 rows and keeps the latest row per name, so junk posts can push real answers out of `/admin/balance`, and a post with a real student's name replaces that student's answer. It is rate-limited to 10/min/IP and the form is anonymous by design. Not fixed: choosing the identity key and a cap is a product choice for the feature's author. Candidate for a later Thursday.
    - **F4, LOW (`.github/workflows/habla-ya-audio.yml`, held by #209 and #282):** `edge-tts` is not pinned, and `${GITHUB_REF_NAME}` is unquoted, in a `contents: write` job that triggers on `claude/*` pushes. Report only.
    - **F5, LOW, HYPOTHESIS:** `studentWorldPass` now runs a D1 lookup on every autoestudio request with a share session (`worker/index.ts:408`). Cost and latency only.
    - **F6, LOW:** `app/admin/balance/page.tsx:120` builds `mailto:${encodeURIComponent(email)}`, which encodes `@` as `%40`. Most clients decode it; owner-only page. Not fixed.
    - **Checked clean (Sofia):** `/api/balance-2026` input handling (exact origin, JSON only, 64 KB cap, allow-listed fields, bound SQL, `INSERT OR IGNORE`, write freeze); `/admin/balance` owner-gated twice; `drizzle/0024` is additive `IF NOT EXISTS` and checked after it runs; `applyShareHeaders` still strips incoming `x-autoestudio-*`, including the new all-levels header; the founder-price close (`paddle-server.ts`, `promo-config.ts`) still recognises US$89 and US$99 annual subscriptions; the FREE/PRO boundary is unchanged (new catalog ids only, the museos loaders stay encrypted); `autoestudio/progress/answers.ts` is browser-only.
  - **CI and deploy health (VERIFIED, runs API, 289 runs since 12-10 03:00Z):**
    - main = `eb898350`. Production [49767821317](https://github.com/agnremote-code/spanishcue-web/actions/runs/49767821317) (12-16 09:48Z) deployed it. The scheduled smoke [49936807896](https://github.com/agnremote-code/spanishcue-web/actions/runs/49936807896) (12-16 23:58Z) passed.
    - Deploy Production: 57 success, 0 failure. Production Smoke Monitor: 10 success. Deploy Staging: 58 success, 2 failure. CI + Auto Merge: 60 success, 36 failure, 15 cancelled, 29 skipped; none of the failures was on `main`.
    - The two staging failures ([48502591352](https://github.com/agnremote-code/spanishcue-web/actions/runs/48502591352), [48551969177](https://github.com/agnremote-code/spanishcue-web/actions/runs/48551969177), both 12-10) failed at "Deploy staging Worker" with a Cloudflare API error, «The requested Worker version could not be found» (code 100146). Later SHAs deployed normally. HYPOTHESIS: a transient Cloudflare API error.
    - No `automation/merge-lock` at 02:04Z.
    - **NEW: Paddle webhook silence since 2026-12-11 13:49:59Z (VERIFIED from the smoke output; cause HYPOTHESIS).** `lastEventAt` moved several times a day from 12-09 to 12-11 (06:06Z, 08:49Z, 09:19Z, 13:49Z). It has not moved in any of the 8 smoke or production runs sampled from 12-12 to 12-16 (last 12-16 23:58Z). The window includes the founder annual-price close at 12-15 03:00Z. It may just mean no Paddle sales or renewals. The previous silence (11-04 to 12-09) was never explained. `destination: unavailable, paddle_api_403_forbidden` is unchanged. This is an owner item (Paddle delivery log); the board does not touch billing configuration.
  - **Checks (local, Linux):**
    - Full `npm test` at `9130f463` (full history fetched, fresh `npm ci`, `SPANISHCUE_TEST_WORKER_TIMEOUT_MS=180000`): exit 0, **2,502 pass, 0 fail** across 50 test runs.
    - After the review changes (rename to `test:misc`, plus `wave2-listening`): `npm run test:misc` gives 111/111 pass. The rest of `package.json` is unchanged.
    - `git diff --check`: clean. `tsc --noEmit`, lint and `validate:artifact` were not run (test wiring and docs only).
  - **Release of #840 (VERIFIED, runs and pulls API):**
    - Pipeline check at 02:32Z: no `automation/merge-lock`, no run in progress or queued, main unchanged at `eb898350`, PR `clean`. Marked ready at 02:33:01Z (timeline API), after the full local suite and Alejandro's RESOLVED.
    - CI + Auto Merge [49960222522](https://github.com/agnremote-code/spanishcue-web/actions/runs/49960222522): `verify` and `merge` succeeded. Merged at 02:58:16Z as **`a457c565`** (main HEAD).
    - Staging [49963697546](https://github.com/agnremote-code/spanishcue-web/actions/runs/49963697546) succeeded.
    - Production [49964384401](https://github.com/agnremote-code/spanishcue-web/actions/runs/49964384401) (job 154007121239) succeeded. "Deploy production Worker" finished at 03:08:08Z, "Production smoke" passed at 03:08:38Z (`"passed": true` twice), and the rollback was skipped. main = production = `a457c565`.
    - No changed-URL smoke: the change is test wiring and docs only, with nothing served that changed.
    - The production smoke still shows Paddle `lastEventAt` `1796996999` (2026-12-11 13:49:59Z), so the silence continues.
    - Records: this docs-only PR #841 (`claude/thursday-review-records-20261217`). A fresh agent as Alejandro checked it against the API: APPROVE WITH CHANGES (ready time 02:33:02Z → 02:33:01Z), applied.
  - **Next action:**
    1. Done: #840 merged, deployed and smoked (above).
    2. Owner: the Paddle webhook silence since 12-11 (owner list item 3).
    3. F1 and F2 (Worker plus autoestudio), once #556 releases `worker/index.ts`, or after the owner decides on #556 (stale since 11-26). F3 in a later Thursday.
    4. BD-005 step A as an ordinary PR (W52 or 2027-W01); next BD-005 review Thu 2027-01-14.
    5. The 15 stale test files: update their assertions with the same strength, or retire them by board decision (a later Thursday).
    6. Fri 12-18: item 4 (La casa) as the unit, plus the W51 assessment.
- **2026-12-16 (Wednesday 3D routine): NO new 3D world or level shipped. W51 items 6 (NB5) and 5 (A1 lint scope) are DONE in PR #836** (branch `claude/board-wednesday-20261216`, base main `2b235355`). Subscription usage: **UNKNOWN**.
  - **First action (item 0):** Tuesday's records PR #824 was open and red. Its `verify` job failed at base `bdea9bf6` on `tests/paddle-paid-trial.test.mjs:174` (expected annual `8900`, got `9900`; this came from the scheduled founder-price close at 2026-12-15 03:00Z, which made the test's hardcoded price stale; it is not a board defect; VERIFIED from job log, run 49452220524). Main moved 62 commits and later main CI passed. The branch was updated from main with `update-branch` (no force push), which gave head `3625bb02`. CI run 49699014800 passed and #824 **merged at 02:35:56Z as `8ca447d4`** (VERIFIED, pulls API). Its staging and production runs are recorded in the follow-up records.
  - **Why no unit (VERIFIED):** every 3D backlog item is blocked. The Taller (#510) is held by R5, B4 and B5. The Ascensor (#282) is held by R4. W51 item 4 (La casa past-tense items) stays on its Friday 12-18 primary slot.
  - **Board:** convened as fresh subagents. Sofia wrote item 5. Martin reviewed it. A separate fresh agent did the NB5 code review. The facilitator wrote the NB5 fix (a one-line port of `8a17cfa1`). The executives did not message each other, so there is no transcript.
  - **Item 6, NB5 (code repair, not a content unit):** `clear()` in `app/la-feria-de-villaluz/World3D.tsx:177` and `app/hospital-san-casi-vivo/World3D.tsx:191` now also sets `touchNitro.on = false`.
    - Bug path (VERIFIED by the reviewer): the Nitro button unmounts when a circle or scene opens (Feria `:439–447`, Hospital `:544–547`), so `pointerup` is lost and the player keeps sprinting after the circle or scene closes.
    - Tests are appended to `tests/la-feria-de-villaluz.test.mjs` and `tests/hospital-san-casi-vivo.test.mjs`. They fail on main (2 fail) and pass here.
    - Code review: **APPROVE**, 0 blockers.
    - Note (a) (Busca) needs no change: Busca opens only from inside a scene, after `clear()` has run (`FeriaGame.tsx:405,421`).
    - **Open note:** 21 other worlds have the same unfixed `clear()`: mundo-3d, el-tren-de-las-2340, ultimo-crucero, marketing-de-casinos, navidad-calle-de-la-estrella, la-casa-del-reality, madrid-infectada, estudio-de-tatuajes, lluvia-de-estrellas, la-boda, la-vendimia, gimnasio-la-estacion, el-mundo-en-blanco, nochevieja-cuenta-atras-2027, noche-de-los-museos, vuelo-cancelado, refugio-de-montana, objetos-perdidos, mas-alla, el-consorcio, hr-crisis (VERIFIED by grep). These are candidates for a later bounded repair, after the open-PR check of each file.
  - **Item 5, Sofia's 6(b) A1 lint scope (report only; owed three weeks, now DONE):** [audits/a1-lint-scope-20261216.md](../audits/a1-lint-scope-20261216.md).
    - Inventory: 105 A1 sources (21 level files, 35 listening, 3 HR, 46 country).
    - `pastAtA1` dry run, production / receptive tokens: level 35 / 145, listening 91 / 378, HR 3 / 2, countries 512 / 303. Rubric violations: 0 (HR1 already repaired).
    - Design: error and warn tiers, plus a baseline that can only go down (40 Phase-1 entries), so CI stays green.
    - Country A1 files stay report-only until the board decides whether country A1 is present-only. **That decision is open for the board.**
    - Martin: **APPROVE WITH CHANGES** (4 required, 2 optional, all applied in `ecb5d085`). He re-ran the dry run and the totals matched.
  - **Checks (local, Linux, at `222a3c2a` code state):**
    - Full `npm test` (full history, fresh `npm ci`, `SPANISHCUE_TEST_WORKER_TIMEOUT_MS=180000`): exit 0, **2,402 pass, 0 fail, 0 todo** across 49 test runs.
    - `git diff --check`: clean. `tsc --noEmit`: not run.
  - **Release of #836 (VERIFIED, runs API):**
    - #824's chain finished first: staging 49702950878 and production [49703625463](https://github.com/agnremote-code/spanishcue-web/actions/runs/49703625463) both succeeded for `8ca447d4`.
    - Pipeline check at 02:46Z: no `automation/merge-lock`, no run in progress or queued. #836 was marked ready at 02:46:29Z (timeline API), after the full local suite and both reviews were resolved.
    - CI + Auto Merge [49704402333](https://github.com/agnremote-code/spanishcue-web/actions/runs/49704402333): `verify` and `merge` succeeded. Merged at 03:14:09Z as **`3aa11960`** (main HEAD, VERIFIED).
    - Staging [49708273241](https://github.com/agnremote-code/spanishcue-web/actions/runs/49708273241): the `staging` job succeeded.
    - Production [49708989943](https://github.com/agnremote-code/spanishcue-web/actions/runs/49708989943) (job 153124569491) succeeded: the Worker was deployed 03:22:48–03:24:06Z, "Production smoke" passed 03:24:26–03:24:48Z, and the rollback was skipped.
    - **Changed-URL smoke not done:** the proxy refuses spanishcue.com (`connect_rejected, HTTP 403`, 03:25Z). The NB5 fix is a touch-input behaviour, so a page load would not show it anyway. It needs a real touch device (HYPOTHESIS).
    - No PUBLISHED.md entry: this is a code repair and an audit doc, with no new lesson or level.
    - Records check (fresh agent as Alejandro, against the REST API): APPROVE WITH CHANGES, 1 timestamp and 1 wording fix, both applied.
  - **Next action:**
    1. Thu 12-17: BD-005 review (W51 item 2) and T1 (item 3).
    2. Fri 12-18: item 4 (La casa) as the unit, plus the W51 assessment. The assessment should say that 6(b) and NB5 landed in their own slot (the W50 slot-rule test).
    3. A1 lint implementation (Phase 1, per the scope file): a future slot, Sofia → Alejandro.
    4. Owner list items 1–7 (R5 first).
- **2026-12-15 (Tuesday SEO routine): records PR from branch `claude/seo-tuesday-20261215`** (base main `0693407a`). The Mon 12-14 records are on main (#819, merged 03:54:41Z as `04078ea1`, VERIFIED). No board PR was open and red. Subscription usage: **UNKNOWN**.
  - **Board:** the facilitator did the data pull and analysis (Alejandro's lead role); one fresh agent as Martin reviewed the evidence file against the raw pulls: **APPROVE WITH CHANGES**, every number recomputed and matching; 1 wording blocker (the `/conjugacion/` cross-check window is 12-02..12-08) and the "#818 merged" wording, both applied. Sofia was not convened (no code). No inter-executive messages, so no transcript.
  - **W51 item 7 DONE (measurement only, as planned: "No targets"):** [evidence/2026-12-15-search-console.md](evidence/2026-12-15-search-console.md), data through **12-12**.
    - 28 days 11-15..12-12: **1,180 clicks / 78,711 impressions / position 17.44** (12-11 pull: 757 / 54,859 / 18.20). Rolling 7 days 12-06..12-12: 748 / 39,534 / 16.68. Daily clicks peaked at 156 on 12-09 and fell to 61 on 12-12 (a Saturday).
    - `/conjugacion/` (non-board): 59% of 7-day impressions, 3.5% of clicks (26 of 748).
    - Generated level pages (BD-007 table): **66 pages, 196 clicks, 1,842 impressions, position 8.59** (12-11: 63 / 155 / 1,455 / 8.77); 17% of site clicks.
    - #717 (BD-009): only 4 post-release days in the data; no effect readable. The retired `numeros-horas-y-fechas/b2` gained no impressions after its 308.
    - Notes for non-board streams, recorded and not acted on (rule 3): `/guides/online-spanish-tutor-rates` 895 impressions, still 0 clicks after #727's title; `/spanish-grammar-lessons` 1,116 / 0 (retitle #818 merged 12-14, after the data); `/practicar-conjugacion?v=empezar` 393 impressions at position 56 as a parameter URL (HYPOTHESIS: Google chose it over the canonical); several `/indicativo-o-subjuntivo/*` and one `/material-ele/ficha/*` page at position 6.5–7.9 with 0 clicks.
    - Indexed count UNKNOWN (R1).
  - **No implementation this slot.** Why: the W51 plan set item 7 as measurement with no targets, and every candidate found (tutor-rates snippet, trainer parameter URL, subjunctive snippets) is in files that non-board streams changed in the last week (#727, #818, the 12-08 `seo-nonstop` wave; rule 3). Between 12-08 and 12-14, 64 non-board PRs merged to main, 25 of them on SEO-named branches (`formula60-*`, `seo-*`, `geo-*`; VERIFIED from the first-parent merge log), so the board's SEO slot is now mostly a measurement slot unless it finds a gap no stream owns (HYPOTHESIS).
  - **Owed smokes still pending:** proxy refuses spanishcue.com (`connect_rejected, HTTP 403`, about 02:10Z; the first version said 02:20Z, corrected in the records follow-up). Same three URLs as 12-08.
  - **Checks:** docs only. `git diff --check` clean. No `npm test` needed (no code).
  - **Release of #823 (VERIFIED, runs API):**
    - Pipeline check at about 02:13Z: no `automation/merge-lock`, no workflow run in progress or queued, main unchanged at `0693407a`, PR mergeable (clean). The 7 open non-draft PRs (#209, #257, #275, #283, #324, #556, #756) are non-board and idle since 12-08 or earlier. Marked ready at about 02:13Z, after Martin's review was applied.
    - Merged at 02:38:19Z as **`bdea9bf6`**; its tree is identical to PR head `bfcc852e`. CI + Auto Merge [49444930731](https://github.com/agnremote-code/spanishcue-web/actions/runs/49444930731) succeeded.
    - Staging [49448418300](https://github.com/agnremote-code/spanishcue-web/actions/runs/49448418300) succeeded.
    - Production [49448992711](https://github.com/agnremote-code/spanishcue-web/actions/runs/49448992711) succeeded (job 152217435804): Worker deployed 02:45:19–02:46:29Z, "Production smoke" passed 02:46:49–02:46:54Z, rollback skipped.
    - main = production = `bdea9bf6`. Docs only, so no learner-facing URL changed and there is no PUBLISHED.md entry.
    - These release facts and a time correction (the pull ran about 02:09–02:11Z, not 02:15–02:25Z as first written) are in follow-up docs PR `claude/board-tue-seo-records-20261215`.
  - **INCIDENT (VERIFIED 03:05Z): every PR's CI fails from 2026-12-15 03:00Z on a clock-bound test.** The founder price closed automatically at `FOUNDER_PRICE_CLOSES_AT_MS` (2026-12-15 00:00 Buenos Aires = 03:00Z, `app/site-facts.ts`). The annual checkout now charges `POST_FOUNDER_ANNUAL_CENTS` 9900 as designed (`paddleAnnualPrice` → `annualCentsAt`), but `tests/paddle-paid-trial.test.mjs:187` hardcodes `{amount:'8900'}`. CI + Auto Merge on #824 ([job 152226394423](https://github.com/agnremote-code/spanishcue-web/actions/runs/49449867922/job/152226394423)) failed only on that test ("annual plan stays off until the owner-created Paddle price ID is pinned": actual 9900, expected 8900); the later `npm test` stages did not run, so further clock-bound failures there are UNKNOWN. Production is not affected (the deployed code is correct; only the test is stale), but **nothing can merge to main until the test is fixed**.
    - The likely fix is one line: expect `String(annualCentsAt(Date.now()))` (or the built module's `paddleAnnualPrice().unit_price`) instead of `'8900'`. That keeps the assertion that a checkout charges the server-clock price.
    - **The board did not fix it:** open PRs #360 (board draft) and #283 (Codex) both change `tests/paddle-paid-trial.test.mjs`, and AGENTS.md rule 5 forbids a competing PR. The owner or the billing stream must fix it (or close #360/#283 so the board can). #824 (these records) stays open and red until then; it needs no change of its own.
  - **Next action:** (1) Wed 12-16: W51 items 5 and 6 (or 4) as planned. (2) Thu 12-17: BD-005 review and T1. (3) Fri 12-18: W51 assessment reuses this file's method. (4) Owner list items 1–7 (R5 first).
- **2026-12-14 (Monday 3D routine): NO 3D unit shipped. Plan item W51-1 (the Taller pass on #510) is DONE; #510 stays draft.** Records PR from branch `claude/board-monday-20261214` (base main `19c60e11`). Run-start marker pushed at 02:07Z. The Fri 12-11 records are on main (#797, merged 03:31:50Z as `8b18a185`, VERIFIED). Subscription usage: **UNKNOWN**.
  - **Board:** convened as fresh subagents. Martin (author) made the content fixes in 2 rounds. On the first round he stopped and asked for a wider scope, because `scripts/check-taller-greda.mjs:161` requires each listening title to equal its scene title in `levels/b1.mjs`. A separate fresh agent as Alejandro did the G4 delta review. Sofia was not convened: the facilitator did the main merge. The executives did not message each other, so there is no transcript.
  - **Why no unit (VERIFIED):** the Taller still cannot pass §9.2.
    - R5: Codex #209 (and board draft #282) still hold `.github/workflows/**`, so the STT workflow cannot land.
    - B4 (cover art) is open.
    - B5: nobody has listened to the clips.
    - Ascensor #282 is held on R4.
    - Nothing else in the 3D backlog had its dependencies met.
  - **#510, the work done (head `53abf91d`, still draft, `mergeable_state` clean):**
    - **Main merge.** Main `19c60e11` merged as `7af908ed`, with 15 conflicts resolved. The count moves 384 → 385 (real routes 375 → 376) in site-facts, the ads manifest, day-pass, lesson-sale and rendered-html; level-cleanup moves 391 → 392.
    - **History helper.** In `tests/helpers/catalog-additions.mjs` the 285 entry now comes first, with its edits written against the merged main, so main's later additions keep their edits unchanged.
    - **CSV.** The catalog CSV is regenerated (`54160bbf`). The first suite run failed only on `datos-catalogo`, before any later step ran.
    - **G4 2026-12-09 findings, fixed by Martin (`53abf91d`):**
      - Blocker 1: greda «Un audio desde la carretera» → «Un audio de Marina».
      - Note (b): esmaltes «Lo que dijo, lo que preguntó y lo que pidió» → «Entre baldes y pinceles». He rejected «Una llamada de Bogotá» (Bogotá is not said in that clip) and his own «Te cuento rápido» (it echoes Q1 option 1).
      - Note (a): the place labels stay; they are physical places of the world (`layout.mjs:29,33`).
      - Note (c): the LQG file has a «2026-12-14 delta» section.
    - Titles are outside `clip_digest`, so the audio was not rebuilt.
    - Each title is changed in `b1.json`, `levels/b1.mjs` and the content doc.
  - **G4 delta review (fresh agent as Alejandro, `f4e37520..53abf91d`): APPROVE, 0 blockers.** VERIFIED by the reviewer:
    - the merge dropped no main token;
    - the counts and the CSV arithmetic hold;
    - the LQG file claims no gate pass.
    - Notes: the esmaltes title is atmospheric and no longer names the reported-speech target (accepted, disclosed in the LQG file). The torno and patio titles lean mildly toward their Q1 answers, below blocker level (HYPOTHESIS).
  - **Checks (local, Linux):**
    - Full `npm test` at `53abf91d` (full history fetched, fresh `npm ci`, `SPANISHCUE_TEST_WORKER_TIMEOUT_MS=180000`): exit 0, **2,393 pass, 0 fail, 1 todo** (the B4 cover art) across 49 test runs.
    - `check-taller-greda.mjs`: 673/673. `check-escucha-3d.mjs taller B1`: OK. `npm run test:language`: 43/43.
    - `git diff --check`: clean. `tsc --noEmit`: not run.
  - **Production:** nothing deployed by this run's source work. This records PR is docs only.
  - **Release of the records PR #817 (VERIFIED, runs API):**
    - Pipeline check at 02:26:36Z: no `automation/merge-lock`, no workflow run in progress or queued, main at `19c60e11`. Marked ready at 02:26:40Z (timeline API), after a fresh agent as Alejandro checked the records (APPROVE).
    - Merged at 02:51:45Z as **`57dbaffc`**. CI + Auto Merge [49198458684](https://github.com/agnremote-code/spanishcue-web/actions/runs/49198458684) succeeded.
    - Staging [49201318892](https://github.com/agnremote-code/spanishcue-web/actions/runs/49201318892) succeeded.
    - Production [49201868049](https://github.com/agnremote-code/spanishcue-web/actions/runs/49201868049) succeeded (job 151361079921): the Worker was deployed 02:59:56–03:01:00Z, "Production smoke" passed 03:01:20–03:01:34Z, and the rollback was skipped.
    - Docs only, so no learner-facing URL changed and there is no PUBLISHED.md entry. #510 (the Taller) stays draft and was not deployed.
    - These release facts are in follow-up docs PR `claude/board-monday-records-20261214`.
  - **Next action:**
    1. Wed 12-16: W51 items 5 (Sofia's 6(b) A1 lint scope) and 6 (NB5 on Feria/Hospital), or item 4 (La casa past-tense items) as the unit.
    2. Taller: ready except §9.2. It needs R5, then one reviewed STT workflow PR, then a VALID `--seeded` run, plus B4 and B5. Before any later pass, merge main again; the count will move again.
    3. Owner list items 1–7 (R5 first).
- **2026-12-11 (Friday 3D + assessment routine): PR #796** (branch `claude/board-friday-2026-W50`, base main `9ebb4879`). Run-start marker pushed at 02:09Z (W50 item 0). Thu 12-10 left its records (#777, merged 03:25:43Z as `9c7be671`). Subscription usage: **UNKNOWN**.
  - **Board:** convened as fresh subagents. Martin authored the repair (2 rounds); a separate fresh agent as Alejandro did the G4 review; another fresh agent as Alejandro wrote the W50 assessment from the facilitator's facts sheet. Sofia was not convened (no build work). The executives did not message each other; the facilitator briefed them and relayed one follow-up to Martin. No inter-executive messages, so no transcript.
  - **Unit: gated repair, «La casa del reality» A1 listening** (W50 item 4). LQG file: [la-casa-repair-a1-listening-20261211.md](../audits/la-casa-repair-a1-listening-20261211.md); strings: [content/la-casa-a1-listening-repair-20261211.md](content/la-casa-a1-listening-repair-20261211.md).
    - 12 open `q`/`model` pairs in `app/escucha-3d/content/reality/a1.json` no longer use the conditional (B1) or the imperfect subjunctive («cocinara», B2). The audit listed 10; the new guard found 2 more «me gustaría» pairs (`mudo`, `maquillaje`). Nothing outside `open[].q`/`model` changed (script, facilitator and G4), so no audio rebuild. Open answers are not graded (`Escucha.tsx:270-276`).
    - Regression test: last test in `tests/la-casa-del-reality.test.mjs` (runs in `npm test` via `scripts/test-worker.mjs`). It fails with main's `a1.json` (G4 counted 25 hits) and passes on the branch, 16/16.
    - **G4 (fresh agent as Alejandro): APPROVE, 0 blockers.** Non-blocking: the dead `quieres` allowlist entry (removed); optional «Quiero decirle:» in `nostalgia` (not applied); `patrocinador` «aunque sea gratis» and the 8 remaining past-tense items are out of scope.
    - Out of scope, next La casa pass: the 8 indefinido/imperfecto open items of C1 (the querer-imperfect allowlist entries go with them) and `veredicto` «Hago una foto».
  - **W50 item 1 DONE:** the ranked owner list is now at the top of "Owner data requests".
  - **W50 assessment:** [assessments/2026-W50.md](assessments/2026-W50.md); facts in [evidence/2026-12-11-w50-facts.md](evidence/2026-12-11-w50-facts.md); Search Console in [evidence/2026-12-11-search-console.md](evidence/2026-12-11-search-console.md) (data through 12-08: 28 days 757 clicks / 54,859 impressions / position 18.20; level-page cluster 63 pages, 155 clicks, position 8.77; indexed count UNKNOWN, R1).
  - **Checks (local, Linux):** full `npm test` at `d544911e` (full history fetched, fresh `npm ci`, `SPANISHCUE_TEST_WORKER_TIMEOUT_MS=180000`): exit 0, **2,372 pass, 0 fail** across 48 test runs. Later commits are docs plus one allowlist entry removed from the new test (re-run 16/16). `npm run test:language` exit 0 (Martin; English copy unchanged). `check-escucha-3d.mjs reality A1` OK. eslint on the test file clean. `git diff --check` clean. `tsc --noEmit` not run (JSON and test change only). CI on every pushed head: no failed check suite.
  - **Release of #796 (VERIFIED, runs API):**
    - Pipeline check at 02:28Z: no `automation/merge-lock`, no workflow run in progress or queued, main unchanged at `9ebb4879`, #796 mergeable (clean). Marked ready at 02:28:54Z, after the full suite and G4 APPROVE.
    - Merged at 02:56:06Z as **`4e84127c`**; its tree is identical to PR head `3b31a093`. CI + Auto Merge [48698453244](https://github.com/agnremote-code/spanishcue-web/actions/runs/48698453244) succeeded.
    - Staging [48701992777](https://github.com/agnremote-code/spanishcue-web/actions/runs/48701992777): staging smoke passed; it promoted the SHA.
    - Production [48702695996](https://github.com/agnremote-code/spanishcue-web/actions/runs/48702695996) succeeded (job 149705981384): it deployed SHA `4e84127c` (Worker deploy 03:04:26–03:05:26Z). "Production smoke" passed (03:05:46–03:05:58Z, `"passed": true` twice, origin https://spanishcue.com), and the rollback was skipped.
    - main = production = `4e84127c`.
    - The PRO route `/la-casa-del-reality` was not smoked on its own: the sandbox proxy refuses spanishcue.com (HTTP 403, this run). PUBLISHED.md lists the repair under "Pending verification".
    - Records: this records PR #797 (`claude/board-friday-records-20261211`, docs only): STATUS, PUBLISHED.md, and the W50 assessment's release lines. A fresh agent as Alejandro checked it against the API: APPROVE WITH CHANGES (the ready time, 02:28:53Z → 02:28:54Z), applied.
  - **Next action:** (1) If this records PR is still a draft at the next run, run the pipeline check, then mark it ready (docs only). (2) W51 plan in [assessments/2026-W50.md](assessments/2026-W50.md) §6: Mon 12-14 Taller pass (merge main into #510, G4 blocker 1, LQG, G4 delta); Thu 12-17 BOARD-DECISION-005 review and T1; the remaining La casa past-tense items. (3) Owner list items 1–7.
- **2026-12-10 (Thursday reliability routine): PR #776** (branch `claude/thursday-review-20261210`, base main `c7ebcc68`). Run-start marker pushed at 02:05Z (W50 item 0). Wed 12-09 left its records (#768, merged as `b0038b2a`). Subscription usage: **UNKNOWN**.
  - **Board:** two fresh subagents. Sofia did the read-only audit of every backend surface changed since `06510cec` (the last Thursday merge), 31 files. Alejandro did the independent code review of the fix commit `0bdc1b3f`: **APPROVE**, 0 blockers. He confirmed fix 1's test fails with main's route swapped in (expected 200, actual 403), and that the identity headers on `/api/grammar/pdf` are server-set (`worker/index.ts:385,396`). Non-blocking notes, none needing a change: (1) the batch call now always scans up to 5000 rows, then slices (owner-only admin action, small table); (2) `remaining` still caps at 5000; (3) a long doc-comment line; (4) `grammar-pdf.test.mjs` confirmed to have run nowhere before. Martin was not convened, because no content changed. The executives did not message each other; the facilitator briefed them and read their reports. No inter-executive messages, so no transcript.
  - **Fixed in #776 (`0bdc1b3f`). Each fix has a regression test that fails on main's code and passes with the fix (VERIFIED by the facilitator, stash-and-rerun):**
    - **N2, MEDIUM, VERIFIED (Sofia). Level-pack buyers got 403 on the topic-sheet PDF.** `app/api/grammar/pdf/route.ts:22` still used `lessonOnSale`, but the Worker (`worker/index.ts:421-423`), `private-asset-auth.ts` and `billing/lesson/pdf` already used `lessonPurchasable`. So a «Pack de gramática» buyer (US$24.90) opened a pack class that is not sold alone, and its PDF button answered `pro_required`. Fix: `lessonPurchasable`. `ownsLesson` still requires a paid purchase of the class or of its level's pack, matched to the server-set account id or email. Test: `tests/grammar-pdf-pack.test.mjs` checks the buyer gets 200 and stays `private, no-store`, and that anonymous visitors, strangers, a buyer with no account id, and a class of another level all get 403.
    - **N1, MEDIUM, VERIFIED (Sofia). The one-time Paddle checkouts had no rate limit.** `/api/billing/paddle/pack-checkout` (new this week) and `/lesson-checkout` (since 12-01) take anonymous POSTs, and each one creates a Paddle transaction. Only the Origin header was checked. Both are now in `RATE_LIMITED_POSTS` (`worker/rate-limit.ts`; `ABUSE_LIMITER` allows 10 per 60 s per IP per path). Test: `tests/security-hardening.test.mjs`.
    - **L3, LOW, VERIFIED (open since 11-26).** `app/newsletter/account-backfill.ts`: accounts whose email `enrollAccount` rejects (`validEmail`) stayed pending forever, filling every 6-account batch and keeping `remaining` above 0. They are now left out of `pendingBackfillAccounts`. Test: `tests/newsletter.test.mjs` adds 7 invalid accounts older than 1 valid one; the valid one is mailed and `remaining` is 0.
    - `tests/grammar-pdf.test.mjs` (including the 12-08 "every live class ships its PDF" guard) was in **no** test run. It now runs in `npm test`, together with the new test.
  - **Found, not fixed:**
    - **N3, LOW (Sofia), billing area.** Checkout side, VERIFIED: a signed-out buyer gets the referral half-price first month from the cookie code alone (`app/api/billing/paddle/checkout/route.ts:66-70`). That includes past subscribers and the code's own owner; the owner still earns no commission, because `registerReferral` drops self-referrals. Commission side, HYPOTHESIS: `qualifyReferral` (`db/referrals.ts:60-62`) takes the account's earliest completed payment, not the referred one, so a returning subscriber's commission would use an old payment. Commissions stay `pending` until the owner pays by hand. This needs a product decision and the billing owner (rule 6).
    - **T1, LOW, VERIFIED (facilitator).** 39 more `tests/*.test.mjs` files are referenced by no `package.json` script, `scripts/test-worker.mjs` or `scripts/free-lesson-chunks.mjs`. Examples: `email-verification`, `verification-delivery`, `paddle-webhook-status`, `live-class-sessions`, `landing-offer`, the `boards-*` tests, and the wave2/wave3 tests (`wave3-preservation` is known to fail). Report only: each needs to be checked as passing before it is wired in. Candidate for a later Thursday.
    - **N2 from 12-03** (anonymous `lesson/status` GET calls Paddle for unknown `txn_` ids): open, billing owner. **M1, L1, L2, L4, review note b/d:** unchanged; #556 still holds `worker/index.ts`.
  - **Checked clean (Sofia):** owner gating of `/api/admin/referidos` and `/admin/referidos`; commission idempotency (`referral_id` UNIQUE + `ON CONFLICT DO NOTHING`; `settleCommission` only from `pending`); the referral code format and its server-side owner lookup; every new SQL statement is bound; `/api/referrals` (server-set account, same origin, 600-byte body); **migration 0023** is CREATE-only `IF NOT EXISTS` and verified after it runs; the pack purchase check (exact 2490 cents, no subscription, `completed`, idempotent webhook); purchase-claims; funnel `src:`; `/embed/preguntas` (escaped, whitelisted); sitemaps excluded from markdown.
  - **CI and deploy health (VERIFIED, runs API, 461 runs since 12-03 03:00Z):**
    - main = production = `c7ebcc68`. Production run [48307753071](https://github.com/agnremote-code/spanishcue-web/actions/runs/48307753071) (12-09 13:01Z) succeeded. The scheduled smoke [48401303779](https://github.com/agnremote-code/spanishcue-web/actions/runs/48401303779) (12-09 20:45Z) passed.
    - Deploy Production: 94 success, 2 failure. Deploy Staging: 94 success, 4 failure. CI + Auto Merge: 97 success, 93 failure, 26 cancelled, 21 skipped; **none of these runs was on `main`**, so there were no main failures. Escucha 3D audio: 1 failure, on a feature branch.
    - **Two production failures were D1 preparation steps, before any Worker deploy, so production stayed on the previous version:**
      - [48007067390](https://github.com/agnremote-code/spanishcue-web/actions/runs/48007067390) (12-08, `dab2abb0`) failed at "Prepare lesson purchases table" with a wrangler `internal error; reference = e_fPYqxG_…` from the remote D1 API.
      - [47133935436](https://github.com/agnremote-code/spanishcue-web/actions/runs/47133935436) (12-03, `739eab40`) failed at "Prepare funnel events table". The file execute succeeded (3 queries, 0 rows written); the step then exited 1 with no error text, in the schema-check part.
      - Both are additive `IF NOT EXISTS` steps, and later SHAs deployed through them. HYPOTHESIS: transient Cloudflare D1 API errors. If they recur, a bounded retry on those steps is a workflow change (R5 still holds `.github/workflows/**`).
    - Two staging failures were refusals by "Promote verified staging SHA" for the same two SHAs (expected). The other two ([47145059642](https://github.com/agnremote-code/spanishcue-web/actions/runs/47145059642), [47147036196](https://github.com/agnremote-code/spanishcue-web/actions/runs/47147036196), 12-03) were staging rollbacks after `scripts/lesson-reports-smoke.mjs` stopped finding `aria-label="Ayúdanos a mejorar"`. The smoke-forgetting pattern again; staging caught it, and the rollback ran.
    - No `automation/merge-lock` at 02:03Z.
    - **The Paddle webhook silence has ended (VERIFIED):** `lastEventAt` is `1796848628`, which is **2026-12-09 20:37:08Z** (smoke 48401303779). It was `1793797447` (11-04) on 12-03. `destination: unavailable` remains; its reason now reads `paddle_api_403_forbidden`. Owner item (3) is reduced to the 403 on the destination check.
  - **Checks (local, Linux):**
    - Full `npm test` at `a74251ec` (the code is `0bdc1b3f`; later commits are docs only), with full history fetched, a fresh `npm ci` and `SPANISHCUE_TEST_WORKER_TIMEOUT_MS=180000`: exit 0, **2,370 pass, 0 fail** across 48 test runs.
    - The three regression tests fail against main's code (`git stash` of `app/` and `worker/`) and pass with the fix.
    - eslint on the changed files: clean. `git diff --check`: clean. `tsc --noEmit` and `validate:artifact` were not run.
    - CI on every pushed head: no failed check suite.
  - **Release of #776:** pipeline check at 02:21Z: no `automation/merge-lock`, no workflow run in progress or queued, main unchanged at `c7ebcc68`, PR mergeable (clean). Marked ready at 02:21:35Z, after the full suite and Alejandro's APPROVE. Then (VERIFIED):
    - Merged at 02:50:53Z as **`88ffd142`**; its tree is identical to PR head `06b98dbd`. CI + Auto Merge [48455824271](https://github.com/agnremote-code/spanishcue-web/actions/runs/48455824271).
    - Staging [48459777495](https://github.com/agnremote-code/spanishcue-web/actions/runs/48459777495) succeeded.
    - Production [48460399520](https://github.com/agnremote-code/spanishcue-web/actions/runs/48460399520) succeeded (job 148859013427). It deployed SHA `88ffd142` (Worker deploy 02:58:57–02:59:55Z). "Production smoke" passed (03:00:15–03:00:24Z, `"passed": true` twice, origin https://spanishcue.com), and the rollback was skipped.
    - main = production = `88ffd142`.
    - The smoke also shows Paddle `lastEventAt` `1796869880` = 2026-12-10 02:31:20Z: live webhooks keep arriving.
    - **The changed behaviour was not smoked individually in production:**
      - the pack buyer's PDF needs a real pack buyer's session;
      - the 429 needs 11 POSTs from one IP;
      - the backfill is an owner admin action;
      - and the sandbox proxy refuses spanishcue.com (HTTP 403).
    - No PUBLISHED.md entry: nothing a learner sees changed, apart from the PDF button now working for pack buyers.
    - Records: this records PR #777 (`claude/thursday-review-records-20261210`, docs only). A fresh agent as Alejandro checked it against the API: APPROVE WITH CHANGES (the ready time, 02:21:36Z → 02:21:35Z), applied.
  - **Next action:**
    1. Fri 12-11: W50 item 4 (A1 repair), the W50 assessment, and this records PR if it is still a draft (run the pipeline check, then mark it ready; docs only).
    2. Billing owner: N3 (guest referral discount for past subscribers, and the commission base), N2 from 12-03, M1, L1. #360/#283 are still open (rule 6).
    3. Next Thursday (12-17): the BOARD-DECISION-005 review; T1 (the 39 unwired test files: check each one, then wire in the ones that pass); L4 and review note b/d if #556 has merged. Sofia's 6(b) A1 lint scope and NB5 on Feria/Hospital were not done this run.
- **2026-12-09 (Wednesday 3D routine): NO 3D unit shipped. PR #765** (branch `claude/wed-3d-20261209`, base main `09734f95`). Run-start marker pushed at 02:10Z (`4f379f4d`, W50 item 0). Subscription usage: **UNKNOWN**.
  - **Records check (W50 item 0):** Tue 12-08 records were in **draft #720, never marked ready** (lock busy). This run merged that branch unchanged into #765, so they reach main with this PR; GitHub marks #720 merged once its head is on main. Mon 12-07 still has no marker, so W50 item 1 (the ranked owner list) is **still open**.
  - **Board:** two fresh subagents, both as Alejandro: one did the code review of the Part B commit, the other the Taller G4 delta review. Sofia and Martin were not convened: the facilitator wrote the scripts-only commit (Sofia's planned item), and no content was authored. No messages between executives, so there is no transcript.
  - **Why no unit (VERIFIED):** Ascensor #282 is held on R4; Taller #510 needs R5 (Codex #209 and #282 still hold `.github/workflows/**`), then the STT workflow and a VALID run, plus B4 and B5. The A1-repair fallback (W50 item 4) is planned for Friday and was not started, to keep one unit finished before another is opened.
  - **W50 item 2 DONE in #765: BOARD-DECISION-008 Part B checker** (`7cb4cdca`). `scripts/generate-escucha-3d-audio.py`: the inline clip digest becomes `clip_digest(level, item)` (no behaviour change). `scripts/check-escucha-3d-provable-stt.py`: condition 3.1(d) via `manifest_status()`: a missing entry, an entry with no hash, an unreadable manifest, an empty level or a mismatch with `GEN.clip_digest` lists the clip as stale, and a full run is then NOT VALID (`tool_valid` needs `not stale`, exit 1). `--manifest-only` runs it with no audio or models. Six new tests in `tests/escucha-3d-provable-gate.test.mjs`: 6 fail on main's scripts, 24/24 pass on the branch (VERIFIED, facilitator and reviewer separately). Every one of the 201 content levels on main is current under the new check.
    - **Code review (fresh agent as Alejandro): APPROVE, 0 blockers.** VERIFIED by the reviewer: old and new digests match for all 2,480 items (busca included), and all match the manifest; `--plan` still loads no audio/model modules; a VERSION bump makes every clip stale. Non-blocking: (a) the checker still reads `data['items']` only, so `.busca.json` files crash it (true on main too; busca items are not gate items); (b) test 24 checks `tool_valid` by matching source text; (c) Sofia's BD-008 note still stands: the hash proves the manifest entry, not the MP3 bytes; (d) under `--plan` the manifest result is computed and not shown.
  - **W50 item 3 DONE: Taller G4 delta review of `8a17cfa1..f4e37520`** (fresh agent as Alejandro, read-only): **APPROVE WITH CHANGES, 1 blocker, NOT applied this run.**
    - Blocker 1: `app/escucha-3d/content/taller/b1.json:47` title «Un audio desde la carretera» gives away greda Q1 («Porque va por la carretera»); `Escucha.tsx:227` always shows the title, so the new context does not help. Proposed: «Un audio de Marina». The title is not part of the clip digest, so no audio rebuild (HYPOTHESIS, consistent with `clip_digest`).
    - Approved: the five new contexts, including the **patio string** («Roberto, el transportista, llega al patio del taller, donde Marina lo espera.»); the 362 → 363 site-facts count was correct for the merge base. Gaps, lines and choices are byte-identical to the merge result; `provableKey()` returns no findings.
    - Notes: (a) the place labels «El secadero» (`:124`) and «El patio de despacho» (`:276`) hint at Q1s; accept or retune the secadero distractors; (b) the esmaltes title (`:197`) leans on Q1, optional «Una llamada de Bogotá»; (c) the LQG file should record the patio approval and the title fix.
    - **Merge prerequisite (VERIFIED by the reviewer):** #510 is `dirty`. main now has SITE_CLASS_COUNT 373; the next main merge conflicts in `app/site-facts.ts`, `tests/lesson-sale.test.mjs`, `tests/day-pass.test.mjs`, `tests/site-facts.test.mjs` and `public/brand/ads/manifest.json`; expected count after the merge 374 (HYPOTHESIS).
    - Why not applied: #510 cannot ship before R5 anyway, and the fix belongs with the main merge, the LQG update and a G4 delta check in one pass.
  - **Checks (local, Linux):** `node --test tests/escucha-3d-provable-gate.test.mjs` 24/24; full `npm test` at `7cb4cdca` (clean worktree, fresh `npm ci`, `SPANISHCUE_TEST_WORKER_TIMEOUT_MS=180000`): exit 0, **2,357 pass, 0 fail** across 48 test runs. CI on every pushed head: no failed check suite. `git diff --check` clean. `tsc --noEmit` not run (Python and test-file change only).
  - **Release of #765 (VERIFIED):**
    - Pipeline check first: a non-board CI + Auto Merge (#766) was then running (02:18:51–02:48:09Z), followed by its deploys, so the run waited; at 02:58:54Z there was no `automation/merge-lock` and no CI/deploy run in progress or queued, and #765 was mergeable (clean). Marked ready at 02:59:13Z, after the full suite and the code review (APPROVE).
    - Non-board #767 (material-ele title revert; files `app/material-ele/guias.ts`, `seo-rewrites.ts`, a doc) merged first at 03:22:17Z. #765's merge job re-verified against that main.
    - Merged at 03:31:23Z as **`6f837cc6`**. The scripts, the test file and `docs/board/` are identical to PR head `819779ca`. CI + Auto Merge [48217365564](https://github.com/agnremote-code/spanishcue-web/actions/runs/48217365564) succeeded. #720 is now marked merged (its head is on main).
    - Staging [48221547385](https://github.com/agnremote-code/spanishcue-web/actions/runs/48221547385) succeeded (job 148022719843).
    - Production [48222187386](https://github.com/agnremote-code/spanishcue-web/actions/runs/48222187386) succeeded (job 148024882473, 03:36:43–03:41:04Z): it deployed SHA `6f837cc6`, "Production smoke" passed, and the rollback was skipped.
    - main = production = `6f837cc6`.
    - No changed URL to smoke: the release changes only an offline gate script, its test and board docs, so nothing a learner or teacher sees changed. There is no PUBLISHED.md entry for that reason. The Tue 12-08 #717 entry in PUBLISHED.md stays under "Pending verification" (proxy 403).
    - Records: this records PR #768 (`claude/wed-3d-records-20261209`), checked against the API by a fresh agent as Alejandro: APPROVE WITH CHANGES (one time corrected), applied.
  - **Next action:** (1) Fri 12-11: W50 item 4 (A1 repair, La casa listening), the W50 assessment, and this records PR if it is still a draft (pipeline check, then mark ready; docs only). (2) Next Taller pass (any 3D slot): merge main into #510 (count → 374), apply G4 blocker 1 and update the LQG file, then a G4 delta check. It stays draft until R5, the STT workflow and a VALID `--seeded` run, which now includes the Part B manifest check. (3) The W50 item 1 owner list is still open.
- **2026-12-08 (Tuesday SEO routine): PR #717** (branch `claude/seo-tuesday-2026-12-08`, base main `f4a4c5ab`). Run-start marker pushed at 02:09Z (W50 item 0). Mon 12-07: **no marker** (no Monday board branch or PR found, VERIFIED from the PR list and remote branches). Subscription usage: **UNKNOWN**.
  - **Fri 12-04 records (W50 item 0):** they sat in draft #706 (reviewed, left draft while the merge lock was busy). This run merged that branch unchanged into #717 (`git merge`, no conflict), so they reach main with this PR; GitHub marks #706 merged once its head is on main (`ci-automerge.yml` uses merge commits).
  - **W50 item 5: DONE.**
    - **Search Console (VERIFIED, Windsor, data through 12-05):** [evidence/2026-12-08-search-console.md](evidence/2026-12-08-search-console.md). 28 days 11-08..12-05: **484 clicks / 39,784 impressions / position 18.14**. Rolling 7 days 11-29..12-05: 202 / 27,500 / 19.27 (previous 7 days: 156 / 10,277). ISO W49 is not complete in the data (12-06 missing): 6 days give 181 / 23,942.
    - Non-board `/conjugacion/`: **78% of 7-day impressions, 5% of clicks** (21,455 impressions, 11 clicks), with its daily impressions falling since 12-01.
    - Generated level pages (BOARD-DECISION-007 table): **60 pages with impressions, 135 clicks (28% of site), 1,262 impressions, weighted position 9.29** (12-01: 58 / 99 / 953 / 8.87). Their clicks grew; their share fell because site clicks grew faster.
    - **Notes for the non-board streams, recorded and not acted on (AGENTS.md rule 3):** (a) `/guides/online-spanish-tutor-rates`: 366 impressions on «spanish tutor cost/pricing» at position 8.7–8.8 with **0 clicks** (12-01: 158). HYPOTHESIS: the snippet does not show a price range. (b) `/conjugacion/<verb>` (1,258 near-template pages): whether they meet the BOARD-DECISION-007 hub standard (H2, H3) is unchecked by the board.
    - Indexed count UNKNOWN (R1).
  - **[BOARD-DECISION-009](decisions/BOARD-DECISION-009-vocabulary-topic-fit.md) ADOPTED v2 (Martin N4/N5):** vocabulary topics list a grammar or phonetics class only when the topic names it in `ids` (9 topics, Martin's allowlist). Regex accidents (e.g. 429 under emociones, 459 under números) leave; classes that really teach the words (551 números cardinales, 338 la hora, 335 cuerpo y ropa, 392 emociones…) stay. Functions and culture are out of scope on purpose. Votes: Martin APPROVE WITH CHANGES → DELTA APPROVE; Sofia APPROVE WITH CHANGES → DELTA APPROVE; the facilitator's draft in Alejandro's slot is not counted. Record: [transcripts/2026-12-08-tuesday-seo.md](transcripts/2026-12-08-tuesday-seo.md).
    - **Implemented in #717** (`app/material-ele/temas.ts`, guard in `tests/material-ele-copy-quality.test.mjs`). Generator diff main → branch (VERIFIED, facilitator and Sofia separately): 474 → 473 pages; only vocabulary pages change; no class is added anywhere; lessonIds change on 72 vocabulary pages, the class-count H1 on 54; titles and paths unchanged. **One retirement:** `/material-ele/vocabulario/numeros-horas-y-fechas/b2` → 308 to its topic (0 clicks, 3 impressions in 28 days); it joins the 2027-02-16 re-measure list. `familia` and `ropa-y-descripcion-fisica` each lose their only free class (accepted, §3.2a). The guard fails when only the vocabulary filter is disabled (mutation) and on main's file.
    - **Sofia: CODE APPROVE** on `413aa652`, 0 blockers; her notes 1–2 applied (test no longer passes vacuously; doc count wording).
  - **Checks (local, Linux):** full `npm test` at `413aa652`: exit 0, **2,330 pass, 0 fail** across 48 test runs (full history fetched, `SPANISHCUE_TEST_WORKER_TIMEOUT_MS=180000`). After the review-note commit (test assertion + docs): material-ele-copy-quality + material-ele-temas + seo-prune 36/36, mutation re-checked. eslint on the changed files clean. `git diff --check` clean. `tsc --noEmit` not run.
  - **Owed smokes still pending:** the sandbox proxy refuses spanishcue.com (`CONNECT tunnel failed, response 403`; WebFetch `ENOTFOUND`). Owed: `/material-ele/formatos/comprension-auditiva/a1` (11-24 strings), `/material-ele/vocabulario/compras-y-dinero/a1` (12-01 strings), and after this release the 308 of `/material-ele/vocabulario/numeros-horas-y-fechas/b2`.
  - **Release of #717 (VERIFIED):**
    - Pipeline check first (02:29Z): no `automation/merge-lock`, no workflow run in progress or queued, main unchanged at `f4a4c5ab`, PR mergeable (clean). Marked ready at 02:29Z, after the checks, both votes and Sofia's CODE APPROVE.
    - Merged at 02:52:03Z as **`a529946a`**; its tree is identical to PR head `281fc6dc`. CI + Auto Merge [47971283647](https://github.com/agnremote-code/spanishcue-web/actions/runs/47971283647) succeeded. #706 is now marked merged (its head is on main).
    - Staging [47974272939](https://github.com/agnremote-code/spanishcue-web/actions/runs/47974272939): staging smoke passed; it promoted the SHA.
    - Production [47974877776](https://github.com/agnremote-code/spanishcue-web/actions/runs/47974877776) succeeded. "Production smoke" passed (job 147169712460, 03:01:17–03:01:33Z, `"passed": true` twice: production and lesson-reports smoke, origin https://spanishcue.com), and the rollback was skipped.
    - main = production = `a529946a`.
    - **The changed vocabulary URLs and the new 308 were not smoked individually** (proxy 403). PUBLISHED.md lists the release under "Pending verification".
    - Records: this records PR #720 (`claude/board-tue-seo-records-20261208`), reviewed by a fresh agent as Alejandro against the API: APPROVE WITH CHANGES (smoke step time and the second pass), both applied.
    - **Records PR #720 left as a DRAFT (VERIFIED).** Reviewed (fixes applied) and docs only, but `automation/merge-lock` was held by non-board merges at every check from 03:03Z to 04:30Z (#718, #719, #721 and more merged in that window). The rule is to wait or stop, never to mark ready while the lock is held. **Next run, first action:** if #720 is still a draft, run the pipeline check (no lock, no CI/deploy run in progress or queued, no merge conflict) and then mark it ready.
  - **Next action:** Wed 12-09: W50 items 2/3 as planned (BOARD-DECISION-008 Part B checker if Monday's slot did not run it — Monday left no marker, so item 1 (owner list) and item 2 are both still open). Candidate for a later SEO slot: a real free family-vocabulary class (Martin, separate content decision).
- **2026-12-04 (Friday 3D + assessment routine): PR #701** (branch `claude/friday-assessment-20261204`, base main `6fd26004`). Run-start marker pushed at 02:10Z (`3f26235a`, W49 item 0). Thu 12-03 left its records (#670). Subscription usage: **UNKNOWN**.
  - **Board:** two fresh subagents, both as Alejandro. One did the G4 review of the repair; the other wrote the W49 assessment from the facilitator's facts sheet. Sofia and Martin were not convened: Martin authored the strings on 12-02 and may not review them, and no build work was needed. The facilitator relayed one delta request to the G4 reviewer. There were no messages between executives, so there is no transcript.
  - **Unit: gated repair, HR Crisis A1 (HR1 + HR5)**, W49 item 8. LQG file: [hr-crisis-repair-a1-past-20261204.md](../audits/hr-crisis-repair-a1-past-20261204.md).
    - This session's permission check allowed the edit to `app/hr-crisis/` that was refused on 12-02.
    - HR1 (`e7a093b3`): Martin's strings applied verbatim. The A1 m5-informe, m6-crisis and m6-mensaje no longer `need` the past tense; `pasado` is now a bonus. On main, correct present-tense A1 answers got `otra`/`casi`; on the branch they get `bien` (`evaluate()` re-run by the facilitator and by G4).
    - HR5: the A1 listening option «Que Carmen va con él» became «Salir con Carmen». The audio digest is unchanged (G4 recomputed every hr/a1 digest, all equal to the manifest).
    - **G4:** a fresh agent as Alejandro returned **APPROVE WITH CHANGES** with two blockers:
      - (1) the m5 A1 prompt never asked for the required time word, so answers without «esta semana» got `casi`;
      - (2) the Portuguese help for m5 (one per task, every level) told A1 learners «Conte usando o passado».
    - Both blockers were applied verbatim in `6607e625`, with tests. **DELTA APPROVE**, 0 blockers.
    - Deferred G4 notes (they affect every level, so they need their own repair):
      - the `dinero` check misses «paga/cobran»;
      - `numero` matches the article «una»;
      - «pago» earns a false `pasado` bonus;
      - the «Lucía» hint assumes the m1 hire;
      - the m6 PT help still frames the task as past narration.
      - HR4 is left alone (it is in `lines`, so changing it means an audio rebuild).
    - Regression test (`tests/hr-crisis.test.mjs`, last test): fails on main's `m5-m6.mjs` and on main's `a1.json`, passes on the branch (16/16).
  - **Checks (local, Linux):**
    - Full `npm test` at `e7a093b3`: exit 0, **2,307 pass, 0 fail** across 47 test runs (`git fetch --unshallow`, `SPANISHCUE_TEST_WORKER_TIMEOUT_MS=180000`).
    - Full `npm test` at `2d2aea69` (after the G4 fixes): exit 0, **2,307 pass, 0 fail** across 47 test runs. A first attempt failed only at the neutral-Spanish guard, which scanned `public/llms-full.txt` (82 findings). That file is a gitignored build output left by the previous run's build, so a fresh CI checkout never has it. It was removed and the run repeated. Harness note: `test:language` scans gitignored generated files when they are present.
    - `test:language` exit 0 at both code heads. `check-escucha-3d.mjs hr A1` OK. eslint on the changed files clean. `git diff --check` clean.
    - CI on every pushed head: no failed check suite.
  - **W49 assessment:** [assessments/2026-W49.md](assessments/2026-W49.md), facts in [evidence/2026-12-04-w49-facts.md](evidence/2026-12-04-w49-facts.md).
    - Search Console (data through 12-01), 28 days 11-04..12-01: **390 clicks / 25,130 impressions / position 16.62**. /material-ele has 72 % of page clicks; non-board /conjugacion has 69 % of impressions and 2 % of clicks. Indexed count UNKNOWN (R1).
    - Sixth week with no new board world. **Ungated featured multi-level worlds: 11 → 16** (non-board 286, 287, 288, 289, 292).
  - **W48 carry-over closed:** #598 (Madrid infectada repair, `f3d8c25d`) had no recorded release. This run read it: staging 45931325889 and production 45931728881 succeeded, and "Production smoke" (job 140285655452) passed with the rollback skipped. Its PUBLISHED.md entry goes in this run's records PR.
  - **Release of #701 (VERIFIED):**
    - Pipeline check first: no `automation/merge-lock`, no deploy run in progress, main unchanged at `6fd26004`. Marked ready at 02:38Z, after the checks and the G4 DELTA APPROVE.
    - Merged at 03:00:17Z as **`5f0291d6`**. Its tree is identical to PR head `fb056536`. CI + Auto Merge [47253159982](https://github.com/agnremote-code/spanishcue-web/actions/runs/47253159982) succeeded.
    - Staging [47255878334](https://github.com/agnremote-code/spanishcue-web/actions/runs/47255878334): its staging smoke passed (03:04:54–03:05:22Z), and it promoted the SHA to production.
    - Production [47256527536](https://github.com/agnremote-code/spanishcue-web/actions/runs/47256527536) succeeded. "Production smoke" passed (job 144785084999, 03:10:03–03:10:15Z, `"passed": true` twice, origin https://spanishcue.com), and the rollback was skipped.
    - main = production = `5f0291d6`.
    - **`/hr-crisis` was not smoked on its own.** It is a PRO route, and the sandbox proxy still refuses spanishcue.com (HTTP 403). Records: this records PR (`claude/friday-records-20261204`).
    - **Records PR #706 left as a DRAFT (VERIFIED).** It passed a fresh-agent records review (blocker fixed, then DELTA APPROVE), and its CI is clean. But `automation/merge-lock` was held by non-board merges at every check from 03:15Z to 05:14Z (#657, #677, #702, #705 and more merged in that window). The rule is to wait or stop, never to mark ready while the lock is held. **Next run, first action:** if #706 is still a draft, run the pipeline check (no lock, no CI/deploy run in progress, no merge conflict) and then mark it ready. It is docs only.
  - **Next action:** the W50 plan in [assessments/2026-W49.md §6](assessments/2026-W49.md). First, every release gets its records in the same run. Monday: the ranked owner list, then the BOARD-DECISION-008 Part B checker commit.
- **2026-12-03 (Thursday reliability routine): PR #669** (branch `claude/thursday-review-20261203`, base main `258f995e`). Run-start marker pushed at 02:05Z (W49 item 0). Wed 12-02 left its records (#645). Subscription usage: **UNKNOWN**.
  - **Board:** two fresh subagents. Sofia did the read-only audit of every backend surface changed since `35fcefe4` (the last Thursday merge), 49 backend files. Alejandro did the independent code review of the fix: **APPROVE**, 0 blockers. Martin was not convened, because no content changed. The executives did not message each other; the facilitator briefed them and read their reports. No inter-executive messages, so no transcript.
  - **Fixed in #669: N1, MEDIUM, VERIFIED. A single-class buyer («Clase suelta · US$4,90», live since 12-01) got 403 on that class's audio.**
    - Cause: the build wrapper (`scripts/protect-client-assets.mjs:698-705`) answers every encrypted `/audio/*` file through `mayReadPrivateMedia` before the Worker runs. That gate knew PRO/owner, the gift cookie and the student pass, but not a purchase. So the Worker's `ownedLesson` audio branch (`worker/index.ts:420-422,447`) never ran for encrypted files.
    - Affected classes: 15 of the 30 on sale have audio (46, 110, 115, 119, 140-142, 144-150, 219; Alejandro's count).
    - Fix: `worker/private-asset-auth.ts` now opens only the sold class's own audio, and only to the verified, active account that owns it (`ownsLesson`, the Worker's rule). Firebase is verified once per request. `hasFullLibraryAccess` is unchanged.
    - Side effect (review note c): a purchase made by email before sign-up is now bound to the account the first time the buyer plays its audio too, not only when they open the page.
    - Regression test: the last test in `tests/lesson-sale.test.mjs`. It fails against main's gate and passes with the fix. It also checks that other classes, other media, chunks, strangers, disabled accounts and anonymous visitors stay closed.
  - **Found, not fixed:**
    - **N2, LOW, HYPOTHESIS (Sofia):** `app/api/billing/lesson/status/route.ts` is an anonymous GET. For any well-formed unknown `txn_` id it calls Paddle's API every time, and GETs are not rate-limited. It also returns `emailHint` (2 characters + domain) to anyone who holds the `txn` id. Billing area (rule 6: #360/#283 open), so it is for the billing owner.
    - **Review note b:** the `ownedLesson` audio check in `worker/index.ts:420` is now effectively dead for encrypted audio. It needs a comment, or a shared helper next to `lessonAudioPath` (note d). `worker/index.ts` is held by non-board #556 (rule 5), so this is deferred.
    - **M1, still open and wider (Sofia, `db/paddle-billing.ts:238-242`):** the earliest-payment query now uses `amount_cents >= 1000`. It still counts the 1791-cent 10% trial, and now also the 8800-cent first-year charge of the US$88 annual offer. Either one becomes the earliest payment, so the Founder slot is never claimed. Billing area, blocked by rule 6.
    - **L1:** mitigated, because `DISCOUNT_10_OFFERED=false` (`app/promo-config.ts:79`).
    - **L2, L3, L4:** open and unchanged. L4 is blocked by #556 on `worker/index.ts`. L3 (`app/newsletter/account-backfill.ts`): the only way an account stalls is an email that fails `validEmail`, so its real impact is low; it was not fixed today.
  - **Checked clean (Sofia):**
    - **PRO-class public preview (#661):** served only in the denied branch for a clean GET with no query and no RSC; always `private, no-store`; only metadata plus two examples; no private chunk or premium media. `?level=` and client navigation still redirect. Markdown twins go back through every gate. `ai-search-verify` needs Cloudflare's verified-bot flag or a published IP range, never the User-Agent alone, and it only skips the rate limiter.
    - **Single-class sale:** verified from Paddle only, at 490 cents, idempotent, scoped to that lesson. The header is stripped and set by the server.
    - **Day pass, funnel events** (rate-limited, 1 KB, prepared statements), **/admin/embudo** (owner-gated twice), `clase-completa`, `verb-trainer/access`, and all new SQL is bound.
  - **CI and deploy health (VERIFIED, runs API, 498 runs since 11-26 03:00Z):**
    - main = production = `258f995e`. Production run [47015236301](https://github.com/agnremote-code/spanishcue-web/actions/runs/47015236301) succeeded. The scheduled smoke [46792949343](https://github.com/agnremote-code/spanishcue-web/actions/runs/46792949343) (12-02 02:09Z) passed.
    - Deploy Production: 70 success, 19 failure. Deploy Staging: 80 success, 26 failure, 3 cancelled.
    - The failures fall into three kinds, and in each case production stayed safe and a later SHA deployed:
      - (a) the known overlap refusals ("Enforce a single production deployer" / "Promote verified staging SHA");
      - (b) 7 production refusals "Require SHA to be on main and CI-verified" ("SHA has failed or cancelled checks"), on SHAs whose own staging run had failed;
      - (c) **5 staging rollbacks after a failed smoke.** Three were main merges where a feature changed public behaviour without updating `scripts/production-smoke.mjs`. #642 (price source, US$12.90 test month) failed the price assertion, and so did the next merge #643, which carried it. #661 (the PRO preview answers 200) failed the redirect check. The follow-up smoke PRs #644 and #664 fixed them. The other two (`5739e161`, `f47586cf`) are not on main.
      - **Pattern:** feature PRs that change smoke-visible behaviour keep forgetting the smoke. Staging caught every one, but each cost a release cycle.
    - CI + Auto Merge: 104 success, 78 failure, 25 cancelled, 15 skipped, 3 action_required. **No failure on main.** The failures are spread over 52 feature branches.
    - Escucha 3D audio: 2 failures; Trainer voice: 2; Preview Branch: 1. All on feature branches.
    - No `automation/merge-lock` at 02:20Z.
    - **Paddle `lastEventAt` is still `1793797447` = 2026-11-04 13:04Z** (smoke 46792949343): 28 days with no stored live Paddle webhook, now including the single-class sale launch. `destination: unavailable`, `paddle_api_403` unchanged. Owner item (i) stands.
  - **Checks (local, Linux):**
    - Full `npm test` at `88f88366` (the fix; later commits are docs only): exit 0, **2,267 pass, 0 fail** across 46 test runs. Full history was fetched and `SPANISHCUE_TEST_WORKER_TIMEOUT_MS=180000` was set.
    - The new test fails against main's `private-asset-auth.ts` and passes with the fix.
    - Related suites (`jugar-student-pass`, `newsletter`, `autoestudio-pass-boundary`, `security-hardening`, `billing-entitlement`): 47/47.
    - eslint on the changed files: clean. `git diff --check`: clean. `tsc --noEmit`: the same 3 errors as main. `validate:artifact` was not run.
    - `tests/wave3-preservation.test.mjs` (not in `npm test`) fails on main in this checkout too, so it is unrelated.
  - **Release of #669 (VERIFIED):**
    - Pipeline check first: no `automation/merge-lock`, no run in progress, main unchanged. Marked ready at 02:24Z after the checks and Alejandro's APPROVE.
    - Merged at 02:46:43Z as **`06510cec`**; its tree is identical to PR head `da27a9ac`. CI + Auto Merge [47019398328](https://github.com/agnremote-code/spanishcue-web/actions/runs/47019398328) succeeded.
    - Staging [47022455200](https://github.com/agnremote-code/spanishcue-web/actions/runs/47022455200) and production [47023055595](https://github.com/agnremote-code/spanishcue-web/actions/runs/47023055595) both succeeded. "Production smoke" passed (02:55:19–02:55:30Z, `"passed": true`, origin https://spanishcue.com), and the rollback was skipped.
    - main = production = `06510cec`.
    - **The buyer path itself was not smoked in production.** That needs a real single-class buyer's session, and the sandbox proxy still refuses spanishcue.com (HTTP 000). The owner, or a session holding a buyer account, should play `/audio/grammar-classroom/110.mp3` (or another sold class with audio) once.
  - **Next action:**
    1. Billing owner: M1 (now also the US$88 annual), N2, L1. Close or decide #360/#283 (rule 6). Paddle delivery-log check (28 days silent, through the single-class launch).
    2. When #556 merges: review note b/d (shared sold-audio helper, plus a comment on the Worker branch) and L4.
    3. Next Thursday: L3; the BOARD-DECISION-005 review date (first Thursday after 12-10, so 12-17).
- **2026-12-02 (Wednesday 3D routine): NO unit shipped.** Records PR #645 (branch `claude/wednesday-3d-20261202`, base main `5dd1396c`) and board draft #510 (Taller refresh). Run-start marker pushed at 02:10Z (`36b8c4e0`, W49 item 0). Tue 12-01 left its marker (#616). Mon 11-30 ran no slot. Subscription usage: **UNKNOWN**.
  - **Why no unit (VERIFIED):** the backlog 3D items are blocked. Ascensor #282 is held on R4. Taller #510 needs R5, then the STT workflow and a VALID run, and B4 (cover) and B5 (unheard clips) are also open. R5 is still open: Codex #209 (last updated 2026-10-16) and #282 still hold `.github/workflows/**` (open-PR file lists checked at 02:11Z). No open PR touches `scripts/generate-escucha-3d-audio.py`. The fallback gated repair, HR Crisis A1 HR1 (below), was authored but **not applied**: the session's permission check refused the write to `app/hr-crisis/misiones/m5-m6.mjs`, and the board did not work around it (W48 precedent). So nothing passed the gate, and nothing ships.
  - **Board:** convened. Alejandro, Sofia and Martin each ran as a subagent, with follow-ups by SendMessage through the facilitator. Record: [transcripts/2026-12-02-wednesday-3d.md](transcripts/2026-12-02-wednesday-3d.md).
  - **W49 item 3: DONE. [BOARD-DECISION-008](decisions/BOARD-DECISION-008-voice-recheck.md) ADOPTED 3 of 3 (both parts), LOCKED.**
    - Part A, erratum: BOARD-DECISION-006 §2.1 and §3.6(i) now read es-MX Dalia/Jorge (#529, `VERSION = 3`); the pitch table is unchanged. §2.3 is resolved on main, because the checker imports the generator (`check-escucha-3d-provable-stt.py:62-70,138-156,187-195`). Dalia vs Jorge discrimination stays a HYPOTHESIS, and same-gender stays UNPROVEN.
    - Part B, new condition 3.1(d): every real clip's manifest hash must equal the current generator digest, a missing entry or hash fails closed, and the checker calls the digest through `GEN` after a behaviour-neutral move of `generate-escucha-3d-audio.py:138` into a function. **The checker commit is not written yet** (§3.6: separate reviewed commit plus test).
    - Checks (Alejandro): `node --test tests/escucha-3d-provable-gate.test.mjs` 18/18; `hospital b1 --plan` exit 1, as expected (fail-closed); Taller `b1.json --plan` exit 0 with nothing missing.
    - Owner note: AGENTS.md:93 still says Emma/Florian. That is the owner's file, so the board did not edit it.
  - **W49 item 2: DONE (stays draft).** Sofia merged main into #510 with a real merge, no force-push: `eaf6f2a4` (14 conflicts, 285 kept beside 286/287; undo chain checked by script). She applied B1's five `context` strings (`04897aa2`; the patio string still needs G4) and updated the LQG (B4 and B5 OPEN, CPIO PENDING). She added `871c20d3`, which raises the public class count from 362 to 363 because main's `site-facts` test requires it.
    - **That count goes public only when #510 merges.**
    - The "Escucha 3D audio" run [46795570038](https://github.com/agnremote-code/spanishcue-web/actions/runs/46795570038) succeeded and committed `f4e37520`. Only the 8 `taller-b1-*` clips and their manifest entries were rebuilt. They are in Dalia/Jorge (HYPOTHESIS, from generator `VERSION = 3`; nobody has listened).
    - Full `npm test` at `871c20d3`: exit 0, 2,186 pass, 0 fail, 1 todo (the cover). `tsc`: the same 3 errors as main. Lint and validate:artifact were not run.
    - #510 head is now `f4e37520`.
  - **W49 item 6: DONE (audit).** Martin's [non-board-a1-sample-20261202.md](../audits/non-board-a1-sample-20261202.md): the A1 past-plot pattern is in all five sampled worlds, in two variants (forced present, leaked past). The leaked past is densest in the `escucha-3d/content/*/a1.json` listening files. G3 passes; G6 is PASS WITH NOTES for all five. **No H-severity finding, so no noindex and no level removal.**
    - Ranked repair candidates: (1) HR Crisis A1 HR1, the only defect that grades correct A1 answers as wrong; (2) the La casa listening; (3) Estrellas talk prompts; (4) «El tren» A1 T1/T2; (5) Crucero.
    - Sofia's A1 lint scope (6b) was not done. Martin's report includes a lint scoping note (§6b) for her.
  - **HR1 + HR5 repair: authored, NOT applied.** The strings are in [content/hr-crisis-a1-repair-20261202.md](content/hr-crisis-a1-repair-20261202.md), with Martin's read-only `evaluate()` evidence. HR4 is left alone, because it is inside `lines` and changing it would regenerate the audio.
  - **Checks for #645 (docs only):** full `npm test` (started at `14f6360f`; the later commits change only docs): exit 0, **2,167 pass, 0 fail** across 44 test runs, `SPANISHCUE_TEST_WORKER_TIMEOUT_MS=180000`. CI on each pushed head: no failed check suite.
  - **Independent review of #645:** a fresh agent (not an author), read-only: **APPROVE**, 0 blockers. It spot-checked the generator, the checker, the HR lines, the Taller commits, run 46795570038, the R5 file lists, Martin's `evaluate()` table (re-run) and every relative link. Non-blocking notes: the PR body placeholder (fixed); BD-008 Fact 8 dates #510's head as `8a17cfa1`, which was true when drafted (left as is).
  - **Next action:**
    1. **Fri 12-04:** apply the HR1/HR5 strings, if that session's permissions allow editing `app/hr-crisis/`. Then run the listed checks, write the LQG repair file, and get G4 from a fresh agent or Alejandro (not Martin). If the edit is refused again, report it and take «El tren» A1 T1/T2 or the Crucero repair only if those edits are allowed. Also write the W49 assessment.
    2. The BOARD-DECISION-008 Part B checker commit (with its test) can go in any 3D slot. It touches only `scripts/`, not `.github/workflows/**`, so R5 does not block it. Sofia's note (verify MP3 bytes) is for a later decision.
    3. Taller: G4 delta review of `8a17cfa1..f4e37520` (merge, B1 and its patio string, the site-facts count). B4 cover. B5 needs R5 and then a `--seeded` run.
    4. Owner list unchanged (R5 first). New item for the owner: AGENTS.md:93 is stale.
- **2026-12-01 (Tuesday SEO routine): PR #616** (branch `claude/seo-tuesday-20261201`, base main `08740fe2`). Run-start marker pushed at 02:12Z (`77d20ba7`, W49 item 0). Mon 11-30: **no marker** (no Monday board branch or PR found, VERIFIED from the PR list and remote branches). Subscription usage: **UNKNOWN**.
  - **W49 item 5: DONE (copy pass).** Sofia's NB1, NB2 and NB4 from 11-24, on the generated `/material-ele/<grupo>/<tema>/<nivel>` pages (`app/material-ele/temas.ts`):
    - NB1: «¿Con cuál empiezo?» no longer says «Con la primera de la lista» (grammar, function, culture). Grammar no longer claims «el orden del curso» or, in its meta description, «ordenadas de lo regular a lo irregular». The list is free first, then catalog order; only about 40 lessons carry a `curriculumOrder`. Grammar now points to the previous FAQ, which names every class of the level.
    - Grammar and vocabulary class-section intros say what the cards show: free classes first (only when the page has one; 144 pages have none), then level, duration and class type.
    - NB2: **45 of 97 vocabulary level pages also list grammar or phonetics classes** (VERIFIED by running the generator). Their intros now call only the conversation/listening classes scenes and name the rest by type («…; las otras cinco son clases de gramática»).
    - NB4: allowlist tests for list intros and «¿Con cuál empiezo?» openings, free-first checked on the rendered cards, NB1/NB2 guards. The 3 new tests fail on main's `temas.ts` and pass on the branch (checked by the facilitator and again by Sofia).
    - No path, title, H1, lessonIds or indexing change (Sofia regenerated all 465 pages). Meta descriptions changed only on the 80 grammar level pages.
    - Not done: Martin's N4/N5 (topic fit, e.g. grammar class 429 under emociones). Changing topic membership changes lessonIds and could retire level pages, so it needs its own decision. The 45-page count above is its evidence. The vocabulary meta description («dentro de situaciones reales, con audio y tarea oral») is collective, not per class, and was left.
  - **Search Console (VERIFIED, Windsor, data through 11-28):** [evidence/2026-12-01-search-console.md](evidence/2026-12-01-search-console.md).
    - 28 days (11-01..11-28): **300 clicks, 12,558 impressions, position 15.56** (11-24 pull: 148 / 2,417 / 13.20).
    - **From 11-26, 82% of site impressions come from the 1,258 non-board `/conjugacion/<verb>` pages** that shipped on 11-25 (`392a6a7f`): 7,345 of 8,946 impressions on 11-26..28, 6 of 68 clicks. This alone explains the drop in average position (HYPOTHESIS on cause; dates VERIFIED). Not a board action. Whether those pages meet the Indexable Teacher Page standard was not checked.
    - Generated level pages: 58 with impressions, **99 clicks (33% of the site)**, 953 impressions, weighted position 8.87 (11-24: 54 / 487 / 9.61).
    - Watch item `juegos-de-conversacion/b2`: W47 9.5 → W48 6.5 on about 30 impressions a week. It has recovered; **watch closed**.
    - `spanish tutor cost` is now 140 impressions at position 8.9 with 0 clicks on the non-board `/guides/online-spanish-tutor-rates`. **Snippet note for the non-board /guides stream** (HYPOTHESIS: the title/description don't answer the price question). Not acted on.
    - Indexed count UNKNOWN (R1).
  - **Board:** Sofia as a fresh subagent did the code review: APPROVE WITH CHANGES (blocker B1: a new grammar FAQ sentence was false on 9 pages), then DELTA APPROVE at `fbe5a809`. Her two non-blocking delta notes were applied in `e3b3f746`. Alejandro and Martin were not convened (no vote, no content). Record: [transcripts/2026-12-01-tuesday-seo.md](transcripts/2026-12-01-tuesday-seo.md).
  - **Checks (local, Linux):**
    - Full `npm test` at `ce26ae1b`: 1 fail. `tests/material-ele-temas.test.mjs:89` requires the vocabulary and grammar list intros to differ. Fixed in `fbe5a809`.
    - Full `npm test` at `fbe5a809`: exit 0, **2,121 pass, 0 fail** (full history fetched, `SPANISHCUE_TEST_WORKER_TIMEOUT_MS=180000`).
    - After the copy-only delta (`e3b3f746`): `material-ele-copy-quality` + `material-ele-temas`, 26/26. Full `npm test` at `e3b3f746`: exit 0, **2,121 pass, 0 fail**.
    - eslint on the changed files: clean. `git diff --check`: clean. `tsc --noEmit`: 3 errors, all in files this PR does not touch (`app/estados-unidos-a2-b1/data.ts` ×2, `app/noche-abierta/voice.ts`).
  - **Release of #616 (VERIFIED):** marked ready at 02:40Z after the checks and Sofia's DELTA APPROVE. Merged 03:01:45Z as `d6ba46b3`; main = `d6ba46b3`. The merge also carries another PR's `docs/clases-3d/LECCIONES.md` from main, and otherwise matches PR head `e67c69f4`.
    - CI + Auto Merge [46562834009](https://github.com/agnremote-code/spanishcue-web/actions/runs/46562834009), Deploy Staging [46566816286](https://github.com/agnremote-code/spanishcue-web/actions/runs/46566816286) and Deploy Production [46567264160](https://github.com/agnremote-code/spanishcue-web/actions/runs/46567264160): all succeeded.
    - "Production smoke" passed (job 142369263950, 03:20:27–03:20:37Z, `"passed": true`), and the rollback was skipped.
    - **The changed URLs were not smoked individually** (proxy CONNECT 403 again). PUBLISHED.md lists the release under "Pending verification".
  - **Next action:**
    - Martin's N4/N5 topic-fit question, as a small decision (Alejandro drafts): should vocabulary topics list grammar classes at all? Use the 45-page evidence. Any lessonIds change needs the H7 retire/308 path.
    - Pass the `online-spanish-tutor-rates` snippet note and the `/conjugacion/` Indexable-Teacher-Page question to the non-board stream (no board edits to their files).
    - Owed smokes (11-17, 11-24 and this release): the sandbox proxy still refuses spanishcue.com. Any session that can reach the site should check `/material-ele/formatos/comprension-auditiva/a1` (11-24 strings) and `/material-ele/vocabulario/compras-y-dinero/a1` («las otras cinco son clases de gramática»).
    - Wed 12-02: W49 items 3 and 6 as planned.

- **2026-11-27 (Friday 3D + assessment routine): PR from branch `claude/friday-assessment-20261127`** (base main `db25cc2a`). Run-start marker pushed at 02:11Z (W48 item 0). Thu 11-26 left its marker (#543/#544). Subscription usage: **UNKNOWN**.
  - **R5 still open (VERIFIED, open-PR list at 02:12Z):** Codex #209 and board draft #282 both still hold `.github/workflows/**`. So «El taller de la greda» (#510) still cannot reach a VALID STT run and was **not touched**. B1, B4 and B5 are also still open.
  - **New (VERIFIED, merge list):** non-board #529 (11-25 04:52Z) regenerated every escucha-3d clip with es-MX Dalia/Jorge (`scripts/generate-escucha-3d-audio.py` `VERSION = 3`). That was after the Taller build head `8a17cfa1`. #510 has not merged main since, so its clips are the old voices, and any evidence on them is void. BOARD-DECISION-006 §2.1 (Emma/Florian) is out of date and needs re-checking (W49 item 3).
  - **Unit: gated repair, «Madrid infectada»** (W48 item 7, the leak-repair queue; reported as a **repair**). Code commit `36a6b16b`, NB1 in a later commit.
    - The kit `disposeGroup` InstancedMesh gap was checked first and has **no live effect**. No world that relies on the kit's `disposeGroup` builds an InstancedMesh without its own local free (grep over the kit3d importers). So it was not counted as a unit.
    - Fixed (1): the replayed finale boat was only detached (11-11 review NB4). `disposeBoat()` now frees its geometries and the flag's own material. The shared `solid()` materials stay alive.
    - Fixed (2): Madrid had no `webglcontextlost` handler, so a lost context froze the world. The handler now stops the loop and calls `onFail` (the 2D map). Cleanup removes the listener before its own `forceContextLoss()`.
    - Tests: two new regression tests in `tests/madrid-infectada-gpu.test.mjs`. Both fail on main's `World3D.tsx`.
    - LQG file: [madrid-infectada-repair-boat-context-20261127.md](../audits/madrid-infectada-repair-boat-context-20261127.md).
    - **G4:** a fresh agent as Alejandro, in its own worktree: **APPROVE**, 0 blockers. It re-ran fail-on-main and 5 mutations. NB1 was applied: test 3 now asserts that nothing is drawn after the loss, and a handler without the `disposed` set fails it. NB2–NB4 were accepted with no change.
    - **Browser (SwiftShader, `qa-feria-browser.mjs --madrid-gpu`):** 5/6 on the branch. The unmount checks pass, `failed: false` (the forced loss on unmount does not trigger the fallback), and the remount is non-blank.
    - The one failure is the 1280 px Metro-trip guard, with textures 84 → 85. **It reproduced twice on main's code**, so this change did not cause it. It is a harness flake to look at.
  - **Checks (local, Linux):** full `npm test` at `36a6b16b` (+ the docs-only facts sheet): exit 0, **2,053 pass, 0 fail** (pinned baselines fetched, `SPANISHCUE_TEST_WORKER_TIMEOUT_MS=180000`). An earlier run was contaminated: the facilitator swapped in main's files for the browser comparison while it ran. It was discarded and re-run. After NB1 (test file only), the Madrid GPU tests passed 3/3. eslint on the changed files: clean. `tsc`: only the 3 errors already on main. `git diff --check`: clean.
  - **W48 assessment:** [assessments/2026-W48.md](assessments/2026-W48.md). Alejandro wrote it as a fresh agent from the facts sheet [evidence/2026-11-27-w48-facts.md](evidence/2026-11-27-w48-facts.md).
    - Search Console (data through 11-24), 28 days 10-28..11-24: **210 clicks / 3,212 impressions / position 12.32**. W47 full week: 86 / 1,498. /material-ele: 153 clicks, weighted position 10.1. Indexed count UNKNOWN (R1).
    - Fifth week with no new board world.
    - Ungated featured multi-level worlds: 9 → **11** (#514 Objetos perdidos, #515 Lluvia de estrellas).
    - Item 6 (the non-board A1 sample and the lint scope) was **missed**.
  - **Board:** Alejandro, twice, as separate fresh subagents: one wrote the assessment, the other did the G4 review. Sofia and Martin were not convened, because no content changed and the build was a small repair. No inter-executive messages, so no transcript.
  - **Release:** recorded after the merge (records PR).
  - **Next action:** the W49 plan in [assessments/2026-W48.md §6](assessments/2026-W48.md):
    1. Mon 11-30: the ranked owner requests (R5 first), and the Taller refresh (merge main for the new voices, B1, CPIO, G4 delta).
    2. Wed: the BOARD-DECISION-006 §2 re-check and item 6 (owed).
    3. The STT gate only once R5 clears.
- **2026-11-26 (Thursday reliability routine): PR #543** (branch `claude/board-thursday-2026-11-26`, base main `4c4c05d3`). Run-start marker pushed at 02:05Z (W48 item 0). Wed 11-25 left its marker (records PR from `claude/wednesday-3d-20261125`). Subscription usage: **UNKNOWN**.
  - **Board:** two fresh subagents. Sofia did the read-only audit of every backend surface changed since `08a49e05` (the last Thursday review). Alejandro did the independent code review of the fix (**APPROVE**, 0 blockers; NB2 and NB3 applied, NB1 applied as well). Martin was not convened, because no content changed. The executives did not message each other; the facilitator only briefed them and read their reports. There were no inter-executive messages, so there is no transcript.
  - **Fixed in #543 (VERIFIED defect, from the 11-23 run):** `scripts/check-escucha-3d.mjs` with a lower-case level (`taller b1`) checked no file and still printed OK. Unknown games or levels also printed OK. Now the level and game ignore case, an unknown game or level exits 1, and the OK line says how many files were checked. The regression test is in `tests/escucha-3d.test.mjs`: it fails against main's script, and a mutation that drops only the case normalisation fails it too. The Taller runs on 11-23 and 11-25 were recorded with upper-case `B1`, so they did check the file; any run recorded with a lower-case level proved nothing.
  - **W48 item 5:**
    - **F2 (promo-status cache): NOT done.** Billing still has other open PRs (#360 draft, #283; #257 adds a checkout offer), so rule 6 blocks it.
    - **Favorites step: did NOT recur.** No production run since 11-19 failed in "Prepare account favorites table" (runs API, 243 runs since 11-19 03:00Z).
    - **Paddle `lastEventAt` re-read (VERIFIED, Production Smoke Monitor run [45705989659](https://github.com/agnremote-code/spanishcue-web/actions/runs/45705989659), 11-25 21:37Z):** still `1793797447` = **2026-11-04 13:04Z**. That is 21 days with no stored live Paddle webhook event, covering the whole promo week (`semana-099-20261117`, active) and the new 10% offer. `destination: unavailable`, `paddle_api_403` unchanged. Whether this is no sales or failed delivery is UNKNOWN; owner item (i) stands. The sandbox proxy still refuses spanishcue.com directly.
  - **Found, not fixed (Sofia, audit of 08a49e05..4c4c05d3):**
    - **M1, MEDIUM, VERIFIED (Sofia's trace; facilitator re-read `db/paddle-billing.ts:238-241`): customers on the 10% first-month offer (7b6ebbcb) never claim a Founder slot.** The offer's first charge (1791 cents) is a trial charge (`app/promo-config.ts:17`), so `isFirst` is false for it. But the "earliest" query counts every payment with `amount_cents >= 1500`, which includes 1791. At the first US$19.90 renewal the earliest payment is still the 1791 one, so `isFirst` stays false: no `claimFounderSlot`, no `first_subscription_paid` event, and `founder_offer_state.claimed` undercounts, so the 1,000 cap can be passed without anyone noticing. `trialBefore` (`:297`, `IN (200, 99)`) also omits 1791. Suggested fix: exclude `TRIAL_CHARGE_CENTS` from the earliest query and use it in `trialBefore`, plus a `discount-10.test.mjs` case (1791 trial then 1990 renewal → `kind === "first"` and a `founder_assignments` row). **Not changed: billing area, rule 6.** Access itself is still correct (granted from the settled payment). The owner was notified by push.
    - **L1, LOW, VERIFIED:** the 10% offer is checked only as "signed in and not PRO" (`app/api/billing/paddle/checkout/route.ts:68-71`, `founder-status/route.ts:51`), so a lapsed subscriber can take the "first month" discount again. Fix: also require no earlier `billing_payments` row. Billing, rule 6.
    - **L2, LOW, VERIFIED:** `app/api/auth/session/route.ts:102-112` can send the free-account welcome mail (with the 10% offer) to someone whose paid claim was left for `/pro/claim` because the emails differ. Fix: skip enrolment when `postPaymentProvider !== null`. Auth area; for its owner.
    - **L3, LOW, VERIFIED:** `app/newsletter/account-backfill.ts:30-40`: accounts that `enrollAccount` rejects stay first in the pending list, so 6 or more of them stall the backfill (`remaining` never reaches 0); a teacher whose Resend send failed is never retried.
    - **L4, LOW, HYPOTHESIS:** `worker/index.ts:91` allows framing for any raw path starting with `/embed/`; an exact match on `/embed/conjugador` would be safer.
    - **Clean:** the admin newsletter route (owner-only at the worker and in the route, counts only, no emails), Paddle checkout/webhook access (granted only from a completed, matching transaction), founder-status/subscription, `syncFirebaseAccount` `created`, the per-isolate lesson path index (no route turned free), worlds 263/264 (PRO, private chunks and premium audio), and the embed conjugator (escaped output, no identity, strict CSP).
  - **CI and deploy health (VERIFIED, runs API, 243 runs since 11-19 03:00Z):**
    - At run start, main = production = `4c4c05d3` (#542). Production run [45697704581](https://github.com/agnremote-code/spanishcue-web/actions/runs/45697704581) succeeded. The scheduled smoke [45705989659](https://github.com/agnremote-code/spanishcue-web/actions/runs/45705989659) passed (`"passed": true`).
    - Deploy Production: 42 success, 7 failure. Deploy Staging: 44 success, 7 failure. Every failure is the known safe overlap refusal ("Enforce a single production deployer" / "Promote verified staging SHA to production"), and later SHAs deployed.
    - CI + Auto Merge: 50 success, 10 failure, 15 cancelled, 34 skipped. All failures are on non-board feature branches (lint, whitespace, regression suite, one merge-lock wait), and those branches merged later.
    - Escucha 3D audio: 18 success, 1 failure (`claude/escucha-3d-objetos-perdidos`, 11-23, later merged).
  - **Checks (local, Linux):** full `npm test` at `ce631f02` (the fix plus records): exit 0, 1,971 pass, 0 fail (pinned baseline commits fetched, `SPANISHCUE_TEST_WORKER_TIMEOUT_MS=180000`). The review notes NB1–NB3 were applied after it (case-insensitive game, usage comment, import order, stderr assertion; 6 lines): `tests/escucha-3d.test.mjs` 6/6 and the full no-argument checker run (159 files) re-run on that head. The first full run in this shallow clone failed only in `check-english-copy.mjs`, because the pinned baseline `43e4b3eb` was missing; it was fetched and the run repeated. `node --test tests/escucha-3d.test.mjs` 6/6. eslint on the changed files clean. `git diff --check` clean.
  - **Release (VERIFIED):** #543 marked ready after the checks and the review; pipeline check first (no `automation/merge-lock`, no run in progress; the open non-draft PRs #324/#283/#275/#257/#209 are stale non-board PRs, not in the pipeline). Merged as `35fcefe4` (02:34:30Z); its tree is identical to PR head `db37c509`.
    - CI + Auto Merge run [45741448150](https://github.com/agnremote-code/spanishcue-web/actions/runs/45741448150) passed on attempt 1.
    - Staging run [45744247316](https://github.com/agnremote-code/spanishcue-web/actions/runs/45744247316) and production run [45744631722](https://github.com/agnremote-code/spanishcue-web/actions/runs/45744631722) both succeeded.
    - "Production smoke" passed (job 139657588285, 02:50:55–02:51:05Z, origin https://spanishcue.com), and the rollback was skipped.
    - main = production = `35fcefe4`. #543 changed a developer script, its test and docs only, so no URL changed and there was nothing more to smoke.
    - These release lines reach main through records PR #544 (`claude/board-thursday-records-20261126`), reviewed by a fresh agent as Alejandro: **APPROVE**, every run ID and SHA re-checked against the API; its one wording nit applied.
  - **Owner notified by push** (M1, the 21-day Paddle webhook silence, CI health).
  - **Next action:**
    1. Owner / billing owner: M1 (Founder accounting for the 10% offer) and L1, once billing has no other open PR. Close or decide #360/#283 (W48 item 4(ii)). Paddle delivery-log check (21 days silent).
    2. Next Thursday: L3/L4 if their areas are free; the BOARD-DECISION-005 review date (first Thursday after 12-10).
- **2026-11-25 (Wednesday 3D routine): records PR from branch `claude/wednesday-3d-20261125`** (base main `203e924`) **and draft PR #510** (Taller build; head `8a17cfa1`). Run-start marker pushed at 02:09Z (W48 item 0). Tue 11-24 left its marker (#516/#518). Subscription usage: **UNKNOWN**.
  - **No 3D unit shipped today, and none passed the gate.** «El taller de la greda» is built but not gated, so #510 stays a draft and is not counted as a unit.
  - **R5 is still open (VERIFIED, open-PR list at 02:10Z):** Codex #209 and board draft #282 both still hold `.github/workflows/**`. The STT workflow therefore still cannot land, and no VALID `--seeded` run is possible.
  - **W48 item 2, the Taller build: DONE as a draft (#510).** Sofia built it as a subagent, in her own worktree.
    - It merged `origin/main` into the branch at `ba31ff13` (clean, no force-push). The build head was `61c70f91`, and the G4 fixes are at **`8a17cfa1`**.
    - Catalog lesson **285**, route `/el-taller-de-la-greda`, PRO, B1 only, `news.featured:false`.
    - Resource page `/resources/spanish-conversation-activity-b1-el-taller-de-la-greda` (`app/resource-seo.ts` `[285,"taller"]`).
    - New folder `app/el-taller-de-la-greda/**`, based on the Feria template. It reuses the shared escucha-3d and noche-abierta kits and the Feria baker (imported, not copied).
    - The 8 circles each have a Conversación scene (Martin's doc, transcribed) and their own listening (the existing clips, unchanged). Also: a teacher list with the 45-minute route, a no-WebGL / reduced-motion map fallback, and the standard controls.
    - New checker `scripts/check-taller-greda.mjs` and test `tests/el-taller-de-la-greda.test.mjs`. Hover preview `public/conversation-previews/285.mp4`.
    - Deviations from Martin's doc (disclosed, accepted by G4): one circle-7 talk question reworded (it nearly duplicated an oficina listening question); the circle-5 opening line rendered from his English stage note; English notes translated; closing `who: 'marina'`.
  - **Checks (Sofia, local Linux):**
    - Full `npm test` at `61c70f91`: exit 0, 1,889 pass, 0 fail, 1 todo (the cover). Pinned baseline commits were fetched, with `SPANISHCUE_TEST_WORKER_TIMEOUT_MS=180000`. The worker suite's "all paid routes deny anonymous access" includes lesson 285.
    - At `8a17cfa1`: `check-escucha-3d.mjs taller B1` OK; `check-taller-greda.mjs` 673/673; taller + resource-3d-worlds tests 27 pass, 0 fail, 1 todo; `test:language` 43/43; `check-escucha-3d-provable-stt.py taller b1 --plan` exit 0, missing `[]`; eslint on the changed files clean; `git diff --check` clean.
    - The full `npm test` was **not** re-run after the G4 fixes.
    - `npx tsc --noEmit`: 3 errors, all in files #510 does not touch (`app/estados-unidos-a2-b1/data.ts` ×2, `app/noche-abierta/voice.ts`). This is the builder's report; the facilitator did not check whether main has the same errors.
    - Headless Chromium smoke (SwiftShader): title, walking, circle 3, the message chain, the circle-8 listening card, the closing, 390 px width and reduced motion. No page errors.
    - CI has not run on #510, because it is a draft.
  - **G4 (fresh agent as Alejandro, at `61c70f91`): APPROVE WITH CHANGES** on both content and build.
    - Faithful transcription VERIFIED: all 396 «…» spans of the doc were diffed by script.
    - PRO boundary: PASS. Anonymous → /acceso is HYPOTHESIS from the worker code; the reviewer did not run a worker.
    - Text-only attestation (G4 column): 32/32 gap words and 32/32 correct options ATTEST. Torno Q4 is attested as an item type only. The reviewer cannot hear the audio.
    - **B1 OPEN:** the on-screen `context` (`Escucha.tsx:237` always shows it) gives away Q1. G4 found that torno, secadero and esmaltes state the answer outright, while greda and patio give weaker hints. Sofia then found that patio's context («viene a ver la carga…») does state its Q1 answer, and the LQG on #510 records patio that way. The fix is text only, because `context` is not in the audio hash (`scripts/generate-escucha-3d-audio.py:137` hashes version, rate, speakers and lines). **The edit to `app/escucha-3d/content/taller/b1.json` was refused by this session's permission check.** It was not worked around, and the facilitator did not redo it. **The replacement strings are not yet in the repo:** the LQG G4 section on #510 (`8a17cfa1`) names the five items but gives no new text, and it records B5 only as "not detailed". Here they are verbatim, not yet applied:
      - greda (from the G4 report): «Marina le deja un mensaje de voz a Paola, la aprendiz del taller.»
      - torno (from the G4 report): «Por la tarde, Paola encuentra a Gonzalo en el torno.»
      - secadero (from the G4 report): «Emilio, el encargado del horno, te muestra un cuarto del taller.»
      - esmaltes (from the G4 report): «Paola busca a Emilio en la mesa de los esmaltes.»
      - patio (Sofia's proposal, not yet reviewed by G4): «Roberto, el transportista, llega al patio del taller, donde Marina lo espera.»
    - **B2 FIXED:** the exponents `plazo-envio` (greda) and `que-te-dijo` (patio) were added to their circles, with a checker guard.
    - **B3 FIXED:** after the esmaltes listening step, the route opened listening cards for later scene steps. `openStep()` was added, with a test.
    - **B4 OPEN:** the catalog cover `/el-taller-de-la-greda/portada.webp` does not exist. It would be a broken card and a 404 og/JSON-LD image on the resource page. The house rule is image-model art, and no image model was available. Steps: put the art in `scripts/covers/art/el-taller-de-la-greda.webp`, run `node scripts/covers/render.mjs mundos el-taller-de-la-greda`, then remove the test todo.
    - **B5 OPEN (gate):** §9.2 stays human-only. The 8 clips are unheard and there has been no STT run. The CPIO column of the LQG is still PENDING.
    - NB5 (stuck touch nitro, inherited from Feria and Hospital) and NB6 (a wrong comment) are fixed on the Taller branch only. Open notes: NB1–NB4, NB7 and NB8 (clip continuity, «el lunes», the circle 4→5 hand-off, answer-position and length cues, desktop draw calls, guessable fixed phrases).
    - **No delta review of `8a17cfa1` has been done yet.**
  - **Found (VERIFIED, branch content at 03:35Z), not a board action:** a non-board session's branch `claude/escucha-3d-voces-nativas` (no PR yet) changes `scripts/generate-escucha-3d-audio.py` to `VERSION = 3`, with `ENGINE` set to `es-MX-DaliaNeural` / `es-MX-JorgeNeural`. Its comment cites the owner on 2026-11-25 ("the multilingual Emma/Florian sounded American"). The diff touches 5,268 files, and its `escucha-3d-audio.yml` run 45538091116 was in progress. If it merges:
    - every clip regenerates, including the 8 Taller clips once #510 merges main;
    - any listening or STT evidence on the current Taller clips becomes void;
    - BOARD-DECISION-006 §2.1–2.3 (the Emma/Florian facts, and a checker that must reproduce the canonical voices) needs re-checking against the new voices.
    The next 3D run should check its state before spending anything on the current Taller audio.
  - **Board:** Sofia (build plus fixes) and a fresh agent acting as Alejandro (G4), both subagents of the facilitator. Martin was not convened: his content was only transcribed, and the G4 changes did not need him. The executives exchanged no messages with each other; the facilitator relayed the G4 blockers to Sofia. No transcript was written because there were no inter-executive messages; the briefs and reports are summarised here.
  - **Next action (Fri 11-27, or the next 3D slot):**
    1. Apply B1 on #510, using the five `context` strings above, and record them and B5 in the LQG G4 section. Then add Sofia's CPIO column and fix the stale LQG line «G4 still reviews it». Run a G4 delta review of `8a17cfa1` plus B1. Re-run the full `npm test`.
    2. B4: cover art, if a session has an image model; otherwise it stays a ship blocker.
    3. Shipping still needs R5 resolved, then the STT workflow PR merged and a VALID `--seeded` run on the Taller clips (or a person listening to all 8 clips, R4-style). Until then, #510 stays draft. If Friday cannot ship Taller, the fallback unit is the leak-repair queue (W48 item 7), with NB5 applied to Feria and Hospital as part of it.
    4. The W48 assessment should report: no new board world shipped in W48 (5th week) unless Friday ships one.
- **2026-11-24 (Tuesday SEO routine): PR #516** (branch `claude/seo-tuesday-20261124`, base main `dce909f`), **merged and deployed `d94911ae`**. Records PR #518 (branch `claude/board-tue-seo-records-20261124`). Run-start marker pushed at 02:10Z (W48 item 0). Mon 11-23 left its marker (#509). Subscription usage: **UNKNOWN**.
  - **W48 item 3: DONE.** This was the BOARD-DECISION-007 §3.4 early-trigger sample.
    - Martin audited the 10 most-clicked generated level pages: [audit](../audits/material-ele-top10-h1-h8-sample-20261124.md).
    - **7 of 10 FAIL**: all seven formatos pages, all on two template defects. 3 are PASS WITH NOTES.
    - Every class list is level-honest (H1). No class goal, prompt or free audio was wrong. Every «gratis» claim is true (H6).
  - **Fixed in this PR (copy only, §3.6; no path, title, description, H1, lessonIds or indexing change, VERIFIED by Sofia's generator diff):**
    - F1: format pages said the classes run «de la más corta a la más larga… la que entra en media hora». That was false: the list is sorted free first, then by level, then by curriculum order (`temas.ts:231`). Vocabulary pages made a similar unverified claim (N3).
    - F2: class 256 was named «El tren de las 23», because titles were cut at the first colon.
    - N1: the intro clause «… necesita comprensión auditiva para decir lo que quiere decir» was broken on format and culture pages.
    - N2: «Para probar el formato» pointed readers to grammar classes.
    - The materials guide now names C1 and C2 among the levels with three free grammar classes (true per `app/access-policy.ts`).
    - 4 new guards in `tests/material-ele-copy-quality.test.mjs`, each mutation-checked: all fail on main's code and pass on the branch.
    - Whether a 7/10 template failure crosses the §5 noindex threshold depends on whether template text counts as H4 or H8. Fixing it now clears it under either reading, so **no noindex**.
  - **Search Console (VERIFIED, Windsor, data through 11-21):** [evidence/2026-11-24-search-console.md](evidence/2026-11-24-search-console.md).
    - 28 days (10-25..11-21): **148 clicks, 2,417 impressions, position 13.20** (11-17 pull: 77 / 1,132 / 18.58).
    - W47, first 6 days: 71 clicks / 1,276 impressions, against 46 / 554 for the same days of W46.
    - Generated level pages: 56 pages with impressions, **54 clicks (36% of the site)**, 487 impressions, weighted position 9.61.
    - **Pages that lost copy on 11-17:** no consistent movement on 1–24 impressions per window, which is noise. Watch `juegos-de-conversacion/b2`: position 5.1 → 9.8.
    - Indexed count UNKNOWN (R1).
  - **Found (VERIFIED), not a board action:**
    - Non-board commits on 11-17 and 11-18 retired 27 level pages into `retiredTemaLevelPaths`, each 308 to its topic page (5 → 32 entries; 377 → 350 generated). One of them had impressions: `gramatica/perifrasis-verbales/c1` (5 impressions). The H7 test passes.
    - `spanish tutor cost` gets 55 impressions at position 8.4 with 0 clicks on the non-board `/guides/online-spanish-tutor-rates`, a snippet issue (HYPOTHESIS).
  - **Owed smoke (11-17):** «perdón que nunca pediste» cannot reach `/material-ele/formatos/comprension-auditiva/a1` (VERIFIED in source by Martin). The live page is still not smoked, because the sandbox proxy refuses spanishcue.com (CONNECT 403 again today).
  - **Board:**
    - Martin (audit) and Sofia (code review: CODE APPROVE at `c75c4f9b`, DELTA APPROVE at `86d5f1da`), both as fresh subagents.
    - Alejandro was not convened as an agent: there was no vote. The facilitator did the data pull and the evidence file.
    - Record: [transcripts/2026-11-24-tuesday-seo.md](transcripts/2026-11-24-tuesday-seo.md), not byte-exact.
  - **Checks (local, Linux):**
    - `npm test` at `c75c4f9b`: exit 0, 1,850 pass, 0 fail (pinned baseline commits present, `SPANISHCUE_TEST_WORKER_TIMEOUT_MS=180000`).
    - After the NB3/NB5 delta (`86d5f1da`): `npm run test:seo` 117/117 and `test:language` 43/43.
    - `npm run lint`: 0 errors (207 warnings, all already present). eslint on the changed files: clean.
    - `git diff --check`: clean.
  - **Follow-ups (non-blocking, next Tuesday copy pass):**
    - Sofia NB1: «Con la primera de la lista» and «En el orden del curso» on grammar, function and culture pages, a softer form of F1.
    - NB2: «En cada clase» on vocabulary pages that list grammar classes.
    - NB4: the order test is a denylist.
    - Martin N4/N5: topic fit (El consorcio and Objetos perdidos under fiestas; grammar class 429 under emociones).
  - **Release of #516 (VERIFIED):** merged as `d94911ae`; its tree is identical to PR head `121d72e7`.
    - CI + Auto Merge [45312954318](https://github.com/agnremote-code/spanishcue-web/actions/runs/45312954318) (verify 02:31–02:42Z, merge 03:05Z).
    - Staging run [45317809918](https://github.com/agnremote-code/spanishcue-web/actions/runs/45317809918) and production run [45318278518](https://github.com/agnremote-code/spanishcue-web/actions/runs/45318278518) both succeeded.
    - "Production smoke" passed (job 138190325234, 03:20:00–03:20:17Z, `"passed": true`), and the rollback was skipped.
    - main = production = `d94911ae`.
    - **The changed URLs were not smoked individually**, because the sandbox cannot reach spanishcue.com (proxy CONNECT 403; WebFetch DNS failure). PUBLISHED.md lists this release under "Pending verification", like 11-17.
    - The same smoke log shows the Paddle notice `paddle_api_403`, `lastEventAt` 1793797447 (about 2026-11-04). This is the known silence in owner request (i); nothing new.
  - **Next action:**
    - Any session that can reach spanishcue.com: smoke `/material-ele/formatos/comprension-auditiva/a1`. It should show «Cada tarjeta indica el nivel y la duración de la clase» (the class-section intro, rendered from `page.order` at `app/material-ele/[slug]/[tema]/[nivel]/page.tsx:65`) and «El tren de las 23:40» (FAQ), and must not show «De la clase más corta a la más larga» or «perdón que nunca pediste». That closes the 11-17 and 11-24 Pending entries.
    - Wed 11-25: W48 item 2 (Taller build) as planned.
    - Next Tue (12-01): Sofia's NB1, NB2 and NB4 copy pass, and re-pull the cluster table (watch `juegos-de-conversacion/b2`).
- **2026-11-23 (Monday 3D routine): PR #509** (records; branch `claude/monday-3d-20261123`, base main `59475b40`) **and draft PR #510** (Taller content; branch `claude/escucha-3d-taller-greda-b1-20261123`). Run-start marker pushed at 02:08Z (W48 item 0). Fri 11-20 left its marker (#500). Subscription usage: **UNKNOWN**.
  - **No 3D unit shipped today, and none passed the gate.** The Taller content is a draft with unheard audio and no STT run. It is not counted as a unit.
  - **W48 item 1(a), the STT workflow: BLOCKED (VERIFIED), new owner request R5.**
    - Codex PR #209 (non-draft, idle since 10-16) changes `.github/workflows/deploy-production.yml`, and #282 holds `escucha-3d-stt.yml`. The W47 plan missed #209.
    - Rule 6 allows one open PR per sensitive area, so the board did not open a third workflow PR. It also did not commit the workflow drop on #282's branch: on its own, that drop unblocks nothing.
    - Once #209 is closed or merged, the next run does (a) as planned: drop the workflow from #282, then open one reviewed STT workflow PR.
  - **W48 item 1(b), Taller authoring: DONE as a draft (#510).** Martin authored it as a subagent; the head was `d04b2678` when the PR opened.
    - `app/escucha-3d/content/taller/b1.json`: 8 items, 113–147 words each.
    - Cast: 6 countries (CO, UY, VE, DO, GT, PA) and 7 characters, including a new chef, Andrés (GT), which meets concept §6.1. 3 women and 4 men.
    - Clips: 2 single-voice and 6 woman-plus-man. Answer spread 12/10/10.
    - `PROVABLE_KEYS = ['taller']`, and `taller` is registered in `games.mjs` (separate commit `84489b18`).
    - Conversación scenes: `docs/board/content/taller-greda-b1-conversacion.md`. The g118/g119 contrasts are labelled there, with a 45-minute route.
    - LQG draft: `docs/audits/taller-greda-b1-lqg-20261123.md`. It holds 32 gap words and 32 correct options attested by the author. CPIO and G4 are PENDING. 9 gap words with an implausible sound-alike are flagged ⚑ for the reviewers.
    - The push triggered `escucha-3d-audio.yml`, which generated the 8 clips (commit `b9c8c661`, github-actions[bot]). **Nobody has listened to them.**
    - **Checks** (facilitator re-ran the first two at `d04b2678`):
      - `node scripts/check-escucha-3d.mjs taller B1`: OK.
      - `check-escucha-3d-provable-stt.py taller b1 --plan`: exit 0, missing `[]`.
      - Provable-gate tests: 18/18 (Martin). `test:language`: 43/43 (Martin).
      - Known red: `tests/resource-3d-worlds.test.mjs` (1 fail), because the registration has no catalog lesson yet. That is Sofia's build.
    - Cultural check: Ráquira as a Boyacá pottery centre is VERIFIED (Martin, web search; Ministerio de Cultura, «Los Cuadernos del Barro. Ráquira»). The town stays unnamed. The «greda» frequency, lead-free glaze and the 50% advance convention are HYPOTHESIS.
  - **Found, not fixed (VERIFIED):** `node scripts/check-escucha-3d.mjs <game> b1` with a lower-case level checks nothing and still prints OK, because the compare is case-sensitive (`scripts/check-escucha-3d.mjs:203`) while files and the README use lower case. An unknown level such as `ZZ` also prints OK (reproduced by the reviewer). Any earlier run reported with a lower-case level proved nothing. Fix: normalise the case and reject unknown levels, with a test; Thursday slot.
  - **W48 item 4:** owner requests restated in "Owner data requests" (R5 plus (i)–(iv)). The factual comment on #360 was not posted, because the session instructions allow GitHub comments only when the owner asks.
  - **Checks for #509** (local, Linux, records head `7296c7bc`; docs-only changes after that):
    - `npm test`: exit 0, 1,817 pass, 0 fail (pinned baseline commits fetched, `SPANISHCUE_TEST_WORKER_TIMEOUT_MS=180000`).
    - `git diff --check`: clean.
    - Pipeline check before ready: no `automation/merge-lock` ref, and no workflow run in progress.
  - **Release of #509 (VERIFIED):** merged as `6efcac0f`; its tree is identical to PR head `1ab81dd0`.
    - CI + Auto Merge run [45101319818](https://github.com/agnremote-code/spanishcue-web/actions/runs/45101319818).
    - Staging run [45103956242](https://github.com/agnremote-code/spanishcue-web/actions/runs/45103956242) and production run [45104306112](https://github.com/agnremote-code/spanishcue-web/actions/runs/45104306112) both succeeded.
    - "Production smoke" passed (job 137461966384, 03:09:46–03:13:32Z): `"passed": true`, and the rollback was skipped.
    - main = production = `6efcac0f`. #509 was docs only, so no URL changed and there was nothing more to smoke.
    - The evidence is recorded here (PR `claude/monday-3d-records-20261123`).
  - **Board:** Martin only, as one subagent (authoring). Sofia and Alejandro were not convened: there was no build, and no G4 review, since nothing ships. The records PR was reviewed by a fresh agent acting as Alejandro: **APPROVE**, 0 blockers. Its 7 non-blocking notes were applied. No inter-executive messages were exchanged, so there is no transcript.
  - **Next action:**
    1. Wed 11-25 (W48 item 2): Sofia builds the Taller world on #510's branch (catalog lesson, resource page, both modes, no-WebGL fallback). Then the CPIO attestation, then G4 by a fresh agent on content and build.
    2. Shipping still needs R5 resolved, the STT workflow merged, and a VALID `--seeded` run. If R5 is still open, Wed builds and the PR stays draft. Leak-repair (item 7) is the fallback unit.
- **2026-11-20 (Friday 3D + assessment routine): PR #500** (branch `claude/friday-assessment-20261120`, base main `f1d4a5dd`). Run-start marker pushed at 02:09Z (W47 item 0). Thu 11-19 left its marker (#492). Subscription usage: **UNKNOWN**.
  - **Unit: gated content repair, «La boda» A1** (non-board world id 257, reported as a **repair**).
    - Source: W47 item 5, Martin's sampled G3/G6 audit [non-board-sample-g3-g6-20261120.md](../audits/non-board-sample-g3-g6-20261120.md). El tren, La boda and El mundo en blanco all pass G3 and are PASS WITH NOTES on G6, so there is no reason for noindex or removing a level. The same pattern runs through all three A1 files: past plots told with the present only.
    - Content (Martin): 15 lines and 18 strings in `app/la-boda/levels/a1.mjs`, which now stays in the present tense (4 past forms above A1 removed; the present forced onto past meaning rewritten, including «¿Cómo es?» about Facundo's dead father). Plus the calque «hace un error» → «se equivoca en algo importante» (`app/el-mundo-en-blanco/levels/a1.mjs:93`).
    - Guard (facilitator): `pastAtA1` in `scripts/check-boda.mjs`. Test in `tests/la-boda.test.mjs`; it fails against main's A1 (4 findings; 11 pass / 2 fail of 13).
    - LQG file: [la-boda-repair-a1-present-20261120.md](../audits/la-boda-repair-a1-present-20261120.md).
    - **G4:** fresh agent as Alejandro, APPROVE WITH CHANGES (B1: a wrong count in the docs; NB1–NB4 content; NB6–NB9 guard), all applied; then **DELTA APPROVE**. NB5 («tu invitación es con él» at :6, the stiff line at :194) is a follow-up.
  - **W47 assessment:** [assessments/2026-W47.md](assessments/2026-W47.md), written by Alejandro as a fresh agent from the facilitator's facts sheet.
    - Search Console (Windsor, data through 11-17): 28 days 10-21..11-17 = **106 clicks, 1,637 impressions, position 14.82**. W46, full week: 49 clicks / 678 impressions.
    - /material-ele: 69 clicks, 819 impressions, weighted position 11.1. /guides: 3 clicks, 165 impressions, weighted position 27.0.
    - Indexed count UNKNOWN (R1).
    - No new board world for the fourth week running. Non-board ungated featured worlds: now 9 (+3: HR Crisis, La casa, Último crucero).
  - **W47 item 3(v), the Taller STT workflow: NOT done in this run.** The decision goes to W48 item 1. Alejandro recommends option (a): commit on #282's own branch to drop `escucha-3d-stt.yml`, then open one reviewed PR with a workflow that runs `check-escucha-3d-provable-stt.py`, never deploys, and is limited to `claude/escucha-3d-*`.
  - **Board:** Martin (audit plus content), Alejandro (the assessment), and a separate fresh agent acting as Alejandro (G4 plus delta). Sofia was not convened, because no engine or frontend code changed. Record: [transcripts/2026-11-20-friday-3d-assessment.md](transcripts/2026-11-20-friday-3d-assessment.md); not byte-exact.
  - **Found, not fixed (VERIFIED):**
    - `node scripts/check-boda.mjs` exits 1 on main too: the A0 listening «¿Hablas solo a veces?» duplicates `app/choose-conversation/a1-data.ts`. The test suite does not run that CLI check.
    - `app/la-boda/levels/a0.mjs:69` «¿De niño eras…?» is a past form at A0.
    - El tren A1 uses the present for past meaning (:154, 161, 492–494) and a Peninsular perfect at :409. El tren A2 has dense B1/B2 input. Minor neutral drift: «hacer fotos», «enfadarse».
    - In a shallow clone, `npm test` needs the pinned baseline commits fetched (829bfdef, 1d0c7656, 43e4b3eb), or entonacion and hablar-sin-cortar fail.
  - **Checks (local, Linux, head `1cc48a37`):**
    - `npm test`: exit 0, 1,812 pass, 0 fail, after fetching the pinned baseline commits. The first run failed only on entonacion and hablar-sin-cortar, because of missing baseline objects in the shallow clone.
    - la-boda + el-mundo-en-blanco tests: 24/24. test:language: 43/43.
    - validate:artifact: OK. eslint on the changed files: 0 errors. `git diff --check`: clean.
  - **Release (VERIFIED):** #500 merged as `93bd5fcc` (03:06:53Z); its tree is identical to PR head `1cc48a37`.
    - CI + Auto Merge run [44662877622](https://github.com/agnremote-code/spanishcue-web/actions/runs/44662877622) passed on attempt 1. The last commit was pushed and its run skipped (draft) before the PR was marked ready.
    - Staging run [44666258252](https://github.com/agnremote-code/spanishcue-web/actions/runs/44666258252) and production run [44666716304](https://github.com/agnremote-code/spanishcue-web/actions/runs/44666716304) both succeeded.
    - "Production smoke" passed (job 136057674568, 03:20:54–03:21:04Z): `"passed": true` on https://spanishcue.com, and the rollback was skipped.
    - main = production = `93bd5fcc`.
    - The A1 strings sit behind PRO `/la-boda` and were not smoked individually (the sandbox proxy also refuses spanishcue.com). Their evidence is the guard, the regression test and the deploy.
    - PUBLISHED.md entry: this records PR (`claude/friday-assessment-records-20261120`).
  - **Next action (W48 plan, assessment §6):**
    1. Mon 11-23: unblock and start Taller.
    2. Wed: build and gate it.
    3. Owner requests: the Paddle delivery log (no stored live webhook since 11-04), #360/#283 (they block F2), the gap that lets non-board worlds be featured without a level check, and F5.
    4. Tue: the BOARD-DECISION-007 §3.4 sample.
    - Next repair candidates: La boda A0:69 plus extending the guard to A0, El tren A1, and NB5.
- **2026-11-19 (Thursday reliability routine): PR #492** (branch `claude/thursday-review-20261119`, base main `8eb9c490`). Run-start marker pushed at 02:05Z (W47 item 0). Wed 11-18 left its marker (#472). Subscription usage: **UNKNOWN**.
  - **Board:** two fresh subagents. Sofia did the read-only audit of every backend surface changed since `f95f4d80`. Alejandro did the independent code review (**APPROVE**, 0 blockers; NB1 and NB3 applied). Martin was not convened, because no content changed. The executives did not message each other. Record: [transcripts/2026-11-19-thursday-reliability.md](transcripts/2026-11-19-thursday-reliability.md). Messages 2 and 4 there are compact re-typings, not byte-exact.
  - **W47 item 4:**
    - **(a) Already done by non-board work:** `c3347930` (11-18), "Worker tests: bound the wait for headers and retry a hung GET" (`scripts/worker-test-fetch.mjs`, `tests/worker-test-fetch.test.mjs`). A hung GET now fails fast and names its method and URL. VERIFIED from source. Since 11-12, 11 CI + Auto Merge runs needed a re-run (count from the runs API; causes not checked one by one).
    - **(b) DONE in #492:** `scripts/production-smoke.mjs` now asserts the Bosque PRO world (302 `/acceso`) and its teacher page (3D title, "Inside the 3D world", BreadcrumbList). It also asserts that two retired `/material-ele` level pages from #357 308 to their topic page. Tests in `tests/production-smoke.test.mjs` cover the pass case and each failure, and they fail against main's script (3 fail). Draft #360 also edits this file, but in a hunk about 60 lines away, and it already conflicts with main.
    - **(c) Still blocked:** #360 (draft, `dirty`, untouched since 11-03) and #283 are both open. Main already ships US$19.90/US$150 (`e3aa9b0f`) and the promo week (`9e7bead7`), so #360's price change (US$199/year) looks superseded (HYPOTHESIS: it needs the owner's or its author's call). No PR comment was posted.
  - **Fixed in #492 (VERIFIED defect, regression test fails on main):** `worker/anti-scrape.ts` `refusedAgent` refused curl, okhttp and Go-http-client with 403 even on bundles, icons and the social preview image. That contradicted its own header and breaks link-preview images in apps that use those clients. Presentation files are now exempt for scraping tools. Content JSON, audio, video and `/_vinext/image` (a paid transform) stay refused, and AI crawlers stay refused everywhere. No private asset becomes reachable: the asset gate in `protect-client-assets.mjs`/`private-asset-auth.ts` is unchanged (Alejandro, VERIFIED).
  - **Found, not fixed (Sofia):**
    - **F2, LOW-MEDIUM, VERIFIED:** anonymous `GET /api/billing/promo-status` calls Paddle `/transactions/preview` on every request, with no cache or throttle (`app/api/billing/promo-status/route.ts:16-35`). A loop could burn the shared Paddle API rate limit. Suggested code-only fix: cache the result per isolate for about 5 min, plus a test of two GETs causing at most one call. **Not changed here,** because billing already has open PRs #360 and #283 (AGENTS.md rule 6). It is for the billing owner.
    - **F3, LOW, HYPOTHESIS:** promo-week eligibility is checked only when a checkout is created, so two parallel promo checkouts could give two US$0.99 weeks. Each is still a settled charge.
    - **F4, negligible:** the PayPal promo plan stays verified for the life of the isolate.
    - **F5, policy question for the owner:** Homework topic passes do not re-check that the issuing teacher still has PRO, unlike the 3D teacher's pass. This matches the older Autoestudio weeks.
    - **Clean:** edge-cache keys after the cookie change, header spoofing, the teacher's-pass scope, the render gate, anti-scrape against search engines, and promo-week grants (access only from a settled payment; the founder slot is claimed on the first full charge).
  - **CI and deploy health (VERIFIED, runs API):**
    - main = production = `8eb9c490` (#487). Production run [44373101345](https://github.com/agnremote-code/spanishcue-web/actions/runs/44373101345) succeeded. The scheduled smoke [44391016270](https://github.com/agnremote-code/spanishcue-web/actions/runs/44391016270) (11-18 20:26Z) passed.
    - 11-18 failures:
      - Staging runs 44253423754, 44258533769, 44268043746, 44271194698 and 44273899268 failed on "Promote", and production runs 44259496148, 44269087608 and 44274417692 failed on "Enforce a single production deployer". These are the known safe overlap refusals, and later SHAs deployed.
      - **Production run 44253869553 (`9c846494`) failed in "Prepare account favorites table".** The `0013_lesson_favorites.sql` execute succeeded (0 rows written). The step then exited 1 with no error text, during the `PRAGMA` or the verify command. The cause is UNKNOWN, because the PRAGMA output goes to a file. The next run (`34aa756a`) passed the same step.
      - Suggestion for the workflow owner: print the PRAGMA's stderr. Not changed, because `.github/workflows/**` is held by #282 (rule 6).
    - **Billing diagnostics (report only):**
      - `webhook-status` still shows `paddle_api_403`. That is the known Paddle key-permission item, an owner action.
      - **`lastEventAt` = 2026-11-04 13:04Z: no live Paddle webhook event has been stored for 14 days.** That covers the promo week, which started 11-17. Whether this means no Paddle activity or failed delivery is UNKNOWN; the board cannot read Paddle or D1. Owner check: Paddle dashboard → Notifications → delivery log.
      - `promo-status`: paddle ok, paypal ok, live.
  - **Checks (local, Linux):**
    - `npm test` at `fa198f74`: exit 0, 1,794 pass, 0 fail.
    - At head `ca6a89d9`: the unit suites passed 59/59; the build, `scripts/test-worker.mjs` and validate:artifact all passed; worker-startup and client-compat passed 7/7.
    - lint: 0 errors. tsc: only the 3 errors already on main. `git diff --check`: clean.
  - **Release (VERIFIED):** #492 merged as `08a49e05` (02:52:17Z); its tree is identical to PR head `ca6a89d9`.
    - CI + Auto Merge run [44443972707](https://github.com/agnremote-code/spanishcue-web/actions/runs/44443972707) passed on attempt 1. The last commit was pushed and its run skipped (draft) before the PR was marked ready, so there was no race.
    - Staging run [44448447015](https://github.com/agnremote-code/spanishcue-web/actions/runs/44448447015) and production run [44448867925](https://github.com/agnremote-code/spanishcue-web/actions/runs/44448867925) both succeeded.
    - "Production smoke" passed (job 135307604964, 03:07:56–03:08:03Z): `"passed": true` on https://spanishcue.com, and the rollback was skipped.
    - The new rows ran in production: `/bosque-de-los-hongos-gigantes` 302, its teacher page 200, and `/material-ele/gramatica/comparativos-y-superlativos/c1` and `/oraciones-finales/a1` both 308.
    - main = production = `08a49e05`.
    - The anti-scrape change was not smoked with a curl User-Agent (the sandbox proxy refuses spanishcue.com). Its evidence is the regression test and the deploy.
  - **Next action:**
    1. Done: merge, deploy and smoke (above). This records PR (`claude/thursday-review-records-20261119`) is docs only.
    2. Billing owner: F2 (promo-status cache) once billing has no other open PR. Owner: the Paddle delivery-log check.
    3. Next Thursday: the 11-18 favorites-step failure, if it recurs, and the review date for BOARD-DECISION-005 (first Thursday after 12-10).
- **2026-11-18 (Wednesday 3D routine): PR #472** (branch `claude/board-wed-3d-20261118`, base main `e87a085`). Run-start marker pushed at 02:13Z (W47 item 0). Tue 11-17 left its marker (#456). Subscription usage: **UNKNOWN**.
  - **No 3D unit shipped today, and none passed the gate.** This run delivered W47 item 3, step 1: the BOARD-DECISION-006 §3.6 checker changes. It is reported as **tooling, not a unit**. Steps 2 and 3 (Martin authors «El taller de la greda», Sofia builds it, then G4) did not start; there was no capacity for a full world plus a VALID run in this slot, as Monday predicted.
  - **What #472 adds:**
    - `scripts/check-escucha-3d-provable-stt.py`. Derived from #282's BOARD-DECISION-003 checker at `3631534f`, which stays untouched there for the Ascensor.
      - (i) It imports the audio generator, so seeds and speaker references use Emma/Florian with the per-clip pitch from `casting()` and the generator's own `clip()`. References are cached per `(engine, pitch, level)`.
      - (ii) It applies the §3.4 seed set per level and names every missing seed or target, which makes the level NOT VALID.
      - (iii) It exits 0 only when `tool_valid is True` and every clip passes.
      - §3.3: same-gender or 3+ speaker clips HOLD as unproven.
      - `--plan` prints the seed plan with standard-library Python only.
    - (iv) `scripts/check-escucha-3d-provable.mjs`: the §3.2/§3.3 lint (one-word gaps, no final -s, no capital mid-sentence, one speaker or one woman and one man). It is hooked into `checkFile` through `PROVABLE_KEYS`, which is empty, so older worlds are grandfathered.
    - `generate-escucha-3d-audio.py`: `main()` guarded and `edge_tts` imported lazily. The audio output is unchanged.
    - `tests/escucha-3d-provable-gate.test.mjs`: 18 tests, with 8 mutations each caught.
  - **(v) NOT done, and the next run must resolve it:** the STT workflow is not on main. #282 holds the only open `.github/workflows/**` change (`escucha-3d-stt.yml`), and AGENTS.md rule 6 allows one open PR per sensitive area. Until the workflow reaches main or the Taller branch, no BOARD-DECISION-006 run can happen (fails safe).
  - **Review:** Alejandro, as a fresh agent, returned APPROVE WITH CHANGES with one blocker: an unmeasured line (no span, too short to embed, not located) or an unrelated ASR slip counted as a caught seed. It is fixed in `bb02c13c` (`seed_hit`/`seed_match`), together with NB1–NB3 (a colon mid-sentence, digit gaps, `--plan` without num2words). The delta review returned **DELTA APPROVE**.
    - Open NB4: a duplicated gap word collapses in the report (HYPOTHESIS; mostly fails closed).
    - Open NB5: `el→en` is not an -s pair; record it in the Taller LQG file.
    - Open NB6: some tests only check the source text.
    - Sofia and Martin were not convened; the facilitator implemented. Verbatim: [transcripts/2026-11-18-wednesday-3d-checker.md](transcripts/2026-11-18-wednesday-3d-checker.md).
  - **Checks (local, Linux):**
    - `npm test`: exit 0, 1,756 pass, 0 fail, at `4ff0126b`. The later commits change only the checker, the lint, its test and `.gitignore`.
    - At `bb02c13c`: provable-gate plus the escucha-3d, hr-crisis, feria and tren suites, 79/79.
    - `validate:artifact`: OK. eslint on the changed files: clean. `git diff --check`: clean.
    - `tsc`: only the 3 errors already on main.
    - `--plan` runs on every content level without crashing.
  - **Release (VERIFIED):** #472 merged as `9f8258a8`; its tree is identical to PR head `72ca86ea` (`90f2016f`).
    - CI + Auto Merge run [44223426110](https://github.com/agnremote-code/spanishcue-web/actions/runs/44223426110) merged it on attempt 1. The last commit was pushed and its synchronize run had finished before the PR was marked ready, so there was no race.
    - Staging run [44227859896](https://github.com/agnremote-code/spanishcue-web/actions/runs/44227859896) dispatched production run [44228237341](https://github.com/agnremote-code/spanishcue-web/actions/runs/44228237341). Production succeeded: "Production smoke" passed (03:11:50–03:12:06Z), and the rollback was skipped.
    - main = production = `9f8258a8`.
    - The change is tooling plus a lint that applies to no game yet, so there is no learner-facing URL to smoke and no PUBLISHED.md entry.
  - **Next action:**
    1. **Fri 11-20 (or the next 3D slot): unblock (v).** Choose one option and record it:
       - (a) commit on #282's own `claude/*` branch to drop `escucha-3d-stt.yml` from its diff (the branch is the board's own), then add a workflow that runs `check-escucha-3d-provable-stt.py` in a separate PR or on the Taller branch; or
       - (b) put the workflow on the Taller branch once #282 is closed or merged.
       - Do not open a second open PR that touches workflows.
    2. Martin authors «El taller de la greda» B1 against concept §6. Opt the game into `PROVABLE_KEYS`, and run `--plan` until it exits 0. Then Sofia builds it, the audio is generated, the `--seeded` run happens, and G4.
    3. #282 stays held (R4; it needs its G1 remap).
- **2026-11-17 (Tuesday SEO routine): PR #456** (branch `claude/seo-tuesday-20261117`, base main `e11f4af`). Run-start marker pushed at 02:08Z (W47 item 0). Mon 11-16 left its marker (#439). Subscription usage: **UNKNOWN**.
  - **W47 item 1: DONE.** [BOARD-DECISION-007](decisions/BOARD-DECISION-007-generated-hub-pages.md), on generated hub pages and the §3.2 scope, **ADOPTED v2, 3 of 3, LOCKED**.
    - No blanket noindex. §3.2 still applies in full to authored teaching pages (guide, preview, cluster lesson).
    - Generated hub pages (113 topic, 377 topic-level and 105 activity pages, VERIFIED by running the generators) must meet the hub standard H1–H8 instead. Activity pages count as parts of their guide.
    - Re-measurement on **2027-02-16**. Owner: the Tuesday SEO routine (Alejandro).
  - **Implementation (in this PR):**
    1. Martin's review found that **260 of 377 level pages showed goals or prompts copied from A0–C2 classes**. For example, `formatos/comprension-auditiva/a1`, the most-clicked page, showed the same C2 prompts as `/c2`. Level pages now show copy only from classes written for that one level (`app/material-ele/temas.ts`). After the fix, 188 show goals, 74 show prompts, and 189 show only the class grid, intro and FAQ.
    2. Activities whose goal names no level no longer say «Para alumnos de nivel A1–C2». They now name the guide's range (`app/material-ele/actividades.ts`).
    3. New guards in `tests/material-ele-copy-quality.test.mjs`: G-H5 (no invented copy), G-H6 (true «gratis» claims), G-H1b (same-level copy) and an activity-fallback test. Each was mutation-checked: it fails on the broken or previous code.
  - **W47 item 6: Search Console measurement (VERIFIED, Windsor, data through 11-14).**
    - 28 days (10-18..11-14): **77 clicks, 1,132 impressions, position 18.58** (W46 baseline: 52 / 772 / 21.88).
    - ISO W46 (11-09..11-14, 6 days): 46 clicks, 554 impressions, position 13.71. W45: 23 / 308.
    - /material-ele: 49 clicks, 542 impressions, weighted position 12.2.
    - Generated level pages: **34 clicks (44% of the site)**, 229 impressions, weighted position 9.9.
    - /guides: 1 click, 149 impressions, weighted position 44.3. Without `first-online-spanish-lesson`, the rest sits at 13.1. That one page has 76 impressions at position ~74, all on learner queries («learn spanish online» and similar), so the problem is intent mismatch, not ranking. Recommendation to the non-board stream: retitle that guide for teachers.
    - Only 7 queries had ≥4 impressions.
    - Indexed count: still UNKNOWN (R1).
  - **Board:** convened as three subagents. Alejandro drafted; Martin and Sofia each voted APPROVE WITH CHANGES on v1, and both gave delta APPROVE on v2. Sofia did the code review: CODE APPROVE on db33e12, DELTA CODE APPROVE on a51b7448. Verbatim record: [transcripts/2026-11-17-tuesday-seo.md](transcripts/2026-11-17-tuesday-seo.md).
  - **Checks (local, Linux, head 62816a59):**
    - `npm test`: exit 0, 1,716 pass, 0 fail.
    - `npm run lint`: 0 errors.
    - `git diff --check`: clean.
    - `tsc --noEmit`: 3 errors, all in files this PR did not touch (`estados-unidos-a2-b1/data.ts`, `noche-abierta/voice.ts`). CI does not run tsc.
    - One earlier local failure (`level-cleanup.test.mjs:56`, «A0» in a new comment) was fixed before marking ready.
  - **Release (VERIFIED):** #456 merged as `ca7fb3a0`; its tree is identical to PR head `62816a59`.
    - CI + Auto Merge run [44004217230](https://github.com/agnremote-code/spanishcue-web/actions/runs/44004217230) merged it; no race this time, because the last commit was pushed before the PR was marked ready.
    - Staging run [44006771795](https://github.com/agnremote-code/spanishcue-web/actions/runs/44006771795) dispatched production run [44007189157](https://github.com/agnremote-code/spanishcue-web/actions/runs/44007189157).
    - Production succeeded: "Production smoke" passed (03:05:16–03:05:28Z), and the rollback was skipped.
    - main = production = `ca7fb3a0`.
    - **The changed URLs were not smoked individually:** the sandbox proxy refuses spanishcue.com (CONNECT 403). Owed: confirm on `/material-ele/formatos/comprension-auditiva/a1` that «perdón que nunca pediste» is gone, at the W48 Tuesday run or in any session that can reach the site.
    - PUBLISHED.md entry added under "Pending verification" (records PR from `claude/board-tue-seo-records-20261117`).
  - **Next action:**
    - **W48 Tue 11-24 (BOARD-DECISION-007 §3.4):** H1/H8 pedagogy sample of the ≤10 most-clicked generated pages (Martin or a fresh agent). Re-pull the cluster table, and watch whether the top level pages that lost copy moved (HYPOTHESIS risk).
    - **Before 2027-02-16:** audit each parent guide of the activity pages against §3.2 (§3.3).
    - **2027-02-16 (Tue SEO):** the re-measurement. Sample the 189 copy-less level pages first.
    - **Follow-ups, non-blocking:**
      - Sofia NB2: a catch-all test for new «gratis» wordings.
      - Sofia NB3: check that «Material ELE por nivel» links to a free class at each level.
      - `guias.ts:574`: add C1 and C2.
      - Martin's optional wording: «No tiene nivel propio».
      - Martin's note: assert the topic-page level span in a test.
    - W47 items 3–5 and 8 are unchanged (Wed: the §3.6 checker PR, then «El taller de la greda»).
- **2026-11-16 (Monday 3D routine): PR #439** (branch `claude/board-mon-3d-20261116`, base main `d9bb524`). Run-start marker pushed at 02:06Z (W47 item 0). No W47 slot ran before this one, so no missing marker. Subscription usage: **UNKNOWN**.
  - **No 3D unit shipped today, and none passed the gate.** W47 plan item 2 is governance plus a concept round. The build is Wednesday's slot.
  - **W47 item 2: DONE.**
    - [BOARD-DECISION-006](decisions/BOARD-DECISION-006-provable-listening-gate.md), the provable listening gate (a scoped amendment to BOARD-DECISION-003 §3.1), **ADOPTED 3 of 3, LOCKED**.
      - Sofia drafted v1. Alejandro (fresh agent) returned APPROVE WITH CHANGES with 7 changes, all applied in v2. Sofia and Martin then voted APPROVE.
      - For a NEW world, the speech-to-text check may close §9.2 per level. That requires three things: items limited to the types the seeds catch (whole-word gaps and options, cross-gender who-said-what by role); a per-level VALID seed set on the world's own clips, with the -s gap seed replaced by a whole-word replacement; and every real clip passing.
      - Forbidden: minimal-pair answers, answers that turn on «no»/«ya»/«sí», proper names as answers, and clips with two same-gender speakers or three or more speakers.
      - It releases nothing by itself.
    - **Concept selected, 2 of 3:** **S1 «El taller de la greda»**, B1 PRO single-level world, a family pottery workshop in the Boyacá highlands, world primary `b1.fun.w16-transmitir-mensajes`. Record: [concepts/2026-11-16-boyaca-taller-de-la-greda.md](concepts/2026-11-16-boyaca-taller-de-la-greda.md). Sofia and Alejandro voted S1. Martin proposed A «El simulacro del jueves» (B2) and later recorded no dissent. A, S2 and B are deferred.
    - **Side check, time-boxed: forced aligner (STT v3).**
      - Hugging Face and download.pytorch.org are reachable from Actions (VERIFIED by runs 41377386724 and 41378668632).
      - From the sandbox they are blocked (HF, dl.fbaipublicfiles.com, download.pytorch.org: curl 000); PyPI is reachable (200).
      - No aligner was run. Whether one works from Actions is HYPOTHESIS.
  - **New findings (VERIFIED):**
    1. **The checker no longer mirrors the audio pipeline.** On #282's branch, `scripts/check-escucha-3d-stt.py` builds seeds and speaker references with identity voices, but since 11-13 the generator uses Emma/Florian with per-clip pitch. It needs the BOARD-DECISION-006 §3.6 changes before any run.
    2. **Silent passes in the checker:**
       - with zero seeds, `all([])` reports the check as valid;
       - `zip`/`plain()` can drop seeds without failing;
       - the deleted-word seed covers only words of 5 or more letters.
    3. **Ascensor (#282) needs a G1 remap whatever happens.** `b2.fun.mediacion-fuentes` and `b2.lis.voces-chile` have 0 matches in the regenerated, week-coded `objectives/*.ts`.
    4. **Deferred concept D now overlaps «Vuelo cancelado».**
  - **Board:** convened as three subagents. Sofia drafted and proposed S1/S2, Martin proposed A/B, and Alejandro (fresh agent) reviewed, scored and voted. Each executive talked only with the facilitator, never with each other. Verbatim: [transcripts/2026-11-16-monday-3d-provable-gate.md](transcripts/2026-11-16-monday-3d-provable-gate.md).
  - **Checks (local):**
    - `npm test`: exit 0, 1,664 pass, 0 fail. Run with `SPANISHCUE_TEST_WORKER_TIMEOUT_MS=180000` on a tree whose later commits change only `docs/board/**`.
    - `git diff --check`: clean.
    - The change is docs only, so lint, tsc and validate:artifact are not affected.
  - **Next action:**
    - **Wed 11-18 (W47 item 3), in this order:**
      1. A separate reviewed PR with the BOARD-DECISION-006 §3.6 checker changes: Emma/Florian casting, per-level seeds that fail when a seed is missing, `tool_valid is True`, the gap lint, and the checker brought to main or to the world branch.
      2. Martin authors S1 against the build conditions in the concept file §6, then Sofia builds it.
      3. G4 by Alejandro or a fresh agent.
    - A full build plus a VALID run in one slot is unlikely (HYPOTHESIS). If the checker PR is the only thing that lands, report it as tooling, not as a unit.
    - #282 stays held, and its G1 remap is added to its open items.
  - **Release (VERIFIED):** #439 merged as `de2d380f` (02:40:51Z); its tree is identical to PR head `589ef0ac`.
    - The first CI + Auto Merge runs raced: the ready_for_review run was cancelled by the concurrency group, and the other skipped because its payload still said draft. One re-run of that cancelled run ([43791886401](https://github.com/agnremote-code/spanishcue-web/actions/runs/43791886401), attempt 2) passed verify, then merge.
    - Production run [43794488845](https://github.com/agnremote-code/spanishcue-web/actions/runs/43794488845) succeeded: the "Production smoke" step passed (02:53:12–02:53:21Z) and the rollback was skipped. Staging run [43794171543](https://github.com/agnremote-code/spanishcue-web/actions/runs/43794171543) dispatched it.
    - main = production = `de2d380f`. The change is docs only, so there is no learner-facing URL to smoke, and there is no PUBLISHED.md entry because nothing visible to learners changed.
    - **Process note for the next run:** push the last commit before marking the PR ready, or wait for the synchronize run to finish, to avoid this race.
- **2026-11-13 (Friday 3D + assessment routine): PR #422** (branch `claude/friday-assessment-20261113`, base main `3f946b9`). Subscription usage: **UNKNOWN**.
  - **Unit: gated content repair, «Más allá» A2** (reported as a **repair**; W46 item 6, second half). R4 is still unanswered (#282 has had no comment since 10-26), so #282 was not touched.
    - Martin removed every structure above A2 from `app/mas-alla/levels/a2.mjs` (16 strings) and `voces/a2.mjs` (6 voice questions). That covers the four «si + imperfecto de subjuntivo» prompts from his 11-03 audit, «habrías hecho», and every bare hypothetical conditional. Only *gustaría* (wishes) remains.
    - New guard `aboveA2()` in `scripts/check-mas-alla.mjs`, at A0–A2, in encounters and voices. The test fails against main's a2 (6 findings). Each guard line was mutation-checked by the reviewer and caught.
    - LQG file: [mas-alla-repair-a2-hypothesis-20261113.md](../audits/mas-alla-repair-a2-hypothesis-20261113.md).
  - **G4:** a fresh agent acting as Alejandro returned **CHANGES REQUESTED** with 4 blockers:
    - B1: the rio question capped the answer at one glass;
    - B2: the trono talk premise contradicted the scene;
    - B3: the guard had misses («si fuera», «si yo pudiera») and false positives («si separa», «si la clase»);
    - B4: the A2 voices were not repaired.
    - All were fixed, and the delta review returned **DELTA APPROVE**. NB-D1 to NB-D4 were applied afterwards (docs plus two guard stem lists), as the reviewer allowed.
  - **Item 7 done: «También, tampoco» DROPPED** as a duplicate of free G032 (backlog row above).
  - **W46 assessment:** [assessments/2026-W46.md](assessments/2026-W46.md) (Alejandro, fresh agent, from the facilitator's facts sheet).
    - 2 board units were in production before today (#406, #414), and Friday's would make 3 by type. Under the strict reading (an LQG file per unit) it is 2 with Friday.
    - This is the third week with no new board world.
    - Items 1 (Mon STT v3) and 2 (Tue §3.2 decision) left no trace (reason UNKNOWN).
    - The 6th ungated non-board seven-level featured world shipped (#409 «El mundo en blanco»).
  - **Search Console is back (R0 resolved).**
    - 28 days (10-16..11-12, data through 11-10): 52 clicks, 772 impressions.
    - `/material-ele` has 33 clicks and 339 impressions, at an impression-weighted position of 12.2.
    - Weekly clicks W41–W45: 1, 2, 3, 5, 23. W46 so far (two days): 20.
    - Indexed count UNKNOWN: the Sitemaps `indexed` field is deprecated; 5,658 URLs are submitted.
  - **Board:** Martin (author ×2, plus item 7), Alejandro ×2 as separate fresh agents (the assessment; G4 plus delta). Sofia was not convened, because no 3D or frontend code changed. Verbatim: [transcripts/2026-11-13-friday-3d-assessment.md](transcripts/2026-11-13-friday-3d-assessment.md).
  - **Checks (local):**
    - `npm test`: exit 0, 1,628 pass, 0 fail, at `cd245ba` and again at `5812912` (content-final), run with `SPANISHCUE_TEST_WORKER_TIMEOUT_MS=180000` after fetching 5 pinned baseline commits.
    - The later commits change only docs and two guard lists: `check-mas-alla` passes, `tests/mas-alla.test.mjs` 13/13, `test:language` 43/43, neutral 0 findings, English copy UNCHANGED.
    - eslint on the changed files: clean.
    - `tsc`: only the 3 errors already on main.
    - `validate:artifact`: OK.
    - `git diff --check`: clean.
  - **Release (VERIFIED):** #422 merged as `428cae42`.
    - Runs: CI + Auto Merge [43353680039](https://github.com/agnremote-code/spanishcue-web/actions/runs/43353680039) (on PR head `e6f21c17`, attempt 1; no `clasicas-routes` hang this time), staging [43356369857](https://github.com/agnremote-code/spanishcue-web/actions/runs/43356369857) and production [43356727091](https://github.com/agnremote-code/spanishcue-web/actions/runs/43356727091), all successful.
    - The production smoke on https://spanishcue.com printed `"passed": true` (job 131660403137, 03:10:41Z), and the rollback was skipped. IndexNow reported "no new URLs". main = production = `428cae42`.
    - The A2 strings are PRO-only, so they were not smoked individually.
    - PUBLISHED.md entry and assessment fill-ins: records PR from `claude/friday-assessment-records-20261113`.
    - The smoke output still shows `paddle_api_403` (known, owner action).
    - Records review (fresh agent): CHANGES REQUESTED for one stale assessment line. It is fixed, and the run IDs, SHAs, smoke step, counts and LQG file were all confirmed against git and the Actions API.
  - **Next action:** W47 plan in [assessments/2026-W46.md](assessments/2026-W46.md) §6. Follow-ups from this repair:
    - two near-duplicates that predate it, `a2.mjs:142` and `:221` talk[0];
    - the voices flagged by `conversation-quality` at `voces/a2.mjs:5, 20, 23`;
    - Flegias's «moneda» line.
  - **W46 plan item 6:** half done (Más allá A2 shipped as this unit; the El tren / La boda audit missed). **Item 7:** done (dropped). **Item 8:** the assessment is done; no leak repair was done (the unit was the content repair).
- **2026-11-12 (Thursday reliability routine): PR #414** (branch `claude/thursday-review-20261112`, base main `a7625b4`). Subscription usage: **UNKNOWN**.
  - **W46 plan item 4, the UID re-keying decision, is DONE (third attempt):** [BOARD-DECISION-005](decisions/BOARD-DECISION-005-uid-rekeying.md), **ADOPTED 3 of 3**.
    - Sofia drafted it. Alejandro and Martin voted APPROVE WITH CHANGES, and every change was applied.
    - **Decision:** defer the D1 re-keying, with no D1 write by any agent. The A/B/C migration plan is ready, including a collision pre-check and the share-pass fallback.
    - **Triggers:** account linking, Firebase user deletion or recreation, Apple sign-in or a second provider, a change of Firebase project, and a recurring read-only orphan count through the owner's read path.
    - **Review date:** the first Thursday after 2026-12-10.
    - **Code-only step shipped now:** `tests/uid-keyed-surface.test.mjs` freezes the 8 files that read the UID directly and the 18 that reach it through helpers.
    - **New finding (Martin, VERIFIED):** after a second UID, students keep submitting to links the teacher can neither see nor revoke (`app/autoestudio/errors/server.ts:23-27`, `share/server.ts:207`).
  - **Board:** convened as three subagents.
    - Sofia: draft.
    - Alejandro: code review (**APPROVE**, 0 blockers) and vote.
    - Martin: vote.
    - The executives did not message each other. Verbatim: [transcripts/2026-11-12-thursday-reliability.md](transcripts/2026-11-12-thursday-reliability.md).
  - **CI and deploy health (VERIFIED, `gh run list` + runs API):**
    - main = production = `a7625b4` (#413). Production run [43069826293](https://github.com/agnremote-code/spanishcue-web/actions/runs/43069826293) succeeded. The scheduled smoke [43128552439](https://github.com/agnremote-code/spanishcue-web/actions/runs/43128552439) (11-12 00:36Z) passed.
    - Only 3 failed runs since 11-05:
      - staging 42671281517 / production 42671882235 for `a3dd0c85` (11-09) failed on "Promote", the known safe overlap refusal; later SHAs deployed.
      - "Partners exact owner-authorized D1 operation" 42666907133 on a codex branch, not a board area.
    - #410 (bundle diet) was reverted by #411 after a student reported «Something went wrong». #412 (no regex lookbehind for Safari < 16.4) followed. Both are non-board and deployed. Root cause per #412's title (HYPOTHESIS: not re-verified here).
    - Open issues: only #40.
  - **Audit of surfaces added since `8dff4873` (read-only):** partners (apply, touch, the admin ledger and settlements, attribution in the Worker).
    - **Clean:**
      - Origin, content-type and size checks through `readDemoRequest`.
      - The referral cookie is HMAC-signed, base64url, expiring and bound to marketing consent.
      - Admin is owner-gated, `no-store`, and its CSV is injection-safe.
      - Settlement is idempotent and frozen in one statement.
      - Identity routes are covered by the existing guard.
    - **Note, not changed:** the Worker awaits `bindAttribution` (one D1 write) on every identity-aware request while a consented partner cookie exists (up to 30 days). It is fail-safe but adds latency. For the partners author to consider (`waitUntil`, or clear the cookie after the bind).
  - **Fixed in #414 (each with a regression test that fails on main, `tests/backend-error-codes.test.mjs`):**
    1. **L3 (10-29):** a concurrent academy create answered 503; it is now 409. Per review N1, the test now serializes batches the way D1 does, so the loser really hits the `institution_members.user_id` UNIQUE.
    2. **L2 (10-29):** a malformed body to the owner academies POST answered 503; it is now 400.
    3. **10-22:** a D1 failure in `/api/roster` POST gave a bare 500; it is now a JSON 503 with `no-store`.
  - **Not done:**
    - W46 item 5 (billing-contract lines) is still blocked: #360 and #283 are both still open.
    - Re-adding the Bosque smoke row and the #357 URL checks: no capacity this run.
  - **Checks (local, at `2d0303b9`; recorded in a #414 comment before ready):**
    - `npm test`: exit 0, 1,618 pass, 0 fail.
    - `validate:artifact`: OK.
    - `tsc`: only the 3 errors already on main.
    - eslint on the changed files: clean.
    - `git diff --check`: clean.
  - **Release (VERIFIED):** #414 merged as `f95f4d80` (02:49Z).
    - CI + Auto Merge [43141085706](https://github.com/agnremote-code/spanishcue-web/actions/runs/43141085706). Attempt 1's `merge` job ("Reverify against current main") failed outside the diff: `tests/clasicas-routes.test.mjs:15` hit `fetch failed` after 300 s, a GET to the local wrangler dev Worker that never answered. `verify` had passed on the same tree. The one allowed re-run (attempt 2) passed.
    - This is the **second** occurrence (the first was #387 on 11-05).
    - Staging [43144622942](https://github.com/agnremote-code/spanishcue-web/actions/runs/43144622942) and production [43144995407](https://github.com/agnremote-code/spanishcue-web/actions/runs/43144995407) both succeeded. The production smoke on https://spanishcue.com printed `"passed": true` (job 130940638123, 03:01Z), and the rollback was skipped. main = production = `f95f4d80`.
    - The fixes have no anonymous surface, so they were not smoked individually. Their evidence is the regression tests and the deploy.
  - **Next action:**
    1. Done: merge, deploy and smoke (above). Next Thursday: add a per-request timeout in `tests/clasicas-routes.test.mjs` that names the slug and headers, so the recurring wrangler-dev hang becomes diagnosable.
    2. Fri 11-13: W46 items 6–8 and the W46 assessment.
    3. Next Thursday: the smoke rows (W46 item 5b), and item 5a once #360/#283 resolve.
    4. Step A of BOARD-DECISION-005 only when a trigger fires.
  - **W46 plan item 4: done. Item 5: missed (blocked on #360/#283; 5b no capacity). Item 9: done (Sofia and Martin convened for their items).**
- **2026-11-11 (Wednesday 3D routine): gated repair of the Madrid infectada unmount GPU leak** (branch `claude/board-wed-3d-20261111`, PR #406, base main `301306c`). Subscription usage: **UNKNOWN**.
  - **Monday's unit is still open and blocked.**
    - #282 Ascensor: R4 is unanswered (no comment since 10-26, no push since 11-02), so it was **not touched**.
    - The W46 Monday item (STT check v3) left **no branch, PR or STATUS entry** on GitHub. Either the 11-09 run did not happen or it left nothing (UNKNOWN which).
    - There is therefore no VALID result to release Ascensor on, and the BOARD-DECISION-003 §3.1 amendment for a provable-gate concept does not exist.
    - The run took the W46 plan item 3 fallback: the next GPU-leak repair, one world per PR, madrid-infectada. It is reported as a **repair**.
  - **Board:** convened proportionately.
    - The facilitator built the repair.
    - A fresh agent acting as Alejandro did the code review: **APPROVE** on `2df3b8b9`, 0 blockers, 7 notes.
    - Applied: NB2 (the canvas assertion could not fail; it now checks `parentNode`, mutation-verified) and NB5 (trip-check slack 5% → 10%). NB1, NB4 and NB6 were applied as audit wording. NB3 and NB7 need no change.
    - Sofia and Martin were not convened: no content changed.
    - Verbatim: [transcripts/2026-11-11-wednesday-3d-madrid-repair.md](transcripts/2026-11-11-wednesday-3d-madrid-repair.md).
  - **Evidence:** LQG file [madrid-infectada-repair-gpu-20261111.md](../audits/madrid-infectada-repair-gpu-20261111.md). New check `node scripts/qa-feria-browser.mjs --madrid-gpu`: two Sol → Metro → Sol rounds, then an unmount.
    - On main: the unmount leaves 18 textures and 3 buffers at 1280 px (5 and 3 at 390 px), and the context is not lost. The 3 buffers are the city's three tree `InstancedMesh`es. 4/6.
    - Fixed: 5 textures and 0 buffers at both widths, the context is lost, and the world remounts non-blank. 6/6, reproduced by the reviewer.
    - The Metro trip does **not** leak on main. The trip check is a guard, mutation-tested: a station that is only detached adds about 420 buffers and 15 textures per round, and the check catches it.
    - Fix: a local `free()` (the Más allá pattern); the composer passes, the shadow map and the particle stock are disposed; `forceContextLoss`. The shared `disposeGroup` is unchanged.
    - Regression test `tests/madrid-infectada-gpu.test.mjs` fails on main («freed 0»). The reviewer's mutations: 5 of 7 are caught. The particle stock and the no-op `leaveMetro` switch are not; the canvas removal is caught after NB2.
  - **Checks (local):**
    - eslint on the changed files: clean.
    - `tsc`: only the 3 errors already on main.
    - `git diff --check`: clean.
    - `npm test`: see the PR (result recorded before ready).
  - **Overlap:** `scripts/test-worker.mjs` is also edited by #404 (non-board, line 26) and #282 (board, held). This PR adds one file to line 21, and git merges them cleanly.
  - **Release (VERIFIED):** #406 merged as `c58b0f11`.
    - Runs: CI + Auto Merge [42948462378](https://github.com/agnremote-code/spanishcue-web/actions/runs/42948462378), staging [42951488259](https://github.com/agnremote-code/spanishcue-web/actions/runs/42951488259) and production [42951903547](https://github.com/agnremote-code/spanishcue-web/actions/runs/42951903547), all successful.
    - The production smoke on https://spanishcue.com printed `"passed": true` (job 130297918067, 03:22Z), and the rollback was skipped. main = production = `c58b0f11`.
    - The repair has no anonymous surface, and the sandbox cannot reach spanishcue.com (proxy 403), so `/madrid-infectada` was not smoked individually. The evidence for the fix is the SwiftShader count and the regression test.
    - PUBLISHED.md entry added (records PR from `claude/board-wed-3d-records-20261111`).
  - **Next action:**
    1. Thu 11-12: W46 item 4, the UID re-keying decision, as the first line of the brief.
    2. Fri 11-13: W46 items 6–8 and the W46 assessment. Record this week's miss: item 1, STT v3, left no trace.
    3. Follow-ups from this repair:
       - the replayed finale boat is only detached (review NB4; free it as `leaveMetro` frees the station);
       - Madrid has no `webglcontextlost` handler;
       - the particle-stock dispose is untested;
       - kit `disposeGroup` InstancedMesh (11-06 NB4) is still open.
    4. Next leak repair: one of the non-board worlds (vuelo-cancelado, el-consorcio, el-tren-de-las-2340, la-boda) or mundo-3d, one world per PR.
    5. If R4 is answered, Ascensor #282 comes first in any 3D slot.
  - **W46 plan item 1 (STT v3, Mon): missed, no trace on GitHub, reason UNKNOWN. Item 3 (Wed 3D): done as the leak-repair fallback.**
- **2026-11-06 (Friday 3D + assessment routine): gated repair of the Más allá GPU leak (place swaps + unmount) + W45 assessment** (branch `claude/friday-assessment-20261106`, base main `ca5068a7`). Subscription usage: **UNKNOWN**.
  - **Unit choice:** R4 is unanswered (#282 has had no comment since 10-26 and no push since 11-02), so #282 was not touched, and the W45 fallback was taken: the next leak repair, Más allá, reported as a **repair**.
  - **Board:** convened proportionately.
    - The facilitator built the repair.
    - A fresh agent acting as Alejandro did the code review: **APPROVE**, 0 blockers, 5 notes. NB1 and NB2 were applied.
    - A second fresh agent acting as Alejandro wrote the assessment.
    - Sofia and Martin were not convened.
    - Verbatim: [transcripts/2026-11-06-friday-3d-assessment.md](transcripts/2026-11-06-friday-3d-assessment.md).
  - **Evidence:** LQG file [mas-alla-repair-gpu-20261106.md](../audits/mas-alla-repair-gpu-20261106.md). New check `node scripts/qa-feria-browser.mjs --masalla-gpu`: two Umbral → Cielo → Umbral → Infierno → Umbral rounds, then an unmount.
    - On main: +9 buffers per round at 390 and 1280 px, and +4 textures per round at 1280 px (the Umbral mirror's render target, plus a three.js transmission target per new mirror camera). The unmount left 5/29 textures and 18 buffers, and the context was never lost.
    - Fixed: no growth; the unmount leaves 5/7 textures and 0 buffers, and the context is lost. 6/6, reproduced by the reviewer.
    - Fix: InstancedMesh dispose on every swap; one mirror per mount, reused; composer passes and the shadow map disposed; `forceContextLoss`. The shared `disposeGroup` was not changed.
    - Regression test `tests/mas-alla-gpu.test.mjs` fails on main. The reviewer also ran two mutation checks, and the test catches both.
  - **Checks (local, at `0b151cc7` plus docs):**
    - `npm test`: exit 0, 1,575 pass, 0 fail, run with `SPANISHCUE_TEST_WORKER_TIMEOUT_MS=180000`, after fetching the pinned baseline commits.
    - `validate:artifact`: OK.
    - `tsc`: only the 3 errors already on main.
    - eslint on the changed files: clean.
    - `git diff --check`: clean.
    - NB1 changed one QA threshold line after that, and `--masalla-gpu` re-ran 6/6.
  - **W45 assessment:** [assessments/2026-W45.md](assessments/2026-W45.md) (Alejandro).
    - By type: 3 board units in production (#357, #365, #387), plus this repair if it deploys. Strict LQG reading: 1, plus this one.
    - 0 new worlds.
    - 5 non-board seven-level `featured:true` worlds in 8 days have no LQG file.
    - Every SEO indicator is UNKNOWN (fourth week).
    - The W46 plan is in its §6.
  - **Search Console:** disconnected, not just paused (see R0). The owner was notified by push this run.
  - **Housekeeping:** this run first pushed the branch as `claude/board-friday-2026-W45`, then renamed it. Deleting the old remote branch failed ("remote end hung up"), so it still exists at `0b151cc7`, a subset of this branch. Anyone may delete it.
  - **Release (VERIFIED):** #395 merged as `ff92f4f0`.
    - Runs: CI + Auto Merge [42154987195](https://github.com/agnremote-code/spanishcue-web/actions/runs/42154987195), staging [42156815030](https://github.com/agnremote-code/spanishcue-web/actions/runs/42156815030) and production [42157200876](https://github.com/agnremote-code/spanishcue-web/actions/runs/42157200876), all successful.
    - The production smoke on https://spanishcue.com passed (job 127694072383, 03:43Z), and the rollback was skipped. main = production = `ff92f4f0`.
    - PUBLISHED.md moved the entry to Published (records PR from `claude/friday-assessment-records-20261106`).
  - **Next action (W46, from assessment §6):**
    1. Mon: STT check v3 with a phoneme-level aligner, declared before any run.
    2. Tue: the /material-ele §3.2 decision.
    3. Wed: a 3D world the board can gate by itself, or the next leak repair.
    4. Thu: the UID re-keying decision (first line of the brief).
    5. Fri: a sampled audit of «El tren» and «La boda», plus the «Más allá» A2 rewording, the «También, tampoco» check, and the W46 assessment.
    6. Kit follow-up (review NB4): `disposeGroup` in `app/mundo-3d/kit3d.ts` does not free InstancedMesh buffers for any world that uses it.
- **2026-11-05 (Thursday reliability routine): PR #387** (branch `claude/thursday-review-20261105`, base main `27f896e9`). Subscription usage: **UNKNOWN**.
  - **Board:** convened proportionately. The facilitator did the audit and wrote the fixes. A fresh agent acting as Alejandro did the code review: **APPROVE**, 0 blockers, 4 non-blocking notes, none needing a change. Sofia and Martin were not needed. Verbatim: [transcripts/2026-11-05-thursday-reliability.md](transcripts/2026-11-05-thursday-reliability.md).
  - **CI and deploy health (VERIFIED, Actions runs API):**
    - Before this PR, main = production = `27f896e9` (#385). Production run [41894418748](https://github.com/agnremote-code/spanishcue-web/actions/runs/41894418748) succeeded. The latest scheduled smoke, [41935166682](https://github.com/agnremote-code/spanishcue-web/actions/runs/41935166682) (11-04 23:37Z), passed.
    - About 20 non-board PRs merged on 11-03 and 11-04 (#366–#386).
    - Red runs since 10-29:
      - `80ba20b9` (11-04): staging run 41881277540 failed its smoke and rolled staging back; the next staging attempt and the production run then refused safely. It was followed by #386 (staging smoke diagnostics) and #385, and `f1b3c5b1` and `27f896e9` both deployed.
      - `f72bde02` and `41caec68`: "Promote" or "Require SHA on main and CI-verified" refusals, the same safe overlap refusal seen before; a later SHA deployed each time.
      - The remaining failures were lint or regression failures on other agents' PR branches, which were fixed before those branches merged.
      - The 10-28 intermittent `DELETE /api/live-class` 503 did **not** recur in any failed run inspected, so the test-worker tolerance is still not applied.
  - **Audit of the surfaces added since `3fa53e0a` (read-only):** newsletter (public, unsubscribe, owner list), the gift cookie on the request path, referrals, account-security, `/api/fx/ars`, the bounded ISR cache and `worker/index.ts`.
    - **Clean:**
      - The gift cookie is HMAC-signed, domain-separated and constant-time compared, and covers only the gift lesson and its audio.
      - Gifted renders never reach the edge cache, because `edgeKey` excludes lessons.
      - The owner newsletter list is owner-gated, `no-store` and CSV-injection-safe.
      - `/api/newsletter` has an Origin check, a size cap and is rate-limited.
      - Referrals block self-referral and qualify only on a settled Paddle payment of at least 1500.
  - **Fixed in #387 (each with a regression test that fails on main):**
    1. **Low/medium, access (audit M2 from 10-29):** a `syncSeats` that read the seat limit before a reduction could re-grant the removed seats. The ranking and the limit are now evaluated in the batch SQL. The reviewer checked 300 random non-race cases against main: identical.
    2. **Low, access (audit L1):** accepting an invitation claimed it before inserting the member. A join to another academy in between burnt the link and returned the *other* academy as success. Now one batch: insert while the invitation is open, claim only if the member exists; otherwise 409 or 410.
    3. **Low, admin:** Admin → Seguridad bound one parameter per alerting account. D1 refuses more than 100 bound parameters, so the list would fail past 100 alerts. The lookup now uses a subquery with 4 fixed parameters.
  - **Found, not fixed (needs a product decision or another agent's area):**
    - **Newsletter consent:** anyone can re-subscribe an address that unsubscribed by submitting it again. There is no double opt-in, and Resend is patched to `unsubscribed:false`. This is a compliance and product decision, so the code was not changed.
    - **Price-figure check (11-03 item):** the code is at US$19.90 (`app/paddle-config.ts:7`, `PADDLE_MONTHLY_CENTS = 1990`). `docs/billing-contract.md:58` still says the Paddle check validates `1500` USD, which is stale. It was not edited, because open PRs #360 and #283 both edit that file (AGENTS.md rule 5).
    - **Draft #360** (`claude/price-19-90`, «US$199/year») looks superseded by merged #370 (US$150/year). That is a HYPOTHESIS: its author should close or rebase it.
    - **`paddle_api_403`:** still reported by `/api/billing/paddle/webhook-status`. The route's own comment attributes it to the API key lacking notification-settings read permission. Webhooks are arriving: `lastEventAt` 1793797447 is about 11-04 13:04Z. Changing the key's permissions is an owner action in Paddle.
    - **Referrals (HYPOTHESIS, low):** reward application is limited to `PADDLE_MONTHLY_PRICE_ID` (the new US$19.90 price), so referrers on a legacy monthly price never get their free month applied. This needs a product decision.
  - **Checks (local, at `d6f8538c`):**
    - `npm test`: exit 0, 1,571 pass, 0 fail, run with `SPANISHCUE_TEST_WORKER_TIMEOUT_MS=180000`. The shallow clone first needed the 13 pinned baseline commits fetched with `git fetch --depth=1 origin <sha>`.
    - `validate:artifact`: OK.
    - `tsc`: only the 3 errors already on main.
    - eslint on the changed files: clean.
    - `git diff --check`: clean.
  - **Release (VERIFIED):** #387 merged as `8dff4873`.
    - CI + Auto Merge [41955257120](https://github.com/agnremote-code/spanishcue-web/actions/runs/41955257120). The first `merge` attempt failed outside this diff: in `tests/clasicas-routes.test.mjs`, a `fetch` to the local wrangler dev Worker hung for 300 s ("fetch failed"). The `verify` job had passed on the same tree. The one allowed re-run passed. Cause not found (HYPOTHESIS: a wrangler dev hang, like the 10-28 restart 503).
    - Staging [41958801464](https://github.com/agnremote-code/spanishcue-web/actions/runs/41958801464) and production [41959265988](https://github.com/agnremote-code/spanishcue-web/actions/runs/41959265988) both succeeded.
    - The production smoke on https://spanishcue.com returned `"passed": true` (job 127021470581, 03:08Z), and the rollback was skipped. main = production = `8dff4873`.
    - The fixes have no anonymous surface, so they were not smoke-tested in production. Their evidence is the regression tests and the deploy.
  - **Next action:**
    1. Done this run: merge, deploy and smoke verified (above). If the `clasicas-routes` hang recurs, add a per-request timeout naming the slug in that test.
    2. Next Thursday: test-worker 503 tolerance only if it recurs; Sofia's L2 and L3 from 10-29 (malformed owner body gives 503, concurrent create gives 503) if there is capacity.
    3. Owner or board: the newsletter double opt-in decision, the referral legacy-price scope, and the Paddle key permission.

- **2026-11-04 (Wednesday 3D routine): gated repair of the Bosque unmount GPU leak** (branch `claude/board-wed-3d-20261104`, base main `5eed8ab4`). Subscription usage: **UNKNOWN**.
  - **Monday's unit is still held.** R4 is unanswered: #282 has no new comment since 11-02, so it was **not touched**. A new world would hit the same §9.2 listening blocker. Rank 3 still needs Martin's duplicate check. The run therefore took the W45 fallback, the next leak repair (bosque), as a **gated repair**, reported as a repair.
  - **Board:** convened proportionately. The facilitator built the fix. A fresh agent acting as Alejandro did the code review (**APPROVE** on `cb995389`, 0 blockers, 5 notes; NB1 and NB2 applied) and the delta review (**DELTA APPROVE** on `cb995389..71a0f05c`, 3 wording notes applied). Sofia and Martin were not needed: no content changed. Verbatim: [transcripts/2026-11-04-wednesday-3d-bosque-repair.md](transcripts/2026-11-04-wednesday-3d-bosque-repair.md).
  - **Evidence:** LQG file [bosque-de-los-hongos-gigantes-repair-gpu-20261104.md](../audits/bosque-de-los-hongos-gigantes-repair-gpu-20261104.md). SwiftShader count of live WebGL textures and buffers after the unmount (`node scripts/qa-feria-browser.mjs --bosque-gpu`, new):
    - on main: 24→7 textures and 491→37 buffers (390 px), 26→7 and 534→37 (1280 px), no context lost;
    - fixed: 24→5 and 491→0, 26→5 and 534→0, context lost; the world remounts with a non-blank canvas. 4/4, reproduced by the reviewer.
    - Cause: no `forceContextLoss`, `InstancedMesh` instance buffers never released, and `forest.dispose()` ends with `root.clear()`, so nothing could reach the leftovers. The fix traverses the scene first.
  - **Checks:** `npm test` exit 0 at `cb995389` (1,527 pass, 0 fail, `SPANISHCUE_TEST_WORKER_TIMEOUT_MS=180000`); `validate:artifact` OK; lint clean on the changed files; `tsc` only the 3 errors already on main; diff-check clean. Later commits touch only one test line and docs: `test:bosque` 54/54 and `test:language` 43/43 at `71a0f05c`. Regression test fails on main (6 pass, 1 fail).
  - **Overlap handled:** a smoke row asserting the Bosque world (302 `/acceso`) and its teacher page (200, 3D title) was written and then **withdrawn** (`71a0f05c`), because draft #360 (billing price) also edits `scripts/production-smoke.mjs` (AGENTS.md rule 5). The reviewer verified the row independently: correct.
  - **Pipeline check before ready:** no `automation/merge-lock`, and no workflow run in progress. Five old non-draft PRs from other agents are open (#324, #283, #275, #257, #209), but none has moved since 10-31 or earlier, and none touches these files.
  - **Release (VERIFIED):** #365 merged as `e91e2c72`. Runs: CI + Auto Merge [41760989986](https://github.com/agnremote-code/spanishcue-web/actions/runs/41760989986), staging [41763193244](https://github.com/agnremote-code/spanishcue-web/actions/runs/41763193244) and production [41763514434](https://github.com/agnremote-code/spanishcue-web/actions/runs/41763514434), all successful. The production smoke on https://spanishcue.com returned `"passed": true` (job 126356428367, 02:56Z), and the rollback was skipped. main = production = `e91e2c72`. PUBLISHED.md moved the entry to Published (records PR from `claude/board-wed-3d-records-20261104`).
  - **Next action:**
    1. Done this run: merge, deploy and smoke verified (above).
    2. After #360 merges or closes: re-add the Bosque smoke row (the exact row is in the transcript, message 3, and commit `00d9aa24`).
    3. Next leak repair: mas-alla, one world per PR, same `--*-gpu` harness pattern.
    4. If R4 is answered, Ascensor #282 comes first in any 3D slot.
    5. The 11-03 next actions (material-ele §3.2 decision, «Más allá» A2 B1 prompts, price-figure check on Thursday) are unchanged.
- **2026-11-03 (Tuesday SEO routine): PR #357**, branch `claude/tuesday-seo-20261103`, base main `6e4a2e7`. Subscription usage: **UNKNOWN**.
  - **Board:** convened proportionately as subagents of the facilitator; they did not message each other. Alejandro ran the read-only technical SEO audit and signed off BOARD-DECISION-004. Martin ran the sampled quality audit. Sofia did the independent code review: **REQUEST CHANGES** (B1), then **DELTA APPROVE**. Verbatim: [transcripts/2026-11-03-tuesday-seo.md](transcripts/2026-11-03-tuesday-seo.md).
  - **Search Console: still BLOCKED (R0).** The 28-day `searchconsole` read returned Windsor's "reads are paused" error. No ranking, impression or click figure exists for this run.
  - **Technical SEO audit of main (Alejandro; local build + `wrangler dev`, VERIFIED):**
    - Clean: all 1,430 sitemap URLs 200, self-canonical, not noindex, no duplicates; 0 duplicate titles or descriptions; `/recursos` ↔ `/resources` hreflang reciprocal on 646 pages; no internal 404s; robots.txt does not block Googlebot or Bingbot.
    - Fixed in #357: (1) the video sitemap marked ~415 public preview recordings `requires_subscription: yes`; (2) 44 activity titles read «… actividad ELE A1 de a1»; (3) 7 grammar topic pages and 17 topic-level pages listed phonetics classes.
    - Open: (4) lesson 26's A1 resource pair links to `/estados-unidos-basico`, which 308s to the A2 world (2 URLs; needs a catalog decision); (5) 522 of 644 resource titles exceed 70 characters.
    - Risks, not defects: the 371 topic-level pages have a median of 89 unique words and repeat most of their parent's strings; indexable pages link 889 times to PRO URLs that 302 to `/acceso`; one preview video is reused on up to 82 pages; `Crawl-delay: 10` may slow Bing's recrawl of changed URLs (HYPOTHESIS).
  - **Sampled quality audit of non-board units (Martin):** [docs/audits/non-board-sample-g3-g6-20261103.md](../audits/non-board-sample-g3-g6-20261103.md). G3 (`npm run test:language`) passes.
    - «Más allá» A2 + B2 read in full, all levels machine-checked: **PASS WITH NOTES**. Levels are genuinely different. A2 has four «si + imperfecto de subjuntivo» prompts (a2.mjs:33, 53, 202, 241) that belong to B1, and there are no per-level teacher notes. No level removed.
    - Madrid infectada B1: **PASS WITH NOTES**. The «leéis» teacher instruction is fixed in #357.
    - Three `/material-ele` pages (topic, level, activity): **FAIL** the Indexable Teacher Page standard (no single objective, fewer than 8 prompts, no stated sequence). The cause is the page generators, so it applies to each family. No noindex was done: that needs a board decision (see next action).
  - **Fixed in #357 from the quality audit:** template Spanish errors on every topic and level page («enseñarlo», «adjetivos se trabaja», «se abre» for plurals, lower-cased «méxico»/«3d», a grammar-only ordering claim on non-grammar FAQs); activity pages state their own level (32 change); the «café» syllable error.
  - **Review B1 and its fix:** dropping the phonetics classes removed 3 published level pages. They now 308 to their topic page (`retiredTemaLevelPaths`), guarded by `tests/fixtures/published-material-ele-level-paths.json` (371 paths = main `6e4a2e7`) and a rendered Worker test.
  - **Decisions and proposals:** [BOARD-DECISION-004](decisions/BOARD-DECISION-004.md), ADOPTED: COMP-001 pass 2 is parked until a run can see the competitor (the sandbox gets no HTTP response from profedeele.es). Proposal [N1 for all agents](proposals/N1-lqg-for-all-agents-20261103.md): the exact `AGENTS.md` text, not adopted; the owner decides.
  - **Overlap disclosed:** non-board PR #324 (`grok/material-ele-tanda5`, no CI run since 10-31) also edits `app/material-ele/data.ts`, about 250 lines away from #357's one-line fix. HYPOTHESIS: #324 is broken, because it appends two page objects inside the `hubFaq` array.
  - **Checks (local, at `3197bc2a`):** `npm test` exit 0 (1,524 pass, 0 fail, `SPANISHCUE_TEST_WORKER_TIMEOUT_MS=180000`, including the Worker-rendered 308); `validate:artifact` OK; `tsc` only the 3 errors already on main; eslint 0 errors on changed files. CI first failed on `git diff --check` (a trailing blank line in the transcript; the facilitator's miss, because the check ran before the transcript was added). Fixed in `7c20f768`.
  - **Release (VERIFIED):** #357 merged as `cb94f5e6`. Runs: CI + Auto Merge [41567142244](https://github.com/agnremote-code/spanishcue-web/actions/runs/41567142244) (on PR head `7c20f768`), staging [41568829220](https://github.com/agnremote-code/spanishcue-web/actions/runs/41568829220) and production [41569196779](https://github.com/agnremote-code/spanishcue-web/actions/runs/41569196779), all successful. The production smoke on https://spanishcue.com returned `"passed": true` (job 125697889451, 03:01Z), and the rollback was skipped. IndexNow submitted no URLs ("no new URLs"). main = production = `cb94f5e6`.
  - **Records review:** a fresh agent checked this release record against git and the Actions runs: APPROVE (one minor wording note, applied).
  - **Not verified in production:** the changed `/material-ele` URLs themselves (the 308s, titles, video sitemap). The workflow smoke does not cover them, and the sandbox proxy blocks spanishcue.com. They are listed in PUBLISHED.md under "Pending verification".
  - **Seen in the smoke output, not this PR's:** `/api/billing/paddle/webhook-status` reports `destination: unavailable`, `reason: paddle_api_403`. This is a Thursday-slot item (read-only diagnosis; no billing change).
  - **Next action:**
    1. Smoke the changed URLs once a run can reach spanishcue.com: `/material-ele/gramatica/oraciones-finales/a1` → 308 to its topic page; `/material-ele/actividad/la-oficina-compartida` has a title without «de a1»; `/sitemap.xml` video entries say `requires_subscription` no. Then move the PUBLISHED.md entry to Published. Option: a check in `scripts/production-smoke.mjs` (one line, as #284 did).
    2. **Board decision needed (next Tue or Fri):** the generated `/material-ele` families fail §3.2. Either give the generators authored `objective`, `prompts` (≥8) and `sequence` fields and audit, or noindex the families until they have them, or narrow §3.2's scope. Martin's options (a)/(b) are in his audit file. Nothing is noindexed by default.
    3. «Más allá» A2: reword the four B1 conditional prompts. Martin authors, a fresh agent does G4. Wed/Fri 3D slot, if there is capacity.
    4. Thu reliability slot: confirm the current price figure. Public copy says US$15.50; `docs/billing-contract.md:58` says the Paddle check validates `1500` USD. Read-only, no billing change.
    5. Open SEO defects 4 (lesson 26 A1 link) and 5 (long resource titles) are for the next Tuesday.
- **2026-11-02 (Monday 3D routine): NO unit shipped. #282 «El ascensor del cerro» is still held, and the new automatic listening check proved NOT VALID** (branch `claude/escucha-3d-ascensor-cerro-b2-20261026`, draft PR #282; records PR from `claude/board-mon-3d-records-20261102`). Subscription usage: **UNKNOWN**.
  - **Board:** convened proportionately. The facilitator built everything. A fresh agent acting as Alejandro reviewed it: REQUEST CHANGES with 4 blockers on v1, then DELTA APPROVE on v2, both before any result was seen. Sofia and Martin were not convened; Martin wrote the clips, so he could not review the check. Verbatim: [transcripts/2026-11-02-monday-3d-ascensor-stt.md](transcripts/2026-11-02-monday-3d-ascensor-stt.md).
  - **Renumber done (VERIFIED):** #282 now uses catalog id **246**, merged with main `4a58863` (commit `22586846`). The new slug was added to the published-slug fixture. Reviewer D: clean, still PRO, no id collision with open PRs.
  - **Checks (local run in the cloud sandbox; CI + Auto Merge skips drafts):** `npm test` exit 0 at `70f871b2` (1,504 pass, 0 fail, `SPANISHCUE_TEST_WORKER_TIMEOUT_MS=180000`). Later commits touch only the STT script, its workflow, `.gitignore` (plus removing a committed `.pyc`) and docs.
  - **Listening check:** [BOARD-DECISION-003](decisions/BOARD-DECISION-003.md) (adopted) with `scripts/check-escucha-3d-stt.py` and `.github/workflows/escucha-3d-stt.yml`. The workflow runs whisper and Resemblyzer in GitHub Actions and commits only a report to its own `claude/*` branch.
    - Run [41377386724](https://github.com/agnremote-code/spanishcue-web/actions/runs/41377386724) (v2, `55f7cd21`): **NOT VALID.** It held every seeded broken clip and found every seeded line defect, plus both speaker swaps (margins −0.205 and −0.344). It reported the seeded gap word «caro»→«caros» as heard.
    - Real clips (informative only): 5 PASS. **cafe HOLD:** «Yaneth» heard as «Janet»/«Jeanette» (lines 2, 3 and 5), and line 8 not located in the first model's transcript.
    - Report: [evidence/stt/ascensor-b2-run-41377386724.md](evidence/stt/ascensor-b2-run-41377386724.md). The rule was not tuned after the result. A re-run of the identical rule was started only to commit the full JSON (`ef276953`). **Re-run [41378668632](https://github.com/agnremote-code/spanishcue-web/actions/runs/41378668632)** (same rule, `ef276953`; JSON and report on #282's branch, `docs/board/evidence/stt/ascensor-b2.{json,md}`): NOT VALID again («caro» missed again; speaker margins −0.208 and −0.342). Cafe HOLD on lines 2, 3 and 5 («Yaneth») only: line 8 **was** located this time, so the first run's line 8 finding did not reproduce (the decode is not fully deterministic).
  - **Disclosed:** the facilitator saw the cancelled v1 run's 9-line partial log after v2 had been pushed and approved (BOARD-DECISION-003 §5).
  - **R4 restated to the owner** (Owner data requests, above) as the single access request the decision allows.
  - **Next action:**
    1. **Wed 11-04 3D slot:** if R4 is answered with a listening record, fix any defect it names, regenerate through the canonical pipeline, merge main and release #282. Otherwise do not touch #282. Take the next GPU-leak repair (bosque, then mas-alla), one world per PR, or run the concept pipeline for a new world.
    2. Cafe line 8, measured this run (silence analysis, not listening): the mp3 is 90.65 s against the manifest's 90.58 s, so it is not truncated. ffmpeg silencedetect at −40 dB finds speech at about 73.2–75.9 s and 76.9–77.9 s, which is where line 8 should be (matched by length; 79.4–89.3 s is line 9). The first model's transcript placed none of line 8's words, so whether line 8 is read correctly is UNKNOWN. The listener checks it there first. (Corrected after the records review; the first version quoted line 9's timings.)
    3. Fold the review's non-blocking notes a–e (decision §6) into a declared v3 of the check before its next use. Strengthening the gap-word -s case may need a phoneme-level aligner; whether one is reachable from Actions is UNKNOWN.
    4. The W45 plan items for Tue and Thu are unchanged (2026-10-30 entry below).
- **2026-10-30 (Friday 3D + assessment routine): gated repair of the Hospital unmount GPU leak + W44 assessment** (branch `claude/friday-assessment-20261030`, base main `49ddf69`). Subscription usage: **UNKNOWN**.
  - **Board:** convened proportionately as subagents of the facilitator. The facilitator built the repair. A fresh agent acting as Alejandro did the code review (**APPROVE**, no blockers; NB1 and NB2 applied). A second fresh agent acting as Alejandro wrote the assessment. Sofia and Martin were not convened. Verbatim: [transcripts/2026-10-30-friday-3d-assessment.md](transcripts/2026-10-30-friday-3d-assessment.md).
  - **R4 still unanswered** (#282 unchanged since 10-26), so Ascensor was not released. **New blocker found by the assessment (VERIFIED):** #282 and #292 «Más allá» (non-board, merged 10-29) both use **catalog id 243**; #282 must be renumbered before it can merge.
  - **Search Console: still BLOCKED (R0).** Re-checked this run: the `searchconsole` query returned the Windsor placeholder ("reads are paused … 6 accounts connected (facebook: 2, google_ads: 1, googleanalytics4: 1, searchconsole: 2) … Free plan includes 1"). Every SEO indicator UNKNOWN.
  - **Unit: gated repair**, the next item on the 10-28 leak list. LQG file [hospital-san-casi-vivo-repair-gpu-20261030.md](../audits/hospital-san-casi-vivo-repair-gpu-20261030.md).
    - SwiftShader live WebGL textures after unmount: main 40→39 (390 px) and 67→64 (1280 px), no context lost; fixed 40→5 and 67→5, context lost; the world remounts with a non-blank canvas. New check `node scripts/qa-feria-browser.mjs --hospital-gpu` (4/4).
    - Beyond the Feria pattern: the PMREM render target is now disposed as a target (its depth buffer survived `texture.dispose()`).
    - Checks at `32425242`: `npm test` exit 0 (1,365 pass, 0 fail, `SPANISHCUE_TEST_WORKER_TIMEOUT_MS=180000`); `validate:artifact` OK; lint clean on changed files; `tsc` only the 3 errors already on main; diff-check clean. Regression test fails on main.
  - **Weekly assessment:** [assessments/2026-W44.md](assessments/2026-W44.md). Board: 3 units in production by type (#284 SEO, #287 and #290 repairs), 1 strictly gated (#287), plus this repair if it deploys; 0 new worlds. Non-board #292 shipped A0–C2 `featured:true` with no LQG file.
  - **Release (VERIFIED):** #293 merged as `285c2790` (CI + Auto Merge 40991519054). Staging 40992840393 and production 40993143516 both succeeded. The production smoke on https://spanishcue.com returned `"passed": true`, with `/hospital-san-casi-vivo` 302 and its `/resources` page 200, and the rollback was skipped. main = production = `285c2790`. PUBLISHED.md updated by the records PR from `claude/friday-assessment-records-20261030`.
  - **Found, not fixed:** Hospital has no `webglcontextlost` handler (review NB4): a runtime context loss freezes the world instead of falling back to 2D.
  - **Next action (W45 plan, assessment §6):**
    1. Mon 11-02 3D slot: unblock Ascensor: renumber #282 off id 243, then the Actions speech-to-text + speaker check with a seeded-defect test and a §9.2 board decision (assessment §4.6). Release only if every clip passes.
    2. Tue: LQG proposal for non-board units (AGENTS.md N1, owner decides) + sampled G3/G6 audit of #292; SEO compare if R0 is fixed, else COMP-001 pass 2 as a recorded decision.
    3. Thu: UID → account-id re-keying decision item (Sofia drafts); academy M2 + L1.
    4. Wed/Fri fallback: the next leak repair (bosque, then mas-alla), one world per PR.
    5. Every run: a held unit still gets a records PR to main the same day; check catalog ids against main and open PRs before building.
- **2026-10-29 (Thursday reliability routine): PR #290** (branch `claude/thursday-review-20261029`, base main `839ea09`). Subscription usage: **UNKNOWN**.
  - **Board:** convened proportionately as subagents of the facilitator.
    - Sofia: read-only audit of the academy/institutions API added since `4d2c680`.
    - Alejandro: independent code review, **APPROVE** with no blockers; NB1–NB4 applied.
    - Martin: not needed.
    - Verbatim: [transcripts/2026-10-29-thursday-reliability.md](transcripts/2026-10-29-thursday-reliability.md).
  - **CI and deploy health (VERIFIED, `gh run list` plus the runs API):**
    - **Production:** main = production = `839ea09` (production 40627983845). The latest scheduled smoke, 40780552102, passed.
    - **Red runs since 10-22:**
      - The staging/production pairs for `d8f6aa45` and `9df652b8` (10-23) failed on "Promote" and "Enforce a single production deployer", the same safe refusal on overlapping merges seen before; a later SHA deployed each time.
      - The other failed or cancelled runs are PR CI on other agents' branches.
    - **Incident #289** (smoke, 10-28 05:33Z) closed itself at 12:45Z. Its run died with a bare `TimeoutError` that named no URL (fixed below).
  - **Fixed in #290 (each with a regression test that fails on main):**
    1. **Medium, access:** `removeMember` deleted the academy membership and revoked the `teacher_library` grant in separate D1 calls.
       - A failure between the two left a former member with a permanent PRO grant that no retry or seat sync could reach.
       - The delete and the revoke now run in one batch. Every `syncSeats` also revokes this academy's grants held by non-members, so any orphan that already exists in production is revoked at that academy's next sync.
       - Whether such an orphan exists is UNKNOWN: production D1 was not queried.
    2. **Low, monitoring:** the smoke script now names the method and path on a network failure, including a body read that stalls, and retries GET/HEAD once after 1.5 s. Status assertions are never retried, and writes are never repeated.
       - In deploy-staging and deploy-production, a host that is down or hanging still fails both attempts and still rolls back.
    3. **Test harness:** the academies test's env shim was frozen to the first test's object, so the "migration not run" test could not fail. It now reads the env lazily.
  - **Diagnosed, not changed: the intermittent `DELETE /api/live-class` 503** from #287's first merge attempt.
    - **Source (VERIFIED from the job 122602817160 log plus wrangler 4.92.0 `templates/startDevWorker/ProxyWorker.ts:214`):** it is wrangler dev's ProxyWorker reply "Your worker restarted mid-request". wrangler retries GET/HEAD in that case and gives a 1 ms 503 to any other method. The app answers 401 before touching D1.
    - **What restarts the local Worker: UNKNOWN.** I ran 4 rounds of the 4 concurrent route tests with an fs watcher on `dist/server`: no writes, no failure.
    - **Proposed fix (not applied):** in `scripts/test-worker.mjs` tests, retry a non-GET once when the 503 body starts with "Your worker restarted mid-request". This only tolerates the dev proxy and never an app 503 (the app's are JSON).
  - **Sofia's audit, not fixed (for a later slot):**
    - M2 (HYPOTHESIS): a stale `syncSeats` racing a seat reduction can briefly exceed the limit; the fix is to allocate inside one SQL batch.
    - L1: accepting an invitation is not atomic (claim, then insert).
    - L2: a malformed owner admin body gives 503, not 400.
    - L3: two concurrent "create" requests give 503, not 409.
    - L4: no admin hierarchy, and `/api/academy` writes are not rate-limited (product decision).
    - **Clean:** identity headers, cross-academy isolation, invitation tokens (hashed, single-use, email-bound), Origin checks, SQL parameters, `no-store`, internal account ids (not the Firebase UID).
  - **Checks at `0197d48d`:**
    - `npm test`: exit 0, 1,354 pass, 0 fail. It was run with `SPANISHCUE_TEST_WORKER_TIMEOUT_MS=180000`, because the sandbox proxy slows wrangler dev's startup past the default 30 s.
    - `validate:artifact`: OK.
    - lint: clean on the changed files.
    - `tsc`: only the 3 errors already on main.
    - `git diff --check`: clean.
  - **Release (VERIFIED):**
    - #290 merged as `3fa53e0a` (CI + Auto Merge 40807599981).
    - Staging 40809300412 and production 40809590103 both succeeded, with Worker version `e68408d8`.
    - The production smoke on https://spanishcue.com ran the new smoke script and reported `"passed": true`. The lesson-reports smoke passed too, and the rollback was skipped.
    - The academy fix has no anonymous surface, so it was not smoke-tested in production. Its evidence is the regression test and the deploy.
  - **Next action:**
    - The scheduled smoke monitor must keep passing on `3fa53e0a`.
    - Next Thursday: M2 + L1 as one atomic-allocation change in `db/institutions.ts`, plus the test-worker 503 tolerance if the 503 recurs.
    - Fri 10-30 3D slot as planned below.
- **2026-10-28 (Wednesday 3D routine): gated repair of the Feria unmount GPU leak** (branch `claude/board-wed-3d-20261028`, base main `eaf931a`). Subscription usage: **UNKNOWN**.
  - **Monday's unit is still held.** #282 «El ascensor del cerro» stays draft on R4, because no person has listened to its 6 clips. The rule needs a person: the G4 ruling in its LQG file says machine checks cannot close it, so this run did not try speech-to-text as a substitute. The model hosts are still blocked by the proxy anyway (openaipublic, huggingface and alphacephei time out). **Nothing about #282 changed.**
  - **Unit chosen:** no 3D backlog item had its dependencies met. Rank 2 is blocked on R4; rank 3 is a grammar item that still needs Martin's duplicate check. Building a new world would hit the same §9.2 listening blocker, so the run took the verified Feria defect (QA note «dispose textures in World3D cleanup», the same as Ascensor code review B1) as a **gated repair**, reported as a repair.
  - **Board:** convened proportionately. The facilitator built the fix. A fresh agent acting as Alejandro did the code review (**APPROVE**, NB1 and NB2 applied) and the delta check (**APPROVE**). Martin and Sofia were not needed. Verbatim: [transcripts/2026-10-28-wednesday-3d-feria-repair.md](transcripts/2026-10-28-wednesday-3d-feria-repair.md).
  - **Evidence:** LQG file [la-feria-de-villaluz-repair-gpu-20261028.md](../audits/la-feria-de-villaluz-repair-gpu-20261028.md).
    - SwiftShader count of live WebGL textures after the unmount:
      - on main: 7→7 (390 px) and 22→20 (1280 px), with no context lost;
      - fixed: 7→5 and 22→5, with the context lost.
    - Smoke 78/78; `npm test` exit 0; lint clean on the changed files; `tsc` shows only the 3 errors already on main; `validate:artifact` OK; diff-check clean.
  - **Found, not fixed (grep only, no browser check):** 11 other 3D cleanups call `renderer.dispose()` without texture-slot disposal or `forceContextLoss`: mundo-3d, marketing-de-casinos, bosque, hospital, madrid-infectada, noche-abierta (World3D + ItemStage), the-sound-map, immersive DemoScene, and grammar-classroom duration/studio. The rosa-dormida world calls `forceContextLoss`. Candidate repairs for later 3D or Thursday slots, one world per PR, each measured with the same browser counter.
  - **Release (VERIFIED):** #287 merged as `bea20888` (CI + Auto Merge 40622898546). Staging 40625198904 and production 40625458992 both succeeded, with Worker version `ac61fd17`. The production smoke passed on spanishcue.com and included the Feria world (302), its audio (403) and its teacher page (200); the rollback was skipped. PUBLISHED.md moved the entry to Published (records PR from `claude/board-wed-3d-records-20261028`).
    - The first `merge` attempt failed on an unrelated test: `tests/grammar-classroom-routes.test.mjs:55`, where an anonymous `DELETE /api/live-class` returned 503 instead of 401, in 1 ms. The same suite had passed in the `verify` job on the same tree. The one allowed re-run passed. **Root cause not found; treat it as an intermittent defect to investigate** (Thursday slot): a 503 that fast suggests the route's catch or a Worker-level response, not D1.
  - **Next action:**
    - **Fri 10-30 3D slot:** if R4 has been answered, release #282 first. Otherwise run the concept pipeline or take the next leak repair (start with the hospital and bosque worlds, which have the most traffic risk on PRO devices).
    - Raise R4 again in the owner notification.
- **2026-10-27 (Tuesday SEO routine): PR #284, DEPLOYED and verified in production** (branch `claude/tuesday-seo-20261027`, base main `25b9253`). Subscription usage: **UNKNOWN**.
  - **Board convened as subagents of the facilitator, proportionately:** Alejandro led a read-only technical SEO audit, and Sofia did the independent code review (**APPROVE**, no blockers). Martin was not needed. They did not message each other. The messages are verbatim in [transcripts/2026-10-27-tuesday-seo.md](transcripts/2026-10-27-tuesday-seo.md).
  - **Search Console: still BLOCKED (R0).** Re-checked at the start of the run: the `searchconsole` query for `sc-domain:spanishcue.com` returned the Windsor placeholder row ("reads are paused … 6 accounts connected … Free plan includes 1"). No rankings or traffic are reported.
  - **Finding (VERIFIED from main history, cross-checked by Sofia over 75 commits):**
    - **65 `/resources/*` URLs the sitemap once listed returned 404**, because the slug follows the level label and title.
      - 6 broke on 2026-10-23 (032fba09, "one level per grammar class") and 51 with the 10-07 grammar-course rename.
      - 64 of them still have a lesson. Id 222 (Puerto Neón) was removed, so its URL stays 404.
    - Another 8 old aliases served duplicate 200 pages.
  - **Fix (PR #284):**
    - `app/resource-legacy-slugs.ts` 308-redirects those 72 slugs to the lesson's current page.
    - `tests/fixtures/published-resource-slugs.json` lists all 389 slugs ever published. The `tests/resource-legacy-slugs.test.mjs` guard fails CI if a future rename drops a URL.
    - `scripts/production-smoke.mjs` now asserts a legacy slug returns 308 to the right target. On spanishcue.com it accepts 404 until the release lands; staging requires the 308.
  - **Checks at `f36c721b` (code), smoke test re-run at `ec16d5fa`:**
    - `npm test`: exit 0, 1,350 pass, 0 fail. This includes the Worker-rendered test, which proves the built Worker returns a 308 with the correct `Location` from `…-b1-mexico`.
    - lint: clean on the changed files. `tsc`: only the 3 errors already on main. `validate:artifact`: OK. `git diff --check`: clean.
    - `production-smoke.test`: 11/11.
  - **Not done / limits:**
    - Changed-URL smoke from this sandbox is impossible (the egress proxy blocks spanishcue.com). The evidence must come from the post-merge Production Smoke Monitor results, which show `status: 308` for the legacy path.
    - lastmod is missing on 368/432 sitemap URLs. Low priority: it needs real per-lesson dates, not build dates.
    - Sofia's non-blocking notes: the redirect drops `?level=`, and the page-source regex test is brittle.
  - **Release (VERIFIED):** #284 merged as `c8975523`. Runs: CI + Auto Merge 40438086546, staging 40439807119 and production 40440088211, all successful. The production smoke on spanishcue.com passed with the legacy path at **308** and its redirect target asserted (job 121978101510). PUBLISHED.md was updated by the records PR from `claude/tuesday-seo-records-20261027`.
  - **Next action:**
    - Once R0 is fixed, check Search Console for the "Not found" count and for impressions returning to the redirected URLs.
    - COMP-001 pass 2 is still open (draft #225).
- **2026-10-23 (Friday 3D + assessment routine): PR (this branch `claude/friday-assessment-20261023`, base main `373e8b33`).** Subscription usage: **UNKNOWN**.
  - **Board convened as subagents of the facilitator:** Sofia and Martin wrote proposals in parallel, Alejandro scored/selected and wrote the assessment. They did not message each other. Verbatim: [transcripts/2026-10-23-friday-concepts-assessment.md](transcripts/2026-10-23-friday-concepts-assessment.md).
  - **3D unit: NONE shipped this run.** No ready 3D item existed and rank 2 turned out to be a duplicate, so the run did concept pipeline steps 1–3. Selected: **«El ascensor del cerro», B2, Valparaíso** ([concept file](concepts/2026-10-23-valparaiso-ascensor-del-cerro.md)). Deferred: Eje Cafetero C1 (needs a kit proximity-audio feature first), El Dorado B1 (fallback).
  - **Weekly assessment:** [assessments/2026-W43.md](assessments/2026-W43.md). Board units: 3 by type (#224 SEO/page, #251 new world, #266 repair), 1 with an LQG file. Non-board sessions shipped 12 3D worlds and the 240-class grammar course with no LQG file (counted separately).
  - **Search Console:** BLOCKED again (R0). All SEO indicators UNKNOWN this week.
  - **Production (VERIFIED):** main = production = `373e8b33` (deploy 39829348447). #266's `bca97ed` reached production as an ancestor of `97f263d` (deploy 39718669131), so the 10-22 "production is still `4d2c680`" note below (carried from draft #267, which this PR supersedes) is no longer current.
  - **PUBLISHED.md:** #224 Hospital and #251 Feria moved to Published. Evidence: Production Smoke Monitor 39857963446 on `373e8b33` (and 39723380150 on `97f263d`) asserts their changed URLs. Not asserted: the Hospital `educationalLevel` array.
  - **Next action:**
    - **Mon 2026-10-26 3D slot:** build «El ascensor del cerro» (Martin authors after the §9 checks in the concept file → Sofia builds → G4 by Alejandro or a fresh agent; LQG file; listen to every TTS clip).
    - **Every run:** write a STATUS line and push the branch before substantive work (the Monday 10-19 slot left no trace); duplicate-check any backlog item against main before claiming it.
    - Owner requests to raise: R0 (Windsor accounts), the auto-rollback repo setting, R1; proposal to add the LQG rule (N1) to AGENTS.md (assessment §6 item 5).
    - Thu 10-29: UID → account-id re-keying decision item (Sofia drafts).
- **2026-10-22 (Thursday reliability routine): PR #266** (branch `claude/thursday-review-20261022`, base main `4d2c680`). Subscription usage: **UNKNOWN**.
  - **The board was convened as agents, proportionately.** Sofia did a read-only API, auth and D1 audit. Alejandro did the independent code review (**APPROVE**, no blockers). The facilitator did the CI/deploy review, the fixes, the tests and the records. Messages are verbatim in [transcripts/2026-10-22-thursday-reliability.md](transcripts/2026-10-22-thursday-reliability.md).
  - **CI and deploy health (VERIFIED, `gh run list` plus the runs API):**
    - Production runs `4d2c680` = main HEAD: staging 39679819224, production 39680280013 and the smoke monitor 39680314691 all succeeded.
    - The red pairs (staging fails on "Promote", production fails on "Enforce a single production deployer" or "Require SHA…") happened when merges overlapped: e9bbd8d (21:17Z 2026-10-21), 43734a3, 0a959eb, ac77679, 0af0038, 25c2170, afe203f and 41b1b04. These are the workflow's own **safe refusals**, and a later SHA deployed each time. Job logs return 403 to this sandbox, so the exact refusal message per run was not read.
    - Open issue: only #40 (2026-09-24, product). There is no open "Production smoke failing" incident.
  - **Fixed (each with a regression test that fails on main):**
    1. **Medium:** `/api/phonetics/speech-attempt` was missing from the Worker's `identityAware`, so the identity headers were stripped and never rebuilt, and every PRO user got 401. The new guard `tests/worker-identity-routes.test.mjs` covers every identity-reading API route.
    2. **Low:** the student tracker turned `Origin: null` into a 500. It is now a 403.
    3. **Owed smoke automated:** `scripts/production-smoke.mjs` now checks the Feria and Hospital PRO worlds (anonymous → `/acceso`, Feria audio → 403, and both `/resources/…` pages → 200 with the 3D title, «Inside the 3D world» and the BreadcrumbList). The monitor reruns on merge (path filter) and every 6 h.
  - **Audit findings NOT fixed (left for a decision or the owning runbook):**
    - **Medium, VERIFIED in code, no cross-user leak:** teacher data is keyed by the Firebase UID (`session.userId`) instead of the internal account id. This affects the student tracker, roster, live-class, autoestudio share and `/api/lesson-reports`, and contradicts `docs/BACKEND_MIGRATION.md`. Re-keying is a D1 data migration (`MIGRATION_RELEASE.md`, auth one-writer), not a routine fix.
    - **Low:** `/api/roster` POST lets D1 errors surface as a bare 500.
    - **Low (HYPOTHESIS):** `/para-profesores` and `/aprender-espanol` always render signed-out. This may be intentional: they are edge-cached SEO pages.
    - **Low:** FREE accounts can write progress rows for PRO lesson ids (data hygiene only).
  - **Clean (Sofia's audit):**
    - the header trust boundary;
    - owner/admin gating in both the Worker and the route;
    - exact-Origin checks on writes, and signature-verified webhooks;
    - `no-store` on every non-cached response;
    - no SQL built from user input, and every query scoped by owner;
    - premium media and chunks decrypted only after server-side access checks.
  - **Checks:** see the PR #266 comment.
  - **Release outcome: merged, NOT deployed.**
    - #266 merged as `bca97ed5` (CI + Auto Merge run 39711535604). Then the merge job's **post-merge health check failed**. Its log section can't be read from the sandbox: the blob host returns 403, and the MCP log API returns only the last 5,000 of 29,361 lines.
    - The auto-rollback pushed `automation/rollback-39711535604-1` (its suite passed) but could not open the PR: `GitHub Actions is not permitted to create or approve pull requests. (HTTP 403)`.
    - Staging and production were skipped. **Production is still `4d2c680`.**
    - The same tree passed CI `verify`, CI "Reverify against current main" and two full local `npm test` runs (the second on `bca97ed` exactly, exit 0, 1,324 ok). The same partial failure happened on #255 (run 39556653569), which the next merge carried and deployed.
    - Publishing `bca97ed` through Deploy Staging (which promotes to production) was **refused by this session's permission classifier** ("Production Deploy"). The run did not work around it.
  - **Reliability defects to fix (new):**
    - (a) The post-merge health check fails intermittently while the same tree passes elsewhere. Root cause unknown until someone reads the step log in the GitHub UI (run 39711535604, job 119605240080, around log line 8699).
    - (b) The auto-rollback can never complete: the repo setting "Allow GitHub Actions to create and approve pull requests" is off, which is owner-only. The `automation/rollback-*` branches accumulate (7 so far).
  - **Next action:**
    - Publish `bca97ed` (or let the next merge carry it). Then confirm that the push-triggered Production Smoke Monitor passes with the new 3D-world checks.
    - Once the post-merge Production Smoke Monitor run on the merged SHA passes, move the #224 Hospital and #251 Feria entries in PUBLISHED.md from "Pending verification" to Published, citing that run. The next run should do this if this one could not.
    - Board decision needed: whether to schedule the UID → account-id re-keying (above) as a migration item.
    - Friday 3D slot: as planned below («Gustar» A1 PRO grammar, or the Feria G5(b) check).
- **2026-10-21 (Wednesday 3D routine): LES-001 Feria A2 built, gated and sent to release in PR #251** (branch `claude/escucha-3d-feria-a2-20261021`). Subscription usage: **UNKNOWN**.
  - **The board was convened as agents.** Martin authored the content, Sofia did the render check, build fixes and wiring, Alejandro did the G4 review, and a fresh agent did QA. The facilitator did integration, commits and records. Every message went between the facilitator and one executive, and the executives did not message each other. All messages are archived verbatim in [transcripts/2026-10-21-wednesday-3d-feria.md](transcripts/2026-10-21-wednesday-3d-feria.md).
  - **Found at start:**
    - Monday 2026-10-19 left no board PR or record.
    - The 2026-10-17 Feria build sat unmerged and was never opened as a PR:
      - `claude/feria-a2-20261017` and `claude/escucha-3d-feria-20261017`, the shell plus 8 listening mp3s;
      - `claude/les-001-feria-content-20261017`, the G4 round-1 edits.
    - STATUS did not mention them. This run carried them onto main `28d852a`.
  - **Done:**
    - Ported the G4 round-1 edits.
    - Martin authored circles 1, 6 and 7, plus 7 Busca sets (6 find, 1 unseen transfer).
    - Alejandro's G4 review: R1–R7 required, all closed. **G4 VERDICT: APPROVE** ([review](../audits/la-feria-de-villaluz-g4-review-20261021.md)), plus the [N1 LQG file](../audits/la-feria-de-villaluz-pedagogy-20261021.md).
    - Sofia's SwiftShader render of the Look contract at DPR 1.25 and ~8–9 m (**not** the real-device G5(b) check) found about half the attributes illegible. The D6 contract update means only legible values may distinguish candidates ([evidence](evidence/feria-look-contract.md) §5–§7), and Martin reworked 5 sets to match.
    - Busca framing fixed: the camera, host and pole occlusions, and phone-portrait framing.
    - Low-mode draw calls went from a median of 288 (max 618) to a maximum of 98 under the T5 ≤120 budget.
    - Catalog row 241 is in the Conversación route and the 3D `/resources` map, with `featured:false` until G5(b).
    - Added the cover and a 241 hover clip.
    - All 15 TTS clips were regenerated by the Escucha 3D audio workflow (runs 39531439467, 39532680534, 39533778785, 39542467174), and their hashes were verified current.
  - **Checks at `d7299793`:**
    - `npm test`: exit 0 (1,228 pass).
    - lint: 0 errors.
    - `validate:artifact`: OK.
    - `git diff --check`: clean.
    - `tsc`: only the 3 errors already on main.
    - Browser smoke (`scripts/qa-feria-browser.mjs`): 76/76.
    - check-feria: 763/763.
    - **QA: RELEASE-READY at d7299793**: no blockers, 4 notes.
  - **Not verified:**
    - the G5(b) real-device check;
    - fps on a real Android;
    - nobody has listened to the TTS clips;
    - the AC12 pilot (post-launch).
  - **Release:**
    - PR #251 merged as `6383b3b6de1d09398523619bedca77602da7fd06`.
    - Runs: CI + Auto Merge 39547852346, staging 39549313371 and production 39549567404, all successful.
    - The production workflow's own smoke passed (`"passed": true`, origin https://spanishcue.com) and the rollback was skipped.
    - Before marking ready, the run waited for #252 (another agent's security PR) to finish deploying (production run 39547506213), then merged main `06753def` and re-ran the full checks (`npm test` exit 0, 1,236 pass).
    - **Changed-URL smoke not yet run:** this sandbox, WebFetch and the staging host are all blocked by the egress proxy. So LES-001 stays under "Pending verification" in PUBLISHED.md.
  - **QA notes left for a follow-up:**
    - dispose textures in World3D cleanup;
    - wire the level radios when a second level ships;
    - re-render the cover;
    - G4 non-blocking recommendations R2-a and R2-b, and round-1 items 10–12.
  - **Next action:**
    - **Thursday:** run the still-owed #224 content smoke (below) plus the Feria smoke:
      - `/la-feria-de-villaluz` anonymous → 302 `/acceso`;
      - `/resources/spanish-conversation-activity-a2-la-feria-de-villaluz` → 200 with the 3D title;
      - `/audio/escucha-3d/feria-a2-baile.mp3` → 403.
      - Then move the PUBLISHED.md entries to Published.
    - **Friday 3D slot:** BOARD-DECISION-002 rank 2, the «Gustar y verbos como gustar» A1 PRO grammar class (Martin authors). Or, if the owner's QA device becomes available, the Feria G5(b) check.
- **2026-10-20 (Tuesday SEO routine).** The board was **not convened** as three named agents. The facilitator session did the integration work, and one fresh agent acting as Martin (QA) did the independent re-review. No inter-agent dialogue happened beyond that one review request and report, so nothing new is archived in `transcripts/`. Subscription usage: **UNKNOWN**.
  - Search Console: **BLOCKED** (R0 above). No rankings or traffic are reported for this run.
  - Since the last STATUS: Codex merged #227 (Noche Abierta teacher tools), #228 (the two `/lp/` purchase landings made indexable) and #229 (commercial-intent landing copy, competitor wording in `docs/seo-strategy.md`). Production deploy 39249910157 for `9030409` succeeded, and the scheduled smoke monitor stayed green on 2026-10-19.
  - PR #224 (technical SEO fix 1): merged `origin/main` (`9030409`, clean) and the stale board docs branch of draft #223 (BOARD-DECISION-002 + the ROUTINES save rule), so the decision record and this STATUS reach main in one PR with one writer. #223 is carried by #224. BOARD-DECISION-002 §1.4 "no deploys" was scoped to the 2026-10-17 session only; the 2026-10-16 routine authorization applies here.
  - Open, not touched: #209 (Codex, Google Ads label, `merge` job red since 2026-10-16; not a board PR), #226 (draft, SC monogram), #225 (draft, COMP-001 evidence pass 1).
  - **Result:** #224 was marked ready after QA RELEASE-READY at `990d1366` and full local checks (`npm test` exit 0, lint 0 errors, validate:artifact OK, diff-check clean, tsc showing only the 3 errors already on main). It merged as `c06c01c` (CI 39358483836); staging 39359479235 and production 39359743902 both succeeded, and the workflow's production smoke passed. **Not done:** the changed-URL content smoke, because this sandbox cannot reach spanishcue.com (proxy `connect_rejected`). **Thursday's run must do it first:** `curl -s https://spanishcue.com/resources/spanish-conversation-activity-a0-c2-hospital-san-casi-vivo` → `<title>` starts "3D Spanish Conversation Activity A0–C2", `"educationalLevel":["A0",…]`, BreadcrumbList and "Inside the 3D world" present; `/hospital-san-casi-vivo` anonymous → 302 `/acceso`. Then move the PUBLISHED.md entry to Published.
  - Lesson learned: the English-copy guard needs full git history (BASE_SHA 43e4b3e). On the shallow cloud clone, run `git fetch --unshallow origin` before `npm test`, or `test:language` fails with "not a tree object".
  - **Next action (next Tuesday, or earlier capacity):** once R0 is fixed, pull 28-day page/query data and compare `/resources/*` 3D pages against the 2026-10-17 baseline (0 impressions on 125 `/resources/*` pages). Then COMP-001 pass 2 on PR #225, reconciling it with Codex's 2026-10-19 competitor wording in `docs/seo-strategy.md` (Lesson Here, ELETUTOR, Linguas). The 3D stream (LES-001 Feria) is unchanged: Monday/Wednesday slots.
- **2026-10-17 (Alejandro):** BOARD-DECISION-002 locked (this PR). Next: Martin authors the LES-001 Feria content; Sofia starts the Feria engine and the Look-attribute contract; Alejandro runs the technical SEO audit and fix on a separate `claude/*` branch. All PRs stay draft this session.
- SEO-001: done and verified in production (see PUBLISHED.md).
- Board records PR #218 merged as `afe203f` (its deploy was in progress when the session closed; the next run should verify it with `gh run list`).
- **PERF-001: DONE** (2026-10-17). PR #221 merged as `e3c42f1`. Staging 38938666820 and production 38938998017 both succeeded, and smoke plus timing passed (see PUBLISHED.md). Remaining blind spot: authorized paid-chunk delivery could not be smoked without a paid session. Any paid-user report of a lesson failing to load triggers a revert of #221. PERF-001 phase 2 (`app-worker.js` 13.8 MB, `ssr/` 23 MB) is optional headroom work, not urgent.
- GROW-001 content PR #220 is live (merged as `30bf6f2`).
- **Next action: GROW-001 build** (Sofia), following the handoff below. Alejandro does the SEO review. Then LES-001. COMP-001 runs in the Tuesday SEO slot.
- _History:_ PERF-001 was IN PROGRESS when the interactive session closed (2026-10-16). Sofia was told to checkpoint to the draft PR on `claude/perf-001-ttfb-20261016`, with notes in `docs/board/perf-001-notes.md`. If it exists, the next run (any slot: Thursday's reliability review is the natural owner) finishes it. Required before marking ready: Alejandro or a fresh agent reviews it, the full checks pass, and the post-deploy smoke covers /, /robots.txt, /sitemap.xml, /spanish-grammar-lessons, /argento, /acceso, a /resources/ page, an anonymous PRO 3D route (must redirect to /acceso) and unauthenticated /api/progress (must refuse). If the branch does not exist, restart PERF-001 from the spec.
- _Original next action (done):_ PERF-001, then GROW-001. Run COMP-001 (ProfeDeELE.com benchmark) in the next Tuesday SEO slot.
- Board records: this PR (`claude/board-records-20261016`).
- **GROW-001 content: APPROVED** by Alejandro (G4, ~1 h) in PR #220, docs only. Content: `docs/board/content/grow-001-circle.md`, data `grow-001-circle.data.mjs`, LQG review `grow-001-lqg-review.md`. Level A2, objective `a2.fun.favores`, scene «El ascensor no funciona»: 3 linguistic contrasts, 1 conversation stimulus, 5 real-life questions, its own 119-word listening (ES/CO/MX voices), a 30-min route and 10 role cards. **Next: Sofia builds it after PERF-001**, following the handoff in `grow-001-circle.md` §6. That means: move the data under `app/`; add it to the FREE ledger with tests; generate the listening via the pipeline, with a narrow 1-item exemption; build the page poster-first, with SEO wiring per Alejandro (breadcrumb under the A2 hub, a hub link, a canonical on the clean path); and write the build PR's `docs/audits/grow-001-pedagogy-YYYYMMDD.md` with G3/G5 and the G4 conditions (a) only this circle's listening is free, with the PRO sentence verified against `app/access-policy.ts`; (b) option labels are never voiced; (c) the exemption names its exact path. Martin does G5 legibility.

## Recovery
- Read this file first, then CONSTITUTION.md, ROUTINES.md and the latest decision.
- Verbatim message history is in `transcripts/`. If a run was interrupted, check `gh pr list --state open` for `claude/*` board branches and continue from their last pushed commit.

## COMP-001 plan (Alejandro, 2026-10-16; not started)
1. **Their offer.** Catalogue, levels, free vs. paid split, prices: quoted from their own pages with dates, each marked VERIFIED (with URL) or UNKNOWN. Formats (PDF, interactive, video, lesson plans) and audience. Their homepage returned a 307 on an earlier fetch, so follow the redirect.
2. **Searches they win.** For our tracked queries and their category terms ("actividades ELE", "fichas español", "preguntas de conversación", "recursos para profesores de español"): who ranks in the top 10, from live results, our Search Console and their sitemap structure. No invented traffic.
3. **Where SpanishCue can be clearly better.** Compare the same teaching task on both sites against the Indexable Teacher Page standard. Interactive, screen-shareable 3D with conversation and listening in one world is a HYPOTHESIS until checked. Output a gap table and score it into the backlog as a new board decision.
- Lead: Alejandro. Pedagogical comparison: Martin. UX and performance comparison: Sofia.
