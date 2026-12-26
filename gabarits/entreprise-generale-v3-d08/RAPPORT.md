# d08 « Du cliché au trait » · rapport QA (phase 3)

Concept : une réalisation terminée devient son trait ; trois parties reviennent en photo avec leur service.

## Contrôle (`qa/controle-heros.json`, 20 pages, après la révision du héros)
0 FAIL, 16 WARN.
- `page-pauvre` (14 : index des réalisations, fiches, pages service) : la matière du dossier est épuisée (textes de
  26 à 90 caractères par réalisation) ; aucun bloc générique ajouté (charte, fiches peu documentées).
- `cliche-metier` (1, accueil) : « devis gratuit » est le sous-titre exact exigé par le cahier et un fait des
  données du client.
- `phrases-copiees-accueil` (1, contact) : notes du formulaire du socle.

## Vérifications à l'oeil
Planches de capture-gabarit (accueil normal, épinglé, réduit ; fiche annexe et garage ; page service toiture ; index
des réalisations) ; séquence garage capturée en fenêtre à trois positions (photos chargées, collante) ; voile de
l'annexe zoomé : pas de liseré visible. Corrigé : l'index des services reprend l'étape Devis réécrite (l'ancienne
répétait le slogan « devis gratuit »).

QA de l'étape héros (26/12) : planches d'accueil (normal, épinglé, réduit), fiche annexe et page toiture relues ;
repos coupé à 51 % et mouvement réduit lisibles. Corrigé : la ligne « Vérifiable sur … consulté le … » des pages
service (méta-discours sur la vérification, charte 3) est retirée.

## Leçons structurelles
- Une page qui réutilise `Deroule` sans `etapes` affiche la méthode brute : passer `etapesService()` partout.
- Les photos vides de `Sequence` en pleine page sont un artefact de capture (lazy) : juger en fenêtre ciblée.
