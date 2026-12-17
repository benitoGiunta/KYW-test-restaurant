# QA revue 1 : pizzeria-treviglio, variante portfolio

Faits seulement (build, captures, audit). Aucun fichier source modifié, aucun commit.

## Build

- Commande : `node scripts/build-site.mjs sites/pizzeria-treviglio-portfolio` (journal `/home/user/KYW-test-restaurant/.logs/pizzeria-treviglio-portfolio-revue1-build.log`)
- Exit 0, 7 pages construites, sortie dans `dist/pizzeria-treviglio/portfolio/`.

## Captures et planches

Serveur local : `dist` sur `http://127.0.0.1:4501/pizzeria-treviglio/portfolio/` (arrêté après la session).

| Page (dossier) | Dossier de captures | Planche |
|---|---|---|
| Accueil (`home`) | `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-portfolio-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-portfolio-revue1/home/planche.png` |
| Carte (`pizzeria-treviglio-item`) | `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-portfolio-revue1/pizzeria-treviglio-item/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-portfolio-revue1/pizzeria-treviglio-item/planche.png` |
| 404 (`404`) | `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-portfolio-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-portfolio-revue1/404/planche.png` |

- Chaque planche : 19 images, largeur 1920 px (4 colonnes de 480 px).
- Remarque sur l'outil : `scripts/planche.py` traite `--colonnes 4 --largeur 480` comme des fichiers (avertissements « ignoré 4 » et « ignoré 480 » dans les journaux `pizzeria-treviglio-portfolio-revue1-planche-*.log`). Les planches sont produites malgré tout.
- Le shoot a annoncé « 3 pages shot » ; l'audit a crawlé 6 pages (accueil, carte, pizzas, histoire, à emporter, réservation). Seules les 3 pages ci-dessus ont des dossiers de captures.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Débordement horizontal (desktop / mobile) | non / non | non / non | non / non |
| Éléments GL cachés | aucun | aucun | aucun |
| Texte caché (reduced motion) | 0 | 0 | 0 |
| Violations axe, sérieuses | 0 | 0 | 1 règle (`color-contrast`, 2 nœuds) |
| Axe, « à vérifier » (contraste) | 41 | 32 | 0 |
| LCP desktop | 76 ms (img) | 80 ms (p.lead) | 36 ms (p) |
| LCP mobile | 1124 ms (img) | 976 ms (p.lead) | 220 ms (p) |
| CLS desktop / mobile | 0,001 / 0,001 | 0,001 / 0,001 | 0 / 0 |
| FPS scroll desktop / mobile | 55 / 60 | non relevé | non relevé |
| Cibles tactiles petites (mobile) | 1 (« à », 18x34) | 0 | 1 (« la page d'accueil », 128x20) |
| Cibles tactiles petites (desktop) | 0 | 0 | 1 (« la page d'accueil », 128x20) |
| Focus clavier invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Arrêt clavier bloqué | non | non | non |
| Tabulations (arrêts clavier) | 12 | 12 | 3 |

Détail des violations axe sur la 404 : `.kyw-footer__note` et un `span` en `#6b787d` sur `#fbfaf8`, contraste 4,36:1 (seuil 4,5:1).

Temps de chargement (ms) : accueil 114 desktop / 2480 mobile (chargé) ; carte, page 404 : voir `loadMs` dans chaque `report.json`.

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 15 WARN**.

Les 13 WARN de contenu sont des phrases répétées (« sentence repeated ») :
- Accueil : « Un client, avis affiché sur le site de la pizzeria » (3x) ; « 12:00 à 15:00, 17:30 à 22:00 » (4x) ; « 12:00 à 15:00, 17:30 à 23:00 » (2x).
- Carte, pizzas, histoire, à emporter : « 12:00 à 15:00, 17:30 à 22:00 » (4x) et « 12:00 à 15:00, 17:30 à 23:00 » (2x) sur chaque page.
- Réservation : « 12:00 à 15:00, 17:30 à 22:00 » (8x) et « 12:00 à 15:00, 17:30 à 23:00 » (4x).

Les 2 WARN de site :
- pas de `robots.txt` ;
- pas de `sitemap`.

Poids de la page la plus lourde : `histoire` (~566 KB ; HTML 4, JS 62 Ko gz, CSS 7 Ko gz, polices 49, images 444).

Journal complet : `/home/user/KYW-test-restaurant/.logs/pizzeria-treviglio-portfolio-revue1-audit.log`.
