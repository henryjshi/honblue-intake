---
id: ada-signage
display_name: ADA Signage (code-compliant tactile + Braille signage)
product_type:
  parent: ada_and_wayfinding
  subtype: ada_signage

# Master / specialization (sub-batch 20 introduction)
master_product: false
specialization_of: 

# Production posture (sub-batch 24)
default_production_mode: hybrid
default_outsource_partners: []

# Product intake fields (sub-batch 25)
eligible_substrates:
  - id: pvc-sign-grade
    tier: standard
    use_context: indoor_permanent
    notes: "Standard ADA panel substrate"
  - id: acm-flat-panel
    tier: premium
    use_context: indoor_permanent
    notes: "Premium ADA panel"
  - id: acrylic-flat-panel
    tier: premium
    use_context: indoor_permanent
    notes: "Premium acrylic ADA"
  - id: psa-velvet-polycarbonate
    tier: specialty
    use_context: indoor_permanent
    notes: "Premium tactile velvet surface for high-end ADA accent / donor wall / premium tier signage"
size_constraints:
  max_unsemmed_in: Per-sign typically 6x6 to 12x18; standard small format
  seaming_required_above: N/A
  max_practical_in: Project-scoped; large directory ADA up to 24x36
  oversize_handling: Multi-panel directories use composition mounting; standard ADA is small-format.

site_survey:
  requirement: always
  conditions: |
    ADA code compliance verification required (mounting height, tactile spec, contrast ratio, Braille). Project-level sign-system survey for multi-sign installs.

customization_scope:
  custom_size: limited
  custom_shape: no
  custom_finish: limited
  custom_substrate: limited
  pricing_implication: |
    ADA spec constrains size and finish. Custom logo / brand integration possible within ADA bounds.
source_type: industry_standard
confidence_score: 7
confidence_notes: |
  Sourced from industry-standard ADA signage practice and the substrate / workflow / labor
  entries built in sub-batches 7 and 8 (acrylic-sheet, pvc-sheet, ada-tactile-fabrication,
  cnc-router-fabricate, finishing-labor, rigid-sign-install) plus federal ADA Standards
  documentation.
  Confidence is lower (6) than other applications because the production_mode is unresolved —
  whether HONBLUE fabricates ADA tactile in-house or outsources materially affects compositions,
  pricing, and lead time. This entry presents the application accordingly, with both in_house
  and outsourced compositions.
  GAPS that need verification:
  (1) HONBLUE ADA fabrication capability (in_house photopolymer? in_house raster Braille? outsourced?)
  (2) HONBLUE typical ADA project profile (single signs? room ID programs? building-wide?)
  (3) HONBLUE outsource partner for ADA if not in_house
  (4) HONBLUE Braille translation and proofreading process
  (5) HONBLUE ADA install protocol and compliance documentation standards
  (6) HONBLUE California Title 24 capability if applicable to mainland customers
  RECOMMEND: production manager + Dave + install lead review — this application has the most
  unresolved production-mode dependencies in the KB.
status: draft
last_verified: 2026-05-27
last_verified_by: Henry (Phase 1A draft — production_mode unresolved; needs SME clarification)

typical_use_contexts:
  - indoor_permanent
  - regulated_ada
  - wayfinding

not_suitable_for:
  - outdoor_temporary
  - outdoor_event_short
  - fleet
  - floor_traffic
  - banner_vinyl (different application class)

typical_buyers:
  - Facilities manager (institutional ADA programs)
  - Property manager / building owner (commercial building ADA compliance)
  - General contractor (commercial buildout ADA packages)
  - Architect (TI projects with ADA spec)
  - Healthcare facility manager (hospital ADA programs)
  - Education facility manager (school ADA programs)
  - Hospitality general manager (hotel ADA programs)

typical_industries:
  - aec
  - hospitality
  - healthcare
  - government
  - nonprofit-education
  - corporate
  - retail
  - financial-services

appears_in_use_cases:
  - donor-recognition-wall
  - closeout-signage-package

