# QA revue 1 : le-myconos-legacy (captures)

Build : `pnpm build:site` via `scripts/build-site.mjs`, exit 0, 6 pages (404, index, les-allergenes, menu, plan, presse).
Serveur de test : `dist/` sur http://127.0.0.1:4503/le-myconos/legacy/ (arrêté après les captures).
Audit de liens/poids : `audit.mjs`, 5 pages explorées, **0 FAIL, 50 WARN**.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/le-myconos/legacy/`) | `/home/user/KYW-test-restaurant/.shots-le-myconos-legacy-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-le-myconos-legacy-revue1/home/planche.png` |
| Carte (`/menu/`) | `/home/user/KYW-test-restaurant/.shots-le-myconos-legacy-revue1/le-myconos-item/` | `/home/user/KYW-test-restaurant/.shots-le-myconos-legacy-revue1/le-myconos-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-le-myconos-legacy-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-le-myconos-legacy-revue1/404/planche.png` |

Note : `shoot.mjs --crawl` a explore 5 pages, mais 3 dossiers de captures seulement ont été produits. Les autres pages de l'audit ne sont pas capturées.
Note : `planche.py` a ignoré `--colonnes 4` et `--largeur 480` (lus comme fichiers, avertissement « ignoré »), la planche est sortie en 1920 × 5280 px, 19 vignettes, disposition par défaut.

## Chiffres par page

| Mesure | Accueil | Carte (/menu/) | 404 |
|---|---|---|---|
| Erreurs console (`errors`) | 0 | 0 | 0 |
| Requêtes en échec (`failed`) | 0 | 0 | 0 |
| Violations axe (`a11y.violations`) | 0 | 0 | 1 (color-contrast, serious) |
| Contraste à vérifier (`contrastNeedsReview`) | 4 | 0 | 0 |
| LCP desktop (ms) | 440 | 452 | 52 |
| LCP mobile (ms, throttled) | 1512 (h1#titre) | 764 | 228 |
| CLS desktop | 0.002 | 0.064 | 0 |
| CLS mobile | 0.002 | 0.047 | 0 |
| loadMs desktop / mobile (ms) | 745 / 2142 | 761 / 1476 | 23 / 407 |
| FPS scroll desktop / pire frame (ms) | 61 / 17 | 61 / 17 | 60 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments en débordement (offenders) | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites (smallTargets) | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128×20) |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus invisible / sans focus visible / bloqué | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Lien d'évitement en premier | non | non | non |
| Hauteur de page desktop / mobile (px) | 5654 / 6898 | 10052 / 11680 | 900 / 844 |
| WebGL présent | non | non | non |
| Mouvement réduit : texte masqué / animation | 0 / non | 0 / non | 0 / non |

Détail des violations et écarts :
- Accueil, contraste à vérifier : 4 éléments.
- 404, `color-contrast` (serious), 2 nœuds : `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8`, 4,36:1 (seuil 4,5:1).

## Audit (audit.mjs)

- FAIL : 0
- WARN : 50

## Fichiers

- Aucun fichier source modifié, aucun commit.
- Serveur arrêté (PID 24552, fichier `.logs/serve-legacy.pid`).
