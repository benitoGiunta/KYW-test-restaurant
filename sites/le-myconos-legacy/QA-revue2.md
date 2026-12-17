# QA revue 2 : le-myconos / legacy (captures, planches, audit)

Faits seuls, sans analyse de design. Build : `dist/le-myconos/legacy/` (exit 0, 6 pages). Serveur local : `http://127.0.0.1:4503/le-myconos/legacy/` (arrêté après les captures).

## Pages capturées (`shoot.mjs --crawl --nav`)

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/le-myconos/legacy/` | `/home/user/KYW-test-restaurant/.shots-le-myconos-legacy-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-le-myconos-legacy-revue2/home/planche.png` |
| Carte `/menu/` (le-myconos-item) | `/home/user/KYW-test-restaurant/.shots-le-myconos-legacy-revue2/le-myconos-item/` | `/home/user/KYW-test-restaurant/.shots-le-myconos-legacy-revue2/le-myconos-item/planche.png` |
| Page introuvable (404) | `/home/user/KYW-test-restaurant/.shots-le-myconos-legacy-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-le-myconos-legacy-revue2/404/planche.png` |

Le crawl a capturé 3 pages ; l'audit en a parcouru 5 (accueil, carte, les-allergenes, plan, presse).

## Chiffres des rapports (`report.json`)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 (`color-contrast`, 2 nœuds) |
| LCP desktop (ms) | 364 (img) | 460 (p.lead) | 52 (p) |
| LCP mobile (ms) | 1420 (h1#titre) | 660 (p.lead) | 232 (p) |
| CLS desktop | 0,002 | 0,071 | 0 |
| CLS mobile | 0,002 | 0,047 | 0 |
| Débordement horizontal (desktop / mobile) | non / non | non / non | non / non |
| Cibles tactiles petites | aucune | aucune | 1 (« la page d'accueil » 128x20), desktop et mobile |
| Éléments cachés (mouvement réduit) | 0 | 0 | 0 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus bloqué | non | non | non |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Survol : sans changement visuel | 1 (h-07, « 081 23 19 18 ») | 1 (h-06, « 081 23 19 18 ») | 2 |
| Survol : changement de couleur seul | 6 liens | 5 liens | 0 |
| Survol : cibles recouvertes | 0 | 0 | 0 |

Détail de la violation sur la 404 : `.kyw-footer__note` et un `span`, couleur `#6b787d` sur `#fbfaf8`, contraste 4,36:1 (seuil 4,5:1).

Le rapport de l'accueil indique un chargement desktop `loadMs` 649 ms, `settledMs` 3237 ms ; mobile `loadMs` 2099 ms, `settledMs` 4215 ms. Aucun élément en débordement (`offenders`) sur les trois pages.

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 40
- Poids de la page la plus lourde : `/le-myconos/legacy/`, environ 679 KB (HTML 5, JS 1 gz, CSS 5 gz, polices 376 KB, images 292).
- Types de WARN : polices TTF/OTF livrées au lieu de WOFF2 (`presse`, `les-allergenes`, `plan`), et polices 376 KB en variable et sous-ensemble (`menu`, `presse`, `les-allergenes`, `plan`).

## Anomalies d'outil relevées

- `planche.py` a traité `--colonnes 4 --largeur 480` comme des fichiers (« ignoré 4 », « ignoré 480 ») ; les planches ont donc été produites avec la mise en page par défaut, 19 vignettes, 1920 px de large.
- Un autre processus `serve.mjs` (port 4417, PID 9340) tourne sur la machine ; il n'appartient pas à cette revue et n'a pas été arrêté.

## Fichiers modifiés

Aucun fichier source modifié, aucun commit. Seuls ont été écrits les captures `.shots-le-myconos-legacy-revue2/`, les journaux `.logs/le-myconos-legacy-revue2-*.log` et ce fichier.
