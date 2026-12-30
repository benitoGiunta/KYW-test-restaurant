# QA build : terrasses-du-prince / raw-skills

Faits extraits des captures et de l'audit. Aucune analyse de design.

## Build

- `scripts/build-site.mjs` : exit 0, 5 pages construites en 1,08 s, sitemap créé. Sortie dans `dist/terrasses-du-prince/raw-skills/`.

## Captures

Serveur local : `dist` sur `http://127.0.0.1:4504`, arrêté après usage.

| Page | Dossier de captures | Planche | URL |
|---|---|---|---|
| accueil | `/home/user/KYW-test-restaurant/.shots-terrasses-du-prince-raw-skills-build/home/` | `/home/user/KYW-test-restaurant/.shots-terrasses-du-prince-raw-skills-build/home/planche.png` | `/terrasses-du-prince/raw-skills/` |
| carte | `/home/user/KYW-test-restaurant/.shots-terrasses-du-prince-raw-skills-build/terrasses-du-prince-item/` | `/home/user/KYW-test-restaurant/.shots-terrasses-du-prince-raw-skills-build/terrasses-du-prince-item/planche.png` | `/terrasses-du-prince/raw-skills/carte/` |
| 404 (sonde) | `/home/user/KYW-test-restaurant/.shots-terrasses-du-prince-raw-skills-build/404/` | `/home/user/KYW-test-restaurant/.shots-terrasses-du-prince-raw-skills-build/404/planche.png` | `/__shoot-missing-page-*` |

Chaque dossier contient 19 captures (`d-*` et `m-*`) et un `report.json`. La planche fait 1920 × 5280 px. Le script `planche.py` a ignoré les options `--largeur 480` et `--colonnes 4` (« ignoré » dans la sortie) : planches produites avec les réglages par défaut.

Note : le shoot a capturé 3 entrées (accueil, carte, sonde 404). L'audit a crawlé 4 pages, dont `/terrasses-du-prince/raw-skills/infos/`, qui n'a pas de dossier de captures.

## Chiffres (summary.json)

| Page | Erreurs console | Débordement X | Petites cibles | Texte caché réduit | Mouvement réduit | Hero stabilisé (ms) | LCP mobile (ms) | CLS mobile | FPS desktop / mobile | Axe sérieux | Axe violations | Focus sans visibilité | Focus invisible | Hover sans changement | Couleur seule | Mouvement au repos |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| accueil | 0 | non | 1 | 0 | non | 2871 | 1732 | 0 | 60 / 54 | 0 | aucune | 0 | 0 | 1 | 0 | non |
| carte | 0 | non | 2 | 0 | non | 2487 | 1712 | 0 | 60 / 60 | 0 | aucune | 0 | 0 | 0 | 1 | non |
| 404 (sonde) | 0 | non | 1 | 0 | non | 2158 | 232 | 0 | 60 / 61 | 1 | color-contrast ×2 | 0 | 0 | 2 | 0 | non |

LCP et CLS desktop de l'accueil (report.json) : LCP 136 ms, élément `img.photo`, CLS 0. Accueil mobile throttled : LCP 1732 ms, CLS 0.

Clavier, accueil : pas de lien d'évitement en premier (`skipLinkFirst` = false). 12 arrêts de tabulation relevés, dont « Aller au contenu » en premier. Erreurs axe, accueil : 0 violation sérieuse, 11 contrastes à vérifier manuellement (`contrastNeedsReview`).

## Audit (audit.mjs)

Résultat : 0 FAIL, 4 WARN.

- WARN `/terrasses-du-prince/raw-skills/` : phrase répétée 2 fois, « Avenue des Combattants 95, 5030 Gembloux ».
- WARN `/terrasses-du-prince/raw-skills/infos/` : 13 tirets em/en dans le texte visible.
- WARN site : pas de `robots.txt`.
- WARN site : pas de `sitemap`. (Le build a pourtant écrit `sitemap-index.xml` dans `dist/`, à vérifier côté chemin servi.)

Poids de la page la plus lourde : `/terrasses-du-prince/raw-skills/carte/`, environ 585 Ko (HTML 7, JS 1 gz, CSS 5 gz, polices 50, images 522).
