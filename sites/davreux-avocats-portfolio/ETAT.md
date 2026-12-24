# ETAT, phase 3 sur 3 (QA) : faite, variante terminée

## Fait
- Gabarit avocats-d07 copié et adapté ; données dans `src/data/site.ts` ; 31 pages et 404 ; OG, favicon (phase 1).
- Roue (signature) : boucle sans fin de course (glisser, flèches, Début/Fin, boutons, clic, pavé tactile), noms longs
  réduits au centre, panneau qui pivote comme un cran ; liste statique recadrée sur le cran choisi (téléphone, mouvement réduit).
- Mouvement : entrée des en-têtes de page (rotation de cran, sans opacité), titres en lignes, portraits et photo révélés,
  filets de l'index tracés au défilement, transition de page en aplat tournant ; rien sans fin ; tout coupé en mouvement réduit.
- Interactions et états : filtre des matières par avocat (masqué sans JS), survols de l'index et des portraits, champs en
  erreur, message après « Ouvrir le message ».
- Mise en page : bandeau d'adresse retiré (adresse sous le h1, téléphone en plus sous 801 px), en-tête sur une ligne dès
  1000 px, navigation en cibles de 44 px et tenant à 320 px, hauteur de roue recalée.
- Moteur : arrivée sur `/page/#ancre` après transition (`jumpTo` dans `engine/scroll.ts` et `engine/index.ts`).

## Vérifié (Playwright ciblé)
- Build passe ; contrôle métier sans ALERTE ; grep § 9 : « Expertise immobilière » et deux URL encodées, justifiés.
- 320 à 1440 px sans débordement ; 25 crans au clavier sans texte coupé ; boutons de la roue au premier écran à 1280x720
  et 1440x900 ; aucune erreur console ; navigation client et retour ; « Zoé & fils » encodé ; sans JS rien ne part.

## Phase 3 (QA)
- Faite : voir RAPPORT.md (CLS du filtre, « bureau de Namur », intertitres des mentions). `pnpm index` non lancé (fichier partagé). Aucun push.

## Décisions et hypothèses
- Nom public « THALES Namur », SRL en pied et mentions. Titre « Partner » repris du cabinet.
- François Davreux : « avocat » seul (barreau non prouvé) ; « Tribunal de Commerce » non repris.
- « Droit de l'immobilier » (fiche Loute) et « Construction » sont des matières distinctes, comme sur la fiche.
- « Baux et copropriété » regroupe deux lignes de la fiche Loute.
- Aide juridique, honoraires chiffrés, horaires, accès : absents.
