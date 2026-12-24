# Révision awwwards · Cabinet d'avocats Humblet · passe 1 (24/12/2026)

Révision ciblée de REVUE-1.md : F0, F1, F2. 5 corrigés, 0 refusé, 0 impossible. Les F3 (R6 à R11) sont hors périmètre.

| Id | Décision | Changement | Preuve |
|---|---|---|---|
| R1 (F0) | corrigé | `src/pages/cabinet.astro` : phrase ramenée au parcours passé (source `equipe_benedicte-humblet.txt`), « droit fiscal » et « droit pénal » retirés | dist : 0 « droit fiscal » sur cabinet, nouvelle phrase présente |
| R2 (F1) | corrigé | `src/styles/site.css` : `vector-effect: non-scaling-stroke` retiré, `stroke-width: 1.6` (unités du viewBox), valable pour toutes les chaises (rideau et menu compris) | captures d'élément à 1440 (accueil, 404, cabinet) et 390 (accueil), motion active : chaise entière ; dist sans `non-scaling`. Rideau et menu non capturés (même composant, même règle) |
| R3 (F2) | corrigé | `src/layouts/Base.astro` : `footer.pied` devient `div.pied`, paquet KYW intact | un seul `footer` mesuré (accueil, cabinet, rendez-vous, 404 ; 1440 et 390) |
| R4 (F2) | corrigé | `src/pages/index.astro` : « assise » pour B. Humblet et N. Mura, « assis » pour G. Gabrielli | grep des alt dans dist |
| R5 (F2) | corrigé | `src/styles/site.css` : `.lieux .actions { margin-top: 1.25rem }` | écart de 20 px dans les deux blocs à 1440 et 390 |

Build : `scripts/q.sh revision-build pnpm build:site sites/humblet-avocats-awwwards` (7 pages). DESIGN.md : aucune décision de design changée.
