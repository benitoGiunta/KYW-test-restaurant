# Révision raw-skills · Carré d'herbes · passe 2

Périmètre : F0, F1, F2 de REVUE-2 (0 F0, 2 F1, 2 F2). Les 4 F3 ne sont pas traités. 4 corrigés, 0 refusé, 0 impossible.

| Id | Décision | Changement (fichier) | Preuve |
|---|---|---|---|
| F1-1 chapeau de la carte sous la photo | corrigé | `.ouverture--carte .ouverture__texte` : colonnes `1 / 8` (`src/styles/site.css`) | recouvrement texte/photo 0 px et débordement 0 à 1024, 1100, 1180, 1280, 1366, 1440, 1920 ; capture à 1024 lisible |
| F1-2 procédure non prouvée | corrigé | phrase « se décide sur place » retirée, titre « Réserver sa table » (`src/pages/carte.astro`) | 0 « sur place » dans `dist/.../carte/index.html` |
| F2-1 retouche visible sur la façade | corrigé | `06-facade-maison.webp` refait depuis l'original de `data/` : seuls les pixels des lettres « Lunch 20€ », à l'intérieur du drapeau, sont rebouchés (3 339 px) | zoom ×6 : plus de carré vert ni de texte, ciel intact ; capture `/maison/` à 390 px |
| F2-2 sommaire masqué à 320 px | corrigé | en-tête resserré sous 22,5rem (`src/styles/site.css`) | à 320 px : rangée collée de 49 px, sommaire collé à 49 px et visible ; débordement 0 à 320, 359, 360, 390 |

Build : `scripts/q.sh revision-build pnpm build:site sites/carre-d-herbes-raw-skills` réussi (5 pages). Pas de QA complète.
