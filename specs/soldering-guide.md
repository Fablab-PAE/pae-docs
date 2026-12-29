# Fifth guide: soldering (GEEBOON TC22 station)

Status: ready to merge
Size: normal
Database change: no
New settings (.env keys): none
Restart needed after merge: no

## Goal
A fifth guide, "Soudure électronique" / "Soldering", with the same sections as the four others:
how to solder safely with the FabLab's GEEBOON TC22 station, what equipment to prepare, and two
small interactive pictures that show the right gesture and the right shape (the "volcano").

## Not doing
- SMD (surface) soldering, hot air, reballing: named as out of scope in the guide.
- Advanced station settings (PID, temperature calibration, dynamic compensation, firmware).
- No picture copied from the comic; no 3D picture that turns.

## Assumptions
- The station is the one in the owner's screenshot: TC22 + SDC02 stand + T245 and T210 handles,
  2 C245 tips, 2 C210 tips. 220-240 W.
- Name in the address: `soudure-electronique` (fr and en, like the other guides).
- Level on the homepage: Débutant. Danger level on the safety sheet: 3/5 (burns, lead, fumes).
- Placed last in the menu and on the homepage (the "fifth guide"), after the CNC.
- Starting temperature: 350 °C for 60/40 solder (range 320 to 370 °C).
- Equipment is listed as "what you need"; the guide does not claim the room owns each item.

## Facts and sources
- Official manual TC22/HC24 V1.3 (19 January 2026), Chinese + English: grounded three-pin plug;
  turn the knob = ±5 °C a notch; short press = next quick temperature (260 / 310 / 350 on screen,
  when enabled); hold 1 s = menu; in the stand = sleep, 160 °C by default; after 10 min of sleep =
  heating stops, by default wakes when the handle leaves the stand; tips push in, all the way;
  C245 180 W and C210 40 W maximum by default; range 100-480 °C; error messages 1 to 4;
  rear sockets: power, fuse, tool, SLP (stand cable), earth.
- "Soldering is easy" comic (Mitch Altman, Andie Nordgren, Jeff Keyzer, CC BY-SA): clean the tip
  before each joint; touch pad AND pin about 1 s; add 1 to 3 mm of solder under the tip, not on
  top of it; pull the solder away; keep the tip 1 s more; pull the tip away; hardens in about
  1 s. Good = covers the pad, surrounds the pin, small bump. Hole or pad visible, or flat = not
  enough. Blob that touches another pad = bridge. Hold the lead you cut. Wash hands (lead).
  Written again in our own words, credited and linked in the guide.
- 60/40 melts from 183 °C to about 190 °C. Adafruit: 370 °C for 60/40; other guides 320-350 °C.
- HSE (UK): fumes of rosin flux are a top cause of occupational asthma; keep the head out of the
  plume; never overheat the iron.

## Current situation
- Guides: `src/content/docs/{fr,en}/guides/*.mdx`, same order of sections: Personal safety,
  Hardware reference, Glossary, (work area / materials), Work process, numbered steps, After use,
  Maintenance, Troubleshooting, Going further, Safety sheet.
- Their illustrations use the site's own older parts (`src/components/visualizations/`). The kit
  now has shared parts with the same look (`kit docs illustrations`), not yet in this site. New
  illustrations use the kit's parts; the older ones are not touched.
- `scripts/check-site.mjs` expects 3 beginner badges; `src/pages/[...slug].md.ts` removes named
  illustration tags from the Markdown copy.

## Changes
- `src/illustrations/*`: added by `kit docs illustrations` (managed, not edited).
- `src/components/illustrations/SolderSteps.astro` + `solder-steps.ts`: "Comment faire une bonne
  soudure ?" / "How do you make a good solder joint?". Flat cut through a protoboard, copper side
  up, with the pin of an ESP32 module coming through from below. Slider "Temps" 0 to 5 s + Play in
  real time. A pair: the cut from the side, and the same moment seen on the back of the board
  (pads from above). 0-1 s the tip heats pad and pin; 1-2 s solder is added; 2-3 s solder wire gone, tip
  stays; 3 s tip gone; until 5 s it hardens, don't move. Starts at 2 s. Labels: iron tip, solder,
  pin, pad, board. Result line: the step in words. Facts and geometry in the `.ts`.
- `src/components/illustrations/SolderShape.astro` + `solder-shape.ts`: "Votre soudure a-t-elle la
  bonne forme ?" / "Does your joint have the right shape?". Five choices ("Good" says "volcano"): Bonne, Pas assez, Trop,
  Pont, Froide. A pair: the cut from the side, and the back of the board seen from above, three
  pins side by side, the middle one shown. Result line: what is seen and how to fix it.
- `src/content/docs/{fr,en}/guides/soudure-electronique.mdx`: the guide. Sections:
  1 Sécurité personnelle; Référence matérielle (station, stand, handles, front/rear view, screen);
  Matériel nécessaire (table: essential / useful: soldering mat, fume extractor, helping hands or
  PCB holder, 60/40 rosin-core solder 0.6-0.8 mm, brass wool / damp sponge, side cutters, safety
  glasses, tweezers, flux, desoldering pump and braid, isopropyl alcohol, multimeter); Glossaire;
  Processus de travail; steps: 1 poste de travail, 2 station (tip, temperature), 3 place and hold
  the part, 4 solder (illustration 1), 5 check (illustration 2 + table), 6 cut and test,
  7 correct / desolder, 8 put away; Entretien (tin the tip); Dépannage (joints + station
  messages); Pour aller plus loin; Fiche de sécurité.
  Every fact of the illustrations is also in the text.
