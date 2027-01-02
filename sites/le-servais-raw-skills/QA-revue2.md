# QA revue 2 : le-servais / raw-skills

Faits extraits des `report.json` et de l'audit. Aucune analyse de design.

## Build

- `scripts/build-site.mjs sites/le-servais-raw-skills` : exit 0, 5 pages construites (journal `.logs/le-servais-raw-skills-revue2-build.log`).
- Serveur statique `dist` sur le port 4504, arrêté après captures.

## Pages et captures

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/le-servais/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-le-servais-raw-skills-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-le-servais-raw-skills-revue2/home/planche.png` |
| Fiche `/le-servais/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-le-servais-raw-skills-revue2/le-servais-item/` | `/home/user/KYW-test-restaurant/.shots-le-servais-raw-skills-revue2/le-servais-item/planche.png` |
| 404 (`__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-le-servais-raw-skills-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-le-servais-raw-skills-revue2/404/planche.png` |

Chaque planche contient 19 images (4 colonnes, 1920 px de large). Les arguments `--colonnes 4 --largeur 480` ont été lus comme des fichiers par `planche.py` (avertissement « ignoré ») ; la mise en page est tout de même correcte.

## Chiffres par page

| Mesure | Accueil | Fiche carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 0 | 0 | 1 (`color-contrast`, serious, 2 nœuds : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4.36:1 pour 4.5:1 requis) |
| Axe : contrastNeedsReview | 17 | 1 | 0 |
| CLS desktop | 0 | 0 | 0 |
| CLS mobile | 0 | 0.023 | 0 |
| LCP desktop (ms) | 160 (img) | 140 (img.assiette__img) | 60 (p) |
| LCP mobile (ms) | 1172 (img) | 1120 (img.assiette__img) | 268 (p) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Petites cibles tactiles desktop / mobile | 8 / 8 | 8 / 8 | 1 / 1 |
| Survol : cibles couvertes | 0 | 0 | 0 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus bloqué | non | non | non |

Détail clavier sur l'accueil : 12 arrêts de tabulation. Sur la fiche carte : arrêts sur « Aller au contenu », navigation, « Petit-déjeuner », « Sharing food », « Brasserie », « Enfants », « Desserts », « Apéritifs ».
Sur la 404 : 3 arrêts (« la page d'accueil », « Réalisé par », sortie de la page).

Petite cible signalée sur l'accueil : téléphone « 081 73 65 52 » (93 x 23 px).

## Audit (`audit.mjs`, 4 pages explorées)

- Résultat : **0 FAIL, 2 WARN**.
- WARN : `site` : « no robots.txt ».
- WARN : `site` : « no sitemap ». Le build a pourtant créé `sitemap-index.xml` dans `sites/le-servais-raw-skills/dist` ; l'audit ne le trouve pas à la racine servie (`dist/`).
- Poids de la page la plus lourde : environ 470 KB (images 426, polices 33, CSS 6 fichiers, JS 1, HTML 5).

Journal complet de l'audit : `/home/user/KYW-test-restaurant/.logs/le-servais-raw-skills-revue2-audit.log`.
