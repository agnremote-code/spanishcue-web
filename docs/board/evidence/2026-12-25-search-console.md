# Search Console pull, Friday routine 2026-12-25 (W52 assessment)

- Source: Windsor.ai connector `searchconsole`, account `sc-domain:spanishcue.com`, pulled 2026-12-25 about 02:12Z by the facilitator. **Latest day with data: 2026-12-23** (12-24 not returned). `cache_age` was empty on both pulls.
- Two pulls:
  1. `date, clicks, impressions, position`, 11-20..12-24 (34 daily rows, last 12-23).
  2. `page, clicks, impressions, position`, 11-26..12-23, filter `page ncontains "/conjugacion/"` (1,633 rows). **Method change:** the `/conjugacion/*` rows were excluded at the source this time, to keep the result under Windsor's 1 MB inline limit (the download host `mcp.windsor.ai` is refused by the sandbox proxy, see 12-22 file). Section rows below are therefore comparable with the 12-22 file section by section, but there is no `/conjugacion/` row this week.
- Every figure below was read from the connector in this run (VERIFIED) unless labelled otherwise. Weighted positions are impression-weighted means of per-row positions, computed by script. Page rows omit anonymized queries.
- Same 28-day method as earlier pulls (window ending on the latest day with data).
- Indexed count: **UNKNOWN** (R1; the connector exposes only search analytics and sitemaps).
- No targets are set here. Clicks are reported as they are.

## 1. Site totals (date dimension)
| Window | Clicks | Impressions | Weighted position |
|---|---|---|---|
| 28 days, 11-26..12-23 | **2,340** | **131,339** | **16.14** |
| ISO W52 so far, 12-21..12-23 (3 days) | 256 | 12,145 | 15.88 |
| ISO W51, 12-14..12-20 | 930 | 38,356 | 13.29 |

- Cross-check: W51 reads identical to the 12-22 pull (930 / 38,356 / 13.29), and daily rows 12-14..12-20 are unchanged.
- Daily 12-21..12-23: clicks 104, 88, 64; impressions 4,434, 4,174, 3,537; position 16.05, 15.67, 15.91.
- The first three W52 days (256 clicks) compare with 589 on 12-14..12-16. HYPOTHESIS: school holidays, as forecast in W51 §6; not read as a release effect.
- Previous 28-day pulls (overlapping windows, not a series): 12-22 2,157 / 120,303 / 16.11; 12-18 1,864 / 104,561 / 16.23.

## 2. Sections, 28 days (page dimension, 11-26..12-23, `/conjugacion/*` excluded)
| Section | URLs | Clicks | Impressions | Position | 12-22 pull (11-23..12-20) |
|---|---|---|---|---|---|
| All pages except `/conjugacion/*` | 1,633 | 2,300 | 48,171 | 14.98 | — (not computed the same way) |
| `/descargas/*` | 5 | 677 | 3,143 | 6.29 | hub + 4 URLs: 543 / 2,386 / 6.21 |
| `/material-ele/guia/*` | 29 | 262 | 2,790 | 8.23 | 222 / 2,363 / 8.54 |
| `/material-ele/ejercicio/*` | 36 | 218 | 2,299 | 10.33 | 211 / 2,111 / 10.23 |
| `/material-ele/actividad/*` | 165 | 142 | 1,312 | 7.70 | 141 / 1,252 / 7.60 |
| `/indicativo-o-subjuntivo/*` | 31 | 53 | 4,011 | 8.88 | hub +: 57 / 3,703 / 9.09 |
| `/material-ele/ficha/*` | 139 | 27 | 3,112 | 20.26 | 28 / 2,330 / 20.13 |
| `/spanish-verbs/*` | 160 | 4 | 3,507 | 30.53 | 4 / 3,327 / 30.78 |

## 3. BOARD-DECISION-007 level pages (cluster tracked weekly)
Pattern `/material-ele/{gramatica|vocabulario|funciones|cultura|formatos}/<topic>/<level>`.

| Measure (28 days ending 12-23) | Value | 12-22 pull (ending 12-20) |
|---|---|---|
| Level pages with ≥1 impression | **73** | 71 |
| Clicks | **207** | 215 |
| Impressions | **1,848** | 1,954 |
| Weighted position | **8.75** | 8.63 |
| Level pages with impressions but 0 clicks | 36 of 73 | 35 of 71 |

- `formatos/comprension-auditiva/*` levels: a1 33 / 343 / 9.8; a2 28 / 237 / 9.2; b1 21 / 220 / 9.5; b2 17 / 92 / 8.9; c1 5 / 70 / 9.3; c2 0 / 3 / 5.0.

## 4. The 3D worlds (the gap the board owns, 12-22 reading)
- `/material-ele/formatos/mundos-3d` and its level pages: 5 URLs, 1 click / 13 impressions.
- World routes and their teacher landings with any row: `/refugio-de-montana` 0 / 13; `/resources/spanish-conversation-activity-a0-c2-refugio-de-montana` 0 / 42; `/el-mundo-en-blanco` 0 / 2; two `/recursos/` landings 0 / 1 each. No world has a click.

## 5. Pages with the most clicks (28 days)
`/descargas/material-ele-de-navidad` 655 / 3,016 / 6.3 (seasonal, non-board; 28% of the 2,340 site clicks); `guia/actividades-de-reyes-magos-en-clase-de-espanol` 97 / 640 / 5.3; `guia/propositos-de-ano-nuevo-actividades-ele` 87 / 663 / 5.9; `formatos/comprension-auditiva/a1` 33 / 343 / 9.8; `/material-ele/futuro` 31 / 604 / 9.0.

## 6. Owed production smokes
Retried at 02:12Z: the sandbox proxy refuses spanishcue.com (`connect_rejected, HTTP 403`). Still owed.
