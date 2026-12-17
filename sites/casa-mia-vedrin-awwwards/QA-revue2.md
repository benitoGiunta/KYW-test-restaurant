# QA revue 2 — casa-mia-vedrin-awwwards (passe revue2, phase test)

Build : `scripts/q.sh casa-mia-vedrin-awwwards-revue2-build` → exit 0, `dist/casa-mia-vedrin/awwwards/` (5 pages).
Serveur local : `serve.mjs dist --port 4502`, arrêté ensuite (PID 2354).
Captures : `/home/user/KYW-test-restaurant/.shots-casa-mia-vedrin-awwwards-revue2/`
Journaux : `.logs/casa-mia-vedrin-awwwards-revue2-{build,shoot,audit,planche-*}.log`

## Pages

| Page | URL testée | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | `/casa-mia-vedrin/awwwards/` | `.shots-casa-mia-vedrin-awwwards-revue2/home/` | `.shots-casa-mia-vedrin-awwwards-revue2/home/planche.png` |
| Carte | `/casa-mia-vedrin/awwwards/carte/` | `.shots-casa-mia-vedrin-awwwards-revue2/casa-mia-vedrin-item/` | `.shots-casa-mia-vedrin-awwwards-revue2/casa-mia-vedrin-item/planche.png` |
| 404 | `/__shoot-missing-page-…` | `.shots-casa-mia-vedrin-awwwards-revue2/404/` | `.shots-casa-mia-vedrin-awwwards-revue2/404/planche.png` |

Remarque : le crawl a trouvé 4 pages (dont la 404) ; `shoot.mjs` n'a produit que 3 dossiers (accueil, carte, 404).

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (total) | 0 | 0 | 1 |
| Violations axe sérieuses | 0 | 0 | 1 (`color-contrast`, 2 nœuds) |
| Axe contrastNeedsReview | 19 | 12 | 0 |
| CLS desktop | 0 | 0 | 0 |
| CLS mobile | 0,012 | 0 | 0 |
| LCP desktop (ms) | 88 (img) | 84 (p.page-tete__note) | 44 (p) |
| LCP mobile (ms) | 1356 (img) | 1060 (p.page-tete__note) | 236 (p) |
| Chargement load desktop / mobile (ms) | 161 / 2371 | 133 / 2248 | — |
| FPS défilement desktop / mobile | 60 / 60 | 60 / 60 | — |
| Pire trame mobile (ms) | 33 | 17 (desktop 17) | — |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites | aucune | aucune | desktop et mobile : « la page d'accueil » 128x20 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piégé (stuck) / lien d'évitement en premier | non / non | non / non | non / non |
| Mouvement réduit : mouvement / texte caché | non / 0 | non / 0 | non / 0 |
| H1 desktop / mobile | « CASA MIA » / « CASA MIA » | « LA CARTE » / « LA CARTE » | — |
| Hauteur page desktop / mobile (px) | 7295 / 5514 | 12503 / 15384 | — |

Notes du rapport (identiques sur les pages) : FPS desktop mesuré sur rendu logiciel headless (plancher seulement) ; mobile à ralentissement CPU x4 et 4G lente.

## Audit (audit.mjs)

- 4 pages crawlées depuis `http://127.0.0.1:4502/casa-mia-vedrin/awwwards/`.
- Poids de la page la plus lourde : ~439 KB (html 4, JS 61 gz, CSS 6 gz, polices 88, images 280).
- Résultat : **0 FAIL, 2 WARN**.
  - WARN site : pas de `robots.txt`
  - WARN site : pas de `sitemap`

## Fichiers modifiés

Aucun fichier source modifié. Aucun commit. Seuls fichiers créés : ce `QA-revue2.md`, les captures et planches sous `.shots-casa-mia-vedrin-awwwards-revue2/`, et les journaux `.logs/`.
