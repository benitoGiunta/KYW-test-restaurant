# QA build : le-darville / portfolio

Build : `scripts/build-site.mjs sites/le-darville-portfolio` exit 0 (7 pages, dist/le-darville/portfolio/).
Serveur local : `serve.mjs dist --port 4501`, arrêté après les captures.

## Captures (dossiers et planches)

Le crawl de l'audit a trouvé 6 pages ; la capture (`shoot.mjs --crawl --nav`) n'en a produit que 3.

| Page | Dossier | Planche |
|---|---|---|
| Accueil `/le-darville/portfolio/` | `/home/user/KYW-test-restaurant/.shots-le-darville-portfolio-build/home/` | `/home/user/KYW-test-restaurant/.shots-le-darville-portfolio-build/home/planche.png` |
| Carte `/le-darville/portfolio/menu/` | `/home/user/KYW-test-restaurant/.shots-le-darville-portfolio-build/le-darville-item/` | `/home/user/KYW-test-restaurant/.shots-le-darville-portfolio-build/le-darville-item/planche.png` |
| 404 (page manquante) | `/home/user/KYW-test-restaurant/.shots-le-darville-portfolio-build/404/` | `/home/user/KYW-test-restaurant/.shots-le-darville-portfolio-build/404/planche.png` |

Les dossiers contiennent `report.json` (un par page), les captures `d-*` (bureau) et `m-*` (mobile), `h-*` (survol).
Le premier essai de capture a échoué (serveur non démarré) ; les résultats ci-dessous viennent de la seconde capture, faite serveur actif.

## Chiffres par page (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 1 (`label-content-name-mismatch`, `.header__brand`) | 1 (même règle, `.header__brand`) | 1 (`color-contrast` : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Axe « à vérifier » (contraste) | 20 | 3 | 0 |
| LCP bureau (ms) | 84 | 48 | 32 |
| LCP mobile throttlé (ms) | 1260 (`p.hero__accroche`) | 1148 (`p`) | 212 (`p`) |
| CLS bureau | 0 | 0 | 0 |
| CLS mobile | 0 | 0,019 | 0 |
| Débordement horizontal | non | non | non |
| Petites cibles tactiles | 0 | 0 | 1 (« la page d'accueil », 128×20) |
| Texte masqué / réduit | 0 | 0 | 0 |
| Éléments en GL cachés | aucun | aucun | aucun |
| FPS défilement bureau | 60 | 60 | 61 |
| Mouvement en réduit | non | non | non |
| Tabulations clavier (arrêts) | 12 | 12 | 3 |
| Titre (`<title>`) | « Le D'Arville \| Restaurant gastronomique à Wierde (Namur) » | « La carte \| Le D'Arville » | « Page introuvable · KYW » |

Notes : le FPS bureau tourne en rendu logiciel headless (plancher, pas une mesure réelle). Le mobile est à 4x de ralentissement CPU et 4G lente.

## Audit (audit.mjs)

Résultat : **0 FAIL, 4 WARN**.

- WARN `/le-darville/portfolio/` : meta description de 177 caractères (cible 50 à 160).
- WARN `/le-darville/portfolio/reservation/` : phrase répétée 2 fois : « 12:00 à 14:00, 19:00 à 21:00 ».
- WARN site : pas de `robots.txt`.
- WARN site : pas de `sitemap`.

Audit : 6 pages crawlées, page la plus lourde `/le-darville/portfolio/` (~1761 Ko ; HTML 5, JS 7 gz, CSS 6 gz, polices 109, images 1634).

## Pièges relevés

- `scripts/planche.py` : les options `--colonnes` et `--largeur` ne sont pas reconnues (le parseur `zip(argv[1:-1], argv[2:])` les traite comme des fichiers, avertissements « ignoré 4 » et « ignoré 480 »). Les planches ont été produites avec les valeurs par défaut (1920 × 5280, 19 images chacune).
- `shoot.mjs --crawl` : 6 pages crawlées, 3 captures seulement.
- Le premier lancement de `shoot.mjs` et `audit.mjs` a échoué : le serveur n'était pas encore démarré, et la commande `curl` a été refusée par le hook de sobriété.
