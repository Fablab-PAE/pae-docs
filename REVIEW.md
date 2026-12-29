# REVIEW.md - what matters when reviewing changes to the PAE FabLab docs

Read by Claude Code's `/code-review` (run by `/feature` before every merge) on top of AGENTS.md.
The site is public (GitHub Pages): anything in a page or a picture is published.

## Always flag (Important)
- Private information in a page or a picture: a phone number, an email, a home or homelab address,
  a password or a key, a person shown or named without their OK (photo credits in
  `credits-photos.md` are fine).
- A page changed in one language only: every change is made in French (`fr/`) and English (`en/`),
  same file names (the tests check that both exist, not that both changed).
- A safety instruction in a guide or its "Fiche de sécurité" made wrong or removed: a wrong one can
  hurt someone at the machine.
- A picture in `public/`, over 2000 px or 500 KB (SVG 200 KB), unused, or without its credit.
- An internal link without the base and the language (`/pae-docs/fr/...`); a new guide without its
  sidebar entry (fr + en labels) or its "Fiche de sécurité".
- A changelog page added back (the owner removed it).
- A test removed, skipped or weakened to make the suite pass.

## Worth a look
- Machine order everywhere: 3D printing, laser, vinyl, CNC, soldering.
- Plain, friendly language for FabLab members, not developers.

## Don't flag
- Files marked "agent-kit: managed" (they are changed in the kit), the plans in `specs/`.
