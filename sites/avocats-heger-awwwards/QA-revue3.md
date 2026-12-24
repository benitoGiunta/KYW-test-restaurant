# QA revue 3 — avocats-heger-awwwards

Build : OK (7 pages, dist/avocats-heger/awwwards/). Serveur local port 4502, arrêté après la capture. Captures : .shots-avocats-heger-awwwards-revue3/<page>/ ; planches : .shots-avocats-heger-awwwards-revue3/<page>/planche.png (planche.py lancé avec --colonnes/--largeur, ces options ont été ignorées : planches générées avec le réglage par défaut).

Chemins : home -> .shots-avocats-heger-awwwards-revue3/home/ (planche .shots-avocats-heger-awwwards-revue3/home/planche.png) ; matières -> .shots-avocats-heger-awwwards-revue3/avocats-heger-item/ (planche .shots-avocats-heger-awwwards-revue3/avocats-heger-item/planche.png) ; 404 -> .shots-avocats-heger-awwwards-revue3/404/ (planche .shots-avocats-heger-awwwards-revue3/404/planche.png).

Note : le crawl a remonté 6 pages ; le shoot n'a capturé que 3 dossiers (home, avocats-heger-item, 404).

## Chiffres par page (report.json)

| Page | Erreurs console | Requêtes en échec | Axe (violations) | CLS desk / mob | LCP desk / mob (ms) | Débordement X desk / mob | Éléments cachés desk / mob | Cibles tactiles petites (mob) | Clavier |
|---|---|---|---|---|---|---|---|---|---|
| home | 0 | 0 | 0 (serious 0) | 0 / 0 | 48 / 784 | false / false | 0 / 0 | 0 | arrêts 12, focus invisible 0, sans focus visible 0, bloqué false |
| avocats-heger-item | 0 | 0 | 0 (serious 0) | 0 / 0 | 36 / 788 | false / false | 0 / 0 | 0 | arrêts 12, focus invisible 0, sans focus visible 0, bloqué false |
| 404 | 0 | 0 | 1 (serious 1) | 0 / 0 | 32 / 204 | false / false | 0 / 0 | 1 | arrêts 3, focus invisible 0, sans focus visible 0, bloqué false |

Détail axe : 404 — color-contrast (serious), 1 nœud : .kyw-footer__note et span, #6b787d sur #fbfaf8, 4.36:1 (requis 4.5:1).
Cible tactile petite (mobile) 404 : « la page d'accueil » 128x20.
Clavier 404 : « (body: focus left the page) » après le dernier arrêt.

## Audit (audit.mjs)

- 0 FAIL, 7 WARN
- Résultat : 0 FAIL, 7 WARN

WARN détaillés :
- WARN  /avocats-heger/awwwards/matieres/  sentence repeated 6x: "Appeler le cabinet au 081 23 08 13"
- WARN  /avocats-heger/awwwards/cabinet/  sentence repeated 3x: "Avocat collaborateur au barreau de Namur"
- WARN  /avocats-heger/awwwards/cabinet/  sentence repeated 4x: "Droit des assurances et des responsabilités"
- WARN  /avocats-heger/awwwards/cabinet/  sentence repeated 2x: "Droit de l’indemnisation des dommages corporels"
- WARN  /avocats-heger/awwwards/cabinet/  sentence repeated 2x: "Droit du bail et des conflits de voisinage"
- WARN  site                          no robots.txt
- WARN  site                          no sitemap
- 0 FAIL, 7 WARN
