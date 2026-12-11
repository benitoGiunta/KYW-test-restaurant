# QA revue 2 — brasserie-le-bovesse (awwwards)

Faits seulement, mesurés sur `dist/brasserie-le-bovesse/awwwards/` servi en local (`http://127.0.0.1:4502/brasserie-le-bovesse/awwwards/`).
Build : exit 0 (5 pages, journal `.logs/brasserie-le-bovesse-awwwards-revue2-build.log`).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/`) | `/home/user/KYW-test-restaurant/.shots-brasserie-le-bovesse-awwwards-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-brasserie-le-bovesse-awwwards-revue2/home/planche.png` |
| Carte (`/carte/`) | `/home/user/KYW-test-restaurant/.shots-brasserie-le-bovesse-awwwards-revue2/brasserie-le-bovesse-item/` | `/home/user/KYW-test-restaurant/.shots-brasserie-le-bovesse-awwwards-revue2/brasserie-le-bovesse-item/planche.png` |
| 404 (page absente) | `/home/user/KYW-test-restaurant/.shots-brasserie-le-bovesse-awwwards-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-brasserie-le-bovesse-awwwards-revue2/404/planche.png` |

Chaque dossier contient 13 captures `d-*.png` (bureau) et 6 captures `m-*.png` (mobile), et un `report.json`. Les planches ont été produites avec `scripts/planche.py` ; les options `--colonnes` et `--largeur` ont été lues comme des fichiers et ignorées par le script (planches de 1920 × 5280 px, 19 images chacune).

Résumé du shoot : `.logs/brasserie-le-bovesse-awwwards-revue2-shoot.log` indique « 3 pages shot ».

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, serious, 2 nœuds) |
| Contraste « à vérifier » (axe) | 23 | 18 | 0 |
| LCP bureau | 120 ms (img) | 136 ms | 28 ms |
| LCP mobile | 1328 ms (img) | 968 ms | 236 ms |
| CLS bureau | 0 | 0 | 0 |
| CLS mobile | 0,003 | 0,001 | 0 |
| Débordement horizontal (bureau / mobile) | non / non | non / non | non / non |
| Éléments hors écran (offenders) | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites (bureau / mobile) | 1 (`info@lebovesse.be` 143×22) / 0 | 1 (`info@lebovesse.be` 143×22) / 0 | 1 (« la page d'accueil » 128×20) / 1 (même lien) |
| Chargement bureau / mobile | 67 ms / 2425 ms | 89 ms / 1725 ms | 13 ms / 404 ms |
| FPS scroll bureau (headless) / mobile | 60 (pire trame 17 ms) / 60 | non relevé / 60 | non relevé / 61 |
| Texte caché (mouvement réduit) | 0 | 0 | 0 |
| Clavier : arrêts sans focus visible / focus invisible / bloqué | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Lien d'évitement (premier arrêt) | « Aller au contenu » présent, `skipLinkFirst` = false | idem | non applicable (2 arrêts seulement) |

Notes du rapport : le FPS bureau est mesuré sur GPU logiciel headless (plancher, pas une mesure matérielle) ; le mobile tourne à 4× de ralentissement CPU en 4G lente.

## Audit (audit.mjs)

- Journal : `.logs/brasserie-le-bovesse-awwwards-revue2-audit.log`
- 4 pages explorées, poids de la page la plus lourde : environ 763 KB.
- Résultat : **0 FAIL, 2 WARN**.
  - WARN site : « no robots.txt »
  - WARN site : « no sitemap » (le build génère pourtant `sitemap-index.xml` dans `sites/brasserie-le-bovesse-awwwards/dist`, journal de build ; l'audit ne le détecte pas à la racine servie)

## Lignes FAIL

Aucune.
