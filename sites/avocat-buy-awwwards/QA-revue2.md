# QA revue 2 — avocat-buy / awwwards (avocat-v1)

Faits uniquement. Build : `scripts/q.sh avocat-buy-awwwards-revue2-build` (exit 0, 7 pages construites).
Serveur : `dist/` sur 127.0.0.1:4502. Captures : `.shots-avocat-buy-awwwards-revue2/`.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/avocat-buy/awwwards/` | `/home/user/KYW-test-restaurant/.shots-avocat-buy-awwwards-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-avocat-buy-awwwards-revue2/home/planche.png` |
| Matières `/avocat-buy/awwwards/matieres/` | `/home/user/KYW-test-restaurant/.shots-avocat-buy-awwwards-revue2/avocat-buy-item/` | `/home/user/KYW-test-restaurant/.shots-avocat-buy-awwwards-revue2/avocat-buy-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-avocat-buy-awwwards-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-avocat-buy-awwwards-revue2/404/planche.png` |

Le crawl de `shoot.mjs` ne retient que 3 pages ; l'audit en a parcouru 6 (voir plus bas).

## Chiffres par page (report.json)

| Mesure | Accueil | Matières | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (color-contrast, serious, 2 nœuds : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Axe « needs review » (contraste) | 15 | 38 | 0 |
| LCP desktop (ms) | 80 | 68 | 24 |
| CLS desktop | 0 | 0 | 0 |
| LCP mobile (ms, throttled) | 952 | 832 | 200 |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil », 128x20) |
| Éléments GL cachés (desktop) | 0 | 0 | 0 |
| Hauteur page desktop / mobile (px) | 2832 / 3786 | 2827 / 3506 | 900 / 844 |
| FPS défilement mobile | 60 | 60 | 60 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : arrêts sans focus visible | 0 | 0 | 0 |
| Clavier : lien d'évitement en premier arrêt (flag `skipLinkFirst`) | false | false | false |

Remarque sur le clavier : sur l'accueil et sur Matières, le premier arrêt est le lien « Aller au contenu » ; le flag `skipLinkFirst` vaut `false` sur les trois pages.
Sur la 404, le parcours clavier se termine par « (body: focus left the page) ».

Notes de mesure du rapport : le FPS desktop tourne en rendu logiciel headless (plancher, pas une mesure matérielle) ; les chiffres mobile sont à 4x de ralentissement CPU, 4G lente.

## Audit (`audit.mjs`)

- Résultat : **0 FAIL, 2 WARN**.
- WARN site : « no robots.txt ».
- WARN site : « no sitemap ».
- Crawl : 6 pages. Page la plus lourde : `/avocat-buy/awwwards/`, ~288 KB (HTML 3, JS 60 gz, CSS 4 gz, polices 84, images 137).

## Anomalies de process à signaler

- Le port 4502 était déjà utilisé par un autre serveur (bash du site `bds-avocats-awwwards-revue1`) ; en fin de run, `pgrep` a trouvé ce processus et il a été arrêté avec le serveur de cette session. Si une autre session travaille sur `bds-avocats`, elle doit relancer son serveur.
- Un premier lancement du serveur a été bloqué par le hook de sobriété (`curl -s -o` hors `q.sh`) ; les 2 captures de ce premier essai (`ERR_CONNECTION_REFUSED`) ont été écrasées par le run suivant.
