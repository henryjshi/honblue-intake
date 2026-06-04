# Gap Analysis: HONBLUE Reality vs. KB Coverage

Working document. Findings from honblue.com discovery + LFG vendor list reconnaissance.

The KB was authored from industry-standard practice through Phase 1A. This analysis identifies what HONBLUE actually offers/produces that the KB doesn't yet capture. The goal: ground-truth scope before continuing extension.

**Sources for this analysis:**

- honblue.com — Print Services pages: main, signage, interior graphics, vehicle, retail, T3VersaFrame, certifications
- LFG Logins.xlsx vendor list (uploaded 2026-05-27)

---

## Big-picture missing applications

These appear on the website but have no KB application entry:

| Application / category | Where it surfaced | Priority |
|---|---|---|
| **T3VersaFrame Graphics Display System** | dedicated honblue.com page; HONBLUE's branded modular display | HIGH — proprietary HONBLUE system, strategic differentiator |
| **Wallpaper / Wallcoverings** | shop.honblue.com (separate domain); WIA membership; multiple website examples | HIGH — standalone product line; HONBLUE has WIA installer cert |
| **Kiosk wraps** | retail page; multiple examples (info kiosk, telecom kiosk, ATMs) | MEDIUM — `kiosk_wrap` in vocab but no entry |
| **Vehicle decal / spot graphics / cut vinyl lettering** | vehicle page; explicit category | MEDIUM — `vehicle_decal` in vocab but no entry |
| **Vehicle window perforated** | vehicle page; rear/side windows on buses, trolleys | MEDIUM — distinct from window-graphic application |
| **Ceiling wraps** | interior page; hospital ceilings, DFS café contour ceiling | MEDIUM — architectural surface wrap, distinct from wall |
| **Elevator wraps** | interior page; Ike elevator wrap example | MEDIUM — specialized vehicle-adjacent application |
| **Staircase riser wraps** | retail page; multiple examples including AMC stairs, slip-resistant lamination | MEDIUM — special floor-adjacent application |
| **Backlit signage / channel letters / day-night window** | signage + retail pages; 9-story Day/Night Backlit Koi; halo-lit logos | HIGH — `backlit_sign` in vocab but no dedicated entry; HONBLUE clearly does this |
| **Equipment wraps (non-vehicle)** | retail page; KMC sweeper bots, ATMs | LOW — fits a generic "equipment wrap" composition |
| **Multi-dimensional / sculptural signage** | interior page; "displayed in your space like a work of art" | MEDIUM — distinct from flat sign / dimensional letters |
| **Wood barricade wraps (smooth painted plywood)** | retail page; Skechers Barricade example | LOW — composition within barricade_graphic |
| **POP / retail displays as standalone** | retail page; the whole category | MEDIUM — `pop_retail` parent in vocab; no entries |
| **Vacant-storefront cover-up graphics** | retail page; Ala Moana Suites, Ward Centre Sedona | LOW — composition within window-graphic |
| **Magnetic graphics swap-out system** | retail page; menu boards, magnetic ACM panels | MEDIUM — distinct workflow / hardware system |
| **Hanging merchandiser signs** | T3VersaFrame page; ceiling-hung retail signs | LOW — fits in T3VersaFrame composition |

**AEC Print Services** (entirely separate division on the website): construction printing, document management. Not in LFG scope, but worth noting that AEC is a parallel HONBLUE business unit with related capabilities.

---

## Big-picture missing substrates

These appear by name on the website or in the vendor list, but have no KB substrate entry:

