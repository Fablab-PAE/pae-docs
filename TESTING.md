# Test checklist - PAE FabLab docs

A 3-minute tour to check the site by hand: on the local preview after a merge
(`http://<container>:4322/pae-docs/fr/`), and on the public site after a push. Each change made
with `/feature` adds its "Try it" steps to the right part. A step marked *(auto)* is also done by
`scripts/test.sh` before every merge (the browser check opens those pages on a computer and a phone
and fails on any error).

## Homepage
1. Open `/pae-docs/`: it goes to the French homepage; the machine cards in order (3D printing,
   laser, vinyl, CNC) with their Débutant / Avancé badges *(auto: opens without errors)*.
2. Switch to English: the same page in English *(auto)*.
3. The FAQ at the bottom: a question opens its answer.

## A guide
1. Open the CNC guide *(auto: opens without errors)*: the pictures show; a click opens one full screen.
2. "Copier la page" copies the guide as Markdown; its menu prints the whole guide.
3. The "Fiche de sécurité" button prints only the safety sheet, on one A4 page.

### CNC illustrations

1. In Hardware reference, start a pass. It should stop after the cutter
   lifts. Enable Loop for a repeat, then reset. Check that Loop is off again.
2. Try full screen on desktop and close with Escape. Check both languages.
   On a phone, the illustrations stay inline.
3. Change units and verify the same depth. Check that exceeding a bit’s
   cutting height shows the warning and disables playback.
4. Animate the three chip diagrams. Check that motion pauses off screen and finishes after three cycles. Select each face on a narrow phone.
5. On the laser page, switch to cutting and step through each pass. Reset restores the engraving preview.
6. On the printing page, step through a layer change and compare the active instruction, nozzle and layer number. Check all three orientations.
7. Repeat in French and English with reduced motion. Check static and print views, touch targets, keyboard focus and no horizontal scrolling at 320, 360 and 390 px.

## Software page
1. In the side menu, under **Ressources**, open **Logiciels et ressources** *(auto: opens without
   errors, fr and en, computer and phone)*: "Pour bien commencer" first, then the tables by task.
2. A software link (e.g. Kiri:Moto) opens its site in a new tab.
3. On the homepage, the **Logiciels et ressources** card shows a wall of software logos and opens
   the same page.

## On a phone
1. Open the homepage and a guide on the phone: the menu opens, nothing sticks out at the side
   *(auto: no page wider than the phone)*.
