# QA revue 1 : le-mechoui-awwwards (captures)

Build : `scripts/q.sh le-mechoui-awwwards-revue1-build` : exit 0 (5 pages, `dist/le-mechoui/awwwards/`).
Serveur local : `serve.mjs dist --port 4502` (arrêté après les captures).
Dossier racine des captures : `/home/user/KYW-test-restaurant/.shots-le-mechoui-awwwards-revue1/`

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/le-mechoui/awwwards/` | `/home/user/KYW-test-restaurant/.shots-le-mechoui-awwwards-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-le-mechoui-awwwards-revue1/home/planche.png` |
| Carte `/le-mechoui/awwwards/carte/` | `/home/user/KYW-test-restaurant/.shots-le-mechoui-awwwards-revue1/le-mechoui-item/` | `/home/user/KYW-test-restaurant/.shots-le-mechoui-awwwards-revue1/le-mechoui-item/planche.png` |
| 404 (page introuvable) | `/home/user/KYW-test-restaurant/.shots-le-mechoui-awwwards-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-le-mechoui-awwwards-revue1/404/planche.png` |

Chaque planche : 19 images (d-*.png + m-*.png), 1920 px de large, 5280 px de haut.
Remarque : `shoot.mjs --crawl --nav` a capturé 3 pages (accueil, carte, 404). L'audit a crawlé 4 pages (dont `/reservation/`, cf. ci-dessous) ; la réservation n'a pas de dossier de captures.

## Chiffres par page (report.json)

| Donnée | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 règle : `color-contrast`, 2 nœuds (`.kyw-footer__note`, `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) |
| Contrôles axe à vérifier (contrastNeedsReview) | 30 | 109 | 0 |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau / mobile (ms) | 408 / 2080 | 172 / 1884 | 36 / 216 |
| Élément LCP | `p.lede` (bureau et mobile) | `p.lede` (bureau et mobile) | non relevé |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Cibles tactiles trop petites bureau / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil », 128x20) |
| Éléments WebGL cachés | 0 | 0 | 0 |
| Texte caché en mouvement réduit | 0 | 0 | 0 |
| Mouvement en mode réduit | non | non | non |
| FPS défilement bureau (plancher, rendu logiciel) / pire trame (ms) | 60 / 17 | 60 / 17 | 60 / 17 |
| FPS défilement mobile / pire trame (ms) | 60 / 17 | 60 / 17 | 61 / 17 |
| Hauteur de page bureau (px) | 6095 | 7178 | 900 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus invisible / sans focus visible / bloqué | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Titre bureau | « Le Méchoui | Cuisine marocaine halal à Namur » | « La carte | Le Méchoui » | « Page introuvable · KYW » |
| H1 bureau | « Le Méchoui » | « La carte » | « Page introuvable » |

Le LCP mobile est mesuré à 4x de ralentissement CPU et 4G lente (valeur de référence selon le rapport). Les FPS bureau sont mesurés sur rendu logiciel headless (plancher).

## Audit (`audit.mjs`, 4 pages crawlées)

- FAIL : 0
- WARN : 3
  - `/le-mechoui/awwwards/reservation/` : phrase répétée 2 fois : « Appeler le 0494 48 83 89 Commander en ligne »
  - site : pas de `robots.txt`
  - site : pas de `sitemap` (l'audit ne le trouve pas ; `sitemap-index.xml` est pourtant généré par le build dans `dist/`)
- Poids de la page la plus lourde : ~287 KB ; HTML 4, JS 61 (gz), CSS 5 (gz), polices 75, images 143.

## Statut

- Build : OK.
- Captures : OK (3 pages + 404).
- Audit : 0 FAIL, 3 WARN.
- Planches : 3 générées.
- Fichiers source non modifiés, aucun commit.
