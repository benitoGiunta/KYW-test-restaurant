# QA revue 2 : toque-chez-vous, variante legacy

Faits seulement, mesurés sur le build `dist/toque-chez-vous/legacy/` servi en local (port 4503), puis arrêt du serveur.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/toque-chez-vous/legacy/` | `/home/user/KYW-test-restaurant/.shots-toque-chez-vous-legacy-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-toque-chez-vous-legacy-revue2/home/planche.png` |
| 404 (page introuvable) | `/home/user/KYW-test-restaurant/.shots-toque-chez-vous-legacy-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-toque-chez-vous-legacy-revue2/404/planche.png` |

Remarque : `planche.py` a traité `--colonnes 4` et `--largeur 480` comme des fichiers (« ignoré »), les planches sont donc faites avec les valeurs par défaut (accueil 1920 x 4224, 14 images ; 404 1920 x 5280, 19 images).

`--nav` : aucun lien vers une autre page n'a pu être cliqué sur l'accueil (« tried none found »).

## Chiffres par page (report.json)

| Mesure | Accueil | 404 |
|---|---|---|
| Erreurs console | 0 | 0 |
| Requêtes en échec | 0 | 0 |
| Axe : violations | 0 | 1 (`color-contrast`, serious, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) |
| Axe : contraste à vérifier | 41 | 0 |
| Desktop : LCP | 488 ms (`img.hero-img`) | 40 ms (`p`) |
| Desktop : CLS | 0,056 | 0 |
| Desktop : chargement (load) | 879 ms | 26 ms |
| Desktop : débordement horizontal | non | non |
| Desktop : cibles trop petites | 0 | 1 (« la page d'accueil » 128x20) |
| Desktop : FPS au défilement | 60 (pire trame 17 ms) | 61 (pire trame 17 ms) |
| Mobile : LCP | 824 ms (`h1#h1`) | 212 ms (`p`) |
| Mobile : CLS | 0,001 | 0 |
| Mobile : chargement (load) | 1594 ms | 398 ms |
| Mobile : débordement horizontal | non | non |
| Mobile : cibles trop petites | 0 | 1 (« la page d'accueil » 128x20) |
| Mobile : FPS au défilement | 60 (pire trame 17 ms) | 60 (pire trame 17 ms) |
| Clavier : focus invisible | aucun | aucun |
| Clavier : focus sans indicateur visible | aucun | aucun |
| Clavier : lien d'évitement en premier | non | non |
| Clavier : focus bloqué | non | non |
| Clavier : arrêts de tabulation | 12 | 3 |
| Survol : contraste seul (couleur uniquement) | 5 cibles (`×`, « Demander un devis », « Nos menus », « Réserver mon dîner », « Menu traiteur ») | 0 |
| Survol : recouvert | 0 | 0 |
| Survol : sans changement | 2 (« +32 471 79 10 14 », « Toque & Chez Vous, accueil ») | 2 (« la page d'accueil », « Réalisé par ») |

Mesures notées par le rapport : les FPS desktop tournent en headless sur GPU logiciel (plancher, pas une mesure matérielle) ; le mobile est à 4x de ralentissement CPU, en 4G lente.

## Audit (audit.mjs)

Résultat : **0 FAIL, 7 WARN**.

WARN :
1. `/toque-chez-vous/legacy/` : phrase répétée 2x « 13, Chaussée de Dinant 5530 Spontin »
2. `site` : pas de robots.txt
3. `site` : pas de sitemap
4. `/toque-chez-vous/legacy/` : fonte ttf/otf livrée `pxigypc9vsFDm051Uf6KVwgkfoSbSnNPooZAN0lInHGpCWNE27lgU-XJojENuu-2kyk.ttf` (woff2 attendu)
5. `/toque-chez-vous/legacy/` : fonte ttf/otf livrée `pximypc9vsFDm051Uf6KVwgkfoSxQ0GsQv8ToedPibnr-yp2JGEJOH9npSTF-Qf1.ttf` (woff2 attendu)
6. `/toque-chez-vous/legacy/` : fonte ttf/otf livrée `pximypc9vsFDm051Uf6KVwgkfoSxQ0GsQv8ToedPibnr-yp2JGEJOH9npST3-Qf1.ttf` (woff2 attendu)
7. `/toque-chez-vous/legacy/` : fonte ttf/otf livrée `3qTpojO2nS2VtkB3KtkQZ2t6.ttf` (woff2 attendu)

Poids de la page la plus lourde : environ 800 Ko (html 5, JS 1 gz, CSS 5 gz, fonts 244, images 545). Une seule page crawlée.

## Journaux

Build : `/home/user/KYW-test-restaurant/.logs/toque-chez-vous-legacy-revue2-build.log` (exit 0)
Captures : `/home/user/KYW-test-restaurant/.logs/toque-chez-vous-legacy-revue2-shoot.log`
Audit : `/home/user/KYW-test-restaurant/.logs/toque-chez-vous-legacy-revue2-audit.log`

Note de déroulé : une première tentative de capture a eu lieu avant le démarrage du serveur (refus de la commande de démarrage par le hook de sobriété, sur un `curl -o` hors enveloppe) ; elle a échoué en `ERR_CONNECTION_REFUSED` et n'est pas retenue. La capture retenue est celle faite serveur démarré.
