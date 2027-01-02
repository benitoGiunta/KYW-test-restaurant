# QA revue 3 : le-royal / raw-skills

Faits extraits des `report.json` et de l'audit. Aucune analyse de design.

Build : `scripts/q.sh le-royal-raw-skills-revue3-build` , exit 0 (sortie dans `dist/le-royal/raw-skills/`).
Serveur : `.claude/skills/awwwards/scripts/serve.mjs dist --port 4504` , racine `/home/user/KYW-test-restaurant/dist`, URL `http://127.0.0.1:4504/le-royal/raw-skills/`. Arrêté après la capture.
Journaux : `.logs/le-royal-raw-skills-revue3-{build,shoot,audit}.log`.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/le-royal/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-le-royal-raw-skills-revue3/home/` | `/home/user/KYW-test-restaurant/.shots-le-royal-raw-skills-revue3/home/planche.png` |
| Carte `/le-royal/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-le-royal-raw-skills-revue3/le-royal-item/` | `/home/user/KYW-test-restaurant/.shots-le-royal-raw-skills-revue3/le-royal-item/planche.png` |
| Page 404 (URL inexistante, capturée par `--crawl`) | `/home/user/KYW-test-restaurant/.shots-le-royal-raw-skills-revue3/404/` | `/home/user/KYW-test-restaurant/.shots-le-royal-raw-skills-revue3/404/planche.png` |

Le dossier `.shots-le-royal-raw-skills-revue3/` contient aussi `summary.json`.
Les planches ont été produites avec les options par défaut de `planche.py` (1920 px de large, 19 images chacune). Les options `--colonnes 4 --largeur 480` ont été passées comme fichiers d'entrée : le script les a ignorées (« ignoré 4 », « ignoré 480 »).

## Chiffres (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (`violations`) | 0 | 0 | 1 (serious) |
| Contraste axe (`contrastNeedsReview`) | 6 | 1 | 0 |
| LCP desktop (ms) | 64 | 60 | 32 |
| LCP mobile, throttled (ms) | 1208 | 1808 | 216 |
| CLS desktop | 0 | 0 | 0 |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (GL hidden) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Hauteur page desktop / mobile (px) | 4012 / 3966 | 3920 / 4371 | 900 / 844 |
| Cibles tactiles < 24 px (desktop) | 8 | 8 | 1 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège (stuck) | non | non | non |
| Lien d'évitement en premier (skipLink) | non | non | non |
| FPS de défilement desktop | n.d. | n.d. | 60 (pire trame 17 ms) |

Détail des violations axe sur la 404 : `color-contrast` (serious), 2 nœuds : `.kyw-footer__note` et un `span`, texte `#6b787d` sur `#fbfaf8`, ratio 4.36:1 (seuil 4.5:1).

Cibles tactiles sous 24 px sur l'accueil (desktop) : « Toute la carte » 128x20, téléphone 97x20, e-mail 180x20, « Accueil » 57x20, « La carte » 62x20, « La place » 64x20, « Infos » 39x20, « Instagram (nouvel onglet) » 100x20.

Notes de l'outil : FPS desktop mesuré en headless sur GPU logiciel (plancher, pas une mesure matérielle). Mobile à 4x de ralentissement CPU, slow 4G.

## Audit (audit.mjs)

- FAIL : 0
- WARN : 7
  - `/le-royal/raw-skills/` : 2 tirets em/en dans le texte visible
  - `/le-royal/raw-skills/carte/` : 2 tirets em/en dans le texte visible
  - `/le-royal/raw-skills/carte/` : phrase répétée 2 fois « Desserts (suggestions vues en photo, à confirmer) »
  - `/le-royal/raw-skills/la-place/` : 4 tirets em/en dans le texte visible
  - `/le-royal/raw-skills/infos/` : 4 tirets em/en dans le texte visible
  - `site` : pas de robots.txt
  - `site` : pas de sitemap
- Poids de la page la plus lourde : `/le-royal/raw-skills/carte/`, environ 837 KB (HTML 7, JS 1 gz, CSS 5 gz, polices 40, images 783).

## Écarts entre crawl et capture

- L'audit indique « 4 pages crawled » (dont `/la-place/` et `/infos/`), mais la capture n'a produit que 3 dossiers (`home`, `le-royal-item`, `404`). Les pages `/la-place/` et `/infos/` n'ont pas de dossier de captures dans cette passe.
