# SME Feedback Loop — Design + Mock UX

**Status: design pass for sub-batch 30; pending Henry approval before app build.**

This doc defines how SME questions get structured inside KB entries, what the SME quiz UX looks like, and how proposed edits flow back to Henry for review. Once approved, the structure formalizes into `_vocabularies.md` + `_schema.md` + `_lint.py` and a thin web app reads it.

---

## The architecture in one sentence

Each KB entry carries a structured `sme_questions[]` array of open items attached to that entry; a thin web app reads those questions, presents them one at a time to the assigned SME, and writes proposed edits to a review queue that Henry processes via accept / deny / hold.

---

## Question structure (the `sme_questions[]` block)

Each open SME item lives in the `sme_questions[]` array in the relevant entry's frontmatter:

```yaml
sme_questions:
  - id: q-stocking-1                       # unique within entry; kebab-case
    question: "Does HONBLUE stock 1/4\" OPTIX NG Non-Glare in clear?"
    context: |
      Current entry lists OPTIX NG as a specialty variant for lighting-sensitive interiors.
      honblue.com calls it out by name. Need to confirm whether it's actually stocked vs.
      cut-to-order from distributor.
    owner: stan                            # who's assigned to answer
    priority: high                         # critical / high / medium / low
    answer_format: structured              # yes_no / structured / free_text / multi_select / validate_only
    answer_schema:                         # only for structured / multi_select
      stocked: yes_no
      thicknesses_stocked: free_text
      typical_inventory: free_text
      typical_lead_time_days: integer
    estimated_time_min: 3                  # set SME expectation
    status: open                           # open / answered / pending_review / closed
    last_asked: 2026-06-01
    last_asked_to: stan
    answered_at: null
    answered_by: null
    answer: null
    proposed_edit_id: null                 # links to pending edit in _sme-feedback/pending/
```

### Field rules

| Field | Required | Notes |
|---|---|---|
| `id` | yes | Unique within the entry's sme_questions[] |
| `question` | yes | One sentence the SME can read in 5 seconds |
| `context` | yes | What we currently believe + what we need from the SME (3-5 sentences) |
| `owner` | yes | Enum: `stan`, `dave`, `install_lead`, `finishing_operator`, `sales`, `marketing`, `legal`, `henry` |
| `priority` | yes | Enum: `critical` (blocks customer-facing claim), `high` (blocks ops plan), `medium`, `low` |
| `answer_format` | yes | Enum: see Answer formats section below |
| `answer_schema` | conditional | Required if `answer_format ∈ {structured, multi_select}` |
| `estimated_time_min` | yes | Realistic; sets SME expectation. Usually 1, 3, 5, or 10. |
| `status` | yes | Enum: `open`, `answered`, `pending_review`, `closed` |
| `last_asked` / `last_asked_to` | optional | Audit |
| `answered_at` / `answered_by` / `answer` | optional | Populated when SME responds |
| `proposed_edit_id` | optional | Links to the queued edit |

### Answer formats

- **`yes_no`** — single boolean. UI: two big buttons.
- **`validate_only`** — confirm what's already in the entry. UI: "Is this currently correct?" with the relevant content shown.
- **`multi_select`** — pick one or more from a list. UI: checkboxes.
- **`structured`** — fill in specific fields per `answer_schema`. UI: typed form (text / number / yes_no inputs).
- **`free_text`** — open-ended. UI: textarea.

---

## SME response options (the 4-button set)

When the SME encounters a question, they see one of these 4 buttons regardless of `answer_format`:

| Button | What it means | What happens |
|---|---|---|
| ✓ **Validate** | "Yes, what's in the entry is correct" | Increments `confidence_score` by 1 (capped at 9), marks question `closed`, attribution logged. No proposed edit. |
| ✎ **Clarify** | "I have something to add or correct" | Opens the `answer_format`-specific input UI. SME's response → queued as a proposed edit. Question status → `pending_review`. |
| ⤴ **Reassign** | "Not my area — ask X instead" | Re-routes question to the SME's nominee. Status stays `open`; `last_asked_to` updates. |
| ⤵ **Defer** | "Right person, but I need to check" | Snoozes 7 days. SME sees it again next cycle. Status stays `open`. |

