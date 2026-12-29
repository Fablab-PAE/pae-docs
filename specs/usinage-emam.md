# Add the École des métiers de l'aérospatiale to the "Usinage" centres

Status: building
Size: small
Database change: no
New settings (.env keys): none
Restart needed after merge: no

## Goal
The CNC guide's table "Où suivre ces formations près de Longueuil" also lists the École des métiers de
l'aérospatiale de Montréal (ÉMAM) for DEP Usinage (5371). The owner noticed it was missing.

## Not doing
École nationale d'aérotechnique (Longueuil): college programs (DEC), see `formations-cegep` in `specs/backlog.md`.

## Changes
- `src/content/docs/{fr,en}/guides/cnc-machine.mdx`: ÉMAM (centre 762494) second, after CFP Pierre-Dupuy.
- `scripts/check-site.mjs`: `PROGRAMS[5371]` expects it there.
Checked 2026-12-29 on AdmissionFP: groups on 25 Jan 2027, 29 Sept 2027 and 26 Jan 2028, places available.

## Try it
1. CNC guide, "Où suivre ces formations près de Longueuil": "Usinage" lists 5 centres, the second is
   "École des métiers de l'aérospatiale de Montréal". (auto: checkTraining)
2. Click it: its AdmissionFP page opens with the Usinage dates.

## Acceptance checks
- [ ] ÉMAM is second in the Usinage row, fr and en
- [ ] Both links open the right centre and program, with a group listed
- [ ] The table reads well on a computer and a phone
- [ ] `scripts/test.sh` passes
