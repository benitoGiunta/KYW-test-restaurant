# QA build : atelier-terroirs / portfolio (étape build)

Serveur local : `dist/` sur http://127.0.0.1:4501 (arrêté après usage). Build : exit 0, 8 pages Astro, `dist/atelier-terroirs/portfolio/`.

## Captures et planches

| Dossier de page | Capture | Planche | Remarque |
|---|---|---|---|
| home | `/home/user/KYW-test-restaurant/.shots-atelier-terroirs-portfolio-build/home/` | `/home/user/KYW-test-restaurant/.shots-atelier-terroirs-portfolio-build/home/planche.png` | page d'accueil |
| atelier-terroirs-item | `/home/user/KYW-test-restaurant/.shots-atelier-terroirs-portfolio-build/atelier-terroirs-item/` | `/home/user/KYW-test-restaurant/.shots-atelier-terroirs-portfolio-build/atelier-terroirs-item/planche.png` | URL `/carte/` |
| 404 | `/home/user/KYW-test-restaurant/.shots-atelier-terroirs-portfolio-build/404/` | `/home/user/KYW-test-restaurant/.shots-atelier-terroirs-portfolio-build/404/planche.png` | sonde `__shoot-missing-page-*` (page non trouvée) |

Remarques sur les captures :
- Le shoot n'a capturé que 3 dossiers (log : « 3 pages shot »), alors que l'audit a crawlé 7 pages. Les pages `/emporter/`, `/maison/`, `/origines/`, `/reservation/`, `/salles/` n'ont pas de dossier de capture.
- Les planches ont été produites en 4 colonnes, 480 px de large (1920 px de large au total). `planche.py` affiche des lignes « ignoré 4 / ignoré 480 » : c'est un avertissement sans effet, les options sont bien appliquées.

## Chiffres (report.json)

| Indicateur | home | atelier-terroirs-item (/carte/) | 404 (sonde) |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (total) | 0 | 0 | 1 (serious) |
| Violation axe | — | — | color-contrast : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 (seuil 4,5:1) |
| Contrast à revoir (axe) | 56 | 126 | 0 |
| CLS desktop / mobile | 0 / 0 | 0,001 / 0 | 0 / 0 |
| LCP desktop (ms) | 64 (img) | 164 | 40 |
| LCP mobile (ms) | 2104 (img) | 1064 | 220 |
| FPS scroll desktop / mobile | 60 / 60 | 60 / 60 | 61 / n.d. |
| Hauteur page desktop / mobile (px) | 6673 / 8181 | 4665 / 6535 | 900 / 844 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128x20) |
| Texte caché sous reduced-motion | 0 | 0 | 0 |
| Mouvement sous reduced-motion | false | false | false |
| Focus clavier invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Lien d'évitement en premier | non | non | non |
| Arrêts clavier (stops) | 12 | 12 | 3 |
| Clavier bloqué (stuck) | non | non | non |
| Survol sans changement | 1 (« L’Atelier Terroirs », logo) | 0 | 2 |
| Survol changement couleur seul (colorOnly) | 3 | 4 | n.d. |
| Chargement load (ms) desktop / mobile | 114 / 2967 | 130 / 2120 | 25 / 402 |
| Stabilisation du premier écran (ms) desktop / mobile | 4554 / 7702 | 4595 / 6825 | n.d. / 2356 |
| Titre h1 | « L’Atelier Terroirs » | « L’Atelier Terroirs » | — |

Note de la sortie : `desktop.glOn` = false sur les trois pages (WebGL non actif). Le FPS desktop est mesuré en rendu logiciel (plancher, pas une mesure matérielle), selon les notes du rapport.

## Audit (audit.mjs)

- Pages crawlées : 7 (`/atelier-terroirs/portfolio/` et sous-pages).
- Page la plus lourde : `/atelier-terroirs/portfolio/emporter/`, ~758 KB ; html 4, JS 7 (gz), CSS 7 (gz), fonts 89, images 652.
- FAIL : 0.
- WARN : 5 :
  1. `/atelier-terroirs/portfolio/` : meta description de 174 caractères (cible 50 à 160).
  2. `/atelier-terroirs/portfolio/salles/` : phrase répétée 2 fois « la demi-journée ; la journée complète dès 300 € HTVA ».
  3. `/atelier-terroirs/portfolio/salles/` : phrase répétée 2 fois « idéale pour 20 à 25 personnes ».
  4. site : pas de `robots.txt`.
  5. site : pas de `sitemap`.

Le build a bien produit `sitemap-index.xml` (sortie Astro), mais l'audit ne trouve pas de sitemap ni de robots.txt à la racine servie.

## Journaux

- `.logs/atelier-terroirs-portfolio-build-build.log`
- `.logs/atelier-terroirs-portfolio-build-shoot.log`
- `.logs/atelier-terroirs-portfolio-build-audit.log`
- `.logs/atelier-terroirs-portfolio-build-planche-home.log`, `…-planche-atelier-terroirs-item.log`, `…-planche-404.log`
