Anti-slop : avant 10/3 → après 10/3 (Impeccable 4.13.20)

# Correction 1, englebert-law awwwards (24/12/2026)

| id | catégorie | décision | changement | preuve |
|---|---|---|---|---|
| A1 | deontologie (bloquant) | corrige | Mentions, ligne « Ordre » : lien « code de déontologie » vers https://avocats.be/deontologie | `dist/englebert-law/awwwards/mentions/index.html` ; `.shots-a4-apres-englebert-law-awwwards/mentions` (planche regardée puis supprimée) |
| A2 | lisibilite (mineur) | corrige | « création : » gardé sur une ligne : `span` nowrap dans le h2 (`src/pages/matieres.astro`) ; l'espace insécable déjà présente dans la source était remplacée par SplitText | `.shots-a4-apres-englebert-law-awwwards/bis` (planche 390 et 1440 regardée puis supprimée) |

## Signalements sans changement (faux positifs)

- Scan brouillon, 1 occurrence sur Matières : le motif « démo » attrape « démocraties » dans un texte repris du cabinet. Aucun libellé brouillon.
- Contrôle des bords, 6 défauts à 390 px : `span.num` du bouton « Appeler » est masqué visuellement (1 px, `clip-path`), rien ne touche le bord à l'écran.
- Grep déontologie : « Spécialisation reconnue » est sourcée (donnees.json, CV), « garantie » est la phrase du cabinet sur la procédure civile, « 100% » est une valeur de style.

## a_verifier

- « Professeur à l'ULB » et « Assesseur à la section de législation du Conseil d'État » : publiés par le site du cabinet, CV daté de juin 2020.
- « Fondé en 2015 » (site) alors que la BCE date la SRL du 1er juin 2011.
- Téléphone : mobile sur le site, fixe +32 81 23 02 43 issu des mentions légales du cabinet.
- Les conditions générales liées (PDF du cabinet) citent une avocate absente des pages ; la maquette ne la nomme pas.
