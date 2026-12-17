# QA build : le-mechoui-legacy (passe build)

Source des chiffres : `.shots-le-mechoui-legacy-build/<page>/report.json` et `.logs/le-mechoui-legacy-build-audit.log`. Serveur local : `dist/` sur 127.0.0.1:4503 (arrêté après capture).

Build : `scripts/build-site.mjs sites/le-mechoui-legacy` exit 0, `dist/le-mechoui/legacy/`, 5 pages (404, index, avis, contact, mentions-legales).

## Pages capturées

| Page | URL testée | Dossier de captures | Planche |
|---|---|---|---|
| home | `/le-mechoui/legacy/` | `.shots-le-mechoui-legacy-build/home/` | `.shots-le-mechoui-legacy-build/home/planche.png` |
| le-mechoui-item | `/le-mechoui/legacy/avis/` | `.shots-le-mechoui-legacy-build/le-mechoui-item/` | `.shots-le-mechoui-legacy-build/le-mechoui-item/planche.png` |
| 404 | `/__shoot-missing-page-…` (page 404 volontaire du crawl) | `.shots-le-mechoui-legacy-build/404/` | `.shots-le-mechoui-legacy-build/404/planche.png` |

Note : `shoot.mjs --crawl --nav` n'a retenu que 3 pages (accueil, avis, 404 de contrôle). Les pages contact et mentions-legales ne sont pas capturées.

Note outil : `scripts/planche.py` lit `--colonnes` et `--largeur` comme des fichiers et les signale « ignoré 4 » et « ignoré 480 ». Les planches sont produites (1920 × 5280, 4 colonnes, 19 images) malgré ces avertissements.

## Chiffres par page

| Mesure | home | le-mechoui-item (avis) | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, serious, 2 nœuds) |
| Contrast à vérifier | 0 | 0 | 0 |
| CLS desktop / mobile | 0,002 / 0,048 | 0,008 / 0,007 | 0 / 0 |
| LCP desktop / mobile (ms) | 348 / 704 | 344 / 644 | 44 / 220 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| FPS défilement desktop / mobile | 61 / 61 | 60 / 61 | 60 / 61 |
| Petites cibles desktop / mobile | 4 / 1 | 3 / 1 | 1 / 1 |
| Clavier : `skipLinkFirst` (rapport) | false | false | false (premier arrêt home et avis : « Aller au contenu » ; 404 : « la page d'accueil ») |
| Clavier : focus invisible / sans focus visible / bloqué | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Mouvement avec mouvement réduit | oui (`moving`, `hiddenText`) | oui (`moving`, `hiddenText`) | oui (`moving`, `hiddenText`) |

Notes du rapport : FPS desktop mesuré en GPU logiciel (plancher). Mobile mesuré à 4× de ralentissement CPU, en 4G lente.

## Audit (`audit.mjs`)

- Résultat : **0 FAIL, 38 WARN**.
- Page la plus lourde : `/le-mechoui/legacy/`, environ 603 Ko ; HTML 5, JS 1 (gz), CSS 5 (gz), polices 331, images 263.
- Log : `.logs/le-mechoui-legacy-build-audit.log`.
