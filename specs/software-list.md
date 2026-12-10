# Page "Logiciels et ressources"

Status: tests passed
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
