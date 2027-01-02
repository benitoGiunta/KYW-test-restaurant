# QA revue 2 : la-cittadella, variante raw-skills

Faits extraits des `report.json` et de l'audit. Aucune analyse de design.
Site servi depuis `dist/` sur http://127.0.0.1:4504/la-cittadella/raw-skills/ (serveur arrêté ensuite).

## Pages et captures

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/la-cittadella/raw-skills/`) | `/home/user/KYW-test-restaurant/.shots-la-cittadella-raw-skills-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-la-cittadella-raw-skills-revue2/home/planche.png` |
| La carte (`/carte/`) | `/home/user/KYW-test-restaurant/.shots-la-cittadella-raw-skills-revue2/la-cittadella-item/` | `/home/user/KYW-test-restaurant/.shots-la-cittadella-raw-skills-revue2/la-cittadella-item/planche.png` |
| Page 404 (URL inexistante, sondée par shoot) | `/home/user/KYW-test-restaurant/.shots-la-cittadella-raw-skills-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-la-cittadella-raw-skills-revue2/404/planche.png` |

Synthèse : `/home/user/KYW-test-restaurant/.shots-la-cittadella-raw-skills-revue2/summary.json`

Les planches ont 4 colonnes de 480 px (1920 px de large, 5280 px de haut, 19 images chacune).

## Chiffres par page

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (toutes) | 0 | 0 | 1 (color-contrast, serious) |
| Axe serious | 0 | 0 | 1 |
| Axe needs-review (contraste) | 12 | 36 | 0 |
| LCP desktop (ms) | 136 | 112 | 44 |
| LCP mobile (ms) | 976 | 908 | 284 |
| CLS desktop | 0 | 0 | 0 |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal (desktop / mobile) | non / non | non / non | non / non |
| Éléments hors écran (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Texte caché (glHidden) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites (desktop / mobile) | 1 / 1 | 0 / 0 | 1 / 1 |
| FPS scroll desktop / mobile | 60 / 61 | 59 / 61 | 61 / 60 |
| Focus clavier sans indicateur visible | 0 | 0 | 0 |
| Focus clavier invisible | 0 | 1 (`input` "INPUT") | 0 |
| Lien d'évitement en premier | non | non | non |
| Piège clavier | non | non | non (focus sort de la page) |
| Changement au survol absent | 1 | 0 | 2 |
| Contraste seul porteur d'information | 0 | 3 | 0 |
| Mouvement au repos / texte caché en réduit | non / 0 | non / 0 | non / 0 |

Détails utiles :
- Accueil : cible petite = "081 51 27 04" (98x20 px). Titre H1 : "Pizzas italiennes à emporter, livrées dans Namur". LCP = `h1#titre-accueil.scene__titre`.
- Carte : champ `input` "INPUT" avec focus invisible.
- 404 : violation color-contrast sur `.kyw-footer__note` et un `span` (#6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1). Cible petite : 1.

## Audit (`audit.mjs`)

- Journal : `/home/user/KYW-test-restaurant/.logs/la-cittadella-raw-skills-revue2-audit.log`
- Résultat : **0 FAIL, 2 WARN**
- WARN : `no robots.txt` (site), `no sitemap` (site). Le sitemap est pourtant produit par le build (`sitemap-index.xml` dans `dist/`).
- 4 pages explorées, page la plus lourde `/la-cittadella/raw-skills/` ~188 KB.

## Build

- Journal : `/home/user/KYW-test-restaurant/.logs/la-cittadella-raw-skills-revue2-build.log`
- Exit 0, 5 pages construites en 1,18 s.

## Notes de méthode

- Le shoot a capturé 3 pages (accueil, carte, 404 sondée). Le crawl a relevé 4 pages pour l'audit.
- FPS desktop mesurés sur GPU logiciel headless : plancher, non représentatif.
