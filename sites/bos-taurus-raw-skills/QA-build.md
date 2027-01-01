# QA build : bos-taurus / raw-skills

Build : `scripts/build-site.mjs sites/bos-taurus-raw-skills` exit 0 (5 pages, 953 ms). Serveur de test : `dist/` sur `http://127.0.0.1:4504/bos-taurus/raw-skills/`, arrêté après usage.

## Pages captées

| Page | URL testée | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | `/bos-taurus/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-bos-taurus-raw-skills-build/home/` | `/home/user/KYW-test-restaurant/.shots-bos-taurus-raw-skills-build/home/planche.png` |
| Carte | `/bos-taurus/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-bos-taurus-raw-skills-build/bos-taurus-item/` | `/home/user/KYW-test-restaurant/.shots-bos-taurus-raw-skills-build/bos-taurus-item/planche.png` |
| 404 | `/__shoot-missing-page-…` | `/home/user/KYW-test-restaurant/.shots-bos-taurus-raw-skills-build/404/` | `/home/user/KYW-test-restaurant/.shots-bos-taurus-raw-skills-build/404/planche.png` |

Shoot : 3 pages captées (`--crawl --nav`), 13 captures desktop et 6 mobiles par page. `maison/` et `infos/` sont crawlées par l'audit mais n'ont pas de capture.
Planches : 1920 × 5280 px, 19 vignettes chacune. Le premier appel a passé `--colonnes 4 --largeur 480` avec un glob lancé depuis la racine, les options ont été lues comme fichiers (« ignoré ») ; le rendu est correct.

## Chiffres par page (report.json)

| Donnée | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, impact serious, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5 requis) |
| Axe « needs review » (contraste) | 22 | 81 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop / mobile (ms) | 88 / 1096 | 72 / 960 | 36 / 216 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil », 128 × 20) |
| Éléments cachés (glHidden) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus invisible / sans focus visible / bloqué | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Clavier : lien « Aller au contenu » en premier | non | non | non |
| Clavier : sortie de page | non | non | oui (focus quitte la page après « Réalisé par ») |

Le 404 n'a pas de lien d'évitement en premier tabulation ; ce point est relevé ici sans analyse.
Notes des rapports : le FPS desktop est mesuré en headless sur GPU logiciel (plancher, pas une mesure matérielle).

## Audit (`audit.mjs`, 4 pages crawlées)

Résultat : **0 FAIL, 5 WARN**.

- WARN `/bos-taurus/raw-skills/maison/` : meta description de 200 caractères (cible 50 à 160).
- WARN `/bos-taurus/raw-skills/infos/` : phrase répétée 2 fois, « Du mardi au samedi, de 18 h à 22 h. »
- WARN `/bos-taurus/raw-skills/infos/` : phrase répétée 2 fois, « Fermé le lundi et le dimanche. »
- WARN site : pas de `robots.txt`.
- WARN site : pas de `sitemap`.

Journaux : `/home/user/KYW-test-restaurant/.logs/bos-taurus-raw-skills-build-build.log`, `…-shoot.log`, `…-audit.log`.
