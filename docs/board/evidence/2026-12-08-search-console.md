# Search Console pull, Tuesday SEO routine 2026-12-08

- Source: Windsor.ai connector `searchconsole`, account `sc-domain:spanishcue.com`, pulled 2026-12-08 about 02:10–02:25Z by the facilitator. Latest day with data: **2026-12-05** (12-06 and 12-07 not yet available).
- Every figure below was read from the connector in this run (VERIFIED) unless it is labelled otherwise. Weighted positions are impression-weighted means of the per-row positions, computed by the facilitator.
- Same method as 2026-11-17, 11-24 and 12-01 (28 days ending on the latest day with data). Page-level rows omit anonymized queries.
- Indexed count: UNKNOWN (R1; the connector exposes only search analytics and sitemaps).
- **ISO W49 (11-30..12-06) is not complete in the data:** 12-06 is missing. The W50 plan asked for W49 as a full week; this pull has 6 of its 7 days, plus the rolling 7 days 11-29..12-05.

## 1. Site totals (date dimension)
| Window | Clicks | Impressions | Weighted position |
|---|---|---|---|
| 28 days, 11-08..12-05 | **484** | **39,784** | **18.14** |
| Rolling 7 days, 11-29..12-05 | **202** | **27,500** | 19.27 |
| Previous 7 days, 11-22..11-28 | 156 | 10,277 | 16.12 |
| ISO W49 so far, 11-30..12-05 (6 days) | 181 | 23,942 | 19.22 |

- Cross-check: 11-23..11-28 reads **141 / 10,055 / 16.25**, identical to the 12-01 pull.
- Previous 28-day pulls: 12-01 (11-01..11-28) 300 / 12,558 / 15.56; W49 assessment (11-04..12-01) 390 / 25,130 / 16.62.
- Daily clicks 11-29..12-05: 21, 31, 40, 34, 33, 24, 19. Daily impressions peak on 12-01 (4,634) and fall to 3,038 on 12-05; daily position drifts from 15.7 (11-30) to 24.8 (12-05).

## 2. `/conjugacion/` pages (non-board), rolling 7 days 11-29..12-05
Filter `page contains /conjugacion/`, summed over page × date rows (5,045 rows).

| Day | Clicks | Impressions | Share of site impressions |
|---|---|---|---|
| 11-29 | 0 | 2,956 | 83% |
| 11-30 | 1 | 3,574 | 81% |
| 12-01 | 2 | 3,629 | 78% |
| 12-02 | 1 | 3,192 | 76% |
| 12-03 | 1 | 3,015 | 75% |
| 12-04 | 3 | 2,764 | 76% |
| 12-05 | 3 | 2,325 | 77% |
| **7 days** | **11** | **21,455** | **78%** |

- The verb pages bring 78% of impressions and **5% of clicks** (11 of 202). Without them, the site had about 191 clicks on about 6,045 impressions in the 7 days (subtraction of page-level from property-level sums; HYPOTHESIS-grade, because the two aggregations are not strictly additive).
- Daily verb-page impressions are falling since 12-01 (3,629 → 2,325). The rising daily site position (worse) is driven by the verb pages' rows (HYPOTHESIS, consistent with §1 and the 12-01 finding).
- **Indexable Teacher Page question for the non-board stream (recorded, not acted on):** 1,258 near-template verb pages at 5% of clicks. Whether they meet BOARD-DECISION-007's hub standard (H2 substance, H3 unique metadata) or §3.2 was not checked by the board. Not a board edit (AGENTS.md rule 3).

## 3. Generated /material-ele topic-level pages (BOARD-DECISION-007 §2 table, same method)
Pattern: `/material-ele/{gramatica|vocabulario|funciones|cultura|formatos}/<topic>/<level>`. Rows transcribed from the 300-row `/material-ele/` page pull and summed by script.

| Measure (28 days, 11-08..12-05) | Value | 12-01 pull (11-01..11-28) |
|---|---|---|
| Level pages with ≥1 impression | **60** | 58 |
| Clicks | **135** | 99 |
| Impressions | **1,262** | 953 |
| Weighted position | **9.29** | 8.87 |
| Share of site clicks | 135 / 484 = **28%** | 33% |
| Level pages with impressions but 0 clicks | 24 of 60 | 27 of 58 |

Top level pages (clicks / impressions / position): `formatos/comprension-auditiva/a1` 21 / 179 / 10.7; `comprension-auditiva/b1` 14 / 118 / 10.2; `comprension-auditiva/a2` 13 / 192 / 8.7; `juegos-de-conversacion/c1` 13 / 76 / 8.2; `comprension-auditiva/c1` 10 / 80 / 8.6; `juegos-de-conversacion/a2` 7 / 22 / 5.5; `cultura/fiestas-y-tradiciones/b2` 6 / 51 / 5.3; `vocabulario/emociones-y-sentimientos/b2` 6 / 46 / 6.4.

- The click share fell from 33% to 28% because site clicks grew faster (300 → 484), not because the cluster shrank (its clicks rose 99 → 135).
- Vocabulary level pages with impressions (relevant to the N4/N5 decision): `emociones-y-sentimientos/b2` 6 / 46, `/c1` 1 / 9, `/a1` 0 / 4; `sociedad-y-politica/a1` 1 / 10, `/c1` 1 / 6; `numeros-horas-y-fechas/b2` 0 / 3. **Six vocabulary level pages, 9 clicks, 78 impressions in 28 days.**
- Whole `/material-ele/` prefix: 300 pages with ≥1 impression. Top non-level pages: `/material-ele/futuro` 22 / 311 / 7.6; `guia/actividades-de-conversacion-en-espanol-para-adultos` 18 / 169 / 10.3; `/material-ele/comprension-auditiva` 12 / 185 / 9.4.

## 4. Queries (query × page, ≥40 impressions, 28 days, `/conjugacion/` excluded)
Only five pairs reach 40 impressions:

| Query | Page | Clicks | Impr | Pos |
|---|---|---|---|---|
| spanish tutor cost | /guides/online-spanish-tutor-rates | 0 | **288** | 8.8 |
| spanish tutor pricing | /guides/online-spanish-tutor-rates | 0 | 78 | 8.7 |
| spanish grammar | /spanish-grammar-lessons | 0 | 64 | 8.2 |
| espero que subjuntivo | /indicativo-o-subjuntivo/espero-que | 0 | 62 | 8.7 |
| es importante que subjuntivo o indicativo | /indicativo-o-subjuntivo/es-importante-que | 0 | 45 | 3.9 |

- **`online-spanish-tutor-rates` snippet note (for the non-board /guides stream; not acted on):** 366 impressions on the two price queries at position 8.7–8.8 and **0 clicks** (12-01 pull: 140 + 18, 0 clicks). Demand is growing and the page ranks on page 1, yet nobody clicks. HYPOTHESIS: the title/description do not state a price range, so the snippet does not answer the question. Suggested check for that stream: does the title or meta description show a concrete hourly range?
- `es importante que subjuntivo o indicativo` at position 3.9 with 0 clicks on 45 impressions is unusual (HYPOTHESIS: a featured answer above it satisfies the query). Non-board page; noted only.

## 5. Owed production smokes
`curl https://spanishcue.com/` → `CONNECT tunnel failed, response 403`; WebFetch → `ENOTFOUND` (host outside the session's allowed network). The owed smokes (11-17, 11-24, 12-01 releases) stay **pending**.
