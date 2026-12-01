# QA revue 1 : captures yummy-ramen / legacy

Faits seulement, extraits des report.json et de l'audit. Serveur local `dist/` sur 127.0.0.1:4503 (arrêté après usage).

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| home (`/yummy-ramen/legacy/`) | `/home/user/KYW-test-restaurant/.shots-yummy-ramen-legacy-revue1/home/` (report.json ici) | `/home/user/KYW-test-restaurant/.shots-yummy-ramen-legacy-revue1/home/planche.png` |
| 404 (`/__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-yummy-ramen-legacy-revue1/404/` (report.json ici) | `/home/user/KYW-test-restaurant/.shots-yummy-ramen-legacy-revue1/404/planche.png` |

Le crawl ne trouve qu'une page (`1 pages crawled`).

## Chiffres par page

| Indicateur | home | 404 |
|---|---|---|
| Erreurs console | 0 | 0 |
| Requêtes en échec | 0 | 0 |
| Violations axe (total) | 0 | 1 (serious : color-contrast) |
| axe contrastNeedsReview | 90 | 0 |
| LCP desktop (ms, élément) | 980 (img) | 44 (p) |
| LCP mobile (ms, élément) | 1236 (img) | 240 (p) |
| CLS desktop / mobile | 0,003 / 0,004 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non |
| Éléments WebGL cachés | 0 | 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 1 | 1 / 1 |
| FPS défilement desktop / mobile | 61 / 61 (pire trame 17 ms) | 61 / 61 (pire trame 17 ms) |
| Chargement desktop / mobile (ms) | 973 / 1565 | 25 / 415 |
| Clavier : arrêts de tabulation | 12 | 3 |
| Clavier : focus non visible / invisible | 0 / 0 | 0 / 0 |
| Clavier : piège (stuck) | non | non |
| Clavier : lien d'évitement en premier | non | non |
| Mouvement réduit (entrées) | 31 | 31 |
| Hover (entrées) | 878 | 357 |

Détail axe 404 : `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8`, contraste 4,36:1 (seuil 4,5:1).

Note clavier home : le premier arrêt est le lien « Aller au contenu » ; `skipLinkFirst` vaut `false` dans le rapport malgré ce lien (le contrôle ne le reconnaît pas comme premier arrêt).

## Audit (`audit.mjs`, journal `.logs/yummy-ramen-legacy-revue1-audit.log`)

- Résultat : **0 FAIL, 13 WARN**.
- WARN principaux : phrase horaires répétée 6 fois (« 12:00 à 15:30 18:00 à 22:30 ») ; pas de robots.txt ; pas de sitemap ; 4 polices ttf/otf (à passer en woff2) ; fontes 375 KB ; page la plus lourde ~1109 KB (images 723 KB).

## Captures : problèmes de l'outillage

- Un premier lancement de `shoot.mjs` a échoué (`ERR_CONNECTION_REFUSED`) : le serveur n'était pas encore démarré lors de la commande. Relancé après démarrage du serveur, les captures sont correctes.
- `scripts/planche.py` a traité `--colonnes 4 --largeur 480` comme des fichiers (`ignoré 4`, `ignoré 480`) ; les planches ont été produites avec les réglages par défaut (1920 px de large, 14 et 19 images).
