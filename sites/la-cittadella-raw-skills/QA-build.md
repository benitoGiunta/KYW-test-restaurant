# QA build : la-cittadella · raw-skills

Faits uniquement (build, captures, audit). Source : `dist/la-cittadella/raw-skills/`, servi sur `http://127.0.0.1:4504/la-cittadella/raw-skills/` (serveur arrêté ensuite).

## Build

- `scripts/build-site.mjs sites/la-cittadella-raw-skills` : exit 0, 5 pages construites en 1,16 s. Journal : `.logs/la-cittadella-raw-skills-build-build.log`.

## Captures

Dossier racine : `/home/user/KYW-test-restaurant/.shots-la-cittadella-raw-skills-build/` (index : `summary.json`).

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/la-cittadella/raw-skills/` | `.shots-la-cittadella-raw-skills-build/home/` | `.shots-la-cittadella-raw-skills-build/home/planche.png` |
| Carte `/la-cittadella/raw-skills/carte/` | `.shots-la-cittadella-raw-skills-build/la-cittadella-item/` | `.shots-la-cittadella-raw-skills-build/la-cittadella-item/planche.png` |
| Page inexistante (sonde 404 du crawl) `/__shoot-missing-page-…` | `.shots-la-cittadella-raw-skills-build/404/` | `.shots-la-cittadella-raw-skills-build/404/planche.png` |

Le crawl a pris 3 pages (home, carte, sonde 404) ; `report.json` de chaque dossier. Planches : 4 colonnes de 480 px (1920 px de large), 19 images chacune. `planche.py` a affiché « ignoré 4 » et « ignoré 480 » : les valeurs des options `--colonnes` et `--largeur` sont traitées comme fichiers ignorés, la mise en page 4 × 480 est néanmoins appliquée.

## Mesures (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (total) | 0 | 0 | 1 (`color-contrast`, serious, 2 nœuds) |
| Contraste à vérifier (needs review) | 10 | 35 | 0 |
| LCP desktop (ms) | 120 | 92 | 40 |
| CLS desktop | 0 | 0 | 0 |
| LCP mobile (ms, 4x CPU, slow 4G) | 956 | 972 | 268 |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (glHidden) desktop | 0 | 0 | 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| FPS scroll desktop / mobile | 60 / 61 | 59 / 61 | 60 / 61 |
| Clavier : focus invisible / sans focus visible / bloqué | 0 / 0 / non | 1 / 0 / non | 0 / 0 / non |
| Cibles de survol testées | 7 | 7 | 2 |
| Mouvement réduit : texte caché / animation | 0 / non | 0 / non | 0 / non |

Notes des rapports : le FPS desktop tourne en headless sur GPU logiciel (plancher, pas une mesure matérielle) ; le mobile tourne à 4x de ralentissement CPU en 4G lente.

## Audit (audit.mjs)

- Résultat : **0 FAIL, 4 WARN**. Journal : `.logs/la-cittadella-raw-skills-build-audit.log`.
- WARN `/la-cittadella/raw-skills/` : phrase répétée 2 fois : « Midi et soir, mercredi fermé, samedi soir seulement. »
- WARN `/la-cittadella/raw-skills/infos/` : 11 tirets em/en dans le texte visible.
- WARN `site` : pas de `robots.txt`.
- WARN `site` : pas de `sitemap`.
- Audit : 4 pages crawlées, page la plus lourde `/la-cittadella/raw-skills/` (~188 KB ; 149 images).

## Remarques de fait

- La sonde 404 du crawl (`--crawl --nav`) est une page inexistante, pas une page du site ; elle porte la seule violation axe relevée.
- Le `report.json` de la carte signale 1 élément en focus invisible au clavier.
