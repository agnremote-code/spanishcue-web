# Growth revenue / GEO — 2026-12-08

## Evidence and access
Owner reports one mobile guest monthly subscription, Barcelona, utm_source=chatgpt.com; reported ~7/10 mentions is anecdotal, not an independent baseline. GitHub read/write/admin verified. Windsor Search Console domain property active and returned 1,856 page rows for 2026-11-08–2026-12-05. GSC Wizard returned payment_required; Windsor had no GA4, Paddle or other analytics connection. No interactive browser, checkout reproduction, independent ChatGPT/Perplexity/AI Overviews runs, live performance tests or production verification available in this session. Do not infer actual landing, timeline, query, buyer intent or revenue from UTM alone.

Source facts on main base e05c5f6ab65dfdb59fbdba9035c502a67ec5036e: app/site-facts.ts monthly US$19.90, annual US$89 until Dec 15 then US$99, quarterly US$39.90, day pass US$1/24h without renewal, 373 classes as coded. Public search snapshots may be stale. Existing Organization/EducationalOrganization, WebSite, guide Article/BreadcrumbList, robots and AI crawler policy already exist. Marketing attribution stores first/latest UTMs subject to consent; checkout attribution sends UTMs and GA client ID subject to consent. GA4 browser first purchase and server renewal path exist in source; runtime configuration and coverage not verified. Do not modify billing or auth while overlapping PRs exist.

## GSC findings (28 days, source Windsor Search Console)
| Page | Impressions | Clicks | CTR | Position |
|---|---:|---:|---:|---:|
| /spanish-conversation-questions | 861 | 19 | 2.21% | 10.68 |
| /guides/online-spanish-tutor-rates | 426 | 0 | 0% | 10.91 |
| /conjugacion/irregulares/imperfecto | 420 | 1 | 0.24% | 11.39 |
| /material-ele/futuro | 311 | 22 | 7.07% | 7.64 |
| /material-ele/formatos/comprension-auditiva/a2 | 192 | 13 | 6.77% | 8.66 |
| /spanish-teacher-resources | 186 | 3 | 1.61% | 26.61 |
| /aprender-espanol | 66 | 3 | 4.55% | 49.48 |
| /pricing | 12 | 0 | 0% | 3.75 |

Tutor rates: spanish tutor cost 288 impressions, 0 clicks, 8.83; spanish tutor pricing 78 impressions, 0 clicks, 8.68. Existing title rewrite Dec 7 already targets these; retain it and measure post-indexing rather than overwrite. Teaching queries have fragmented URLs (resources, spanish-teacher-resources, online-spanish-teaching-resources); no redirect or consolidation without full query-level evidence and owner consultation if removing content.

## Change log and rollback
- geo-tracking/revenue-panel-20.csv: new fixed 20 prompts, 60 engine rows, all marked not_run. Commit bbd8430dd7531bdf431b534d5db0d10d72b9db15.
- app/guides/data/pricing-business.ts: only the online-spanish-tutor-rates guide related CTA changes from /resources to /free-spanish-lesson, label explicitly qualifies teachers. Commit cd37b6de7d771006f842d017f431719de53f7774. No price, billing, layout, schema or lesson content change. Hypothesis: fewer irrelevant learner clicks, more qualified demo visits and paid subscriptions. Revert this commit through a normal tested PR, or restore exactly relatedHref: "/resources" and relatedLabel: "Reduce prep time with ready-to-teach resources". No direct production writes.
- This document: new, revert through normal PR. CI and production smoke not run in this session; branch is not production. Follow AGENTS.md and canonical release process.

## Measurement protocol
Freeze IDs and query wording in revenue-panel-20.csv; append observations instead of replacing baseline. Run each in a fresh nonpersonalized session, logged-out/temporary where available, same region and language; record date, engine, exact model/search mode, whether AI response exists, mention, rank only if ordered, linked URL, competitors and citations. Repeat 3 independent sessions per query for volatility; report teacher and learner separately. No AI answer = no_ai_answer, access problem = blocked, not an absence. Web search results are discovery evidence only, not LLM citations. Keep existing geo-tracking/prompts.md and prior panel unchanged.
Weekly: share of eligible answers mentioning/linking SpanishCue, rank among ordered responses, qualified referrals, demo-to-checkout and purchase conversion, first paid subscriptions and net revenue by normalized channel. For Google AI Overviews, google/organic is not proof of AI origin; use separate observed answer panel. Avoid conclusions from a single purchase.
Attribution: verify first and latest touch, UTM source/medium/campaign, referring hostname, landing path, consent state, timestamp, anonymous session ID (where permitted), transaction ID, plan, currency and confirmed net amount; join verified server payment to consented acquisition, deduplicate by transaction ID, handle renewals/refunds separately. No fingerprinting or bypassing consent. Capture purchase even when guest, but report unattributable orders as unknown. Normalize chatgpt.com and chat.openai.com to ChatGPT, perplexity.ai to Perplexity; never add artificial source tags to organic results. Measure funnel events already in source after runtime checks, not assume they are live. 
Evaluate CTA for 28 days after verified release, compare eligible guide views -> sample visits -> checkout -> verified new orders; record denominator and avoid claiming lift with sparse data. SEO title test: 28 days after recrawl vs matched previous 28 days, query-specific CTR and position; SEO rankings 6–8 weeks. GEO: weekly, four-week rolling average; outreach: 30–90 days. Monitor refund rate, mobile errors and net revenue.

