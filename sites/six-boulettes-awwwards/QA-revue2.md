# QA revue 2 : six-boulettes / awwwards

Faits seulement (mécanique, sans analyse de design). Build : `dist/six-boulettes/awwwards/` (exit 0, 5 pages construites).
Serveur local : port 4502, arrêté après les captures.

Journaux : `.logs/six-boulettes-awwwards-revue2-{build,shoot,audit,planche-*}.log`.

## Pages

Trois pages capturées, crawl et navigation (`shoot.mjs --crawl --nav`). Le dossier `404/` est la page d'erreur sondée par le crawl.

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/six-boulettes/awwwards/` | `/home/user/KYW-test-restaurant/.shots-six-boulettes-awwwards-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-six-boulettes-awwwards-revue2/home/planche.png` |
| Carte `/six-boulettes/awwwards/carte/` | `/home/user/KYW-test-restaurant/.shots-six-boulettes-awwwards-revue2/six-boulettes-item/` | `/home/user/KYW-test-restaurant/.shots-six-boulettes-awwwards-revue2/six-boulettes-item/planche.png` |
| 404 (page d'erreur, `__shoot-missing-page-*`) | `/home/user/KYW-test-restaurant/.shots-six-boulettes-awwwards-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-six-boulettes-awwwards-revue2/404/planche.png` |

Chaque planche fait 1920 x 5280 px et réunit 19 images. Le script `planche.py` a signalé « ignoré 4 » et « ignoré 480 » : les options `--colonnes 4 --largeur 480` ne sont pas lues comme options et deviennent des fichiers ignorés. La largeur obtenue (1920 = 4 x 480) indique que les colonnes sont tout de même appliquées par défaut.

## Chiffres (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (toutes gravités) | 0 | 0 | 1 (`color-contrast`, serious, 2 nœuds) |
| Contraste à vérifier (axe) | 13 | 2 | 0 |
| CLS desktop / mobile | 0 / 0 | 0.001 / 0 | 0 / 0 |
| LCP desktop (ms) | 64 | 96 | 36 |
| LCP mobile (ms, throttled) | 2352 | 1728 | 220 |
| FPS scroll desktop / mobile | 60 / 60 | 60 / 60 | 60 / 61 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128x20) |
| Éléments hors écran (offenders) | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus bloqué | non | non | non |
| Survol : cibles sans changement | 0 | 0 | 2 (liens « la page d'accueil », « Réalisé par ») |
| Survol : changement de couleur seul | 1 (lien « +32 496 49 07 89 ») | 2 (« Carte », « +32 496 49 07 89 ») | 0 |
| Survol : éléments couverts | 0 | 0 | 0 |
| H1 | « 6BOULETTES » | « La carte » | « Page introuvable » |
| Canvas WebGL actif (desktop / mobile) | non / non | non / non | non / non |

Remarques du rapport présentes sur chaque page : les FPS desktop sont mesurés en headless sur GPU logiciel (plancher, pas une mesure matérielle) ; le mobile est mesuré à 4x de ralentissement CPU en 4G lente.

## Audit (`audit.mjs`)

- Sortie : 0 FAIL, 2 WARN.
- WARN « site » : pas de `robots.txt`.
- WARN « site » : pas de `sitemap`.
- 4 pages explorées ; page la plus lourde `/six-boulettes/awwwards/carte/` : ~502 KB (html 5, JS 61 gz, CSS 6 gz, polices 54, images 376).

Le WARN « sans sitemap » est en contradiction avec le build, qui écrit `sitemap-index.xml` dans `dist/` (ligne de journal du build). L'audit ne voit donc pas ce fichier à la racine du serveur local.
