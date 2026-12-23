# Gabarit `avocats-d09` « Deux portes »

Écran partagé particulier / entreprise et « couture » : les matières publiées pour les deux publics passent d'un côté à
l'autre avec leurs avocats. Cahier : `data/portfolio-avocats/directions.json` (d09). Conception : `DESIGN.md`, reprise : `ETAT.md`.

Build : `scripts/q.sh build node scripts/build-site.mjs gabarits/avocats-d09` → `dist/gabarits/avocats-d09/`.

Adapter à un autre cabinet : tout est dans `src/data/site.ts` (`site`, puis `portes`, `couture`, `partage`, `exemples`).
La couture n'a de sens que pour les matières publiées pour les deux publics : au moins trois situations par porte.
Champs non prouvés : marque « exemple » visible (`exemples`, `rendez_vous.etapes` et `documents`).
