# Rapport · d15

Concept : sur papier plein, une arche grandit au défilement et découvre le portrait d'un associé.

## Contrôle (24/12/2026, essai 1, étape build)
`qa/controle-build.json` : 15 pages, **0 FAIL**, 6 WARN. Captures : `qa/captures/` (610 captures, 0 erreur).

WARN justifiés :
- `page-pauvre` (5 fiches d'expertise) : matière non publiée par le cabinet, pas de remplissage (cahier).
- `canonical-404` : vient du SEO du socle.

## Corrections de phase 3
- Études de cas : retrait de la mention « Chiffre déclaré par le cabinet » (méta-discours visible).
- Accueil 1024-1279 : les deux portraits d'associés restent côte à côte au lieu de s'empiler.
- `motion/arche.ts` : FAIL `h1-accueil` intermittent (le lissage du scrub n'était pas fini au retour en haut ;
  `onLeaveBack` ne se déclenche pas quand la course démarre à 0). Écouteur `scroll` à la place ; deux contrôles
  complets à 0 FAIL ensuite (2 puis 3 pages en parallèle).

## Leçons structurelles
Ajoutée à `agents/lecons/portfolio-gabarit.md` (scrub démarrant à 0 et retour en haut).
