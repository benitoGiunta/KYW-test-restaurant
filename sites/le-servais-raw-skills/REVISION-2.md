# Révision 2 · Le Servais, raw-skills

Liste F0/F1/F2 de REVUE-2.md : 4 corrigés, 0 refusé, 0 impossible (aucun F0). F3 hors périmètre, non traités.

| Finding | Décision | Changement (dans `src/`) | Preuve |
|---|---|---|---|
| F1-1 titre caché sous l'index | corrige | `styles/global.css` : `.rubrique { scroll-margin-top }` à 8.5rem sous 64rem, 10.5rem sous 48rem | 21 liens cliqués à 360, 390, 767, 768 et 1023 px : `elementFromPoint` sur le titre, 0 caché. `carte/#desserts` : titre à y 193 (390) et 161 (768), sous l'index (160 et 124) |
| F2-1 vide entre en-tête et index | corrige | `styles/global.css` : `.index { top: 66px }` de 48 à 64rem | 768 et 1023 px : en-tête bas 67, index haut 66 |
| F2-2 fin d'index hors écran | corrige | `styles/global.css` : à partir de 64rem, `max-height: calc(100vh - 6rem)` et défilement propre | 1024x768, 1280x720, 1366x768, 1440x900 : dernier lien visible après défilement de l'index |
| F2-3 réservation contradictoire | corrige | `pages/index.astro` : « Réservez en ligne ou appelez le 081 73 65 52. », numéro en lien `tel:` | grep dans `dist/` et capture du bloc |

Rebuild : `scripts/q.sh revision-build pnpm build:site sites/le-servais-raw-skills`, exit 0, 5 pages. Aucune erreur JS pendant la mesure, pas de débordement horizontal sur la carte aux 9 tailles. Pas de QA complète.

Hypothèse : aucune décision de design changée, `DESIGN.md` inchangé.

Hors site : `data/restaurants/le-servais/donnees.json` porterait toujours « (menu enfants) » sur le Bolo du mardi (signalé par la revue, non vérifié ici).
