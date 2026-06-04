# HONBLUE KB Critique — Six Lenses (LFG division)

Sharp, prioritized read of the KB as of 2026-05-28. The KB is architecturally strong but each lens reveals different blind spots. Findings ordered most-load-bearing first within each lens.

---

## TL;DR

The architecture (three axes + four atomic types, source_type discipline, confidence scoring, composition recipes) is the best part of this KB and survives every lens. The content has a consistent set of problems: every entry is `draft` with confidence 5–7, `honblue_standard` sections are largely placeholder, cross-reference IDs drift (hyphen vs underscore), several referenced entries don't exist yet, the "Hawaii one-tier-drop" heuristic is repeated as if data, and there is no T&C / legal layer at all — every operational gotcha that should produce contract language stops at the SME-questions log. Fix the integrity issues now (they are silent breaks the schema is supposed to prevent), pull HONBLUE-standard layer out of placeholder by getting Stan/Dave/install lead in a room, and decide explicitly whether this KB also seeds the T&C or stays mute on it.

---

## Lens 1 — 3M Install Expert (PCAW / UASG / PDAA Master)

What's right: Comply v3 mechanics, 130% stretch, post-heat memory release, edge sealing for fleet, Primer 94 callout for low-energy surfaces, MCS four-piece eligibility chain (substrate + ink + press + certified installer), surface temp + trade-wind callout as Hawaii install reality.

What's missing or wrong:

1. **Surface energy / dyne testing not mentioned.** PCAW and PDAA both train dyne-pen testing on aftermarket paint, plastic bumpers, repaints — gating step before primer decision. Should be in `vehicle-wrap-install-full-2-person` prerequisites, not absent.
2. **No specified post-heat temperature.** "Per 3M PCAW curriculum" is a hand-wave. PCAW specifies surface temp ~200°F (93°C) for post-heat on cast vinyl. Crews need the number; auditors expect it documented.
3. **Edge-sealing claim is too strong.** Current 3M MCS guidance is that edge sealer is NOT required for warranty on most fleet assemblies using Comply v3 — it's belt-and-suspenders for harsh environments. KB presents it as standard. Worth distinguishing "required for marine-adjacent" from "optional but recommended for fleet."
4. **Ink-to-laminate dwell time absent.** 3M IB 4.1 and HP/3M MCS matrices require 24h dwell (typical) for latex output before laminate. Skipping this is the most common MCS-voiding error in shops; should be in `latex-print-hp-latex` downstream-to-laminate handoff and in `laminate-roll-overlaminate`.
5. **3M Instruction Bulletins not referenced anywhere.** IB 5.1, 5.5, 5.36 (vehicle), 5.40 (building wraps), IB 4.x (laminates). These are the authoritative sources behind "industry standard practice"; citing them strengthens every entry and answers the auditor question instantly.
6. **PDAA "Master Certified" vs "Certified" inconsistency.** Vehicle page says Master, certifications page says Certified, KB carries both. This is exactly the kind of customer-facing-collateral landmine the KB is supposed to prevent. Get install lead to resolve and lock it.
7. **UASG vs 3M PCAW relationship not explained.** UASG absorbed PCAW administration in 2023. Some sources still say PCAW. KB references both as separate things — they overlap heavily now. Worth a half-paragraph in `_references/`.
8. **Application temp ranges good; vehicle prep checklist absent.** No documented "wash → degrease → IPA → primer if low-energy → dyne-check" sequence. Implied but not enumerated.
9. **Box truck / bus / trailer install gap.** Heights, fall-protection (OSHA 1926.501), scaffold use, panel sequencing on box trucks — barely touched. "Use a ladder" is not a serious install plan for fleet box trucks.
10. **Removability claims need bounding.** "Ultra-removable IJ180mC-10UR" — even ultra-removables can pull aged clearcoat. KB needs a documented removability disclaimer: how old can the paint be, what the test panel protocol is, who owns the risk.

Highest-leverage fix: have install lead populate the `honblue_standard` layer in `vehicle-wrap-install-full-2-person` with actual numbers (post-heat temp, dwell times, dyne-pen threshold, edge-seal decision tree). That single entry unblocks half the 3M-installer gaps.

---

## Lens 2 — Wide-Format / LFG Production Expert

