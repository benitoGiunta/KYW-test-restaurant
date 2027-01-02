# QA revue 1 · de-vous-a-nous · raw-skills

Faits extraits des report.json (captures et audit), sans analyse de design.
Serveur : `dist` sur http://127.0.0.1:4504/de-vous-a-nous/raw-skills/ (arrêté après les mesures).

## Build

- `scripts/build-site.mjs sites/de-vous-a-nous-raw-skills` : exit 0, 5 pages construites, sitemap créé.
- Journal : `.logs/de-vous-a-nous-raw-skills-revue1-build.log`.

## Captures et planches

Dossier de captures : `/home/user/KYW-test-restaurant/.shots-de-vous-a-nous-raw-skills-revue1/`

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/`) | `.shots-de-vous-a-nous-raw-skills-revue1/home/` | `.shots-de-vous-a-nous-raw-skills-revue1/home/planche.png` |
| La carte (`/carte/`) | `.shots-de-vous-a-nous-raw-skills-revue1/de-vous-a-nous-item/` | `.shots-de-vous-a-nous-raw-skills-revue1/de-vous-a-nous-item/planche.png` |
| 404 (page manquante) | `.shots-de-vous-a-nous-raw-skills-revue1/404/` | `.shots-de-vous-a-nous-raw-skills-revue1/404/planche.png` |

Note : les planches ont été produites sans `--colonnes 4 --largeur 480` (`planche.py` a traité ces options comme des fichiers, voir journaux `.logs/de-vous-a-nous-raw-skills-revue1-planche-*.log`). Les planches existent (1920 x 5280, 19 images chacune) mais la mise en page par défaut a été utilisée.

## Chiffres par page (report.json)

| Mesure | Accueil | La carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (color-contrast, serious, 2 nœuds) |
| Axe contrastNeedsReview | 35 | 22 | 0 |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau (ms) | 200 | 68 | 60 |
| LCP mobile (ms) | 1032 | 1024 | 240 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments cachés (GL) bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Petites cibles bureau / mobile | 3 / 3 | 7 / 7 | 1 / 1 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus bloqué | non | non | n/a (focus sort de la page) |
| FPS défilement bureau / mobile | 61 / 60 | voir report.json | voir report.json |

Petites cibles (accueil) : « La maison et son chef » 164x18, « 071 47 47 03 » 93x16, « restaurantdevousanous@ya… » 227x16.

Les notes des rapports indiquent : FPS bureau mesuré en rendu logiciel headless (plancher, pas une mesure matérielle), mobile en ralentissement CPU x4 et slow 4G.

## Audit (audit.mjs)

- 4 pages explorées depuis l'URL racine.
- Page la plus lourde : `/de-vous-a-nous/raw-skills/maison/` (~1108 KB ; HTML 5, JS 1 gz, CSS 6 gz, polices 52, images 1044 KB).
- Résultat : **0 FAIL, 2 WARN**.
  - WARN site : pas de `robots.txt`.
  - WARN site : pas de `sitemap`. (Le build a pourtant créé `sitemap-index.xml` dans `dist/` : à vérifier sur la racine servie.)

Journal : `.logs/de-vous-a-nous-raw-skills-revue1-audit.log`.

## Journaux

- Capture : `.logs/de-vous-a-nous-raw-skills-revue1-shoot.log`
- Audit : `.logs/de-vous-a-nous-raw-skills-revue1-audit.log`
