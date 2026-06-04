# B2 Progress — COMPLETE (3M laminates)

**Status: B2 complete (2026-05-29).** 6 deliverables shipped. 112 KB entries total (was 108 at B2 start). Validator clean: 0 errors, 47 warnings, 24 info notes. Pending-stub punch list shrank from 45 → 43 (two stubs promoted to full).

## Final shipped list

### Updates (existing entries with confidence raised or source cites added)

1. `substrates/3m-3645-floor-laminate.md` — 7 → 9 — full physical characteristics, BS 7976-2:2002 skid readings (dry 118, wet 25), UL ® 4R14 classification corrected (Phase 1A had "UL410"), joint Release A bulletin + UK-B 2007 standalone both cited
2. `substrates/3m-8518-laminate.md` — 8518 Article Information Letter (12/02/14) and MSDS cited from HONBLUE folder; legal_implications populated with `article-classification-disclosure` and `floor-graphic-substitution-warning` anchors

### Net-new (stubs promoted to full)

3. `substrates/3m-3647-matte-floor-laminate.md` — promoted from pending-stub. **19-mil matte for sidewalk signs** (much thicker than 3645's 8-mil luster). Joint 3645/3647 PB Release A. Matched overlaminate for `3m-3662` Scotchprint Pavement Graphics. 3-month vertical outdoor unwarranted.
4. `substrates/3m-8520-laminate.md` — promoted from pending-stub. Primary source: 8520 SDS in HONBLUE folder + family-bulletin reference (8518/8519/8520/8914/8915/8528 Revision D Feb 2022). Construction identical to 8518/8519 (2-mil cast); finish is matte. Confidence 7 (SDS only; full standalone bulletin not in folder).

### Net-new substrates / families

5. `substrates/3m-ij8624.md` — **CATEGORIZATION CORRECTION**: the B1 inventory map listed 8624 under "3M Laminates"; the actual Product Bulletin (IJ8624 Revision E September 2017) makes clear it's a **print substrate** (2-mil cast removable graphic film) for **textured surfaces** — concrete block, brick, industrial stucco, tile. Sports arenas, stadiums, restaurants, retail. 3M Basic Product Warranty ONLY. Includes a real outdoor mold/mildew caution (relevant for HONBLUE Hawaii humidity context).
6. `substrates/3m-8991-protection-film.md` — 3M Scotchgard hardcoat polyester overlaminate **family entry** covering all three variants per the August 2015 joint bulletin: 8991 permanent / 8991R removable / 8993 thinner long-life-permanent. Anti-graffiti, anti-stain, anti-abrasion, UV. **Fundamentally different chemistry from cast vinyl overlams** (8518/8519/8520) — these are polyester with hardcoat, not vinyl. 7 legal_implications anchors including `graffiti-resistance-not-vandalism-warranty`, `solvent-ink-incompatibility-disclosure`, `outgassing-substrate-disclosure`.

## Findings from B2

1. **UL ® 4R14 is the correct UL designation for 3645 / 3647**, not the Phase 1A reference to "UL410". The UK-B 2007 standalone 3645 bulletin documents the UL classification number explicitly.
2. **3647 is positioned for SIDEWALK SIGNS specifically** (per Joint Release A) — 19 mils thick, matte, the matched overlaminate for the Scotchprint Pavement Graphics system with `3m-3662`. NOT a generic outdoor floor laminate.
3. **IJ8624 is a substrate, not a laminate.** B1 inventory map was wrong. Entry placed in `substrates/` with the IJ prefix.
4. **8991/8991R/8993 are polyester hardcoat, not cast vinyl** — a fundamentally different overlaminate class from the standard 8518/8519/8520 cast family. They occupy a specific tier: anti-graffiti / anti-vandalism / easy-clean public-facing applications.

## Deferred from B2

- `3m-8519-laminate` update — Phase 1A entry already at confidence 8; standalone bulletin not in HONBLUE folder. Update reserved for when 3M rep provides the standalone 8519 PB.

## Cross-reference impact

The 3647 promotion resolves the punch-list ref that was used by `3m-3662` (Scotchprint Pavement Graphics) and `3m-ij40` (40C). The 8520 promotion resolves refs from `3m-ij40` and `3m-ij180mc-10ur`.

## Validator state

112 entries total. 0 errors. 47 warnings (down from 51). 24 info notes (confidence ≥8 + status draft = SME-review-ready).
