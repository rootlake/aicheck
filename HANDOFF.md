# Cursor handoff

This project was scaffolded in a remote session. To continue it in **Cursor with
Claude Code**, do the quick setup below, then paste the kickoff prompt.

## 1. Get it locally

```bash
git clone https://github.com/rootlake/aicheck.git
cd aicheck
git checkout claude/school-ai-trust-checklist-huslir   # or main once merged
npm install
```

## 2. Connect it to Apps Script (one time)

```bash
npm run login          # opens a browser — sign in with your Pomfret Google account
npx clasp create --type standalone --title "Pomfret AI Trust" --rootDir src
npm run push
npm run open           # opens the Apps Script editor
```

Then in the Apps Script editor: **Deploy ▸ Test deployments ▸ Editor Add-on**,
pick a test doc, install, and open it from **Extensions ▸ AI Trust** in that doc.

(`.clasp.json` is created by `clasp create` and is git-ignored — it's personal.)

## 3. Kickoff prompt for Claude Code

Open the folder in Cursor, start Claude Code, and paste this:

---

> You're picking up **Pomfret AI Trust**, a Google Docs Editor Add-on managed
> with clasp. Read `CLAUDE.md` and `README.md` first — they explain the
> architecture, the server↔client contract, and the conventions. The whole
> checklist (categories + wording) lives in `src/Content.js`; that's the file we
> edit most.
>
> Before writing code, confirm the project builds: run `npm install`, then
> `npm run push` (I'll have already run `npm run login` and `clasp create`).
> If `clasp` isn't set up yet, walk me through it.
>
> My first task: **replace the starter wording in `src/Content.js` with
> Pomfret's own AI-use policy language.** I'll paste our policy text / categories
> when you're ready — ask me for it. Keep the existing data shape, keep all copy
> in `Content.js` only, and after editing run `npm run push` and tell me exactly
> how to see the change in a test doc.
>
> Also open to your take on two design choices flagged in the roadmap: (a)
> whether to default the generated block to a distinct appended section vs.
> relying on the active tab, and (b) using real interactive Docs checkboxes for
> the pre-submission list instead of bullets.

---

## Notes for whoever continues

- Deployment (`clasp login` / `push` / test deploy) requires an interactive
  Google sign-in — it can't run in CI or a headless session.
- Keep changes on a feature branch and open a PR; `main` is the release line.
- Don't broaden OAuth scopes without a reason (see `CLAUDE.md`).
