#!/usr/bin/env node
// Site checks used by scripts/test.sh (no dependencies).
//   node scripts/check-site.mjs pages          -> every fr/ page has an en/ twin, and the reverse;
//                                                 every page has a description; no unfinished guide;
//                                                 every guide has its safety sheet; the photo
//                                                 credits page exists (not on the homepage); the
//                                                 homepage rules are a plain section; the
//                                                 homepage ends with its FAQ (fr = en); the
//                                                 soldering guide has its sections, equipment
//                                                 and figures in both languages; every guide has
//                                                 its jobs table (CNP codes), same in fr and en, and
//                                                 under it the training centres of its programs
//   node scripts/check-site.mjs links <dist>   -> every internal link/image in the built site exists;
//                                                 every page has the footer's photo credits link;
//                                                 guide pages (only) have the page actions menu and
//                                                 a .md version; the docs
//                                                 version is in the footer; homepage level badges;
//                                                 every picture has a srcset (several widths);
//                                                 the theme switch is one icon button
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, extname, sep, dirname } from 'node:path';

const BASE = '/pae-docs'; // `base` in astro.config.mjs
const DOCS = 'src/content/docs';
const LANGS = ['fr', 'en'];
// The "guide being written" notice of an unfinished guide
const UNFINISHED = ['La rédaction de ce guide est actuellement en cours', 'This guide is currently being written'];

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)],
  );
}

