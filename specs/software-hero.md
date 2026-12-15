# Homepage: a wall of logos on the software card

Status: ready to merge
Size: small
Database change: no
New settings (.env keys): none
Restart needed after merge: no

## Goal
The homepage card "Logiciels et ressources" shows a picture made of the software page's logos
instead of a laptop icon, so it looks as visual as the machine cards (fr + en).

## Changes
- `scripts/software-hero.mjs` (new): draws the 18 real logos of `src/assets/logos/` as a tilted wall
  of app icons with `sharp` (already a dependency). LaserWeb is left out: its "LW" tile is ours.
- `src/assets/img/accueil/logiciels.webp` (new): its output, 1600 x 800.
- `fr/index.mdx`, `en/index.mdx`: the card uses `image` + `alt` instead of `icon="laptop"`.
- `src/components/MachineCard.astro`: `sizes` / `widths` match the card's real width (up to 33rem, it
  said 22rem), so browsers stop stretching a 400 px file: sharper pictures on every card.
- `credits-photos.md` (fr + en), `AGENTS.md`, `TESTING.md`: one line each.
- `scripts/check-site.mjs`: the built homepages have the picture.

## Try it
1. Open the homepage, section "Logiciels et ressources": the card shows the software logos.
2. Click the card: the software page opens.

## Acceptance checks
- [x] The card shows the logo wall, fr + en, computer and phone (screenshots; check-site.mjs)
- [x] All 18 logos are visible in the computer crop, 3:1 (screenshot accueil-fr-desktop)
- [x] `scripts/test.sh` passes (kit test: All checks passed)
