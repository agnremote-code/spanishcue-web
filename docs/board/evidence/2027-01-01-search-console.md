# Search Console pull, Friday routine 2027-01-01 (2027-W01 assessment, §2)

- Source: Windsor.ai connector `searchconsole`, account `sc-domain:spanishcue.com`, pulled 2027-01-01 about 02:11–02:15Z by the facilitator. **Latest day with data: 2026-12-30** (12-31 was asked for and not returned). `cache_age` was empty on both pulls.
- Two pulls:
  1. `date, clicks, impressions, position`, 11-30..12-31 (31 daily rows, last 12-30).
  2. `page, clicks, impressions, position`, 12-03..12-30 (28 days), **no filter** (2,628 rows, returned inline, `/conjugacion/` included).
- No `/conjugacion/`-only date pull this run, so there is no per-day section split (the 12-29 file has it through 12-27).
- Every figure is read from the connector in this run (VERIFIED) unless labelled otherwise. Weighted positions are impression-weighted means of per-row positions, computed by script. Page-row sums (2,550 clicks / 129,571 impressions) differ from the date totals (2,512 / 128,606); the direction is the same as on 12-29 (2,412 vs 2,380). Why the page sum of clicks is higher is not known (HYPOTHESIS: the two dimensions are aggregated differently by Search Console).
- Indexed count: **UNKNOWN** (owner request R1; the connector exposes search analytics and sitemaps only).
- **Holiday data.** No targets are set and no change is read as a release or SEO effect.

## 1. Site totals (date dimension)
| Window | Clicks | Impressions | Weighted position |
|---|---|---|---|
| 28 days, 12-03..12-30 | **2,512** | **128,606** | **16.31** |
| ISO W52, 12-21..12-27 (complete) | 385 | 23,943 | 17.95 |
| ISO W01 so far, 12-28..12-30 (3 of 7 days) | 237 | 11,220 | 16.75 |

- Cross-check: W52 reads identical to the 12-29 pull.
- Daily clicks 12-28..12-30: 83, 92, 62. Daily impressions: 3,770, 3,748, 3,702. Daily position: 17.60, 17.60, 15.03.
- Earlier 28-day pulls (overlapping windows, not a series): 12-29 2,380 / 130,633 / 16.34; 12-25 2,340 / 131,339 / 16.14.

## 2. Sections, 28 days (page dimension, 12-03..12-30)
Section rows exclude section hubs (no trailing slash), as in the 12-25 and 12-29 files.

| Section | URLs | Clicks | Impressions | Position | 12-29 file (11-30..12-27) |
|---|---|---|---|---|---|
| hub + `/conjugacion/*` | 936 | 61 | 74,027 | 16.65 | 968 / 64 / 79,731 / 16.80 |
| all except hub + `/conjugacion/*` | 1,692 | 2,489 | 55,544 | 15.91 | 1,634 / 2,348 / 51,725 / 15.68 |
| `/descargas/*` | 8 | 760 | 3,595 | 6.37 | 8 / 708 / 3,308 / 6.32 |
| `/material-ele/guia/*` | 33 | 383 | 3,813 | 7.69 | 33 / 293 / 3,075 / 8.07 |
| `/material-ele/ejercicio/*` | 48 | 244 | 2,580 | 10.85 | 42 / 227 / 2,425 / 10.85 |
| `/material-ele/actividad/*` | 167 | 141 | 1,374 | 7.87 | 161 / 139 / 1,339 / 7.72 |
| `/indicativo-o-subjuntivo/*` | 24 | 46 | 3,748 | 9.08 | 28 / 52 / 3,969 / 9.07 |
| `/material-ele/ficha/*` | 148 | 26 | 4,157 | 24.13 | 147 / 28 / 3,921 / 23.15 |
| `/spanish-verbs/*` | 115 | 3 | 3,141 | 30.36 | 130 / 4 / 3,359 / 30.28 |

- `/conjugacion/*` (hub included): 57% of page-level impressions, 2.4% of page-level clicks (12-29: 61% / 2.7%).

## 3. BOARD-DECISION-007 level pages
Pattern `/material-ele/{gramatica|vocabulario|funciones|cultura|formatos}/<topic>/<level>`.

| Measure (28 days ending 12-30) | Value | 12-29 file / 12-25 file |
|---|---|---|
| Level pages with ≥1 impression | **77** | 75 / 73 |
| Clicks | **179** | 192 / 207 |
| Impressions | **1,625** | 1,707 / 1,848 |
| Weighted position | **8.96** | 8.84 / 8.75 |
| Share of site clicks | 179 / 2,512 = **7%** | 8% / 9% |
| Level pages with impressions but 0 clicks | 41 of 77 | 40 of 75 / 36 of 73 |

- `formatos/comprension-auditiva/*`: a1 30 / 287 / 9.8; a2 21 / 198 / 9.9; b1 20 / 192 / 9.0; b2 18 / 100 / 8.8; c1 0 / 44 / 10.1; c2 0 / 2 / 4.0.

## 4. 3D worlds (the board-owned gap)
- `/material-ele/formatos/mundos-3d*`: 5 URLs, 1 click / 13 impressions / 5.6 (unchanged from 12-29).
- World routes with any impression: `/refugio-de-montana` 0 / 13; `/navidad-calle-de-la-estrella` 0 / 6; `/el-mundo-en-blanco` 0 / 4. `/resources/` and `/recursos/` landings of those worlds: 4 URLs, 0 / 47. **No world route has a click.** `/la-casa-del-reality`, `/primer-dia-de-rebajas`, `/sabado-en-el-mercado` and `/madrid-infectada` have no row.

## 5. Pages with the most clicks (28 days)
`/descargas/material-ele-de-navidad` 690 / 3,237 / 6.3 (27% of page clicks; seasonal, non-board); `/material-ele/guia/propositos-de-ano-nuevo-actividades-ele` 196 / 1,450 / 6.0; `/material-ele/guia/actividades-de-reyes-magos-en-clase-de-espanol` 122 / 802 / 5.4; `/descargas/material-ele-de-ano-nuevo` 32 / 143 / 7.3; `formatos/comprension-auditiva/a1` 30 / 287 / 9.8; `/material-ele/ejercicio/oraciones-concesivas` 29 / 159 / 7.1.

## 6. Notes for non-board streams (recorded, not acted on)
- `/spanish-grammar-lessons`: 0 / 2,382 / 16.4 (12-29: 0 / 2,192).
- `/guides/online-spanish-tutor-rates`: 0 / 1,137 / 9.1 (12-29: 0 / 1,029).
- `/spanish-conversation-questions`: 26 / 1,325 / 11.3.