function checkPages() {
  // Page name without extension, so fr/index.mdx matches en/index.mdx
  const pages = Object.fromEntries(
    LANGS.map((l) => [
      l,
      new Set(walk(join(DOCS, l)).filter((f) => /\.mdx?$/.test(f)).map((f) => relative(join(DOCS, l), f).replace(/\.mdx?$/, ''))),
    ]),
  );
  const problems = [];
  for (const a of LANGS) for (const b of LANGS) {
    if (a === b) continue;
    for (const p of pages[a]) if (!pages[b].has(p)) problems.push(`${a}/${p} has no ${b}/ version`);
  }
  // No box pushed outside the screen with a negative screen-size offset (e.g. inset-inline:
  // -100vmax): clipping hides it but the page still scrolls sideways on phones. Use a
  // box-shadow for full-width bands instead.
  const styleFiles = [...walk('src/styles'), ...walk('src/components')].filter((f) => /\.(css|astro)$/.test(f));
  for (const f of styleFiles) {
    const css = readFileSync(f, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
    const m = css.match(/(?:^|[\s;{])((?:inset(?:-inline|-block)?(?:-start|-end)?|left|right|margin-inline(?:-start|-end)?|margin-left|margin-right)\s*:[^;}]*-\s*\d+(?:\.\d+)?(?:vw|vmax))/m);
    if (m) problems.push(`${f}: "${m[1].trim()}" pushes a box outside the screen (sideways scrolling on phones)`);
  }
  // The site has no changelog page any more (the owner asked to remove it)
  for (const l of LANGS) if (pages[l].has('changelog')) problems.push(`${l}/changelog should not exist (the changelog was removed)`);
  // Photo credits live on their own page (linked from every page's footer), not on the homepage
  for (const l of LANGS) {
    if (!pages[l].has('credits-photos')) problems.push(`${l}/credits-photos (photo credits page) is missing`);
    if (/<small>(Crédits photos|Photo credits)/.test(readFileSync(join(DOCS, l, 'index.mdx'), 'utf8'))) {
      problems.push(`${l}/index.mdx still has the photo credits line (they are on credits-photos now)`);
    }
    // The homepage ends with its FAQ (src/components/Faq.astro); same questions count in fr and en
    const faqCount = (text) => text.match(/<summary>/g)?.length ?? 0;
    if (!/<Faq>[\s\S]*<\/Faq>\s*$/.test(readFileSync(join(DOCS, l, 'index.mdx'), 'utf8'))) {
      problems.push(`${l}/index.mdx: the FAQ (<Faq>) should end the homepage`);
    }
    if (l !== 'fr' && faqCount(readFileSync(join(DOCS, l, 'index.mdx'), 'utf8')) !== faqCount(readFileSync(join(DOCS, 'fr', 'index.mdx'), 'utf8'))) {
      problems.push(`${l}/index.mdx: the FAQ does not have the same number of questions as fr/index.mdx`);
    }
    // The homepage's "before using a machine" rules: a plain section, not in a box (owner's choice)
    const home = readFileSync(join(DOCS, l, 'index.mdx'), 'utf8');
    if (!/^## (Avant d'utiliser une machine|Before using a machine)$/m.test(home) || home.includes(':::')) {
      problems.push(`${l}/index.mdx: the "before using a machine" rules should be a plain ## section, not a box`);
    }
  }
  // Every page has a description (shown in search results), and no guide is left unfinished
  for (const l of LANGS) {
    for (const f of walk(join(DOCS, l)).filter((f) => /\.mdx?$/.test(f))) {
      const text = readFileSync(f, 'utf8');
      const front = text.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '';
      if (!/^description:\s*\S/m.test(front)) problems.push(`${relative(DOCS, f)} has no description`);
      if (f.includes(`${l}/guides/`) && UNFINISHED.some((u) => text.includes(u))) {
        problems.push(`${relative(DOCS, f)} still says the guide is being written`);
      }
      // Every guide ends with its printable safety sheet (public/print.js)
      if (f.includes(`${l}/guides/`) && !(text.includes('class="safety-sheet"') && text.includes('data-print-sheet'))) {
        problems.push(`${relative(DOCS, f)} has no safety sheet with a print button`);
      }
    }
  }
  return [...problems, ...checkSoldering(), ...checkJobs(), ...checkTraining()];
}

// The soldering guide: same sections in both languages, the equipment the owner asked for, and the
// figures of the station's official manual (public/pdf/geeboon-tc22.pdf) and of the solder
function checkSoldering() {
  const problems = [];
  const expected = {
    fr: {
      sections: ['Sécurité personnelle', 'Référence matérielle', 'Matériel nécessaire', 'Processus de travail', '1. ', '2. ', '3. ', '4. ', '5. ', '6. ', '7. ', '8. ', 'Les métiers liés à la soudure électronique', 'Pour aller plus loin', 'Fiche de sécurité'],
      equipment: ['Tapis de soudure', 'Extracteur de fumée', 'Troisième main', 'Étain 60/40', 'Lunettes de protection'],
    },
    en: {
      sections: ['Personal safety', 'Hardware reference', 'Equipment needed', 'Workflow', '1. ', '2. ', '3. ', '4. ', '5. ', '6. ', '7. ', '8. ', 'Jobs related to electronics soldering', 'Going further', 'Safety sheet'],
      equipment: ['soldering mat', 'Fume extractor', 'Helping hands', '60/40 solder', 'Safety glasses'],
    },
  };
  for (const l of LANGS) {
    const name = `${l}/guides/soudure-electronique.mdx`;
    const text = readFileSync(join(DOCS, name), 'utf8');
    const { sections, equipment } = expected[l];
    const found = [...text.matchAll(/^## (.+)$/gm)].map((m) => m[1]);
    if (found.length !== sections.length || !sections.every((s, i) => found[i].startsWith(s))) {
      problems.push(`${name}: sections should be ${sections.join(' | ')}; found ${found.join(' | ')}`);
    }
    const list = text.split(`\n## ${sections[2]}\n`)[1]?.split('\n## ')[0] ?? '';
    for (const e of equipment) if (!list.includes(`**${e}**`)) problems.push(`${name}: "${e}" is not in the equipment list`);
    const station = text.split(/^## 2\. .+$/m)[1]?.split('\n## ')[0] ?? '';
    for (const f of ['350 °C', '5 °C', '160 °C', '10 minutes']) {
      if (!new RegExp(`(?<!\\d)${f}`).test(station)) problems.push(`${name}: "${f}" is missing from section 2 (the station)`);
    }
  }
  return problems;
}

// Each guide's jobs table: the expected CNP codes (Classification nationale des professions), in order.
// Job added or removed in a guide: change the list here too.
const JOBS = {
  'impression-3d': ['22302', '22212', '22301', '22211'],
  'gravure-laser': ['52120', '94105', '94219'],
  'decoupe-vinyle': ['52111', '94219', '52120', '94150'],
  'cnc-machine': ['94124', '72100', '94106', '22302'],
  'soudure-electronique': ['94201', '22311', '22310'],
};
const jobsHeading = (l, guide) => (guide === 'soudure-electronique'
  ? { fr: 'Les métiers liés à la soudure électronique', en: 'Jobs related to electronics soldering' }
  : { fr: 'Les métiers liés à cette machine', en: 'Jobs related to this machine' })[l];
// The note under the table: this paragraph only (owner's words)
const JOBS_NOTE = {
  fr: ":::note[Bon à savoir]\nCe guide est une première découverte : il ne remplace pas une formation. La liste donne des exemples, il existe d'autres métiers et d'autres formations. Cliquez sur un métier pour lire sa fiche complète.\n:::",
  en: ':::note[Good to know]\nThis guide is a first step: it does not replace a training program. The list gives examples, there are other jobs and other programs. Click a job to read its full page.\n:::',
};
const JOBS_NEXT = { fr: ['Pour aller plus loin'], en: ['To go further', 'Going further'] };
const JOBS_URL = {
  fr: 'https://www.quebec.ca/emploi/informer-metier-profession/explorer-metiers-professions/',
  en: 'https://www.quebec.ca/en/employment/learn-trade-occupation/exploring-trades-occupations/',
};
// The sites a jobs table may link to: Service Québec, and in the programs cell the colleges of the examples
const JOBS_HOSTS = ['www.quebec.ca'];
const PROGRAM_HOSTS = [...JOBS_HOSTS, 'www.collegeahuntsic.qc.ca', 'www.ena.ca'];
// Certificate pages of the trades learned in a paid workplace apprenticeship (PAMT)
const PAMT_URL = 'https://www.quebec.ca/emploi/perfectionner/gagner-experience/obtenir-certificat-metier-non-reglemente/certificat-qualification-professionnelle/';
const ENA_URL = 'https://www.ena.ca/formation-adultes/';
// The links of each job's programs cell, the same in fr and en (a job not listed here has none)
const JOBS_PROGRAMS = {
  'impression-3d 22212': ['https://www.collegeahuntsic.qc.ca/formation-continue/aec-intensives/dessin-specialise-en-genie-civil', `${ENA_URL}formations-courtes/catia-v5`],
  'gravure-laser 94105': [`${PAMT_URL}operateur-regleur-machines-tolerie`],
  'decoupe-vinyle 94219': [`${PAMT_URL}enseigniste`],
  'decoupe-vinyle 94150': [`${PAMT_URL}technicienne-technicien-impression-numerique`, `${PAMT_URL}pressiere-pressier-presse-serigraphique`],
  'cnc-machine 72100': [`${ENA_URL}formations-courtes/catia-v5`, `${PAMT_URL}machiniste-machine-outil-commande-numerique`],
  'soudure-electronique 94201': [`${PAMT_URL}assembleuse-assembleur-electronique`],
  'soudure-electronique 22310': [`${ENA_URL}attestations-etudes-collegiales/robotique-industrielle`],
};
const PAMT_LABEL = { fr: 'PAMT : ', en: 'PAMT: ' };
// Said above the table of every guide that has a PAMT entry
const PAMT_INTRO = {
  fr: "Le **PAMT** (Programme d'apprentissage en milieu de travail) permet d'apprendre un métier en entreprise, en étant payé, et mène à un certificat reconnu.",
  en: 'The **PAMT** (Workplace Apprenticeship Program) lets you learn a trade on the job, with a salary, and leads to a recognized certificate.',
};

// Jobs section of every guide (fr and en): right before "Pour aller plus loin", the expected codes, no
// empty cell, links to the job's Service Québec page in a new tab, one name and link per code, as many
// programs per job in fr and en, the expected program links (JOBS_PROGRAMS)
function checkJobs() {
  const problems = [];
  const programs = {}; // guide and code -> number of programs, the same in fr and en
  for (const l of LANGS) {
    const seen = {}; // code -> name and link, the same in every guide
    for (const f of walk(join(DOCS, l, 'guides'))) {
      const name = relative(DOCS, f);
      const guide = relative(join(DOCS, l, 'guides'), f).replace(/\.mdx?$/, '');
      const codes = JOBS[guide];
      if (!codes) { problems.push(`${name}: no expected jobs for this guide (JOBS in scripts/check-site.mjs)`); continue; }
      const sections = readFileSync(f, 'utf8').split(/^## /m).slice(1).map((s) => [s.split('\n')[0], s]);
      const at = sections.findIndex(([title]) => title === jobsHeading(l, guide));
      if (at < 0) { problems.push(`${name}: no jobs section (CNP codes)`); continue; }
      if (!JOBS_NEXT[l].includes(sections[at + 1]?.[0])) problems.push(`${name}: the jobs section should be right before "${JOBS_NEXT[l][0]}"`);
      const table = sections[at][1].match(/<div class="jobs-table">\n\n([\s\S]*?)\n\n<\/div>/)?.[1] ?? '';
      if (sections[at][1].split('</div>').at(-1).trim() !== JOBS_NOTE[l]) problems.push(`${name}: the note under the jobs table should be only JOBS_NOTE, at the end of the section`);
      if (sections[at][1].includes(PAMT_URL) !== sections[at][1].split('<div')[0].includes(PAMT_INTRO[l])) problems.push(`${name}: what PAMT means should be said above the table, only when the table has a PAMT`);
      const rows = table.split('\n').slice(2).map((row) => row.split('|').slice(1, -1).map((c) => c.trim()));
      if (rows.map((r) => r[1]).join(' ') !== codes.join(' ')) problems.push(`${name}: jobs should be ${codes.join(' ')}; found ${rows.map((r) => r[1]).join(' ')}`);
      for (const [job = '', code, ...rest] of rows) {
        if (rest.length !== 2 || rest.some((c) => !c)) problems.push(`${name}: job ${code} should have 4 filled cells`);
        for (const [text = '', hosts] of [[job, JOBS_HOSTS], [rest[0], JOBS_HOSTS], [rest[1], PROGRAM_HOSTS]]) {
          for (const [tag, href] of text.matchAll(/<a\b(?: href="([^"]*)")?[^>]*>/g)) {
            const ok = hosts.some((host) => href?.startsWith(`https://${host}/`)) && tag.endsWith(' target="_blank" rel="noopener noreferrer">');
            if (!ok) problems.push(`${name}: job ${code} has an empty or wrong link: ${tag}`);
          }
        }
        const entries = (rest[1] ?? '').split('<br />');
        const links = [...(rest[1] ?? '').matchAll(/<a href="([^"]*)"/g)].map((m) => m[1]);
        const expected = JOBS_PROGRAMS[`${guide} ${code}`] ?? [];
        if (links.join(' ') !== expected.join(' ')) problems.push(`${name}: job ${code}: program links should be [${expected.join(' ')}]; found [${links.join(' ')}]`);
        for (const entry of entries.filter((e) => e.includes(PAMT_URL))) {
          if (!entry.startsWith(`${PAMT_LABEL[l]}<a `)) problems.push(`${name}: job ${code}: a PAMT entry should start with "${PAMT_LABEL[l]}"`);
        }
        const url = job.match(/^<a href="([^"]+)" target="_blank" rel="noopener noreferrer">[^<]+<\/a>$/)?.[1] ?? '';
        if (!url.startsWith(`${JOBS_URL[l]}${code}-`)) problems.push(`${name}: job ${code} should link to its Service Québec page, in a new tab`);
        const count = entries.length;
        if ((programs[`${guide} ${code}`] ??= count) !== count) problems.push(`${name}: job ${code} does not have the same number of programs as in ${LANGS[0]}`);
        if ((seen[code] ??= job) !== job) problems.push(`${name}: job ${code} has another name or link in another guide`);
      }
    }
  }
  return problems;
}

// The part under each jobs table: where to take its vocational programs (DEP / DVS) near Longueuil.
// Each program's centres, closest first: [centre's number on AdmissionFP, name, city, what it is limited to]. Checked on AdmissionFP
// (the registration site) in December 2026: a program or a centre is listed only when it takes registrations there.
const CENTRES = {
  pierreDupuy: [864490, 'CFP Pierre-Dupuy', 'Longueuil'],
  metiers: [863460, 'École professionnelle des métiers', 'Saint-Jean-sur-Richelieu'],
  saintHyacinthe: [862423, 'École professionnelle de Saint-Hyacinthe', 'Saint-Hyacinthe'],
  gariepy: [861430, 'Centre Bernard-Gariépy', 'Sorel-Tracy'],
  crif: [866470, 'CRIF', 'Granby', { fr: 'produits du bois', en: 'wood products' }],
  cimme: [763413, 'CIMME', 'Montréal, LaSalle'],
  sudOuest: [762414, 'École des métiers du Sud-Ouest-de-Montréal', 'Montréal'],
  aerospatiale: [762494, "École des métiers de l'aérospatiale de Montréal", 'Montréal'],
  vinci: [763405, 'CFP Léonard-De Vinci', 'Montréal, Saint-Laurent'],
  laval: [831410, 'École des métiers spécialisés de Laval', 'Laval'],
  rosemount: [887405, 'Rosemount Technology Centre', 'Montréal'],
};
const PROGRAMS = {
  5344: ['pierreDupuy', 'gariepy'],
  5225: ['sudOuest', 'cimme', 'metiers'],
  5371: ['pierreDupuy', 'aerospatiale', 'metiers', 'saintHyacinthe', 'gariepy'],
  5362: ['crif', 'gariepy'],
  5244: ['aerospatiale'],
  5384: ['aerospatiale'],
  5377: ['vinci', 'laval'],
  5813: ['rosemount'], // these three are taught in English
  5844: ['rosemount'],
  5871: ['rosemount'],
};
const TRAINING = {
  'impression-3d': [5225],
  'gravure-laser': [5344, 5244, 5362],
  'decoupe-vinyle': [5344, 5362, 5813],
  'cnc-machine': [5371, 5362],
  'soudure-electronique': [5384, 5377],
};
// Programs that also exist in English near Longueuil: on the English pages, a row before the French one
const ENGLISH_PROGRAMS = { 5344: 5844, 5371: 5871 };
// Not offered any more (or, in English, not around here): never in a guide
const NOT_OFFERED = [5224, 5724, 4214, 4714, 5313, 5725, 5744, 5862, 5884];
const TRAINING_HEADING = { fr: 'Où suivre ces formations près de Longueuil', en: 'Where to take these programs near Longueuil' };
const APPRENTICE_URL = {
  fr: 'https://www.quebec.ca/emploi/perfectionner/gagner-experience/obtenir-certificat-metier-non-reglemente/apprentissage-milieu-travail/devenir-apprenti',
  en: 'https://www.quebec.ca/en/employment/on-the-job-training/gaining-experience/obtaining-certificate-non-regulated-trade/workplace-apprenticeship/becoming-apprentice',
};
const trainingCodes = (l, guide) => (TRAINING[guide] ?? []).flatMap((c) => (l === 'en' && ENGLISH_PROGRAMS[c] ? [ENGLISH_PROGRAMS[c], c] : [c]));
const centreUrl = (l, id, code) => `https://www.admissionfp.com/organismes-scolaires/cfp/${id}/dep/${code}/groupes${l === 'en' ? '?langue=en' : ''}`;

function checkTraining() {
  const problems = [];
  for (const l of LANGS) for (const guide of Object.keys(JOBS)) {
    const file = ['.mdx', '.md'].map((e) => join(DOCS, l, 'guides', guide + e)).find(exists);
    if (!file) { problems.push(`${l}/guides/${guide}: guide not found`); continue; }
    const name = relative(DOCS, file);
    const text = readFileSync(file, 'utf8');
    for (const code of NOT_OFFERED) if (text.includes(`(${code})`)) problems.push(`${name}: program ${code} is not offered any more`);
    const section = text.split(/^## /m).find((s) => s.split('\n')[0] === jobsHeading(l, guide)) ?? '';
    const [, jobs = '', intro, table] = section.match(/<div class="jobs-table">\n\n([\s\S]*?)\n\n<\/div>\n\n### ([\s\S]*?)\n\n<div class="training-table">\n\n([\s\S]*?)\n\n<\/div>\n\n:::note/) ?? [];
    if (!table) { problems.push(`${name}: no "${TRAINING_HEADING[l]}" part between the jobs table and the note`); continue; }
    if (intro.split('\n')[0] !== TRAINING_HEADING[l]) problems.push(`${name}: the part under the jobs table should be called "${TRAINING_HEADING[l]}"`);
    if (jobs.includes(PAMT_URL) !== intro.includes(`<a href="${APPRENTICE_URL[l]}" target="_blank" rel="noopener noreferrer">`)) {
      problems.push(`${name}: how to start a PAMT (link to Québec.ca) should be said exactly when the jobs table has a PAMT`);
    }
    const codes = trainingCodes(l, guide);
    const rows = table.split('\n').slice(2).map((row) => row.split('|').slice(1, -1).map((c) => c.trim()));
    const found = rows.map((r) => r[0].match(/\((\d{4})\)/)?.[1]);
    if (found.join(' ') !== codes.join(' ')) problems.push(`${name}: training programs should be ${codes.join(' ')}; found ${found.join(' ')}`);
    // Every DEP / DVS of the jobs table has its row, and the reverse
    const named = new Set([...jobs.matchAll(/(?:DEP|DVS) [^|<]*?\((\d{4})\)/g)].map((m) => Number(m[1])));
    for (const c of named) if (!codes.includes(c)) problems.push(`${name}: program ${c} of the jobs table has no training centre`);
    for (const c of codes) if (!named.has(c) && !(l === 'en' && named.has(ENGLISH_PROGRAMS[c]))) problems.push(`${name}: program ${c} is not in the jobs table`);
    rows.forEach(([, centres = ''], i) => {
      const expected = (PROGRAMS[found[i]] ?? []).map((key) => {
        const [id, centre, city, only] = CENTRES[key];
        return `<a href="${centreUrl(l, id, found[i])}" target="_blank" rel="noopener noreferrer">${centre}</a> (${city}${only ? `, ${only[l]}` : ''})`;
      });
      if (centres !== expected.join('<br />')) {
        problems.push(`${name}: program ${found[i]}: wrong centre, link or order: ${centres}`);
      }
    });
  }
  return problems;
}

function exists(file) {
  try { return statSync(file).isFile(); } catch { return false; }
}

function checkLinks(dist) {
  const problems = [];
  const attr = /\s(?:href|src)=["']([^"']+)["']/g;
  for (const file of walk(dist).filter((f) => extname(f) === '.html')) {
    const html = readFileSync(file, 'utf8');
    // Every page has the footer link to its language's photo credits page (src/components/Footer.astro)
    const lang = relative(dist, file).split(/[\\/]/)[0];
    if (LANGS.includes(lang) && !html.includes(`href="${BASE}/${lang}/credits-photos/"`)) {
      problems.push(`${relative(dist, file)}: no "photo credits" link in the footer`);
    }
    // Every built raster picture comes in several widths (image.layout in astro.config.mjs)
    for (const [img] of html.matchAll(/<img\s[^>]*src="[^"]*\/_astro\/[^"]+\.(?:webp|png|jpe?g|avif)"[^>]*>/g)) {
      if (!img.includes('srcset=')) problems.push(`${relative(dist, file)}: picture without srcset: ${img.slice(0, 120)}`);
    }
    // Light / dark: one icon button (src/components/ThemeSelect.astro), not Starlight's drop-down
    if (LANGS.includes(lang) && (!html.includes('<site-theme-toggle') || html.includes('<starlight-theme-select'))) {
      problems.push(`${relative(dist, file)}: the light / dark switch should be the icon button`);
    }
    // Every page's footer has the copyright line
    if (LANGS.includes(lang) && !/© \d{4} Place à l’emploi\.|© \d{4} Place à l'emploi\./.test(html)) {
      problems.push(`${relative(dist, file)}: no copyright line in the footer`);
    }
    // The docs version is in the footer (not next to the site title any more)
    if (LANGS.includes(lang) && (!html.includes('class="docs-version') || html.includes('title-with-version'))) {
      problems.push(`${relative(dist, file)}: the docs version should be in the footer only`);
    }
    // Homepages: level badges on the machine cards: 4 beginner (3D, laser, vinyl, soldering), 1 advanced (CNC)
    if (LANGS.some((l) => relative(dist, file) === join(l, 'index.html'))) {
      const beginner = html.match(/data-level="beginner"/g)?.length ?? 0;
      const advanced = html.match(/data-level="advanced"/g)?.length ?? 0;
      if (beginner !== 4 || advanced !== 1) {
        problems.push(`${relative(dist, file)}: expected 4 "beginner" and 1 "advanced" badges, found ${beginner} and ${advanced}`);
      }
    }
    // Guide pages, and only them, have the page actions menu (src/components/PageActions.astro)
    // with its print item, and a Markdown version next to them (src/pages/[...slug].md.ts)
    const isGuide = LANGS.some((l) => relative(dist, file).startsWith(join(l, 'guides') + sep));
    if (isGuide !== html.includes('data-page-actions') || isGuide !== html.includes('data-print-guide')) {
      problems.push(`${relative(dist, file)}: ${isGuide ? 'no' : 'unexpected'} page actions menu`);
    }
    // Its menu: copy, print, ChatGPT, Claude
    const menuItems = html.match(/<[a-z]+\s[^>]*\brole="menuitem"/g)?.length ?? 0;
    if (isGuide && menuItems !== 4) {
      problems.push(`${relative(dist, file)}: page actions menu has ${menuItems} items, expected 4`);
    }
    if (isGuide && !exists(join(dirname(file)) + '.md')) {
      problems.push(`${relative(dist, file)}: no Markdown version (${relative(dist, dirname(file))}.md)`);
    }
    const cnc = LANGS.find((lang) => relative(dist, file) === join(lang, 'guides', 'cnc-machine', 'index.html'));
    if (cnc) {
      for (const marker of ['<bit-cut ', '<chip-flow ', 'data-loop', 'data-print-sheet', cnc === 'fr' ? 'En boucle' : 'Loop']) {
        if (!html.includes(marker)) problems.push(`${relative(dist, file)}: missing ${marker}`);
      }
      const exported = dirname(file) + '.md';
      if (exists(exported) && /^(?:import |<(?:BitCut|ChipFlow) )/m.test(readFileSync(exported, 'utf8'))) {
        problems.push(`${relative(dist, exported)}: component code leaked into Markdown`);
      }
    }
    // No illustration left as code in a guide's Markdown version (src/pages/[...slug].md.ts)
    if (isGuide && exists(dirname(file) + '.md')) {
      const leak = readFileSync(dirname(file) + '.md', 'utf8').match(/^(?:import .+ from |<[A-Z]\w*[ />]).*$/m);
      if (leak) problems.push(`${relative(dist, dirname(file))}.md: component code leaked into Markdown: ${leak[0]}`);
      // "Copier la page" includes the jobs table
      const guide = relative(join(dist, lang, 'guides'), dirname(file));
      const jobs = readFileSync(dirname(file) + '.md', 'utf8').split(/^## /m).find((s) => s.split('\n')[0] === jobsHeading(lang, guide)) ?? '';
      const missing = (JOBS[guide] ?? []).filter((c) => !jobs.includes(`| ${c} |`));
      if (missing.length) problems.push(`${relative(dist, dirname(file))}.md: jobs missing: ${missing.join(' ')}`);
      const centres = trainingCodes(lang, guide).flatMap((c) => PROGRAMS[c].map((key) => centreUrl(lang, CENTRES[key][0], c)));
      const lost = [TRAINING_HEADING[lang], ...centres].filter((t) => !jobs.includes(t));
      if (lost.length) problems.push(`${relative(dist, dirname(file))}.md: training centres missing: ${lost.join(' ')}`);
    }
    // Soldering guide: its two illustrations and the station's manual; last guide of the menu, last machine card
    if (LANGS.some((l) => relative(dist, file) === join(l, 'guides', 'soudure-electronique', 'index.html'))) {
      for (const marker of ['<solder-steps-illustration', '<solder-shape-illustration', 'data-loop', `href="${BASE}/pdf/geeboon-tc22.pdf"`]) {
        if (!html.includes(marker)) problems.push(`${relative(dist, file)}: missing ${marker}`);
      }
    }
    if (LANGS.some((l) => relative(dist, file) === join(l, 'index.html') || relative(dist, file) === join(l, 'guides', 'soudure-electronique', 'index.html'))) {
      const guides = [...html.matchAll(new RegExp(`href="${BASE}/${lang}/guides/([^/"]+)/"`, 'g'))].map((m) => m[1]);
      const order = [...new Set(guides)].join(' ');
      if (order !== 'impression-3d gravure-laser decoupe-vinyle cnc-machine soudure-electronique') {
        problems.push(`${relative(dist, file)}: the guides should be in the order 3D, laser, vinyl, CNC, soldering; found ${order}`);
      }
    }
    // Homepage: the software card shows its wall of logos (scripts/software-hero.mjs), not an icon
    if (LANGS.some((l) => relative(dist, file) === join(l, 'index.html')) && !/<img [^>]*src="[^"]*\/logiciels\.[^"]+"/.test(html)) {
      problems.push(`${relative(dist, file)}: the software card has no logo picture`);
    }
    // Software page: every software / website name in the tables starts with its logo inside the
    // link (20), the "Pour bien commencer" table has 14 small logos, and logos never open the zoom
    if (LANGS.some((l) => relative(dist, file) === join(l, 'ressources', 'logiciels', 'index.html'))) {
      const names = html.match(/<td><a href="https?:[^"]+"[^>]*>/g)?.length ?? 0;
      const named = html.match(/<td><a href="https?:[^"]+"[^>]*><img [^>]*src="[^"]+"/g)?.length ?? 0;
      const start = html.match(/class="start-table no-zoom">([\s\S]*?)<\/table>/)?.[1] ?? '';
      const small = start.match(/<img /g)?.length ?? 0;
      const tables = html.match(/class="software-table no-zoom"/g)?.length ?? 0;
      if (names !== 20 || named !== 20 || small !== 14 || tables !== 6) {
        problems.push(`${relative(dist, file)}: expected 20 named logos, 14 small logos and 6 no-zoom software tables, found ${named}/${names}, ${small} and ${tables}`);
      }
    }
    // Links to a section of the same page (hero button, "voir l'annexe A"...) point to a real heading
    for (const [, raw] of html.matchAll(/href="#([^"]+)"/g)) {
      let id;
      try { id = decodeURIComponent(raw); } catch { id = raw; }
      if (id !== '_top' && !html.includes(`id="${id}"`)) problems.push(`${relative(dist, file)}: no section #${id}`);
    }
    for (const [, raw] of html.matchAll(attr)) {
      if (!raw.startsWith(BASE + '/') && raw !== BASE) continue; // outside links are not checked
      let path;
      try { path = decodeURIComponent(raw.slice(BASE.length).split(/[?#]/)[0]); } catch { path = raw; }
      const target = join(dist, path);
      if (![target, join(target, 'index.html'), target + '.html'].some(exists)) {
        problems.push(`${relative(dist, file)}: broken link ${raw}`);
      }
    }
  }
  return [...new Set(problems)];
}

const [mode, dist] = process.argv.slice(2);
let problems;
if (mode === 'pages') problems = checkPages();
else if (mode === 'links' && dist) problems = checkLinks(dist);
else { console.error('Usage: check-site.mjs pages | links <dist>'); process.exit(2); }

if (problems.length) {
  console.error(problems.map((p) => '  - ' + p).join('\n'));
  console.error(`${problems.length} problem(s) found.`);
  process.exit(1);
}
console.log('  ok');
