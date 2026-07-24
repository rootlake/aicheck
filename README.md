# Pomfret AI Trust

A Google Docs add-on that helps teachers and students be transparent about AI
use. A teacher marks each type of AI use as **Allowed** or **Not allowed**, and
the add-on writes a plain-language **AI Use Agreement** into the document — a
pre-submission checklist and a conversation starter in one.

Inspired by AVID Open Access's ["AI: Trust You?"](https://avidopenaccess.org/resource/ai-trust-you/),
rebuilt as Pomfret's own so we control the categories and the wording.

> **Status:** v0.1 — working prototype, seeded with starter content. Meant for a
> small teacher pilot. See [Roadmap](#roadmap).

---

## What it does

- Sidebar with ~12 categories of AI use (brainstorm, research, draft, images…).
- Each is set to **Allowed**, **Not allowed**, or **Skip**.
- **Write into document** inserts a formatted agreement (a "You MAY…" list, a
  "You may NOT…" list, and a student pledge line).
- **Selections are saved on the document**, so a teacher can pre-set them and
  share the doc with **Make a copy** — students receive it already configured.
- Re-generating replaces the previous block instead of stacking duplicates.

### About the "new tab" idea

Google Docs' native **tabs** can't yet be *created* reliably from Apps Script,
but the add-on writes into whichever tab is **active**. So the workflow is:
make a tab called e.g. "AI Use," click into it, then **Write into document**.
If the doc has no tabs, it appends to the body. (Programmatic tab creation is on
the [roadmap](#roadmap) once the API supports it.)

---

## Repository layout

```
src/
  appsscript.json   Apps Script manifest (scopes, runtime)
  Code.js           Server: menu, sidebar, save, and document writing
  Content.js        ← THE CHECKLIST. Categories + wording live here. Edit this.
  Sidebar.html      Sidebar markup
  Stylesheet.html   Sidebar CSS
  JavaScript.html   Sidebar client logic
```

**To change the policy language, edit `src/Content.js` only**, then `npm run push`.

---

## First-time setup (do this once)

You'll manage the code locally with [`clasp`](https://github.com/google/clasp),
Google's Apps Script CLI. This is also what makes the project editable in Cursor.

1. **Install tooling**
   ```bash
   npm install
   npm run login          # opens a browser; sign in with your Pomfret Google account
   ```
2. **Create the Apps Script project** (one time)
   ```bash
   npx clasp create --type standalone --title "Pomfret AI Trust" --rootDir src
   ```
   This creates `.clasp.json` with your `scriptId` (git-ignored — it's personal).
   If you already have a script, copy `.clasp.json.example` to `.clasp.json` and
   paste the ID instead.
3. **Push the code**
   ```bash
   npm run push
   npm run open           # opens the project in the Apps Script editor
   ```

## Try it yourself

1. In the Apps Script editor, choose **Deploy ▸ Test deployments**.
2. Pick **Editor Add-on**, select a test document, and **Install / Execute**.
3. In that Google Doc: **Extensions ▸ AI Trust ▸ Open checklist**.

## Share with a few teachers (pilot)

The simplest pilot path — no Marketplace listing required:

1. In the Apps Script editor, share the **script project** itself with each
   teacher's Google account (**Share**, top right — give Editor or Viewer).
2. Each teacher opens the project and runs **Deploy ▸ Test deployments ▸
   Install** for their own account, then uses it from **Extensions ▸ AI Trust**.

For a smoother install (no Apps Script editor for teachers) you'll later publish
it **unlisted** to the Google Workspace Marketplace — that needs a Google Cloud
project + OAuth consent screen. That's a [roadmap](#roadmap) step, not needed for
a first pilot.

> **Note:** deployment steps run under *your* Google account and can't be done
> from this repo/CI — they need an interactive Google sign-in.

---

## Working in Cursor

This repo is the source of truth; the Apps Script web editor is just a deploy
target. In Cursor:

- Edit files under `src/` (start with `Content.js`).
- `npm run push` to deploy, or `npm run watch` to auto-push on save.
- `npm run pull` if a change was ever made in the web editor and you need it back.

---

## Roadmap

- [ ] Replace starter wording with Pomfret's own policy language (`Content.js`).
- [ ] Native Docs **tab** creation once the Apps Script API supports it.
- [ ] Real interactive checkboxes for the pre-submission list.
- [ ] Unlisted Workspace Marketplace listing for one-click teacher install.
- [ ] Optional: a Chrome extension companion (secondary — Docs add-on is primary).
- [ ] Per-department preset agreements.

## License

See [LICENSE](LICENSE).
