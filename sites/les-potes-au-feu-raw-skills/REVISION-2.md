# Révision 2 · raw-skills · Les Potes au Feu (révision ciblée de REVUE-2, passe 2)

F0 : aucun. F1 et F2 : 4 corrigés, 0 refusé, 0 impossible. F3 (5 à 10) : hors périmètre, non traités.

| id | décision | changement | preuve |
|---|---|---|---|
| F1-1 tablette portrait | corrigé | `site.css` : de 720 à 959 px en portrait, assiette `min(100%, 43svh)` sans marge négative ; en paysage (hauteur > 500), deux colonnes | bas des actions / hauteur : 939/960 (720), 981/1024 (768), 1121/1180 (820), 1052/1112 (834), 602/700 (900) ; haut de l'assiette >= bas de l'en-tête (95) ; 0 débordement ; capture 768x1024 relue. 360x740, 844x390 et 1280x720 inchangés (734, 370, 595) |
| F2-2 anneau derrière la citation | corrigé | `.citation .marli` masqué jusqu'à 1279 px | `display: none` à 360, 768, 1024, 1279 ; `block` à 1280 |
| F2-3 « retrouvaille » | corrigé | `les-potes.astro` : « À chacune de leurs retrouvailles » | 1 occurrence de « retrouvailles » dans dist |
| F2-4 cadres effondrés | corrigé | `.signatures__liste .assiette { width: 100% }` (cadres de la page carte, et non de l'accueil comme l'écrit la revue) | images bloquées : cadres de 148 à 366 px (17 à 21 px avant) |

Build : `pnpm build:site` (exit 0). Pas de QA complète.
