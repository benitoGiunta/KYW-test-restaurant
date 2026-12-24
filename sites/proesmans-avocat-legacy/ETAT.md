# ETAT · proesmans-avocat-legacy · phase 3 terminée (24/12/2026)
## Fait
- Phases 1 et 2 : site complet (accueil, Mentions, 404).
- Phase 3 : sweep sloplint (0 FAIL, 0 REFLEX), contrôle métier sans ALERTE, vues 320 à 1440, chapô des Mentions corrigé, RAPPORT.md et DESIGN.md complétés, build OK.
## Reste
- Rien pour la construction. `pnpm index` à lancer par la session qui publie (dist/index.html partagé).
## Pièges
- Captures pleine page sans défilement : portrait et photo de nuit vides (lazy), artefact.
- `.hallmark/log.json` (partagé, non commité) : deux entrées proesmans-avocat-legacy (phase 1 et phase 3).
- og.jpg est une capture figée : la refaire si le premier écran change.
