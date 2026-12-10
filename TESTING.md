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

## Software page
1. In the side menu, under **Ressources**, open **Logiciels et ressources** *(auto: opens without
   errors, fr and en, computer and phone)*: "Pour bien commencer" first, then the tables by task.
2. A software link (e.g. Kiri:Moto) opens its site in a new tab.
3. On the homepage, the **Logiciels et ressources** card opens the same page.

## On a phone
1. Open the homepage and a guide on the phone: the menu opens, nothing sticks out at the side
   *(auto: no page wider than the phone)*.
