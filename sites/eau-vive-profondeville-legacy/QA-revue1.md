# QA revue 1 : eau-vive-profondeville, variante legacy

Faits seulement (build, captures, audit). Serveur local `dist/` sur 127.0.0.1:4503, arrêté après usage.

## Build

- `scripts/q.sh … build-site.mjs` : exit 0, 6 pages construites, sitemap créé.
- Journal : `/home/user/KYW-test-restaurant/.logs/eau-vive-profondeville-legacy-revue1-build.log`

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/eau-vive-profondeville/legacy/` | `/home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-legacy-revue1/home/` (40 fichiers, report.json) | `/home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-legacy-revue1/home/planche.png` |
| La carte `/la-carte/` | `/home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-legacy-revue1/eau-vive-profondeville-item/` (40 fichiers, report.json) | `/home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-legacy-revue1/eau-vive-profondeville-item/planche.png` |
| 404 (page inexistante) | `/home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-legacy-revue1/404/` (28 fichiers, report.json) | `/home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-legacy-revue1/404/planche.png` |

Planches : 1920 x 5280 px, 19 images chacune, 4 colonnes, largeur 480. `planche.py` a signalé « ignoré 4 » et « ignoré 480 » : les valeurs de `--colonnes` et `--largeur` sont lues comme fichiers, sans effet sur le résultat.

Les pages galerie, contact et le-comptoir sont crawlées par l'audit mais non capturées (le shoot ne couvre que 3 pages).

## Chiffres par page (report.json)

| Indicateur | Accueil | La carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, serious, 2 nœuds) |
| Contrastes à vérifier (axe) | 5 | 0 | n/d |
| CLS desktop / mobile | 0,009 / 0,015 | 0,002 / 0,002 | 0 / 0 |
| LCP desktop / mobile | 444 ms (img) / 728 ms (h1) | 416 ms (h1) / 688 ms (p.lead) | 32 ms / 224 ms (p) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Focus clavier sans indicateur visible | 0 | 0 | 0 |
| Focus invisible | 0 | 0 | 0 |
| Piège clavier (stuck) | non | non | non |
| Lien d'évitement en premier | non | non | non |
| Survol sans changement visuel | 1 sur 7 cibles (« L’Eau Vive, accueil ») | 2 sur 7 (« L’Eau Vive, accueil », « La carte ») | 2 sur 2 (« la page d'accueil », « Réalisé par ») |
| Mouvement réduit (hiddenText / moving) | 0 / false | 0 / false | 0 / false |

Note du rapport : les FPS desktop sont mesurés sur GPU logiciel headless (plancher, non représentatif) ; mobile en CPU x4 et 4G lente.

## Audit (`audit.mjs`)

- 5 pages crawlées ; page la plus lourde `/galerie/` : environ 2565 Ko (images 2167 Ko, fonts 389 Ko, JS 1 Ko gz, CSS 5 Ko gz, html 3 Ko).
- Résultat : **0 FAIL, 70 WARN**.
- Les WARN relevés dans le journal concernent : polices livrées en `ttf/otf` au lieu de `woff2` (galerie et contact, 7 fichiers par page) et « fonts 389 KB (fewer weights, variable font, subset) ».
- Journal complet : `/home/user/KYW-test-restaurant/.logs/eau-vive-profondeville-legacy-revue1-audit.log`

## Lignes FAIL

Aucune.

## Pièges et état

- Aucun fichier source modifié, aucun commit.
- Le hook de sobriété a refusé une fois un `curl -s -o` hors enveloppe ; relancé via `scripts/q.sh`.
- Le shoot complet a dépassé 120 s et a tourné en arrière-plan (environ 6 min).
