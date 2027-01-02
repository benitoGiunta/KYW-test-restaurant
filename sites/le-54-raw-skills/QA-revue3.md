# QA revue 3 — le-54 / raw-skills

Faits extraits des report.json (shoot.mjs) et de l'audit (audit.mjs). Serveur : http://127.0.0.1:4504/le-54/raw-skills/ (dist/ construit sans erreur, exit 0).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/le-54/raw-skills/`) | `/home/user/KYW-test-restaurant/.shots-le-54-raw-skills-revue3/home/` | `/home/user/KYW-test-restaurant/.shots-le-54-raw-skills-revue3/home/planche.png` |
| Carte (`/le-54/raw-skills/carte/`) | `/home/user/KYW-test-restaurant/.shots-le-54-raw-skills-revue3/le-54-item/` | `/home/user/KYW-test-restaurant/.shots-le-54-raw-skills-revue3/le-54-item/planche.png` |
| Page 404 (`/__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-le-54-raw-skills-revue3/404/` | `/home/user/KYW-test-restaurant/.shots-le-54-raw-skills-revue3/404/planche.png` |

Chaque dossier contient 13 captures desktop (d-*.png) et 6 mobiles (m-*.png). Les planches font 1920 x 5280 px (4 colonnes, 480 px).

Avertissement planche : `scripts/planche.py` a lu les valeurs `4` et `480` comme des fichiers (« ignoré »). Les planches ont été produites malgré tout, à la largeur demandée.

Manque : la page `/le-54/raw-skills/maison/` est comptée par l'audit (« 4 pages crawled », plus lourde page) mais n'a pas de dossier de captures (« 3 pages shot »).

## Chiffres par page

| Métrique | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console (desktop) | 1 : `pageerror: Transition was aborted because of invalid state. ViewTransition opt-in disabled` | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe violations | 0 (contrastNeedsReview : 8) | 0 (contrastNeedsReview : 0) | 1 serious : color-contrast, 2 nœuds (`.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 136 (img.losange__img) | 88 | 44 |
| LCP mobile (ms, 4x CPU, 4G lent) | 1020 (img.losange__img) | 932 | 236 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (glHidden) | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 : « la page d'accueil » 128x20 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus invisible / non visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège (stuck) | non | non | non |
| Clavier : skipLinkFirst | false | false | false |
| FPS scroll desktop / mobile | 61 / 60 | 61 / 60 | 60 / 60 |
| Mouvement réduit : texte caché / animation | 0 / non | 0 / non | 0 / non |

Notes : les FPS desktop tournent en headless sur GPU logiciel (valeur plancher). Le mobile tourne en CPU 4x ralenti.

Le champ `skipLinkFirst` vaut false sur les trois pages, alors que la liste des arrêts de l'accueil et de la carte commence par le lien « Aller au contenu ». Le rapport ne tranche pas cet écart.

## Audit (audit.mjs)

- FAIL : 0
- WARN : 2
  - site : no robots.txt
  - site : no sitemap
- Pages crawlées : 4 (`http://127.0.0.1:4504/le-54/raw-skills/`)
- Page la plus lourde : `/le-54/raw-skills/maison/`, environ 380 KB (html 5, JS 1 gz, CSS 6 gz, fonts 45, images 324)
