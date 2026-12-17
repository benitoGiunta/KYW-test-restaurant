# QA revue 1 : le-mechoui, variante legacy

Faits seulement, extraits des `report.json` et de l'audit. Build : `dist/le-mechoui/legacy/`, serveur local port 4503 (arrêté).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/le-mechoui/legacy/`) | `/home/user/KYW-test-restaurant/.shots-le-mechoui-legacy-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-le-mechoui-legacy-revue1/home/planche.png` |
| Avis (`/le-mechoui/legacy/avis/`) | `/home/user/KYW-test-restaurant/.shots-le-mechoui-legacy-revue1/le-mechoui-item/` | `/home/user/KYW-test-restaurant/.shots-le-mechoui-legacy-revue1/le-mechoui-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-le-mechoui-legacy-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-le-mechoui-legacy-revue1/404/planche.png` |

Résumé global : `/home/user/KYW-test-restaurant/.shots-le-mechoui-legacy-revue1/summary.json`.
Note : `planche.py` n'a pas reconnu `--colonnes` et `--largeur` (« ignoré 4 », « ignoré 480 ») ; les planches sont sorties à 1920 × 5280, 19 images chacune, sans ces réglages.

## Chiffres par page (report.json)

| Indicateur | Accueil | Avis | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 (`color-contrast`, 2 nœuds : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| LCP mobile / desktop (ms) | 696 / 344 | 540 / 328 | 216 / 36 |
| CLS mobile / desktop | 0,048 / 0,002 | 0,001 / 0,007 | 0 / 0 |
| Débordement horizontal | non | non | non |
| Éléments hauteur ou largeur de cible < 24 px (mobile) | 1 (« Emna Mizouni » 92×14) | 1 (« Emna Mizouni » 92×14) | 1 (« la page d'accueil » 128×20) |
| Texte caché réduit | 0 | 0 | 0 |
| Focus clavier visible absent | 0 | 0 | 0 |
| Focus invisible | 0 | 0 | 0 |
| Survol sans changement | 1 | 1 | 2 |
| Information par couleur seule | 6 | 4 | 0 |
| Lien d'évitement en premier | non | non | non |
| Animation idle | non | non | non |
| FPS bureau / mobile | 60 / 60 | 60 / 60 | 60 / 60 (mobile scroll indiqué dans le rapport) |
| Hero stabilisé (ms) | 2749 | 2717 | n. a. |

Titres h1 : « Couscous, tajines et grillades à Namur. » (accueil), « Avis des clients » (avis), « Page introuvable » (404).

## Audit (`.claude/skills/awwwards/scripts/audit.mjs`)

- Log : `/home/user/KYW-test-restaurant/.logs/le-mechoui-legacy-revue1-audit.log`
- 4 pages crawlées (l'audit en a crawlé 4 ; les captures n'en ont que 3 : accueil, avis, 404).
- Résultat : **0 FAIL, 38 WARN**.
- Poids de la page la plus lourde : ~603 Ko (HTML 5, JS 1 gz, CSS 5 gz, polices 331, images 263).

## Journaux

- Build : `/home/user/KYW-test-restaurant/.logs/le-mechoui-legacy-revue1-build.log` (exit 0)
- Captures : `/home/user/KYW-test-restaurant/.logs/le-mechoui-legacy-revue1-shoot.log`. Première passe lancée sans serveur (échec ERR_CONNECTION_REFUSED), refaite après démarrage du serveur ; seule la seconde passe est retenue.
- Serveur : `/home/user/KYW-test-restaurant/.logs/serve-legacy.log`
