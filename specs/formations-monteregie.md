# Where to train near Longueuil, in every guide

Status: ready to merge
Size: normal
Database change: no
New settings (.env keys): none
Restart needed after merge: no

## Goal
1. 3D printing guide: "Designers industriels" (22211) becomes the last row of the jobs table.
2. Every guide tells participants which training centres near Longueuil offer the vocational programs of its jobs
   table (DEP, ASP, AEP, PAMT), with a link to the centre's dates and registration. Only programs really offered in
   late 2026: those no longer offered leave the tables.

## Not doing
- College programs (DEC, AEC) and university: not asked; one line in `specs/backlog.md`.
- RAC (recognition of skills already acquired): not a course for a beginner.
- Private colleges. Start dates and prices in the pages (they change; the linked page shows them).

## Assumptions
- "Near": Longueuil and the Montérégie (and Granby); Montréal / Laval only when fewer than two of those offer the program. Closest first.
- Under the jobs table, a second small table (program -> centres) instead of links inside the jobs table: the same
  program appears in several jobs, and the Machinistes cell is already long.
- Link target: the centre's page for that program on AdmissionFP (the registration site of Québec's vocational training),
  because it always shows the next dates and whether places are left.

## Research (checked 2026-12-29 on admissionfp.com, inforoutefpt.org and the centres' sites)
Address: `https://www.admissionfp.com/organismes-scolaires/cfp/<centre>/dep/<code>/groupes` (`?langue=en` in English).
All 18 opened: right centre, right program, groups listed.

| Program | Centres, in order (id) | Seen |
| --- | --- | --- |
| DEP Infographie 5344 | CFP Pierre-Dupuy, Longueuil (864490); Centre Bernard-Gariépy, Sorel-Tracy (861430) | places, continuous entry; 11 Jan 2027 |
| DEP Dessin industriel 5225 | École des métiers du Sud-Ouest-de-Montréal (762414); CIMME, LaSalle (763413); École professionnelle des métiers, Saint-Jean-sur-Richelieu (863460) | 11 Jan; 18 Jan 2027; places, continuous entry |
| DEP Usinage 5371 | Pierre-Dupuy (864490); École professionnelle des métiers (863460); École professionnelle de Saint-Hyacinthe (862423); Bernard-Gariépy (861430) | current group FULL at Pierre-Dupuy; places at the others, 25 Jan 2027 |
| DEP Opération d'équipements de production 5362 | CRIF, Granby (866470), wood products; Bernard-Gariépy (861430) | 27 Jan 2027; places, date to be set |
| DEP Tôlerie de précision 5244 | École des métiers de l'aérospatiale de Montréal (762494), the only one in the region | places, continuous entry |
| DEP Montage de câbles et de circuits 5384 | École des métiers de l'aérospatiale de Montréal (762494), the only one | places, 1 Sept 2027 |
| DEP Réparation et service en électronique 5377 | CFP Léonard-De Vinci, Saint-Laurent (763405); École des métiers spécialisés de Laval (831410) | 11 Jan 2027; continuous entry |
| DVS Printing 5813 / Computer Graphics 5844 / Machining 5871 (in English) | Rosemount Technology Centre, Montréal (887405) | 3 Feb; 27 Jan; 12 Jan 2027 |

No longer offered:
- ASP Usinage sur MOCN 5224 / AVS 5724: no page left on Inforoute FPT, no group anywhere in Québec.
- DEP Imprimerie 5313: no group anywhere in Québec; the English version (5813) is offered in Montréal.
- AEP Opérations sur MOCN 4214: only RAC groups are left in Québec.
- English versions 5725, 5744, 5862, 5884: no group in the region; the French programs are.
PAMT: the 6 Québec.ca pages open and explain how to register. A PAMT has no training centre: it is done in a
company, through a Services Québec office.

## Changes
- `src/content/docs/{fr,en}/guides/impression-3d.mdx`: row 22211 moves to the end (22302, 22212, 22301, 22211).
- Jobs tables, programs cells:
  - CNC 72100: remove ASP 5224 and AEP 4214; 94106: remove ASP 5224.
  - Vinyl 94150: fr "DEP Imprimerie (5313)" -> "DEP Printing (5813), en anglais"; en unchanged.
  - en only: codes not offered in English here become the French program, as the en pages already do for 5362 and 5377:
    5725 -> DVS Dessin industriel (5225), 5744 -> DVS Tôlerie de précision (5244), 5862 -> DVS Opération
    d'équipements de production (5362), 5884 -> DVS Montage de câbles et de circuits (5384).
