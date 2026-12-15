# Search Console pull, Tuesday SEO routine 2026-12-15

- Source: Windsor.ai connector `searchconsole`, account `sc-domain:spanishcue.com`, pulled 2026-12-15 about 02:09–02:11Z by the facilitator (corrected 12-15 in the records follow-up: the first version said 02:15–02:25Z, an estimate written before checking the clock). Latest day with data: **2026-12-12** (12-13 and 12-14 not yet available). `cache_age` was empty on every pull.
- Three pulls: (1) `date, clicks, impressions, position` for 11-10..12-14; (2) `page, clicks, impressions, position` for 11-15..12-14 (2,326 rows; data through 12-12); (3) `date, page, …` filtered `page contains /conjugacion/` for 12-01..12-14 (8,277 rows).
- Every figure below was read from the connector in this run (VERIFIED) unless labelled otherwise. Weighted positions are impression-weighted means of per-row positions, computed by script by the facilitator. Page-level rows omit anonymized queries, so page sums (1,191 clicks / 79,219 impressions) differ slightly from the date totals.
- Same method as 12-08 and 12-11 (28 days ending on the latest day with data). ISO W50 (12-07..12-13) has 6 of 7 days.
- Indexed count: **UNKNOWN** (R1; the connector exposes only search analytics and sitemaps).

## 1. Site totals (date dimension)
| Window | Clicks | Impressions | Weighted position |
|---|---|---|---|
| 28 days, 11-15..12-12 | **1,180** | **78,711** | **17.44** |
| Rolling 7 days, 12-06..12-12 | **748** | **39,534** | 16.68 |
| ISO W50 so far, 12-07..12-12 (6 days) | 684 | 35,306 | 15.81 |
| ISO W49, 11-30..12-06 (complete, re-read) | 245 | 28,170 | 19.92 |

- Previous 28-day pulls: 12-11 (11-11..12-08) 757 / 54,859 / 18.20; 12-08 (11-08..12-05) 484 / 39,784 / 18.14.
- Cross-check with the 12-11 pull: the 11-30..12-08 daily rows read identical (31, 40, 34, 33, 24, 19, 64, 119, 116 clicks).
- Daily clicks 12-06..12-12: 64, 119, 116, **156**, 140, 92, 61. The rise peaked on 12-09 and has fallen for three days; 12-12 is a Saturday (weekends were lower in earlier weeks too, e.g. 11-28/29).

## 2. `/conjugacion/` pages (non-board), daily
| Day | Clicks | Impressions | Share of site impressions |
|---|---|---|---|
| 12-06 | 6 | 2,639 | 62% |
| 12-07 | 4 | 2,883 | 56% |
| 12-08 | 1 | 3,359 | 57% |
| 12-09 | 5 | 4,133 | 57% |
| 12-10 | 3 | 4,178 | 60% |
| 12-11 | 4 | 3,461 | 62% |
| 12-12 | 3 | 2,769 | 64% |
| **12-06..12-12** | **26** | **23,422** | **59%** |

- The verb pages still bring well over half the impressions and **3.5% of clicks** (26 of 748). 12-02..12-08 read identical to the 12-11 pull.

## 3. Generated /material-ele topic-level pages (BOARD-DECISION-007 §2 table, same method)
Pattern `/material-ele/{gramatica|vocabulario|funciones|cultura|formatos}/<topic>/<level>`, summed by script from pull (2).

| Measure (28 days ending 12-12) | Value | 12-11 pull (ending 12-08) |
|---|---|---|
| Level pages with ≥1 impression | **66** | 63 |
| Clicks | **196** | 155 |
| Impressions | **1,842** | 1,455 |
| Weighted position | **8.59** | 8.77 |
| Share of site clicks | 196 / 1,180 = **17%** | 20% |
| Level pages with impressions but 0 clicks | 32 of 66 | 32 of 63 |

- Top level pages: `formatos/comprension-auditiva/a1` 35 / 348 / 9.5; `/a2` 27 / 288 / 8.3; `/b1` 21 / 195 / 8.9; `juegos-de-conversacion/c1` 15 / 105 / 7.6.
- **#717 (BOARD-DECISION-009, in production 12-08):** all `/material-ele/vocabulario/` URLs together have 26 clicks / 365 impressions in the window (20 URLs). Only 4 post-release days are in the data and the pull is not split by date, so no effect can be read (HYPOTHESIS: none readable before the 2027-02-16 re-measure). The retired `numeros-horas-y-fechas/b2` shows 0 / 3 / 8, the same as on 12-11 (no new impressions after its 308); its topic page has 1 / 8 / 5.75.
- 3D world pages (`/escucha-3d…`): **no rows** with impressions (crawlers are redirected to `/acceso`).

## 4. Pages with the most clicks (28 days)
`/descargas/material-ele-de-navidad` 96 / 381 / 5.8 (seasonal, non-board); `/material-ele/guia/actividades-de-reyes-magos-en-clase-de-espanol` 37 / 199 / 4.3; `formatos/comprension-auditiva/a1` 35 / 348 / 9.5; `/material-ele/futuro` 31 / 643 / 8.2; `/spanish-conversation-questions` 28 / 1,294 / 11.1.

## 5. High impressions, 0 clicks (excluding `/conjugacion/`), notes for the non-board streams (AGENTS.md rule 3; recorded, not acted on)
| Page | Impressions | Position | Note |
|---|---|---|---|
| `/spanish-grammar-lessons` | 1,116 | 16.8 | Non-board #818 (its title change) merged 12-14, after the last day in the data |
| `/guides/online-spanish-tutor-rates` | 895 | 9.9 | 0 clicks across the whole window, so also 0 in the 4 days after non-board #727's title (12-08). 12-11 pull: 654 impressions |
| `/practicar-conjugacion?v=empezar` | 393 | 56.0 | A parameterized trainer URL reported as its own page. `page.tsx` sets the canonical through `eleMetadata(TRAINER_PATH, …)` and links `?v=<verb>`; HYPOTHESIS: Google picked the parameter URL. Low position, so low value |
| `/spanish-verbs/ser` | 342 | 66.2 | — |
| `/material-ele/ficha/hipotesis-remotas-y-contrafactualidad-retorica` | 188 | 7.6 | Position 7.6 with 0 clicks: a snippet question for its owner |
| `/indicativo-o-subjuntivo/hasta-que`, `/estoy-seguro-de-que`, `/es-verdad-que` | 170, 161, 121 | 7.7, 7.9, 6.5 | Same pattern |

## 6. Owed production smokes
Still not possible: the sandbox proxy refuses spanishcue.com (`connect_rejected, HTTP 403` for all three URLs, about 02:10Z). Owed: `/material-ele/formatos/comprension-auditiva/a1` (11-24 strings), `/material-ele/vocabulario/compras-y-dinero/a1` (12-01 strings), and the 308 of `/material-ele/vocabulario/numeros-horas-y-fechas/b2` (12-08).
