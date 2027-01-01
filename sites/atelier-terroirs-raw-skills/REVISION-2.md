# Révision 2 · L'Atelier Terroirs (raw-skills) · revue passe 2

| id | décision | ce qui a été changé | preuve |
|---|---|---|---|
| F1-1 cartes OG | corrigé | Les 4 `public/og/*.jpg` régénérées par `og.mjs` (nouveau, `node og.mjs`) : titre sur deux lignes dans le panneau, Young Serif et Switzer, apostrophe « ’ », mêmes photos | `h1` : débordement 0 sur les 4 ; planche des 4 relue ; `dist/` identique à `public/` (vérifié sur accueil) |
| F1-2 photo floue (Infos) | corrigé | `infos.astro` : photo du bar (1200 × 630) remplacée par la terrasse (1920 × 1080), `widths` jusqu'à 1920, `sizes` calé sur la largeur après recadrage | fichier réel / cadre (DPR compris) : 1,00 à 1440, 0,82 à 390 (DPR 2), 1,00 à 768 (DPR 2) ; avant : 2,38 |
| F2-1 étagère | corrigé | `atelier.astro` : `sizes` par image, `widths` jusqu'à l'origine ; vins en cadre paysage 3:2 (`rayon__pot--large`, `global.css`), les 5 bouteilles sont entières | ratios ≤ 0,83 à 1440, 390 et 768 ; capture de la section à 1440 ; 0 débordement |

Les F3 sont hors du périmètre de cette révision ciblée (F0, F1, F2). F0 : aucun.

Hypothèses et limites :
- La terrasse sert aussi au héros de l'accueil : aucune autre photo du lieu n'est assez grande après recadrage et adaptée à « Pour venir ».
- `06-cafe.jpg` fait 399 × 501 : suffisant aux largeurs mesurées, pas pour un cadre plus grand.
- La carte OG « infos » garde la photo du bar (recadrée à 481 px de large, sans agrandissement).

Build : `pnpm build:site` exit 0, 5 pages.
