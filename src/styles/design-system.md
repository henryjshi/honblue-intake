# Intake design system (P-DS1)

The contract for visual styling across the sales-intake app. Tokens + shared classes
live in `src/styles/tokens.css` (scoped to `.hb-root`, where the base palette is defined).
**Stage 3 / 4 / 5 polish PRs MUST reuse these patterns — do not introduce new colors,
spacings, or container treatments.** When something genuinely new is needed, add a token
here first, then use it.

## Signal containers — warning vs. info vs. risk
One shape (3px left border + tinted background + matching text), three semantic variants.
Use `.sig` plus one modifier.

- **`.sig-warning`** (amber `--accent`) — time / feasibility pressure the rep should act on:
  rush / tight-timeline warnings, conditional-install commit banner, partner-pricing prompts.
- **`.sig-info`** (neutral grey) — informational, no action implied: open balance (current),
  FYI notes.
- **`.sig-risk`** (red `--stop`) — risk or a risk the customer must acknowledge: past-due
  balance / credit hold, waived site survey, off-label substrate, blocking incompatibilities.

Never hand-roll a bordered callout with ad-hoc colors — pick a variant.

## Field value weight — what counts as "operationally critical"
Labels stay their existing weight; only the **value** changes.

- **`--fw-value-critical` (500)** — values that drive a decision or carry money/risk:
  payment terms (Net 45), dollar amounts & totals, status (Customer / Active), key-account
  tier, default-delivery selection.
- **`--fw-value-normal` (400)** — incidental values: names, descriptive metadata.

## Letter-spacing tiers — chrome / label / supertitle
Consolidates 5+ prior ad-hoc values into three.

- **`--ls-chrome` (.06em)** — UI chrome: input labels, button text, mono index tags, SO chips.
- **`--ls-label` (.09em)** — uppercase section labels (RECENT JOBS, field labels, role tags).
- **`--ls-supertitle` (.14em)** — page/stage supertitles (STAGE 1 — CUSTOMER, brand sub).

Negative tracking on display/headings (e.g. `-.01em`) is a separate concern — leave it.

## Selected pill state — unmistakable at a glance
Selected pills/chips use `--pill-selected-bg` (dark fill) + `--pill-selected-text` (off-white)
+ a `--pill-selected-border` (amber) bottom accent — via the `.pill-selected` class, the
`chipStyle()` helper, `.hb-pill-btn.sel`, `.hb-toggle button.on`, and `.hb-posture button.on`.
A selected control must read as selected from across the room, not via a 1px border tweak.

## Progressive disclosure — amber + underline; dashed = "reveals more"
"Click to reveal" controls use `.disclosure-link` (amber `--disclosure-link-color` +
underline-on-hover) so they read as interactive, not as passive footnotes. A **dashed border**
on a control (`.disclosure-dashed`, e.g. "Show more (N)") is a deliberate signal:
*dashed = progressive disclosure, clicking reveals more content.*

## Badges — taxonomic / categorical labels, not inline text
Categorical labels (industry/vertical, integration source like HubSpot) render as `.badge`
(small neutral pill, `--badge-bg` / `--badge-text`, 3px radius) at clearly secondary weight
beside the primary text — never as inline header-weight text.
