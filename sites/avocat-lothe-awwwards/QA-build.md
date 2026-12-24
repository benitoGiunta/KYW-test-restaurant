# QA build : avocat-lothe-awwwards (faits, sans analyse de design)

Build : `scripts/build-site.mjs sites/avocat-lothe-awwwards` exit 0, 7 pages construites, sortie `dist/avocat-lothe/awwwards/`.
Serveur local : `serve.mjs dist --port 4502` (arrêté après les captures).
Captures : shoot.mjs `--crawl --nav`, crawl = 6 pages, 3 pages capturées (home, matières, 404).
Journaux : `.logs/avocat-lothe-awwwards-build-{build,shoot,audit}.log`.

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| home (`/avocat-lothe/awwwards/`) | `/home/user/KYW-test-restaurant/.shots-avocat-lothe-awwwards-build/home/` | `/home/user/KYW-test-restaurant/.shots-avocat-lothe-awwwards-build/home/planche.png` |
| matières (`/avocat-lothe/awwwards/matieres/`) | `/home/user/KYW-test-restaurant/.shots-avocat-lothe-awwwards-build/avocat-lothe-item/` | `/home/user/KYW-test-restaurant/.shots-avocat-lothe-awwwards-build/avocat-lothe-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-avocat-lothe-awwwards-build/404/` | `/home/user/KYW-test-restaurant/.shots-avocat-lothe-awwwards-build/404/planche.png` |

Résumé global : `/home/user/KYW-test-restaurant/.shots-avocat-lothe-awwwards-build/summary.json`.

Note planche : `scripts/planche.py` ne lit pas `--colonnes` ni `--largeur` (lecture par paires d'arguments) ; les planches ont été produites avec les valeurs par défaut (1920 px de large, 19 images).

## Chiffres (report.json)

| Mesure | home | matières | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (total) | 0 | 0 | 1 |
| Violations axe sérieuses | 0 | 0 | 1 (`color-contrast`) |
| Contraste à revoir (axe) | 12 | 8 | 0 |
| LCP desktop (ms) | 52 | 84 | 28 |
| LCP mobile (ms) | 1812 | 772 | 224 |
| CLS desktop | 0 | 0 | 0 |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors gabarit (desktop / mobile) | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus sans indicateur visible | 0 | 0 | 0 |
| Clavier : focus invisible | 0 | 0 | 0 |
| Clavier : piège de focus | non | non | non |
| Clavier : focus sorti de la page | non | non | oui (après « Réalisé par », page 404) |

Le « Clavier : piège » et les autres indicateurs ci-dessus viennent des champs `keyboard` (stuck, skipLinkFirst, noVisibleFocus, invisibleFocus).

## Audit (audit.mjs)

- Résultat : **0 FAIL, 3 WARN**.
- WARN `/avocat-lothe/awwwards/matieres/` : phrase répétée 2 fois, « Droit civil et droit des biens ».
- WARN `site` : pas de `robots.txt`.
- WARN `site` : pas de `sitemap`.

## Points relevés en fait

- La page 404 porte 1 violation axe sérieuse (`color-contrast`).
- Les pages home et matières ont 0 violation axe mais des contrastes marqués « à revoir » par axe (12 et 8).
- Le focus clavier de la page 404 sort de la page après le dernier lien (« Réalisé par »).
- Les lignes `hover` des rapports (colorOnly, covered, cursorFollower, noHoverChange, targets) et `reduced` (hiddenText, moving) sont présentes dans chaque rapport ; les détails sont dans chaque report.json.
