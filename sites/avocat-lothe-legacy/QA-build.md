# QA build : avocat-lothe / legacy (avocat-v1, passe build)

Build : `scripts/build-site.mjs sites/avocat-lothe-legacy` : exit 0, 14 pages, `dist/avocat-lothe/legacy/`.
Serveur statique : `dist` sur 127.0.0.1:4503 (arrêté après la passe). Journaux : `.logs/avocat-lothe-legacy-build-*.log`.

## Captures et planches

| Page | URL testée | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | `/avocat-lothe/legacy/` | `.shots-avocat-lothe-legacy-build/home/` | `.shots-avocat-lothe-legacy-build/home/planche.png` |
| À propos | `/avocat-lothe/legacy/a-propos/` | `.shots-avocat-lothe-legacy-build/avocat-lothe-item/` | `.shots-avocat-lothe-legacy-build/avocat-lothe-item/planche.png` |
| 404 | `/__shoot-missing-page-…` | `.shots-avocat-lothe-legacy-build/404/` | `.shots-avocat-lothe-legacy-build/404/planche.png` |

Le crawl de l'audit a trouvé 13 pages ; `shoot.mjs --crawl --nav` n'a capturé que 3 dossiers (accueil, À propos, 404).
`planche.py` : options `--colonnes 4 --largeur 480` appliquées (planche 1920 px de large, 19 images par planche), mais le script traite `4` et `480` comme des fichiers et affiche « ignoré » (bogue de l'analyse des options, sans effet sur la planche).

## Chiffres des report.json

| Mesure | Accueil | À propos | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, serious, 2 nœuds) |
| Contrastes à revoir (axe) | 5 | 0 | 0 |
| CLS desktop / mobile | 0,003 / 0 | 0,007 / 0,009 | 0 / n.d. |
| LCP desktop / mobile (ms) | 328 / 672 | 348 / 744 | 40 / 216 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128×20) |
| Éléments WebGL cachés | 0 | 0 | 0 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus invisible | 0 | 0 | 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus bloqué | non | non | non |

Mesures complémentaires : `scrollFps` 60 fps (worst frame 17 ms) sur les trois pages, desktop et mobile ; accueil mobile en mode throttled.

## Audit (`scripts/audit.mjs`, racine `http://127.0.0.1:4503/avocat-lothe/legacy/`)

- 13 pages crawlées, poids de la page la plus lourde : ~765 KB (accueil).
- **FAIL : 0.**
- **WARN : 147** (journal : `.logs/avocat-lothe-legacy-build-audit.log`).
