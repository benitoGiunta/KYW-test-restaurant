# QA revue 1 : yummy-ramen (awwwards) — captures

Build : `scripts/q.sh yummy-ramen-awwwards-revue1-build` : exit 0, `dist/yummy-ramen/awwwards/`, 5 pages construites.
Serveur : `serve.mjs dist --port 4502`, arrêté après contrôle (PID 26478).
Captures : `shoot.mjs --crawl --nav`, journal `.logs/yummy-ramen-awwwards-revue1-shoot.log`.
Audit : `audit.mjs`, journal `.logs/yummy-ramen-awwwards-revue1-audit.log`.

## Pages et fichiers

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/yummy-ramen/awwwards/` | `/home/user/KYW-test-restaurant/.shots-yummy-ramen-awwwards-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-yummy-ramen-awwwards-revue1/home/planche.png` |
| Carte `/yummy-ramen/awwwards/carte/` | `/home/user/KYW-test-restaurant/.shots-yummy-ramen-awwwards-revue1/yummy-ramen-item/` | `/home/user/KYW-test-restaurant/.shots-yummy-ramen-awwwards-revue1/yummy-ramen-item/planche.png` |
| Page 404 (URL inexistante) | `/home/user/KYW-test-restaurant/.shots-yummy-ramen-awwwards-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-yummy-ramen-awwwards-revue1/404/planche.png` |

Note : le crawl a trouvé 4 pages (audit) ; `shoot.mjs` n'a produit que 3 dossiers de captures (accueil, carte, 404). Le résumé de capture indique « 3 pages shot ».

Note outil : `scripts/planche.py` lit `--colonnes` et `--largeur` comme des images et affiche « ignoré 4 » / « ignoré 480 » ; les planches sont produites en 1920 px de large (4 colonnes × 480) avec 19 images chacune.

## Chiffres (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, serious, 2 nœuds) |
| Contrastes à vérifier (axe incomplete) | 12 | 4 | — |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau (ms) | 104 (span) | 120 (div.split-line) | 40 |
| LCP mobile (ms, 4x CPU, slow 4G) | 2144 (p.hero__chapeau) | 1876 (img) | 208 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Hauteur page bureau / mobile (px) | 5814 / 4937 | 8460 / 9777 | — |
| Éléments cachés (texte masqué en réduit-mouvement) | 0 | 0 | — |
| Cibles tactiles < 24 px bureau / mobile | 6 / 5 | 5 / 5 | — |
| FPS défilement bureau / mobile (plancher headless) | 60 / 60 | 60 / 60 | — |
| WebGL actif | non | non | — |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus non visible / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement premier arrêt | non | non | — |
| Clavier : focus bloqué | non | non | — |
| Survol : cibles testées (couleur / mouvement / pixels) | 7 (2 / 2 / 3) | 7 (1 / 1 / 5) | — |

## Audit (`audit.mjs`)

- Résultat : **0 FAIL, 2 WARN**.
- WARN : site — pas de `robots.txt`.
- WARN : site — pas de `sitemap`.
- Poids : page la plus lourde `/yummy-ramen/awwwards/carte/`, ~419 KB ; HTML 6, JS 61 (gz), CSS 6 (gz), polices 42, images 304.

## Lignes FAIL

Aucune.
