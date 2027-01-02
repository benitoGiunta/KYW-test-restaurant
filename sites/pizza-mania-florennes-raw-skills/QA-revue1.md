# QA revue 1 — pizza-mania-florennes / raw-skills

Faits uniquement (build, captures, audit mécanique). Aucune analyse de design.

## Build

- `scripts/build-site.mjs sites/pizza-mania-florennes-raw-skills` : exit 0, 5 pages construites, sitemap créé.
- Sortie : `dist/pizza-mania-florennes/raw-skills/`.

## Captures

Dossier : `/home/user/KYW-test-restaurant/.shots-pizza-mania-florennes-raw-skills-revue1/`
Planches (contact-sheets) :

| Page | Dossier de captures | Planche |
|---|---|---|
| home | `.shots-pizza-mania-florennes-raw-skills-revue1/home/` | `.shots-pizza-mania-florennes-raw-skills-revue1/home/planche.png` |
| pizza-mania-florennes-item | `.shots-pizza-mania-florennes-raw-skills-revue1/pizza-mania-florennes-item/` | `.shots-pizza-mania-florennes-raw-skills-revue1/pizza-mania-florennes-item/planche.png` |
| 404 | `.shots-pizza-mania-florennes-raw-skills-revue1/404/` | `.shots-pizza-mania-florennes-raw-skills-revue1/404/planche.png` |

Chaque planche : 19 images (d-*.png et m-*.png), 1920x5280 px.
Note : `scripts/planche.py` a signalé « ignoré 4 » et « ignoré 480 » : les options `--colonnes 4 --largeur 480` ne sont pas reconnues comme options par le script dans cette invocation ; les planches ont été produites avec le comportement par défaut.
Note : la page `/carte/` est crawlée par l'audit (4 pages) mais n'a pas de dossier de captures séparé ; `summary.json` liste 3 pages (home, pizza-mania-florennes-item, 404).

## Chiffres par page (report.json / summary.json)

| Indicateur | home | pizza-mania-florennes-item | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (total) | 0 | 0 | 1 (color-contrast, serious) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| CLS desktop | 0 | 0 | 0 |
| CLS mobile | 0 | 0 | 0 |
| LCP mobile (ms) | 996 | 948 | 204 |
| LCP desktop (ms) | non mesuré (null) | 60 | 24 |
| Éléments cachés (texte réduit) | 1 | 0 | 0 |
| Cibles tactiles petites desktop | 2 | 2 | 1 |
| Focus clavier (arrêts) | 12 | 12 | 3 |
| Focus visible manquant / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Survols sans changement | 0 (7 cibles réagissent) | 0 (7 cibles réagissent) | 2 (0 réagissent sur 2) |
| FPS desktop / mobile | 61 / 61 | 60 / 60 | 61 / 60 |
| Skip link en premier | non | non | non |
| Animation au repos | non | non | non |

Détail violation axe (404) : `.kyw-footer__note` et un `span`, couleur `#6b787d` sur `#fbfaf8`, ratio 4,36:1 (seuil 4,5:1).

Détail cibles petites (home) : « 071 71 28 92 » (95x20) et « Facebook (nouvel onglet) » (93x20).

## Audit (audit.mjs)

- Résultat : 0 FAIL, 2 WARN.
- WARN site : pas de `robots.txt`.
- WARN site : pas de `sitemap`.
  (Le build a pourtant créé un `sitemap-index.xml` dans `dist` ; l'audit ne le détecte pas à cette URL.)
- Page la plus lourde : `/pizza-mania-florennes/raw-skills/carte/`, ~86 KB ; html 15, JS 1 (gz), CSS 6 (gz), fonts 53, images 11.

## Journaux

- `.logs/pizza-mania-florennes-raw-skills-revue1-build.log`
- `.logs/pizza-mania-florennes-raw-skills-revue1-shoot.log`
- `.logs/pizza-mania-florennes-raw-skills-revue1-audit.log`
- `.logs/pizza-mania-florennes-raw-skills-revue1-planche-*.log`
- `.logs/serve-raw-skills.log`

Serveur arrêté (PID 19442). Aucun fichier source modifié, aucun commit.
