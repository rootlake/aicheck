# CLAUDE.md — project guide for Claude Code

Context for anyone (human or Claude Code) picking this project up, e.g. in Cursor.

## What this is

**Pomfret AI Trust** — a Google Docs **Editor Add-on** that lets a teacher mark
each type of AI use as Allowed / Not allowed / Skip and writes a plain-language
"AI Use Agreement" into the document. It's a pre-submission checklist and a
teacher↔student conversation starter. Modeled on AVID Open Access's
"AI: Trust You?", rebuilt so Pomfret owns the categories and wording.

## How it's built

- Google Apps Script (V8 runtime), **classic Editor Add-on** with an HtmlService
  sidebar (not a CardService Workspace Add-on — we want rich HTML toggles).
- Managed locally with [`clasp`](https://github.com/google/clasp) so the repo is
  the source of truth and it's editable in Cursor. The Apps Script web editor is
  only a deploy target.

## Layout

```
src/
  appsscript.json   Manifest — OAuth scopes, runtime
  Code.js           Server: onOpen/menu, sidebar, save, document writing
  Content.js        THE CHECKLIST — categories + exact wording. Edit this first.
  Sidebar.html      Sidebar markup (pulls in the two files below)
  Stylesheet.html   Sidebar CSS
  JavaScript.html   Sidebar client logic (google.script.run calls)
```

Server↔client contract (`google.script.run`): `getInitialData()`,
`saveSelections(payload)`, `generateAgreement(payload)` where
`payload = { selections: {catId: 'allowed'|'not'|'skip'}, assignment: string }`.

## Conventions

- **All policy language lives in `src/Content.js`.** Changing categories or
  wording should touch only that file. Don't hard-code copy elsewhere.
- Server helpers that aren't called from the client end with `_` (Apps Script
  convention for "private").
- Keep OAuth scopes minimal — currently `documents.currentonly` and
  `script.container.ui`. Don't broaden without a reason.
- Vanilla JS in the sidebar (no framework, no build step). Keep it that way for
  now; it deploys as-is.

## Build / deploy

```bash
npm install
npm run login     # interactive Google sign-in (can't be done in CI)
npm run push      # deploy src/ to Apps Script
npm run watch     # auto-push on save
npm run pull      # pull back changes made in the web editor
```
Then **Deploy ▸ Test deployments ▸ Editor Add-on** in the Apps Script editor to
run it against a test doc. Full steps + teacher-pilot path are in README.md.

> Deployment needs an interactive Google login, so it runs on a human's machine,
> not in a headless/CI session.

## Known constraints

- Apps Script can't reliably **create** a native Docs tab yet, so we write into
  the **active** tab (or the body). Revisit when the API supports creation.
- Docs' interactive to-do checkboxes aren't cleanly creatable via the API; the
  pre-submission list uses bullets for now.

## Current state & roadmap

v0.1 prototype, seeded with starter content, ready for a small teacher pilot.
Open items are tracked in README.md's Roadmap — the top one is replacing starter
wording with Pomfret's real policy language.