Defaults: if the entry's current content has zero open critique from the SME, Validate is the right click — fast path. Clarify is the workflow path for corrections + additions. Reassign + Defer are routing escape hatches.

---

## Authentication + identity

**v1: magic-link email** (option b from earlier discussion).

- SME receives nag email from Henry with a personalized link
- Click link → app authenticates via email token → session captures `who=stan@honblue.com`
- All responses logged with attribution
- Link expires after 7 days or after the assigned batch is complete

No passwords, no SSO setup, identity captured for audit trail. Henry has a separate reviewer URL.

---

## Mock SME flow (Stan's morning quiz)

### 1. Email arrives

> **From:** Henry Honblue <henry@honblue.com>
> **Subject:** 8 quick KB questions for you this week — ~25 minutes
>
> Hey Stan, I queued 8 substrate-stocking questions for your review this week. Most are 1-3 minutes each. You can do them all at once or pick away throughout the day.
>
> **[ Start your batch → ]**
>
> No deadline pressure — but if you can knock these out by Friday it'd help me push the intake tool forward.
> Thanks,
> Henry

### 2. Stan clicks → magic link authenticates

App shows:

```
┌───────────────────────────────────────────────────────────┐
│  HONBLUE KB Review — Stan Okada                           │
│                                                           │
│  You have 8 questions assigned.                          │
│  Estimated time: ~25 minutes (range: 15-40).             │
│  You can stop and resume anytime.                        │
│                                                           │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━│
│  Priority    Topic                              Est.     │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━│
│  🔴 critical OPTIX NG stocking                   3 min   │
│  🔴 critical Dye-sub print path                  5 min   │
│  🟡 high     3M IJ40 inventory                    2 min   │
│  🟡 high     Walltalkers ≥3-yr installer roster  3 min   │
│  🟡 high     Avery DPF 8000 vs 3M positioning    3 min   │
│  🟢 medium   Coroplast stocking 4mm vs 6mm       2 min   │
│  🟢 medium   InVinci Shanghai Grass stocking     3 min   │
│  🟢 medium   Roman PRO-880 SKU preference        2 min   │
│                                                           │
│              [ Start with #1 → ]                          │
└───────────────────────────────────────────────────────────┘
```

### 3. Question 1 of 8

```
┌───────────────────────────────────────────────────────────┐
│  Question 1 of 8                              🔴 critical│
│  Owner: Stan      Topic: acrylic-flat-panel              │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━│
│                                                           │
│  Does HONBLUE stock 1/4" OPTIX NG Non-Glare in clear?    │
│                                                           │
│  Current entry says:                                      │
│    "OPTIX NG (Plaskolite Non-Glare Heavy Matte) listed   │
│     as specialty variant for lighting-sensitive          │
│     interiors. honblue.com calls it out by name."        │
│                                                           │
│  We need:                                                 │
│    - Whether it's stocked or cut-to-order                │
│    - If stocked: thicknesses + colors + typical          │
│      inventory + lead time                                │
│                                                           │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━│
│                                                           │
│  [ ✓ Validate ]  [ ✎ Clarify ]  [ ⤴ Reassign ]  [ ⤵ Defer ]│
│                                                           │
│                                Question 1 / 8     Skip → │
└───────────────────────────────────────────────────────────┘
```

### 4. Stan clicks Clarify → input expands

```
┌───────────────────────────────────────────────────────────┐
│  ✎ Clarify — provide corrected or additional detail      │
│                                                           │
│  Stocked? (yes / no / partial)                            │
│    ( ) Yes  (•) Partial  ( ) No                          │
│                                                           │
│  Thicknesses stocked:                                     │
│  [ 1/4" clear ___________________________ ]              │
│                                                           │
│  Typical inventory:                                       │
│  [ 5-10 sheets at any time ______________ ]              │
│                                                           │
│  Typical lead time when out of stock:                     │
│  [ 7 days from distributor ______________ ]              │
│                                                           │
│  Additional notes (optional):                             │
│  [ Don't usually stock 1/8" — order on demand.   ]      │
│  [ NG matte degrades with cleaning per spec sheet ]      │
│                                                           │
│              [ Save & next →  ]                           │
└───────────────────────────────────────────────────────────┘
```

