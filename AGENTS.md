# AGENTS.md - rules for every AI working on this project

Read by AI agents working on this project. Keep it short and true.

## What this project is
The documentation website of the PAE FabLab (atelier RoboTic): how to use each machine
(CNC, laser engraver, vinyl cutter, 3D printers, soldering station). Built with Astro + Starlight. Written in
French first (default language), with an English translation of every page.
This project IS the docs website: there is no separate `docs/` folder.
Internet-facing: no - the public copy on GitHub Pages is static pages built from `main` (no server,
no logins, no forms); nothing in this container is reachable from the internet. Anything in a page is public.

## Where things are
- `src/content/docs/fr/` - French pages (the reference version); `index.mdx` is the homepage
- `src/content/docs/en/` - English translation: same file names as `fr/`
- `src/content/docs/*/guides/` - one guide per machine
- `src/content/docs/*/projets/` - one page per FabLab project (e.g. MILA)
- `src/content/docs/*/ressources/logiciels.md` - software and websites used at the FabLab (tables by task,
  "Pour bien commencer" first); menu group "Ressources", card on the homepage
- `scripts/software-hero.mjs` - makes that card's picture (wall of logos, `img/accueil/logiciels.webp`)
  from `src/assets/logos/`. Logo added or changed: update its list, run `node scripts/software-hero.mjs`
- `src/assets/` - logos and guide images (`img/<guide>/`); `public/pdf/` - machine manuals
- `astro.config.mjs` - site settings, languages, sidebar (menu labels in fr + en)
- `src/components/MachineCard.astro` - homepage card with a picture (machines, projects, shop);
  `level="beginner"` / `"advanced"` adds a Débutant / Avancé badge after the description, Flowbite pill style (3D, laser, vinyl, soldering: beginner; CNC: advanced)
- Machine order everywhere (menu, homepage cards): 3D printing, laser, vinyl, CNC, soldering
- Homepage FAQ: last section of `index.mdx`, `<Faq>` (`src/components/Faq.astro`) holding
  `<details><summary>Question</summary>` + Markdown answer; same questions in fr and en
- `src/content/docs/*/credits-photos.md` - photo credits, one table per page; not in the menu,
  linked from every page's footer (`src/components/Footer.astro`). New picture: add its credit there
- `src/styles/custom.css` - site styles added to Starlight (external-link icon in the menu)
- `src/components/`, `src/diagrams/`, `src/version.mjs`, `src/scripts/` - agent kit docs
  features (version badge, shown in the footer here, not in the top bar; diagrams, zoom for diagrams and guide pictures: a picture opens
  full screen when clicked, except in links; add `data-zoom="off"` to keep one from opening).
  Files marked "agent-kit: managed" are updated by `kit docs upgrade`
- Also from the kit: `src/components/TableOfContents.astro` ("Sur cette page" style: grey line, accent bar
  on the current section, hover bar) and `src/image-tools/` (`images()` in astro.config.mjs: the build also
  checks the pictures; this site keeps its own `image:` settings, `npm run images` and scripts/check-images.mjs).
  The kit files `src/scripts/page-markdown.mjs` and `print-pictures.mjs` are unused here (own PageActions)
- `src/components/illustrations/` - the soldering guide's two pictures (facts and drawing in the `.ts`, tested by
  `tests/soldering.test.mjs`), built on the kit's `src/illustrations/` (managed, don't edit). New one: illustration
  skill; add its name to both patterns in `src/pages/[...slug].md.ts`. `scripts/illustration-proxy.mjs`: the test's
  stand-in that sends `/` to the homepage, so the kit's check measures the pictures' JavaScript only
- `src/components/TocIllustrations.astro` - the small "click" icon in "Sur cette page" for the sections with an
  interactive illustration, and the small briefcase for the jobs section (guides only; both found automatically). Illustration added, moved or its section renamed:
  update the expected list in `scripts/check-toc-icons.mjs`
- `public/redirect.js` - sends `/pae-docs/` to `/pae-docs/fr/`
- `public/sidebar-open.js` - keeps the side menu groups always open (no folding)
- Each guide ends with a printable "Fiche de sécurité" (`<div class="safety-sheet">`, styles in
  `custom.css`); its button prints only the sheet on one A4 page (`public/print.js`).
- Each guide has a jobs table, "Les métiers liés à cette machine" (`<div class="jobs-table">`, right before "Pour aller
  plus loin"): job, CNP code, link with the machine, example programs. Jobs and most programs come from Service Québec's pages
  ("Explorer des métiers et des professions", quebec.ca; the English pages have the English-language program and its code
  when it is offered around Longueuil, else the French one);
  a few link to a paid apprenticeship (PAMT, quebec.ca) or to a college program: check on the college's own site that it is
  still offered before adding it, and add its link to `JOBS_PROGRAMS` (new site: `PROGRAM_HOSTS`) in `scripts/check-site.mjs`. Job added,
  removed or moved: same change in fr and en, and in `JOBS` in `scripts/check-site.mjs`. New guide: add its list there.
  The note at the end of the section is one paragraph, the same everywhere (`JOBS_NOTE` in the same file)
- Between that table and the note: "Où suivre ces formations près de Longueuil" (`<div class="training-table">`): each DEP / DVS
  of the jobs table and the centres that offer it, closest first (Longueuil, Montérégie, then Montréal / Laval). Links go to
  AdmissionFP (`admissionfp.com/organismes-scolaires/cfp/<centre>/dep/<code>/groupes`, `?langue=en` in English). List only what
  has a group there (not RAC only), never from memory. Last checked: December 2026; check it again once a year and change the
  date in the 10 pages. Lists: `CENTRES`, `PROGRAMS`, `TRAINING`, `NOT_OFFERED` in `scripts/check-site.mjs`; same change in fr and en
- Guide page actions, right of each guide's title (`src/components/PageActions.astro`, via
  `PageTitle.astro`): "Copier la page" (Markdown) + menu: copy, print (whole guide,
  `public/print.js`), open in ChatGPT / Claude (public .md address).
  The .md files are made at build time by `src/pages/[...slug].md.ts` (guides only)
