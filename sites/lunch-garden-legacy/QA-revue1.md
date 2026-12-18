# QA revue 1 : lunch-garden-legacy (faits)

Build : `sites/lunch-garden-legacy` -> `dist/lunch-garden/legacy/` (10 pages construites, exit 0).
Aperçu : `node .claude/skills/awwwards/scripts/serve.mjs dist --port 4503`, arrêté après usage.
Source des chiffres : `report.json` de chaque dossier de captures, et journal de l'audit `.logs/lunch-garden-legacy-revue1-audit.log`.

## Pages capturées

Le shoot (`--crawl --nav`) a capturé 3 pages, pas les 9 du crawl de l'audit (voir section Audit).

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/lunch-garden/legacy/` | `/home/user/KYW-test-restaurant/.shots-lunch-garden-legacy-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-lunch-garden-legacy-revue1/home/planche.png` |
| La carte `/la-carte/` | `/home/user/KYW-test-restaurant/.shots-lunch-garden-legacy-revue1/lunch-garden-item/` | `/home/user/KYW-test-restaurant/.shots-lunch-garden-legacy-revue1/lunch-garden-item/planche.png` |
| Page 404 (sonde `__shoot-missing-page-*`) | `/home/user/KYW-test-restaurant/.shots-lunch-garden-legacy-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-lunch-garden-legacy-revue1/404/planche.png` |

Résumé du shoot : `/home/user/KYW-test-restaurant/.shots-lunch-garden-legacy-revue1/summary.json`.

## Chiffres par page (report.json)

| Mesure | Accueil | La carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 (color-contrast, 2 nœuds : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| LCP desktop (ms) | 404 | 352 | 44 |
| LCP mobile, throttled (ms) | 1220 | 724 | 220 |
| CLS desktop | 0 | 0 | 0 |
| CLS mobile | 0,01 | 0,005 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles petites desktop | 6 | 5 | 1 |
| Cibles tactiles petites mobile | 0 | - | - |
| Éléments de texte cachés réduits | 0 | 0 | 0 |
| Mouvement en mode réduit | non | non | non |
| Mouvement à l'arrêt (idle) | non | non | non |
| FPS scroll desktop (headless, plancher) | 61 | - | 60 |
| FPS scroll mobile | 61 | - | 61 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus bloqué | non | non | non |
| Hover : sans changement / couleur seule | 3 / 4 | 3 / 2 | 2 / 0 |

Cibles tactiles petites desktop (accueil) : `0490/47.59.25` (99x19), `Toute la carte` (105x22), `0490/47.59.25` (109x22), `info@lunchgarden.be` (161x22), `Itinéraire sur la carte` (160x22), `lunchgarden.be` (103x19).
Cibles petites desktop (carte) : 5 liens, mêmes familles (téléphone, e-mail, itinéraire).

Clavier, accueil : premier arrêt `Aller au contenu` (lien d'évitement), puis téléphone, logo, La carte, Deals, Kids, Carte client, Groupes, Jambes, À propos, Contact, Appeler. `skipLinkFirst` vaut false dans le rapport bien que le lien d'évitement soit le premier arrêt.

## Audit (audit.mjs)

Crawl : 9 pages (`http://127.0.0.1:4503/lunch-garden/legacy/`).
Poids de la page la plus lourde (accueil) : ~593 Ko ; HTML 6, JS 1 (gz), CSS 5 (gz), polices 286, images 295.

Résultat : **0 FAIL, 33 WARN**.
Les 33 WARN sont tous du type « ttf/otf font shipped (use woff2) », répartis sur les pages kids, carte-client, groupes, jambes, a-propos et contact (3 polices par page : deux `xn7_…` et `QGYwz_…`).

## Écarts à noter

- Le shoot n'a pas couvert les 9 pages du crawl (3 dossiers seulement). Les pages groupes, jambes, kids, deals, a-propos, contact, carte-client n'ont pas de captures ni de rapport dans ce passage.
- La page 404 n'est pas une page du site : c'est la sonde de `--nav`. Son unique violation axe est sur le pied de page KYW.
