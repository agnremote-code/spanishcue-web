# Search Console pull, Friday assessment routine 2026-12-11

- Source: Windsor.ai connector `searchconsole`, account `sc-domain:spanishcue.com`, pulled 2026-12-11 about 02:15–02:30Z by the facilitator. Latest day with data: **2026-12-08** (12-09 and 12-10 not yet available). `cache_age` was empty on every pull.
- Every figure below was read from the connector in this run (VERIFIED) unless labelled otherwise. Weighted positions are impression-weighted means of per-row positions, computed by script by the facilitator. Page-level rows omit anonymized queries.
- Same method as 12-01 and 12-08 (28 days ending on the latest day with data). ISO W50 (12-07..12-13) has only 2 days of data, so the week reported is the latest complete ISO week, **W49 (11-30..12-06)**, plus the latest rolling 7 days.
- Indexed count: **UNKNOWN** (R1; the connector exposes only search analytics and sitemaps).

## 1. Site totals (date dimension)
| Window | Clicks | Impressions | Weighted position |
|---|---|---|---|
| 28 days, 11-11..12-08 | **757** | **54,859** | **18.20** |
| ISO W49, 11-30..12-06 (complete) | **245** | **28,170** | 19.92 |
| Rolling 7 days, 12-02..12-08 | **409** | **30,184** | 19.44 |
| Previous 7 days, 11-25..12-01 | 185 | 22,036 | 17.24 |
| W50 so far, 12-07..12-08 (2 days) | 235 | 11,081 | 16.13 |

- Cross-check with the 12-08 pull: 11-29..12-05 daily rows read identical here (21, 31, 40, 34, 33, 24, 19 clicks).
- Previous 28-day pulls: 12-08 (11-08..12-05) 484 / 39,784 / 18.14; 12-01 (11-01..11-28) 300 / 12,558 / 15.56.
- **Daily clicks jumped from 12-06:** 64, 119, 116 (12-06..12-08), against 19–40 a day in the previous week. Section 4 shows where they landed.

## 2. `/conjugacion/` pages (non-board), daily
Filter `page contains /conjugacion/`.

| Day | Clicks | Impressions | Share of site impressions |
|---|---|---|---|
| 12-02 | 1 | 3,192 | 76% |
| 12-03 | 1 | 3,015 | 75% |
| 12-04 | 3 | 2,764 | 76% |
| 12-05 | 3 | 2,325 | 77% |
| 12-06 | 6 | 2,639 | 62% |
| 12-07 | 4 | 2,883 | 56% |
| 12-08 | 1 | 3,359 | 57% |
| **12-02..12-08** | **19** | **20,177** | **67%** |

- The verb pages still bring two thirds of impressions and **5% of clicks** (19 of 409). Their share of impressions fell from about 77% to about 57% from 12-06 because the rest of the site's impressions rose, not because the verb pages fell.

## 3. Generated /material-ele topic-level pages (BOARD-DECISION-007 §2 table, same method)
Pattern `/material-ele/{gramatica|vocabulario|funciones|cultura|formatos}/<topic>/<level>`. Rows transcribed from the `/material-ele/` page pull for 11-12..12-09 (the connector returned data through 12-08) and summed by script.

| Measure (28 days ending 12-08) | Value | 12-08 pull (11-08..12-05) |
|---|---|---|
| Level pages with ≥1 impression | **63** | 60 |
| Clicks | **155** | 135 |
| Impressions | **1,455** | 1,262 |
| Weighted position | **8.77** | 9.29 |
| Share of site clicks | 155 / 757 = **20%** | 28% |
| Level pages with impressions but 0 clicks | 32 of 63 | 24 of 60 |

Top level pages (clicks / impressions / position): `formatos/comprension-auditiva/a1` 26 / 237 / 10.1; `comprension-auditiva/a2` 20 / 230 / 8.5; `comprension-auditiva/b1` 19 / 147 / 9.1; `juegos-de-conversacion/c1` 15 / 92 / 7.9; `comprension-auditiva/c1` 10 / 90 / 9.0.

- The click share fell (28% → 20%) because site clicks grew faster (484 → 757); the cluster's own clicks rose (135 → 155) and its position improved (9.29 → 8.77).
- The retired `/material-ele/vocabulario/numeros-horas-y-fechas/b2` (308 since 12-08) still shows 0 / 3 / 8 in this window, as expected for a 28-day window that ends on its retirement day.
- 3D world pages (`/escucha-3d…`): **no rows** with impressions in the window (crawlers are redirected to `/acceso`, critical fact in STATUS).

## 4. Guides
- `/guides/online-spanish-tutor-rates`: **654 impressions, 0 clicks, position 9.98** (12-08 pull: 366 impressions, 0 clicks). Its query-first title (non-board #727) went to production on 12-08, the last day in the data, so its effect cannot be read yet.
- `/material-ele/guia/actividades-de-reyes-magos-en-clase-de-espanol`: 22 / 89 / 4.2. `/material-ele/guia/actividades-de-conversacion-en-espanol-para-adultos`: 20 / 189 / 10.7.

## 5. Where the 12-06..12-08 click rise landed
Page pull for 12-06..12-08 with filter `clicks > 1`: **71 pages, 230 clicks** (of 299 site clicks in those 3 days).
- 60 of the 71 pages are under `/material-ele/`, with **196 of the 230 clicks**. No single page dominates: the largest is the Reyes Magos guide (22 clicks), then six pages with 6–7 clicks each (`ejercicio/preposiciones-de-lugar`, `comprension-auditiva/a2`, `/b1`, `/a1`, `/b2`, `ejercicio/verbos-reflexivos`) and `/spanish-conversation-questions` (7 / 188).
- The other 11 pages (34 clicks) include `/conjugacion/irregulares/indefinido` (5) and `/dudas-del-espanol/aun-o-aun` (4).
- Interpretation (HYPOTHESIS): a broad rise across many existing `/material-ele/` exercise and topic pages, consistent with a seasonal or ranking-wide change rather than one new page. Three days are too few to attribute it to any release; most of the week's non-board SEO releases (#740–#755, 12-08) reached production on the last day in the data.
