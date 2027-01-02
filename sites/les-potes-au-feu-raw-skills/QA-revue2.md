# QA revue 2 — les-potes-au-feu / raw-skills

Faits extraits des `report.json` (shoot.mjs) et de l'audit (audit.mjs). Serveur local `dist/` sur le port 4504. Aucun fichier source modifié.

## Build

- `scripts/build-site.mjs sites/les-potes-au-feu-raw-skills` : exit 0, 5 pages construites, `dist/les-potes-au-feu/raw-skills/`.

## Captures et planches

Dossiers de captures : `/home/user/KYW-test-restaurant/.shots-les-potes-au-feu-raw-skills-revue2/`

| Page | Dossier | Planche |
|---|---|---|
| Accueil `/les-potes-au-feu/raw-skills/` | `.shots-les-potes-au-feu-raw-skills-revue2/home/` | `.shots-les-potes-au-feu-raw-skills-revue2/home/planche.png` |
| Carte `/carte/` | `.shots-les-potes-au-feu-raw-skills-revue2/les-potes-au-feu-item/` | `.shots-les-potes-au-feu-raw-skills-revue2/les-potes-au-feu-item/planche.png` |
| Page inexistante (404 de contrôle) | `.shots-les-potes-au-feu-raw-skills-revue2/404/` | `.shots-les-potes-au-feu-raw-skills-revue2/404/planche.png` |

Note : le crawl de l'audit a trouvé 4 pages (accueil, carte, `les-potes/`, `infos/`), mais le shoot n'a capturé que 3 dossiers (accueil, carte, 404). Les pages `les-potes/` et `infos/` n'ont pas de capture dans ce lot.
Note : `planche.py` a traité `--colonnes 4 --largeur 480` comme des fichiers (avertissement « ignoré ») ; les planches ont été produites quand même, 1920 px de large, 19 images chacune.

## Chiffres par page

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, serious, 2 nœuds) |
| Axe « contrast needs review » | 22 | 21 | 0 |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau (ms) | 68 (img) | 56 (h1 #titre-carte) | 28 (p) |
| LCP mobile (ms) | 1868 (img) | 1288 (img) | 232 (p) |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments cachés (offenders) bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Petites cibles tactiles bureau / mobile | 1 (« voir les formules » 111x23) / idem | 0 / 0 | 1 (« la page d'accueil » 128x20) / idem |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus bloqué | non | non | non |
| Survol sans changement (`noHoverChange`) | — | — | 2 cibles `react: none` |
| Survol : réactions (color / moves / pixels) | 1 / 4 / 2 | 2 / 4 / 1 | — |

Réduction de mouvement (accueil) : entrées `hiddenText` et `moving` présentes dans le rapport.

## Audit (audit.mjs)

- Résultat : **0 FAIL, 6 WARN**.
- WARN tirets cadratins/demi-cadratins (« AI tell ») : accueil (2), carte (2), `les-potes/` (2), `infos/` (12).
- WARN site : pas de `robots.txt`, pas de `sitemap`.
- Poids de la page la plus lourde (accueil) : ~590 KB (images 525 KB, polices 52 KB).

## Lignes FAIL

Aucune.