What's right: clean separation of substrate / workflow / labor; composition recipe pattern; correct identification of HP Latex 7xx/8xx vs 3xx/5xx/3xxx ink-set generations affecting MCS matrix entries; correct callout that Caldera profile name is the operational truth, not the press UI.

What's missing:

1. **No color management vocabulary.** No mention of ICC profile authoring, target color spaces (sRGB, AdobeRGB, GRACoL 2013, FOGRA51), G7 process control, Delta-E targets, or PMS-to-CMYK gamut limits beyond a single FAQ line. Pre-press and prepress-file-prep entries reference "profile assignment" without naming what profiles or to what standard.
2. **QC method absent.** "Visual QC on first square meter" — no spectrophotometer / X-Rite i1 / inline densitometer protocol. No batch sampling spec on long runs. No Delta-E tolerance documented anywhere.
3. **Tiling math for large outputs not specified.** Wallpaper-b2b and wall-graphic need overlap conventions (1/8" or 1/4"), seam direction relative to light source, repeat-pattern alignment. Missing in `prepress-file-prep` and wallpaper entries.
4. **White-ink workflow gap.** Flagged in gap analysis as Tier 1; not yet a workflow. Three-pass (color/white/color), translucent vs opaque white, density curves, second-surface vs first-surface viewing — operationally critical for the Day/Night-Koi class of work.
5. **Subsurface print workflow exists as a file but is thin.** Second-surface print needs mirror-image prepress, opaque white backer, dwell before lamination, viewing-side identification. Worth a checklist not just a description.
6. **Backlit signage missing illumination specs.** No nits / lumens, no CRI, no color-temperature guidance, no LED module pitch, no power-supply sizing, no UL listing requirements. "Channel letter + LED" is a tier-2 description; pros need module-pitch and trim-cap-color decisions in the entry.
7. **Banner finishing details missing.** Hem widths, grommet spacing (typical 24" on center, corners + every 24"), pole-pocket sizing, rope/bungee mounting. Banner-vinyl entry has none of this. Same for SEG: frame depth tolerances, silicone-edge gauge, zipper alternatives.
8. **Mesh banner wind-load specifics.** "High-wind exterior" without referencing PRINTING United Alliance Building Wrap Best Practices Guide or local wind-load engineering coordination. Building-wrap entry should call out IBC/HBC wind-zone requirements.
9. **Yield / consumption math absent.** Sq-ft-per-roll, waste factor, panel-from-sheet calculations for ACM (4×8, 4×10, 5×10) and PVC. Estimators need this; substrates don't carry it.
10. **HP Latex R2000 vs HP Latex R (R1000/R2000) family confusion possible.** Worth confirming model name in the equipment vocab — `hp_r2000` vs newer R-series. Different ink, different MCS matrix entry.
11. **Outsourced print routing acknowledged but not modeled.** Gap analysis confirms WS Display does some HONBLUE printing (likely SEG dye-sub). No workflow entry models the "outsourced print" handoff, QC, color expectation, freight-back logistics.

Highest-leverage fix: write a single `color-management.md` reference doc (parallel to the MCS warranty bulletin reference) that any prepress / print / proofing workflow can cite. That gives every print-side entry a real color spine.

---

## Lens 3 — Print-Savvy Buyer (agency producer, brand director, CIP buyer)

Reading the KB as if I were buying from HONBLUE and using it to spec a job:

What works: the composition recipe pattern is unusually clear for a vendor knowledge base. The "when to use / when not to use" sections give a buyer the no-bullshit decision logic they normally have to extract over three phone calls. The Hawaii context sections, even with hand-wavy lifespan estimates, frame the right questions.

What's frustrating:

