# QA build : brasserie-entre-nous / awwwards (faits, sans analyse de design)

Build : `node scripts/build-site.mjs sites/brasserie-entre-nous-awwwards` : exit 0, 5 pages construites, sitemap créé.
Serveur local : `serve.mjs dist --port 4502` (arrêté après les captures).
Shoot : `shoot.mjs http://127.0.0.1:4502/brasserie-entre-nous/awwwards/ --crawl --nav` : 3 pages capturées (summary.json présent).

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/brasserie-entre-nous/awwwards/` | `/home/user/KYW-test-restaurant/.shots-brasserie-entre-nous-awwwards-build/home/` | `/home/user/KYW-test-restaurant/.shots-brasserie-entre-nous-awwwards-build/home/planche.png` |
| Carte `/brasserie-entre-nous/awwwards/carte/` | `/home/user/KYW-test-restaurant/.shots-brasserie-entre-nous-awwwards-build/brasserie-entre-nous-item/` | `/home/user/KYW-test-restaurant/.shots-brasserie-entre-nous-awwwards-build/brasserie-entre-nous-item/planche.png` |
| 404 (URL inexistante, test du shoot) | `/home/user/KYW-test-restaurant/.shots-brasserie-entre-nous-awwwards-build/404/` | `/home/user/KYW-test-restaurant/.shots-brasserie-entre-nous-awwwards-build/404/planche.png` |

Planches : 4 colonnes, 480 px de large, 19 images chacune (captures d-* et m-*, les h-* et k-* ne sont pas incluses).
Les pages `/a-propos/` et `/reservation/` apparaissent dans l'audit mais n'ont pas de dossier de captures.

## Chiffres par page (report.json)

| Métrique | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe (violations) | label-content-name-mismatch x1 (serious) | label-content-name-mismatch x1 (serious) | color-contrast x2 (serious, `.kyw-footer__note` #6b787d sur #fbfaf8) |
| LCP bureau (ms) | 80 | 80 | 32 |
| LCP mobile (ms) | 1028 | 2088 | 224 |
| CLS bureau | 0,002 | 0 | 0 |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal (bureau / mobile) | non / non | non / non | non / non |
| Éléments en débordement (bureau / mobile) | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites (bureau / mobile) | 4 / 8 | 4 / 8 | 1 / 1 |
| FPS défilement bureau (fps, pire trame ms) | 60, 17 | 60, 17 | 60, 17 (mobile 61, 17) |
| WebGL actif | non | non | non |
| Navigation clavier : arrêts de focus | 12 | 12 | 3 |
| Focus non visible / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Lien d'évitement en premier | non | non | non |
| Survol : cibles testées (sans réaction) | 6 (1) | 7 (1) | 2 (2) |

## Audit (`audit.mjs`)

Résultat : 0 FAIL, 6 WARN.
- WARN `/brasserie-entre-nous/awwwards/` : phrase répétée 2 fois « 9 h à 15 h 30 »
- WARN `/brasserie-entre-nous/awwwards/a-propos/` : phrase répétée 2 fois « Brasserie Entre Nous Rue des Carmes 83 5000 Namur »
- WARN `/brasserie-entre-nous/awwwards/reservation/` : phrase répétée 2 fois « 9 h à 15 h 30 »
- WARN `/brasserie-entre-nous/awwwards/reservation/` : phrase répétée 2 fois « 9 h à 16 h 30 »
- WARN site : pas de robots.txt
- WARN site : pas de sitemap

Audit : 4 pages explorées ; page la plus lourde `/brasserie-entre-nous/awwwards/` (~265 Ko).

Journaux : `.logs/brasserie-entre-nous-awwwards-build-*.log`.
