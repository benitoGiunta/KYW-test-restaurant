# QA revue 1 : ne5t-raw-skills (captures, faits)

Build : `scripts/q.sh ne5t-raw-skills-revue1-build` : exit 0, 5 pages construites (journal `.logs/ne5t-raw-skills-revue1-build.log`).
Serveur : `dist/` sur http://127.0.0.1:4504/ (arrêté après les captures).
Crawl : 3 pages capturées (accueil, carte, 404) ; l'audit en compte 4 (`/ne5t/raw-skills/`, `/ne5t/raw-skills/carte/`, `/ne5t/raw-skills/maison/`, 404).

## Pages et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/ne5t/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-ne5t-raw-skills-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-ne5t-raw-skills-revue1/home/planche.png` |
| Carte `/ne5t/raw-skills/carte/` (dossier `ne5t-item`) | `/home/user/KYW-test-restaurant/.shots-ne5t-raw-skills-revue1/ne5t-item/` | `/home/user/KYW-test-restaurant/.shots-ne5t-raw-skills-revue1/ne5t-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-ne5t-raw-skills-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-ne5t-raw-skills-revue1/404/planche.png` |

Chaque planche : 19 vignettes (bureau + mobile), 4 colonnes, largeur 480 px.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (color-contrast, sérieux) |
| LCP bureau (ms) | 120 | 84 | 52 |
| LCP mobile (ms, ralenti) | 1088 | 960 | 300 |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments hors cible tactile (bureau / mobile) | 0 / 0 | 0 / 0 | 1 / 1 |
| Éléments cachés (WebGL, bureau / mobile) | 0 / 0 | 0 / 0 | 0 / 0 |
| Fps défilement mobile | 60 | 61 | 60 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus invisible / sans focus visible / bloqué | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Lien d'évitement en premier | non | non | non |
| Mouvement en mouvement réduit (1,5 s) | non | non | non |

Détail des violations axe :
- 404 : `color-contrast`, 2 nœuds (`.kyw-footer__note` et un `span`), `#6b787d` sur `#fbfaf8`, ratio 4,36:1, seuil 4,5:1.
- Accueil et carte : 0 violation sérieuse ; 11 points « contrast needs review » chacun.

## Audit (audit.mjs, journal `.logs/ne5t-raw-skills-revue1-audit.log`)

- Résultat : 0 FAIL, 4 WARN.
- WARN :
  1. `/ne5t/raw-skills/` : meta description de 190 caractères (cible 50 à 160).
  2. `/ne5t/raw-skills/maison/` : meta description de 175 caractères (cible 50 à 160).
  3. site : absence de robots.txt.
  4. site : absence de sitemap (le build écrit pourtant `sitemap-index.xml` dans `dist/`).
- Poids de la page la plus lourde (accueil) : environ 641 Ko ; HTML 5, JS 1 (gz), CSS 6 (gz), polices 44, images 585.

## Commandes et contrôles

- `pnpm`/`node` via `scripts/q.sh` ; captures via `shoot.mjs --crawl --nav` (Playwright, `/opt/pw-browsers`).
- Aucun fichier source modifié, aucun commit.
