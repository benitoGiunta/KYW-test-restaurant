# QA revue 1 : bos-taurus / legacy

Faits uniquement, extraits des `report.json`, de `summary.json` et du journal d'audit. Build sur `dist/bos-taurus/legacy/`, servi en local sur le port 4503 (serveur arrêté ensuite). Aucun fichier source modifié, rien commité.

## Étapes

- Build (`scripts/build-site.mjs sites/bos-taurus-legacy`) : exit 0, dossier `dist/bos-taurus/legacy/`.
- Captures (`shoot.mjs --crawl --nav`) : 2 pages capturées (accueil, et page 404 issue de la sonde de page manquante). Le `--nav` n'a trouvé aucun lien vers une autre page. Le crawl ne remonte donc aucune page interne.
- Audit (`audit.mjs`) : 1 page explorée, 0 FAIL, 4 WARN.

## Dossiers et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/bos-taurus/legacy/` | `/home/user/KYW-test-restaurant/.shots-bos-taurus-legacy-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-bos-taurus-legacy-revue1/home/planche.png` (14 images : d-*, m-*) |
| 404 (sonde) | `/home/user/KYW-test-restaurant/.shots-bos-taurus-legacy-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-bos-taurus-legacy-revue1/404/planche.png` (19 images : d-*, m-*) |

Résumé global : `/home/user/KYW-test-restaurant/.shots-bos-taurus-legacy-revue1/summary.json`.

## Chiffres par page

| Indicateur | Accueil | 404 (sonde) |
|---|---|---|
| Erreurs console | 0 | 0 |
| Requêtes en échec | 0 | 0 |
| Violations axe (sérieuses) | 0 (11 à revoir : contraste) | 1 : `color-contrast` x2 (`.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 |
| LCP desktop / mobile (ms) | 124 (img) / 1144 (img) | 56 (p) / 284 (p) |
| Chargement load desktop / mobile (ms) | 105 / 1216 | 43 / 443 |
| FPS défilement desktop / mobile | 61 / 61 (pire trame 17 ms) | 61 / 60 (pire trame 17 ms) |
| Débordement horizontal | non / non | non / non |
| Éléments hors gabarit (offenders) | 0 | 0 |
| Cibles tactiles trop petites | 0 | 1 : « la page d'accueil » 128x20 |
| Mouvement en réduit (reduced) | non | non |
| Mouvement permanent (idleMotion) | non | non |
| Stabilisation du hero (ms) | 2648 | 2234 |
| Survol sans changement | 0 | 2 |
| Survol : contraste seul (colorOnly) | 6 | 0 |
| Texte caché (hiddenTextReduced) | 0 | 0 |
| Clavier : arrêts de tabulation | 12 | 3 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non |
| Clavier : focus bloqué (stuck) | non | non |

Notes des rapports : le FPS desktop est mesuré en headless sur GPU logiciel (plancher, pas une mesure matérielle). Le mobile tourne avec un ralentissement CPU x4 et un 4G lent. Le champ `skipLinkFirst` vaut `false` sur les deux pages, alors que la liste `keyboard.stops` de l'accueil commence par « Aller au contenu » : écart à vérifier.

## Audit (`audit.mjs`)

FAIL : aucun.

WARN (4) :
- `/bos-taurus/legacy/` : phrase répétée 2x : « Côte à l’os Rubia Gallega Espagne 130 € le kilo ».
- `/bos-taurus/legacy/` : phrase répétée 5x : « 18 h 00 à 22 h 00 ».
- `site` : pas de robots.txt.
- `site` : pas de sitemap.

Poids de la page la plus lourde (`/bos-taurus/legacy/`) : environ 674 Ko ; 6 documents HTML, 1 JS (gz), 5 CSS (gz), 56 polices, 606 images.
