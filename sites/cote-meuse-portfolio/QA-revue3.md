# QA revue 3 : cote-meuse / portfolio (captures, faits)

Build : `scripts/q.sh cote-meuse-portfolio-revue3-build` : exit 0, 8 pages (`dist/cote-meuse/portfolio/`).
Serveur : `dist` sur le port 4501, arrêté après les captures.
Captures : `/home/user/KYW-test-restaurant/.shots-cote-meuse-portfolio-revue3/` (shoot.mjs --crawl --nav). Journal : `.logs/cote-meuse-portfolio-revue3-shoot.log`.
Note : le crawl a capturé 3 pages (accueil, carte, page 404). L'audit a crawlé 7 pages.

## Planches (contact sheets)

`planche.py` a ignoré `--colonnes 4 --largeur 480` (lus comme des fichiers, « ignoré »). Planches produites, 1920 x 5280 px, 19 images chacune :
- Accueil : `/home/user/KYW-test-restaurant/.shots-cote-meuse-portfolio-revue3/home/planche.png`
- Carte (dossier `cote-meuse-item`, URL `/cote-meuse/portfolio/carte/`) : `/home/user/KYW-test-restaurant/.shots-cote-meuse-portfolio-revue3/cote-meuse-item/planche.png`
- 404 : `/home/user/KYW-test-restaurant/.shots-cote-meuse-portfolio-revue3/404/planche.png`

## Chiffres par page (report.json)

| Page | Erreurs console | Requêtes en échec | Axe (violations) | LCP desktop / mobile | CLS desktop / mobile | Débordement X | Éléments cachés (smallTargets) |
|---|---|---|---|---|---|---|---|
| Accueil `/cote-meuse/portfolio/` | 0 | 0 | 0 violation (30 contrastNeedsReview) | 100 ms (span.nom__l1) / 1044 ms (span.nom__w) | 0,002 / 0,011 | non / non | 0 / 0 |
| Carte `/carte/` | 0 | 0 | 0 violation (0 needs review) | 52 ms (p.lead) / 928 ms (p.lead) | 0,002 / 0 | non / non | 0 / 0 |
| 404 | 0 | 0 | 1 violation serious, color-contrast, 2 nœuds (`.kyw-footer__note` et un span : #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) | 32 ms (p) / 216 ms (p) | 0 / 0 | non / non | 1 / 1 (« la page d'accueil » 128x20) |

Scroll FPS (desktop, headless) : 60 fps sur les trois pages (worst frame 17 ms). Mesure desktop : floor, pas matériel réel (notes du rapport).

Mouvement réduit (`reduced`) : hiddenText 0, moving false sur les trois pages.

Clavier : accueil, parcours de focus commençant par le lien « Aller au contenu », puis « Côté Meuse », « La carte MENU 48 € », « Le bateau TROIS PONTS », « La terrasse SUR LA MEUSE »... ; page 404 : focus sort de la page après « la page d'accueil » et « Réalisé par » (body: focus left the page). Champs `noVisibleFocus` non extraits.

Survol (`hover`) : cibles testées, extraites pour accueil, carte et 404 (fichiers h-01 à h-0N par page).

Fichiers de captures : accueil 37 fichiers, carte 39, 404 27 (d-*, m-*, h-*, k-*, r-*, report.json).

## Audit (audit.mjs)

- 0 FAIL, 2 WARN :
  - WARN site : no robots.txt
  - WARN site : no sitemap
- 7 pages crawlées ; page la plus lourde : `/cote-meuse/portfolio/terrasse/`, ~1030 KB (html 4, JS 7 gz, CSS 6 gz, fonts 41, images 971).

## Lignes FAIL

Aucune.

## Journaux

`.logs/cote-meuse-portfolio-revue3-build.log`, `-shoot.log`, `-audit.log`, `-planche-*.log`.
