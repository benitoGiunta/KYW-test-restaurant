# QA revue 1 : rive-avocats / awwwards (avocat-v1)

Build : `dist/rive-avocats/awwwards/` (7 pages, `scripts/build-site.mjs`, rc 0, aucune erreur).
Serveur local : `.claude/skills/awwwards/scripts/serve.mjs dist --port 4502`, arrêté après usage.
Captures : `.shots-rive-avocats-awwwards-revue1/` (dossiers `home`, `rive-avocats-item`, `404`, `summary.json`).
Audit : `.logs/rive-avocats-awwwards-revue1-audit.log` (journal complet).

Note : une première passe de captures a échoué (serveur tué en cours de route, `ERR_CONNECTION_REFUSED` sur la page item). Elle a été refaite entièrement ; seuls les résultats de la seconde passe sont retenus.

## Planches (contact sheets)

- Accueil : `/home/user/KYW-test-restaurant/.shots-rive-avocats-awwwards-revue1/home/planche.png`
- Page item (Matières) : `/home/user/KYW-test-restaurant/.shots-rive-avocats-awwwards-revue1/rive-avocats-item/planche.png`
- 404 : `/home/user/KYW-test-restaurant/.shots-rive-avocats-awwwards-revue1/404/planche.png`

## Faits par page

| Donnée | Accueil `/` | Matières `/matieres/` | 404 (URL inexistante) |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 (`color-contrast` x2 : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Axe : à vérifier (needs review) | 5 | 1 | 0 |
| LCP desktop | 528 ms (`p.chapo`) | 88 ms | 56 ms |
| LCP mobile (throttled) | 2160 ms (`p.chapo`) | 1880 ms | 216 ms |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| FPS desktop / mobile (scroll) | 60 / 60 | 60 / 60 | 61 / 61 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles petites (desktop) | 0 | 0 | 1 (« la page d'accueil », 128x20) |
| Éléments cachés réduits (reduced motion) | 0 | 0 | 0 |
| Mouvement en reduced motion | non | non | non |
| Focus clavier sans indicateur visible | 0 | 0 | 0 |
| Focus invisible | 0 | 0 | 0 |
| Lien d'évitement en premier | non | non | non |
| Hover sans changement visuel | 0 | 1 | 2 |
| Pixels de contraste hors seuil (colorOnly) | 2 | 1 | 0 |
| Titre / H1 | « Avocates à Namur \| Rive Avocats » / « Rive Avocats » | « Matières \| Rive Avocats » / « Matières » | « Page introuvable · KYW » / « Page introuvable » |

Notes : FPS desktop mesuré en headless logiciel (plancher, non représentatif). Pour les pages Accueil et Matières, WebGL absent (`glOn` faux). L'animation d'idle est active sur l'accueil et la page Matières, et inactive sur le 404.

## Audit (audit.mjs)

- Pages crawlées : 6 (`http://127.0.0.1:4502/rive-avocats/awwwards/`). Captures : 3 (accueil, Matières, 404), la capture ne couvre pas les 6 pages.
- Lignes FAIL : aucune. **0 FAIL.**
- Lignes WARN : **3 WARN**
  1. `/rive-avocats/awwwards/matieres/` : phrase répétée 3 fois : « Me Juliette Richir et Me Violaine Velle ».
  2. `site` : pas de `robots.txt`.
  3. `site` : pas de `sitemap`.
- Poids de la page la plus lourde : accueil, environ 493 Ko (HTML 4, JS 60 gz, CSS 5 gz, polices 55, images 368).
