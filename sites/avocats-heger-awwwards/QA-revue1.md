# QA revue1 — avocats-heger-awwwards (faits, sans analyse de design)

Build : `dist/avocats-heger/awwwards/` (7 pages, `scripts/q.sh avocats-heger-awwwards-revue1-build`, exit 0).
Serveur local : port 4612 (le port 4502 était déjà occupé par un autre processus ; les captures du premier essai ont été écartées).

## Captures (dossiers et planches)

Le shoot couvre 3 pages : home, page item `matieres/`, page 404.

| Page | Dossier de captures | Planche |
|---|---|---|
| home (`/avocats-heger/awwwards/`) | `/home/user/KYW-test-restaurant/.shots-avocats-heger-awwwards-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-avocats-heger-awwwards-revue1/home/planche.png` |
| item (`/avocats-heger/awwwards/matieres/`) | `/home/user/KYW-test-restaurant/.shots-avocats-heger-awwwards-revue1/avocats-heger-item/` | `/home/user/KYW-test-restaurant/.shots-avocats-heger-awwwards-revue1/avocats-heger-item/planche.png` |
| 404 (`/__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-avocats-heger-awwwards-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-avocats-heger-awwwards-revue1/404/planche.png` |

Synthèse des captures : `/home/user/KYW-test-restaurant/.shots-avocats-heger-awwwards-revue1/summary.json`.
Note : `planche.py` a reçu `--colonnes` et `--largeur` comme fichiers (« ignoré 4 », « ignoré 480 ») ; les planches sont produites avec les valeurs par défaut (1920 × 5280 px, 19 images).

## Mesures (summary.json, report.json)

| Page | Erreurs console | Débordement | Petites cibles | Mouvement réduit | Hero stabilisé (ms) | LCP mobile (ms) | CLS mobile | FPS desktop / mobile | axe sérieux | Focus invisible / absent | Hover sans changement | Couleur seule |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| home | 0 | non | 0 | non | 2246 | 1008 | 0 | 60 / 60 | 0 | 0 / 0 | 0 | 4 |
| item `matieres/` | 0 | non | 0 | non | 2221 | 792 | 0 | 60 / 60 | 0 | 0 / 0 | 0 | 4 |
| 404 | 0 | non | 1 | non | 2131 | 208 | 0 | 61 / 60 | 1 | 0 / 0 | 2 | 0 |

- Violations axe : home et item, aucune. 404 : `color-contrast` × 2 (sérieux).
- « Skip link en premier » : non sur les 3 pages.
- Requêtes en échec : aucun champ d'erreur réseau dans les rapports (`errors` = 0 partout).
- Clavier : captures `k-*.png` présentes (home 4, 404 2) ; pas de focus absent ou invisible relevé.
- Pas de CLS mesuré en desktop dans les rapports.

## Audit (`scripts/q.sh avocats-heger-awwwards-revue1-audit`, journal `.logs/avocats-heger-awwwards-revue1-audit.log`)

- Résultat : **0 FAIL, 6 WARN** (6 pages crawlées).
- WARN :
  - `/cabinet/` : phrase répétée 3× « Avocat collaborateur au barreau de Namur » ;
  - `/cabinet/` : phrase répétée 4× « Droit des assurances et des responsabilités » ;
  - `/cabinet/` : phrase répétée 2× « Droit de l’indemnisation des dommages corporels » ;
  - `/cabinet/` : phrase répétée 2× « Droit du bail et des conflits de voisinage » ;
  - site : pas de `robots.txt` ;
  - site : pas de `sitemap`.
- Page la plus lourde : `/rendez-vous/`, ~146 Ko (HTML 3, JS 61 gz, CSS 5 gz, polices 34, images 43).

## Journaux

`/home/user/KYW-test-restaurant/.logs/avocats-heger-awwwards-revue1-*.log`
