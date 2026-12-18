# Révision 2 · Le D'Arville · awwwards
| id | décision | changement | preuve |
|---|---|---|---|
| F0 | sans objet | aucun F0 dans REVUE-2 | - |
| F1-A débordement carte 768-820 px | corrigé | `src/styles/site.css` : `.menu__tete { flex-wrap: wrap }`, `.menu__prix { white-space: nowrap }` | scrollWidth = largeur à 768, 820, 900, 1024 px ; prix le plus à droite à 565 / 599 / 652 / 733 px |
| F2-A LCP mobile 3,0 s | corrigé | `src/pages/index.astro` : hero `widths=[640,800,1400,1800]` (800w remplace 1000w en DPR 2) ; `src/components/Photo.astro` : qualité hero 70 -> 58 | AVIF servi 95 Ko (au lieu de 195 Ko) ; LCP CPU x4 + 4G lente, DPR 2, 390 px : 2296 et 2308 ms (avant 3008 et 3000), cible < 2,5 s atteinte |

Rebuild : `pnpm build:site sites/le-darville-awwwards` OK (via q.sh). F3 reportés, hors périmètre. Hypothèse : des variantes AVIF/WebP obsolètes restent dans `dist/_astro/` (cache de build), non chargées par le navigateur.
