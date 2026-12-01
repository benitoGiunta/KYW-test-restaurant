# QA build : yummy-ramen / portfolio (passe build, phase test)

Site : `sites/yummy-ramen-portfolio/` · URL servie : `http://127.0.0.1:4501/yummy-ramen/portfolio/` (dist, serveur arrêté après contrôle).
Build : exit 0, 6 pages (404, carte, emporter, index, maison, reservation), sitemap-index.xml créé.

## Captures et planches

| Page | Dossier des captures | Planche |
|---|---|---|
| Accueil (`/yummy-ramen/portfolio/`) | `/home/user/KYW-test-restaurant/.shots-yummy-ramen-portfolio-build/home/` | `/home/user/KYW-test-restaurant/.shots-yummy-ramen-portfolio-build/home/planche.png` |
| Carte, fiche (`/yummy-ramen/portfolio/carte/`) | `/home/user/KYW-test-restaurant/.shots-yummy-ramen-portfolio-build/yummy-ramen-item/` | `/home/user/KYW-test-restaurant/.shots-yummy-ramen-portfolio-build/yummy-ramen-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-yummy-ramen-portfolio-build/404/` | `/home/user/KYW-test-restaurant/.shots-yummy-ramen-portfolio-build/404/planche.png` |

Note : le shoot n'a couvert que 3 gabarits (accueil, fiche carte, 404). L'audit a crawlé 5 pages (accueil, reservation, et 3 autres), sans captures dédiées.

## Chiffres par page (summary.json et report.json)

| Indicateur | Accueil | Carte (fiche) | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (serious) | 0 | 0 | 1 (`color-contrast`, 2 nœuds : `.kyw-footer__note` et un span, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| CLS desktop / mobile | 0,003 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 76 | 156 | 44 |
| LCP mobile (ms) | 1184 | 2064 | 212 |
| FPS desktop / mobile | 60 / 60 | 60 / 60 | 61 / 61 |
| Débordement horizontal | non | non | non |
| Cibles tactiles trop petites | 0 | 0 | 1 |
| Texte caché (mode réduit) | 0 | 0 | 0 |
| Mouvement en mode réduit | non | non | non |
| Focus clavier non visible | 0 | 0 | 0 |
| Focus invisible | 0 | 0 | 0 |
| Survol sans changement | 0 | 1 | 2 |
| Dépendant de la couleur seule | 2 | 0 | 0 |
| Lien d'évitement premier | non | non | non |
| Arrêts clavier | 12 | 12 | 3 |
| Chargement load desktop / mobile (ms) | 136 / 2781 | 117 / 2747 | 27 / 402 |
| Stabilisation premier écran desktop / mobile (ms) | 4107 / 7007 | 3989 / 6822 | 2135 / 2327 |

LCP : élément `h1.hero__nom` (accueil, desktop et mobile).

## Audit (audit.mjs)

- Résultat : **0 FAIL, 4 WARN**.
- WARN : phrase répétée 2 fois « 12:00 à 15:30, 18:00 à 22:30 » (accueil `/yummy-ramen/portfolio/`).
- WARN : même phrase répétée 2 fois (`/yummy-ramen/portfolio/reservation/`).
- WARN : pas de robots.txt (site).
- WARN : pas de sitemap (site). Le build a pourtant créé `sitemap-index.xml` ; l'audit ne le détecte pas.
- Poids de la page la plus lourde (accueil) : ~620 KB, HTML 5, JS 61 (gz), CSS 6 (gz), polices 54, images 493.

## Lignes FAIL

Aucune.
