# Docs website: Copy code for diagrams (agent kit update)

Status: ready to merge
Size: small
Database change: no
New settings (.env keys): none
Restart needed after merge: no

## Goal
The owner asked (2026-11-21) for the agent kit's new docs feature on every docs website (kit `6dc9727`):
in the full-screen diagram viewer, a **Copy code** button (before Copy SVG) copies the Mermaid code of
that diagram only.

## Changes
- `kit docs upgrade`: the kit's new `src/diagrams/draw.mjs` (each diagram keeps its Mermaid code in
  the built page) and `src/scripts/diagram-zoom.mjs` (the button); files this project made its own are
  kept. Pages are not changed.
- Changelog: one line (when the site has a changelog page).

## Acceptance checks
- [x] `scripts/test.sh` passes, the docs build
- [x] Every diagram of the built pages carries its Mermaid code (2 of 2, each the same as its block in the page)
- [ ] Owner: open a diagram, Copy code, paste: that diagram's Mermaid code (browser check)

## Implementation notes
- Astro keeps rendered pages in `node_modules/.astro/data-store.json` and only re-renders a page when
  the page or the Astro config changes, not when the kit's diagram code changes: that cache file was
  deleted (Astro makes it again) before the build, so every page got the new diagram HTML.