1. **Price bands are categorical and useless for actual budgeting.** `low / medium / high` doesn't help me pre-budget. Even a "$ / sq ft installed, Phase 1A estimate, ±30%" range — properly disclaimed — would unblock real buyer conversations. I understand the policy reason (this isn't a price list) but the absence shows.
2. **No side-by-side substrate comparison.** I want to know IJ180Cv3 vs Avery MPI 1105 vs Orafol 3951 vs IJ40 in a single table: cost-tier, durability-tier, conformability, MCS path, removability. Each lives in its own file; I have to read four files to compare four substrates.
3. **The "Hawaii one-tier-drop" heuristic is repeated everywhere.** It's not data, it's a reasonable-sounding assumption. A buyer reading three entries sees the same phrase three times and starts to think it's a measured value. Either document the source or rename it "Phase 1A heuristic pending field data."
4. **Lead-time bands are sometimes weeks (2-4 wks), sometimes business-days, sometimes "TBD."** Inconsistent units inside a single category.
5. **No "rejection criteria" / "what an unprintable file looks like."** Prepress-file-prep references customer-supplied PDF/X-4 but never says what gets bounced.
6. **Confidence 7 across nearly everything reads as "this is solid" — but every entry is `draft`.** The two signals together are confusing. Either entries below confidence 8 should be visually marked "unreviewed" in the TOC, or the rubric needs to be tightened so confidence 7 means something stricter.
7. **No proof process documented for buyers.** How many proof cycles? Who pays for re-proofs after artwork changes? Hard proof vs soft proof?
8. **No reorder / refresh cycle UX.** I wrap a fleet, four years later I want a refresh — what does HONBLUE retain (art files, color profile, panel templates)? Not documented anywhere I can find.

Highest-leverage fix: build a one-page substrate comparison matrix and a one-page product price-band matrix (with disclaimers). These are what buyers actually copy into their internal decks.

---

## Lens 4 — Non-Print Buyer (digital marketer with no LFG vocabulary)

This is the lens with the biggest UX gap. The KB is internal-by-design, but the day a chatbot / estimator / FAQ derives from it, the non-print buyer is the user — and they will fall off a cliff in the first sentence.

What blocks comprehension:

1. **No glossary.** MCS, ICS, UASG, PDAA, PCAW, WIA, ACM, SEG, T3, ASTM E84, ADA, MSDS, CIP, ICP — all used freely. There is no `_glossary.md`. Every acronym should resolve in one click.
2. **No "start here" / starter map.** A first-time buyer wants: "I have a storefront. What do I need?" The use-cases layer is designed to do exactly this, but with only 3 entries it can't yet. The whole UX hinges on use-cases being filled in.
3. **Jargon collisions break the mental model.** "fleet" is both a product subtype AND a use_context value. "wallpaper" is `wallpaper-b2b` not `wall-graphic`. "vinyl" can mean three different substrates. A non-print buyer needs the disambiguation up front, not buried in alias fields.
4. **The MCS warranty discussion is dense.** Three tiers, matrix references, ink/press combinations, geographic zones — the buyer just wants to know "how long will my wrap last in Hawaii?" The buyer-facing FAQs partially answer this but compete with the warranty-bulletin tier discussion.
5. **No "what HONBLUE does NOT do" page.** A digital marketer reading this might assume HONBLUE does mainland install, billboard advertising buys, etc. Scope boundaries are implicit.
6. **The aliases discipline is excellent.** "car wrap" → fleet-wrap, "Sintra" → pvc-sintra. This is one of the strongest non-print-buyer features in the KB; expand it aggressively and surface it in the eventual chatbot's first-touch matching.
7. **No images, no example matrix.** Knowledge-base text describing dimensional letters vs flat sign vs ADA signage will not land with a marketer the way three thumbnails would. The eventual collateral derivation needs an image bank; flag it as a Phase 2 dependency.

Highest-leverage fix: write `_glossary.md` as a flat A-Z list of every acronym + jargon term in the KB, with one-sentence definitions and a `see also: <id>` pointer. This is a 2-hour task that unblocks every downstream buyer-facing surface.

---

## Lens 5 — Developer Funneling This Downstream (chatbot / estimator / Supabase ingest)

What's right: YAML frontmatter discipline, ID = filename = canonical key, source_type tagging at section level, controlled vocabularies, two-level taxonomies that map cleanly to parent/subtype columns or lookup tables, `confidence_score` / `status` separation, `aliases:` as first-class field. The migration path described in README is genuinely clean.

What will break or slow ingestion:

