# Adopt the kit's newer workflow: browser check, own test port, REVIEW.md, preview, test checklist

Status: ready to merge
Size: small
Database change: no
New settings (.env keys): none
Restart needed after merge: no

## Goal
The tests open the site in a real browser (computer and phone) before every merge, on the work
copy's own port; the code review knows what matters on a public site (`REVIEW.md`); the agent can
preview a work copy for screenshots; the owner has a test checklist (`TESTING.md`, not on the site).

## Changes
- `scripts/test.sh`: step 6/6, `astro preview` of the test build on `KIT_PORT_BASE` + 1, then
  `kit shots --check` of `/fr/`, `/en/` and the CNC guide in both languages.
- `REVIEW.md`, `TESTING.md` (new); `AGENTS.md`: Internet-facing, tests, "How to preview a work copy".

## Try it
1. Nothing changes on the site. `kit test` shows "== 6/6 Browser check" and "8 page views OK".

## Acceptance checks
- [x] The browser check passes on the work copy's port (20001): `kit test`.
- [x] `scripts/test.sh` passes; the site builds (`kit merge` checks it).
