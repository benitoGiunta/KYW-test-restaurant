# QA revue 1 : lunch-garden-awwwards (captures)

Build : `dist/lunch-garden/awwwards/` (build OK, 5 pages). Serveur local : `dist` sur le port 4502, arrêté après la capture.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/lunch-garden/awwwards/` | `/home/user/KYW-test-restaurant/.shots-lunch-garden-awwwards-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-lunch-garden-awwwards-revue1/home/planche.png` |
| Carte `/lunch-garden/awwwards/carte/` | `/home/user/KYW-test-restaurant/.shots-lunch-garden-awwwards-revue1/lunch-garden-item/` | `/home/user/KYW-test-restaurant/.shots-lunch-garden-awwwards-revue1/lunch-garden-item/planche.png` |
| 404 (page inexistante) | `/home/user/KYW-test-restaurant/.shots-lunch-garden-awwwards-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-lunch-garden-awwwards-revue1/404/planche.png` |

Chaque planche : 19 images, largeur 1920 px (4 colonnes de 480 px).

Écart à noter : la capture (`shoot.mjs --crawl`) a couvert 3 pages (accueil, carte, 404). L'audit a crawlé 4 pages (accueil, carte, histoire, reservation). Les pages `histoire/` et `reservation/` n'ont pas de dossier de captures.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, serious, 2 nœuds) |
| LCP desktop (ms) | 60 | 492 | 36 |
| LCP mobile (ms, throttled) | 1244 (img) | 2240 (p.entree__texte) | 220 |
| CLS desktop | 0.001 | 0.001 | 0 |
| CLS mobile | 0.099 | 0.082 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cible (desktop / mobile) | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128x20) |
| FPS défilement desktop / mobile | 60 / 60 | 60 / 60 | 60 / 61 |
| Focus clavier invisible ou bloqué | aucun | aucun | aucun |
| Lien d'évitement en premier | non | non | non |
| Mouvement en réduit (texte caché / animé) | 0 / non | 0 / non | 0 / non |
| Réaction au survol (cibles) | color 1, moves 4, pixels 2 | color 2, moves 2, pixels 1, none 1 | none 2 |

Détail axe, 404 : `.kyw-footer__note` et `span`, `#6b787d` sur `#fbfaf8`, contraste 4.36:1 (requis 4.5:1).

Contrôle clavier, accueil : 12 arrêts de tabulation, sans focus invisible.
Contrôle clavier, carte : 12 arrêts de tabulation, sans focus invisible.
Contrôle clavier, 404 : 2 arrêts, puis sortie du body (« focus left the page »).

Note des rapports : les FPS desktop tournent en headless sur GPU logiciel (plancher, pas une mesure matérielle). Le mobile tourne avec ralentissement CPU x4, en 4G lente.

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 6 WARN**.

- WARN `/lunch-garden/awwwards/` : phrase répétée 2 fois, « 8 h 30 21 h 30 »
- WARN `/lunch-garden/awwwards/carte/` : même phrase répétée 2 fois
- WARN `/lunch-garden/awwwards/histoire/` : même phrase répétée 2 fois
- WARN `/lunch-garden/awwwards/reservation/` : même phrase répétée 2 fois
- WARN site : pas de `robots.txt`
- WARN site : pas de `sitemap`

Poids : page la plus lourde `/lunch-garden/awwwards/`, environ 390 KB (HTML 5, JS 61 gz, CSS 6 gz, polices 37, images 282).

## Points de contrôle de la revue

Aucun FAIL. Les seuls écarts mesurés : contraste de 4.36:1 sur le pied de page de la 404, cible de 128x20 sur la 404, CLS mobile 0.099 sur l'accueil et 0.082 sur la carte, et les 4 WARN de phrase répétée.

Aucun fichier source modifié. Aucun commit.
