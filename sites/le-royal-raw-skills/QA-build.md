# QA build : le-royal / raw-skills (passe build, phase test)

Site servi depuis `dist/le-royal/raw-skills/` sur `http://127.0.0.1:4504/le-royal/raw-skills/` (serveur arrêté ensuite).
Build : `scripts/build-site.mjs`, exit 0, 5 pages construites. Journal : `.logs/le-royal-raw-skills-build-build.log`.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/le-royal/raw-skills/` | `.shots-le-royal-raw-skills-build/home/` | `.shots-le-royal-raw-skills-build/home/planche.png` |
| Carte `/le-royal/raw-skills/carte/` | `.shots-le-royal-raw-skills-build/le-royal-item/` | `.shots-le-royal-raw-skills-build/le-royal-item/planche.png` |
| Page 404 (`__shoot-missing-page-…`) | `.shots-le-royal-raw-skills-build/404/` | `.shots-le-royal-raw-skills-build/404/planche.png` |

Chaque planche fait 1920 x 5280 px et contient 19 images. `planche.py` a reçu `--colonnes 4 --largeur 480` comme
fichiers (il ne lit pas ces options) : les options n'ont pas été appliquées.

## Chiffres (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (6 contraste à vérifier) | 0 (1 contraste à vérifier) | 1 (color-contrast, serious, 2 nœuds) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 72 | 72 | 28 |
| LCP mobile (ms, throttlé) | 1676 | 1816 | 216 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre mobile (offenders) | 0 | 0 | 0 |
| Éléments cachés (glHidden) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Focus clavier invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Focus bloqué | non | non | non |
| Texte caché (reduced) | 1 | 0 | 0 |
| Poids page la plus lourde (home) | ~918 KB, 867 KB d'images | | |

Détail axe de la 404 : `color-contrast` sur `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8`, 4,36:1 (seuil 4,5:1).

Les FPS de défilement headless (61 ou 60) tournent sur GPU logiciel : ce sont des planchers, pas une mesure matérielle.

## Audit (audit.mjs)

Résultat : **0 FAIL, 11 WARN**, 4 pages crawlées (accueil, carte, la-place, infos), page la plus lourde `/le-royal/raw-skills/` (~918 KB).

WARN :
- `/le-royal/raw-skills/` : twitter:card absent ; 2 tirets em/en dans le texte visible
- `/le-royal/raw-skills/carte/` : twitter:card absent ; 2 tirets em/en ; phrase répétée 2 fois « Sélection ; la liste complète est présentée à table. »
- `/le-royal/raw-skills/la-place/` : twitter:card absent ; 2 tirets em/en
- `/le-royal/raw-skills/infos/` : twitter:card absent ; 4 tirets em/en
- `site` : pas de robots.txt ; pas de sitemap

Note : l'audit indique un sitemap absent, alors que le build a créé `sitemap-index.xml` dans `dist` (voir journal du build). Écart à vérifier.

Cibles tactiles sous 24 px relevées par shoot (desktop, extrait) : liens du pied de page, « La carte », « La place », « Infos », « Accueil », numéro de téléphone, e-mail, liens réseaux (hauteur 20 px).

Journaux : `.logs/le-royal-raw-skills-build-shoot.log`, `.logs/le-royal-raw-skills-build-audit.log`, `.logs/le-royal-raw-skills-build-planche-*.log`.
