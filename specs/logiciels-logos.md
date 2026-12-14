# Software page: a logo before each software name

Status: ready to merge
Size: small
Database change: no
New settings (.env keys): none
Restart needed after merge: no

## Goal
Make the software page (`ressources/logiciels.md`, fr + en) a little more visual and polished:
each software or website gets its logo, in a small rounded white tile like an app icon.

## Changes
- `src/assets/logos/`: 19 logos (PNG 128 px or SVG). Carbide Create and Carbide Motion share
  `carbide3d.png`. Sources: each program's official site or project (FreeCAD, Figma, PrusaSlicer,
  Bambu Studio, OrcaSlicer SVGs; site icons for the others), Fusion app icon from Wikimedia Commons,
  Printables tile made from its Simple Icons mark (CC0) on its orange. LaserWeb has no usable icon
  (only a small wordmark): grey "LW" tile made by us.
- Both `logiciels.md`: in the 6 software tables the logo is inside the name link (`![](...)Name`);
  in "Pour bien commencer" a small logo sits before each name (14). Tables are wrapped in
  `.no-zoom` so the logos never open the picture viewer.
- `src/styles/custom.css`: logo tile (white, 22 % radius, hairline ring, also in dark mode);
  2rem in the tables, 1.25rem in "Pour bien commencer"; name in bold, no line break; table cells
  centred vertically. Plain inline layout (not flex): the kit's page-edit spans split
  "Kiri:Moto" into two pieces in a flex box.
- `credits-photos.md` (fr + en): new "Logiciels et ressources" section for the logos.
- `scripts/check-site.mjs`: the built software page has 20 named logos, 14 small logos and
  6 no-zoom software tables.

## Acceptance checks
- [x] 20 names with their logo, 14 small logos in "Pour bien commencer" (fr + en)
- [x] Computer: logo and name aligned with the description; phone: list layout unchanged, logo before the name
- [x] Clicking a logo follows the link (no zoom)
- [x] Logos credited on the photo credits page
- [x] `scripts/test.sh` passes
