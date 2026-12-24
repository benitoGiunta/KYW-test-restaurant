# QA revue1 — arcis-avocats / awwwards

Build : `dist/arcis-avocats/awwwards/` (exit 0, 6 pages HTML).
Serveur local : port 4936, arrêté après captures.
Captures : `/home/user/KYW-test-restaurant/.shots-arcis-avocats-awwwards-revue1/`

## Pages capturées

| Page | Dossier de captures | Planche | Erreurs console | Requêtes en échec | Violations axe (serious) | CLS desk / mob | LCP desk / mob | Débordement X | Éléments cachés (GL) | Clavier |
|---|---|---|---|---|---|---|---|---|---|---|
| `/arcis-avocats/awwwards/` (accueil) | `.shots-arcis-avocats-awwwards-revue1/home/` | `.shots-arcis-avocats-awwwards-revue1/home/planche.png` | 0 | 0 | 0 (0) ; 3 à revoir (contrastNeedsReview) | 0,004 / 0,005 | 52 ms (img) / 1040 ms (img) | non / non | 0 / 0 | 12 arrêts, non bloqué, 0 sans focus visible, 1 focus invisible (`input`), lien d'évitement non premier |
| `/arcis-avocats/awwwards/matieres/` | `.shots-arcis-avocats-awwwards-revue1/arcis-avocats-item/` | `.shots-arcis-avocats-awwwards-revue1/arcis-avocats-item/planche.png` | 0 | 0 | 0 (0) ; 3 à revoir | 0 / 0 | 64 ms (p.chapo) / 980 ms (p.chapo) | non / non | 0 / 0 | 12 arrêts, non bloqué, 0 sans focus visible, 0 focus invisible, lien d'évitement non premier |
| `/arcis-avocats/awwwards/404.html` (404 du site) | `.shots-arcis-avocats-awwwards-revue1/404-site/` | `.shots-arcis-avocats-awwwards-revue1/404-site/planche.png` | 0 | 0 | 0 (0) ; 3 à revoir | 0 / 0 | 84 ms (h1.display) / 980 ms (h1.display) | non / non | 0 / 0 | 12 arrêts, non bloqué, 0 sans focus visible, 0 focus invisible, lien d'évitement non premier |

Petites cibles tactiles : 0 sur les trois pages (desktop et mobile).
Hover : valeurs présentes dans les rapports (`colorOnly`, `covered`, `cursorFollower`, `noHoverChange`, `targets`), non dépouillées ici.

Hors site (ignorée) : `.shots-arcis-avocats-awwwards-revue1/404/` correspond à une URL inexistante à la racine du serveur (`/__shoot-missing-page-…`), donc la 404 de la racine de `dist/`, pas celle du site. Pour mémoire : 1 violation axe `color-contrast` (serious, 2 nœuds), 1 petite cible (128x20 px) en desktop et mobile, 3 arrêts clavier.

Planches des captures : `home/planche.png` (19 images), `arcis-avocats-item/planche.png` (19 images), `404-site/planche.png` (14 images). Dossier `404/planche.png` généré mais hors site.

## Pages du site non capturées par le crawl

- `/arcis-avocats/awwwards/cabinet/`
- `/arcis-avocats/awwwards/mentions/`
- `/arcis-avocats/awwwards/rendez-vous/`

L'agent suivant doit les capturer (`shoot.mjs <url> --out …`).

## Audit (audit.mjs)

- 0 FAIL, 7 WARN, 5 pages crawlées, poids le plus lourd `/arcis-avocats/awwwards/` ~328 KB.
- WARN :
  - `/arcis-avocats/awwwards/` : phrase répétée 2x « Me Preumont 0472 86 72 04 »
  - `/arcis-avocats/awwwards/` : phrase répétée 2x « Me Devies 0494 90 99 25 »
  - `/arcis-avocats/awwwards/` : phrase répétée 2x « Cabinet Rue du Lombard 21, 5000 Namur »
  - `/arcis-avocats/awwwards/matieres/` : phrase répétée 5x « Me Devies 0494 90 99 25 »
  - `/arcis-avocats/awwwards/cabinet/` : phrase répétée 2x « Avocate au barreau de Namur-Dinant, associée fondatrice. »
  - site : pas de robots.txt
  - site : pas de sitemap

## Contrôle métier (controle-metier.sh, journal `.logs/arcis-avocats-awwwards-revue1-metier.log`)

Aucune ligne ALERTE, « à juger » ni « montant sur ».

Lignes reprises telles quelles :
- lien 200 https://avocats.be/aide-juridique
- lien 200 https://avocats.be/deontologie
- lien 200 https://avocats.be/trouver-une-avocate
- code de déontologie lié sur 6 page(s)
- polices tierces : 0
- 404 du site : dist/arcis-avocats/awwwards/404.html
- §9 : fondatrice. Français. Titre de spécialiste en droit du travail et en droit de la
- §9 : li>H. Preumont &amp; C. Nassaut (dir.), Expertise. Vision transversale et pratique en
- §9 : urMaster en droit à finalité spécialisée « justice civile et pénale », U
