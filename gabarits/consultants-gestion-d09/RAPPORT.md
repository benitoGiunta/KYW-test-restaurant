# Rapport · consultants-gestion-d09

Concept : le nom du cabinet, en capitales condensées vertical en marge, pivote à l'horizontale devant l'entretien.

## Contrôle (phase 3, après révision du premier écran)
`qa/controle-heros.json` : 15 pages, 0 FAIL, 1 WARN.
- WARN `canonical-404` : canonique de la 404 fournie par le socle, sans effet (page en noindex) ; justifié.
- Les 8 WARN `page-pauvre` de la phase 1 sont levés par la phase 2b.

## Corrigé en QA
- Sous 900 px, le mot posé restait fixé à l'écran après la scène et couvrait le titre puis les boutons de l'entretien : la colle mobile relâche désormais avec la scène (`styles/marge.css`). Vérifié à 390, 768 et 1440, à la fin de course, juste après et en bas de page.

## Révision du premier écran (détail : REVISION-heros.md)
- Accueil ouvert en violet plein, nom et h1 couleur papier ; 0 FAIL, aucune correction de code nécessaire en QA.
- Captures refaites (625 captures, 61 planches, 0 erreur) ; `apercu.png` repris de `1440-normal-p0`.
- La position « épinglage 100 % » de capture-gabarit dépasse la fin de course de la hauteur d'en-tête (haut du mot sous l'en-tête) : à la fin de course réelle, mesurée à 1440, 1024 et 390, le mot est entier sous l'en-tête, sans débordement.

## Vérifié
- Captures de 15 pages (5 largeurs, mouvement normal et réduit), 0 erreur JS.
- Nom de 26 caractères : mot vertical et mot posé dans l'écran à 390, 1024 et 1440, sans débordement.
- Planche à deux avec l'étalon non faite.

## Leçons structurelles
- Deux éléments collants qui doivent bouger ensemble doivent avoir la même fin de course (`margin-bottom` sur le plus petit).
