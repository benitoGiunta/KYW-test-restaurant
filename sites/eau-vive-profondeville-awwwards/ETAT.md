# ETAT : L'Eau Vive, variante awwwards, construction-3 (phase 3 sur 3, QA)

## Fait
- Phases 1 et 2 : voir DESIGN.md (concept « La ride », pages, motion, menu mobile).
- Phase 3 : corrections QA (titre et description, horaires groupés, cibles 24 px, survol marque et téléphone), build passe, audit 0 FAIL / 1 WARN (faux positif sitemap), captures ciblées accueil, réservation propres. RAPPORT.md écrit. pnpm index fait.

## Reste
- Passe jury par critique neuf (deux passes) et retrait d'un accessoire : non faits (pas d'outil Agent).
- Contraste 404 du pied KYW (paquet partagé), contrastes axe « à revoir » à relire, og.png à régénérer si l'accueil change.
- Publication : à la charge du superviseur.

## Pièges
- `rm -rf $VAR/...` refusé par la garde : utiliser `cp -rT` pour rafraîchir la racine QA.
- shoot d'une page = 2 à 3 min : lancer en arrière-plan.
