# Substrate + Finishing/Hardware Review by Product Group

LFG-expert pass cross-referencing each product's `eligible_substrates` and `typical_compositions` against the actual substrate inventory (`substrates/` folder + `_spec-sheet-inventory.md`) and the finishing / hardware options (`workflows/`, `labor/`, install dimensions). Recommends per-product substrate sets organized by tier, plus the finishing and hardware options that are actually relevant.

**Purpose:** drives sub-batch 28 KB-authoring corrections + feeds SME validation queue.

**Authored:** 2026-06-01

---

## Cross-cutting findings

Before the per-group review, three patterns visible across all 32 LFG products:

1. **`eligible_substrates` lists are systematically too narrow.** They should be a *superset* of what `typical_compositions` actually uses (the intake should never offer fewer substrates than the rep is already composing with). Today most products have FEWER substrates in `eligible_substrates` than in their compositions. Floor-graphic is the worst case (3 vs. 11). Mostly the fix is bringing the existing-but-missing substrate IDs back into the eligible list with appropriate tier tags.

2. **14 substrate IDs in `eligible_substrates` don't resolve to entries in `substrates/`** — most are alias-rename problems (`coroplast` → `corrugated-polypropylene`, `pvc-sintra` → `pvc-sheet`, `acm-dibond` → `aluminum-composite-material`, `13oz-scrim-banner` → `scrim-banner`, etc.). True authoring gaps are `canvas`, `dreamscape-suede`, possibly `e-panel`.

3. **Substrate-tier coverage is uneven.** Many products only offer "standard" — missing budget alternatives for cost-conscious buyers and premium/specialty alternatives for architectural / hospitality projects. This is the customer-facing impact: a rep can't easily offer a cheaper or more luxurious swap mid-quote.

**Inventory grounding (from `_spec-sheet-inventory.md`):** HONBLUE has documented vendor relationships and spec sheets for everything in `substrates/` folder. The "is it stocked TODAY at HONBLUE?" question is Stan-territory (SME log carries that). For this review, an substrate listed as available means "HONBLUE has a vendor relationship + spec backing"; tier assignments reflect industry-standard cost positioning.

**Substrate-tier legend:**
- **Budget** — cheapest functional option; short service life or commodity
- **Standard** — HONBLUE's default workhorse for the product (most quotes land here)
- **Premium** — durability / aesthetic upgrade; architectural / hospitality positioning
- **Specialty** — purpose-built variant (anti-graffiti, reflective, UL-rated, etc.); use-case-driven

---

## 1. Banners (5 products: banner-vinyl, banner-mesh, banner-fabric, barricade-graphic, building-wrap)

### Substrate recommendations

| Substrate | Budget | Standard | Premium | Specialty | Use-case driver |
|---|:-:|:-:|:-:|:-:|---|
| `scrim-banner` (13oz UltraFlex UltimaPro) | | ✓ | | | Banner default; most quotes |
| `blockout-banner` (15oz UltraBlockout Pro / 18oz / 2037 polypropylene) | | ✓ | | | Two-sided print; opacity required |
| `mesh-banner` (UltraFlex Strip Mesh Pro LTX) | | ✓ | | | Outdoor wind-load; building wrap |
| `fabric-seg-banner` | | | ✓ | | SEG / tradeshow / clean indoor look |
| `ultraflex-vulite-pro` (need entry) | | | ✓ | | Backlit banner |
| `3m-barricade-vinyl` | | | | ✓ | Construction-period; barricade-graphic only |
| `corrugated-polypropylene` | ✓ | | | | Rigid barricade alternative |

### Per-product specifics

- **banner-vinyl**: current eligible (`scrim-banner`, `blockout-banner`) is correct but minimal — add `fabric-seg-banner` as premium for high-end indoor work and `ultraflex-vulite-pro` for backlit applications.
- **banner-mesh**: current eligible (`mesh-banner`) is correct; this is a single-substrate product by design (mesh-only).
- **banner-fabric**: current eligible (`fabric-seg-banner`) is correct; single-substrate by design.
- **barricade-graphic**: current eligible 4 substrates is sensible. The actual compositions also use `3m-barricade-vinyl` (specialty) and `pvc-sheet` (used as rigid barricade backing) — add both. Add `3m-8519-laminate` for protected outdoor variant.
- **building-wrap**: current eligible 3 is correct. Add `ultraflex-frontlit` (specialty) for illuminated building-wrap work.

### Finishing / workflow

