# QA build : eau-vive-profondeville / legacy (passe build, phase test)

Build : `scripts/q.sh … build-site.mjs` exit 0, 6 pages (404, contact, galerie, index, la-carte, le-comptoir), sitemap-index.xml créé. Serveur local 127.0.0.1:4503 arrêté après les captures.

## Pages testées

| Page | Dossier captures | Planche |
|---|---|---|
| Accueil (home) | /home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-legacy-build/home/ | /home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-legacy-build/home/planche.png |
| La carte (eau-vive-profondeville-item) | /home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-legacy-build/eau-vive-profondeville-item/ | /home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-legacy-build/eau-vive-profondeville-item/planche.png |
| 404 | /home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-legacy-build/404/ | /home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-legacy-build/404/planche.png |

Le crawl de shoot.mjs n'a produit que 3 dossiers (home, eau-vive-profondeville-item, 404) ; l'audit a crawlé 5 pages (accueil, la-carte, galerie, contact, le-comptoir).

## Chiffres par page (report.json)

| Indicateur | Accueil | La carte | 404 |
|---|---|---|---|
| Erreurs console | 1 (404 ressource, desktop) | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (toutes gravités) | 0 | 0 | 1 (color-contrast, serious) |
| Contrast à vérifier (axe needs-review) | 5 | 0 | 0 |
| CLS desktop / mobile | 0,009 / 0,015 | 0,002 / 0,002 | 0 / 0 |
| LCP desktop / mobile (ms) | 456 (img) / 844 (h1) | 340 (h1) / 640 (p.lead) | 28 (p) / 224 (p) |
| Chargement load desktop / mobile (ms) | 690 / 1506 | 635 / 1292 | 17 / 403 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Clavier : arrêts de focus | 12 | 12 | 3 |
| Clavier : focus sans style visible / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus bloqué | non | non | non |
| Lien d'évitement en premier | non | non | non |

Détails :
- Accueil, axe needs-review : contrastes #6b787d sur #fbfaf8 à 4,36:1 (seuil 4,5:1) sur .kyw-footer__note et span.
- 404, axe color-contrast (serious) : même couleur #6b787d sur #fbfaf8, 4,36:1, nœud « la page d'accueil » 128x20 (lien).
- 404, cible tactile trop petite : « la page d'accueil » 128x20.
- Accueil : 1 erreur console = 404 d'une ressource en desktop (non identifiée dans le report).

## Audit (audit.mjs, 5 pages crawlées)

- Résultat : **0 FAIL**, **75 WARN**.
- Dont 35 WARN « font shipped: ttf/otf (use woff2) » répartis sur les pages.
- Autres WARN (dont) : absence de canonical, og:title, og:description, og:image, twitter:card et favicon sur l'accueil et les pages ; « no sitemap » et « no robots.txt » au niveau du site ; phrase répétée 4 fois (horaires « 12 h 00 à 14 h 00 ; 19 h 00 à 21 h 00 »).
- Poids de la page la plus lourde : galerie, environ 2565 KB (images 2167 KB, fonts 389 KB).

## Remarques de méthode

- Les FPS desktop sont mesurés en headless sur GPU logiciel (plancher, pas une mesure matérielle).
- Les dossiers de captures et `dist/` (rebuild) sont générés localement ; aucun fichier source modifié, rien commité.
