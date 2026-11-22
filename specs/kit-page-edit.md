# Docs website: Edit button for pages (agent kit update)

Status: building
Size: small
Database change: no
New settings (.env keys): none
Restart needed after merge: no

## Goal
The owner asked (2026-11-21) for the agent kit's new docs feature on every docs website (kit `9643300`):
an **Edit** button next to each page title changes the page's text in the browser and saves it back
into the page's Markdown file. It shows only when editing is switched on for the site
(`kit docs edit on`, done separately by the owner's choice).

## Changes
- `kit docs upgrade`: the kit's new page title files (`src/components/PageEdit.astro`,
  `src/scripts/page-edit.mjs`), the `src/page-edit/` integration in `astro.config.mjs` (marks the
  editable text when the website is built; the page looks the same); files this project made its
  own are kept. Pages are not changed.
- Changelog: one line (when the site has a changelog page).

## Acceptance checks
- [ ] `scripts/test.sh` passes, the docs build
- [ ] The built pages carry the Edit component and the editable-text marks
- [ ] Owner: with editing on, Edit, change a word, Save: the page and its Markdown file show it (browser check)
