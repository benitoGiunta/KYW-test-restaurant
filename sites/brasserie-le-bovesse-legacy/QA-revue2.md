# QA revue 2 — brasserie-le-bovesse, variante legacy

Faits seulement (mesures des report.json et de l'audit). Aucun fichier source modifié, aucun commit.

## Build

- `scripts/q.sh brasserie-le-bovesse-legacy-revue2-build` : exit 0, 4 pages construites (404, contact, index, menu), sortie dans `dist/brasserie-le-bovesse/legacy/`.
- Serveur local : `dist` sur 127.0.0.1:4503 (PID 10310, arrêté).

## Captures et planches

| Page | Dossier de captures | Planche | Fichiers |
|---|---|---|---|
| Accueil `/brasserie-le-bovesse/legacy/` | `/home/user/KYW-test-restaurant/.shots-brasserie-le-bovesse-legacy-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-brasserie-le-bovesse-legacy-revue2/home/planche.png` | 36 fichiers, report.json inclus |
| Menu `/brasserie-le-bovesse/legacy/menu/` | `/home/user/KYW-test-restaurant/.shots-brasserie-le-bovesse-legacy-revue2/brasserie-le-bovesse-item/` | `/home/user/KYW-test-restaurant/.shots-brasserie-le-bovesse-legacy-revue2/brasserie-le-bovesse-item/planche.png` | 17 fichiers, report.json inclus |
| 404 `/__shoot-missing-page-…` | `/home/user/KYW-test-restaurant/.shots-brasserie-le-bovesse-legacy-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-brasserie-le-bovesse-legacy-revue2/404/planche.png` | 29 fichiers, report.json inclus |

Le crawl de la capture n'a pas atteint `/contact/` (3 pages shootées : accueil, menu, 404). La page contact est couverte par l'audit uniquement.

## Chiffres par page (report.json)

| Mesure | Accueil | Menu | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 0 | 0 | 1 (serious) |
| LCP desktop (ms) | 516 | 396 | 40 |
| LCP mobile (ms, throttled) | 696 | 736 | 216 |
| CLS desktop | 0 | 0 | 0 |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | n.d. |
| Éléments cachés GL desktop / mobile | 0 / 0 | 0 / 0 | n.d. |
| Arrêts clavier (Tab) | 12 | 12 | 3 |

Détail axe, 404 : `color-contrast`, impact serious, 2 nœuds : `.kyw-footer__note` et `span`, couleur `#6b787d` sur `#fbfaf8`, ratio 4,36:1 (seuil 4,5:1).

Accueil : FPS de défilement desktop 60 (pire trame 33 ms) ; mobile 60 (pire trame 17 ms). Le rapport note que les FPS desktop sont mesurés en headless sur GPU logiciel.

## Audit (`audit.mjs`, 3 pages crawlées : /, /menu/, /contact/)

- Résultat : **0 FAIL, 16 WARN**.
- Détail des WARN :
  - no canonical link : 3 (accueil, menu, contact)
  - phrase répétée 2 fois « 9 h 00 à 23 h 00 » : 2 (accueil, contact)
  - no robots.txt : 1 (site)
  - no sitemap : 1 (site)
  - police ttf/otf livrée (use woff2) : 9 (3 fichiers × 3 pages)
- Taille de la page la plus lourde : accueil, environ 823 Ko ; 4 documents HTML ; 1 JS (gz) ; 5 CSS (gz) ; polices 286 ; images 526.

## Journaux

- Build : `/home/user/KYW-test-restaurant/.logs/brasserie-le-bovesse-legacy-revue2-build.log`
- Captures : `/home/user/KYW-test-restaurant/.logs/brasserie-le-bovesse-legacy-revue2-shoot.log`
- Audit : `/home/user/KYW-test-restaurant/.logs/brasserie-le-bovesse-legacy-revue2-audit.log`
