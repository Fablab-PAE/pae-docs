# Page "Logiciels et ressources"

Status: ready to merge
Size: small
Database change: no
New settings (.env keys): none
Restart needed after merge: no

## Goal
One new page, in French and English, listing the software and websites used at the FabLab,
grouped by use, each with what it is for, its price and a link. Reachable from the side menu
(new "Ressources" group) and from a card on the homepage.

## Owner's decision
Asked to follow the model of resource pages of well-known FabLabs / makerspaces. Pages read
(2026-12-10): Fab Lab Wiki Iceland (Portal:Software), Boise State MakerLab, UNSW Making,
CSU Stanislaus Warrior Fab Lab, RWTH Aachen FabLab (Sorbonne FabLab refused access).
Common patterns taken:
- a short "Pour bien commencer" block first: the one software to start with for each machine;
- software grouped by task (dessin 2D, modélisation 3D, CNC, impression 3D, ...), machine named inside;
- the same fields for every software, in a table; price shown with a simple legend;
- where it runs (browser / to install) and which ones are already on the workshop computers;
- a few free tutorials attached to the software;
- model libraries in their own section; a "who to ask for help" line at the end.

## Changes
- `src/content/docs/fr/ressources/logiciels.md` (new) "Logiciels et ressources":
  1. intro (2 lines) + **Pour bien commencer**: table `Je veux... | Commencez avec`
     (imprimer en 3D -> Tinkercad + PrusaSlicer; graver au laser -> Inkscape + LaserWeb;
     découper du vinyle -> Inkscape/Canva + Graphtec Studio 2; usiner à la CNC -> Carbide Create + Carbide Motion).
  2. One section per category, each a table `Logiciel | À quoi ça sert | Prix | Où l'utiliser`
     (name links to the official site, new tab). Prix: Gratuit / Gratuit (libre) / Gratuit
     (usage personnel) / Formule gratuite. Où: Navigateur web / À installer / "sur l'ordinateur
     de l'atelier" only where a guide says so (PrusaSlicer, LaserWeb, Graphtec Studio 2,
     Carbide Create, Carbide Motion):
     - Dessin 2D et graphisme: Inkscape, Figma, Canva, Krita
     - Modélisation 3D: Tinkercad, Onshape, Autodesk Fusion, FreeCAD
     - Machine CNC: Carbide Create, Carbide Motion, Kiri:Moto (+ link to the CNC guide)
     - Impression 3D: PrusaSlicer, Bambu Studio (+ link to the 3D printing guide)
     - Gravure laser et découpe vinyle: LaserWeb, Graphtec Studio 2 (+ links to both guides)
  3. **Modèles 3D à télécharger**: Printables (Prusa), MakerWorld (Bambu Lab), Thingiverse;
     one line on checking each model's licence.
  4. **Apprendre** : a few free official tutorials (Tinkercad lessons, Onshape Learning Center,
     Fusion learning, FreeCAD wiki tutorials, Inkscape tutorials, Prusa knowledge base).
  5. **Besoin d'aide ?**: ask the RoboTic trainer, also before installing software on the
     workshop computers.
- `src/content/docs/en/ressources/logiciels.md` (new): English twin.
- `astro.config.mjs`: sidebar group "Ressources" / "Resources" after "Guides", item
  "Logiciels et ressources" / "Software and resources".
- `src/content/docs/{fr,en}/index.mdx`: new section "Logiciels et ressources" after the
  machines section, one icon card (`MachineCard` with `icon`, no picture) linking to the page.
- `scripts/test.sh`: the new page (fr + en) joins the `kit shots --check` list.
- AGENTS.md "Where things are": one line for `ressources/`.
- `src/styles/custom.css`: on a phone (< 50rem) the software tables (`<div class="software-table">`)
  become a list: name, description, then "Libre · À installer" on a small grey line.
- Found while testing: Astro 7 moves `astro preview` to the background when an AI agent runs it,
  so the test's browser check could not see the server start. `scripts/test.sh` (and the preview
  steps in AGENTS.md) now pass `--ignore-lock`, which keeps it in the foreground.
- `TESTING.md`: a "Software page" part with the Try it steps.

## Try it
1. Open the site: in the side menu, under **Ressources**, click **Logiciels et ressources**:
   the page shows the tables (2D, 3D, CNC, impression 3D, ...).
2. Click a link (e.g. Kiri:Moto): the site opens in a new tab.
3. Switch to English (language menu): the same page in English.
4. On the homepage, the **Logiciels et ressources** card opens the same page.

## Acceptance checks
- [x] fr and en pages exist, with the same sections - test.sh step 1 (twins) ok; screenshots logiciels-1/2-desktop.png
- [x] side menu entry in both languages - screenshot logiciels-1-desktop.png (menu "Ressources"); test.sh step 5 links ok
- [x] homepage card in both languages - screenshots home-1-desktop.png, home-2-phone.png
- [x] page readable on a phone (tables don't overflow the page) - phonea-*-phone.png, phoneb-phone.png; kit shots --check (no page wider than the phone)
- [x] `scripts/test.sh` passes - "All checks passed", 12 page views OK

## Review
Code review (low): no findings. External links checked by hand (curl): all answer, except
sites that block robots (Canva, Autodesk, Bambu Lab, Printables, MakerWorld, Thingiverse: 403 to a
script, fine in a browser).

## Implementation notes
- No pictures (no credits needed). Software prices: say "gratuit", "gratuit (usage personnel)",
  "gratuit (formule de base)" rather than amounts, which change.
