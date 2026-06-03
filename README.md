# HONBLUE — Sales Intake (LFG Prototype)

A rep-facing sales intake prototype for HONBLUE's Large Format Graphics division.
React + Vite. Front-end only — nothing persists to a backend (see Feedback below).

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
```

## Build

```bash
npm run build    # outputs to dist/
npm run preview  # preview the production build
```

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

The `lfg-knowledge-base/` folder contains the HONBLUE LFG knowledge base (schema v1.0, 116 entries). See `lfg-knowledge-base/_schema.md` for the schema contract and `lfg-knowledge-base/README.md` for an overview. The KB is the source of truth for substrates, products, workflows, labor, fulfillment, industries, and use cases consumed by the intake form and the SME review app. Lint runs automatically on PRs touching this folder via .github/workflows/kb-lint.yml.
