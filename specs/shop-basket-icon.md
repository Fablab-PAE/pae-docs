# Homepage: a basket icon on the shop card

Status: ready to merge
Size: small
Database change: no
New settings (.env keys): none
Restart needed after merge: no

## Goal
The "Boutique Vert l'emploi" card shows a shopping basket instead of a heart (fr + en).

## Changes
- `src/components/MachineCard.astro`: `icon="basket"`, our own drawing (Starlight has no basket icon).
- `fr/index.mdx`, `en/index.mdx`: the shop card uses it.

## Try it
1. Open the homepage, shop section at the bottom: a white basket on green.
