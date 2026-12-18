# Search Console pull, Friday W51 assessment routine 2026-12-18

- Source: Windsor.ai connector `searchconsole`, account `sc-domain:spanishcue.com`, pulled 2026-12-18 about 02:15–02:25Z by the facilitator. **Latest day with data: 2026-12-16** (12-17 not yet available). `cache_age` was empty on both pulls.
- Two pulls: (1) `date, clicks, impressions, position` for 11-15..12-17 (32 daily rows, 11-15..12-16); (2) `page, clicks, impressions, position` for 11-19..12-16 (2,392 rows).
- Every figure below was read from the connector in this run (VERIFIED) unless labelled otherwise. Weighted positions are impression-weighted means of per-row positions, computed by script. Page-level rows omit anonymized queries, so page sums (1,889 clicks / 105,198 impressions) differ slightly from the date totals.
- Same method as 12-08, 12-11 and 12-15 (28 days ending on the latest day with data).
- Indexed count: **UNKNOWN** (R1; the connector exposes only search analytics and sitemaps).
- No targets are set here, and clicks are reported as they are.

## 1. Site totals (date dimension)
| Window | Clicks | Impressions | Weighted position |
|---|---|---|---|
| 28 days, 11-19..12-16 | **1,864** | **104,561** | **16.23** |
| Rolling 7 days, 12-10..12-16 | **1,018** | **43,514** | 13.86 |
| ISO W50, 12-07..12-13 (complete) | 820 | 40,164 | 15.79 |
| ISO W51 so far, 12-14..12-16 (3 days) | 589 | 21,741 | 11.87 |

- Previous 28-day pulls (overlapping windows, not a series): 12-15 (11-15..12-12) 1,180 / 78,711 / 17.44; 12-11 757 / 54,859 / 18.20; 12-08 484 / 39,784 / 18.14.
- Cross-check: the 12-06..12-12 daily clicks read identical to the 12-15 pull (64, 119, 116, 156, 140, 92, 61).
- Daily clicks 12-13..12-16: 136, **261**, 171, 157. Daily weighted position 12-13..12-16: 15.62, 14.23, 11.64, 9.24.

## 2. `/conjugacion/` pages (non-board), 28 days
- 1,076 URLs, **60 clicks / 69,798 impressions**: 66% of page-level impressions, 3.2% of clicks.

## 3. Generated /material-ele topic-level pages (BOARD-DECISION-007 §2 table, same method)
Pattern `/material-ele/{gramatica|vocabulario|funciones|cultura|formatos}/<topic>/<level>`.

| Measure (28 days ending 12-16) | Value | 12-15 pull (ending 12-12) |
|---|---|---|
| Level pages with ≥1 impression | **68** | 66 |
| Clicks | **224** | 196 |
| Impressions | **2,002** | 1,842 |
| Weighted position | **8.64** | 8.59 |
| Share of site clicks | 224 / 1,864 = **12%** | 17% |
| Level pages with impressions but 0 clicks | 33 of 68 | 32 of 66 |

- Top level pages: `formatos/comprension-auditiva/a1` 39 / 377 / 9.5; `/a2` 28 / 282 / 8.7; `/b1` 25 / 222 / 9.4; `juegos-de-conversacion/c1` 18 / 126 / 7.9; `comprension-auditiva/b2` 15 / 83 / 8.2.
- All `/material-ele/vocabulario/` URLs (#717 area): 23 URLs, 36 clicks / 529 impressions. Not split by date, so no #717 effect is readable (HYPOTHESIS, as on 12-15).
- 3D world pages (`/escucha-3d…` and the world routes): **no rows** with impressions. (The rows that contain "la-casa" are vocabulary/activity pages, not the 3D world.)

## 4. Pages with the most clicks (28 days)
`/descargas/material-ele-de-navidad` 357 / 1,482 / 5.8 (seasonal, non-board); `/material-ele/guia/actividades-de-reyes-magos-en-clase-de-espanol` 67 / 431 / 5.1; `/material-ele/guia/propositos-de-ano-nuevo-actividades-ele` 42 / 317 / 5.6; `formatos/comprension-auditiva/a1` 39 / 377 / 9.5; `/material-ele/futuro` 38 / 666 / 8.3.

## 5. Notes for non-board streams (rule 3; recorded, not acted on)
- `/guides/online-spanish-tutor-rates`: 0 clicks / 937 impressions / 9.8 (12-15 pull: 895 / 0).
- `/spanish-grammar-lessons`: 0 / 1,689 / 15.0 (its retitle #818 merged 12-14; only 3 post-merge days are in the window).

## 6. Owed production smokes
Not retried this run beyond the release smoke; previous runs found the sandbox proxy refuses spanishcue.com (HTTP 403).
