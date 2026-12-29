# Jobs tables: remove four jobs, graphic designers first in the laser guide

Status: ready to merge
Size: small
Database change: no
New settings (.env keys): none
Restart needed after merge: no

## Goal
Shorter jobs tables, as the owner asked, in French and in English.

## Changes
- `src/content/docs/{fr,en}/guides/gravure-laser.mdx`: remove 53124 (Artisans); 52120 (Designers graphiques) becomes the first row.
- `src/content/docs/{fr,en}/guides/decoupe-vinyle.md`: remove 73200 (Installateurs d'équipement).
- `src/content/docs/{fr,en}/guides/cnc-machine.mdx`: remove 72311 (Ébénistes, with its PAMT) and 22301 (génie mécanique, its CATIA course moves to 72100, Machinistes, before the PAMT: owner's decision).
- `scripts/check-site.mjs`: `JOBS` lists: laser 52120 94105 94219; vinyl 52111 94219 52120 94150; CNC 94124 72100 94106 22302.
  `JOBS_PROGRAMS`: no more `cnc-machine 72311` and `cnc-machine 22301`; the CATIA link joins `cnc-machine 72100`.
- `TESTING.md`: the PAMT example becomes "Machinistes".
- 22301 stays in the 3D printing guide.

## Try it
1. Laser guide, jobs table: 3 jobs, graphic designers first, no "Artisans". (auto: checkJobs)
2. Vinyl guide: 4 jobs, no "Installateurs". (auto: checkJobs)
3. CNC guide: 4 jobs, no "Ébénistes", no "génie mécanique"; the CATIA v5 course is with the Machinistes. (auto: checkJobs)
4. Switch to English: the same jobs. (auto: checkJobs)

## Acceptance checks
- [x] The three tables hold exactly these jobs, in this order, fr and en: `checkJobs` failed first (12 problems), then ok; screenshots `.kit/shots/{gravure-laser,decoupe-vinyle,cnc-machine}-{fr,en}-{computer,phone}.png`
- [x] `scripts/test.sh` passes: `kit test`, "All checks passed"

## Review
Code review (low): no problem found. Screenshots of the three tables (fr, en, computer, phone): nothing cut or overlapping.