typical_industries_notes:
  - Commercial real estate / property management
  - Healthcare (hospitals, clinics, dental offices, surgery centers)
  - Education (schools, universities, training facilities)
  - Hospitality (hotels, resorts, restaurants)
  - Government / municipal
  - Office / corporate
  - Retail (large-format retail with public access)
  - Public buildings (libraries, community centers, transit)

size_range:
  smallest: single small ADA sign (4x4 or 4x6 inch room identification)
  largest: full-building ADA program (50-500+ signs across hospital, school, or large facility)

typical_lead_time_band: 2-4 weeks standard if in_house; 4-8 weeks if outsourced (production + freight)
typical_price_band: medium-high

certifications:
  - ada_compliant (REQUIRED — this is the defining feature of the application)

division: lfg

typical_compositions:
  - name: Standard ADA Room Identification (Photopolymer, In-House)
    use_context: regulated_ada
    description: Standard ADA room identification signage with photopolymer tactile characters and Grade 2 Braille on 1/8 inch cast acrylic substrate. The premium-fabrication approach producing the highest-durability ADA signage. Used for permanent room IDs, restroom signs, conference rooms, building wayfinding.
    production_mode: in_house                       # if HONBLUE has photopolymer capability
    outsource_partner:
    substrates:
      - id: acrylic-flat-panel
        role: substrate (1/8 inch cast acrylic, typical for ADA signage)
    workflows:
      - id: prepress-file-prep
        role: "prepress (specialty: Braille translation, ADA character spec verification)"
      - id: cnc-router-fabricate
        role: fabricate (substrate cut to size and shape)
      - id: ada-tactile-fabrication
        role: fabricate (photopolymer tactile characters and Braille)
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing (substrate cut, photopolymer application, assembly)
      - id: rigid-sign-install
        role: install (with ADA compliance verification at install)
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: permanent
    complexity: high_touch
    certifications:
      - ada_compliant

  - name: ADA Signage - Outsourced Production
    use_context: regulated_ada
    description: Same end product (ADA-compliant signage) but with fabrication outsourced to specialty ADA shop. HONBLUE handles design, customer relationship, install. Premium photopolymer or raster Braille fabrication done by partner. Used when HONBLUE doesn't have in-house ADA fabrication.
    production_mode: outsourced
    outsource_partner:                              # populate with specific ADA fabricator partner
    substrates:
      - id: acrylic-flat-panel                           # most common ADA substrate; partner-supplied
        role: substrate
    workflows:
      - id: prepress-file-prep
        role: prepress (HONBLUE does design + Braille spec)
    labor:
      - id: prepress-labor
        role: prepress
      - id: rigid-sign-install
        role: install (HONBLUE installs partner-fabricated product)
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: permanent
    complexity: high_touch
    certifications:
      - ada_compliant

  - name: Entry-Tier ADA Signage (Raster Braille on PVC)
    use_context: regulated_ada
    description: Entry-tier ADA signage with raster Braille (drilled holes with inserted beads) on PVC substrate. More cost-effective than photopolymer but more labor-intensive per sign. Appropriate for low-volume ADA work or budget-constrained projects.
    production_mode: in_house                       # if HONBLUE has raster Braille capability
    outsource_partner:
    substrates:
      - id: pvc-sign-grade
        role: substrate (less expensive than acrylic; appropriate for entry-tier ADA)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: cnc-router-fabricate
        role: fabricate (substrate cut; tactile character routing; Braille bead hole drilling)
      - id: ada-tactile-fabrication
        role: fabricate (Braille bead insertion; tactile character finishing)
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing
      - id: rigid-sign-install
        role: install
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: long
    complexity: custom
    certifications:
      - ada_compliant

  - name: Full-Building ADA Program (Multi-Sign Coordinated)
    use_context: regulated_ada
    description: Coordinated multi-sign ADA program for full-building install (hospital, school, large office, government facility). Same substrate and fabrication approach as Standard ADA Room Identification but at program scale with sign-mapping, compliance documentation, and coordinated install.
    production_mode: hybrid                         # design coordinated; fabrication may be in_house or outsourced; install in_house
    outsource_partner:
    substrates:
      - id: acrylic-flat-panel
        role: substrate
    workflows:
      - id: prepress-file-prep
        role: prepress (sign mapping, Braille translation across full sign set, ADA spec verification)
      - id: cnc-router-fabricate
        role: fabricate
      - id: ada-tactile-fabrication
        role: fabricate
    labor:
      - id: prepress-labor
        role: prepress (multi-sign program planning)
      - id: finishing-labor
        role: finishing
      - id: rigid-sign-install
        role: install (multi-day install with compliance documentation per sign)
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: permanent
    complexity: high_touch
    certifications:
      - ada_compliant

