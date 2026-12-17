# QA revue 2 : le-mechoui / portfolio (faits)

Build : `sites/le-mechoui-portfolio` → `dist/le-mechoui/portfolio/` (exit 0, 5 pages).
Serveur local : `dist` sur 127.0.0.1:4501 (arrêté après capture).
Captures : `/home/user/KYW-test-restaurant/.shots-le-mechoui-portfolio-revue2/`

## Captures et planches par page

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/le-mechoui/portfolio/` | `/home/user/KYW-test-restaurant/.shots-le-mechoui-portfolio-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-le-mechoui-portfolio-revue2/home/planche.png` |
| Carte `/le-mechoui/portfolio/carte/` (fiche `le-mechoui-item`) | `/home/user/KYW-test-restaurant/.shots-le-mechoui-portfolio-revue2/le-mechoui-item/` | `/home/user/KYW-test-restaurant/.shots-le-mechoui-portfolio-revue2/le-mechoui-item/planche.png` |
| Page inexistante (404) `/__shoot-missing-page-…` | `/home/user/KYW-test-restaurant/.shots-le-mechoui-portfolio-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-le-mechoui-portfolio-revue2/404/planche.png` |

Note : le shoot a rapporté 3 dossiers ; l'audit a crawlé 4 pages (accueil, carte, histoire, commander). Histoire et commander n'ont pas de dossier de captures.

Planches : 19 vignettes chacune, 1920 × 8526 px. `scripts/planche.py` ignore les valeurs de `--colonnes` et `--largeur` (elles sont lues comme des fichiers image) : planche faite avec les valeurs par défaut.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (serious : color-contrast) |
| Contraste à vérifier (axe) | 26 | 14 | 0 |
| LCP desktop (ms) | 64 | 44 | 40 |
| CLS desktop | 0,006 | 0,001 | 0 |
| LCP mobile (ms) | 1100 | 1080 | 212 |
| CLS mobile | 0,001 | 0 | n. d. (voir json) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Éléments cachés | aucun | aucun | aucun |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus non visible | 0 | 0 | 0 |
| Clavier : focus invisible | 0 | 0 | 0 |
| Clavier : piège (stuck) | non | non | non |
| Cibles de survol testées | 7 | 6 | 2 |

Détail de la violation sur la 404 : `color-contrast`, 2 nœuds : `.kyw-footer__note` et `span`, couleur `#6b787d` sur fond `#fbfaf8`, ratio 4,36:1 (seuil 4,5:1).

## Audit (audit.mjs)

- Résultat : 0 FAIL, 6 WARN.
- WARN répétés sur 4 pages (accueil, carte, histoire, commander) : « sentence repeated 2x » sur « Couscous, tajines, grillades Cuisine marocaine 100 % halal Avenue des ».
- WARN site : pas de `robots.txt`.
- WARN site : pas de sitemap (le build a pourtant généré `sitemap-index.xml` dans `sites/le-mechoui-portfolio/dist`; l'audit ne le trouve pas à l'URL attendue).
- Poids : page la plus lourde `/le-mechoui/portfolio/` ~168 Ko ; HTML 7, JS 74 (gz), CSS 7 (gz), polices 69, images 11.

## Journaux

`.logs/le-mechoui-portfolio-revue2-{build,shoot,audit,planche,planche2}.log`
