# QA revue1 : gecko-thai, variante raw-skills

Faits mesurés, sans analyse de design. Build, captures, audit et planches lancés par `scripts/q.sh` (journaux dans `.logs/gecko-thai-raw-skills-revue1-*.log`). Serveur local `dist` sur le port 4504, arrêté après captures.

Build : `node scripts/build-site.mjs sites/gecko-thai-raw-skills` exit 0, 5 pages construites.

Captures : `/home/user/KYW-test-restaurant/.shots-gecko-thai-raw-skills-revue1/`, 3 dossiers de pages (crawl et navigation). Le dossier `404` correspond à une URL inexistante (`__shoot-missing-page`), vérifiée comme page 404.

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/gecko-thai/raw-skills/` | `.shots-gecko-thai-raw-skills-revue1/home/` | `.shots-gecko-thai-raw-skills-revue1/home/planche.png` |
| Carte `/gecko-thai/raw-skills/carte/` | `.shots-gecko-thai-raw-skills-revue1/gecko-thai-item/` | `.shots-gecko-thai-raw-skills-revue1/gecko-thai-item/planche.png` |
| 404 | `.shots-gecko-thai-raw-skills-revue1/404/` | `.shots-gecko-thai-raw-skills-revue1/404/planche.png` |

Chaque planche : 19 images (13 bureau `d-*`, 6 mobile `m-*`), 1920 x 5280 px.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (total / serious) | 0 / 0 | 0 / 0 | 1 / 1 |
| Contrast à vérifier (needs review) | 20 | 15 | 0 |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau (ms) | 84 (img.photo) | 84 (img.photo) | 28 (p) |
| LCP mobile (ms) | 876 (img.photo) | 924 (img.photo) | 224 (p) |
| Load bureau / mobile (ms) | 63 / 1810 | 49 / 1235 | 17 / 406 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments débordants bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites bureau / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Focus clavier invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier bloqué | non | non | non |
| Arrêts de tabulation | 12 | 12 | 3 |
| Texte caché (reduced motion) | 0 | 0 | 0 |
| FPS défilement bureau (pire trame) | 60 (17 ms) | 60 (17 ms) | 60 (17 ms) |

Détails :
- 404, violation axe `color-contrast` (serious), 2 nœuds : `.kyw-footer__note` et un `span`, texte `#6b787d` sur `#fbfaf8`, ratio 4.36:1 (seuil 4.5:1).
- 404, cible tactile trop petite : lien « la page d'accueil », 128 x 20 px (bureau et mobile).
- Home et carte : 0 violation axe, 0 élément hors cadre.

## Audit (audit.mjs)

Cible : `http://127.0.0.1:4504/gecko-thai/raw-skills/`, 4 pages explorées. Résultat : **0 FAIL, 27 WARN**.

Pages les plus lourdes : accueil, environ 378 KB ; html 5, JS 1 (gz), CSS 5 (gz), polices 30, images 336.

WARN (détail) :
- 13 WARN « phrase répétée » sur `/carte/` (répétitions de lignes de menu : n° 34, 35, 36, 41, 81, 82, eaux, jus, et deux lignes de prix-portions répétées 3x et 17x).
- 1 WARN « tirets em/en » (21 occurrences) sur `/infos/`.
- 2 WARN site : absence de `robots.txt` et de `sitemap`.

Note : le build a généré `sitemap-index.xml` dans `dist` ; l'audit ne le voit pas (WARN « no sitemap » à réconcilier).
