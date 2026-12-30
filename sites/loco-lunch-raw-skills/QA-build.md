# QA build : loco-lunch / raw-skills (passe build, phase test)

Build : `scripts/build-site.mjs sites/loco-lunch-raw-skills` OK (exit 0), 5 pages construites, sortie `dist/loco-lunch/raw-skills/`.
Serveur de test : `serve.mjs dist --port 4504`, arrêté (PID 23182).

## Captures et planches

Le shoot a couvert 3 dossiers de pages. L'audit a crawlé 4 pages (`/`, `/carte/`, `/loco/`, `/infos/`) : `/carte/`, `/loco/` et `/infos/` n'ont pas de dossier de captures (voir « Écarts »).

| Page | Dossier de captures | Planche | Nb d'images |
|---|---|---|---|
| `/loco-lunch/raw-skills/` (accueil) | `/home/user/KYW-test-restaurant/.shots-loco-lunch-raw-skills-build/home/` | `/home/user/KYW-test-restaurant/.shots-loco-lunch-raw-skills-build/home/planche.png` | 19 |
| `/loco-lunch/raw-skills/loco-lunch-item` (dossier nommé `loco-lunch-item`) | `/home/user/KYW-test-restaurant/.shots-loco-lunch-raw-skills-build/loco-lunch-item/` | `/home/user/KYW-test-restaurant/.shots-loco-lunch-raw-skills-build/loco-lunch-item/planche.png` | 19 |
| Page 404 (`/__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-loco-lunch-raw-skills-build/404/` | `/home/user/KYW-test-restaurant/.shots-loco-lunch-raw-skills-build/404/planche.png` | 19 |

Les planches font 1920 x 5280 px. `planche.py` ne lit pas les options `--colonnes` et `--largeur` (elles sont prises pour des fichiers et ignorées) : les planches ont donc la mise en page par défaut du script.

## Chiffres (report.json)

Valeurs brutes, sans interprétation. LCP et CLS viennent de `vitals`. FPS = `scrollFps`.

| Mesure | Accueil | `/carte/` (dossier loco-lunch-item) | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 1 : `label-content-name-mismatch` (`.entete__marque`) | 1 : `label-content-name-mismatch` (`.entete__marque`) | 2 : `color-contrast` |
| Contraste « à vérifier » (axe) | 3 | 1 | 0 |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau (ms) | 92 (`img.photo`) | 84 (`img.photo`) | 52 (`p`) |
| LCP mobile (ms) | 1004 (`img.photo`) | 916 (`img.photo`) | 244 (`p`) |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments hors écran (offenders) bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites bureau / mobile | 1 / 1 (« Toutes les compositions » 232x19) | 0 / 0 | 1 / 1 (« la page d'accueil » 128x20) |
| FPS scroll bureau / mobile | 61 / 60 (pire frame 17 ms) | 61 / 60 (pire frame 17 ms) | 60 / 60 (pire frame 17 ms) |
| Éléments de focus invisibles | 0 | 0 | 0 |
| Focus sans indicateur visible | 0 | 0 | 0 |
| Focus bloqué | non | non | non |
| Arrêts clavier | 12 | 12 | 3 |
| Premier arrêt clavier | « Aller au contenu » (lien d'évitement) | « Aller au contenu » | — |
| Texte caché / mouvement en mouvement réduit | 0 / non | — | — |

Notes du rapport (accueil) : les FPS bureau tournent en rendu logiciel headless (plancher, pas une mesure matérielle) ; le mobile tourne à 4x de ralentissement CPU en 4G lente.

## Audit (audit.mjs)

Sortie : `1 FAIL, 7 WARN`, 4 pages crawlées. Journal : `/home/user/KYW-test-restaurant/.logs/loco-lunch-raw-skills-build-audit.log`.

FAIL :
- `/loco-lunch/raw-skills/carte/` : `<h3>` au texte dupliqué (« T’chin T’chin ») ; déplacer les copies décoratives hors du titre.

WARN (7) :
- `/loco-lunch/raw-skills/` : 2 tirets cadratin/demi-cadratin dans le texte visible.
- `/loco-lunch/raw-skills/carte/` : 2 tirets cadratin/demi-cadratin dans le texte visible.
- `/loco-lunch/raw-skills/loco/` : 2 tirets cadratin/demi-cadratin dans le texte visible.
- `/loco-lunch/raw-skills/infos/` : 2 tirets cadratin/demi-cadratin dans le texte visible.
- `/loco-lunch/raw-skills/infos/` : meta description de 182 caractères (cible 50 à 160).
- site : pas de `robots.txt`.
- site : pas de `sitemap`.

Poids de la page la plus lourde (`/loco-lunch/raw-skills/`) : ~327 Ko ; 277 Ko d'images, 39 Ko de polices, 5 feuilles CSS (gz), 1 script JS (gz).

## Écarts et points à vérifier

- Le shoot n'a pas capturé `/carte/`, `/loco/` ni `/infos/` ; les chiffres de ces pages viennent du seul audit (et des rapports d'axe et de keyboard de l'accueil ou du dossier `loco-lunch-item`). Une capture ciblée est nécessaire pour ces trois pages.
- Le dossier `loco-lunch-item` correspond à l'URL `/carte/` (le nom de dossier ne suit pas le chemin).
- `keyboard.skipLinkFirst` vaut `false` dans les trois rapports, alors que le premier arrêt clavier est « Aller au contenu ». Le champ n'est pas interprété ici.
- Le `label-content-name-mismatch` sur `.entete__marque` est présent sur deux pages.
- Sur la 404, la violation `color-contrast` (2 nœuds, sérieuse) ne figure pas dans les pages d'accueil ou carte.
- Aucun fichier source modifié, aucun commit.
