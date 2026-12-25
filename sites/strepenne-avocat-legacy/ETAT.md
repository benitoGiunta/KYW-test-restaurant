# ETAT · strepenne-avocat legacy (phase 3 terminée)

## Fait
- Phases 1 à 3 : pages /, /mentions-legales/, 404 ; QA, checklist (DESIGN.md), RAPPORT.md ; build passé.

## Reste
- Rien côté construction. Publication et `pnpm index` : agent publication.

## Pièges
- serve.mjs port 4897 ; mesures : .hallmark/strepenne-avocat-legacy-p2.sh (lint, ecrans, clavier, rendu, og) et -p3.sh.
- og.jpg est une capture figée : la refaire si le premier écran change.
- .hallmark/log.json (partagé) porte l'entrée du site, non commité.