| Substrate | Source | Notes |
|---|---|---|
| **3M Di-Noc** | signage page ("adhesive vinyl for architectural finishes") | Architectural surface refinishing film — woodgrain, brushed metal looks; major 3M product line |
| **E-Panel** | signage page ("direct print to E-Panel"); T3VersaFrame insert option | ACM alternative brand; HONBLUE uses it specifically alongside DiBond |
| **3M Premium Vinyl with Gloss Lamination** | retail page (kiosk wrap example) | Specific 3M product variant — verify whether this is IJ40-class with gloss lam or different |
| **3M 40c** | retail page ("printed on 3M 40c vinyl") | Specific IJ40 variant — calendered Controltac |
| **3M IJ35** | retail page ("Matte IJ35 adhered to smooth painted plywood barricade") | Lower-tier 3M calendered (we mentioned in IJ40 as acceptable substitute but no entry) |
| **3M Barricade Vinyl** | retail page ("3M Barricade Vinyl (with no lamination)") | Specific 3M product for construction barricades |
| **3M Optically-Clear vinyl** | signage page ("latex subsurface printing on 3M Optically-Clear vinyl") | Similar to IJ8150 — verify whether same product or distinct |
| **3M Floor Graphic films** | floor graphic prep guide on website | Verify HONBLUE-specific floor films (we have IJ40 + 3645 lam; more variants may exist) |
| **Brushed aluminum DiBond** | signage page; multiple examples | Specific Dibond finish variant — would be sub-SKU within `acm-dibond` |
| **Black PVC (12mm)** | signage page; multiple examples | Black-colored PVC sheet variant — color is sub-SKU within `pvc-sintra` |
| **6mm PVC** | signage page; standard signage thickness | Already covered conceptually in `pvc-sintra` |
| **Suede matte wall covering** | retail page (restaurant counter example) | Specialty wallcovering with suede finish |
| **White corrugated plastic (T3VersaFrame insert)** | T3VersaFrame page | Covered by `coroplast` conceptually |
| **Translucent corrugated plastic** | T3VersaFrame page | Light-passing coroplast variant |
| **Lightweight clear plastic** (T3VersaFrame) | T3VersaFrame page | Possibly polycarbonate or thin PETG |
| **Durable clear plastic** (T3VersaFrame) | T3VersaFrame page | Possibly thicker acrylic or polycarbonate |
| **Polycarbonate** | implied across signage examples | Impact-resistant clear; alternative to acrylic |
| **Non-glare acrylic** | signage page ("Non-glare acrylic works with all types of lighting") | Specific acrylic variant for lighting-sensitive applications |
| **Clear film for layered backlit** | retail page (Day/Night Koi 9-story) | Multi-layer backlit material; specialty |
| **Magnetic-receptive paper** | retail page (menu board example) | Magnetic-paired material for changeable signage |
| **Wallpaper / commercial wallcovering substrates** | shop.honblue.com; WIA membership | Whole product family — pre-pasted, peel-and-stick, traditional wallcoverings |
| **Aluminum sheet (painted aluminum)** | signage page (Sobaya logo painted aluminum backlit) | Solid aluminum for signage; not the same as ACM |
| **Wood substrates** | signage page ("from wood, plastics and even some metals") | HONBLUE routes wood; specific wood products from Woodpeckers vendor |
| **Foam board** | signage page ("foam core sign") | Gator board, fome-cor for indoor temporary |
| **Magnets** (substrate-adjacent) | retail page; Magnets4Less vendor | Magnetic signs and magnetic-backed inserts |

---

## Hardware and accessories captured in vendor list but NOT in KB

These are operational capabilities the vendor list reveals:

| Item | Vendor | Capability implied |
|---|---|---|
| Banner Grip | Banner Grip | Banner framing/tensioning system (separate from SEG; could be a banner-finishing variant) |
| Standoffs | Gyford | Premium architectural mounting hardware — KB references stand-offs but no entry |
| Sign brackets | Sign Bracket Store, Metalcraft | General sign mounting hardware |
| Grommets | Stimpson | Banner grommet specialty |
| Sidewalk signs / A-frame | Sanzo Specialties | A-frame sandwich-board signage — NOT in KB applications |
| Magnets | Magnets4Less | Magnetic signage + swappable display backers |
| H-wire stakes | not in vendor list (commodity) | Yard sign stakes; mentioned in coroplast entry |
| Rope | Knot & Rope Supply | Banner mounting + boat/marine display rope |
| Wood dowels | Woodpeckers | Wood signage components and display dowels |
| Equipment rental (lift/scaffold) | Herc Rentals | Confirms scaffold/lift access for multi-story building wrap installs |
| Wrap tools | Geek Wraps, YelloTools | Wrap installer tooling |
| Wallcovering tools | Wall Tools, Jamestown Distributors | Confirms wallcovering install discipline |
| Window squeegees | Window Film & More | Window film install tooling |
| Vehicle templates | ProVehicle Outlines | Vehicle wrap design templates by make/model |
| Tapes | Duraco | Mounting adhesives, application tapes |
| Photoshop plugin | Topaz | Image enhancement for prepress |
| Font library | Fonts.com | Typography licensing |

---

## Outsource partners confirmed

This resolves several open questions from `_sme-questions.md`:

| Partner | Vendor list notes | Implication |
|---|---|---|
| **Orbus** | "Outsource Items" | Tradeshow display hardware AND outsourced production |
| **WS Display** | "Outsource Items" + "https://www.wsdisplay.com/Printing" | **HONBLUE outsources some PRINTING to WS Display** — significant; means some print work happens off-island |
| **Testrite** | "Outsource Items" | Tradeshow display hardware |
| **Outwater Plastics** | "Outsource Items" | Plastics-side outsourcing |
| **Accent Signage** | "Braille Supplies" | ADA / Braille supply chain (likely in-house Braille fabrication) |
| **Johnson Plastics Plus** | "Braille & Tactile Supplies" | ADA supplies (in-house fabrication) |
| **Hyble** | "Printing for Southern Glazers" | Specific B2B printing service account |

