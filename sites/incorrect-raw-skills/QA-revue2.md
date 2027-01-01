# QA revue 2 : incorrect / raw-skills

Faits extraits des report.json (build, serve sur dist/ port 4504, shoot --crawl --nav, audit). Aucune analyse de design.

## Build et serveur
- Build `scripts/build-site.mjs sites/incorrect-raw-skills` : exit 0, 5 pages construites. Sortie dans `dist/incorrect/raw-skills/`.
- Serveur : `dist/` racine, port 4504, URL `http://127.0.0.1:4504/incorrect/raw-skills/` (HTTP 200). Arrêté après usage.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/incorrect/raw-skills/` | `.shots-incorrect-raw-skills-revue2/home/` | `.shots-incorrect-raw-skills-revue2/home/planche.png` |
| Carte `/incorrect/raw-skills/carte/` | `.shots-incorrect-raw-skills-revue2/incorrect-item/` | `.shots-incorrect-raw-skills-revue2/incorrect-item/planche.png` |
| 404 (URL de page manquante) | `.shots-incorrect-raw-skills-revue2/404/` | `.shots-incorrect-raw-skills-revue2/404/planche.png` |

Le crawl a trouvé 4 pages dont l'une est l'URL de test 404 (`__shoot-missing-page-*`). La planche a été générée avec les 19 images de chaque dossier (`d-*`, `m-*`) ; `planche.py` n'a pas reconnu les options `--colonnes 4 --largeur 480` (journaux `.logs/incorrect-raw-skills-revue2-planche-*.log`), la planche fait donc 1920 px de large.

## Chiffres par page (desktop / mobile)

| Métrique | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (total) | 0 | 0 | 1 |
| Violations axe sérieuses | 0 | 0 | 1 (`color-contrast`, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Contraste à revoir (axe) | 26 | 26 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 100 (img.photo) | 80 (img.photo) | 40 (p) |
| LCP mobile (ms) | 1520 (img.photo, throttled) | 1156 (img.photo, throttled) | 224 (p, throttled) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cible (taille) desktop / mobile | 1 / 1 (`081 13 85 61`, 122x22) | 1 / 1 (même) | 1 / 1 (`la page d'accueil`, 128x20) |
| Offenders desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Fluidité scroll desktop (fps / pire trame ms) | 61 / 17 | 61 / 17 | 60 / 17 |
| Clavier : stops | 12 | 12 | 3 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus bloqué | non | non | non |
| Clavier : `skipLinkFirst` | false | false | false |

Remarque : sur les trois pages, le premier arrêt clavier observé est le lien « Aller au contenu » (home et carte), mais le champ `skipLinkFirst` vaut false dans le rapport. Le champ n'est pas interprété ici.

## Audit (audit.mjs)
- Résultat : 0 FAIL, 2 WARN.
- WARN site : « no robots.txt ».
- WARN site : « no sitemap » (le build a pourtant écrit `sitemap-index.xml` dans `sites/incorrect-raw-skills/dist` ; ce fichier n'est pas dans la racine `dist/` servie).
- Poids de la page la plus lourde : ~426 KB (HTML 45, JS 1 gz, CSS 5 gz, polices 28, images 347).
- Journal complet : `.logs/incorrect-raw-skills-revue2-audit.log`.

## Lignes FAIL
Aucune.
