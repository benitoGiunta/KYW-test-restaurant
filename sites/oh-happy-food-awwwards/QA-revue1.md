# QA revue 1 : oh-happy-food, variante awwwards (faits, sans analyse de design)

Build : `sites/oh-happy-food-awwwards` → `dist/oh-happy-food/awwwards/` (5 pages construites, exit 0).
Serveur local : `http://127.0.0.1:4502/oh-happy-food/awwwards/` (arrêté après les captures).
Captures : `/home/user/KYW-test-restaurant/.shots-oh-happy-food-awwwards-revue1/` (105 PNG, un dossier par page).
Journaux : `/home/user/KYW-test-restaurant/.logs/oh-happy-food-awwwards-revue1-*.log`.

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil | `.shots-oh-happy-food-awwwards-revue1/home/` | `.shots-oh-happy-food-awwwards-revue1/home/planche.png` |
| 404 (page inexistante) | `.shots-oh-happy-food-awwwards-revue1/404/` | `.shots-oh-happy-food-awwwards-revue1/404/planche.png` |
| Ateliers (`/ateliers/`) | `.shots-oh-happy-food-awwwards-revue1/oh-happy-food-item/` | `.shots-oh-happy-food-awwwards-revue1/oh-happy-food-item/planche.png` |

Note : les planches ont été produites sans les options `--colonnes 4 --largeur 480` (planche.py ne les a pas reconnues et les a prises pour des fichiers : « ignoré 4 », « ignoré 480 »). Dimensions obtenues : 1920 × 5280 px, 19 images chacune.

## Chiffres par page (report.json)

| Mesure | Accueil | 404 | Ateliers |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (8 contrastes « à vérifier ») | 1 `color-contrast` (serious, 2 nœuds) | 0 (10 contrastes « à vérifier ») |
| CLS desktop / mobile | 0,003 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop / mobile (ms) | 492 / 2964 | 32 / 240 | 396 / 2532 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordant (desktop / mobile) | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites (desktop / mobile) | 0 / 0 | 1 / 1 (« la page d'accueil » 128×20) | 0 / 0 |
| Focus clavier absent / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier bloqué | non | non | oui (`stuck: true`, 3 arrêts répétés sur « Demander une date ») |
| Survol : changement couleur seule | 1 (« Appeler Gwen ») | 0 | 1 |
| Survol : cible recouverte | 0 | 0 | 0 |
| Mouvement en réduction de mouvement | non | non | non |

Pages : 4 pages explorées par le crawl (`--crawl --nav`) ; 2 captures hors site (404 et page inconnue) ; le rapport de sortie du crawl a aussi produit le dossier de la page « Ateliers ».

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 2
  - `no robots.txt`
  - `no sitemap`
- Poids de la page la plus lourde : `/oh-happy-food/awwwards/` ≈ 1201 Ko (HTML 5, JS 60 gz, CSS 6 gz, polices 136, images 993).

## Pièges relevés

- Premier lancement du serveur échoué (le processus n'était pas actif) ; relancé avec succès, vérifié en HTTP 200.
- Le crawl a découvert une page « Ateliers » à l'URL `/oh-happy-food/awwwards/ateliers/` ; le dossier de captures correspondant est `oh-happy-food-item`.
