# QA build : terrasses-du-prince / legacy

Build : `dist/terrasses-du-prince/legacy/` (6 pages générées, 0 erreur). Serveur local port 4503, arrêté après capture.
Captures : `.shots-terrasses-du-prince-legacy-build/<page>/` (report.json par dossier).
Planches : `.shots-terrasses-du-prince-legacy-build/<page>/planche.png`.

Pages capturées par le crawl (3 dossiers de capture, 5 pages auditées) :

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/terrasses-du-prince/legacy/` | `.shots-terrasses-du-prince-legacy-build/home/` | `.shots-terrasses-du-prince-legacy-build/home/planche.png` |
| La carte `/la-carte/` | `.shots-terrasses-du-prince-legacy-build/terrasses-du-prince-item/` | `.shots-terrasses-du-prince-legacy-build/terrasses-du-prince-item/planche.png` |
| 404 | `.shots-terrasses-du-prince-legacy-build/404/` | `.shots-terrasses-du-prince-legacy-build/404/planche.png` |

## Chiffres par page (report.json)

| Indicateur | Accueil | La carte | 404 |
|---|---|---|---|
| Erreurs console | 1 (404 ressource, desktop) | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (4 contrastNeedsReview) | 0 | 1 (color-contrast, serious, 2 nœuds) |
| LCP desktop / mobile (ms) | 560 / 820 | 428 / 712 | 36 / 240 |
| CLS desktop / mobile | 0.001 / 0.144 | 0.001 / 0.157 | 0 / 0 |
| Débordement horizontal | non / non | non / non | non / non |
| Éléments hors champ (offenders) | 0 | 0 | 0 |
| Cibles tactiles petites desktop | 6 (mobile 0) | 4 (mobile 0) | 1 (mobile 1) |
| Focus visible manquant / focus perdu | 0 / 0 | 0 / 0 | 0 / 0 (focus quitte la page après 2 arrêts) |
| FPS défilement (desktop) | 60 | 61 | 60 |
| Mouvement au repos / lecture réduite | non / 0 texte masqué | non / 0 texte masqué | non / 0 texte masqué |

## Audit (`audit.mjs`)

- 0 FAIL
- 61 WARN, dont : polices TTF/OTF livrées au lieu de WOFF2 (4 fichiers, pages job, contact, menu-fete-a-emporter, la-carte) et « fonts 376 KB » (variable font, sous-ensemble) sur plusieurs pages.
- Poids de la page la plus lourde : ~1060 KB (accueil), images 673 KB, polices 376 KB.
