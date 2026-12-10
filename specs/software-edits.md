# Page "Logiciels et ressources": corrections du propriétaire

Status: ready to merge
Size: small
Database change: no
New settings (.env keys): none
Restart needed after merge: no

## Goal
Apply the owner's exact edits (2026-12-10) to `ressources/logiciels.md`, fr + en, then push to
GitHub (the owner asked: "then push it live").

## Changes
- "Pour bien commencer" table replaced by the owner's:
  3D: Fusion, Tinkercad -> PrusaSlicer; laser: Figma, Inkscape -> xTool Studio, LaserWeb;
  vinyl: Figma, Inkscape ou Canva -> Graphtec Studio 2; CNC: Carbide Create, Kiri:Moto -> Carbide Motion.
  Its intro no longer says "the ones explained in our guides" (Fusion, Figma, xTool are not in them).
- Removed: the "Dans les tableaux ci-dessous" legend, the vector "Astuce", the "Apprendre" section.
- Order: Figma before Inkscape (2D); Fusion before Tinkercad (3D).
- Laser and vinyl table: new row xTool Studio (free, to install, https://www.xtool.com/pages/software)
  before LaserWeb.
- TESTING.md: unchanged (its steps still hold).

## Try it
1. Open Ressources > Logiciels et ressources: the new "Pour bien commencer" table; no legend,
   no "Astuce", no "Apprendre".
2. Dessin 2D starts with Figma; Modélisation 3D with Fusion; Laser starts with xTool Studio.
3. Same in English.

## Acceptance checks
- [x] fr + en edited the same way - diff of both files
- [x] `scripts/test.sh` passes - All checks passed
- [ ] pushed; the public site shows the change

## Review
Code review (low): no findings. Screenshot edits-desktop.png checked. kit test: all checks passed.
