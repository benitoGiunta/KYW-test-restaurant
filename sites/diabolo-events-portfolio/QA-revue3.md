# QA revue 3 — diabolo-events / portfolio

Build : `pnpm build:site` via `scripts/build-site.mjs`, exit 0 (6 pages, sortie `dist/diabolo-events/portfolio/`).
Serveur local : port 4501 (arrêté après les captures). Captures : `.shots-diabolo-events-portfolio-revue3/`.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil | `/home/user/KYW-test-restaurant/.shots-diabolo-events-portfolio-revue3/home/` | `/home/user/KYW-test-restaurant/.shots-diabolo-events-portfolio-revue3/home/planche.png` |
| Carte (`/carte/`) | `/home/user/KYW-test-restaurant/.shots-diabolo-events-portfolio-revue3/diabolo-events-item/` | `/home/user/KYW-test-restaurant/.shots-diabolo-events-portfolio-revue3/diabolo-events-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-diabolo-events-portfolio-revue3/404/` | `/home/user/KYW-test-restaurant/.shots-diabolo-events-portfolio-revue3/404/planche.png` |

Note : le dossier `diabolo-events-item` correspond à la page `/carte/` (nom donné par `shoot.mjs`).

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (color-contrast, serious, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) |
| Contraste à vérifier (axe) | 48 | 6 | 0 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau / mobile (ms) | 144 / 896 | 40 / 936 | 32 / 204 |
| Petites cibles bureau / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Éléments hors champ / cachés | 0 (hiddenText null) | 0 | 0 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège | non | non | non |
| Mouvement réduit : éléments animés | 0 | 0 | 0 |
| FPS défilement bureau | 60 | — | — |

Le FPS bureau tourne en headless sur GPU logiciel (plancher, non mesure matérielle).

## Audit (audit.mjs)

Résultat : **0 FAIL, 7 WARN**. Pages crawlées : 5. Page la plus lourde : `/diabolo-events/portfolio/la-piste/`, environ 555 Ko.

WARN :
- phrase répétée 2 fois, « Du jeudi au dimanche dès 18 h » : `/`, `/carte/`, `/la-piste/`, `/entreprises/`, `/reservation/` (5 WARN)
- site : pas de `robots.txt`
- site : pas de `sitemap`

Note : l'audit signale l'absence de `robots.txt` et de `sitemap`, alors que le build produit `sitemap-index.xml` dans `sites/diabolo-events-portfolio/dist` (sortie de build).

## Journaux

- Build : `.logs/diabolo-events-portfolio-revue3-build.log`
- Captures : `.logs/diabolo-events-portfolio-revue3-shoot.log`
- Audit : `.logs/diabolo-events-portfolio-revue3-audit.log`
