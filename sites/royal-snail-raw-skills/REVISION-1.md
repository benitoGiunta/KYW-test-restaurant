# Révision 1 · La Table du Royal Snail (raw-skills), réponse à REVUE-1.md

| Id | Décision | Changement (fichier) | Preuve (build + Playwright) |
|---|---|---|---|
| F0-1 | corrigé | dès 900 px, colonnes texte / oculus étanches, h1 en `min(108px, 6.6vw, 18cqi)` (global.css) | marge texte-cercle 29, 29, 28, 28, 28, 27 px à 900, 1024, 1100, 1200, 1280, 1440 ; h1 56 à 93 px |
| F1-1 | corrigé | `min(100%, 520px)` et colonnes `minmax(0, …)` (global.css) | scrollWidth 900 à 900, titre entier |
| F1-2 | corrigé | mention, pastilles et champ `signature` retirés ; « Cinq plats de la carte » | grep dist : 0 |
| F1-3 | corrigé | textes accueil et La table réécrits sur le chef, les menus, l'hôtel ; « Côté piscine », « Accès » | grep dist des anciennes phrases : 0 |
| F1-4 | corrigé | `--h-entete: 90px` pour l'index collant et `scroll-margin-top` | index à 90 px, en-tête à 91 px, index reçu par elementFromPoint à 390 et 320 |
| F1-5 | corrigé | photo recadrée dans le hublot d'origine, `03-table-salle-interieur.jpg` (1000 px) | captures 390, 1024, 1440 sans croissant |
| F2-1 | corrigé | Midi : `?? 'fermé'` | dimanche : « fermé / fermé » |
| F2-2 | corrigé | cadrage `100% 45%`, alt précisé | les deux personnes visibles à 390, 900, 1440 |
| F2-3 | corrigé | plan dessiné et son CSS retirés | 0 `acces__plan` dans dist |
| F2-4 | corrigé | `openingHoursSpecification` (Base.astro) | 9 plages |
| F2-5 | corrigé | en-tête mobile resserré ; nom masqué à l'œil sous 360 px | 91 px (126 avant), deux lignes à 320 |
| F2-6 | corrigé | tableau resserré sous 360 px | scrollWidth 320, bord du tableau à 308 |
| F2-7 | corrigé | chapeaux et fins de page réécrits, « avenue » en minuscule | relecture des pages |

F3 non traités (hors liste). Pas de QA complète (axe, LCP, shoot --crawl) : à la revue suivante.
