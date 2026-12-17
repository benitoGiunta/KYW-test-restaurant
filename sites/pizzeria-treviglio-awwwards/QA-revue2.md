# QA revue 2 : pizzeria-treviglio, variante awwwards

Build : `dist/pizzeria-treviglio/awwwards/` (5 pages construites, exit 0). Serveur local 127.0.0.1:4502 (arrêté après usage).
Captures : `.shots-pizzeria-treviglio-awwwards-revue2/` (dossiers par page, `report.json` dans chacun).
Planches : `.shots-pizzeria-treviglio-awwwards-revue2/home/planche.png`, `.../pizzeria-treviglio-item/planche.png`, `.../404/planche.png` (chacune 1920 x 5280, 19 images).
Note : `planche.py` a lu `--colonnes 4 --largeur 480` comme fichiers (« ignoré ») ; les planches ont été produites avec les largeurs par défaut.

## Pages

| Page | Dossier captures | Planche |
|---|---|---|
| Accueil | `.shots-pizzeria-treviglio-awwwards-revue2/home/` | `.shots-pizzeria-treviglio-awwwards-revue2/home/planche.png` |
| Carte (`carte/`) | `.shots-pizzeria-treviglio-awwwards-revue2/pizzeria-treviglio-item/` | `.shots-pizzeria-treviglio-awwwards-revue2/pizzeria-treviglio-item/planche.png` |
| 404 | `.shots-pizzeria-treviglio-awwwards-revue2/404/` | `.shots-pizzeria-treviglio-awwwards-revue2/404/planche.png` |

## Chiffres (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 règle : `color-contrast` (serious), 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 (seuil 4,5:1) |
| LCP desktop | 56 ms (h1) | 52 ms (h1) | 28 ms (p) |
| LCP mobile (throttle) | 1000 ms (h1) | 888 ms (h1) | 212 ms (p) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal | non / non | non / non | non / non |
| Éléments hors écran (offenders) | 0 | 0 | 0 |
| Cibles tactiles petites | 0 | 0 | 1 : « la page d'accueil » 128x20 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège (stuck) | non | non | non |
| Lien d'évitement en premier (skipLinkFirst) | false | false | false |
| Mouvement réduit : texte caché / mouvement | 0 / false | 0 / false | 0 / false |
| FPS scroll desktop (headless) | 60 (pire trame 17 ms) | 60 (17 ms) | 61 (17 ms) |

Hover : sur l'accueil, 4 cibles sans changement détecté (« Réserver 081 57 07 90 », « Voir la carte », « Pizzas 25 plats 11 € à 19 € », « Voir le four ») ; sur la carte, 3 cibles (« Carte », « Voir le plan », « 081 57 07 90 ») ; sur le 404, 2 cibles (« la page d'accueil », « Réalisé par »). Sur la carte, la cible « Pizzas » change la couleur de bordure au survol.

Notes du rapport : les FPS desktop sont mesurés en headless sur GPU logiciel (plancher, pas mesure matérielle) ; le mobile tourne avec ralentissement CPU x4 et 4G lente.

## Audit (audit.mjs, 4 pages explorées)

- FAIL : 0
- WARN : 2
  - site : pas de robots.txt
  - site : pas de sitemap
- Page la plus lourde : `/pizzeria-treviglio/awwwards/carte/`, ~214 Ko (HTML 7, JS 61 gz, CSS 6 gz, polices 64, images 77).

Journal : `.logs/pizzeria-treviglio-awwwards-revue2-audit.log`.
