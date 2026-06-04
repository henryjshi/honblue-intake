# Substrate-Update Batch Playbook

Governance rules for batches B1–B10 of the substrate update push (driven by `_spec-sheet-inventory.md`). Read before authoring any batch.

---

## Meta-principle (Henry, 2026-05-29)

**Brand names belong in `aliases:`, not in entry titles or IDs. Categorical entries take generic names; weights and colors are variants documented in the body, not in the ID.**

This applies to:

- **New entries** authored in B1–B10 (always start from the generic name; brand goes to aliases)
- **Existing entries** that currently carry a brand name in the ID (rename as their batch comes up; see Tier 1 below)
- **Substitute substrates** referenced in `substitute_substrates:` blocks (point at the generic ID when one exists; otherwise stay as informational placeholder per the punch-list convention)
- **Cross-references** across the KB (after a rename, every cross-ref to the old ID gets updated)

Exception: **specific-product entries where the SKU IS the entry** (e.g., `3m-ij180cv3`, `3m-8519-laminate`). These have proprietary adhesive systems, MCS warranty paths, ink-set chains — there is no useful generic name. They keep their brand-prefixed ID. The principle applies to CATEGORICAL entries (PVC sheet, ACM, scrim banner, blockout banner, etc.) where multiple brands compete on the same spec.

---

## Tier 1 — renames queued into batches

Entries currently titled by a brand of their category; renamed when their batch runs. Every cross-ref in the KB gets updated in the same batch.

| Current ID | New ID | Triggering batch | Notes |
|---|---|---|---|
| `pvc-sintra` | `pvc-sheet` | B4 (PVC) | Sintra → alias. Celtec specs become the manufacturer-stated layer. |
| `18oz-blockout-banner` | `blockout-banner` | B6 (Banners) | Weight variant (15oz / 18oz / 22oz) in body. |
| `13oz-scrim-banner` | `scrim-banner` | B6 (Banners) | Same logic — 13oz is a weight variant. |
| `coroplast` | `corrugated-polypropylene` | B5 (Foam/Board) | Coroplast → alias. Cor-X, Signflute → aliases or substitutes. |
| `acm-dibond` | `aluminum-composite-material` | B4 (ACM) | Dibond, E-Panel, MAXmetal, Compbond, Alumalite, Acmlite all become aliases or stocked-brand variants in body. |
| `e-panel` | (deleted; folded into `aluminum-composite-material` aliases) | B4 (ACM) | Cross-refs that point at `e-panel` get redirected to `aluminum-composite-material`. |
| `type-ii-vinyl-wallcovering` | `commercial-vinyl-wallcovering` | B7 (Wallcovering) | "Type II" is CFFA-W-101 classification jargon → alias. Weight (13oz / 20oz / 22oz) becomes body-level variant; **Dreamscape 20oz does NOT fork into a separate entry** — captured as a heavy-tier weight variant inside `commercial-vinyl-wallcovering`. |

---

## Tier 2 — kept as-is (specific 3M product entries)

These are brand-product entries where the SKU is the entry; meta-principle exception applies. Keep brand prefix:

`3m-ij180cv3`, `3m-ij40`, `3m-ij35`, `3m-ij180mc-10ur`, `3m-envision-lx480mc`, `3m-barricade-vinyl`, `3m-8170-perforated-window`, `3m-ij8150-clearview`, `3m-8518-laminate`, `3m-8519-laminate`, `3m-3645-floor-laminate`, `3m-primer-94`, `3m-di-noc`, `3m-fasara-glass-finishes`.

Same pattern applies to net-new 3M-specific entries in B1: `3m-1080`, `3m-ij48c`, `3m-ij39`, `3m-680cr`, `3m-7125`, `3m-7725`, `3m-3635`, `3m-3630`, `3m-3662`, `3m-8520-laminate`, `3m-3647-matte-floor-laminate`, `3m-8624`, `3m-8991`, `3m-8993`.

---

## Authoring rules per batch

For every entry touched (new, updated, or renamed):

