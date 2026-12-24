# Rapport · d13 « Une question à la fois »

Concept : celui qui arrive avec un projet le décrit tout de suite ; l'accueil est le formulaire, une question à la fois.

## Contrôle (qa/controle-build.json)
21 pages, 0 FAIL, 19 WARN.

| WARN | Nombre | Justification |
|---|---|---|
| page-pauvre | 16 | Fiches, services et zone : la matière réelle du dossier est épuisée (une phrase par chantier, sans commune, année ni surface) ; non gonflées. |
| cliche-metier | 3 | « Devis gratuit » (accueil, devis) et « 25 ans d'expérience » (entreprise, rattaché à Eric Depasse) sont des faits du dossier. |

## QA (phase 3)
Captures : 21 pages, 5 largeurs, mouvement normal et réduit (840 captures, 0 erreur), planches relues.
Corrigé : sur /realisations/, le titre « Quels travaux ? » touchait les blocs du filtre ; les titres de cartes
touchaient les photos. Contrôle relancé après correction.

## Leçons structurelles
- Un `margin: 0` de composant annule l'espacement de `.pile` du socle : redonner la marge au composant.