- The 5 guides, fr + en: after the jobs table and before the "Bon à savoir" note:
  `### Où suivre ces formations près de Longueuil` / `### Where to take these programs near Longueuil`; one sentence
  (vocational programs only, not college or university, checked in December 2026, click a centre for the next dates and to register); in guides with a PAMT, one
  sentence: no centre, it is done in a company, link to Québec.ca "Devenir apprenti";
  then `<div class="training-table">` with a Markdown table: program | centres (`<br />` between centres,
  `<a target="_blank" rel="noopener noreferrer">centre</a> (city)`).
  Rows: 3D 5225; laser 5344 5244 5362; vinyl 5344 5362 5813; CNC 5371 5362; soldering 5384 5377.
  en adds a row for the program in English when there is one (5844, 5871), first, and marks the others "in French".
- `scripts/check-site.mjs`: `JOBS` 3D order; `TRAINING` (guide -> rows and centre ids, per language) and `checkTraining()`:
  heading, exact rows, exact links in order, new tab, city after each centre, every DEP/DVS of the jobs table has a row
  and the reverse (en pairs 5844 -> 5344 and 5871 -> 5371 declared: the French row comes with the English one), no dropped
  code (5224, 5724, 4214, 5313, 5725, 5744, 5862, 5884) in any guide, the PAMT sentence and its exact link only in guides
  with a PAMT, order jobs table / h3 / training table / note. `checkJobs()`: the note is read after the last `</div>`.
  Built `.md` of each guide holds the heading and every centre link.
- `src/styles/custom.css`: `.training-table`: its own class (`jobs-table` would add a second briefcase); on a phone: blocks, no header row, program in bold.
- `AGENTS.md`: the training table, how to check it again (AdmissionFP). `TESTING.md`: one step. `specs/backlog.md`: DEC / AEC line.

## Tasks
1. `checkTraining()`, `TRAINING`, `JOBS` order: seen failing on today's pages.
2. The 10 pages, until the check passes.
3. Style; computer and phone screenshots of the 5 guides, fr and en.
4. AGENTS.md, TESTING.md, backlog.

## Test plan
`node scripts/check-site.mjs pages` (first failing, then ok; a broken link and a missing row are refused), `scripts/test.sh`
(build, browser on computer and phone, nothing wider than a phone). The tests never open AdmissionFP: the links are
opened once by hand before the merge.

## Try it
1. 3D guide, "Les métiers liés à cette machine": "Designers industriels" is the last job. (auto: checkJobs)
2. CNC guide, same section: under the jobs, "Où suivre ces formations près de Longueuil" lists 4 centres for "Usinage". (auto: checkTraining)
3. Same table: no more "ASP" or "AEP"; vinyl guide: "DEP Printing (5813), en anglais". (auto: checkTraining)
4. Click "École professionnelle de Saint-Hyacinthe": its AdmissionFP page opens in a new tab with the next dates.
5. On a phone: each program and its centres read without sliding sideways. (auto: browser check)
6. Switch to English: the same part, plus the program in English at Rosemount Technology Centre. (auto: checkTraining)

## Acceptance checks
- [x] 22211 is the last row of the 3D jobs table, fr and en: `checkJobs`; `.kit/shots/metiers-impression-3d-fr.png`
- [x] Every guide has the training table, exact programs and centres, fr and en: `checkTraining`, failing first (21 problems), then ok; 3 broken pages refused
- [x] Every link opens the right centre and program, with a group listed (2026-12-29: all 36 fr and en addresses opened again, right centre and program, at least one group each, RAC not counted)
- [x] No program that is no longer offered is left: `checkTraining` (`NOT_OFFERED`)
- [x] Tables readable on a computer and a phone: `.kit/shots/centres-*.png` (5 guides, fr, en, computer, phone), nothing too wide
- [x] `scripts/test.sh` passes: `kit test`, "All checks passed"

## Team check
- QA: English versions no longer offered join the banned codes; the PAMT sentence and the "Copier la page" text are checked; every
  fr and en address is opened again before the merge.
- Architect: the en pages need program pairs (5844/5344, 5871/5371); the note check reads after the last block; own style class.
- Product: say that college programs are not listed; tell the owner that "popular" was not measured (closest first).

## Review
Code review: no bug. Fixed: the sentence said "les centres" as if the list was complete ("des centres" now); the check now compares
the whole text of each centre. College programs: follow-up in `specs/backlog.md`.