**Resolving prior SME questions:**

- 🟢 **HONBLUE has ADA in-house fabrication capability** — Accent Signage + Johnson Plastics Plus Braille supply accounts confirm this. Raster Braille style with bead supplies. (Photopolymer vs. raster method still needs SME confirmation.)
- 🟡 **HONBLUE has both in-house AND outsourced print routing** — WS Display "Printing" account suggests some work goes to mainland. SEG dye-sub may be one of these.
- 🟢 **HONBLUE channel letter and dimensional letter work is in-house** — vehicle/sign vendor relationships and CNC tooling confirm this.

---

## Key certifications confirmed (from honblue.com/about/certifications)

1. **3M & UASG Certified Graphics Installation Company** — UASG cert specifically covers floors, walls, textured walls, trailers, and vehicles (broader than vehicle alone)
2. **3M MCS Warranty Certification** — graphics manufacturer certification
3. **PDAA Certified** (certifications page says "Certified", vehicle page says "Master Certified" — discrepancy worth resolving)
4. **Printing United Alliance Member**
5. **WIA (Wallcovering Installers Association) Member** ← NEW: wallcovering install discipline confirmed

The certifications page does NOT explicitly say "only in Hawaii with both 3M MCS manufacturing AND 3M install certifications" — that claim is on the vehicle page only. May be true; verify language with marketing.

---

## Big-picture missing workflows

These are operational capabilities HONBLUE has but the KB doesn't model:

| Workflow | Where it surfaces | Priority |
|---|---|---|
| **White-ink printing (translucent white for clear vinyl, three-pass color/white/color)** | retail page; "translucent white ink on clear vinyl"; "three layers printed in a single pass (color, white, color)" | HIGH — distinct capability not in KB |
| **Subsurface / second-surface printing** | signage page; "latex subsurface printing on 3M Optically-Clear vinyl plus a white backer" | HIGH — premium printing technique |
| **Halo-backlit dimensional letter assembly** | retail page (Sobaya); painted aluminum with halo-effect lighting | MEDIUM — distinct from front-lit channel letter |
| **Engraved relief PVC** | retail page; "logo dimensional PVC lettering printed blue and then engraved relief" | MEDIUM — specialty CNC variant |
| **Embedded magnets in placards** | retail page; "wooden placards with embedded magnets that self-align" | MEDIUM — specialty fabrication |
| **Wallcovering install (vs. wall graphic install)** | WIA membership; multiple wallcovering examples | HIGH — distinct skill/process from vinyl wall graphic |
| **Pin-mounted dimensional lettering** | retail page; "Black PVC lettering pin-mounted to wall surface" | LOW — composition variation |
| **Magnetic graphic swap-out workflow** | retail page; T3VersaFrame magnetic panels | MEDIUM — operational pattern |
| **Multi-layer backlit window assembly** | retail page; 9-story Day/Night Koi | LOW — highly specialized one-off |

---

## Industry coverage in HONBLUE's intake form

The contact form on every page lists these industries (33 total). The KB applications reference a subset; full list is:

Advertising/Communications/Design/Marketing • Appraiser • Architect Firm • City and County Agency • Clubs/Organizations/Professional Associations • Construction Manager • Developers • Education • Engineering Firms (Civil/Electrical/Mechanical/Multi/Other/Structural) • Entertainment/Theatre/Promoters/Musicians • Facilities • Federal Agency • Financial Institutions • Food • General Contractor • Hotels/Resorts • Interior Design • Landscape Architect • Large Land Owner • Leisure • Manufacturing • Medical/Healthcare • Military Agency • Nonprofit • Other Services • Planners • Print/Publish • Professional Services • Property Management/Condo Associations • Real Estate (Commercial/Residential) • Religious • Reprographics • Restaurant • Retail/Furniture/Car Dealerships • State Agency • Subcontractor • Supplier • Technology/Information Systems • Transport/Cargo/Shipping/Courier • Travel/Airline/Destination Management