## External source prospecting (web results, not verified LLM citations)
- TodoELE https://todoele.net/ and Instituto Cervantes teacher resources https://nyork.cervantes.es/es/clases_de_espanol/profesores_espanol/recursos_profesores.htm ; ministry list https://www.educacionfpydeportes.gob.es/alemania/publicaciones-recursos/recursos-ele.html ; relevant editorial prospects, pitch a free usable lesson with evidence, no claim of endorsement.
- INESEM https://www.inesem.es/revistadigital/idiomas/material-para-ensenar-espanol-a-extranjeros-adultos ; request editorial consideration for a relevant update, not purchased link.
- Mezzoguild https://www.mezzoguild.com/learn/spanish/resources/best-sites-to-find-spanish-tutors/ ; tutor marketplace comparison, not a direct fit unless a real tutoring offering exists.
- Reddit r/SpanishTeachers, r/Spanish, r/languagelearning: read rules, respond helpfully and disclose founder affiliation whenever recommending own product. No astroturfing, fake testimonials, duplicate posts, automated posting or submissions without checking eligibility. No outreach or submissions performed.
- ProfeDeELE and TodoELE recurring in institutional resource lists; competitor backlink signals are hypotheses, not verified LLM citation dominance.

## Copy for existing teacher-facing commercial page (proposal; verify live price from site-facts)
ES: ¿Qué es SpanishCue? Una biblioteca digital de clases interactivas de español para profesores de ELE, de A1 a C2. Abre una clase en el navegador y compártela en pantalla con tu alumno. El plan PRO da acceso a la biblioteca; no incluye horas de tutoría con un profesor. Consulta los planes vigentes o prueba una clase gratuita.
EN: What is SpanishCue? A digital library of ready-to-teach interactive Spanish lessons for teachers and tutors, from A1 to C2. Open a lesson in your browser and share your screen with a student. PRO gives you access to the library; it does not include live tutoring hours. See current plans or try a free lesson.
ES: ¿Necesito instalar algo? Las clases se abren en el navegador. EN: Do I need to install anything? Lessons open in your browser.
Comparison: tutor marketplaces connect learners to tutors; SpanishCue supplies teaching materials to tutors. Do not rank noncomparable services as substitutes or make unsupported price/quality claims.
Schema: keep Organization; add/validate Offer only for actual visible current terms from site-facts; Course only where a genuine course exists; FAQPage only for visible Q&A (no expectation of Google FAQ rich result); no LocalBusiness Barcelona because buyer city is not business location, no AggregateRating from private-tutor reviews. Google guidance https://developers.google.com/search/docs/fundamentals/ai-optimization-guide and https://developers.google.com/search/docs/appearance/structured-data/sd-policies ; OpenAI crawler guidance https://developers.openai.com/api/docs/bots.

## Top 10 next actions (impact / effort)
1. Restore read-only analytics and payment reconciliation; reconstruct purchase path; high/medium.
2. Verify consented guest checkout acquisition plus transaction deduplication; high/medium, sensitive billing/auth coordination.
3. Run mobile smoke to before payment; verify price, taxes/currency, payment badges, refund terms, field count, speed; high/medium.
4. Run 20 prompts across engines (60 tests, ideally 180 independent repeats); high/medium.
5. Monitor Dec 7 tutor-rate title and new qualified sample CTA after release; medium/low.
6. Improve internal links from /spanish-conversation-questions, /material-ele/futuro and listening A2 to relevant samples and pricing; high/low, check ongoing work.
7. Clarify teacher vs learner intent on entry pages, validate schema and current offers; high/medium.
8. Analyze query cannibalization and mobile Core Web Vitals, sitemap, robots and verified OAI-SearchBot access at edge; high/medium.
9. Submit free teaching resource to relevant editorial lists after eligibility checks; medium/medium.
10. Collect verified PRO user reviews with consent; medium/medium. Owner decision needed for any actual tutoring service, local business claim, or changed price/guarantee; no changes proposed to existing prices.