### 5. Stan progresses through 8 questions

Per-question time: averages ~2-3 min. Stan completes the batch in 22 minutes.

### 6. Completion screen

```
┌───────────────────────────────────────────────────────────┐
│  Thanks, Stan! 🎉                                          │
│                                                           │
│  Summary:                                                 │
│    ✓ Validated:  3 entries                                │
│    ✎ Clarified:  4 entries (queued for Henry's review)   │
│    ⤴ Reassigned: 1 (forwarded to Dave)                    │
│    ⤵ Deferred:   0                                        │
│                                                           │
│  Henry will review your proposed edits within a few days.│
│  You'll get email confirmation when each is accepted.    │
│                                                           │
│              [ Done ]                                     │
└───────────────────────────────────────────────────────────┘
```

---

## Mock reviewer flow (Henry's Monday review)

### 1. Henry's reviewer dashboard

```
┌───────────────────────────────────────────────────────────┐
│  HONBLUE KB Reviewer — Henry Honblue                     │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━│
│  Pending review queue                                     │
│                                                           │
│  📥  4 from Stan (substrate stocking)        Mon 06-08   │
│  📥  3 from Install Lead (mounting protocol) Sat 06-06   │
│  📥  2 free-form edits from Dave             Fri 06-05   │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━│
│  📤  Closed last week:  12 edits accepted                │
│      2 denied, 0 held                                    │
│                                                           │
│  [ Process Stan's batch → ]                               │
└───────────────────────────────────────────────────────────┘
```

### 2. Per-edit review

```
┌───────────────────────────────────────────────────────────┐
│  Edit 1 of 4 — from Stan                  acrylic-flat-panel │
│  Question: "Does HONBLUE stock 1/4\" OPTIX NG Non-Glare?"│
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━│
│  Stan's response:                                         │
│    stocked: partial                                       │
│    thicknesses_stocked: 1/4" clear                       │
│    typical_inventory: 5-10 sheets at any time            │
│    typical_lead_time_days: 7                              │
│    notes: "Don't usually stock 1/8" — order on demand.   │
│            NG matte degrades with cleaning."             │
│                                                           │
│  Proposed KB edit (diff):                                 │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━│
│  + manufacturer_warranty_mainland:                        │
│  +   ng_matte_haze_disclosure: per Plaskolite ASTM D-1044│
│                                                           │
│  + variants:                                              │
│  -   - id: 1-8-non-glare-matte                            │
│  -     thickness: 1/8 in   # was: stocked                 │
│  +   - id: 1-8-non-glare-matte                            │
│  +     thickness: 1/8 in   # was: stocked → cut-to-order │
│  +     stocking_status: cut_to_order                      │
│  +     typical_lead_time_days: 7                          │
│  +   - id: 1-4-non-glare-matte                            │
│  +     stocking_status: stocked                           │
│  +     typical_inventory: 5-10 sheets                    │
│                                                           │
│  + confidence_score: 8     # was: 8 → 9 (Stan-confirmed)│
│  + last_verified: 2026-06-08                              │
│  + last_verified_by: Stan Okada                           │
│                                                           │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━│
│  [ ✓ Accept ]  [ ✗ Deny + note ]  [ ⏸ Hold ]              │
└───────────────────────────────────────────────────────────┘
```

### 3. Henry clicks Accept

- KB file gets patched in place
- Question marked `closed`
- Stan gets confirmation email: "Henry accepted your edit on acrylic-flat-panel. Confidence raised to 9."
- Next edit in queue

If Deny: Henry adds a one-line note ("we're keeping the prior content because X"); Stan gets email with the note; question can return to `open` if it's worth re-asking.

If Hold: edit moves to "review later" queue; question stays `pending_review`; SME doesn't see it again until Henry processes.

