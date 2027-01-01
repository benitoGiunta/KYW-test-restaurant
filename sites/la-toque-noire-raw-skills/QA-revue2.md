# QA revue 2 — la-toque-noire / raw-skills

Faits seulement (build, captures, audit). Aucun fichier source modifié, aucun commit.

## Build

- `scripts/build-site.mjs sites/la-toque-noire-raw-skills` : exit 0, 5 pages construites, sitemap créé.
- Journal : `/home/user/KYW-test-restaurant/.logs/la-toque-noire-raw-skills-revue2-build.log`

## Pages

Les captures couvrent 3 dossiers (le crawl de l'audit en trouve 4 : voir plus bas).

| Page | URL testée | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | /la-toque-noire/raw-skills/ | `/home/user/KYW-test-restaurant/.shots-la-toque-noire-raw-skills-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-la-toque-noire-raw-skills-revue2/home/planche.png` |
| Carte | /la-toque-noire/raw-skills/carte/ | `/home/user/KYW-test-restaurant/.shots-la-toque-noire-raw-skills-revue2/la-toque-noire-item/` | `/home/user/KYW-test-restaurant/.shots-la-toque-noire-raw-skills-revue2/la-toque-noire-item/planche.png` |
| 404 | URL inexistante (`__shoot-missing-page-*`) | `/home/user/KYW-test-restaurant/.shots-la-toque-noire-raw-skills-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-la-toque-noire-raw-skills-revue2/404/planche.png` |

Les planches sont produites par `scripts/planche.py` (1920 px de large, 19 vignettes chacune). Le script a affiché « ignoré 4 » et « ignoré 480 » : les valeurs des options `--colonnes` et `--largeur` sont lues comme des fichiers, sans effet sur la planche.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 0 | 0 | 1 sérieuse (color-contrast, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Axe : à vérifier (contraste) | 15 | 16 | 0 |
| LCP bureau | 76 ms | 76 ms | 32 ms |
| LCP mobile | 900 ms | 876 ms | 228 ms |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| FPS défilement bureau / mobile | 61 / 60 | 61 / 60 | 60 / 61 |
| Cibles tactiles trop petites bureau / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil », 128x20) |
| Éléments cachés (texte, mouvement réduit) | 0 / non | 0 / non | 0 / non |
| Survol : pas de changement visible | 1 (« Réserver par téléphone ») | 1 (« Entrées 11 ») | 2 (« la page d'accueil », « Réalisé par ») |
| Survol : changement de couleur seul | 0 | 1 (« Réserver par téléphone ») | 0 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 (le focus quitte la page après le 2e arrêt) |
| Clavier : focus non visible / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège | non | non | non |

Le premier arrêt clavier de l'accueil et de la carte est « Aller au contenu ». Le champ `skipLinkFirst` vaut `false` sur les trois pages.

## Audit (audit.mjs)

- Pages crawlées : 4 (`/`, `/carte/`, et deux pages supplémentaires trouvées par le crawl). Page la plus lourde : `/la-toque-noire/raw-skills/`, environ 83 Ko (HTML 11, JS 1 gz, CSS 6 gz, polices 55, images 11).
- Résultat : **0 FAIL, 2 WARN**.
  - WARN site : pas de `robots.txt`.
  - WARN site : pas de `sitemap`.

## Notes

- Le serveur local (port 4504) a été lancé, les captures et l'audit ont tourné sous le même appel, puis `kill` a répondu « No such process » : il était déjà arrêté.
- Le rapport indique que les FPS bureau sont mesurés sur GPU logiciel headless (plancher, non représentatif).
