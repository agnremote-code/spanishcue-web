# Search Console pull, Tuesday SEO routine 2026-12-01

- Source: Windsor.ai connector `searchconsole`, account `sc-domain:spanishcue.com`, pulled 2026-12-01 about 02:15–02:35Z by the facilitator. Latest day with data: **2026-11-28**.
- Every figure below was read from the connector in this run (VERIFIED) unless it is labelled otherwise. Weighted positions are impression-weighted means of the per-row positions, computed by the facilitator.
- Same method as 2026-11-17 and 2026-11-24 (28 days ending on the latest day with data), so the pulls compare. Page-level rows omit anonymized queries.
- Indexed count: UNKNOWN (R1; the connector exposes only search analytics and sitemaps).

## 1. Site totals (date dimension)
| Window | Clicks | Impressions | Weighted position |
|---|---|---|---|
| 28 days, 11-01..11-28 | **300** | **12,558** | **15.56** |
| ISO W47, 11-16..11-22 (7 days) | 86 | 1,498 | 12.36 |
| ISO W48 so far, 11-23..11-28 (6 days) | **141** | **10,055** | 16.25 |
| W48 before the jump, 11-23..11-25 | 73 | 1,109 | 10.32 |

- Cross-check: 11-16..11-21 reads 71 / 1,276 / 12.73, identical to the 11-24 pull.
- Previous 28-day pull (10-25..11-21): 148 clicks, 2,417 impressions, position 13.20.
- Daily impressions jump from 465 (11-25) to **2,389 (11-26), 3,523 (11-27) and 3,034 (11-28)**. Clicks do not follow (32, 27, 9).

## 2. What caused the 11-26 jump: `/conjugacion/*` pages (non-board)
Pages filtered with `page contains /conjugacion/`:

| Day | Clicks | Impressions | Share of site impressions |
|---|---|---|---|
| 11-25 | 0 | 107 | 23% |
| 11-26 | 1 | 1,893 | 79% |
| 11-27 | 3 | 2,925 | 83% |
| 11-28 | 2 | 2,527 | 83% |

- 11-26..11-28: **7,345 of 8,946 site impressions (82%) and 6 of 68 clicks** came from `/conjugacion/<verb>` pages. On 11-27 alone, 57 verb pages had ≥10 impressions, at positions from 6.6 (`utilizar`) to 59.9 (`haber`).
- Effect on the averages: the site's weighted position fell from about 10 to 14.6–19.5 because of these rows, not because existing pages lost rank (HYPOTHESIS, consistent with the rest of the site's rows being stable).
- These pages belong to a non-board stream. Main gained **1,258 `/conjugacion/<verb>` pages on 11-25** (`392a6a7f` «Conjugación: 1.258 verbos con página propia…»), plus 1,259 English `/spanish-verbs` pages paired by hreflang (`58367003`), which were set to noindex on 11-26 (`f6be3d9f`). So the jump follows Google discovering the Spanish verb pages one day after they shipped (VERIFIED dates; causation HYPOTHESIS). The board did not build or review them. Whether near-template verb pages meet the Indexable Teacher Page standard was not checked in this run. Noted for the non-board stream, not a board action (AGENTS.md rule 3).

## 3. Generated /material-ele topic-level pages (BOARD-DECISION-007 §2 table, same method)
Pattern: `/material-ele/{gramatica|vocabulario|funciones|cultura|formatos}/<topic>/<level>`.

| Measure (28 days, 11-01..11-28) | Value | 11-24 pull (10-25..11-21) |
|---|---|---|
| Level pages with ≥1 impression | **58** | 56 |
| Clicks | **99** | 54 |
| Impressions | **953** | 487 |
| Weighted position | **8.87** | 9.61 |
| Share of site clicks | 99 / 300 = **33%** | 36% |
| Level pages with impressions but 0 clicks | 27 of 58 | 30 of 56 |
| Level pages generated on this branch | 352 | 350 |

Top level pages (28 days, clicks / impressions / position): `formatos/comprension-auditiva/a1` 15 / 122 / 9.8; `comprension-auditiva/b1` 12 / 89 / 9.5; `juegos-de-conversacion/c1` 10 / 56 / 8.9; `comprension-auditiva/a2` 8 / 152 / 8.6; `comprension-auditiva/c1` 7 / 60 / 9.5; `juegos-de-conversacion/b2` 6 / 82 / 7.2.

**Watch item `formatos/juegos-de-conversacion/b2`** (daily rows, 11-10..11-28):
| Window | Clicks | Impressions | Weighted position |
|---|---|---|---|
| W47, 11-16..11-22 | 0 | 31 | 9.5 |
| W48, 11-23..11-28 | 2 | 33 | 6.5 |

The 5.1 → 9.8 move reported on 11-24 has reversed (HYPOTHESIS: noise on ~30 impressions a week). Watch item closed.

## 4. Queries (query × page, ≥15 impressions, 28 days, `/conjugacion/` excluded)
- `spanish tutor cost`: **140 impressions, position 8.9, 0 clicks** on `/guides/online-spanish-tutor-rates` (55 / 8.4 / 0 on 11-24). With `spanish tutor pricing` (18 / 9.3 / 0) and `how much do spanish tutors charge` (21 / 33.1 / 0). A snippet/intent issue, not a ranking one (HYPOTHESIS). Non-board /guides stream: note passed on in STATUS, not acted on.
- `comprension auditiva a1 español`: 20 impressions, position 8.6, 2 clicks.
- `espero que subjuntivo`: 21 impressions, position 7.5, 0 clicks on `/indicativo-o-subjuntivo/espero-que`.
- `spanishdict login`: 26 impressions, position 6.6, 0 clicks on `/spanish-verbs/traducir` (an unrelated navigational query; nothing to do).
- `spanish conversation questions` and variants: 72 impressions at positions 14–46 on `/spanish-conversation-questions`, 1 click.
