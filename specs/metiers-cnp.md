# Jobs related to each machine (CNP codes)

Status: ready to merge
Idea: F-1
Size: normal
Database change: no
New settings (.env keys): none
Restart needed after merge: no

## Goal
Each machine guide gets a section listing the jobs related to the machine, with their CNP code
(Classification nationale des professions, 5 digits, 2021 version) and a link to the job's page at
Service Québec. A participant sees what the skills learned on the machine can lead to: jobs and studies.
The lists are the base of a later 18 × 24 inch poster (machines, CNP codes, DEP / AEP / other programs).

## Not doing
- The poster itself (later feature; line in `specs/backlog.md`).
- Salaries, job prospects, placement rates: they change every year, and are on the Service Québec pages.
- A complete list of jobs or programs: 3 to 5 jobs per machine, main programs only.

## Assumptions
- Source: Service Québec, "Explorer des métiers et des professions" (quebec.ca), read on 2026-12-29.
  Every code, name and program below comes from those pages (French and English versions).
- Section placed just before "Pour aller plus loin", so it shows in "Sur cette page".
- Owner's decision: the programs are shown now, next to each job.
- Owner's decision: the soldering guide gets the section too, with 3 jobs (Service Québec has a job whose
  first listed task is soldering components on circuits, CNP 94201).
- The section also appears in the printed guide and in "Copier la page"; the safety sheet does not change.

## Current situation
- Guides: `src/content/docs/{fr,en}/guides/*.md(x)`; plain Markdown tables are used in the guides and
  on the software page (`.software-table`, which becomes a list on phones, `src/styles/custom.css`).
- The guides' `.md` version (`src/pages/[...slug].md.ts`) copies the Markdown text: a table written in
  Markdown is copied as is, a component would be lost. So: Markdown tables, no component.

## Changes
- `src/content/docs/fr/guides/{impression-3d,gravure-laser,decoupe-vinyle,cnc-machine}` + `soudure-electronique`: section `## Métiers liés à cette machine` before "Pour aller plus loin":
  one intro sentence (skills useful in these jobs; what a CNP code is), then `<div class="jobs-table">` with a
  table `Métier | Code CNP | Lien avec la machine | Formations (exemples)`, then one note: list is not
  complete, not a promise that the guide qualifies for the job, source + date, short meaning of DEP / AEP / ASP / DEC / CQP.
  Links are raw `<a target="_blank" rel="noopener noreferrer">`; blank lines around the table in the div.
  The job name links to its Service Québec page (new tab, `rel="noopener noreferrer"`, like other links).
- `src/content/docs/en/guides/` same files: `## Jobs related to this machine`, same codes in the same order,
  English Service Québec pages, NOC code, DVS / STC / AVS / DCS, the English-language program and its code
  when Service Québec lists one, else the French program.
