# A feature counts as live only once pushed

Status: ready to merge
Size: small
Database change: no
New settings (.env keys): none
Restart needed after merge: no

## Goal
`kit features` called every merged feature "live", also before the push that publishes the site. Now
it says "Merged, to publish" until the push to GitHub.

## Not doing
- Nothing changes on the site. The push stays the owner's.

## Changes
- `.agentkit`: `PUBLISH=push`. `AGENTS.md`: one line.

## Try it
1. `kit features`: what is merged but not pushed is under "Merged, to publish".

## Acceptance checks
- [x] `kit features` lists the unpushed features under "Merged, to publish", the others stay "Live"
- [x] `scripts/test.sh` passes
