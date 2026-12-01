# QA build — brasserie-francois-awwwards (passe build, phase test)

Faits seulement. Build : `sites/brasserie-francois-awwwards` → `dist/brasserie-francois/awwwards/` (exit 0, 5 pages, sitemap créé).
Serveur local : `serve.mjs dist --port 4502` (arrêté après les captures). Captures : `shoot.mjs --crawl --nav`, audit : `audit.mjs`.

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/brasserie-francois/awwwards/` | `/home/user/KYW-test-restaurant/.shots-brasserie-francois-awwwards-build/home/` | `/home/user/KYW-test-restaurant/.shots-brasserie-francois-awwwards-build/home/planche.png` |
| Fiche carte `/carte/` | `/home/user/KYW-test-restaurant/.shots-brasserie-francois-awwwards-build/brasserie-francois-item/` | `/home/user/KYW-test-restaurant/.shots-brasserie-francois-awwwards-build/brasserie-francois-item/planche.png` |
| 404 (page inexistante, `__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-brasserie-francois-awwwards-build/404/` | `/home/user/KYW-test-restaurant/.shots-brasserie-francois-awwwards-build/404/planche.png` |

Le shoot a produit 3 pages ; l'audit a crawlé 4 pages (dont `/reservation/`, sans capture dans ce passage).
Les planches ont été produites avec `planche.py --colonnes 4 --largeur 480` (sortie 1920 px de large). Le script affiche « ignoré 4 / ignoré 480 » : ses options sont lues comme fichiers, sans effet sur la planche.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 1 (serious) : `label-content-name-mismatch` sur `.top__marque` | 1 (serious) : même règle, même nœud | 1 (serious) : `color-contrast` sur `.kyw-footer__note` et un `span` (#6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) |
| Contrastes à revoir (axe) | 36 | 8 | 0 |
| CLS bureau / mobile | 0,001 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau (ms) | 148 (`div.split-line`) | 64 (`h2`) | 40 (`p`) |
| LCP mobile (ms) | 2264 (`img`) | 1024 (`p.page-tete__note`) | 240 (`p`) |
| Chargement bureau / mobile (ms) | 115 / 2208 | 89 / 1784 | 25 / 411 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites bureau / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128×20) |
| FPS défilement bureau / mobile | 60 / 60 | 60 / 60 | 60 / 61 |
| Éléments cachés WebGL (`glHidden`) | 0 | 0 | 0 |
| Texte caché en mouvement réduit (`reduced.hiddenText`) | 0 | 0 | 0 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : blocage (`stuck`) | non | non | non |
| Clavier : sortie de la page | non | non | oui (« body : le focus quitte la page », après « Réalisé par ») |
| Mouvement après réduction | non | non | non |

Note : les FPS bureau sont mesurés sur rendu logiciel headless (plancher, pas une mesure matérielle). Mobile : 4x de ralentissement CPU, 4G lente (`throttled: true`).

## Audit (audit.mjs)

- Résultat : **0 FAIL, 4 WARN**.
- WARN `/brasserie-francois/awwwards/` : méta-description de 172 caractères (cible 50–160).
- WARN `/brasserie-francois/awwwards/reservation/` : phrase répétée 2 fois : « Pas de restauration entre 15 h et 18 h. »
- WARN site : pas de `robots.txt`.
- WARN site : pas de `sitemap` (le build a pourtant produit un `sitemap-index.xml` dans `sites/brasserie-francois-awwwards/dist`, à vérifier).
- Page la plus lourde : `/brasserie-francois/awwwards/`, ~537 Ko (HTML 5, JS 61 gz, CSS 6 gz, polices 70, images 394).

## Journaux

- Build : `/home/user/KYW-test-restaurant/.logs/brasserie-francois-awwwards-build-build.log`
- Captures : `/home/user/KYW-test-restaurant/.logs/brasserie-francois-awwwards-build-shoot.log`
- Audit : `/home/user/KYW-test-restaurant/.logs/brasserie-francois-awwwards-build-audit.log`

Aucun fichier source modifié, aucun commit.
