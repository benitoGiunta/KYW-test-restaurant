# Révision ciblée · La Chine · raw-skills · passe 2

Périmètre : F0 (0), F1 (1), F2 (1) de REVUE-2.md. Les F3 ne sont pas traités.

| id | décision | changement | preuve |
|---|---|---|---|
| F1-1 | corrigé | `src/pages/carte.astro` : le build donne la forme de l'arc (`--t`, 0 à 1) au lieu d'un décalage en rem. `src/styles/site.css` : `.cadran` devient un conteneur, amplitude = `clamp(0px, (100cqi - 16.25rem) * 2.4, 15.8rem)` | Playwright, hauteur 800 : écart entre le lien le plus à droite et la liste (négatif = libre) -75 px à 961, -95 à 1024, -79 à 1100, -82 à 1152, -55 à 1280 et 1440 (avant : +53 à 961, +31 à 1024). Arc complet (253 px) à 1440, presque plat à 961. Capture 1024 lue |
| F2-1 | corrigé | `src/data.js` : `−10\u00a0%` (signe moins et espace insécable) | `dist/.../infos/index.html` contient `−10` + U+00A0 + `%` ; aucune autre occurrence de la remise avec espace simple |

Build : `scripts/q.sh revision-build pnpm build:site sites/la-chine-namur-raw-skills` réussi.

Piège rencontré : une division `/` dans le frontmatter de `carte.astro` (dans un gabarit de chaîne) fait échouer le build (`Expected ">" but found "page"`) ; remplacée par une multiplication.
