# QA revue 2 — englebert-law / portfolio (avocat-v1)

Build : `pnpm build:site` via `scripts/build-site.mjs`, sortie `dist/englebert-law/portfolio/`, exit 0 (12 pages construites).
Serveur : `.claude/skills/awwwards/scripts/serve.mjs dist --port 4501`, arrêté après contrôle.
URL testée : `http://127.0.0.1:4501/englebert-law/portfolio/`

## Captures et planches

Le shoot (`--crawl --nav`) a produit 3 dossiers de pages (journal `.logs/englebert-law-portfolio-revue2-shoot.log`) :

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil | `/home/user/KYW-test-restaurant/.shots-englebert-law-portfolio-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-englebert-law-portfolio-revue2/home/planche.png` |
| Matières (`/matieres/`) | `/home/user/KYW-test-restaurant/.shots-englebert-law-portfolio-revue2/englebert-law-item/` | `/home/user/KYW-test-restaurant/.shots-englebert-law-portfolio-revue2/englebert-law-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-englebert-law-portfolio-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-englebert-law-portfolio-revue2/404/planche.png` |

Les planches font 1920 x 5280 px, 19 images chacune.

## Chiffres par page (report.json)

| Indicateur | Accueil | Matières | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (color-contrast, serious) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 96 | 44 | 32 |
| LCP mobile (ms, throttled) | 912 | 900 | 204 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors écran (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Éléments cachés (texte masqué, WebGL) | 0 | 0 | 0 |
| Clavier : arrêts de focus | 12 | 12 | 3 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus bloqué | non | non | non |

Détail des violations :
- 404 : `color-contrast`, 2 nœuds : `.kyw-footer__note` et un `span`, texte `#6b787d` sur `#fbfaf8` à 4,36:1 (seuil 4,5:1).
- Accueil et Matières : 5 points `contrastNeedsReview`, sans violation.
- 404 : cible tactile trop petite, « la page d'accueil » 128 x 20 px (desktop et mobile).

Note du rapport : le FPS desktop tourne en headless sur GPU logiciel, à lire comme un plancher.

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 2 (« no robots.txt », « no sitemap »)
- 11 pages explorées ; page la plus lourde : `/englebert-law/portfolio/matieres/liberte-expression/`, environ 297 Ko.

## Limites

- Le shoot n'a couvert que 3 pages, alors que l'audit en a exploré 11.
- Le contrôle des planches n'a pas été relu visuellement (règle sobriété : planches, pas de lecture pièce par pièce).
