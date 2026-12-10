# Page "Logiciels et ressources"

Status: planning
Size: small
Database change: no
New settings (.env keys): none
Restart needed after merge: no

## Goal
One new page, in French and English, listing the software and websites used at the FabLab,
grouped by use, each with what it is for, its price and a link. Reachable from the side menu
(new "Ressources" group) and from a card on the homepage.

## Changes
- `src/content/docs/fr/ressources/logiciels.md` (new) "Logiciels et ressources":
  short intro, then one section per category, each a table
  `Logiciel | À quoi ça sert | Prix | Lien` (links open in a new tab, like the guides):
  - Dessin 2D et graphisme: Figma, Canva, Krita, Inkscape (vector drawing, SVG for laser/vinyl)
  - Modélisation 3D: Tinkercad (beginners), Autodesk Fusion, Onshape, FreeCAD
  - Machine CNC: Carbide Create, Carbide Motion, Kiri:Moto (links to the CNC guide)
  - Impression 3D: PrusaSlicer, Bambu Studio (links to the 3D printing guide)
  - Modèles 3D à télécharger: Printables (Prusa), MakerWorld (Bambu Lab), Thingiverse
  - Gravure laser / découpe vinyle: LaserWeb, Graphtec Studio 2 (links to their guides)
  - closing tip: ask the trainer before installing software on the workshop computers.
- `src/content/docs/en/ressources/logiciels.md` (new): English twin.
- `astro.config.mjs`: sidebar group "Ressources" / "Resources" after "Guides", item
  "Logiciels et ressources" / "Software and resources".
- `src/content/docs/{fr,en}/index.mdx`: new section "Logiciels et ressources" after the
  machines section, one icon card (`MachineCard` with `icon`, no picture) linking to the page.
- `scripts/test.sh`: the new page (fr + en) joins the `kit shots --check` list.
- AGENTS.md "Where things are": one line for `ressources/`.

## Try it
1. Open the site: in the side menu, under **Ressources**, click **Logiciels et ressources**:
   the page shows the tables (2D, 3D, CNC, impression 3D, ...).
2. Click a link (e.g. Kiri:Moto): the site opens in a new tab.
3. Switch to English (language menu): the same page in English.
4. On the homepage, the **Logiciels et ressources** card opens the same page.

## Acceptance checks
- [ ] fr and en pages exist, with the same sections
- [ ] side menu entry in both languages
- [ ] homepage card in both languages
- [ ] page readable on a phone (tables don't overflow the page)
- [ ] `scripts/test.sh` passes

## Review

## Implementation notes
- No pictures (no credits needed). Software prices: say "gratuit", "gratuit (usage personnel)",
  "gratuit (formule de base)" rather than amounts, which change.
