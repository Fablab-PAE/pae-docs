# Jobs and programs: add the owner's own list

Status: planning
Idea: F-5
Size: normal
Database change: no
New settings (.env keys): none
Restart needed after merge: no

## Goal
The jobs tables of the guides (F-1) hold what Service Québec lists. The owner had already made a list of jobs
and programs for the RoboTic workshop. Its useful entries go into the tables: real programs of colleges near
the FabLab, paid apprenticeships (PAMT), and the jobs that were missing, robotics and coding included.

PAMT links go into the laser, vinyl, CNC and soldering guides, each for the trade it covers.

### Where each entry of the owner's list goes
| Owner's entry | Where it shows |
| --- | --- |
| Graphiste web, graphiste print | Laser and vinyl guides, job 52120 (said in the "Lien" column) |
| PAMT | Vinyl, laser, CNC, soldering: one link per trade |
| Opérateur d'imprimante 3D | 3D guide, job 22302 (already there: 3D printing technicians) |
| Techniques de fabrication additive (Thetford) | 3D guide, job 22302 |
| Technicien en impression 3D (CIDJ) | Left out: a site from France, page gone |
| Designer CAD (2253) | 3D guide, job 22212 |
| Dessinateur spécialisé en génie civil, CATIA v5 | 3D guide, job 22212 (CATIA for CNC: CNC guide) |
| Technicien-concepteur mécanique (2233) | CNC guide, job 22302 (new row) |
| Technicien en génie mécanique (2232), machiniste | CNC guide, jobs 22301 and 72100 (already there) |
| AEC Robotique industrielle | Soldering guide, job 22310, and MILA page |
| Web designer, analyste programmeur, développeur + 3 programs | MILA page, jobs 21233, 21230, 21232 |

