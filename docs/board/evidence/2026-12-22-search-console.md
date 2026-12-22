# Search Console pull, Tuesday SEO routine 2026-12-22 (W52 item 5)

- Source: Windsor.ai connector `searchconsole`, account `sc-domain:spanishcue.com`, pulled 2026-12-22 about 02:10–02:25Z by the facilitator. **Latest day with data: 2026-12-20** (12-21 not yet available). `cache_age` was empty on every pull.
- Three pulls:
  1. `date, clicks, impressions, position`, 11-20..12-20 (31 daily rows).
  2. `page, clicks, impressions, position`, 11-23..12-20 (2,625 rows).
  3. `date, clicks, impressions, position` with the filter `page contains "/conjugacion/"`, 12-07..12-20 (8,702 date × page rows; Windsor returns the page breakdown even without a page field).
  A fourth pull (the same filter with a `page` field) came back over 1 MB as a download link, which the sandbox proxy refuses (`mcp.windsor.ai`, `connect_rejected, HTTP 403`). Pull 3 replaced it.
- Every figure below was read from the connector in this run (VERIFIED) unless labelled otherwise. Weighted positions are impression-weighted means of per-row positions, computed by script. Page-level rows omit anonymized queries, so the page sums (2,185 clicks / 121,036 impressions) differ slightly from the date totals.
- Same method as 12-08, 12-11, 12-15 and 12-18 (28 days ending on the latest day with data).
- Indexed count: **UNKNOWN** (R1; the connector exposes only search analytics and sitemaps).
- No targets are set here. Clicks are reported as they are.

## 1. Site totals (date dimension)
| Window | Clicks | Impressions | Weighted position |
|---|---|---|---|
| 28 days, 11-23..12-20 | **2,157** | **120,303** | **16.11** |
| ISO W51, 12-14..12-20 (first complete read) | **930** | **38,356** | **13.29** |
| ISO W50, 12-07..12-13 | 820 | 40,164 | 15.79 |

- Previous 28-day pulls (overlapping windows, not a series): 12-18 (11-19..12-16) 1,864 / 104,561 / 16.23; 12-15 (11-15..12-12) 1,180 / 78,711 / 17.44; 12-11 757 / 54,859 / 18.20; 12-08 484 / 39,784 / 18.14.
- Cross-check: daily clicks for 12-13..12-16 read identical to the 12-18 pull (136, 261, 171, 157), and W50 matches the 12-18 pull exactly (820 / 40,164 / 15.79).
- Daily clicks 12-14..12-20: 261, 171, 157, 126, 83, 45, 87. Daily weighted position: 14.23, 11.64, 9.24, 11.01, 15.72, 19.73, 16.32.
- W51 vs W50: clicks +110 (+13%), impressions −1,808 (−4.5%). The second half of W51 fell back (12-18..12-20: 215 clicks, against 589 on 12-14..12-16). HYPOTHESIS: the start of school holidays (see §5 seasonal pages); one week cannot separate that from anything else (W51 §2 H6).

## 2. Per-section split of the daily position (W51 §2 H3, requested before any reading of the 12-16 low)
"Rest of site" is the date total minus the `/conjugacion/` rows. Because page rows omit anonymized queries, the rest figures are approximate (HYPOTHESIS on their exact size; the direction is not affected at these volumes).

| Day | `/conjugacion/` c / i / pos | Rest of site c / i / pos | `/conjugacion/` share of impressions |
|---|---|---|---|
| 12-07 | 4 / 2,883 / 20.96 | 115 / 2,274 / 12.61 | 56% |
| 12-08 | 1 / 3,359 / 17.57 | 115 / 2,565 / 11.94 | 57% |
| 12-09 | 5 / 4,133 / 16.29 | 151 / 3,177 / 13.54 | 57% |
| 12-10 | 3 / 4,178 / 15.29 | 137 / 2,830 / 12.66 | 60% |
| 12-11 | 4 / 3,461 / 17.11 | 88 / 2,152 / 12.43 | 62% |
| 12-12 | 3 / 2,769 / 21.51 | 58 / 1,525 / 15.64 | 64% |
| 12-13 | 5 / 3,079 / 17.44 | 131 / 1,779 / 12.47 | 63% |
| 12-14 | 5 / 4,944 / 15.70 | 256 / 2,923 / 11.75 | 63% |
| 12-15 | 2 / 5,109 / 11.95 | 169 / 2,338 / 10.94 | 69% |
| 12-16 | 5 / 4,337 / 9.35 | 152 / 2,090 / 9.02 | 67% |
| 12-17 | 1 / 3,226 / 11.36 | 125 / 2,054 / 10.46 | 61% |
| 12-18 | 1 / 2,571 / 14.84 | 82 / 2,005 / 16.84 | 56% |
| 12-19 | 2 / 1,608 / 16.62 | 43 / 1,770 / 22.55 | 48% |
| 12-20 | 1 / 1,514 / 15.40 | 86 / 1,867 / 17.06 | 45% |