1. **ID drift in cross-reference fields.** Multiple files reference `flat_sign`, `dimensional_letters`, `ada_signage`, `banner` (underscores; no such IDs). Canonical IDs are `flat-sign`, `dimensional-letters`, `ada-signage`, `banner-vinyl` / `banner-fabric` / `banner-mesh`. `install-fulfillment-oahu.md` and several products contain these silent breaks. This is the single highest-priority developer fix because it defeats the whole referential-integrity premise of the schema.
2. **Dangling references.** `avery-mpi-1105`, `orafol-3951`, `calendered-vinyl-7yr`, `3m-180mc`, `3m-8520-laminate`, `wet-application-install`, `local-fulfillment-oahu`, `press-operator-labor` are referenced but don't exist as files. Either add stubs (status `draft`, confidence 1, "structural placeholder") or remove the refs. Right now any link-checker will throw on every product entry.
3. **Vocabulary mismatch.** `_vocabularies.md` lists `wall_covering_textile` as a `wall_and_window_graphics` subtype; the actual entry is `wallpaper-b2b` with no `wall_covering_textile` subtype anywhere. Several other vocab subtypes have no entries (`monument_sign`, `routed_sign`, `endcap_display`, `hang_tag_signage`, `event_backdrop` in tradeshow vs use-case parent, etc.). Decide: are these structural placeholders or is the vocab aspirational?
4. **No formal schema.** Frontmatter shape is enforced by templates, not a JSON Schema. Add one — even a permissive draft — so CI can validate every PR. The fact that confidence_score sometimes appears as a string ("7") and sometimes a number (7) and sometimes embedded in a YAML block scalar will bite Supabase ingest later.
5. **Arrays formatted inconsistently.** `appears_in_use_cases:[]` (no space, inline empty), `typical_industries:\n  - corporate` (block list), `certifications: []` (inline). All parse, but the eventual ETL will need to normalize. Pick one convention.
6. **Markdown body section tags are a great signal but not strictly enforced.** `[honblue_standard]` is sometimes `[industry_standard + honblue_standard]` — that's fine but means downstream consumers need to handle compound tags. Define the grammar.
7. **TOC is hand-maintained.** Counts and last-updated lines will drift. Generate it from frontmatter.
8. **No graph file.** Cross-refs are scattered across files. For a chatbot you'll want a single `relations.json` (or equivalent) that says "fleet-wrap uses [3m-ij180cv3, 3m-8519-laminate, ...]; 3m-ij180cv3 used_by [fleet-wrap, ...]." Auto-derivable; not yet derived.
9. **`appears_in_use_cases` is mostly empty across products.** With only 3 use-case entries this is structural, but the chatbot's "where does this product show up?" question goes unanswered. Use-case build-out is gating downstream UX.
10. **No schema_version on entries.** Future schema migrations have nothing to pivot on. Add `schema_version: 1` to every entry now while it's cheap.
11. **No file-naming validator.** Filename should equal `id`. Easy to drift. Trivial lint.
12. **References folder has one file.** Reference docs should probably be a peer type with its own template; currently `_references/` is a one-off bucket.
13. **`production_mode: hybrid` with empty `outsource_partner:`** — looking at backlit-signage. Acceptable as draft but flag as required-when-hybrid in schema.

Highest-leverage fix: write a 20-line Python validator (or even bash + grep) that does three things on every commit: (a) every `id:` in a cross-ref field exists as a file, (b) filename equals `id` field, (c) every controlled-vocab field uses an allowed value. That single tool catches all the silent breaks above and protects the schema as you scale.

---

## Lens 6 — Legal / T&C Expert (writing terms from operational reality)

This is the most underweighted lens in the KB. Every entry surfaces operational facts that should each generate a contract clause; nothing in the structure pulls those clauses through. The KB is the right place to seed the T&C — every "customer responsibility" callout, every "out of scope" line, every "Hawaii reality" caveat is a contract obligation in waiting — but the connection isn't made.

Clauses the KB implies but doesn't surface:

