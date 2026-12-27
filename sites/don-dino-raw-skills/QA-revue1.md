# QA revue 1 : don-dino / raw-skills (captures, audit)

Faits seulement, extraits des `report.json` et du journal d'audit. Build, serveur (port 4504) et captures exécutés via `scripts/q.sh`.

## Build

- `scripts/build-site.mjs sites/don-dino-raw-skills` : exit 0, 5 pages construites (journal `.logs/don-dino-raw-skills-revue1-build.log`).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/don-dino/raw-skills/` | `.shots-don-dino-raw-skills-revue1/home/` | `.shots-don-dino-raw-skills-revue1/home/planche.png` |
| Carte `/carte/` | `.shots-don-dino-raw-skills-revue1/don-dino-item/` | `.shots-don-dino-raw-skills-revue1/don-dino-item/planche.png` |
| 404 | `.shots-don-dino-raw-skills-revue1/404/` | `.shots-don-dino-raw-skills-revue1/404/planche.png` |

Les pages `/maison/` et `/infos/` n'ont pas de dossier de captures : `shoot.mjs --crawl` n'en a produit que trois (accueil, carte, 404). Elles apparaissent dans l'audit (voir ci-dessous).

Chaque planche fait 1920 px de large (4 colonnes × 480 px), 19 images. `planche.py` affiche « ignoré 4 » et « ignoré 480 » : les valeurs des options `--colonnes 4 --largeur 480` ne sont pas filtrées comme options et sont traitées comme fichiers. Le résultat reste correct.

## Chiffres par page (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 0 (serious 0, à revoir contraste 10) | 0 (serious 0, à revoir 0) | 1 serious : `color-contrast`, 2 nœuds (`.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 84 | 72 | 44 |
| LCP mobile (ms, 4G lent) | 968 | 1540 | 232 |
| Débordement horizontal | non | non | non |
| Texte caché (réduit) | 0 | 0 | 0 |
| Mouvement en réduit | non | non | non |
| Cibles tactiles petites (desktop / mobile) | 5 / 5 | 4 / 4 | 1 / 1 |
| FPS scroll desktop / mobile | 61 / 61 | 60 / 60 | 60 / 60 |
| Pire trame mobile (ms) | 17 | 17 | 17 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : blocage | non | non | non |
| Hover sans changement visible | 0 | à vérifier dans `hover` | à vérifier dans `hover` |

Le 404 perd le focus clavier à la fin de la liste de tabulation (« body: focus left the page ») ; le piège n'est pas signalé comme bloquant (`stuck: false`).

Les FPS desktop viennent d'un GPU logiciel headless : valeur plancher, pas une mesure matérielle (note du rapport).

## Audit (`audit.mjs`, racine `/don-dino/raw-skills/`)

Crawl : 4 pages (`/`, `/carte/`, `/maison/`, `/infos/`), poids de la plus lourde `/carte/` : ~545 Ko.

- **FAIL : 0**
- **WARN : 6**
  - `/don-dino/raw-skills/` : 2 tirets em/en dans le texte visible
  - `/don-dino/raw-skills/carte/` : 2 tirets em/en
  - `/don-dino/raw-skills/maison/` : 2 tirets em/en
  - `/don-dino/raw-skills/infos/` : 16 tirets em/en
  - site : pas de `robots.txt`
  - site : pas de `sitemap`

Le contrôle de tirets sur la page `/infos/` porte le compte le plus élevé (16).

## Lignes FAIL

Aucune.

## Fichiers

- Journal de build : `/home/user/KYW-test-restaurant/.logs/don-dino-raw-skills-revue1-build.log`
- Journal de capture : `/home/user/KYW-test-restaurant/.logs/don-dino-raw-skills-revue1-shoot.log`
- Journal d'audit : `/home/user/KYW-test-restaurant/.logs/don-dino-raw-skills-revue1-audit.log`
- Résumé des captures : `/home/user/KYW-test-restaurant/.shots-don-dino-raw-skills-revue1/summary.json`
