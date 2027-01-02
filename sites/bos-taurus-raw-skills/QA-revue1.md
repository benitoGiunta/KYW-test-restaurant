# QA revue 1 — bos-taurus / raw-skills

Faits mesurés, sans analyse de design. Source : `shoot.mjs --crawl --nav` et `audit.mjs` sur `http://127.0.0.1:4504/bos-taurus/raw-skills/` (build `dist/bos-taurus/raw-skills/`, build sans erreur).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil | `/home/user/KYW-test-restaurant/.shots-bos-taurus-raw-skills-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-bos-taurus-raw-skills-revue1/home/planche.png` |
| Carte (`/carte/`) | `/home/user/KYW-test-restaurant/.shots-bos-taurus-raw-skills-revue1/bos-taurus-item/` | `/home/user/KYW-test-restaurant/.shots-bos-taurus-raw-skills-revue1/bos-taurus-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-bos-taurus-raw-skills-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-bos-taurus-raw-skills-revue1/404/planche.png` |

Chaque dossier contient 13 captures desktop (`d-*`) et 6 mobiles (`m-*`) ainsi que `report.json`. Les planches font 1920 x 5280 px (4 colonnes, 480 px de large).

Limite : `shoot.mjs` a pris 3 pages (accueil, carte, 404). L'audit a crawlé 4 pages, dont `/infos/`, qui n'a pas été capturée.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations (toutes) | 0 | 0 | 1 |
| Axe : violations graves | 0 | 0 | 1 (`color-contrast`, 2 nœuds) |
| Axe : contraste à revoir | 20 | 77 | 0 |
| LCP desktop (ms) | 100 | 76 | 36 |
| LCP mobile (ms) | 1088 | 992 | 220 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128x20) |
| FPS défilement desktop / mobile | 60 / 60 | 60 / 61 | 61 / 61 |
| Pire trame desktop / mobile (ms) | 17 / 17 | 17 / 17 | 17 / 17 |
| Stabilisation desktop / mobile (ms) | 2431 / 3107 | 2299 / 3018 | 2177 / 2360 |
| Mouvement en mode réduit | non | non | non |
| Focus clavier invisible | 0 | 0 | 0 |
| Focus clavier sans indicateur visible | 0 | 0 | 0 |
| Lien d'évitement en premier | non | non | non |
| Focus bloqué | non | non | non |
| Arrêts clavier | 12 | 12 | 3 |

Le lien d'évitement (skip link) n'est pas le premier arrêt clavier sur les trois pages.

## Audit (audit.mjs)

- FAIL : 0
- WARN : 4
  - `/bos-taurus/raw-skills/infos/` : phrase répétée 2 fois, « Du mardi au samedi, de 18 h à 22 h. »
  - `/bos-taurus/raw-skills/infos/` : phrase répétée 2 fois, « Fermé le lundi et le dimanche. »
  - site : pas de `robots.txt`
  - site : pas de `sitemap`

Le `sitemap-index.xml` est bien produit dans `dist` par le build ; l'audit ne le voit pas sous le nom `sitemap`.

## Points à vérifier (revue ciblée)

- Page 404 : le contraste des couleurs échoue sur 2 nœuds (violation grave). Les accueil et carte n'ont aucune violation axe.
- Page 404 : une cible tactile de 128x20 px sous le seuil, en desktop et en mobile.
- Accueil et carte : 20 et 77 contrastes « à revoir » (non concluants pour axe, à vérifier à la main).
