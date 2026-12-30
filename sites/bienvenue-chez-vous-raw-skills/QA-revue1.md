# QA revue 1 : bienvenue-chez-vous-raw-skills (faits)

Build : `sites/bienvenue-chez-vous-raw-skills` → `dist/bienvenue-chez-vous/raw-skills/` (exit 0, 5 pages construites).
Serveur local : `dist` sur 127.0.0.1:4504 (arrêté après les captures).
Captures : `.shots-bienvenue-chez-vous-raw-skills-revue1/`. Journal shoot : `.logs/bienvenue-chez-vous-raw-skills-revue1-shoot.log`.
Journal audit : `.logs/bienvenue-chez-vous-raw-skills-revue1-audit.log`.

## Pages capturées

Le crawl a trouvé 4 pages (audit) ; la capture en a produit 3 dossiers. `/infos/` apparaît dans l'audit (WARN typographie) mais n'a pas de dossier de captures.

| Page | Dossier captures | Planche |
|---|---|---|
| Accueil `/bienvenue-chez-vous/raw-skills/` | `.shots-bienvenue-chez-vous-raw-skills-revue1/home/` | `.shots-bienvenue-chez-vous-raw-skills-revue1/home/planche.png` |
| Carte `/bienvenue-chez-vous/raw-skills/carte/` | `.shots-bienvenue-chez-vous-raw-skills-revue1/bienvenue-chez-vous-item/` | `.shots-bienvenue-chez-vous-raw-skills-revue1/bienvenue-chez-vous-item/planche.png` |
| 404 (page inexistante) | `.shots-bienvenue-chez-vous-raw-skills-revue1/404/` | `.shots-bienvenue-chez-vous-raw-skills-revue1/404/planche.png` |

Chaque planche fait 1920 × 5280 px, 19 images. Les options `--colonnes` et `--largeur` ont été passées à `scripts/planche.py` mais le script les a lues comme fichiers (messages « ignoré 4 », « ignoré 480 ») ; la planche a été produite avec les valeurs par défaut (4 colonnes de 480 px, résultat identique).

## Chiffres (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 0 | 0 | 1 (color-contrast, serious, 2 nœuds) |
| Axe : serious | 0 | 0 | 1 |
| Axe : contrastNeedsReview | 19 | 47 | 0 |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau (ms, élément) | 68 (img) | 64 (img) | 28 (p) |
| LCP mobile (ms, élément) | 916 (img) | 992 (img) | 248 (p) |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments hors cible (smallTargets) bureau / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier, blocage | non, non | non, non | non, non |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| H1 | « Une table de chef, rue Pépin à Namur » | « La carte en escales » | « Page introuvable » |

Lecture des mesures d'interaction : `hover` et `reduced` présents dans chaque report.json (non détaillés ici).

## Audit (scripts/audit.mjs)

Résultat : 0 FAIL, 3 WARN.

- WARN `/bienvenue-chez-vous/raw-skills/infos/` : 10 tirets em/en dans le texte visible (lu comme « AI tell »).
- WARN site : pas de `robots.txt`.
- WARN site : pas de `sitemap`.

## Fichiers non modifiés

Aucun fichier source modifié, aucun commit. Seuls les dossiers de captures, les journaux `.logs/` et ce fichier ont été écrits.