| Step | Default | Alternatives | When |
|---|---|---|---|
| Print | HP Latex L360 | Canon Colorado (lower throughput) | Latex is the banner default |
| Lamination | None (raw banner) | cold-roll matte/luster overlam | Outdoor 6mo+ life only |
| Cut | Zünd through-cut or shear | Knife trim at the press | Shear for straight edges; Zünd for shaped |
| Edge finishing | Hem + grommets (every 24-36") | Pole pocket (top/bottom), wind slits, sewn edge w/ webbing | Pole pocket for fence/scaffold banners; wind slits for sustained-wind outdoor |
| White-ink | N/A | Yes for blockout-banner double-sided | Only when graphic shows on both sides |

### Hardware / mounting

| Method | Use case | Notes |
|---|---|---|
| Grommets + bungee/zip-tie | Standard outdoor / fence-line | Default; #2 brass grommets every 24-36" |
| Pole pocket (sewn) | Pole-mount or scaffold | Top + bottom; specify 3" or 4" pocket |
| Banner brackets | Storefront / wall-mounted | Often customer-supplied |
| Tab-locks / wind clips | High-wind outdoor | Hawaii trade-wind specific |
| H-stake / sign-post bracket | Yard / temporary outdoor | Barricade-graphic alt |
| Webbing reinforcement | Building wrap / oversize | Sewn perimeter for large-format wind load |
| 3M Barricade Vinyl adhesive | Construction-period barricade | Direct-mount to clean concrete/plywood |

**Install scope:** banner-vinyl / mesh / fabric → `interior_office`, `interior_retail`, `exterior_at_grade`. Building-wrap → `exterior_elevated` with scaffold coord. Barricade-graphic → `interior_industrial` (construction-period) or `exterior_at_grade`.

---

## 2. Rigid signs (4 products: flat-sign, rigid-board-print, yard-sign, a-frame-sign)

### Substrate recommendations

| Substrate | Budget | Standard | Premium | Specialty | Use-case driver |
|---|:-:|:-:|:-:|:-:|---|
| `corrugated-polypropylene` (Coroplast / Cor-X) | ✓ | | | | Yard signs, temporary, real estate |
| `foam-board` (FOMECOR, Gator) | ✓ | | | | Indoor short-term, presentation |
| `honeycomb-paperboard` (Falconboard) | | ✓ | | | Eco-positioning; LEED-friendly |
| `pvc-sheet` (Celtec / Sintra) | | ✓ | | | Workhorse indoor/sheltered outdoor |
| `aluminum-composite-material` (Dibond / E-Panel) | | ✓ | | | Outdoor permanent; the default for flat-sign |
| `acrylic-sheet` (Plexiglas / OPTIX / ACRYLITE) | | | ✓ | | Premium architectural; backlit-capable |
| `polycarbonate` (Lexan 9034) | | | ✓ | | Impact resistance; UL-rated |
| `aluminum-sheet` | | | ✓ | | Heavy-duty permanent exterior |
| `wood-substrate` (Baltic Birch Sveza) | | | | ✓ | Hospitality / specialty branded |
| `plasticade-a-frame-sign-holder` | | ✓ | | | A-frame hardware host |

### Per-product specifics

- **flat-sign**: eligible_substrates lists ACM twice — deduplicate. All 9 substrates above are appropriate. Add `3m-ij40` (print-on-rigid via flatbed) + `3m-8519-laminate` as composition substrates (already in compositions, missing from eligible).
- **rigid-board-print**: master product; same substrate set as flat-sign. Has the duplicate ACM bug — fix.
- **yard-sign**: current eligible (corrugated-polypropylene, foam-board, pvc-sheet) is correct. Most quotes are Coroplast; foam-board is indoor-only; PVC is the premium-yard-sign-tier. Could add `aluminum-composite-material` for premium real estate brokerage signs (durable through multiple listings).
- **a-frame-sign**: eligible should include `corrugated-polypropylene`, `pvc-sheet` (insert blank tiers) AND `plasticade-a-frame-sign-holder` (hardware host) + `aluminum-sheet` (premium aluminum A-frame). Current eligible misses Plasticade despite it being in compositions.

### Finishing / workflow

| Step | Default | Alternatives | When |
|---|---|---|---|
| Print | HP R2000 flatbed (direct print) | Latex print on vinyl + mount-rigid-to-substrate | Direct flatbed for ACM/PVC/foam/acrylic; mount workflow for short runs or specific substrate needs |
| Cut | Zünd through-cut | CNC router (acrylic edge work, wood, polycarbonate over 0.25"); shear | Zünd for ≤6mm rigid; CNC for thicker/precision edge |
| Lamination | None for direct-print | 3M 8519/8520 overlam for outdoor durability | Anti-graffiti `3m-8991` for high-touch outdoor |
| White-ink | Required for translucent substrates (acrylic backlit, polycarbonate) | N/A on opaque rigid | white-ink-printing.md workflow |
| Subsurface | Required for acrylic premium / face-mount | N/A elsewhere | subsurface-print.md workflow |
| Edge finishing | None / shear edge | Flame-polish (acrylic premium), edge-paint (ACM), bullnose router | Flame-polish for premium acrylic only |
| Mount-rigid-to-substrate | Optional | Used when print path is roll vinyl + mount | mount-rigid-to-substrate.md workflow |

### Hardware / mounting

| Method | Standard for | Notes |
|---|---|---|
| H-wire stake | Yard sign on Coroplast | #11 or #9 gauge, 30" for HI trade-wind |
| Standoff (1/2" - 1") | Acrylic / ACM premium wall flat-sign | Through-bolt; brushed aluminum or stainless |
| French cleat / Z-clip | Flat-sign concealed wall mount | Hidden mounting; standard for hospitality |
| Direct adhesive (VHB) | Foam board, lightweight indoor | 3M 4910 VHB or equiv |
| Mechanical fastener (screws into wall) | Workhorse ACM exterior | #10 with rubber washer; pre-drilled |
| Sign-post bracket | Aluminum sign permanent post-mount | Square or round post; bracket varies |
| A-frame hardware (Plasticade Signicade Deluxe / MDX / Simpo II) | A-frame sign | Bundled with Coroplast or aluminum insert |
| Ballast (sand bag / water-fill) | Outdoor A-frame in Hawaii trade winds | Required for exterior; max-recommended weight |

**Install scope:** flat-sign indoor → `interior_office/retail`. Flat-sign outdoor → `exterior_at_grade` (sheltered) or `exterior_elevated` (channel-set / monument). Yard sign → `exterior_at_grade`, H-stake mounting. A-frame → `exterior_at_grade`, freestanding with ballast.

---

## 3. Dimensional signs (1 product: dimensional-letters)

### Substrate recommendations

| Substrate | Budget | Standard | Premium | Specialty | Use-case driver |
|---|:-:|:-:|:-:|:-:|---|
| `pvc-sheet` (Celtec, 0.5" / 0.75" / 1") | ✓ | | | | Entry-tier interior dimensional |
| `acrylic-sheet` (cast, 0.5" / 1") | | ✓ | | | Standard premium interior |
| `aluminum-composite-material` (3mm/4mm/6mm) | | ✓ | | | Exterior dimensional |
| `aluminum-sheet` (flat-cut) | | | ✓ | | Heavy-duty permanent |
| `wood-substrate` (Sveza) | | | | ✓ | Hospitality / specialty |
| Foam (HDU / sign foam) | | | | ✓ | Sculpted dimensional (need new entry?) |
| `3m-3635` Light Management Film | | | | ✓ | Backlit channel face (when illuminated variant) |

### Substrate corrections

- Current eligible (5 substrates) covers the main set; add HDU/sign foam if HONBLUE does sculpted work (Stan SME).

### Finishing / workflow

| Step | Default | Alternatives | When |
|---|---|---|---|
| Fabrication | CNC router cut | Laser cut (acrylic), waterjet (thick aluminum) | CNC handles most |
| Edge finishing | Bullnose router + sand | Flame-polish (acrylic), edge-paint matched to face | Premium = flame-polish for acrylic |
| Surface | Raw / sanded | Painted (Sherwin-Williams), face-applied vinyl, gold leaf | Match brand specs |
| Lamination | None for letters | 3M 7125/7725 face-applied for color | Cut-vinyl logos on dimensional |
| Mount fabrication | Threaded studs / pins | Magnetic backers (T3VersaFrame compatible), VHB | Stud-mount for permanent; VHB for interior only |

### Hardware / mounting

| Method | Standard for | Notes |
|---|---|---|
| Pin / stud mount | Permanent flush dimensional | Pre-drilled wall, threaded studs into letter back |
| Stud + standoff (halo-lit setup) | Halo-illuminated dimensional | 1.5" - 2" standoff |
| VHB tape (3M 4910) | Interior only / temporary | NOT for exterior |
| Channel-letter mounting (raceway / flush / halo) | Illuminated dimensional → see backlit-signage | Different product but same mount family |
| Cleat-mount panel | Large dimensional letters as a panel-set | When letters are pre-assembled on a backing panel |

**Install scope:** Interior → `interior_office/retail`, mostly pin or VHB. Exterior → `exterior_at_grade` (lobby exterior) to `exterior_elevated` (high-wall building ID). Halo-lit adds electrical scope modifier.

---

## 4. Illuminated signs (1 product: backlit-signage)

### Substrate recommendations

| Substrate | Budget | Standard | Premium | Specialty | Use-case driver |
|---|:-:|:-:|:-:|:-:|---|
| `3m-ij40` (printed backlit film) | ✓ | | | | Light box face — frontlit/backlit |
| `acrylic-sheet` (1/4" - 1/2", white opal or clear) | | ✓ | | | Light box body / channel face |
| `3m-3635` Light Management Film series | | | ✓ | | Premium channel face (LEF / Day-Night / Dual-Colour) |
| `3m-3630` Scotchcal Translucent | | ✓ | | | Cut-vinyl color on translucent face |
| `3m-3662` Envision exterior translucent | | | ✓ | | Exterior backlit; phthalate-free MCS-compatible |
| `aluminum-sheet` (channel letter returns) | | ✓ | | | Channel letter fabrication |
| `polycarbonate` (Lexan 9034) | | | ✓ | | Impact-resistant face; UL-rated |
| `3m-ij8150-clearview` | | | ✓ | | Backlit window/POP graphics |
| `fabric-seg-banner` | | | ✓ | | Backlit SEG light box (modern soft-signage) |

### Substrate corrections

- Current eligible (4) is missing `3m-3635` (light management film — the premium backlit face stock), `3m-3630` (translucent cut vinyl), `3m-ij8150-clearview`, `fabric-seg-banner` for backlit-SEG variant. All of these ARE in compositions but missing from eligible.

### Finishing / workflow

| Step | Default | Alternatives | When |
|---|---|---|---|
| Print | Latex on vinyl | UV-gel Canon Colorado for translucents | Some translucents require specific RIP profiles |
| Channel-letter construction | Aluminum returns + acrylic face + LED modules | All-aluminum returns with backlit channel | Backlit-signage product fabrication path |
| Light box body | Aluminum extrusion frame + fabric SEG OR acrylic light box | Pre-engineered light box from vendor | Vendor varies by size |
| LED modules + power supply | LED module sourcing (Stan SME) | N/A | All backlit/illuminated |
| Lamination | Generally none on translucent face | 3M 8519 for cut-vinyl-on-translucent | Protect cut vinyl applied to a 3630/3635 base |

### Hardware / mounting

| Method | Standard for | Notes |
|---|---|---|
| Channel-letter raceway (face-mount with raceway box) | Storefront channel letter standard | Houses transformer, simplifies install |
| Flush-mount channel letters | Each letter individually mounted | Premium aesthetic; no raceway visible |
| Halo-lit standoff mount | Halo-lit dimensional | 1.5" - 2" standoff with rear-lit LED |
| Light box bracket | Wall-mounted light box | Cantilevered or flush |
| Pylon / monument mount | Site signage | Free-standing structure |

**Install scope:** `exterior_elevated` (most building ID) or `interior_retail`. Adds `electrical_scope` modifier always — coordinate with licensed electrician. `structural_engineering` for large pylon/monument.

---

## 5. ADA + wayfinding (2 products: ada-signage, wayfinding-system)

### Substrate recommendations

| Substrate | Budget | Standard | Premium | Specialty | Use-case driver |
|---|:-:|:-:|:-:|:-:|---|
| `pvc-sheet` (1/8" with raster Braille) | ✓ | | | | Entry-tier ADA; raster-Braille production |
| `acrylic-sheet` (1/8" - 1/4") | | ✓ | | | Standard ADA architectural |
| `aluminum-composite-material` (3mm) | | ✓ | | | Wayfinding standard panels |
| `aluminum-sheet` (Vista System curved profile) | | | ✓ | | Vista wayfinding partner; modular |
| Photopolymer (room-sign blank) | | | ✓ | | Tactile ADA photopolymer fabrication (Stan SME on capability) |
| `3m-di-noc` (architectural finish overlay) | | | | ✓ | Wood-grain / stone wayfinding finishes |
| `3m-ij40` (printed graphic overlay) | | ✓ | | | Printed face on ACM/aluminum wayfinding |

### Substrate corrections

- ada-signage current eligible (3 substrates) is correct for the production-mode-in-house path. Add photopolymer if HONBLUE has in-house photopolymer (Stan SME — currently a confidence-cap blocker).
- wayfinding-system current eligible (4) is correct. Compositions also use `3m-di-noc` and `3m-ij40` — add both as specialty/standard surface overlays.

### Finishing / workflow

| Step | Default | Alternatives | When |
|---|---|---|---|
| ADA tactile fabrication | Raster Braille (1/4" steel ball pressed into PVC) | Photopolymer (premium) | Raster = budget; photopolymer = premium architectural |
| Tactile copy | Sandblast-textured 1/32" raised | Engraved + paint-fill | Sandblast is industry-standard |
| Cut | Zünd through-cut + CNC | Laser for acrylic edge | Most ADA on Zünd |
| Surface | Face-applied vinyl color | Subsurface print on acrylic | Code-compliance: matte finish, contrast |
| Engraving | Rotary engraving for nameplates / strips | Laser engrave for premium | rotary-engraving.md workflow |
| Vista System assembly | Insert-print into curved aluminum profile | Custom flat-sign approach | Vista is the modular partner path |

### Hardware / mounting

| Method | Standard for | Notes |
|---|---|---|
| VHB tape (3M 4910) | ADA room signs to gypsum wall | Standard interior; 9-12" baseline below ceiling, 48-60" centerline |
| Sign-post bracket | Wayfinding exterior on existing post | |
| Pylon / monument base | Wayfinding directional (parking lot) | Concrete base or in-ground |
| Vista System modular frame | Vista wayfinding partner | Aluminum profile system, slide-in graphics |
| French cleat | Large wayfinding panel | Concealed mount |
| Threaded stud (into masonry / metal) | Permanent wayfinding | Tapcon or anchor + stud |

**Install scope:** `interior_office/retail` (most), `exterior_at_grade` (wayfinding exterior). Adds `multi_vendor_coordination` on campus / TI projects.

---

## 6. Vehicle graphics (3 products: fleet-wrap, vehicle-decal, kiosk-wrap)

### Substrate recommendations

| Substrate | Budget | Standard | Premium | Specialty | Use-case driver |
|---|:-:|:-:|:-:|:-:|---|
| `3m-ij35` (calendered) | ✓ | | | | Budget short-term decals |
| `3m-ij40` (Comply 40C) | | ✓ | | | Standard fleet workhorse; 5-yr |
| `3m-ij48c` (mid-tier calendered) | | ✓ | | | Mid-tier between IJ40 and IJ180 |
| `3m-ij180cv3` (cast, Comply v3) | | | ✓ | | Premium MCS-warranted; 7-12 yr |
| `3m-envision-lx480mc` (non-PVC cast) | | | ✓ | | Premium phthalate-free; LEED |
| `3m-ij180mc-10ur` (cast ultra-removable) | | | | ✓ | Short-term wraps; ATM / equipment |
| `3m-1080` Wrap Film (color change) | | | | ✓ | Color-change personal/aftermarket |
| `3m-680cr` reflective | | | | ✓ | School bus / emergency / utility |
| `3m-7125` Scotchcal opaque cut vinyl | | | | ✓ | Spot graphics / decals |
| `3m-7725` Scotchcal opaque cut vinyl | | | | ✓ | Spot graphics / lettering |
| `3m-8170-perforated-window` | | | | ✓ | Rear window perforated graphic |
| `magnetic-sheet` | ✓ | | | | Removable magnetic vehicle sign |
| `3m-primer-94` | | | | ✓ | Adhesion primer for marine-adjacent / textured |

### Substrate corrections

- fleet-wrap eligible (5) is good but misses `3m-1080` (color change), `3m-680cr` (reflective), `3m-primer-94` (which are in compositions). Add as specialty.
- vehicle-decal eligible (3) is too narrow — add `3m-7125`, `3m-7725` (in compositions), `3m-8170-perforated-window` (rear window), `magnetic-sheet`.
- kiosk-wrap eligible (5) is correct — kiosk is essentially fleet-wrap substrate set on non-vehicle.

### Finishing / workflow

| Step | Default | Alternatives | When |
|---|---|---|---|
| Print | HP Latex L360 | Canon Colorado UV-gel | Latex is fleet default |
| Lamination | 3M 8518/8519 cold-roll overlam (paired MCS) | 3M 8520 matte | MCS warranty requires paired components |
| Cut | Zünd contour-cut for shaped decals | Kiss-cut for sticker sheets | Plotter cuts for spot vinyl |
| Specialty | White-ink, perforated window, primer | Heat-shrink (vehicle compound curves) | Primer 94 for marine-adjacent / rivets / textured |

### Hardware / mounting

| Method | Standard for | Notes |
|---|---|---|
| Direct adhesive (vinyl) | All vehicle vinyl | Heat-activated for compound curves |
| Magnetic backer | Magnetic vehicle sign | Removable; for small business |
| Mechanical (rivets show through) | Industrial equipment wraps | Some industrial substrates |
| Velcro / hook-and-loop | Removable banners on vehicles | Less common |

**Install scope:** `vehicle` (always). Add `multi_vendor_coordination` for fleet rollouts. Some fleet work runs `after_hours` to keep vehicles in service.

---

## 7. Wall graphics + coverings (6 products: wall-graphic, wallpaper-b2b, acoustic-panel, dry-erase-wall-system, wall-protection-coating, wall-art-poster-print)

Largest and most varied L1 group. Splitting per product.

### 7a. wall-graphic — printed wall vinyl

| Substrate | Budget | Standard | Premium | Specialty | Use-case driver |
|---|:-:|:-:|:-:|:-:|---|
| `3m-ij35` | ✓ | | | | Short-term / removable wall vinyl |
| `3m-ij40` | | ✓ | | | Workhorse wall vinyl |
| `3m-ij180cv3` | | | ✓ | | Premium long-term wall |
| `3m-ij180mc-10ur` | | | ✓ | | Repositionable / removable premium |
| `3m-envision-lx480mc` | | | ✓ | | Phthalate-free LEED |
| `3m-ij8624` textured-wall film + Applicator Tools | | | | ✓ | Textured / brick / concrete walls |
| `3m-di-noc` architectural finishes | | | | ✓ | Wood-grain / stone / metal architectural |
| `peel-and-stick-wallcovering` (Photo Tex etc.) | ✓ | | | | DIY-friendly / removable |

Current eligible (5) covers the printed vinyl range. Add `3m-ij8624` (textured wall — already in compositions) and `3m-di-noc` (architectural overlay — already in compositions).

### 7b. wallpaper-b2b — commercial wallcovering

| Substrate | Budget | Standard | Premium | Specialty | Use-case driver |
|---|:-:|:-:|:-:|:-:|---|
| `commercial-vinyl-wallcovering` (DreamScape Type II) | | ✓ | | | Standard hospitality / commercial |
| `commercial-vinyl-wallcovering` 20oz (heavy commercial) | | | ✓ | | High-traffic hospitality |
| `non-woven-wallcovering` (DreamScape Terralon) | | | ✓ | | Premium non-PVC; LEED |
| `peel-and-stick-wallcovering` | ✓ | | | | DIY tier (overlaps wall-graphic) |
| `textile-wallcovering` (Phillip Jeffries / Maharam / Holly Hunt) | | | | ✓ | High-end hospitality / executive |
| `antimicrobial-wallcovering` (BioPruf / Sym-Tex) | | | | ✓ | Healthcare-spec |
| DreamScape Suede (specialty texture) | | | | ✓ | Hospitality / spa aesthetic |
| `koroseal-walltalkers-wallcovering` (dry-erase variant) | | | | ✓ | Cross-listed with dry-erase-wall-system |

Current eligible (5) covers the family. Add DreamScape Suede if HONBLUE stocks (likely yes per ICP work).

### 7c. acoustic-panel

| Substrate | Standard | Specialty | Notes |
|---|:-:|:-:|---|
| `polysorb-acoustic-panel` (1/2" / 1") | ✓ | | PET fiber acoustic — the only stocked substrate |
| `3m-ij40` printed graphic wrap on PET fiber | | ✓ | Graphic-wrap composition |
| `fabric-seg-banner` graphic-wrap | | ✓ | Premium acoustic graphic |

Current eligible (1) is too narrow — add `3m-ij40` (graphic-wrap, in compositions) and `fabric-seg-banner` for premium-wrapped variant.

### 7d. dry-erase-wall-system

| Substrate | Budget | Standard | Premium | Specialty | Use-case driver |
|---|:-:|:-:|:-:|:-:|---|
| `hb-dry-erase-vinyl` (FDC promotional) | ✓ | | | | Budget dry-erase film |
| `koroseal-walltalkers-wallcovering` (Project-Rite / Matte-Rite / Mag-Rite) | | ✓ | | | Premium commercial; 10-yr warranty (with ≥3-yr installer roster) |
| `seal-write-dry-erase-laminate` | | | ✓ | | Conversion overlay on existing wall graphic |

Current eligible has Walltalkers listed twice — deduplicate. Add `hb-dry-erase-vinyl` (in compositions, missing from eligible).

### 7e. wall-protection-coating

| Substrate | Budget | Standard | Premium | Specialty | Use-case driver |
|---|:-:|:-:|:-:|:-:|---|
| `clearshield-wall-armor` (liquid coat) | | ✓ | | | Type II Certified protective overcoat |
| `3m-8991-protection-film` (anti-graffiti hardcoat) | | | ✓ | | Anti-graffiti film (sacrificial layer) |
| `3m-8993-protection-film` | | | ✓ | | Anti-graffiti variant — verify if stocked |

Current eligible (2) is correct. The substrates "being protected" (`commercial-vinyl-wallcovering`, `non-woven-wallcovering`, `peel-and-stick-wallcovering`) are in compositions — these don't belong in `eligible_substrates` (they're targets of the protection, not the protection itself), so the current state is right.

### 7f. wall-art-poster-print

| Substrate | Budget | Standard | Premium | Specialty | Use-case driver |
|---|:-:|:-:|:-:|:-:|---|
| `artist-photo-paper` (gloss / matte) | | ✓ | | | Fine art / giclée standard |
| `3m-ij40` printed wall vinyl | ✓ | | | | Adhesive-back poster |
| `acrylic-sheet` face-mount (1/4" or 3/8") | | | ✓ | | Premium face-mount; subsurface print |
| `aluminum-composite-material` backed | | | ✓ | | ACM-backed photo print |
| Canvas (need entry) | | ✓ | | | Canvas wrap / gallery; gap in inventory |
| DreamScape Suede (need entry as substrate) | | | | ✓ | Suede photo wall |
| `commercial-vinyl-wallcovering` (printed wallcovering art) | | ✓ | | | Mural-style applied print |

Current eligible has artist-photo-paper twice — deduplicate. Add `acrylic-sheet`, `aluminum-composite-material`, canvas (new), DreamScape Suede.

### Finishing / workflow (wall graphics + coverings cross-cutting)

| Step | Default | Alternatives | When |
|---|---|---|---|
| Print | HP Latex L360 | Canon Colorado UV-gel | Latex for most wall vinyl + wallcovering |
| Eco-solvent print | Specialty | For artist-photo-paper / fine art | wall-art-poster-print premium |
| Lamination | 3M 8519/8520 for vinyl outdoor | Liquid-coat (StarLam Roll-to-Roll for Wall Armor) | Heat-set (SEAL Print Guard) for wall vinyl outdoor permanent |
| Subsurface | Required for face-mount acrylic | N/A elsewhere | wall-art-poster-print premium |
| Cut | Zünd through-cut for installed sheets | Plotter for cut letters | |
| Wallcovering install | Paste-applied (Roman PRO-880 / PRO-838 / PRO-999) | Self-adhesive (peel-and-stick); textile-specific install | Per-product spec sheet |
| ClearShield Wall Armor application | Marabu StarLam Roll-to-Roll (Type II Certified) | Manual + HVLP gun (non-certified) | Type II vs non-certified per Henry's SME blocker |

### Hardware / mounting (wall graphics + coverings)

| Method | Standard for | Notes |
|---|---|---|
| Direct adhesive (vinyl IJ-series) | All printed wall vinyl | Heat-activated for textured walls |
| Paste-applied | Commercial wallcovering | Roman PRO-880 / PRO-838 strippable; 6-week cure for clean removal |
| Self-adhesive (peel-and-stick) | DIY / temporary wallcovering | Removable; positioning-friendly |
| Z-clip / impalement clip | Acoustic panel | Concealed mount |
| Frame mount (stretched) | Acoustic panel premium | Custom frame |
| Standoff | Face-mount acrylic wall art | 1/2" - 1" standoff; brushed aluminum |
| French cleat | Large rigid-backed wall art | ACM-backed photo prints |

**Install scope:** Mostly `interior_office/retail/industrial`. Healthcare = `interior_clinical` with `infection_control` modifier. ClearShield exterior wall = `exterior_at_grade` with liquid-coat workflow. Multi-room hospitality = `multi_vendor_coordination`.

---

## 8. Window graphics (1 product: window-graphic)

### Substrate recommendations

| Substrate | Budget | Standard | Premium | Specialty | Use-case driver |
|---|:-:|:-:|:-:|:-:|---|
| `3m-ij40` (window-applied vinyl) | ✓ | | | | Budget window cling / promotional |
| `3m-8170-perforated-window` | | ✓ | | | One-way perforated standard |
| `3m-ij8150-clearview` | | | ✓ | | High-visibility clear-view |
| `3m-fasara-glass-finishes` | | | ✓ | | Decorative frosted / etched look |
| `flexcon-6180-window-system` two-part | | | | ✓ | Two-sided window graphic (interior + exterior visible) |
| `flexcon-jetbond-uvj210` | | | | ✓ | UV-curable single-part window |
| `3m-3635` light management film | | | | ✓ | Backlit window (Day-Night / LEF) |

Current eligible (4) misses FLEXcon two-part (in compositions) and FLEXcon JETbond (in compositions). Add both.

### Finishing / workflow

| Step | Default | Alternatives | When |
|---|---|---|---|
| Print | HP Latex L360 | Canon Colorado UV-gel | Latex for most |
| White-ink | Required for ClearView + perforated reverse-view | N/A standard | white-ink-printing.md workflow |
| Subsurface | Specialty | For FLEXcon two-part window | subsurface-print.md workflow |
| Cut | Zünd contour-cut (shaped) | Knife-trim (rectangular) | |
| Application | Squeegee + wet-application (Fasara); dry for vinyl | Heat for adhesion | Fasara wet-application needs specific install protocol |

### Hardware / mounting

| Method | Standard for | Notes |
|---|---|---|
| Direct adhesive (vinyl) | All vinyl window graphics | Squeegee install; air-egress channels |
| Wet-application (Fasara, slip solution) | Fasara frosted/decorative | Different install discipline |
| Static cling | Promotional, removable | Adhesive-free; lower-tier |
| Interior-mount removable | FLEXcon two-part system | Removable from glass side, permanent print side |

**Install scope:** Interior or exterior glass; `interior_office/retail` standard. Multi-story commercial = `exterior_elevated` (curtain wall — possibly with lift). High-traffic retail = `after_hours` for install.

---

## 9. Floor graphics (1 product: floor-graphic)

### Substrate recommendations

| Substrate | Budget | Standard | Premium | Specialty | Use-case driver |
|---|:-:|:-:|:-:|:-:|---|
| `3m-ij40` (print film) | ✓ | | | | Budget event-floor / short-term |
| `3m-ij180cv3` (print film, MCS warranty) | | ✓ | | | Standard floor — durable |
| `3m-envision-lx480mc` | | ✓ | | | Phthalate-free LEED |
| `3m-3645-floor-laminate` (luster, UL410-rated) | | ✓ | | | MCS-paired floor laminate |
| `3m-3647-matte-floor-laminate` | | ✓ | | | Matte MCS-paired variant |
| `drytac-polar-grip` print film | | | ✓ | | Drytac premium print film |
| `drytac-protac-floortex-200` (paired laminate) | | | ✓ | | Pairs with Polar Grip for 12-mo durability |
| `drytac-protac-emerytex` (emery-textured premium) | | | ✓ | | Premium slip-resistant |
| `legacy-floorguard-laminate` (FDA-compliant) | | | | ✓ | Food-contact applications |
| `legacy-polycarb-laminate` | | | ✓ | | Polycarb premium |
| `seal-print-shield-pressure-sensitive-laminate` | | ✓ | | | SEAL PS variant |
| `seal-print-guard-heat-set-laminate` | | | | ✓ | SEAL heat-set (requires heated roller) |
| `jessup-matador-floor-mat` (event floor mat) | | | | ✓ | Event / car dealer mat — REVERSE print |

Current eligible (3) is severely undersized — 11 substrates ARE in compositions but only 3 are eligible. **Add the other 8 immediately.** This is the worst eligible_substrates gap in the catalog.

### Finishing / workflow

| Step | Default | Alternatives | When |
|---|---|---|---|
| Print | HP Latex L360 on selected film | Canon Colorado | Latex default |
| Lamination | Paired floor laminate (3M MCS, Drytac, Legacy) | Heat-set (SEAL) | **NEVER mix-and-match across warranty paths.** Six non-interchangeable paths. |
| Slip-rating | UL410 (3M 3645/3647), ASTM-D-2047 (Drytac), EN 13036-4, ANSI B101.3, UL 4R14 | | Jurisdictional requirement varies |
| Cut | Zünd through-cut | Knife-trim | Most floor work is rectangular or simple-shape |

### Hardware / mounting

| Method | Standard for | Notes |
|---|---|---|
| Direct adhesive (PS laminate) | All paired-laminate floor graphics | Squeegee install onto clean floor |
| Heat-set (SEAL) | Heat-set permanent floor | Requires heated roller laminator |
| Jessup Matador (no adhesive) | Event floor mat | Gauge-weighted; reusable; placement-only |
| Floor cleaning / prep | Pre-install requirement | Customer responsibility; documentation discipline |

**Install scope:** `interior_office/retail/industrial`, often `after_hours` or `phased_rollout`. Hospitality floor = `multi_vendor_coordination` for events.

---

## 10. Stickers + labels (2 products: custom-sticker, magnetic-sign)

### Substrate recommendations

| Substrate | Budget | Standard | Premium | Specialty | Use-case driver |
|---|:-:|:-:|:-:|:-:|---|
| `3m-ij35` | ✓ | | | | Budget short-term sticker |
| `3m-ij40` | | ✓ | | | Standard custom sticker |
| `3m-ij180cv3` | | | ✓ | | Premium long-term sticker |
| `3m-ij180mc-10ur` | | | | ✓ | Removable specialty sticker |
| `3m-7125` Scotchcal opaque cut vinyl | | | | ✓ | Solid-color cut vinyl letters/logos |
| `3m-7725` Scotchcal opaque cut vinyl | | | | ✓ | Solid-color cut vinyl variant |
| `3m-8519-laminate` | | ✓ | | | Standard overlam for sticker durability |
| `magnetic-sheet` | ✓ | | | | Magnetic sign substrate (the only one for magnetic-sign) |

custom-sticker eligible (4) is good; add `3m-7125`, `3m-7725` (in compositions). magnetic-sign eligible (1) is correct (single-substrate by design).

### Finishing / workflow

| Step | Default | Alternatives | When |
|---|---|---|---|
| Print | HP Latex L360 | Canon Colorado | |
| Lamination | 3M 8519 cold-roll standard | 3M 8518/8520 | Anti-graffiti `3m-8991` for high-touch |
| Cut | Zünd contour-cut OR kiss-cut OR die-cut | Multi-up sheet kiss-cut | Most stickers: contour-cut for shaped, kiss-cut for sheets |
| Substrate (sheet) | Sheet sticker carrier | Single sticker on liner | Sheet for multi-up promo runs |

### Hardware / mounting

| Method | Standard for | Notes |
|---|---|---|
| Direct adhesive | All stickers | Customer-applied |
| Magnetic backer | Magnetic sign | Direct stick to ferrous metal |

**Install scope:** Generally customer-installed — no HONBLUE labor unless bulk install service.

---

## 11. POP + retail (2 products: pop-retail, pos-menu-signage)

### Substrate recommendations

| Substrate | Budget | Standard | Premium | Specialty | Use-case driver |
|---|:-:|:-:|:-:|:-:|---|
| `corrugated-polypropylene` | ✓ | | | | Budget POP / promo |
| `foam-board` | ✓ | | | | Indoor short-term display |
| `pvc-sheet` | | ✓ | | | Workhorse POP |
| `aluminum-composite-material` | | ✓ | | | Premium POP / menu board |
| `acrylic-sheet` | | | ✓ | | Premium displays / face-mount POS |
| `3m-ij40` (printed roll vinyl mounted) | | ✓ | | | Quick-turn POP via mount |
| `fabric-seg-banner` | | | ✓ | | SEG POP for premium retail |
| `magnetic-sheet` | ✓ | | | | Refrigerator / equipment menu (pos-menu-signage) |
| `hb-dry-erase-vinyl` | ✓ | | | | Menu board write-on surface |
| `seal-write-dry-erase-laminate` | | ✓ | | | Premium dry-erase conversion |
| `aluminum-sheet` | | | ✓ | | Heavy-duty distributor POS |

pop-retail eligible (5) is fine but missing `fabric-seg-banner`, `aluminum-sheet`, `plasticade-a-frame-sign-holder`, `seal-print-shield-pressure-sensitive-laminate` (all in compositions). pos-menu-signage eligible (5) is good; add `hb-dry-erase-vinyl`, `foam-board`, `seal-write-dry-erase-laminate` (in compositions).

### Finishing / workflow + hardware

Mostly mirrors rigid-signs (HP R2000 flatbed direct print or mount-rigid workflow; Zünd through-cut; mechanical mount, VHB tape, easel-back, SEG frame). Distributor POS = pre-engineered (Southern Glazers / Hyble) hardware that ships with the print.

**Install scope:** `interior_retail`. Counter / floor / wall / refrigerator placement.

---

## 12. Tradeshow + event (4 products: tradeshow-display, t3versaframe, event-floor-mat, step-and-repeat-backdrop)

### Substrate recommendations

| Substrate | Budget | Standard | Premium | Specialty | Use-case driver |
|---|:-:|:-:|:-:|:-:|---|
| `fabric-seg-banner` | | ✓ | | | SEG tradeshow standard |
| `scrim-banner` (13oz) | ✓ | | | | Budget tradeshow / vinyl entry |
| `blockout-banner` (15oz / 18oz) | ✓ | | | | Two-sided tradeshow blockout |
| `seal-print-guard-heat-set-laminate` | | | ✓ | | Premium heat-set tradeshow vinyl |
| `aluminum-composite-material` (3mm) | | ✓ | | | Tradeshow rigid panels / T3VersaFrame backing |
| `pvc-sheet` (3mm-6mm) | ✓ | | | | Tradeshow rigid inserts |
| `magnetic-sheet` (T3VersaFrame magnetic insert) | | ✓ | | | T3VersaFrame swap-out graphics |
| `jessup-matador-floor-mat` | | ✓ | | | Event floor mat — REVERSE print on Matador |
| `polysorb-acoustic-panel` graphic-wrapped | | | ✓ | | Branded acoustic booth wall |
| `corrugated-polypropylene` | ✓ | | | | Budget tradeshow signage |
| `acrylic-sheet` | | | ✓ | | Premium tradeshow displays |

**Per-product gaps:**
- **tradeshow-display** eligible (3) — add `seal-print-guard-heat-set-laminate`, `polysorb-acoustic-panel`, `pvc-sheet`, `scrim-banner`, `blockout-banner`.
- **t3versaframe** eligible (3) — add `acrylic-sheet`, `pvc-sheet`, `corrugated-polypropylene`, `blockout-banner` (all in compositions).
- **event-floor-mat** eligible (1) is correct — Matador is the only substrate.
- **step-and-repeat-backdrop** eligible (2) is correct; could add `blockout-banner` (heavyweight backdrop variant).

### Finishing / workflow

| Step | Default | Alternatives | When |
|---|---|---|---|
| Print | HP Latex L360 (banner / vinyl) | Dye-sublimation (SEG fabric) | **Dye-sub is the SME-blocker** — in-house or outsourced unknown |
| Lamination | Cold-roll for vinyl tradeshow | Heat-set (SEAL Print Guard) for premium | Heat-set requires heated roller laminator (SME blocker) |
| Cut | Zünd through-cut | Knife-trim / shear | |
| SEG fabric assembly | Silicone-edge sewing | Cut + bonded silicone edge | In-house or outsourced (vendor partner — Orbus / WS Display / Testrite) |
| Reverse-print | Required for Jessup Matador event mat | N/A elsewhere | Image on back; viewing through clear top |

### Hardware / mounting

| Method | Standard for | Notes |
|---|---|---|
| Retractable banner stand | Pull-up banner | Self-contained hardware |
| Pole-pocket banner stand | Tension-pole display | |
| SEG frame system (aluminum extrusion) | SEG tradeshow / step-and-repeat | Frame stays; graphics swap |
| T3VersaFrame magnetic ACM insert | T3VersaFrame proprietary | Magnetic swap; HONBLUE specialty |
| Free-standing pop-up display | Pop-up tradeshow display | Self-contained kit |
| Floor mat placement (gauge-weighted) | Jessup Matador event mat | No adhesive |

**Install scope:** Event venues; `specialty_venue`. Often `after_hours` (load-in evenings/nights). Tradeshow venues often add `multi_vendor_coordination` with event GC.

---

## 13. Services (8 products, substrate-free mostly)

Services don't carry `eligible_substrates` lists by design — they consume customer-supplied prints or compose labor + workflow + fulfillment without a substrate of their own. The `lamination-service` exception offers 3M laminates (8519/8518) to customers walking in with their own prints.

**Substrate recommendations for `lamination-service`:**
- `3m-8519-laminate` ✓ standard
- `3m-8518-laminate` ✓ standard
- `3m-8520-laminate` add — matte alternative
- `3m-8991-protection-film` add — anti-graffiti specialty
- Drytac / SEAL / Legacy laminates — add per which customers walk in with

**Substrate recommendations for `tradeshow-hardware-rental`:**
- `fabric-seg-banner` ✓ (graphics that ship with rental hardware)
- Add `aluminum-composite-material` for T3VersaFrame rental program

Other services (`install-only-service`, `installation-delivery-service`, `logo-brand-design-service`, `sign-system-design-service`, `permit-research-consultation`, `recurring-cleaning-service`) correctly have no substrates.

---

## Summary — substrate corrections to make in sub-batch 28

**Quick wins (deduplication + alias-rename):**
- Fix 4 duplicate-entry bugs: `flat-sign`, `rigid-board-print` (ACM listed twice), `dry-erase-wall-system` (Walltalkers listed twice), `wall-art-poster-print` (artist-photo-paper listed twice).
- Rename 7 alias-references to canonical IDs across all products: `coroplast` → `corrugated-polypropylene`; `pvc-sintra` → `pvc-sheet`; `acm-dibond` → `aluminum-composite-material`; `13oz-scrim-banner` → `scrim-banner`; `18oz-blockout-banner` → `blockout-banner`; `acoustic-substrate` → `polysorb-acoustic-panel`; `photo-paper` → `artist-photo-paper`; `type-ii-vinyl-wallcovering` → `commercial-vinyl-wallcovering`; `jessup-matador` → `jessup-matador-floor-mat`; `walltalkers-dry-erase` / `walltalkers-mag-rite` → `koroseal-walltalkers-wallcovering`.

**Substrate authoring gaps (need new entries):**
- `canvas` — fine art / gallery wrap substrate
- `dreamscape-suede` — DreamScape Suede peel-and-stick wallcovering variant (or alias inside `peel-and-stick-wallcovering` / `commercial-vinyl-wallcovering`)
- `e-panel` — likely an alias of `aluminum-composite-material` (3A Composites brand) rather than a separate entry
- `ultraflex-vulite-pro` — premium banner (backlit-capable)
- `ultraflex-frontlit` — frontlit illuminated-signage banner
- `ultraflex-wallscapes` — wall-application banner (overlaps with wall-graphic)
- `arlon-dpf-8000` / `avery-dpf-8000` — vehicle vinyl alternates to 3M
- `3m-3630` Scotchcal translucent — illuminated face stock
- `3m-3662` Envision exterior translucent
- `3m-8624` Scotchcal Print Protect overlam / edge sealer (verify category)
- `roman-wallcovering-adhesives` — clarification needed (single entry vs. split PRO-880 / PRO-838 / PRO-999)

**Cross-product `eligible_substrates` expansion (compositions are using substrates not in eligible — biggest pattern in the doc):**
- floor-graphic: add 8 substrates (the worst gap)
- backlit-signage: add 5
- pop-retail: add 4
- wall-graphic: add 2
- window-graphic: add 2
- vehicle-decal: add 4
- t3versaframe: add 4
- tradeshow-display: add 5
- All the rest: small adds

---

## Finishing / hardware cross-references

The finishing + hardware tables above are per-product. The KB already has these as separate atomic entries:

**Workflows:**
- `prepress-file-prep.md` — universal first step
- `latex-print-hp-latex.md` — primary print path
- `flatbed-print-hp-r2000.md` — rigid-direct print
- `uvgel-print-canon-colorado.md` — secondary print path
- `dye-sublimation-print.md` — SEG fabric (SME-blocker)
- `white-ink-printing.md` — translucent / window
- `subsurface-print.md` — face-mount acrylic
- `laminate-roll-overlaminate.md` — sub-modes documented in body (cold roll / heat-set / liquid-coat)
- `zund-contour-cut.md` — sub-modes documented in body (kiss-cut / die-cut / through-cut / contour-cut / plotter-cut)
- `cnc-router-fabricate.md` — rigid thick-substrate edge work
- `mount-rigid-to-substrate.md` — roll-print + mount path
- `ada-tactile-fabrication.md` — ADA-specific
- `rotary-engraving.md` — nameplates / awards / control panel labels

**Labor:**
- `prepress-labor.md` / `press-operator-labor.md` / `design-labor.md` — production-side
- `finishing-labor.md` — sub-modes in body (grommet / pole-pocket / hemming / hardware-install / hinge-fold)
- `rigid-sign-install.md`, `wall-window-graphic-install.md`, `floor-graphic-install.md`, `wallcovering-install.md`, `vehicle-wrap-install-full-2-person.md` — install paths

**Hardware** lives in compositions and in install dimensions today — no separate `hardware/` folder. Per the SME log, the 19-item hardware catalog (standoffs / cleats / Z-clips / impalement / banner grommets / brackets / H-stakes / channel-letter mounting / dimensional-letter mounting / ballast / SEG frames / anchor matrix / sealants / wind-clips / marine 316 stainless) is deferred to Phase 3.

---

## Next action

This review provides the LFG-expert recommendations. Sub-batch 28 implementation could:

1. Apply the deduplication + alias-rename fixes (quick wins; linter-validated)
2. Expand all 32 product `eligible_substrates` lists per the per-product specifics above
3. Author the missing substrate entries (canvas, DreamScape Suede, UltraFlex Vulite/Frontlit/Wallscapes, Arlon/Avery DPF, 3M 3630/3662/8624)
4. Resolve the `roman-wallcovering-adhesives` decision (Install Lead SME)
5. Re-run linter to confirm clean slate — expect to drop from 6 errors / 54 warnings to ~0 errors / minimal warnings

OR — Henry walks this through with Stan / Install Lead first to validate the tier assignments and the "is this actually stocked / should we offer this" questions before locking in.
