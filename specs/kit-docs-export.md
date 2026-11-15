# Docs website: Export button and diagrams as SVG (agent kit update)

Status: ready to merge
Size: small
Database change: no
New settings (.env keys): none
Restart needed after merge: no

## Goal
The owner asked (2026-11-15) for the agent kit's new docs features on every docs website (kit `f38bc76`):
an **Export** button in the top bar that downloads the whole documentation as one Markdown file
(every sidebar page, in sidebar order), and **Copy SVG** / **Save SVG** buttons in the full-screen
diagram viewer (a self-contained SVG for Figma / Penpot).

## Changes
- `kit docs upgrade`: the kit's new files in `docs/src/` and the new components in
  `astro.config.mjs`; files this project made its own are kept. Pages are not changed.
- Changelog: one line (when the site has a changelog page).

## Acceptance checks
- [x] `scripts/test.sh` passes, the docs build
- [ ] Owner: Export downloads one .md file; a diagram's Copy SVG / Save SVG work (browser check)
