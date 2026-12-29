# Jobs and programs: add the owner's own list

Status: ready to merge
Idea: F-5
Size: normal
Database change: no
New settings (.env keys): none
Restart needed after merge: no

## Goal
The jobs tables of the guides (F-1) hold what Service Québec lists. The owner had already made a list of jobs
and programs for the RoboTic workshop. Its useful entries go into the tables: real programs of colleges near
the FabLab, paid apprenticeships (PAMT), and the jobs that were missing.

PAMT links go into the laser, vinyl, CNC and soldering guides, each for the trade it covers.

### Where each entry of the owner's list goes
| Owner's entry | Where it shows |
| --- | --- |
| Graphiste web, graphiste print | Laser and vinyl guides, job 52120 (said in the "Lien" column) |
| PAMT | Vinyl, laser, CNC, soldering: one link per trade |
| Opérateur d'imprimante 3D | 3D guide, job 22302 (already there: 3D printing technicians) |
| Techniques de fabrication additive (Thetford) | Left out: no longer offered (see Assumptions) |
| Technicien en impression 3D (CIDJ) | Left out: a site from France, page gone |
| Designer CAD (2253) | 3D guide, job 22212 |
| Dessinateur spécialisé en génie civil, CATIA v5 | 3D guide, job 22212 (CATIA for CNC: CNC guide) |
| Technicien-concepteur mécanique (2233) | CNC guide, job 22302 (new row) |
| Technicien en génie mécanique (2232), machiniste | CNC guide, jobs 22301 and 72100 (already there) |
| AEC Robotique industrielle | Soldering guide, job 22310 |
| Web designer, analyste programmeur, développeur + 3 programs | Left out (owner's decision: no machine for them) |

## Not doing
- Salaries, placement rates, start dates of programs (they change; the program's own page has them).
- Coding jobs and programs (owner's decision). No change to the MILA page.
- The poster (`specs/backlog.md`). A new "jobs" page. The note under the tables (owner's words) does not change.

## Assumptions
- The list's codes (NIP, 4 digits) are the old version. Today's codes, from Service Québec:
  2253 -> 22212, 2233 -> 22302, 2232 -> 22301.
- Every added program was opened on its own page on 2026-12-29. Program codes come from those pages.
- Left out: CIDJ "Technicien en impression 3D" (a French site from France, page gone; the Québec job,
  22302.010, is already in the 3D guide).
- Owner's decision: the Thetford additive manufacturing program (ELC.2W) goes in only if still offered. Checked on
  2026-12-29: the college's page of AEC lists 8 programs, not this one; its Inforoute FPT group page is gone; the
  college's only page on it is the 2020 news. So it is left out (line in `specs/backlog.md` to ask the college).
- Owner's decision: coding is left out; the industrial robotics program goes in the soldering guide.

## Current situation
- One Markdown table per guide in `src/content/docs/{fr,en}/guides/*`, in `<div class="jobs-table">`; checked by
  `checkJobs()` in `scripts/check-site.mjs` (codes in `JOBS`, only quebec.ca links, same number of programs fr / en).
- The briefcase in "Sur cette page" is found from `.jobs-table`, on guide pages only (`PageTitle.astro`).

## Changes
Link form, as today: `<a href="..." target="_blank" rel="noopener noreferrer">`. English cells: "(page in French)" after a French page.
PAMT cells (after the review): `PAMT : <a>Ébéniste</a>`, en `PAMT: <a>Ébéniste</a> (cabinetmaker, page in French)`; one sentence above the table says what the PAMT is.
CQP = `https://www.quebec.ca/emploi/perfectionner/gagner-experience/obtenir-certificat-metier-non-reglemente/certificat-qualification-professionnelle/`

- `impression-3d.mdx`
  - 22212: + AEC Dessin spécialisé en génie civil (EEC.2L), Collège Ahuntsic - https://www.collegeahuntsic.qc.ca/formation-continue/aec-intensives/dessin-specialise-en-genie-civil ; + Cours CATIA v5, ÉNA (Longueuil) - https://www.ena.ca/formation-adultes/formations-courtes/catia-v5
- `gravure-laser.mdx`
  - 94105: + PAMT Opérateur-régleur / opératrice-régleuse de machines en tôlerie - CQP`operateur-regleur-machines-tolerie`
  - 52120: column 3 (never the job's name, checked identical everywhere) says the group includes graphic designers for print and web ("graphistes, pour l'imprimé et le Web")
- `decoupe-vinyle.md`
  - 94219: the Enseigniste entry becomes a PAMT entry (same link)
  - 52120: same sentence as laser
  - 94150: + PAMT Technicien / technicienne en impression numérique - CQP`technicienne-technicien-impression-numerique`; + PAMT Pressier / pressière sur presse sérigraphique - CQP`pressiere-pressier-presse-serigraphique`
- `cnc-machine.mdx`
  - 72311: + PAMT Ébéniste - CQP`ebeniste`
  - 72100: + PAMT Machiniste sur machine-outil à commande numérique - CQP`machiniste-machine-outil-commande-numerique`
  - 22301: + Cours Programmation CNC avec CATIA v5, ÉNA (Longueuil) - same ÉNA page
  - new last row 22302 (same name and link as in the 3D guide): improve production, program machines and robots driven by computer - DEC Techniques de génie mécanique (241A0), DEC Technologie du génie industriel (235B0)
- `soudure-electronique.mdx`
  - 94201: + PAMT Assembleur / assembleuse en électronique - CQP`assembleuse-assembleur-electronique`
  - 22310: + AEC Robotique industrielle (ELJ.3Q), ÉNA (Longueuil) - https://www.ena.ca/formation-adultes/attestations-etudes-collegiales/robotique-industrielle
- `scripts/check-site.mjs` `checkJobs()`:
  - `JOBS`: 22302 at the end of the CNC list
  - every `<a` of every cell: https, exact host in an allowed list (www.quebec.ca, www.collegeahuntsic.qc.ca, www.ena.ca), new tab, `rel`; the job name stays on quebec.ca only
  - `JOBS_PROGRAMS`: guide -> code -> links of the programs cell; the exact set is compared, in fr and en
  - a link of the CQP pages must start its entry with "PAMT : " / "PAMT: "; the sentence on the PAMT is above every table that has one
- `specs/backlog.md`: line for the Thetford program.
- `src/styles/custom.css`: only if the longer cells read badly.
- `AGENTS.md` (jobs line: sources now include the colleges and PAMT), `TESTING.md` (step 5).

## Tasks
1. `check-site.mjs`: new expectations; run, see them fail.
2. French pages, then English pages (check passes).
3. Screenshots on computer and phone (all guides' tables), print preview of the CNC guide; styles if needed.
4. One-time link check; AGENTS.md, TESTING.md.

## Test plan
- `checkJobs` (no network): codes in order, 4 filled cells, allowed links in a new tab, same number of programs and the expected program links in fr and en, one name and link per code everywhere.
- Existing: build, internal links, `astro check`, `kit shots --check`, `check-toc-icons`.
- One time by hand (tests never use the internet): every program link answers 200 and holds its program name or code (a "not found" page that answers 200 fails); kept out of `scripts/test.sh`.

## Try it
1. Open the CNC guide, "Les métiers liés à cette machine": 6 jobs; Ébénistes shows a PAMT. (auto: checkJobs)
2. Click "Ébéniste" next to PAMT: its Québec.ca page opens in a new tab.
3. In the soldering guide, the last job shows "AEC Robotique industrielle". (auto: checkJobs)
4. In the 3D guide, "Technologues et techniciens en dessin" shows the civil drawing program and the CATIA course. (auto: checkJobs)
5. Switch to English: same jobs, same codes. (auto: checkJobs)

## Acceptance checks
- [x] Every program in "Changes" is in the fr and en pages (`checkJobs`, seen failing first): 20 problems before, ok after; 2 broken pages refused
- [x] Every program link answers 200 and shows the program - one-time script, 2026-12-29: 12 addresses, 0 problems
- [x] The tables read well on a computer (light) and a phone (dark), 5 guides, fr and en - `.kit/shots/jobs-*.png`; printed: `.kit/shots/print-cnc.pdf`, page 44
- [x] `scripts/test.sh` passes - `kit test` on the final pages: "All checks passed", 28 page views

## Team check
- Product: table "Where each entry of the owner's list goes"; one more "Try it" step.
- All three asked where robotics and coding go: owner chose no coding, robotics in the soldering guide.
- Architect: exact list of allowed sites. QA: "(PAMT)" and each cell's exact links are tested.

## Review
Code review (medium): no bug. Fixed: PAMT explained above the table and shorter cells; full trade names in English;
DEC 241A0 also in the CNC row of job 22302; college sites allowed in the programs column only.
Not changed: DVS 5362 (French name) for job 94219 in English: Service Québec's English page lists only that one.
