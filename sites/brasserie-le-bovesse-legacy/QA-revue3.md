# QA revue 3 — brasserie-le-bovesse, variante legacy (faits)

Build : `scripts/q.sh brasserie-le-bovesse-legacy-revue3-build` → exit 0, sortie `dist/brasserie-le-bovesse/legacy/`.
Serveur statique : port 4503, PID arrêté après les mesures.
Captures : `shoot.mjs --crawl --nav` → 3 pages (dossiers ci-dessous), 97 PNG. Journal : `.logs/brasserie-le-bovesse-legacy-revue3-shoot.log`.
Audit : `audit.mjs` → 3 pages crawlées (accueil, /menu/, /contact/), **0 FAIL, 16 WARN**. Journal : `.logs/brasserie-le-bovesse-legacy-revue3-audit.log`.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/brasserie-le-bovesse/legacy/`) | `/home/user/KYW-test-restaurant/.shots-brasserie-le-bovesse-legacy-revue3/home/` | `/home/user/KYW-test-restaurant/.shots-brasserie-le-bovesse-legacy-revue3/home/planche.png` |
| Carte (`/menu/`) | `/home/user/KYW-test-restaurant/.shots-brasserie-le-bovesse-legacy-revue3/brasserie-le-bovesse-item/` | `/home/user/KYW-test-restaurant/.shots-brasserie-le-bovesse-legacy-revue3/brasserie-le-bovesse-item/planche.png` |
| 404 (page inexistante, capture de contrôle) | `/home/user/KYW-test-restaurant/.shots-brasserie-le-bovesse-legacy-revue3/404/` | `/home/user/KYW-test-restaurant/.shots-brasserie-le-bovesse-legacy-revue3/404/planche.png` |

Note : `/contact/` est crawlée par l'audit mais n'a pas de dossier de captures (le shoot n'en a pris que 3).
Note : `scripts/planche.py` a traité `--colonnes 4 --largeur 480` comme des fichiers (« ignoré ») ; les planches (1920 × 5280, 19 images chacune) sont produites avec les réglages par défaut.

## Chiffres des report.json

| Mesure | Accueil | Carte (/menu/) | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, serious, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8 = 4,36:1, requis 4,5:1) |
| Contrastes à vérifier | 0 | 0 | 0 |
| LCP mobile | 724 ms (img) | 844 ms (p.lead) | 240 ms (p) |
| LCP desktop | 392 ms (img) | 372 ms (p.figure-xl) | 32 ms (p) |
| CLS mobile / desktop | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal mobile / desktop | non / non | non / non | non / non |
| Cibles tactiles petites (mobile / desktop) | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil 128x20 ») / 1 |
| Champ `offenders` (compte renvoyé par la mesure) mobile / desktop | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus invisible | 1 (« Voir toute la carte ») | 0 | 0 |
| Clavier : focus piégé / lien d'évitement en premier | non / non | non / non | non / non |
| Hauteur de page mobile / desktop (px) | 6576 / 5338 | 13168 / 10404 | 844 / 900 |
| Chargement (ms) desktop / mobile | 699 / 1331 | — | — |
| FPS défilement desktop / mobile | 59 (33 ms) / 60 (17 ms) | — | — |
| Mouvement au repos (desktop) | non | — | — |
| Éléments WebGL cachés | aucun | aucun | aucun |

Les valeurs « — » ne sont pas renseignées dans les report.json de cette page ou n'ont pas été extraites pour cette passe.

## Audit (16 WARN, 0 FAIL)

- Accueil, /menu/, /contact/ : « no canonical link ».
- Accueil et /contact/ : phrase répétée 2 fois, « 9 h 00 à 23 h 00 ».
- Site : pas de `robots.txt`, pas de sitemap (audit ; le build produit pourtant `sitemap-index.xml` dans `dist`).
- Polices : fichiers `.ttf` livrés (3 par page, sur accueil, /menu/ et /contact/) : « use woff2 ».
- Poids de la page la plus lourde (accueil) : ~648 KB ; HTML 4, JS 1 (gz), CSS 5 (gz), polices 286, images 352.
