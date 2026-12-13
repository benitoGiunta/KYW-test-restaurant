# QA revue 1 : bos-taurus, variante portfolio

Faits seulement. Build : `scripts/build-site.mjs sites/bos-taurus-portfolio` (exit 0, sortie dans `dist/bos-taurus/portfolio/`). Serveur local : port 4501, arrêté après les captures.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil | `/home/user/KYW-test-restaurant/.shots-bos-taurus-portfolio-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-bos-taurus-portfolio-revue1/home/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-bos-taurus-portfolio-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-bos-taurus-portfolio-revue1/404/planche.png` |
| Fiche plat (bos-taurus-item) | `/home/user/KYW-test-restaurant/.shots-bos-taurus-portfolio-revue1/bos-taurus-item/` | `/home/user/KYW-test-restaurant/.shots-bos-taurus-portfolio-revue1/bos-taurus-item/planche.png` |

Résumé global : `/home/user/KYW-test-restaurant/.shots-bos-taurus-portfolio-revue1/summary.json`.

## Chiffres par page (report.json)

| Indicateur | Accueil | 404 | Fiche plat |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 1 (color-contrast, serious, 2 nœuds) | 0 |
| Contrast à vérifier (needs review) | 21 | 0 | 9 |
| LCP desktop (ms) | 184 | 52 | 112 |
| CLS desktop | 0,001 | 0 | 0,001 |
| LCP mobile (ms) | 1304 | 240 | 1224 |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles trop petites desktop | 0 | 1 (« la page d'accueil » 128x20) | 0 |
| Cibles trop petites mobile | 1 (« Bos Taurus » 72x18) | 1 | 1 |
| Éléments cachés (reduced motion, texte masqué) | 0 | 0 | 0 |
| Clavier : arrêts de focus | 12 | 3 | 12 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège (stuck) | non | non | non |
| Lien d'évitement en premier | non | non | non |
| Survol sans changement | 0 | 2 | 0 |
| Survol couleur seule | 0 | 0 | 1 |

## Audit (audit.mjs)

- Résultat : 0 FAIL, 4 WARN, 4 pages explorées.
- WARN : phrase répétée 2 fois « Côte à l’os, Rubia Gallega, Espagne » (page `/bos-taurus/portfolio/`).
- WARN : phrase répétée 2 fois « Filet pur de Wagyu, Kagoshima, Japon » (page `/bos-taurus/portfolio/`).
- WARN : pas de robots.txt.
- WARN : pas de sitemap.
- Poids le plus lourd : `/bos-taurus/portfolio/`, environ 1576 Ko (HTML 6, JS 8 gz, CSS 7 gz, polices 63, images 1492).

## Notes de mesure

- Les FPS desktop tournent en rendu logiciel headless : valeur plancher seulement.
- Le rapport indique que les chiffres mobile (LCP, CLS, FPS) sont ceux qui comptent (CPU ralenti 4x, 4G lente).