- `src/assets/img/soudure/`: pictures from the official manual (station with SDC02, front, rear,
  sleep screen, tip change), WebP or PNG within the picture rules.
- `public/pdf/geeboon-tc22.pdf`: the official manual (2.6 MB), linked from the guide.
- `src/content/docs/{fr,en}/index.mdx`: fifth card "Soudure électronique" (beginner), picture
  `accueil/soudure.webp` (station + stand, official manual); FAQ answer
  "where to start" names soldering among the beginner activities.
- `src/content/docs/{fr,en}/credits-photos.md`: section for the guide + homepage row.
- `astro.config.mjs`: menu entry, last of Guides.
- `src/pages/[...slug].md.ts`: also remove `<SolderSteps />`, `<SolderShape />` and their imports.
- `scripts/check-site.mjs`: 4 beginner badges; no illustration tag or import in ANY guide's .md;
  the soldering page has its two illustrations, the manual's link, its `##` sections in order,
  mat / fume extractor / holder / 60/40 in the equipment section, and the station's figures
  (350, 5, 160 °C, 10 min) in fr and en; soldering is the last card and menu entry of the guides.
- `scripts/test.sh`: new unit tests (from task 1); the guide in both languages in the browser
  check, and `kit docs illustrations check` on it.
- `AGENTS.md`, `TESTING.md`: new guide, order, illustrations.

## Tasks
1. Kit parts, then `solder-steps.ts` with `tests/soldering.test.mjs` (test first), then the page part.
2. `solder-shape.ts` with tests (first), then the page part.
3. Pictures and manual; French guide; English guide. Test: `check-site.mjs pages`.
4. Menu, homepage cards, FAQ, credits, Markdown copy, `check-site.mjs`, `test.sh`.
5. AGENTS.md, TESTING.md; `kit docs illustrations check` on both pages.

## Test plan
- Unit (`node --test`): which step at 0, 0.5, 1.5, 2.5, 3.5, 5 s; solder only grows, and only
  between 1 and 2 s; tip touches pad and pin from 0 to 3 s; everything inside the drawing at every
  0.1 s; the good shape covers the pad and leaves the pin's end out; "not enough" leaves the hole
  or pad visible; only "bridge" reaches the next pad; texts exist in fr and en.
- Site: `check-site.mjs` (twins, safety sheet, badges, links, no component in the .md).
- Browser: `kit shots --check` on both pages, computer and phone; `kit docs illustrations check`.
- No database, no outside service. Ports: KIT_PORT_BASE.

## Try it
1. Open the homepage: a fifth card, "Soudure électronique", with the Débutant badge (auto: check-site).
2. Open it: the menu shows the guide last; the station's pictures show (auto: browser check).
3. In step 4, press Simuler: the tip heats, the solder flows, the tip leaves, in 5 seconds.
   Last picture: a small shiny volcano around the pin.
4. In step 5, press each choice: the shape and the advice change.
5. On the phone, in English: both pictures fit the screen, the equipment table is readable.
6. At the bottom, print the safety sheet: one A4 page.

## Acceptance checks
- [x] The guide exists in fr and en with the same sections as the other guides - proof: check-site.mjs pages (sections in order, fr = en)
- [x] Equipment list has at least: mat, fume extractor, holder, 60/40 solder - proof: check-site.mjs pages (equipment list)
- [x] Station steps match the official manual - proof: compared with the manual (5 °C per notch, 160 °C, 60 s, 10 min); figures kept by check-site.mjs
- [x] Both illustrations pass `kit docs illustrations check` in fr and en - proof: kit docs illustrations check in scripts/test.sh; every state looked at
- [x] The safety sheet prints on one A4 page - proof: printed to PDF from the button: 1 page in fr and in en
- [x] "Copier la page" has no component code - proof: check-site.mjs links (no component code in any guide's .md)
- [x] `scripts/test.sh` passes - proof: kit test: All checks passed

## Team check
- Product: the first illustration also shows the back of the board, as asked; the word "volcano" in
  the good result; a phone step in "Try it"; the homepage picture is named.
- QA: figures, sections and equipment are checked by the tests; the illustration check runs in
  `scripts/test.sh`.
- Architect: unit tests run from the first task; lead rules on the safety sheet (no eating or
  drinking, solder waste kept apart).

## Implementation notes
Copy the wording of existing guides (safety boxes, sheet, contacts). French: narrow style as in
the others ("350 °C", "0,8 mm").

## Review
Code review (medium), all fixed: where to hold a module while straightening it (burn); voltage check
before first use; sleep delay of about one minute; soldering added to REVIEW.md's machine order; used
paper towel goes with the lead waste. Screens: safety sheet cut to one page, homepage picture redone.
Extra file: `scripts/illustration-proxy.mjs`. The kit's illustration check compares with `/`, which is
empty on this site; the kit itself could take the site's base into account.