Reading (facilitator; Alejandro's lead reading is in STATUS 2026-12-22):
- The 12-16 low (9.24) was **not** a `/conjugacion/` artefact alone: both parts improved together (`/conjugacion/` 15.70 → 9.35, the rest 11.75 → 9.02 over 12-14..12-16), and both reverted by 12-18..12-20. VERIFIED from the table.
- `/conjugacion/` clicks stay at 1–5 a day whatever its position. Its impressions fell by more than half from 12-16 to 12-19 (4,337 → 1,608, −63%), so its weight in the site position is falling. Site-level position across late December will mix two moving parts and should not be read as one number (HYPOTHESIS).
- The rest-of-site position worsened to 16.8–22.6 on 12-18..12-20 while its impressions held at about 1,800–2,000 a day. Cause unknown (HYPOTHESIS: holiday query mix). Not read as a release effect.

## 3. Sections, 28 days (page dimension, 11-23..12-20)
Rows marked "hub +" include the section's hub URL without a trailing slash (for example `/conjugacion` 0 / 514 / 22.3). Share of clicks uses the page-level total (2,185) as denominator.

| Section | URLs | Clicks | Impressions | Position | Share of clicks (of 2,185) |
|---|---|---|---|---|---|
| hub + `/conjugacion/*` (non-board) | 1,077 | 65 | 79,231 | 17.06 | 3.0% |
| hub + `/descargas/*` | 4 | 543 | 2,386 | 6.21 | 24.9% |
| `/material-ele/guia/*` | 29 | 222 | 2,363 | 8.54 | 10.2% |
| BD-007 level pages (below) | 71 | 215 | 1,954 | 8.63 | 9.8% |
| `/material-ele/ejercicio/*` | 35 | 211 | 2,111 | 10.23 | 9.7% |
| `/material-ele/actividad/*` | 171 | 141 | 1,252 | 7.60 | 6.5% |
| hub + `/material-ele/gramatica/*` (non-level) | 23 | 79 | 1,166 | 9.02 | 3.6% |
| hub + `/indicativo-o-subjuntivo/*` | 32 | 57 | 3,703 | 9.09 | 2.6% |
| `/material-ele/ficha/*` | 129 | 28 | 2,330 | 20.13 | 1.3% |
| `/spanish-verbs/*` | 160 | 4 | 3,327 | 30.78 | 0.2% |

- Site position without `/conjugacion/`: **14.35** over 41,805 impressions (page rows).
- `/conjugacion/`: 65% of page-level impressions, 3.0% of clicks (12-18 pull: 66% / 3.2%). Slash-only (as in the §2 filter): 1,076 URLs, 78,717 impressions, position 17.03. The 12-18 file's 1,076 URLs / 69,798 impressions match the slash-only count of URLs, so the hub was probably excluded there (HYPOTHESIS); about 514 of the impression change is then a definition difference, not growth.

## 4. Generated /material-ele topic-level pages (BOARD-DECISION-007 §2 table, same method)
Pattern `/material-ele/{gramatica|vocabulario|funciones|cultura|formatos}/<topic>/<level>`.

| Measure (28 days ending 12-20) | Value | 12-18 pull (ending 12-16) |
|---|---|---|
| Level pages with ≥1 impression | **71** | 68 |
| Clicks | **215** | 224 |
| Impressions | **1,954** | 2,002 |
| Weighted position | **8.63** | 8.64 |
| Share of site clicks | 215 / 2,157 = **10%** | 12% |
| Level pages with impressions but 0 clicks | 35 of 71 | 33 of 68 |

- Top level pages: `formatos/comprension-auditiva/a1` 34 / 365 / 9.5; `/a2` 27 / 266 / 9.1; `/b1` 24 / 220 / 9.4; `/b2` 17 / 90 / 8.7; `juegos-de-conversacion/c1` 17 / 120 / 7.3.
- All `/material-ele/vocabulario/` URLs (#717 area): 23 URLs, 40 clicks / 562 impressions / 9.31 (12-18: 23 / 36 / 529). Still not split by date, so no #717 effect is read.
- `/material-ele/formatos/mundos-3d` and its level pages: 4 URLs, 1 click / 11 impressions. 3D world routes: one row (`/el-mundo-en-blanco` 0 / 1 / 6). Their `/recursos` and `/resources` landing pages: about 22 impressions, 0 clicks (Alejandro's recount). The 12-18 file said "no rows"; that pull's raw data is not kept, so it cannot be re-checked.

## 5. Pages with the most clicks (28 days)
`/descargas/material-ele-de-navidad` 522 / 2,253 / 6.1 (seasonal, non-board; 24% of site clicks); `/material-ele/guia/actividades-de-reyes-magos-en-clase-de-espanol` 86 / 546 / 5.3; `/material-ele/guia/propositos-de-ano-nuevo-actividades-ele` 60 / 461 / 5.8; `/material-ele/futuro` 36 / 646 / 8.5; `formatos/comprension-auditiva/a1` 34 / 365 / 9.5.

## 6. Notes for non-board streams (rule 3; recorded, not acted on)
- `/spanish-grammar-lessons`: 0 clicks / 1,844 impressions / 15.6 (12-18: 0 / 1,689). Its retitle #818 merged 12-14; the six post-merge days show no click.
- `/guides/online-spanish-tutor-rates`: 0 / 934 / 9.6 (12-18: 0 / 937).
- `/practicar-conjugacion?v=empezar`: 0 / 482 / 56.2, still a parameter URL in results (12-15: 393 / 56).
- Zero-click pages with position under 9 (outside `/conjugacion/`, where `/conjugacion/mover` 440 / 8.9 and `/conjugacion/aterrizar` 361 / 8.7 lead): `/material-ele/ficha/finales-para-que-a-fin-de` 277 impressions / 7.1; `/indicativo-o-subjuntivo/estoy-seguro-de-que` 265 / 8.2; `/material-ele/ficha/hipotesis-remotas-y-contrafactualidad-retorica` 225 / 7.2.

## 7. Owed production smokes
Retried at about 02:10Z: the sandbox proxy refuses spanishcue.com (`connect_rejected, HTTP 403`). Still owed.
