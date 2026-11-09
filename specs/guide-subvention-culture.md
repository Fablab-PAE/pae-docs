# Demo guide: applying for a cultural-industry grant, with diagrams

Status: ready to merge
Size: small
Database change: no
New settings (.env keys): none
Restart needed after merge: no

## Goal
A new guide page (fr + en) that explains, step by step, how a project in the cultural
industries applies for a public grant (subvention), drawn with diagrams made by pele
(the site's Mermaid renderer). The owner wants to see what such a page looks like on the
local preview. Preview only: nothing is pushed to GitHub.

## Not doing
- No push, no publication on the public site.
- No homepage card, no change to the machine order.
- No real funder rules, amounts or deadlines: the content is a general, typical process,
  clearly labelled as an example.
- No pictures (so no photo credits needed).

## Changes
- `src/content/docs/fr/guides/demande-subvention.md` (new) and
  `src/content/docs/en/guides/demande-subvention.md` (new, same file name):
  - Intro (what a grant is, who gives them: State/DRAC, Région, Département, city, CNC, etc.,
    "general example, always check the funder's own rules").
  - "Le parcours en un coup d'œil": Mermaid `flowchart` of the whole process (find a funder →
    check eligibility → build the file → submit → review/committee → decision → agreement and
    payment → report), using kit classes (`:::person`, `:::external`, `:::data`, `:::new`,
    `:::risk` for "refused → improve and reapply").
  - "Qui fait quoi": Mermaid `sequenceDiagram` (porteur de projet, financeur, commission).
  - "Calendrier type": Mermaid `gantt` over about 12 months.
  - "Exemple de budget": Mermaid `pie` of a sample budget's funding sources.
  - Numbered steps with short text, like the other guides.
  - Ends with the printable sheet required of every guide (`<div class="safety-sheet">` + print
    button), here a "Fiche récapitulative" / "Checklist" of the documents to prepare
    (the test demands it; the sheet's kicker text is adapted, no danger meter).
- `astro.config.mjs`: sidebar entry under Guides, after CNC: fr "Demande de subvention",
  en "Grant application", link `/guides/demande-subvention/`.

## Tests to add or update
None new: the existing tests already check the fr/en twin, the page description, the safety
sheet, internal links, and a broken diagram stops the build. No outside services involved.

## Acceptance checks
- [x] Page exists in fr and en, shown in the menu under Guides after CNC
- [x] Four diagrams render (flowchart, sequence, gantt, pie) in light and dark themes
- [x] Printable checklist at the end, print button works like other guides
- [x] `scripts/test.sh` passes

## Implementation notes
- Diagrams written in each language.
- After merge, the local preview (port 4322) shows it; do not push.
