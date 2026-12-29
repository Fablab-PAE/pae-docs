# Test checklist - PAE FabLab docs

A 3-minute tour to check the site by hand: on the local preview after a merge
(`http://<container>:4322/pae-docs/fr/`), and on the public site after a push. Each change made
with `/feature` adds its "Try it" steps to the right part. A step marked *(auto)* is also done by
`scripts/test.sh` before every merge (the browser check opens those pages on a computer and a phone
and fails on any error).

## Homepage
1. Open `/pae-docs/`: it goes to the French homepage; the machine cards in order (3D printing,
   laser, vinyl, CNC, soldering) with their Débutant / Avancé badges *(auto: opens without errors)*.
2. Switch to English: the same page in English *(auto)*.
3. The FAQ at the bottom: a question opens its answer.

## A guide
1. Open the CNC guide *(auto: opens without errors)*: the pictures show; a click opens one full screen.
2. "Copier la page" copies the guide as Markdown; its menu prints the whole guide.
3. The "Fiche de sécurité" button prints only the safety sheet, on one A4 page.
4. In "Sur cette page" (3D printing guide), "Du filament à l'objet" and "Orientation et supports" have a small
   blue icon: hover it to read "Illustration interactive", click to go to the illustration *(auto:
   `check-toc-icons`, all guides, fr and en, computer and phone)*.
5. In "Sur cette page", "Les métiers liés à cette machine" has a small blue briefcase *(auto:
   `check-toc-icons`)*. Click it: a table of jobs with their CNP codes, the same in
   English *(auto: codes, links and both languages, all guides)*. Click a job: its Service Québec page opens in a new
   tab, with the same code in the address. On a phone each job is a small block. In the CNC guide, "Machinistes" also
   has a paid apprenticeship (PAMT) *(auto: program links, all guides)*: click it, its Québec.ca page opens.
6. Under that table, "Où suivre ces formations près de Longueuil": each program with its training centres *(auto: programs,
   centres and links, all guides, fr and en)*. Click a centre: its AdmissionFP page opens in a new tab with the
   program's next dates.

### CNC illustrations

1. In Hardware reference, start a pass. It should repeat after the cutter
   lifts. Turn Loop off to finish the current pass, then reset.
2. Try full screen on desktop and close with Escape. Check both languages.
   On a phone, the illustrations stay inline.
3. Change units and verify the same depth. Check that exceeding a bit’s
   cutting height shows the warning and disables playback.
4. Animate the three chip diagrams. Check that the comparison pauses off screen.

### Soldering guide
1. In step 4, press **Simuler**: the tip heats, the solder flows, the tip leaves, in 5 seconds, then
   it starts again. Turn **En boucle** off: it stops on a small volcano around the pin *(auto: Play, slider,
   loop, phone, dark mode)*.
2. In step 5, press each of the five choices: the shape and the advice change.
3. In "Référence matérielle", the official manual opens in a new tab *(auto: the file exists)*.
4. At the bottom, print the safety sheet: one A4 page.

## Software page
1. In the side menu, under **Ressources**, open **Logiciels et ressources** *(auto: opens without
   errors, fr and en, computer and phone)*: "Pour bien commencer" first, then the tables by task.
2. A software link (e.g. Kiri:Moto) opens its site in a new tab.
3. On the homepage, the **Logiciels et ressources** card shows a wall of software logos and opens
   the same page.

## On a phone
1. Open the homepage and a guide on the phone: the menu opens, nothing sticks out at the side
   *(auto: no page wider than the phone)*.
- [ ] Illustrations, full screen (3D printing, laser, CNC, soldering): everything fits in the window without scrolling, also in a small window and after another choice.
