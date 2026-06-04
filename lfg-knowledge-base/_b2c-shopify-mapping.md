# shop.honblue.com B2C → KB Production-Pipeline Mapping

**Author:** Henry (P6 batch, 2026-05-29).
**Strategic premise:** B2C Shopify orders should flow into the same production pipeline as B2B orders without a severe translation layer. shop.honblue.com is the digital storefront for residential, trade, and design-professional wallpaper customers. The production team should be able to take a Shopify order and map it directly to a KB composition without redrafting the job ticket.

---

## What's on shop.honblue.com

**Product scope:** Custom peel-and-stick wallpaper + custom paste-the-wall wallpaper. Single product category — no fleet wrap / signage / banners / floor graphics on the B2C site. The full HONBLUE LFG B2B catalog lives on honblue.com (corporate) and through direct sales conversation.

**Customer segments served via shop.honblue.com:**
- B2C residential consumers
- Trade Partners (interior designers, architects, contractors) — same SKUs with trade discount
- Design Partners (artist licensing program)

**Variant matrix (the rosetta stone):**

| B2C variant axis | Customer-facing labels | Number of options |
|---|---|---|
| Material | Peel & Stick Suede / Peel & Stick Fabric / Paste the Wall Suede / Paste the Wall Canvas | 4 |
| Size (standard) | Sample 8"x10" / 4'x8' / 4'x10' / 4'x12' + Custom | 5 |
| Design (SKU) | ~70+ designs across 7 collections (Abstract / Asian / Geometric / Hawai'i / Pacific Islands / Tropical / Various) | ~70+ |

---

## Material → KB substrate mapping

| shop.honblue.com Material | Maps to KB substrate ID | Texture descriptor | Price/sq ft (B2C, 2026) |
|---|---|---|---|
| Peel & Stick Suede | `peel-and-stick-wallcovering` | suede (soft velvety) | $6.50 |
| Peel & Stick Fabric | `peel-and-stick-wallcovering` | fabric (woven textile appearance) | $7.00 |
| Paste the Wall Suede | `non-woven-wallcovering` | suede | $7.00 |
| Paste the Wall Canvas | `non-woven-wallcovering` | canvas (textured matte) | $7.50 |

**Operational note:** Texture (Suede / Fabric / Canvas) is a SURFACE FINISH attribute on the underlying substrate. Per B7 wallcovering research, DreamScape product family includes Matte / Suede surface variants documented in spec sheets — these are the most likely stocked products behind the B2C material options. **SME item flagged for Stan:** confirm which specific products (DreamScape Suede / Matte / Terralon Suede / Terralon Canvas / PhotoTex / equivalent) HONBLUE uses for each B2C material variant.

---

## End-to-end production pipeline for a Shopify B2C order

The composition is fixed across all B2C SKUs (the customer-facing variability is design + dimensions + material; the production composition is the same recipe per material variant).

### Composition: B2C Custom Peel-and-Stick Wallpaper

| Layer | KB ID | Role |
|---|---|---|
| Substrate | `peel-and-stick-wallcovering` | HP Latex-compatible self-adhesive media (DreamScape Suede / Fabric variant per Stan SME confirmation) |
| Workflow — prepress | `prepress-file-prep` | Custom design file from Shopify order (or customer upload from Customize page) |
| Workflow — print | `latex-print-hp-latex` | HP Latex L360 confirmed compatible (per B7) |
| Workflow — finishing | (none — no laminate; no mounting; no cut beyond standard panel sizing) | |
| Labor | (none — DIY customer install) | FAQ explicitly notes "no professional installation needed" for peel-and-stick |
| Fulfillment | `will-call-oahu` OR ship per Shopify shipping selection | "Free shipping or local pickup" per Monstera Beach product page |

### Composition: B2C Custom Paste-the-Wall Wallpaper

| Layer | KB ID | Role |
|---|---|---|
| Substrate | `non-woven-wallcovering` | DreamScape Terralon / equivalent non-woven (Suede or Canvas surface variant per Stan SME confirmation) |
| Workflow — prepress | `prepress-file-prep` | Same as peel-and-stick |
| Workflow — print | `latex-print-hp-latex` | Same |
| Workflow — finishing | (none) | |
| Labor | (none — DIY; OR upsell `wallcovering-install` per customer request) | FAQ notes "Professional installation recommended" for paste-the-wall; customers can hire installer |
| Fulfillment | `will-call-oahu` OR ship | |

### Composition: B2C Sample (8"x10")

Sample is printed on the SAME material + ink as the full order per FAQ ("The sample is printed on the same material and with the same inks as the full wallpaper"). Composition is identical to the corresponding material variant above — just at 8"x10" dimensions.

---

## Workflow gates / production team checklist

These are the touch points where Shopify order data feeds production:

1. **Order received in Shopify** — material variant, size, design SKU (or custom upload), customer shipping address, trade discount status
2. **File prep** — for catalog SKU, pull from HONBLUE design library; for custom upload, verify resolution (100 DPI at final print size per Customize FAQ)
3. **Substrate selection** — material variant → SKU lookup on HONBLUE-stocked product per the SME-confirmed mapping
4. **Print** — HP Latex L360, Caldera profile per substrate (Stan SME item to document profile names)
5. **Panel sequencing** — 48" wide standard panels per FAQ; calculator on website helps customer choose panel count for >48" width orders
6. **QC + package** — wallpaper rolls per panel sequence
7. **Fulfillment** — ship or will-call per customer selection

**No translation layer required.** The production team handles a Shopify order with the SAME workflow recipe as a B2B custom wallcovering print order — only difference is the order source channel and customer install scope (DIY for B2C; HONBLUE-install option for B2B).

---

## Design / Collection categories (B2C navigation taxonomy)

These are aesthetic categories on the B2C site, NOT substrate or product categories. They don't affect production but affect customer search and inventory of design files.

- **Abstract** — abstract / non-representational designs (Retro Reef, Kilauea Nights, Kapalili, Papa Moana, Uluwehi, etc.)
- **Asian Inspired** — Asian aesthetic motifs
- **Geometric** — pattern + geometry designs
- **Hawai'i Inspired** — Hawaii cultural / place-specific motifs
- **Pacific Islands** — broader Pacific aesthetic
- **Tropical** — tropical botanical / coastal (Monstera Beach, Coastal Canopy, Fan Palm Fantasy, Frondscape, Club Cabana, Colorwave, etc.)
- **Various** — design grab bag / not categorized

---

## Size variants (standard)

| Standard Size | Sq ft | Use case |
|---|---|---|
| Sample 8"x10" | 0.56 | Color / material check before full order |
| 4'x8' | 32 | Single accent wall (typical small wall) |
| 4'x10' | 40 | Standard living room wall |
| 4'x12' | 48 | Larger feature wall |
| Custom | varies | Customer-measured per Customize page; 48" wide panels, custom height |

Per FAQ: customer should ADD 2.5-4 inches to measured wall dimensions for installation buffer (trimmed off after install for perfect edge).

---

## Production claims (sourced from shop.honblue.com)

These are the customer-facing claims; production must deliver them:

| Claim | Source | KB substrate support |
|---|---|---|
| 1-3 day production (FAQ) / 3-5 day production (homepage) | FAQ + homepage | Latex print + minimal finishing supports fast turnaround |
| UV-resistant | FAQ | HP Latex print + DreamScape spec from B7 supports UV resistance |
| Scratch-resistant | FAQ | DreamScape Type II spec from B7 supports |
| Washable | FAQ + Material Finishes section | DreamScape spec from B7 |
| Strippable removal | FAQ | Both peel-and-stick and non-woven supported per substrate spec |
| Eco-friendly inks | Homepage | HP Latex inks documented eco-friendly |
| Non-toxic materials | Material Finishes section | DreamScape NSF-342 + CA 01350 + LEED v4 + phthalate-free + Prop 65 documented in B7 commercial-vinyl-wallcovering entry; verify non-woven Terralon equivalent claims with Stan |
| Suitable for painted walls + smooth drywall | FAQ | DreamScape Arch Spec documents wall surface requirements |
| NOT suitable for textured / highly porous surfaces | FAQ | DreamScape Arch Spec documents wall surface requirements |
| Commercial-grade materials | Monstera Beach product page | Underlying substrate is commercial-spec wallcovering |
| Withstands high-UV exposure and coastal humidity | Monstera Beach product page | HP Latex + DreamScape spec supports |

---

## SME items raised by P6

🔴 **CRITICAL — Stan**:
1. **Which specific peel-and-stick substrate does HONBLUE stock for shop.honblue.com Peel & Stick Suede?** Likely DreamScape Suede or PhotoTex equivalent; verify
2. **Which specific peel-and-stick substrate does HONBLUE stock for shop.honblue.com Peel & Stick Fabric?** Likely DreamScape Fabric variant or equivalent; verify
3. **Which specific non-woven substrate does HONBLUE stock for shop.honblue.com Paste the Wall Suede?** Likely DreamScape Terralon Suede or equivalent; verify
4. **Which specific non-woven substrate does HONBLUE stock for shop.honblue.com Paste the Wall Canvas?** Likely DreamScape Terralon Canvas or equivalent; verify

🟡 **Stan / Production**:
5. Confirm HONBLUE Caldera profile names for each of the 4 B2C material variants
6. Confirm whether HONBLUE has separate / common stocking pattern for the 4 B2C material variants
7. Confirm shop.honblue.com production turnaround claim — 1-3 days (FAQ) vs 3-5 days (homepage). Real production lead time?
8. Confirm whether shop.honblue.com sample orders are produced on the SAME substrate / ink as full orders (FAQ claims yes; verify operationally)

🟡 **Sales / Trade Partners**:
9. Trade discount structure for interior designers / architects / contractors using shop.honblue.com
10. Hand-off process for trade customer who needs LARGER scope than shop.honblue.com supports (e.g., wants premium commercial wallcovering not on B2C catalog → routes to wallpaper-b2b)

🟡 **Marketing / Design**:
11. Design Partners program structure (artist licensing)
12. Process for adding new local artist collections

---

## Trade-to-B2B hand-off bridge

shop.honblue.com offers trade discount but limits customer to peel-and-stick + non-woven. Some trade customers will need:

- **Type II vinyl wallcovering** (`commercial-vinyl-wallcovering`) for hospitality high-traffic
- **Walltalkers dry-erase** (`koroseal-walltalkers-wallcovering`) for conference / training spaces
- **Wall Armor protective coating** (`clearshield-wall-armor`) for stain / scratch / abrasion in commercial public areas
- **Antimicrobial wallcovering** (`antimicrobial-wallcovering`) for healthcare

The B2C → B2B trade upsell path is: trade customer browses shop.honblue.com, hits a need beyond peel-and-stick / non-woven, contacts HONBLUE Trade Partner team → routes to `wallpaper-b2b` product entry with full B7 wallcovering family + Roman adhesives + Marabu StarLam / ClearShield Wall Armor options.

This is the SAME `wallpaper-b2b` product entry refreshed in P1-1 — no separate B2B-only knowledge needed.

---

## Notes and history

Authored 2026-05-29 (P6 batch, Henry directive). Sources: web fetch of shop.honblue.com home / FAQ / Customize / Monstera Beach product page on 2026-05-29.

**Action items:**

1. Stan: confirm the 4 material-variant substrate mappings (CRITICAL — without confirmation, production pipeline can't actually route Shopify orders to correct stocked substrate)
2. Production: document Caldera profile per B2C material variant
3. Trade Partners: document trade discount structure + B2C → B2B upsell process
4. Marketing: keep collection / SKU additions visible to production team via the design library
5. Iterate this mapping doc as shop.honblue.com adds material variants / size options / collections
