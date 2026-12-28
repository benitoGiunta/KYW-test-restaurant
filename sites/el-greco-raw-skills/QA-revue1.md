# QA revue 1 : el-greco-raw-skills

Build : `node scripts/build-site.mjs sites/el-greco-raw-skills` → exit 0, `dist/el-greco/raw-skills/` (5 pages construites).
Serveur de test : `dist/` sur 127.0.0.1:4504, arrêté après les captures.
Captures : `shoot.mjs --crawl --nav` → 3 pages capturées (accueil, carte, page 404 du site). La page `infos/` est dans l'audit (crawl) mais n'a pas de dossier de captures.

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/el-greco/raw-skills/` | `.shots-el-greco-raw-skills-revue1/home/` | `.shots-el-greco-raw-skills-revue1/home/planche.png` |
| Carte `/el-greco/raw-skills/carte/` | `.shots-el-greco-raw-skills-revue1/el-greco-item/` | `.shots-el-greco-raw-skills-revue1/el-greco-item/planche.png` |
| 404 (`__shoot-missing-page-…`) | `.shots-el-greco-raw-skills-revue1/404/` | `.shots-el-greco-raw-skills-revue1/404/planche.png` |

Les planches font 1920 × 5280 px (4 colonnes, 480 px de large), 19 images chacune.

## Chiffres (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 0 | 0 | 1 (sérieuse) : `color-contrast`, 2 nœuds (`.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Axe : à vérifier (contraste) | 6 | 15 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 80 | 52 | 36 |
| LCP mobile, throttled (ms) | 844 | 888 | 216 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) | 0 | 0 | 0 |
| Cibles tactiles trop petites | 0 | 0 | 1 (« la page d'accueil », 128 × 20) |
| Texte masqué en mouvement réduit | 1 | 0 | 0 |
| FPS scroll desktop / mobile | 60 / 60 | 60 / 60 | 61 / 61 |
| Mouvement au repos | non | non | non |

Hauteur de page : accueil 3749 px (desktop) / 5171 px (mobile) ; carte 3276 / 5256 ; 404 900 / 844.

## Clavier

| Page | Ordre de tabulation | Focus invisible | Focus bloqué |
|---|---|---|---|
| Accueil | 12 arrêts, premier arrêt « Aller au contenu » ; `skipLinkFirst` = false (rapport) | 0 | non |
| Carte | 12 arrêts, dont un champ `INPUT` | 1 : le champ `INPUT` | non |
| 404 | 2 arrêts puis sortie de page | 0 | non |

## Survol (hover)

| Page | Cibles testées | Sans changement visible |
|---|---|---|
| Accueil | 7 | 1 (« Toute la carte, des crèmes grecques aux … ») |
| Carte | 7 | 2 (« El Greco, accueil » ; « La carte ») |
| 404 | 2 | 2 (« la page d'accueil » ; « Réalisé par ») |

## Audit (audit.mjs)

Résultat : **0 FAIL, 4 WARN**.

- WARN infos/ : phrase répétée 2 fois, « Rue de Sardanson 22 5004 Bouge (Namur) ».
- WARN infos/ : phrase répétée 2 fois, « Service du soir à partir de 18 h, jours d’ouverture au 081 20 07 47. ».
- WARN site : pas de `robots.txt`.
- WARN site : pas de sitemap (le build indique pourtant `sitemap-index.xml` créé dans `dist`).

Poids : page la plus lourde `/carte/`, ~92 Ko (HTML 6, JS 1 gz, CSS 5 gz, polices 41, images 38). 4 pages explorées.

## Notes de mesure

- FPS desktop mesurés en rendu logiciel headless : valeur plancher, pas une mesure matérielle.
- Mobile : CPU ralenti ×4, 4G lente. Les valeurs mobiles sont celles qui comptent.
- Page 404 : c'est la page de repli du serveur de test pour une URL absente ; son titre est « Page introuvable · KYW ».
