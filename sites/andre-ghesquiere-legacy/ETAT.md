# ETAT · andre-ghesquiere-legacy (phase 3 terminée, 24/12/2026)

## Fait
- Phases 1 à 3 : pages `/`, `/mentions-legales/`, 404 ; QA, sloplint 0 FAIL 0 REFLEX, contrôle métier sans alerte, `og.jpg`, RAPPORT.md, DESIGN.md.

## Reste
- `pnpm index` et publication : agents suivants. Aucun push fait.
- Points à vérifier avec le cabinet : RAPPORT.md § 5.

## Pièges
- Serveur 5437, dev 7537 ; serveur, mesure et arrêt dans le même script.
- `og.jpg` est une capture figée du premier écran : la refaire si son texte change.
- sloplint statique ne suit pas l'`@import` de `page.css` pour les pages autres que le layout.