- `src/styles/custom.css`: `.jobs-table` becomes a list on phones, with its own rules: labels "CNP" / "NOC" before the
  code and "Formations" / "Programs" before the programs (the table's header is hidden there); code never wraps.
- `scripts/check-site.mjs`: new check `checkJobs` in `pages`, `.md` check in `links` (see Test plan); the soldering
  guide's exact section list gets the new heading (fr, en).
- `AGENTS.md` (where the job tables are, how to update them), `TESTING.md`, `specs/backlog.md` (poster).

### Content (code: French name / English name - link with the machine - programs fr / en)
3D printing
- 22302 Technologues et techniciens en génie industriel / Industrial engineering technologists and technicians -
  includes "techniciens en fabrication additive (impression 3D)" (own page 22302.010) - DEC Techniques de génie mécanique 241A0, DEC Technologie du génie industriel 235B0
- 22211 Designers industriels / Industrial designers - draw products, build prototypes - DEC Techniques de design industriel 570C0, baccalauréat en design industriel
- 22212 Technologues et techniciens en dessin / Drafting technologists and technicians - computer-aided drawing (CAD) - DEP Dessin industriel 5225 / Industrial Drafting 5725
- 22301 Technologues et techniciens en génie mécanique / Mechanical engineering technologists and technicians - design prototypes, moulds, tools - DEC 241A0
Laser
- 94105 Opérateurs de machines à forger et à travailler les métaux / Metalworking machine operators - includes "découpeur au laser" - DEP Tôlerie de précision 5244 / Precision Sheet Metal Work 5744
- 53124 Artisans / Artisans - includes engravers (jewellery, glass, metal, nameplates) - DEC Techniques de métiers d'art 573A0
- 94219 Monteurs, finisseurs et contrôleurs de produits divers / Various product assemblers, finishers and inspectors - includes "graveur à la machine" - DEP Opération d'équipements de production 5362 / Production Equipment Operation 5862
- 52120 Designers graphiques et illustrateurs / Graphic designers and illustrators - draw the logos and pictures to engrave - DEC Graphisme 570G0, DEP Infographie 5344 / Computer Graphics 5844
Vinyl
- 52111 Techniciens en graphisme / Graphic arts technicians - includes "lettreur de lettrage en vinyle" - DEP Infographie 5344 / 5844, DEC Graphisme 570G0
- 94219 (as above) - includes "fabricant d'enseignes" - CQP Enseigniste (learned on the job), DEP 5362 / 5862
- 73200 Installateurs d'équipement résidentiel et commercial / Residential and commercial equipment installers - includes "installateur d'enseignes" - usually learned on the job
- 52120 (as above) - 570G0, 5344 / 5844
- 94150 Opérateurs d'équipement d'impression sans plaque / Plateless printing equipment operators - screen printing - DEP Imprimerie 5313 / Printing 5813
CNC
- 72311 Ébénistes / Cabinetmakers - DEP Ébénisterie 5352 / Cabinetmaking 5852, DEC Techniques du meuble et d'ébénisterie 233B0
- 94124 Opérateurs de machines à travailler le bois / Woodworking machine operators - set up, program and run machines that make wood parts - DEP 5362 / 5862
- 72100 Machinistes et vérificateurs d'usinage et d'outillage / Machinists and machining & tooling inspectors - includes CNC machinists; same principles, on metal - DEP Usinage 5371 / Machining 5871, ASP Usinage sur machines-outils à commande numérique 5224 / 5724, AEP Opérations sur machines-outils à commande numérique 4214
- 94106 Opérateurs de machines d'usinage / Machining tool operators - DEP 5371 / 5871, ASP 5224 / 5724
- 22301 (as above) - program numerically controlled machines - DEC 241A0
Soldering (title "Métiers liés à la soudure électronique" / "Jobs related to electronics soldering")
- 94201 Assembleurs et vérificateurs de matériel électronique / Electronics assemblers and testers - DEP Montage de câbles et de circuits 5384 / Cable and Circuit Assembly 5884
- 22311 Électroniciens d'entretien / Electronic maintenance technicians - DEP Réparation et service en électronique 5377
- 22310 Technologues et techniciens en génie électronique et électrique / Electrical and electronics engineering technologists and technicians - DEC Technologie du génie électrique : automatisation et contrôle 243D0, DEC Technologie du génie électrique : électronique programmable 243G0
Names on the French pages use the full form of Service Québec (masculine and feminine).

## Tasks
1. `scripts/check-site.mjs` `checkJobs`, run it, see it fail (no section yet).
2. French sections in the guides (check passes for fr). 3. English sections (check passes).
4. `.jobs-table` styles; screenshots on computer and phone.
5. AGENTS.md, TESTING.md, backlog.

## Test plan
- `checkJobs` (in `check-site.mjs pages`, no network): each listed guide has the section in fr and en, before
  "Pour aller plus loin" / its English twin; the exact expected codes in order; 4 filled cells per row; links open in a new tab with `rel`; each code equals the code at the start of its
  quebec.ca link; fr links go to the French pages, en links to the English ones; same codes, same order in fr
  and en; one code has the same name and link in every guide of a language.
- `links`: each guide's built `.md` holds the heading and every expected code.
- Existing: links, `astro check`, `kit shots --check` on every guide (phone: nothing wider than the screen).
- One time by hand, not in the tests (they never use the internet): for every link (fr, en), the page answers 200 and holds the code, the job
  name, and each program's code.

## Try it
1. Open the CNC guide, click "Métiers liés à cette machine" in "Sur cette page": a table of 5 jobs with CNP codes. (auto: checkJobs)
2. Click "Ébénistes": its Service Québec page opens in a new tab, with 72311 in the address.
3. Same guide on a phone: each job is a small block, nothing sticks out at the side. (auto: browser check)
4. Switch to English: the same jobs, same codes. (auto: checkJobs)

## Acceptance checks
- [x] Every guide has the section in fr and en, same codes - `checkJobs` in `check-site.mjs pages`: ok; it failed before the sections existed
- [x] Every quebec.ca link opens (200, no error page) - one-time script, 2026-12-29: 40 pages, 0 problems
- [x] Every code, name and program is on the matching Service Québec page - same script: 42 rows, 0 problems. Entries without a program code (CQP Enseigniste, baccalauréat, on-the-job training) read by eye
- [x] The tables read well on a computer (light) and a phone (dark) - `.kit/shots/jobs-*.png`; printed page: `.kit/shots/print-laser-24.png`
- [x] "Copier la page" text contains the table - `check-site.mjs links` (built .md files): ok
- [x] `scripts/test.sh` passes - `kit test` on the final version: "All checks passed", 28 page views

## Team check
- Architect + QA: the soldering guide's exact section list in `check-site.mjs` must include the new heading.
- QA: the test lists the exact codes per guide; the `.md` version is tested; the web check compares content, not only 200.
- Architect: labels on phones (hidden header), links written as `<a>`, plastic moulding (94111) dropped: weak link.
- Product: CQP explained, every program has its name and code.

## Review
- Code review (medium): no bug; 2 small gaps in the tests, both fixed (number of programs compared between fr and
  en; the soldering title accepted only in the soldering guide). Each new check was seen failing on a broken page.
- Found while checking the links: Service Québec's English page for 3D printing technicians (22302.010) shows an error;
  the English guide links to the French page and says so.
- The CQP Enseigniste page gives no CNP code: it is placed under 94219 because that group lists "fabricant d'enseignes".

## Homelab docs
none

## Implementation notes
Plain, friendly words. Don't touch the safety sheets. Keep the CNC guide honest: wood only at the FabLab.
