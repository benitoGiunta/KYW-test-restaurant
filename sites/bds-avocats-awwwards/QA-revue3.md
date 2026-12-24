# QA revue 3 — bds-avocats / awwwards (avocat-v1)

Build : `dist/bds-avocats/awwwards/` (7 pages, exit 0). Serveur local port 4502, arrêté après les captures.
Journaux : `.logs/bds-avocats-awwwards-revue3-*.log`.

## Captures et planches

| Dossier de page | Captures | Planche |
|---|---|---|
| home (`/bds-avocats/awwwards/`) | `/home/user/KYW-test-restaurant/.shots-bds-avocats-awwwards-revue3/home/` | `/home/user/KYW-test-restaurant/.shots-bds-avocats-awwwards-revue3/home/planche.png` |
| bds-avocats-item (`/matieres/`) | `/home/user/KYW-test-restaurant/.shots-bds-avocats-awwwards-revue3/bds-avocats-item/` | `/home/user/KYW-test-restaurant/.shots-bds-avocats-awwwards-revue3/bds-avocats-item/planche.png` |
| 404 (`/__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-bds-avocats-awwwards-revue3/404/` | `/home/user/KYW-test-restaurant/.shots-bds-avocats-awwwards-revue3/404/planche.png` |

Le crawl de `shoot.mjs` n'a produit que 3 dossiers ; l'audit a crawlé 6 pages (dont `/cabinet/`), sans captures dédiées.

## Chiffres par page (report.json)

| Mesure | home | matieres | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| axe violations (toutes) | 0 | 0 | 1 (color-contrast, serious, 2 nœuds) |
| axe contrastNeedsReview | 4 | 2 | 0 |
| LCP desktop / mobile (ms) | 44 / 1756 (img) | 44 / 852 (p) | 28 / 212 (p) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Scroll FPS desktop / mobile | 60 / 60 (worst 17 ms) | 60 / 60 (worst 17 ms) | 60 / 60 (worst 17 ms) |
| Débordement horizontal | non | non | non |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 2 / 2 | 1 / 1 |
| Éléments offenders | 0 | 0 | 0 |
| Focus clavier : arrêts | 12 | 12 | 3 |
| Focus invisible | 1 (input INPUT) | 0 | 0 |
| Focus absent | 0 | 0 | 0 |
| Lien d'évitement en premier | non | non | non |
| Focus bloqué | non | non | non |
| WebGL actif | non | non | non |

Notes du rapport : le FPS desktop tourne en rendu logiciel headless (valeur plancher). Le mobile est simulé à 4x de ralentissement CPU, 4G lente.

## Audit (`audit.mjs`, 6 pages crawlées)

- FAIL : 0
- WARN : 7
  - `/` : phrase répétée 2 fois, « Aucune fiche d’avocat ne cite cette matière parmi ses préférences. »
  - `/` : phrase répétée 2 fois, « Le cabinet la reprend dans sa liste : appelez le +32 81 73 30 40 . »
  - `/cabinet/` : phrase répétée 2 fois, « Droit de la famille (séparation, filiation, liquidation de régimes mat… »
  - `/cabinet/` : phrase répétée 2 fois, « Droit des biens (propriété, servitude, baux à loyers et baux commercia… »
  - `/cabinet/` : phrase répétée 3 fois, « Membre de la Conférence du jeune barreau »
  - site : pas de `robots.txt`
  - site : pas de `sitemap`

Le WARN « pas de sitemap » est contredit par le build, qui écrit `sitemap-index.xml` dans `dist/` : à vérifier côté audit (chemin ou nom de fichier attendu).
