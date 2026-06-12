import { useState, useMemo, useEffect, useRef } from "react";
import { useQuery, useQueries } from "@tanstack/react-query";
import { fetchEntry, fetchAll, queryKeys } from "./lib/api.js";
import { PRODUCT_PARENTS } from "./lib/kb-shapes.js";
import { getEstimate, ESTIMATOR_SOURCE } from "./lib/estimator/index.js";
import { FINISHING_CATEGORIES, FINISHING_META, GROUP_TO_CATEGORY, categoryOf, finishingLabel } from "./lib/intake/finishingCategories.js";
import { isOutOfSpec, getOutOfSpecReason } from "./lib/intake/substrateChecks.js";
import { partnerLabel } from "./lib/kb/partners.js";
import { BLOCKLIST, scrubText, customerReasonText } from "./lib/scrub.js";
import wordmarkNavy from "./assets/honblue-wordmark-navy.svg";
import wordmarkWhite from "./assets/honblue-wordmark-white.svg";

// Optional: drop a Formspree/Basin/webhook URL here to collect feedback centrally.
// Leave "" to capture feedback locally in the tester's browser (export via the widget).
const FEEDBACK_ENDPOINT = "";

/* ============================================================================
   HONBLUE SALES INTAKE — LFG Multi-Product (Prototype v2)

   Four products, one generic engine. Each product's decision tree is GROUNDED IN
   THE KB (window-graphic / wall-graphic / floor-graphic / wallpaper-b2b .md files),
   re-checked against the actual KB composition decision logic — not approximated.

   DESIGN PRINCIPLES
   - Deterministic. No LLM. Branching lives in the PRODUCTS data object (= future
     Supabase questions/options/branching/compositions tables). React is a dumb engine.
   - Verbiage is LAYPERSON-FIRST (rep talking to a non-expert client). Every option and
     resolved product also carries KB material detail behind an (i) popup — exact 3M
     product names, perforation specs, certifications — for the discerning buyer.
   - "I don't know" handled four ways: show_stopper / proxy / default / range.
   - Each product has its own real branch logic + special mechanics:
       window    : printed-vs-decorative first (Fasara is selected, not printed)
       wall      : indoor/outdoor → permanence → removability → GREENGUARD; textured→assess
       floor     : UL slip-resistant laminate is MANDATORY (forced, not optional);
                   1-year reality reset; outdoor routes out
       wallpaper : industry segment routes first; paste vs peel-and-stick; WIA install
   - Five-stage flow: Customer → Job → Products (pick product, spec, loop) → Review → Quote.
   - Nothing persists. For passing water through + collecting rep feedback.
   ========================================================================== */

/* ----------------------- KB material detail (popup content) ----------------------- */
const MATERIAL_KB = {
  "3m-ij8150-clearview": { name: "3M Envision IJ8150 Clear View", body: "Optically clear cast film. Your graphic prints on transparent material — printed areas show the design, unprinted areas stay fully see-through. Best for selective storefront branding and office glass partitions. Note: light/white colors depend on the press having white-ink capability." },
  "3m-8170-perforated-window": { name: "3M 8170 Perforated Window Film", body: "Full-coverage film with thousands of tiny holes (~50% open). The graphic looks solid from outside; from inside you see through the perforations. P40 = richer color / more opaque graphic. P50 = more interior visibility. Common for full storefront windows and vehicle rear windows." },
  "3m-fasara": { name: "3M FASARA Glass Finishes", body: "Pre-decorated polyester film — 100+ catalog designs (frosts, patterns, textures, linen, rice-paper looks). NOT printed: the customer picks a design by SKU. Wet-applied. Class A fire rating, ~5-year warranty. The industry standard for privacy partitions, healthcare exam rooms, and hospitality interiors." },
  "3m-ij40": { name: "3M IJ40 calendered vinyl", body: "Polymeric calendered vinyl — the cost-effective workhorse for indoor commercial wall murals. ~5-7 yr indoor. The default for most interior wall work that doesn't need cast-film conformability or a sustainability cert." },
  "3m-ij180cv3": { name: "3M IJ180Cv3 cast vinyl", body: "Premium cast vinyl. Conforms to texture, curves, and rivets; the durable choice for permanent exterior architectural walls. ~4-5 yr in Hawaii outdoor exposure. MCS-warranty eligible with matching laminate." },
  "3m-ij180mc-10ur": { name: "3M IJ180mC-10UR ultra-removable", body: "Cast film engineered for clean removal with no heat or chemicals. Purpose-built for lease compliance, rotating campaigns, and pop-ups where the wall must be left undamaged." },
  "3m-envision-lx480mc": { name: "3M Envision LX480mC (non-PVC)", body: "Non-PVC print film, GREENGUARD Gold certified — supports LEED and WELL building programs. The choice for healthcare, schools, and sustainability-spec brands. Hawaii's healthcare/hospitality pipeline drives steady demand." },
  "3m-ij8624": { name: "3M IJ8624 textured-wall film", body: "Specialty film for textured surfaces — stucco, concrete block, brick (common on Hawaii commercial exteriors). Requires specialized applicator tools and a longer install. Routed to a site assessment, not auto-quoted." },
  "3m-3645-floor-laminate": { name: "3M 3645 UL slip-resistant floor laminate (luster)", body: "UL-classified slip-resistant overlaminate. REQUIRED on every commercial floor graphic for code-compliant slip resistance — included as a safety standard, never an optional upgrade. Matte variant (3647) available where low-glare is needed." },
  "type-ii-vinyl": { name: "Type II commercial vinyl wallcovering", body: "The commercial wallcovering standard — durable, Class A fire rated, paste-applied. 10-20 year service life. Used in hotels, corporate, and premium retail." },
  "non-woven": { name: "Non-woven wallcovering", body: "Dimensionally stable, breathable, easier clean removal than vinyl. Paste-applied. A common modern commercial choice." },
  "antimicrobial-wallcovering": { name: "Antimicrobial wallcovering", body: "Wallcovering with an antimicrobial surface for healthcare and infection-control environments. Specified for patient rooms, exam rooms, clinical corridors." },
  "peel-and-stick-wallcovering": { name: "Peel-and-stick wallcovering", body: "Removable, self-adhesive wallcovering for tenant improvements, pop-ups, and rental properties. Designed for clean removal at end of lease — no paste, no professional removal." },
  // ----- A-Frame Sign -----
  "plasticade-a-frame": { name: "Plasticade A-Frame hardware (Signicade / Simpo II)", body: "Reusable sidewalk A-frame: Signicade Deluxe (24×36), Signicade MDX (18×24), or Simpo II (22×28 with Sign Rider). Tool-less Quick-Change slot lets the customer swap blanks per promotion. Outdoor placement requires sand ballast — Hawaii trade winds need max recommended weight." },
  "corrugated-polypropylene": { name: "Corrugated polypropylene (Coroplast 4mm)", body: "The standard sidewalk A-frame and yard-sign blank — 1–2 year outdoor life. Lightweight, weather-resistant, low-cost. Quick-Change rotation friendly; customer can refresh blanks per promotion cycle." },
  "foam-board": { name: "Foam board (3/16\" white)", body: "Lightweight rigid board for indoor sign blanks, POP, and event displays. Not suitable for outdoor — moisture warps it. Standard interior A-frame, retail counter, conference signage." },
  "aluminum-sheet": { name: "Aluminum sheet (0.040\")", body: "Premium long-life rigid blank — multi-year service vs. Coroplast's 1–2 years. Used when the customer wants a permanent A-frame, ADA-adjacent identifier, or any rigid sign where corrosion-resistant longevity matters. Hawaii salt-air friendly." },
  // ----- Acoustic Panel -----
  "polysorb-acoustic-panel": { name: "Polysorb PET-fiber acoustic panel", body: "PET-fiber acoustic panel — 1/2\" smooth face (NRC 0.45, Class D) or 1\" ironed face (NRC 0.85, Class A). Class A fire rating on both. Catalog of solid colors; print-receptive face supports graphic-wrap option for branded environments. Tested per ISO 354 / ASTM C423." },
  // ----- ADA Signage -----
  "cast-acrylic-ada": { name: "Cast acrylic (1/8\" for ADA)", body: "Cast acrylic substrate for premium ADA signage with photopolymer raised characters and Braille. Hospital / institutional spec — multi-decade indoor service. Compliance-critical: contrast ratio, character height, mounting height all verified per ADA standard." },
  "pvc-sheet-ada": { name: "PVC sheet (for entry-tier ADA)", body: "Lower-cost PVC substrate for entry-tier ADA signage with raster (engraved) Braille. Budget-constrained or low-volume programs. Still ADA-compliant but lower premium aesthetic vs. photopolymer-on-acrylic." },
  // ----- Backlit Signage -----
  "channel-letter-can": { name: "Channel letter cabinet (fabricated)", body: "Fabricated metal/acrylic channel letter can — outsourced to specialty channel letter shop or fabricated in-house. Forward-lit (translucent face glows) or reverse-channel halo-lit (opaque face, halo behind). Requires licensed electrician for permanent power; permit typically required." },
  "3m-3635-blockout": { name: "3M 3635-220 Blockout film", body: "Opaque light-blocking vinyl used as the back layer in light boxes and channel letter constructions to prevent unwanted light leakage. Part of the 3M 3635 Light Management family." },
  "3m-3635-diffuser": { name: "3M 3635-30 Diffuser film", body: "Translucent diffuser vinyl used in light boxes and channel letters to even out LED illumination across the face. Part of the 3M 3635 family." },
  "3m-3635-daynight": { name: "3M 3635 Day/Night film", body: "Specialty translucent vinyl that displays different graphics in ambient daylight vs. backlit night conditions. Premium light-management product for storefronts and high-touch architectural signage." },
  "backlit-acrylic": { name: "Backlit acrylic panel (1/4\"–1/2\")", body: "Clear or translucent acrylic for edge-lit signs and light box faces. Edge-lit construction uses LED strips at panel edges; very slim profile, premium architectural look. For light boxes, face is typically printed with a translucent vinyl front." },
  // ----- Banner Fabric (SEG) -----
  "seg-fabric": { name: "SEG dye-sublimation fabric", body: "Polyester knit fabric with sewn silicone-edge gasket. Dye-sub printed — vibrant, fabric-look, no visible mounting hardware. Designed for repeated install/remove cycles in a matching aluminum-extrusion SEG frame. Standard tradeshow backwall + architectural fabric panel substrate." },
  "seg-frame-aluminum": { name: "SEG aluminum-extrusion frame", body: "Aluminum-extrusion frame system with silicone-edge slot (4.5mm standard) that holds SEG fabric in tension. Tradeshow systems are customer-portable; architectural systems are wall-mounted. Frame is a long-life capital purchase; fabric panel rotates with brand refresh." },
  // ----- Banner / mesh / wraps -----
  "mesh-banner-standard": { name: "Mesh banner (standard 260–300 g/m²)", body: "Perforated PVC mesh banner — ~70:30 vinyl-to-holes ratio for wind permeability. Standard grade for construction fence wraps and short-to-medium duration outdoor work. Welded edges, grommets at ~20\" intervals. Not laminated — would defeat wind permeability." },
  "mesh-banner-heavy": { name: "Mesh banner heavyweight (300+ g/m²)", body: "Heavyweight mesh for multi-year service: stadium exteriors, multi-story building wraps. Multi-year UV-resistant grade with reinforced grommets at engineered mounting points. Often paired with wind-load engineering for high-elevation installs." },
  "vinyl-banner-13oz": { name: "13oz scrim vinyl banner", body: "Industry-standard outdoor vinyl banner — commodity LFG category. Latex or UVgel printed on roll-to-roll press; hemmed edges, grommets at 24–36\" intervals. ~1–2 year outdoor life. Available up to ~15–16 ft seamless; larger sizes have sewn seams." },
  "vinyl-banner-18oz-blockout": { name: "18oz blockout vinyl (double-sided)", body: "Heavy 18oz vinyl with opaque blockout middle layer — required for true double-sided banner printing (pole banners, hanging banners). Reinforced pole pockets sewn top and bottom; longer service life than 13oz." },
  "pvc-sheet-10mm": { name: "PVC sheet 10mm (premium rigid)", body: "Premium rigid PVC sheet for project-announcement signs and high-tier construction barricade graphics. CNC-routed to size; mounting hardware for freestanding posts or fence-mount. 1–3 year service life through construction-to-completion timelines." },
  "acm": { name: "ACM (aluminum composite material)", body: "Premium architectural rigid sign panel — aluminum-skin sandwich panel with polymer core (Dibond, AlumaPanel, etc.). Lightweight, flat, durable for permanent commercial signage. CNC-routable, paint-receptive. Multi-year outdoor durability for project announcements and storefront signs." },
  "3m-7125-cut-vinyl": { name: "3M 7125 cut vinyl (solid color cast)", body: "Premium cast vinyl in solid colors for plotter-cut text and shapes — no printer required. Used for cut-vinyl stickers, vehicle lettering, window text, simple-graphic decals. 5–7 year outdoor durability." },
  "3m-overlaminate": { name: "3M overlaminate (general)", body: "Clear protective overlaminate that extends graphic life and adds scratch/UV resistance. Standard finishing layer on premium long-life outdoor stickers, decals, and architectural graphics. Glossy or matte finish options." },
  // ----- Dimensional letters, dry-erase, event floor mat, flat sign -----
  "cast-acrylic-letters": { name: "Cast acrylic (1/2\"–3/4\" for letters)", body: "Cast acrylic blanks CNC-routed into letter outlines for premium dimensional letters. Flame-polished or buff-polished edges. Stand-off mounting most common for the premium architectural look. 10+ year indoor service life; cast acrylic does not yellow." },
  "pvc-sheet-6mm": { name: "PVC sheet 6mm (Sintra)", body: "Mid-weight rigid PVC sheet — the interior commercial signage workhorse. CNC-routed to size, paint- and vinyl-receptive face. 10+ year indoor service life. Used for wayfinding, TI signage, identification panels, and routed dimensional letters at the standard tier." },
  "walltalkers-wallcovering": { name: "Walltalkers premium dry-erase wallcovering", body: "Koroseal Walltalkers — 6-variant family: Matte-Rite / Nu-Vu-Rite (standard dry-erase, CA IAQ 01350), Project-Rite (projectable), Mag-Rite / Mag-Rite 59 (magnetic content), Projectable Mag-Rite (all three combined). Premium tier for corporate, institutional, hospitality. Requires ≥3-year-experience installer for warranty." },
  "hb-dry-erase-vinyl": { name: "HB Dry Erase vinyl (FDC 4 mil)", body: "Promotional-grade dry-erase vinyl — cost-effective tier for retail, café, classroom, interactive POP environments. 4 mil printed vinyl with dry-erase surface. Lower premium than Walltalkers but appropriate for shorter-cycle or budget-constrained applications." },
  "seal-write-laminate": { name: "SEAL Write dry-erase conversion laminate", body: "Clear over-laminate that converts an existing printed wall graphic into a dry-erase surface. Used when the customer wants both branded graphic AND dry-erase functionality on the same wall — applied as a finishing layer over a standard printed wall mural." },
  "jessup-matador-floor-mat": { name: "Jessup Matador floor mat (40 mil fine-texture vinyl)", body: "Reverse-printed 40 mil fine-texture vinyl floor mat (Jessup item 6511). Lays flat without adhesive — no floor residue at event end. Reusable across multiple deployments. Optional clear non-slip backer (item 6015) adds placement security for high-traffic booths. Standard tradeshow floor-mat substrate." },
  // ----- Magnetic, rigid-board family (kiosk / magnetic / POP / menu / rigid-board) -----
  "magnetic-vinyl": { name: "Magnetic vinyl (printed flexible magnet sheet)", body: "Flexible magnetic substrate with print-receptive face. Used for vehicle-door removable branding, promotional fridge magnets, magnetic POS / shelf talkers, asset tags. Indoor multi-year; vehicle outdoor 1–3 yrs (UV-limited). Cleanly removable — no adhesive residue." },
  "acrylic-sheet": { name: "Acrylic sheet (clear / colored cast)", body: "Cast acrylic sheet for premium clarity, depth, and durability — typically 1/8\" to 1/2\" thick. Used in rigid-board printing, menu boards, premium POP, edge-lit faces. CNC-routed, flame-polished, drilled for mounting hardware. 10+ year indoor service life; cast acrylic does not yellow." },
  "polycarbonate": { name: "Polycarbonate sheet", body: "Impact-resistant rigid sheet substrate — used where breakage risk matters (high-traffic POP, industrial signage, glazing-adjacent). More durable than acrylic to impact; slightly less clear. Direct-flatbed printable." },
  "honeycomb-paperboard": { name: "Falconboard / honeycomb paperboard", body: "Eco-positioned rigid board substrate — recyclable, paper-based core with print-receptive face. Used for sustainability-spec POP, event displays, and short-to-medium-term rigid printing where eco messaging matters. Indoor only — moisture-sensitive." },
  "wood-substrate": { name: "Wood panel substrate", body: "Premium natural-material rigid panel (typically baltic birch ply, MDF, or finished wood face). Used for high-end retail, hospitality, premium architectural rigid signage where natural-material aesthetic matters. Direct flatbed printable; CNC routable." },
  // ----- Step-and-repeat, T3VersaFrame, tradeshow, vehicle decals, wall art, protection, wayfinding, yard signs -----
  "t3versaframe-system": { name: "T3VersaFrame (HONBLUE proprietary modular display)", body: "HONBLUE's tool-free modular display frame system — twist-lock assembly, magnetic-compatible inserts, Litebox / Wandlite illuminated variants, hanging hardware. Accepts ACM, PVC, acrylic, SEG fabric inserts. Differentiated by single-vendor frame + graphic production. Reusable across multiple campaigns; insert refresh is the recurring touchpoint." },
  "retractable-banner-stand": { name: "Retractable banner stand hardware", body: "Self-contained retractable banner stand chassis — typically vendor-turnkey hardware (Orbus, WS Display, Testrite). HONBLUE produces the fabric or vinyl insert; the chassis is the long-life capital. Tradeshow + event use; one-person setup, fits in a carrying case." },
  "vista-system-modular": { name: "Vista wayfinding modular system", body: "Vista System modular wayfinding hardware — curved-profile aluminum extrusions with insertable graphic panels. HONBLUE is a Vista System Partner. Designed for adaptability (room/function/tenant changes via insert swap). Healthcare + hospitality + institutional standard." },
  "artist-photo-paper": { name: "Artist photo paper (gloss / matte)", body: "Premium photo print substrate — gloss (Artist Photo Paper 2063) or matte (2064). Used for wall art, gallery prints, hospitality decor, residential photo prints. Latex print compatible. Optional overlaminate for fade protection in sun-exposed display." },
  "clearshield-wall-armor": { name: "ClearShield Wall Armor (ASTM F793 Type II)", body: "Liquid-applied protective coating — ASTM F793 Type II Certified. Cures in place. Compatible with specific wall substrates (DreamScape, KoroGraphics Abaco Beach, PhotoTex, UltraFlex Wallscapes). Roll-to-Roll application (Marabu StarLam 1600R). Stain / scratch / abrasion resistance for high-traffic public areas." },
  "3m-8991-protection-film": { name: "3M 8991 polyester hardcoat protection film", body: "Substrate-agnostic protection film — anti-graffiti and chemical resistance via polyester hardcoat surface. Applied as overlaminate on existing wall graphics or wallcoverings. Alternative to liquid coating when substrate is not on ClearShield compatible list." },
  "h-wire-stake": { name: "H-wire stake (yard sign hardware)", body: "Galvanized wire H-stake for ground-deploy yard signs — slots into the bottom of 4mm or 6mm Coroplast. Customer self-deploy: push the stake into the lawn or soft ground; the sign drops into the wire slots. Real estate, political, event, garage-sale standard. Hawaii trade winds: angle stakes leeward, weight bottom on hard-pack ground." },
  "fabric-poster-substrate": { name: "Fabric poster / fabric backdrop substrate", body: "Lightweight dye-sub polyester fabric — wrinkle-free, lays flat, packable. Used as a budget alternative to SEG fabric for single-use event backdrops and pop-up displays where the silicone-edge gasket isn't needed." },
};

/* substrate override options per product — what the rep can swap to in Review */
const SUBSTRATE_OPTIONS = {
  window_graphic: ["3m-ij8150-clearview", "3m-8170-perforated-window", "3m-fasara"],
  wall_graphic: ["3m-ij40", "3m-ij180cv3", "3m-ij180mc-10ur", "3m-envision-lx480mc", "3m-ij8624"],
  floor_graphic: ["3m-ij40", "3m-envision-lx480mc"],
  wallpaper: ["type-ii-vinyl", "non-woven", "antimicrobial-wallcovering", "peel-and-stick-wallcovering"],
  a_frame_sign: ["corrugated-polypropylene", "foam-board", "aluminum-sheet"],
  acoustic_panel: ["polysorb-acoustic-panel"],
  ada_signage: ["cast-acrylic-ada", "pvc-sheet-ada"],
  backlit_signage: ["channel-letter-can", "3m-3635-blockout", "3m-3635-diffuser", "3m-3635-daynight", "backlit-acrylic"],
  banner_fabric: ["seg-fabric"],
  banner_mesh: ["mesh-banner-standard", "mesh-banner-heavy"],
  banner_vinyl: ["vinyl-banner-13oz", "vinyl-banner-18oz-blockout"],
  barricade_graphic: ["mesh-banner-standard", "corrugated-polypropylene", "pvc-sheet-10mm", "acm"],
  building_wrap: ["mesh-banner-heavy", "vinyl-banner-13oz"],
  custom_sticker: ["3m-ij40", "3m-ij180cv3", "3m-7125-cut-vinyl"],
  dimensional_letters: ["cast-acrylic-letters", "pvc-sheet-6mm", "acm", "channel-letter-can"],
  dry_erase_wall: ["walltalkers-wallcovering", "hb-dry-erase-vinyl", "seal-write-laminate"],
  event_floor_mat: ["jessup-matador-floor-mat"],
  flat_sign: ["acm", "pvc-sheet-6mm", "cast-acrylic-letters", "corrugated-polypropylene"],
  fleet_wrap: ["3m-ij180cv3", "3m-envision-lx480mc", "3m-ij180mc-10ur"],
  kiosk_wrap: ["3m-ij180cv3", "3m-ij180mc-10ur"],
  magnetic_sign: ["magnetic-vinyl"],
  pop_retail: ["corrugated-polypropylene", "foam-board", "honeycomb-paperboard", "pvc-sheet-6mm"],
  pos_menu_signage: ["pvc-sheet-6mm", "acrylic-sheet", "corrugated-polypropylene"],
  rigid_board_print: ["corrugated-polypropylene", "foam-board", "honeycomb-paperboard", "pvc-sheet-6mm", "acm", "acrylic-sheet", "polycarbonate", "aluminum-sheet", "wood-substrate"],
  step_and_repeat_backdrop: ["seg-fabric", "vinyl-banner-13oz", "fabric-poster-substrate"],
  t3versaframe: ["t3versaframe-system", "acm", "seg-fabric", "acrylic-sheet"],
  tradeshow_display: ["seg-fabric", "vinyl-banner-13oz", "retractable-banner-stand"],
  tradeshow_hardware_rental: ["retractable-banner-stand", "seg-frame-aluminum"],
  vehicle_decal: ["3m-ij180cv3", "3m-ij40", "3m-7125-cut-vinyl", "3m-8170-perforated-window", "magnetic-vinyl"],
  wall_art_poster_print: ["artist-photo-paper", "acrylic-sheet", "acm"],
  wall_protection_coating: ["clearshield-wall-armor", "3m-8991-protection-film"],
  wayfinding_system: ["vista-system-modular", "acm", "pvc-sheet-6mm", "cast-acrylic-ada"],
  yard_sign: ["corrugated-polypropylene", "acm"],
};

/* ============================================================================
   KB SCHEMA LAYER — sub-batches 22–25 (schema v1.0)
   Coded against _schema.md / _vocabularies.md, which are the authoritative contract.
   NOTE: the sub-batch-22 SME closure log records a DIFFERENT enum set for the three
   install fields (install_environment / install_scope_modifiers / mounting_method).
   Per Henry's 2026-06-02 decision the schema+vocab values below are authoritative for
   the intake tool; the SME-log values are treated as stale pending KB reconciliation.
   ========================================================================== */
const KB_ENUMS = {
  // install dimensions (labor entries + composition labor blocks)
  install_environment: ["interior", "exterior_standard", "exterior_high_elevation", "exterior_marine_adjacent", "active_business", "active_clinical", "active_jobsite"],
  install_scope_modifiers: ["surface_prep", "existing_removal", "permit_pulling", "electrical_coordination", "structural_engineering", "high_elevation_equipment", "night_install", "infection_control", "traffic_control"],
  mounting_method: ["adhesive_mount", "vhb_tape", "through_bolt", "stand_off", "french_cleat", "pad_mount", "magnetic", "flag_mount", "post_mount", "direct_print"],
  // product/composition enums
  customization_flag: ["yes", "no", "limited"],
  substrate_tier: ["budget", "standard", "premium", "specialty"],
  production_mode: ["in_house", "outsourced", "hybrid"],
  division: ["lfg", "reprographics", "digital_print", "offset_print", "promotional_items", "rentals", "managed_print_services", "direct_mail"],
};
const TIER_RANK = { budget: 0, standard: 1, premium: 2, specialty: 3 };
const TIER_LABEL = { budget: "Budget", standard: "Standard", premium: "Premium", specialty: "Specialty" };
const DIVISION_LABEL = { lfg: "LFG (Large Format Graphics)", reprographics: "Reprographics", digital_print: "Digital Print", offset_print: "Offset Print", promotional_items: "Promotional Items", rentals: "Rentals", managed_print_services: "Managed Print Services", direct_mail: "Direct Mail" };

// YAML 1.1 quirk (documented in _vocabularies.md next to customization_flag): unquoted
// yes/no parse as YAML booleans. Coerce boolean true→"yes", false→"no"; "limited" is string-only.
function customFlag(v) {
  if (v === true || v === "yes") return "yes";
  if (v === false || v === "no") return "no";
  if (v === "limited") return "limited";
  return "no";
}
// pull the first integer out of a KB size string ("54 x roll-length", "240 x 1000 …", "54_width");
// returns null for prose values ("panel_widths", "Multi-room unlimited") so no false size flags fire.
function parseInches(v) { if (v == null) return null; const m = String(v).match(/\d+/); return m ? parseInt(m[0], 10) : null; }
// graceful substrate-label resolution: degrade to a prettified id when the id isn't in
// MATERIAL_KB (handles the 14 alias-renamed / not-yet-authored substrate IDs without crashing).
function substrateLabel(id) {
  if (!id) return "—";
  if (MATERIAL_KB[id]) return MATERIAL_KB[id].name;
  return id.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}
function substrateResolved(id) { return !!(id && MATERIAL_KB[id]); }

/* Per-product KB fields (sub-batch 24–25). The four primary flows are transcribed verbatim
   from products/*.md. Production posture for the 11 hybrid products is from the sub-batch-24
   SME list (partners empty → treat as hybrid-with-unknown-partner). Products without an entry
   here fall back to in_house + their SUBSTRATE_OPTIONS roster; full per-product transcription
   of the remaining ~28 products is TODO (see verify summary). */
const HYBRID_UNKNOWN_PARTNER = ["window_graphic", "a_frame_sign", "ada_signage", "backlit_signage", "banner_fabric", "dimensional_letters", "flat_sign", "pop_retail", "step_and_repeat_backdrop", "t3versaframe", "tradeshow_display"];

// Products that typically involve on-site work — drive the install-address (F-1) and
// on-call scheduling-capture (F-2) sections.
const INSTALL_PRODUCTS = new Set(["fleet_wrap", "wall_graphic", "window_graphic", "wallpaper", "floor_graphic", "building_wrap", "kiosk_wrap", "ada_signage", "barricade_graphic", "flat_sign", "dimensional_letters", "backlit_signage"]);
// Install-scheduling windows for the SlotCalendar grid. [time, label, premium].
// Standard view = 8am–4pm yellow + the 4–6pm after-hours slot. The "Need After-Hours
// or Weekend Installation?" toggle swaps in the EXTENDED set (early-morning / evening /
// late-night, all premium/red) and adds weekend columns. _sched stores the human label;
// the round-trip maps below (built from the EXTENDED superset) convert it to/from the
// grid's "HH:MM" slot keys so rep-side single selections persist.
const CAL_STD_SLOTS = [
  ["08:00", "8–10am", false],
  ["10:00", "10am–12pm", false],
  ["12:00", "12–2pm", false],
  ["14:00", "2–4pm", false],
  ["16:00", "4–6pm", true], // after-hours
];
const CAL_EXTENDED_SLOTS = [
  ["00:00", "12–2am", true],
  ["02:00", "2–4am", true],
  ["04:00", "4–6am", true],
  ["06:00", "6–8am", true],
  ["08:00", "8–10am", false],
  ["10:00", "10am–12pm", false],
  ["12:00", "12–2pm", false],
  ["14:00", "2–4pm", false],
  ["16:00", "4–6pm", true], // after-hours
  ["18:00", "6–8pm", true],
  ["20:00", "8–10pm", true],
  ["22:00", "10pm–12am", true],
];
const SCHED_SLOT_TIME = Object.fromEntries(CAL_EXTENDED_SLOTS.map(([t, l]) => [l, t]));
const SCHED_SLOT_LABEL = Object.fromEntries(CAL_EXTENDED_SLOTS.map(([t, l]) => [t, l]));

// site_survey.requirement transcribed from every products/*.md (KB sub-batch 25). Drives the
// Size widget: "always" → HONBLUE survey path; "conditional"/"never" → rep enters measurements
// and the client confirms them at quote approval (no self-survey gate during spec).
const SITE_SURVEY = {
  window_graphic: "conditional", wall_graphic: "conditional", floor_graphic: "conditional", wallpaper: "always",
  a_frame_sign: "never", acoustic_panel: "always", ada_signage: "always", backlit_signage: "always",
  banner_fabric: "conditional", banner_mesh: "conditional", banner_vinyl: "conditional", barricade_graphic: "conditional",
  building_wrap: "always", custom_sticker: "never", dimensional_letters: "always", dry_erase_wall: "always",
  event_floor_mat: "never", flat_sign: "conditional", fleet_wrap: "conditional", kiosk_wrap: "conditional",
  magnetic_sign: "never", pop_retail: "never", pos_menu_signage: "never", rigid_board_print: "never",
  step_and_repeat_backdrop: "never", t3versaframe: "conditional", tradeshow_display: "never",
  tradeshow_hardware_rental: "never", vehicle_decal: "never", wall_art_poster_print: "never",
  wall_protection_coating: "conditional", wayfinding_system: "always", yard_sign: "never",
};

// P1-E/P1-F legacy: site-survey need for the F-2 framing question. "always" → always
// needs a survey; "conditional" → triggered by the rep's manual survey toggle
// (dimensions.mode === "survey") OR a large-format size (≥120 in / 10 ft on a side).
function surveyConditionalTriggered(ans) {
  const d = ans?.dimensions || {};
  if (d.mode === "survey") return true;
  const maxSide = Math.max(parseInt(d.w_in) || 0, parseInt(d.h_in) || 0);
  return maxSide >= 120;
}
function surveyNeeded(selProd, ans) {
  const req = SITE_SURVEY[selProd] || "never";
  if (req === "always") return true;
  if (req === "conditional") return surveyConditionalTriggered(ans);
  return false;
}

// Neighbor-island detection for the delivery smart-default. O'ahu addresses use the
// same 967xx ZIP band as some neighbor-island towns, so we key off island + principal
// neighbor-island town names (Big Island matched via its towns, not the word "Hawaii",
// to avoid colliding with O'ahu's "Hawai'i Kai"). Stub-grade heuristic.
const NEIGHBOR_ISLAND_RE = /\b(maui|kaua'?i|moloka'?i|lana'?i|big island|lahaina|kahului|kihei|wailea|makawao|pa'?ia|kapalua|kona|kailua-kona|hilo|waikoloa|waimea|kamuela|lihu'?e|kapa'?a|princeville|po'?ipu|hanalei|kaunakakai)\b/i;
const NEIGHBOR_ISLAND_ZIPS = new Set(["96732", "96733", "96753", "96761", "96763", "96767", "96768", "96779", "96790", "96793", "96708", "96748", "96757", "96770", "96720", "96721", "96740", "96743", "96749", "96750", "96755", "96766", "96746", "96756", "96796", "96741", "96714"]);
function isNeighborIslandAddr(ia) {
  if (!ia) return false;
  const zip = (String(ia.stateZip || "").match(/\d{5}/) || [])[0];
  if (zip && NEIGHBOR_ISLAND_ZIPS.has(zip)) return true;
  return NEIGHBOR_ISLAND_RE.test(`${ia.city || ""} ${ia.stateZip || ""}`);
}

// Delivery smart-default. INSTALL_PRODUCTS are on-site installs (their KB composition
// fulfillment[] includes install-fulfillment-oahu), so they default to install-on-site
// unless the address is neighbor-island (→ freight). Non-install → will-call.
function defaultFulfillment(selProd, ia) {
  if (isNeighborIslandAddr(ia)) return "neighbor-island-freight";
  if (INSTALL_PRODUCTS.has(selProd)) return "install-fulfillment-oahu";
  return "will-call-oahu";
}
// Fallback labels if /api/kb/all hasn't resolved yet (real display_names override these).
const FULFILLMENT_FALLBACK = [
  { id: "will-call-oahu", displayName: "Will Call - Customer Pickup at HONBLUE O'ahu" },
  { id: "install-fulfillment-oahu", displayName: "Install Delivery - O'ahu (Crew brings work to install site)" },
  { id: "neighbor-island-freight", displayName: "Neighbor Island Freight (Maui, Big Island, Kaua'i, Moloka'i, Lana'i)" },
];
const FULFILLMENT_ORDER = ["will-call-oahu", "install-fulfillment-oahu", "neighbor-island-freight"];

// Spec-card accordion header (collapsed-by-default sections with a scannable summary).
// `right` is an optional action node (e.g. a skip link) that doesn't toggle the section.
function AccHeader({ label, open, onToggle, right }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, border: "1px solid var(--line)", padding: "12px 16px", background: open ? "var(--paper2)" : "var(--white)", marginBottom: open ? 0 : 18 }}>
      <div onClick={onToggle} style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", flex: 1, minWidth: 0 }}>
        <span style={{ transform: open ? "rotate(90deg)" : "none", transition: "transform .15s", color: "var(--ink2)", flexShrink: 0 }}>›</span>
        <span style={{ fontSize: 13, fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{label}</span>
      </div>
      {right}
    </div>
  );
}
const mdFmt = (ymd) => { if (!ymd) return ""; const p = String(ymd).split("-"); return p.length === 3 ? `${parseInt(p[1])}/${parseInt(p[2])}` : ymd; };

// Locale-aware USD, no cents (e.g. "$1,250"). Shared by chip + Review + Quote.
const USD0 = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const usd = (x) => USD0.format(Math.round(Number(x) || 0));

// Customer-facing plain-language reason (P2-C). Prefer the estimator's
// customerReasonText moved to src/lib/scrub.js (imported above) so the scrub test can use it.

// P-UX1: Live Spec files line label per 4-state taxonomy.
const FILES_LABEL = { print_ready: "Print-ready", send_link: "Print-ready, send link", upload: "Print-ready (uploaded)", partial: "Some files — prepress", design: "Needs design help", catalog: "Catalog selection", none: "No files needed" };

// P2-B: Review pill (light-card) styling per pricing state. Color hierarchy (P-DS1 Part 4):
// PRICED green = calm/locked, PRELIMINARY amber = heads-up, NEEDS_QUOTE deep orange = action
// required NOW (was grey — inverted; grey read as "not urgent", the opposite of its meaning).
const REVIEW_STATE = {
  PRICED: { label: "PRICED", bg: "#D4DFEA", fg: "#1F3D54", bd: "#9DB6CC" },
  PRELIMINARY: { label: "PRELIMINARY", bg: "#FFF7E0", fg: "#7A5B00", bd: "#E0B83A" },
  NEEDS_QUOTE: { label: "NEEDS QUOTE", bg: "#FBE5D6", fg: "#7A3A12", bd: "#C2541C" },
};

// P2-A: pricing chip in the Live Spec sidebar. Calls the estimator (stub today,
// n8n webhook later) via React Query; refetches when qty/size/substrate/finish change.
function PricingChip({ req }) {
  const fa = req.formAnswers || {};
  const queryKey = ["estimate", req.product?.id, req.composition?.id, JSON.stringify({
    q: fa.qtyNew, r: fa.qtyReprint, w: fa.widthIn, h: fa.heightIn, s: fa.substrateId, f: fa.finishingId, io: fa.indoorOutdoor, st: fa.surveyTriggered,
    pm: req.composition?.production_mode, cx: req.composition?.complexity, ss: req.product?.site_survey?.requirement,
  })];
  const q = useQuery({ queryKey, queryFn: () => getEstimate(req) });
  const [open, setOpen] = useState(false);
  const est = q.data;
  const dev = !!(import.meta.env && import.meta.env.DEV);
  const tag = dev ? ` [${est?.source || ESTIMATOR_SOURCE}]` : "";
  if (q.isLoading || !est) return <span style={{ fontSize: 11.5, color: "#9BA8B5", fontStyle: "italic" }}>estimating…</span>;

  // Color hierarchy (P-DS1 Part 4): green calm → amber heads-up → deep orange action-now.
  // NEEDS_QUOTE was grey (read as "not urgent") — inverted to the most prominent color.
  const PILL = {
    PRICED: { bg: "#16361F", bd: "#3A6A8F", fg: "#9DB6CC" },
    PRELIMINARY: { bg: "#3A2E0A", bd: "#B9860B", fg: "#FFD970" },
    NEEDS_QUOTE: { bg: "#3A1E0A", bd: "#EA580C", fg: "#FFB066" },
  }[est.state] || { bg: "#3A1E0A", bd: "#EA580C", fg: "#FFB066" };
  const label = est.state === "PRICED" ? `Est. ${usd(est.amount)} — locks on approval`
    : est.state === "PRELIMINARY" ? `Est. ${usd(est.rangeLow)}–${usd(est.rangeHigh)} — final on ${est.reasonText}`
    : `Manual quote required — ${est.reasonText}`;

  return (
    <div>
      <span style={{ display: "inline-block", fontSize: 11.5, fontWeight: 600, lineHeight: 1.35, color: PILL.fg, background: PILL.bg, border: `1px solid ${PILL.bd}`, borderRadius: 12, padding: "5px 11px" }}>{label}{tag}</span>
      {est.rushSurcharge && <div style={{ marginTop: 5, fontSize: 11, color: "#FFB877" }}>⚡ Rush +{est.rushSurcharge.pct}% ({usd(est.rushSurcharge.amount)}) — tighter than standard lead time</div>}
      <div style={{ marginTop: 6 }}>
        <button type="button" onClick={() => setOpen((o) => !o)} style={{ background: "none", border: "none", padding: 0, color: "#9BA8B5", textDecoration: "underline", cursor: "pointer", fontSize: 11 }}>{open ? "hide breakdown" : "(see breakdown)"}</button>
      </div>
      {open && (
        <div style={{ marginTop: 6, fontSize: 11.5, color: "#C5D0DA" }}>
          {(est.breakdown || []).map((b, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", gap: 12, padding: "2px 0" }}>
              <span style={{ color: "#9BA8B5" }}>{b.label}</span><span>{usd(b.amount)}</span>
            </div>
          ))}
          <div style={{ marginTop: 4, fontStyle: "italic", color: "#7E8B98", fontSize: 10.5 }}>Stubbed — n8n integration pending</div>
        </div>
      )}
    </div>
  );
}
// Collapsed scheduling-accordion summary, by Hybrid A state.
function schedHeaderLabel(s, needsSurvey) {
  s = s || {};
  if (s.skipped) return "Scheduling sent to customer ✓";
  const fmt = (d, w) => [mdFmt(d), w].filter(Boolean).join(" ");
  if (needsSurvey) {
    if (s.dealType === "hard_date") {
      const surv = fmt(s.surveyDate, s.surveyWindow), inst = s.installSkipped ? "sent to customer" : fmt(s.date, s.window);
      return (surv || inst) ? `Survey: ${surv || "—"} · Install: ${inst || "—"} (conditional)` : "When can we come to install? →";
    }
    if (s.dealType === "flexible") {
      const surv = fmt(s.surveyDate, s.surveyWindow);
      return surv ? `Site survey: ${surv} · install confirmed after survey` : "When can we come to install? →";
    }
    return "When can we come to install? →";
  }
  const inst = fmt(s.date, s.window);
  return inst ? `Install: ${inst}` : "When can we come to install? →";
}
// File options are KB-driven: the "catalog — no file needed" option only applies where the
// product's KB roster includes a pre-decorated / non-printable (catalog-selected) substrate.
function productSupportsCatalog(key) {
  return (PRODUCT_KB[key]?.eligible_substrates || []).some((s) => /not printable|pre-decorated|decorative|catalog/i.test(s.notes || ""));
}

const PRODUCT_KB = {
  window_graphic: {
    division: "lfg", default_production_mode: "hybrid", default_outsource_partners: [],
    eligible_substrates: [
      { id: "3m-ij40", tier: "standard", use_context: "indoor_permanent", notes: "Standard printed window vinyl" },
      { id: "3m-ij8150-clearview", tier: "premium", use_context: "indoor_permanent", notes: "Optically clear cast; high-end window work" },
      { id: "3m-8170-perforated-window", tier: "specialty", use_context: "outdoor_permanent", notes: "One-way vision (P40 / P50 perforated)" },
      { id: "3m-fasara-glass-finishes", tier: "specialty", use_context: "indoor_permanent", notes: "Pre-decorated polyester decorative film (not printable)" },
    ],
    size_constraints: { max_unsemmed_in: "54 x roll-length", seaming_required_above: "54_width", max_practical_in: "240 x 1000 (seamed assembly)", oversize_handling: "Above 54-inch width: produced in seamed panels (2–3 in overlap), match-cut at install. Above max practical: refer to building-wrap product or outsource." },
    site_survey: { requirement: "conditional", conditions: "Large-format storefront, multi-window programs, perforated one-way-vision installs (visibility check). Not required for standard single-window decals." },
    customization_scope: { custom_size: true, custom_shape: true, custom_finish: true, custom_substrate: true, pricing_implication: "Substrate selection by use (clear / perforated / frosted). Custom shape via Zünd." },
  },
  wall_graphic: {
    division: "lfg", default_production_mode: "in_house", default_outsource_partners: [],
    eligible_substrates: [
      { id: "3m-ij35", tier: "budget", use_context: "indoor_temporary", notes: "Short-cycle promotional / event wall work" },
      { id: "3m-ij40", tier: "standard", use_context: "indoor_permanent", notes: "Standard wall vinyl; mid-tier interior" },
      { id: "3m-ij180cv3", tier: "premium", use_context: "indoor_permanent", notes: "Premium wall vinyl; durable indoor / exterior wall" },
      { id: "3m-ij180mc-10ur", tier: "premium", use_context: "indoor_temporary", notes: "Ultra-removable for tenant-rental / short-cycle walls" },
      { id: "3m-envision-lx480mc", tier: "specialty", use_context: "indoor_permanent", notes: "Non-PVC; GREENGUARD; specifier-driven projects" },
    ],
    size_constraints: { max_unsemmed_in: "54 x roll-length", seaming_required_above: "54_width", max_practical_in: "240 x 1000 (seamed assembly)", oversize_handling: "Above 54-inch width: seamed panels (2–3 in overlap), match-cut at install. Above max practical: refer to building-wrap product or outsource." },
    site_survey: { requirement: "conditional", conditions: "Non-standard surfaces (textured, brick, glass curtain wall), large multi-panel installs, ceiling-area work. Not required for standard prepared drywall under 8×10 ft." },
    customization_scope: { custom_size: true, custom_shape: true, custom_finish: true, custom_substrate: true, pricing_implication: "Substrate tier drives cost. Removability variant for short-cycle. Specialty finish via laminate sub-mode." },
  },
  floor_graphic: {
    division: "lfg", default_production_mode: "in_house", default_outsource_partners: [],
    eligible_substrates: [
      { id: "3m-ij40", tier: "standard", use_context: "indoor_permanent", notes: "Standard floor graphic film" },
      { id: "3m-ij180cv3", tier: "premium", use_context: "indoor_permanent", notes: "Premium floor film; longer service life" },
      { id: "3m-3645-floor-laminate", tier: "standard", use_context: "indoor_permanent", notes: "REQUIRED — UL410-rated luster floor laminate" },
    ],
    size_constraints: { max_unsemmed_in: "54 x roll-length", seaming_required_above: "54_width", max_practical_in: "240 x 1000 (seamed assembly)", oversize_handling: "Above 54-inch width: seamed panels, match-cut at install. Above max practical: refer to building-wrap product or outsource." },
    site_survey: { requirement: "conditional", conditions: "Unusual floor surfaces (tile grout lines, polished/sealed concrete compatibility), high-traffic specs. Not required for standard prepared interior floor." },
    customization_scope: { custom_size: true, custom_shape: true, custom_finish: "limited", custom_substrate: "limited", pricing_implication: "UL410 laminate is required (non-optional). Custom shape via Zünd. Premium substrate for longer service." },
  },
  wallpaper: {
    division: "lfg", default_production_mode: "in_house", default_outsource_partners: [],
    eligible_substrates: [
      { id: "peel-and-stick-wallcovering", tier: "budget", use_context: "indoor_temporary", notes: "DIY-friendly; short-cycle / tenant-rental" },
      { id: "commercial-vinyl-wallcovering", tier: "standard", use_context: "indoor_permanent", notes: "CCC-W-408D Type II; commercial workhorse" },
      { id: "non-woven-wallcovering", tier: "premium", use_context: "indoor_permanent", notes: "Paste-the-wall; lower-VOC; premium aesthetic" },
      { id: "textile-wallcovering", tier: "specialty", use_context: "indoor_permanent", notes: "Premium architectural (Phillip Jeffries tier)" },
      { id: "antimicrobial-wallcovering", tier: "specialty", use_context: "indoor_permanent", notes: "Healthcare-spec (ISO 22196 / EPA-registered)" },
    ],
    size_constraints: { max_unsemmed_in: "54 x roll-length per panel", seaming_required_above: "panel_widths", max_practical_in: "Multi-room unlimited (per panel sequencing)", oversize_handling: "Wallcovering is inherently panel-based; pattern repeat and seam matching are core install skills." },
    site_survey: { requirement: "always", conditions: "Wall-prep verification, pattern-repeat planning, room-by-room sequencing, and paste-system selection all require a site survey." },
    customization_scope: { custom_size: true, custom_shape: false, custom_finish: "limited", custom_substrate: true, pricing_implication: "Substrate tier drives cost (Type II < non-woven < antimicrobial < textile). Per-square-foot pricing common." },
  },
};

// Resolve a product's production posture (KB entry first, then the hybrid SME list, else in_house).
function productionPosture(productKey) {
  const kb = PRODUCT_KB[productKey];
  const mode = kb?.default_production_mode || (HYBRID_UNKNOWN_PARTNER.includes(productKey) ? "hybrid" : "in_house");
  const partners = kb?.default_outsource_partners || [];
  return { mode, partners, unknownPartner: (mode === "hybrid" || mode === "outsourced") && partners.length === 0 };
}

// Size check: requested dims vs KB size_constraints → seaming path or oversize / partner-referral.
function kbSizeFlags(productKey, dims) {
  const sc = PRODUCT_KB[productKey]?.size_constraints;
  if (!sc || !dims) return [];
  const sides = [parseInt(dims.w_in) || 0, parseInt(dims.h_in) || 0].filter((n) => n > 0);
  if (!sides.length) return [];
  const reqMin = Math.min(...sides), reqMax = Math.max(...sides);
  const seamAbove = parseInches(sc.seaming_required_above) ?? parseInches(sc.max_unsemmed_in);
  const maxPractical = parseInches(sc.max_practical_in);
  const out = [];
  if (maxPractical && reqMax > maxPractical) {
    out.push({ qid: "_kbSize", type: "stop", text: `Requested size (${reqMax} in) exceeds max practical (${maxPractical} in) — refer to building-wrap product or an outsource partner; this can't be a standard quote.` });
  } else if (seamAbove && reqMin > seamAbove) {
    out.push({ qid: "_kbSize", type: "def", text: `Requested size (${reqMin} in min side) exceeds ${seamAbove} in unseamed — seaming path: produced in seamed panels (2–3 in overlap), match-cut at install.` });
  }
  return out;
}

// All KB-derived flags pushed onto a part at commit (and surfaced live in the spec sidebar).
function kbCommitFlags(productKey, comp, answers) {
  const kb = PRODUCT_KB[productKey];
  const out = [];
  const { mode, partners, unknownPartner } = productionPosture(productKey);
  if (mode === "hybrid" || mode === "outsourced") {
    if (unknownPartner) out.push({ qid: "_kbPartner", type: "confirm", text: "Action required: production partner pricing not yet confirmed — contact your manager before sending the quote." });
    else out.push({ qid: "_kbPartner", type: "info", text: `Action required: confirm ${partners.map(partnerLabel).join(", ")} pricing before sending the quote.` });
  }
  if (kb?.site_survey?.requirement === "always") out.push({ qid: "_kbSurvey", type: "survey", text: `Site survey REQUIRED — auto-scheduled. ${kb.site_survey.conditions || ""}`.trim() });
  else if (kb?.site_survey?.requirement === "conditional") out.push({ qid: "_kbSurvey", type: "info", text: `Site survey may be required: ${kb.site_survey.conditions || "see KB conditions"}` });
  out.push(...kbSizeFlags(productKey, answers?.dimensions));
  // Install-labor flag is added in commitProduct (driven by resolveFulfillment, not a question).
  return out;
}

/* ============================================================================
   SUBSTRATE + FINISHING — generated from the KB (every products/*.md eligible_substrates,
   substrates/*.md display_name + spec, and composition workflows). Drives the exact-material
   (i) and the KB-accurate finishing options per product. Regenerate from KB on KB changes.
   ========================================================================== */
// REGEN-START PRODUCT_SUBSTRATES — DO NOT EDIT BY HAND. Run `npm run kb:regen`.
const PRODUCT_SUBSTRATES = {"a_frame_sign":[{"id":"corrugated-polypropylene","tier":"budget","notes":"Standard A-frame insert; 4mm or 6mm"},{"id":"pvc-sign-grade","tier":"standard","notes":"Premium insert; longer service life"}],"acoustic_panel":[{"id":"polysorb-acoustic-panel","tier":"standard","notes":"Walltalkers Soundgard or similar acoustic-rated substrate; verify HONBLUE supply"}],"ada_signage":[{"id":"pvc-sign-grade","tier":"standard","notes":"Standard ADA panel substrate"},{"id":"acm-flat-panel","tier":"premium","notes":"Premium ADA panel"},{"id":"acrylic-flat-panel","tier":"premium","notes":"Premium acrylic ADA"},{"id":"psa-velvet-polycarbonate","tier":"specialty","notes":"Premium tactile velvet surface for high-end ADA accent / donor wall / premium tier signage"}],"anti_graffiti_wrap":[{"id":"3m-ij180cv3","tier":"standard","notes":"Standard cast vinyl base for smooth surfaces (utility boxes, metal cabinets)"},{"id":"3m-ij280cv4","tier":"premium","notes":"Premium 4-mil cast for highest-spec contracts"},{"id":"3m-ij40","tier":"budget","notes":"Calendered vinyl for shorter-cycle / lower-budget transit applications"},{"id":"3m-ij180mc-10lse","tier":"specialty","notes":"High-tack low-surface-energy variant for textured exterior surfaces (concrete masonry, painted concrete block)"},{"id":"3m-8993-scotchgard-anti-graffiti","tier":"specialty","notes":"REQUIRED overlaminate — the anti-graffiti chemistry layer; paired with any of the print films above"},{"id":"3m-8524-rough-surface-lam","tier":"specialty","notes":"Rough-surface lam for masonry assets where 8993 over IJ8624 is the appropriate stack"}],"backlit_signage":[{"id":"acrylic-backlit-face","tier":"standard","notes":"Standard face material for channel letters and light boxes"},{"id":"aluminum-sheet","tier":"standard","notes":"Channel letter can / return material"},{"id":"3m-ij40","tier":"standard","notes":"Translite film for backlit window / light box graphic"},{"id":"polycarbonate","tier":"specialty","notes":"Impact-resistant alternative to acrylic for vulnerable locations"},{"id":"3m-ij63-translucent-vinyl","tier":"standard","notes":"Translucent calendered vinyl for backlit cabinet faces"},{"id":"briteline-backlit-film","tier":"standard","notes":"Briteline backlit film matte finish"},{"id":"samba-backlit","tier":"premium","notes":"Heavyweight banner-class backlit for large-format light boxes"},{"id":"legacy-silverback-pet","tier":"specialty","notes":"Silver-backed PET blockout for dual-zone backlit (light + no-light areas)"}],"banner_fabric":[{"id":"fabric-seg-banner","tier":"standard","notes":"Polyester SEG fabric; dye-sub printed"}],"banner_mesh":[{"id":"mesh-banner","tier":"standard","notes":"Standard 8oz mesh; high-wind exterior"}],"banner_vinyl":[{"id":"scrim-banner","tier":"standard","notes":"Industry workhorse outdoor banner"},{"id":"blockout-banner","tier":"premium","notes":"Heavy-duty double-sided opaque"}],"barricade_graphic":[{"id":"scrim-banner","tier":"standard","notes":"Standard 12-18 month CIP barricade"},{"id":"blockout-banner","tier":"premium","notes":"Heavy-duty multi-year barricade"},{"id":"mesh-banner","tier":"specialty","notes":"High-wind / hurricane-prone barricade"},{"id":"corrugated-polypropylene","tier":"budget","notes":"Rigid barricade panel for short-cycle"}],"building_wrap":[{"id":"scrim-banner","tier":"standard","notes":"Standard short-to-medium term wrap"},{"id":"blockout-banner","tier":"premium","notes":"Heavy-duty multi-year wrap"},{"id":"mesh-banner","tier":"specialty","notes":"High-wind / scaffolded buildings"}],"channel_letters":[{"id":"3m-ij63-translucent-vinyl","tier":"standard","notes":"Face vinyl for face-lit letters (HONBLUE prints / cuts / applies)"},{"id":"briteline-backlit-film","tier":"standard","notes":"Alternate face film for face-lit letters"},{"id":"3m-ij180cv3","tier":"premium","notes":"Trim cap + letter return vinyl wrap (specialty color match)"}],"custom_sticker":[{"id":"3m-ij35","tier":"budget","notes":"Economy short-cycle sticker"},{"id":"3m-ij40","tier":"standard","notes":"Standard sticker vinyl"},{"id":"3m-ij180cv3","tier":"premium","notes":"Premium long-life sticker / decal"},{"id":"3m-ij180mc-10ur","tier":"premium","notes":"Ultra-removable specialty sticker"}],"dimensional_letters":[{"id":"pvc-dimensional","tier":"standard","notes":"Routed PVC; standard interior dimensional"},{"id":"acm-thick-fabrication","tier":"premium","notes":"Routed ACM; durable exterior"},{"id":"acrylic-dimensional","tier":"premium","notes":"Clear / colored acrylic; backlit-capable"},{"id":"aluminum-sheet","tier":"premium","notes":"Brushed / anodized aluminum; channel letter face / premium"},{"id":"wood-substrate","tier":"specialty","notes":"Architectural / custom dimensional"},{"id":"psa-velvet-polycarbonate","tier":"specialty","notes":"Velvet tactile finish for premium dimensional letter face — donor walls / executive signage"}],"dry_erase_wall":[{"id":"koroseal-walltalkers-wallcovering","tier":"standard","notes":"Walltalkers dry-erase wallcovering"},{"id":"seal-write-dry-erase-laminate","tier":"specialty","notes":"SEAL Write laminate for branded-background dry-erase"},{"id":"magnum-magnetics-digimaxx-engage","tier":"specialty","notes":"Magnetic-receptive printable film — pair with magnetic base for write + magnet wall"}],"event_floor_mat":[{"id":"jessup-matador-floor-mat","tier":"standard","notes":"Jessup Matador 40 mil reverse-print (no adhesive)"},{"id":"jessup-texwalk-floor-graphic","tier":"standard","notes":"TexWalk no-adhesive fabric roll — alternate to Jessup Matador mat-style; printable + reverse-print"}],"flat_sign":[{"id":"corrugated-polypropylene","tier":"budget","notes":"Cheapest rigid; 4mm and 6mm common; weeks-to-months service life"},{"id":"foam-board","tier":"budget","notes":"Lightweight; indoor only; trade show / retail back-bar"},{"id":"pvc-sign-grade","tier":"standard","notes":"Mid-tier workhorse; 3-5 year service; standard rigid panel"},{"id":"acm-flat-panel","tier":"premium","notes":"Premium aesthetic; 7-10 year outdoor service; brand-grade"},{"id":"acrylic-flat-panel","tier":"premium","notes":"Premium aesthetic; backlit / edge-lit; clear and colored options"},{"id":"polycarbonate","tier":"specialty","notes":"Impact-resistant; security / vandalism-prone areas"},{"id":"aluminum-sheet","tier":"specialty","notes":"Marine-grade; chemical / UV resistant; longest outdoor life"},{"id":"wood-substrate","tier":"specialty","notes":"MDF / hardwood / plywood; routed dimensional / custom architectural"}],"fleet_wrap":[{"id":"3m-ij35","tier":"budget","notes":"Calendered economy vinyl; short-to-medium term"},{"id":"3m-ij40","tier":"standard","notes":"Polymeric calendered; mid-tier workhorse fleet film"},{"id":"3m-ij180cv3","tier":"premium","notes":"Cast vinyl; full-vehicle wrap standard; MCS-paired"},{"id":"3m-ij180mc-10ur","tier":"premium","notes":"Ultra-removable cast; premium for short-term promotional and re-skin work"},{"id":"3m-envision-lx480mc","tier":"specialty","notes":"Non-PVC cast; GREENGUARD Gold; sustainability-driven buyers"},{"id":"3m-ij280cv4","tier":"premium","notes":"Premium 4-mil cast — newer-gen successor to IJ180Cv3 with improved conformability"},{"id":"3m-8428","tier":"premium","notes":"Premium gloss cast lam — paired with IJ280cv4 / IJ180Cv3 per 3M MCS warranty matrix"}],"floor_graphic":[{"id":"3m-ij40","tier":"standard","notes":"Standard floor graphic film"},{"id":"3m-ij180cv3","tier":"premium","notes":"Premium floor film; longer service life"},{"id":"3m-3645-floor-laminate","tier":"standard","notes":"REQUIRED — UL410-rated luster floor laminate"},{"id":"jessup-texwalk-floor-graphic","tier":"standard","notes":"No-adhesive printable fabric floor graphic — reverse-print discipline; tradeshow / event"}],"install_only_service":[],"installation_delivery_service":[],"interpretive_panel":[{"id":"3m-ij40","tier":"standard","notes":"Standard print film for exhibit panel face"},{"id":"artist-photo-paper","tier":"premium","notes":"Photo paper for image-led panels (historical photos, art reproduction)"},{"id":"3m-8915-ultra-matte-lam","tier":"premium","notes":"Ultra-matte overlaminate — museum-grade low-glare finish (critical for spotlit exhibit lighting)"},{"id":"3m-8520-laminate","tier":"standard","notes":"Matte lam alternate — second tier below 8915"},{"id":"tango-sbs-coated-board","tier":"budget","notes":"Replaceable name cards / labels / object IDs — common companion to permanent exhibit panels"},{"id":"psa-velvet-polycarbonate","tier":"specialty","notes":"Premium tactile surface for donor recognition / sponsor wall / ADA-adjacent interpretive plaques"},{"id":"aluminum-composite-material","tier":"standard","notes":"Rigid substrate for mounted panel (3mm ACM common for exhibit panel backing)"},{"id":"acrylic-flat-panel","tier":"premium","notes":"Acrylic face-mount for premium image panels"}],"kiosk_wrap":[{"id":"3m-ij35","tier":"budget","notes":"Calendered economy vinyl; short-to-medium term"},{"id":"3m-ij40","tier":"standard","notes":"Polymeric calendered; mid-tier workhorse fleet film"},{"id":"3m-ij180cv3","tier":"premium","notes":"Cast vinyl; full-vehicle wrap standard; MCS-paired"},{"id":"3m-ij180mc-10ur","tier":"premium","notes":"Ultra-removable cast; premium for short-term promotional and re-skin work"},{"id":"3m-envision-lx480mc","tier":"specialty","notes":"Non-PVC cast; GREENGUARD Gold; sustainability-driven buyers"}],"lamination_service":[{"id":"3m-8519-laminate","tier":"standard","notes":"Luster general-purpose laminate"},{"id":"3m-8518-laminate","tier":"standard","notes":"Gloss laminate"}],"lightbox_cabinet_sign":[{"id":"3m-ij63-translucent-vinyl","tier":"standard","notes":"Translucent face vinyl applied to acrylic / polycarbonate cabinet face (HONBLUE-supplied)"},{"id":"briteline-backlit-film","tier":"standard","notes":"Briteline backlit film alternate"},{"id":"samba-backlit","tier":"premium","notes":"Heavyweight banner-class backlit for large cabinet faces"},{"id":"legacy-silverback-pet","tier":"specialty","notes":"Blockout sections within face (dual-zone face design)"}],"logo_brand_design_service":[],"magnetic_sign":[{"id":"magnetic-sheet","tier":"standard","notes":"Printable magnetic sheet; standard non-vehicle magnetic"}],"monument_sign":[{"id":"aluminum-composite-material","tier":"standard","notes":"ACM face panel — copy + branding (HONBLUE-supplied)"},{"id":"3m-ij180cv3","tier":"standard","notes":"Vehicle-grade cast vinyl for ACM face wrap"},{"id":"dimensional-letters","tier":"premium","notes":"Cast or CNC-routed dimensional letters for premium monument tier"},{"id":"3m-8993-scotchgard-anti-graffiti","tier":"specialty","notes":"Anti-graffiti overlam in high-vandalism property locations"}],"permit_research_consultation":[],"pop_retail":[{"id":"corrugated-polypropylene","tier":"budget","notes":"Cheapest POP / shelf talker / hang tag"},{"id":"foam-board","tier":"budget","notes":"Lightweight aisle / endcap"},{"id":"pvc-sign-grade","tier":"standard","notes":"Premium POP panel"},{"id":"3m-ij40","tier":"standard","notes":"Window cling / floor decal POP"},{"id":"acm-flat-panel","tier":"specialty","notes":"Premium endcap / magnetic POP"},{"id":"tango-sbs-coated-board","tier":"budget","notes":"24pt coated paperboard for shelf talkers / hangtags / counter signs / dump bin wraps"},{"id":"briteline-im2201-calendered-matte-vinyl","tier":"budget","notes":"Promo-grade calendered matte adhesive vinyl for short-cycle POP decals"},{"id":"gatorfoam","tier":"standard","notes":"Warp-resistant extruded polystyrene rigid board for counter risers / endcap displays / dump bin sides"}],"pos_menu_signage":[{"id":"pvc-sign-grade","tier":"standard","notes":"Standard menu board insert"},{"id":"acm-flat-panel","tier":"premium","notes":"Premium menu board panel"},{"id":"corrugated-polypropylene","tier":"budget","notes":"Budget table tent / promotional"},{"id":"magnetic-sheet","tier":"standard","notes":"Magnetic menu inserts for receptive frames"},{"id":"3m-ij40","tier":"standard","notes":"Translite for backlit menu board"},{"id":"3m-ij63-translucent-vinyl","tier":"standard","notes":"Translucent calendered vinyl for backlit menu boards (face print only)"},{"id":"briteline-backlit-film","tier":"standard","notes":"Briteline backlit film — matte finish backlit print media"},{"id":"samba-backlit","tier":"premium","notes":"Heavyweight banner-class backlit for large menu cabinets"},{"id":"legacy-silverback-pet","tier":"specialty","notes":"Silver-backed blockout for areas of menu requiring no light pass-through"}],"recurring_cleaning_service":[],"rigid_board_print":[{"id":"corrugated-polypropylene","tier":"budget","notes":"Cheapest rigid; 4mm and 6mm common; weeks-to-months service life"},{"id":"foam-board","tier":"budget","notes":"Lightweight; indoor only; trade show / retail back-bar"},{"id":"pvc-sign-grade","tier":"standard","notes":"Mid-tier workhorse; 3-5 year service; standard rigid panel"},{"id":"acm-flat-panel","tier":"premium","notes":"Premium aesthetic; 7-10 year outdoor service; brand-grade"},{"id":"acrylic-flat-panel","tier":"premium","notes":"Premium aesthetic; backlit / edge-lit; clear and colored options"},{"id":"polycarbonate","tier":"specialty","notes":"Impact-resistant; security / vandalism-prone areas"},{"id":"aluminum-sheet","tier":"specialty","notes":"Marine-grade; chemical / UV resistant; longest outdoor life"},{"id":"wood-substrate","tier":"specialty","notes":"MDF / hardwood / plywood; routed dimensional / custom architectural"}],"sign_system_design_service":[],"step_and_repeat_backdrop":[{"id":"fabric-seg-banner","tier":"premium","notes":"SEG fabric (premium reusable backdrop)"},{"id":"scrim-banner","tier":"budget","notes":"Vinyl backdrop (single-event)"}],"t3versaframe":[{"id":"acm-flat-panel","tier":"standard","notes":"Magnetic ACM insert standard"},{"id":"fabric-seg-banner","tier":"premium","notes":"SEG fabric panel option"},{"id":"magnetic-sheet","tier":"standard","notes":"Magnetic graphic insert (swap-out)"}],"tradeshow_display":[{"id":"fabric-seg-banner","tier":"standard","notes":"SEG fabric booth backdrop and panels"},{"id":"scrim-banner","tier":"budget","notes":"Vinyl banner for budget booth"},{"id":"acm-flat-panel","tier":"specialty","notes":"Rigid premium booth panels"}],"tradeshow_hardware_rental":[{"id":"fabric-seg-banner","tier":"standard","notes":"SEG fabric graphic (rental hardware needs new graphic per event)"}],"vehicle_decal":[{"id":"3m-ij35","tier":"budget","notes":"Calendered economy vinyl; short-to-medium term"},{"id":"3m-ij40","tier":"standard","notes":"Polymeric calendered; mid-tier workhorse fleet film"},{"id":"3m-ij180cv3","tier":"premium","notes":"Cast vinyl; full-vehicle wrap standard; MCS-paired"}],"wall_art_poster_print":[{"id":"commercial-wallcovering","tier":"premium","notes":"DreamScape premium wallcovering for fine-art reproduction"},{"id":"artist-photo-paper","tier":"standard","notes":"Standard photo poster paper"},{"id":"3m-ij40","tier":"budget","notes":"Adhesive vinyl for short-cycle poster work"}],"wall_graphic":[{"id":"3m-ij35","tier":"budget","notes":"Short-cycle promotional / event wall work"},{"id":"3m-ij40","tier":"standard","notes":"Standard wall vinyl; mid-tier interior"},{"id":"3m-ij180cv3","tier":"premium","notes":"Premium wall vinyl; durable indoor / exterior wall"},{"id":"3m-ij180mc-10ur","tier":"premium","notes":"Ultra-removable for tenant-rental / short-cycle commercial walls"},{"id":"3m-envision-lx480mc","tier":"specialty","notes":"Non-PVC; GREENGUARD; specifier-driven projects"},{"id":"3m-ij180mc-10lse","tier":"specialty","notes":"Low-surface-energy high-tack cast — for rough exterior surfaces (brick, stucco, masonry)"},{"id":"3m-8524-rough-surface-lam","tier":"specialty","notes":"Rough-surface overlaminate paired with IJ8624 / IJ180mC-10LSE for textured exterior installs"},{"id":"3m-ij8624","tier":"specialty","notes":"Rough-surface print film — pairs with 8524 lam"}],"wall_protection_coating":[{"id":"clearshield-wall-armor","tier":"standard","notes":"ASTM F793 Type II certified protective coating"},{"id":"3m-8991-protection-film","tier":"standard","notes":"3M anti-graffiti / protective laminate film"}],"wallpaper":[{"id":"commercial-wallcovering","tier":"standard","notes":"CCC-W-408D Type II; commercial workhorse"},{"id":"non-woven-wallcovering","tier":"premium","notes":"Paste-the-wall; lower-VOC; premium aesthetic"},{"id":"peel-and-stick-wallcovering","tier":"budget","notes":"DIY-friendly; short-cycle / tenant-rental"},{"id":"textile-wallcovering","tier":"specialty","notes":"Premium architectural (Phillip Jeffries tier)"},{"id":"antimicrobial-wallcovering","tier":"specialty","notes":"Healthcare-spec (ISO 22196 / EPA-registered)"},{"id":"imageperfect-id5-walltex","tier":"premium","notes":"Textured wall film — premium hospitality / boutique tier"},{"id":"easy-on-spot-on-repositionable","tier":"standard","notes":"Repositionable adhesive PVC — residential / seasonal / B2C subset"}],"wayfinding_system":[{"id":"aluminum-sheet","tier":"premium","notes":"Vista System curved aluminum profile; standard for partner program"},{"id":"acrylic-flat-panel","tier":"standard","notes":"Insert face material; replaceable"},{"id":"pvc-sign-grade","tier":"standard","notes":"Budget insert face"},{"id":"acm-flat-panel","tier":"premium","notes":"Exterior wayfinding panel"}],"window_graphic":[{"id":"3m-ij40","tier":"standard","notes":"Standard printed window vinyl"},{"id":"3m-ij8150-clearview","tier":"premium","notes":"Optically clear cast; high-end window work"},{"id":"3m-8170-perforated-window","tier":"specialty","notes":"One-way vision (P40 / P50 perforated)"},{"id":"3m-fasara-glass-finishes","tier":"specialty","notes":"Pre-decorated polyester decorative film (not printable)"},{"id":"briteline-printable-static-cling","tier":"budget","notes":"No-adhesive static cling for short-cycle retail / cooler / temporary window decals"},{"id":"3m-40c-114r-clear-controltac","tier":"standard","notes":"Clear adhesive for second-surface (interior-mounted, reads from front of glass) — distinct workflow from exterior-mount"},{"id":"3m-8993-scotchgard-anti-graffiti","tier":"specialty","notes":"Anti-graffiti overlaminate for high-vandalism storefronts / transit-adjacent windows"}],"yard_sign":[{"id":"corrugated-polypropylene","tier":"budget","notes":"Default; 4mm; standard yard sign"},{"id":"foam-board","tier":"budget","notes":"Indoor variants only; not weather-rated"},{"id":"pvc-sign-grade","tier":"standard","notes":"Premium yard sign substrate; longer service"}]};
// REGEN-END PRODUCT_SUBSTRATES
// REGEN-START SUBSTRATE_DETAIL — DO NOT EDIT BY HAND. Run `npm run kb:regen`.
const SUBSTRATE_DETAIL = {"3m-1080":{"n":"3M Wrap Film Series 1080","s":"3M; long durability; indoor/outdoor/fleet; certs: 3m_mcs","family":"print_film","stocking":"not_carried_verify_with_sme"},"3m-2080-color-change-wrap":{"n":"3M 2080 Color Change Film","s":"3M; long durability; outdoor","family":"vinyl_print_media","stocking":"stocked"},"3m-3630":{"n":"3M Scotchcal Translucent 3630","s":"3M; long durability; indoor/outdoor; certs: 3m_mcs","family":"print_film","stocking":"not_carried_verify_with_sme"},"3m-3635":{"n":"3M Light Management Film Series 3635","s":"3M; long durability; indoor","family":"print_film","stocking":"stocked"},"3m-3645-floor-laminate":{"n":"3M Scotchcal Luster Overlaminate 3645","s":"3M; short durability; indoor; certs: 3m_mcs,astm_slip_resistant,ul_listed","family":"laminate_overlaminate","stocking":"stocked"},"3m-3647-matte-floor-laminate":{"n":"3M Scotchcal Matte Overlaminate 3647","s":"3M; short durability; outdoor; certs: 3m_mcs,astm_slip_resistant,ul_listed","family":"laminate_overlaminate","stocking":"stocked"},"3m-3662":{"n":"3M Scotchcal Pavement Graphic Film 3662-10","s":"3M; short durability; outdoor; certs: 3m_mcs","family":"print_film","stocking":"not_carried_verify_with_sme"},"3m-40c-114r-clear-controltac":{"n":"3M Controltac Clear Print Film 40C-114R","s":"3M; medium durability; indoor","family":"vinyl_print_media","stocking":"stocked"},"3m-468mp-adhesive-transfer-tape":{"n":"3M Adhesive Transfer Tape 468MP","s":"3M; long durability; indoor","family":"adhesive_system","stocking":"stocked"},"3m-680cr":{"n":"3M Scotchlite Removable Reflective Graphic Film with Comply Adhesive — Series 680CR","s":"3M; long durability; indoor/outdoor/fleet; certs: 3m_mcs","family":"print_film","stocking":"stocked"},"3m-7125":{"n":"3M Scotchcal ElectroCut Graphic Film — Series 7125","s":"3M; long durability; indoor/outdoor/fleet; certs: 3m_mcs","family":"cut_vinyl","stocking":"not_carried_verify_with_sme"},"3m-7725":{"n":"3M Scotchcal ElectroCut Graphic Film — Series 7725","s":"3M; long durability; indoor/outdoor/fleet; certs: 3m_mcs","family":"cut_vinyl","stocking":"stocked"},"3m-7966mws-mounting-adhesive":{"n":"3M Mounting Adhesive 7966MWS","s":"3M; long durability; indoor","family":"adhesive_system","stocking":"stocked"},"3m-8170-perforated-window":{"n":"3M Scotchcal Perforated Window Graphic Film 8170","s":"3M; medium durability; indoor/outdoor/fleet; certs: 3m_mcs","family":"print_film","stocking":"stocked"},"3m-8428":{"n":"3M Premium Wrap Overlaminate 8428","s":"3M; long durability; outdoor","family":"laminate_overlaminate","stocking":"stocked"},"3m-8518-laminate":{"n":"3M Scotchcal Gloss Overlaminate 8518","s":"3M; long durability; indoor/outdoor/fleet/marine_adjacent; certs: 3m_mcs","family":"laminate_overlaminate","stocking":"stocked"},"3m-8519-laminate":{"n":"3M Scotchcal Luster Overlaminate 8519","s":"3M; long durability; indoor/outdoor/fleet/marine_adjacent; certs: 3m_mcs","family":"laminate_overlaminate","stocking":"not_carried_verify_with_sme"},"3m-8520-laminate":{"n":"3M Scotchcal Matte Overlaminate 8520","s":"3M; long durability; indoor/outdoor/fleet/marine_adjacent; certs: 3m_mcs","family":"laminate_overlaminate","stocking":"stocked"},"3m-8524-rough-surface-lam":{"n":"3M Scotchcal Luster Overlaminate 8524","s":"3M; long durability; outdoor","family":"laminate_overlaminate","stocking":"stocked"},"3m-8624":{"n":"3M Scotchcal Print Protect 8624","s":"3M; long durability; indoor/outdoor; certs: 3m_mcs","family":"laminate_overlaminate","stocking":"not_carried_verify_with_sme"},"3m-8914-optically-clear-perf-lam":{"n":"3M Optically Clear Lamination 8914","s":"3M; medium durability; outdoor","family":"laminate_overlaminate","stocking":"stocked"},"3m-8915-ultra-matte-lam":{"n":"3M UltraMatte Overlaminate 8915","s":"3M; long durability; outdoor","family":"laminate_overlaminate","stocking":"stocked"},"3m-8991-protection-film":{"n":"3M Scotchgard Graphic and Surface Protection Films — 8991 / 8991R / 8993","s":"3M; long durability; indoor/outdoor/fleet; certs: 3m_mcs","family":"laminate_overlaminate","stocking":"not_carried_verify_with_sme"},"3m-8993-scotchgard-anti-graffiti":{"n":"3M Scotchgard Graphic Protection Film 8993","s":"3M; long durability; outdoor","family":"laminate_overlaminate","stocking":"stocked"},"3m-barricade-vinyl":{"n":"\"3M Barricade Vinyl\" — HONBLUE term; specific 3M product TBD","s":"3M; medium durability; outdoor","family":"print_film","stocking":"not_carried_verify_with_sme"},"3m-di-noc":{"n":"3M DI-NOC Architectural Finishes","s":"3M; long durability; indoor; certs: class_a_fire","family":"print_film","stocking":"special_order"},"3m-envision-lx480mc":{"n":"3M Envision Print Wrap Film LX480mC / SV480mC","s":"3M; long durability; indoor/outdoor/fleet/marine_adjacent; certs: 3m_mcs","family":"print_film","stocking":"special_order"},"3m-fasara-glass-finishes":{"n":"3M Fasara Glass Finishes","s":"3M; long durability; indoor; certs: class_a_fire","family":"print_film","stocking":"special_order"},"3m-ij180cv3":{"n":"3M Controltac Graphic Film with Comply v3 Adhesive — IJ180Cv3","s":"3M; long durability; indoor/outdoor/fleet/marine_adjacent; certs: 3m_mcs,class_a_fire","family":"print_film","stocking":"stocked"},"3m-ij180mc-10lse":{"n":"3M Controltac IJ180Cv3-10LSE","s":"3M; long durability; outdoor","family":"vinyl_print_media","stocking":"stocked"},"3m-ij180mc-10sls":{"n":"3M Controltac IJ180mC-10SLS","s":"3M; long durability; outdoor","family":"vinyl_print_media","stocking":"stocked"},"3m-ij180mc-10ur":{"n":"3M Controltac Ultra Removable Graphic Film IJ180mC-10UR","s":"3M; medium durability; indoor/outdoor/fleet; certs: 3m_mcs","family":"print_film","stocking":"special_order"},"3m-ij280cv4":{"n":"3M Controltac Graphic Film with Comply Adhesive IJ280cv4","s":"3M; long durability; outdoor","family":"vinyl_print_media","stocking":"stocked"},"3m-ij35":{"n":"3M Scotchcal Graphic Film with Comply Adhesive — IJ35C","s":"3M; medium durability; indoor/outdoor","family":"print_film","stocking":"stocked"},"3m-ij39":{"n":"3M Scotchcal High Tack Graphic Film — IJ39","s":"3M; medium durability; indoor/outdoor","family":"print_film","stocking":"not_carried_verify_with_sme"},"3m-ij40":{"n":"3M Controltac Print Film 40C","s":"3M; medium durability; indoor/outdoor/fleet; certs: 3m_mcs","family":"print_film","stocking":"stocked"},"3m-ij48c":{"n":"3M Envision Print Film Series 48 / 48C","s":"3M; medium durability; indoor/outdoor/fleet; certs: 3m_mcs","family":"print_film","stocking":"not_carried_verify_with_sme"},"3m-ij63-translucent-vinyl":{"n":"3M Scotchcal Translucent Graphic Film IJ63","s":"3M; medium durability; indoor","family":"vinyl_print_media","stocking":"stocked"},"3m-ij8150-clearview":{"n":"3M Scotchcal Clear View Graphic Film IJ8150","s":"3M; medium durability; indoor/outdoor/fleet; certs: 3m_mcs","family":"print_film","stocking":"stocked"},"3m-ij8624":{"n":"3M Scotchcal Graphic Film for Textured Surfaces — IJ8624","s":"3M; short durability; indoor/outdoor","family":"print_film","stocking":"stocked"},"3m-primer-94":{"n":"3M Tape Primer 94","s":"3M; medium durability; indoor/outdoor/fleet/marine_adjacent; certs: 3m_mcs","family":"mounting_adhesive","stocking":"stocked"},"acm-architectural-finish":{"n":"ACM — Architectural Finish","s":"multiple; permanent durability; indoor/outdoor","family":"rigid_board","stocking":"stocked"},"acm-flat-panel":{"n":"ACM — Flat Panel","s":"multiple; permanent durability; indoor/outdoor","family":"rigid_board","stocking":"stocked"},"acm-thick-fabrication":{"n":"ACM — Thick Fabrication","s":"multiple; permanent durability; indoor/outdoor","family":"rigid_board","stocking":"special_order"},"acrylic-anti-glare-matte-overlay":{"n":"Acrylic Anti-Glare Matte Overlay","s":"multiple; long durability; indoor","family":"laminate_overlaminate","stocking":"special_order"},"acrylic-anti-scratch-hardcoat":{"n":"Acrylic Anti-Scratch Hardcoat","s":"multiple; long durability; indoor/outdoor","family":"laminate_overlaminate","stocking":"special_order"},"acrylic-backlit-face":{"n":"Acrylic Sheet — Backlit Face","s":"multiple; long durability; indoor/outdoor","family":"rigid_board","stocking":"stocked"},"acrylic-dimensional":{"n":"Acrylic Sheet — Dimensional","s":"multiple; permanent durability; indoor/outdoor","family":"rigid_board","stocking":"stocked"},"acrylic-flat-panel":{"n":"Acrylic Sheet — Flat Panel","s":"multiple; long durability; indoor/outdoor","family":"rigid_board","stocking":"stocked"},"acrylic-optical-clarity-laminate":{"n":"Acrylic Optical Clarity Laminate","s":"multiple; long durability; indoor","family":"laminate_overlaminate","stocking":"special_order"},"acrylic-sheet":{"n":"Acrylic Sheet","s":"multiple; permanent durability; indoor/outdoor","family":"rigid_board","stocking":"stocked"},"aluminum-composite-material":{"n":"Aluminum Composite Material","s":"multiple; permanent durability; indoor/outdoor","family":"rigid_board","stocking":"stocked"},"aluminum-sheet":{"n":"Aluminum Sheet","s":"multiple; permanent durability; indoor/outdoor","family":"rigid_board","stocking":"special_order"},"antimicrobial-wallcovering":{"n":"Antimicrobial Wallcovering","s":"multiple; long durability; indoor; certs: class_a_fire,iso_22196,epa_registered,facts_certified","family":"wallcovering","stocking":"special_order"},"arlon-dpf-8000":{"n":"Arlon DPF 8000 White Vinyl Film","s":"Arlon Graphics; medium durability; indoor/outdoor","family":"banner_substrate","stocking":"not_carried_verify_with_sme"},"artist-photo-paper":{"n":"Artist Photo Paper 230g","s":"multiple; short durability; indoor","family":"paper_media","stocking":"not_carried_verify_with_sme"},"avery-dpf-8000":{"n":"Avery DPF 8000","s":"Avery Dennison; medium durability; indoor/outdoor","family":"banner_substrate","stocking":"not_carried_verify_with_sme"},"avery-sf-100-conform-chrome":{"n":"Avery SF 100 Conform Chrome","s":"Avery Dennison; long durability; outdoor","family":"vinyl_print_media","stocking":"stocked"},"blockout-banner":{"n":"Blockout Banner","s":"multiple; medium durability; indoor/outdoor","family":"banner_substrate","stocking":"stocked"},"briteline-backlit-film":{"n":"Briteline Backlit Film","s":"Briteline; medium durability; indoor","family":"vinyl_print_media","stocking":"stocked"},"briteline-im2201-calendered-matte-vinyl":{"n":"Briteline IM2201 Calendered Matte White Vinyl","s":"Briteline; short durability; indoor","family":"vinyl_print_media","stocking":"stocked"},"briteline-printable-static-cling":{"n":"Briteline Printable Static Cling","s":"Briteline; short durability; indoor","family":"vinyl_print_media","stocking":"stocked"},"canvas-print-media":{"n":"Canvas Print Media","s":"multiple; long durability; indoor","family":"paper_media","stocking":"stocked"},"clearshield-wall-armor":{"n":"ClearShield Wall Armor","s":"ClearShield Coatings; long durability; indoor; certs: class_a_fire","family":"wallcovering","stocking":"special_order"},"commercial-wallcovering":{"n":"Commercial Wallcovering","s":"multiple; long durability; indoor; certs: class_a_fire","family":"wallcovering","stocking":"stocked"},"corrugated-polypropylene":{"n":"Corrugated Polypropylene Sheet","s":"multiple; short durability; indoor/outdoor","family":"rigid_board","stocking":"stocked"},"dreamscape-suede":{"n":"DreamScape Suede","s":"DreamScape; long durability; indoor","family":"wallcovering","stocking":"not_carried_verify_with_sme"},"drytac-polar-grip":{"n":"Drytac Polar Grip","s":"Drytac Corporation; short durability; indoor/outdoor; certs: class_a_fire","family":"specialty","stocking":"not_carried_verify_with_sme"},"drytac-protac-emerytex":{"n":"Drytac Protac Emerytex","s":"Drytac Corporation; medium durability; indoor/outdoor; certs: astm_slip_resistant,class_a_fire","family":"laminate_overlaminate","stocking":"not_carried_verify_with_sme"},"drytac-protac-floortex-200":{"n":"Drytac Protac Floortex 200","s":"Drytac Corporation; short durability; indoor/outdoor; certs: astm_slip_resistant,class_a_fire","family":"laminate_overlaminate","stocking":"stocked"},"easy-on-spot-on-repositionable":{"n":"Easy On / Spot On","s":"multiple; medium durability; indoor","family":"vinyl_print_media","stocking":"stocked"},"ecoboard":{"n":"EcoBoard / Pure Panel","s":"multiple; medium durability; indoor","family":"rigid_panel","stocking":"special_order"},"fabric-seg-banner":{"n":"SEG Fabric Banner","s":"multiple; long durability; indoor; certs: class_a_fire","family":"banner_substrate","stocking":"stocked"},"flexcon-6180-window-system":{"n":"FLEXcon FLEXmark 6180 + FLEXmount SELECT DF492211","s":"FLEXcon; short durability; indoor","family":"specialty","stocking":"not_carried_verify_with_sme"},"flexcon-jetbond-uvj210":{"n":"FLEXcon JETbond UVJ210","s":"FLEXcon; short durability; indoor","family":"specialty","stocking":"not_carried_verify_with_sme"},"foam-board":{"n":"Foam Board","s":"multiple; short durability; indoor","family":"rigid_board","stocking":"stocked"},"gatorfoam":{"n":"GatorFoam","s":"3A Composites / Gilman; medium durability; indoor","family":"rigid_panel","stocking":"stocked"},"hb-dry-erase-vinyl":{"n":"HB Dry Erase Film","s":"FDC Films; short durability; indoor","family":"specialty","stocking":"not_carried_verify_with_sme"},"honeycomb-paperboard":{"n":"Honeycomb Paperboard","s":"multiple; short durability; indoor; certs: greenguard","family":"rigid_board","stocking":"stocked"},"imageperfect-id5-walltex":{"n":"ImagePerfect ID5 WallTex","s":"ImagePerfect / Spandex; medium durability; indoor","family":"vinyl_print_media","stocking":"stocked"},"jessup-matador-floor-mat":{"n":"Jessup Matador Reverse-Print Floor / Counter Mat","s":"Jessup Manufacturing Company; medium durability; indoor; certs: astm_slip_resistant","family":"specialty","stocking":"not_carried_verify_with_sme"},"jessup-texwalk-floor-graphic":{"n":"Jessup TexWalk Floor Graphic","s":"Jessup; short durability; indoor","family":"fabric_floor_media","stocking":"stocked"},"koroseal-walltalkers-wallcovering":{"n":"Koroseal Walltalkers Dry-Erase Wallcovering","s":"Koroseal Interior Products / RJF International; long durability; indoor; certs: class_a_fire,greenguard","family":"wallcovering","stocking":"special_order"},"legacy-crystal-clear-mounting-adhesive":{"n":"Legacy Crystal Clear Mounting Adhesive","s":"Legacy / Seal; long durability; indoor","family":"adhesive_system","stocking":"stocked"},"legacy-floorguard-laminate":{"n":"Legacy Floor Laminate 5 mil","s":"Legacy; medium durability; indoor/outdoor; certs: astm_slip_resistant,class_a_fire","family":"laminate_overlaminate","stocking":"stocked"},"legacy-polycarb-laminate":{"n":"Legacy Polycarbonate 10 Mil Velvet Laminate","s":"Legacy; short durability; indoor/outdoor","family":"laminate_overlaminate","stocking":"stocked"},"legacy-promount":{"n":"Legacy ProMount","s":"Legacy / Seal; long durability; indoor","family":"adhesive_system","stocking":"stocked"},"legacy-silverback-pet":{"n":"Legacy SilverBack PET","s":"Legacy / Nolite; long durability; indoor","family":"vinyl_print_media","stocking":"stocked"},"magnetic-sheet":{"n":"Magnetic Sheet","s":"multiple; medium durability; indoor/outdoor","family":"specialty","stocking":"stocked"},"magnum-magnetics-digimaxx-engage":{"n":"Magnum Magnetics DigiMaxx Engage","s":"Magnum Magnetics; medium durability; indoor","family":"vinyl_print_media","stocking":"stocked"},"mesh-banner":{"n":"Mesh Banner","s":"multiple; medium durability; outdoor","family":"banner_substrate","stocking":"stocked"},"mounting-adhesive-family":{"n":"Mounting Adhesives","s":"multiple; long durability; indoor","family":"adhesive_system","stocking":"stocked"},"non-woven-wallcovering":{"n":"Non-Woven / PVC-Free Wallcovering","s":"multiple; long durability; indoor; certs: class_a_fire,greenguard","family":"wallcovering","stocking":"stocked"},"peel-and-stick-wallcovering":{"n":"Peel-and-Stick Wallcovering","s":"multiple; medium durability; indoor; certs: class_a_fire","family":"wallcovering","stocking":"stocked"},"plasticade-a-frame-sign-holder":{"n":"Plasticade A-Frame Sandwich Board Sign Holder Family","s":"Plasticade; long durability; indoor/outdoor","family":"specialty","stocking":"stocked"},"polycarbonate":{"n":"Polycarbonate Sheet","s":"multiple; permanent durability; indoor/outdoor","family":"rigid_board","stocking":"stocked"},"polysorb-acoustic-panel":{"n":"Polysorb Acoustic Panel","s":"Polysorb; long durability; indoor; certs: class_a_fire","family":"specialty","stocking":"stocked"},"psa-velvet-polycarbonate":{"n":"PSA Velvet Polycarbonate","s":"multiple; long durability; indoor","family":"vinyl_print_media","stocking":"stocked"},"pvc-cellular":{"n":"Cellular PVC — Architectural","s":"multiple; permanent durability; indoor/outdoor","family":"rigid_board","stocking":"stocked"},"pvc-dimensional":{"n":"Expanded PVC — Dimensional","s":"multiple; long durability; indoor/outdoor","family":"rigid_board","stocking":"stocked"},"pvc-sheet":{"n":"Expanded PVC Sheet","s":"multiple; medium durability; indoor/outdoor","family":"rigid_board","stocking":"stocked"},"pvc-sign-grade":{"n":"Expanded PVC — Sign Grade","s":"multiple; medium durability; indoor/outdoor; certs: ul_listed","family":"rigid_board","stocking":"stocked"},"roman-wallcovering-adhesives":{"n":"Roman Wallcovering Adhesives","s":"Roman Decorating Products; medium durability; indoor; certs: greenguard Gold","family":"adhesive_system","stocking":"special_order"},"samba-backlit":{"n":"Samba Backlit","s":"Samba / multiple; long durability; indoor","family":"banner_substrate","stocking":"stocked"},"scrim-banner":{"n":"Scrim Vinyl Banner","s":"multiple; medium durability; indoor/outdoor","family":"banner_substrate","stocking":"stocked"},"seal-print-guard-heat-set-laminate":{"n":"SEAL Print Guard + Floor Guard Heat-Set Laminating Films","s":"Neschen Americas; medium durability; indoor/outdoor","family":"laminate_overlaminate","stocking":"not_carried_verify_with_sme"},"seal-print-shield-pressure-sensitive-laminate":{"n":"SEAL Print Shield Pressure-Sensitive Laminating Films","s":"Neschen Americas; medium durability; indoor/outdoor; certs: ul_listed","family":"laminate_overlaminate","stocking":"not_carried_verify_with_sme"},"seal-write-dry-erase-laminate":{"n":"SEAL Write Dry-Erase Laminating Film","s":"Neschen Americas; medium durability; indoor","family":"laminate_overlaminate","stocking":"stocked"},"styrene-hips-sheet":{"n":"Styrene HIPS Sheet","s":"multiple; short durability; indoor","family":"rigid_panel","stocking":"stocked"},"tango-sbs-coated-board":{"n":"Tango WF C2S SBS Coated Board","s":"WestRock Tango; short durability; indoor","family":"paperboard_signage","stocking":"stocked"},"textile-wallcovering":{"n":"Textile Wallcovering","s":"multiple; long durability; indoor; certs: class_a_fire","family":"wallcovering","stocking":"stocked"},"ultraflex-frontlit":{"n":"UltraFlex Frontlit","s":"Ultraflex Systems; long durability; indoor/outdoor","family":"banner_substrate","stocking":"stocked"},"ultraflex-vulite-pro":{"n":"UltraFlex Vulite Pro","s":"Ultraflex Systems; long durability; indoor/outdoor","family":"banner_substrate","stocking":"stocked"},"ultraflex-wallscapes":{"n":"UltraFlex Wallscapes","s":"Ultraflex Systems; medium durability; indoor/outdoor","family":"banner_substrate","stocking":"stocked"},"wood-substrate":{"n":"Wood Substrate","s":"multiple; permanent durability; indoor/outdoor","family":"rigid_board","stocking":"special_order"}};
// REGEN-END SUBSTRATE_DETAIL
const PRODUCT_FINISHING = {"a_frame_sign":["lamination","cut_shape","rigid_edge"],"acoustic_panel":["rigid_edge"],"ada_signage":["rigid_edge"],"backlit_signage":["rigid_edge"],"banner_fabric":["seg_edge"],"banner_mesh":["banner_edge","cut_shape"],"banner_vinyl":["banner_edge","cut_shape"],"barricade_graphic":["lamination","banner_edge","cut_shape","rigid_edge"],"building_wrap":["banner_edge","cut_shape"],"custom_sticker":["lamination","cut_shape"],"dimensional_letters":["rigid_edge"],"dry_erase_wall":["lamination"],"event_floor_mat":["cut_shape"],"flat_sign":["lamination","cut_shape","rigid_edge"],"fleet_wrap":["lamination"],"floor_graphic":["lamination","cut_shape"],"kiosk_wrap":["lamination","cut_shape"],"magnetic_sign":["lamination","cut_shape"],"pop_retail":["lamination","cut_shape","rigid_edge"],"pos_menu_signage":["lamination","cut_shape","rigid_edge"],"rigid_board_print":["lamination","cut_shape","rigid_edge"],"step_and_repeat_backdrop":["banner_edge","seg_edge","cut_shape"],"t3versaframe":["seg_edge","rigid_edge"],"tradeshow_display":["lamination","banner_edge","seg_edge","cut_shape","rigid_edge"],"tradeshow_hardware_rental":["seg_edge"],"vehicle_decal":["lamination","cut_shape"],"wall_art_poster_print":["lamination","rigid_edge"],"wall_graphic":["lamination","cut_shape"],"wall_protection_coating":["lamination"],"wallpaper":[],"wayfinding_system":["rigid_edge"],"window_graphic":["lamination"],"yard_sign":["cut_shape"]};

// Finishing option groups — transcribed from KB sub-modes (laminate-roll-overlaminate finishes;
// finishing-labor banner/edge/hardware; zund-contour-cut; cnc-router-fabricate + mount-rigid).
const FINISHING_GROUPS = {
  lamination: { label: "Laminate / overlaminate finish", note: "Protects vs UV, abrasion, moisture; 3M 8518/8519/8520 in the MCS-paired stack.", options: [
    { value: "luster", label: "Luster (satin)", note: "low-glare general-purpose — 3M 8519" },
    { value: "gloss", label: "Gloss", note: "color-saturating; fleet image punch — 3M 8518" },
    { value: "matte", label: "Matte", note: "retail / gallery low-glare — 3M 8520" },
    { value: "soft_touch", label: "Soft-touch", note: "velvet hand; hospitality/corporate — SEAL Print Guard" },
    { value: "anti_graffiti", label: "Anti-graffiti / protective", note: "high-traffic public — ClearShield / 3M 8991" },
    { value: "uv_only", label: "UV-only", note: "fade protection for fine-art / photo" },
    { value: "none", label: "No laminate", note: "indoor / short-term — laminate is unneeded cost" },
  ] },
  banner_edge: { label: "Banner edge / hardware finishing", note: "finishing-labor banner sub-modes.", options: [
    { value: "grommets", label: "Grommets", note: "brass/nickel; rope or zip-tie hanging" },
    { value: "hemming", label: "Hemmed edges", note: "folded + welded/sewn; durability without grommets" },
    { value: "pole_pocket", label: "Pole pockets", note: "sewn channel for pole / dowel" },
    { value: "edge_seal", label: "Edge sealing", note: "heat-sealed; weather-exposed" },
    { value: "reinforced_corners", label: "Reinforced corners", note: "webbing at grommet stress points" },
    { value: "wind_slits", label: "Wind slits", note: "high-wind exterior scrim" },
  ] },
  seg_edge: { label: "SEG fabric finishing", note: "Silicone-edge dye-sub fabric for push-fit frames.", options: [
    { value: "silicone_edge", label: "Silicone edge (sewn)", note: "sewn gasket for SEG frame channel" },
    { value: "sewn_hem", label: "Sewn hem (no SEG)", note: "fabric hem for pole / drape" },
  ] },
  cut_shape: { label: "Cut / shape (Zund)", note: "zund-contour-cut digital flatbed cutting.", options: [
    { value: "straight_cut", label: "Straight cut to size", note: "standard trim" },
    { value: "contour_cut", label: "Contour cut", note: "cut to the graphic's shape" },
    { value: "kiss_cut", label: "Kiss-cut", note: "decals on liner; peel individually" },
    { value: "through_cut", label: "Through-cut", note: "fully cut shaped pieces" },
  ] },
  rigid_edge: { label: "Rigid edge / mount", note: "cnc-router-fabricate + mount-rigid-to-substrate.", options: [
    { value: "square_cut", label: "Square cut edges", note: "standard panel trim" },
    { value: "contour_rout", label: "Contour / shape rout", note: "CNC-routed custom shape" },
    { value: "radius_corners", label: "Radius corners", note: "rounded corners" },
    { value: "drill_holes", label: "Drilled holes", note: "for mechanical mounting" },
    { value: "standoffs", label: "Standoff mounts", note: "dimensional spacers off the wall" },
    { value: "v_groove", label: "V-groove / fold", note: "dimensional / folded constructions" },
    { value: "polished_edge", label: "Polished edge", note: "acrylic flame / diamond-polished edge" },
  ] },
};
// Resolve selected finishing (answers._finishing { group: [values] }) to human labels.
function finishingLabels(fin) {
  if (!fin) return [];
  return Object.entries(fin).flatMap(([gk, vals]) => {
    const g = FINISHING_GROUPS[gk];
    if (!g) return [];
    return (vals || []).map((v) => g.options.find((o) => o.value === v)?.label || v);
  });
}
// Exact-material resolution for the (i): KB SUBSTRATE_DETAIL first, then MATERIAL_KB, then prettified id.
function substrateInfo(id) {
  if (SUBSTRATE_DETAIL[id]) return { name: SUBSTRATE_DETAIL[id].n, spec: SUBSTRATE_DETAIL[id].s };
  if (MATERIAL_KB[id]) return { name: MATERIAL_KB[id].name, spec: "" };
  return { name: substrateLabel(id), spec: "" };
}

/* ----------------------- mock HubSpot CRM (existing accounts) ----------------------- */
// In production: hydrated from HubSpot via a server-side fetch on account selection.
// Shape mirrors what a real CRM card + AR-aging pull would surface to the rep.
const MOCK_HUBSPOT = {
  "Kona Brewing Co.": {
    industry: "Restaurant / F&B",
    address: { street: "75-5629 Kuakini Hwy", city: "Kailua-Kona", stateZip: "HI 96740" },
    contact: { name: "Sara Tanaka", title: "Marketing Director", email: "sara.tanaka@konabrewing.com", phone: "808-394-5662" },
    contacts: [
      { name: "Derek Lau", title: "Operations Manager", email: "derek.lau@konabrewing.com", phone: "808-394-5610", role: "Install/Facilities" },
      { name: "Aimee Wong", title: "Accounts Payable", email: "ap@konabrewing.com", phone: "808-394-5600", role: "Billing" },
    ],
    owner: "Jay Iwamoto", lifecycle: "Customer", lastActivity: "2026-05-18", customerSince: 2019, paymentTerms: "Net 30",
    balance: { total: 0, current: 0, d30: 0, d60: 0, d90: 0 }, creditHold: false,
    recentJobs: [
      { date: "2026-04-22", what: "Storefront window decals — Kailua location", amount: 2840, product: "window_graphic", matchSpec: { label: "Clear-View storefront decal", answers: { graphic_type: "printed", coverage: "selective", exposure: "exterior", location: "storefront", durability: "mid", install: "honblue" } } },
      { date: "2025-11-08", what: "Floor graphics — taproom re-brand", amount: 1620, product: "floor_graphic", matchSpec: { label: "Standard indoor floor graphic", answers: { io: "indoor", green: "no", duration: "standard", riser: "floor", install: "honblue" } } },
    ],
  },
  "Outrigger Resorts": {
    industry: "Hospitality / Hotel",
    address: { street: "2375 Kuhio Ave", city: "Honolulu", stateZip: "HI 96815" },
    contact: { name: "Marcus Aiona", title: "Facilities Manager", email: "maiona@outrigger.com", phone: "808-921-6014" },
    contacts: [
      { name: "Janet Kahale", title: "VP Marketing", email: "jkahale@outrigger.com", phone: "808-921-6000", role: "Approver" },
      { name: "Outrigger AP", title: "Accounts Payable", email: "ap@outrigger.com", phone: "808-921-6099", role: "Billing" },
      { name: "Sole Vaipulu", title: "Engineering Lead", email: "svaipulu@outrigger.com", phone: "808-921-6041", role: "Install/Facilities" },
    ],
    owner: "Dani Chun", lifecycle: "Customer", lastActivity: "2026-05-29", customerSince: 2014, paymentTerms: "Net 45",
    balance: { total: 4280, current: 4280, d30: 0, d60: 0, d90: 0 }, creditHold: false,
    recentJobs: [
      { date: "2026-05-12", what: "Waikiki Beachcomber wallcovering refresh — 24 rooms", amount: 38400, product: "wallpaper", matchSpec: { label: "Type II commercial wallcovering", answers: { segment: "hospitality", install: "honblue" } } },
      { date: "2026-02-04", what: "Lobby window film — Outrigger Reef", amount: 6850, product: "window_graphic", matchSpec: { label: "Clear-View partition film", answers: { graphic_type: "printed", coverage: "selective", exposure: "interior", location: "partition", durability: "long", install: "honblue" } } },
      { date: "2025-09-18", what: "Conference signage program", amount: 2420 },
    ],
  },
  "Queen's Health Systems": {
    industry: "Healthcare / Medical",
    address: { street: "1301 Punchbowl St", city: "Honolulu", stateZip: "HI 96813" },
    contact: { name: "Dr. Liana Pacheco", title: "Facilities Coordinator", email: "lpacheco@queens.org", phone: "808-547-4321" },
    contacts: [
      { name: "Ben Oshiro", title: "Capital Projects PM", email: "boshiro@queens.org", phone: "808-547-4300", role: "Approver" },
      { name: "Queen's AP", title: "Accounts Payable", email: "payables@queens.org", phone: "808-547-4000", role: "Billing" },
    ],
    owner: "Jay Iwamoto", lifecycle: "Customer", lastActivity: "2026-04-30", customerSince: 2017, paymentTerms: "Net 60",
    balance: { total: 12450, current: 6200, d30: 4100, d60: 2150, d90: 0 }, creditHold: false,
    recentJobs: [
      { date: "2026-03-15", what: "Antimicrobial wallcovering — exam rooms (Punchbowl)", amount: 14200, product: "wallpaper", matchSpec: { label: "Healthcare antimicrobial wallcovering", answers: { segment: "healthcare", install: "honblue" } } },
      { date: "2025-12-02", what: "Wayfinding floor decals", amount: 3680, product: "floor_graphic", matchSpec: { label: "Sustainability floor graphic", answers: { io: "indoor", green: "yes", duration: "standard", riser: "floor", install: "honblue" } } },
    ],
  },
  "ABC Stores": {
    industry: "Retail / Storefront",
    address: { street: "766 Pohukaina St", city: "Honolulu", stateZip: "HI 96813" },
    contact: { name: "Kawika Yamamoto", title: "Operations Manager", email: "kyamamoto@abcstores.com", phone: "808-591-2550" },
    contacts: [
      { name: "Lori Fujimoto", title: "Marketing Manager", email: "lfujimoto@abcstores.com", phone: "808-591-2511", role: "CC only" },
      { name: "ABC AP", title: "Accounts Payable", email: "ap@abcstores.com", phone: "808-591-2500", role: "Billing" },
    ],
    owner: "Dani Chun", lifecycle: "Customer", lastActivity: "2026-03-12", customerSince: 2011, paymentTerms: "Net 30",
    balance: { total: 8920, current: 0, d30: 1240, d60: 3200, d90: 4480 }, creditHold: true,
    recentJobs: [
      { date: "2026-01-20", what: "Storefront window graphics — Waikiki Bch Walk", amount: 4480, product: "window_graphic", matchSpec: { label: "Perforated storefront vision", answers: { graphic_type: "printed", coverage: "perforated", perf_ratio: "P40", exposure: "exterior", location: "storefront", durability: "mid", install: "honblue" } } },
      { date: "2025-08-11", what: "Multi-location decal campaign", amount: 14600 },
    ],
  },
};

/* --------------------------------- shared CONFIG -------------------------------- */
const CONFIG = {
  // ---- Timeline / lead-time model (business days) — illustrative defaults for the POC ----
  // Real values would come from scheduling (NAV/Business Central) per product + current load.
  leadTimes: {
    // proofBuffer: customer proof turnaround we plan for; production: press+finish; install: on-site
    window_graphic: { proof: 3, production: 5, install: 1 },
    wall_graphic: { proof: 3, production: 5, install: 2 },
    floor_graphic: { proof: 2, production: 4, install: 1 },
    wallpaper: { proof: 4, production: 7, install: 3 }, // wallcovering runs longer + survey
    a_frame_sign: { proof: 2, production: 3, install: 1 },
    acoustic_panel: { proof: 3, production: 7, install: 2 },
    ada_signage: { proof: 4, production: 8, install: 2 },
    backlit_signage: { proof: 5, production: 14, install: 3 }, // electrical + permit + LED specialty
    banner_fabric: { proof: 4, production: 10, install: 2 }, // dye-sub often outsourced
    banner_mesh: { proof: 3, production: 5, install: 2 },
    banner_vinyl: { proof: 2, production: 4, install: 1 },
    barricade_graphic: { proof: 3, production: 5, install: 2 },
    building_wrap: { proof: 5, production: 12, install: 4 }, // engineering + permit + scaffolding partner
    custom_sticker: { proof: 2, production: 4, install: 1 },
    dimensional_letters: { proof: 4, production: 10, install: 3 },
    dry_erase_wall: { proof: 3, production: 7, install: 2 },
    event_floor_mat: { proof: 2, production: 5, install: 0 },
    flat_sign: { proof: 3, production: 6, install: 2 },
    fleet_wrap: { proof: 4, production: 7, install: 3 },
    kiosk_wrap: { proof: 4, production: 7, install: 3 },
    magnetic_sign: { proof: 2, production: 3, install: 0 },
    pop_retail: { proof: 3, production: 5, install: 1 },
    pos_menu_signage: { proof: 3, production: 5, install: 1 },
    rigid_board_print: { proof: 2, production: 4, install: 1 },
    step_and_repeat_backdrop: { proof: 3, production: 7, install: 1 },
    t3versaframe: { proof: 4, production: 10, install: 2 },
    tradeshow_display: { proof: 4, production: 10, install: 2 },
    tradeshow_hardware_rental: { proof: 1, production: 2, install: 1 },
    vehicle_decal: { proof: 3, production: 5, install: 2 },
    wall_art_poster_print: { proof: 2, production: 4, install: 1 },
    wall_protection_coating: { proof: 3, production: 7, install: 2 },
    wayfinding_system: { proof: 6, production: 15, install: 5 },
    yard_sign: { proof: 1, production: 2, install: 0 },
  },
  surveyBuffer: 3, // extra business days when a site survey is needed before production
  designBuffer: 4, // extra when HONBLUE is creating the artwork (needs_design)
  // Rush tiers: how tight is the timeline vs. the lead time it actually needs?
  // shortfall = needed business days − available business days. Tier by shortfall.
  rushTiers: [
    { maxShortfall: 0, pct: 0, label: "Standard — comfortable timeline" },
    { maxShortfall: 3, pct: 15, label: "Light rush" },
    { maxShortfall: 6, pct: 30, label: "Rush" },
    { maxShortfall: 10, pct: 50, label: "Heavy rush" },
  ],
  rushImpossible: { pct: null, label: "Not achievable even with rush" },

  industries: ["Restaurant / F&B", "Retail / Storefront", "Hospitality / Hotel", "Professional Services (office)", "Healthcare / Medical", "Real Estate", "Construction / Trades", "Education", "Nonprofit / Government", "Agency / Marketing", "Other"],
  mockProjects: ["Ala Moana Center — Common Area Refresh", "Outrigger Waikiki — Tower Renovation", "Queen's Medical — Wayfinding Program"],
  scopeSizes: [
    { value: "small", label: "Small", hint: "under ~10 sq ft — a door decal, a small sign" },
    { value: "medium", label: "Medium", hint: "~10–50 sq ft — a storefront band, a feature wall section" },
    { value: "large", label: "Large", hint: "50+ sq ft — a full wall, a building wrap, a big floor run" },
    { value: "unsure", label: "Not sure yet", hint: "we'll pin it down on the full spec" },
  ],
  deliveryOptions: ["Will-call (pickup)", "Delivery — O'ahu", "Neighbor Island", "We install on-site", "Not sure yet"],
  artworkOptions: [
    { value: "print_ready", label: "Customer has print-ready files" },
    { value: "needs_design", label: "Needs design help from us" },
    { value: "simple_text", label: "Simple text / logo only (templatable)" },
    { value: "catalog", label: "Selecting from a catalog (e.g. Fasara) — no file needed" },
    { value: "unknown", label: "Not sure yet" },
  ],

  // per-product Hawaii lifespan + care, pulled from each KB file, for the customer quote
  productTerms: {
    window_graphic: {
      lifespanByComp: {
        "Decorative Privacy Film (Fasara)": "Interior frosted/etched film: 3–5 yrs",
        "Perforated One-Way Vision": "Exterior perforated window: 1–2 yrs",
        "Clear-View Selective Graphic": "Interior 3–5 yrs · Exterior 2–3 yrs",
        "Vehicle Window Decal": "2–3 yrs (fleet exposure)",
      },
      care: ["Clean with soft cloth and mild soapy water; clean edges inward.", "Avoid pressure washing, ammonia/solvent cleaners (most glass cleaners), voids warranty.", "Rinse exterior graphics with fresh water periodically to clear salt residue.", "Do not open/slide windows with graphics applied, causes edge lifting."],
      tcStatus: "customer-approved",
    },
    wall_graphic: {
      lifespanByComp: {
        "Standard Interior Wall Mural": "Indoor commercial: 5–7 yrs", "Premium Sustainability Wall (GREENGUARD Gold)": "Indoor: 5–7 yrs · supports LEED/WELL",
        "Removable Wall Campaign": "Designed for clean removal; campaign-duration", "Premium Architectural Exterior Wall": "Hawaii outdoor: 4–5 yrs",
        "Construction Barricade / Short-Term Outdoor": "6–18 months (short-term by design)", "Textured Wall, Site Assessment Required": "Varies, requires assessment",
      },
      care: ["Dust with a soft dry or barely-damp cloth.", "Avoid abrasive cleaners and scrubbing on printed murals.", "Do not install over paint cured less than 30 days.", "Removable substrate is engineered for clean wall removal; standard films may mark low-quality paint."],
      tcStatus: "kb-derived",
    },
    floor_graphic: {
      lifespanByComp: {
        "Standard Indoor Floor Graphic": "~1 year (foot-traffic limited)", "Premium Sustainability Floor Graphic": "~1 year · supports LEED/WELL",
        "Short-Term Event Floor Graphic": "1–30 days (event use)", "Staircase Riser Wrap": "~1 year",
      },
      care: ["Routine cleaning, scrubbing, and waxing are fine.", "Avoid harsh chemicals and abrasive scrub pads, they damage the slip-resistant laminate.", "Plan replacement around 1 year; sand/tourist traffic shortens this to 6–9 months in Hawaii.", "Edge curl at end-of-life is a slip risk, schedule replacement proactively."],
      tcStatus: "kb-derived",
    },
    wallpaper: {
      lifespanByComp: {
        "Custom Commercial Wallcovering": "10–20 yrs typical", "Hospitality Multi-Room Program": "7–10 yr aesthetic refresh cycle",
        "Healthcare Antimicrobial Wallcovering": "Per infection-control protocol", "Peel-and-Stick (TI / Rental)": "Lease-duration; clean removal",
      },
      care: ["Clean per substrate guidance, most Type II vinyl wipes down with mild soap.", "Confirm humidity suitability for open-air Hawaii interiors at spec.", "Class A fire rating verified per substrate at quote.", "Professional removal recommended for paste-applied wallcovering."],
      tcStatus: "kb-derived",
    },
    a_frame_sign: {
      lifespanByComp: {
        "Restaurant Sidewalk A-Frame": "Coroplast blank 1–2 yrs outdoor; hardware multi-year",
        "Compact A-Frame": "Indoor foam blank 2–3 yrs; hardware multi-year",
        "Real Estate Open House A-Frame": "Per-cycle blank refresh; hardware multi-year",
        "Premium Long-Life A-Frame": "Aluminum blank 5+ yrs; hardware multi-year",
      },
      care: ["Wipe blank with mild soap and water; avoid pressure washing.", "Use sand ballast at the recommended weight for outdoor placement, Hawaii trade winds need max ballast.", "Bring indoors during storms and high-wind events.", "Store rotating blanks flat, out of direct sunlight, between deployments."],
      tcStatus: "kb-derived",
    },
    acoustic_panel: {
      lifespanByComp: {
        "Raw Polysorb Acoustic Panel": "Indoor 10+ yrs typical",
        "Graphic-Wrapped Acoustic Panel": "Indoor 7–10 yrs (graphic-face dependent)",
        "Ceiling Acoustic Baffle": "Indoor 10+ yrs",
        "Acoustic Consultant Tuned Project": "Per-spec, confirmed by consultant at design",
      },
      care: ["Vacuum with brush attachment; avoid wet cleaning of the fiber face.", "Dust occasionally with a soft dry cloth.", "Avoid moisture and steam, affects acoustic performance over time.", "In open-air Hawaii interiors, ventilate per project spec to protect PET fiber life."],
      tcStatus: "kb-derived",
    },
    ada_signage: {
      lifespanByComp: {
        "Standard ADA Room Identification": "Indoor permanent, 10+ yrs",
        "Entry-Tier ADA Signage": "Indoor 5–7 yrs",
        "Full-Building ADA Program": "Indoor permanent, 10+ yrs",
      },
      care: ["Clean with soft cloth and mild soap, avoid abrasive cleaners that dull Braille tactile relief.", "Avoid solvents that damage photopolymer raised characters.", "If signage is moved or replaced, re-verify ADA mounting height (compliance is non-negotiable).", "Replace any sign with damaged Braille or character relief promptly."],
      tcStatus: "kb-derived",
    },
    backlit_signage: {
      lifespanByComp: {
        "Forward-Lit Channel Letters": "Exterior 7–10 yrs (LEDs 3–5 yrs)",
        "Halo-Lit Reverse Channel": "Exterior 7–10 yrs (LEDs 3–5 yrs)",
        "Light Box / Cabinet Sign": "Exterior 7–10 yrs · Interior 10+ yrs",
        "Backlit Window Graphic": "Interior 5–7 yrs",
        "Edge-Lit Acrylic Panel": "Interior 10+ yrs",
        "Specialty Day/Night Backlit": "Per-spec, specialist consult",
      },
      care: ["LED modules typically carry a 3–5 year separate warranty, check the sign-specific spec sheet.", "Avoid pressure washing, water intrusion damages electrical components.", "Annual visual inspection: water seal integrity, fastener corrosion (Hawaii salt-air).", "Replace failed LEDs proactively, uneven illumination is brand-damaging."],
      tcStatus: "kb-derived",
    },
    banner_fabric: {
      lifespanByComp: {
        "Tradeshow SEG Backwall (fabric + frame)": "Multi-event reusable, 5+ yrs with care",
        "Tradeshow SEG Reskin (fabric only)": "Multi-event reusable, 5+ yrs",
        "Architectural SEG Panel (fabric + frame)": "Indoor 7–10 yrs",
        "Architectural SEG Reskin": "Indoor 7–10 yrs",
      },
      care: ["SEG fabric is washable; spot-clean with mild soap.", "Fold and store in a fabric bag between events; avoid sharp creases.", "Avoid steam and direct sunlight during storage.", "Reinsert into the frame gently to avoid stretching the silicone-edge gasket."],
      tcStatus: "kb-derived",
    },
    banner_mesh: {
      lifespanByComp: {
        "Construction Fence Wrap": "6–24 months (matches construction timeline)",
        "Stadium / Arena Exterior": "Multi-year (3–5 yrs) with heavyweight mesh",
        "Multi-Story Building Wrap (Mesh)": "1–3 yrs (per substrate grade + Hawaii UV)",
        "Outdoor Event Perimeter Wrap": "Days to weeks (event use)",
      },
      care: ["Inspect grommets and welded edges before each redeployment.", "Remove ahead of major storms or hurricane watches.", "Rinse to remove salt buildup periodically (Hawaii coastal exposure).", "Roll for storage, avoid sharp creases; store dry."],
      tcStatus: "kb-derived",
    },
    banner_vinyl: {
      lifespanByComp: {
        "Standard Outdoor Vinyl Banner": "1–2 yrs outdoor (Hawaii UV-adjusted)",
        "Short-Term Event Banner": "Days to weeks (event-rated)",
        "Indoor Hanging Banner": "Multi-year indoor (5+ yrs)",
        "Double-Sided Pole Banner": "1–2 yrs outdoor with reinforced finishing",
      },
      care: ["Clean with soft cloth and mild soap; avoid pressure washing.", "Remove during major storms, vinyl banners catch wind.", "Inspect grommets for tears; reinforce or replace as needed.", "Store rolled, dry, out of direct sunlight."],
      tcStatus: "kb-derived",
    },
    barricade_graphic: {
      lifespanByComp: {
        "Construction Fence Wrap (Mesh)": "Project duration (6–24 months)",
        "Jobsite ID Sign (Coroplast)": "6–18 months",
        "Premium Project Announcement Sign": "1–3 yrs (matches construction-to-completion)",
        "Short-Term Event Barricade": "Days to weeks",
      },
      care: ["Inspect at project phase transitions, refresh at groundbreaking / midpoint / completion.", "Coordinate removal with GC during high-wind / storm events.", "Power-wash carefully (low-pressure, soft brush) to remove dust before redeployment.", "PVC and ACM panels: clean with mild soap; avoid solvents."],
      tcStatus: "kb-derived",
    },
    building_wrap: {
      lifespanByComp: {
        "Multi-Story Building Exterior Wrap": "1–3 yrs (Hawaii UV + trade winds)",
        "Construction Scaffolding Wrap": "Project duration (6–24 months)",
        "Solid Vinyl Building Wrap (Sheltered)": "2–3 yrs in sheltered location",
      },
      care: ["Annual structural inspection of mounting hardware (high-elevation install).", "Plan for inspection / re-tensioning after major storm events.", "Coordinate with property management for facade access during inspections.", "Replace at end-of-life or earlier if mesh shows degradation."],
      tcStatus: "kb-derived",
    },
    custom_sticker: {
      lifespanByComp: {
        "Standard Printed Sticker": "Indoor multi-year · Outdoor 1–3 yrs",
        "Premium Long-Life Outdoor Sticker": "Outdoor 5–7 yrs with overlaminate",
        "Cut Vinyl Sticker": "Outdoor 5–7 yrs (solid-color cast vinyl)",
        "Sheet Sticker (multi-up)": "Per individual sticker substrate",
      },
      care: ["Apply to clean, dry, smooth surface, adhesion fails on oils, dust, or texture.", "Avoid extreme heat for the first 24 hours of cure.", "Clean with mild soap; avoid solvents and ammonia-based cleaners.", "Outdoor: rinse periodically to remove salt and dust buildup."],
      tcStatus: "kb-derived",
    },
    dimensional_letters: {
      lifespanByComp: {
        "Premium Routed Acrylic Letters": "Indoor 10+ yrs (cast acrylic non-yellowing)",
        "Standard Routed PVC Letters": "Indoor 10+ yrs; paint/vinyl face 5–7 yrs",
        "Exterior ACM Letters": "Outdoor 10+ yrs substrate; surface 5–7 yrs in Hawaii",
        "Backlit Channel Letters": "10+ yrs substrate; LED modules 5–10 yrs",
      },
      care: ["Dust with a soft dry cloth; avoid abrasive cleaners on acrylic edges.", "Exterior letters: annual fastener inspection for corrosion (Hawaii salt-air).", "Painted faces may need refresh every 5–7 years; substrate carries longer.", "Replace LED modules proactively when illumination becomes uneven."],
      tcStatus: "kb-derived",
    },
    dry_erase_wall: {
      lifespanByComp: {
        "Walltalkers Premium Dry-Erase": "Indoor 10+ yrs (commercial wallcovering)",
        "Walltalkers Projectable / Magnetic Variant": "Indoor 10+ yrs",
        "HB Dry Erase (Promo Tier)": "Indoor 3–5 yrs",
        "SEAL Write Conversion Laminate": "Adds dry-erase to existing graphic, lifespan matches underlying mural",
      },
      care: ["Use dry-erase markers only, permanent markers may stain.", "Erase frequently to avoid ghosting; condition the surface periodically per manufacturer guidance.", "Walltalkers and SEAL Write are Class A fire-rated; do not modify the surface.", "Avoid abrasive scrubbing, damages the dry-erase surface."],
      tcStatus: "kb-derived",
    },
    event_floor_mat: {
      lifespanByComp: {
        "Standard Tradeshow Booth Floor Mat": "Multi-event reusable, 3–5+ yrs with care",
        "Floor Mat with Non-Slip Backer": "Multi-event reusable, 3–5+ yrs",
      },
      care: ["Roll for storage, avoid sharp creases.", "Spot-clean with mild soap and damp cloth.", "Avoid leaving rolled in direct sunlight or heat.", "Use the optional clear backer for high-traffic booths to prevent slippage."],
      tcStatus: "kb-derived",
    },
    flat_sign: {
      lifespanByComp: {
        "Standard Exterior Building Identification": "10+ yrs substrate; 5–7 yrs graphic surface in Hawaii",
        "Construction Site / Short-Term Yard Sign": "6–18 months",
        "Premium Architectural Flat Sign": "10+ yrs interior",
        "Standard Interior Commercial Signage": "10+ yrs interior",
      },
      care: ["Clean with soft cloth and mild soap; avoid solvents on PVC and ACM.", "Annual fastener inspection for exterior signs (Hawaii salt-air).", "Re-skin exterior graphic surface every 5–7 yrs; substrate carries longer.", "Coroplast yard signs: bring inside ahead of major storms."],
      tcStatus: "kb-derived",
    },
    fleet_wrap: {
      lifespanByComp: {
        "Standard Full Vehicle Wrap": "Hawaii fleet 3–5 yrs (vs. mainland 5–7)",
        "Premium Sustainability Fleet Wrap": "Hawaii fleet 3–5 yrs · supports GREENGUARD spec",
        "Short-Term Promotional Fleet Wrap": "1–3 yrs designed for clean removal",
        "Marine-Adjacent Fleet Wrap": "2–4 yrs (salt exposure accelerates wear)",
      },
      care: ["Hand-wash only, avoid pressure washing and automated brush car washes.", "Use pH-neutral car wash soap; rinse thoroughly to remove salt.", "Park in shade when possible, Hawaii UV is the dominant wear factor.", "Inspect edges every 6 months; reseal as needed (especially marine-adjacent fleets)."],
      tcStatus: "customer-approved",
    },
    kiosk_wrap: {
      lifespanByComp: {
        "Standard Kiosk Wrap": "Indoor 7+ yrs · Outdoor Hawaii 4–5 yrs",
        "ATM Wrap": "Outdoor Hawaii 4–5 yrs with full lamination",
        "Short-Term Promotional Kiosk Wrap": "1–3 yrs designed for clean removal",
        "Equipment Wrap": "Indoor 5+ yrs (matches kiosk standard)",
      },
      care: ["Clean with soft cloth and mild soap; avoid solvents and ammonia cleaners.", "ATM and outdoor kiosks: inspect edges quarterly for lift; reseal as needed.", "Coordinate with kiosk owner / bank for service-window install access.", "Touch-wear is the main durability concern, laminate extends visible service life."],
      tcStatus: "kb-derived",
    },
    magnetic_sign: {
      lifespanByComp: {
        "Vehicle Magnetic Sign": "Outdoor 1–3 yrs (UV-limited; removable for cleaning)",
        "Promotional Magnet": "Indoor multi-year",
        "Magnetic POS Sign": "Indoor multi-year; replace per campaign",
        "Custom Magnetic Sign": "Per use context",
      },
      care: ["Remove vehicle magnets weekly to wipe down both sides, trapped moisture and dirt cause both paint damage and adhesion loss.", "Avoid surfaces with curves, body lines, or trim, magnets release on uneven surfaces.", "Indoor magnets: store flat or curl side out; avoid creasing.", "Clean with mild soap; rinse and dry thoroughly before reapplying."],
      tcStatus: "kb-derived",
    },
    pop_retail: {
      lifespanByComp: {
        "Standard POP Signage": "Campaign duration (1–12 weeks)",
        "Endcap Display Wrap": "Campaign to seasonal (weeks to months)",
        "Premium In-Store Brand Activation": "Per-campaign (multi-component activation)",
        "Multi-Location Chain POP Program": "Campaign duration · multi-location coordinated",
      },
      care: ["Most POP is campaign-disposable, replace at campaign end.", "For reusable endcaps with rigid components: store flat, out of sunlight.", "Multi-location programs: coordinate refresh shipments with chain operations.", "Premium activation: per-element care varies, check the project spec."],
      tcStatus: "kb-derived",
    },
    pos_menu_signage: {
      lifespanByComp: {
        "Wall Menu Board": "Multi-year (rigid panel; printed face refresh per menu change)",
        "Tabletop POS Signage": "Per-campaign (weeks to seasonal)",
        "Translite / Backlit Menu Board": "5–7 yrs (illuminated; see Backlit Signage for full electrical scope)",
        "Cooler / Case Decal": "1–2 yrs (refrigerated condensation accelerates wear)",
      },
      care: ["Wipe with soft cloth and mild soap; avoid grease cutters that damage face film.", "Menu changes: replace the printed face; the substrate carries longer.", "Cooler decals: inspect quarterly for edge lift caused by condensation cycling.", "Translite/backlit menus: see Backlit Signage care (LED warranty separate)."],
      tcStatus: "kb-derived",
    },
    rigid_board_print: {
      lifespanByComp: {
        "Rigid Board, Economy (Coroplast / Foam)": "Indoor short-term · Outdoor Coroplast 6–18 months",
        "Rigid Board, Standard (PVC / Falconboard)": "Indoor 10+ yrs (PVC) · Falconboard 1–3 yrs (eco)",
        "Rigid Board, Premium Acrylic / Wood": "Indoor 10+ yrs (premium aesthetic)",
        "Rigid Board, Outdoor Permanent (ACM / Aluminum)": "Outdoor 10+ yrs substrate · graphic surface 5–7 yrs Hawaii",
      },
      care: ["Clean with soft cloth and mild soap; avoid solvents on PVC, foam, and Falconboard.", "Wood substrate: protect from moisture; finish per spec.", "Acrylic: avoid abrasive cleaners that scratch the surface.", "Outdoor ACM / aluminum: annual fastener inspection for Hawaii salt-air corrosion."],
      tcStatus: "kb-derived",
    },
    step_and_repeat_backdrop: {
      lifespanByComp: {
        "SEG Fabric Step-and-Repeat (Reusable)": "Multi-event reusable, 5+ yrs with care",
        "Vinyl Banner Backdrop (Single-Use)": "Single event (days)",
        "Premium Red-Carpet Multi-Panel Backdrop": "Multi-event reusable, 5+ yrs",
      },
      care: ["Roll fabric backdrops loosely; avoid creases.", "Spot-clean with mild soap; never wash in a washing machine.", "Store in a fabric bag, out of direct sunlight.", "Vinyl banner backdrops are single-use, recycle after the event."],
      tcStatus: "kb-derived",
    },
    t3versaframe: {
      lifespanByComp: {
        "T3VersaFrame Retail Display (Magnetic ACM)": "Indoor multi-year · frame 10+ yrs · ACM swap-out per refresh",
        "T3VersaFrame Tradeshow Backwall (SEG)": "Multi-event reusable, 5+ yrs",
        "T3 Litebox / Wandlite (Illuminated)": "Indoor 5–10 yrs (LED modules separate warranty)",
        "T3VersaFrame Hanging Merchandiser": "Indoor multi-year",
        "T3VersaFrame Multi-Panel / Custom": "Per-spec",
      },
      care: ["Wipe frames with soft cloth; avoid solvents.", "Magnetic ACM inserts swap cleanly, store flat between rotations.", "Litebox / Wandlite: LED modules have separate warranty; refer to fixture spec.", "Frame system is long-life; insert refresh drives the recurring touchpoint."],
      tcStatus: "kb-derived",
    },
    tradeshow_display: {
      lifespanByComp: {
        "Retractable Banner Stand": "Multi-event reusable, fabric / vinyl 3–5 yrs",
        "Standard SEG Tradeshow Backwall": "Multi-event reusable, 5+ yrs",
        "Vinyl Banner Tradeshow Display": "Single-use to short campaign",
        "Hybrid Multi-Component Booth": "Per-component lifespan",
      },
      care: ["SEG fabric: spot-clean only; fold + store in fabric bag.", "Retractable stands: keep chassis clean; replace fabric when faded.", "Multi-component booths: catalog each piece for storage / re-deployment.", "Confirm storage between events to extend fabric and frame life."],
      tcStatus: "kb-derived",
    },
    tradeshow_hardware_rental: {
      lifespanByComp: {
        "Retractable Banner Stand Rental": "Per-event rental",
        "SEG Frame Rental": "Per-event rental",
        "Modular Booth Kit Rental": "Per-event rental",
      },
      care: ["Return condition matters, inspect at pickup.", "Coordinate setup / teardown with event timeline.", "Insert graphics are typically customer-provided OR HONBLUE produces fabric + frame as a combined rental."],
      tcStatus: "kb-derived",
    },
    vehicle_decal: {
      lifespanByComp: {
        "Partial Vehicle Wrap": "Hawaii 3–5 yrs (cast vinyl)",
        "Spot Graphics (Door Logos / Side Branding)": "Hawaii 5–7 yrs (cast) · 3–5 yrs (calendered)",
        "Cut Vinyl Lettering": "Hawaii 5–7 yrs (solid-color cast)",
        "Vehicle Window Perforated": "Hawaii 1–2 yrs (vehicle window exposure)",
        "Magnetic Vehicle Sign": "1–3 yrs (UV + removal cycles)",
      },
      care: ["Hand-wash only, avoid pressure washing and automated brush car washes.", "Park in shade when possible; Hawaii UV accelerates wear.", "Magnetic signs: remove weekly to wipe both sides.", "Inspect edges every 6 months; reseal as needed."],
      tcStatus: "customer-approved",
    },
    wall_art_poster_print: {
      lifespanByComp: {
        "Standard Poster Print": "Indoor 5–7 yrs (photo paper)",
        "Face-Mount Acrylic Print": "Indoor 10+ yrs (premium gallery)",
        "ACM-Backed Print": "Indoor 10+ yrs (durable commercial)",
        "Local Artist Reproduction (Design Partners)": "Indoor 5–10 yrs per substrate",
      },
      care: ["Dust with a soft dry cloth; avoid glass cleaners that damage face-mount finish.", "Avoid direct sun for extended periods, UV fades all photo prints over time.", "Face-mount acrylic: handle by edges to avoid fingerprints on the face.", "ACM-backed: clean with mild soap and water on the print surface."],
      tcStatus: "kb-derived",
    },
    wall_protection_coating: {
      lifespanByComp: {
        "ClearShield Wall Armor (Type II Certified)": "5–10 yrs heavy-traffic protection",
        "3M 8991 Anti-Graffiti Film": "5–7 yrs anti-graffiti / chemical resistance",
      },
      care: ["ClearShield: clean with mild soap; the coating handles stains and chemicals.", "3M 8991: anti-graffiti, paint and ink wipe off with appropriate solvents.", "Inspect annually for coverage gaps in heavy-traffic zones; spot-treat as needed.", "Re-apply per-spec when the protective layer wears."],
      tcStatus: "kb-derived",
    },
    wayfinding_system: {
      lifespanByComp: {
        "Commercial Office / TI Program": "Indoor 10+ yrs (small program)",
        "Standard Vista Wayfinding": "Indoor 10+ yrs · insert swap-out for changes",
        "Healthcare Hospital Wayfinding": "Indoor 10+ yrs · ADA compliance throughout",
        "Hospitality Resort Wayfinding": "Indoor 10+ yrs · brand-integrated aesthetic",
      },
      care: ["Clean with soft cloth and mild soap.", "Vista System: swap inserts for room / tenant / function changes, frame stays put.", "ADA mounting heights verified at install; re-verify if any sign is moved.", "Coordinate sign refresh with facility update cycles."],
      tcStatus: "kb-derived",
    },
    yard_sign: {
      lifespanByComp: {
        "Standard Real Estate Yard Sign": "6–18 months (4mm Coroplast)",
        "Political Campaign Yard Sign": "Election cycle (months)",
        "Event / Promotional Yard Sign": "Days to weeks",
        "Premium Real Estate Sign": "Multi-year (6mm Coroplast or ACM)",
      },
      care: ["Bring inside ahead of major storms, wind catches yard signs easily.", "Wipe with mild soap; rinse to remove salt residue (coastal placement).", "Real estate: rotate listings via Quick-Change blank swap.", "H-stake placement: angle leeward in trade-wind exposure."],
      tcStatus: "kb-derived",
    },
  },

  // shared roadmap + general terms (window draft is the basis; universal enough to apply across products)
  roadmap: [
    { step: "1", title: "Estimate & Proposal Approval", owner: "Customer", lead: "Day 0, project start", points: ["Approve this proposal to start your project", "Approval constitutes acceptance of these Terms & Conditions", "Confirm your install-day contact (name / phone / email)"], warn: "Production cannot begin until your approval is received." },
    { step: "2", title: "File Submission & Proof Approval", owner: "Customer", lead: "Within 3 business days", points: ["Supply print-ready artwork (100+ DPI at output size), or select from catalog where applicable", "We set up files and return a digital proof", "Review colors, dimensions, spelling, placement, return written approval"], warn: "We don't go to press until written proof approval is received. Errors in approved artwork are the customer's responsibility." },
    { step: "3", title: "Production", owner: "HONBLUE", lead: "5 business days after proof approval", points: ["Produced to your approved proof and matched to your application", "Color reproduced to closest achievable match; minor run-to-run variation is normal", "Hawaii UV, salt air, and humidity reduce outdoor lifespans vs. mainland estimates"], warn: null },
    { step: "3b", title: "Site Preparation / Survey", owner: "Customer", lead: "Before install", points: ["Confirm surfaces are clean, dry, and sound", "Disclose special conditions (Low-E glass, coatings, fresh paint, textured walls)", "Confirm install-day access: parking, entry, elevator"], warn: "Undisclosed surface conditions discovered at install may void warranty on affected areas and require rescheduling at additional cost." },
    { step: "4", title: "Install Day", owner: "HONBLUE + Customer", lead: "Scheduled date", points: ["Your contact must be reachable throughout the install", "Walkthrough with the installer; note concerns before the crew leaves", "48 hours to report concerns; customer-arranged install voids HONBLUE install warranty"], warn: "If the site isn't ready or differs from what was quoted, the crew documents conditions and reschedules; trip and labor fees may apply." },
  ],
  general: [
    { h: "Warranty & Liability", b: "Materials warranted for the manufacturer-rated lifespan noted in your proposal. Installation workmanship warranted 30 days from install. Not covered: undisclosed surface conditions, customer dimension errors, physical damage, improper cleaning, or customer-arranged installation. Liability capped at project value; no consequential or indirect damages." },
    { h: "Payment & Changes", b: "New customers create an account at honblue.com/account for terms (COD to Net 30). Change orders must be in writing and acknowledged before work proceeds. Cancellations: before proof approval, no charge beyond design/prepress; after proof, design/prepress fees apply; after production begins, completed work and materials are billed." },
    { h: "Intellectual Property", b: "You warrant you own or have licensed all submitted artwork. HONBLUE designer files become your property on final payment. HONBLUE may use images of completed projects for portfolio/marketing unless you opt out in writing." },
    { h: "Disputes & Governing Law", b: "Contact your HONBLUE representative first, we resolve concerns directly. Unresolved disputes may go to arbitration and/or formal proceedings. Governed by the laws of the State of Hawaii." },
  ],
};

/* ----------------------- product picker metadata (category + search keywords + icon) ----------------------- */
// PRODUCT_CATEGORIES retained for reference; the KB-driven picker (P4-A) uses the 13 L1
// parents from PRODUCT_PARENTS (src/lib/kb-shapes.js) instead of these app categories.
const PRODUCT_CATEGORIES = ["All", "Rigid Signs", "Wall & Glass", "Fabric/SEG", "Banners & Wraps", "ADA & Compliance", "Digital Display"];

// P4-A: map a KB product id (kebab) to the legacy app PRODUCTS key (snake) that owns its
// spec flow. Most are a straight kebab→snake swap; two diverge. KB products with no app
// key (the 7 service entries with no spec flow yet) fall back to the specialist consult.
const PRODUCT_KEY_OVERRIDES = { "wallpaper-b2b": "wallpaper", "dry-erase-wall-system": "dry_erase_wall" };
function kbIdToAppKey(kbId) {
  return PRODUCT_KEY_OVERRIDES[kbId] || String(kbId || "").replace(/-/g, "_");
}
// keywords combine: technical tags + aliases pulled from each product's .md (customer-language synonyms)
const PRODUCT_META = {
  window_graphic: { icon: "🪟", category: "Wall & Glass", keywords: ["glass", "window", "decal", "perforated", "fasara", "privacy", "frost", "storefront", "vinyl", "vehicle", "window vinyl", "window decal", "window wrap", "storefront graphic", "storefront window graphic", "window film", "perforated window graphic", "one-way vision", "window cling", "window cover-up"] },
  wall_graphic: { icon: "🧱", category: "Wall & Glass", keywords: ["wall", "mural", "vinyl", "indoor", "outdoor", "exterior", "interior", "removable", "greenguard", "textured", "cast film", "wall vinyl", "wall wrap", "wall mural", "wall film", "interior wall graphic", "printed wall graphic", "vinyl wall graphic"] },
  floor_graphic: { icon: "⬜", category: "Wall & Glass", keywords: ["floor", "decal", "slip", "riser", "stair", "indoor", "ul", "laminate", "floor decal", "floor sticker"] },
  wallpaper: { icon: "📜", category: "Wall & Glass", keywords: ["wallcovering", "wallpaper", "type ii", "vinyl", "peel and stick", "antimicrobial", "hospitality", "healthcare", "non-woven", "commercial wallpaper", "custom wallpaper", "wall covering", "commercial wallcovering", "printed wallpaper", "vinyl wallcovering", "non-woven wallcovering", "peel-and-stick wallpaper", "peel and stick wallpaper", "peel & stick wallpaper", "paste the wall wallpaper", "paste-the-wall wallpaper", "custom mural wallpaper", "wall mural", "custom mural", "residential wallpaper", "rental wallpaper", "removable wallpaper", "made-to-order wallpaper", "hawaii wallpaper", "hawaiian wallpaper", "tropical wallpaper", "honolulu wallpaper", "eco-friendly wallpaper", "print on demand wallpaper", "diy wallpaper", "abstract wallpaper", "asian inspired wallpaper", "geometric wallpaper", "pacific islands wallpaper", "suede wallpaper", "fabric wallpaper", "canvas wallpaper"] },
  a_frame_sign: { icon: "🪧", category: "Rigid Signs", keywords: ["a-frame", "sandwich board", "sidewalk", "signicade", "plasticade", "simpo", "coroplast", "foam", "aluminum", "restaurant", "real estate", "rigid", "a-frame sign", "sandwich board sign", "sidewalk sign", "sidewalk a-frame", "swing sign", "swing-out sign", "portable sidewalk sign", "plasticade a-frame", "signicade deluxe", "signicade mdx", "simpo ii", "daily specials sign", "restaurant sidewalk sign", "retail storefront a-frame", "real estate open house a-frame", "real estate open house sign", "event directional a-frame", "rotating content sign", "chalkboard a-frame", "menu a-frame", "happy hour sign", "hours of operation sign", "storefront promotion sign", "sidewalk advertising"] },
  acoustic_panel: { icon: "🔇", category: "Wall & Glass", keywords: ["acoustic", "sound", "polysorb", "nrc", "panel", "baffle", "ceiling", "absorption", "class a", "acoustic panel", "sound absorption panel", "sound treatment panel", "acoustic baffle", "acoustic art panel", "branded acoustic panel", "decorative acoustic panel", "polyester acoustic panel", "pet-fiber acoustic panel", "pet acoustic panel", "polysorb panel", "office acoustic panel", "conference room acoustic panel", "lobby acoustic panel", "restaurant acoustic treatment", "open-office sound treatment", "hospitality acoustic", "classroom acoustic panel", "theater acoustic panel", "class a fsi acoustic panel", "nrc acoustic panel", "graphic-wrapped acoustic panel", "printed acoustic panel", "sound dampening panel", "sound-absorbing wall art", "acoustic wall covering"] },
  ada_signage: { icon: "♿", category: "ADA & Compliance", keywords: ["ada", "braille", "accessibility", "compliance", "photopolymer", "raster", "acrylic", "pvc", "room id", "wayfinding", "ada sign", "ada signage", "ada compliant sign", "braille sign", "room identification", "accessible signage", "tactile sign"] },
  backlit_signage: { icon: "💡", category: "Digital Display", keywords: ["backlit", "illuminated", "channel letter", "halo", "light box", "led", "edge-lit", "3m 3635", "neon", "day night", "illuminated signage", "illuminated sign", "channel letters", "channel letter sign", "led sign", "led illuminated sign", "lightbox sign", "lit sign", "halo-lit sign", "reverse channel letter", "backlit window graphic", "day/night sign", "illuminated storefront sign"] },
  banner_fabric: { icon: "🎏", category: "Fabric/SEG", keywords: ["seg", "fabric", "dye sub", "tradeshow", "banner", "polyester", "silicone edge", "reskin", "backwall", "seg fabric", "silicone edge graphic", "dye sublimation", "fabric banner", "tradeshow backwall", "tradeshow display", "fabric display"] },
  banner_mesh: { icon: "🏗️", category: "Banners & Wraps", keywords: ["mesh", "banner", "construction", "fence", "wrap", "stadium", "scaffolding", "wind-permeable", "perforated", "mesh banner", "construction fence wrap", "stadium banner", "building wrap mesh", "wind-permeable banner", "perforated banner"] },
  banner_vinyl: { icon: "🎌", category: "Banners & Wraps", keywords: ["banner", "vinyl", "13oz", "18oz", "blockout", "pole banner", "scrim", "outdoor", "indoor hanging", "hemmed", "grommet", "vinyl banner", "outdoor banner", "scrim banner", "pole banner", "blockout banner", "hanging banner", "promotional banner"] },
  barricade_graphic: { icon: "🚧", category: "Banners & Wraps", keywords: ["barricade", "construction", "jobsite", "fence", "scaffolding", "coroplast", "pvc", "acm", "project announcement", "barricade graphic", "construction barricade", "jobsite sign", "construction fence graphic", "project announcement sign"] },
  building_wrap: { icon: "🏢", category: "Banners & Wraps", keywords: ["building", "wrap", "scaffolding", "multi-story", "exterior", "mesh", "facade", "permit", "building wrap", "multi-story wrap", "facade wrap", "scaffolding wrap", "construction building wrap"] },
  custom_sticker: { icon: "🏷️", category: "Wall & Glass", keywords: ["sticker", "decal", "label", "kiss-cut", "die-cut", "cut vinyl", "asset tag", "packaging", "promotional", "custom sticker", "vinyl sticker", "printed sticker", "printed decal", "custom decal", "die-cut sticker", "die cut sticker", "kiss-cut sticker", "kiss cut sticker", "sheet sticker", "sheet of stickers", "brand sticker", "logo sticker", "promotional sticker", "giveaway sticker", "swag sticker", "product label", "product sticker", "packaging sticker", "packaging label", "bumper sticker", "laptop sticker", "water bottle sticker", "hard hat sticker", "helmet sticker", "merchandising sticker", "retail product label", "asset tag", "inventory label", "qr code sticker", "barcode label"] },
  dimensional_letters: { icon: "🔤", category: "Rigid Signs", keywords: ["dimensional", "letters", "channel", "halo", "routed", "acrylic", "pvc", "acm", "stand-off", "lobby", "building id", "corporate", "dimensional letters", "routed letters", "channel letters", "acrylic letters", "pvc letters", "acm letters", "exterior building letters", "lobby letters", "logo letters", "raised letters"] },
  dry_erase_wall: { icon: "📝", category: "Wall & Glass", keywords: ["dry erase", "whiteboard", "walltalkers", "projectable", "magnetic", "training", "classroom", "corporate", "seal write", "koroseal", "dry-erase wall", "dry-erase wallpaper", "dry erase wallpaper", "dry-erase wall covering", "dry erase wallcovering", "dry-erase wall system", "writable wall", "whiteboard wall", "whiteboard wallpaper", "magnetic wall", "magnetic whiteboard wall", "projectable wall", "projection wall", "projection screen wall", "collaborative wall", "brainstorming wall", "team collaboration wall", "innovation wall", "training room wall", "classroom wall", "conference room dry-erase wall", "executive training wall", "l&d wall", "learning and development wall", "koroseal walltalkers", "nu-vu-rite", "project-rite", "matte-rite", "mag-rite", "projectable mag-rite", "hb dry erase", "seal write", "dry-erase film", "write-on wipe-off wall"] },
  event_floor_mat: { icon: "🟦", category: "Wall & Glass", keywords: ["floor mat", "tradeshow", "booth", "event", "matador", "jessup", "reusable", "non-slip", "event floor mat", "reusable floor mat", "repositionable floor mat", "portable floor mat", "tradeshow floor mat", "exhibition floor mat", "counter mat", "counter-top mat", "mouse pad", "branded mouse pad", "car dealer floor mat", "showroom floor mat", "movie theater counter mat", "museum floor mat", "educational facility floor mat", "no-adhesive floor mat", "no-glue floor mat", "jessup matador", "matador mat", "40 mil floor mat", "reverse-print floor mat", "reverse print mat", "heavy gauge floor graphic", "custom printed mat", "branded floor graphic mat", "retail rotation floor mat"] },
  flat_sign: { icon: "🪪", category: "Rigid Signs", keywords: ["flat sign", "rigid", "acm", "pvc", "dibond", "wayfinding", "exterior", "interior", "fire rated", "fr core", "rigid sign", "rigid panel sign", "building identification sign", "interior commercial sign", "yard sign", "construction sign"] },
  fleet_wrap: { icon: "🚚", category: "Banners & Wraps", keywords: ["fleet", "vehicle", "wrap", "mcs", "3m", "ij180", "envision", "removable", "marine", "pdaa", "certified install", "car wrap", "vehicle wrap", "full vehicle wrap", "full wrap", "fleet graphics", "vehicle graphics", "vinyl wrap", "truck wrap", "bus wrap", "van wrap"] },
  kiosk_wrap: { icon: "🏧", category: "Banners & Wraps", keywords: ["kiosk", "atm", "wrap", "ij180", "equipment", "compound-curve", "atm wrap", "information kiosk wrap", "kiosk graphics", "kiosk vinyl", "equipment wrap", "sweeper bot wrap", "telecom kiosk wrap", "retail kiosk wrap", "branded kiosk"] },
  magnetic_sign: { icon: "🧲", category: "Rigid Signs", keywords: ["magnetic", "magnet", "removable", "vehicle door", "fridge", "promotional", "magnetic sign", "branded magnet", "promotional magnet", "business card magnet", "refrigerator magnet", "fridge magnet", "locker magnet", "magnetic decal", "magnetic id", "magnetic asset tag", "magnetic banner", "magnetic display", "removable magnetic sign", "magnetic name tag", "magnetic shelf talker", "magnetic pos sign", "magnetic identification sign", "magnetic safety sign", "magnetic instructional sign", "branded fridge magnet", "real estate magnet", "real estate business card magnet", "service business magnet", "household services magnet", "emergency contact magnet", "sports team magnet", "school team magnet"] },
  pop_retail: { icon: "🛒", category: "Rigid Signs", keywords: ["pop", "point of purchase", "retail", "endcap", "shelf talker", "aisle", "campaign", "in-store", "pop signage", "point-of-purchase", "point-of-purchase display", "retail graphics", "retail signage", "endcap display", "aisle sign", "hang tag", "hang tag signage", "retail display", "in-store signage", "promotional retail signage", "sandwich-board sign", "a-frame sign"] },
  pos_menu_signage: { icon: "🍽️", category: "Rigid Signs", keywords: ["menu", "menu board", "pos", "restaurant", "beverage", "cooler", "translite", "menu signage", "beverage menu", "table tent", "table-tent card", "bar menu", "drink menu", "cocktail menu", "distributor pos", "liquor pos", "bottle glorifier", "shelf strip", "case card", "back-bar sign", "cooler door cling", "hyble menumaker program", "chain-restaurant menu program", "qsr menu board", "translite menu"] },
  rigid_board_print: { icon: "🟪", category: "Rigid Signs", keywords: ["rigid", "board", "flatbed", "pvc", "acm", "acrylic", "falconboard", "coroplast", "foam", "wood", "polycarbonate", "aluminum", "sintra", "celtec", "dibond", "rigid board print", "rigid board sign", "rigid board", "rigid boards", "rigid display board", "rigid panel", "rigid sign", "printed board", "printed boards", "print on board", "print on rigid", "direct print rigid", "direct print on rigid", "direct-to-rigid print", "direct print sign", "rigid display", "pvc sign", "pvc board", "pvc panel", "pvc print", "sintra board", "sintra sign", "sintra panel", "sintra print", "celtec", "celtec board", "print on pvc", "print on sintra", "3mm pvc sign"] },
  step_and_repeat_backdrop: { icon: "📸", category: "Fabric/SEG", keywords: ["step and repeat", "step-and-repeat", "backdrop", "photo backdrop", "press conference backdrop", "press backdrop", "red carpet backdrop", "red-carpet backdrop", "media backdrop", "media wall", "photo wall", "branded backdrop", "corporate backdrop", "corporate launch backdrop", "awards backdrop", "awards show backdrop", "product launch backdrop", "wedding backdrop", "fundraiser backdrop", "charity event backdrop", "photo booth backdrop", "selfie wall", "selfie backdrop", "influencer photo wall", "branded photo wall", "pr backdrop", "publicity backdrop", "sponsor wall", "sponsor backdrop"] },
  t3versaframe: { icon: "🟧", category: "Fabric/SEG", keywords: ["t3versaframe", "t3 versaframe", "versaframe", "t3 frame", "modular display frame", "honblue modular display system", "tool-free display frame", "twist-lock display frame", "magnetic display", "litebox", "wandlite", "hanging merchandiser"] },
  tradeshow_display: { icon: "🎪", category: "Fabric/SEG", keywords: ["tradeshow", "trade show", "exhibition", "booth", "backwall", "retractable banner stand", "pull-up banner", "pop-up display", "seg backwall", "tradeshow booth", "tradeshow backwall", "exhibition booth", "convention display", "expo booth", "branded booth"] },
  tradeshow_hardware_rental: { icon: "🎫", category: "Fabric/SEG", keywords: ["rental", "tradeshow rental", "booth rental", "hardware rental", "event hardware rental", "rent tradeshow booth", "rental booth", "seg frame rental", "retractable rental"] },
  vehicle_decal: { icon: "🚗", category: "Banners & Wraps", keywords: ["vehicle decal", "partial wrap", "spot graphics", "cut vinyl lettering", "vehicle lettering", "door decal", "vehicle window perf", "perforated vehicle window vinyl", "vehicle window decal", "vehicle logo", "fleet decal", "vehicle graphics", "partial vehicle wrap"] },
  wall_art_poster_print: { icon: "🎨", category: "Wall & Glass", keywords: ["wall art", "custom wall art", "poster", "custom poster", "poster print", "large format poster", "photo print", "photo poster", "canvas print", "art print", "fine art print", "fine art reproduction", "giclee print", "decor print", "decorative print", "art reproduction", "photographic print", "hospitality wall art", "hotel wall art", "residential wall art", "interior design wall art", "gallery print", "framed print", "face-mounted acrylic print", "acrylic photo print", "aluminum mounted print", "dibond print", "acm mounted art", "photo collage", "photo wall"] },
  wall_protection_coating: { icon: "🛡️", category: "Wall & Glass", keywords: ["wall protection", "wall coating", "protective coating", "wall armor", "anti-graffiti coating", "anti-graffiti film", "anti-graffiti", "graffiti-resistant coating", "graffiti protection", "stain-resistant coating", "stain resistant coating", "scratch-resistant coating", "abrasion-resistant coating", "fire-retardant wall coating", "clearshield wall armor", "clearshield", "3m 8991", "3m 8991 anti-graffiti film", "3m 8993", "pctfe protection film", "astm f793 type ii certified solution", "type ii protection", "commercial wall protection", "high-traffic wall protection", "heavy-use wall protection", "public area wall coating", "institutional wall coating", "school wall protection"] },
  wayfinding_system: { icon: "🧭", category: "ADA & Compliance", keywords: ["wayfinding", "wayfinding signage", "wayfinding program", "directional signage system", "wayfinding system", "building directory", "room identification system", "vista wayfinding", "vista system signs", "modular wayfinding", "architectural wayfinding", "campus wayfinding", "hospital wayfinding", "hotel wayfinding"] },
  yard_sign: { icon: "🪴", category: "Rigid Signs", keywords: ["yard sign", "lawn sign", "lawn signage", "real estate sign", "real estate yard sign", "for sale sign", "for sale yard sign", "open house yard sign", "just listed sign", "just sold sign", "political sign", "political yard sign", "campaign sign", "election sign", "vote sign", "garage sale sign", "yard sale sign", "estate sale sign", "moving sale sign", "lost pet sign", "missing pet sign", "event yard sign", "promotional yard sign", "sidewalk yard sign", "bandit sign", "h-stake sign", "h-wire stake sign", "coroplast yard sign", "corrugated plastic yard sign", "custom yard sign"] },
};

/* ============================================================================
   PRODUCTS — KB-grounded decision trees. Each: { label, blurb, flow }
   flow = { questions: {id:{...}}, resolve: (answers) => composition }
   ========================================================================== */
const PRODUCTS = {
  /* -------------------------------- WINDOW -------------------------------- */
  window_graphic: {
    label: "Window Graphic",
    blurb: "Glass — storefronts, office partitions, vehicle windows. Either your printed artwork, or a privacy/frost pattern.",
    flow: {
      questions: {
        graphic_type: {
          order: 1, label: "Is this your printed artwork, or a privacy / frost pattern?",
          help: "Two different things. Printed = your logo or design printed onto film. Privacy/frost = a pre-made pattern picked from a catalog (no printing).",
          unknown: "show_stopper", type: "single",
          options: [
            { value: "printed", label: "Our printed artwork (logo, branding, a message)", note: "printed on clear or see-through film" },
            { value: "decorative", label: "A privacy or frost pattern", note: "picked from a catalog, not printed", kb: "3m-fasara" },
            { value: "other", label: "Something else — let a specialist help", note: "we'll have a specialist follow up", routeOut: true },
          ],
        },
        coverage: {
          order: 2, label: "Cover the whole window, or just part of it?",
          help: "Part of it = clear glass stays clear where there's no graphic. Whole window = a see-through film that looks solid from outside but you can still see out from inside.",
          showIf: { graphic_type: ["printed"] }, unknown: "proxy", type: "single",
          options: [
            { value: "selective", label: "Just part — keep the rest of the glass clear", note: "clear-view film", kb: "3m-ij8150-clearview" },
            { value: "perforated", label: "The whole window — see-through coverage", note: "perforated one-way-vision film", kb: "3m-8170-perforated-window" },
            { value: "unknown", label: "Customer isn't sure", isUnknown: true },
          ],
          proxy: {
            intro: "No problem — two quick questions sort it out:",
            questions: [
              { id: "cov_seeout", label: "Do they need to see out through the whole window?", options: [{ value: "yes", label: "Yes" }, { value: "no", label: "No" }] },
              { id: "cov_solid", label: "Do they want the window to look fully covered from the street?", options: [{ value: "yes", label: "Yes" }, { value: "no", label: "No" }] },
            ],
            resolve: (a) => (a.cov_solid === "yes" ? { value: "perforated", flag: "Coverage set by follow-up questions → full-window see-through film (confirm at proof)" } : { value: "selective", flag: "Coverage set by follow-up questions → partial / clear-view (confirm at proof)" }),
          },
        },
        perf_ratio: {
          order: 3, label: "Bolder graphic, or easier to see out?",
          help: "See-through film is a trade-off: a bolder-looking graphic from outside means a bit less visibility from inside, and vice-versa.",
          showIf: { coverage: ["perforated"] }, unknown: "default", resolvedBy: "confirm", defaultValue: "P40", defaultFlag: "Defaulted to the bolder graphic (most common) — confirm with customer",
          type: "single",
          options: [
            { value: "P40", label: "Bolder, more solid-looking graphic", note: "P40 perforation", kb: "3m-8170-perforated-window" },
            { value: "P50", label: "Easier to see out from inside", note: "P50 perforation", kb: "3m-8170-perforated-window" },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
        },
        location: {
          order: 4, label: "Where does it go?",
          showIf: { graphic_type: ["printed"] }, unknown: "default", resolvedBy: "confirm", defaultValue: "storefront", defaultFlag: "Defaulted to storefront window — confirm",
          type: "single",
          options: [
            { value: "storefront", label: "Storefront / retail window" },
            { value: "partition", label: "Office or conference-room glass" },
            { value: "vehicle", label: "Vehicle window", note: "we'll double-check local rules on window film" },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
        },
        durability: {
          order: 6, label: "How long does it need to last?",
          showIf: { graphic_type: ["printed"] }, unknown: "default", resolvedBy: "confirm", defaultValue: "mid", defaultFlag: "Defaulted to 1–3 years — confirm; it changes the film and laminate",
          type: "single",
          options: [
            { value: "short", label: "A few weeks to a few months (promo)" },
            { value: "mid", label: "1–3 years" },
            { value: "long", label: "3+ years (as permanent as it gets)" },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
        },
        exposure: {
          order: 5, label: "Indoor, or outdoor-facing glass?", upfront: true,
          unknown: "proxy", type: "single", pill: true,
          options: [
            { value: "exterior", label: "Exterior" },
            { value: "interior", label: "Interior" },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
          proxy: { intro: "Quick one to sort it out:", questions: [{ id: "exp_out", label: "Is the glass on the building's outside wall (facing the street)?", options: [{ value: "yes", label: "Yes" }, { value: "no", label: "No" }] }], resolve: (a) => (a.exp_out === "yes" ? { value: "exterior", flag: "Indoor/outdoor set by follow-up → outdoor-facing" } : { value: "interior", flag: "Indoor/outdoor set by follow-up → indoor" }) },
        },
        dimensions: { order: 7, label: "Size", upfront: true, unknown: "range", type: "dimensions", qtyLabel: "windows" },
        // P17: glass type (outdoor only) + install side. Custom-rendered (sub-options + KB warnings).
        glass_type: { order: 8, label: "WHAT TYPE OF GLASS IS IT?", showIf: { exposure: ["exterior"] }, type: "single", render: "custom", unknown: "default", resolvedBy: "confirm", defaultValue: "standard" },
        install_side: { order: 9, label: "WHICH SIDE WILL THE FILM BE APPLIED TO?", type: "single", render: "custom", unknown: "default", resolvedBy: "confirm", defaultValue: "outside" },
      },
      resolve: (a) => {
        if (a.graphic_type === "other") return { product: "Custom Window — Specialist Consult", substrate: "TBD", lifespanKey: null, specialist: true };
        if (a.graphic_type === "decorative") return { product: "Decorative Privacy Film (Fasara)", substrate: "3m-fasara", lifespanKey: "Decorative Privacy Film (Fasara)", catalog: true, forced: [] };
        if (a.location === "vehicle") return { product: "Vehicle Window Decal", substrate: a.coverage === "perforated" ? "3m-8170-perforated-window" : "3m-ij8150-clearview", lifespanKey: "Vehicle Window Decal", regCheck: true };
        if (a.coverage === "perforated") return { product: "Perforated One-Way Vision", substrate: "3m-8170-perforated-window", lifespanKey: "Perforated One-Way Vision" };
        // P17: interior-mounted partition print → FLEXcon 6180 two-sided right-read system.
        if (a.install_side === "inside" && a.graphic_type === "printed" && a.location === "partition") return { product: "Two-Sided Right-Read Interior Window Graphic (FLEXcon 6180)", substrate: "flexcon-6180-window-system", lifespanKey: "Clear-View Selective Graphic" };
        return { product: "Clear-View Selective Graphic", substrate: "3m-ij8150-clearview", lifespanKey: "Clear-View Selective Graphic" };
      },
    },
  },

  /* --------------------------------- WALL --------------------------------- */
  wall_graphic: {
    label: "Wall Graphic",
    blurb: "Printed murals and wraps on walls, ceilings, even elevators. Indoor or outdoor.",
    flow: {
      questions: {
        surface: {
          order: 1, label: "What's the wall made of?",
          help: "Smooth walls (drywall, painted, panel) take standard film. Rough surfaces like stucco, brick, or block need special film and a site visit first.",
          unknown: "default", resolvedBy: "survey", defaultValue: "smooth", defaultFlag: "Defaulted to smooth wall — confirm; a rough/textured wall changes the film and install completely",
          type: "single",
          options: [
            { value: "smooth", label: "Smooth (drywall, painted, panel)" },
            { value: "textured", label: "Rough or textured (stucco, brick, block)", note: "needs a site visit", kb: "3m-ij8624" },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
        },
        location_io: {
          order: 2, label: "Indoor or outdoor wall?", upfront: true,
          unknown: "show_stopper", type: "single", pill: true,
          options: [
            { value: "indoor", label: "Indoor" },
            { value: "outdoor", label: "Outdoor" },
          ],
        },
        out_perm: {
          order: 3, label: "Permanent, or just for a while?",
          showIf: { location_io: ["outdoor"] }, unknown: "default", resolvedBy: "confirm", defaultValue: "perm", defaultFlag: "Defaulted to permanent — confirm",
          type: "single", pill: true,
          options: [
            { value: "perm", label: "Permanent", note: "premium cast vinyl", kb: "3m-ij180cv3" },
            { value: "temp", label: "Short-term", note: "standard vinyl", kb: "3m-ij40" },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
        },
        removable: {
          order: 3, label: "Does it need to peel off cleanly later?",
          help: "Leased spaces, rotating campaigns, and pop-ups usually need a film that comes off without damaging the wall.",
          showIf: { location_io: ["indoor"] }, unknown: "default", resolvedBy: "confirm", defaultValue: "no", defaultFlag: "Defaulted to no — confirm; lease or campaign use usually needs the removable film",
          type: "single", pill: true,
          options: [
            { value: "yes", label: "Yes", note: "removable film", kb: "3m-ij180mc-10ur" },
            { value: "no", label: "No" },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
        },
        green: {
          order: 4, label: "Any eco / green-building requirement?",
          help: "Buildings going for LEED, plus healthcare and schools, often require low-emission, non-PVC material.",
          showIf: { location_io: ["indoor"], removable: ["no", "unknown"] }, unknown: "default", resolvedBy: "confirm", defaultValue: "no", defaultFlag: "Defaulted to no — confirm for healthcare, school, or LEED jobs",
          type: "single", pill: true,
          options: [
            { value: "yes", label: "Yes", note: "Envision non-PVC film", kb: "3m-envision-lx480mc" },
            { value: "no", label: "No", note: "standard vinyl", kb: "3m-ij40" },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
        },
        special_loc: {
          order: 5, label: "Going somewhere other than a flat wall?", optional: true,
          help: "Only matters for the unusual spots. Most jobs are a standard wall — skip if so.",
          showIf: { location_io: ["indoor"] }, unknown: "default", defaultValue: "wall", defaultFlag: "",
          type: "single",
          options: [
            { value: "wall", label: "Standard wall" },
            { value: "ceiling", label: "Ceiling" },
            { value: "elevator", label: "Elevator" },
          ],
        },
        dimensions: { order: 6, label: "Size", upfront: true, unknown: "range", type: "dimensions", qtyLabel: "walls/pieces" },
      },
      resolve: (a) => {
        if (a.surface === "textured") return { product: "Textured Wall — Site Assessment Required", substrate: "3m-ij8624", lifespanKey: "Textured Wall — Site Assessment Required", assess: true };
        if (a.location_io === "outdoor") return a.out_perm === "temp"
          ? { product: "Construction Barricade / Short-Term Outdoor", substrate: "3m-ij40", lifespanKey: "Construction Barricade / Short-Term Outdoor" }
          : { product: "Premium Architectural Exterior Wall", substrate: "3m-ij180cv3", lifespanKey: "Premium Architectural Exterior Wall" };
        if (a.removable === "yes") return { product: "Removable Wall Campaign", substrate: "3m-ij180mc-10ur", lifespanKey: "Removable Wall Campaign" };
        if (a.green === "yes") return { product: "Premium Sustainability Wall (GREENGUARD Gold)", substrate: "3m-envision-lx480mc", lifespanKey: "Premium Sustainability Wall (GREENGUARD Gold)" };
        return { product: "Standard Interior Wall Mural", substrate: "3m-ij40", lifespanKey: "Standard Interior Wall Mural" };
      },
    },
  },

  /* --------------------------------- FLOOR -------------------------------- */
  floor_graphic: {
    label: "Floor Graphic",
    blurb: "Printed floor decals for stores, events, and wayfinding. Indoor only, and always slip-rated for safety.",
    flow: {
      questions: {
        io: {
          order: 1, label: "Indoor or outdoor floor?", upfront: true,
          help: "Standard floor graphics are for indoor floors. Outdoor walkways and festival ground are a specialty job we'll handle separately.",
          unknown: "show_stopper", type: "single", pill: true,
          options: [
            { value: "indoor", label: "Indoor" },
            { value: "outdoor", label: "Outdoor (specialty)", note: "specialty — we'll follow up", routeOut: true },
          ],
        },
        green: {
          order: 2, label: "Any eco / green-building requirement?",
          help: "Buildings going for LEED, plus healthcare and schools, often require low-emission, non-PVC material.",
          showIf: { io: ["indoor"] }, unknown: "default", resolvedBy: "confirm", defaultValue: "no", defaultFlag: "Defaulted to no — confirm for healthcare, school, or LEED jobs",
          type: "single", pill: true,
          options: [
            { value: "yes", label: "Yes", note: "Envision non-PVC film", kb: "3m-envision-lx480mc" },
            { value: "no", label: "No", note: "standard vinyl", kb: "3m-ij40" },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
        },
        duration: {
          order: 3, label: "How long does it need to last?",
          help: "Heads up: floors take a beating, so even a 'permanent' floor graphic is really about a one-year product. Worth setting that expectation with the customer.",
          showIf: { io: ["indoor"] }, unknown: "default", resolvedBy: "confirm", defaultValue: "standard", defaultFlag: "Defaulted to about a year",
          type: "single",
          options: [
            { value: "event", label: "Just for an event (days to a month)", note: "short-term" },
            { value: "standard", label: "Ongoing (about a year)", note: "standard ~12 mo" },
            { value: "long", label: "Several years", note: "we'll reset this to ~1 yr", resetExpectation: true },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
        },
        riser: {
          order: 4, label: "Is this for stair risers?", optional: true,
          help: "Only matters for staircase fronts. Most jobs are a flat floor — skip if so.",
          showIf: { io: ["indoor"] }, unknown: "default", defaultValue: "floor", defaultFlag: "",
          type: "single", pill: true,
          options: [{ value: "floor", label: "Flat floor" }, { value: "riser", label: "Stair risers" }],
        },
        dimensions: { order: 5, label: "Size", upfront: true, unknown: "range", type: "dimensions", qtyLabel: "graphics" },
      },
      resolve: (a) => {
        if (a.io === "outdoor") return { product: "Outdoor Floor — Specialist Consult", substrate: "TBD", lifespanKey: null, specialist: true };
        const base = a.duration === "event" ? "Short-Term Event Floor Graphic" : a.green === "yes" ? "Premium Sustainability Floor Graphic" : "Standard Indoor Floor Graphic";
        const prod = a.riser === "riser" ? "Staircase Riser Wrap" : base;
        return {
          product: prod,
          substrate: a.green === "yes" ? "3m-envision-lx480mc" : "3m-ij40",
          lifespanKey: a.riser === "riser" ? "Staircase Riser Wrap" : base,
          // MANDATORY safety element — forced into every indoor floor composition
          forced: [{ id: "3m-3645-floor-laminate", reason: "UL slip-resistant laminate — required by code, not optional" }],
        };
      },
    },
  },

  /* ------------------------------- WALLPAPER ------------------------------ */
  wallpaper: {
    label: "Wallpaper / Wallcovering",
    blurb: "Commercial wallcovering for hotels, healthcare, and offices. Indoor.",
    flow: {
      questions: {
        segment: {
          order: 1, label: "What kind of space is this for?",
          help: "We start here because each setting has different rules — fire rating, germ resistance, how much wear it has to take.",
          unknown: "show_stopper", type: "single",
          options: [
            { value: "hospitality", label: "Hotel, restaurant, or hospitality" },
            { value: "healthcare", label: "Healthcare or medical", note: "needs germ-resistant material", kb: "antimicrobial-wallcovering" },
            { value: "other", label: "Office, retail, or other commercial" },
          ],
        },
        removable: {
          order: 2, label: "Permanent, or removable?",
          help: "Permanent wallcovering is pasted on. Leased spaces, pop-ups, and rentals often need a peel-and-stick type that comes off clean at move-out.",
          unknown: "default", resolvedBy: "confirm", defaultValue: "permanent", defaultFlag: "Defaulted to permanent (pasted on) — confirm",
          type: "single", pill: true,
          options: [
            { value: "permanent", label: "Permanent", note: "commercial vinyl or non-woven", kb: "type-ii-vinyl" },
            { value: "removable", label: "Removable", note: "peel-and-stick", kb: "peel-and-stick-wallcovering" },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
        },
        spec: {
          order: 3, label: "Any special requirements? (check any that apply)",
          help: "Most commercial wallcovering already meets fire code. Healthcare usually adds germ resistance; green-building jobs add low-emission.",
          unknown: "default", defaultValue: [], defaultFlag: "", type: "multi",
          options: [
            { value: "fire", label: "Fire-rated (Class A — most commercial interiors)" },
            { value: "antimicrobial", label: "Germ-resistant (healthcare)", kb: "antimicrobial-wallcovering" },
            { value: "leed", label: "Low-emission / LEED" },
            { value: "brand", label: "A specific brand (Wolf-Gordon, Maharam, etc.)" },
          ],
        },
        material: {
          order: 4, label: "Any material preference?", optional: true,
          help: "Most jobs use the durable commercial standard. Only pick here if the customer has a specific preference — otherwise skip.",
          unknown: "default", resolvedBy: "confirm", defaultValue: "type2", defaultFlag: "Defaulted to durable commercial vinyl (the standard)",
          showIf: { removable: ["permanent", "unknown"] }, type: "single",
          options: [
            { value: "type2", label: "Durable commercial standard", note: "Type II vinyl", kb: "type-ii-vinyl" },
            { value: "nonwoven", label: "Breathable / easier to remove", note: "non-woven", kb: "non-woven" },
            { value: "unknown", label: "No preference", isUnknown: true },
          ],
        },
        dimensions: { order: 5, label: "Size", upfront: true, unknown: "range", type: "dimensions", qtyLabel: "rooms/walls" },
      },
      resolve: (a) => {
        if (a.removable === "removable") return { product: "Peel-and-Stick (TI / Rental)", substrate: "peel-and-stick-wallcovering", lifespanKey: "Peel-and-Stick (TI / Rental)", wia: true };
        if (a.segment === "healthcare") return { product: "Healthcare Antimicrobial Wallcovering", substrate: "antimicrobial-wallcovering", lifespanKey: "Healthcare Antimicrobial Wallcovering", wia: true };
        if (a.segment === "hospitality") return { product: "Hospitality Multi-Room Program", substrate: a.material === "nonwoven" ? "non-woven" : "type-ii-vinyl", lifespanKey: "Hospitality Multi-Room Program", wia: true };
        return { product: "Custom Commercial Wallcovering", substrate: a.material === "nonwoven" ? "non-woven" : "type-ii-vinyl", lifespanKey: "Custom Commercial Wallcovering", wia: true };
      },
    },
  },

  /* -------------------------------- A-FRAME SIGN -------------------------------- */
  a_frame_sign: {
    label: "A-Frame Sign",
    blurb: "Sidewalk sandwich-board signage. Reusable Plasticade frame + custom-printed blank. Rotates per promotion.",
    flow: {
      questions: {
        frame: {
          order: 1, label: "Which A-frame system?",
          help: "Pick by use case. Signicade Deluxe is the restaurant/retail standard. MDX is compact for counters and cafés. Simpo II takes a Sign Rider — real-estate open-house go-to.",
          unknown: "default", resolvedBy: "confirm", defaultValue: "signicade_deluxe", defaultFlag: "Defaulted to Signicade Deluxe (most common) — confirm",
          type: "single", pill: true,
          options: [
            { value: "signicade_deluxe", label: "Signicade Deluxe", note: "24×36 — restaurant / retail standard" },
            { value: "signicade_mdx", label: "Signicade MDX", note: "18×24 — compact / counter" },
            { value: "simpo_ii", label: "Simpo II (Sign Rider)", note: "22×28 — real estate" },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
        },
        blank: {
          order: 2, label: "How long does the blank need to last?",
          help: "Coroplast is the rotating-promo workhorse (1–2 yr outdoor). Foam is for indoor only. Aluminum is the long-life premium choice.",
          unknown: "default", resolvedBy: "confirm", defaultValue: "coroplast", defaultFlag: "Defaulted to Coroplast (1–2 yr rotating promo) — confirm",
          type: "single", pill: true,
          options: [
            { value: "coroplast", label: "Rotating promo (1–2 yrs)", note: "Coroplast 4mm", kb: "corrugated-polypropylene" },
            { value: "foam", label: "Indoor only", note: "foam board 3/16\"", kb: "foam-board" },
            { value: "aluminum", label: "Permanent (multi-year)", note: "aluminum 0.040\"", kb: "aluminum-sheet" },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
        },
        placement: {
          order: 3, label: "Indoor or outdoor placement?", upfront: true,
          unknown: "default", resolvedBy: "confirm", defaultValue: "outdoor", defaultFlag: "Defaulted to outdoor — confirm; outdoor needs ballast at max for Hawaii trade winds",
          type: "single", pill: true,
          options: [
            { value: "outdoor", label: "Outdoor" },
            { value: "indoor", label: "Indoor" },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
        },
        dimensions: { order: 4, label: "Size", upfront: true, unknown: "range", type: "dimensions", qtyLabel: "A-frames" },
      },
      resolve: (a) => {
        if (a.frame === "signicade_mdx") return { product: "Compact A-Frame", substrate: a.blank === "aluminum" ? "aluminum-sheet" : a.blank === "foam" ? "foam-board" : "corrugated-polypropylene", lifespanKey: "Compact A-Frame", forced: [{ id: "plasticade-a-frame", reason: "Plasticade Signicade MDX hardware bundled with blank" }] };
        if (a.frame === "simpo_ii") return { product: "Real Estate Open House A-Frame", substrate: "corrugated-polypropylene", lifespanKey: "Real Estate Open House A-Frame", forced: [{ id: "plasticade-a-frame", reason: "Plasticade Simpo II (Sign Rider compatible) hardware bundled with blank" }] };
        if (a.blank === "aluminum") return { product: "Premium Long-Life A-Frame", substrate: "aluminum-sheet", lifespanKey: "Premium Long-Life A-Frame", forced: [{ id: "plasticade-a-frame", reason: "Plasticade hardware bundled with aluminum blank" }] };
        return { product: "Restaurant Sidewalk A-Frame", substrate: a.blank === "foam" ? "foam-board" : "corrugated-polypropylene", lifespanKey: "Restaurant Sidewalk A-Frame", forced: [{ id: "plasticade-a-frame", reason: "Plasticade Signicade Deluxe hardware bundled with blank" }] };
      },
    },
  },

  /* -------------------------------- ACOUSTIC PANEL -------------------------------- */
  acoustic_panel: {
    label: "Acoustic Panel",
    blurb: "PET-fiber sound-treatment panels for offices, hospitality, healthcare. Catalog colors or branded graphic-wrap.",
    flow: {
      questions: {
        purpose: {
          order: 1, label: "Acoustic spec or branded environment?",
          help: "Sound treatment = pick from catalog colors (raw Polysorb). Branded = printed/graphic-wrapped face combining acoustic treatment with brand presence.",
          unknown: "default", resolvedBy: "confirm", defaultValue: "acoustic", defaultFlag: "Defaulted to acoustic spec — confirm",
          type: "single", pill: true,
          options: [
            { value: "acoustic", label: "Sound treatment", note: "raw Polysorb catalog color", kb: "polysorb-acoustic-panel" },
            { value: "branded", label: "Branded environment", note: "graphic-wrapped face" },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
        },
        mount: {
          order: 2, label: "Wall-mounted or ceiling-suspended?",
          unknown: "show_stopper", type: "single", pill: true,
          options: [
            { value: "wall", label: "Wall-mounted" },
            { value: "ceiling", label: "Ceiling baffle / hanging" },
          ],
        },
        thickness: {
          order: 3, label: "Performance tier?",
          help: "1/2\" gives basic comfort (NRC 0.45, Class D). 1\" is the open-office / conference standard (NRC 0.85, Class A).",
          unknown: "default", resolvedBy: "confirm", defaultValue: "one", defaultFlag: "Defaulted to 1\" (NRC 0.85, Class A) — confirm",
          type: "single", pill: true,
          options: [
            { value: "half", label: "1/2\" panel", note: "NRC 0.45 · Class D" },
            { value: "one", label: "1\" panel", note: "NRC 0.85 · Class A" },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
        },
        tuned: {
          order: 4, label: "Acoustic-consultant-tuned project?",
          help: "If a consultant is involved with documented RT60/STI/speech-privacy targets, this becomes a specialist project — Hz-band substrate selection matters.",
          unknown: "default", resolvedBy: "confirm", defaultValue: "no", defaultFlag: "Defaulted to general comfort — confirm",
          type: "single", pill: true,
          options: [
            { value: "no", label: "General comfort" },
            { value: "yes", label: "Consultant-tuned project" },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
        },
        dimensions: { order: 5, label: "Size", upfront: true, unknown: "range", type: "dimensions", qtyLabel: "panels" },
      },
      resolve: (a) => {
        if (a.tuned === "yes") return { product: "Acoustic Consultant Tuned Project", substrate: "polysorb-acoustic-panel", lifespanKey: "Acoustic Consultant Tuned Project", specialist: true };
        if (a.mount === "ceiling") return { product: "Ceiling Acoustic Baffle", substrate: "polysorb-acoustic-panel", lifespanKey: "Ceiling Acoustic Baffle" };
        if (a.purpose === "branded") return { product: "Graphic-Wrapped Acoustic Panel", substrate: "polysorb-acoustic-panel", lifespanKey: "Graphic-Wrapped Acoustic Panel" };
        return { product: "Raw Polysorb Acoustic Panel", substrate: "polysorb-acoustic-panel", lifespanKey: "Raw Polysorb Acoustic Panel" };
      },
    },
  },

  /* -------------------------------- ADA SIGNAGE -------------------------------- */
  ada_signage: {
    label: "ADA Signage",
    blurb: "Compliance-driven room ID, wayfinding, accessible-route signs. Photopolymer or raster Braille. Mounting-height critical.",
    flow: {
      questions: {
        tier: {
          order: 1, label: "Premium or entry-tier?",
          help: "Premium = photopolymer raised characters + Braille on cast acrylic (hospital / institutional). Entry-tier = raster (engraved) Braille on PVC (budget-constrained or low-volume).",
          unknown: "default", resolvedBy: "confirm", defaultValue: "premium", defaultFlag: "Defaulted to premium photopolymer — confirm",
          type: "single", pill: true,
          options: [
            { value: "premium", label: "Premium photopolymer", note: "cast acrylic — hospital / institutional", kb: "cast-acrylic-ada" },
            { value: "entry", label: "Entry-tier raster", note: "PVC — budget", kb: "pvc-sheet-ada" },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
        },
        scale: {
          order: 2, label: "Project scale?",
          unknown: "show_stopper", type: "single", pill: true,
          options: [
            { value: "small", label: "Single sign or <10" },
            { value: "mid", label: "10–50 signs" },
            { value: "large", label: "Full-building (50+)", note: "specialist program coordination", routeOut: false },
          ],
        },
        outdoor: {
          order: 3, label: "Indoor or outdoor accessible-route?",
          unknown: "default", resolvedBy: "confirm", defaultValue: "indoor", defaultFlag: "Defaulted to indoor — confirm; outdoor ADA needs jurisdiction check",
          type: "single", pill: true,
          options: [
            { value: "indoor", label: "Indoor" },
            { value: "outdoor", label: "Outdoor accessible-route", note: "specialty — confirm jurisdiction" },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
        },
        dimensions: { order: 4, label: "Size", upfront: true, unknown: "range", type: "dimensions", qtyLabel: "signs" },
      },
      resolve: (a) => {
        if (a.scale === "large") return { product: "Full-Building ADA Program", substrate: a.tier === "entry" ? "pvc-sheet-ada" : "cast-acrylic-ada", lifespanKey: "Full-Building ADA Program", specialist: true };
        if (a.tier === "entry") return { product: "Entry-Tier ADA Signage", substrate: "pvc-sheet-ada", lifespanKey: "Entry-Tier ADA Signage" };
        return { product: "Standard ADA Room Identification", substrate: "cast-acrylic-ada", lifespanKey: "Standard ADA Room Identification" };
      },
    },
  },

  /* -------------------------------- BACKLIT SIGNAGE -------------------------------- */
  backlit_signage: {
    label: "Backlit Signage",
    blurb: "Illuminated signage — channel letters, light boxes, halo-lit, edge-lit. Specialty fabrication + electrical + permit work.",
    flow: {
      questions: {
        type: {
          order: 1, label: "Which kind of illumination?",
          help: "Each construction type has different fabrication + electrical scope. Specialty day/night multi-layer is a one-off; routes to specialist.",
          unknown: "show_stopper", type: "single",
          options: [
            { value: "channel_forward", label: "Forward-lit channel letters", note: "translucent face glows" },
            { value: "channel_halo", label: "Halo-lit reverse channel", note: "opaque face, halo behind" },
            { value: "light_box", label: "Light box / cabinet", note: "illuminated cabinet, printed face" },
            { value: "backlit_window", label: "Backlit window graphic", note: "film against backlit glass" },
            { value: "edge_lit", label: "Edge-lit acrylic", note: "slim architectural premium" },
            { value: "specialty", label: "Multi-layer day/night specialty", note: "one-off — specialist consult", routeOut: true },
          ],
        },
        placement: {
          order: 2, label: "Indoor or outdoor?", upfront: true,
          unknown: "show_stopper", type: "single", pill: true,
          options: [
            { value: "outdoor", label: "Outdoor (storefront / building)" },
            { value: "indoor", label: "Indoor (lobby / garage)" },
          ],
        },
        electrical: {
          order: 3, label: "Electrical scope?",
          help: "Permanent backlit needs a licensed electrician for power connection. Customer / GC can arrange separately, or HONBLUE coordinates.",
          unknown: "default", resolvedBy: "confirm", defaultValue: "honblue", defaultFlag: "Defaulted to HONBLUE coordinating electrical — confirm",
          type: "single", pill: true,
          options: [
            { value: "customer", label: "Customer / GC arranges" },
            { value: "honblue", label: "HONBLUE coordinates" },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
        },
        dimensions: { order: 4, label: "Size", upfront: true, unknown: "range", type: "dimensions", qtyLabel: "signs" },
      },
      resolve: (a) => {
        if (a.type === "specialty") return { product: "Specialty Day/Night Backlit", substrate: "TBD", lifespanKey: "Specialty Day/Night Backlit", specialist: true };
        if (a.type === "channel_forward") return { product: "Forward-Lit Channel Letters", substrate: "channel-letter-can", lifespanKey: "Forward-Lit Channel Letters", specialist: true };
        if (a.type === "channel_halo") return { product: "Halo-Lit Reverse Channel", substrate: "channel-letter-can", lifespanKey: "Halo-Lit Reverse Channel", specialist: true };
        if (a.type === "light_box") return { product: "Light Box / Cabinet Sign", substrate: "3m-3635-diffuser", lifespanKey: "Light Box / Cabinet Sign", specialist: true };
        if (a.type === "backlit_window") return { product: "Backlit Window Graphic", substrate: "3m-3635-daynight", lifespanKey: "Backlit Window Graphic" };
        return { product: "Edge-Lit Acrylic Panel", substrate: "backlit-acrylic", lifespanKey: "Edge-Lit Acrylic Panel", specialist: true };
      },
    },
  },

  /* -------------------------------- BANNER FABRIC (SEG) -------------------------------- */
  banner_fabric: {
    label: "Banner — Fabric (SEG)",
    blurb: "Dye-sub fabric panels in aluminum-extrusion frames. Tradeshow backwalls + architectural brand environments.",
    flow: {
      questions: {
        use: {
          order: 1, label: "Tradeshow display or architectural install?",
          help: "Tradeshow = customer-portable system the customer transports event-to-event. Architectural = HONBLUE wall-mounts a fixed frame for a brand environment.",
          unknown: "show_stopper", type: "single", pill: true,
          options: [
            { value: "tradeshow", label: "Tradeshow / event" },
            { value: "architectural", label: "Architectural install" },
          ],
        },
        frame: {
          order: 2, label: "Customer already has the SEG frame?",
          help: "Reskin = fabric only (refresh content in existing frame). Bundle = new fabric + matching aluminum-extrusion frame system.",
          unknown: "default", resolvedBy: "confirm", defaultValue: "need_frame", defaultFlag: "Defaulted to fabric+frame bundle — confirm",
          type: "single", pill: true,
          options: [
            { value: "have_frame", label: "Yes — fabric only (reskin)" },
            { value: "need_frame", label: "No — need fabric + frame" },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
        },
        dimensions: { order: 3, label: "Size", upfront: true, unknown: "range", type: "dimensions", qtyLabel: "panels" },
      },
      resolve: (a) => {
        const needFrame = a.frame !== "have_frame";
        const forced = needFrame ? [{ id: "seg-frame-aluminum", reason: "Matching SEG aluminum-extrusion frame bundled with fabric" }] : [];
        if (a.use === "tradeshow" && !needFrame) return { product: "Tradeshow SEG Reskin (fabric only)", substrate: "seg-fabric", lifespanKey: "Tradeshow SEG Reskin (fabric only)" };
        if (a.use === "tradeshow") return { product: "Tradeshow SEG Backwall (fabric + frame)", substrate: "seg-fabric", lifespanKey: "Tradeshow SEG Backwall (fabric + frame)", forced };
        if (!needFrame) return { product: "Architectural SEG Reskin", substrate: "seg-fabric", lifespanKey: "Architectural SEG Reskin" };
        return { product: "Architectural SEG Panel (fabric + frame)", substrate: "seg-fabric", lifespanKey: "Architectural SEG Panel (fabric + frame)", forced };
      },
    },
  },

  /* -------------------------------- BANNER (MESH) -------------------------------- */
  banner_mesh: {
    label: "Banner — Mesh",
    blurb: "Wind-permeable mesh banner — construction fencing, stadium exteriors, building wraps, event perimeters.",
    flow: {
      questions: {
        context: {
          order: 1, label: "Where is it going?",
          help: "Mesh is the right call when wind exposure or large scale matters. Standard outdoor with low wind is usually solid vinyl instead.",
          unknown: "show_stopper", type: "single",
          options: [
            { value: "construction", label: "Construction fence" },
            { value: "stadium", label: "Stadium / arena exterior" },
            { value: "building", label: "Multi-story building", note: "specialty install partner; permit + engineering" },
            { value: "event", label: "Event perimeter (short-term)" },
          ],
        },
        duration: {
          order: 2, label: "How long does it need to last?",
          unknown: "default", resolvedBy: "confirm", defaultValue: "mid", defaultFlag: "Defaulted to months-to-year — confirm",
          type: "single", pill: true,
          options: [
            { value: "short", label: "Days to weeks" },
            { value: "mid", label: "Months to year" },
            { value: "long", label: "Multi-year (heavyweight mesh)" },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
        },
        dimensions: { order: 3, label: "Size", upfront: true, unknown: "range", type: "dimensions", qtyLabel: "sections" },
      },
      resolve: (a) => {
        const sub = a.duration === "long" || a.context === "stadium" || a.context === "building" ? "mesh-banner-heavy" : "mesh-banner-standard";
        if (a.context === "building") return { product: "Multi-Story Building Wrap (Mesh)", substrate: sub, lifespanKey: "Multi-Story Building Wrap (Mesh)", specialist: true };
        if (a.context === "stadium") return { product: "Stadium / Arena Exterior", substrate: sub, lifespanKey: "Stadium / Arena Exterior" };
        if (a.context === "event") return { product: "Outdoor Event Perimeter Wrap", substrate: "mesh-banner-standard", lifespanKey: "Outdoor Event Perimeter Wrap" };
        return { product: "Construction Fence Wrap", substrate: sub, lifespanKey: "Construction Fence Wrap" };
      },
    },
  },

  /* -------------------------------- BANNER (VINYL) -------------------------------- */
  banner_vinyl: {
    label: "Banner — Vinyl",
    blurb: "Standard vinyl banner — the commodity workhorse. Indoor hanging, outdoor pole, single or double-sided.",
    flow: {
      questions: {
        placement: {
          order: 1, label: "Indoor or outdoor?", upfront: true,
          unknown: "show_stopper", type: "single", pill: true,
          options: [
            { value: "indoor", label: "Indoor hanging / display" },
            { value: "outdoor", label: "Outdoor" },
          ],
        },
        sides: {
          order: 2, label: "Single-sided or double-sided?",
          help: "Double-sided needs 18oz blockout vinyl (opaque middle layer prevents bleed-through). Common on pole banners and ceiling-hung banners.",
          unknown: "default", resolvedBy: "confirm", defaultValue: "single", defaultFlag: "Defaulted to single-sided — confirm",
          type: "single", pill: true,
          options: [
            { value: "single", label: "Single-sided" },
            { value: "double", label: "Double-sided", note: "18oz blockout" },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
        },
        duration: {
          order: 3, label: "How long does it need to last?",
          showIf: { placement: ["outdoor"] }, unknown: "default", resolvedBy: "confirm", defaultValue: "standard", defaultFlag: "Defaulted to weeks-to-permanent — confirm",
          type: "single", pill: true,
          options: [
            { value: "event", label: "Single event (days)" },
            { value: "standard", label: "Weeks to permanent" },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
        },
        dimensions: { order: 4, label: "Size", upfront: true, unknown: "range", type: "dimensions", qtyLabel: "banners" },
      },
      resolve: (a) => {
        if (a.sides === "double") return { product: "Double-Sided Pole Banner", substrate: "vinyl-banner-18oz-blockout", lifespanKey: "Double-Sided Pole Banner" };
        if (a.placement === "indoor") return { product: "Indoor Hanging Banner", substrate: "vinyl-banner-13oz", lifespanKey: "Indoor Hanging Banner" };
        if (a.duration === "event") return { product: "Short-Term Event Banner", substrate: "vinyl-banner-13oz", lifespanKey: "Short-Term Event Banner" };
        return { product: "Standard Outdoor Vinyl Banner", substrate: "vinyl-banner-13oz", lifespanKey: "Standard Outdoor Vinyl Banner" };
      },
    },
  },

  /* -------------------------------- BARRICADE GRAPHIC -------------------------------- */
  barricade_graphic: {
    label: "Barricade Graphic",
    blurb: "Construction barricade signage — fence wraps, jobsite ID, project announcement signs.",
    flow: {
      questions: {
        tier: {
          order: 1, label: "What kind of barricade?",
          unknown: "show_stopper", type: "single",
          options: [
            { value: "fence_wrap", label: "Full-perimeter fence wrap", note: "mesh banner" },
            { value: "jobsite_id", label: "Basic jobsite ID / safety", note: "Coroplast" },
            { value: "premium", label: "Premium project announcement", note: "PVC / ACM" },
            { value: "event_short", label: "Short-term event barricade" },
          ],
        },
        duration: {
          order: 2, label: "How long does it need to last?",
          unknown: "default", resolvedBy: "confirm", defaultValue: "mid", defaultFlag: "Defaulted to up-to-project-end — confirm",
          type: "single", pill: true,
          options: [
            { value: "short", label: "Months" },
            { value: "mid", label: "Up to project end (1–2 yrs)" },
            { value: "long", label: "Multi-year permanent" },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
        },
        dimensions: { order: 3, label: "Size", upfront: true, unknown: "range", type: "dimensions", qtyLabel: "panels" },
      },
      resolve: (a) => {
        if (a.tier === "fence_wrap") return { product: "Construction Fence Wrap (Mesh)", substrate: "mesh-banner-standard", lifespanKey: "Construction Fence Wrap (Mesh)" };
        if (a.tier === "premium") return { product: "Premium Project Announcement Sign", substrate: "acm", lifespanKey: "Premium Project Announcement Sign" };
        if (a.tier === "event_short") return { product: "Short-Term Event Barricade", substrate: "corrugated-polypropylene", lifespanKey: "Short-Term Event Barricade" };
        return { product: "Jobsite ID Sign (Coroplast)", substrate: "corrugated-polypropylene", lifespanKey: "Jobsite ID Sign (Coroplast)" };
      },
    },
  },

  /* -------------------------------- BUILDING WRAP -------------------------------- */
  building_wrap: {
    label: "Building Wrap",
    blurb: "Multi-story exterior wraps. Permit + engineering + high-elevation install — specialty work.",
    flow: {
      questions: {
        scale: {
          order: 1, label: "Scale?",
          help: "Multi-story wraps almost always need a permit, wind-load engineering, and a scaffolding / specialty high-elevation install partner.",
          unknown: "show_stopper", type: "single", pill: true,
          options: [
            { value: "single_story", label: "Single-floor / smaller scale" },
            { value: "multi_story", label: "Multi-story", note: "specialty install partner" },
          ],
        },
        phase: {
          order: 2, label: "Active construction or completed building?",
          unknown: "default", resolvedBy: "confirm", defaultValue: "completed", defaultFlag: "Defaulted to completed building — confirm",
          type: "single", pill: true,
          options: [
            { value: "construction", label: "Active construction (scaffold present)" },
            { value: "completed", label: "Completed building" },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
        },
        wind: {
          order: 3, label: "Wind exposure?",
          help: "High-wind exposure forces mesh substrate (solid vinyl is only acceptable in genuinely sheltered locations).",
          unknown: "default", resolvedBy: "confirm", defaultValue: "high", defaultFlag: "Defaulted to high-wind (mesh required) — confirm",
          type: "single", pill: true,
          options: [
            { value: "high", label: "High-wind / exposed", note: "mesh required" },
            { value: "sheltered", label: "Sheltered (atrium / covered)" },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
        },
        dimensions: { order: 4, label: "Size", upfront: true, unknown: "range", type: "dimensions", qtyLabel: "panels" },
      },
      resolve: (a) => {
        if (a.scale === "multi_story") {
          if (a.phase === "construction") return { product: "Construction Scaffolding Wrap", substrate: "mesh-banner-heavy", lifespanKey: "Construction Scaffolding Wrap", specialist: true };
          return { product: "Multi-Story Building Exterior Wrap", substrate: "mesh-banner-heavy", lifespanKey: "Multi-Story Building Exterior Wrap", specialist: true };
        }
        return { product: "Solid Vinyl Building Wrap (Sheltered)", substrate: "vinyl-banner-13oz", lifespanKey: "Solid Vinyl Building Wrap (Sheltered)" };
      },
    },
  },

  /* -------------------------------- CUSTOM STICKER -------------------------------- */
  custom_sticker: {
    label: "Custom Sticker",
    blurb: "Stickers and decals — promotional, branding, asset tags, packaging labels, kiss-cut sheets.",
    flow: {
      questions: {
        print: {
          order: 1, label: "Printed graphic or cut vinyl?",
          help: "Printed = full-color graphic on white vinyl. Cut vinyl = solid-color text + simple shapes plotter-cut (no printer needed — premium cast vinyl).",
          unknown: "show_stopper", type: "single", pill: true,
          options: [
            { value: "printed", label: "Custom printed graphic" },
            { value: "cut", label: "Cut vinyl (text / shapes)", note: "solid-color cast" },
          ],
        },
        duration: {
          order: 2, label: "Service life expectation?",
          showIf: { print: ["printed"] }, unknown: "default", resolvedBy: "confirm", defaultValue: "short", defaultFlag: "Defaulted to indoor / short-term outdoor — confirm",
          type: "single", pill: true,
          options: [
            { value: "short", label: "Indoor + short-term outdoor (1–3 yrs)" },
            { value: "long", label: "Premium long-life outdoor (5+ yrs)" },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
        },
        format: {
          order: 3, label: "Individual stickers or multi-up sheet?",
          unknown: "default", resolvedBy: "confirm", defaultValue: "single", defaultFlag: "Defaulted to individual stickers — confirm",
          type: "single", pill: true,
          options: [
            { value: "single", label: "Individual stickers" },
            { value: "sheet", label: "Multi-up sheet (kiss-cut)" },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
        },
        dimensions: { order: 4, label: "Size (per sticker)", upfront: true, unknown: "range", type: "dimensions", qtyLabel: "stickers" },
      },
      resolve: (a) => {
        if (a.print === "cut") return { product: "Cut Vinyl Sticker", substrate: "3m-7125-cut-vinyl", lifespanKey: "Cut Vinyl Sticker" };
        if (a.format === "sheet") return { product: "Sheet Sticker (multi-up)", substrate: a.duration === "long" ? "3m-ij180cv3" : "3m-ij40", lifespanKey: "Sheet Sticker (multi-up)" };
        if (a.duration === "long") return { product: "Premium Long-Life Outdoor Sticker", substrate: "3m-ij180cv3", lifespanKey: "Premium Long-Life Outdoor Sticker", forced: [{ id: "3m-overlaminate", reason: "Overlaminate extends life on premium outdoor stickers" }] };
        return { product: "Standard Printed Sticker", substrate: "3m-ij40", lifespanKey: "Standard Printed Sticker" };
      },
    },
  },

  /* -------------------------------- DIMENSIONAL LETTERS -------------------------------- */
  dimensional_letters: {
    label: "Dimensional Letters",
    blurb: "Routed letters and logos — corporate lobbies, exterior building ID, illuminated channel letters.",
    flow: {
      questions: {
        placement: {
          order: 1, label: "Indoor or outdoor?", upfront: true,
          unknown: "show_stopper", type: "single", pill: true,
          options: [
            { value: "indoor", label: "Indoor" },
            { value: "outdoor", label: "Outdoor" },
          ],
        },
        tier: {
          order: 2, label: "Premium or standard?",
          showIf: { placement: ["indoor"] }, unknown: "default", resolvedBy: "confirm", defaultValue: "standard", defaultFlag: "Defaulted to standard PVC — confirm",
          type: "single", pill: true,
          options: [
            { value: "premium", label: "Premium routed acrylic", note: "cast acrylic; corporate / hospitality" },
            { value: "standard", label: "Standard routed PVC", note: "interior commercial" },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
        },
        illum: {
          order: 3, label: "Illuminated or non-illuminated?",
          help: "Illuminated = channel letters with internal LEDs (electrical + permit scope). Non-illuminated = routed ACM building identification.",
          showIf: { placement: ["outdoor"] }, unknown: "default", resolvedBy: "confirm", defaultValue: "non_illum", defaultFlag: "Defaulted to non-illuminated ACM — confirm",
          type: "single", pill: true,
          options: [
            { value: "illum", label: "Illuminated (channel letters)", note: "specialty — electrical + permit" },
            { value: "non_illum", label: "Non-illuminated (routed ACM)" },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
        },
        dimensions: { order: 4, label: "Letter height + set size", upfront: true, unknown: "range", type: "dimensions", qtyLabel: "letters" },
      },
      resolve: (a) => {
        if (a.placement === "outdoor") {
          if (a.illum === "illum") return { product: "Backlit Channel Letters", substrate: "channel-letter-can", lifespanKey: "Backlit Channel Letters", specialist: true };
          return { product: "Exterior ACM Letters", substrate: "acm", lifespanKey: "Exterior ACM Letters" };
        }
        if (a.tier === "premium") return { product: "Premium Routed Acrylic Letters", substrate: "cast-acrylic-letters", lifespanKey: "Premium Routed Acrylic Letters" };
        return { product: "Standard Routed PVC Letters", substrate: "pvc-sheet-6mm", lifespanKey: "Standard Routed PVC Letters" };
      },
    },
  },

  /* -------------------------------- DRY-ERASE WALL SYSTEM -------------------------------- */
  dry_erase_wall: {
    label: "Dry-Erase Wall System",
    blurb: "Whiteboard-functional wall surfaces — corporate training, classrooms, retail, interactive POP.",
    flow: {
      questions: {
        tier: {
          order: 1, label: "Commercial, promo, or conversion?",
          help: "Commercial = Walltalkers premium wallcovering (corporate / institutional). Promo = HB Dry Erase budget vinyl. Conversion = SEAL Write laminate over an existing printed wall graphic.",
          unknown: "show_stopper", type: "single",
          options: [
            { value: "commercial", label: "Commercial (Walltalkers premium)", note: "≥3-yr-experienced installer required" },
            { value: "promo", label: "Promo (HB Dry Erase)", note: "retail / café / classroom" },
            { value: "conversion", label: "Conversion (SEAL Write over existing mural)", note: "adds dry-erase to printed graphic" },
          ],
        },
        variant: {
          order: 2, label: "Walltalkers variant?",
          help: "Standard dry-erase is the typical commercial spec. Projectable surface adds projection compatibility. Magnetic adds magnetic content attachment. Combined variant has all three.",
          showIf: { tier: ["commercial"] }, unknown: "default", resolvedBy: "confirm", defaultValue: "standard", defaultFlag: "Defaulted to standard dry-erase — confirm",
          type: "single", pill: true,
          options: [
            { value: "standard", label: "Standard dry-erase" },
            { value: "projectable", label: "Projectable" },
            { value: "magnetic", label: "Magnetic" },
            { value: "combo", label: "Projectable + magnetic" },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
        },
        dimensions: { order: 3, label: "Wall area", upfront: true, unknown: "range", type: "dimensions", qtyLabel: "walls" },
      },
      resolve: (a) => {
        if (a.tier === "promo") return { product: "HB Dry Erase (Promo Tier)", substrate: "hb-dry-erase-vinyl", lifespanKey: "HB Dry Erase (Promo Tier)" };
        if (a.tier === "conversion") return { product: "SEAL Write Conversion Laminate", substrate: "seal-write-laminate", lifespanKey: "SEAL Write Conversion Laminate" };
        if (a.variant && a.variant !== "standard" && a.variant !== "unknown") return { product: "Walltalkers Projectable / Magnetic Variant", substrate: "walltalkers-wallcovering", lifespanKey: "Walltalkers Projectable / Magnetic Variant" };
        return { product: "Walltalkers Premium Dry-Erase", substrate: "walltalkers-wallcovering", lifespanKey: "Walltalkers Premium Dry-Erase" };
      },
    },
  },

  /* -------------------------------- EVENT FLOOR MAT -------------------------------- */
  event_floor_mat: {
    label: "Event Floor Mat",
    blurb: "Reusable tradeshow / event booth floor mats — reverse-print on Matador vinyl. Lays flat, no adhesive.",
    flow: {
      questions: {
        context: {
          order: 1, label: "Where is it going?",
          unknown: "default", resolvedBy: "confirm", defaultValue: "tradeshow", defaultFlag: "Defaulted to tradeshow booth — confirm",
          type: "single", pill: true,
          options: [
            { value: "tradeshow", label: "Tradeshow / event booth" },
            { value: "retail_event", label: "Retail / pop-up event" },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
        },
        backer: {
          order: 2, label: "Add non-slip clear backer?",
          help: "Optional clear backer (Jessup 6015) adds placement security for high-traffic booths — prevents the mat from creeping.",
          unknown: "default", resolvedBy: "confirm", defaultValue: "no", defaultFlag: "Defaulted to no backer — confirm",
          type: "single", pill: true,
          options: [
            { value: "yes", label: "Yes (high-traffic security)" },
            { value: "no", label: "No (lays flat on its own)" },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
        },
        dimensions: { order: 3, label: "Mat size", upfront: true, unknown: "range", type: "dimensions", qtyLabel: "mats" },
      },
      resolve: (a) => {
        if (a.backer === "yes") return { product: "Floor Mat with Non-Slip Backer", substrate: "jessup-matador-floor-mat", lifespanKey: "Floor Mat with Non-Slip Backer" };
        return { product: "Standard Tradeshow Booth Floor Mat", substrate: "jessup-matador-floor-mat", lifespanKey: "Standard Tradeshow Booth Floor Mat" };
      },
    },
  },

  /* -------------------------------- FLAT SIGN -------------------------------- */
  flat_sign: {
    label: "Flat Sign",
    blurb: "Rigid flat signs — building ID, wayfinding, construction yard signs, premium architectural panels.",
    flow: {
      questions: {
        placement: {
          order: 1, label: "Indoor or outdoor?", upfront: true,
          unknown: "show_stopper", type: "single", pill: true,
          options: [
            { value: "indoor", label: "Indoor" },
            { value: "outdoor", label: "Outdoor" },
          ],
        },
        duration: {
          order: 2, label: "Permanent or temporary?",
          help: "Permanent = multi-year, ACM substrate. Temporary = months to a year, Coroplast yard sign.",
          showIf: { placement: ["outdoor"] }, unknown: "default", resolvedBy: "confirm", defaultValue: "permanent", defaultFlag: "Defaulted to permanent — confirm",
          type: "single", pill: true,
          options: [
            { value: "permanent", label: "Permanent (multi-year)" },
            { value: "temporary", label: "Temporary (months to 1 yr)" },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
        },
        tier: {
          order: 3, label: "Premium architectural or standard interior?",
          showIf: { placement: ["indoor"] }, unknown: "default", resolvedBy: "confirm", defaultValue: "standard", defaultFlag: "Defaulted to standard interior — confirm",
          type: "single", pill: true,
          options: [
            { value: "premium", label: "Premium architectural", note: "cast acrylic — corporate / hospitality" },
            { value: "standard", label: "Standard interior commercial", note: "PVC 6mm" },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
        },
        dimensions: { order: 4, label: "Size", upfront: true, unknown: "range", type: "dimensions", qtyLabel: "signs" },
      },
      resolve: (a) => {
        if (a.placement === "outdoor") {
          if (a.duration === "temporary") return { product: "Construction Site / Short-Term Yard Sign", substrate: "corrugated-polypropylene", lifespanKey: "Construction Site / Short-Term Yard Sign" };
          return { product: "Standard Exterior Building Identification", substrate: "acm", lifespanKey: "Standard Exterior Building Identification" };
        }
        if (a.tier === "premium") return { product: "Premium Architectural Flat Sign", substrate: "cast-acrylic-letters", lifespanKey: "Premium Architectural Flat Sign" };
        return { product: "Standard Interior Commercial Signage", substrate: "pvc-sheet-6mm", lifespanKey: "Standard Interior Commercial Signage" };
      },
    },
  },

  /* -------------------------------- FLEET WRAP -------------------------------- */
  fleet_wrap: {
    label: "Fleet Wrap",
    blurb: "Vehicle wraps — full or partial. PDAA-certified install. 3M MCS warranty path. HONBLUE's flagship category.",
    flow: {
      questions: {
        sustain: {
          order: 1, label: "Non-PVC / GREENGUARD requirement?",
          help: "Sustainability-positioned customers (LEED / WELL specs, eco-brands) need the Envision LX480mC non-PVC film. Most fleet work uses standard IJ180Cv3.",
          unknown: "default", resolvedBy: "confirm", defaultValue: "no", defaultFlag: "Defaulted to standard 3M Controltac — confirm",
          type: "single", pill: true,
          options: [
            { value: "yes", label: "Yes — non-PVC / GREENGUARD", note: "Envision LX480mC" },
            { value: "no", label: "No — standard film is fine" },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
        },
        removability: {
          order: 2, label: "Will it be removed cleanly within 1–3 years?",
          help: "Promotional campaigns, seasonal sponsorships, sports activations, short-term lease vehicles. Ultra-removable film prevents adhesive damage at end-of-campaign.",
          showIf: { sustain: ["no", "unknown"] }, unknown: "default", resolvedBy: "confirm", defaultValue: "no", defaultFlag: "Defaulted to permanent — confirm; campaign / lease work needs the ultra-removable",
          type: "single", pill: true,
          options: [
            { value: "yes", label: "Yes — promo / campaign", note: "IJ180mC-10UR ultra-removable" },
            { value: "no", label: "No — permanent" },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
        },
        marine: {
          order: 3, label: "Marine-adjacent operation?",
          help: "Harbor / coastal / fishing fleet routes — salt exposure accelerates edge lift. Enhanced edge-sealing added to the standard recipe.",
          unknown: "default", resolvedBy: "confirm", defaultValue: "no", defaultFlag: "Defaulted to standard — confirm; marine routes get enhanced edge prep",
          type: "single", pill: true,
          options: [
            { value: "yes", label: "Yes — marine / coastal" },
            { value: "no", label: "No — standard inland" },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
        },
        coverage: {
          order: 4, label: "Full wrap or partial?",
          unknown: "default", resolvedBy: "confirm", defaultValue: "full", defaultFlag: "Defaulted to full wrap — confirm",
          type: "single", pill: true,
          options: [
            { value: "full", label: "Full vehicle wrap" },
            { value: "partial", label: "Partial wrap / large decal" },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
        },
        dimensions: { order: 5, label: "Vehicle size", upfront: true, unknown: "range", type: "dimensions", qtyLabel: "vehicles" },
      },
      resolve: (a) => {
        if (a.sustain === "yes") return { product: "Premium Sustainability Fleet Wrap", substrate: "3m-envision-lx480mc", lifespanKey: "Premium Sustainability Fleet Wrap", forced: [{ id: "3m-overlaminate", reason: "Matched 3M overlaminate for MCS warranty path" }] };
        if (a.removability === "yes") return { product: "Short-Term Promotional Fleet Wrap", substrate: "3m-ij180mc-10ur", lifespanKey: "Short-Term Promotional Fleet Wrap", forced: [{ id: "3m-overlaminate", reason: "Matched 3M overlaminate for MCS warranty path" }] };
        if (a.marine === "yes") return { product: "Marine-Adjacent Fleet Wrap", substrate: "3m-ij180cv3", lifespanKey: "Marine-Adjacent Fleet Wrap", forced: [{ id: "3m-overlaminate", reason: "Enhanced edge-sealing on standard MCS recipe" }] };
        return { product: "Standard Full Vehicle Wrap", substrate: "3m-ij180cv3", lifespanKey: "Standard Full Vehicle Wrap", forced: [{ id: "3m-overlaminate", reason: "Matched 3M overlaminate for MCS warranty path" }] };
      },
    },
  },

  /* -------------------------------- KIOSK WRAP -------------------------------- */
  kiosk_wrap: {
    label: "Kiosk Wrap",
    blurb: "Kiosks, ATMs, equipment — compound-curve vinyl wrap install. Vehicle-wrap skill set.",
    flow: {
      questions: {
        duration: {
          order: 1, label: "Permanent identification or rotating promotional?",
          help: "Permanent uses standard 3M IJ180Cv3 cast vinyl. Rotating campaigns use ultra-removable IJ180mC-10UR for clean removal at end of season.",
          unknown: "default", resolvedBy: "confirm", defaultValue: "permanent", defaultFlag: "Defaulted to permanent — confirm",
          type: "single", pill: true,
          options: [
            { value: "permanent", label: "Permanent (multi-year)" },
            { value: "rotating", label: "Rotating (quarterly / seasonal)", note: "ultra-removable" },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
        },
        placement: {
          order: 2, label: "Indoor or outdoor?", upfront: true,
          unknown: "default", resolvedBy: "confirm", defaultValue: "indoor", defaultFlag: "Defaulted to indoor — confirm",
          type: "single", pill: true,
          options: [
            { value: "indoor", label: "Indoor" },
            { value: "outdoor", label: "Outdoor (ATM / exterior)", note: "full lamination" },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
        },
        type: {
          order: 3, label: "Kiosk or equipment?",
          unknown: "default", resolvedBy: "confirm", defaultValue: "kiosk", defaultFlag: "Defaulted to kiosk — confirm",
          type: "single", pill: true,
          options: [
            { value: "kiosk", label: "Stationary kiosk / ATM" },
            { value: "equipment", label: "Equipment (robots, dispensers)" },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
        },
        dimensions: { order: 4, label: "Size", upfront: true, unknown: "range", type: "dimensions", qtyLabel: "kiosks" },
      },
      resolve: (a) => {
        if (a.duration === "rotating") return { product: "Short-Term Promotional Kiosk Wrap", substrate: "3m-ij180mc-10ur", lifespanKey: "Short-Term Promotional Kiosk Wrap", forced: [{ id: "3m-overlaminate", reason: "Overlaminate protects touch-wear surface" }] };
        if (a.type === "equipment") return { product: "Equipment Wrap", substrate: "3m-ij180cv3", lifespanKey: "Equipment Wrap", forced: [{ id: "3m-overlaminate", reason: "Overlaminate protects touch-wear surface" }] };
        if (a.placement === "outdoor") return { product: "ATM Wrap", substrate: "3m-ij180cv3", lifespanKey: "ATM Wrap", forced: [{ id: "3m-overlaminate", reason: "Full lamination required for outdoor / ATM" }] };
        return { product: "Standard Kiosk Wrap", substrate: "3m-ij180cv3", lifespanKey: "Standard Kiosk Wrap", forced: [{ id: "3m-overlaminate", reason: "Overlaminate protects touch-wear surface" }] };
      },
    },
  },

  /* -------------------------------- MAGNETIC SIGN -------------------------------- */
  magnetic_sign: {
    label: "Magnetic Sign",
    blurb: "Printed flexible magnets — removable vehicle branding, fridge / locker / POS magnets, asset tags.",
    flow: {
      questions: {
        use: {
          order: 1, label: "Where will it go?",
          unknown: "show_stopper", type: "single",
          options: [
            { value: "vehicle", label: "Vehicle door / panel", note: "removable branding" },
            { value: "office", label: "Fridge / locker / office", note: "small promotional" },
            { value: "retail", label: "Retail POS / shelf talker" },
            { value: "asset", label: "Asset tag / instructional / safety" },
          ],
        },
        size: {
          order: 2, label: "Format?",
          unknown: "default", resolvedBy: "confirm", defaultValue: "medium", defaultFlag: "Defaulted to medium — confirm",
          type: "single", pill: true,
          options: [
            { value: "small", label: "Business card / promotional" },
            { value: "medium", label: "Truck / car door" },
            { value: "large", label: "Large format" },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
        },
        dimensions: { order: 3, label: "Size", upfront: true, unknown: "range", type: "dimensions", qtyLabel: "magnets" },
      },
      resolve: (a) => {
        if (a.use === "vehicle") return { product: "Vehicle Magnetic Sign", substrate: "magnetic-vinyl", lifespanKey: "Vehicle Magnetic Sign" };
        if (a.use === "office") return { product: "Promotional Magnet", substrate: "magnetic-vinyl", lifespanKey: "Promotional Magnet" };
        if (a.use === "retail") return { product: "Magnetic POS Sign", substrate: "magnetic-vinyl", lifespanKey: "Magnetic POS Sign" };
        return { product: "Custom Magnetic Sign", substrate: "magnetic-vinyl", lifespanKey: "Custom Magnetic Sign" };
      },
    },
  },

  /* -------------------------------- POP / RETAIL -------------------------------- */
  pop_retail: {
    label: "POP / Retail Display",
    blurb: "Point-of-purchase signage — shelf talkers, endcaps, brand activations, multi-location chain programs.",
    flow: {
      questions: {
        scale: {
          order: 1, label: "Single piece or multi-component?",
          unknown: "show_stopper", type: "single",
          options: [
            { value: "single", label: "Single piece", note: "shelf talker / aisle / hang tag" },
            { value: "endcap", label: "Endcap / wrap display" },
            { value: "activation", label: "Premium multi-touchpoint activation", note: "coordinated specialist program" },
          ],
        },
        duration: {
          order: 2, label: "Campaign duration?",
          unknown: "default", resolvedBy: "confirm", defaultValue: "short", defaultFlag: "Defaulted to short campaign (1–12 weeks) — confirm",
          type: "single", pill: true,
          options: [
            { value: "short", label: "1–12 weeks" },
            { value: "mid", label: "3–6 months (seasonal)" },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
        },
        locations: {
          order: 3, label: "Single location or multi-location chain?",
          unknown: "default", resolvedBy: "confirm", defaultValue: "single", defaultFlag: "Defaulted to single location — confirm",
          type: "single", pill: true,
          options: [
            { value: "single", label: "Single location" },
            { value: "multi", label: "Multi-location chain", note: "neighbor-island / central distribution" },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
        },
        dimensions: { order: 4, label: "Size (per piece)", upfront: true, unknown: "range", type: "dimensions", qtyLabel: "pieces" },
      },
      resolve: (a) => {
        if (a.scale === "activation") return { product: "Premium In-Store Brand Activation", substrate: "pvc-sheet-6mm", lifespanKey: "Premium In-Store Brand Activation", specialist: true };
        if (a.locations === "multi") return { product: "Multi-Location Chain POP Program", substrate: "corrugated-polypropylene", lifespanKey: "Multi-Location Chain POP Program" };
        if (a.scale === "endcap") return { product: "Endcap Display Wrap", substrate: "corrugated-polypropylene", lifespanKey: "Endcap Display Wrap" };
        return { product: "Standard POP Signage", substrate: "corrugated-polypropylene", lifespanKey: "Standard POP Signage" };
      },
    },
  },

  /* -------------------------------- POS / MENU SIGNAGE -------------------------------- */
  pos_menu_signage: {
    label: "POS / Menu Signage",
    blurb: "Restaurant + beverage menus — wall menu boards, table tents, cooler decals, translite backlit menus.",
    flow: {
      questions: {
        format: {
          order: 1, label: "What kind?",
          unknown: "show_stopper", type: "single",
          options: [
            { value: "menu_board", label: "Wall menu board", note: "rigid panel, mounted" },
            { value: "tabletop", label: "Table tent / shelf strip / case card" },
            { value: "cooler", label: "Cooler door / case decal" },
            { value: "translite", label: "Translite / backlit menu", note: "see Backlit Signage for full scope", routeOut: true },
          ],
        },
        duration: {
          order: 2, label: "Service life?",
          unknown: "default", resolvedBy: "confirm", defaultValue: "seasonal", defaultFlag: "Defaulted to seasonal — confirm",
          type: "single", pill: true,
          options: [
            { value: "campaign", label: "Limited promo (weeks)" },
            { value: "seasonal", label: "Seasonal (months)" },
            { value: "permanent", label: "Permanent menu (multi-year)" },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
        },
        dimensions: { order: 3, label: "Size (per piece)", upfront: true, unknown: "range", type: "dimensions", qtyLabel: "pieces" },
      },
      resolve: (a) => {
        if (a.format === "translite") return { product: "Translite / Backlit Menu Board", substrate: "acrylic-sheet", lifespanKey: "Translite / Backlit Menu Board", specialist: true };
        if (a.format === "cooler") return { product: "Cooler / Case Decal", substrate: "3m-ij40", lifespanKey: "Cooler / Case Decal" };
        if (a.format === "tabletop") return { product: "Tabletop POS Signage", substrate: "corrugated-polypropylene", lifespanKey: "Tabletop POS Signage" };
        return { product: "Wall Menu Board", substrate: "pvc-sheet-6mm", lifespanKey: "Wall Menu Board" };
      },
    },
  },

  /* -------------------------------- RIGID BOARD PRINT -------------------------------- */
  rigid_board_print: {
    label: "Rigid Board Print",
    blurb: "Direct-flatbed printing on rigid substrates — PVC, ACM, acrylic, foam, Falconboard, wood, aluminum.",
    flow: {
      questions: {
        placement: {
          order: 1, label: "Indoor or outdoor?", upfront: true,
          unknown: "show_stopper", type: "single", pill: true,
          options: [
            { value: "indoor", label: "Indoor" },
            { value: "outdoor", label: "Outdoor" },
          ],
        },
        duration: {
          order: 2, label: "Service life?",
          unknown: "default", resolvedBy: "confirm", defaultValue: "mid", defaultFlag: "Defaulted to multi-year indoor — confirm",
          type: "single", pill: true,
          options: [
            { value: "short", label: "Single-event / short-term" },
            { value: "mid", label: "Multi-year indoor" },
            { value: "long", label: "Multi-year outdoor / permanent" },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
        },
        tier: {
          order: 3, label: "Substrate tier / aesthetic?",
          help: "Economy = budget volume (Coroplast, foam). Standard = commercial (PVC, Falconboard). Premium = high-end aesthetic (acrylic, wood, ACM, aluminum).",
          unknown: "default", resolvedBy: "confirm", defaultValue: "standard", defaultFlag: "Defaulted to standard PVC / Falconboard tier — confirm",
          type: "single", pill: true,
          options: [
            { value: "economy", label: "Economy", note: "Coroplast / foam" },
            { value: "standard", label: "Standard", note: "PVC / Falconboard" },
            { value: "premium", label: "Premium", note: "Acrylic / wood / ACM / aluminum" },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
        },
        eco: {
          order: 4, label: "Eco / sustainability spec?",
          showIf: { placement: ["indoor"] }, optional: true, unknown: "default", defaultValue: "no", defaultFlag: "",
          type: "single", pill: true,
          options: [
            { value: "yes", label: "Yes — Falconboard / wood preferred" },
            { value: "no", label: "No — standard substrate" },
          ],
        },
        dimensions: { order: 5, label: "Size (per board)", upfront: true, unknown: "range", type: "dimensions", qtyLabel: "boards" },
      },
      resolve: (a) => {
        if (a.placement === "outdoor") {
          if (a.duration === "long" || a.tier === "premium") return { product: "Rigid Board — Outdoor Permanent (ACM / Aluminum)", substrate: a.tier === "premium" ? "aluminum-sheet" : "acm", lifespanKey: "Rigid Board — Outdoor Permanent (ACM / Aluminum)" };
          return { product: "Rigid Board — Economy (Coroplast / Foam)", substrate: "corrugated-polypropylene", lifespanKey: "Rigid Board — Economy (Coroplast / Foam)" };
        }
        if (a.tier === "premium") return { product: "Rigid Board — Premium Acrylic / Wood", substrate: a.eco === "yes" ? "wood-substrate" : "acrylic-sheet", lifespanKey: "Rigid Board — Premium Acrylic / Wood" };
        if (a.tier === "economy") return { product: "Rigid Board — Economy (Coroplast / Foam)", substrate: "foam-board", lifespanKey: "Rigid Board — Economy (Coroplast / Foam)" };
        return { product: "Rigid Board — Standard (PVC / Falconboard)", substrate: a.eco === "yes" ? "honeycomb-paperboard" : "pvc-sheet-6mm", lifespanKey: "Rigid Board — Standard (PVC / Falconboard)" };
      },
    },
  },

  /* -------------------------------- STEP & REPEAT BACKDROP -------------------------------- */
  step_and_repeat_backdrop: {
    label: "Step-and-Repeat Backdrop",
    blurb: "Event backdrops — press conferences, red carpets, photo booths, sponsor walls. Reusable SEG or budget vinyl.",
    flow: {
      questions: {
        reuse: {
          order: 1, label: "Reusable across events or single-use?",
          help: "Reusable = SEG fabric, packs flat, multi-event lifecycle. Single-use = vinyl banner backdrop, budget, recyclable after the event.",
          unknown: "default", resolvedBy: "confirm", defaultValue: "reusable", defaultFlag: "Defaulted to reusable SEG — confirm",
          type: "single", pill: true,
          options: [
            { value: "reusable", label: "Reusable (SEG fabric)" },
            { value: "single", label: "Single-use (vinyl banner)" },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
        },
        scale: {
          order: 2, label: "Scale?",
          unknown: "default", resolvedBy: "confirm", defaultValue: "standard", defaultFlag: "Defaulted to standard 8×8 — confirm",
          type: "single", pill: true,
          options: [
            { value: "small", label: "Photo booth / selfie wall (5×6, 6×6)" },
            { value: "standard", label: "Standard (8×8, 8×10)" },
            { value: "premium", label: "Red carpet / awards (10×30+)", note: "multi-panel sequenced" },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
        },
        dimensions: { order: 3, label: "Size", upfront: true, unknown: "range", type: "dimensions", qtyLabel: "backdrops" },
      },
      resolve: (a) => {
        if (a.scale === "premium") return { product: "Premium Red-Carpet Multi-Panel Backdrop", substrate: "seg-fabric", lifespanKey: "Premium Red-Carpet Multi-Panel Backdrop", forced: [{ id: "seg-frame-aluminum", reason: "Matched SEG aluminum-extrusion frame" }] };
        if (a.reuse === "single") return { product: "Vinyl Banner Backdrop (Single-Use)", substrate: "vinyl-banner-13oz", lifespanKey: "Vinyl Banner Backdrop (Single-Use)" };
        return { product: "SEG Fabric Step-and-Repeat (Reusable)", substrate: "seg-fabric", lifespanKey: "SEG Fabric Step-and-Repeat (Reusable)", forced: [{ id: "seg-frame-aluminum", reason: "Matched SEG aluminum-extrusion frame" }] };
      },
    },
  },

  /* -------------------------------- T3VERSAFRAME -------------------------------- */
  t3versaframe: {
    label: "T3VersaFrame",
    blurb: "HONBLUE proprietary modular display — tool-free, magnetic-compatible, illuminated and hanging variants.",
    flow: {
      questions: {
        insert: {
          order: 1, label: "Insert material?",
          help: "Magnetic ACM = retail seasonal rotation. SEG fabric = tradeshow / hospitality premium. Illuminated = parking garage / lobby / day-night. Hanging = ceiling-suspended merchandiser.",
          unknown: "show_stopper", type: "single",
          options: [
            { value: "magnetic", label: "Magnetic ACM swap-out", note: "retail seasonal rotation" },
            { value: "fabric", label: "SEG fabric insert", note: "tradeshow / hospitality" },
            { value: "illuminated", label: "Illuminated (Litebox / Wandlite)", note: "specialty + electrical" },
            { value: "hanging", label: "Hanging merchandiser", note: "ceiling-suspended" },
            { value: "custom", label: "Multi-panel / custom configuration", note: "specialist engineering" },
          ],
        },
        scale: {
          order: 2, label: "Single panel or multi-panel?",
          unknown: "default", resolvedBy: "confirm", defaultValue: "single", defaultFlag: "Defaulted to single panel — confirm",
          type: "single", pill: true,
          options: [
            { value: "single", label: "Single panel" },
            { value: "multi", label: "Multi-panel coordinated" },
            { value: "architectural", label: "Architectural (pillar / arch)", note: "HONBLUE engineering" },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
        },
        dimensions: { order: 3, label: "Size (per panel)", upfront: true, unknown: "range", type: "dimensions", qtyLabel: "panels" },
      },
      resolve: (a) => {
        if (a.insert === "illuminated") return { product: "T3 Litebox / Wandlite (Illuminated)", substrate: "t3versaframe-system", lifespanKey: "T3 Litebox / Wandlite (Illuminated)", specialist: true };
        if (a.insert === "custom" || a.scale === "architectural") return { product: "T3VersaFrame Multi-Panel / Custom", substrate: "t3versaframe-system", lifespanKey: "T3VersaFrame Multi-Panel / Custom", specialist: true };
        if (a.insert === "hanging") return { product: "T3VersaFrame Hanging Merchandiser", substrate: "t3versaframe-system", lifespanKey: "T3VersaFrame Hanging Merchandiser" };
        if (a.insert === "fabric") return { product: "T3VersaFrame Tradeshow Backwall (SEG)", substrate: "seg-fabric", lifespanKey: "T3VersaFrame Tradeshow Backwall (SEG)", forced: [{ id: "t3versaframe-system", reason: "T3VersaFrame system frame" }] };
        return { product: "T3VersaFrame Retail Display (Magnetic ACM)", substrate: "acm", lifespanKey: "T3VersaFrame Retail Display (Magnetic ACM)", forced: [{ id: "t3versaframe-system", reason: "T3VersaFrame system frame with magnetic backing" }] };
      },
    },
  },

  /* -------------------------------- TRADESHOW DISPLAY -------------------------------- */
  tradeshow_display: {
    label: "Tradeshow Display",
    blurb: "Booth backwalls + retractable stands + multi-component displays. Customer-portable; reusable across events.",
    flow: {
      questions: {
        scope: {
          order: 1, label: "Retractable stand or larger booth?",
          unknown: "show_stopper", type: "single", pill: true,
          options: [
            { value: "retractable", label: "Retractable banner stand", note: "vendor-turnkey hardware + insert" },
            { value: "booth", label: "Larger booth setup" },
          ],
        },
        tier: {
          order: 2, label: "Premium SEG or entry-tier vinyl?",
          showIf: { scope: ["booth"] }, unknown: "default", resolvedBy: "confirm", defaultValue: "seg", defaultFlag: "Defaulted to premium SEG — confirm",
          type: "single", pill: true,
          options: [
            { value: "seg", label: "Premium SEG fabric", note: "multi-event reuse" },
            { value: "vinyl", label: "Entry-tier vinyl", note: "short-term / single-use" },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
        },
        multi: {
          order: 3, label: "Single backwall or multi-component booth?",
          showIf: { scope: ["booth"] }, unknown: "default", resolvedBy: "confirm", defaultValue: "single", defaultFlag: "Defaulted to single backwall — confirm",
          type: "single", pill: true,
          options: [
            { value: "single", label: "Single backwall" },
            { value: "multi", label: "Multi-component (backwall + sides + dimensional)" },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
        },
        dimensions: { order: 4, label: "Size", upfront: true, unknown: "range", type: "dimensions", qtyLabel: "displays" },
      },
      resolve: (a) => {
        if (a.scope === "retractable") return { product: "Retractable Banner Stand", substrate: "seg-fabric", lifespanKey: "Retractable Banner Stand", forced: [{ id: "retractable-banner-stand", reason: "Retractable banner stand chassis" }] };
        if (a.multi === "multi") return { product: "Hybrid Multi-Component Booth", substrate: "seg-fabric", lifespanKey: "Hybrid Multi-Component Booth", specialist: true };
        if (a.tier === "vinyl") return { product: "Vinyl Banner Tradeshow Display", substrate: "vinyl-banner-13oz", lifespanKey: "Vinyl Banner Tradeshow Display" };
        return { product: "Standard SEG Tradeshow Backwall", substrate: "seg-fabric", lifespanKey: "Standard SEG Tradeshow Backwall", forced: [{ id: "seg-frame-aluminum", reason: "Matched SEG aluminum-extrusion frame" }] };
      },
    },
  },

  /* -------------------------------- TRADESHOW HARDWARE RENTAL -------------------------------- */
  tradeshow_hardware_rental: {
    label: "Tradeshow Hardware Rental",
    blurb: "Rent the booth chassis — retractable stands, SEG frames, modular booth kits. Per-event rental coordination.",
    flow: {
      questions: {
        component: {
          order: 1, label: "What hardware?",
          unknown: "show_stopper", type: "single",
          options: [
            { value: "retractable", label: "Retractable banner stand" },
            { value: "seg_frame", label: "SEG frame system" },
            { value: "booth_kit", label: "Modular booth kit" },
          ],
        },
        graphics: {
          order: 2, label: "Insert graphics?",
          help: "Rental can be hardware-only (customer provides graphics) OR HONBLUE produces matching fabric / vinyl as a combined package.",
          unknown: "default", resolvedBy: "confirm", defaultValue: "honblue", defaultFlag: "Defaulted to HONBLUE-produced insert — confirm",
          type: "single", pill: true,
          options: [
            { value: "honblue", label: "HONBLUE produces inserts" },
            { value: "customer", label: "Customer provides graphics" },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
        },
        dimensions: { order: 3, label: "Booth footprint", upfront: true, unknown: "range", type: "dimensions", qtyLabel: "kits" },
      },
      resolve: (a) => {
        if (a.component === "retractable") return { product: "Retractable Banner Stand Rental", substrate: "retractable-banner-stand", lifespanKey: "Retractable Banner Stand Rental" };
        if (a.component === "booth_kit") return { product: "Modular Booth Kit Rental", substrate: "seg-frame-aluminum", lifespanKey: "Modular Booth Kit Rental" };
        return { product: "SEG Frame Rental", substrate: "seg-frame-aluminum", lifespanKey: "SEG Frame Rental" };
      },
    },
  },

  /* -------------------------------- VEHICLE DECAL -------------------------------- */
  vehicle_decal: {
    label: "Vehicle Decal",
    blurb: "Partial wraps, spot graphics, cut vinyl lettering, window perf, magnetic vehicle signs. Sibling of Fleet Wrap.",
    flow: {
      questions: {
        coverage: {
          order: 1, label: "How much coverage?",
          help: "Most of vehicle = use Fleet Wrap instead. Partial = 25–75% (rear panel, side, hood). Spot = door logos / contact info / side branding. Cut vinyl = text/lettering only.",
          unknown: "show_stopper", type: "single",
          options: [
            { value: "partial", label: "Partial wrap (25–75%)" },
            { value: "spot", label: "Spot graphics (door logos / branding)" },
            { value: "cut_vinyl", label: "Cut vinyl lettering only" },
            { value: "window", label: "Vehicle window (perforated)" },
            { value: "magnetic", label: "Magnetic (removable / shared vehicle)" },
            { value: "full", label: "Full wrap — use Fleet Wrap instead", routeOut: true },
          ],
        },
        tier: {
          order: 2, label: "Substrate tier?",
          showIf: { coverage: ["partial", "spot"] }, unknown: "default", resolvedBy: "confirm", defaultValue: "cast", defaultFlag: "Defaulted to cast vinyl (premium) — confirm",
          type: "single", pill: true,
          options: [
            { value: "cast", label: "Premium cast", note: "compound curves / multi-year" },
            { value: "calendered", label: "Calendered (flat panels)", note: "cost-sensitive" },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
        },
        dimensions: { order: 3, label: "Size", upfront: true, unknown: "range", type: "dimensions", qtyLabel: "vehicles" },
      },
      resolve: (a) => {
        if (a.coverage === "magnetic") return { product: "Magnetic Vehicle Sign", substrate: "magnetic-vinyl", lifespanKey: "Magnetic Vehicle Sign" };
        if (a.coverage === "window") return { product: "Vehicle Window Perforated", substrate: "3m-8170-perforated-window", lifespanKey: "Vehicle Window Perforated" };
        if (a.coverage === "cut_vinyl") return { product: "Cut Vinyl Lettering", substrate: "3m-7125-cut-vinyl", lifespanKey: "Cut Vinyl Lettering" };
        if (a.coverage === "partial") return { product: "Partial Vehicle Wrap", substrate: a.tier === "calendered" ? "3m-ij40" : "3m-ij180cv3", lifespanKey: "Partial Vehicle Wrap", forced: [{ id: "3m-overlaminate", reason: "Matched 3M overlaminate" }] };
        return { product: "Spot Graphics (Door Logos / Side Branding)", substrate: a.tier === "calendered" ? "3m-ij40" : "3m-ij180cv3", lifespanKey: "Spot Graphics (Door Logos / Side Branding)", forced: [{ id: "3m-overlaminate", reason: "Matched 3M overlaminate" }] };
      },
    },
  },

  /* -------------------------------- WALL ART / POSTER PRINT -------------------------------- */
  wall_art_poster_print: {
    label: "Wall Art / Poster Print",
    blurb: "Photo prints + custom wall art — hospitality, residential, gallery. Standard poster, face-mount acrylic, ACM-backed.",
    flow: {
      questions: {
        tier: {
          order: 1, label: "Substrate tier?",
          unknown: "show_stopper", type: "single",
          options: [
            { value: "poster", label: "Standard poster", note: "photo paper" },
            { value: "acrylic", label: "Premium face-mount acrylic", note: "gallery / hotel lobby" },
            { value: "acm", label: "Durable ACM-backed", note: "hospitality corridor / corporate" },
            { value: "artist", label: "Local artist licensed reproduction", note: "Design Partners program" },
          ],
        },
        laminate: {
          order: 2, label: "Add protective laminate?",
          help: "Recommended for sun-exposed display. Gloss luster (8519) or matte (8520) per customer aesthetic preference.",
          showIf: { tier: ["poster", "artist"] }, unknown: "default", resolvedBy: "confirm", defaultValue: "no", defaultFlag: "Defaulted to no laminate — confirm; recommend for sun exposure",
          type: "single", pill: true,
          options: [
            { value: "yes", label: "Yes (luster / matte)" },
            { value: "no", label: "No" },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
        },
        dimensions: { order: 3, label: "Size (per print)", upfront: true, unknown: "range", type: "dimensions", qtyLabel: "prints" },
      },
      resolve: (a) => {
        if (a.tier === "acrylic") return { product: "Face-Mount Acrylic Print", substrate: "acrylic-sheet", lifespanKey: "Face-Mount Acrylic Print" };
        if (a.tier === "acm") return { product: "ACM-Backed Print", substrate: "acm", lifespanKey: "ACM-Backed Print" };
        if (a.tier === "artist") return { product: "Local Artist Reproduction (Design Partners)", substrate: "artist-photo-paper", lifespanKey: "Local Artist Reproduction (Design Partners)", forced: a.laminate === "yes" ? [{ id: "3m-overlaminate", reason: "Protective laminate for sun-exposed display" }] : [] };
        return { product: "Standard Poster Print", substrate: "artist-photo-paper", lifespanKey: "Standard Poster Print", forced: a.laminate === "yes" ? [{ id: "3m-overlaminate", reason: "Protective laminate for sun-exposed display" }] : [] };
      },
    },
  },

  /* -------------------------------- WALL PROTECTION COATING -------------------------------- */
  wall_protection_coating: {
    label: "Wall Protection Coating",
    blurb: "Wall armor + anti-graffiti — heavy-traffic public areas, schools, healthcare. Liquid coating or film overlay.",
    flow: {
      questions: {
        cert: {
          order: 1, label: "ASTM F793 Type II Certification required?",
          help: "Type II = highest spec for commercial wall protection (healthcare, school, public area). Requires ClearShield Wall Armor with Marabu StarLam Roll-to-Roll application.",
          unknown: "default", resolvedBy: "confirm", defaultValue: "no", defaultFlag: "Defaulted to no Type II spec — confirm",
          type: "single", pill: true,
          options: [
            { value: "yes", label: "Yes — Type II Certified", note: "ClearShield" },
            { value: "no", label: "No" },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
        },
        format: {
          order: 2, label: "Liquid coating or film overlay?",
          help: "Liquid cures in place — substrate must be on ClearShield compatible list (DreamScape, KoroGraphics Abaco Beach, PhotoTex, UltraFlex Wallscapes). Film is substrate-agnostic — 3M 8991 polyester hardcoat.",
          showIf: { cert: ["no", "unknown"] }, unknown: "default", resolvedBy: "confirm", defaultValue: "film", defaultFlag: "Defaulted to 3M 8991 film (substrate-agnostic) — confirm",
          type: "single", pill: true,
          options: [
            { value: "liquid", label: "Liquid coating", note: "ClearShield (substrate must be compatible)" },
            { value: "film", label: "Film overlay (3M 8991)", note: "substrate-agnostic" },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
        },
        dimensions: { order: 3, label: "Coverage area", upfront: true, unknown: "range", type: "dimensions", qtyLabel: "walls" },
      },
      resolve: (a) => {
        if (a.cert === "yes" || a.format === "liquid") return { product: "ClearShield Wall Armor (Type II Certified)", substrate: "clearshield-wall-armor", lifespanKey: "ClearShield Wall Armor (Type II Certified)" };
        return { product: "3M 8991 Anti-Graffiti Film", substrate: "3m-8991-protection-film", lifespanKey: "3M 8991 Anti-Graffiti Film" };
      },
    },
  },

  /* -------------------------------- WAYFINDING SYSTEM -------------------------------- */
  wayfinding_system: {
    label: "Wayfinding System",
    blurb: "Multi-sign wayfinding programs — campus, hospital, hotel, corporate. Vista modular or custom fabrication.",
    flow: {
      questions: {
        scale: {
          order: 1, label: "Program scale?",
          unknown: "show_stopper", type: "single",
          options: [
            { value: "small", label: "Small (5–20 signs, single building)" },
            { value: "medium", label: "Medium (20–100 signs, multi-floor)" },
            { value: "large", label: "Large (100+ signs, multi-building campus)", note: "specialist program coordination" },
          ],
        },
        industry: {
          order: 2, label: "Industry context?",
          unknown: "default", resolvedBy: "confirm", defaultValue: "commercial", defaultFlag: "Defaulted to commercial — confirm",
          type: "single", pill: true,
          options: [
            { value: "healthcare", label: "Healthcare (hospital / clinic)", note: "ADA throughout + color-coding" },
            { value: "hospitality", label: "Hospitality (resort / hotel)", note: "brand-integrated aesthetic" },
            { value: "commercial", label: "Commercial / office" },
            { value: "institutional", label: "Mixed-use / institutional" },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
        },
        adaptability: {
          order: 3, label: "Adaptability requirement?",
          help: "Vista System modular = insert swap-out as tenants / rooms change function. Custom fabrication = fully brand-controlled aesthetic, less adaptable.",
          unknown: "default", resolvedBy: "confirm", defaultValue: "high", defaultFlag: "Defaulted to high-adaptability (Vista modular) — confirm",
          type: "single", pill: true,
          options: [
            { value: "high", label: "High — Vista modular", note: "tenants / functions change" },
            { value: "low", label: "Low — permanent custom fabrication" },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
        },
        dimensions: { order: 4, label: "Sign size (typical)", upfront: true, unknown: "range", type: "dimensions", qtyLabel: "signs" },
      },
      resolve: (a) => {
        if (a.scale === "large") {
          if (a.industry === "healthcare") return { product: "Healthcare Hospital Wayfinding", substrate: "vista-system-modular", lifespanKey: "Healthcare Hospital Wayfinding", specialist: true };
          if (a.industry === "hospitality") return { product: "Hospitality Resort Wayfinding", substrate: "vista-system-modular", lifespanKey: "Hospitality Resort Wayfinding", specialist: true };
        }
        if (a.adaptability === "low") return { product: "Commercial Office / TI Program", substrate: "acm", lifespanKey: "Commercial Office / TI Program" };
        return { product: "Standard Vista Wayfinding", substrate: "vista-system-modular", lifespanKey: "Standard Vista Wayfinding" };
      },
    },
  },

  /* -------------------------------- YARD SIGN -------------------------------- */
  yard_sign: {
    label: "Yard Sign",
    blurb: "Coroplast yard signs with H-stake — real estate, political, event, garage sale. High-volume fast turnaround.",
    flow: {
      questions: {
        use: {
          order: 1, label: "Use case?",
          unknown: "show_stopper", type: "single",
          options: [
            { value: "real_estate", label: "Real estate listing" },
            { value: "political", label: "Political campaign", note: "volume + tight turnaround" },
            { value: "event", label: "Event / promotional" },
            { value: "premium", label: "Premium brokerage brand", note: "6mm Coroplast or ACM" },
          ],
        },
        duration: {
          order: 2, label: "Duration?",
          unknown: "default", resolvedBy: "confirm", defaultValue: "weekend", defaultFlag: "Defaulted to weekend / short-cycle — confirm",
          type: "single", pill: true,
          options: [
            { value: "weekend", label: "Single weekend" },
            { value: "cycle", label: "Election cycle / months" },
            { value: "multi_year", label: "Multi-year brokerage brand" },
            { value: "unknown", label: "Not sure", isUnknown: true },
          ],
        },
        dimensions: { order: 3, label: "Size (per sign)", upfront: true, unknown: "range", type: "dimensions", qtyLabel: "signs" },
      },
      resolve: (a) => {
        if (a.use === "premium" || a.duration === "multi_year") return { product: "Premium Real Estate Sign", substrate: "acm", lifespanKey: "Premium Real Estate Sign", forced: [{ id: "h-wire-stake", reason: "H-wire stake hardware for ground deploy" }] };
        if (a.use === "political") return { product: "Political Campaign Yard Sign", substrate: "corrugated-polypropylene", lifespanKey: "Political Campaign Yard Sign", forced: [{ id: "h-wire-stake", reason: "H-wire stake hardware for ground deploy" }] };
        if (a.use === "event") return { product: "Event / Promotional Yard Sign", substrate: "corrugated-polypropylene", lifespanKey: "Event / Promotional Yard Sign", forced: [{ id: "h-wire-stake", reason: "H-wire stake hardware for ground deploy" }] };
        return { product: "Standard Real Estate Yard Sign", substrate: "corrugated-polypropylene", lifespanKey: "Standard Real Estate Yard Sign", forced: [{ id: "h-wire-stake", reason: "H-wire stake hardware for ground deploy" }] };
      },
    },
  },
};

/* ----------------------------------- styles ----------------------------------- */
const STYLE = `
@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&display=swap');
*{box-sizing:border-box;}
/* Base palette is remapped onto the brand --hb-* tokens (P-BRAND1). Component
   code keeps using --ink/--accent/--stop/etc., so the whole app shifts to the
   six-color system at once. --ok (formerly green) and --warn (formerly deep
   orange) collapse onto Pacific/Mustard — the brand has no green, and warnings
   are Mustard. Rep ground is WHITE (Mode 4-internal, data-dense). */
.hb-root{--ink:var(--hb-navy);--ink2:var(--hb-ink-muted);--line:var(--hb-line);--line2:#ECE7DC;--paper:var(--hb-paper);--paper2:var(--hb-white);--white:var(--hb-white);--accent:var(--hb-mustard);--accent-d:#8B6A1F;--ok:var(--hb-pacific);--warn:var(--hb-mustard);--stop:var(--hb-red);font-family:var(--hb-font-sans);color:var(--ink);background:var(--hb-white);min-height:100vh;margin:0;}
.hb-mono{font-family:'IBM Plex Mono',ui-monospace,monospace;}
.hb-wrap{max-width:1180px;margin:0 auto;padding:28px 24px 80px;}
.hb-top{display:flex;align-items:baseline;justify-content:space-between;gap:16px;border-bottom:2px solid var(--ink);padding-bottom:14px;margin-bottom:22px;flex-wrap:wrap;}
.hb-title{font-weight:700;font-size:19px;letter-spacing:-0.01em;}.hb-title b{color:var(--accent-d);}
.hb-sub{font-size:11px;text-transform:uppercase;letter-spacing:var(--ls-supertitle);color:var(--ink2);}
.hb-rail{display:flex;margin-bottom:26px;border:1px solid var(--line);background:var(--white);}
.hb-step{flex:1;padding:11px 14px;font-size:11px;letter-spacing:var(--ls-label);text-transform:uppercase;color:var(--ink2);border-right:1px solid var(--line);}
.hb-step:last-child{border-right:none;}.hb-step .n{font-family:'IBM Plex Mono',monospace;font-size:10px;opacity:.6;display:block;}
.hb-step.active{background:var(--ink);color:var(--paper2);}.hb-step.done{background:var(--paper2);}.hb-step.done .n{color:var(--accent-d);opacity:1;}
.hb-step.clickable{cursor:pointer;}.hb-step.clickable:hover{background:#EDE6D6;text-decoration:underline;}.hb-step.clickable .n{text-decoration:none;}
.hb-grid{display:grid;grid-template-columns:1fr 360px;gap:26px;align-items:start;}@media(max-width:1023px){.hb-grid{grid-template-columns:1fr;}}
.hb-card{background:var(--white);border:1px solid var(--line);padding:22px;}
.hb-h{font-size:13px;text-transform:uppercase;letter-spacing:var(--ls-supertitle);color:var(--ink2);margin:0 0 4px;}
.hb-q{font-size:18px;font-weight:600;line-height:1.3;margin:0 0 6px;letter-spacing:-.01em;}
.hb-help{font-size:13px;color:var(--ink2);line-height:1.5;margin:0 0 16px;}
.hb-opts{display:flex;flex-direction:column;gap:8px;}
.hb-opt{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;padding:13px 15px;border:1px solid var(--line);background:var(--paper2);cursor:pointer;transition:all .12s;text-align:left;width:100%;font-family:inherit;font-size:14px;color:var(--ink);}
.hb-opt:hover{border-color:var(--ink2);background:var(--white);}
.hb-opt.sel{border-color:var(--ink);background:var(--ink);color:var(--paper2);box-shadow:0 2px 0 var(--accent);}
.hb-opt .lab{font-weight:500;line-height:1.35;}
.hb-opt .note{display:block;font-family:'IBM Plex Mono',monospace;font-size:10.5px;margin-top:3px;opacity:.7;letter-spacing:.02em;}
.hb-opt.sel .note{opacity:.85;}.hb-opt.unk{border-style:dashed;background:transparent;color:var(--ink2);}
.hb-opt.routeout .lab{color:var(--accent-d);}.hb-opt.sel.routeout{background:var(--warn);color:var(--ink);box-shadow:0 2px 0 var(--ink);}
.hb-info{flex-shrink:0;width:20px;height:20px;border-radius:50%;border:1px solid currentColor;font-size:11px;font-family:'IBM Plex Mono',monospace;opacity:.55;display:flex;align-items:center;justify-content:center;cursor:pointer;background:transparent;color:inherit;margin-top:1px;}
.hb-info:hover{opacity:1;background:var(--accent);border-color:var(--accent);color:var(--ink);}
.hb-iq{display:inline-flex;align-items:center;justify-content:center;width:15px;height:15px;border-radius:50%;border:1px solid var(--ink2);color:var(--ink2);font-size:9px;font-family:'IBM Plex Mono',monospace;cursor:help;background:transparent;margin-left:6px;vertical-align:middle;padding:0;line-height:1;}
.hb-iq:hover{background:var(--accent);border-color:var(--accent);color:var(--ink);}
.hb-iq-wrap{position:relative;display:inline-flex;vertical-align:middle;}
.hb-iq-pop{position:absolute;bottom:calc(100% + 8px);left:50%;transform:translateX(-50%);width:240px;padding:10px 12px;background:var(--ink);color:var(--paper2);font-size:11.5px;line-height:1.45;font-weight:400;text-align:left;letter-spacing:0;text-transform:none;font-family:var(--hb-font-sans);border-radius:4px;box-shadow:0 6px 18px rgba(0,0,0,.22);opacity:0;pointer-events:none;transition:opacity .12s;z-index:50;white-space:normal;font-style:normal;}
.hb-iq-wrap:hover .hb-iq-pop,.hb-iq-wrap:focus-within .hb-iq-pop{opacity:1;}
.hb-iq-pop::after{content:"";position:absolute;top:100%;left:50%;transform:translateX(-50%);border:5px solid transparent;border-top-color:var(--ink);}
.hb-pill{display:inline-block;font-family:'IBM Plex Mono',monospace;font-size:9.5px;text-transform:uppercase;letter-spacing:var(--ls-label);padding:2px 7px;border-radius:2px;margin-left:8px;vertical-align:middle;}
.hb-pill.stop{background:#F6E4E2;color:var(--stop);}.hb-pill.proxy{background:#E6EDF0;color:#2A5A74;}.hb-pill.def{background:#EFEAD9;color:var(--accent-d);}.hb-pill.range{background:#D4DFEA;color:var(--ok);}
.hb-proxy{margin-top:16px;border-left:3px solid #2A5A74;background:#F0F4F6;padding:14px 16px;}
.hb-proxy .pi{font-size:12px;color:#2A5A74;font-weight:600;margin-bottom:10px;text-transform:uppercase;letter-spacing:var(--ls-chrome);}
.hb-proxy .pq{font-size:14px;font-weight:600;margin:14px 0 8px;}.hb-proxy .pq:first-of-type{margin-top:0;}
.hb-dim{display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;margin-top:6px;}
.hb-field label{display:block;font-size:11px;text-transform:uppercase;letter-spacing:var(--ls-label);color:var(--ink2);margin-bottom:5px;}
.hb-field input,.hb-field select{width:100%;padding:11px 12px;border:1px solid var(--line);background:var(--paper2);font-family:'IBM Plex Mono',monospace;font-size:14px;color:var(--ink);}
.hb-field input:focus,.hb-field select:focus{outline:none;border-color:var(--ink);background:var(--white);}
.hb-toggle{display:flex;gap:8px;margin-top:14px;}
.hb-toggle button{flex:1;padding:9px;border:1px solid var(--line);background:var(--paper2);font-family:'IBM Plex Mono',monospace;font-size:11px;text-transform:uppercase;letter-spacing:var(--ls-chrome);cursor:pointer;color:var(--ink2);}
.hb-toggle button.on{background:var(--ink);color:var(--paper2);border-color:var(--ink);}
.hb-pills{display:flex;flex-wrap:wrap;gap:6px;}
.hb-pill-btn{flex:1 1 0;min-width:0;padding:11px 14px;border:1px solid var(--line);background:var(--paper2);font-family:inherit;font-size:13.5px;font-weight:500;color:var(--ink);cursor:pointer;transition:all .12s;text-align:center;letter-spacing:-.005em;line-height:1.2;}
.hb-pill-btn:hover{border-color:var(--ink2);background:var(--white);}
.hb-pill-btn.sel{background:var(--ink);color:var(--paper2);border-color:var(--ink);box-shadow:0 2px 0 var(--accent);}
.hb-pill-btn.unk{border-style:dashed;color:var(--ink2);background:transparent;font-weight:400;}
.hb-pill-btn.unk.sel{background:var(--ink2);color:var(--paper2);border-style:solid;border-color:var(--ink2);}
.hb-pill-btn.routeout{color:var(--accent-d);}
.hb-pill-btn.routeout.sel{background:var(--warn);color:var(--ink);border-color:var(--warn);box-shadow:0 2px 0 var(--ink);}
.hb-row{display:grid;grid-template-columns:1fr 1fr;gap:14px;}@media(max-width:560px){.hb-row,.hb-dim{grid-template-columns:1fr;}}
.hb-nav{display:flex;justify-content:space-between;gap:12px;margin-top:22px;}
.hb-btn{padding:12px 22px;border:1px solid var(--ink);background:var(--ink);color:var(--paper2);font-family:'IBM Plex Mono',monospace;font-size:12px;text-transform:uppercase;letter-spacing:var(--ls-label);cursor:pointer;font-weight:500;}
.hb-btn:hover{background:var(--accent-d);border-color:var(--accent-d);}.hb-btn:disabled{opacity:.32;cursor:not-allowed;}
.hb-btn.ghost{background:transparent;color:var(--ink2);border-color:var(--line);}.hb-btn.ghost:hover{background:var(--paper2);color:var(--ink);border-color:var(--ink2);}
.hb-prodgrid{display:grid;grid-template-columns:1fr 1fr;gap:12px;}@media(max-width:560px){.hb-prodgrid{grid-template-columns:1fr;}}
.hb-prod{border:1px solid var(--line);background:var(--paper2);padding:18px;cursor:pointer;text-align:left;transition:all .12s;}
.hb-prod:hover{border-color:var(--ink);background:var(--white);box-shadow:0 2px 0 var(--accent);}
.hb-prod .pn{font-weight:600;font-size:15px;margin-bottom:5px;}.hb-prod .pb{font-size:12.5px;color:var(--ink2);line-height:1.45;}
/* Product search + filter hub (Stage 3 spec mode) */
.hb-prodhub{margin-bottom:14px;}
.hb-prodhub-search{position:relative;margin-bottom:10px;}
.hb-prodhub-search input{width:100%;padding:11px 70px 11px 38px;font-family:inherit;font-size:14px;border:1px solid var(--ink);background:var(--white);color:var(--ink);box-sizing:border-box;}
.hb-prodhub-search input:focus{outline:none;border-color:var(--accent);box-shadow:0 0 0 3px rgba(196,136,43,.15);}
.hb-prodhub-search .ic{position:absolute;left:12px;top:50%;transform:translateY(-50%);font-size:14px;color:var(--ink2);pointer-events:none;}
.hb-prodhub-search .kb{position:absolute;right:10px;top:50%;transform:translateY(-50%);font-family:'IBM Plex Mono',monospace;font-size:9.5px;color:var(--ink2);background:var(--paper2);border:1px solid var(--line);padding:2px 5px;letter-spacing:var(--ls-chrome);text-transform:uppercase;pointer-events:none;}
.hb-prodhub-cats{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px;}
.hb-prodhub-cats button{font-family:'IBM Plex Mono',monospace;font-size:10.5px;text-transform:uppercase;letter-spacing:var(--ls-chrome);padding:6px 11px;border:1px solid var(--line);background:var(--paper2);color:var(--ink2);cursor:pointer;transition:all .12s;display:inline-flex;align-items:center;gap:6px;}
.hb-prodhub-cats button:hover{border-color:var(--ink2);color:var(--ink);}
.hb-prodhub-cats button.on{background:var(--ink);color:var(--paper2);border-color:var(--ink);}
.hb-prodhub-cats .count{font-family:'IBM Plex Mono',monospace;font-size:9.5px;color:var(--ink2);background:var(--paper);padding:1px 5px;}
.hb-prodhub-cats button.on .count{background:rgba(255,255,255,.18);color:var(--paper2);}
.hb-prodhub-grid{display:grid;grid-template-columns:repeat(3, 1fr);gap:8px;}@media(max-width:560px){.hb-prodhub-grid{grid-template-columns:repeat(2,1fr);}}
.hb-prodhub-tile{position:relative;display:flex;align-items:center;gap:9px;padding:11px 12px;border:1px solid var(--line);background:var(--paper2);cursor:pointer;text-align:left;font-family:inherit;color:var(--ink);transition:all .12s;}
.hb-prodhub-tile:hover{border-color:var(--ink);background:var(--white);box-shadow:0 2px 0 var(--accent);}
.hb-prodhub-tile.solo{border-color:var(--accent);background:#FBF4E8;}
.hb-prodhub-tile .icn{font-size:18px;line-height:1;flex-shrink:0;}
.hb-prodhub-tile .lab{font-size:13px;font-weight:500;line-height:1.25;display:flex;flex-direction:column;min-width:0;flex:1;}
.hb-prodhub-tile .matched{display:inline-block;font-family:'IBM Plex Mono',monospace;font-size:9.5px;color:var(--accent-d);text-transform:none;letter-spacing:0;font-weight:400;margin-top:3px;background:#FBF4E8;padding:1px 5px;border-radius:2px;align-self:flex-start;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.hb-prodhub-tile .matched b{font-weight:600;color:var(--ink);}
/* Custom / specialist-consult escape hatch */
.hb-prodhub-tile.custom{border-style:dashed;border-color:var(--accent-d);background:#FBF4E8;}
.hb-prodhub-tile.custom.solo-row{width:100%;margin-bottom:12px;padding:13px 14px;}
.hb-prodhub-tile.custom:hover{border-color:var(--accent);background:#F6E9CD;box-shadow:0 2px 0 var(--accent);}
.hb-prodhub-tile.custom .lab{color:var(--accent-d);font-weight:600;}
.hb-prodhub-tile.custom .lab small{display:block;font-family:'IBM Plex Mono',monospace;font-size:9.5px;font-weight:400;color:var(--ink2);margin-top:2px;text-transform:uppercase;letter-spacing:var(--ls-chrome);}
.hb-custom-banner{background:#FBF4E8;border:1px solid var(--accent-d);border-left:3px solid var(--accent-d);padding:13px 15px;font-size:13px;line-height:1.55;color:#5A3F0E;margin-bottom:16px;}
.hb-custom-banner b{color:var(--accent-d);}
.hb-custom-banner .mock{display:block;font-family:'IBM Plex Mono',monospace;font-size:10.5px;color:var(--ink2);font-style:italic;margin-top:6px;}
.hb-custom-route{background:var(--paper2);border:1px dashed var(--line);padding:12px 14px;margin-bottom:14px;font-size:12.5px;color:var(--ink2);}
.hb-custom-route .lab{font-family:'IBM Plex Mono',monospace;font-size:9.5px;text-transform:uppercase;letter-spacing:var(--ls-label);color:var(--ink2);margin-bottom:4px;display:block;}
.hb-custom-route .who{color:var(--ink);font-weight:600;font-size:13px;}
.hb-custom-route .t{font-family:'IBM Plex Mono',monospace;font-size:10.5px;margin-top:4px;color:var(--accent-d);display:block;}
.hb-sku.custom{border-style:dashed;border-color:var(--accent-d);background:#FBF4E8;}
.hb-sku.custom .hb-sku-h{background:#F6E9CD;border-bottom-color:var(--accent-d);}
.hb-sku.custom .hb-sku-h .nm{color:var(--accent-d);}
.hb-sku.custom .hb-sku-h .hb-tag{background:var(--accent-d);color:var(--paper2);border-color:var(--accent-d);}
.hb-sku-custom-b{padding:14px 16px;font-size:12.5px;color:var(--ink2);line-height:1.55;}
.hb-sku-custom-b .desc{background:var(--white);border-left:3px solid var(--accent-d);padding:10px 12px;font-style:italic;color:var(--ink);margin-bottom:10px;}
.hb-sku-custom-b .meta{display:flex;gap:18px;flex-wrap:wrap;font-family:'IBM Plex Mono',monospace;font-size:10.5px;text-transform:uppercase;letter-spacing:var(--ls-chrome);color:var(--ink2);}
.hb-sku-custom-b .meta b{color:var(--ink);font-weight:600;}
.hb-prodhub-tile .pop{position:absolute;bottom:calc(100% + 6px);left:0;background:var(--ink);color:var(--paper2);font-size:11.5px;line-height:1.4;padding:9px 11px;font-weight:400;opacity:0;pointer-events:none;transition:opacity .12s;z-index:50;font-family:inherit;letter-spacing:0;text-transform:none;border-radius:3px;box-shadow:0 6px 18px rgba(0,0,0,.22);width:220px;}
.hb-prodhub-tile:hover .pop{opacity:1;}
.hb-prodhub-empty{padding:18px 14px;border:1px dashed var(--line);background:var(--paper2);text-align:center;font-size:12.5px;color:var(--ink2);font-style:italic;}
.hb-prodhub-empty button{background:none;border:none;color:var(--accent-d);font-family:inherit;font-size:12.5px;cursor:pointer;text-decoration:underline;padding:0;}
.hb-prodhub-enter{margin-top:8px;font-family:'IBM Plex Mono',monospace;font-size:10px;color:var(--accent-d);text-transform:uppercase;letter-spacing:var(--ls-chrome);}
.hb-spec{background:var(--ink);color:var(--paper2);}
.hb-spec-h{padding:15px 18px;border-bottom:1px solid #2B3947;font-family:'IBM Plex Mono',monospace;font-size:11px;text-transform:uppercase;letter-spacing:var(--ls-supertitle);color:var(--accent);}
.hb-spec-b{padding:16px 18px;}
/* P1-A: Live Spec sidebar — sticky + independently scrollable on desktop (≥1024px),
   fixed collapsible bottom drawer below that. */
.hb-sidecol{position:sticky;top:20px;display:flex;flex-direction:column;gap:12px;max-height:calc(100vh - 28px);overflow-y:auto;}
.hb-sidecol .hb-tl{margin-top:0;}
.hb-sidecol-body{display:flex;flex-direction:column;gap:12px;}
.hb-drawer-bar{display:none;}
@media(max-width:1023px){
  .hb-grid{padding-bottom:60px;}
  .hb-sidecol{position:fixed;left:0;right:0;bottom:0;top:auto;z-index:60;max-height:80vh;margin:0;gap:0;border-top:2px solid var(--accent);box-shadow:0 -8px 24px rgba(0,0,0,.32);}
  .hb-drawer-bar{display:flex;align-items:center;justify-content:space-between;width:100%;border:none;cursor:pointer;background:var(--ink);color:var(--accent);font-family:'IBM Plex Mono',monospace;font-size:11px;text-transform:uppercase;letter-spacing:var(--ls-supertitle);padding:14px 18px;}
  .hb-sidecol-body{display:none;}
  .hb-sidecol.open .hb-sidecol-body{display:flex;flex-direction:column;gap:12px;}
}
.hb-duebar{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:-2px 0 16px;padding:7px 11px;background:var(--paper2);border:1px solid var(--line2);font-size:12.5px;color:var(--ink2);}
.hb-duebar .lbl{font-family:'IBM Plex Mono',monospace;font-size:10px;text-transform:uppercase;letter-spacing:var(--ls-label);color:var(--ink2);}
.hb-duebar .dt{font-family:'IBM Plex Mono',monospace;color:var(--ink);font-weight:600;font-size:13px;}
.hb-duebar .tag{font-family:'IBM Plex Mono',monospace;font-size:10.5px;color:var(--ink2);}
.hb-duebar .tag.diff{color:var(--accent-d);}
.hb-duebar .lnk{background:none;border:none;color:var(--accent-d);font-family:inherit;font-size:11.5px;cursor:pointer;padding:0;text-decoration:underline;}
.hb-duebar .lnk:hover{color:var(--ink);}
.hb-duebar input[type=date]{padding:4px 8px;font-family:'IBM Plex Mono',monospace;font-size:12.5px;border:1px solid var(--line);background:var(--white);color:var(--ink);}
.hb-line{display:flex;justify-content:space-between;gap:12px;padding:7px 0;border-bottom:1px dotted #2B3947;font-size:12.5px;}
.hb-line .k{color:#8A98A6;font-family:'IBM Plex Mono',monospace;font-size:10.5px;text-transform:uppercase;letter-spacing:var(--ls-chrome);padding-top:2px;flex:0 1 44%;white-space:normal;line-height:1.35;word-break:break-word;}
.hb-line .v{text-align:right;font-weight:500;max-width:62%;word-break:break-word;}.hb-line .v.pending{color:#5E6B79;font-style:italic;font-weight:400;}
.hb-forced{margin:2px 18px 0;padding:10px 0;border-top:1px solid #2B3947;}
.hb-forced .fl{display:flex;gap:8px;font-size:11.5px;color:#D8DEE4;align-items:flex-start;padding:4px 0;}
.hb-forced .lock{color:var(--accent);flex-shrink:0;}
.hb-flags{padding:14px 18px;border-top:1px solid #2B3947;}
.hb-flags-h{font-family:'IBM Plex Mono',monospace;font-size:10px;text-transform:uppercase;letter-spacing:var(--ls-supertitle);color:#8A98A6;margin-bottom:9px;}
.hb-flag{display:flex;gap:8px;font-size:11.5px;line-height:1.4;padding:6px 0;color:#D8DEE4;border-bottom:1px dotted #2B3947;}.hb-flag:last-child{border-bottom:none;}
.hb-flag .dot{flex-shrink:0;width:6px;height:6px;border-radius:50%;margin-top:5px;}
.dot.def{background:var(--accent);}.dot.proxy{background:#5BA3C9;}.dot.range{background:#5BA3C9;}.dot.stop{background:#E07B6E;}.dot.info{background:#8A98A6;}.dot.survey{background:#5BA3C9;}.dot.confirm{background:var(--accent);}
.hb-resolve{margin-top:18px;border:1px solid var(--warn);background:#FBF1E8;padding:14px 16px;}
.hb-resolve-h{font-size:13px;font-weight:600;color:#7A3A1C;margin-bottom:10px;}
.hb-resolve ul{margin:0 0 10px;padding-left:18px;font-size:12px;line-height:1.6;color:#7A3A1C;}
.hb-resolve .expl{font-size:11.5px;color:#7A3A1C;line-height:1.5;}
.hb-ov{margin-top:12px;border-top:1px dashed #D9A87E;padding-top:12px;}
.hb-ov .l{font-size:11.5px;color:#7A3A1C;margin-bottom:8px;line-height:1.5;}
.hb-ov .row{display:flex;gap:8px;align-items:center;flex-wrap:wrap;}
.hb-ov select{padding:8px 10px;border:1px solid var(--line);font-family:'IBM Plex Mono',monospace;font-size:12px;background:var(--white);}
.hb-ov-approved{background:#D4DFEA;border:1px solid var(--ok);color:#1F3D54;padding:10px 14px;font-size:12.5px;margin-top:10px;}
.hb-btn.warn{background:var(--warn);border-color:var(--warn);color:var(--ink);}.hb-btn.warn:hover{background:var(--accent-d);border-color:var(--accent-d);color:var(--paper2);}
.hb-btn.sm{padding:9px 14px;font-size:11px;}
/* timeline strip */
.hb-tl{background:var(--ink);color:var(--paper2);padding:14px 16px;border:1px solid #2B3947;}
.hb-tl-h{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px;flex-wrap:wrap;}
.hb-tl-h .t{font-family:'IBM Plex Mono',monospace;font-size:10px;text-transform:uppercase;letter-spacing:var(--ls-supertitle);color:var(--accent);}
.hb-badge{font-family:'IBM Plex Mono',monospace;font-size:9.5px;text-transform:uppercase;letter-spacing:var(--ls-chrome);padding:3px 8px;font-weight:600;white-space:nowrap;}
.hb-badge.ok{background:#D4DFEA;color:var(--ok);}
.hb-badge.light{background:#EFEAD9;color:var(--accent-d);}
.hb-badge.rush{background:#FBE9DD;color:var(--warn);}
.hb-badge.heavy{background:#F6E0DA;color:var(--stop);}
.hb-badge.no{background:var(--stop);color:#fff;}
.hb-stepr{display:flex;align-items:center;gap:10px;padding:7px 0;border-bottom:1px dotted #2B3947;}
.hb-stepr:last-of-type{border-bottom:none;}
.hb-stepr .dot{width:9px;height:9px;border-radius:50%;flex-shrink:0;}
.hb-stepr .dot.ok{background:#5BA3C9;}
.hb-stepr .dot.warm{background:#E6B14A;}
.hb-stepr .dot.cool{background:#5AA0CE;}
.hb-stepr .dot.warn{background:var(--warn);}
.hb-stepr .lbl{font-family:'IBM Plex Mono',monospace;font-size:10px;text-transform:uppercase;letter-spacing:var(--ls-chrome);color:#9BA8B5;flex:1;white-space:nowrap;}
.hb-stepr .val{font-weight:600;font-size:12.5px;color:var(--paper2);white-space:nowrap;font-family:'IBM Plex Mono',monospace;}
.hb-stepr .val.warn{color:#F4B49D;}
.hb-cap{margin-top:12px;}
.hb-cap-l{display:flex;justify-content:space-between;font-family:'IBM Plex Mono',monospace;font-size:9px;text-transform:uppercase;letter-spacing:var(--ls-chrome);color:#9BA8B5;margin-bottom:4px;}
.hb-cap-bar{height:6px;background:#2B3947;position:relative;overflow:hidden;}
.hb-cap-fill{height:100%;background:#5AA0CE;}
.hb-tl-send{margin-top:12px;border-top:1px dotted #2B3947;padding-top:10px;}
.hb-tl-send button{width:100%;background:transparent;border:1px solid #2B3947;color:var(--accent);font-family:'IBM Plex Mono',monospace;font-size:10.5px;text-transform:uppercase;letter-spacing:var(--ls-label);padding:7px 10px;cursor:pointer;transition:all .12s;}
.hb-tl-send button:hover{background:#1F2A36;color:var(--paper2);border-color:var(--accent);}
.hb-tl-send .sent{display:block;font-family:'IBM Plex Mono',monospace;font-size:10.5px;color:#5BA3C9;text-align:center;padding:6px 4px;line-height:1.45;}
.hb-rushline{margin-top:12px;padding:9px 11px;font-size:11.5px;line-height:1.45;border-left:3px solid var(--warn);background:#3A2418;color:#F4D2BA;}
.hb-rushline.no{border-color:var(--stop);background:#3A1A18;color:#F2B4AC;}
/* clone */
.hb-clone{border:1px solid #2A5A74;background:#EEF4F7;padding:14px 16px;margin-bottom:18px;}
.hb-clone-h{font-size:13px;font-weight:600;color:#1E4A66;margin-bottom:4px;}
.hb-clone-s{font-size:12px;color:#2A5A74;margin-bottom:12px;line-height:1.5;}
.hb-crow{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 10px;background:var(--white);border:1px solid #CFE0E8;margin-bottom:7px;}
.hb-crow.ok{border-color:var(--ok);background:#EEF3F7;}
.hb-crow .cf{font-size:12.5px;}.hb-crow .cf b{font-family:'IBM Plex Mono',monospace;font-size:10px;text-transform:uppercase;letter-spacing:var(--ls-chrome);color:var(--ink2);display:block;margin-bottom:2px;}
.hb-crow .cv{color:var(--ink);}
.hb-crow .cstat{font-family:'IBM Plex Mono',monospace;font-size:10px;text-transform:uppercase;letter-spacing:var(--ls-chrome);display:flex;align-items:center;gap:8px;flex-shrink:0;}
.hb-crow .cstat .ackd{color:var(--ok);}
.hb-lineage{font-family:'IBM Plex Mono',monospace;font-size:9.5px;text-transform:uppercase;letter-spacing:var(--ls-chrome);color:#2A5A74;margin-top:3px;}
/* customer install portal */
.hb-portal-intro{background:var(--paper2);border-left:3px solid var(--accent);padding:16px 18px;font-size:13.5px;line-height:1.6;color:var(--ink2);}
.hb-portal-intro b{color:var(--ink);}
.hb-pfield{margin-bottom:14px;}
.hb-pfield > label{display:block;font-size:12px;font-weight:600;color:var(--ink);margin-bottom:4px;}
.hb-pfield .ph{font-size:12px;color:var(--ink2);margin:0 0 8px;line-height:1.45;}
.hb-pfield input,.hb-pfield textarea{width:100%;padding:11px 12px;border:1px solid var(--line);background:var(--white);font-family:inherit;font-size:14px;color:var(--ink);}
.hb-pfield textarea{min-height:80px;resize:vertical;font-family:inherit;}
.hb-pfield input:focus,.hb-pfield textarea:focus{outline:none;border-color:var(--ink);}
.hb-chips{display:flex;flex-wrap:wrap;gap:8px;}
.hb-chip{padding:9px 14px;border:1px solid var(--line);background:var(--white);font-size:13px;cursor:pointer;color:var(--ink2);transition:all .12s;}
.hb-chip:hover{border-color:var(--ink2);}
.hb-chip.on{background:var(--ink);color:var(--paper2);border-color:var(--ink);}
.hb-check{display:flex;align-items:flex-start;gap:10px;padding:11px 13px;border:1px solid var(--line);background:var(--white);cursor:pointer;margin-bottom:7px;font-size:13.5px;color:var(--ink);}
.hb-check:hover{border-color:var(--ink2);}
.hb-check.on{border-color:var(--ok);background:#EEF3F7;}
.hb-check .bx{flex-shrink:0;font-family:'IBM Plex Mono',monospace;}
.hb-portal-submit{background:var(--stop);color:#fff;border:none;min-height:44px;padding:15px 40px;font-family:'IBM Plex Mono',monospace;font-size:13px;font-weight:600;text-transform:uppercase;letter-spacing:var(--ls-label);cursor:pointer;}
.hb-portal-submit:hover{background:#B82A22;color:#fff;}
.hb-portal-submit:disabled{opacity:.4;cursor:not-allowed;}
/* multi-slot availability calendar */
.hb-cal{border:1px solid var(--line);background:var(--white);user-select:none;}
.hb-cal-grid{max-height:380px;overflow:auto;}
.hb-cal-row{display:grid;border-bottom:1px solid var(--line2);}
.hb-cal-row:last-child{border-bottom:none;}
.hb-cal-row.head{position:sticky;top:0;background:var(--paper2);z-index:2;border-bottom:1px solid var(--line);}
.hb-cal-row.head .hcell{font-family:'IBM Plex Mono',monospace;font-size:9.5px;text-transform:uppercase;letter-spacing:var(--ls-chrome);color:var(--ink2);padding:7px 4px;text-align:center;line-height:1.2;}
.hb-cal-row.head .hcell.day-col{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;border-right:1px solid var(--line2);font-size:10px;color:var(--ink);}
.hb-cal-row.head .hcell.day-col .dow{font-family:'IBM Plex Mono',monospace;font-size:8.5px;color:var(--ink2);text-transform:uppercase;}
.hb-cal-row.head .hcell.day-col.wknd{background:#FBFAF7;}
.hb-cal-row.head .hcell.day-col.premium{background:#F3E4C6;color:#8B6A1F;font-weight:600;}
.hb-cal-row.head .hcell.day-col.premium .dow{color:#8B6A1F;}
.hb-cal-timelab{font-family:'IBM Plex Mono',monospace;font-size:10.5px;color:var(--ink2);padding:0 10px;display:flex;align-items:center;border-right:1px solid var(--line2);background:var(--paper2);text-transform:uppercase;letter-spacing:var(--ls-chrome);}
.hb-cal-row.premium-row{background:#FAF2E0;}
.hb-cal-row.premium-row .hb-cal-timelab{background:#F3E4C6;color:#8B6A1F;font-weight:600;}
.hb-cal-slot{height:34px;border-right:1px solid var(--line2);cursor:pointer;transition:background .08s;display:flex;align-items:center;justify-content:center;}
.hb-cal-slot:last-child{border-right:none;}
.hb-cal-slot:hover{background:var(--paper2);}
.hb-cal-slot.on{background:var(--accent);}
.hb-cal-slot.on:hover{background:var(--accent-d);}
.hb-cal-slot.on:after{content:"✓";color:var(--ink);font-size:11px;}
.hb-cal-slot.premium{background:#FAF2E0;}
.hb-cal-slot.premium:hover{background:#F3E4C6;}
/* P1-D legacy: yellow standard windows + red after-hours, shared by rep + customer grids */
.hb-cal-slot.std{background:#FFFBEA;}
.hb-cal-slot.std:hover{background:#FFF1B8;}
.hb-cal-slot.std.on{background:#F2C200;}
.hb-cal-slot.premium.on{background:#C89A3F;}
.hb-cal-slot.disabled,.hb-cal-slot.disabled:hover{background:#F0EFEC;cursor:not-allowed;}
.hb-cal-row.head .hcell.day-col.disabled{background:#F0EFEC;color:#B9B4AC;}
.hb-cal-row.head .hcell.day-col.disabled .dow{color:#B9B4AC;}
.hb-cal-timelab{white-space:nowrap;}
.hb-cal-ah-tag{margin-left:7px;font-family:'IBM Plex Mono',monospace;font-size:7.5px;text-transform:uppercase;letter-spacing:var(--ls-chrome);padding:1px 4px;background:var(--accent);color:var(--ink);}
.hb-cal-ah-toggle{display:flex;align-items:center;gap:10px;padding:9px 12px;margin-bottom:8px;border:1px solid var(--line);background:var(--paper2);font-size:12.5px;cursor:pointer;}
.hb-cal-ah-toggle input[type=checkbox]{width:14px;height:14px;cursor:pointer;accent-color:var(--ink);}
.hb-cal-ah-toggle .lab{color:var(--ink);font-weight:500;}
.hb-cal-prem-note{margin-bottom:8px;padding:8px 11px;border-left:3px solid var(--accent);background:#FAF2E0;color:#8B6A1F;font-size:11.5px;line-height:1.4;display:flex;gap:8px;align-items:center;}
.hb-cal-prem-note .lab{font-family:'IBM Plex Mono',monospace;font-size:9.5px;text-transform:uppercase;letter-spacing:var(--ls-chrome);padding:2px 6px;background:var(--accent);color:var(--ink);flex-shrink:0;}
.hb-cal-foot{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 12px;border-top:1px solid var(--line);background:var(--paper2);font-size:12px;color:var(--ink2);flex-wrap:wrap;}
/* quick-scope (discovery) */
.hb-posture{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:18px;}
.hb-posture button{text-align:left;padding:14px 16px;border:1px solid var(--line);background:var(--white);cursor:pointer;font-family:inherit;}
.hb-posture button:hover{border-color:var(--ink2);}
.hb-posture button.on{border-color:var(--pill-selected-bg);background:var(--pill-selected-bg);box-shadow:0 2px 0 var(--pill-selected-border);}
.hb-posture .pt{font-size:13.5px;font-weight:600;color:var(--ink);margin-bottom:3px;}
.hb-posture .pd{font-size:11.5px;color:var(--ink2);line-height:1.45;}
.hb-posture button.on .pt{color:var(--pill-selected-text);}
.hb-posture button.on .pd{color:var(--pill-selected-text);opacity:.82;}
.hb-scopeitem{border:1px solid var(--line);background:var(--white);padding:12px 14px;margin-bottom:8px;}
.hb-scopeitem .si-h{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px;}
.hb-scopeitem .si-h .nm{font-size:13px;font-weight:600;color:var(--ink);}
.hb-scopeitem .si-m{font-family:'IBM Plex Mono',monospace;font-size:10px;text-transform:uppercase;letter-spacing:var(--ls-chrome);color:var(--ink2);}
.hb-scopeitem .si-notes{font-size:12px;color:var(--ink2);line-height:1.5;margin-top:6px;font-style:italic;}
.hb-scopebadge{display:inline-block;font-family:'IBM Plex Mono',monospace;font-size:9.5px;text-transform:uppercase;letter-spacing:var(--ls-chrome);color:var(--accent-d);border:1px solid var(--accent-d);padding:2px 7px;margin-bottom:10px;}
/* feedback widget */
.hb-fb-btn{position:fixed;right:18px;bottom:18px;z-index:50;background:var(--ink);color:var(--paper2);border:none;padding:11px 16px;font-family:'IBM Plex Mono',monospace;font-size:11px;text-transform:uppercase;letter-spacing:var(--ls-label);cursor:pointer;box-shadow:0 4px 16px rgba(13,35,64,.25);display:flex;align-items:center;gap:8px;}
.hb-fb-btn:hover{background:var(--accent-d);}
.hb-fb-btn .ct{background:var(--accent);color:var(--ink);border-radius:9px;padding:1px 7px;font-size:10px;}
.hb-fb-panel{position:fixed;right:18px;bottom:62px;z-index:50;width:340px;max-width:calc(100vw - 36px);background:var(--white);border:1px solid var(--ink);box-shadow:0 8px 32px rgba(13,35,64,.28);}
.hb-fb-h{display:flex;align-items:center;justify-content:space-between;padding:12px 14px;border-bottom:1px solid var(--line);background:var(--ink);color:var(--paper2);}
.hb-fb-h .t{font-size:12px;font-weight:600;}.hb-fb-h .p{font-family:'IBM Plex Mono',monospace;font-size:9.5px;opacity:.75;text-transform:uppercase;letter-spacing:var(--ls-chrome);margin-top:2px;}
.hb-fb-h .x{background:none;border:none;color:var(--paper2);font-size:18px;cursor:pointer;line-height:1;}
.hb-fb-b{padding:14px;}
.hb-fb-type{display:flex;gap:8px;margin-bottom:10px;}
.hb-fb-type button{flex:1;padding:8px;border:1px solid var(--line);background:var(--white);font-family:inherit;font-size:12px;cursor:pointer;color:var(--ink2);}
.hb-fb-type button.on{border-color:var(--ink);background:var(--paper2);color:var(--ink);font-weight:600;}
.hb-fb-b textarea{width:100%;min-height:84px;padding:10px;border:1px solid var(--line);font-family:inherit;font-size:13px;resize:vertical;color:var(--ink);}
.hb-fb-b textarea:focus{outline:none;border-color:var(--ink);}
.hb-fb-foot{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 14px;border-top:1px solid var(--line);background:var(--paper2);font-size:11px;color:var(--ink2);}
.hb-fb-send{background:var(--accent);color:var(--ink);border:none;padding:9px 18px;font-family:'IBM Plex Mono',monospace;font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:var(--ls-label);cursor:pointer;}
.hb-fb-send:hover{background:var(--accent-d);color:var(--paper2);}.hb-fb-send:disabled{opacity:.4;cursor:not-allowed;}
.hb-fb-list{max-height:200px;overflow-y:auto;border-top:1px solid var(--line);}
.hb-fb-item{padding:9px 14px;border-bottom:1px solid var(--line2);font-size:12px;}
.hb-fb-item .m{font-family:'IBM Plex Mono',monospace;font-size:9px;text-transform:uppercase;letter-spacing:var(--ls-chrome);color:var(--ink2);margin-bottom:3px;}
.hb-fb-item .m.broken{color:var(--stop);}
.hb-fb-link{background:none;border:none;color:var(--accent-d);font-size:11px;cursor:pointer;text-decoration:underline;padding:0;font-family:inherit;}
.hb-empty{color:#5E6B79;font-size:11.5px;font-style:italic;}
.hb-notice{margin-top:14px;padding:12px 14px;font-size:12.5px;line-height:1.5;border-left:3px solid var(--accent);background:#FBF4E8;color:#6E4D17;}
.hb-notice.stop{border-color:var(--stop);background:var(--hb-red-20);color:#7A1E18;}
.hb-notice.safety{border-color:var(--ok);background:#D4DFEA;color:#1F3D54;}
.hb-sku{border:1px solid var(--line);background:var(--white);margin-bottom:14px;}
.hb-sku-h{display:flex;justify-content:space-between;align-items:center;padding:13px 16px;background:var(--paper2);border-bottom:1px solid var(--line);}
.hb-sku-h .nm{font-weight:600;font-size:14px;}.hb-sku-h .ix{font-family:'IBM Plex Mono',monospace;font-size:10px;color:var(--ink2);text-transform:uppercase;letter-spacing:var(--ls-label);}
.hb-sku-b{padding:14px 16px;display:grid;grid-template-columns:1fr 1fr;gap:8px 20px;}@media(max-width:560px){.hb-sku-b{grid-template-columns:1fr;}}
.hb-kv{font-size:12.5px;display:flex;justify-content:space-between;gap:10px;border-bottom:1px dotted var(--line2);padding:5px 0;}
.hb-kv .k{color:var(--ink2);font-family:'IBM Plex Mono',monospace;font-size:10px;text-transform:uppercase;letter-spacing:var(--ls-chrome);}
/* Self-survey acknowledgment panel — gates the dimension inputs until rep confirms with client.
   Mustard (signal/notice), not red: acknowledgements are notices, not actions (P-BRAND1). */
.hb-acks{margin-bottom:12px;padding:13px 15px;border-left:3px solid var(--accent);background:var(--hb-mustard-20);color:#8B6A1F;}
.hb-acks-h{display:flex;align-items:center;gap:8px;font-family:'IBM Plex Mono',monospace;font-size:10.5px;text-transform:uppercase;letter-spacing:var(--ls-label);font-weight:600;margin-bottom:10px;}
.hb-acks-h .ic{font-size:14px;line-height:1;}
.hb-acks label{display:flex;gap:10px;align-items:flex-start;padding:8px 0;cursor:pointer;font-size:12px;line-height:1.45;color:#8B6A1F;}
.hb-acks label + label{border-top:1px dotted #E8DCC0;}
.hb-acks label input[type=checkbox]{flex-shrink:0;margin-top:2px;accent-color:var(--accent);width:14px;height:14px;cursor:pointer;}
.hb-acks .req{display:block;margin-top:10px;font-family:'IBM Plex Mono',monospace;font-size:10px;color:#8B6A1F;font-style:italic;}
.hb-acks .ok{display:block;margin-top:10px;font-family:'IBM Plex Mono',monospace;font-size:10px;color:var(--ok);font-weight:600;}
.hb-field input:disabled{background:var(--paper);color:var(--ink2);cursor:not-allowed;opacity:.5;}
.hb-banner{padding:14px 18px;margin-bottom:18px;border-left:3px solid;font-size:13px;line-height:1.5;}
.hb-banner.stop{background:var(--hb-red-20);border-color:var(--stop);color:#7A1E18;}.hb-banner.ok{background:#D4DFEA;border-color:var(--ok);color:#1F3D54;}
/* per-product flag banners — replace plain text rows with subtle inline alerts */
.hb-fbanner{margin:8px 16px;padding:9px 11px;font-size:11.5px;line-height:1.4;display:flex;gap:9px;align-items:flex-start;}
.hb-fbanner .ic{flex-shrink:0;font-size:13px;line-height:1.1;margin-top:1px;}
.hb-fbanner .lab{font-family:'IBM Plex Mono',monospace;font-size:9.5px;text-transform:uppercase;letter-spacing:var(--ls-chrome);margin-right:6px;font-weight:600;display:inline-block;}
.hb-fbanner.block{background:#FBF1E8;border-left:3px solid var(--warn);color:#6B3D14;}
.hb-fbanner.assume{background:#F4EAD4;border-left:3px solid var(--accent-d);color:#5A3F0E;}
.hb-fbanner.info{background:#EFEEE7;border-left:3px solid var(--ink2);color:var(--ink2);}
/* compact Clone/Remove actions in the SKU header */
.hb-sku-act{display:inline-flex;gap:6px;margin-left:10px;}
.hb-sku-act button{background:transparent;border:1px solid var(--line);font-family:'IBM Plex Mono',monospace;font-size:9.5px;text-transform:uppercase;letter-spacing:var(--ls-chrome);padding:3px 7px;cursor:pointer;color:var(--ink2);}
.hb-sku-act button:hover{border-color:var(--ink);color:var(--ink);background:var(--white);}
.hb-sku-act button.del:hover{border-color:var(--stop);color:var(--stop);}
/* inline-editable spec cells */
.hb-kv.ed{align-items:center;}
.hb-kv.ed .v{position:relative;cursor:pointer;padding-right:16px;}
.hb-kv.ed .v:hover{color:var(--ink);}
.hb-kv.ed .v::after{content:"✎";position:absolute;right:0;top:50%;transform:translateY(-50%);font-size:10px;color:var(--ink2);opacity:0;transition:opacity .12s;}
.hb-kv.ed .v:hover::after{opacity:.55;}
.hb-kv.ed.editing{align-items:flex-start;}
.hb-kv.ed .v.saved{color:var(--ok);font-weight:600;}
.hb-kv.ed .v.saved::after{content:"✓ Saved";position:absolute;right:-4px;top:50%;transform:translateY(-50%);font-family:'IBM Plex Mono',monospace;font-size:9.5px;font-weight:600;color:var(--ok);opacity:1;animation:hbFade 1.6s forwards;letter-spacing:var(--ls-chrome);}
@keyframes hbFade{0%{opacity:1}65%{opacity:1}100%{opacity:0}}
.hb-kv-edit input,.hb-kv-edit select{padding:3px 6px;font-family:'IBM Plex Mono',monospace;font-size:12px;border:1px solid var(--ink);background:var(--white);color:var(--ink);width:100%;max-width:200px;}
.hb-size-edit{flex:1;min-width:0;display:flex;flex-direction:column;gap:6px;}
.hb-size-edit .row{display:flex;gap:6px;align-items:center;font-family:'IBM Plex Mono',monospace;font-size:11px;}
.hb-size-edit .row label{font-size:10px;text-transform:uppercase;letter-spacing:var(--ls-chrome);color:var(--ink2);min-width:14px;}
.hb-size-edit input{padding:4px 6px;font-family:'IBM Plex Mono',monospace;font-size:12px;border:1px solid var(--ink);background:var(--white);color:var(--ink);width:62px;}
.hb-size-edit .preview{font-size:10.5px;color:var(--ink2);}
.hb-size-edit .actions{display:flex;gap:6px;margin-top:2px;}
.hb-size-edit .actions button{font-family:'IBM Plex Mono',monospace;font-size:10px;text-transform:uppercase;letter-spacing:var(--ls-chrome);padding:4px 10px;border:1px solid var(--line);background:var(--paper2);cursor:pointer;color:var(--ink);}
.hb-size-edit .actions button.primary{background:var(--ink);color:var(--paper2);border-color:var(--ink);}
.hb-tag{font-family:'IBM Plex Mono',monospace;font-size:9.5px;text-transform:uppercase;letter-spacing:var(--ls-label);padding:2px 6px;background:var(--paper);border:1px solid var(--line);margin-left:6px;color:var(--ink2);}
.hb-modeswitch{display:flex;margin-bottom:20px;border:1px solid var(--ink);width:fit-content;}
.hb-modeswitch button{padding:9px 18px;background:var(--white);border:none;border-right:1px solid var(--line);font-family:'IBM Plex Mono',monospace;font-size:11px;text-transform:uppercase;letter-spacing:var(--ls-label);cursor:pointer;color:var(--ink2);}
.hb-modeswitch button:last-child{border-right:none;}.hb-modeswitch button.on{background:var(--ink);color:var(--paper2);}
.hb-email{background:var(--white);border:1px solid var(--line);max-width:680px;}
.hb-email-head{padding:14px 20px;border-bottom:1px solid var(--line);background:var(--paper2);font-size:12.5px;}
.hb-email-head .er{display:flex;gap:10px;padding:2px 0;}.hb-email-head .er .k{font-family:'IBM Plex Mono',monospace;font-size:10px;text-transform:uppercase;letter-spacing:var(--ls-chrome);color:var(--ink2);min-width:54px;}
.hb-email-body{padding:24px 26px;font-size:14px;line-height:1.6;}
.hb-sendbar{display:flex;align-items:center;justify-content:space-between;gap:14px;background:var(--paper2);border:1px solid var(--line);padding:14px 18px;margin-bottom:18px;}
.hb-sent{background:#D4DFEA;border:1px solid var(--ok);color:#1F3D54;padding:12px 16px;font-size:13px;margin-bottom:18px;display:flex;gap:10px;}
/* Customer-facing surfaces (Customer Quote + Install Portal) ride on Paper — the
   brand "warm reading" ground (Mode 4-public). Rep surfaces stay White. (P-BRAND1) */
.hb-doc{background:var(--hb-paper);border:1px solid var(--line);max-width:720px;box-shadow:0 8px 30px rgba(13,35,64,.10);}
.hb-doc-band{background:var(--ink);color:var(--paper2);padding:16px 28px;font-family:'IBM Plex Mono',monospace;font-size:10.5px;letter-spacing:var(--ls-supertitle);text-transform:uppercase;display:flex;justify-content:space-between;align-items:center;}.hb-doc-band b{color:var(--accent);}
.hb-doc-head{padding:24px 28px 20px;border-bottom:2px solid var(--ink);}
.hb-doc-head .pt{font-size:11px;text-transform:uppercase;letter-spacing:var(--hb-ls-eyebrow);color:var(--hb-pacific);font-family:var(--hb-font-sans);font-weight:600;}
.hb-doc-head h2{font-size:24px;font-weight:800;margin:6px 0 2px;letter-spacing:-.02em;}.hb-doc-head .meta{font-size:12px;color:var(--ink2);margin-top:8px;}
.hb-doc-s{padding:20px 28px;border-bottom:1px solid var(--line);}.hb-doc-s:last-of-type{border-bottom:none;}
/* Signature opener: Pacific eyebrow + 40px×2px navy rule below it (stacked). */
.hb-doc-s h3{font-size:11px;text-transform:uppercase;letter-spacing:var(--hb-ls-eyebrow);color:var(--hb-pacific);font-weight:600;margin:0 0 16px;display:flex;flex-direction:column;align-items:flex-start;gap:8px;}.hb-doc-s h3:before{content:"";width:40px;height:2px;background:var(--hb-navy);order:2;}
.hb-note{background:var(--paper2);border-left:3px solid var(--accent);padding:14px 18px;font-size:13px;line-height:1.55;color:var(--ink2);font-style:italic;}
.hb-step-block{border:1px solid var(--line);margin-bottom:10px;}
.hb-step-block .sh{display:flex;gap:12px;align-items:baseline;padding:11px 14px;background:var(--paper2);border-bottom:1px solid var(--line2);}
.hb-step-block .sn{font-family:'IBM Plex Mono',monospace;font-weight:600;font-size:12px;color:var(--ink);background:var(--accent);padding:2px 8px;}
.hb-step-block .st{font-weight:600;font-size:13.5px;flex:1;}.hb-step-block .so{font-family:'IBM Plex Mono',monospace;font-size:10px;text-transform:uppercase;letter-spacing:var(--ls-chrome);color:var(--ink2);}
.hb-step-block .sb{padding:12px 14px;}.hb-step-block .sb ul{margin:0;padding-left:18px;font-size:12.5px;line-height:1.6;color:var(--ink2);}
.hb-step-block .sl{font-family:'IBM Plex Mono',monospace;font-size:10px;color:var(--accent-d);text-transform:uppercase;letter-spacing:var(--ls-chrome);margin-bottom:8px;}
.hb-warn{background:#FBF1E8;border-left:3px solid var(--warn);padding:9px 12px;font-size:11.5px;color:#7A3A1C;margin-top:10px;line-height:1.45;}
.hb-gen{font-size:12.5px;line-height:1.55;color:var(--ink2);margin-bottom:14px;}.hb-gen b{color:var(--ink);font-size:12px;text-transform:uppercase;letter-spacing:var(--ls-chrome);font-family:'IBM Plex Mono',monospace;display:block;margin-bottom:3px;}
.hb-approve{background:var(--ink);color:var(--paper2);padding:22px 28px;text-align:center;}.hb-approve p{font-size:13px;color:#B8C2CC;margin:0 0 16px;line-height:1.5;}
.hb-approve-btn{background:var(--stop);color:#fff;border:none;min-height:44px;padding:15px 40px;font-family:'IBM Plex Mono',monospace;font-size:13px;font-weight:600;text-transform:uppercase;letter-spacing:var(--ls-label);cursor:pointer;}.hb-approve-btn:hover{background:#B82A22;color:#fff;}
.hb-approve-btn:disabled{background:#3A4654;color:#8A98A6;cursor:not-allowed;}
.hb-approve-btn:disabled:hover{background:#3A4654;color:#8A98A6;}
.hb-approve-lock{margin-top:12px;font-family:'IBM Plex Mono',monospace;font-size:10.5px;text-transform:uppercase;letter-spacing:var(--ls-label);color:#8A98A6;line-height:1.5;}
/* per-line item cards in the customer quote */
.hb-qitem{border:1px solid var(--line);background:var(--white);margin-bottom:14px;transition:all .15s;}
.hb-qitem.approved{border-color:var(--ok);background:#EEF3F7;}
.hb-qitem.hold{opacity:.55;background:var(--paper2);}
.hb-qitem-h{padding:13px 16px;border-bottom:1px solid var(--line2);display:flex;align-items:center;flex-wrap:wrap;gap:8px;}
.hb-qitem-h .nm{font-weight:600;font-size:14px;}
.hb-qitem-h .tag{font-family:'IBM Plex Mono',monospace;font-size:9.5px;text-transform:uppercase;letter-spacing:var(--ls-chrome);color:var(--ink2);padding:2px 6px;border:1px solid var(--line);background:var(--paper);}
.hb-qitem-b{padding:12px 16px;font-size:12.5px;color:var(--ink2);line-height:1.55;}
.hb-qitem-b div{padding:3px 0;display:flex;gap:10px;}
.hb-qitem-b .k{font-family:'IBM Plex Mono',monospace;font-size:9.5px;text-transform:uppercase;letter-spacing:var(--ls-chrome);color:var(--ink2);min-width:96px;flex-shrink:0;padding-top:1px;}
.hb-qitem-b .v{color:var(--ink);font-weight:500;}
.hb-qitem-actions{display:flex;gap:8px;padding:11px 16px;background:var(--paper2);border-top:1px solid var(--line2);flex-wrap:wrap;}
.hb-qitem-actions button{flex:1 1 0;min-width:0;font-family:'IBM Plex Mono',monospace;font-size:10.5px;text-transform:uppercase;letter-spacing:var(--ls-chrome);padding:8px 10px;border:1px solid var(--line);background:var(--white);cursor:pointer;color:var(--ink2);transition:all .12s;}
.hb-qitem-actions button:hover{border-color:var(--ink);color:var(--ink);}
.hb-qitem-actions button.approve.on{background:var(--ok);color:#fff;border-color:var(--ok);}
.hb-qitem-actions button.comment.on{background:var(--accent);color:var(--ink);border-color:var(--accent);}
.hb-qitem-actions button.hold.on{background:var(--ink2);color:#fff;border-color:var(--ink2);}
.hb-qitem-status{display:inline-block;padding:2px 7px;font-family:'IBM Plex Mono',monospace;font-size:9.5px;text-transform:uppercase;letter-spacing:var(--ls-chrome);font-weight:600;margin-left:auto;}
.hb-qitem-status.approved{background:var(--ok);color:#fff;}
.hb-qitem-status.hold{background:var(--ink2);color:#fff;}
.hb-qitem-comment{padding:11px 16px;background:#FFFDF2;border-top:1px solid #ECE6D2;}
.hb-qitem-comment .lbl{display:block;font-family:'IBM Plex Mono',monospace;font-size:9.5px;text-transform:uppercase;letter-spacing:var(--ls-chrome);color:var(--accent-d);margin-bottom:6px;}
.hb-qitem-comment textarea{width:100%;min-height:60px;padding:8px 10px;font-family:inherit;font-size:12.5px;border:1px solid var(--line);background:var(--white);color:var(--ink);resize:vertical;box-sizing:border-box;}
/* operational acknowledgements above master approve */
.hb-opsacks{padding:18px 28px;background:var(--paper2);border-top:1px solid var(--line);}
.hb-opsacks-h{font-family:'IBM Plex Mono',monospace;font-size:10.5px;text-transform:uppercase;letter-spacing:var(--ls-label);color:var(--ink);font-weight:600;margin-bottom:10px;}
.hb-opsacks label{display:flex;gap:10px;align-items:flex-start;padding:8px 0;cursor:pointer;font-size:12.5px;line-height:1.45;color:var(--ink);}
.hb-opsacks label + label{border-top:1px dotted var(--line2);}
.hb-opsacks input[type=checkbox]{flex-shrink:0;margin-top:2px;width:14px;height:14px;cursor:pointer;accent-color:var(--ok);}
.hb-approved{background:var(--ok);color:#fff;padding:24px 28px;text-align:center;}.hb-approved .big{font-size:18px;font-weight:700;margin-bottom:6px;}.hb-approved .sm{font-size:12.5px;opacity:.9;font-family:'IBM Plex Mono',monospace;}
.hb-disclose{border-top:1px solid var(--line2);}
.hb-disclose-h{width:100%;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:16px 28px;background:none;border:none;cursor:pointer;text-align:left;font-family:inherit;}
.hb-disclose-h:hover{background:var(--paper2);}
.hb-disclose-h .t{font-size:13px;font-weight:600;color:var(--ink);}
.hb-disclose-h .t span{display:block;font-size:11.5px;font-weight:400;color:var(--ink2);margin-top:2px;}
.hb-disclose-h .chev{font-family:'IBM Plex Mono',monospace;font-size:11px;color:var(--ink2);flex-shrink:0;}
.hb-disclose-b{padding:0 28px 22px;}
.hb-quotetbl{width:100%;border-collapse:collapse;font-size:13px;}.hb-quotetbl td,.hb-quotetbl th{text-align:left;padding:9px 10px;border-bottom:1px solid var(--line2);}
.hb-quotetbl th{font-family:'IBM Plex Mono',monospace;font-size:10px;text-transform:uppercase;letter-spacing:var(--ls-chrome);color:var(--ink2);font-weight:500;}.hb-quotetbl .pr{font-family:'IBM Plex Mono',monospace;color:var(--ink2);}
.hb-overlay{position:fixed;inset:0;background:rgba(21,33,46,.55);display:flex;align-items:center;justify-content:center;padding:24px;z-index:50;}
.hb-modal{background:var(--white);max-width:440px;width:100%;border-top:3px solid var(--accent);box-shadow:0 20px 60px rgba(0,0,0,.3);}
.hb-modal-h{padding:16px 20px;border-bottom:1px solid var(--line);display:flex;justify-content:space-between;align-items:center;}
.hb-modal-h .kbn{font-weight:600;font-size:15px;}.hb-modal-h .kbt{font-family:'IBM Plex Mono',monospace;font-size:9.5px;text-transform:uppercase;letter-spacing:var(--ls-label);color:var(--accent-d);display:block;margin-bottom:3px;}
.hb-modal-x{background:none;border:none;font-size:20px;cursor:pointer;color:var(--ink2);line-height:1;}
.hb-modal-b{padding:18px 20px;font-size:13.5px;line-height:1.6;color:var(--ink2);}
.hb-modal-id{font-family:'IBM Plex Mono',monospace;font-size:10.5px;color:var(--ink2);background:var(--paper2);padding:8px 12px;margin-top:14px;border-left:2px solid var(--line);}
`;

/* --------------------------------- helpers --------------------------------- */
const STAGES = ["Customer", "Job", "Products", "Review", "Quote"];
function dimInches(ft, inch) { return (parseFloat(ft) || 0) * 12 + (parseFloat(inch) || 0); }
function computeSqft(d, qty) {
  if (!d) return null;
  const wi = dimInches(d.w_ft, d.w_in), hi = dimInches(d.h_ft, d.h_in);
  if (!wi || !hi) return null;
  const q = parseInt(qty) || 1;
  return Math.round((wi * hi / 144) * q * 10) / 10;
}
function fmtFtIn(ft, inch) {
  const f = parseInt(ft) || 0, n = parseFloat(inch) || 0;
  if (f && n) return `${f}'${n}"`; if (f) return `${f}'`; if (n) return `${n}"`; return null;
}
function inToFtIn(inches) {
  const total = parseFloat(inches) || 0;
  if (!total) return null;
  const ft = Math.floor(total / 12);
  const rem = Math.round((total - ft * 12) * 10) / 10;
  if (ft && rem) return `${ft}'${rem}"`;
  if (ft) return `${ft}'`;
  return `${rem}"`;
}
function dimLabel(d, qty) {
  if (!d) return null;
  const q = qty != null ? qty : "";
  const qtyTxt = q ? `${q} pc` : "";
  const w = inToFtIn(d.w_in), h = inToFtIn(d.h_in);
  if (d.mode === "measured") {
    const sqft = computeSqft(d, qty);
    const dim = w && h ? `${w} × ${h}` : "dims pending";
    return [dim, qtyTxt, sqft != null ? `≈${sqft} sqft` : ""].filter(Boolean).join(" · ");
  }
  if (d.mode === "survey") {
    const sqft = computeSqft(d, qty);
    const dim = w && h ? `~${w} × ${h}` : "size TBD";
    return [dim, qtyTxt, sqft != null ? `≈${sqft} sqft` : "", "survey pending"].filter(Boolean).join(" · ");
  }
  return null;
}
function qtyTotal(a) { return (parseInt(a?._originals) || 0) + (parseInt(a?._copies) || 0); }

/* ---- data-informed defaults ---- */
// derive who installs from the job-level fulfillment choice (so we don't re-ask per part)
function deriveInstall(delivery) {
  if (delivery === "We install on-site") return "honblue";
  if (delivery === "Will-call (pickup)" || delivery === "Delivery — O'ahu" || delivery === "Neighbor Island") return "customer";
  return null; // "Not sure yet" or unset → ask per part
}
// preliminary guess of indoor/outdoor + wallcovering segment from the customer's industry
function guessIO(industry) {
  const interior = ["Professional Services (office)", "Healthcare / Medical", "Education", "Nonprofit / Government"];
  const exterior = ["Retail / Storefront", "Restaurant / F&B", "Real Estate", "Construction / Trades"];
  if (interior.includes(industry)) return "in";
  if (exterior.includes(industry)) return "out";
  return null;
}
function guessSegment(industry) {
  if (industry === "Hospitality / Hotel" || industry === "Restaurant / F&B") return "hospitality";
  if (industry === "Healthcare / Medical") return "healthcare";
  if (!industry || industry === "Agency / Marketing" || industry === "Other") return null;
  return "other";
}
const isAgency = (ind) => ind === "Agency / Marketing";

// P1-G: map the intake's free-text industry labels (CONFIG.industries) to KB
// industry entry IDs (lfg-knowledge-base/industries/*). null → no KB industry,
// so the recognized-program picker hides. "Nonprofit / Government" maps to
// nonprofit-education (the KB splits gov't into its own entry; nonprofit leads here).
const INDUSTRY_LABEL_TO_KB_ID = {
  "Restaurant / F&B": "hospitality",
  "Retail / Storefront": "retail",
  "Hospitality / Hotel": "hospitality",
  "Professional Services (office)": "corporate",
  "Healthcare / Medical": "healthcare",
  "Real Estate": "aec",
  "Construction / Trades": "aec",
  "Education": "nonprofit-education",
  "Nonprofit / Government": "nonprofit-education",
  "Agency / Marketing": "agencies",
  "Other": null,
};

// P1-E legacy: multi-property hospitality stub. Statewide consistency across properties
// is the defining hospitality requirement (KB industries/hospitality.md). Real properties
// would come from the CRM; until then, hospitality customers get two example properties
// (one O'ahu, one Maui) so the F-1 property picker + neighbor-island delivery default work.
function hospitalityProperties(industryLabel) {
  if (INDUSTRY_LABEL_TO_KB_ID[industryLabel] !== "hospitality") return [];
  return [
    { label: "Marriott Waikiki", street: "2375 Kalia Rd", city: "Honolulu", stateZip: "HI 96815" },
    { label: "Marriott Maui", street: "100 Nohea Kai Dr", city: "Lahaina", stateZip: "HI 96761" },
  ];
}

// KB use-case display_names carry a parenthetical gloss; chips show the lead phrase.
function shortUseCaseLabel(displayName) {
  return String(displayName || "").replace(/\s*\(.*$/, "").trim();
}
function prettyId(id) {
  return String(id || "").replace(/-/g, " ").replace(/\b\w/g, (m) => m.toUpperCase());
}

// P1-G: KB-driven "recognized program" picker, keyed off the customer's industry.
// Reads industry.typical_use_cases[] then resolves each use-case display_name.
// Renders nothing when no industry is set in Stage 1 (or it doesn't map to the KB).
function UseCaseProgramPicker({ industryLabel, job, setJob }) {
  const industryId = Object.prototype.hasOwnProperty.call(INDUSTRY_LABEL_TO_KB_ID, industryLabel)
    ? INDUSTRY_LABEL_TO_KB_ID[industryLabel]
    : null;
  const [showAll, setShowAll] = useState(false);
  const [otherOpen, setOtherOpen] = useState(job.useCaseId === "other");
  const [timedOut, setTimedOut] = useState(false); // Bug 4: 5s fallback to static options

  const industryQ = useQuery({
    queryKey: queryKeys.entry("industry", industryId || "none"),
    queryFn: () => fetchEntry("industry", industryId),
    enabled: !!industryId,
  });

  const useCaseIds = industryQ.data?.frontmatter?.typical_use_cases || [];
  const ucQueries = useQueries({
    queries: useCaseIds.map((id) => ({
      queryKey: queryKeys.entry("useCase", id),
      queryFn: () => fetchEntry("useCase", id),
    })),
  });

  const loading = !!industryId && industryQ.isLoading;
  // Bug 4: after 5s of loading, fall back to the static options (query keeps resolving in
  // the background; real pills replace the fallback if/when it lands).
  useEffect(() => {
    if (!loading) { setTimedOut(false); return; }
    const t = setTimeout(() => setTimedOut(true), 5000);
    return () => clearTimeout(t);
  }, [loading]);
  // Bug 4: report loading up so the parent can disable NEXT (cleared once we time out — the
  // rep can continue with the static options).
  useEffect(() => {
    const v = loading && !timedOut;
    setJob((j) => (j._programsLoading === v ? j : { ...j, _programsLoading: v }));
  }, [loading, timedOut, setJob]);

  if (!industryId) return null; // no industry set in Stage 1 → hide the entire section

  const useCases = useCaseIds.map((id, i) => ({
    id,
    label: shortUseCaseLabel(ucQueries[i]?.data?.displayName) || prettyId(id),
  }));
  const VISIBLE = 5;
  const shown = showAll ? useCases : useCases.slice(0, VISIBLE);
  const hiddenCount = useCases.length - VISIBLE;

  const pick = (id) => {
    if (id === "other") { setOtherOpen(true); setJob({ ...job, useCaseId: "other" }); return; }
    setOtherOpen(false);
    const next = job.useCaseId === id ? "" : id;
    setJob({ ...job, useCaseId: next, useCaseOther: "" });
  };

  // Selected chips use the shared pill-selected tokens (dark fill + amber accent +
  // off-white) so the selection is unmistakable at a glance (P-DS1 Part 5).
  const chipStyle = (active) => ({
    border: `1px solid ${active ? "var(--pill-selected-bg)" : "var(--line)"}`,
    background: active ? "var(--pill-selected-bg)" : "var(--paper2)",
    color: active ? "var(--pill-selected-text)" : "var(--ink2)",
    fontWeight: active ? 600 : 400,
    boxShadow: active ? "0 2px 0 var(--pill-selected-border)" : "none",
    borderRadius: 999,
    padding: "6px 13px",
    fontSize: 12.5,
    cursor: "pointer",
    lineHeight: 1.2,
  });

  return (
    <div style={{ margin: "6px 0 14px" }}>
      <label style={{ display: "block", fontSize: 11, textTransform: "uppercase", letterSpacing: "var(--ls-label)", color: "var(--ink2)", marginBottom: 8 }}>
        Is this part of a recognized program?
        <HoverHelp>KB-driven from the customer's industry ({industryLabel}) — these are the programs / buying occasions HONBLUE recognizes for this segment. Optional; pick one if this job is part of one.</HoverHelp>
      </label>
      {industryQ.isError && <p className="hb-mono" style={{ fontSize: 11, color: "var(--accent-d, #b00)", margin: "0 0 8px" }}>Couldn't load programs for this industry.</p>}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
        {/* Bug 4: skeleton pills while loading (pre-timeout); same size as real pills, no layout jump. */}
        {loading && !timedOut && [0, 1, 2, 3].map((i) => <span key={"sk" + i} className="pill-skeleton" style={{ width: [120, 96, 140, 104][i] }} />)}
        {shown.map((uc) => (
          <button key={uc.id} type="button" onClick={() => pick(uc.id)} style={chipStyle(job.useCaseId === uc.id)}>{uc.label}</button>
        ))}
        {hiddenCount > 0 && !showAll && (
          <button type="button" onClick={() => setShowAll(true)} style={{ ...chipStyle(false), borderStyle: "dashed" }}>Show more ({hiddenCount})</button>
        )}
        {showAll && useCases.length > VISIBLE && (
          <button type="button" onClick={() => setShowAll(false)} style={{ ...chipStyle(false), borderStyle: "dashed" }}>Show fewer</button>
        )}
        <button type="button" onClick={() => pick("standalone")} style={chipStyle(job.useCaseId === "standalone")}>None of these / Standalone</button>
        <button type="button" onClick={() => pick("other")} style={chipStyle(job.useCaseId === "other")}>Other (describe)</button>
      </div>
      {/* Bug 4: 5s timeout fallback note — static options remain usable; pills appear if the fetch lands later. */}
      {loading && timedOut && <p className="hb-mono" style={{ fontSize: 11, color: "var(--ink2)", margin: "8px 0 0" }}>Couldn't load program suggestions — you can continue.</p>}
      {otherOpen && (
        <div className="hb-field" style={{ marginTop: 10, maxWidth: 460 }}>
          <input value={job.useCaseOther || ""} onChange={(e) => setJob({ ...job, useCaseId: "other", useCaseOther: e.target.value })} placeholder="Describe the program / project type" />
        </div>
      )}
    </div>
  );
}
// P4-A: KB-driven Stage 3 product picker. 13 L1 parent chips (multi-select; "All"
// deselects), a contextual curated row keyed off the job's use-case or the customer's
// industry, and alias-aware search — all sourced from the P7-A KB API (/api/kb/all +
// industry/use-case entries). Tooltips show each product's tooltipBlurb (first body
// paragraph). Selecting a tile calls onPick(kbId); the "+ Custom" tile calls onCustom().
function ProductPicker({ job, customer, search, setSearch, searchRef, onPick, onCustom }) {
  const [l1, setL1] = useState(() => new Set());
  const [showAll, setShowAll] = useState(false);

  const allQ = useQuery({ queryKey: queryKeys.all(), queryFn: fetchAll });

  // Contextual source: a real use-case id wins; else the customer's mapped KB industry.
  const ucId = job.useCaseId && !["standalone", "other"].includes(job.useCaseId) ? job.useCaseId : null;
  const industryKbId = Object.prototype.hasOwnProperty.call(INDUSTRY_LABEL_TO_KB_ID, customer.industry)
    ? INDUSTRY_LABEL_TO_KB_ID[customer.industry]
    : null;
  const ctxType = ucId ? "useCase" : (industryKbId ? "industry" : null);
  const ctxId = ucId || industryKbId;
  const ctxQ = useQuery({
    queryKey: queryKeys.entry(ctxType || "none", ctxId || "none"),
    queryFn: () => fetchEntry(ctxType, ctxId),
    enabled: !!ctxType,
  });

  const products = useMemo(() => {
    const entries = (allQ.data?.entries || []).filter((e) => e.entryType === "product");
    return entries
      .map((e) => ({
        id: e.id,
        label: e.displayName,
        parent: e.frontmatter?.product_type?.parent,
        aliases: (e.frontmatter?.aliases || []).map(String),
        blurb: e.tooltipBlurb || "",
        icon: (PRODUCT_META[kbIdToAppKey(e.id)] || {}).icon || "📦",
      }))
      .sort((a, b) => a.label.localeCompare(b.label));
  }, [allQ.data]);
  const byId = useMemo(() => Object.fromEntries(products.map((p) => [p.id, p])), [products]);

  const q = search.trim().toLowerCase();
  const searchMatch = (p) => p.label.toLowerCase().includes(q) || p.aliases.some((a) => a.toLowerCase().includes(q));
  const matchedAlias = (p) => (q && !p.label.toLowerCase().includes(q) ? p.aliases.find((a) => a.toLowerCase().includes(q)) : null);

  const ctxIds = ctxQ.data?.frontmatter?.typical_products || [];
  const ctxProducts = ctxIds.map((id) => byId[id]).filter(Boolean);
  const ctxLabel = (ctxQ.data?.displayName || "").replace(/\s*\(.*$/, "").trim();
  const ctxActive = !!ctxType && ctxProducts.length > 0 && !showAll && !q && l1.size === 0;

  // Active grid: search overrides everything; then L1 filter; then curated contextual; else all 40.
  let grid, heading = null;
  if (q) grid = products.filter(searchMatch);
  else if (l1.size > 0) grid = products.filter((p) => l1.has(p.parent));
  else if (ctxActive) { grid = ctxProducts; heading = ctxType === "useCase" ? `For your ${ctxLabel}:` : `For ${ctxLabel}:`; }
  else grid = products;

  const toggleL1 = (id) => {
    setShowAll(true);
    setL1((s) => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n; });
  };
  const clearL1 = () => { setL1(new Set()); };
  const l1Count = (id) => products.filter((p) => p.parent === id && (!q || searchMatch(p))).length;

  return (
    <div className="hb-prodhub">
      <div className="hb-prodhub-search">
        <span className="ic">🔍</span>
        <input
          ref={searchRef}
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && grid.length === 1) { e.preventDefault(); onPick(grid[0].id, grid[0].label); }
            if (e.key === "Escape") { setSearch(""); e.currentTarget.blur(); }
          }}
          placeholder="Type to search products by name or customer term (e.g. “car wrap”, “sintra”)…"
          aria-label="Search products"
        />
        <span className="kb">⌘ /</span>
      </div>

      {/* 13 KB L1 parent categories — multi-select; "All" deselects. */}
      <div className="hb-prodhub-cats">
        <button type="button" className={l1.size === 0 ? "on" : ""} onClick={clearL1}>
          All<span className="count">{q ? products.filter(searchMatch).length : products.length}</span>
        </button>
        {PRODUCT_PARENTS.map((c) => (
          <button key={c.id} type="button" className={l1.has(c.id) ? "on" : ""} onClick={() => toggleL1(c.id)}>
            {c.label}<span className="count">{l1Count(c.id)}</span>
          </button>
        ))}
      </div>

      {/* Custom / specialist consult — escape hatch (always above the grid). */}
      <button type="button" className="hb-prodhub-tile custom solo-row" onClick={onCustom}>
        <span className="icn">✨</span>
        <span className="lab">+ Custom / Specialist Consult<small>doesn't fit any of the above? flag for specialist scoping</small></span>
        <span className="pop">For bespoke, complex, or one-off projects. Flags the job for a specialist to scope and quote (tagged custom_complex) — covers the work the standard products won't.</span>
      </button>

      {allQ.isLoading && <div className="hb-prodhub-empty">Loading products…</div>}
      {allQ.isError && <div className="hb-prodhub-empty">Couldn't load the product catalog. <button type="button" onClick={() => allQ.refetch()}>Retry</button></div>}

      {!allQ.isLoading && !allQ.isError && (
        <>
          {heading && (
            <div className="hb-mono" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, fontSize: 11, textTransform: "uppercase", letterSpacing: ".06em", color: "var(--ink2)", margin: "2px 0 10px" }}>
              <span style={{ color: "var(--ink)", fontWeight: 600 }}>{heading}</span>
              <button type="button" className="hb-btn ghost sm" onClick={() => setShowAll(true)}>Show all {products.length} products →</button>
            </div>
          )}
          {grid.length === 0 ? (
            <div className="hb-prodhub-empty">
              No matches. <button type="button" onClick={() => { setSearch(""); clearL1(); }}>Clear filters</button>
            </div>
          ) : (
            <>
              <div className="hb-prodhub-grid">
                {grid.map((p) => {
                  const ma = matchedAlias(p);
                  return (
                    <button key={p.id} type="button" className={"hb-prodhub-tile" + (grid.length === 1 && q ? " solo" : "")} onClick={() => onPick(p.id, p.label)}>
                      <span className="icn">{p.icon}</span>
                      <span className="lab">
                        {p.label}
                        {ma && <span className="matched" title="matched alias">→ {ma}</span>}
                      </span>
                      <span className="pop">{p.blurb || "—"}</span>
                    </button>
                  );
                })}
              </div>
              {grid.length === 1 && q && <div className="hb-prodhub-enter">↵ Enter to open {grid[0].label}</div>}
            </>
          )}
        </>
      )}
    </div>
  );
}

// any part in rush territory? (derived; replaces the old manual flag)
function jobHasRush(products) {
  return products.some((p) => { const tl = partTimeline(p.product, p.answers); return tl && tl.feasible && tl.tier.pct > 0; });
}
function jobHasInfeasible(products) {
  return products.some((p) => { const tl = partTimeline(p.product, p.answers); return tl && !tl.feasible; });
}
// Pick the most binding timeline across products (infeasible first, then highest rush %). Used for the job-level Review timeline.
function jobLevelTimeline(products) {
  const tls = products.map((p) => partTimeline(p.product, p.answers)).filter(Boolean);
  if (!tls.length) return null;
  const sorted = [...tls].sort((a, b) => {
    if (a.feasible !== b.feasible) return a.feasible ? 1 : -1;
    return b.tier.pct - a.tier.pct;
  });
  return sorted[0];
}

/* ---- flag taxonomy collapsed to 3 levels ---- */
// block  = must be resolved (survey / customer confirmation / specialist)
// assume = a sensible assumption we made; confirm later
// info   = FYI, no action
function flagLevel(type) {
  if (type === "survey" || type === "confirm" || type === "stop") return "block";
  if (type === "def" || type === "proxy" || type === "range") return "assume";
  return "info";
}
const FLAG_META = {
  block: { label: "needs resolution", color: "var(--stop)", dot: "stop" },
  assume: { label: "assumed", color: "var(--accent-d)", dot: "def" },
  info: { label: "fyi", color: "var(--ink2)", dot: "info" },
};

/* ---- timeline math (business days; no holidays in the POC) ---- */
function isWeekend(d) { const g = d.getDay(); return g === 0 || g === 6; }
function addBiz(date, n) { const d = new Date(date); const step = n >= 0 ? 1 : -1; let c = Math.abs(n); while (c > 0) { d.setDate(d.getDate() + step); if (!isWeekend(d)) c--; } return d; }
function bizBetween(a, b) { if (b <= a) return 0; const d = new Date(a); let c = 0; while (d < b) { d.setDate(d.getDate() + 1); if (!isWeekend(d)) c++; } return c; }
function fmtDate(d) { return d ? d.toLocaleDateString(undefined, { month: "short", day: "numeric" }) : "—"; }
function mockCapacity(due) { // illustrative only — deterministic pseudo "press load" for the due week
  if (!due) return null; const wk = Math.floor(due.getTime() / (7 * 864e5));
  return Math.round(45 + Math.abs(Math.sin(wk * 1.7)) * 50); // 45–95%
}
function partTimeline(product, answers) {
  const lt = CONFIG.leadTimes[product]; if (!lt || !answers?._partDue) return null;
  const due = new Date(answers._partDue + "T00:00:00"); if (isNaN(due)) return null;
  const survey = answers.dimensions?.mode === "survey";
  const design = answers._partArtwork === "needs_design";
  const extra = (survey ? CONFIG.surveyBuffer : 0) + (design ? CONFIG.designBuffer : 0);
  const needed = lt.proof + lt.production + lt.install + extra;
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const available = bizBetween(today, due);
  const proofBy = addBiz(due, -(lt.production + lt.install));
  const approveBy = addBiz(due, -needed);
  const shortfall = needed - available;
  let tier;
  if (shortfall <= 0) tier = CONFIG.rushTiers[0];
  else tier = CONFIG.rushTiers.find((t) => t.maxShortfall > 0 && shortfall <= t.maxShortfall) || CONFIG.rushImpossible;
  const feasible = tier !== CONFIG.rushImpossible;
  return { lt, due, needed, available, proofBy, approveBy, shortfall, tier, feasible, survey, design, extra, capacity: mockCapacity(due) };
}

/* ------------------------------ the component ------------------------------ */
export default function App() {
  const [stage, setStage] = useState(0);
  const [customer, setCustomer] = useState({ existing: null, name: "", contactName: "", email: "", phone: "", industry: "", onboarding: true, contacts: [], properties: [] });
  // delivery kept as a (now-unused) blank default — the delivery method field moved to per-product in P1-F.
  // useCaseId / useCaseOther: KB-driven "recognized program" picker (P1-G). mode toggle lives in the existing `mode` state below.
  const [job, setJob] = useState({ targetDate: "", dateMode: "flexible", delivery: "", project: "", projectName: "", budget: "", name: "", so: "", useCaseId: "", useCaseOther: "" });
  const [projOpen, setProjOpen] = useState(false); // collapsed "larger renovation / capital project" accordion (P1-G)
  const [navConfirm, setNavConfirm] = useState(null); // D-1: { to } pending back-nav confirmation
  const [products, setProducts] = useState([]);
  const [selProd, setSelProd] = useState(null);   // which product family is being specced
  const [draft, setDraft] = useState(null);        // { answers, flags }
  const [dueEdit, setDueEdit] = useState(false);   // per-part: rep clicked "Change for this item"
  const [specDrawerOpen, setSpecDrawerOpen] = useState(false); // P1-A: Live Spec bottom-drawer (mobile <1024px)
  const [editingCell, setEditingCell] = useState(null);   // Review-stage inline edit: { sku, field } | null
  const [savedFlash, setSavedFlash] = useState(null);     // { sku, field } | null — shows "✓ Saved" briefly
  const [productSearch, setProductSearch] = useState("");
  const [productCategory, setProductCategory] = useState("All");
  const productSearchRef = useRef(null);
  const [quoteView, setQuoteView] = useState("rep");
  const [quoteRecipient, setQuoteRecipient] = useState(""); // G-1: selected send-to email
  const [emailSent, setEmailSent] = useState(false);
  const [customerApproved, setCustomerApproved] = useState(false);
  const [itemActions, setItemActions] = useState({});  // { [idx]: { status: "pending"|"approved"|"hold", comment, commentOpen } }
  const [operationalAcks, setOperationalAcks] = useState({ site: false, dryRun: false, terms: false, measure: false, substrate: false, structural: false, installConditional: false, siteSurveyWaived: false });
  // P-UX4: per-product customer risk acknowledgements (keys: survey_<i> / oos_<i>). Written
  // to state.quote.acknowledgements when the customer ticks them (Batch 5 Before-You-Send reads this).
  const [quote, setQuote] = useState({ acknowledgements: {}, preflightChecks: {} });
  const [showSendModal, setShowSendModal] = useState(false); // P13: unresolved-items confirm
  // P1-F legacy: KB fulfillment entries for the per-product delivery dropdown (display_names).
  const kbAllQ = useQuery({ queryKey: queryKeys.all(), queryFn: fetchAll });
  const fulfillmentOptions = useMemo(() => {
    const fromKb = (kbAllQ.data?.entries || []).filter((e) => e.entryType === "fulfillment").map((e) => ({ id: e.id, displayName: e.displayName }));
    const list = fromKb.length ? fromKb : FULFILLMENT_FALLBACK;
    return list.slice().sort((a, b) => FULFILLMENT_ORDER.indexOf(a.id) - FULFILLMENT_ORDER.indexOf(b.id));
  }, [kbAllQ.data]);
  function updateItemAction(idx, patch) {
    setItemActions((m) => ({ ...m, [idx]: { status: "pending", comment: "", commentOpen: false, ...m[idx], ...patch } }));
  }
  const [kbPopup, setKbPopup] = useState(null);    // material detail modal
  const [portal, setPortal] = useState({ slots: [], deliveryDate: "", entry: "", dayOfName: "", dayOfPhone: "", dayOfEmail: "", readiness: {}, seeded: false, submitted: false });
  const [mgrNotified, setMgrNotified] = useState(false);
  const [mode, setMode] = useState("spec");        // "spec" (full) | "scope" (discovery)
  const [scopeItems, setScopeItems] = useState([]); // rough captures in scope mode
  const [scopeDraft, setScopeDraft] = useState(null); // { product, qty, size, io, notes }
  const [pendingScope, setPendingScope] = useState([]); // scoped items promoted, awaiting full spec
  const [leadSaved, setLeadSaved] = useState(false);
  // ---- rep feedback (per-page) ----
  const [fb, setFb] = useState([]);
  const [fbOpen, setFbOpen] = useState(false);
  const [fbText, setFbText] = useState("");
  const [fbType, setFbType] = useState("suggestion");
  const [fbSaved, setFbSaved] = useState(false);
  const [fbList, setFbList] = useState(false);
  useEffect(() => { try { setFb(JSON.parse(localStorage.getItem("hb_feedback") || "[]")); } catch { /* in-memory only */ } }, []);
  useEffect(() => { if (!savedFlash) return; const t = setTimeout(() => setSavedFlash(null), 1600); return () => clearTimeout(t); }, [savedFlash]);
  useEffect(() => {
    const handler = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "/") {
        if (productSearchRef.current) { e.preventDefault(); productSearchRef.current.focus(); productSearchRef.current.select(); }
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);
  const pageLabel = useMemo(() => {
    if (stage === 0) return "Customer";
    if (stage === 1) return "Job setup";
    if (stage === 2) return mode === "scope" ? (scopeDraft ? `Scope: ${PRODUCTS[scopeDraft.product].label}` : "Scope capture") : (draft ? `Spec: ${PRODUCTS[selProd]?.label || ""}` : "Products");
    if (stage === 3) return mode === "scope" ? "Scoped lead" : "Review";
    if (stage === 4) return `Quote (${quoteView})`;
    return "App";
  }, [stage, mode, draft, selProd, scopeDraft, quoteView]);
  function submitFeedback() {
    if (!fbText.trim()) return;
    const entry = { page: pageLabel, type: fbType, text: fbText.trim(), ts: new Date().toISOString() };
    const next = [entry, ...fb];
    setFb(next);
    try { localStorage.setItem("hb_feedback", JSON.stringify(next)); } catch { /* in-memory only */ }
    if (FEEDBACK_ENDPOINT) { fetch(FEEDBACK_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(entry) }).catch(() => {}); }
    // Open the rep's default mail client with the feedback pre-filled to henry@honblue.com
    const subject = `HONBLUE Intake Feedback — ${fbType === "broken" ? "Something's wrong" : "Suggestion"} on ${pageLabel}`;
    const body = `Type: ${fbType}\nPage: ${pageLabel}\nTime: ${new Date(entry.ts).toLocaleString()}\n\n${entry.text}`;
    window.location.href = `mailto:henry@honblue.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setFbText(""); setFbSaved(true); setTimeout(() => setFbSaved(false), 1600);
  }
  function fbExportText() { return fb.map((e) => `[${e.type}] ${e.page} · ${new Date(e.ts).toLocaleString()}\n${e.text}`).join("\n\n----\n\n"); }
  function copyFeedback() { try { navigator.clipboard.writeText(fbExportText()); setFbSaved(true); setTimeout(() => setFbSaved(false), 1600); } catch { /* noop */ } }
  function downloadFeedback() {
    try {
      const blob = new Blob([fbExportText()], { type: "text/plain" });
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "honblue-intake-feedback.txt"; a.click(); URL.revokeObjectURL(a.href);
    } catch { /* noop */ }
  }
  function clearFeedback() { setFb([]); try { localStorage.removeItem("hb_feedback"); } catch { /* noop */ } }
  const [docOpen, setDocOpen] = useState({}); // customer-quote collapsible sections

  const flow = selProd && PRODUCTS[selProd] ? PRODUCTS[selProd].flow : null;

  // the interior/exterior question for this product, if it has one (window: exposure, wall: location_io, floor: io)
  const exposureQ = useMemo(() => {
    if (!flow) return null;
    const e = Object.entries(flow.questions).find(([id, q]) => q.upfront && q.type === "single" && (id === "exposure" || id === "location_io" || id === "io"));
    return e ? { id: e[0], ...e[1] } : null;
  }, [flow]);

  // dynamic (product-specific) questions = everything NOT marked upfront
  const visibleQs = useMemo(() => {
    if (!draft || !flow) return [];
    const ans = draft.answers;
    const installDerived = deriveInstall(job.delivery) !== null;
    return Object.entries(flow.questions)
      .filter(([id, q]) => !q.upfront)
      .filter(([id, q]) => !(id === "install" && installDerived)) // already known from fulfillment choice
      .filter(([id, q]) => !q.showIf || Object.entries(q.showIf).every(([k, vals]) => vals.includes(ans[k])))
      .sort((a, b) => a[1].order - b[1].order)
      .map(([id, q]) => ({ id, ...q }));
  }, [draft, flow, job.delivery]);

  // is the universal up-front "Basics" block complete?
  const basicsComplete = useMemo(() => {
    if (!draft) return false;
    const a = draft.answers, dm = a.dimensions;
    const qtyOk = qtyTotal(a) > 0;
    const measured = dm?.mode === "measured" && dimInches(dm.w_ft, dm.w_in) > 0 && dimInches(dm.h_ft, dm.h_in) > 0;
    // Self-survey acknowledgments are no longer a spec-time gate — they moved to quote approval.
    const dimOk = dm?.mode === "survey" || measured;
    // P-UX1: indoor/outdoor moved to "About this product"; files always has a default
    // (_filesState "send_link"). Basics gate is now qty + size.
    const filesOk = !!(a._filesState || "send_link");
    return qtyOk && dimOk && filesOk;
  }, [draft]);

  const activeIndex = useMemo(() => {
    if (!draft) return 0;
    for (let i = 0; i < visibleQs.length; i++) {
      const q = visibleQs[i], a = draft.answers[q.id];
      const resolved = a !== undefined && a !== "" && a !== "unknown";
      const proxyDone = draft.answers["__proxy_" + q.id];
      const multiDone = q.type === "multi" && (draft.answers["__mdone_" + q.id] || !draft.answers["_expand_" + q.id]);
      if (!(resolved || proxyDone || multiDone)) return i;
    }
    return visibleQs.length;
  }, [draft, visibleQs]);

  // ---- quick-scope (discovery) ----
  function addScopeItem() {
    if (!scopeDraft?.product) return;
    setScopeItems((s) => [...s, scopeDraft]);
    setScopeDraft(null);
  }
  // promote one scoped item into the full spec, carrying what we roughly know
  function promoteScopeItem(item) {
    const ans = { _partDue: job.targetDate || "", _originals: /^\d+$/.test(String(item.qty || "")) ? String(item.qty) : "1", _copies: "0", _partArtwork: "" };
    const inst = deriveInstall(job.delivery); if (inst) ans.install = inst;
    if (item.notes) ans._scopeNotes = item.notes;
    if (item.io === "in" || item.io === "out") {
      if (item.product === "window_graphic") { ans.exposure = item.io === "in" ? "interior" : "exterior"; }
      if (item.product === "wall_graphic") { ans.location_io = item.io === "in" ? "indoor" : "outdoor"; }
    } else {
      // fall back to the industry guess if no rough io captured
      const ind = customer.industry;
      if (!isAgency(ind)) {
        if (item.product === "wallpaper") { const sg = guessSegment(ind); if (sg) { ans.segment = sg; ans._guess_segment = true; } }
        if (item.product === "window_graphic") { const io = guessIO(ind); if (io) { ans.exposure = io === "in" ? "interior" : "exterior"; ans._guess_exposure = true; } }
        if (item.product === "wall_graphic") { const io = guessIO(ind); if (io) { ans.location_io = io === "in" ? "indoor" : "outdoor"; ans._guess_location_io = true; } }
      }
    }
    if (ans._originals && ans._originals !== "1") ans._qtySplit = false;
    setPendingScope((q) => q.filter((x) => x !== item));
    setSelProd(item.product); setDraft({ answers: ans, flags: [] }); setDueEdit(false);
  }
  function moveScopeToSpec() {
    setMode("spec"); setPendingScope(scopeItems); setScopeItems([]); setScopeDraft(null); setStage(2);
  }

  // P4-A: picker passes a KB product id. Route to its legacy spec flow when one exists;
  // otherwise (KB products with no flow yet — the service entries) fall back to the
  // specialist consult, prefilled with the product name.
  function pickKbProduct(kbId, label) {
    const appKey = kbIdToAppKey(kbId);
    if (PRODUCTS[appKey]) { startProduct(appKey); return; }
    startCustomProduct(label || "");
  }

  function startProduct(key) {
    // Bug 2: default ORIGINALS to 1 (not "") so QTY reads "1 pc (1 new + 0 reprint)" on mount
    // and the basics gate is satisfied without the rep touching the qty fields.
    const ans = { _partDue: job.targetDate || "", _originals: "1", _copies: "0", _partArtwork: "" };
    // who installs is often already known from the job's fulfillment choice — pre-fill it
    const inst = deriveInstall(job.delivery);
    if (inst) ans.install = inst;
    // preliminary guesses from the customer's industry (skip for agencies — they serve varied clients)
    const ind = customer.industry;
    if (!isAgency(ind)) {
      if (key === "wallpaper") { const s = guessSegment(ind); if (s) { ans.segment = s; ans._guess_segment = true; } }
      if (key === "window_graphic") { const io = guessIO(ind); if (io) { ans.exposure = io === "in" ? "interior" : "exterior"; ans._guess_exposure = true; } }
      if (key === "wall_graphic") { const io = guessIO(ind); if (io) { ans.location_io = io === "in" ? "indoor" : "outdoor"; ans._guess_location_io = true; } }
    }
    setSelProd(key); setDraft({ answers: ans, flags: [] }); setDueEdit(false);
  }

  // Custom / specialist consult — escape hatch for projects that don't fit a standard
  // product flow. Optional prefillName seeds the name when routed from a KB product
  // (P4-A) that has no spec flow yet (e.g. a service entry).
  function startCustomProduct(prefillName = "") {
    setSelProd("_custom");
    setDraft({
      custom: true,
      answers: {
        _partDue: job.targetDate || "",
        _customName: prefillName || "",
        _customDesc: "",
        _customScope: "",
        _customQty: "",
        _customNotes: "",
        _fromKbProduct: !!prefillName,
      },
      flags: [],
    });
    setDueEdit(false);
  }
  function commitCustomProduct() {
    const ans = draft.answers;
    const flags = [
      { qid: "_", type: "stop", text: `Custom project flagged — specialist scoping required before quote.` },
    ];
    if (ans._customScope.trim()) flags.push({ qid: "_", type: "confirm", text: `Rough scope: ${ans._customScope.trim()}` });
    if (ans._customNotes.trim()) flags.push({ qid: "_", type: "confirm", text: `Rep notes for specialist: "${ans._customNotes.trim()}"` });
    const comp = {
      product: ans._customName.trim() || "Custom Project",
      substrate: "TBD — specialist scoping",
      lifespanKey: null,
      specialist: true,
      custom: true,
      complexity: "custom_complex", // P4-A: custom / specialist path is tagged custom_complex
    };
    setProducts((p) => [...p, {
      product: "_custom",
      label: "Custom",
      answers: ans,
      comp,
      flags,
      status: "specialist",
      blockingCount: 1,
      quantity: { originals: parseInt(ans._customQty) || 0, copies: 0 },
      partDue: ans._partDue,
      partArtwork: null,
      dueInherited: ans._partDue === job.targetDate,
      clonedFrom: null,
      custom: true,
      customDesc: ans._customDesc.trim(),
    }]);
    setDraft(null); setSelProd(null); setDueEdit(false);
  }

  // Review-stage inline edit: write a partial update back to products[idx], optionally re-running flag math
  function updateProduct(idx, patch, flashField) {
    setProducts((arr) => arr.map((pp, i) => {
      if (i !== idx) return pp;
      const p = { ...pp, answers: { ...pp.answers } };
      if (patch.qty != null) {
        p.answers._originals = String(patch.qty);
        p.answers._copies = "0";
        p.answers._qtySplit = false;
        p.quantity = { originals: parseInt(patch.qty) || 0, copies: 0 };
      }
      if (patch.w_in != null || patch.h_in != null) {
        p.answers.dimensions = {
          ...(p.answers.dimensions || {}),
          mode: p.answers.dimensions?.mode || "measured",
          w_in: patch.w_in != null ? String(patch.w_in) : p.answers.dimensions?.w_in || "",
          h_in: patch.h_in != null ? String(patch.h_in) : p.answers.dimensions?.h_in || "",
        };
      }
      if (patch.due != null) {
        p.answers._partDue = patch.due;
        p.partDue = patch.due;
        p.dueInherited = patch.due === job.targetDate;
      }
      if (patch.files != null) {
        p.answers._partArtwork = patch.files;
        p.partArtwork = patch.files;
      }
      if (patch.install != null) {
        p.answers.install = patch.install;
      }
      if (patch.substrate != null && patch.substrate !== p.comp.substrate) {
        p.comp = { ...p.comp, substrate: patch.substrate };
        if (!p.flags.some((f) => f.qid === "_substrateOverride")) {
          p.flags = [...p.flags, { qid: "_substrateOverride", type: "confirm", text: "Substrate manually overridden in Review — confirm with estimating before quote." }];
          p.blockingCount = (p.blockingCount || 0) + 1;
          p.status = "pending";
        }
      }
      return p;
    }));
    setSavedFlash({ sku: idx, field: flashField || Object.keys(patch)[0] });
  }
  function deleteProduct(idx) {
    setProducts((arr) => arr.filter((_, i) => i !== idx));
    setEditingCell(null);
  }

  // Clone a committed part as a NEW ORIGINAL: carry everything forward; one review-and-confirm.
  function cloneProduct(idx) {
    const src = products[idx];
    const answers = JSON.parse(JSON.stringify(src.answers));
    setSelProd(src.product);
    setDraft({
      answers,
      flags: src.flags.filter((f) => f.qid !== "_"), // commit-time flags re-derive on commit
      clone: { fromIdx: idx, fromName: src.comp.product, fromSku: String(idx + 1).padStart(2, "0"), confirmed: false },
    });
    setDueEdit(false);
  }

  function answer(qid, value, q) {
    setDraft((d) => {
      const answers = { ...d.answers }; let flags = d.flags.filter((f) => f.qid !== qid);
      if (value === "unknown") {
        if (q.unknown === "default") {
          // Meaningful unknown: store the assumption provisionally and flag it for resolution
          // (survey or customer confirmation). Non-blocking — the rep keeps moving.
          answers[qid] = q.defaultValue; answers["__unconf_" + qid] = true;
          const kind = q.resolvedBy === "survey" ? "survey" : "confirm";
          const lead = kind === "survey" ? "site survey required to confirm" : "confirm with customer";
          const label = q.label.replace(/\?$/, "");
          const asm = q.defaultValue ? ` · assumption: "${q.defaultValue}"` : "";
          flags.push({ qid, type: kind, text: `${label} — ${lead}${asm}` });
        } else if (q.unknown === "proxy") { answers[qid] = "unknown"; }
      } else {
        answers[qid] = value; delete answers["__unconf_" + qid]; delete answers["__proxy_" + qid]; delete answers["_guess_" + qid];
        const opt = q.options?.find((o) => o.value === value);
        if (opt?.resetExpectation) flags.push({ qid, type: "def", text: "Reality check: floor graphics are ~1-year products. Customer expectation reset." });
        if (opt?.routeOut) flags.push({ qid, type: "stop", text: "Routes to specialist — outside the standard self-spec flow." });
      }
      return { ...d, answers, flags };
    });
  }
  function answerMulti(qid, value) {
    setDraft((d) => {
      const cur = Array.isArray(d.answers[qid]) ? d.answers[qid] : [];
      const next = cur.includes(value) ? cur.filter((v) => v !== value) : [...cur, value];
      return { ...d, answers: { ...d.answers, [qid]: next } };
    });
  }
  function setBasic(key, val) { setDraft((d) => ({ ...d, answers: { ...d.answers, [key]: val } })); }
  function confirmClone() { setDraft((d) => ({ ...d, clone: d.clone ? { ...d.clone, confirmed: true } : d.clone })); }
  function confirmMulti(qid) {
    setDraft((d) => ({ ...d, answers: { ...d.answers, [qid]: Array.isArray(d.answers[qid]) ? d.answers[qid] : [], ["__mdone_" + qid]: true } }));
  }
  function answerProxy(q, proxyId, value) {
    setDraft((d) => {
      const answers = { ...d.answers, ["__px_" + q.id + "_" + proxyId]: value }; let flags = d.flags;
      const pxAns = {}; q.proxy.questions.forEach((pq) => { const v = answers["__px_" + q.id + "_" + pq.id]; if (v) pxAns[pq.id] = v; });
      if (Object.keys(pxAns).length === q.proxy.questions.length) {
        const res = q.proxy.resolve(pxAns); answers[q.id] = res.value; answers["__proxy_" + q.id] = true;
        flags = flags.filter((f) => f.qid !== q.id).concat({ qid: q.id, type: "proxy", text: res.flag });
      }
      return { ...d, answers, flags };
    });
  }
  function setDims(payload) {
    setDraft((d) => {
      const answers = { ...d.answers, dimensions: payload };
      let flags = d.flags.filter((f) => f.qid !== "dimensions");
      if (payload.mode === "survey") {
        if (selProd === "wallpaper") flags.push({ qid: "dimensions", type: "survey", text: "Dimensions — SITE SURVEY REQUIRED (wallcovering is precision-critical; a 1–2 in error ruins a panel run)" });
        else flags.push({ qid: "dimensions", type: "survey", text: "Dimensions — site survey required to capture exact measurements (ballpark for estimate only)" });
      }
      return { ...d, answers, flags };
    });
  }
  function skipOptional(qid, q) {
    setDraft((d) => ({ ...d, answers: { ...d.answers, [qid]: q.defaultValue, ["__skipped_" + qid]: true } }));
  }
  // KB-driven finishing multi-select: answers._finishing = { groupKey: [values] }
  function toggleFinishing(group, value) {
    setDraft((d) => {
      const fin = { ...(d.answers._finishing || {}) };
      const cur = fin[group] || [];
      fin[group] = cur.includes(value) ? cur.filter((x) => x !== value) : [...cur, value];
      return { ...d, answers: { ...d.answers, _finishing: fin } };
    });
  }
  // E-3 · prefill product-spec answers from a prior matching job; tag each as "matched" for confirm/override.
  function applyMatchSpec(ms) {
    setDraft((d) => {
      const answers = { ...d.answers };
      Object.entries(ms.answers || {}).forEach(([k, v]) => { answers[k] = v; answers["_matched_" + k] = true; });
      return { ...d, answers, _matchedFrom: ms.label };
    });
  }

  function commitProduct() {
    const ans = draft.answers, allFlags = [...draft.flags];
    let comp = flow.resolve(ans);
    // P-UX2: persist the Output-panel substrate override onto the committed composition.
    if (ans._substrateId && ans._substrateId !== comp.substrate) comp = { ...comp, substrate: ans._substrateId };
    if (comp.specialist) allFlags.push({ qid: "_", type: "stop", text: "Routed to specialist — not auto-priced." });
    if (comp.assess) allFlags.push({ qid: "_", type: "stop", text: "Textured surface — requires site assessment before quote." });
    if (comp.regCheck) allFlags.push({ qid: "_", type: "stop", text: "Vehicle window — verify local film regulations." });
    if (comp.catalog) allFlags.push({ qid: "_", type: "info", text: "Catalog selection (Fasara) — no artwork upload needed; customer picks design SKU." });
    if (comp.wia) allFlags.push({ qid: "_", type: "info", text: "Wallcovering install (WIA discipline) — distinct from vinyl graphic install." });
    // Files #2/#6: decompose into quality + delivery; persist both so downstream reads a concrete state.
    const nf = normFiles(ans, selProd, comp);
    const fs = nf.quality;
    ans._filesState = fs;
    ans._filesDelivery = nf.delivery;
    if (nf.needsFiles && nf.delivery === "send_link") allFlags.push({ qid: "_", type: "confirm", text: `No files yet — upload link will be sent to ${ans._fileUploadEmail || customer.email || "the customer"}; production waits on files.` });
    if (fs === "partial") allFlags.push({ qid: "_", type: "info", text: "Partial files — prepress requested before proof." });
    if (fs === "design") allFlags.push({ qid: "_", type: "info", text: "Design requested — adds design step + time before proof; pricing preliminary until hours confirmed." });
    if (fs === "catalog") allFlags.push({ qid: "_", type: "info", text: "Catalog / template selection — no artwork upload needed." });
    if (fs === "none") allFlags.push({ qid: "_", type: "info", text: "No files needed — install / handling only (no artwork)." });
    if (ans._sched?.siteSurveyWaived) allFlags.push({ qid: "_", type: "confirm", text: "Recommended site survey waived (rep override) — customer acknowledges on the quote." });
    // KB sub-batch 22–25 derived flags: production posture / partner attribution, site-survey
    // routing (always→auto-schedule, conditional→ask), size_constraints (seaming / oversize),
    // and install labor-line capture.
    allFlags.push(...kbCommitFlags(selProd, comp, ans));
    // Install-labor flag — HONBLUE installs when the resolved fulfillment is on-site install.
    if (resolveFulfillment(ans, selProd, ans._installAddr) === "install-fulfillment-oahu") allFlags.push({ qid: "_kbInstall", type: "info", text: "Install labor line: capture install_environment + mounting_method + scope modifiers (KB enums available; per-labor-entry tagging is SME-pending — sub-batch 22)." });
    const blocking = allFlags.filter((f) => flagLevel(f.type) === "block");
    const status = (comp.specialist || comp.assess) ? "specialist" : blocking.length === 0 ? "clean" : "pending";
    const quantity = { originals: parseInt(ans._originals) || 0, copies: parseInt(ans._copies) || 0 };
    const clonedFrom = draft.clone ? { sku: draft.clone.fromSku, name: draft.clone.fromName } : null;
    const partArtwork = { print_ready: nf.delivery === "send_link" ? "unknown" : "print_ready", partial: "print_ready", design: "needs_design", catalog: "catalog", none: "print_ready" }[fs] || ans._partArtwork;
    setProducts((p) => [...p, { product: selProd, label: PRODUCTS[selProd].label, answers: ans, comp, flags: allFlags, status, blockingCount: blocking.length, quantity, partDue: ans._partDue, partArtwork, dueInherited: ans._partDue === job.targetDate, clonedFrom, soId: job.so ? `${job.so}-${p.length + 1}` : null }]);
    setDraft(null); setSelProd(null); setDueEdit(false);
  }
  function resetAll() {
    setStage(0); setProducts([]); setDraft(null); setSelProd(null);
    setMode("spec"); setScopeItems([]); setScopeDraft(null); setPendingScope([]); setLeadSaved(false);
    setCustomer({ existing: null, name: "", contactName: "", email: "", phone: "", industry: "", onboarding: true, contacts: [], properties: [] });
    setJob({ targetDate: "", dateMode: "flexible", delivery: "", project: "", projectName: "", budget: "", name: "", so: "", useCaseId: "", useCaseOther: "" });
    setProjOpen(false);
    setNavConfirm(null);
    setQuoteView("rep"); setQuoteRecipient(""); setEmailSent(false); setCustomerApproved(false); setMgrNotified(false);
    setItemActions({}); setOperationalAcks({ site: false, dryRun: false, terms: false, measure: false, substrate: false, structural: false, installConditional: false, siteSurveyWaived: false }); setQuote({ acknowledgements: {}, preflightChecks: {} });
    setPortal({ slots: [], deliveryDate: "", entry: "", dayOfName: "", dayOfPhone: "", dayOfEmail: "", readiness: {}, seeded: false, submitted: false });
  }

  const liveComp = draft && flow ? flow.resolve(draft.answers) : null;

  // P2-A/B/C: build the estimator request (the shape the future n8n webhook receives)
  // from a product key + resolved composition + answers. Sourced from the /api/kb/all
  // product entry + the composition matched to it; PRODUCT_KB/SITE_SURVEY fallback before
  // the KB payload resolves. Shared by the Live Spec chip (draft) and Review/Quote (committed).
  function buildEstimateReq(appKey, comp, answers, isCustom) {
    const a = answers || {};
    const kbEntry = (kbAllQ.data?.entries || []).find((e) => e.entryType === "product" && kbIdToAppKey(e.id) === appKey);
    const fm = kbEntry?.frontmatter || {};
    const comps = fm.typical_compositions || [];
    const toks = String(comp?.product || "").toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 3);
    let kbComp = comps[0] || {}, best = 0;
    for (const c of comps) { const name = String(c.name || "").toLowerCase(); const score = toks.filter((t) => name.includes(t)).length; if (score > best) { best = score; kbComp = c; } }
    const lkb = PRODUCT_KB[appKey] || {};
    const ptl = partTimeline(appKey, a); // KB-transcribed lead times (CONFIG.leadTimes) + buffers
    return {
      product: {
        id: kbEntry?.id || appKey,
        confidenceScore: fm.confidence_score,
        statusFlag: fm.status,
        default_production_mode: fm.default_production_mode || lkb.default_production_mode || "in_house",
        site_survey: fm.site_survey || lkb.site_survey || { requirement: SITE_SURVEY[appKey] || "never" },
        size_constraints: fm.size_constraints || lkb.size_constraints || {},
        customization_scope: fm.customization_scope || lkb.customization_scope || {},
        isCustom: !!isCustom,
      },
      composition: {
        name: kbComp.name || comp?.product || PRODUCTS[appKey]?.label,
        id: kbComp.name || comp?.lifespanKey || comp?.product || appKey,
        production_mode: kbComp.production_mode || "in_house",
        complexity: kbComp.complexity || "standard",
        substrates: comp?.substrate ? [{ id: comp.substrate }] : [],
      },
      formAnswers: {
        qtyNew: parseInt(a._originals) || 0,
        qtyReprint: parseInt(a._copies) || 0,
        widthIn: parseFloat(a.dimensions?.w_in) || 0,
        heightIn: parseFloat(a.dimensions?.h_in) || 0,
        substrateTier: a._substrateTier || comp?.tier,
        substrateId: a._substrateId || comp?.substrate,
        finishingId: (a._finishings || [])[0],
        indoorOutdoor: a.exposure || a.location_io || a.io,
        surveyTriggered: (SITE_SURVEY[appKey] || "never") === "conditional" && surveyConditionalTriggered(a),
        glassType: a._glassType,
        installSide: a._installSide,
        glassNeedsVerification: !!a._glassNeedsVerification,
        filesState: normFiles(a, appKey, comp).quality,
        siteSurveyWaived: !!a._sched?.siteSurveyWaived,
        isRush: !!(ptl && ptl.shortfall > 0),
        standardLeadDays: ptl ? ptl.needed : 0,
      },
      customer: { industry: customer.industry, installAddress: a._installAddr || null },
    };
  }

  // Memoized per-product estimates for Review (P2-B) + Customer Quote (P2-C). Custom /
  // specialist parts have no composition → always NEEDS_QUOTE.
  const productEstimates = useMemo(
    () => products.map((p) => p.custom
      ? { state: "NEEDS_QUOTE", reasonText: "Specialist consult — planner will price.", reasonCustomerFacing: "your rep will confirm before production begins", breakdown: [], source: "stub" }
      : getEstimate(buildEstimateReq(p.product, p.comp, p.answers, false))),
    [products, kbAllQ.data, customer.industry] // eslint-disable-line react-hooks/exhaustive-deps
  );

  // P2-C (light-touch, foreshadows P21): KB confidence/status gating → "*" marker.
  function kbLowConfidence(appKey) {
    const e = (kbAllQ.data?.entries || []).find((x) => x.entryType === "product" && kbIdToAppKey(x.id) === appKey);
    const fm = e?.frontmatter || {};
    return (typeof fm.confidence_score === "number" && fm.confidence_score < 5) || fm.status === "draft";
  }

  // P-UX2: a substrate's KB use_context (for atypical-use detection). Available for the
  // core printed products (PRODUCT_KB.eligible_substrates); "" otherwise.
  function substrateUseContext(appKey, subId) {
    const es = PRODUCT_KB[appKey]?.eligible_substrates || [];
    return (es.find((s) => s.id === subId) || {}).use_context || "";
  }

  // P-UX4: KB substrate entry (frontmatter incl. not_suitable_for / suitable_use_contexts).
  function kbSubstrateEntry(id) {
    const e = (kbAllQ.data?.entries || []).find((x) => x.entryType === "substrate" && x.id === id);
    return e ? { id: e.id, display_name: e.displayName, ...(e.frontmatter || {}) } : null;
  }

  // Files #6: does the resolved KB composition include a print workflow? If not (service /
  // hardware-only / install-only products) → default to "No files needed". Unknown → true.
  // P-DS1 Part 9.21: the spec-card header reads the SAME KB display_name the picker card
  // shows, so card label === spec header (eliminates the drifted legacy PRODUCTS.label string).
  function productDisplayName(appKey) {
    const entries = kbAllQ.data?.entries || [];
    const e = entries.find((x) => x.entryType === "product" && kbIdToAppKey(x.id) === appKey);
    return e?.displayName || PRODUCTS[appKey]?.label || appKey;
  }
  function compHasPrintWorkflow(appKey, comp) {
    const entries = kbAllQ.data?.entries || [];
    const kbEntry = entries.find((e) => e.entryType === "product" && kbIdToAppKey(e.id) === appKey);
    const comps = kbEntry?.frontmatter?.typical_compositions || [];
    if (!comps.length) return true;
    const toks = String(comp?.product || "").toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 3);
    let kbComp = comps[0], best = 0;
    for (const c of comps) { const n = String(c.name || "").toLowerCase(); const s = toks.filter((t) => n.includes(t)).length; if (s > best) { best = s; kbComp = c; } }
    if (!kbComp.workflows) return true;
    const wfCat = {};
    for (const e of entries) if (e.entryType === "workflow") wfCat[e.id] = e.frontmatter?.workflow_category;
    return kbComp.workflows.some((w) => wfCat[w.id] === "print");
  }
  // Files #6/#2: _filesState is the QUALITY axis {print_ready, partial, design, catalog, none};
  // _filesDelivery is the orthogonal DELIVERY axis {send_link, upload, null}. Default quality is
  // print_ready (or none for no-print products). normFiles() decomposes legacy send_link/upload.
  function defaultFilesState(appKey, comp) { return compHasPrintWorkflow(appKey, comp) ? "print_ready" : "none"; }

  // P11: match the resolved legacy comp to its KB composition (same fuzzy match as buildEstimateReq),
  // then read composition-level production_mode + outsource_partner (the operational truth per §3.1).
  function matchKbComposition(appKey, comp) {
    const entries = kbAllQ.data?.entries || [];
    const kbEntry = entries.find((e) => e.entryType === "product" && kbIdToAppKey(e.id) === appKey);
    const comps = kbEntry?.frontmatter?.typical_compositions || [];
    if (!comps.length) return null;
    const toks = String(comp?.product || "").toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 3);
    let best = comps[0], bestScore = 0;
    for (const c of comps) { const n = String(c.name || "").toLowerCase(); const s = toks.filter((t) => n.includes(t)).length; if (s > bestScore) { bestScore = s; best = c; } }
    return best;
  }
  function compProductionMode(appKey, comp) {
    const kc = matchKbComposition(appKey, comp);
    const pm = kc?.production_mode || PRODUCT_KB[appKey]?.default_production_mode || "in_house";
    return String(pm).trim().split(/\s+/)[0]; // "in_house (or hybrid…)" → "in_house"
  }
  function compPartner(appKey, comp) {
    const kc = matchKbComposition(appKey, comp);
    return kc?.outsource_partner || (PRODUCT_KB[appKey]?.default_outsource_partners || [])[0] || null;
  }
  // P12: rep-actionable "needs resolution" copy — most severe first (custom_complex >
  // site_survey always > production not in_house). null when nothing needs resolution.
  function actionRequired(appKey, comp) {
    const kc = matchKbComposition(appKey, comp);
    if (String(kc?.complexity || "").trim() === "custom_complex") return "Action required: Planner judgment needed. Tag a manager for review before sending.";
    if ((SITE_SURVEY[appKey] || "never") === "always") return "Action required: This item needs a site survey before we can quote. Schedule before sending.";
    if (compProductionMode(appKey, comp) !== "in_house") return `Action required: ${partnerLabel(compPartner(appKey, comp))} pricing not yet confirmed. Contact partner or your manager before sending quote.`;
    return null;
  }

  // P13: Before-You-Send checklist. Rep-actionable ☐ items (preflightChecks) + read-only ✓
  // items reflecting customer risk acknowledgements (P-UX4 keys: survey_/oos_ + installConditional).
  function buildPreflight() {
    const items = [];
    products.forEach((p, i) => {
      const name = p.comp?.product || p.label || `Part ${i + 1}`;
      if (p.custom) { items.push({ key: `${i}_manualQuote`, type: "rep", label: `Manual quote pending for ${name}` }); return; }
      const mode = compProductionMode(p.product, p.comp);
      const survey = (SITE_SURVEY[p.product] || "never") === "always";
      if (mode !== "in_house") items.push({ key: `${i}_partner`, type: "rep", label: `Confirm ${partnerLabel(compPartner(p.product, p.comp))} pricing for ${name}` });
      else if (productEstimates[i]?.state === "NEEDS_QUOTE" && !survey) items.push({ key: `${i}_manualQuote`, type: "rep", label: `Manual quote pending for ${name}` });
      if (survey) items.push({ key: `${i}_survey`, type: "rep", label: `Site survey scheduled for ${name}` });
      if (p.comp?.substrate === "3m-ij8150-clearview") items.push({ key: `${i}_whiteink`, type: "rep", label: `White-ink press capability confirmed for ${name} (KB flag)` });
      if (p.answers?._sched?.siteSurveyWaived && quote.acknowledgements[`survey_${i}`]) items.push({ key: `${i}_ackSurvey`, type: "ack", label: `Customer acknowledged waived site survey for ${name}` });
      if (p.answers?._substrateOutOfSpec && quote.acknowledgements[`oos_${i}`]) items.push({ key: `${i}_ackOos`, type: "ack", label: `Customer acknowledged off-label substrate use (${substrateInfo(p.answers._substrateOutOfSpec.substrateId).name}) for ${name}` });
      if (p.answers?._sched?.installConditional && operationalAcks.installConditional) items.push({ key: `${i}_ackCond`, type: "ack", label: `Customer acknowledged conditional install commit for ${name}` });
    });
    const unresolved = items.filter((it) => it.type === "rep" && !quote.preflightChecks[it.key]).length;
    return { items, unresolved };
  }
  function normFiles(a, appKey, comp) {
    let q = a?._filesState, d = a?._filesDelivery;
    if (q === "send_link") { q = "print_ready"; d = d || "send_link"; }
    else if (q === "upload") { q = "print_ready"; d = d || "upload"; }
    if (!q) q = defaultFilesState(appKey, comp);
    const needsFiles = q === "print_ready" || q === "partial" || q === "design";
    if (needsFiles && !d) d = "send_link";
    if (!needsFiles) d = null;
    return { quality: q, delivery: d, needsFiles };
  }
  // The application's resolved use_context, mapped to the substrate use_context enum.
  function resolvedUseContext(appKey, answers) {
    if (appKey === "floor_graphic" || appKey === "event_floor_mat") return "floor_traffic";
    if (["fleet_wrap", "vehicle_decal", "kiosk_wrap"].includes(appKey)) return "fleet";
    const exp = answers?.exposure || answers?.location_io || answers?.io || "";
    if (/out|ext/i.test(exp)) return "outdoor_permanent";
    if (/in|int/i.test(exp)) return "indoor_permanent";
    return null;
  }

  // P-UX3: job-level fulfillment. Smart default from the customer's install address;
  // per-product resolve order = override → job default → smart per-product default (PR #12).
  function jobInstallAddr() {
    const acct = customer.existing ? MOCK_HUBSPOT[customer.name] : null;
    const props = (customer.properties || []).filter(Boolean);
    if (props.length >= 2) return { city: props[0].city, stateZip: props[0].stateZip };
    return acct?.address || customer.installAddress || null;
  }
  function jobFulfillmentSmartDefault() {
    return isNeighborIslandAddr(jobInstallAddr()) ? "neighbor-island-freight" : "install-fulfillment-oahu";
  }
  function resolveFulfillment(answers, appKey, ia) {
    const ov = answers?._fulfillmentOverride ?? answers?._fulfillmentId; // legacy PR#12 key fallback
    if (ov) return ov;
    if (job.defaultFulfillmentId) return job.defaultFulfillmentId;
    return defaultFulfillment(appKey, ia || jobInstallAddr());
  }
  const fulName = (id) => fulfillmentOptions.find((f) => f.id === id)?.displayName || id;
  // Pre-select the job default the first time the rep reaches Stage 2 (undefined = untouched;
  // null = explicit "I'll set per product"; an id = chosen default).
  useEffect(() => {
    if (stage === 1 && job.defaultFulfillmentId === undefined) setJob((j) => ({ ...j, defaultFulfillmentId: jobFulfillmentSmartDefault() }));
  }, [stage]); // eslint-disable-line react-hooks/exhaustive-deps

  // P12: dev-mode customer-language scrub — warn if rep-internal jargon reaches the rendered
  // Customer Quote / Email / Install Portal (.hb-doc / .hb-email). Dev-only.
  useEffect(() => {
    if (!(import.meta.env && import.meta.env.DEV) || stage !== 4) return;
    const id = setTimeout(() => {
      document.querySelectorAll(".hb-doc, .hb-email").forEach((el) => {
        scrubText(el.textContent || "").forEach((t) => console.warn(`[customer-language scrub] Found blocklisted term in Customer Quote: ${t}`));
      });
    }, 0);
    return () => clearTimeout(id);
  }, [stage, quoteView, products, portal.submitted, customerApproved]); // eslint-disable-line react-hooks/exhaustive-deps

  function openKb(id) { const m = MATERIAL_KB[id]; if (m) setKbPopup({ id, ...m }); }
  function openInfo(name, body) { setKbPopup({ name, body, generic: true }); }
  function openPortal() {
    setPortal((p) => {
      if (p.seeded) return { ...p };
      // F-2: if a rep captured scheduling on the call, pre-fill the portal from it.
      const sched = products.map((x) => x.answers?._sched).find((s) => s && !s.skipped && (s.date || s.window || s.access || s.onsite));
      return {
        ...p, seeded: true,
        dayOfName: (sched?.onsite) || customer.contactName || "",
        dayOfEmail: customer.email || "",
        dayOfPhone: customer.phone || "",
        deliveryDate: sched?.date || p.deliveryDate || "",
        entry: [sched?.access, sched?.window ? `Preferred window: ${sched.window}` : ""].filter(Boolean).join(" · ") || p.entry || "",
        prefilled: !!sched,
      };
    });
    setQuoteView("portal");
  }
  function setSlots(slots) { setPortal((p) => ({ ...p, slots })); }
  function togglePortalReady(k) { setPortal((p) => ({ ...p, readiness: { ...p.readiness, [k]: !p.readiness[k] } })); }

  // G-1: recipients for this job = primary account contact + any added contacts (with a real email).
  const jobContacts = (() => {
    const acct = MOCK_HUBSPOT[customer.name];
    const primaryEmail = customer.email || acct?.contact?.email || "";
    const list = [];
    if (primaryEmail || customer.contactName) list.push({ name: customer.contactName || acct?.contact?.name || "Primary contact", email: primaryEmail, role: "Primary / Approver" });
    (customer.contacts || []).forEach((c) => { if (c.email || c.name) list.push({ name: c.name, email: c.email, role: c.role }); });
    return list.filter((c) => c.email);
  })();
  const quoteSendEmail = quoteRecipient || jobContacts[0]?.email || "";
  const quoteSendName = jobContacts.find((c) => c.email === quoteSendEmail)?.name || customer.contactName || customer.name || "customer";

  // P-UX2: Output panel — "here's what we'd build". Substrate recommendation (tier chips +
  // variant) + finishing chips (category-based exclusivity). Sits between the customer-input
  // wizard and the delivery/scheduling sections.
  function OutputPanel() {
    if (!selProd || !PRODUCTS[selProd]) return null;
    const ans = draft?.answers || {};
    const subs = (PRODUCT_SUBSTRATES[selProd] || []).slice().sort((a, b) => (TIER_RANK[a.tier] ?? 9) - (TIER_RANK[b.tier] ?? 9));
    const compResolved = basicsComplete && !!liveComp?.substrate && activeIndex >= visibleQs.length;
    const header = <div style={{ fontFamily: "IBM Plex Mono, monospace", fontSize: 10, textTransform: "uppercase", letterSpacing: ".12em", color: "var(--accent-d)", fontWeight: 600, marginBottom: 10 }}>Output — here's what we'd build</div>;
    if (!compResolved) {
      return <div style={{ border: "1px solid var(--line)", background: "#F4F1EA", padding: "14px 16px", marginBottom: 18 }}>{header}<div className="hb-help" style={{ margin: 0 }}>Answer a few more questions to lock in your substrate.</div></div>;
    }
    const selId = ans._substrateId || liveComp?.substrate || (subs.find((s) => s.tier === "standard") || subs[0])?.id;
    const selSub = subs.find((s) => s.id === selId) || subs[0];
    const selTier = selSub?.tier;
    const tiers = [...new Set(subs.map((s) => s.tier))].sort((a, b) => (TIER_RANK[a] ?? 9) - (TIER_RANK[b] ?? 9));
    const tierSubs = subs.filter((s) => s.tier === selTier);
    const uc = substrateUseContext(selProd, selId);
    const dir = /^outdoor/.test(uc) ? "Outdoor" : /^indoor|pop_retail/.test(uc) ? "Indoor" : null;
    const curExp = exposureQ ? ans[exposureQ.id] : null;
    const curDir = /out|ext/i.test(curExp || "") ? "Outdoor" : /in|int/i.test(curExp || "") ? "Indoor" : null;
    const atypical = dir && curDir && curDir !== dir;
    // P-UX4: substrate out-of-spec (off-label) detection vs KB not_suitable_for.
    const selEntry = kbSubstrateEntry(selId);
    const ruc = resolvedUseContext(selProd, ans);
    const oos = isOutOfSpec(selEntry, ruc);
    useEffect(() => {
      const cur = ans._substrateOutOfSpec;
      if (oos && (!cur || cur.substrateId !== selId)) setBasic("_substrateOutOfSpec", { substrateId: selId, useContext: ruc, reason: getOutOfSpecReason(selEntry, ruc) });
      else if (!oos && cur) setBasic("_substrateOutOfSpec", undefined);
    }, [selId, ruc, oos]); // eslint-disable-line react-hooks/exhaustive-deps
    const cats = [...new Set((PRODUCT_FINISHING[selProd] || []).map((g) => GROUP_TO_CATEGORY[g]).filter(Boolean))];
    const finishings = ans._finishings || [];
    const toggleFin = (id) => {
      const cat = categoryOf(id); const c = FINISHING_CATEGORIES[cat];
      let next;
      if (c.exclusive) next = finishings.filter((f) => categoryOf(f) !== cat).concat(finishings.includes(id) ? [] : [id]);
      else next = finishings.includes(id) ? finishings.filter((f) => f !== id) : [...finishings, id];
      setBasic("_finishings", next);
    };
    const chip = (label, sel, onClick, info, rec) => (
      <span key={label} style={{ display: "inline-flex", alignItems: "center" }}>
        <button type="button" className={"hb-pill-btn" + (sel ? " sel" : "")} onClick={onClick}>{label}{rec && <span title="Recommended" style={{ marginLeft: 5, color: "var(--accent-d)" }}>★</span>}</button>
        {info && <button className="hb-iq" onClick={info}>i</button>}
      </span>
    );
    return (
      <div style={{ border: "1px solid var(--line)", background: "#F4F1EA", padding: "14px 16px", marginBottom: 18 }}>
        {header}
        <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: ".08em", color: "var(--ink2)", marginBottom: 6 }}>Recommended substrate</div>
        <div className="hb-pills" style={{ marginBottom: 8 }}>
          {tiers.map((t) => chip(TIER_LABEL[t].toUpperCase(), t === selTier, () => { const first = subs.find((s) => s.tier === t); setBasic("_substrateTier", t); setBasic("_substrateId", first?.id); }))}
        </div>
        <div style={{ fontSize: 16, fontWeight: 700, color: "var(--ink)" }}>{substrateInfo(selId).name}<button className="hb-iq" onClick={() => openInfo(substrateInfo(selId).name, selSub?.notes || "No additional notes.")}>i</button></div>
        {tierSubs.length > 1 && (
          <div style={{ marginTop: 8 }}>
            <select value={selId} onChange={(e) => setBasic("_substrateId", e.target.value)} style={{ maxWidth: 320 }}>
              {tierSubs.map((s) => <option key={s.id} value={s.id}>{substrateInfo(s.id).name}</option>)}
            </select>
          </div>
        )}
        {atypical && <div style={{ marginTop: 8, display: "inline-block", fontSize: 11, color: "var(--warn)", background: "#FBE9DD", border: "1px solid var(--warn)", borderRadius: 4, padding: "2px 8px" }}>Atypical use — substrate adjusted for {curDir.toLowerCase()} application</div>}
        {oos && <div style={{ marginTop: 8, fontSize: 12, color: "#922B21", background: "#FBE9E7", border: "1px solid #D9534F", borderRadius: 4, padding: "8px 10px", lineHeight: 1.45 }}>⚠ Off-label use — {selEntry?.display_name || substrateInfo(selId).name} isn't manufacturer-rated for {ruc} applications. Warranty does not apply. The customer will need to acknowledge this in the quote.</div>}
        {cats.length > 0 && (
          <>
            <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: ".08em", color: "var(--ink2)", margin: "16px 0 6px" }}>Recommended finishing</div>
            {cats.map((catKey) => {
              const c = FINISHING_CATEGORIES[catKey];
              return (
                <div key={catKey} style={{ marginTop: 8 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 4 }}>{c.label}{c.exclusive ? "" : " (choose any)"}</div>
                  <div className="hb-pills">
                    {c.members.map((id) => chip(finishingLabel(id), finishings.includes(id), () => toggleFin(id), (e) => { e.stopPropagation(); openInfo(finishingLabel(id), FINISHING_META[id]?.note || ""); }, c.recommended === id))}
                  </div>
                </div>
              );
            })}
          </>
        )}
      </div>
    );
  }

  function SpecSidebar() {
    const ans = draft?.answers || {};
    // P2-A: estimator request from the KB entry + resolved composition (shared builder).
    const estimateReq = buildEstimateReq(selProd, liveComp, ans, false);
    return (
      <div className="hb-spec">
        <div className="hb-spec-h">Live Spec — {selProd ? productDisplayName(selProd) : ""}</div>
        <div className="hb-spec-b">
          <div className="hb-line"><span className="k">Product</span><span className={"v" + (liveComp?.product ? "" : " pending")}>{liveComp?.product || "pending"}</span></div>
          {job.so && <div className="hb-line"><span className="k">SKU</span><span className="v">{job.so}-{products.length + 1}</span></div>}
          <div className="hb-line"><span className="k">Qty</span><span className={"v" + (qtyTotal(ans) > 0 ? "" : " pending")}>{qtyTotal(ans) > 0 ? `${qtyTotal(ans)} (${parseInt(ans._originals) || 0} new / ${parseInt(ans._copies) || 0} reprint)` : "pending"}</span></div>
          <div className="hb-line"><span className="k">Size</span><span className={"v" + (ans.dimensions?.mode ? "" : " pending")}>{ans.dimensions?.mode ? dimLabel(ans.dimensions, qtyTotal(ans)) : "pending"}</span></div>
          {exposureQ && (() => {
            const subs = PRODUCT_SUBSTRATES[selProd] || [];
            const uc = (subs.find((s) => s.id === liveComp?.substrate) || subs[0])?.use_context || "";
            const dir = /^outdoor/.test(uc) ? "Outdoor" : /^indoor|pop_retail/.test(uc) ? "Indoor" : null;
            const cur = ans[exposureQ.id];
            const curDir = /out|ext/i.test(cur || "") ? "Outdoor" : /in|int/i.test(cur || "") ? "Indoor" : null;
            const atypical = dir && curDir && curDir !== dir;
            return (<>
              <div className="hb-line"><span className="k">In/Out</span><span className={"v" + (cur && cur !== "unknown" ? "" : " pending")}>{cur && cur !== "unknown" ? cur : "pending"}</span></div>
              {atypical && <div className="hb-line"><span className="k" /><span className="v" style={{ color: "#E0B83A", fontSize: 11 }}>⚠ Atypical use</span></div>}
            </>);
          })()}
          <div className="hb-line"><span className="k">Due</span><span className={"v" + (ans._partDue ? "" : " pending")}>{ans._partDue || "pending"}{ans._partDue ? (ans._partDue === job.targetDate ? " (job)" : " (this part)") : ""}</span></div>
          {(() => { const nf = normFiles(ans, selProd, liveComp); return <div className="hb-line"><span className="k">Files</span><span className="v">{FILES_LABEL[nf.quality]}{nf.needsFiles ? (nf.delivery === "upload" ? " · upload" : " · send link") : ""}</span></div>; })()}
          {INSTALL_PRODUCTS.has(selProd) && (() => {
            const ov = !!(ans._fulfillmentOverride ?? ans._fulfillmentId);
            const perPart = job.defaultFulfillmentId == null && !ov;
            const tag = ov ? " (override)" : job.defaultFulfillmentId ? " (job default)" : "";
            return <div className="hb-line"><span className="k">Delivery</span><span className={"v" + (perPart ? " pending" : "")}>{perPart ? "Set per part" : fulName(resolveFulfillment(ans, selProd, ans._installAddr))}<span style={{ color: "#7E8B98" }}>{tag}</span></span></div>;
          })()}
          {/* P11: partner-production pill — composition is outsourced/hybrid. Muted grey (not warning). */}
          {(() => {
            const mode = compProductionMode(selProd, liveComp);
            if (mode === "in_house") return null;
            const pl = partnerLabel(compPartner(selProd, liveComp));
            return (
              <div style={{ padding: "8px 0 2px" }}>
                <span style={{ display: "inline-block", fontFamily: "IBM Plex Mono, monospace", fontSize: 9, textTransform: "uppercase", letterSpacing: ".08em", padding: "2px 7px", borderRadius: 3, background: "#33414D", color: "#B0BEC5", border: "1px solid #4A5763" }}>Partner Production · {pl}</span>
                <div style={{ fontSize: 11, color: "#9BA8B5", marginTop: 4, lineHeight: 1.4 }}>{mode === "outsourced" ? `Pricing: manual — ${pl} quote required before sending.` : `HONBLUE produces in-house portion; ${pl} handles partner portion. Lead time adds ~5–10 business days (stub).`}</div>
              </div>
            );
          })()}
          {INSTALL_PRODUCTS.has(selProd) && (() => {
            const sc = ans._sched || {};
            const survey = surveyNeeded(selProd, ans);
            // Scheduling-mode label: Survey + Conditional Install | Survey only | Install.
            const modeLabel = survey ? (sc.dealType === "hard_date" ? "Survey + Conditional Install" : sc.dealType === "flexible" ? "Survey only" : null) : "Install";
            const surveyVal = [sc.surveyDate, sc.surveyWindow].filter(Boolean).join(" · ");
            const installVal = sc.skipped ? "link to customer" : sc.installSkipped ? "link to customer" : [sc.date, sc.window].filter(Boolean).join(" · ");
            const rows = [];
            if (modeLabel) rows.push(["Scheduling", modeLabel, false]);
            if (survey && surveyVal) rows.push(["Survey", surveyVal, false]);
            if (survey && sc.dealType === "hard_date" && installVal) rows.push(["Install", installVal, sc.installSkipped]);
            if (!survey && (sc.skipped || sc.date || sc.window)) rows.push(["Install", installVal, sc.skipped]);
            return rows.map(([k, v, faded], i) => (
              <div className="hb-line" key={i}><span className="k">{k}</span><span className="v" style={faded ? { fontStyle: "italic", color: "#B7C2CC" } : undefined}>{v}</span></div>
            ));
          })()}
          {ans._repNotes && <div className="hb-line"><span className="k">Rep notes</span><span className="v" style={{ fontStyle: "italic", color: "#B7C2CC" }}>{ans._repNotes}</span></div>}
          {visibleQs.filter((q) => q.type !== "dimensions" && q.id !== "install" && q.render !== "custom" && ans[q.id] !== undefined && ans[q.id] !== "unknown").map((q) => {
            let v = ans[q.id]; if (Array.isArray(v)) v = v.length ? v.join(", ") : "none";
            else { const o = q.options?.find((o) => o.value === ans[q.id]); v = o ? o.label.replace(/\(.*\)/, "").trim() : v; }
            return <div className="hb-line" key={q.id}><span className="k">{q.specLabel || q.label.split(/[?(]/)[0].trim()}</span><span className="v">{v}</span></div>;
          })}
          {/* P17: glass type + install side (custom-rendered questions). */}
          {ans._glassType && <div className="hb-line"><span className="k">Glass type</span><span className="v">{({ standard: "Standard clear", tinted_standard: "Tinted", tinted_anti_reflective: "Tinted · anti-reflective", tinted_scratch_resistant: "Tinted · scratch-resist", low_e: "Low-E / treated", tempered: "Tempered / safety", double_pane: "Double-pane / IGU", not_sure: "Not sure" })[ans._glassType] || ans._glassType}</span></div>}
          {ans._installSide && <div className="hb-line"><span className="k">Install side</span><span className="v">{({ inside: "Inside", outside: "Outside", not_sure: "Not sure" })[ans._installSide] || ans._installSide}</span></div>}
        </div>
        {/* Preliminary pricing chip (P2-A estimator). Header is explicit that everything is
            preliminary until customer approval — true even for a green PRICED chip here. */}
        <div style={{ padding: "12px 18px", borderTop: "1px solid #2B3947" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
            <span style={{ fontFamily: "IBM Plex Mono, monospace", fontSize: 10, textTransform: "uppercase", letterSpacing: ".12em", color: "#8A98A6" }}>Preliminary Pricing</span>
            <button type="button" onClick={() => openInfo("Preliminary pricing", "All pricing is preliminary until the customer approves the quote. The chip below shows what we'd expect, but specs and pricing can shift before customer approval.")} style={{ background: "none", border: "1px solid #4A5763", color: "#9BA8B5", borderRadius: "50%", width: 15, height: 15, lineHeight: "13px", fontSize: 10, cursor: "pointer", padding: 0, flexShrink: 0 }} title="Why preliminary?">i</button>
          </div>
          <PricingChip req={estimateReq} />
        </div>
        {liveComp?.forced?.length > 0 && (
          <div className="hb-forced">
            {liveComp.forced.map((f, i) => <div className="fl" key={i}><span className="lock">🔒</span><span><b>Always included:</b> {MATERIAL_KB[f.id]?.name || f.id}. {f.reason}</span></div>)}
          </div>
        )}
        {/* Hawaii Notes — placeholder; per-substrate climate guidance surfaces here later. */}
        <div style={{ padding: "12px 18px", borderTop: "1px solid #2B3947" }}>
          <div style={{ fontFamily: "IBM Plex Mono, monospace", fontSize: 10, textTransform: "uppercase", letterSpacing: ".12em", color: "#8A98A6", marginBottom: 6 }}>Hawaii Notes</div>
          <div style={{ fontSize: 11.5, color: "#9BA8B5" }}>Climate guidance (UV · salt air · humidity · pool/beach) surfaces here per substrate &amp; environment.</div>
        </div>
        {/* FLAGS / FYIs (P-UX2): site-survey status + size warnings + atypical use + draft flags. */}
        {(() => {
          const ans = draft?.answers || {};
          const ssReq = SITE_SURVEY[selProd] || "never";
          const sizeFlags = kbSizeFlags(selProd, ans.dimensions);
          const uc = substrateUseContext(selProd, ans._substrateId || liveComp?.substrate);
          const dir = /^outdoor/.test(uc) ? "Outdoor" : /^indoor|pop_retail/.test(uc) ? "Indoor" : null;
          const curExp = exposureQ ? ans[exposureQ.id] : null;
          const curDir = /out|ext/i.test(curExp || "") ? "Outdoor" : /in|int/i.test(curExp || "") ? "Indoor" : null;
          const fyis = [];
          if (ssReq === "always") fyis.push(["stop", "Site survey ALWAYS required (HONBLUE)"]);
          else if (ssReq === "conditional") fyis.push(["info", ans._sched?.siteSurveyWaived ? "Site survey waived (rep override)" : ans.dimensions?.mode === "survey" ? "Site survey flagged" : "Site survey conditional — confirm scope"]);
          if (dir && curDir && curDir !== dir) fyis.push(["warn", `Atypical use — ${curDir.toLowerCase()} application`]);
          // P-UX4 RISK FLAGS — warranty-affecting rep choices the customer must acknowledge.
          if (ans._sched?.siteSurveyWaived) fyis.push(["stop", "⚠ Site survey waived — warranty voided"]);
          if (ans._substrateOutOfSpec) fyis.push(["stop", "⚠ Substrate off-label — warranty doesn't apply"]);
          // P-UX3 soft prompt: install address on a neighbor island but delivery isn't freight.
          if (INSTALL_PRODUCTS.has(selProd)) {
            const effIa = ans._installAddr || jobInstallAddr();
            if (isNeighborIslandAddr(effIa) && resolveFulfillment(ans, selProd, ans._installAddr) !== "neighbor-island-freight") fyis.push(["warn", "Address on neighbor island — consider switching to neighbor-island freight"]);
          }
          sizeFlags.forEach((f) => fyis.push([f.type === "stop" ? "stop" : "warn", f.text]));
          const dflags = draft?.flags || [];
          // Part 9.22: count gets a colored badge when > 0 (red if any risk-class, else amber).
          const flagCount = dflags.length + fyis.length;
          const hasRisk = fyis.some(([lvl]) => lvl === "stop") || dflags.some((f) => flagLevel(f.type) === "block");
          return (
            <div className="hb-flags">
              <div className="hb-flags-h" style={{ display: "flex", alignItems: "center", gap: 7 }}>FYIs / flags {flagCount > 0 ? <span className={"count-badge " + (hasRisk ? "risk" : "warn")}>{flagCount}</span> : <span style={{ opacity: .7 }}>(0)</span>}</div>
              {fyis.map(([lvl, text], i) => <div className="hb-flag" key={"fyi" + i}><span className={"dot " + (lvl === "stop" ? "stop" : lvl === "warn" ? "warn" : "info")} /><span>{text}</span></div>)}
              {dflags.map((f, i) => <div className="hb-flag" key={i}><span className={"dot " + FLAG_META[flagLevel(f.type)].dot} /><span>{f.text}</span></div>)}
              {dflags.length + fyis.length === 0 && <div className="hb-empty">No assumptions yet.</div>}
            </div>
          );
        })()}
      </div>
    );
  }

  return (
    <div className="hb-root">
      <style>{STYLE}</style>
      {kbPopup && (
        <div className="hb-overlay" onClick={() => setKbPopup(null)}>
          <div className="hb-modal" onClick={(e) => e.stopPropagation()}>
            <div className="hb-modal-h"><div><span className="kbt">{kbPopup.generic ? "Good to know" : "Material detail · from KB"}</span><span className="kbn">{kbPopup.name}</span></div><button className="hb-modal-x" onClick={() => setKbPopup(null)}>×</button></div>
            <div className="hb-modal-b">{kbPopup.body}{!kbPopup.generic && <div className="hb-modal-id">KB id: {kbPopup.id}</div>}</div>
          </div>
        </div>
      )}
      <div className="hb-wrap">
        <div className="hb-top">
          <div><div className="hb-title" style={{ display: "flex", alignItems: "center", gap: 10 }}><img src={wordmarkNavy} alt="HONBLUE" style={{ height: 24, width: "auto", display: "block" }} /><span style={{ fontWeight: 600, fontSize: 15, color: "var(--ink2)" }}>Sales Intake</span></div><div className="hb-sub">LFG Multi-Product · Prototype v2 · Rep-facing</div></div>
          <div className="hb-sub hb-mono">deterministic · KB-grounded · no data persisted</div>
        </div>
        <div className="hb-rail">{(mode === "scope" ? ["Customer", "Job", "Scope", "Lead", "Quote"] : STAGES).map((s, i) => {
          const active = i === stage, done = i < stage;
          const go = () => { if (!done) return; if (products.length > 0) setNavConfirm({ to: i, label: s }); else setStage(i); };
          return <div key={s} className={"hb-step " + (active ? "active" : done ? "done clickable" : "")} onClick={done ? go : undefined}><span className="n">0{i + 1}</span>{s}</div>;
        })}</div>
        {navConfirm && (
          <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap", border: "1px solid var(--accent-d)", background: "#F4EAD4", padding: "10px 14px", marginTop: -18, marginBottom: 26, fontSize: 13, color: "#5A3F0E" }}>
            <span>Going back to <b>{navConfirm.label}</b> won't delete your {products.length} product(s). Continue?</span>
            <span style={{ display: "inline-flex", gap: 8, marginLeft: "auto" }}>
              <button className="hb-btn sm" onClick={() => { setStage(navConfirm.to); setNavConfirm(null); }}>Yes, go back</button>
              <button className="hb-btn ghost sm" onClick={() => setNavConfirm(null)}>Stay here</button>
            </span>
          </div>
        )}

        {/* STAGE 1 — CUSTOMER */}
        {stage === 0 && (
          <div className="hb-card" style={{ maxWidth: 720 }}>
            <p className="hb-h">Stage 1 — Customer</p><p className="hb-q" style={{ fontSize: 14, fontWeight: 500, letterSpacing: 0 }}>Who is this for?<HoverHelp>In production this is pulled from SmartSuite for existing accounts (near-zero questions on repeat customers). Shown here for testing.</HoverHelp></p>
            <div className="hb-toggle" style={{ marginBottom: 18 }}>
              <button className={customer.existing === true ? "on" : ""} onClick={() => setCustomer({ ...customer, existing: true })}>Existing account</button>
              <button className={customer.existing === false ? "on" : ""} onClick={() => setCustomer({ ...customer, existing: false })}>New customer</button>
            </div>
            {customer.existing === true && (
              <div style={{ marginBottom: 14 }}>
                <div className="hb-field">
                  <label>Account (mock lookup)</label>
                  <select value={customer.name} onChange={(e) => {
                    const v = e.target.value;
                    const c = MOCK_HUBSPOT[v];
                    setCustomer({
                      ...customer,
                      name: v,
                      industry: c?.industry || "",
                      contactName: c?.contact.name || "",
                      email: c?.contact.email || "",
                      phone: c?.contact.phone || "",
                      properties: hospitalityProperties(c?.industry || ""),
                    });
                  }}>
                    <option value="">— select existing account —</option>
                    {Object.keys(MOCK_HUBSPOT).map((n) => <option key={n}>{n}</option>)}
                  </select>
                </div>
                {customer.name && <CRMCard name={customer.name} />}
              </div>
            )}
            {customer.existing === false && (
              <div>
                <div className="hb-row">
                  <div className="hb-field"><label>Company</label><input value={customer.name} onChange={(e) => setCustomer({ ...customer, name: e.target.value })} placeholder="Company name" /></div>
                  <div className="hb-field"><label>Contact name</label><input value={customer.contactName} onChange={(e) => setCustomer({ ...customer, contactName: e.target.value })} placeholder="First Last" /></div>
                  <div className="hb-field"><label>Email</label><input value={customer.email} onChange={(e) => setCustomer({ ...customer, email: e.target.value })} placeholder="name@company.com" /></div>
                  <div className="hb-field"><label>Phone</label><input value={customer.phone} onChange={(e) => setCustomer({ ...customer, phone: e.target.value })} placeholder="808-555-0100" /></div>
                  <div className="hb-field" style={{ gridColumn: "1 / -1" }}><label>Industry</label>
                    <select value={customer.industry} onChange={(e) => setCustomer({ ...customer, industry: e.target.value, properties: hospitalityProperties(e.target.value) })}><option value="">— select —</option>{CONFIG.industries.map((i) => <option key={i}>{i}</option>)}</select>
                  </div>
                </div>
                <label className="hb-opt" style={{ marginTop: 14, cursor: "pointer", background: customer.onboarding ? "var(--white)" : "var(--paper2)", borderColor: customer.onboarding ? "var(--ink)" : "var(--line)" }} onClick={() => setCustomer({ ...customer, onboarding: !customer.onboarding })}>
                  <span><span className="lab">{customer.onboarding ? "☑" : "☐"} Send new-customer onboarding form <HoverHelp>Pre-checked for new accounts — emails the customer our onboarding / account-setup form (terms, billing, contacts).</HoverHelp></span></span>
                </label>
              </div>
            )}
            {/* E-2 · Multi-contact for this job */}
            {customer.name && (() => {
              const acct = MOCK_HUBSPOT[customer.name];
              const added = customer.contacts || [];
              const roleOpts = ["Billing", "Approver", "Install/Facilities", "CC only"];
              const available = (acct?.contacts || []).filter((a) => !added.some((x) => x.email === a.email));
              const nc = customer._newContact || { name: "", title: "", email: "", phone: "", role: "CC only" };
              const setNC = (patch) => setCustomer((c) => ({ ...c, _newContact: { ...(c._newContact || { name: "", title: "", email: "", phone: "", role: "CC only" }), ...patch } }));
              const addContact = (ct) => setCustomer((c) => ({ ...c, contacts: [...(c.contacts || []), ct] }));
              const removeContact = (i) => setCustomer((c) => ({ ...c, contacts: c.contacts.filter((_, j) => j !== i) }));
              return (
                <div style={{ marginTop: 16, borderTop: "1px solid var(--line)", paddingTop: 14 }}>
                  <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "var(--ls-label)", color: "var(--ink2)", marginBottom: 8 }}>Contacts for this job</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", fontSize: 13, marginBottom: added.length ? 8 : 4 }}>
                    <span style={{ fontWeight: 600 }}>{customer.contactName || "Primary contact"}</span>
                    <span className="hb-mono" style={{ fontSize: 9, padding: "2px 6px", background: "var(--accent-d)", color: "var(--paper2)", letterSpacing: "var(--ls-chrome)" }}>PRIMARY / APPROVER</span>
                  </div>
                  {added.map((ct, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", fontSize: 13, marginBottom: 6 }}>
                      <span>{ct.name}{ct.title ? <span style={{ color: "var(--ink2)" }}> · {ct.title}</span> : null}</span>
                      <span className="hb-mono" style={{ fontSize: 9, padding: "2px 6px", background: "var(--ink)", color: "var(--paper2)", letterSpacing: "var(--ls-chrome)" }}>{ct.role.toUpperCase()}</span>
                      <button onClick={() => removeContact(i)} onMouseEnter={(e) => (e.currentTarget.style.color = "var(--stop)")} onMouseLeave={(e) => (e.currentTarget.style.color = "var(--ink2)")} style={{ marginLeft: "auto", background: "none", border: "none", color: "var(--ink2)", cursor: "pointer", fontSize: 12 }}>remove</button>
                    </div>
                  ))}
                  {!customer._addContactOpen ? (
                    <button className="hb-btn ghost sm" style={{ marginTop: 6 }} onClick={() => setCustomer((c) => ({ ...c, _addContactOpen: true }))}>+ Add another contact for this job</button>
                  ) : (
                    <div style={{ border: "1px solid var(--line)", background: "var(--paper2)", padding: "12px 14px", marginTop: 8 }}>
                      {available.length > 0 && (
                        <div className="hb-field" style={{ marginBottom: 10 }}>
                          <label>Select contact from account</label>
                          <select value="" onChange={(e) => { const a = available.find((x) => x.email === e.target.value); if (a) addContact({ ...a }); }}>
                            <option value="">— pick from {customer.name} —</option>
                            {available.map((a) => <option key={a.email} value={a.email}>{a.name} · {a.title} ({a.role})</option>)}
                          </select>
                        </div>
                      )}
                      <div style={{ fontSize: 12, color: "var(--ink2)", marginBottom: 8 }}>Or add a new contact:</div>
                      <div className="hb-row">
                        <div className="hb-field"><label>Name</label><input value={nc.name} onChange={(e) => setNC({ name: e.target.value })} placeholder="First Last" /></div>
                        <div className="hb-field"><label>Title</label><input value={nc.title} onChange={(e) => setNC({ title: e.target.value })} placeholder="Title" /></div>
                        <div className="hb-field"><label>Email</label><input value={nc.email} onChange={(e) => setNC({ email: e.target.value })} placeholder="name@company.com" /></div>
                        <div className="hb-field"><label>Phone</label><input value={nc.phone} onChange={(e) => setNC({ phone: e.target.value })} placeholder="808-555-0100" /></div>
                      </div>
                      <div style={{ marginTop: 8 }}>
                        <div style={{ fontSize: 10.5, textTransform: "uppercase", letterSpacing: "var(--ls-chrome)", color: "var(--ink2)", marginBottom: 6 }}>Role</div>
                        <div className="hb-pills">
                          {roleOpts.map((r) => <button key={r} type="button" className={"hb-pill-btn" + (nc.role === r ? " sel" : "")} onClick={() => setNC({ role: r })}>{r}</button>)}
                        </div>
                      </div>
                      <div style={{ marginTop: 10, display: "flex", gap: 8 }}>
                        <button className="hb-btn sm" disabled={!nc.name} onClick={() => { addContact({ name: nc.name, title: nc.title, email: nc.email, phone: nc.phone, role: nc.role }); setCustomer((c) => ({ ...c, _newContact: undefined, _addContactOpen: false })); }}>Add contact</button>
                        <button className="hb-btn ghost sm" onClick={() => setCustomer((c) => ({ ...c, _addContactOpen: false }))}>Done</button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })()}
            <div className="hb-nav"><span /><button className="hb-btn" disabled={customer.existing === null || !customer.name} onClick={() => { setJob((j) => j.so ? j : { ...j, so: "SO" + Math.floor(100000 + Math.random() * 900000) }); setStage(1); }}>Next: Job →</button></div>
          </div>
        )}

        {/* STAGE 2 — JOB */}
        {stage === 1 && (() => {
          // preliminary feasibility read from the target date (approximate — exact rush is per product)
          let dateRead = null;
          if (job.targetDate) {
            const due = new Date(job.targetDate + "T00:00:00"); const today = new Date(); today.setHours(0, 0, 0, 0);
            const avail = bizBetween(today, due);
            let band, color;
            if (avail >= 14) { band = "Comfortable for all products on a standard timeline."; color = "var(--ok)"; }
            else if (avail >= 9) { band = "Fine for most products; wallcovering or survey jobs may be tight."; color = "var(--ok)"; }
            else if (avail >= 5) { band = "Tight — likely a rush for most products."; color = "var(--warn)"; }
            else if (avail >= 1) { band = "Very tight — rush, and not achievable for some products."; color = "var(--stop)"; }
            else { band = "Today or past — rush, if achievable at all."; color = "var(--stop)"; }
            dateRead = { avail, band, color };
          }
          return (
          <div className="hb-card" style={{ maxWidth: 720 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12, flexWrap: "wrap" }}>
              <p className="hb-h" style={{ marginBottom: 0 }}>Stage 2 — The job</p>
              {job.so && <span className="hb-mono" style={{ fontSize: 12, fontWeight: 600, color: "var(--ink)", border: "1px solid var(--line)", background: "var(--paper2)", padding: "5px 10px", letterSpacing: "var(--ls-chrome)" }} title="Sales Order number — auto-generated; each product gets a -N suffix">{job.so}</span>}
            </div>
            <div className="hb-field" style={{ margin: "12px 0 18px" }}>
              <label>Job name / description</label>
              <div style={{ fontSize: 10, color: "var(--ink2)", textTransform: "none", letterSpacing: 0, marginTop: -2, marginBottom: 5 }}>Optional, but encouraged.</div>
              <input value={job.name} onChange={(e) => setJob({ ...job, name: e.target.value })} placeholder="e.g. Lobby Rebrand Q3, Fleet Refresh — 3 Vans" />
            </div>
            <div className="hb-posture">
              <button className={mode === "spec" ? "on" : ""} onClick={() => setMode("spec")}><div className="pt">Ready to spec it</div><div className="pd">We have the details — sizes, files, quantities. Build the full spec and quote.</div></button>
              <button className={mode === "scope" ? "on" : ""} onClick={() => setMode("scope")}><div className="pt">Just scoping it out</div><div className="pd">Early call. Capture what they want and rough intent now; fill in the details later.</div></button>
            </div>
            <p className="hb-q" style={{ borderTop: "1px solid var(--line)", paddingTop: 16, marginTop: 4 }}>A few things about the whole job<HoverHelp>{mode === "scope" ? "Rough is fine here — anything you don't know yet, leave blank or mark not sure. You're capturing a lead, not committing to a spec." : "This covers the customer's overall request. Each product you add can have its own due date and its own files — most jobs share one date, so we default to that and let you change any part."}</HoverHelp></p>
            <div className="hb-row" style={{ marginBottom: 6 }}>
              <div className="hb-field"><label>Target date (when they need it)</label><input type="date" value={job.targetDate} onChange={(e) => setJob({ ...job, targetDate: e.target.value })} /></div>
              {/* delivery method field moved to per-product in P1-F */}
            </div>
            {dateRead && (dateRead.color === "var(--ok)" ? (
              <div className="hb-mono" style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: "var(--ink2)", margin: "0 0 12px" }}>
                <span style={{ width: 8, height: 8, borderRadius: "50%", background: dateRead.color, flexShrink: 0 }} />
                <span><b style={{ color: "var(--ink)" }}>{dateRead.avail} working days out.</b> {dateRead.band} <span style={{ opacity: .8 }}>Exact rush is calculated per product as you spec.</span></span>
              </div>
            ) : (
              /* P-DS1: tight/rush timeline → bordered signal inset (warning vs risk). */
              <div className={"sig " + (dateRead.color === "var(--stop)" ? "sig-risk" : "sig-warning")} style={{ margin: "0 0 12px" }}>
                <b style={{ fontWeight: "var(--fw-value-critical)" }}>{dateRead.avail} working days out.</b> {dateRead.band} <span style={{ opacity: .85 }}>Exact rush is calculated per product as you spec.</span>
              </div>
            ))}
            {/* Bug 3: render unconditionally (was gated on job.targetDate, so it vanished on
                reload/reset before a date was typed). dateMode defaults to "flexible". */}
            <div style={{ marginBottom: 14 }}>
              <label style={{ display: "block", fontSize: 11, textTransform: "uppercase", letterSpacing: "var(--ls-label)", color: "var(--ink2)", marginBottom: 8 }}>Is that date firm?</label>
              <div className="hb-toggle" style={{ marginTop: 0, maxWidth: 360 }}>
                <button className={job.dateMode === "firm" ? "on" : ""} onClick={() => setJob({ ...job, dateMode: "firm" })}>Firm — can't slip</button>
                <button className={job.dateMode === "flexible" ? "on" : ""} onClick={() => setJob({ ...job, dateMode: "flexible" })}>Some flexibility</button>
              </div>
              <p className="hb-help" style={{ marginTop: 6, marginBottom: 0, fontSize: 11 }}>{job.dateMode === "firm" ? "Treated as a hard deadline — drives rush and feasibility." : "We'll target it but have room to negotiate if production needs it."}</p>
            </div>
            {/* P-UX3: job-level default delivery — products inherit this on Stage 3 (one-click override). */}
            <div style={{ marginBottom: 14 }}>
              <label style={{ display: "block", fontSize: 11, textTransform: "uppercase", letterSpacing: "var(--ls-label)", color: "var(--ink2)", marginBottom: 8 }}>Default delivery for this job</label>
              <select value={job.defaultFulfillmentId == null ? "__perproduct" : job.defaultFulfillmentId} onChange={(e) => setJob({ ...job, defaultFulfillmentId: e.target.value === "__perproduct" ? null : e.target.value })} style={{ maxWidth: 440, fontWeight: "var(--fw-value-critical)" }}>
                {fulfillmentOptions.map((f) => <option key={f.id} value={f.id}>{f.displayName}</option>)}
                <option value="__perproduct">I'll set this per product</option>
              </select>
              <p className="hb-help" style={{ marginTop: 6, marginBottom: 0, fontSize: 11 }}>You can change this for individual parts later.</p>
            </div>
            {/* P1-G: KB-driven "recognized program" picker, keyed off the customer's industry. Renders nothing when no industry is set/mapped. */}
            <UseCaseProgramPicker industryLabel={customer.industry} job={job} setJob={setJob} />

            {/* P1-G: "bigger project" downweighted into a collapsed accordion below the rest of Stage 2. */}
            <button type="button" className="disclosure-link" onClick={() => setProjOpen((o) => !o)} style={{ display: "flex", alignItems: "center", gap: 8, width: "100%", textAlign: "left", background: "none", border: "none", borderTop: "1px solid var(--line)", padding: "14px 0 2px", marginTop: 6, cursor: "pointer", fontSize: 12.5 }}>
              <span style={{ transform: projOpen ? "rotate(90deg)" : "none", transition: "transform .15s", display: "inline-block", fontSize: 14 }}>›</span>
              <span>This is part of a larger renovation / capital project{job.project === "multi" && job.projectName && job.projectName !== "__new" ? ` · ${job.projectName}` : ""}</span>
            </button>
            {projOpen && (
              <div style={{ marginTop: 8 }}>
                <label className="hb-opt" style={{ marginBottom: job.project === "multi" ? 10 : 4, cursor: "pointer", background: job.project === "multi" ? "var(--white)" : "var(--paper2)", borderColor: job.project === "multi" ? "var(--ink)" : "var(--line)" }} onClick={() => setJob({ ...job, project: job.project === "multi" ? "" : "multi" })}>
                  <span><span className="lab">{job.project === "multi" ? "☑" : "☐"} Part of a bigger project <HoverHelp>e.g. a hotel renovation or multi-phase rollout where this is one job among several — links this job (and its parts) under a shared project. Mock: in production the project list and rollup come from SmartSuite. Note: a "project" here sits above the job (spanning multiple quotes over time), not as phases within this one job.</HoverHelp></span></span>
                </label>
                {job.project === "multi" && (
                  <div style={{ border: "1px solid #2A5A74", background: "#EEF4F7", padding: "14px 16px", marginBottom: 4 }}>
                    <div className="hb-field" style={{ marginBottom: 10 }}>
                      <label>Which project?</label>
                      <select value={job.projectName} onChange={(e) => setJob({ ...job, projectName: e.target.value })} style={{ background: "var(--white)" }}>
                        <option value="">— select existing or start new —</option>
                        {CONFIG.mockProjects.map((p) => <option key={p} value={p}>{p}</option>)}
                        <option value="__new">+ New project…</option>
                      </select>
                    </div>
                    {job.projectName === "__new" && <div className="hb-field" style={{ marginBottom: 10 }}><label>New project name</label><input value={job._newProjectName || ""} onChange={(e) => setJob({ ...job, _newProjectName: e.target.value })} placeholder="e.g. Kahala Mall Refresh" /></div>}
                    {job.projectName && job.projectName !== "__new" && (
                      <div style={{ fontSize: 12, color: "#1E4A66", lineHeight: 1.5 }}>
                        This job rolls up under <b>{job.projectName}</b>. Every part you spec here is tagged to it, so the project view shows all phases and jobs together for coordination and reporting.
                        <div className="hb-mono" style={{ fontSize: 10.5, textTransform: "uppercase", letterSpacing: "var(--ls-chrome)", color: "#2A5A74", marginTop: 10, marginBottom: 5 }}>Other jobs already in this project (mock)</div>
                        <div style={{ fontSize: 11.5 }}>· Phase 1 — Exterior signage <span style={{ opacity: .7 }}>(delivered Mar 2026)</span><br />· Phase 2 — Lobby wallcovering <span style={{ opacity: .7 }}>(in production)</span><br />· <b>This job</b> — adds to the project</div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
            {/* delivery is no longer a Stage-2 gate (moved to per-product in P1-F) */}
            <div className="hb-nav"><button className="hb-btn ghost" onClick={() => setStage(0)}>← Back</button><button className="hb-btn" disabled={!!job._programsLoading} title={job._programsLoading ? "Loading program suggestions…" : undefined} onClick={() => setStage(2)}>{mode === "scope" ? "Next: What do they want? →" : "Next: Products →"}</button></div>
          </div>
          );
        })()}

        {/* STAGE 3 — PRODUCTS */}
        {stage === 2 && mode === "spec" && (
          <div className="hb-grid">
            <div>
              {products.length > 0 && !draft && (
                <div style={{ marginBottom: 18 }}>
                  <p className="hb-h">Products on this job ({products.length})</p>
                  {products.map((p, i) => (
                    <div className={"hb-sku" + (p.custom ? " custom" : "")} key={i}>
                      <div className="hb-sku-h">
                        <span className="nm">{p.comp.product}<span className="hb-tag">{p.custom ? "✨ Custom" : p.label}</span>{p.clonedFrom && <span className="hb-lineage">↳ clone of SKU {p.clonedFrom.sku}</span>}</span>
                        <span style={{ display: "inline-flex", alignItems: "center" }}>
                          <span className="ix">{p.soId || `SKU ${String(i + 1).padStart(2, "0")}`}</span>
                          <span className="hb-sku-act">
                            <button type="button" className="del" onClick={() => { if (confirm(`Remove SKU ${String(i + 1).padStart(2, "0")} (${p.comp.product})?`)) deleteProduct(i); }} title="Remove this part">🗑 Remove</button>
                          </span>
                        </span>
                      </div>
                      {p.custom ? (
                        <div className="hb-sku-custom-b">
                          {p.customDesc && <div className="desc">"{p.customDesc}"</div>}
                          <div className="meta">
                            {p.answers._customScope && <span><b>scope:</b> {p.answers._customScope}</span>}
                            {p.quantity.originals > 0 && <span><b>qty:</b> ~{p.quantity.originals}</span>}
                            <span><b>status:</b> specialist consult pending</span>
                          </div>
                        </div>
                      ) : (
                        <>
                          <div className="hb-sku-b"><div className="hb-kv"><span className="k">qty</span><span>{qtyTotal(p.answers)} ({p.quantity.originals}/{p.quantity.copies})</span></div><div className="hb-kv"><span className="k">size</span><span>{dimLabel(p.answers.dimensions, qtyTotal(p.answers)) || "—"}</span></div></div>
                          <div style={{ padding: "0 16px 12px" }}><button className="hb-btn ghost sm" onClick={() => cloneProduct(i)}>⎘ Clone this part</button></div>
                        </>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {!draft && (
                <div className="hb-card">
                  <p className="hb-h">Stage 3 — Products {products.length > 0 ? "(add another)" : ""}</p>
                  <p className="hb-q">{products.length === 0 ? "Which product is the customer asking about?" : "Anything else for this job?"}<HoverHelp>Each product has its own question flow. Linear with loop-back — spec one fully, then come back to add the next. Tap the (i) on any option for the exact material detail from the knowledge base.</HoverHelp></p>
                  {pendingScope.length > 0 && (
                    <div style={{ border: "1px solid var(--accent-d)", background: "var(--paper2)", padding: "12px 14px", marginBottom: 14 }}>
                      <div className="hb-mono" style={{ fontSize: 10.5, textTransform: "uppercase", letterSpacing: ".06em", color: "var(--accent-d)", marginBottom: 8 }}>From scoping — {pendingScope.length} item(s) still to spec</div>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>{pendingScope.map((it, i) => <button key={i} className="hb-btn ghost sm" onClick={() => promoteScopeItem(it)}>{PRODUCTS[it.product].label}{it.qty ? ` · ~${it.qty}` : ""} →</button>)}</div>
                      <p className="hb-help" style={{ marginTop: 8, marginBottom: 0, fontSize: 11 }}>Tap one to open its full spec with the rough details pre-filled.</p>
                    </div>
                  )}
                  <ProductPicker
                    job={job}
                    customer={customer}
                    search={productSearch}
                    setSearch={setProductSearch}
                    searchRef={productSearchRef}
                    onPick={pickKbProduct}
                    onCustom={() => startCustomProduct()}
                  />
                  <div className="hb-nav">
                    <button className="hb-btn ghost" onClick={() => setStage(1)}>← Back</button>
                    {products.length > 0 && <button className="hb-btn" onClick={() => setStage(3)}>Done — review job →</button>}
                  </div>
                </div>
              )}

              {draft && draft.custom && (
                <div className="hb-card">
                  <p className="hb-h">Custom / Specialist Consult</p>
                  <div className="hb-custom-banner">
                    <b>✨ This project doesn't fit a standard product.</b> Capture what the customer is trying to do; a specialist will scope the materials, timeline, and pricing before the quote goes out.
                    <span className="mock">Mock — real routing wires to scheduling + Slack notification</span>
                  </div>

                  {/* Inherit the due-bar treatment for consistency */}
                  {(() => {
                    const hasJobDate = !!job.targetDate;
                    const isOverride = hasJobDate && draft.answers._partDue && draft.answers._partDue !== job.targetDate;
                    const showPicker = !hasJobDate || isOverride || dueEdit;
                    return (
                      <div className="hb-duebar">
                        <span className="lbl">Due:</span>
                        {!showPicker ? (
                          <>
                            <span className="dt">{draft.answers._partDue}</span>
                            <span className="tag">(Inherited from Job)</span>
                            <button className="lnk" onClick={() => setDueEdit(true)}>✎ Change</button>
                          </>
                        ) : (
                          <>
                            <input type="date" value={draft.answers._partDue || ""} onChange={(e) => setBasic("_partDue", e.target.value)} autoFocus={dueEdit} />
                            {hasJobDate && isOverride && <span className="tag diff">≠ job ({job.targetDate})</span>}
                            {hasJobDate && <button className="lnk" onClick={() => { setBasic("_partDue", job.targetDate); setDueEdit(false); }}>↩ Reset to job</button>}
                          </>
                        )}
                      </div>
                    );
                  })()}

                  <div className="hb-field" style={{ marginBottom: 14 }}>
                    <label>Project name <span style={{ color: "var(--stop)" }}>*</span></label>
                    <input value={draft.answers._customName} onChange={(e) => setBasic("_customName", e.target.value)} placeholder="e.g., Day/Night Koi tower wrap — 9 stories" />
                  </div>
                  <div className="hb-pfield" style={{ marginBottom: 14 }}>
                    <label>What's the customer trying to do? <span style={{ color: "var(--stop)" }}>*</span></label>
                    <textarea value={draft.answers._customDesc} onChange={(e) => setBasic("_customDesc", e.target.value)} placeholder="Describe the project in their words — what they're trying to accomplish, what inspired them, what constraints they mentioned." />
                  </div>
                  <div className="hb-row" style={{ marginBottom: 14 }}>
                    <div className="hb-field">
                      <label>Rough scope / size</label>
                      <input value={draft.answers._customScope} onChange={(e) => setBasic("_customScope", e.target.value)} placeholder="e.g., 9-story facade, ~12 panels" />
                    </div>
                    <div className="hb-field">
                      <label>Approximate quantity</label>
                      <input value={draft.answers._customQty} onChange={(e) => setBasic("_customQty", e.target.value.replace(/[^0-9]/g, ""))} placeholder="e.g., 1, 12, 500" />
                    </div>
                  </div>
                  <div className="hb-pfield" style={{ marginBottom: 16 }}>
                    <label>Internal notes for the specialist</label>
                    <textarea value={draft.answers._customNotes} onChange={(e) => setBasic("_customNotes", e.target.value)} placeholder="Context for the specialist — references, install constraints, deadline pressure, budget signals, anything the customer said in passing." />
                  </div>

                  {/* Mock routing display */}
                  <div className="hb-custom-route">
                    <span className="lab">Routes to</span>
                    <span className="who">Specialist consult queue · {customer.industry?.includes("Healthcare") ? "Kim (healthcare specialist — mock)" : customer.industry?.includes("Hospitality") ? "Stan (hospitality specialist — mock)" : "Stan / Kim — assigned by triage (mock)"}</span>
                    <span className="t">+ #lfg-custom-projects Slack notification + SmartSuite opportunity flagged "specialist-pending"</span>
                  </div>

                  <div className="hb-nav">
                    <button className="hb-btn ghost" onClick={() => { setDraft(null); setSelProd(null); }}>✕ Cancel</button>
                    <button className="hb-btn" disabled={!draft.answers._customName.trim() || !draft.answers._customDesc.trim()} onClick={commitCustomProduct}>✓ Route to Specialist</button>
                  </div>
                </div>
              )}

              {draft && !draft.custom && flow && (
                <div className="hb-card">
                  <p className="hb-h">{productDisplayName(selProd)} · Product Spec{draft.clone ? " · Clone" : ""}</p>

                  {/* Due-date utility line — inherited from job by default, override via ✎ Change */}
                  {(() => {
                    const hasJobDate = !!job.targetDate;
                    const isOverride = hasJobDate && draft.answers._partDue && draft.answers._partDue !== job.targetDate;
                    const showPicker = !hasJobDate || isOverride || dueEdit;
                    return (
                      <div className="hb-duebar">
                        <span className="lbl">Due:</span>
                        {!showPicker ? (
                          <>
                            <span className="dt">{draft.answers._partDue}</span>
                            <span className="tag">(Inherited from Job)</span>
                            <button className="lnk" onClick={() => setDueEdit(true)}>✎ Change</button>
                          </>
                        ) : (
                          <>
                            <input type="date" value={draft.answers._partDue || ""} onChange={(e) => setBasic("_partDue", e.target.value)} autoFocus={dueEdit} />
                            {hasJobDate && isOverride && <span className="tag diff">≠ job ({job.targetDate})</span>}
                            {hasJobDate && <button className="lnk" onClick={() => { setBasic("_partDue", job.targetDate); setDueEdit(false); }}>↩ Reset to job</button>}
                          </>
                        )}
                      </div>
                    );
                  })()}

                  {draft.clone && (() => {
                    const a = draft.answers;
                    const locQ = PRODUCTS[selProd].flow.questions.location;
                    const rows = [
                      { label: "Quantity", val: `${qtyTotal(a)} (${parseInt(a._originals) || 0} new / ${parseInt(a._copies) || 0} reprint)` },
                      { label: "Size", val: dimLabel(a.dimensions, qtyTotal(a)) || "—" },
                      { label: "Files", val: CONFIG.artworkOptions.find((o) => o.value === a._partArtwork)?.label || "—" },
                    ];
                    if (locQ && a.location) rows.push({ label: "Location", val: locQ.options.find((o) => o.value === a.location)?.label || a.location });
                    return (
                      <div className="hb-clone">
                        <div className="hb-clone-h">↳ Cloned from SKU {draft.clone.fromSku} — {draft.clone.fromName}</div>
                        <div className="hb-clone-s">Everything carried over — this is a <b>new original</b> (its own part), not a reprint. Here's what came across; edit anything below that should differ, then confirm.</div>
                        {rows.map((r, i) => (
                          <div className="hb-crow" key={i}><div className="cf"><b>{r.label}</b><span className="cv">{r.val}</span></div></div>
                        ))}
                        {draft.clone.confirmed
                          ? <div className="hb-ov-approved" style={{ marginTop: 8 }}>✓ Reviewed — ready to add as a new part.</div>
                          : <div style={{ marginTop: 10 }}><button className="hb-btn sm" onClick={confirmClone}>✓ I've reviewed what carried over</button></div>}
                      </div>
                    );
                  })()}

                  {/* E-3 · Match previous job spec — existing accounts with a prior same-product job */}
                  {(() => {
                    const acct = customer.existing ? MOCK_HUBSPOT[customer.name] : null;
                    const prior = acct?.recentJobs?.find((j) => j.product === selProd && j.matchSpec);
                    if (!prior) return null;
                    return (
                      <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap", border: "1px solid #2A5A74", background: "#EEF4F7", padding: "10px 14px", marginBottom: 16, fontSize: 13, color: "#1E4A66" }}>
                        <span><b>{customer.name}</b> had a {PRODUCTS[selProd].label} job on {prior.date} — {prior.matchSpec.label}.</span>
                        <span style={{ display: "inline-flex", gap: 8, marginLeft: "auto" }}>
                          <button className="hb-btn ghost sm" onClick={() => openInfo("Prior job — " + prior.date, `${prior.what} · $${prior.amount.toLocaleString()}. Matching pre-fills the spec answers below; each shows a “matched” badge so you can confirm or override.`)}>View</button>
                          <button className="hb-btn sm" onClick={() => applyMatchSpec(prior.matchSpec)}>Match that spec</button>
                        </span>
                      </div>
                    );
                  })()}

                  {/* ===== UNIVERSAL BASICS BLOCK (same for every product) ===== */}
                  <div style={{ border: "1px solid var(--line)", background: "var(--paper2)", padding: "16px 16px 18px", marginBottom: 20 }}>
                    <p className="hb-q" style={{ fontSize: 15, marginBottom: 14 }}>The basics</p>

                    {/* Quantity — Originals + Copies always-visible (P-UX1). */}
                    <div style={{ marginBottom: 16 }}>
                      <div className="hb-row" style={{ maxWidth: 280 }}>
                        <div className="hb-field" style={{ maxWidth: 130 }}>
                          <label>Originals<button className="hb-iq" onClick={() => openInfo("Originals", "Unique files that each need setup and a proof. One part can have several — e.g. a sign with 3 different design layers = 3 new designs.")}>i</button></label>
                          <input value={draft.answers._originals} onChange={(e) => setBasic("_originals", e.target.value.replace(/[^0-9]/g, ""))} placeholder="1" />
                        </div>
                        <div className="hb-field" style={{ maxWidth: 130 }}>
                          <label>Copies<button className="hb-iq" onClick={() => openInfo("Copies", "More of an existing design — no new setup or proof needed.")}>i</button></label>
                          <input value={draft.answers._copies} onChange={(e) => setBasic("_copies", e.target.value.replace(/[^0-9]/g, ""))} placeholder="0" />
                        </div>
                      </div>
                      {qtyTotal(draft.answers) > 0 && <div className="hb-mono" style={{ marginTop: 8, fontSize: 12, color: "var(--ink2)" }}>Total: <b style={{ color: "var(--ink)" }}>{qtyTotal(draft.answers)} pc{qtyTotal(draft.answers) > 1 ? "s" : ""}</b> ({parseInt(draft.answers._originals) || 0} new + {parseInt(draft.answers._copies) || 0} reprint)</div>}
                    </div>

                    {/* Size — compact W/H; disclaimer behind the (i). */}
                    <div style={{ marginBottom: 16 }}>
                      <label style={{ display: "block", fontSize: 11, textTransform: "uppercase", letterSpacing: ".08em", color: "var(--ink2)", marginBottom: 5 }}>Size<button className="hb-iq" onClick={() => openInfo("Size", "Enter measurements for the quote. The client confirms final measurements when they approve the quote. For survey-required products, enter rough dimensions — final dimensions come from the HONBLUE site survey.")}>i</button></label>
                      <DimInput value={draft.answers.dimensions} totalQty={qtyTotal(draft.answers)} productKey={selProd} onChange={setDims} survey={draft.answers._sched} onSurvey={(patch) => setBasic("_sched", { ...(draft.answers._sched || {}), ...patch })} />
                    </div>

                    {/* Per-part files — orthogonal axes: QUALITY (_filesState) + DELIVERY
                        (_filesDelivery). Print-ready / Some files / Design each get the
                        link-vs-upload sub-toggle + a "Notes to Prepress / Design" textarea (P-UX5). */}
                    {(() => {
                      const nf = normFiles(draft.answers, selProd, liveComp);
                      const q = nf.quality, dlv = nf.delivery;
                      const setQ = (qk) => setBasic("_filesState", qk);
                      const top = [
                        { key: "print_ready", label: "Print-ready files" },
                        { key: "partial", label: "Some files — prepress needed" },
                        { key: "design", label: "Design help needed" },
                        ...(productSupportsCatalog(selProd) ? [{ key: "catalog", label: "Catalog / template selection" }] : []),
                        { key: "none", label: "No files needed" },
                      ];
                      const placeholder = q === "design" ? "Describe the design ask — references, target style, must-haves"
                        : q === "partial" ? "What's missing or needs prepress cleanup?"
                        : q === "none" ? "Anything production should know? (e.g. customer-supplied graphic, frame only, install existing)"
                        : "Any color profile, file prep, or RIP notes for prepress?";
                      return (
                        <div>
                          <label style={{ display: "block", fontSize: 11, textTransform: "uppercase", letterSpacing: ".08em", color: "var(--ink2)", marginBottom: 6 }}>Files for this part</label>
                          <div className="hb-pills" style={{ marginBottom: 4 }}>
                            {top.map((o) => <button key={o.key} type="button" className={"hb-pill-btn" + (q === o.key ? " sel" : "")} onClick={() => setQ(o.key)}>{o.label}</button>)}
                          </div>
                          {/* Part 9.23: explain why "No files needed" was auto-selected (no rep choice yet). */}
                          {q === "none" && !draft.answers._filesState && <p style={{ fontSize: 11, fontStyle: "italic", color: "var(--ink2)", margin: "6px 0 0" }}>Pre-selected because this product is frame-only or survey-first.</p>}
                          {q === "design" && <div className="sig sig-warning" style={{ fontSize: 12, marginTop: 8 }}>Design adds production time and pricing is preliminary until hours are confirmed.</div>}
                          {/* Delivery sub-toggle — applies to every state that involves files. */}
                          {nf.needsFiles && (
                            <div style={{ marginTop: 8 }}>
                              <div style={{ fontSize: 11, color: "var(--ink2)", marginBottom: 4 }}>Where are they coming from?</div>
                              <div className="hb-pills" style={{ marginBottom: 6 }}>
                                <button type="button" className={"hb-pill-btn" + (dlv === "send_link" ? " sel" : "")} onClick={() => setBasic("_filesDelivery", "send_link")}>Customer uploads via link</button>
                                <button type="button" className={"hb-pill-btn" + (dlv === "upload" ? " sel" : "")} onClick={() => setBasic("_filesDelivery", "upload")}>I'll upload here</button>
                              </div>
                              {dlv === "send_link" && (
                                <div className="hb-field" style={{ maxWidth: 360 }}><label>Send upload link to</label><input value={draft.answers._fileUploadEmail ?? (customer.email || "")} onChange={(e) => setBasic("_fileUploadEmail", e.target.value)} placeholder="name@company.com" /></div>
                              )}
                              {dlv === "upload" && (
                                <div style={{ border: "1.5px dashed var(--line)", background: "var(--white)", padding: "18px 16px", textAlign: "center" }}>
                                  <div className="hb-mono" style={{ fontSize: 12, color: "var(--ink2)" }}>⬆ Drag files here, or <span style={{ color: "var(--accent-d)", textDecoration: "underline", cursor: "pointer" }}>browse</span><HoverHelp>Mock uploader — real uploads route to the file server (FTP, set up elsewhere).</HoverHelp></div>
                                </div>
                              )}
                            </div>
                          )}
                          {q === "catalog" && (
                            <div className="hb-field" style={{ marginTop: 8, maxWidth: 360 }}><label>Catalog / template selection</label><input value={draft.answers._catalogSku || ""} onChange={(e) => setBasic("_catalogSku", e.target.value)} placeholder="e.g. Fasara SH2FGCH Charcoal" /></div>
                          )}
                          {/* Notes to Prepress / Design — print-ready / partial / design AND no-files
                              (replaces the old "what's being installed" line); styled like Notes to Planner. */}
                          {(nf.needsFiles || q === "none") && (
                            <div style={{ marginTop: 14 }}>
                              <label style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", fontSize: 11, textTransform: "uppercase", letterSpacing: ".08em", color: "var(--ink2)", marginBottom: 6 }}>
                                Notes to Prepress / Design
                                <span style={{ fontFamily: "IBM Plex Mono, monospace", fontSize: 8.5, padding: "2px 6px", background: "var(--ink)", color: "var(--paper2)", letterSpacing: ".06em" }}>INTERNAL ONLY — NOT SHOWN TO CUSTOMER</span>
                              </label>
                              <textarea value={draft.answers._prepressNotes || ""} onChange={(e) => setBasic("_prepressNotes", e.target.value)} rows={4} placeholder={placeholder} style={{ width: "100%", boxSizing: "border-box", resize: "vertical", fontFamily: "inherit", fontSize: 13, lineHeight: 1.5, padding: "10px 12px", border: "1px solid var(--line)", background: "var(--white)", color: "var(--ink)" }} />
                            </div>
                          )}
                        </div>
                      );
                    })()}
                  </div>
                  {/* ===== END BASICS ===== */}

                  {!basicsComplete && <p className="hb-help" style={{ borderTop: "1px dashed var(--line)", paddingTop: 16 }}>Fill in the basics above, then we'll ask the few questions specific to {PRODUCTS[selProd].label.toLowerCase()}.</p>}

                  {basicsComplete && <p className="hb-h" style={{ borderTop: "1px dashed var(--line)", paddingTop: 16 }}>About this {PRODUCTS[selProd].label.toLowerCase()}</p>}

                  {/* Indoor / Outdoor — dropdown (moved from Basics, P-UX1). Smart default from
                      the resolved substrate's KB use_context; atypical-use chip when changed. */}
                  {basicsComplete && exposureQ && (() => {
                    const subs = PRODUCT_SUBSTRATES[selProd] || [];
                    const uc = (subs.find((s) => s.id === liveComp?.substrate) || subs[0])?.use_context || "";
                    const dir = /^outdoor/.test(uc) ? "Outdoor" : /^indoor|pop_retail/.test(uc) ? "Indoor" : null; // null = ambiguous
                    const dirOf = (o) => /out|ext/i.test(o.value + " " + o.label) ? "Outdoor" : /in|int/i.test(o.value + " " + o.label) ? "Indoor" : null;
                    const opts = (exposureQ?.options || []).filter((o) => !o.isUnknown);
                    const defOpt = dir ? opts.find((o) => dirOf(o) === dir) : null;
                    const cur = draft.answers[exposureQ.id] || (defOpt ? defOpt.value : "");
                    const curDir = dirOf({ value: cur, label: "" });
                    const atypical = dir && curDir && curDir !== dir;
                    return (
                      <div style={{ marginBottom: 18 }}>
                        <label style={{ display: "block", fontSize: 11, textTransform: "uppercase", letterSpacing: ".08em", color: "var(--ink2)", marginBottom: 6 }}>Indoor / Outdoor</label>
                        <select value={cur} onChange={(e) => setBasic(exposureQ.id, e.target.value)} style={{ maxWidth: 240 }}>
                          {!dir && <option value="">— select —</option>}
                          {opts.map((o) => <option key={o.value} value={o.value}>{dirOf(o) || o.label}</option>)}
                        </select>
                        {atypical && <div style={{ marginTop: 6, display: "inline-block", fontSize: 11, color: "var(--warn)", background: "#FBE9DD", border: "1px solid var(--warn)", borderRadius: 4, padding: "2px 8px" }}>Atypical use — substrate recommendation will adjust</div>}
                      </div>
                    );
                  })()}

                  {basicsComplete && visibleQs.map((q, i) => {
                    if (i > activeIndex) return null;
                    const ans = draft.answers, answered = i < activeIndex;
                    // P-UX1 render-mode audit: binary/ternary with no option notes → dropdown;
                    // option notes carry meaning → keep pill/opt rows. (q.render overrides.)
                    // Bug 1 guard: custom-rendered questions (glass_type / install_side) have no
                    // options array — `(q.options || [])` prevents an undefined.filter() white-screen.
                    const realOpts = (q.options || []).filter((o) => !o.isUnknown);
                    const asDropdown = q.render ? q.render === "dropdown" : (q.type === "single" && !q.proxy && realOpts.length <= 3 && realOpts.every((o) => !o.note && !o.routeOut));
                    return (
                      <div key={q.id} style={{ opacity: answered ? 0.55 : 1, marginBottom: 22, borderBottom: i === activeIndex ? "none" : "1px dotted var(--line2)", paddingBottom: i === activeIndex ? 4 : 0 }}>
                        <p className="hb-q" style={{ fontSize: 16 }}>{q.label}
                          {q.optional && <span className="hb-pill" style={{ background: "var(--line2)", color: "var(--ink2)" }}>optional</span>}
                          {!q.optional && q.unknown === "show_stopper" && <span className="hb-pill stop">required</span>}
                          {!q.optional && q.unknown === "proxy" && <span className="hb-pill proxy">we can work it out</span>}
                          {!q.optional && q.unknown === "default" && <span className="hb-pill def">we'll confirm if unsure</span>}
                          {!q.optional && q.unknown === "range" && <span className="hb-pill range">estimate ok</span>}
                          {draft.answers["_matched_" + q.id] && <span className="hb-pill" style={{ background: "#D5E8DB", color: "#1E4A66" }}>← matched</span>}
                        </p>
                        {q.help && !answered && <p className="hb-help">{q.help}</p>}
                        {draft.answers["_guess_" + q.id] && !answered && <p className="hb-mono" style={{ fontSize: 11, color: "var(--accent-d)", marginTop: -6, marginBottom: 10 }}>Pre-filled from {customer.name || "the customer"}'s industry ({customer.industry}) — confirm or change</p>}
                        {q.type === "single" && asDropdown && (
                          <select value={ans[q.id] || ""} onChange={(e) => answer(q.id, e.target.value, q)} style={{ maxWidth: 300 }}>
                            <option value="">— select —</option>
                            {(q.options || []).map((o) => <option key={o.value} value={o.value}>{o.isUnknown ? "Not sure" : o.label}</option>)}
                          </select>
                        )}
                        {/* P17: custom-rendered Window Graphic questions (glass type + install side). */}
                        {q.render === "custom" && q.id === "glass_type" && (() => {
                          const sub = ans._substrateId || liveComp?.substrate;
                          const isPerf = sub === "3m-8170-perforated-window";
                          const cat = ans.glass_type, tint = ans._glassTint || "standard";
                          const pick = (v) => { setBasic("_glassNeedsVerification", v === "low_e" || v === "double_pane"); setBasic("_glassType", v === "tinted" ? "tinted_" + (ans._glassTint || "standard") : v); answer(q.id, v, q); };
                          const GLASS = [["standard", "Standard clear glass"], ["tinted", "Tinted glass"], ["low_e", "Low-E or treated glass"], ["tempered", "Tempered / safety glass"], ["double_pane", "Double-pane / IGU"], ["not_sure", "Not sure"]];
                          return (
                            <div>
                              <div className="hb-pills">{GLASS.map(([v, l]) => <button key={v} type="button" className={"hb-pill-btn" + (cat === v ? " sel" : "")} onClick={() => pick(v)}>{l}</button>)}</div>
                              {cat === "tinted" && (
                                <div style={{ marginTop: 8 }}>
                                  <div style={{ fontSize: 11, color: "var(--ink2)", marginBottom: 4 }}>Tint detail</div>
                                  <div className="hb-pills">{[["standard", "Standard tinted"], ["anti_reflective", "Anti-reflective coated"], ["scratch_resistant", "Scratch-resistance coated"]].map(([v, l]) => <button key={v} type="button" className={"hb-pill-btn" + (tint === v ? " sel" : "")} onClick={() => { setBasic("_glassTint", v); setBasic("_glassType", "tinted_" + v); }}>{l}</button>)}</div>
                                </div>
                              )}
                              {cat === "tinted" && (tint === "anti_reflective" || tint === "scratch_resistant") && isPerf && <div className="sig sig-risk" style={{ marginTop: 10, fontSize: 12 }}>⛔ Perforated film not compatible with coated glass per 3M PB §1.D. Please choose a different substrate (e.g. IJ8150 Clear-View) or change the glass surface.</div>}
                              {(cat === "low_e" || cat === "double_pane") && <div className="sig sig-warning" style={{ marginTop: 10, fontSize: 12 }}>Low-E and treated glass may need film compatibility verification before production. We'll confirm with you before final approval.</div>}
                              {cat === "tempered" && <div className="sig sig-warning" style={{ marginTop: 10, fontSize: 12 }}>Dark or high-opacity artwork on sunlit tempered glass can cause thermal stress and breakage (3M PB IJ8150 §Caution). We'll verify your artwork ink coverage before production.</div>}
                              {cat === "not_sure" && <div style={{ marginTop: 8, fontSize: 12, color: "var(--ink2)" }}>We'll confirm during the site survey.{ans.dimensions?.mode !== "survey" && <button type="button" className="hb-btn ghost sm" style={{ marginLeft: 8 }} onClick={() => setBasic("dimensions", { ...(ans.dimensions || {}), mode: "survey" })}>Flag site survey</button>}</div>}
                            </div>
                          );
                        })()}
                        {q.render === "custom" && q.id === "install_side" && (() => {
                          const sub = ans._substrateId || liveComp?.substrate;
                          const isPerf = sub === "3m-8170-perforated-window";
                          const cur = ans.install_side;
                          const SIDE = [["inside", "Inside surface of glass (interior application)", "Most common for office partitions, interior decorative work, and FLEXcon two-sided systems"], ["outside", "Outside surface of glass (exterior application)", "Required for perforated one-way vision (first-surface only) and most storefront installs"], ["not_sure", "Not sure", "We'll confirm during the site survey or pre-install scope review."]];
                          return (
                            <div className="hb-opts">
                              {SIDE.map(([v, l, n]) => <div key={v} className={"hb-opt" + (cur === v ? " sel" : "")} onClick={() => { setBasic("_installSide", v); answer(q.id, v, q); }}><span><span className="lab">{l}</span><span className="note">{n}</span></span></div>)}
                              {cur === "inside" && isPerf && <div className="sig sig-risk" style={{ marginTop: 10, fontSize: 12 }}>⛔ Perforated film is first-surface only per 3M PB §1. Inside-mounted application defeats the one-way vision design. Please select Outside surface or change substrate.</div>}
                            </div>
                          );
                        })()}
                        {q.type === "single" && q.render !== "custom" && !asDropdown && q.pill && (
                          <div className="hb-pills">
                            {(q.options || []).map((o) => {
                              const sel = ans[q.id] === o.value || (o.isUnknown && ans[q.id] === "unknown");
                              return (
                                <button key={o.value} type="button"
                                  className={"hb-pill-btn" + (sel ? " sel" : "") + (o.isUnknown ? " unk" : "") + (o.routeOut ? " routeout" : "")}
                                  onClick={() => answer(q.id, o.value, q)}>
                                  {o.label}{o.note && <button className="hb-iq" onClick={(e) => { e.stopPropagation(); openInfo(o.label, o.note); }}>i</button>}
                                </button>
                              );
                            })}
                          </div>
                        )}
                        {q.type === "single" && q.render !== "custom" && !asDropdown && !q.pill && (
                          <div className="hb-opts">
                            {(q.options || []).map((o) => {
                              const sel = ans[q.id] === o.value || (o.isUnknown && ans[q.id] === "unknown");
                              return (
                                <div key={o.value} className={"hb-opt" + (sel ? " sel" : "") + (o.isUnknown ? " unk" : "") + (o.routeOut ? " routeout" : "")} onClick={() => answer(q.id, o.value, q)}>
                                  <span><span className="lab">{o.label}</span>{o.note && <span className="note">{o.note}</span>}</span>
                                  {o.kb && <button className="hb-info" onClick={(e) => { e.stopPropagation(); openKb(o.kb); }} title="Material detail">i</button>}
                                </div>
                              );
                            })}
                            {q.optional && !answered && <div style={{ marginTop: 10 }}><button className="hb-btn ghost sm" onClick={() => skipOptional(q.id, q)}>Skip — not applicable →</button></div>}
                          </div>
                        )}
                        {q.type === "multi" && (() => {
                          const arr = Array.isArray(ans[q.id]) ? ans[q.id] : [];
                          const expanded = arr.length > 0 || ans["_expand_" + q.id];
                          if (!expanded) {
                            return (
                              <div>
                                <button className="hb-btn ghost sm" onClick={() => setBasic("_expand_" + q.id, true)}>+ Add Special Materials / Requirements (Fire, Eco, Care)</button>
                              </div>
                            );
                          }
                          return (
                            <div className="hb-opts">
                              {(q.options || []).map((o) => {
                                const sel = arr.includes(o.value);
                                return (
                                  <div key={o.value} className={"hb-opt" + (sel ? " sel" : "")} onClick={() => answerMulti(q.id, o.value)}>
                                    <span><span className="lab">{sel ? "☑ " : "☐ "}{o.label}</span></span>
                                    {o.kb && <button className="hb-info" onClick={(e) => { e.stopPropagation(); openKb(o.kb); }} title="Material detail">i</button>}
                                  </div>
                                );
                              })}
                              {!answered && <div style={{ marginTop: 12 }}><button className="hb-btn ghost" onClick={() => confirmMulti(q.id)}>{arr.length ? `Confirm ${arr.length} selection(s) →` : "None of these — continue →"}</button></div>}
                            </div>
                          );
                        })()}
                        {q.unknown === "proxy" && ans[q.id] === "unknown" && !ans["__proxy_" + q.id] && (
                          <div className="hb-proxy"><div className="pi">{q.proxy.intro}</div>
                            {q.proxy.questions.map((pq) => (
                              <div key={pq.id}><div className="pq">{pq.label}</div><div className="hb-pills">
                                {(pq.options || []).map((po) => { const psel = ans["__px_" + q.id + "_" + pq.id] === po.value; return <button key={po.value} type="button" className={"hb-pill-btn" + (psel ? " sel" : "")} onClick={() => answerProxy(q, pq.id, po.value)}>{po.label}</button>; })}
                              </div></div>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}

                  {/* special-mechanic notices */}
                  {liveComp?.specialist && <div className="sig sig-info">This selection routes to a specialist — captured and flagged for consult rather than auto-priced.</div>}
                  {liveComp?.assess && <div className="sig sig-warning">Textured surface needs a site assessment (specialty film + tools). Captured; flagged for assessment before quote.</div>}
                  {liveComp?.forced?.length > 0 && <div className="sig sig-info safety">Safety standard: this product always includes {MATERIAL_KB[liveComp.forced[0].id]?.name}. {liveComp.forced[0].reason}</div>}
                  {liveComp?.catalog && <div className="sig sig-info">Decorative film is selected from the Fasara catalog — no artwork file needed. Customer picks a design SKU.</div>}
                  {draft.answers.duration === "long" && selProd === "floor_graphic" && <div className="sig sig-info">Heads-up to set with the customer: even long-term floor graphics are ~1-year products due to foot traffic.</div>}

                  {/* Output panel (P-UX2): substrate recommendation + finishing — between the
                      customer-input wizard and the delivery/scheduling sections. (Replaces the
                      PR #13 Finishing accordion.) */}
                  {basicsComplete && <OutputPanel />}

                  {/* Install logistics (P1-D + P1-E refinement): Delivery (line) → Scheduling
                       (accordion) → Install address (accordion, moved below scheduling) →
                       Access/contact. Single _accOpen drives one-open-at-a-time accordions. */}
                  {basicsComplete && INSTALL_PRODUCTS.has(selProd) && (() => {
                    const accOpen = draft.answers._accOpen;
                    const setAcc = (k) => setBasic("_accOpen", accOpen === k ? null : k);
                    const acct = customer.existing ? MOCK_HUBSPOT[customer.name] : null;
                    const props = (customer.properties || []).filter(Boolean);
                    const hasProps = props.length >= 2;
                    const prop0 = hasProps ? { mode: "account", street: props[0].street, city: props[0].city, stateZip: props[0].stateZip, confirmed: true, property: "0", propertyLabel: props[0].label } : null;
                    const defaultAddr = prop0 || (acct?.address ? { mode: "account", ...acct.address, confirmed: false } : { mode: "custom", street: "", city: "", stateZip: "", confirmed: false });
                    const ia = draft.answers._installAddr || defaultAddr;
                    const setIA = (patch) => setBasic("_installAddr", { ...ia, ...patch });
                    const setIACustom = (patch) => setBasic("_installAddr", { ...ia, mode: "custom", property: undefined, propertyLabel: undefined, ...patch });
                    const addrLine = [ia.street, ia.city, ia.stateZip].filter(Boolean).join(", ");
                    const fid = resolveFulfillment(draft.answers, selProd, ia);
                    const isInstallFul = fid === "install-fulfillment-oahu" || fid === "installation-delivery-service";
                    const fulOverride = !!(draft.answers._fulfillmentOverride ?? draft.answers._fulfillmentId);
                    // Expand the dropdown by default only when the job is "set per product" and no override yet.
                    const fulOpen = draft.answers._fulfillmentOpen ?? (job.defaultFulfillmentId == null && !fulOverride);

                    // Scheduling state + calendar adapters.
                    const s = draft.answers._sched || {};
                    const setS = (patch) => setBasic("_sched", { ...s, ...patch });
                    const effectiveDeadline = draft.answers._partDue || job.targetDate || "";
                    const needsSurvey = surveyNeeded(selProd, draft.answers);
                    const skipStyle = { background: "none", border: "none", padding: 0, color: "var(--ink2)", textDecoration: "underline", cursor: "pointer", fontSize: 12 };
                    const mkCal = (dk, wk) => ({
                      value: (s[dk] && s[wk] && SCHED_SLOT_TIME[s[wk]]) ? [`${s[dk]}|${SCHED_SLOT_TIME[s[wk]]}`] : [],
                      onChange: (arr) => { const k = arr[arr.length - 1]; if (!k) { setS({ [dk]: "", [wk]: "" }); return; } const [d, t] = k.split("|"); setS({ [dk]: d, [wk]: SCHED_SLOT_LABEL[t] || t }); },
                    });
                    const installCal = mkCal("date", "window");
                    const surveyCal = mkCal("surveyDate", "surveyWindow");

                    const addrSummary = ia.mode === "custom" ? (ia.street || "Custom address")
                      : ia.propertyLabel ? ia.propertyLabel
                      : (ia.mode === "account" && addrLine ? <>Same as customer <span style={{ color: "var(--ok)" }}>✓</span></> : (addrLine || "Set address →"));
                    const schedOpen = accOpen === "sched";
                    const addrOpen = accOpen === "addr";

                    return (
                      <>
                        {/* Delivery method — collapsed one-line indicator inheriting the job default,
                            with one-click per-part override (P-UX3). */}
                        <div style={{ marginBottom: 18 }}>
                          <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: ".08em", color: "var(--ink2)", marginBottom: 6 }}>Delivery</div>
                          {fulOpen ? (
                            <div className="hb-field" style={{ maxWidth: 440 }}>
                              <select value={fid} onChange={(e) => { setBasic("_fulfillmentOverride", e.target.value); setBasic("_fulfillmentOpen", false); }}>
                                {fulfillmentOptions.map((f) => <option key={f.id} value={f.id}>{f.displayName}</option>)}
                              </select>
                              {(job.defaultFulfillmentId == null && !fulOverride) && <p className="hb-help" style={{ fontSize: 11.5, marginTop: 4 }}>Choose delivery for this part.</p>}
                            </div>
                          ) : (
                            <div style={{ fontSize: 13 }}>
                              <span>{fulName(fid)}</span>
                              <span style={{ color: "var(--ink2)" }}>{fulOverride && job.defaultFulfillmentId ? " (override for this part)" : job.defaultFulfillmentId ? " (using job default)" : ""}</span>
                              {fulOverride && job.defaultFulfillmentId
                                ? <button type="button" style={{ marginLeft: 8, background: "none", border: "none", padding: 0, color: "var(--ink2)", textDecoration: "underline", cursor: "pointer", fontSize: 12 }} onClick={() => { setBasic("_fulfillmentOverride", undefined); setBasic("_fulfillmentId", undefined); setBasic("_fulfillmentOpen", false); }}>Reset to job default →</button>
                                : <button type="button" style={{ marginLeft: 8, background: "none", border: "none", padding: 0, color: "var(--ink2)", textDecoration: "underline", cursor: "pointer", fontSize: 12 }} onClick={() => setBasic("_fulfillmentOpen", true)}>Change for this part →</button>}
                            </div>
                          )}
                        </div>

                        {/* Scheduling accordion — only when delivery maps to on-site install. */}
                        {isInstallFul && (
                          <>
                            <AccHeader
                              label={schedHeaderLabel(s, needsSurvey)}
                              open={schedOpen}
                              onToggle={() => setAcc("sched")}
                              right={!s.skipped && <button type="button" onClick={() => setS({ skipped: true })} style={{ ...skipStyle, marginLeft: 8, whiteSpace: "nowrap" }}>skip — send to customer</button>}
                            />
                            {schedOpen && (
                              <div style={{ border: "1px solid var(--line)", borderTop: "none", padding: "14px 16px", marginBottom: 18 }}>
                                {s.skipped ? (
                                  <div style={{ fontSize: 12.5, color: "var(--ink2)" }}>
                                    Scheduling sent to customer ✓ — the Install Portal goes out with the quote so they can pick a time.
                                    <button className="hb-btn ghost sm" style={{ marginLeft: 8 }} onClick={() => setS({ skipped: false })}>Edit now</button>
                                  </div>
                                ) : !needsSurvey ? (
                                  <>
                                    <p className="hb-help" style={{ marginTop: 0, marginBottom: 10 }}>Pick a date and a 2-hour window. After-hours (4–6pm) carries a premium — confirm with the customer.</p>
                                    <SlotCalendar value={installCal.value} onChange={installCal.onChange} maxDate={effectiveDeadline} single />
                                  </>
                                ) : (() => {
                                  const deal = s.dealType;
                                  return (
                                    <>
                                      <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 4 }}>This product needs a site survey before install.</div>
                                      <p className="hb-help" style={{ marginTop: 0, marginBottom: 10 }}>Does the customer have a firm install date driving the decision?</p>
                                      <div className="hb-pills" style={{ marginBottom: deal ? 16 : 0 }}>
                                        <button type="button" className={"hb-pill-btn" + (deal === "hard_date" ? " sel" : "")} onClick={() => setS({ dealType: "hard_date", installConditional: true })}>Yes — hard date</button>
                                        <button type="button" className={"hb-pill-btn" + (deal === "flexible" ? " sel" : "")} onClick={() => setS({ dealType: "flexible", installConditional: false, date: "", window: "" })}>Flexible — survey first</button>
                                      </div>
                                      {deal === "flexible" && (
                                        <>
                                          <div style={{ fontSize: 12.5, fontWeight: 600, margin: "4px 0 6px" }}>Site survey scheduling</div>
                                          <SlotCalendar value={surveyCal.value} onChange={surveyCal.onChange} maxDate={effectiveDeadline} single />
                                          <div className="sig sig-info" style={{ marginTop: 10, fontSize: 12 }}>Install scheduling will be confirmed after the site survey reveals final scope. The customer will receive a separate scheduling link for install.</div>
                                        </>
                                      )}
                                      {deal === "hard_date" && (
                                        <>
                                          <div style={{ fontSize: 12.5, fontWeight: 600, margin: "4px 0 6px" }}>Site survey scheduling</div>
                                          <SlotCalendar value={surveyCal.value} onChange={surveyCal.onChange} maxDate={effectiveDeadline} single />
                                          <div style={{ fontSize: 12.5, fontWeight: 600, margin: "18px 0 6px" }}>Install scheduling</div>
                                          <div style={{ marginBottom: 8, fontSize: 12, borderLeft: "3px solid #E0B83A", background: "#FFF7E0", color: "#7A5B00", padding: "9px 12px" }}>Conditional commit — install timing is subject to site survey confirmation. Customer will acknowledge this in the quote.</div>
                                          {s.installSkipped ? (
                                            <div style={{ border: "1px dashed var(--line)", padding: "12px 14px", fontSize: 12.5, color: "var(--ink2)" }}>
                                              Install scheduling sent to customer ✓ — survey stays as captured above.
                                              <button className="hb-btn ghost sm" style={{ marginLeft: 8 }} onClick={() => setS({ installSkipped: false })}>Edit now</button>
                                            </div>
                                          ) : (
                                            <SlotCalendar value={installCal.value} onChange={installCal.onChange} maxDate={effectiveDeadline} single />
                                          )}
                                          {!s.installSkipped && <div style={{ marginTop: 12 }}><button type="button" onClick={() => setS({ installSkipped: true })} style={skipStyle}>Or skip — send the install scheduling link to the customer</button></div>}
                                        </>
                                      )}
                                    </>
                                  );
                                })()}
                              </div>
                            )}
                          </>
                        )}

                        {/* Install address accordion — moved below scheduling. */}
                        <AccHeader label={<>Install address: <span style={{ fontWeight: 400, color: "var(--ink2)" }}>{addrSummary}</span></>} open={addrOpen} onToggle={() => setAcc("addr")} />
                        {addrOpen && (
                          <div style={{ border: "1px solid var(--line)", borderTop: "none", padding: "14px 16px", marginBottom: 18 }}>
                            {hasProps ? (
                              <div>
                                <select
                                  value={ia.mode === "custom" ? "__custom" : (ia.property ?? "0")}
                                  onChange={(e) => {
                                    const v = e.target.value;
                                    if (v === "__custom") { setBasic("_installAddr", { mode: "custom", street: "", city: "", stateZip: "", confirmed: false }); return; }
                                    const p = props[Number(v)];
                                    setBasic("_installAddr", { mode: "account", street: p.street, city: p.city, stateZip: p.stateZip, confirmed: true, property: String(v), propertyLabel: p.label });
                                  }}
                                  style={{ maxWidth: 360 }}
                                >
                                  {props.map((p, i) => <option key={i} value={i}>{p.label} — {p.city}</option>)}
                                  <option value="__custom">Custom address…</option>
                                </select>
                                {ia.mode === "custom" ? (
                                  <div className="hb-row" style={{ marginTop: 10 }}>
                                    <div className="hb-field"><label>Street</label><input value={ia.street || ""} onChange={(e) => setIA({ street: e.target.value })} placeholder="Street address" /></div>
                                    <div className="hb-field"><label>City</label><input value={ia.city || ""} onChange={(e) => setIA({ city: e.target.value })} placeholder="City" /></div>
                                    <div className="hb-field"><label>State / ZIP</label><input value={ia.stateZip || ""} onChange={(e) => setIA({ stateZip: e.target.value })} placeholder="HI 96815" /></div>
                                  </div>
                                ) : addrLine && <div style={{ fontSize: 12.5, color: "var(--ink2)", marginTop: 6 }}>{addrLine}</div>}
                              </div>
                            ) : (
                              <>
                                <div className="hb-row">
                                  <div className="hb-field"><label>Street</label><input value={ia.street || ""} onChange={(e) => setIACustom({ street: e.target.value })} placeholder="Street address" /></div>
                                  <div className="hb-field"><label>City</label><input value={ia.city || ""} onChange={(e) => setIACustom({ city: e.target.value })} placeholder="City" /></div>
                                  <div className="hb-field"><label>State / ZIP</label><input value={ia.stateZip || ""} onChange={(e) => setIACustom({ stateZip: e.target.value })} placeholder="HI 96815" /></div>
                                </div>
                                {acct?.address && ia.mode !== "account" && <button className="hb-btn ghost sm" style={{ marginTop: 8 }} onClick={() => setBasic("_installAddr", { mode: "account", ...acct.address, confirmed: false })}>↩ Use customer address</button>}
                              </>
                            )}
                          </div>
                        )}

                        {/* Access notes + on-site contact — apply to both survey + install visits. */}
                        {isInstallFul && (
                          <>
                            <div className="hb-field"><label>Anything special the {needsSurvey ? "survey / install" : "install"} crew should know?</label><input value={s.access || ""} onChange={(e) => setS({ access: e.target.value })} placeholder="e.g. Gate code 4421 · Check in at security desk" /></div>
                            <div className="hb-field" style={{ marginTop: 8, marginBottom: 18 }}><label>On-site contact</label><input value={s.onsite ?? (customer.contactName || acct?.contact?.name || "")} onChange={(e) => setS({ onsite: e.target.value })} placeholder="Name + phone" /></div>
                          </>
                        )}
                      </>
                    );
                  })()}

                  {/* E-4 · Rep notes — internal only, carried to Review/production, never customer-facing */}
                  {basicsComplete && (
                    <div style={{ marginTop: 4, marginBottom: 18, borderTop: "1px dashed var(--line)", paddingTop: 16 }}>
                      <label style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", fontSize: 11, textTransform: "uppercase", letterSpacing: ".08em", color: "var(--ink2)", marginBottom: 6 }}>
                        Notes to planner / production
                        <span style={{ fontFamily: "IBM Plex Mono, monospace", fontSize: 8.5, padding: "2px 6px", background: "var(--ink)", color: "var(--paper2)", letterSpacing: ".06em" }}>INTERNAL ONLY — NOT SHOWN TO CUSTOMER</span>
                      </label>
                      <textarea value={draft.answers._repNotes || ""} onChange={(e) => setBasic("_repNotes", e.target.value)} rows={4} placeholder="e.g. Customer wants installer to call the facilities manager (not reception) before arrival. Vehicles are parked in Lot C." style={{ width: "100%", boxSizing: "border-box", resize: "vertical", fontFamily: "inherit", fontSize: 13, lineHeight: 1.5, padding: "10px 12px", border: "1px solid var(--line)", background: "var(--white)", color: "var(--ink)" }} />
                    </div>
                  )}

                  {(() => {
                    const blocking = draft.flags.filter((f) => flagLevel(f.type) === "block");
                    const cloneReviewComplete = !draft.clone || draft.clone.confirmed;
                    // P17: hard-block commit on glass/install + substrate incompatibilities.
                    const _sub = draft.answers._substrateId || liveComp?.substrate;
                    const glassInstallConflict = selProd === "window_graphic" && _sub === "3m-8170-perforated-window" && (draft.answers._installSide === "inside" || draft.answers._glassType === "tinted_anti_reflective" || draft.answers._glassType === "tinted_scratch_resistant");
                    const done = basicsComplete && activeIndex >= visibleQs.length && cloneReviewComplete && !glassInstallConflict;
                    const surveyItems = blocking.filter((f) => f.type === "survey");
                    const confirmItems = blocking.filter((f) => f.type === "confirm" || f.type === "stop");
                    return (
                      <>
                        {done && blocking.length > 0 && (
                          <div className="hb-resolve">
                            <div className="hb-resolve-h">{blocking.length} item(s) to resolve before production — not a blocker now</div>
                            {surveyItems.length > 0 && <ul><li style={{ listStyle: "none", marginLeft: -18, fontWeight: 600 }}>A site survey will resolve:</li>{surveyItems.map((f, i) => <li key={i}>{f.text}</li>)}</ul>}
                            {confirmItems.length > 0 && <ul><li style={{ listStyle: "none", marginLeft: -18, fontWeight: 600 }}>Customer confirmation / specialist will resolve:</li>{confirmItems.map((f, i) => <li key={i}>{f.text}</li>)}</ul>}
                            <div className="expl">Go ahead and add it — these travel with the part as open items and get resolved before production. You can flag a manager to take a look at the end if you want a second set of eyes.</div>
                          </div>
                        )}
                        <div className="hb-nav">
                          <button className="hb-btn ghost" onClick={() => { setDraft(null); setSelProd(null); }}>✕ Cancel product</button>
                          <button className="hb-btn" disabled={!done} onClick={commitProduct}>
                            {!basicsComplete ? "Finish the basics first" : !cloneReviewComplete ? "Confirm the clone above" : activeIndex < visibleQs.length ? `Answer all (${activeIndex}/${visibleQs.length})` : blocking.length === 0 ? "✓ Add this product" : "✓ Add product (open items flagged)"}
                          </button>
                        </div>
                      </>
                    );
                  })()}
                </div>
              )}
            </div>
            {draft ? (
              <div className={"hb-sidecol" + (specDrawerOpen ? " open" : "")}>
                <button type="button" className="hb-drawer-bar" onClick={() => setSpecDrawerOpen((o) => !o)}>
                  <span>Live Spec{liveComp?.product ? ` · ${liveComp.product}` : ""}</span>
                  <span>{specDrawerOpen ? "collapse ▾" : "expand ▴"}</span>
                </button>
                <div className="hb-sidecol-body">
                  {!draft.custom && basicsComplete && draft.answers._partDue && <TimelineStrip tl={partTimeline(selProd, draft.answers)} rush={true} />}
                  {draft.custom ? (
                    <div className="hb-spec">
                      <div className="hb-spec-h" style={{ color: "var(--accent)" }}>Custom / Specialist Consult</div>
                      <div className="hb-spec-b">
                        <div className="hb-line"><span className="k">Project</span><span className={"v" + (draft.answers._customName.trim() ? "" : " pending")}>{draft.answers._customName.trim() || "pending"}</span></div>
                        <div className="hb-line"><span className="k">Scope</span><span className={"v" + (draft.answers._customScope.trim() ? "" : " pending")}>{draft.answers._customScope.trim() || "pending"}</span></div>
                        <div className="hb-line"><span className="k">Qty</span><span className={"v" + (draft.answers._customQty.trim() ? "" : " pending")}>{draft.answers._customQty.trim() || "pending"}</span></div>
                        <div className="hb-line"><span className="k">Due</span><span className={"v" + (draft.answers._partDue ? "" : " pending")}>{draft.answers._partDue || "pending"}{draft.answers._partDue ? (draft.answers._partDue === job.targetDate ? " (job)" : " (this part)") : ""}</span></div>
                        <div className="hb-line"><span className="k">Routes to</span><span className="v" style={{ color: "var(--accent)" }}>Specialist queue</span></div>
                      </div>
                      <div className="hb-flags">
                        <div className="hb-flags-h">Status</div>
                        <div className="hb-flag"><span className="dot stop" /><span>Pending specialist scoping — pricing and substrate TBD</span></div>
                      </div>
                    </div>
                  ) : <SpecSidebar />}
                </div>
              </div>
            ) : (
              <div className="hb-spec" style={{ position: "sticky", top: 20 }}>
                <div className="hb-spec-h">Live Spec — {products.length > 0 ? `Job so far (${products.length})` : "Build Sheet"}</div>
                <div className="hb-spec-b">
                  {products.length === 0 ? (
                    <div className="hb-empty" style={{ color: "#8A98A6" }}>Pick a product to start. Each answer fills the sheet; each unknown attaches a flag; tap (i) for material detail.</div>
                  ) : (
                    <>
                      {products.map((p, i) => (
                        <div key={i} style={{ paddingBottom: 8, marginBottom: 8, borderBottom: i === products.length - 1 ? "none" : "1px dotted #2B3947" }}>
                          <div style={{ fontFamily: "IBM Plex Mono, monospace", fontSize: 9.5, textTransform: "uppercase", letterSpacing: ".08em", color: "var(--accent)", marginBottom: 4 }}>{p.soId || `SKU ${String(i + 1).padStart(2, "0")}`}</div>
                          <div style={{ fontSize: 12.5, color: "var(--paper2)", fontWeight: 500, lineHeight: 1.3, marginBottom: 4 }}>{p.comp.product}</div>
                          <div style={{ fontFamily: "IBM Plex Mono, monospace", fontSize: 10.5, color: "#9BA8B5" }}>{qtyTotal(p.answers)} pc · {dimLabel(p.answers.dimensions, qtyTotal(p.answers)) || "size pending"}</div>
                        </div>
                      ))}
                      <div className="hb-empty" style={{ color: "#8A98A6", marginTop: 4, fontSize: 11, fontStyle: "italic" }}>Pick another product to add, or head to Review.</div>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {stage === 2 && mode === "scope" && (
          <div style={{ maxWidth: 760 }}>
            <div className="hb-scopebadge">Scoping mode · rough capture</div>
            {scopeItems.length > 0 && (
              <div style={{ marginBottom: 18 }}>
                <p className="hb-h">What they want ({scopeItems.length})</p>
                {scopeItems.map((it, i) => (
                  <div className="hb-scopeitem" key={i}>
                    <div className="si-h"><span className="nm">{PRODUCTS[it.product].label}</span><button className="hb-btn ghost sm" onClick={() => setScopeItems(scopeItems.filter((_, j) => j !== i))}>Remove</button></div>
                    <div className="si-m">{it.qty ? `~${it.qty} pc` : "qty TBD"} · {CONFIG.scopeSizes.find((s) => s.value === it.size)?.label || "size TBD"} · {it.io === "in" ? "indoor" : it.io === "out" ? "outdoor" : "in/out TBD"}</div>
                    {it.notes && <div className="si-notes">"{it.notes}"</div>}
                  </div>
                ))}
              </div>
            )}
            <div className="hb-card">
              {!scopeDraft ? (
                <>
                  <p className="hb-h">{scopeItems.length > 0 ? "Add another" : "What's the customer asking about?"}<HoverHelp>Pick what they're interested in — you'll jot a few rough details. No measurements or files needed yet.</HoverHelp></p>
                  <div className="hb-prodgrid">
                    {Object.entries(PRODUCTS).sort((a, b) => a[1].label.localeCompare(b[1].label)).map(([key, p]) => (
                      <button key={key} className="hb-prod" onClick={() => setScopeDraft({ product: key, qty: "", size: "", io: "", notes: "" })}><div className="pn">{p.label}</div><div className="pb">{p.blurb}</div></button>
                    ))}
                  </div>
                  <div className="hb-nav">
                    <button className="hb-btn ghost" onClick={() => setStage(1)}>← Back</button>
                    {scopeItems.length > 0 && <button className="hb-btn" onClick={() => setStage(3)}>Done — see the lead →</button>}
                  </div>
                </>
              ) : (
                <>
                  <p className="hb-h">{PRODUCTS[scopeDraft.product].label} — rough details</p>
                  <div className="hb-field" style={{ maxWidth: 200, marginBottom: 16 }}><label>About how many? (ballpark)</label><input value={scopeDraft.qty} onChange={(e) => setScopeDraft({ ...scopeDraft, qty: e.target.value })} placeholder="e.g. 3, or 'a dozen'" /></div>
                  <div style={{ marginBottom: 16 }}>
                    <label style={{ display: "block", fontSize: 11, textTransform: "uppercase", letterSpacing: ".08em", color: "var(--ink2)", marginBottom: 8 }}>Rough size</label>
                    <div className="hb-opts">{CONFIG.scopeSizes.map((s) => <div key={s.value} className={"hb-opt" + (scopeDraft.size === s.value ? " sel" : "")} onClick={() => setScopeDraft({ ...scopeDraft, size: s.value })}><span className="lab">{s.label}</span><span className="note">{s.hint}</span></div>)}</div>
                  </div>
                  <div style={{ marginBottom: 16 }}>
                    <label style={{ display: "block", fontSize: 11, textTransform: "uppercase", letterSpacing: ".08em", color: "var(--ink2)", marginBottom: 8 }}>Indoor or outdoor?</label>
                    <div className="hb-toggle" style={{ marginTop: 0, maxWidth: 360 }}>
                      <button className={scopeDraft.io === "in" ? "on" : ""} onClick={() => setScopeDraft({ ...scopeDraft, io: "in" })}>Indoor</button>
                      <button className={scopeDraft.io === "out" ? "on" : ""} onClick={() => setScopeDraft({ ...scopeDraft, io: "out" })}>Outdoor</button>
                      <button className={scopeDraft.io === "" ? "on" : ""} onClick={() => setScopeDraft({ ...scopeDraft, io: "" })}>Not sure</button>
                    </div>
                  </div>
                  <div className="hb-pfield" style={{ marginBottom: 4 }}><label>What are they trying to do? (notes)</label><textarea value={scopeDraft.notes} onChange={(e) => setScopeDraft({ ...scopeDraft, notes: e.target.value })} placeholder="e.g. wants to brand the storefront glass before a soft opening next month; saw a competitor's frosted logo and liked it…" /></div>
                  <div className="hb-nav">
                    <button className="hb-btn ghost" onClick={() => setScopeDraft(null)}>✕ Cancel</button>
                    <button className="hb-btn" onClick={addScopeItem}>✓ Add to scope</button>
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {/* STAGE 4 — REVIEW */}
        {stage === 3 && mode === "spec" && (
          <div style={{ maxWidth: 820 }}>
            <ReviewBanner products={products} />
            {(() => {
              const jtl = jobLevelTimeline(products);
              return jtl ? <div style={{ marginBottom: 18 }}><TimelineStrip tl={jtl} rush={true} showSend={true} sendTo={jobContacts} /></div> : null;
            })()}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12, flexWrap: "wrap" }}>
              <p className="hb-h" style={{ marginBottom: 0 }}>{job.name ? `${job.name} — ` : "Job summary — "}{customer.name || "New customer"}{customer.industry ? ` · ${customer.industry}` : ""}</p>
              {job.so && <span className="hb-mono" style={{ fontSize: 13, fontWeight: 600, color: "var(--ink)", border: "1px solid var(--line)", padding: "4px 9px", letterSpacing: ".06em" }}>{job.so}</span>}
            </div>
            {job.project === "multi" && (job.projectName && job.projectName !== "__new" ? <div className="hb-lineage" style={{ marginBottom: 8 }}>↳ part of project: {job.projectName}</div> : job.projectName === "__new" && job._newProjectName ? <div className="hb-lineage" style={{ marginBottom: 8 }}>↳ part of new project: {job._newProjectName}</div> : null)}
            <div className="hb-sku" style={{ background: "var(--paper2)" }}><div className="hb-sku-b" style={{ gridTemplateColumns: "1fr 1fr" }}>
              <div className="hb-kv"><span className="k">target date</span><span>{job.targetDate || "—"}{job.targetDate ? job.dateMode === "firm" ? " · firm" : " · flexible" : ""}{jobHasRush(products) ? " ⚑ rush" : ""}{jobHasInfeasible(products) ? " ⚠" : ""}</span></div>
              <div className="hb-kv"><span className="k">delivery</span><span>{job.delivery || "—"}</span></div>
            </div></div>
            <p className="hb-h" style={{ marginTop: 22 }}>Products ({products.length})</p>
            {products.map((p, i) => {
              const isEd = (f) => editingCell?.sku === i && editingCell?.field === f;
              const isFl = (f) => savedFlash?.sku === i && savedFlash?.field === f;
              const flashClass = (f) => isFl(f) ? " saved" : "";
              const startEdit = (f) => setEditingCell({ sku: i, field: f });
              const stopEdit = () => setEditingCell(null);
              const installOpts = PRODUCTS[p.product]?.flow?.questions?.install?.options || [];
              const subOpts = SUBSTRATE_OPTIONS[p.product] || [];
              return (
                <div className={"hb-sku" + (p.custom ? " custom" : "")} key={i}>
                  <div className="hb-sku-h">
                    <span className="nm">{p.comp.product}<span className="hb-tag">{p.custom ? "✨ Custom" : p.label}</span>{p.clonedFrom && <span className="hb-lineage">↳ clone of SKU {p.clonedFrom.sku}</span>}{!p.custom && p.comp.specialist && <span className="hb-tag">specialist</span>}{p.comp.assess && <span className="hb-tag">assess</span>}{p.status === "pending" && <span className="hb-tag" style={{ color: "var(--warn)", borderColor: "var(--warn)" }}>{p.blockingCount} open item{p.blockingCount > 1 ? "s" : ""}</span>}{(() => { const s = REVIEW_STATE[productEstimates[i]?.state] || REVIEW_STATE.NEEDS_QUOTE; return <span style={{ marginLeft: 6, fontFamily: "IBM Plex Mono, monospace", fontSize: 9.5, fontWeight: 600, textTransform: "uppercase", letterSpacing: ".06em", padding: "2px 7px", borderRadius: 10, background: s.bg, color: s.fg, border: `1px solid ${s.bd}` }} title="Estimator pricing state">{s.label}</span>; })()}{!p.custom && compProductionMode(p.product, p.comp) !== "in_house" && <span style={{ marginLeft: 6, fontFamily: "IBM Plex Mono, monospace", fontSize: 9.5, fontWeight: 600, textTransform: "uppercase", letterSpacing: ".06em", padding: "2px 7px", borderRadius: 10, background: "#ECEFF1", color: "#455A64", border: "1px solid #B0BEC5" }} title={`Partner production · ${partnerLabel(compPartner(p.product, p.comp))}`}>Partner</span>}</span>
                    <span style={{ display: "inline-flex", alignItems: "center" }}>
                      <span className="ix">{p.soId || `SKU ${String(i + 1).padStart(2, "0")}`}</span>
                      <span className="hb-sku-act">
                        <button type="button" onClick={() => { cloneProduct(i); setStage(2); }} title="Clone this part">⎘ Clone</button>
                        <button type="button" className="del" onClick={() => { if (confirm(`Remove SKU ${String(i + 1).padStart(2, "0")} (${p.comp.product})?`)) deleteProduct(i); }} title="Remove this part">🗑 Remove</button>
                      </span>
                    </span>
                  </div>
                  {!p.custom && (() => { const ar = actionRequired(p.product, p.comp); return ar ? <div style={{ margin: "0 16px 12px", padding: "9px 12px", borderLeft: "3px solid var(--stop)", background: "#FBE9E7", color: "#922B21", fontSize: 12.5, lineHeight: 1.45 }}>{ar}</div> : null; })()}
                  {p.custom ? (
                    <div className="hb-sku-custom-b">
                      {p.customDesc && <div className="desc">"{p.customDesc}"</div>}
                      <div className="meta">
                        {p.answers._customScope && <span><b>scope:</b> {p.answers._customScope}</span>}
                        {p.quantity.originals > 0 && <span><b>qty:</b> ~{p.quantity.originals}</span>}
                        {p.partDue && <span><b>target:</b> {p.partDue}</span>}
                        <span><b>routes to:</b> specialist consult</span>
                      </div>
                    </div>
                  ) : (
                  <div className="hb-sku-b">
                    {/* SUBSTRATE — manual override (adds a confirm-level flag) */}
                    <div className={"hb-kv ed" + (isEd("substrate") ? " editing" : "")}>
                      <span className="k">substrate</span>
                      {isEd("substrate") ? (
                        <span className="hb-kv-edit">
                          <select autoFocus defaultValue={p.comp.substrate}
                            onChange={(e) => { updateProduct(i, { substrate: e.target.value }, "substrate"); stopEdit(); }}
                            onBlur={stopEdit}>
                            {subOpts.map((id) => <option key={id} value={id}>{MATERIAL_KB[id]?.name || id}</option>)}
                            {!subOpts.includes(p.comp.substrate) && <option value={p.comp.substrate}>{MATERIAL_KB[p.comp.substrate]?.name || p.comp.substrate}</option>}
                          </select>
                        </span>
                      ) : (
                        <span className={"v" + flashClass("substrate")} onClick={() => startEdit("substrate")}>
                          {MATERIAL_KB[p.comp.substrate]?.name || p.comp.substrate}
                          {p.flags.some((f) => f.qid === "_substrateOverride") && <span style={{ marginLeft: 6, fontFamily: "IBM Plex Mono, monospace", fontSize: 9.5, textTransform: "uppercase", letterSpacing: ".06em", padding: "1px 5px", background: "var(--accent-d)", color: "var(--paper2)", borderRadius: 2 }}>manual</span>}
                        </span>
                      )}
                    </div>
                    {/* QTY — single total */}
                    <div className={"hb-kv ed" + (isEd("qty") ? " editing" : "")}>
                      <span className="k">qty</span>
                      {isEd("qty") ? (
                        <span className="hb-kv-edit">
                          <input type="number" min="1" defaultValue={qtyTotal(p.answers) || 1} autoFocus
                            onBlur={(e) => { updateProduct(i, { qty: parseInt(e.target.value) || 1 }, "qty"); stopEdit(); }}
                            onKeyDown={(e) => { if (e.key === "Enter") e.currentTarget.blur(); if (e.key === "Escape") stopEdit(); }}
                            style={{ width: 70 }} />
                        </span>
                      ) : (
                        <span className={"v" + flashClass("qty")} onClick={() => startEdit("qty")}>{qtyTotal(p.answers)}{p.quantity.copies > 0 ? ` (${p.quantity.originals} new / ${p.quantity.copies} reprint)` : ""}</span>
                      )}
                    </div>
                    {/* SIZE — expand-in-place */}
                    <div className={"hb-kv ed" + (isEd("size") ? " editing" : "")} style={isEd("size") ? { gridColumn: "1 / -1", flexDirection: "column", alignItems: "stretch", gap: 6 } : {}}>
                      <span className="k">size</span>
                      {isEd("size") ? (() => {
                        const d = p.answers.dimensions || {};
                        const wInches = parseFloat(d.w_in) || 0;
                        const hInches = parseFloat(d.h_in) || 0;
                        const sqft = wInches && hInches ? Math.round((wInches * hInches / 144) * (qtyTotal(p.answers) || 1) * 10) / 10 : null;
                        return (
                          <div className="hb-size-edit">
                            <div className="row">
                              <label>W</label>
                              <input type="number" min="0" value={d.w_in || ""}
                                onChange={(e) => updateProduct(i, { w_in: e.target.value.replace(/[^0-9.]/g, "") }, "size")} />
                              <span style={{ fontSize: 11, color: "var(--ink2)" }}>in</span>
                              <label style={{ marginLeft: 12 }}>H</label>
                              <input type="number" min="0" value={d.h_in || ""}
                                onChange={(e) => updateProduct(i, { h_in: e.target.value.replace(/[^0-9.]/g, "") }, "size")} />
                              <span style={{ fontSize: 11, color: "var(--ink2)" }}>in</span>
                            </div>
                            {(wInches || hInches) && (
                              <div className="preview">≈ {inToFtIn(d.w_in) || "—"} × {inToFtIn(d.h_in) || "—"}{sqft != null ? ` · ${sqft} sqft total` : ""}</div>
                            )}
                            <div className="actions">
                              <button type="button" className="primary" onClick={stopEdit}>Done</button>
                            </div>
                          </div>
                        );
                      })() : (
                        <span className={"v" + flashClass("size")} onClick={() => startEdit("size")}>{dimLabel(p.answers.dimensions, qtyTotal(p.answers)) || "—"}</span>
                      )}
                    </div>
                    {/* DUE — date input */}
                    <div className={"hb-kv ed" + (isEd("due") ? " editing" : "")}>
                      <span className="k">due</span>
                      {isEd("due") ? (
                        <span className="hb-kv-edit">
                          <input type="date" defaultValue={p.partDue || ""} autoFocus
                            onBlur={(e) => { updateProduct(i, { due: e.target.value }, "due"); stopEdit(); }}
                            onKeyDown={(e) => { if (e.key === "Enter") e.currentTarget.blur(); if (e.key === "Escape") stopEdit(); }} />
                        </span>
                      ) : (
                        <span className={"v" + flashClass("due")} onClick={() => startEdit("due")}>{p.partDue ? `${p.partDue}${p.dueInherited ? " (job)" : " (this part)"}` : "—"}</span>
                      )}
                    </div>
                    {/* FILES — select */}
                    <div className={"hb-kv ed" + (isEd("files") ? " editing" : "")}>
                      <span className="k">files</span>
                      {isEd("files") ? (
                        <span className="hb-kv-edit">
                          <select autoFocus defaultValue={p.partArtwork || ""}
                            onChange={(e) => { updateProduct(i, { files: e.target.value }, "files"); stopEdit(); }}
                            onBlur={stopEdit}>
                            <option value="">— select —</option>
                            {CONFIG.artworkOptions.map((a) => <option key={a.value} value={a.value}>{a.label}</option>)}
                          </select>
                        </span>
                      ) : (
                        <span className={"v" + flashClass("files")} onClick={() => startEdit("files")}>{CONFIG.artworkOptions.find((a) => a.value === p.partArtwork)?.label.split(" ").slice(0, 4).join(" ") || "—"}</span>
                      )}
                    </div>
                    {p.comp.forced?.map((f, j) => <div className="hb-kv" key={j}><span className="k">+ required</span><span>{MATERIAL_KB[f.id]?.name}</span></div>)}
                    {/* INSTALL — derived from resolved fulfillment (P-UX5; "who puts it up?" removed) */}
                    {INSTALL_PRODUCTS.has(p.product) && <div className="hb-kv"><span className="k">install</span><span>{resolveFulfillment(p.answers, p.product, p.answers._installAddr) === "install-fulfillment-oahu" ? "HONBLUE" : "Customer"}</span></div>}
                    {(() => { const picked = (p.answers._finishings || []).map(finishingLabel); return picked.length ? <div className="hb-kv"><span className="k">finishing</span><span>{picked.join(", ")}</span></div> : null; })()}
                  </div>
                  )}
                  {p.flags.length > 0 && p.flags.map((f, j) => {
                    const lvl = flagLevel(f.type);
                    const lv = FLAG_META[lvl];
                    const ic = lvl === "block" ? "⚠" : lvl === "assume" ? "ⓘ" : "·";
                    return (
                      <div key={j} className={"hb-fbanner " + lvl}>
                        <span className="ic">{ic}</span>
                        <span><span className="lab">{lv.label}</span>{f.text}</span>
                      </div>
                    );
                  })}
                  {/* Internal-only: install address (F-1), scheduling (F-2), rep notes (E-4) — never customer-facing */}
                  {!p.custom && (() => {
                    const ia = p.answers._installAddr;
                    const sc = p.answers._sched;
                    const addrStr = ia ? [ia.street, ia.city, ia.stateZip].filter(Boolean).join(", ") : null;
                    const hasSched = sc && !sc.skipped && (sc.date || sc.window || sc.access || sc.onsite);
                    if (!addrStr && !hasSched && !p.answers._repNotes) return null;
                    return (
                      <div style={{ borderTop: "1px solid var(--line2)", padding: "10px 16px 12px", fontSize: 12, color: "var(--ink)" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6, flexWrap: "wrap" }}>
                          <span style={{ fontFamily: "IBM Plex Mono, monospace", fontSize: 8.5, padding: "2px 6px", background: "var(--ink)", color: "var(--paper2)", letterSpacing: ".06em" }}>INTERNAL ONLY</span>
                          <span style={{ color: "var(--ink2)" }}>logistics & notes — not shown to customer</span>
                        </div>
                        {addrStr && <div style={{ marginBottom: 4 }}><b>Install address:</b> {addrStr}{ia.mode === "multi" ? " (per-location)" : ia.confirmed ? " (confirmed)" : ""}</div>}
                        {hasSched && <div style={{ marginBottom: 4 }}><b>Scheduling (on call):</b> {[sc.date, sc.window, sc.onsite, sc.access].filter(Boolean).join(" · ")}</div>}
                        {p.answers._repNotes && <details><summary style={{ cursor: "pointer", fontWeight: 600 }}>Rep notes</summary><div style={{ marginTop: 4, whiteSpace: "pre-wrap", color: "var(--ink2)" }}>{p.answers._repNotes}</div></details>}
                      </div>
                    );
                  })()}
                  {(() => {
                    const ptl = partTimeline(p.product, p.answers);
                    if (!ptl) return null;
                    const lblBg = !ptl.feasible ? "var(--stop)" : ptl.tier.pct === 0 ? "var(--ok)" : ptl.tier.pct <= 15 ? "var(--accent-d)" : "var(--warn)";
                    return (
                      <div style={{ padding: "9px 16px 14px", marginTop: 4, display: "flex", alignItems: "center", gap: 10, fontSize: 11.5, color: "var(--ink2)", borderTop: "1px solid var(--line2)" }}>
                        <span style={{ fontFamily: "IBM Plex Mono, monospace", fontSize: 9.5, textTransform: "uppercase", letterSpacing: ".06em", padding: "2px 6px", background: lblBg, color: "var(--paper2)" }}>
                          {ptl.feasible ? "Hits" : "Miss"}
                        </span>
                        <span><b style={{ color: "var(--ink)" }}>{fmtDate(ptl.due)}</b> · {ptl.feasible ? `${ptl.tier.label}${ptl.tier.pct > 0 ? ` +${ptl.tier.pct}%` : ""}` : `needs ~${ptl.needed} biz days, only ${ptl.available} available`}</span>
                      </div>
                    );
                  })()}
                </div>
              );
            })}
            {products.some((p) => p.status === "pending" || p.status === "specialist") && (
              <div style={{ border: "1px solid var(--line)", background: "var(--paper2)", padding: "13px 16px", margin: "16px 0", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
                <div style={{ fontSize: 12.5, color: "var(--ink2)" }}>{mgrNotified ? <span style={{ color: "var(--ok)" }}>✓ A manager was emailed to review the open items on this job.</span> : <>Some parts have open items (survey, customer confirmation, or specialist). Want a manager to take a look? <span className="hb-mono" style={{ fontSize: 10.5, opacity: .8 }}>Optional — doesn't hold up the quote.</span></>}</div>
                {!mgrNotified && <button className="hb-btn ghost sm" onClick={() => setMgrNotified(true)}>✉ Flag a manager to review</button>}
              </div>
            )}
            <div className="hb-nav"><button className="hb-btn ghost" onClick={() => setStage(2)}>← Back to products</button>{(() => { const anyNeedsQuote = productEstimates.some((e) => e?.state === "NEEDS_QUOTE"); return <button className="hb-btn" disabled={products.length === 0} title={anyNeedsQuote ? "One or more items require manual pricing. Send a preliminary quote now, or wait for full pricing." : undefined} onClick={() => setStage(4)}>{anyNeedsQuote ? "Generate preliminary quote →" : "Generate quote →"}</button>; })()}</div>
          </div>
        )}

        {/* STAGE 4 (scope) — SCOPED LEAD */}
        {stage === 3 && mode === "scope" && (
          <div style={{ maxWidth: 760 }}>
            <div className="hb-scopebadge">Scoped lead · not yet a quote</div>
            <p className="hb-h">Scoped lead — {customer.name || "New customer"}{customer.industry ? ` · ${customer.industry}` : ""}</p>
            <div className="hb-sku" style={{ background: "var(--paper2)", marginBottom: 18 }}><div className="hb-sku-b" style={{ gridTemplateColumns: "1fr 1fr" }}>
              <div className="hb-kv"><span className="k">target</span><span>{job.targetDate || "rough / TBD"}{job.targetDate ? job.dateMode === "firm" ? " · firm" : " · flexible" : ""}</span></div>
              <div className="hb-kv"><span className="k">fulfillment</span><span>{job.delivery || "TBD"}</span></div>
            </div></div>
            <p className="hb-h">What they want ({scopeItems.length})</p>
            {scopeItems.length === 0 ? <p className="hb-help">Nothing captured yet — go back and add what they're asking about.</p> : scopeItems.map((it, i) => (
              <div className="hb-scopeitem" key={i}>
                <div className="si-h"><span className="nm">{PRODUCTS[it.product].label}</span><span className="si-m">{it.qty ? `~${it.qty} pc` : "qty TBD"}</span></div>
                <div className="si-m">{CONFIG.scopeSizes.find((s) => s.value === it.size)?.label || "size TBD"} · {it.io === "in" ? "indoor" : it.io === "out" ? "outdoor" : "in/out TBD"}</div>
                {it.notes && <div className="si-notes">"{it.notes}"</div>}
              </div>
            ))}
            <div className="hb-resolve" style={{ borderColor: "var(--accent-d)", background: "var(--paper2)" }}>
              <div className="hb-resolve-h" style={{ color: "var(--accent-d)" }}>This is a lead, not a quote</div>
              <div className="expl" style={{ color: "var(--ink2)" }}>Nothing here is priced or committed. Each item still needs a full spec — real measurements (or a site survey), files, and the product questions — before it can be quoted. Save it to follow up, or move straight into the full spec now while the details are fresh.</div>
            </div>
            <div className="hb-nav" style={{ flexWrap: "wrap", gap: 10 }}>
              <button className="hb-btn ghost" onClick={() => setStage(2)}>← Add more</button>
              <button className="hb-btn ghost" onClick={() => setLeadSaved(true)} disabled={leadSaved}>{leadSaved ? "✓ Lead saved" : "✉ Save / email this lead"}</button>
              <button className="hb-btn" disabled={scopeItems.length === 0} onClick={moveScopeToSpec}>Move to full spec →</button>
            </div>
          </div>
        )}

        {/* STAGE 5 — QUOTE */}
        {stage === 4 && (
          <div>
            <div className="hb-modeswitch">
              <button className={quoteView === "rep" ? "on" : ""} onClick={() => setQuoteView("rep")}>Rep view</button>
              <button className={quoteView === "email" ? "on" : ""} onClick={() => setQuoteView("email")}>Email preview</button>
              <button className={quoteView === "customer" ? "on" : ""} onClick={() => setQuoteView("customer")}>Customer quote</button>
              <button className={quoteView === "portal" ? "on" : ""} onClick={openPortal}>Install portal</button>
            </div>
            {quoteView === "rep" && (
              <div style={{ maxWidth: 720 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12, flexWrap: "wrap" }}>
                  <p className="hb-h" style={{ marginBottom: 0 }}>Stage 5 — Quote &amp; approval</p>
                  {job.so && <span className="hb-mono" style={{ fontSize: 13, fontWeight: 600, color: "var(--ink)", border: "1px solid var(--line)", padding: "4px 9px", letterSpacing: ".06em" }}>{job.so}{job.name ? ` · ${job.name}` : ""}</span>}
                </div><p className="hb-q">Send the proposal for approval<HoverHelp>The quote bundles the intake summary with product-specific terms. Customer approval authorizes production (Step 1 of the roadmap). In production: n8n sends via the email platform, logs the send to the SmartSuite opportunity, and the approval writes back to flip the SKU(s) to commercial-approved. Note: only Window Graphics T&Cs are customer-approved; other products use KB-derived interim terms pending legal review.</HoverHelp></p>
                {(() => {
                  const crm = MOCK_HUBSPOT[customer.name];
                  if (!crm || (!crm.balance.total && !crm.creditHold)) return null;
                  const stop = crm.creditHold || crm.balance.d90 > 0;
                  return (
                    <div className={"hb-notice" + (stop ? " stop" : "")} style={{ marginTop: 0, marginBottom: 14 }}>
                      <div style={{ display: "flex", gap: 10, alignItems: "flex-start", flexWrap: "wrap" }}>
                        <span style={{ fontFamily: "IBM Plex Mono, monospace", fontSize: 9.5, textTransform: "uppercase", letterSpacing: ".08em", padding: "2px 6px", background: stop ? "var(--stop)" : "var(--accent-d)", color: "var(--paper2)", flexShrink: 0, marginTop: 2 }}>
                          {crm.creditHold ? "Credit Hold" : "AR Balance"}
                        </span>
                        <div style={{ fontSize: 12.5, lineHeight: 1.45 }}>
                          {crm.creditHold && <><b>{customer.name}</b> is on credit hold — confirm with AR before sending the quote.<br /></>}
                          {crm.balance.total > 0 && <>Open balance: <b>${crm.balance.total.toLocaleString()}</b>{crm.balance.d90 > 0 ? <> with <b style={{ color: "var(--stop)" }}>${crm.balance.d90.toLocaleString()} 90+ days past due</b></> : null}.</>}
                        </div>
                      </div>
                    </div>
                  );
                })()}
                {/* P13: Before You Send checklist — unresolved rep items + customer-acknowledged ✓ flags. */}
                {!emailSent && (() => {
                  const { items } = buildPreflight();
                  if (!items.length) return null;
                  return (
                    <div className="hb-opsacks" style={{ marginBottom: 14 }}>
                      <div className="hb-opsacks-h">Before you send</div>
                      {items.map((it) => it.type === "rep" ? (
                        <label key={it.key}>
                          <input type="checkbox" checked={!!quote.preflightChecks[it.key]} onChange={() => setQuote((q) => ({ ...q, preflightChecks: { ...q.preflightChecks, [it.key]: !q.preflightChecks[it.key] } }))} />
                          <span>{it.label}</span>
                        </label>
                      ) : (
                        <label key={it.key} style={{ cursor: "default" }}>
                          <span style={{ color: "var(--ok)", fontWeight: 700, marginRight: 6 }}>✓</span>
                          <span style={{ color: "var(--ink2)" }}>{it.label}</span>
                        </label>
                      ))}
                    </div>
                  );
                })()}
                {showSendModal && (
                  <div className="hb-overlay" onClick={() => setShowSendModal(false)}>
                    <div className="hb-modal" onClick={(e) => e.stopPropagation()}>
                      <div className="hb-modal-h"><div><span className="kbt">Unresolved items</span></div><button className="hb-modal-x" onClick={() => setShowSendModal(false)}>×</button></div>
                      <div className="hb-modal-b">You have {buildPreflight().unresolved} unresolved item(s). Send a preliminary quote anyway?
                        <div style={{ display: "flex", gap: 8, marginTop: 16, justifyContent: "flex-end" }}>
                          <button className="hb-btn ghost sm" onClick={() => setShowSendModal(false)}>Cancel</button>
                          <button className="hb-btn sm" onClick={() => { setShowSendModal(false); setEmailSent(true); }}>Send anyway</button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                {!emailSent ? (
                  <div className="hb-sendbar"><div style={{ fontSize: 13 }}>
                    <div style={{ fontFamily: "IBM Plex Mono, monospace", fontSize: 10, textTransform: "uppercase", letterSpacing: ".06em", color: "var(--ink2)", marginBottom: 4 }}>Ready to send to</div>
                    {jobContacts.length > 1
                      ? <select value={quoteSendEmail} onChange={(e) => setQuoteRecipient(e.target.value)} style={{ maxWidth: 340, fontSize: 12.5 }}>{jobContacts.map((c) => <option key={c.email} value={c.email}>{c.name} · {c.email} ({c.role})</option>)}</select>
                      : <b>{quoteSendName}{quoteSendEmail ? ` · ${quoteSendEmail}` : ""}</b>}
                    <div style={{ marginTop: 4 }}>{products.length} product(s) · {products.reduce((n, p) => n + p.flags.length, 0)} flag(s)</div>
                  </div><button className="hb-btn" onClick={() => { if (buildPreflight().unresolved > 0) setShowSendModal(true); else setEmailSent(true); }}>✉ Send quote{quoteSendEmail ? ` → ${quoteSendEmail}` : ""}</button></div>
                ) : <div className="hb-sent"><span>✓</span><span>Quote sent to <b>{quoteSendName}</b>{quoteSendEmail ? ` (${quoteSendEmail})` : ""}. {customerApproved ? "Approved — production authorized." : "Awaiting approval (switch to Customer quote to simulate)."}</span></div>}
                <div className="hb-nav"><button className="hb-btn ghost" onClick={() => setStage(3)}>← Back to review</button><button className="hb-btn ghost" onClick={resetAll}>Start new intake ↺</button></div>
              </div>
            )}
            {quoteView === "email" && (
              <div className="hb-email">
                <div className="hb-email-head"><div className="er"><span className="k">From</span><span>HONBLUE &lt;quotes@honblue.com&gt;</span></div><div className="er"><span className="k">To</span><span>{customer.email || (customer.name ? customer.name.toLowerCase().replace(/[^a-z]/g,"")+"@example.com" : "customer@example.com")}</span></div><div className="er"><span className="k">Subject</span><span>Your HONBLUE proposal, approval requested</span></div></div>
                <div className="hb-email-body"><p style={{ marginTop: 0 }}>Aloha{customer.name ? ` ${customer.name}` : ""},</p>
                  <p>Thank you for the opportunity. Your proposal is ready for review, {products.length} product{products.length > 1 ? "s" : ""}{job.targetDate ? `, targeting your date of ${job.targetDate}` : ""}.</p>
                  <p><b>Approving your proposal authorizes us to begin.</b> Production can't start until we receive approval, so reviewing soon protects your timeline.</p>
                  <p style={{ background: "var(--paper2)", border: "1px solid var(--line)", padding: "14px 16px", fontSize: 13 }}><b style={{ display: "block", fontFamily: "IBM Plex Mono, monospace", fontSize: 11, textTransform: "uppercase", letterSpacing: ".06em", marginBottom: 6 }}>Review &amp; approve →</b>The full proposal includes your project summary, our roadmap, product-specific terms, care, and general terms.</p>
                  <p>Questions? Just reply to this email and we'll help.</p><p style={{ marginBottom: 0 }}>Mahalo,<br />The HONBLUE Team</p></div>
              </div>
            )}
            {quoteView === "customer" && (
              <div className="hb-doc">
                <div className="hb-doc-band"><img src={wordmarkWhite} alt="HONBLUE" style={{ height: 28, width: "auto", display: "block" }} /><span>honblue.com</span></div>
                <div className="hb-doc-head"><div className="pt">Project Proposal{job.so ? ` · ${job.so}` : ""}</div><h2>{job.name || customer.name || "Your Project"}</h2><div className="meta">{job.name && customer.name ? `${customer.name} · ` : ""}{customer.industry ? customer.industry + " · " : ""}{products.length} product(s){job.targetDate ? ` · Target: ${job.targetDate}` : ""}{jobHasRush(products) ? " · RUSH" : ""}</div></div>
                <div className="hb-doc-s"><div className="hb-note">Thank you for choosing HONBLUE. For nearly 60 years we've built our reputation on doing right by Hawaii's businesses, and that starts with making sure everyone is on the same page before a single panel is printed. By approving this proposal, you agree to the terms below and authorize us to begin.</div></div>
                <div className="hb-doc-s"><h3>Your Project</h3>
                  {/* P2-C: pricing context (moved from footnote) + quote-total summary. */}
                  <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: "var(--hb-ls-eyebrow)", textTransform: "uppercase", color: "var(--hb-pacific)", marginBottom: 8 }}>About your pricing</div>
                  <p className="hb-note" style={{ marginTop: 0, marginBottom: 10 }}>Pricing provided by your representative. Items shown as “From …” or “pricing to follow” are finalized before production begins.</p>
                  {(() => {
                    const ests = products.map((_, i) => productEstimates[i]).filter(Boolean);
                    if (!ests.length) return null;
                    const pricedSum = ests.reduce((s, e) => s + (e.state === "PRICED" ? (e.amount || 0) : 0), 0);
                    const allPriced = ests.every((e) => e.state === "PRICED");
                    const pendingN = ests.filter((e) => e.state !== "PRICED").length;
                    return (
                      <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 14 }}>
                        {allPriced ? <>Total: {usd(pricedSum)}</> : <>Confirmed: {usd(pricedSum)} · Pending: {pendingN} item{pendingN === 1 ? "" : "s"}</>}
                      </div>
                    );
                  })()}
                  {products.map((p, i) => {
                    const a = itemActions[i] || { status: "pending", comment: "", commentOpen: false };
                    const t = CONFIG.productTerms[p.product];
                    const life = t?.lifespanByComp[p.comp.lifespanKey] || "Varies by material & exposure";
                    return (
                      <div key={i} className={"hb-qitem " + a.status}>
                        <div className="hb-qitem-h">
                          <span className="nm">{p.comp.product}</span>
                          <span className="tag">{p.label}</span>
                          {a.status === "approved" && <span className="hb-qitem-status approved">✓ Approved</span>}
                          {a.status === "hold" && <span className="hb-qitem-status hold">On hold</span>}
                        </div>
                        <div className="hb-qitem-b">
                          {(() => {
                            const e = productEstimates[i];
                            if (!e) return null;
                            if (e.state === "PRICED") return <div><span className="k">price</span><span className="v">{usd(e.amount)} <span style={{ fontFamily: "IBM Plex Mono, monospace", fontSize: 9.5, textTransform: "uppercase", letterSpacing: ".06em", padding: "1px 6px", borderRadius: 8, background: "#D4DFEA", color: "#1F3D54", border: "1px solid #9DB6CC" }}>Confirmed</span></span></div>;
                            if (e.state === "PRELIMINARY") return <div><span className="k">price</span><span className="v">From {usd(e.rangeLow)} <span style={{ color: "var(--ink2)", fontStyle: "italic" }}>, final {customerReasonText(e)}</span></span></div>;
                            return <div><span className="k">price</span><span className="v" style={{ color: "var(--ink2)" }}>Pricing to follow. Your rep will confirm before production begins</span></div>;
                          })()}
                          <div><span className="k">material</span><span className="v">{MATERIAL_KB[p.comp.substrate]?.name || "TBD"}{p.comp.forced ? " + slip-laminate" : ""}{!p.custom && kbLowConfidence(p.product) ? "*" : ""}</span></div>
                          <div><span className="k">size</span><span className="v">{dimLabel(p.answers.dimensions, qtyTotal(p.answers)) || "TBD"}</span></div>
                          <div><span className="k">due</span><span className="v">{p.partDue || "TBD"}</span></div>
                          <div><span className="k">expected life</span><span className="v">{life}</span></div>
                          {!p.custom && INSTALL_PRODUCTS.has(p.product) && <div><span className="k">delivery</span><span className="v">{fulName(resolveFulfillment(p.answers, p.product, p.answers._installAddr))}</span></div>}
                        </div>
                        {p.answers._glassNeedsVerification && <p className="hb-note" style={{ margin: "0 0 8px", fontSize: 12.5 }}>Note: Final film selection for {p.comp.product} will be confirmed after we verify your glass type. Pricing shown is preliminary.</p>}
                        {!p.custom && (() => {
                          const sub = substrateInfo(p.comp.substrate);
                          const fins = (p.answers._finishings || []).map(finishingLabel);
                          const forced = (p.comp.forced || []).map((f) => substrateInfo(f.id).name);
                          return (
                            <details style={{ margin: "0 0 4px", fontSize: 12.5 }}>
                              <summary style={{ cursor: "pointer", color: "var(--accent-d)", fontWeight: 600, padding: "4px 0" }}>See components &amp; finish</summary>
                              <div style={{ padding: "6px 0 4px", color: "var(--ink2)", lineHeight: 1.65 }}>
                                <div><b style={{ color: "var(--ink)" }}>Exact substrate:</b> {sub.name}{sub.spec ? <span style={{ fontSize: 11.5 }}>, {sub.spec}</span> : null}</div>
                                {forced.length > 0 && <div><b style={{ color: "var(--ink)" }}>Always included:</b> {forced.join(", ")}</div>}
                                <div><b style={{ color: "var(--ink)" }}>Finishing:</b> {fins.length ? fins.join(", ") : "standard finishing"}</div>
                              </div>
                            </details>
                          );
                        })()}
                        {a.commentOpen && (
                          <div className="hb-qitem-comment">
                            <span className="lbl">Your change request or notes</span>
                            <textarea value={a.comment} onChange={(e) => updateItemAction(i, { comment: e.target.value })} placeholder="e.g. Can we make the storefront decal slightly larger? Or use a different color on the perforated film?" />
                          </div>
                        )}
                        <div className="hb-qitem-actions">
                          <button type="button" className={"approve" + (a.status === "approved" ? " on" : "")} onClick={() => updateItemAction(i, { status: a.status === "approved" ? "pending" : "approved", commentOpen: false })}>{a.status === "approved" ? "✓ Approved" : "✓ Approve Part"}</button>
                          <button type="button" className={"comment" + (a.commentOpen ? " on" : "")} onClick={() => updateItemAction(i, { commentOpen: !a.commentOpen })}>💬 {a.commentOpen ? "Close Comment" : "Add Comment / Change"}</button>
                          <button type="button" className={"hold" + (a.status === "hold" ? " on" : "")} onClick={() => updateItemAction(i, { status: a.status === "hold" ? "pending" : "hold", commentOpen: false })}>{a.status === "hold" ? "✕ On Hold" : "✕ Hold This Part"}</button>
                        </div>
                      </div>
                    );
                  })}
                  {/* P-UX1: upload action card — items where files come from the customer (send-link). */}
                  {products.some((p) => normFiles(p.answers, p.product, p.comp).delivery === "send_link") && (
                    <div style={{ marginTop: 14, border: "1px solid var(--accent-d)", background: "#F4EAD4", padding: "12px 16px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
                      <div style={{ fontSize: 13, color: "#5A3F0E" }}><b>📎 Upload your files.</b> We'll print from your artwork. Send files for {products.filter((p) => normFiles(p.answers, p.product, p.comp).delivery === "send_link").length} item(s) so production can begin.</div>
                      <button type="button" className="hb-btn sm" onClick={() => alert("Mock: opens the secure upload portal for this job.")}>Open upload link →</button>
                    </div>
                  )}
                  <p className="hb-help" style={{ marginTop: 12, marginBottom: 0 }}>Lifespans are typical Hawaii ranges. UV, salt air, and humidity reduce outdoor lifespans versus mainland estimates.</p>
                  {products.some((p) => !p.custom && kbLowConfidence(p.product)) && <p className="hb-help" style={{ marginTop: 6, marginBottom: 0 }}>* Subject to confirmation by your rep.</p>}
                </div>
                <div className="hb-doc-s"><h3>Your Key Dates</h3>
                  {(() => {
                    const tls = products.map((p) => ({ p, tl: partTimeline(p.product, p.answers) })).filter((x) => x.tl);
                    if (tls.length === 0) return <p className="hb-help" style={{ margin: 0 }}>Dates will be confirmed once timing is finalized.</p>;
                    const anyRush = tls.some((x) => x.tl.feasible && x.tl.tier.pct > 0);
                    const anyNo = tls.some((x) => !x.tl.feasible);
                    return (<>
                      <table className="hb-quotetbl"><thead><tr><th>Product</th><th>Approve by</th><th>Proof sign-off by</th><th>Install / deliver</th></tr></thead><tbody>
                        {tls.map((x, i) => { const today = new Date(); today.setHours(0, 0, 0, 0); const aw = x.tl.approveBy <= today; return (
                          <tr key={i}><td><b>{x.p.comp.product}</b></td><td className="pr">{aw ? "as soon as possible" : fmtDate(x.tl.approveBy)}</td><td className="pr">{fmtDate(x.tl.proofBy)}</td><td className="pr">{fmtDate(x.tl.due)}</td></tr>
                        ); })}
                      </tbody></table>
                      <p className="hb-help" style={{ marginTop: 10, marginBottom: anyRush || anyNo ? 10 : 0 }}>Hitting your install date depends on approving the proposal and signing off the proof by the dates above. Each business day a proof sits unapproved pushes the finish date out by one.</p>
                      {anyRush && <div className="hb-warn" style={{ marginTop: 0 }}>⚠ One or more items are on a <b>rush timeline</b> to hit your date. A rush fee applies (your representative will confirm the amount). Approving sooner can sometimes avoid it.</div>}
                      {anyNo && <div className="hb-warn" style={{ marginTop: 8, borderColor: "var(--stop)", background: "var(--hb-red-20)", color: "#7A1E18" }}>⚠ One or more items <b>can't be produced in time</b> for the requested date even with rush. Your representative will reach out to find a workable date.</div>}
                    </>);
                  })()}
                </div>
                {(() => {
                  const tog = (k) => setDocOpen((o) => ({ ...o, [k]: !o[k] }));
                  const SECTIONS = [
                    { k: "roadmap", t: "How your project will run", sub: "The 5 steps from approval to install, and what we each need to do", body: (
                      <>{CONFIG.roadmap.map((s) => (
                        <div className="hb-step-block" key={s.step}><div className="sh"><span className="sn">{s.step}</span><span className="st">{s.title}</span><span className="so">Owner: {s.owner}</span></div><div className="sb"><div className="sl">{s.lead}</div><ul>{s.points.map((pt, j) => <li key={j}>{pt}</li>)}</ul>{s.warn && <div className="hb-warn">{s.warn}</div>}</div></div>
                      ))}</>
                    ) },
                    { k: "care", t: `Caring for your ${products.length === 1 ? products[0].label.toLowerCase() : "graphics"}`, sub: "How to get the longest life out of what we make", body: (
                      <><ul style={{ margin: 0, paddingLeft: 18, fontSize: 12.5, lineHeight: 1.7, color: "var(--ink2)" }}>{(CONFIG.productTerms[products[0]?.product]?.care || []).map((c, i) => <li key={i}>{c}</li>)}</ul>
                      {products.length > 1 && <p className="hb-help" style={{ marginTop: 10 }}>Care shown for {products[0].label}; per-item care is in the full terms.</p>}</>
                    ) },
                    { k: "terms", t: "Terms & Conditions", sub: "Payment, changes, proofs, warranty. The full terms you're accepting", body: (
                      <>{CONFIG.general.map((g, i) => <div className="hb-gen" key={i}><b>{g.h}</b>{g.b}</div>)}</>
                    ) },
                  ];
                  return SECTIONS.map((s) => (
                    <div className="hb-disclose" key={s.k}>
                      <button className="hb-disclose-h" onClick={() => tog(s.k)}><span className="t">{s.t}<span>{s.sub}</span></span><span className="chev">{docOpen[s.k] ? "▲ hide" : "▼ read"}</span></button>
                      {docOpen[s.k] && <div className="hb-disclose-b">{s.body}</div>}
                    </div>
                  ));
                })()}
                {!customerApproved ? (() => {
                  const isQuoteReadyForSignOff = products.length > 0 && products.every((_, i) => {
                    const a = itemActions[i] || { status: "pending", commentOpen: false };
                    return (a.status === "approved" || a.status === "hold") && !a.commentOpen;
                  });
                  // Self-survey responsibility is the customer's to accept at approval (not a spec-time gate),
                  // and only when any part was client-measured rather than HONBLUE-surveyed.
                  const selfMeasured = products.some((p) => (p.answers?.dimensions?.mode) !== "survey");
                  // P1-E/P1-F: any product committed as a hard-date conditional install requires
                  // the customer to acknowledge install timing is subject to survey confirmation.
                  const anyConditionalInstall = products.some((p) => p.answers?._sched?.installConditional === true);
                  // P-UX4: per-product risk acknowledgements (waived site survey + off-label substrate).
                  const riskAcks = [];
                  products.forEach((p, i) => {
                    const name = p.comp?.product || p.label || `Part ${i + 1}`;
                    if (p.answers?._sched?.siteSurveyWaived) riskAcks.push({ key: `survey_${i}`, type: "survey", name });
                    const oos = p.answers?._substrateOutOfSpec;
                    if (oos) riskAcks.push({ key: `oos_${i}`, type: "oos", name, sub: substrateInfo(oos.substrateId).name, ctx: oos.useContext });
                  });
                  const riskAcksOk = riskAcks.every((a) => quote.acknowledgements[a.key]);
                  const allOpsAcked = operationalAcks.site && operationalAcks.dryRun && operationalAcks.terms
                    && (!selfMeasured || (operationalAcks.measure && operationalAcks.substrate && operationalAcks.structural))
                    && (!anyConditionalInstall || operationalAcks.installConditional)
                    && riskAcksOk;
                  const canSubmitMaster = isQuoteReadyForSignOff && allOpsAcked;
                  const lockMsg = !isQuoteReadyForSignOff
                    ? "Please approve or flag each job part above to unlock final quote submission."
                    : !allOpsAcked
                      ? "Please confirm the operational acknowledgements above to unlock submission."
                      : "";
                  return (
                    <>
                      <div className="hb-opsacks">
                        <div className="hb-opsacks-h">Operational acknowledgements (required)</div>
                        <label>
                          <input type="checkbox" checked={operationalAcks.site} onChange={() => setOperationalAcks((o) => ({ ...o, site: !o.site }))} />
                          <span>I verify that site conditions will match the cleanliness, dryness, and clearance standards required for installation.</span>
                        </label>
                        <label>
                          <input type="checkbox" checked={operationalAcks.dryRun} onChange={() => setOperationalAcks((o) => ({ ...o, dryRun: !o.dryRun }))} />
                          <span>I accept the $250 dry-run penalty and re-routing terms if the installation team cannot gain access to the space.</span>
                        </label>
                        <label>
                          <input type="checkbox" checked={operationalAcks.terms} onChange={() => setOperationalAcks((o) => ({ ...o, terms: !o.terms }))} />
                          <span>I accept the overall pricing totals and acknowledge the general terms and conditions.</span>
                        </label>
                        {anyConditionalInstall && (
                          <label>
                            <input type="checkbox" checked={operationalAcks.installConditional} onChange={() => setOperationalAcks((o) => ({ ...o, installConditional: !o.installConditional }))} />
                            <span>I understand install timing is subject to site survey confirmation. If the survey reveals scope issues, install may need to be rescheduled.</span>
                          </label>
                        )}
                        {riskAcks.length > 0 && (
                          <>
                            <div style={{ fontFamily: "IBM Plex Mono, monospace", fontSize: 10, textTransform: "uppercase", letterSpacing: ".08em", color: "var(--accent-d)", margin: "12px 0 4px" }}>Risk acknowledgements</div>
                            {riskAcks.map((a) => (
                              <label key={a.key}>
                                <input type="checkbox" checked={!!quote.acknowledgements[a.key]} onChange={() => setQuote((q) => ({ ...q, acknowledgements: { ...q.acknowledgements, [a.key]: !q.acknowledgements[a.key] } }))} />
                                {a.type === "survey" ? (
                                  <span>I have chosen to skip the recommended site survey for <b>{a.name}</b>. I acknowledge that: HONBLUE's manufacturer warranty for this product depends on a site survey to verify surface compatibility, access, and final dimensions; skipping the survey voids manufacturer warranty for this part; if the site is not ready, or the selected substrate is incompatible with the actual surface, additional charges apply (re-routing, material re-order, re-installation); and I accept these risks and authorize HONBLUE to proceed without a site survey.</span>
                                ) : (
                                  <span>I have requested <b>{a.sub}</b> for <b>{a.name}</b>, which is outside the manufacturer's stated use case ({a.ctx}). I acknowledge that: manufacturer warranty does not apply to off-label substrate use; HONBLUE is not responsible for substrate failure, delamination, color shift, or other issues caused by application outside the manufacturer's intended use; and I accept this substrate selection with full knowledge of the limitations.</span>
                                )}
                              </label>
                            ))}
                          </>
                        )}
                        {selfMeasured && (
                          <>
                            <label>
                              <input type="checkbox" checked={operationalAcks.measure} onChange={() => setOperationalAcks((o) => ({ ...o, measure: !o.measure }))} />
                              <span>The measurements we provided are ours to confirm. Large-format graphics are custom-manufactured to exact dimensions; if they don't fit due to measurement variance on our side, reprint and re-installation labor are billable.</span>
                            </label>
                            <label>
                              <input type="checkbox" checked={operationalAcks.substrate} onChange={() => setOperationalAcks((o) => ({ ...o, substrate: !o.substrate }))} />
                              <span>We've identified the correct wall surface / substrate. Choosing materials without a HONBLUE site assessment may impact film adhesion and standard performance warranties.</span>
                            </label>
                            <label>
                              <input type="checkbox" checked={operationalAcks.structural} onChange={() => setOperationalAcks((o) => ({ ...o, structural: !o.structural }))} />
                              <span>The installation area is structurally sound, free of unnoted obstructions (outlets, baseboards, fire strobes), and ready for graphic application.</span>
                            </label>
                          </>
                        )}
                      </div>
                      <div className="hb-approve">
                        <p>The full Terms &amp; Conditions are in the section above and included in your emailed proposal. Approving this proposal means you accept those Terms and authorize HONBLUE to begin.</p>
                        <button className="hb-approve-btn" disabled={!canSubmitMaster} onClick={() => { setCustomerApproved(true); if (!emailSent) setEmailSent(true); }}>✓ Approve proposal</button>
                        {!canSubmitMaster && <div className="hb-approve-lock">{lockMsg}</div>}
                      </div>
                    </>
                  );
                })() : <div className="hb-approved"><div className="big">✓ Proposal approved</div><div className="sm">Production authorized · {new Date().toLocaleDateString()} · acceptance recorded{(() => { const heldCount = products.filter((_, i) => itemActions[i]?.status === "hold").length; return heldCount > 0 ? ` · ${heldCount} part${heldCount > 1 ? "s" : ""} on hold for follow-up` : ""; })()}</div></div>}
              </div>
            )}
            {quoteView === "portal" && (() => {
              const weInstall = products.some((p) => resolveFulfillment(p.answers, p.product, p.answers._installAddr) === "install-fulfillment-oahu");
              const isPickup = job.delivery === "Will-call (pickup)";
              const surveyNeeded = products.some((p) => p.flags.some((f) => f.type === "survey"));
              const showCal = weInstall || surveyNeeded; // a visit needs scheduling
              const verb = isPickup ? "ready for pickup" : weInstall ? "installed" : "delivered";
              const names = products.map((p) => p.comp.product).join(", ");
              const isFirm = job.dateMode === "firm" && job.targetDate;
              const canSubmit = portal.dayOfName && portal.dayOfPhone && (isPickup || (showCal ? portal.slots.length > 0 : portal.deliveryDate));
              const READY = [["access", "The area will be clear and we can get to the wall/floor/glass"], ["surfaces", "Surfaces will be clean and dry"], ["power", "There's a power outlet nearby if we need one"], ["parking", "Parking or a place to unload is sorted out"]];
              return (
                <div className="hb-doc">
                  <div className="hb-doc-band"><img src={wordmarkWhite} alt="HONBLUE" style={{ height: 28, width: "auto", display: "block" }} /><span>honblue.com</span></div>
                  <div className="hb-doc-head"><div className="pt">Let's get you scheduled</div><h2>{customer.name || "Your Project"}</h2><div className="meta">A few logistics so we can plan your {isPickup ? "pickup" : weInstall ? "install" : "delivery"}{job.so ? ` · ${job.so}` : ""}</div></div>
                  {portal.prefilled && <div className="hb-doc-s"><div style={{ background: "#D4DFEA", border: "1px solid #3A6A8F", color: "#1F3D54", padding: "10px 14px", fontSize: 13, fontWeight: 600 }}>✓ Scheduling details captured on call, pre-filled below. Just confirm and send.</div></div>}

                  {portal.submitted ? (
                    <div className="hb-approved"><div className="big">✓ Thanks, sent to HONBLUE</div><div className="sm">Your scheduling team will confirm a date · {new Date().toLocaleDateString()}</div></div>
                  ) : (
                    <>
                      <div className="hb-doc-s"><div className="hb-portal-intro">Aloha{customer.contactName ? ` ${customer.contactName.split(" ")[0]}` : ""}, here's what we're putting together for you: <b>{products.length} item{products.length > 1 ? "s" : ""}</b>{names ? `: ${names}` : ""}. We're aiming to have everything <b>{verb}{job.targetDate ? ` by ${job.targetDate}` : ""}</b>{isFirm ? ", and we've got that down as a firm date" : ""}. Just a couple of things below and we'll lock in your {weInstall ? "install" : "date"}.</div></div>

                      {showCal && (
                        <div className="hb-doc-s"><h3>{weInstall ? "When can we come to install?" : "When can we come to measure?"}</h3>
                          <p className="hb-help" style={{ marginTop: -6, marginBottom: 12 }}>Pick the 2-hour windows that work for you. Offer as many as you can across different days. The more you give us, the sooner we can lock in a visit. Drag across slots to select a bunch at once.</p>
                          <SlotCalendar value={portal.slots} onChange={setSlots} maxDate={job.targetDate || ""} />
                        </div>
                      )}

                      {!showCal && !isPickup && (
                        <div className="hb-doc-s"><h3>When should we deliver?</h3>
                          <div className="hb-pfield" style={{ marginBottom: 0 }}><label>Preferred delivery date</label><p className="ph">We'll confirm a delivery time with your contact below.</p><input type="date" value={portal.deliveryDate} onChange={(e) => setPortal({ ...portal, deliveryDate: e.target.value })} style={{ maxWidth: 220 }} /></div>
                        </div>
                      )}

                      {isPickup && (
                        <div className="hb-doc-s"><h3>Pickup</h3>
                          <p className="hb-help" style={{ marginTop: -6, marginBottom: 0 }}>We'll email your contact below the moment your order is ready at our Sumner Street location, no need to pick a time now.</p>
                        </div>
                      )}

                      {weInstall && (
                        <div className="hb-doc-s"><h3>Getting in on the day</h3>
                          <div className="hb-pfield"><label>How does our crew get to the space?</label><p className="ph">Just the basics that help us show up ready. Where to park or unload, where to check in, and any gate, door, or elevator codes.</p><textarea value={portal.entry} onChange={(e) => setPortal({ ...portal, entry: e.target.value })} placeholder="e.g. Park out front, check in at the lobby desk, the space is on the 2nd floor…" /></div>
                        </div>
                      )}

                      <div className="hb-doc-s"><h3>{weInstall ? "Day-of contact" : "Who should we contact?"}</h3>
                        <p className="hb-help" style={{ marginTop: -6 }}>{weInstall ? "Who should our installer be able to reach that day?" : isPickup ? "Who's picking up, or who should we tell when it's ready?" : "Who should we reach about the delivery?"} {portal.seeded && (customer.contactName || customer.phone) ? "(pre-filled from your account, edit if it's someone else)" : ""}</p>
                        <div className="hb-row">
                          <div className="hb-pfield" style={{ marginBottom: 0 }}><label>Name</label><input value={portal.dayOfName} onChange={(e) => setPortal({ ...portal, dayOfName: e.target.value })} placeholder="First Last" /></div>
                          <div className="hb-pfield" style={{ marginBottom: 0 }}><label>Phone</label><input value={portal.dayOfPhone} onChange={(e) => setPortal({ ...portal, dayOfPhone: e.target.value })} placeholder="808-555-0100" /></div>
                          <div className="hb-pfield" style={{ marginBottom: 0, gridColumn: "1 / -1" }}><label>Email</label><input value={portal.dayOfEmail} onChange={(e) => setPortal({ ...portal, dayOfEmail: e.target.value })} placeholder="name@company.com" /></div>
                        </div>
                      </div>

                      {weInstall && (
                        <div className="hb-doc-s"><h3>Will the space be ready?</h3>
                          <p className="hb-help" style={{ marginTop: -6 }}>A quick check of what'll be ready when we arrive. It saves a wasted trip.</p>
                          {READY.map(([k, label]) => <div key={k} className={"hb-check" + (portal.readiness[k] ? " on" : "")} onClick={() => togglePortalReady(k)}><span className="bx">{portal.readiness[k] ? "☑" : "☐"}</span><span>{label}</span></div>)}
                        </div>
                      )}

                      <div className="hb-approve" style={{ background: "var(--paper2)", color: "var(--ink2)" }}>
                        <p style={{ color: "var(--ink2)" }}>{canSubmit ? "Looks good. Send these details to your HONBLUE scheduling team." : isPickup ? "Add a contact name and phone to send." : showCal ? "Offer at least one time window and add a contact name and phone to send." : "Add a delivery date and a contact name and phone to send."}</p>
                        <button className="hb-portal-submit" disabled={!canSubmit} onClick={() => setPortal({ ...portal, submitted: true })}>Send to HONBLUE →</button>
                      </div>
                    </>
                  )}
                </div>
              );
            })()}
          </div>
        )}
      </div>

      {/* per-page rep feedback widget */}
      {fbOpen && (
        <div className="hb-fb-panel">
          <div className="hb-fb-h"><div><div className="t">Feedback</div><div className="p">on: {pageLabel} · sends to henry@honblue.com</div></div><button className="x" onClick={() => setFbOpen(false)}>×</button></div>
          <div className="hb-fb-b">
            <div className="hb-fb-type">
              <button className={fbType === "suggestion" ? "on" : ""} onClick={() => setFbType("suggestion")}>💡 Suggestion</button>
              <button className={fbType === "broken" ? "on" : ""} onClick={() => setFbType("broken")}>⚠ Something's wrong</button>
            </div>
            <textarea value={fbText} onChange={(e) => setFbText(e.target.value)} placeholder={fbType === "broken" ? "What's broken or confusing on this page?" : "What would you change or add here?"} />
          </div>
          <div className="hb-fb-foot">
            <span>{fbSaved ? <b style={{ color: "var(--ok)" }}>✓ saved</b> : <button className="hb-fb-link" onClick={() => setFbList(!fbList)}>{fb.length} captured{fb.length ? (fbList ? " · hide" : " · view") : ""}</button>}</span>
            <button className="hb-fb-send" disabled={!fbText.trim()} onClick={submitFeedback}>Send →</button>
          </div>
          {fbList && fb.length > 0 && (
            <>
              <div className="hb-fb-list">{fb.map((e, i) => <div className="hb-fb-item" key={i}><div className={"m" + (e.type === "broken" ? " broken" : "")}>{e.type === "broken" ? "⚠ wrong" : "💡 idea"} · {e.page}</div>{e.text}</div>)}</div>
              <div className="hb-fb-foot"><button className="hb-fb-link" onClick={copyFeedback}>Copy all</button><button className="hb-fb-link" onClick={downloadFeedback}>Download .txt</button><button className="hb-fb-link" style={{ color: "var(--stop)" }} onClick={clearFeedback}>Clear</button></div>
            </>
          )}
        </div>
      )}
      <button className="hb-fb-btn" onClick={() => setFbOpen(!fbOpen)}>✎ Feedback{fb.length > 0 && <span className="ct">{fb.length}</span>}</button>
    </div>
  );
}

// Shared install-scheduling grid (Stage 3 rep + Stage 5 customer Install Portal).
//   value     array of "YYYY-MM-DD|HH:MM" keys
//   onChange  (nextKeys[]) => void
//   maxDate   "YYYY-MM-DD" install deadline; dates past it are greyed + non-clickable.
//             Omit → 60-day fallback window + a soft note.
//   single    true = pick exactly one date+window (rep side); false = multi-select drag (portal).
// Canonical windows: 4 standard 2-hr slots (8am–4pm, YELLOW) + the 4–6pm after-hours slot
// (RED). The "Need After-Hours or Weekend Installation?" toggle swaps in the EXTENDED set
// (early-morning / evening / late-night) and adds weekend columns — all premium/red.
function SlotCalendar({ value, onChange, maxDate, single = false }) {
  const [drag, setDrag] = useState(null); // "add" | "remove" | null (multi only)
  // Open in extended mode if an existing selection is an after-hours/extended time or a weekend.
  const stdTimes = new Set(CAL_STD_SLOTS.map((s) => s[0]));
  const isWeekendKey = (k) => { const dt = new Date(k.split("|")[0] + "T00:00:00"); const dow = dt.getDay(); return dow === 0 || dow === 6; };
  const [afterHours, setAfterHours] = useState(() => value.some((k) => !stdTimes.has(k.split("|")[1]) || isWeekendKey(k)));
  useEffect(() => { const up = () => setDrag(null); window.addEventListener("pointerup", up); return () => window.removeEventListener("pointerup", up); }, []);
  const SLOTS = afterHours ? CAL_EXTENDED_SLOTS : CAL_STD_SLOTS;
  const maxD = maxDate ? new Date(maxDate + "T00:00:00") : null;
  const noDeadline = !maxDate;
  const days = useMemo(() => {
    const out = []; const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + 1); // tomorrow
    // Render a few days past the deadline so the greyed cut-off is visible; with no
    // deadline, fall back to a ~60-day window. Weekends only appear in after-hours mode.
    const horizon = maxD ? new Date(maxD.getTime() + 7 * 864e5) : new Date(d.getTime() + 60 * 864e5);
    while (d <= horizon && out.length < 60) {
      const dow = d.getDay();
      if (afterHours || (dow !== 0 && dow !== 6)) out.push(new Date(d));
      d.setDate(d.getDate() + 1);
    }
    return out;
  }, [afterHours, maxDate]);
  const sel = new Set(value);
  const keyOf = (dt, s) => `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}|${s}`;
  const isPast = (dt) => !!(maxD && dt > maxD);
  const apply = (k, mode) => {
    const has = sel.has(k);
    if (mode === "add" && !has) onChange([...value, k]);
    else if (mode === "remove" && has) onChange(value.filter((x) => x !== k));
  };
  const down = (k, disabled) => {
    if (disabled) return;
    if (single) { onChange(sel.has(k) ? [] : [k]); return; } // single: one selection (re-tap clears)
    const mode = sel.has(k) ? "remove" : "add"; setDrag(mode); apply(k, mode);
  };
  const enter = (k, disabled) => { if (!single && drag && !disabled) apply(k, drag); };
  const DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const daysWithSel = new Set(value.map((k) => k.split("|")[0])).size;
  const gridCols = `120px repeat(${days.length}, minmax(46px, 1fr))`;
  const selLabel = value[0] ? (SCHED_SLOT_LABEL[value[0].split("|")[1]] || "") : "";
  return (
    <div>
      <label className="hb-cal-ah-toggle">
        <input type="checkbox" checked={afterHours} onChange={() => setAfterHours(!afterHours)} />
        <span className="lab">Need After-Hours or Weekend Installation?</span>
      </label>
      {afterHours && (
        <div className="hb-cal-prem-note">
          <span className="lab">Premium Rate Shift</span>
          <span>Slots outside <b>8am–4pm</b> and weekend days carry a premium — confirm with the customer before scheduling.</span>
        </div>
      )}
      {noDeadline && (
        <div className="hb-cal-prem-note" style={{ borderLeftColor: "var(--line)", background: "var(--paper2)", color: "var(--ink2)" }}>
          <span>No target date set — showing 60 days. Set one in Stage 2 for tighter scheduling.</span>
        </div>
      )}
      <div className="hb-cal">
        <div className="hb-cal-grid">
          {/* X-axis = days; first row = day headers */}
          <div className="hb-cal-row head" style={{ gridTemplateColumns: gridCols }}>
            <div className="hcell">Time</div>
            {days.map((dt) => {
              const wknd = dt.getDay() === 0 || dt.getDay() === 6;
              const cls = "hcell day-col" + (isPast(dt) ? " disabled" : afterHours && wknd ? " premium" : wknd ? " wknd" : "");
              return (
                <div key={dt.toISOString()} className={cls}>
                  <span className="dow">{DOW[dt.getDay()]}</span>
                  <span>{dt.getMonth() + 1}/{dt.getDate()}</span>
                </div>
              );
            })}
          </div>
          {/* Y-axis = times; one row per slot */}
          {SLOTS.map(([v, lab, prem]) => (
            <div key={v} className={"hb-cal-row" + (prem ? " premium-row" : " std-row")} style={{ gridTemplateColumns: gridCols }}>
              <div className="hb-cal-timelab">{lab}{v === "16:00" && <span className="hb-cal-ah-tag">After-hours</span>}</div>
              {days.map((dt) => {
                const wknd = dt.getDay() === 0 || dt.getDay() === 6;
                const k = keyOf(dt, v);
                const disabled = isPast(dt);
                const isPrem = prem || (afterHours && wknd);
                const cls = "hb-cal-slot" + (disabled ? " disabled" : isPrem ? " premium" : " std") + (sel.has(k) ? " on" : "");
                return (
                  <div
                    key={dt.toISOString()}
                    className={cls}
                    onPointerDown={disabled ? undefined : (e) => { e.preventDefault(); down(k, disabled); }}
                    onPointerEnter={() => enter(k, disabled)}
                  />
                );
              })}
            </div>
          ))}
        </div>
        <div className="hb-cal-foot">
          <span>
            {value.length === 0
              ? (single ? "Tap a date + window for this install." : "Tap or drag across slots to offer times.")
              : single
                ? <><b style={{ color: "var(--ink)" }}>{value[0].split("|")[0]}</b>{selLabel ? ` · ${selLabel}` : ""}</>
                : <><b style={{ color: "var(--ink)" }}>{value.length} window{value.length > 1 ? "s" : ""}</b> offered across {daysWithSel} day{daysWithSel > 1 ? "s" : ""}.</>}
          </span>
          {value.length > 0 && <button className="hb-btn ghost sm" onClick={() => onChange([])}>{single ? "Clear" : "Clear all"}</button>}
        </div>
      </div>
    </div>
  );
}

function DimInput({ value, totalQty, productKey, onChange, survey, onSurvey }) {
  const v = value || {};
  // KB-driven: the product's site_survey.requirement decides whether a HONBLUE survey is needed.
  const req = SITE_SURVEY[productKey] || "never";
  const forcedSurvey = req === "always";
  // P-UX1: conditional auto-trigger (large-format ≥120in / 10ft side). Rep can override;
  // unchecking an auto-triggered survey waives it (→ customer acknowledgement on the quote).
  const autoTriggered = req === "conditional" && Math.max(parseFloat(v.w_in) || 0, parseFloat(v.h_in) || 0) >= 120;
  const waived = !!survey?.siteSurveyWaived;
  const surveyOn = forcedSurvey || (autoTriggered ? !waived : v.mode === "survey");
  const effMode = surveyOn ? "survey" : "measured";
  const set = (patch) => onChange({ ...v, mode: effMode, ...patch });
  const setMode = (m) => onChange({ ...v, mode: m });
  const sqft = computeSqft(v, totalQty);
  const precision = productKey === "wallpaper";
  const conditions = PRODUCT_KB[productKey]?.site_survey?.conditions;
  const num = (s) => s.replace(/[^0-9.]/g, "");
  // Keep dimensions.mode in sync with the auto/waive state (so downstream + commit are correct).
  useEffect(() => {
    if (forcedSurvey || !autoTriggered) return;
    if (!waived && v.mode !== "survey") onChange({ ...v, mode: "survey" });
    if (waived && v.mode === "survey") onChange({ ...v, mode: "measured" });
  }, [autoTriggered, waived]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div>
      {forcedSurvey ? (
        <div className={"sig " + (precision ? "sig-risk" : "sig-warning")} style={{ marginTop: 0, marginBottom: 12 }}>
          {precision
            ? <><b>Wallcovering is precision-critical.</b> Per the KB this product <b>always requires a HONBLUE site survey</b> — a 1–2 in error ruins a panel run. Enter rough measurements for the preliminary quote; final dimensions come from the survey.</>
            : <>Per the KB this product <b>always requires a HONBLUE site survey</b>{conditions ? ` — ${conditions}` : "."} Enter rough measurements for the preliminary estimate; final dimensions are confirmed on the survey.</>}
        </div>
      ) : null}
      <div className="hb-row" style={{ maxWidth: 280 }}>
        <div className="hb-field" style={{ maxWidth: 130 }}>
          <label>{effMode === "survey" ? "Rough width" : "Width"}</label>
          <div style={{ position: "relative" }}><input value={v.w_in || ""} onChange={(e) => set({ w_in: num(e.target.value) })} placeholder="0" style={{ width: "100%" }} /><span style={{ position: "absolute", right: 12, top: 11, fontSize: 12, color: "var(--ink2)", fontFamily: "IBM Plex Mono, monospace", pointerEvents: "none" }}>in</span></div>
        </div>
        <div className="hb-field" style={{ maxWidth: 130 }}>
          <label>{effMode === "survey" ? "Rough height" : "Height"}</label>
          <div style={{ position: "relative" }}><input value={v.h_in || ""} onChange={(e) => set({ h_in: num(e.target.value) })} placeholder="0" style={{ width: "100%" }} /><span style={{ position: "absolute", right: 12, top: 11, fontSize: 12, color: "var(--ink2)", fontFamily: "IBM Plex Mono, monospace", pointerEvents: "none" }}>in</span></div>
        </div>
      </div>
      {(v.w_in || v.h_in) && (
        <div className="hb-mono" style={{ marginTop: 8, fontSize: 12, color: "var(--ink2)" }}>
          ≈ <b style={{ color: "var(--ink)" }}>{inToFtIn(v.w_in) || "—"} × {inToFtIn(v.h_in) || "—"}</b>
          {sqft != null && <> · <b style={{ color: "var(--ink)" }}>{sqft} sqft</b> total ({totalQty || 1} pc{(totalQty || 1) > 1 ? "s" : ""}){effMode === "survey" ? " — rough, confirmed on survey" : ""}</>}
        </div>
      )}
      {/* P-UX5: site survey checkbox now sits BELOW the W/H boxes. */}
      {!forcedSurvey && req === "conditional" && (
        <div style={{ fontSize: 12, color: "var(--ink2)", marginTop: 10, lineHeight: 1.5 }}>
          <label style={{ display: "inline-flex", gap: 6, alignItems: "center", cursor: "pointer" }}>
            <input type="checkbox" checked={surveyOn} onChange={() => { if (autoTriggered) onSurvey?.({ siteSurveyWaived: !waived }); else setMode(v.mode === "survey" ? "measured" : "survey"); }} />
            <span>This one needs a HONBLUE site survey</span>
          </label>
          {autoTriggered && !waived && <span style={{ marginLeft: 8, fontSize: 11, color: "var(--warn)" }}>Auto: large-format install</span>}
          {autoTriggered && waived && <span style={{ marginLeft: 8, fontSize: 11, color: "var(--stop)" }}>Survey waived (rep override) — customer acknowledges on the quote</span>}
          {!autoTriggered && v.mode === "survey" && <span style={{ marginLeft: 8, fontSize: 11, color: "var(--ink2)" }}>Manual: rep flagged</span>}
        </div>
      )}
    </div>
  );
}

function CRMCard({ name }) {
  const c = MOCK_HUBSPOT[name];
  if (!c) return null;
  const bal = c.balance.total;
  const has90 = c.balance.d90 > 0;
  const has60 = c.balance.d60 > 0;
  const balStop = has90 || c.creditHold;
  const buckets = [
    c.balance.current > 0 && `current $${c.balance.current.toLocaleString()}`,
    c.balance.d30 > 0 && `30d $${c.balance.d30.toLocaleString()}`,
    c.balance.d60 > 0 && `60d $${c.balance.d60.toLocaleString()}`,
    c.balance.d90 > 0 && `90+ $${c.balance.d90.toLocaleString()}`,
  ].filter(Boolean).join(" · ");
  return (
    <div className="hb-sku" style={{ marginTop: 12 }}>
      <div className="hb-sku-h">
        <span className="nm">{name}<span className="badge" style={{ marginLeft: 6 }}>HubSpot</span></span>
        <span className="badge program">{c.industry}</span>
      </div>
      <div className="hb-sku-b">
        <div className="hb-kv"><span className="k">contact</span><span>{c.contact.name} · {c.contact.title}</span></div>
        <div className="hb-kv"><span className="k">owner</span><span>{c.owner}</span></div>
        <div className="hb-kv"><span className="k">email</span><span>{c.contact.email}</span></div>
        <div className="hb-kv"><span className="k">phone</span><span>{c.contact.phone}</span></div>
        <div className="hb-kv"><span className="k">customer since</span><span>{c.customerSince}</span></div>
        <div className="hb-kv"><span className="k">terms</span><span style={{ fontWeight: "var(--fw-value-critical)" }}>{c.paymentTerms}</span></div>
        <div className="hb-kv"><span className="k">last activity</span><span>{c.lastActivity}</span></div>
        <div className="hb-kv"><span className="k">lifecycle</span><span style={{ fontWeight: "var(--fw-value-critical)" }}>{c.lifecycle}</span></div>
      </div>
      {bal > 0 && (
        <div className={"sig " + (balStop ? "sig-risk" : "sig-info")} style={{ margin: "0 16px 14px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10, flexWrap: "wrap" }}>
            <div>
              <div style={{ fontWeight: "var(--fw-value-critical)", fontSize: 13 }}>
                {has90 ? "⚠ Past-due balance" : "Open balance"}: ${bal.toLocaleString()}
                {c.creditHold && <span style={{ marginLeft: 10, fontFamily: "IBM Plex Mono, monospace", fontSize: 9.5, textTransform: "uppercase", letterSpacing: "var(--ls-label)", padding: "2px 6px", background: "var(--stop)", color: "var(--paper2)" }}>CREDIT HOLD</span>}
              </div>
              <div className="hb-mono" style={{ fontSize: 10.5, marginTop: 4, opacity: .85 }}>{buckets}</div>
            </div>
          </div>
        </div>
      )}
      {c.recentJobs?.length > 0 && (
        <div style={{ borderTop: "1px solid var(--line2)", padding: "10px 16px 14px" }}>
          <div className="hb-mono" style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "var(--ls-label)", color: "var(--ink2)", marginBottom: 6 }}>Recent jobs</div>
          {c.recentJobs.map((j, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", gap: 10, fontSize: 12, padding: "3px 0", color: "var(--ink2)" }}>
              <span><span className="hb-mono" style={{ fontSize: 10.5, marginRight: 8 }}>{j.date}</span>{j.what}</span>
              <span className="hb-mono" style={{ flexShrink: 0, fontWeight: "var(--fw-value-critical)", color: "var(--ink)" }}>${j.amount.toLocaleString()}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function HoverHelp({ children }) {
  return (
    <span className="hb-iq-wrap" onClick={(e) => e.stopPropagation()}>
      <button type="button" className="hb-iq" tabIndex={0} aria-label="More info">i</button>
      <span className="hb-iq-pop">{children}</span>
    </span>
  );
}

function TimelineStrip({ tl, rush, showSend = false, sendTo }) {
  const [sent, setSent] = useState(false);
  const [pick, setPick] = useState("");
  if (!tl) return null;
  const recipientEmail = pick || sendTo?.[0]?.email || "";
  const recipientName = sendTo?.find((c) => c.email === recipientEmail)?.name || "client";
  const badgeClass = !tl.feasible ? "no" : tl.tier.pct === 0 ? "ok" : tl.tier.pct <= 15 ? "light" : tl.tier.pct <= 30 ? "rush" : "heavy";
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const approveWarn = tl.approveBy <= today;
  return (
    <div className="hb-tl">
      <div className="hb-tl-h">
        <span className="t">Timeline — can we hit the date?</span>
        <span className={"hb-badge " + badgeClass}>{tl.feasible ? tl.tier.label : "Not achievable"}{tl.feasible && tl.tier.pct > 0 ? ` · +${tl.tier.pct}%` : ""}</span>
      </div>
      <div className="hb-stepr">
        <span className={"dot " + (approveWarn ? "warn" : "ok")} />
        <span className="lbl">Approve by</span>
        <span className={"val" + (approveWarn ? " warn" : "")}>{approveWarn ? "ASAP" : fmtDate(tl.approveBy)}</span>
      </div>
      <div className="hb-stepr">
        <span className="dot warm" />
        <span className="lbl">Proof OK by</span>
        <span className="val">{fmtDate(tl.proofBy)}</span>
      </div>
      <div className="hb-stepr">
        <span className="dot cool" />
        <span className="lbl">Install / deliver</span>
        <span className="val">{fmtDate(tl.due)}</span>
      </div>
      {rush && (
        <div className="hb-cap">
          <div className="hb-cap-l"><span>Press load this week</span><span>{tl.capacity}%</span></div>
          <div className="hb-cap-bar"><div className="hb-cap-fill" style={{ width: tl.capacity + "%", background: tl.capacity > 85 ? "var(--warn)" : "#5AA0CE" }} /></div>
        </div>
      )}
      {!tl.feasible && <div className="hb-rushline no"><b>Not achievable</b> — needs ~{tl.needed} working days, only {tl.available} available. Suggest moving the date or splitting the job.</div>}
      {tl.feasible && tl.tier.pct > 0 && <div className="hb-rushline"><b>{tl.tier.label} (+{tl.tier.pct}%):</b> {tl.shortfall} day(s) tighter than standard — rush fee applies.</div>}
      {showSend && (
        <div className="hb-tl-send">
          {sent
            ? <span className="sent">✓ Timeline milestones emailed to {recipientName}{recipientEmail ? ` (${recipientEmail})` : ""} to lock in schedule.</span>
            : <div style={{ display: "flex", flexDirection: "column", gap: 6, alignItems: "flex-start" }}>
                {sendTo && sendTo.length > 1 && (
                  <select value={recipientEmail} onChange={(e) => setPick(e.target.value)} style={{ maxWidth: 320, fontSize: 12 }}>
                    {sendTo.map((c) => <option key={c.email} value={c.email}>{c.name} · {c.email} ({c.role})</option>)}
                  </select>
                )}
                <button type="button" onClick={() => setSent(true)}>✉ Send Timeline to Client{recipientEmail ? ` → ${recipientEmail}` : ""}</button>
              </div>}
        </div>
      )}
    </div>
  );
}

function ReviewBanner({ products }) {
  const stoppers = products.filter((p) => p.comp.specialist || p.comp.assess).length;
  const pending = products.filter((p) => p.status === "pending").length;
  const totalFlags = products.reduce((n, p) => n + p.flags.length, 0);
  if (products.length === 0) return <div className="hb-banner stop">No products specced yet — go back and add at least one.</div>;
  if (stoppers > 0) return <div className="hb-banner stop"><b>{stoppers} product(s) need specialist/assessment</b> before pricing.{pending > 0 ? ` ${pending} more with open items to resolve.` : ""} {totalFlags} total flag(s).</div>;
  if (pending > 0) return <div className="hb-banner stop"><b>{pending} product(s) have open items</b> (site survey / customer confirmation) to resolve before production. Safe to send a preliminary quote; final pricing follows resolution. {totalFlags} flag(s).</div>;
  return <div className="hb-banner ok"><b>Spec complete.</b> {products.length} product(s), {totalFlags} flag(s)/assumption(s) to confirm before quote. Ready to route to estimating or pricing.</div>;
}