1. **Force majeure (Hawaii-specific).** No mention anywhere of hurricane, tsunami, volcanic activity, trade-wind storm closure, port shutdown, Young Brothers strike. In Hawaii these are foreseeable. The neighbor-island freight entry mentions "weather delay" but no contract-language anchor.
2. **Inter-island freight liability.** Young Brothers LCL has a tariff with explicit damage caps (typically $50 per package or weight-based per their published tariff). HONBLUE pricing has to pass that limitation through, or HONBLUE eats the difference. Not mentioned anywhere.
3. **Customer-supplied art warranty / IP indemnification.** Every product entry assumes customer-supplied artwork. No clause for: customer warrants right to use the art; customer indemnifies HONBLUE for trademark/copyright infringement; HONBLUE retains no archival obligation absent separate agreement. Prepress-file-prep is the obvious anchor.
4. **Surface condition disclaimer.** Install entries note Bondo, aftermarket paint, repaints, unprimed plastic as adhesion risks. These should produce a contract clause: "Substrate adhesion is warranted only on factory-original OEM finishes in good condition; HONBLUE is not liable for adhesion failures, clearcoat lift on removal, or paint damage where pre-existing bodywork, aftermarket coatings, or surface contamination is present." The KB has every fact; the clause does not exist.
5. **Site readiness / access conditions.** Install-fulfillment-oahu and vehicle-wrap-install entries describe access challenges. No contract clause for "customer responsible for indoor or sheltered install space, electrical access, restroom access; standby / re-trip charges for failed access."
6. **Weather-window clauses for outdoor install.** Trade winds, surface temp, rain — all noted operationally. No contract language for rescheduling at HONBLUE's discretion when conditions fall outside 3M PCAW application-temperature ranges.
7. **Removal / removability disclaimer.** Even "ultra-removable" films can damage aged or repainted clearcoat. No clause for "removability service warrants clean removal only from factory-OEM finishes less than X years old, applied within Y years prior; clearcoat damage on removal is customer risk on out-of-spec surfaces."
8. **ADA code-compliance disclaimer.** ADA signage entries describe code compliance but make no contract distinction between "we produce to your spec" and "we warrant compliance with the 2010 ADA Standards, Hawaii state amendments, and AHJ interpretation." The latter is a real liability HONBLUE almost certainly doesn't want. Hawaii has supplementary state requirements; California Title 24 is flagged as a question. Buyer expects compliance; vendor needs disclaim language.
9. **Electrical scope at backlit handoff.** Backlit-signage entry notes "HONBLUE crew works alongside licensed electrician for power connection." Contract needs to clarify: HONBLUE provides sign + low-voltage internals; customer-licensed electrician is responsible for primary power, disconnect, conduit, AHJ inspection. Where is this language?
10. **Permit responsibility.** Building wraps, exterior illuminated signage, monument signs, ADA installs in regulated facilities — all require permits. Building-wrap entry flags it; no clause for who pulls the permit, who pays the fee, what happens if denied.
11. **Structural / wind-load engineering disclaimer.** Building wrap entry references engineering coordination. T&C needs to clarify: HONBLUE supplies graphic and install labor; structural engineering, anchor design, scaffold permits are customer / GC / structural engineer scope.
12. **Color-match standard and disclaimer.** Fleet FAQ says "PMS within achievable CMYK gamut; some specialty colors cannot be hit exactly." This is fine prose; it's not contract language. Buyer will read it three months later and dispute. T&C needs: "Color match warranted to Delta-E ≤ X against an approved hard proof; specialty PMS (fluorescents, metallics, deep saturations), batch-to-batch substrate variation, and aging are excluded."
13. **Material substitution disclosure.** Substitute-substrate tiers (`direct_equivalent`, `acceptable_substitute`, `emergency_substitute`) are a real operational reality and a real legal risk. Substituting out of MCS = different warranty. The substitution must be disclosed to customer in writing before run, not absorbed.
14. **Payment terms, deposit, change orders, cancellation, restocking, storage demurrage.** None of these are KB topics but the KB is where every operational reality that touches them lives.
15. **Hazmat / SDS / VOC.** Primer 94 is hazmat for air freight, has SDS, has VOC limits in California. Customers in regulated facilities (hospitals, ports, military) may require SDS submission. Not mentioned in any substrate entry.
16. **Data retention policy.** Customer art, color profiles, install photos — how long does HONBLUE retain? GDPR/CCPA mostly N/A for B2B but Hawaii state has its own framing; reasonable defaults should exist.
17. **Subcontractor / outsourced production disclosure.** WS Display does some HONBLUE print per gap analysis. Customer contracts need a "production may be performed by qualified subcontractors under HONBLUE's standards" clause, or customer-direct disclosure for outsourced fabrication.
18. **Photography / publicity release.** Marriott, Royal Hawaiian, donor walls — referenced as proof points. Are there signed publicity releases? Use of customer brand in HONBLUE marketing should have a written grant.

