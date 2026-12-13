# QA build : gecko-thai-legacy (faits)

Build : `sites/gecko-thai-legacy` → `dist/gecko-thai/legacy/`, 9 pages, exit 0 (`.logs/gecko-thai-legacy-build-build.log`).
Serveur local : `dist` sur 127.0.0.1:4503, arrêté après les captures. Captures : `.shots-gecko-thai-legacy-build/`.

## Pages

| Page | Dossier captures | Planche |
|---|---|---|
| home (`/gecko-thai/legacy/`) | `.shots-gecko-thai-legacy-build/home/` (36 fichiers, report.json) | `.shots-gecko-thai-legacy-build/home/planche.png` |
| namur (`/gecko-thai/legacy/namur/`) | `.shots-gecko-thai-legacy-build/gecko-thai-item/` (36 fichiers, report.json) | `.shots-gecko-thai-legacy-build/gecko-thai-item/planche.png` |
| 404 (URL inexistante, sonde du script) | aucun dossier, données dans `.shots-gecko-thai-legacy-build/summary.json` | aucune |

Note : la planche a été produite avec `scripts/planche.py`, mais les options `--colonnes 4 --largeur 480` ne sont pas reconnues par ce script (« ignoré »), donc elle a été générée sans ces options (1920 x 5280 px, 19 images chacune).

## Chiffres par page

| Indicateur | home | namur | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | — |
| Violations axe (sérieuses) | 0 | 0 | 1 (color-contrast x2) |
| CLS desktop | 0.003 | 0.002 | — |
| CLS mobile | 0 | 0.14 | 0 |
| LCP desktop (ms) | 264 (img) | 292 (img) | — |
| LCP mobile (ms) | 888 (img) | 812 (img) | 228 |
| Débordement horizontal | non | non | non |
| Cibles tactiles petites | 0 | 0 | 1 |
| Éléments de texte masqués réduits | 0 | 0 | 0 |
| Mouvement réduit respecté (movingReduced) | false | false | false |
| FPS desktop / mobile | 60 / 60 | 61 / 61 | 61 / 61 |
| Mouvement au repos (idle) | non | non | non |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus non visible | 0 | 0 | 0 |
| Clavier : focus invisible | 0 | 1 | 0 |
| Survol sans changement | 3 | 1 | 2 |
| Information donnée par la seule couleur | 0 | 4 | 0 |
| Temps de chargement desktop / mobile (ms) | 401 / 1163 | 415 / 1251 | — |

Remarques de mesure (faits) : sur namur, le CLS mobile de 0.14 est le seul dépassement observé ; le script ne donne pas la cause. Le lien « Accueil » de namur renvoie vers `/gecko-thai/legacy/` et celui de l'accueil vers `/gecko-thai/legacy/namur/` (navigation vérifiée).

## Audit (`.logs/gecko-thai-legacy-build-audit.log`)

- Bilan de l'audit : **0 FAIL, 81 WARN**.
- Ligne de bilan trouvée dans le journal : « 0 FAIL, 81 WARN ».
