# QA revue 1 : Le Myconos, portfolio

Faits extraits des `report.json` et de l'audit (build du jour, serveur local `dist/` sur le port 4501). Aucune analyse de design.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/le-myconos/portfolio/`) | `/home/user/KYW-test-restaurant/.shots-le-myconos-portfolio-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-le-myconos-portfolio-revue1/home/planche.png` |
| Carte (`/carte/`) | `/home/user/KYW-test-restaurant/.shots-le-myconos-portfolio-revue1/le-myconos-item/` | `/home/user/KYW-test-restaurant/.shots-le-myconos-portfolio-revue1/le-myconos-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-le-myconos-portfolio-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-le-myconos-portfolio-revue1/404/planche.png` |

Périmètre de la capture : le shoot n'a produit que 3 dossiers (accueil, carte, 404). Les pages Histoire, Terrasse et Réservation ont été crawlées et auditées mais n'ont pas de dossier de captures.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (color-contrast, serious, 2 nœuds : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Axe contrastNeedsReview | 30 | 17 | 0 |
| CLS desktop | 0,021 | 0,005 | 0 |
| CLS mobile | 0,006 | 0 | 0 |
| LCP desktop (ms, élément) | 132 (p.hero__slogan) | 84 (p.lead) | 48 (p) |
| LCP mobile (ms, élément) | 3680 (img) | 1168 (p.lead) | 252 (p) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (glHidden) | 0 | 0 | 0 |
| Texte caché (reduced) | 0 | 0 | 0 |
| Focus clavier : sans focus visible / focus invisible / piège | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Arrêts de tabulation | 12 | 12 | 3 |
| FPS défilement desktop (pire trame) | 56 (50 ms) | 60 (17 ms) | 60 (17 ms) |
| Hauteur page desktop / mobile (px) | 8376 / 8091 | 6469 / 11088 | 900 / 844 |
| Petites cibles | 0 | 0 | 1 (lien accueil 128x20) |
| Chargement desktop loadMs / settledMs | 198 / null | 94 / 3997 | 33 / 2272 |

Notes du rapport, reprises telles quelles : FPS desktop mesuré sur rendu logiciel headless (plancher, pas une mesure matérielle) ; mobile à ralentissement CPU x4 en 4G lente.

## Audit (`audit.mjs`) : 5 pages crawlées

- FAIL : 0
- WARN : 19 (`grep -c "^WARN"` sur le journal)
  - 17 WARN « phrase répétée » sur les pages Accueil, Carte, Histoire, Terrasse et Réservation (horaires et adresse répétés : par exemple « 12:00 à 14:30, 18:00 à 22:00 » répété jusqu'à 6 fois sur Réservation).
  - 2 WARN site : pas de `robots.txt`, pas de `sitemap`.
- Poids de la page la plus lourde : Accueil, environ 799 Ko (HTML 7, JS 74 Ko gz, CSS 7 Ko gz, polices 69, images 643).
