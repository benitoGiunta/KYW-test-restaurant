# QA revue 3 : six-boulettes, variante portfolio

Faits extraits des `report.json` et de l'audit. Aucune analyse de design. Serveur de test : `dist/` servi sur `http://127.0.0.1:4531/six-boulettes/portfolio/` (le port 4501 demandé était déjà occupé, EADDRINUSE). Build : exit 0, 6 pages (`dist/six-boulettes/portfolio/`).

## Pages capturées

| Page | URL | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | `/six-boulettes/portfolio/` | `/home/user/KYW-test-restaurant/.shots-six-boulettes-portfolio-revue3/home/` | `/home/user/KYW-test-restaurant/.shots-six-boulettes-portfolio-revue3/home/planche.png` |
| Carte (`/carte/`) | `/six-boulettes/portfolio/carte/` | `/home/user/KYW-test-restaurant/.shots-six-boulettes-portfolio-revue3/six-boulettes-item/` | `/home/user/KYW-test-restaurant/.shots-six-boulettes-portfolio-revue3/six-boulettes-item/planche.png` |
| 404 | `/__shoot-missing-page-*` | `/home/user/KYW-test-restaurant/.shots-six-boulettes-portfolio-revue3/404/` | `/home/user/KYW-test-restaurant/.shots-six-boulettes-portfolio-revue3/404/planche.png` |

Les planches ont été produites sans les options `--colonnes 4 --largeur 480` : `scripts/planche.py` ne lit pas ses options (elles sont prises pour des fichiers, « ignoré 4 », « ignoré 480 »). Chaque planche est donc en largeur par défaut (1920 px, 19 images).

Le shoot a aussi généré un dossier `six-boulettes-item` et un dossier `404` ; le shoot n'a pas écrit de `summary.json` par page, seulement `report.json`.

## Chiffres par page

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (total) | 0 | 0 | 1 (serious : `color-contrast`, 2 nœuds) |
| Axe `color-contrast` détail | aucun | aucun | `.kyw-footer__note` et un `span` : #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1 |
| Contrast needs review | 37 | 6 | 0 |
| LCP desktop (ms) / élément | 76 / `span.loader__name` | 56 / `span.loader__name` | 28 / `p` |
| LCP mobile (ms) / élément | 1020 / `p.hero__baseline` | 996 / `p.lead` | 236 / `p` |
| CLS desktop / mobile | 0,002 / 0 | 0 / 0 | 0 / 0 |
| Chargement load desktop / mobile (ms) | 140 / 2077 | 96 / 2034 | 18 / 405 |
| FPS scroll desktop / mobile (pire trame ms) | 60 (17) / 60 (17) | 60 (17) / 60 (17) | 60 (17) / 61 (17) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (`la page d'accueil` 128×20) |
| H1 desktop / mobile | `6 BOULETTES` / `6 BOULETTES` | `LA CARTE` / `LA CARTE` | `Page introuvable` / idem |
| Clavier : focus sans indicateur visible | aucun | aucun | aucun |
| Clavier : focus invisible | aucun | aucun | aucun |
| Clavier : focus bloqué | non | non | non (focus sort de la page en fin de tabulation, sortie notée) |
| Mouvement réduit : texte caché / animation | 0 / non | 0 / non | 0 / non |

Notes portées par les rapports : les FPS desktop tournent en headless sur GPU logiciel (plancher, pas une mesure matérielle) ; les mesures mobiles sont faites à 4× de ralentissement CPU, 4G lente.

Hover : les cibles des pages sont testées (`h-01` à `h-06` sur l'accueil, `h-01` à `h-07` sur la carte, `h-01`, `h-02` sur le 404). Les réactions relevées vont de `pixels` à `moves` (couleur, bordure, transform) ; le détail par cible est dans `report.json` (clé `hover`).

## Audit (`audit.mjs`, racine 4531)

- Pages explorées : 5.
- Lignes FAIL : 0.
- Lignes WARN : 2.
  - `WARN site  no robots.txt`
  - `WARN site  no sitemap`
- Le build a pourtant écrit `sitemap-index.xml` dans `sites/six-boulettes-portfolio/dist` ; l'audit ne le trouve pas à la racine du serveur de test.
- Poids de la page la plus lourde : environ 801 Ko (HTML 7, JS 62 gz, CSS 7 gz, polices 88, images 638).

## Journaux

- Build : `/home/user/KYW-test-restaurant/.logs/six-boulettes-portfolio-revue3-build.log`
- Shoot : `/home/user/KYW-test-restaurant/.logs/six-boulettes-portfolio-revue3-shoot.log`
- Audit : `/home/user/KYW-test-restaurant/.logs/six-boulettes-portfolio-revue3-audit.log`
- Serveur : `/home/user/KYW-test-restaurant/.logs/serve-portfolio.log` (arrêté, PID 18647)
