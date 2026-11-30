# QA revue 1 — oh-happy-food / portfolio (faits)

Build : `sites/oh-happy-food-portfolio` → `dist/oh-happy-food/portfolio/` (exit 0, 7 pages).
Serveur de contrôle : `http://127.0.0.1:4501/oh-happy-food/portfolio/`.
Captures : `.shots-oh-happy-food-portfolio-revue1/`.

## Pages captées (3 dossiers)

| Page | URL | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | `/oh-happy-food/portfolio/` | `/home/user/KYW-test-restaurant/.shots-oh-happy-food-portfolio-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-oh-happy-food-portfolio-revue1/home/planche.png` |
| Ateliers | `/oh-happy-food/portfolio/ateliers/` | `/home/user/KYW-test-restaurant/.shots-oh-happy-food-portfolio-revue1/oh-happy-food-item/` | `/home/user/KYW-test-restaurant/.shots-oh-happy-food-portfolio-revue1/oh-happy-food-item/planche.png` |
| 404 | `/__shoot-missing-page-…` | `/home/user/KYW-test-restaurant/.shots-oh-happy-food-portfolio-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-oh-happy-food-portfolio-revue1/404/planche.png` |

## Chiffres (report.json)

| Indicateur | Accueil | Ateliers | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 2 nœuds `color-contrast` (serious) : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 (seuil 4,5:1) |
| LCP desktop | 84 ms | 168 ms | 40 ms |
| LCP mobile (throttlé) | 3 756 ms | 1 176 ms | 224 ms |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal | non (desktop et mobile) | non | non |
| Éléments hors écran / cachés (offenders) | 0 | 0 | 0 |
| Cibles tactiles petites | 0 | 0 | desktop 1, mobile 1 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège (stuck) | non | non | non |
| Clavier : lien d'évitement en premier | non | non | non |
| FPS défilement desktop / mobile | 60 / 60 | — | — |

Notes :
- Accueil : `loadMs` desktop 141 ms, `settledMs` desktop 4 613 ms, mobile 8 213 ms.
- Ateliers : premier lien clavier « Aller au contenu » présent en premier arrêt clavier.
- 404 : le focus clavier quitte la page après « Réalisé par » (`body: focus left the page`).
- Survol accueil : 7 cibles testées ; `noHoverChange` sur « Oh Happy Food » ; `colorOnly` sur « Voir les ateliers ».
- Survol ateliers : `react` = color ou pixels sur la plupart des cibles ; « Ateliers » sans réaction.

## Audit (`audit.mjs`)

- 6 pages crawlées (l'audit en parcourt plus que les 3 captures).
- Lignes FAIL : 0.
- Lignes WARN : 2 (`site` : pas de `robots.txt`, pas de `sitemap`).
- Poids de la page la plus lourde : `/oh-happy-food/portfolio/` ~2 130 KB (images 1 952 KB, JS 61 Ko gz, CSS 6 Ko gz, polices 89 Ko).

## Points factuels à traiter

1. 404 : contraste insuffisant du pied de page (`.kyw-footer__note`, 4,36:1 pour 4,5:1 requis).
2. Accueil : LCP mobile 3 756 ms (élément `img`).
3. Audit : absence de `robots.txt` et de `sitemap` (WARN).
