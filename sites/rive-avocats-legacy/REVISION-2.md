# Rive Avocats · legacy · révision 2 (réponse à REVUE-2.md, révision ciblée F0 à F2)

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F0-1 téléphones absents des Mentions | corrige | bloc « Contact » : les trois numéros publiés, nommés, en liens `tel:` (`src/pages/mentions-legales.astro`) | grep dist : `tel:+32473303112`, `tel:+32472330958`, `tel:+32492021454` |
| F2-2 0800 30 030 ne s'appelle pas | corrige | numéro en `tel:080030030`, lien distinct vers la page namuroise dans la même entrée (`src/data/site.ts`, `formations-et-informations.astro`) | grep dist ; URL namuroise HTTP 200 |

F1 : aucun. F3 : hors périmètre. 2 corrigés, 0 refusé, 0 impossible. Build : `pnpm build:site` OK, 8 pages.
