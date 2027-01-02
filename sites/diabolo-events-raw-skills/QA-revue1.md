# QA revue 1 : diabolo-events / raw-skills (captures, audit)

Faits seulement, extraits des `report.json` et de l'audit. Build : `sites/diabolo-events-raw-skills` → `dist/diabolo-events/raw-skills/` (exit 0, 5 pages). Serveur local : `http://127.0.0.1:4504/diabolo-events/raw-skills/` (arrêté après les captures).

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/diabolo-events/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-diabolo-events-raw-skills-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-diabolo-events-raw-skills-revue1/home/planche.png` |
| Carte `/diabolo-events/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-diabolo-events-raw-skills-revue1/diabolo-events-item/` | `/home/user/KYW-test-restaurant/.shots-diabolo-events-raw-skills-revue1/diabolo-events-item/planche.png` |
| Page 404 (URL inexistante volontaire de `shoot.mjs`) | `/home/user/KYW-test-restaurant/.shots-diabolo-events-raw-skills-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-diabolo-events-raw-skills-revue1/404/planche.png` |

Les planches ont été produites avec `planche.py` en ne passant que les fichiers : `--colonnes` et `--largeur` ont été lus comme des fichiers et ignorés (message « ignoré »). Les trois planches font 1920 × 5280 px, 19 images chacune.

## Chiffres par page

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 0 | 0 | 1 règle (`color-contrast`, serious, 2 nœuds) |
| Axe : contrastNeedsReview | 46 | 42 | 0 |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau (ms) | 112 | 72 | 32 |
| LCP mobile (ms, 4x CPU, 4G lent) | 976 | 708 | 216 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments hors écran / cachés (`offenders`) bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Petites cibles tactiles mobile | 0 | 0 | 1 (« la page d'accueil », 128 × 20) |
| Texte caché (reduced) | 0 | 0 | 0 |
| Clavier : focus sans style visible | aucun | aucun | aucun |
| Clavier : focus invisible / piège | aucun / non | aucun / non | aucun / non |
| Clavier : lien d'évitement en premier | non (« ALLER AU CONTENU » présent, en 1er focus) | non (idem) | non |
| FPS de défilement bureau / mobile | 61 / voir report | 60 / voir report | 61 / voir report |

Notes de l'outil : les FPS bureau tournent en headless sur GPU logiciel (plancher, non mesure réelle). Les chiffres mobile sont ceux qui comptent.

Page 404 : le focus clavier sort de la page après « Réalisé par » (`body: focus left the page`), comportement attendu pour une page sans contenu.

Survol : sur l'accueil, 3 cibles réagissent par déplacement, une (« La Chicane – Jura 25 € ») par pixels seulement. La carte : 3 cibles en déplacement. Le 404 : aucun changement au survol (`noHoverChange` sur les 2 cibles).

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 4 WARN**. 4 pages explorées depuis la racine.

WARN :
- `/diabolo-events/raw-skills/` : 3 tirets em/en dans le texte visible (« AI tell », à réécrire).
- `/diabolo-events/raw-skills/carte/` : 3 tirets em/en dans le texte visible.
- site : pas de `robots.txt`.
- site : pas de `sitemap`. (Le build a pourtant créé `sitemap-index.xml` dans `dist` : le contrôle ne le voit pas ou attend un autre nom.)

Poids : page la plus lourde `/diabolo-events/raw-skills/`, ~409 Ko (HTML 4, JS 1 gz, CSS 5 gz, polices 36, images 364).

## Journaux

- build : `/home/user/KYW-test-restaurant/.logs/diabolo-events-raw-skills-revue1-build.log`
- captures : `/home/user/KYW-test-restaurant/.logs/diabolo-events-raw-skills-revue1-shoot.log`
- audit : `/home/user/KYW-test-restaurant/.logs/diabolo-events-raw-skills-revue1-audit.log`
- planches : `/home/user/KYW-test-restaurant/.logs/diabolo-events-raw-skills-revue1-planche.log`
