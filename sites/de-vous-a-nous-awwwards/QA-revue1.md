# QA revue 1 : de-vous-a-nous, variante awwwards

Faits seulement (captures, build, audit). Serveur local `dist/` sur 127.0.0.1:4502, build via `scripts/build-site.mjs` : exit 0, 5 pages construites.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/de-vous-a-nous/awwwards/` | `.shots-de-vous-a-nous-awwwards-revue1/home/` | `.shots-de-vous-a-nous-awwwards-revue1/home/planche.png` |
| Carte `/carte/` | `.shots-de-vous-a-nous-awwwards-revue1/de-vous-a-nous-item/` | `.shots-de-vous-a-nous-awwwards-revue1/de-vous-a-nous-item/planche.png` |
| Sonde 404 (`/__shoot-missing-page-…`) | `.shots-de-vous-a-nous-awwwards-revue1/404/` | `.shots-de-vous-a-nous-awwwards-revue1/404/planche.png` |

- Le shoot a produit 3 dossiers (accueil, carte, 404 volontaire). Histoire et réservation ne sont pas capturées, seulement crawlées par l'audit.
- `planche.py` a ignoré `--colonnes 4 --largeur 480` (arguments lus comme fichiers) : planches générées avec la mise en page par défaut, 1920 x 5280 px, 19 images chacune.
- Nom de dossier `de-vous-a-nous-item` = page `/carte/` (convention de nommage du shoot).

## Chiffres (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, serious, 2 nœuds) |
| Contraste à revoir (axe) | 7 | 4 | 0 |
| LCP desktop (ms) / élément | 84 / span.pile__mot | 136 / span | 36 / p |
| LCP mobile (ms) / élément | 1060 / span.pile__mot | 1920 / img | 240 / p |
| CLS desktop / mobile | 0,006 / 0,016 | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128x20) |
| Chargement load desktop / mobile (ms) | 134 / 2296 | 87 / 1888 | 36 / 421 |
| FPS scroll desktop / mobile | 60 / 60 | 60 / 60 | 61 / 61 |
| Clavier : arrêts de focus | 12 | 12 | 3 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège / lien d'évitement en premier | non / non | non / non | non / non |
| Survol sans changement | 1 | 3 | 2 |
| Survol couleur seule / recouvert | 0 / 0 | 0 / 0 | 0 / 0 |

Note du rapport : les FPS desktop tournent en rendu logiciel headless (plancher, pas une mesure matérielle).

## Audit (`audit.mjs`)

- 4 pages crawlées : `/`, `/carte/`, `/histoire/`, `/reservation/`. Poids le plus lourd : `/` ~742 KB (images 593 KB, polices 78 KB, JS 60 KB gz, CSS 6 KB gz).
- **FAIL : 0**
- **WARN : 8**
  - Phrase répétée 2 fois « Photos : De Vous à Nous. » : `/`, `/carte/`, `/histoire/`, `/reservation/` (4 WARN)
  - Phrase répétée 2 fois « Samedi 19 h à 21 h » : `/reservation/`
  - Phrase répétée 2 fois « Dimanche 12 h à 14 h » : `/reservation/`
  - `site` : pas de `robots.txt`
  - `site` : pas de sitemap (dans `dist/`, `sitemap-index.xml` est pourtant produit par le build : à vérifier côté audit)

## Lignes FAIL

Aucune.
