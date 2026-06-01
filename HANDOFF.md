# HONBLUE LFG Intake — Claude Code Handoff

This document gives a new Claude Code session everything needed to continue development
without re-litigating prior decisions. Read before touching the code.

---

## What this is

A **rep-facing sales intake prototype** for HONBLUE's Large Format Graphics division.
React + Vite, front-end only. Reps walk through a 5-stage wizard to spec a job, generate
a customer quote, and collect install scheduling logistics. Nothing persists to a backend —
this is a testable POC, not a production system.

Production target stack (backend, not built here): SmartSuite (system of record),
Supabase (canonical estimates), n8n (orchestration), Retool (app layer).

The goal of the prototype is to:
1. Prove the branching logic and sales flow with real reps
2. Collect structured feedback before building the real thing
3. Be the reference spec for the production build

**The LFG Knowledge Base is actively being built.** Henry is adding and revising KB
entries on an ongoing basis. Every product in the prototype is grounded in a KB source
file — before building or updating any product, read the current KB entry first.
Never build from memory or a prior session's summary. If a KB entry has placeholder
sections (marked `honblue_standard` with notes like "SME-review layer — populated when
sales lead reviews"), do not invent content for those sections — flag the gap instead.
The KB lives at `/home/claude/lfg-kb/` and in the project knowledge base.

---

## File structure

```
honblue-intake/
  src/
    App.jsx       — the entire app (single file, ~1926 lines)
    main.jsx      — React entry point, nothing interesting
  index.html      — Vite HTML shell, noindex meta
  vite.config.js  — standard @vitejs/plugin-react config
  package.json    — react 18, react-dom 18, vite 5, @vitejs/plugin-react
  README.md       — deploy instructions
  HANDOFF.md      — this file
```

Everything meaningful is in **`src/App.jsx`**. There is no routing, no state management
library, no CSS framework, no external components. Intentional.

---

## App.jsx structure (top to bottom)

### Lines 1–30: Imports + constants
- `FEEDBACK_ENDPOINT` — set to a Formspree/Basin URL to collect rep feedback centrally;
  defaults to "" (localStorage-only)

### Lines 32–48: `MATERIAL_KB`
Material detail for (i) popups in the spec wizard. Each entry has a `name` and `body`.
Currently populated: `3m-ij180cv3`, `3m-8519-laminate`, `3m-8520-laminate`,
`3m-8518-laminate`, `3m-3645-floor-laminate`, `3m-fasara`, `3m-ij40`.

### Lines 49–146: `CONFIG`
All illustrative/configurable values in one place:
- `industries` — customer industry list (includes "Agency / Marketing" which disables guesses)
- `mockProjects` — mock project names for bigger-project linking
- `scopeSizes` — rough size bands for discovery mode
- `deliveryOptions` — fulfillment options
- `artworkOptions` — file status options
- `leadTimes` — per-product proof/production/install business day estimates (ILLUSTRATIVE,
  clearly labeled in-app; swap for real NAV values)
- `surveyBuffer` (3 days), `designBuffer` (4 days)
- `rushTiers` — shortfall → rush multiplier (0%, +15%, +30%, +50%)
- `rushImpossible` — sentinel for "not achievable" edge
- `roadmap` — 5-step production roadmap shown in customer quote
- `general` — general T&Cs blocks
- `productTerms` — per-product lifespan/care shown in customer quote

### Lines 147–452: `PRODUCTS`
The branching engine. Each product has `{ label, blurb, flow: { questions, resolve } }`.

**This is the most important data structure.** The React code is a generic traversal
engine over PRODUCTS. Adding a product = adding an entry here. No React changes needed
for new products unless the product requires a new UI primitive (e.g. vehicle-type
picker for fleet wrap).

**Current products (4):**
- `window_graphic` — printed vs. Fasara decorative; perforated P40/P50; interior/exterior
- `wall_graphic` — indoor/outdoor; removable/permanent/GREENGUARD; textured surface → assess
- `floor_graphic` — mandatory UL slip laminate (3m-3645-floor-laminate) forced into every
  indoor comp; outdoor routes out; ~1yr expectation reset hardcoded
- `wallpaper` — segment-first (hospitality/healthcare/other); site survey is HARD STOP
  (precision-critical); wallcovering install (WIA) flagged

**Pending (not yet built):**
- `fleet_wrap` — vehicle-type sizing (not sqft); two compositions (standard/marine-adjacent);
  always on-site install; vehicle inspection instead of site survey. KB entry exists at
  `/home/claude/lfg-kb/applications/fleet-wrap.md`. Needs a new sizing UI path
  (vehicle type + count, not width × height). Deferred by Henry pending further review.

Each question in `flow.questions` has:
```js
{
  order,          // display order
  label,          // rep-facing question text
  help,           // optional helper copy
  upfront,        // true = shown in Basics block, not in question flow
  type,           // "single" | "multi"
  optional,       // true = gets "Skip" button
  unknown,        // "default" | "proxy" | "show_stopper" — what "I don't know" means
  defaultValue,   // assumption stored when unknown === "default"
  resolvedBy,     // "survey" | "confirm" — how the assumption gets resolved
  showIf,         // { fieldId: [allowed_values] } for conditional visibility
  options: [{ value, label, note, routeOut, resetExpectation, kb }]
}
```

`resolve(answers)` returns a composition object: `{ product, material, laminate,
finish, print, install, specialist, assess, catalog, wia, regCheck, ... }`.

### Lines 453–696: `STYLE`
All CSS in a single template literal (injected via `<style>{STYLE}</style>`).
Design system: IBM Plex Mono + Archivo (digital), Navy `#0D2340`, Paper `#F7F3EB`,
Mustard/Amber `#C89A3F`, Red `#D13128`, Pacific `#3A6A8F`. No em dashes. No Pacific
Teal. No HB monogram (permanently retired — never reference it).

### Lines 698–800: Pure utility functions (module-level)
`dimInches`, `computeSqft`, `fmtFtIn`, `dimLabel`, `qtyTotal`, `deriveInstall`,
`guessIO`, `guessSegment`, `isAgency`, `jobHasRush`, `jobHasInfeasible`, `flagLevel`,
`FLAG_META`, business-day math (`isWeekend`, `addBiz`, `bizBetween`, `fmtDate`),
`mockCapacity`, `partTimeline`.

`partTimeline(product, answers)` is the timeline engine: returns `{ needed, available,
proofBy, approveBy, shortfall, tier, feasible, capacity }` from the per-part due date
and CONFIG.leadTimes. Rush tier is derived, never manually set.

### Lines 802–1927: `export default function App()`
The component. All state and handlers at the top, render at the bottom.

**Key state:**
```js
stage           // 0=Customer 1=Job 2=Products 3=Review 4=Quote
mode            // "spec" | "scope" (discovery mode)
customer        // { existing, name, contactName, email, phone, industry, onboarding }
job             // { targetDate, dateMode, sameDateAllParts, delivery, project, projectName, budget }
products        // committed parts array
selProd         // active product key
draft           // { answers, flags, clone? }
scopeItems      // rough captures in scope/discovery mode
scopeDraft      // product being captured in scope mode
pendingScope    // scoped items promoted to spec queue
portal          // { slots, deliveryDate, entry, dayOfName, ... }
quoteView       // "rep" | "email" | "customer" | "portal"
fb              // feedback entries array (localStorage-persisted)
docOpen         // { roadmap, care, terms } — disclosure state for quote sections
```

**Key handlers:**
- `answer(qid, value, q)` — answers a dynamic question; handles unknown/proxy/routeOut
- `setDims(payload)` — sets dimensions, adds survey flag if needed
- `setBasic(key, val)` — updates basics block fields
- `cloneProduct(idx)` — deep-copies a committed part as a new draft
- `confirmClone()` — single-confirm on clone review panel
- `commitProduct()` — resolves the draft, appends to products[]
- `startProduct(key)` — opens the spec for a product key; seeds derived answers
  (deriveInstall from job.delivery, guessIO/guessSegment from customer.industry)
- `addScopeItem()` / `moveScopeToSpec()` / `promoteScopeItem(item)` — scope mode flow
- `submitFeedback()` — saves rep feedback; POSTs to FEEDBACK_ENDPOINT if set

---

## The 5 stages

**Stage 0 — Customer:** existing vs. new; name/contact/email/phone/industry;
onboarding flag.

**Stage 1 — Job:** posture toggle (spec/scope), target date + firm/flexible, live
preliminary feasibility read, delivery/fulfillment, same-date-for-all-parts,
bigger-project linking (mock project list; assumption: project = umbrella above the job,
not intra-job phasing).

**Stage 2 — Products (spec mode):** product picker + spec wizard per product. Universal
Basics block first (qty, size/dims, exposure, due date, files), then product-specific
branching questions. Live spec sidebar with flag dots. pendingScope queue chips if
arriving from scope mode.

**Stage 2 — Scope (scope mode):** discovery capture — product + rough qty + rough size
band + indoor/outdoor + free-text notes. No measurements, no files, no branching.

**Stage 3 — Review (spec mode):** all committed parts with per-part timeline strips,
flag summaries (3-level: block/assume/info), async "flag a manager" (non-gating).

**Stage 3 — Lead (scope mode):** scoped lead summary; save/email lead or promote to
full spec (moveScopeToSpec → sets pendingScope, flips mode to spec, goes to stage 2).

**Stage 4 — Quote:** 4 tab views:
- **Rep view** — send button, routing notes
- **Email preview** — what goes to customer
- **Customer quote** — branded proposal doc; progressive-disclosure roadmap/care/T&Cs
  above approve button; clickwrap language retained
- **Install portal** — customer scheduling: multi-slot drag calendar (install/survey jobs)
  or single delivery date (delivery) or no date (pickup); entry instructions and
  readiness checklist only for install jobs; day-of contact pre-filled from customer

---

## Key architectural decisions (don't relitigate these)

**Deterministic, not LLM.** All branching lives in PRODUCTS data. React is a generic
traversal engine. This is intentional — predictable behavior for a compliance-adjacent
spec tool.

**PRODUCTS = future Supabase tables.** The data shape was designed for eventual
extraction. Each product's questions ≈ a questions table, resolve() ≈ a compositions
table.

**Single file.** App.jsx is large by convention but intentionally single-file for the
prototype. Breaking into components is a production-build decision, not needed now.

**Flag levels are 3, not N.** block/assume/info. The raw flag types (survey, confirm,
stop, def, proxy, range, info) still drive routing, but the rep only sees 3 severities.
Do not add new raw types without also defining their level in `flagLevel()`.

**Rush is always derived.** `jobHasRush()` derives from per-part timelines. There is no
manual rush toggle. `dateMode` (firm/flexible) is captured on the job and surfaced in the
quote and portal, but it doesn't change the timeline math — it's a communication signal.

**Manager override is async / non-gating.** There is no synchronous approval gate. Flagged
parts commit freely; the "✉ Flag a manager" button in Review is optional and non-blocking.
Do not add a gate back.

**Terms use clickwrap pattern.** The customer quote's terms are in progressive-disclosure
(collapsible) sections directly above the approve button, default-collapsed. The approve
button retains "approving = accepting these Terms" language. This is the legally robust
pattern. Don't move the terms below the button or remove the clickwrap language.

**Install portal is conditional.** Scheduling sections (calendar, entry instructions,
readiness) only render for jobs where HONBLUE installs or a site survey is needed. Pickup
shows no scheduling UI at all.

---

## What's not built yet (in priority order)

1. **Fleet Wrap product** — vehicle-type sizing path (sedan/SUV/van/box truck/trailer),
   two compositions (standard/marine-adjacent), vehicle-inspection-instead-of-survey.
   KB source: `/home/claude/lfg-kb/applications/fleet-wrap.md`. Held pending Stan review.

   **Important — the KB is a living document.** Henry is actively authoring and revising
   it. Before building any new product, always pull the latest KB entry and read it in
   full — the composition logic, decision notes, and honblue_standard sections may have
   changed since the last session. Don't build from memory or from a prior summary.
   If a KB entry is marked `status: draft` or has `honblue_standard` sections that are
   still placeholders, flag that explicitly before building — don't invent what those
   sections should say. The KB is the source of truth; the prototype follows it, not
   the other way around.

2. **Real feedback collection** — set `FEEDBACK_ENDPOINT` in App.jsx to a Formspree or
   Basin webhook URL. Currently localStorage-only.

3. **Price placeholder** — the quote has no number. This is the single biggest gap from a
   customer's perspective. Architecture assumes pricing comes from Supabase/estimating
   post-spec; a "price TBD — your rep will follow up" placeholder at minimum.

4. **Real lead-time values** — CONFIG.leadTimes values are illustrative. Replace with
   real NAV/scheduling values from Stan or ops before going live.

5. **KPI/progress strip** — no per-rep productivity metrics. Out of scope for prototype.

6. **Multi-product scope-to-spec promotion** — currently when promoting from scope to spec,
   each item opens sequentially. Could be improved to show a "queue of N to spec" flow.

---

## Feedback widget

Fixed bottom-right button present on every stage. Reps tag notes as "suggestion" or
"something's wrong"; each note is auto-stamped with the page. Feedback saved to
localStorage; rep exports via Copy/Download in the widget. Set `FEEDBACK_ENDPOINT`
to collect centrally.

---

## Deploy

```bash
npm install
npm run dev        # local dev, http://localhost:5173
npm run build      # production build → dist/
vercel --prod      # deploy (requires vercel CLI + login)
```

Or: push to GitHub, import on vercel.com, it auto-detects Vite.

See README.md for full instructions.

---

## Design rules (non-negotiable)

- Typography: IBM Plex Mono (code/labels), Archivo (body/UI)
- Colors: Navy `#0D2340`, Paper `#F7F3EB`, Mustard `#C89A3F`, Red `#D13128`,
  Pacific `#3A6A8F`, Ink Muted `#4A5566`
- No em dashes anywhere
- No Pacific Teal (`#00A8B0`) — banned
- No HB monogram — permanently retired, never reference
- Headlines 6 words or fewer
- No "leverage", "seamlessly", or other banned words
- Red is reserved for CTA/action — max 2 red elements per screen
