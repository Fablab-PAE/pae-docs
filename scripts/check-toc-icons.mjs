#!/usr/bin/env node
// "Sur cette page": the sections with an interactive illustration, and only those, have their icon;
// the jobs section (CNP codes), and only it, has its briefcase.
//   node scripts/check-toc-icons.mjs <address of the site, with /pae-docs>
// Opens the guides in French and English, on a computer and a phone, with the browser of
// `kit shots` (the kit's own copy: this project has no Playwright).
import { createRequire } from 'node:module';
import { homedir } from 'node:os';
import { join } from 'node:path';

const site = process.argv[2];
if (!site) { console.error('Usage: check-toc-icons.mjs <address of the site>'); process.exit(2); }

// The sections expected, by guide. A new illustration in a guide: add its section here.
const expected = {
  'impression-3d': {
    fr: ['Du filament à l’objet', 'Orientation et supports'],
    en: ['From filament to object', 'Orientation and supports'],
  },
  'gravure-laser': { fr: ['Gravure et passes laser'], en: ['Engraving and laser passes'] },
  'decoupe-vinyle': { fr: [], en: [] },
  'cnc-machine': { fr: ['Profil de la rainure', 'Copeaux et éclats'], en: ['Groove profile', 'Chips and tear-out'] },
  'soudure-electronique': {
    fr: ['4. Soudure', '5. Vérification de la soudure'],
    en: ['4. Soldering', '5. Checking the joint'],
  },
};
const words = { fr: 'Illustration interactive', en: 'Interactive illustration' };
const jobsWords = { fr: 'Métiers et formations', en: 'Jobs and programs' };
const jobsTitle = { fr: /^Les métiers liés à (cette machine|la soudure électronique)$/, en: /^Jobs related to (this machine|electronics soldering)$/ };
const views = {
  computer: { list: 'starlight-toc', options: { viewport: { width: 1440, height: 900 } } },
  phone: { list: 'mobile-starlight-toc', options: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } },
};

const state = process.env.KIT_STATE_DIR || join(homedir(), '.local/state/agent-kit');
let chromium;
try { ({ chromium } = createRequire(join(state, 'shots/package.json'))('playwright-core')); }
catch { console.log('NO PLAYWRIGHT: run `kit shots setup` once in this container.'); process.exit(3); }

const clean = (text) => text.replace(/\s+/g, ' ').trim();
const straight = (text) => clean(text).replaceAll('’', "'");
const browser = await chromium.launch();
let failed = 0;

// Computer and phone side by side
await Promise.all(Object.entries(views).map(async ([view, { list, options }]) => {
  const context = await browser.newContext(options);
  for (const [guide, sections] of Object.entries(expected)) {
    for (const lang of ['fr', 'en']) {
      const page = await context.newPage();
      const problems = [];
      try {
        await page.goto(`${site}/${lang}/guides/${guide}/`, { waitUntil: 'load' });
        if (view === 'phone') await page.click(`${list} summary`);
        const icons = page.locator(`${list} a .toc-illustration`);
        const links = page.locator(`${list} a:has(.toc-illustration)`);

        const found = (await links.allTextContents()).map(straight);
        const wanted = sections[lang].map(straight);
        if (JSON.stringify(found) !== JSON.stringify(wanted)) problems.push(`icons on [${found.join(' | ')}], expected [${wanted.join(' | ')}]`);
        if (await icons.count() !== found.length) problems.push('more than one icon on a section');

        for (const icon of await icons.all()) {
          const [title, label, box] = [await icon.getAttribute('title'), await icon.getAttribute('aria-label'), await icon.boundingBox()];
          if (title !== words[lang] || label !== words[lang]) problems.push(`words "${title}" / "${label}"`);
          if (!box || box.width < 10 || box.height < 10) problems.push('icon not visible');
        }

        // The jobs section: one briefcase, on its line only
        const jobs = page.locator(`${list} a .toc-jobs`);
        const jobsLinks = (await page.locator(`${list} a:has(.toc-jobs)`).allTextContents()).map(straight);
        const jobsFound = await jobs.count() === 1 && jobsTitle[lang].test(jobsLinks[0]);
        if (!jobsFound) problems.push(`${await jobs.count()} briefcase(s), on [${jobsLinks.join(' | ')}], expected 1 on the jobs section`);
        else {
          const [title, label, box] = [await jobs.getAttribute('title'), await jobs.getAttribute('aria-label'), await jobs.boundingBox()];
          if (title !== jobsWords[lang] || label !== jobsWords[lang]) problems.push(`briefcase words "${title}" / "${label}"`);
          if (!box || box.width < 10 || box.height < 10) problems.push('briefcase not visible');
        }

        // A click on an icon (the last illustration, then the briefcase) goes to its section
        for (const [icon, link] of [
          ...(found.length ? [[icons.last(), links.last()]] : []),
          ...(jobsFound ? [[jobs, page.locator(`${list} a:has(.toc-jobs)`)]] : []),
        ]) {
          const id = decodeURIComponent((await link.getAttribute('href')).slice(1));
          // On a phone, a click closes the list
          if (!(await icon.isVisible())) await page.click(`${list} summary`);
          await icon.click();
          await page.waitForFunction((id) => {
            const top = document.getElementById(id).getBoundingClientRect().top;
            return decodeURIComponent(location.hash.slice(1)) === id && top >= 0 && top < innerHeight / 2;
          }, id, { timeout: 5000 }).catch(() => problems.push(`a click did not go to "${id}"`));
        }
      } catch (error) {
        problems.push(String(error.message).split('\n')[0]);
      }
      if (problems.length) failed++;
      console.log(`${problems.length ? 'FAILED' : 'CHECK OK'} ${lang} ${guide} (${view})${problems.map((p) => `\n  FAILED: ${p}`).join('')}`);
      await page.close();
    }
  }
  await context.close();
}));
await browser.close();
process.exit(failed ? 1 : 0);
