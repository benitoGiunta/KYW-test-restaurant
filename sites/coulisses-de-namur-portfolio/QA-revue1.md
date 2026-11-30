# QA revue 1 : coulisses-de-namur-portfolio

Faits extraits des captures et des `report.json` (passe revue1, phase test). Aucune analyse de design.

Build : `scripts/q.sh coulisses-de-namur-portfolio-revue1-build` : exit 0, 7 pages, `dist/coulisses-de-namur/portfolio/`.
Serveur de test : `dist` sur `http://127.0.0.1:4501`, arrêté après les captures.
Journaux : `.logs/coulisses-de-namur-portfolio-revue1-*.log`.

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/coulisses-de-namur/portfolio/` | `/home/user/KYW-test-restaurant/.shots-coulisses-de-namur-portfolio-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-coulisses-de-namur-portfolio-revue1/home/planche.png` |
| Page article `/carte/` | `/home/user/KYW-test-restaurant/.shots-coulisses-de-namur-portfolio-revue1/coulisses-de-namur-item/` | `/home/user/KYW-test-restaurant/.shots-coulisses-de-namur-portfolio-revue1/coulisses-de-namur-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-coulisses-de-namur-portfolio-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-coulisses-de-namur-portfolio-revue1/404/planche.png` |

Le crawl a relevé 6 pages (audit) ; la capture `--crawl --nav` a produit 3 dossiers de pages.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte (item) | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (total / serious) | 0 / 0 | 0 / 0 | 1 / 1 (`color-contrast`, 2 nœuds) |
| Axe contrastNeedsReview | 4 | 0 | 0 |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau (ms) | 120 | 100 | 48 |
| LCP mobile (ms) | 1040 | 1024 | 220 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites bureau / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Éléments WebGL cachés bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus sans style visible | 0 | 0 | 0 |
| Clavier : focus invisible | 0 | 0 | 0 |
| Clavier : piège de focus (stuck) | non | non | non |
| Mouvement réduit : texte masqué / animé | 0 / non | 0 / non | 0 / non |

Notes :
- Accueil : `skipLinkFirst` vaut `false` dans le report, alors que le premier arrêt clavier est le lien « Aller au contenu ». Le champ n'a pas été interprété plus loin.
- Accueil : 6 arrêts clavier relevés au moins, dont « Aller au contenu », « LES COULISSES », « LA CARTE », « MENUS », « LA SALLE », « LA MAISON », « RÉSERVER » (x2), « APPELER », « ITINÉRAIRE ».
- 404 : le focus clavier quitte la page (`body: focus left the page`) ; c'est la fin du parcours, sans piège.
- Bureau : le FPS de défilement est mesuré à 60 (rendu logiciel headless, valeur plancher selon le report).
- Mobile : LCP mesuré en 4x CPU, slow 4G, selon le report.
- Page 404 : violation `color-contrast` (serious) sur 2 nœuds.

## Audit (audit.mjs)

- FAIL : 0
- WARN : 29
  - 27 WARN « sentence repeated 2x » : répétition de phrases sur `/`, `/carte/`, `/formules/`, `/salle/`, `/histoire/`, `/reservation/` (ex. « Midi et soir, du mardi au samedi » sur 6 pages ; « Détail et prix sur la page Facebook du restaurant. » sur 3 pages ; intitulés de plats répétés sur l'accueil).
  - 1 WARN « no robots.txt » (site)
  - 1 WARN « no sitemap » (site)
- Pages crawlées : 6 ; page la plus lourde : `/salle/`, environ 436 Ko, JS 62 Ko (gz), CSS 5 Ko (gz), polices 111, images 254.

## Fichiers non modifiés

Aucun fichier source modifié. Aucun commit. Serveur arrêté.
