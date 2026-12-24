# QA revue 2 : humblet-avocats / portfolio (avocat-v1)

Build : `scripts/build-site.mjs sites/humblet-avocats-portfolio` OK (18 pages, dist/humblet-avocats/portfolio/).
Serveur de test : `http://127.0.0.1:4501/humblet-avocats/portfolio/` (arrêté en fin de run).
Captures : `shoot.mjs --crawl --nav` sur 3 gabarits de page (accueil, fiche matière, 404).

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/humblet-avocats/portfolio/` | `/home/user/KYW-test-restaurant/.shots-humblet-avocats-portfolio-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-humblet-avocats-portfolio-revue2/home/planche.png` |
| Fiche matière `/matieres/` (gabarit item) | `/home/user/KYW-test-restaurant/.shots-humblet-avocats-portfolio-revue2/humblet-avocats-item/` | `/home/user/KYW-test-restaurant/.shots-humblet-avocats-portfolio-revue2/humblet-avocats-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-humblet-avocats-portfolio-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-humblet-avocats-portfolio-revue2/404/planche.png` |

Chaque planche compte 19 images (1920 x 5280 px). Les options `--colonnes` et `--largeur` de `scripts/planche.py` ont été lues comme des fichiers (« ignoré ») : la mise en page est celle par défaut.

## Chiffres (report.json)

| Mesure | Accueil | Fiche matière | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (total) | 0 | 0 | 1 (serious) |
| Contraste : « needs review » | 227 | 59 | 0 |
| LCP desktop (ms) | 120 (img) | 116 (span.ligne__detail) | 24 (p) |
| CLS desktop | 0.005 | 0 | 0 |
| LCP mobile (ms) | 2196 (img) | 868 (span.ligne__detail) | 208 (p) |
| CLS mobile | 0.02 | 0.001 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (reduced motion) | 0 | 0 | 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus bloqué | non | non | non (focus sort de la page) |

Violation axe sur la 404 : `color-contrast` (serious), 2 nœuds : `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8`, ratio 4,36:1 (seuil 4,5:1).

Notes de l'outil : FPS desktop mesuré en headless sur GPU logiciel (plancher, non représentatif) ; le mobile tourne avec ralentissement CPU x4.

Temps de chargement (`loadMs`) : accueil 118 ms desktop, 2525 ms mobile ; `settledMs` accueil 2484 ms desktop, 4751 ms mobile.

## Audit (audit.mjs)

- 17 pages explorées.
- Résultat : **0 FAIL, 12 WARN**.
- Page la plus lourde : `/humblet-avocats/portfolio/contact/`, ~415 KB (JS 7 gz, CSS 5 gz, polices 142, images 257).
- WARN récurrents : phrases répétées (« 8 h 30 à 12 h 30, 14 h à 18 h » et variantes d'horaires, sur l'accueil et `/contact/` ; « § 1 § 2 … § 7 » sur l'accueil).
- WARN site : pas de `robots.txt`, pas de `sitemap` (tels que rapportés par l'audit).

Journaux : `.logs/humblet-avocats-portfolio-revue2-build.log`, `-shoot.log`, `-audit.log`.
