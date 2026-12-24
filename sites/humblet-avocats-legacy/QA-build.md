# QA build : humblet-avocats / legacy (passe build, avocat-v1)

Faits uniquement. Serveur local : `dist/` sur `http://127.0.0.1:4503/humblet-avocats/legacy/`.

## Pages capturées (shoot `--crawl --nav`)

| Page | URL | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | `/humblet-avocats/legacy/` | `/home/user/KYW-test-restaurant/.shots-humblet-avocats-legacy-build/home/` | `/home/user/KYW-test-restaurant/.shots-humblet-avocats-legacy-build/home/planche.png` |
| Cabinet (item) | `/humblet-avocats/legacy/cabinet/` | `/home/user/KYW-test-restaurant/.shots-humblet-avocats-legacy-build/humblet-avocats-item/` | `/home/user/KYW-test-restaurant/.shots-humblet-avocats-legacy-build/humblet-avocats-item/planche.png` |
| 404 (page inexistante) | `/__shoot-missing-page-…` | `/home/user/KYW-test-restaurant/.shots-humblet-avocats-legacy-build/404/` | `/home/user/KYW-test-restaurant/.shots-humblet-avocats-legacy-build/404/planche.png` |

Le shoot a produit 3 pages ; le crawl de l'audit en voit 11 (voir plus bas).

## Chiffres par page (report.json)

### Accueil (`home`)
- Erreurs console : 1 (`[desktop] Failed to load resource: 404`).
- Requêtes en échec : 0.
- Axe : 0 violation (0 serious).
- LCP : desktop 352 ms (img), mobile 636 ms (img).
- CLS : desktop 0,047 ; mobile 0,088.
- Débordement horizontal : non (desktop et mobile).
- Cibles trop petites : 1 (8x44) sur desktop et mobile.
- Texte caché réduit : 0 ; mouvement réduit : non.
- Clavier : 0 focus invisible, 0 focus absent ; lien d'évitement pas en premier.
- Survol : 2 sans changement (logo `BH avocats, accueil`, téléphone `081/24.16.60`) ; 1 changement de couleur seul (« Découvrir le cabinet »).
- FPS : 60 desktop, 60 mobile. WebGL : désactivé.

### Cabinet (`humblet-avocats-item`)
- Erreurs console : 1 (`[desktop] pageerror: Transition was aborted because of invalid state. ViewTransition opt-in disabled`).
- Requêtes en échec : 0.
- Axe : 0 violation (0 serious).
- LCP : desktop 364 ms (img), mobile 2328 ms (img).
- CLS : desktop 0,002 ; mobile 0,015.
- Débordement horizontal : non.
- Cibles trop petites : 1 (8x44) sur desktop et mobile.
- Clavier : 0 focus invisible, 0 focus absent ; lien d'évitement pas en premier.
- Survol : 3 sans changement (logo, téléphone, « Cabinet ») ; 1 changement de couleur seul.
- FPS : 61 desktop, 61 mobile (mesure du shoot).

### 404
- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 1 serious. `color-contrast` ×2 sur `.kyw-footer__note` (#6b787d sur fond clair).
- LCP : desktop 24 ms, mobile 208 ms (élément `p`).
- CLS : 0 desktop, 0 mobile.
- Débordement : non. Cibles trop petites : 1 (`la page d'accueil` 128x20) sur desktop et mobile.
- Clavier : 0 focus invisible, 0 focus absent. Survol : 2 sans changement (liens `la page d'accueil`, `Réalisé par`).

## Audit (`audit.mjs`, crawl sur 11 pages)
- Résultat : 0 FAIL, 124 WARN.
- Page la plus lourde : `/humblet-avocats/legacy/cabinet/`, environ 911 Ko (HTML 2, JS 1 gz, CSS 5 gz, polices 573, images 329).
- WARN les plus fréquents : polices `ttf/otf` livrées (à passer en woff2) sur `equipe/*`, `mentions-legales/` et autres pages ; « fonts 573 KB (fewer weights, variable font, subset) ».
- Journal : `/home/user/KYW-test-restaurant/.logs/humblet-avocats-legacy-build-audit2.log`.

## Incidents de la passe
- Le premier audit a échoué (« Could not load », 0 page crawlée) : le serveur statique s'était arrêté après le shoot. Relancé en détaché (`setsid nohup`), l'audit a tourné sans erreur.
- `scripts/planche.py` ne reconnaît pas `--colonnes` et `--largeur` : ces options sont lues comme des fichiers (« ignoré 4 », « ignoré 480 »). Les planches sont sorties quand même, en 1920 px de large (4 × 480), avec 19 images chacune.

## Journaux
- Build : `.logs/humblet-avocats-legacy-build-build.log` (exit 0).
- Shoot : `.logs/humblet-avocats-legacy-build-shoot.log`.
- Audit : `.logs/humblet-avocats-legacy-build-audit2.log`.
