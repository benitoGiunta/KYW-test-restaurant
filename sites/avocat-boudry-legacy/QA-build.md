# QA build — avocat-boudry-legacy (passe build, version avocat-v1)

Faits uniquement. Build : `scripts/build-site.mjs sites/avocat-boudry-legacy`, exit 0, 12 pages construites, sortie `dist/avocat-boudry/legacy/`. Serveur de test : `dist` sur 127.0.0.1:4503 (arrêté après les captures). Captures : `.shots-avocat-boudry-legacy-build/`.

## Pages capturées (3 dossiers)

| Page | URL testée | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | `/avocat-boudry/legacy/` | `.shots-avocat-boudry-legacy-build/home/` | `.shots-avocat-boudry-legacy-build/home/planche.png` |
| Fiche matière | `/avocat-boudry/legacy/cabinet-d-avocats-a-namur/` | `.shots-avocat-boudry-legacy-build/avocat-boudry-item/` | `.shots-avocat-boudry-legacy-build/avocat-boudry-item/planche.png` |
| 404 | `/__shoot-missing-page-*` | `.shots-avocat-boudry-legacy-build/404/` | `.shots-avocat-boudry-legacy-build/404/planche.png` |

Le crawl de l'audit a trouvé 11 pages ; le shoot n'a capturé que les 3 dossiers ci-dessus. Les planches ont été produites (1920 × 5280 px, 19 images chacune), mais `scripts/planche.py` a lu `--colonnes 4 --largeur 480` comme des fichiers (messages « ignoré » dans les journaux), donc les options n'ont pas été appliquées.

## Chiffres par page (report.json)

| Mesure | Accueil | Fiche matière | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations (dont serious) | 0 (0) | 0 (0) | 1 (1) : `color-contrast`, 2 nœuds (`.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1, 4,5:1 requis) |
| LCP desktop (élément) | 332 ms (h1) | 352 ms (h1) | 32 ms (p) |
| CLS desktop | 0,01 | 0,054 | 0 |
| LCP mobile (élément) | 676 ms (p.chapo) | 576 ms (p.chapo) | 224 ms (p) |
| CLS mobile | 0,001 | 0,002 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors écran (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 1 / 1 : « Lire les conditions et l… » 261×17 | 0 / 0 | 1 / 1 : « la page d'accueil » 128×20 |
| Focus clavier : sans focus visible / invisible / bloqué | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Load (ms) desktop / mobile | 591 / 1256 | — | — |
| Scroll FPS desktop (headless) | 60 (frame pire : 17 ms) | — | — |

Notes : le FPS desktop tourne en headless sur GPU logiciel (plancher, pas une mesure matérielle). Les chiffres mobiles sont ceux à retenir (4× CPU, 4G lent).

Ordre des arrêts clavier (accueil) : « Aller au contenu », « Jean Boudry, avocat : accueil », « 081 46 01 45 », « Accueil », « Le cabinet », « Matières », « Conditions et tarifs », « Contact », « Prend… ». Le champ `skipLinkFirst` vaut `false` sur les trois pages alors que le premier arrêt est le lien « Aller au contenu » ; le champ n'a pas été interrogé plus avant.

## Audit (`.claude/skills/awwwards/scripts/audit.mjs`)

- Pages crawlées : 11.
- Poids de la page la plus lourde : `/avocat-boudry/legacy/domaines-de-predilection/`, environ 238 Ko.
- **FAIL : 0**
- **WARN : 91**, dont la quasi-totalité : « ttf/otf font shipped ... (use woff2) » sur les pages domaines, mentions et utilisation-et-vie-privee (3 polices .ttf par page).

## Fichiers

- Journaux : `.logs/avocat-boudry-legacy-build-*.log`
- Rapports : `.shots-avocat-boudry-legacy-build/<page>/report.json` et `.shots-avocat-boudry-legacy-build/summary.json`