# ===== Legal implications =====
  - name: Premium Tactile ADA / Donor Plaque (velvet surface)
    use_context: regulated_ada
    description: Premium tier ADA-adjacent signage with velvet tactile surface — used for premium hospitality wayfinding, donor plaques, executive office signage where standard photopolymer / acrylic doesn't meet aesthetic spec. Subtle texture + matte appearance + anti-glare. Distinct from ADA-required Braille/raised-character work (which uses photopolymer + acrylic) — this is the premium aesthetic tier.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: psa-velvet-polycarbonate
        role: surface_overlay (over acrylic or rigid base)
      - id: acrylic-flat-panel
        role: rigid_base
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: subsurface-print
        role: print (second-surface acrylic technique)
      - id: laminate-roll-overlaminate
        role: finish (velvet PSA overlay)
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: long
    complexity: high_touch
    certifications: []

legal_implications:
  - ada-compliance-disclaimer                   # ADA Standards compliance: HONBLUE-fabricated signs meet documented ADA spec; jurisdictional adoption (federal ADA + Title 24 CA) verified per project
  - braille-translation-substantiation-clause   # Braille content depends on customer-supplied source text; HONBLUE Braille translation + proofreading + customer approval before fabrication
  - tactile-character-height-tolerance-clause   # Tactile character heights must meet ADA spec (5/8 to 2 inch per signage type); fabrication tolerance within compliant range
  - jurisdictional-code-clause                  # Federal ADA + state-specific (CA Title 24) + local jurisdictional code applies per project; verify at intake
  - in-house-vs-outsourced-production-disclosure # ADA production mode (photopolymer in-house vs raster Braille in-house vs outsourced) affects lead time + pricing; documented per project
  - mounting-height-customer-coordination-clause # ADA mounting height (48-60" centerline; 9-12" baseline from latch side per door type) — customer-side wall location coordination at install
  - replacement-program-clause                  # Building-wide ADA programs typically include replacement provisions per code-update cycle

# ===== Value propositions =====
value_props:
  - axis: vs_mainland_psp
    position: |
      Local production turnaround for institutional ADA programs (hospital / school / hotel building-
      wide). Mainland PSPs ship completed ADA signs; HONBLUE produces + installs locally with
      Hawaii-specific install coordination. WIA-aligned install discipline carries over to ADA install.
  - axis: vs_local_competitor
    position: |
      Multi-tier ADA capability (photopolymer in-house vs raster Braille on PVC entry-tier vs
      outsourced premium fabrication). Building-wide ADA program coordination for institutional
      customers (Healthcare / Education / Hospitality / Government).
  - axis: vs_diy_or_inhouse
    position: |
      ADA signage is code-compliance + Braille translation + tactile character fabrication discipline.
      DIY / general-signage shops typically can't deliver compliant tactile character height + Braille
      accuracy + mounting compliance as integrated scope. HONBLUE handles compliance + fabrication +
      install as one project.

