# QA revue 2 — bayti / awwwards (faits)

Build : `sites/bayti-awwwards` → `dist/bayti/awwwards/` (exit 0, 5 pages construites).
Serveur de test : `http://127.0.0.1:4502/bayti/awwwards/` (arrêté après contrôle).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/bayti/awwwards/`) | `/home/user/KYW-test-restaurant/.shots-bayti-awwwards-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-bayti-awwwards-revue2/home/planche.png` |
| Carte (`/bayti/awwwards/carte/`) | `/home/user/KYW-test-restaurant/.shots-bayti-awwwards-revue2/bayti-item/` | `/home/user/KYW-test-restaurant/.shots-bayti-awwwards-revue2/bayti-item/planche.png` |
| 404 (`/__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-bayti-awwwards-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-bayti-awwwards-revue2/404/planche.png` |

Note : la page `/bayti/awwwards/reservation/` est crawlée par l'audit mais n'a pas de dossier de captures (le shoot a traité 3 pages).
Note : les planches ont été générées par `scripts/planche.py` ; le script affiche « ignoré 4 » et « ignoré 480 » (les valeurs de `--colonnes` et `--largeur` sont prises comme images). Les planches sortent malgré tout à 1920 px de large, 19 images chacune.

## Chiffres (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (13 contraste « à vérifier ») | 0 (5 contraste « à vérifier ») | 1 grave : `color-contrast` ×2 (`.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1, 4,5:1 requis) |
| CLS desktop | 0,02 | 0,005 | 0 |
| CLS mobile | 0,02 | 0,005 | 0 |
| LCP desktop (ms, élément) | 124 (img) | 136 (img) | 52 (p) |
| LCP mobile (ms, élément) | 1960 (img) | 1768 (img) | 232 (p) |
| Débordement horizontal (desktop / mobile) | non / non | non / non | non / non |
| Éléments cachés (`hiddenText`) | 0 | 0 | 0 |
| Cibles tactiles petites | 0 | 0 | 1 (« la page d'accueil » 128×20) |
| Hover sans changement | 0 | 1 (« Carte » h-04) | 2 (« la page d'accueil », « Réalisé par ») |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piégé | non | non | non |
| FPS scroll desktop / mobile (worst frame) | 60 / 60 (17 ms) | 60 / 60 (17 ms) | 60 / 60 (17 ms) |
| Mouvement au repos (`idleMotion`) | oui (au top) | oui (au top) | non |
| Mouvement réduit (`moving`) | non | non | non |
| Titre `<title>` | « Bayti \| Cuisine du Moyen-Orient à Namur » | « Carte \| Bayti » | « Page introuvable · KYW » |
| Poids page (audit) | ~1117 Ko (accueil, HTML 6, JS 60 gz, CSS 6 gz, polices 80, images 964) | | |

Notes :
- Le report indique que les FPS desktop sont ceux d'un GPU logiciel headless (plancher, pas mesure réelle).
- `skipLinkFirst` vaut `false` sur les trois pages ; le lien « Aller au contenu » apparaît bien en premier arrêt clavier sur l'accueil et la carte.
- Le contraste « à vérifier » (contrastNeedsReview) est un signal non tranché par axe, non compté comme violation.

## Audit SEO / métadonnées (audit.mjs)

- Résultat : **0 FAIL, 3 WARN**, 4 pages crawlées.
- WARN `/bayti/awwwards/reservation/` : phrase répétée 2 fois : « Comptoir 11 h à 19 h Restaurant 18 h à 21 h ».
- WARN `site` : pas de `robots.txt`.
- WARN `site` : pas de `sitemap`.