---

## Sample refactored entries (proof of concept)

Two real KB entries with `sme_questions[]` populated to show the structure in action. Question content sourced from the existing `_sme-questions.md` items.

### Example 1: `substrates/acrylic-flat-panel.md` — sme_questions block

```yaml
sme_questions:
  - id: q-optix-ng-stocking
    question: "Does HONBLUE stock 1/4\" OPTIX NG Non-Glare in clear?"
    context: |
      Entry lists OPTIX NG as a specialty variant for lighting-sensitive interiors.
      honblue.com signage page calls it out by name. Need to confirm: stocked vs.
      cut-to-order, thicknesses + colors + typical inventory + lead time.
    owner: stan
    priority: high
    answer_format: structured
    answer_schema:
      stocked: yes_no_partial
      thicknesses_stocked: free_text
      typical_inventory: free_text
      typical_lead_time_days: integer
    estimated_time_min: 3
    status: open

  - id: q-acrylic-flatbed-print-capability
    question: "Does HONBLUE direct-print on acrylic via HP R2000?"
    context: |
      Entry says HP R2000 flatbed can direct-print on acrylic surface but it's less
      common than vinyl mounting. Need to confirm: in-house capability + frequency.
    owner: dave
    priority: medium
    answer_format: yes_no
    estimated_time_min: 1
    status: open

  - id: q-acrylic-flame-polish-capability
    question: "Does HONBLUE flame-polish premium cast acrylic edges in-house?"
    context: |
      Entry lists flame-polished as premium edge finish for cast dimensional work.
      Need to confirm: in-house capability, operator skill, equipment available.
    owner: dave
    priority: medium
    answer_format: yes_no
    estimated_time_min: 1
    status: open
```

### Example 2: `labor/wallcovering-install.md` — sme_questions block

```yaml
sme_questions:
  - id: q-walltalkers-installer-roster
    question: "Does HONBLUE have a ≥3-year documented Walltalkers installer roster per Spec §1.4 B?"
    context: |
      Walltalkers warranty (10-year) requires installer ≥3 yrs documented experience.
      Blocks dry-erase-wall-system + wallpaper-b2b confidence elevation.
      Need: roster names + start dates + Walltalkers training certifications if any.
    owner: install_lead
    priority: critical
    answer_format: structured
    answer_schema:
      roster_documented: yes_no
      roster_names: free_text
      walltalkers_training: free_text
      earliest_documented_install_date: free_text
    estimated_time_min: 5
    status: open

  - id: q-roman-pro-880-vs-838-stocking
    question: "Which Roman PRO adhesive is HONBLUE's everyday stocked workhorse — PRO-880 or PRO-838?"
    context: |
      Roman PRO-880 (Ultra Clear Strippable, 6-week cure) and PRO-838 (Clear Strippable,
      standard) are both strippable; SKU split determines default install path.
      Need: primary stocked SKU + when the other is used.
    owner: install_lead
    priority: high
    answer_format: multi_select
    answer_schema:
      primary_stocked: ['PRO-880', 'PRO-838', 'both']
      pro_999_stocked: yes_no
      notes: free_text
    estimated_time_min: 2
    status: open

  - id: q-honblue-humidity-protocol-dreamscape
    question: "What's HONBLUE's Hawaii humidity protocol for DreamScape installs?"
    context: |
      Manufacturer spec: 65°F+ for 4 days before / throughout / 4-7 days after.
      Hawaii's higher ambient humidity may need adjustment.
      Need: HONBLUE's current install discipline; observed adjustments for Hawaii.
    owner: install_lead
    priority: medium
    answer_format: free_text
    estimated_time_min: 5
    status: open
```

---

## Feedback storage + audit trail

### Pending edits queue

Proposed edits land in `_sme-feedback/pending/` as one markdown file per edit:

```
_sme-feedback/
├── pending/
│   ├── 2026-06-08-stan-acrylic-flat-panel-optix-ng.md
│   ├── 2026-06-08-stan-acrylic-flat-panel-flame-polish.md
│   └── 2026-06-09-install-lead-walltalkers-roster.md
├── accepted/
│   ├── 2026-05-29-stan-3m-ij180cv3-stocking.md
│   └── ...
└── denied/
    └── ...
```

Each pending edit file contains:
- The original question
- The SME's response (raw)
- The proposed KB patch (diff)
- Timestamps + attribution

Henry's reviewer app reads `pending/`, applies accept/deny/hold, moves to `accepted/` or `denied/`.

### Audit fields on KB entries

When an accept is processed, the entry's frontmatter updates:

```yaml
last_verified: 2026-06-08
last_verified_by: Stan Okada  # human name, not enum
confidence_score: 9            # bumped from 8
review_history:
  - date: 2026-06-08
    reviewer: stan
    action: validated_and_clarified
    questions: [q-optix-ng-stocking]
    edit_id: 2026-06-08-stan-acrylic-flat-panel-optix-ng
  - date: 2025-12-15
    reviewer: stan
    action: validated
    questions: [q-acrylic-flatbed-print-capability]
    edit_id: 2025-12-15-stan-acrylic-flatbed-capability
```

This is the audit trail: 3 years from now you can look at any entry and see who's confirmed what when.

---

## Stale detection (future, post-v1)

Every entry has `last_verified`. A nightly script flags any entry whose `last_verified` is older than 12 months (or older than 6 months for `priority: critical` entries) and re-opens a `validate_only` question — "Is this still accurate?" — to the original `last_verified_by` SME.

Not v1 scope but the data model supports it.

---

## Free-form edit proposals (separate queue)

SMEs can also propose edits to content that isn't currently a flagged question. In the entry view, a "Propose an edit" button opens a free-text input + diff-style submission. These land in `_sme-feedback/pending/free-form/` — same review flow but separate queue so Henry can triage differently (free-form is higher-noise).

---

## What this design does NOT do (v1 scope)

- **No automatic acceptance** — every edit waits for Henry's accept/deny/hold (your explicit instruction)
- **No conflict resolution** — if Stan and Dave answer the same question differently, both responses queue separately and Henry adjudicates
- **No SME-to-SME visibility** — SMEs don't see each other's answers until Henry processes; prevents influence
- **No batch SME edit on shared topics** — each question is per-SME per-entry; no collaborative editing
- **No mobile app** — responsive web URL works on phones, but no native app
- **No integration with Slack / Teams / email beyond the nag** — purely URL-based + email link
- **No analytics** — basic stats on the reviewer dashboard but no engagement reports

All of those are post-v1 enhancements.

---

## Open design questions for Henry

1. **Question priority ranking** — should the SME's queue sort by priority (critical first) or by entry alphabetic? My recommendation: priority first, with critical items highlighted in red.
2. **Per-batch question cap** — should Henry's "assign batch" UI limit how many questions an SME can have open at once? (Risk: dumping 50 questions on Stan one week means he engages with none of them.) My recommendation: soft cap at 12 per week per SME, override with explicit confirmation.
3. **SME-to-SME nominate-reassign** — when Stan clicks Reassign, does he pick the new owner from a dropdown (`stan / dave / install_lead / finishing_operator / sales`)? Or does it go to Henry's queue to triage? My recommendation: SME picks; Henry sees the reassignment in the review queue.
4. **Critical-question email vs. standard nag** — should critical-priority items get their own immediate email rather than waiting for the weekly batch? My recommendation: yes — critical items skip the batch and go out next-day.

---

## Implementation note (for the eventual app build)

The web app is intentionally thin:
- Read KB markdown files (the source of truth)
- Parse `sme_questions[]` from frontmatter
- Render quiz UI per question's `answer_format`
- On submit: write a markdown patch file to `_sme-feedback/pending/`
- No database. No user records persistent beyond magic-link sessions. Audit trail lives in KB + pending/accepted/denied folders.
- The app retires when migration to SmartSuite / Supabase happens; the question structure migrates with the data.

Estimated effort: ~1-2 weeks for a competent dev to build to v1.