# Sub-batch 30 — SME questions
sme_questions:
  - id: q-ada-production-capability
    question: "Does HONBLUE produce ADA signage in-house, and if so via what fabrication path?"
    context: |
      ADA fabrication can be (a) photopolymer in-house, (b) raster-Braille-on-PVC in-house, or
      (c) outsourced to a specialty ADA fabricator. Determines confidence cap on this product
      AND the customer-facing pricing tier story.
    owner: stan
    priority: critical
    answer_format: multi_select
    answer_schema:
      production_path: ['photopolymer_in_house', 'raster_braille_pvc_in_house', 'outsourced_premium', 'mixed']
      outsource_partner_if_any: free_text
      notes: free_text
    estimated_time_min: 3
    status: open

  - id: q-ada-mounting-discipline-healthcare
    question: "What's HONBLUE's standard mounting protocol for ADA signs in healthcare corridors?"
    context: |
      Healthcare adds infection-control + cleaning-cycle considerations on top of standard ADA
      mounting (48-60\" centerline + 9-12\" baseline). Looking for HONBLUE's actual standard +
      any documented infection-control coordination.
    owner: install_lead
    priority: medium
    answer_format: free_text
    estimated_time_min: 3
    status: open
---

# ADA Signage (code-compliant tactile + Braille signage)

## What it is [industry_standard]

Signage that meets the federal Americans with Disabilities Act (ADA) Standards for Accessible Design (28 CFR Part 36) for accessibility — specifically the signage portions covering room identification, restroom signage, floor identification, wayfinding, and exit signage. ADA signage is required by federal law for most permanent rooms and spaces in commercial, public, and institutional facilities.

The defining features of ADA signage are tactile (raised) characters and Grade 2 Braille, both fabricated to precise ADA dimensional specs (1/32" minimum tactile raise; specific Braille dot dimensions). The signage also has visual requirements (uppercase sans-serif characters, specific size-and-stroke ratios, 70%+ contrast ratio to background). California adds Title 24 requirements with slightly modified Braille geometry; Hawaii follows federal ADA standard.

ADA signage is compliance-driven rather than aesthetic-driven — buildings must have it to pass code inspection and to avoid ADA-related legal liability. This makes ADA signage one of the least price-elastic signage categories: customers need it, regulatory requirements specify what they need, and price competition is constrained by the specialty fabrication requirements.

## Who buys this and why [industry_standard]

ADA signage buyers are concentrated in commercial and institutional segments:

- **Facilities managers** for institutional ADA programs (hospitals, schools, government buildings, large offices)
- **Property managers and building owners** for commercial building ADA compliance
- **General contractors** for commercial buildout ADA packages — typically included in TI scope
- **Architects** for TI projects where ADA signage is part of the build-out spec
- **Healthcare facility managers** for hospital and clinic ADA programs (typically large multi-sign programs)
- **Education facility managers** for school ADA programs
- **Hospitality general managers** for hotel ADA programs (guest rooms, public areas, back-of-house)

The buyer's job-to-be-done is usually compliance-driven:

- "Our building permit requires ADA signage" → standard ADA room ID program
- "We're renovating and need updated ADA signage meeting current spec" → ADA program refresh
- "Our hospital needs full-building ADA wayfinding" → large multi-sign coordinated program
- "ADA inspection failed — need compliant signage" → urgent ADA replacement

The decision to specify ADA-compliant signage is rarely about preference; it's about meeting code. The signage is either compliant or it isn't, and non-compliance creates liability.

## Use contexts [industry_standard]

Two primary use contexts (ADA signage is essentially indoor-permanent across all variations):

1. **`regulated_ada`** — primary use context for all ADA signage; the regulatory compliance is the defining feature
2. **`wayfinding`** — when ADA signage is part of a broader wayfinding system; often combined with non-ADA wayfinding panels

ADA signage is always:

- Indoor (typically; some exterior ADA wayfinding exists for accessible routes)
- Permanent (multi-year service life; not temporary)
- Code-driven (regulatory compliance is non-negotiable)

## Composition decision logic [industry_standard + honblue_standard]

ADA signage decision logic is driven by HONBLUE production capability and project scale more than by buyer preference:

**Question 1: Does HONBLUE have in_house ADA fabrication capability?**

- Yes (photopolymer or raster Braille equipment + trained operator) → continue to Question 2
- No → ADA Signage - Outsourced Production composition; HONBLUE handles design + install, partner handles fabrication

**Question 2 (in_house): Premium or entry-tier?**

- Premium (photopolymer on acrylic; multi-year hospital/institutional spec) → Standard ADA Room Identification composition
- Entry-tier (raster Braille on PVC; budget-constrained or low-volume) → Entry-Tier ADA Signage composition

**Question 3: Project scale?**

- Single signs or small set → Standard composition
- Full-building program (50+ signs, coordinated wayfinding, multi-day install) → Full-Building ADA Program composition

**Critical considerations regardless of composition:**

- **Compliance is non-negotiable**: ADA dimensional spec, Braille translation, contrast ratio all must be correct
- **Install matters as much as fabrication**: sign correctly fabricated but installed at wrong height fails ADA
- **Documentation**: compliance documentation per sign (mounting height verified, contrast verified) creates inspector-ready record
- **Jurisdiction**: federal ADA in most US locations including Hawaii; California Title 24 in California only (rare for Hawaii shop work but possible for mainland clients)

HONBLUE-specific decision factors (capability scope, project mix, customer-segment patterns) to be added during SME review.

## Industry-standard composition [industry_standard]

The consensus LFG-industry recipe for standard ADA room identification (Standard ADA Room Identification composition above):

- **Substrate**: 1/8" cast acrylic, typically 4x4 or 4x6 inches for room identification
- **Tactile elements**: photopolymer characters and Braille produced via UV-cure process; 1/32" raised
- **Visual elements**: typically two-color — background and contrasting character/icon color; 70%+ contrast ratio
- **Mounting**: latch-side of door for room identification; 48"-60" mounting height per ADA Section 703
- **Install verification**: mounting height, clear-space, contrast all verified at install; documented for inspector

For full-building programs:

- **Sign mapping**: planned sign locations across the entire facility before fabrication starts
- **Braille translation**: every sign's Braille translated and proofread before fabrication
- **Coordinated install**: multi-day install with installer compliance verification per sign
- **Compliance documentation**: per-sign documentation provided to building owner/inspector

Industry-standard ADA service life: 10+ years for properly-fabricated photopolymer signage; replacement typically driven by code changes, building rebranding, or wayfinding updates rather than substrate failure.

## What HONBLUE does well on this [honblue_standard]

*(SME-review layer — populated when production manager / Dave / install lead reviews.)*

Likely HONBLUE differentiators (verify with SME):

- Hawaii-local design and customer relationship management (vs. mainland online ADA shops)
- ADA install with compliance verification at install (the install-side of compliance is as important as fabrication-side)
- Bundle ADA with broader commercial signage programs (flat signs, dimensional letters, wayfinding)
- Customer education on ADA requirements (many customers don't fully understand the compliance specs)

If HONBLUE has in-house ADA fabrication:

- Faster turnaround than mainland-outsource workflow (no freight time)
- Margin advantage vs. outsource passthrough
- Customer can interact with the fabricator directly

If HONBLUE outsources ADA fabrication:

- Established partner relationship with experienced ADA fabricator
- Transparent customer expectation-setting on outsourced lead time

## What's harder for us / limits [honblue_standard]

*(SME-review layer.)*

- ADA fabrication is specialty work — capability gap exists if HONBLUE doesn't have in_house equipment
- Mainland online ADA shops (ASI, ADA Signs, JustBrailleSigns, others) compete on price for small-volume work; HONBLUE positioning needs differentiation beyond just being local
- California Title 24 work requires understanding of state-specific spec; uncommon for Hawaii shop but possible
- ADA design review requires specialized knowledge (Braille spec, character sizing, contrast ratio); training investment
- Inspection failures damage HONBLUE reputation; QC discipline matters more here than in most categories

## Hawaii context [industry_standard + honblue_standard]

Hawaii-specific ADA signage considerations:

- **Hawaii follows federal ADA standard, not California Title 24**: standard federal spec applies
- **Active commercial construction**: hospital, school, hotel, and government building construction drives steady ADA demand
- **Tourism industry compliance**: hotels and resorts have significant ADA signage needs (guest rooms, public areas, common spaces)
- **Hospital and healthcare ADA**: Hawaii's significant healthcare facility presence (Queen's, Straub, Kaiser, Kapiolani, others) creates ongoing ADA programs
- **Indoor environment**: ADA signage is indoor; Hawaii tropical environment doesn't materially affect ADA signage durability
- **Outsourcing-to-mainland lead time**: if HONBLUE outsources, freight time adds 5-10 business days; can be issue for code-compliance deadlines (building can't open without ADA)

HONBLUE-specific Hawaii ADA observations to be documented.

## Common upsell / cross-sell [industry_standard]

ADA signage work commonly extends to:

- **Multi-sign building programs** — single sign rarely; building-wide programs are common
- **Adjacent commercial signage** — flat signs, dimensional letters, wayfinding typically bundled in commercial TI projects
- **ADA program refresh** — building owner updates ADA signage during major renovation or rebranding
- **Repeat client programs** — multi-property owners (hotel chains, healthcare systems) often standardize on ADA vendor across portfolio
- **Inspection support** — HONBLUE can provide compliance documentation that helps customer with building inspector interactions

## Buyer-facing FAQs [industry_standard + honblue_standard]

**Q: Is the signage really required by law?**

A: Yes — federal ADA standards require tactile + Braille signage on most permanent rooms and spaces in commercial, public, and institutional facilities. Non-compliance creates legal liability and can fail building inspections. Specific requirements vary by sign type (room identification, restroom, exit, etc.) and are documented in 28 CFR Part 36 and the ADA Standards for Accessible Design.

**Q: What's the difference between in_house and outsourced ADA fabrication?**

A: Both produce code-compliant ADA signage when done correctly. Differences:

- **In_house**: faster turnaround (no freight to/from mainland), direct quality control, margin advantage
- **Outsourced**: longer turnaround, but partner is specialty ADA fabricator with established compliance discipline

For HONBLUE-specific approach, verify our production mode and partner relationships.

**Q: What if my building inspector says the signage doesn't comply?**

A: HONBLUE provides per-sign compliance documentation at install. If an inspector raises a question, the documentation should resolve it. If a real compliance issue exists (rare but possible), HONBLUE replaces or corrects at no charge — this is part of the implicit warranty on ADA work.

**Q: How long will my ADA signage last?**

A: 10+ years for properly-fabricated photopolymer ADA signage. Indoor environment doesn't stress the material. Replacement is typically driven by building changes (renovation, rebranding) rather than substrate failure.

**Q: Do you handle Braille translation?**

A: Yes — HONBLUE prepress generates Grade 2 Braille translation from the customer-supplied text. Premium work includes proofreader verification of Braille translation. For institutional or hospital programs where Braille accuracy is critical, customer can request additional verification.

**Q: Can the ADA signage match our brand?**

A: Yes within ADA constraints. Background and character colors can match brand colors as long as 70%+ contrast ratio is maintained. Substrate color can vary. Fonts must be sans-serif uppercase per ADA spec; brand fonts that don't meet ADA spec can't be used for the tactile characters (though non-tactile elements on the sign have more flexibility).

## Related entries

- Substrates commonly used:
  - `acrylic-sheet` — primary ADA substrate (1/8 inch cast acrylic standard)
  - `pvc-sheet` — entry-tier ADA substrate
  - `aluminum-composite-material` — less common; sometimes used as backer
  - photopolymer-resin (NOT YET DRAFTED) — the cured resin for tactile elements
- Workflows commonly used:
  - `prepress-file-prep` — specialty prepress for Braille translation and ADA spec
  - `cnc-router-fabricate` — substrate base preparation
  - `ada-tactile-fabrication` — tactile and Braille production (in_house only)
- Labor commonly used:
  - `prepress-labor`
  - `finishing-labor` — in_house ADA fabrication labor
  - `rigid-sign-install` — install with ADA compliance verification
- Fulfillment commonly used:
  - `install-fulfillment-oahu`
- Outsource partners (when applicable):
  - Specialty ADA fabricators (HONBLUE partner relationships TBD)
- Reference documents:
  - none in current KB; future reference entry for ADA Standards summary would be valuable
- Related applications:
  - `flat-sign` — non-tactile signs in same commercial projects
  -