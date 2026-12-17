# QA build : la-cittadella-legacy (passe build, étape test)

Serveur local : `dist/` servi sur `http://127.0.0.1:4503/la-cittadella/legacy/` (arrêté après les captures).
Build : `scripts/build-site.mjs sites/la-cittadella-legacy` exit 0, 8 pages construites.

## Pages capturées

Le crawl de l'audit trouve 7 pages ; `shoot.mjs --crawl --nav` n'a capturé que 3 dossiers (accueil, une fiche carte, page 404).

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/la-cittadella/legacy/` | `/home/user/KYW-test-restaurant/.shots-la-cittadella-legacy-build/home/` | `/home/user/KYW-test-restaurant/.shots-la-cittadella-legacy-build/home/planche.png` |
| Carte `/la-carte/` | `/home/user/KYW-test-restaurant/.shots-la-cittadella-legacy-build/la-cittadella-item/` | `/home/user/KYW-test-restaurant/.shots-la-cittadella-legacy-build/la-cittadella-item/planche.png` |
| 404 (URL inexistante) | `/home/user/KYW-test-restaurant/.shots-la-cittadella-legacy-build/404/` | `/home/user/KYW-test-restaurant/.shots-la-cittadella-legacy-build/404/planche.png` |

Synthèse : `/home/user/KYW-test-restaurant/.shots-la-cittadella-legacy-build/summary.json`.
Journaux : `/home/user/KYW-test-restaurant/.logs/la-cittadella-legacy-build-shoot.log`, `.logs/la-cittadella-legacy-build-audit.log`.

## Chiffres par page (report.json)

| Indicateur | Accueil | Carte (la-carte) | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations serious | 1 (`label-content-name-mismatch`) | 1 (`label-content-name-mismatch`) | 1 (`color-contrast`) |
| Axe : contrastes à revoir | 0 | 0 | 0 |
| CLS mobile / desktop | 0,038 / 0,016 | 0,001 / 0,003 | 0 / 0 |
| LCP mobile / desktop | 732 ms (img) / 272 ms (img) | 652 ms (p.lead) / 244 ms (h1) | 216 ms (p) / 36 ms (p) |
| Débordement horizontal mobile / desktop | non / non | non / non | non / non |
| Cibles tactiles petites (desktop / mobile) | 3 / 7 | 0 / 1 | 1 / 1 |
| Focus clavier invisible | 0 | 0 | 0 |
| Focus clavier sans style visible | 2 (« Pizzas », « Pâtes ») | 0 | 0 |
| Lien d'évitement en premier | non | non | non |
| Clavier bloqué | non | non | non |
| Survol sans changement | 1 (« Pizzas ») | 0 | 2 |
| Survol changeant seulement la couleur | 6 | 5 | 0 |
| Mouvement en réduit (hidden text / moving) | 0 / non | 0 / non | 0 / non |
| FPS desktop / mobile (scroll) | 60 / 60 | - | - |

Détail des cibles petites (desktop, accueil) : « Toute la carte, plat par plat » 184x17, « Livraison et à emporter » 161x17, « Shixart1985 » 59x17.
Détail des cibles petites (mobile, accueil) : « La Cittadella » 141x22, « Pizzas » 64x23, « Pâtes » 56x23, « Les classiques maison » 223x23, « Salades » 77x23, « Desserts » 88x23, « Shixart1985 » 59x17.

## Audit (audit.mjs)

- 7 pages explorées ; poids de la page la plus lourde : `/la-cittadella/legacy/` ~631 Ko.
- Résultat : **0 FAIL**, **44 WARN**.
- Exemples de WARN : fonte `.ttf/.otf` livrée (utiliser woff2) et fonts 376 Ko (variable, subset, moins de graisses) sur `/commander-a-l-avance/`.

## Pièges constatés

- `shoot.mjs` a d'abord échoué (ERR_CONNECTION_REFUSED) parce que le serveur n'était pas démarré : la commande « serveur en arrière-plan » avait été refusée par le hook avant exécution. Relancé et vérifié (HTTP 200) avant la capture.
- `scripts/planche.py` : l'analyse des options lit `--colonnes` et `--largeur` comme des fichiers (avertissements « ignoré 4 » et « ignoré 480 »). Les planches sont sorties en 1920 px de large (4 colonnes de 480), donc utilisables, mais le parseur est fragile.
- Le dossier `404/` contient la page d'erreur servie pour une URL inexistante (`__shoot-missing-page-…`), capturée comme une page à part entière ; ses chiffres ne concernent pas une page du site.
- `shoot.mjs --crawl` a produit 3 dossiers alors que l'audit en explore 7 : les 4 pages du crawl restantes (autres que l'accueil, la carte et le 404) ne sont pas couvertes par des captures dans ce passage.
