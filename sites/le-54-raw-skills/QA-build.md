# QA build : le-54 · raw-skills

Faits uniquement. Build, captures et audit lancés le 2027-01-01 via `scripts/q.sh`. Journaux complets dans `.logs/`.

## Build

- `node scripts/build-site.mjs sites/le-54-raw-skills` : exit 0, 5 pages construites, sortie dans `dist/le-54/raw-skills/`.
- Aucune ligne « error » dans le journal `.logs/le-54-raw-skills-build-build.log`.

## Serveur de test

- `serve.mjs dist --port 4504`, PID 29089, arrêté après les captures. Réponse HTTP 200 avant les captures.

## Pages

| Page | URL | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | `/le-54/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-le-54-raw-skills-build/home/` | `/home/user/KYW-test-restaurant/.shots-le-54-raw-skills-build/home/planche.png` |
| Carte (le-54-item) | `/le-54/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-le-54-raw-skills-build/le-54-item/` | `/home/user/KYW-test-restaurant/.shots-le-54-raw-skills-build/le-54-item/planche.png` |
| 404 | `/__shoot-missing-page-…` (page inexistante) | `/home/user/KYW-test-restaurant/.shots-le-54-raw-skills-build/404/` | `/home/user/KYW-test-restaurant/.shots-le-54-raw-skills-build/404/planche.png` |

Le crawl (`audit.mjs`) annonce 4 pages explorées ; `shoot.mjs --crawl --nav` en a photographié 3 (dossiers ci-dessus). La quatrième page n'a pas de dossier de captures.

Planches : `planche.py` a été lancé avec `--colonnes 4 --largeur 480`, mais le script traite les valeurs de ces options comme des images (« ignoré 4 », « ignoré 480 »). Les planches ont donc été produites avec les valeurs par défaut (3 colonnes, 640 px), soit 1920 × 5280 px, 19 images chacune.

## Chiffres par page (report.json)

| Mesure | 404 | Accueil | Carte |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 1 (serious) : `color-contrast` ×2 (`.kyw-footer__note`, `span`, #6b787d sur #fbfaf8, 4,36:1, 4,5:1 requis) | 0 | 0 |
| Contraste « à vérifier » (axe) | 0 | 12 | 4 |
| LCP desktop (ms) | 36 | 132 | 92 |
| LCP mobile (ms) | 252 | 984 | 1016 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 1 / 1 | 0 / 0 | 0 / 0 |
| Éléments cachés (WebGL) | aucun | aucun | aucun |
| Clavier : focus sans style visible | 0 | 0 | 0 |
| Clavier : focus invisible | 0 | 0 | 0 |
| Clavier : focus bloqué | non | non | non |
| Lien d'évitement en premier | non | non | non |
| Survol sans changement | 2 | 0 | 0 |

Mouvement : aucun mouvement au repos sur les trois pages (`idleMotion: false`) ; FPS de défilement 60 sur la page 404 (`shoot`) et 61 sur l'accueil (worst frame 17 ms).

## Audit (`audit.mjs`)

- Résultat : **0 FAIL, 2 WARN**.
- WARN site : `no robots.txt`.
- WARN site : `no sitemap`. (Le build a pourtant créé `sitemap-index.xml` dans `dist/`; l'audit ne le détecte pas.)
- Poids de la page la plus lourde : `/le-54/raw-skills/maison/`, environ 372 KB (HTML 5, JS 1 gz, CSS 6 gz, polices 45, images 316).

## Fichiers non modifiés

Aucun fichier source modifié. Aucun commit.