**Industries the KB underweights:** Federal/State Agencies, Military, Religious, Landscape Architect, Reprographics, Manufacturing, Engineering Firms (sub-categorized in HONBLUE's intake but not in KB), Entertainment/Theatre.

---

## HONBLUE locations confirmed

- **Iwilei HQ**: 501 Sumner Street #3B1, Honolulu, Hawaii 96817 (808) 531-4611
- **Maui**: 16 Hobron Avenue Ste. 102, Kahului, Hawaii 96732 (808) 214-1234

Confirms `hb_maui` division in vocabulary; physical Maui presence (not just neighbor-island freight).

---

## "JET Graphics" lineage signal

The LFG Logins vendor list shows many vendor accounts using "dave@jetgraphics.net" as the login email. This strongly suggests HONBLUE acquired or merged with a company called JET Graphics — likely the legacy LFG/sign-fabrication operation that became HONBLUE's LFG division. Dave's email being the JET Graphics legacy domain reinforces that Dave is the rigid-fabrication / sign-side SME with the original LFG operational knowledge.

Confirming this would be useful context for how the KB integrates with HONBLUE's history and which knowledge sources (Dave's prior JET Graphics ops, HONBLUE's broader print ops) feed which entries.

---

## Recommendations — priority for KB extension

### Tier 1: Add to KB now (high strategic value, clear scope)

1. **T3VersaFrame application entry** — HONBLUE's proprietary modular display system; strategic differentiator
2. **Wallpaper / wallcovering application** + the install workflow distinction (WIA discipline)
3. **3M Di-Noc substrate entry** — architectural finish film, major 3M product line
4. **Backlit signage application** — `backlit_sign` subtype already in vocab; clear HONBLUE use case
5. **White-ink printing workflow** — distinct capability; affects clear-substrate composition recipes
6. **Kiosk wrap application** — `kiosk_wrap` subtype already in vocab
7. **Vehicle decal application** — `vehicle_decal` subtype already in vocab; partial wraps, spot graphics, cut vinyl lettering
8. **3M IJ35 substrate** — lower-tier calendered; we referenced as acceptable substitute but no entry
9. **3M Barricade Vinyl substrate** — specific 3M barricade product
10. **E-Panel substrate entry** (or note as Dibond equivalent in `acm-dibond`)

### Tier 2: Add to KB during Phase 1B (Henry/SME discussion)

11. **Ceiling wrap composition** (within wall-graphic or new application)
12. **Elevator wrap composition** (within vehicle or wall)
13. **Staircase riser wrap composition** (within floor or new sub-application)
14. **Magnetic swap-out system** as a workflow + finishing labor extension
15. **A-frame / sandwich-board sidewalk signs** (`pop_retail` or new subtype)
16. **POP retail application** (parent category in vocab; no entries)
17. **Polycarbonate substrate** (acceptable substitute for acrylic)
18. **Foam board substrate** (gator board, fome-cor)
19. **Wood substrate** (for routed wood signs)
20. **Subsurface/second-surface print workflow**

### Tier 3: Edge cases and specialty (handle as needed)

21. Multi-layer Day/Night Backlit window assembly (highly specialized)
22. Embedded-magnet placard fabrication
23. Halo-backlit dimensional letter assembly (channel letter variant)
24. Engraved relief PVC
25. Pin-mounted dimensional lettering

---

## What this analysis confirms about existing KB

The Phase 1A KB is **structurally sound** but **scope-narrow**. The schema (5 entry types, composition logic, source_type tagging, confidence scoring) handled every new application/substrate cleanly — the gaps are coverage, not architecture.

In particular:

- The application_type vocabulary already has many subtypes the KB doesn't yet have entries for (`kiosk_wrap`, `vehicle_decal`, `backlit_sign`, `wayfinding_system`, `monument_sign`, `wall_covering_textile`, several `pop_and_retail_displays` subtypes). Vocabulary work was forward-looking; entry work was not.
- The substrate_category enum handles most new substrates without extension. A few may want new values (architectural film, magnetic, foam_board).
- Workflows are mostly there; major addition is **white-ink printing** as either a separate workflow or a sub-mode within the existing print workflows.
- The composition logic in applications handles the new examples cleanly — every example I saw on the website maps to a composition (some new) using existing component types.

The Phase 1B SME work is now the bottleneck — the KB needs operational truth from Stan/Dave/install lead more than it needs additional industry-standard authoring.

---

## Recommendation: pivot order

Given this gap analysis, the most leveraged next sequence is:

1. **Tier 1 KB extensions** (~10 new entries) — adds the obvious HONBLUE-specific applications/substrates. Maybe 2-3 sub-batches of work.
2. **Walk through custom edge case handling** — discuss with Henry how the KB handles bespoke projects that don't fit a composition recipe (Task #66 from this discovery work)
3. **SME engagement on Phase 1B** — work through `_sme-questions.md` with the SMEs; the gap analysis adds even more questions to resolve
4. **Phase 2 derived outputs** in parallel — intake script first

The "people we employ with their skill sets" Henry mentioned at the top is also a major addition — that would be a new entry type entirely (`team-members/` folder?) or a separate `_roster.md` document. Worth discussing whether team members map to a labor-entry skill profile or are tracked separately.

---

Last updated: 2026-05-28 (initial gap analysis from honblue.com + vendor list discovery)
