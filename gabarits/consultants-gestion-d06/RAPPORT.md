# Rapport · consultants-gestion-d06

Concept : la photo de groupe d'un cabinet, case par case, puis son bilan en une ligne.

## Contrôle (phase 3, essai 1)
- `controle-gabarit` (`qa/controle-build.json`) : 15 pages, **0 FAIL, 5 WARN**.
- `capture-gabarit` (`qa/captures/`) : 15 pages, 610 captures, 0 erreur.
- Planches relues : accueil (positions d'épinglage à 1440 et 1024, cinq largeurs, pleines pages) et neuf pages
  intérieures à 1440 et 390. Aucune correction nécessaire.

## WARN justifiés
- `page-pauvre` (5) : les cinq fiches d'expertise peu documentées. Le cahier les garde courtes « sans remplissage » ;
  le dossier ne publie ni FAQ ni livrables pour elles.

## Observations sans action
- Sur les captures pleine page de l'accueil à 1440 et 1024, un aplat sombre suit la mosaïque : c'est la piste de la
  scène collante (110 vh), qui n'existe qu'à la capture ; au défilement elle porte la signature.
- À 75 % de la course, des cases se croisent pendant le vol vers la bande (état transitoire) ; 0, 50 et 100 % sont nets.

## Leçons structurelles
- Grille dense recomposée au scrub par translation : voir `agents/lecons/portfolio-gabarit.md` (d06, phase 2).
