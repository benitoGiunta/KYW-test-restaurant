# QA revue 1 : brasserie-126 (awwwards)

Build : `dist/brasserie-126/awwwards/` (exit 0, 5 pages). Serveur local `127.0.0.1:4502`, arrêté après les captures.
Captures : `/home/user/KYW-test-restaurant/.shots-brasserie-126-awwwards-revue1/` (journal shoot : `.logs/brasserie-126-awwwards-revue1-shoot.log`).
Audit : `.logs/brasserie-126-awwwards-revue1-audit.log`.

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/brasserie-126/awwwards/` | `/home/user/KYW-test-restaurant/.shots-brasserie-126-awwwards-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-brasserie-126-awwwards-revue1/home/planche.png` |
| Carte `/brasserie-126/awwwards/carte/` | `/home/user/KYW-test-restaurant/.shots-brasserie-126-awwwards-revue1/brasserie-126-item/` | `/home/user/KYW-test-restaurant/.shots-brasserie-126-awwwards-revue1/brasserie-126-item/planche.png` |
| Page 404 (URL de test `__shoot-missing-page-*`, pas une page du site) | `/home/user/KYW-test-restaurant/.shots-brasserie-126-awwwards-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-brasserie-126-awwwards-revue1/404/planche.png` |

Le crawl a trouvé 4 pages ; la 404 est une page d'erreur atteinte volontairement, les captures portent sur 3 dossiers.
Planches : 19 images chacune, largeur 1920 px. `planche.py` a signalé « ignoré 4 » et « ignoré 480 » (valeurs de `--colonnes` et `--largeur` lues comme fichiers) ; la planche est produite malgré tout.

## Chiffres par page

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| LCP desktop (ms) | 100 (div) | 92 (p.avis-carte) | 24 (p) |
| LCP mobile (ms) | 2204 (p.hero__faits) | 1128 (p.avis-carte) | 224 (p) |
| CLS desktop | 0 | 0 | 0 |
| CLS mobile | 0,007 | 0 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments offenders desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| FPS scroll desktop / mobile (pire trame) | 60 (17 ms) / 60 (17 ms) | 60 (17 ms) / 60 (17 ms) | 61 (17 ms) / 61 (17 ms) |
| Violations axe | 0 | 0 | 1 serious : color-contrast (2 nœuds) |
| Contrastes à vérifier (axe) | 12 | 30 | 0 |
| Focus clavier invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Focus bloqué | non | non | non |
| Survol : changement couleur seul | 3 | 2 | 0 |
| Survol : éléments recouverts | 0 | 0 | 0 |
| Survol : sans changement | 0 | 0 | 2 |
| Mouvement en reduced motion / texte caché | non / 0 | non / 0 | non / 0 |
| H1 | « BRASSERIE 126 » | « La carte » | « Page introuvable » |

Détail des survols en couleur seule (accueil) : « Appeler », « La carte », « Réserver ». Carte : « Brasserie 126, accueil », « brasserie0126@gmail.com ».
Détail des survols sans changement (404) : « la page d'accueil », « Réalisé par ».
Détail de la violation axe (404) : color-contrast, impact serious, 2 nœuds.
Desktop : WebGL non actif sur les trois pages. Accueil : animation d'inactivité détectée (idleMotion true).
Notes du rapport : le FPS desktop tourne en rendu logiciel (plancher, pas une mesure matérielle).

## Audit (`audit.mjs`)

- 4 pages explorées (crawl), poids le plus lourd : accueil, environ 200 Ko ; HTML 4, JS 61 (gz), CSS 6 (gz), polices 80, images 49.
- Résultat : **0 FAIL, 2 WARN**.
- WARN : « no robots.txt » ; « no sitemap » (le sitemap-index.xml est pourtant généré par le build dans `sites/brasserie-126-awwwards/dist` ; à vérifier : l'audit ne le trouve pas dans `dist/brasserie-126/awwwards/`).

## Points à noter (faits)

- Accueil mobile : LCP 2204 ms, le plus élevé des trois pages, sur `p.hero__faits`.
- Accueil, Carte, 404 : aucune erreur console, aucune requête en échec, aucun débordement horizontal.
- Seule violation axe : color-contrast serious sur la page 404 (pages de test, hors contenu du site).
