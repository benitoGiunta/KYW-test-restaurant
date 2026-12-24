# QA build : rive-avocats-legacy (variante legacy, version avocat-v1)

Build : `node scripts/build-site.mjs sites/rive-avocats-legacy`, exit 0, 9 pages construites, sortie `dist/rive-avocats/legacy/`.
Serveur de test : `serve.mjs dist --port 4503`, URL `http://127.0.0.1:4503/rive-avocats/legacy/`.
Captures : `/home/user/KYW-test-restaurant/.shots-rive-avocats-legacy-build/`.

## Captures et planches

| Type de page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`home`) | `/home/user/KYW-test-restaurant/.shots-rive-avocats-legacy-build/home/` | `/home/user/KYW-test-restaurant/.shots-rive-avocats-legacy-build/home/planche.png` |
| Fiche item (`rive-avocats-item`, exemple `notre-philosophie`) | `/home/user/KYW-test-restaurant/.shots-rive-avocats-legacy-build/rive-avocats-item/` | `/home/user/KYW-test-restaurant/.shots-rive-avocats-legacy-build/rive-avocats-item/planche.png` |
| 404 (page inconnue, sonde) | `/home/user/KYW-test-restaurant/.shots-rive-avocats-legacy-build/404/` | `/home/user/KYW-test-restaurant/.shots-rive-avocats-legacy-build/404/planche.png` |

Le crawl de l'audit a trouvé 8 pages ; `shoot.mjs --crawl --nav` n'a produit des dossiers que pour les 3 types ci-dessus.

## Chiffres par page (report.json)

Accueil (`home`) :
- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 0 violation, 0 serious.
- Desktop : LCP 376 ms (élément img), CLS 0, débordement horizontal non, 0 élément hors écran, 0 petite cible, FPS 60.
- Mobile (throttle, 4x CPU) : LCP 1204 ms, CLS 0, débordement non, 0 petite cible, FPS 61.
- Clavier : aucun focus invisible, aucun focus bloqué, premier arrêt « Aller au contenu ».
- Survol : 0 cible sans changement.
- Hauteur desktop 5369 px, mobile 8213 px.

Fiche item (`notre-philosophie`) :
- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 0 violation, 0 serious.
- Desktop : LCP 332 ms (élément img), CLS 0, débordement non, 0 petite cible.
- Mobile : LCP 668 ms, CLS 0, débordement non, 0 petite cible.
- Clavier : aucun focus invisible, aucun focus bloqué.
- Survol : 0 cible sans changement.

404 (sonde) :
- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 1 violation serious, `color-contrast` sur 2 nœuds (`.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1).
- Desktop : LCP 24 ms, CLS 0, débordement non, 1 petite cible (« la page d'accueil » 128x20).
- Mobile : LCP 220 ms, CLS 0, 1 petite cible (même lien).
- Survol : 2 cibles sans changement (« la page d'accueil », « Réalisé par »).

## Audit (audit.mjs sur l'accueil, 8 pages crawlées)

- Résultat : **0 FAIL, 91 WARN**.
- WARN récurrents : police en `ttf/otf` livrée (utiliser woff2) sur les pages `helene-gribomont`, `mentions-legales`, `politique-de-confidentialite` ; polices 1495 Ko (variable/subset à envisager).
- Page la plus lourde : `/rive-avocats/legacy/` à ~1916 Ko ; JS 1 (gz), CSS 4 (gz), fonts 1495 Ko, images 411 Ko.

Journal complet : `/home/user/KYW-test-restaurant/.logs/rive-avocats-legacy-build-audit.log`.

## Points relevés (faits)

- Contraste insuffisant (4,36:1) sur le pied de page de la page 404 (`.kyw-footer__note`, `span`).
- Cible tactile 128x20 px sur « la page d'accueil » de la page 404.
- Pas de FAIL d'audit ; 91 WARN, dont police ttf/otf sur 3 pages.
- Le serveur de test a été arrêté après les captures (PID du fichier `/home/user/KYW-test-restaurant/.logs/serve-legacy.pid`).
- Note du rapport : les FPS desktop sont mesurés en headless sur GPU logiciel (plancher, pas une mesure matérielle).
