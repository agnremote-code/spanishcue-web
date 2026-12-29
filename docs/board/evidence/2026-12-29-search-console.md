# Search Console pull, Tuesday SEO routine 2026-12-29 (W01 item 6, light and method-only)

- Source: Windsor.ai connector `searchconsole`, account `sc-domain:spanishcue.com`, pulled 2026-12-29 about 02:12–02:20Z by the facilitator. **Latest day with data: 2026-12-27** (12-28 not returned). `cache_age` was empty on every pull.
- Three pulls (the same three as 12-22):
  1. `date, clicks, impressions, position`, 11-27..12-28 (31 daily rows, last 12-27).
  2. `page, clicks, impressions, position`, 11-30..12-27, **no filter** (2,602 rows, returned inline).
  3. `date, clicks, impressions, position`, filter `page contains "/conjugacion/"`, 12-21..12-27 (1,724 date × page rows).
- **`/conjugacion/` is included again this week.** On 12-25 it was excluded at the source because the page pull would have passed Windsor's 1 MB inline limit, and the download host (`mcp.windsor.ai`) is refused by the sandbox proxy. This week the unfiltered page pull came back inline (about 300 KB), so no exclusion was needed. VERIFIED (the tool returned `status: done` with 2,602 rows). Why it fitted this time is not known (HYPOTHESIS: fewer `/conjugacion/` URLs with impressions over the holidays, 967 against 1,076 on 12-22).
- Every figure below was read from the connector in this run (VERIFIED) unless labelled otherwise. Weighted positions are impression-weighted means of per-row positions, computed by script. Page rows omit anonymized queries, so page sums (2,412 clicks / 131,456 impressions) differ slightly from the date totals.
- Indexed count: **UNKNOWN** (R1).
- **Holiday data.** Per the W01 plan (W52 §6 item 6) this is a method read only: no targets, and no week-on-week change is read as a release or SEO effect.

## 1. Site totals (date dimension)
| Window | Clicks | Impressions | Weighted position |
|---|---|---|---|
| 28 days, 11-30..12-27 | **2,380** | **130,633** | **16.34** |
| ISO W52, 12-21..12-27 (first complete read) | **385** | **23,943** | **17.95** |
| ISO W51, 12-14..12-20 | 930 | 38,356 | 13.29 |
| ISO W50, 12-07..12-13 | 820 | 40,164 | 15.79 |

- Cross-check: W51 and W50 read identical to the 12-22 pull; daily rows 12-21..12-23 identical to the 12-25 pull (104, 88, 64 clicks).
- Daily clicks 12-21..12-27: 104, 88, 64, 32, 13, 34, 50. Daily impressions: 4,434, 4,174, 3,537, 3,256, 2,787, 3,023, 2,732.
- Previous 28-day pulls (overlapping windows, not a series): 12-25 2,340 / 131,339 / 16.14; 12-22 2,157 / 120,303 / 16.11.

## 2. Per-section split of the daily position (same method as 12-22 §2)
"Rest of site" = date total minus the `/conjugacion/` rows (approximate, page rows omit anonymized queries).

| Day | `/conjugacion/` c / i / pos | Rest of site c / i / pos | `/conjugacion/` share of impressions |
|---|---|---|---|
| 12-21 | 0 / 1,888 / 13.34 | 104 / 2,546 / 18.06 | 43% |
| 12-22 | 0 / 1,782 / 13.85 | 88 / 2,392 / 17.02 | 43% |
| 12-23 | 2 / 1,690 / 14.18 | 62 / 1,847 / 17.50 | 48% |
| 12-24 | 0 / 1,447 / 15.45 | 32 / 1,809 / 22.24 | 44% |
| 12-25 | 0 / 1,241 / 18.41 | 13 / 1,546 / 24.24 | 45% |
| 12-26 | 1 / 1,253 / 17.49 | 33 / 1,770 / 21.48 | 41% |
| 12-27 | 2 / 1,234 / 17.11 | 48 / 1,498 / 22.00 | 45% |

Method notes (facilitator, HYPOTHESIS unless marked):
- `/conjugacion/` share of daily impressions is now 41–48%, against 56–69% on 12-07..12-17 (VERIFIED from both tables). The site-level position mixes two parts moving differently, so it should keep being read split, not as one number.
- The rest-of-site position stayed at 17–24 all week (12-18..12-20 was 16.8–22.6). Cause unknown (holiday query mix is the working hypothesis); no decision is taken on it.

