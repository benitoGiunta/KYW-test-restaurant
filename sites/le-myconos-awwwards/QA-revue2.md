# QA revue 2 — le-myconos / awwwards (captures, audit)

Build : `scripts/q.sh le-myconos-awwwards-revue2-build` (exit 0, dist/le-myconos/awwwards/, 5 pages).
Serveur local : `dist` sur 127.0.0.1:4502 (arrêté après les captures).
Captures : `/home/user/KYW-test-restaurant/.shots-le-myconos-awwwards-revue2/`
Journaux : `/home/user/KYW-test-restaurant/.logs/le-myconos-awwwards-revue2-*.log`

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| `/le-myconos/awwwards/` (accueil) | `/home/user/KYW-test-restaurant/.shots-le-myconos-awwwards-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-le-myconos-awwwards-revue2/home/planche.png` |
| `/le-myconos/awwwards/carte/` | `/home/user/KYW-test-restaurant/.shots-le-myconos-awwwards-revue2/le-myconos-item/` | `/home/user/KYW-test-restaurant/.shots-le-myconos-awwwards-revue2/le-myconos-item/planche.png` |
| page 404 (`__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-le-myconos-awwwards-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-le-myconos-awwwards-revue2/404/planche.png` |

La page `/reservation/` n'a pas de dossier de captures : `shoot.mjs --crawl` n'en a retenu que 2 réelles (plus la 404), alors que `audit.mjs` a parcouru 4 pages (dont `/reservation/`) et que le build en produit 5.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, serious, 2 nœuds) |
| Contrastes à vérifier (axe, needs review) | 42 | 224 | 0 |
| LCP bureau (ms) / élément | 68 / img | 128 / div.split-line | 48 / p |
| LCP mobile (ms) / élément | 1276 / img | 1104 / p | 236 / p |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites bureau / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128×20) |
| Texte caché en mouvement réduit | 0 | 0 | 0 |
| Clavier : arrêts de focus | 12 | 12 | 3 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus bloqué | non | non | non |
| Survol : couleur seule / recouvert / sans changement | 0 / 1 / 0 | 0 / 0 / 0 | 0 / 0 / 2 |
| FPS scroll bureau (ligne de base headless) / mobile | 60 / n.d. | 60 / n.d. | 60 / n.d. |
| Chargement bureau / mobile (ms) | 115 / 2314 | 107 / 1787 | 33 / 414 |

Détail utile :
- Accueil, survol recouvert : lien « Lire l'histoire de la maison ».
- 404, axe `color-contrast` : 2 nœuds (cible du premier nœud non relevée).
- 404, cibles petites : lien « la page d'accueil » 128×20 px (bureau et mobile).

## Audit (audit.mjs, 4 pages crawlées)

Résultat : **0 FAIL, 5 WARN**.

- WARN `/le-myconos/awwwards/` : phrase répétée 2 fois « Fermé les 23, 24, 25, 30 et 31 décembre et le 1er janvier 2027. »
- WARN `/le-myconos/awwwards/carte/` : phrase répétée 2 fois « Spécialités du chef : poissons et crustacés »
- WARN `/le-myconos/awwwards/reservation/` : phrase répétée 2 fois « Fermé les 23, 24, 25, 30 et 31 décembre et le 1er janvier 2027. »
- WARN site : pas de `robots.txt`
- WARN site : pas de `sitemap`

Poids : page la plus lourde `/le-myconos/awwwards/` ≈ 527 Ko (HTML 5, JS 61 gz, CSS 6 gz, polices 61, images 395).

## Notes de méthode

- Les FPS bureau sont ceux d'un rendu logiciel headless (plancher, pas une mesure matérielle) ; les chiffres mobiles de référence sont ceux de `mobile.vitals` et `mobile.scrollFps`.
- Outil : `scripts/planche.py` lit les valeurs `--colonnes 4` et `--largeur 480` comme des fichiers (« ignoré 4 », « ignoré 480 ») et retombe sur ses valeurs par défaut (3 colonnes, 640 px). Les planches obtenues font 1920×5280 px, 19 vignettes chacune. Correction à faire dans l'outil, non faite ici.
- Aucun fichier source modifié, aucun commit.
