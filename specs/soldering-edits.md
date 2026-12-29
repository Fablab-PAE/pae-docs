# Soldering guide: owner's edits

Status: planning
Size: small
Database change: no
New settings (.env keys): none
Restart needed after merge: no

## Goal
Shorten the soldering guide as the owner asked, and let the first illustration play in a loop.

## Changes
French and English (`guides/soudure-electronique.mdx`), same edits:
- New wording: opening sentence ("station de soudure"), what soldering is (microcontroller pin on the
  pad), fume extractor turned on before starting, manual ("translated into English from page 14").
  The reason (flux smoke, asthma) stays after the extractor sentence.
- Removed: plumbing solder box, Glossary, female headers tip, "a lot of room" note, Maintenance,
  Troubleshooting, and the last two lines of "Going further" (SMD, photo credits link).
- "Workflow": the heading stays, its list goes.
`SolderSteps.astro` / `solder-steps.ts`: "En boucle" / "Loop" button like the CNC guide's, on at first.
Nothing moves until Simulate. When on, the finished joint shows 1.5 s, then it starts again; when
off, it stops on the last picture. (The kit's rule is "no loop": owner's choice here.)
`scripts/check-site.mjs`: new section list, loop button present. `tests/soldering.test.mjs`: loop.
`TESTING.md`: the loop step.

## Try it
1. Open the soldering guide: the glossary, maintenance and troubleshooting are gone (auto: check-site).
2. In step 4, press Simuler: it starts again by itself after the finished joint (auto: unit test).
3. Turn off "En boucle": it stops on the finished joint.

## Acceptance checks
- [ ] Every edit of the owner's list is in fr, and its translation in en
- [ ] The loop plays, pauses and stops as described
- [ ] The safety sheet still prints on one page
- [ ] `scripts/test.sh` passes