## Not doing
- Salaries, placement rates, start dates of programs (they change; the program's own page has them).
- The poster (`specs/backlog.md`). A new "jobs" page. The note under the tables (owner's words) does not change.

## Assumptions
- The list's codes (NIP, 4 digits) are the old version. Today's codes, from Service Québec:
  2253 -> 22212, 2233 -> 22302, 2232 -> 22301, 2175 -> 21233, 2171 "analyste programmeur" -> 21230, 2174 -> 21232.
- Every added program was opened on its own page on 2026-12-29. Program codes come from those pages.
- Left out: CIDJ "Technicien en impression 3D" (a French site from France, page gone; the Québec job,
  22302.010, is already in the 3D guide).
- Kept with a warning: the Thetford additive manufacturing program. It is on lecegep.ca, but no longer on the
  college's own list of AEC: the cell says to check with the college.
- Robotics and coding have no machine: they go on the MILA page (a robot with a camera and a program).

## Current situation
- One Markdown table per guide in `src/content/docs/{fr,en}/guides/*`, in `<div class="jobs-table">`; checked by
  `checkJobs()` in `scripts/check-site.mjs` (codes in `JOBS`, only quebec.ca links, same number of programs fr / en).
- The briefcase in "Sur cette page" is found from `.jobs-table`, on guide pages only (`PageTitle.astro`).
- `projets/mila.md` has no jobs section.

## Changes
Link form, as today: `<a href="..." target="_blank" rel="noopener noreferrer">`. English cells: "(page in French)" after a French page.
PAMT cells: fr `Apprentissage payé en entreprise (PAMT) : <a>Ébéniste</a>`; en `Paid workplace apprenticeship (PAMT): <a>Ébéniste</a> (cabinetmaker, page in French)`.
CQP = `https://www.quebec.ca/emploi/perfectionner/gagner-experience/obtenir-certificat-metier-non-reglemente/certificat-qualification-professionnelle/`

- `impression-3d.mdx`
  - 22302: + AEC Techniques de fabrication additive (ELC.2W), Cégep de Thetford, "offre à vérifier auprès du cégep" - https://www.lecegep.ca/fr/formations/techniques-fabrication-additive (en: https://www.lecegep.ca/en/trainings/techniques-de-fabrication-additive)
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
  - new last row 22302 (same name and link as in the 3D guide): improve production, program machines and robots driven by computer - DEC Technologie du génie industriel (235B0)
- `soudure-electronique.mdx`
  - 94201: + PAMT Assembleur / assembleuse en électronique - CQP`assembleuse-assembleur-electronique`
  - 22310: + AEC Robotique industrielle (ELJ.3Q), ÉNA (Longueuil) - https://www.ena.ca/formation-adultes/attestations-etudes-collegiales/robotique-industrielle
- `projets/mila.md`: new section before "En savoir plus" / "Learn more", `## Les métiers liés à la robotique et au code` / `## Jobs related to robotics and coding`,
  same intro (code CNP), same table shape, same note adapted ("Ce projet" for "Ce guide"):
  - 22310 (name and link of the soldering guide): install, program and repair robots and automated machines - AEC Robotique industrielle (ELJ.3Q), ÉNA; DEC automatisation et contrôle (243D0)
  - 21232 Développeurs / développeuses et programmeurs / programmeuses de logiciels - write and test the code of software and apps - DEC Techniques de l'informatique (420B0)
  - 21230 Développeurs / développeuses et programmeurs / programmeuses de systèmes informatiques, includes programmeurs-analystes - AEC Analyste programmeuse ou programmeur (LEA.0C), Collège de Bois-de-Boulogne - https://www.bdeb.qc.ca/formation/analyste-programmeuse-ou-programmeur-simulation-dentreprise-en-ti/
  - 21233 Concepteurs / conceptrices Web - AEC Conception et programmation de sites Web (NWE.0F), Collège de Maisonneuve - https://fc.cmaisonneuve.qc.ca/formations/conception-et-programmation-de-sites-web/ ; AEC Développement de sites Web transactionnels (LEA.C5), Collège Ahuntsic - https://www.collegeahuntsic.qc.ca/formation-continue/aec-intensives/developpement-de-sites-web-transactionnels
  Note, fr: "Ce projet est une première découverte : il ne remplace pas une formation. ..." (rest as in the guides); en: "This project is a first step: ...".
- `src/components/PageTitle.astro`: `TocIllustrations` also on pages of `projets/` (briefcase), without the page actions menu.
- `scripts/check-site.mjs` `checkJobs()`:
  - also checks `projets/mila` (fr, en), with its own heading, next section ("En savoir plus" / "Learn more") and exact note; codes 22310 21232 21230 21233
  - every `<a` of every cell: https, exact host in an allowed list (www.quebec.ca, www.lecegep.ca, www.collegeahuntsic.qc.ca, www.ena.ca,
    fc.cmaisonneuve.qc.ca, www.bdeb.qc.ca), new tab, `rel`; the job name stays on quebec.ca only
  - `JOBS_PROGRAMS`: page -> code -> links of the programs cell, `[fr, en]` when they differ; the exact set is compared
  - a link of the CQP pages must come right after "(PAMT) : " / "(PAMT): "
- `scripts/check-toc-icons.mjs`: visits the MILA page. `scripts/test.sh`: MILA (fr, en) in the `kit shots --check` list.
- `specs/backlog.md`: the poster line also names the MILA page's table.
- `src/styles/custom.css`: only if the longer cells read badly.
- `AGENTS.md` (jobs line: sources now include the colleges and PAMT; MILA page), `TESTING.md` (step 5).

## Tasks
1. `check-site.mjs`: new expectations; run, see them fail.
2. French pages, then English pages (check passes).
3. `PageTitle.astro`, `check-toc-icons.mjs`, `test.sh`.
3b. Screenshots on computer and phone (CNC, MILA), print preview of the CNC guide; styles if needed.
4. One-time link check; AGENTS.md, TESTING.md.

## Test plan
- `checkJobs` (no network): codes in order, 4 filled cells, allowed links in a new tab, same number of programs and the expected program links in fr and en, one name and link per code everywhere.
- Existing: build, internal links, `astro check`, `kit shots --check`, `check-toc-icons`.
- One time by hand (tests never use the internet): every program link answers 200 and holds its program name or code (a "not found" page that answers 200 fails); kept out of `scripts/test.sh`.

## Try it
1. Open the CNC guide, "Les métiers liés à cette machine": 6 jobs; Ébénistes shows a PAMT. (auto: checkJobs)
2. Click "Ébéniste" next to PAMT: its Québec.ca page opens in a new tab.
3. Open the MILA page: a table of 4 robotics and coding jobs, before "En savoir plus". (auto: checkJobs)
4. In the 3D guide, "Technologues et techniciens en dessin" shows the civil drawing program and the CATIA course. (auto: checkJobs)
5. Switch to English: same jobs, same codes. (auto: checkJobs)

## Acceptance checks
- [ ] Every program in "Changes" is in the fr and en pages (`checkJobs`, seen failing first)
- [ ] Every program link answers 200 and shows the program (one-time script)
- [ ] The tables read well on a computer and a phone (screenshots)
- [ ] `scripts/test.sh` passes

## Team check
- Product: table "Where each entry of the owner's list goes"; one more "Try it" step; poster line in the backlog.
- Architect + QA: MILA's own heading, next section and note in the check; links per language; MILA in the browser check.
- Architect: briefcase on the MILA page too; exact list of allowed sites. QA: "(PAMT)" and each cell's exact links are tested.
