# QA build : grains-de-folie-awwwards (passe build, phase test)

Build : `scripts/q.sh grains-de-folie-awwwards-build-build` : exit 0, 5 pages construites (`dist/grains-de-folie/awwwards/`).
Serveur local : `.claude/skills/awwwards/scripts/serve.mjs dist --port 4502`, arrêté après les captures.
Audit : `http://127.0.0.1:4502/grains-de-folie/awwwards/`, journal `.logs/grains-de-folie-awwwards-build-audit.log`.

## Pages

| Page | URL testée | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | `/grains-de-folie/awwwards/` | `/home/user/KYW-test-restaurant/.shots-grains-de-folie-awwwards-build/home/` | `/home/user/KYW-test-restaurant/.shots-grains-de-folie-awwwards-build/home/planche.png` |
| Carte (« Les formules ») | `/grains-de-folie/awwwards/carte/` | `/home/user/KYW-test-restaurant/.shots-grains-de-folie-awwwards-build/grains-de-folie-item/` | `/home/user/KYW-test-restaurant/.shots-grains-de-folie-awwwards-build/grains-de-folie-item/planche.png` |
| 404 | `/__shoot-missing-page-*` | `/home/user/KYW-test-restaurant/.shots-grains-de-folie-awwwards-build/404/` | `/home/user/KYW-test-restaurant/.shots-grains-de-folie-awwwards-build/404/planche.png` |

Les planches font 1920 × 5280 px (4 colonnes × 480 px). L'audit a crawlé 4 pages ; le shoot en a capturé 3 (accueil, carte, 404).

## Chiffres (rapports `report.json`)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 2 `color-contrast` (serious) | 1 `color-contrast` (serious) | 2 `color-contrast` (serious) |
| CLS desktop / mobile | 0 / 0 | 0,001 / 0 | 0 / 0 |
| LCP desktop / mobile (ms) | 116 / 2460 (`p.lead` / `img`) | 56 / 920 (`h2.n` / `p.lead`) | 40 / 220 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| FPS défilement desktop / mobile | 60 / 60 | 60 / 60 | 60 / 61 |
| Cibles tactiles < 24 px desktop / mobile | 6 / 8 | 6 / 5 | 1 / 1 |
| Cibles au survol sans réaction | 0 sur 4 | 0 sur 7 | 2 sur 2 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus non visible / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : `skipLinkFirst` / bloqué | false / false | false / false | false / false |
| Mouvement idle | oui | non | non |

Détail des violations axe :
- Accueil : `.horloge` (#ffffff sur #e8e6e0, 1,24:1, requis 4,5:1) ; `.aiguille__h` (#b8400c sur #e8e6e0, 4,45:1, requis 4,5:1).
- Carte : `.horloge` (#ffffff sur #e8e6e0, 1,24:1, requis 4,5:1).
- 404 : `.kyw-footer__note` et `span` (#6b787d sur #fbfaf8, 4,36:1, requis 4,5:1).

Cibles au survol sans réaction (404) : `a « la page d'accueil »` et `a « Réalisé par »`.

Notes de l'outil : les FPS desktop sont mesurés en headless sur GPU logiciel (plancher, pas une mesure matérielle) ; le mobile tourne en ralentissement CPU 4x, slow 4G.

## Audit (`audit.mjs`)

- 0 FAIL, 2 WARN :
  - `site` : pas de `robots.txt`.
  - `site` : pas de `sitemap`. Le build a pourtant écrit `sitemap-index.xml` dans `sites/grains-de-folie-awwwards/dist` ; le contrôle ne le trouve pas à la racine du site servi.
- Poids de la page la plus lourde (`/grains-de-folie/awwwards/`) : environ 883 Ko ; HTML 5, JS 61 (gz), CSS 6 (gz), polices 75, images 737.