- `scripts/test.sh`, `scripts/check-site.mjs` - the tests
- Code map: none. Feature plans: `specs/`

## How to run the tests
Run `scripts/test.sh` from the project root. It must pass before anything is merged.
It checks that every French page has an English twin (and the reverse), checks the pictures
(`scripts/check-images.mjs`, see "Adding a picture"), runs `astro check`, builds the site
into `.kit/test-build/` (never into `dist/`, which the live preview serves), checks that
every internal link and image in the built site points to a real file, and opens the homepages
and the guides in a browser, on a computer and a phone (`kit shots --check`: no error, nothing
wider than a phone), and at the same time runs `kit docs illustrations check` on the soldering guide and
`scripts/check-toc-icons.mjs` (the icons in "Sur cette page"). The browser
checks serve the test build on the work copy's own ports (`KIT_PORT_BASE` + 1 and + 2, given by `kit test`).
Review rules: `REVIEW.md`. Test checklist for the owner: `TESTING.md` (not on the public site).
How tests stay safe: the site has no database, no settings and no outside services; the
build only writes inside `.kit/`.
Each /feature adds checks for what it builds when it makes sense.

## Writing pages
- Every page change is made in BOTH languages: French in `fr/`, English in `en/`.
- New guide: add the page in both folders AND a sidebar entry (fr + en labels) in
  `astro.config.mjs`.
- Internal links include the base and language: `/pae-docs/fr/guides/...`.
- There is no changelog page (the owner removed it): don't add one back.
- Plain, friendly language for FabLab members, not developers.

## Adding a picture
- Put it in `src/assets/img/<guide>/` (never in `public/`: Astro only optimises `src/`), use
  it in the page (`![...](../../../../assets/img/...)`), and credit it in `credits-photos.md`.
- Originals: at most 2000 px on the longest side and 500 KB (SVG: 200 KB), no duplicates, no
  unused files (rules in `scripts/images.mjs`). Run `npm run images`: it resizes, converts
  heavy pictures to WebP and updates the pages' references. The tests check the rules.
- At build time Astro makes WebP files in several widths (`image` in `astro.config.mjs`).

## How to preview a work copy
For screenshots (`kit shots`) of a change, from the work copy, on a preview port (`kit ports`,
BASE+50..99):
```bash
P=<preview port>
npx --no-install astro build --outDir "$PWD/.kit/preview-build" > .kit/preview-build.log 2>&1
node_modules/.bin/astro preview --ignore-lock --outDir "$PWD/.kit/preview-build" --host 127.0.0.1 --port $P > .kit/preview.log 2>&1 &
kit shots http://127.0.0.1:$P/pae-docs/fr/<page>/ http://127.0.0.1:$P/pae-docs/en/<page>/
kill %1; rm -rf .kit/preview-build
```
Addresses need the base and the language (`/pae-docs/fr/...`). A work copy borrows the real
project's `node_modules` (`scripts/test.sh` links it).

## Safety rules (never break these)
- No database. Nothing to connect to.
- Never run these (they publish the site on the internet):
  - `git push` - GitHub Actions (`.github/workflows/deploy.yml`) then deploys the site to
    GitHub Pages (https://fablab-pae.github.io/pae-docs/). Pushing only with the owner's OK.
- Never read, print or edit `.env` (there is none today). Work copies get a safe `.env`
  made from `.env.workcopy`.
- Never install packages without the owner's OK. If you need one, say so.
- Don't commit, push or change branches directly: kit commands handle saving and merging.

## How the app runs for real
- Local preview: systemd service `pae-docs-preview` runs `astro preview` on port 4322 and
  serves the last build in `dist/`: http://10.10.10.248:4322/pae-docs/fr/
- Public site: GitHub Pages, built by GitHub Actions on each push to `main`.
  `kit features` shows a merged feature as "Merged, to publish" until that push (`.agentkit`: `PUBLISH=push`).
- After a merge, `kit merge` rebuilds `dist/` (`.agentkit` sets `DOCS_DIR=.`), so the local
  preview shows the change right away. No restart needed. Manual rebuild: `kit docs build`.

## Applying database changes
Not applicable: there is no database.

## Conventions
- Astro 7, Starlight 0.42, Node 24. Pages in Markdown (`.md`) or MDX (`.mdx` when using
  Starlight components such as `Card`).
- Keep the existing style of the guides: short sections, numbered steps, screenshots.

## Specialist delegation (`consult`, opt-in only)
- External API calls (`consult`) are off by default. Only run `consult` when the
  owner explicitly requests a delegation (`--authorized-once`) or enables a
  session scope (`consult scope enable ...`).
- Tasks: `consult review | investigate | tests | compare | ask` (supports
  `--provider anthropic|openai|gemini`, `--model <name>`, `--diff`, `--spec`,
  `--file path[:start-end]`, `--test-log`, `--question "..."`).
- External models are read-only advisors. Critically verify their suggestions
  against this file and the codebase, and validate any changes with `scripts/test.sh`.
  If a provider is unavailable, report the failure in one line and continue without it.
