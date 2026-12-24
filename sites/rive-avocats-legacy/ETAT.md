# ETAT · rive-avocats legacy · après la phase 3

## Fait
AUDIT.md, DESIGN.md, comp.md, deal/draw/scaffold/stamp, 2 comps, 9 pages statiques, build OK (`dist/rive-avocats/legacy/`), grep déontologie propre (seule occurrence : « 3% » dans une URL), mention KYW sur chaque page.

Phase 2 : nav collante avec menu Popover sous 60rem, diagonale tracée une fois (seul reveal), états, mobile, mouvement réduit, fiches avocates réordonnées au téléphone, sloplint 0 FAIL / 0 REFLEX, hero review (self), build OK. Aucun débordement ni erreur console de 320 à 1920.

## Phase 3 faite (QA, sloplint 0 FAIL 0 REFLEX, log, RAPPORT.md, build)
Reste pour la revue : confirmation des faits (RAPPORT.md § 6).

## Ancien reste (soldé)
Captures complètes (agent « captures ») ; contraste et audit complet ; hallmark reviews ; RAPPORT.md ; entrée de `.hallmark/log.json` (nav : edge-aligned).

## Pièges
- Le sélecteur `.hero + .cut` retourne la diagonale sur le bas du hero ; `.cut--page` est la version fine des pages filles.
- Servir `dist/` (serve.mjs de jury/scripts) pour sloplint `--url` : `/rive-avocats/legacy/`.

## Décisions et hypothèses
- Équipe : les 4 avocates de l'accueil plus Lisa Signore (page Richir). La page Richir ne cite pas Velle : composition à confirmer par le cabinet.
- Aucun barreau prouvé : « avocate » seul. Margaux Gilloteaux présentée comme juriste.
- Rosalie Dognies : pas de portrait ni de page (initiales) ; téléphone tiré de la BCE.
- Portrait Gribomont : celui de sa page ; le portrait de l'accueil (06), d'identité douteuse, n'est pas utilisé.
- Photo de duo utilisée sans nom. Vue de Namur : auteur inconnu, à confirmer.
- Retirés : icônes sociales Wix, « View more », pages cookies et conditions (modèles vides).
- « Expertise juridique » réécrit en « formation continue » ; « spécialités » en « matières ».
- TVA : numéro non publié, donc absent. E-mail de contact RGPD : celui de Rosalie Dognies (hypothèse).

- Révision 1 : appliquée (REVISION-1.md). Le contact RGPD désigné (hypothèse antérieure) est retiré. Non commité.
