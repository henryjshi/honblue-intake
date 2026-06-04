# HONBLUE — Sales Intake (LFG Prototype)

A rep-facing sales intake prototype for HONBLUE's Large Format Graphics division.
React + Vite. Front-end only — nothing persists to a backend (see Feedback below).

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173 — SPA only (api/ routes NOT served)
```

### Run locally with the KB API (`vercel dev`)

The `/api/*` routes are Vercel Serverless Functions (Node runtime). Plain
`vite dev` does **not** mount them — to exercise the SPA and the API together you
must use the Vercel CLI:

```bash
npm i -g vercel        # one-time
vercel dev             # serves the Vite SPA + api/ on one origin (default :3000)
```

Then the KB endpoints are live, e.g. `curl http://localhost:3000/api/kb/stats`.

## Build

```bash
npm run build    # outputs to dist/ (SPA only)
npm run preview  # preview the production build
npm run kb:lint  # lint the KB (cross-platform Python wrapper; see scripts/kb-lint.mjs)
```

On Vercel the build command is **`vercel-build`** (`npm run kb:lint && vite build`),
so a deploy lints the KB before bundling. `kb:lint` needs Python 3 + PyYAML; if no
interpreter is present it warns and proceeds (the kb-lint GitHub Action is the hard
gate). The `lfg-knowledge-base/` files are bundled into the API function via the
`includeFiles` rule in `vercel.json` so the loader can read them at runtime.

## Required env vars

Copy `.env.example` to `.env.local` and fill in real values (`.env.local` is gitignored).
On Vercel, set the same vars under **Project → Settings → Environment Variables**.

| Variable | Scope | Used for |
| --- | --- | --- |
| `VITE_CLERK_PUBLISHABLE_KEY` | client (build) | Clerk auth for the `/review` SME console |
| `CLERK_SECRET_KEY` | server only | API-side Clerk session verification (R2+) |

Get both keys from the [Clerk Dashboard](https://dashboard.clerk.com) → **API Keys**.
`CLERK_SECRET_KEY` is a secret — never expose it client-side or prefix it with `VITE_`.

### SME review access (`/review`)

The `/review` route tree is Clerk-authenticated and restricted to **`@honblue.com`** email
addresses (non-HONBLUE sign-ins land on an access-denied page). For magic-link-only sign-in,
configure the Clerk instance (**User & Authentication → Email** → enable the email
verification **link**; disable social connections). The intake app at `/` is unaffected and
needs no Clerk keys to run.

---

## Deploy

### Option A — Vercel CLI (fastest, no GitHub needed)

```bash
npm i -g vercel
vercel            # follow prompts; first run links/creates the project
vercel --prod     # promote to a production URL you can share
```

### Option B — GitHub + Vercel (auto-deploy on every push)

1. Create an empty repo on GitHub (e.g. `honblue-intake`), then:

```bash
git init
git add .
git commit -m "HONBLUE intake prototype"
git branch -M main
git remote add origin https://github.com/<your-account>/honblue-intake.git
git push -u origin main
```

2. On vercel.com → **Add New → Project → Import** the repo.
   Vercel auto-detects Vite (Build: `npm run build`, Output: `dist`). Click **Deploy**.
   Every future `git push` redeploys automatically.

---

## Collecting feedback

Every page has a **✎ Feedback** button (bottom-right). Reps tag each note as a
suggestion or "something's wrong," and it's stamped with the page they were on.

By default feedback is stored **in each tester's own browser** (localStorage) and
can be copied or downloaded from the widget's "view" list. That means notes don't
come back to you automatically — each tester exports and sends them.

To collect feedback **centrally**, set one constant at the top of `src/App.jsx`:

```js
const FEEDBACK_ENDPOINT = "https://formspree.io/f/XXXXXXXX"; // or any webhook/Basin URL
```

With that set, every submission also POSTs `{ page, type, text, ts }` as JSON to
your endpoint. A free Formspree or Basin form takes ~2 minutes to set up and needs
no server code.

---

## Notes

- This is a **prototype**. Lead-time, rush, and capacity numbers are illustrative
  and clearly labeled in-app; swap them for real NAV/scheduling values later.
- The page is marked `noindex` so it won't show up in search while you share it.

---

## Knowledge Base

The `lfg-knowledge-base/` folder contains the HONBLUE LFG knowledge base (schema v1.0): 84 substrates, 40 products, 13 workflows, 9 labor, 3 fulfillment, 9 industries, 9 use-cases, and 8 reference docs (167 linted entries + 8 references). See `lfg-knowledge-base/_schema.md` for the schema contract, `lfg-knowledge-base/_vocabularies.md` for the controlled enums, and `lfg-knowledge-base/README.md` for an overview. The KB is the source of truth for substrates, products, workflows, labor, fulfillment, industries, and use cases consumed by the intake form and the SME review app. Lint runs automatically on PRs touching this folder via `.github/workflows/kb-lint.yml`.

### KB API (P7-A) — Hono on Vercel Functions

`api/[...route].js` is a single catch-all Vercel Serverless Function (Node runtime,
Hono). It loads the entire KB at cold start, validates every cross-reference (a
broken reference fails the load with a `500` listing the unresolved refs), and
caches it in memory for the warm instance. Loader internals live in
`api/_lib/kb/` (`parser` → `bodyParser` → `validator` → `cache` → `index`); the
underscore prefix keeps Vercel from treating it as a separate function.

| Method & path | Returns |
| --- | --- |
| `GET /api/kb/stats` | Entry counts by type (`{ substrates, products, workflows, labor, fulfillment, industries, useCases, references, total }`) |
| `GET /api/kb/all` | Full KB for picker init: every entry's `frontmatter` + `tooltipBlurb` (raw body omitted) |
| `GET /api/kb/entry/:entryType/:entryId` | One entry: `{ frontmatter, body, bodySections, tooltipBlurb }` (404 if not found). `entryType` is singular: `substrate`, `workflow`, `labor`, `fulfillment`, `product`, `industry`, `useCase`, `reference` |
| `GET /api/kb/by-parent/:parent` | Products filtered by `product_type.parent` (e.g. `window_graphics`) |
| `GET /api/kb/search?q=` | Fuzzy match across product `display_name` + `aliases[]` |

`bodySections` splits the entry body by H2 heading and captures the
`[source_type]` tag embedded in each heading (e.g. `## Hawaii field reality
[honblue_standard]` → `{ heading: "Hawaii field reality", sourceType:
"honblue_standard" }`). `tooltipBlurb` is the first non-heading paragraph.

**Frontend wiring:** the app root (`src/main.jsx`) is wrapped in a
`QueryClientProvider`. Read endpoints through the typed wrapper in `src/lib/api.js`
(with `queryKeys` for React Query). Closed enum value lists (product parents,
industries, use-contexts, tiers, …) live in `src/lib/kb-shapes.js`, hardcoded from
`_vocabularies.md` — the single source of truth for dropdowns and filter chips.