1. **Title and ID come from the substrate spec (generic), not the brand.** Brand goes to `aliases:`.
2. **Weight and color are body-level variants**, captured in `typical_widths:` (for stocked rolls/sheets) and described in body — never in the ID.
3. **HONBLUE-stocked brand** gets called out in `preferred_supplier:` and in a `## Stocked brand variants [honblue_standard]` body section. The spec sheet PDF gets cited under "Source documents."
4. **Cross-references that pointed at the old brand-prefixed ID** get updated when the rename happens. Validator catches anything missed.
5. **`source_type` discipline** — every section in the body stays tagged. Manufacturer-direct spec sheets unlock `[manufacturer_stated]` content at confidence 9.
6. **Confidence rubric** — when the entry is authored from the official manufacturer PDF (not snippets), promote to `confidence_score: 9` and `status: draft` (still needs SME review for `honblue_standard` layer). Confidence 9 + status draft is acceptable; reviewer promotes to `sme-reviewed` after the Hawaii-specific layer is added.
7. **Spec sheet citation** — every entry references the exact filename of the PDF used. Path: `C:\Users\Henry Honblue\OneDrive - HONBLUE\Sales\Collateral\Products and Services\LFG\Material Spec Sheets\<filename>`. Keep filenames as-is even if they have typos in them (these are official supplier docs).
8. **Substitute substrates** — point at generic IDs when available; brand-name substitutes stay as informational placeholders if no entry exists yet (validator surfaces as pending-stub warnings, which is fine).
9. **Validator runs at the end of every batch.** Zero errors required before closing the batch.
10. **`_sme-questions.md` updates at the end of every batch.** Each entry touched in the batch contributes its SME action items to the central log under the relevant SME owner (Stan / Dave / install lead / press operator / finishing operator / prepress lead / sales lead / dispatch). Phase 1A corrections (Hawaii Zone 2, IJ35C MCS, etc.) get their own "Critical — corrections" callouts. Closures get marked 🟢 with reference to the resolving document. Without this step the log goes stale and SMEs work from scattered entry-level "Action items" instead of a single source of truth.

---

## Batch sequence (from `_spec-sheet-inventory.md`)

| Batch | Scope | Tier 1 renames triggered |
|---|---|---|
| B1 | 3M vinyl films + HP Latex MCS Component docs | — |
| B2 | 3M laminates | — |
| B3 | 3M window films + DI-NOC + Fasara | — |
| B4 | ACM + acrylic + PVC + polycarbonate | `pvc-sintra → pvc-sheet`; `acm-dibond → aluminum-composite-material`; delete `e-panel` (fold to aliases) |
| B5 | Foam board family + Falconboard fork → `honeycomb-paperboard` | — |
| B6 | Banners (UltraFlex family + 2037) | `18oz-blockout-banner → blockout-banner`; `13oz-scrim-banner → scrim-banner` |
| B7 | Wallcovering — collapse `type-ii-vinyl-wallcovering` → `commercial-vinyl-wallcovering`; Dreamscape 20oz captured as heavy-tier weight variant in body (NOT a separate fork) | `type-ii-vinyl-wallcovering → commercial-vinyl-wallcovering` |
| B8 | Floor laminates non-3M + other laminates | — |
| B9 | Specialty (Polysorb → vocab extension `acoustic_panel`; Plasticade → new a-frame product; photo paper) | — |
| B10 | Wood + reference docs cleanup + workflow updates | — |

---

## Validator behavior during the push

The validator's `PENDING_STUB_PREFIXES` and `PLACEHOLDER_EXACT` lists are tuned for the current state. As batches complete and new entries land, old brand stubs (`alumalite-acm`, `acmlite-acm`, `epanel-acm`, etc.) will start resolving to the generic `aluminum-composite-material` or be intentionally dropped. The validator stays useful — it'll just have fewer pending-stub warnings batch-over-batch. End-state target: <10 pending-stub warnings, all genuinely deferred substitutes with no spec sheet.

---

Last updated: 2026-05-29 (batch playbook seeded before B1 execution).