Highest-leverage fix: add a `legal_implications:` YAML field to every entry that has operational gotchas, listing the T&C clause(s) the entry implies (e.g., `legal_implications: [surface-condition-disclaimer, removability-disclaimer, color-match-tolerance, mcs-substitution-disclosure]`). Then build a parallel `_terms/` folder where each clause lives as a markdown entry sourced from the operational entries that triggered it. The T&C drafter consumes that folder; SMEs review by entry; legal blesses the merged set. The KB becomes both the operational truth and the contractual source-of-record.

---

## Cross-cutting recommendations (priority order)

1. **Run the developer-lens integrity sweep first.** Fix the underscore-vs-hyphen ID drift in `fulfillment/install-fulfillment-oahu.md` and any product files that reference `flat_sign / dimensional_letters / ada_signage / banner`. Add stub entries for the half-dozen dangling refs (Avery MPI 1105, Orafol 3951, 3m-180mc, 3m-8520-laminate, calendered-vinyl-7yr, wet-application-install, press-operator-labor, local-fulfillment-oahu). Build the 20-line validator. This protects every other lens's downstream work.
2. **Convert "Phase 1A heuristic" content from prose to flagged status.** The "Hawaii one-tier-drop" expectation is in every entry. Either replace with field data (Stan/Dave/install lead) or visually mark every line as `[heuristic — pending field data]`. Buyers reading three entries currently see it as measured.
3. **Use-case build-out is the biggest UX unblocker.** Three entries cannot carry the "buying occasion" axis. Sales-center, donor-wall, event-backdrop are good seeds. Next priority candidates by ICP density: property-refresh (hospitality + corporate), seasonal-menu-rollout (hospitality + retail F&B), branch-network-refresh (financial-services + retail), ADA-compliance-update (all). Each unblocks the non-print-buyer lens and gives every product a real `appears_in_use_cases:` list.
4. **Write three reference docs in parallel.** `_glossary.md` (acronyms + jargon), `_references/color-management.md` (the color spine print workflows can cite), and a substrate-comparison matrix (one wide table for the substrate axis). All three are days-of-work, all three unblock multiple lenses.
5. **Decide the T&C posture explicitly.** Either the KB seeds the T&C (recommended — every gotcha already lives here) or T&C is out of scope (and you set up a separate process). Right now it's implicit and the legal layer is missing. The `legal_implications:` field is the lowest-cost path to the first option.
6. **Confidence + status semantics.** Adopt the rule: any entry below confidence 8 OR not at `sme-reviewed` status is rendered with a "DRAFT — do not use for customer claims" badge in the eventual TOC view. Otherwise the rubric is telling readers two things at once and they hear the wrong one.
7. **SME engagement is the bottleneck the architecture predicted.** Three named SMEs (Stan, Dave, install lead) plus press operator, finishing operator, prepress lead, dispatch are referenced as owners of ~70 entries. The two-phase build assumed SME review would be fast; it has not happened yet for any entry. Time-box a half-day session per SME with a printed batch of their owned entries; SMEs annotate; Henry merges. This is the explicit Phase 1B activation step and it is gating customer-facing derived outputs.

---

## What's genuinely strong (don't lose this)

The three-axis split (industries / products / use-cases) with four atomic types underneath is the right architecture for an LFG shop. `source_type` discipline at the section level — manufacturer / industry / honblue — is a discipline most vendor KBs never adopt and is the reason this one will be defensible later. The composition recipe pattern (substrate + workflow + labor + fulfillment named under a product with use_context-keyed variants) is the right shape for both SKU-ification and chatbot consumption. The build-then-review approach (Phase 1A self-driven, Phase 1B SME refinement) is the right call against an SME-calendar bottleneck. The aliases field is unusually well-thought-through. The Hawaii-specific operational reality (neighbor-island freight, marine-adjacent, trade winds, security-cleared installs) being modeled as first-class operational facts rather than footnotes is correct and rare.

Hold these. Fix the integrity issues. Get SMEs in the room. Decide on the legal layer. The KB will support an intake assistant, estimator, and chatbot exactly as the README promises — but only after Phase 1B happens.
