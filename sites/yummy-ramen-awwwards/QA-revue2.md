# QA revue 2 : yummy-ramen / awwwards (faits seulement)

Build : `scripts/q.sh yummy-ramen-awwwards-revue2-build` exit 0 (`dist/yummy-ramen/awwwards/`, 5 pages).
Captures : `/home/user/KYW-test-restaurant/.shots-yummy-ramen-awwwards-revue2/` (109 fichiers). Le crawl a visité 4 pages ; le dossier `carte` est rangé dans `yummy-ramen-item/`.
Journal complet des chiffres : `/home/user/KYW-test-restaurant/.logs/qa-revue2-extract.txt`.

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil | `.shots-yummy-ramen-awwwards-revue2/home/` | `.shots-yummy-ramen-awwwards-revue2/home/planche.png` |
| Carte (`/carte/`) | `.shots-yummy-ramen-awwwards-revue2/yummy-ramen-item/` | `.shots-yummy-ramen-awwwards-revue2/yummy-ramen-item/planche.png` |
| 404 | `.shots-yummy-ramen-awwwards-revue2/404/` | `.shots-yummy-ramen-awwwards-revue2/404/planche.png` |

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (color-contrast, serious, 2 nœuds : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 au lieu de 4,5:1) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop | 104 ms (span) | 132 ms (div.split-line) | 28 ms (p) |
| LCP mobile | 2136 ms (p.hero__chapeau) | 1892 ms (img) | 212 ms (p) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments GL cachés | 0 | 0 | 0 |
| Clavier : focus invisible / sans focus visible / piégé | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Lien d'évitement en premier | non | non | non |
| Texte caché en mouvement réduit | 0 | 0 | 0 |

Clavier, accueil : 12 arrêts de tabulation. Le lien « Aller au contenu » est le premier arrêt mais `skipLinkFirst` vaut false (à vérifier). Carte : 12 arrêts, même constat. 404 : 3 arrêts, puis le focus quitte la page.

## Audit (`audit.mjs`)

- 0 FAIL, 2 WARN : « no robots.txt », « no sitemap » (site ; le sitemap est pourtant généré par le build dans `dist/`).
- Page la plus lourde : `/yummy-ramen/awwwards/carte/`, ~419 KB, JS 61 KB gz, CSS 6 KB gz, 42 polices, 304 images.
