# QA build — citalex-avocat-legacy (passe build, avocat-v1)

Serveur local : `dist/` sur http://127.0.0.1:4503/citalex-avocat/legacy/ (arrêté après la passe).
Build : `scripts/build-site.mjs`, exit 0, 21 pages construites.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil | `/home/user/KYW-test-restaurant/.shots-citalex-avocat-legacy-build/home/` | `/home/user/KYW-test-restaurant/.shots-citalex-avocat-legacy-build/home/planche.png` |
| Fiche Citalex | `/home/user/KYW-test-restaurant/.shots-citalex-avocat-legacy-build/citalex-avocat-item/` | `/home/user/KYW-test-restaurant/.shots-citalex-avocat-legacy-build/citalex-avocat-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-citalex-avocat-legacy-build/404/` | `/home/user/KYW-test-restaurant/.shots-citalex-avocat-legacy-build/404/planche.png` |

Limite constatée : `shoot.mjs --crawl --nav` n'a capturé que 3 pages (accueil, une fiche, 404). L'audit, lui, a crawlé 20 pages.
Les planches sont générées par `scripts/planche.py` (1920 × 5280, 19 images chacune). Ce script affiche « ignoré 4 » et « ignoré 480 » : il lit `--colonnes` et `--largeur` comme des fichiers, sans effet sur le résultat.

## Chiffres par page (report.json)

| Mesure | Accueil | Fiche Citalex | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe, violations | 1 (`label-content-name-mismatch`, serious) | 1 (`label-content-name-mismatch`, serious) | 1 (`color-contrast`, serious, 2 nœuds) |
| Axe, contraste à vérifier | 0 | 0 | 0 |
| LCP desktop | 340 ms (img) | 392 ms (img) | 40 ms (p) |
| CLS desktop | 0 | 0,001 | 0 |
| LCP mobile | 880 ms (img) | 1740 ms (img) | 216 ms (p) |
| CLS mobile | 0,034 | 0 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors-cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop | 0 | 0 | 1 |
| FPS scroll mobile (pire trame) | 61 (17 ms) | 60 (17 ms) | 60 (17 ms) |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus bloqué | non | non | non |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |

Note : le rapport indique que le FPS desktop est mesuré sur GPU logiciel (plancher, pas une mesure réelle).

## Audit (`audit.mjs`, 20 pages crawlées)

- Résultat : 0 FAIL, 171 WARN (ligne de synthèse de `.logs/citalex-avocat-legacy-build-audit.log`).
- Page la plus lourde : `/citalex-avocat/legacy/`, environ 709 Ko.
- Compte : 4 HTML, 1 JS (gz), 5 CSS (gz), 337 polices, 363 images.
- Journal complet : `/home/user/KYW-test-restaurant/.logs/citalex-avocat-legacy-build-audit.log`.

## Fichiers

- Journaux : `/home/user/KYW-test-restaurant/.logs/citalex-avocat-legacy-build-*.log`.
- Aucun fichier source modifié, aucun commit.
