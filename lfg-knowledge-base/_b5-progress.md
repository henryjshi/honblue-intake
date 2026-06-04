# B5 Progress — COMPLETE (foam board family + Falconboard fork + Coroplast rename)

**Status: B5 complete (2026-05-29).** 112 KB entries total (+1 net: added `honeycomb-paperboard`, renamed `coroplast` → `corrugated-polypropylene`). Validator clean: 0 errors, 38 warnings (down from 40), 34 pending stubs (down from 36).

## Final shipped list

### NEW

1. **`substrates/honeycomb-paperboard.md`** (confidence 9) — Falconboard / Hexacomb / Pregis honeycomb paperboard family. Variants: Falconboard Print, Falconboard Luminous, Falconboard All White. Aliases: Xanita, Re-board (Stora Enso), Bencel, Greencore. Eco-positioning documented (SFI sourcing, recyclable, renewable forest resources, baler-friendly). The fork from `foam-board` per the playbook — paper honeycomb structure is materially different from cellular foam.

### UPDATES

2. **`substrates/foam-board.md`** (7 → 9) — Authored from 3A Composites FOME-COR brochure, EnCore Extreme White datasheet, and FiberMark DuoBoard Eclipse 011 spec. Variants documented:
   - FOME-COR (original) — polystyrene + clay-coated bright white paper facers
   - FOME-COR WITH ENCORE TECHNOLOGY — memory foam; die-cut edges remain open (vs standard pillowing edge)
   - FOME-COR FOUNDATION — acid-free paper facers; meets Library of Congress conservation standards
   - EnCore Extreme White — ultra-bright clay-coated polystyrene for high-fidelity imaging
   - FiberMark DuoBoard Eclipse 011 — cellulose-fiber blockout (different chemistry; folded for use-case overlap)
   - Gator Board, Ultra Board as additional brand aliases

3. **`substrates/pvc-sheet.md`** — InteFoam added as alias. Inteplast markets InteFoam as "expanded PVC foam board" — the chemistry is PVC, not polystyrene. Folded as alias per meta-principle (NOT on foam-board where it would be miscategorized).

### TIER 1 RENAME

4. **`substrates/coroplast.md` → `substrates/corrugated-polypropylene.md`**
   - id updated; display_name updated to "Corrugated Polypropylene Sheet"
   - Aliases: Coroplast (Phase 1A canonical name), Signflute, Cor-X, corrugated plastic, twin-wall polypropylene, corrugated PP, hollow-flute plastic, PP fluted sheet, yard sign substrate, etc.
   - Bulk sed updated every cross-reference across substrates / products / workflows
   - Validator pending-stub list updated (cor-x-corrugated-plastic, signflute-corrugated-plastic removed — now resolved as aliases)

## Findings from B5

1. **Chemistry-based fork vs alias-fold decision is real.** Falconboard is honeycomb paper — structurally distinct from cellular foam, justifies a separate entry (`honeycomb-paperboard`). InteFoam is "marketed as foam board" but the chemistry is PVC — folded as alias on `pvc-sheet` (not foam-board) because the chemistry dictates the substitution behavior, not the marketing label. FiberMark DuoBoard is cellulose-fiber but covers the same indoor POP / mounting use case as polystyrene foam — folded as alias on `foam-board` with chemistry difference documented in the entry body.

2. **FOME-COR has three meaningful sub-variants per the brochure** — the standard (canonical), the memory-foam variant (open edges when die-cut — useful for crisp shapes), and the FOUNDATION archival variant (acid-free, meets Library of Congress standards for conservation framing). Each has a specific use case that's NOT obvious from the product name.

3. **Falconboard sustainability positioning is the value proposition.** SFI-certified sourcing, post-consumer recycled fibers, completely recyclable, baler-friendly, recyclable with corrugated waste. For customers WITHOUT sustainability requirements, standard FOME-COR is cheaper and adequate — Falconboard's premium is unjustified.

4. **Two-sided printable POS is a real niche.** FiberMark DuoBoard Eclipse 011 is purpose-built (11-mil block-out cellulose with gray glue blockout layer). PVC-free, phthalate-free, REACH-compliant. Latex- and UV-compatible. Indoor window-sign / two-sided POS. Worth verifying if HONBLUE has this customer base.

## Pending-stub punch list — cleared in B5

| Pending stub | Resolution |
|---|---|
| `cor-x-corrugated-plastic` | folded as alias on `corrugated-polypropylene` |
| `signflute-corrugated-plastic` | folded as alias |

Validator's `PENDING_STUB_PREFIXES` list updated. Net: 2 stubs cleared (36 → 34).

## Cross-reference impact

The bulk sed pass for `coroplast` → `corrugated-polypropylene` updated cross-refs across substrates / products / workflows / labor folders. No errors after the pass — all references resolve cleanly. Substantial cross-ref count given coroplast was the primary outdoor short-term substrate.

## Deferred from B5

- EcoBoard 539 datasheet — image-only PDF; couldn't extract text. Mentioned in inventory but no spec data extractable. Flag for "verify with Stan whether HONBLUE actually uses EcoBoard."
- FalconboardR All White flyer — also image-only; useful as visual reference but no extractable spec data. The Falconboard Full-Line Brochure covers All White as one of the three variants; no information loss.

## Validator state at B5 close

- **112 entries total** (+1 net: -coroplast renamed = same; +honeycomb-paperboard NEW = +1)
- **0 errors**
- **38 warnings** (pending stubs, down from 40)
- **34 info notes** (confidence ≥8 + status draft — the SME-review punch list now stands at 34)
- **34 unique pending stubs** (down from 36)

## SME log updated

Per the playbook commitment, `_sme-questions.md` updated at B5 close:
- B5 closures section at top (above B4 closures)
- Stan's section gained 7 new B5 items (foam-board brand stocking, FOME-COR specialty variants, FiberMark DuoBoard Eclipse, Falconboard customer base, Falconboard variants, corrugated polypropylene brand/color stocking, InteFoam verification)
- Last-updated marker bumped to B5

## Next: B6 (Banners — UltraFlex family + 2037 + Arlon) — includes two Tier 1 renames: `18oz-blockout-banner → blockout-banner` and `13oz-scrim-banner → scrim-banner`.
