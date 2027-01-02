# Révision 1 · Grains de Folie (raw-skills)

Liste traitée : F1 (R1-R4) et F2 (R5-R12). Aucun F0. Les F3 sont hors périmètre.
Vérification : `pnpm build:site` OK (6 pages), mesure Playwright à 320, 360, 390, 1024, 1280, 1440 et 1920, captures ciblées, grep de `dist/`.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| R1 | corrigé | colonnes 7/5, marge négative supprimée, H1 `min(6.5rem, 5.6vw, 12svh)` (global.css) | recouvrement titre/photo 0 px à 1024, 1280, 1440, 1920 |
| R2 | corrigé | masque et défilement retirés, quatre liens répartis (global.css) | dernier lien à 20 px du bord à 320, 360, 390 ; débordement 0 |
| R3 | corrigé | « Trois fondateurs, une même tablée » (maison) | grep dist |
| R4 | corrigé | plats de la garden party et du food truck, engagement « Personnel et matériel » (data.js, accueil), d'après dossier et page Formules du client | grep dist |
| R5 | corrigé | « Des châteaux de Wallonie… » (lieux) | grep dist |
| R6 | corrigé | H1 et photo bornés par la hauteur (global.css) | 1280 x 720 : bas du bouton 643 px |
| R7 | corrigé | marges négatives des ouvertures supprimées (global.css) | recouvrement 0 px |
| R8 | corrigé | découpe `doux` sur maison, lieux, formules (Bavette.astro, global.css) ; accueil inchangé | capture 1280 : sujets entiers, carte non rognée en haut |
| R9 | corrigé | accueil : une ligne courte par formule, engagements seulement sur Formules ; textes des engagements reformulés (data.js, index.astro) | grep, captures |
| R10 | corrigé | « La liste des salles » et légendes descriptives (lieux) | grep dist |
| R11 | corrigé | rail remplacé par une grille de 4 photos (2 x 2 en mobile) | capture 1280 : 4 photos entières de 284 px |
| R12 | impossible (confirmation client) | rien d'inventé ; points ajoutés au RAPPORT | RAPPORT.md |

Hypothèse : le contact reprend la découpe d'origine, non visée par R8.
