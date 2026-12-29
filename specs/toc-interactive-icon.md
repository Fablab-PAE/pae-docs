# An icon in "Sur cette page" for the sections with an interactive illustration

Status: ready to merge
Idea: F-4
Size: small
Database change: no
New settings (.env keys): none
Restart needed after merge: no

## Goal
In a guide, the "Sur cette page" list shows a small icon after the name of each section that holds
an interactive illustration, so a reader sees where they are and jumps straight to them.

## Changes
- `src/scripts/toc-illustrations.ts` (new): `illustratedSections(items)`, a plain function. Input: the
  page's headings and illustrations in page order (`{ slug }` or `{ illustration: true }`), only headings
  that are in the list. Output: the slugs of the sections holding at least one illustration (the
  nearest listed heading above it, once each; an illustration above every heading gives nothing).
- `src/components/TocIllustrations.astro` (new): the script that reads the page (`visual-frame`,
  `kit-illustration` in `.sl-markdown-content`) and adds the icon inside the link's text, in
  `starlight-toc` (computer) and `mobile-starlight-toc` (phone drop-down); and the icon's style.
  The icon: a "click" pointer, 1em, accent colour, never alone on a new line, hidden from print.
  Words (hover text and screen readers, `role="img"`): "Illustration interactive" / "Interactive
  illustration". No visible text added: the phone bar copies the link's text.
  Found automatically: a future illustration gets its icon with nothing to maintain.
- `src/components/PageTitle.astro`: puts it on guide pages.
- `tests/toc-illustrations.test.mjs` (new): the function. Added to `scripts/test.sh`.
- `scripts/check-toc-icons.mjs` (new), run by `scripts/test.sh` on the test build: opens the guides
  in fr and en, on a computer and a phone, with the kit's browser, and checks which sections have
  the icon, its words, and that a click goes to the section.
- `AGENTS.md`, `TESTING.md`: one line / one step each.

`src/components/TableOfContents.astro` is managed by the kit: not touched.

Expected sections: CNC: "Profil de la rainure", "Copeaux et éclats"; laser: "Gravure et passes laser";
3D printing: "Du filament à l'objet", "Orientation et supports"; soldering: "4. Soudure",
"5. Vérification de la soudure"; vinyl: none.

## Try it
1. Open the 3D printing guide on a computer: in "Sur cette page" on the right, "Du filament à l'objet" and
   "Orientation et supports" have a small blue icon; the other sections have none (auto: check-toc-icons).
2. Put the mouse on the icon: "Illustration interactive" appears. Click: the page goes to the
   illustration's section (auto: check-toc-icons).
3. On a phone, open "Sur cette page" at the top: the same icons (auto: check-toc-icons).

## Acceptance checks
- [x] The sections listed above, and only those, have the icon, in fr and en, computer and phone
  (`scripts/check-toc-icons.mjs`: 20 of 20 guide views OK)
- [x] The icon has its words in the page's language; a click on the link goes to the section
  (`scripts/check-toc-icons.mjs`)
- [x] The icon reads well in light and dark, also on the current section
  (`.kit/shots/toc-icon-{computer,phone}-{light,dark}.png`, looked at)
- [x] `scripts/test.sh` passes (`kit test`: all checks passed, 35 s)

## Review
Code review (low): no findings.
