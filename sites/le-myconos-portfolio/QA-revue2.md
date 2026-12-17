# QA revue 2 — le-myconos / portfolio (faits)

Build : `scripts/q.sh le-myconos-portfolio-revue2-build` → exit 0, 6 pages, dist/le-myconos/portfolio/.
Serveur local : `serve.mjs dist --port 4501` (arrêté après les mesures).
Captures : `shoot.mjs --crawl --nav` → 3 dossiers (home, le-myconos-item = /carte/, 404). Journal : `.logs/le-myconos-portfolio-revue2-shoot.log`.
Audit : `audit.mjs` sur la racine → 5 pages parcourues (/, /carte/, /histoire/, /terrasse/, /reservation/) et 0 FAIL. Journal : `.logs/le-myconos-portfolio-revue2-audit.log`.

## Dossiers de captures et planches

| Page | Dossier | Planche |
|---|---|---|
| / (home) | `/home/user/KYW-test-restaurant/.shots-le-myconos-portfolio-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-le-myconos-portfolio-revue2/home/planche.png` (1920×5280, 19 images) |
| /carte/ | `/home/user/KYW-test-restaurant/.shots-le-myconos-portfolio-revue2/le-myconos-item/` | `/home/user/KYW-test-restaurant/.shots-le-myconos-portfolio-revue2/le-myconos-item/planche.png` (1920×5280, 19 images) |
| 404 | `/home/user/KYW-test-restaurant/.shots-le-myconos-portfolio-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-le-myconos-portfolio-revue2/404/planche.png` (1920×5280, 19 images) |

Note : `planche.py` affiche des lignes « ignoré » pour `4` et `480` (valeurs des options lues comme fichiers) ; la planche est produite malgré tout à 4 colonnes × 480 px.

## Chiffres par page (report.json / summary.json)

| Indicateur | / (home) | /carte/ | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 (`color-contrast`, 2 nœuds, impact serious) |
| LCP desktop (ms) | 156 | 92 | 44 |
| LCP mobile (ms) | 1176 | 1128 | 228 |
| CLS desktop | 0 | 0,005 | 0 |
| CLS mobile | 0,006 | 0 | 0 |
| FPS desktop / mobile (défilement) | 57 / 60 | 60 / 60 | 60 / 60 |
| Débordement horizontal | non | non | non |
| Cibles tactiles petites | 0 | 0 | 1 (« la page d'accueil », 128×20) |
| Texte caché réduit | 0 | 0 | 0 |
| Éléments sans focus visible (clavier) | 0 | 0 | 0 |
| Focus invisible / piège clavier | 0 / non | 0 / non | 0 / non |
| Lien d'évitement en premier | non | non | non |
| Survol sans changement | 0 | 0 | 2 |
| Mouvement idle | oui | oui | non |
| Mouvement en mode réduit | non | non | non |

Détails utiles :
- 404 : arrêts clavier = « la page d'accueil », « Réalisé par », puis sortie du document (`body`).
- 404 : survol sans changement sur « la page d'accueil » (react = none).
- /carte/ : 2 éléments dont l'état ne dépend que de la couleur (colorOnly = 2).

## Audit (audit.mjs)

- **0 FAIL**, **19 WARN**.
- 17 WARN « phrase répétée » (horaires « 12:00 à 14:30, 18:00 à 22:00 », « Horaires du jour… », « Pour les groupes de 15 personnes ou plus. ») sur 5 pages.
- 2 WARN au niveau du site : absence de `robots.txt` et de `sitemap`.
- Poids de la page la plus lourde (/) : environ 800 Ko ; HTML 7, JS 74 (gz), CSS 7 (gz), polices 69, images 643.