## 3. Sections, 28 days (page dimension, 11-30..12-27; `/conjugacion/` included)
Share of clicks uses the page-level total (2,412).

| Section | URLs | Clicks | Impressions | Position | 12-22 pull (11-23..12-20) |
|---|---|---|---|---|---|
| hub + `/conjugacion/*` | 968 | 64 | 79,731 | 16.80 | 1,077 / 65 / 79,231 / 17.06 |
| all except hub + `/conjugacion/*` | 1,634 | 2,348 | 51,725 | 15.68 | 41,805 impressions / 14.35 |
| `/descargas/*` | 8 | 708 | 3,308 | 6.32 | hub + 4: 543 / 2,386 / 6.21 |
| `/material-ele/guia/*` | 33 | 293 | 3,075 | 8.07 | 222 / 2,363 / 8.54 |
| `/material-ele/ejercicio/*` | 42 | 227 | 2,425 | 10.85 | 211 / 2,111 / 10.23 |
| `/material-ele/actividad/*` | 161 | 139 | 1,339 | 7.72 | 141 / 1,252 / 7.60 |
| `/indicativo-o-subjuntivo/*` | 28 | 52 | 3,969 | 9.07 | hub +: 57 / 3,703 / 9.09 |
| `/material-ele/ficha/*` | 147 | 28 | 3,921 | 23.15 | 28 / 2,330 / 20.13 |
| `/spanish-verbs/*` | 130 | 4 | 3,359 | 30.28 | 4 / 3,327 / 30.78 |

- `/conjugacion/*` (hub included): 61% of page-level impressions, 2.7% of clicks (12-22: 65% / 3.0%).
- Note on definitions: this table's sections other than `/conjugacion/` exclude section hubs (no trailing slash), except where marked; same as 12-25.

## 4. BOARD-DECISION-007 level pages
Pattern `/material-ele/{gramatica|vocabulario|funciones|cultura|formatos}/<topic>/<level>`.

| Measure (28 days ending 12-27) | Value | 12-25 file (ending 12-23) / 12-22 file (ending 12-20) |
|---|---|---|
| Level pages with ≥1 impression | **75** | 73 / 71 |
| Clicks | **192** | 207 / 215 |
| Impressions | **1,707** | 1,848 / 1,954 |
| Weighted position | **8.84** | 8.75 / 8.63 |
| Share of site clicks | 192 / 2,380 = **8%** | — / 10% |
| Level pages with impressions but 0 clicks | 40 of 75 | 36 of 73 / 35 of 71 |

- Top: `formatos/comprension-auditiva/a1` 30 / 315 / 9.7; `/a2` 24 / 209 / 9.6; `/b1` 21 / 195 / 9.5; `/b2` 18 / 97 / 8.9; `juegos-de-conversacion/c1` 10 / 96 / 7.5.
- All `/material-ele/vocabulario/`: 23 URLs, 43 / 589 / 9.64.
- `/material-ele/formatos/mundos-3d*`: 5 URLs, 1 click / 13 impressions. The 3D worlds remain the one board-owned SEO gap (Alejandro, 12-22); unchanged.

## 5. Pages with the most clicks (28 days)
`/descargas/material-ele-de-navidad` 676 / 3,149 / 6.3 (28% of page clicks; seasonal, non-board); `/material-ele/guia/propositos-de-ano-nuevo-actividades-ele` 120 / 849 / 5.9; `/material-ele/guia/actividades-de-reyes-magos-en-clase-de-espanol` 104 / 698 / 5.5; `formatos/comprension-auditiva/a1` 30 / 315 / 9.7; `/material-ele/ejercicio/oraciones-concesivas` 28 / 138 / 7.3; `/spanish-conversation-questions` 28 / 1,474 / 11.0.

## 6. Notes for non-board streams (rule 3; recorded, not acted on)
- `/spanish-grammar-lessons`: 0 / 2,192 / 16.2 (12-22: 0 / 1,844).
- `/guides/online-spanish-tutor-rates`: 0 / 1,029 / 9.4 (12-22: 0 / 934).
- `/practicar-conjugacion?v=empezar`: 0 / 458 / 56.1, still a parameter URL in results.
- `/conjugacion` (hub): 0 / 887 / 22.1.

## 7. No implementation this run
The W01 plan gives this slot a method-only read. The recent Material ELE stream (#897–#899, 12-28) changed `/material-ele` pages again (#894, #897–#899, all 12-28), so any linking change there is a rule-3 conflict until 01-04 at the earliest (VERIFIED from `git log origin/main`). Re-check in W02, when data should be readable again.
