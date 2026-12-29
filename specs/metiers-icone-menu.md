# Jobs section: icon in the page menu, new title, shorter note

Status: ready to merge
Size: small
Database change: no
New settings (.env keys): none
Restart needed after merge: no

## Goal
Participants spot the jobs section quickly in "Sur cette page". The title becomes "Les métiers liés à cette
machine" and the "Bon à savoir" note keeps only its first paragraph (owner's words).

## Changes
- `src/components/TocIllustrations.astro`: also adds a small briefcase icon (same size, blue and place as the
  illustration icon) after the name of the section holding `.jobs-table`, on computer and phone. Words on hover and
  for screen readers: "Métiers et formations" / "Jobs and programs". Found automatically, like the illustrations.
- `src/content/docs/fr/guides/*`: title "Les métiers liés à cette machine"; soldering: "Les métiers liés à la soudure
  électronique" (same style). English titles stay: "Jobs related to this machine" is already the right translation.
- fr + en guides: the note loses the DEP / DEC... line and the source line. The tables do not change.
- `scripts/check-toc-icons.mjs`: every guide has exactly one briefcase, on the jobs section, visible, right words, and a
  click goes to the section. `scripts/check-site.mjs`: new titles; the note is only that paragraph.
- `AGENTS.md`, `TESTING.md`, `src/styles/custom.css` (comment): new title and icon.

## Try it
1. Open the laser guide: in "Sur cette page", "Les métiers liés à cette machine" has a small blue briefcase. (auto: check-toc-icons)
2. Click it: the page goes to the section; the note below the table is one short paragraph. (auto: check-toc-icons, check-site)
3. On a phone, open "Sur cette page" at the top: same briefcase. (auto: check-toc-icons)

## Acceptance checks
- [x] One briefcase per guide, on the jobs section, fr and en, computer and phone: check-toc-icons, "section icons OK on 20 guide views"
- [x] The illustration icons did not change: check-toc-icons, same expected list as before
- [x] New titles and short note in all 10 pages: check-site (titles, `JOBS_NOTE`), ok
- [x] The icon reads well in light and dark, computer and phone: `.kit/shots/menu-{fr-light,en-dark}-{desktop,phone}.png`
- [x] `scripts/test.sh` passes: `kit test`, "All checks passed"

## Review
code-review (low): no finding.

## Homelab docs
none
