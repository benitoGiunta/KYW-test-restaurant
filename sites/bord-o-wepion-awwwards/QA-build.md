# QA build : bord-o-wepion / awwwards (faits)

Serveur local : `dist/` servi sur `http://127.0.0.1:4502/` (arrêté après les captures). Build : exit 0 (5 pages construites).

## Captures et planches

| Page | URL | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | `/bord-o-wepion/awwwards/` | `/home/user/KYW-test-restaurant/.shots-bord-o-wepion-awwwards-build/home/` | `/home/user/KYW-test-restaurant/.shots-bord-o-wepion-awwwards-build/home/planche.png` |
| La carte | `/bord-o-wepion/awwwards/carte/` | `/home/user/KYW-test-restaurant/.shots-bord-o-wepion-awwwards-build/bord-o-wepion-item/` | `/home/user/KYW-test-restaurant/.shots-bord-o-wepion-awwwards-build/bord-o-wepion-item/planche.png` |
| 404 (URL inexistante) | `/__shoot-missing-page-…` | `/home/user/KYW-test-restaurant/.shots-bord-o-wepion-awwwards-build/404/` | `/home/user/KYW-test-restaurant/.shots-bord-o-wepion-awwwards-build/404/planche.png` |

Le crawl de l'audit trouve aussi `/bord-o-wepion/awwwards/reservation/` ; cette page n'a pas été capturée par `shoot.mjs`.

## Chiffres par page (report.json)

| Mesure | Accueil | La carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 0 | 0 | 1 (`color-contrast`, sérieux, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Axe : à vérifier (contraste) | 4 | 1 | 0 |
| CLS bureau / mobile | 0 / 0 | 0 / 0,001 | 0 / 0 |
| LCP bureau / mobile (ms) | 584 / 3620 (`p.hero__accroche`) | 116 / 988 | 28 / 244 |
| Débordement horizontal | non mesuré dans report.json | non mesuré | non mesuré |
| Texte caché (reduced.hiddenText) | 0 | 0 | 0 |
| Cibles tactiles petites | 7 | 3 | 1 |
| Clavier : lien d'évitement en premier (skipLinkFirst) | false | false | false |
| Clavier : focus sans trait visible / invisible / bloqué | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Clavier : arrêts de tabulation | 12 (premier : « Aller au contenu ») | 12 | 3 |
| Survol sans changement de couleur seule (hover.colorOnly) | 2 | 2 | 0 |
| Survol sans aucun changement (noHoverChange) | 0 | 0 | 2 |
| Mouvement d'accueil (idleMotion) | true | false | false |
| FPS au défilement bureau / mobile | 60 / 60 (pire trame 17 ms) | non relevé ici | non relevé ici |

Mobile : ralenti (4x CPU, 4G lente) pour l'accueil, la carte et la 404.

## Audit (audit.mjs)

- Résumé : **0 FAIL, 6 WARN**. Pages crawlées : 4.
- Lignes WARN :
  - `/bord-o-wepion/awwwards/` : phrase répétée 2 fois « Dimanche et jours fériés 12 h à 22 h 30, cuisine en continu »
  - `/bord-o-wepion/awwwards/` : phrase répétée 2 fois « La brasserie reste ouverte toute la journée pour un verre ou un desser… »
  - `/bord-o-wepion/awwwards/reservation/` : les deux mêmes phrases répétées
  - site : pas de `robots.txt`
  - site : pas de `sitemap`
- Poids de la page la plus lourde : `/bord-o-wepion/awwwards/`, environ 1053 Ko (HTML 5, JS 60 Ko gz, CSS 6 Ko gz, polices 116, images 866).

## Notes de mesure

- Les FPS bureau tournent sur un GPU logiciel headless : valeur indicative.
- Le journal de capture de la 404 porte 28 fichiers dans son dossier, dont `report.json`.
