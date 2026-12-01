# QA revue 2 — yang-guo-fu / portfolio (faits)

Build : `dist/yang-guo-fu/portfolio/` (exit 0, 5 pages Astro). Serveur local : port 4501, arrêté après contrôle.
Journaux : `.logs/yang-guo-fu-portfolio-revue2-*.log`.

## Captures et planches

| Page | URL testée | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | /yang-guo-fu/portfolio/ | `/home/user/KYW-test-restaurant/.shots-yang-guo-fu-portfolio-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-yang-guo-fu-portfolio-revue2/home/planche.png` |
| Carte | /yang-guo-fu/portfolio/carte/ | `/home/user/KYW-test-restaurant/.shots-yang-guo-fu-portfolio-revue2/yang-guo-fu-item/` | `/home/user/KYW-test-restaurant/.shots-yang-guo-fu-portfolio-revue2/yang-guo-fu-item/planche.png` |
| 404 | /__shoot-missing-page | `/home/user/KYW-test-restaurant/.shots-yang-guo-fu-portfolio-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-yang-guo-fu-portfolio-revue2/404/planche.png` |

Écarts constatés : le shoot a produit 3 dossiers (pas de page Venir ni Malatang) alors que l'audit annonce 4 pages crawlées.
Il n'existe aucun fichier `d-*` ou `m-*` : les planches sont construites à partir de tous les PNG (`h-*`, `k-*`, `r-*`).
`planche.py` a reçu `--colonnes` et `--largeur` comme fichiers d'entrée (ignorés) : les planches sont en largeur 1920 par défaut.

## Chiffres (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (color-contrast, serious, 2 nœuds) |
| Contrast à vérifier (axe) | 47 | 6 | 0 |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau (ms) | 180 | 112 | 36 |
| LCP mobile (ms) | 1008 | 1004 | 216 |
| Chargement load bureau / mobile (ms) | 148 / 2087 | 84 / 1916 | 22 / 404 |
| FPS scroll bureau / mobile | 60 / 60 | 60 / 60 | 60 / 61 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Cibles tactiles petites bureau / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Éléments cachés (offenders) bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus bloqué | non | non | non |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| settledMs (premier écran stable) bureau / mobile (ms) | null / null | 3781 / 4983 | 2141 / 2343 |

Notes : le LCP bureau pointe `span.loader__name` (accueil, carte) ; le LCP mobile pointe `p.hero__baseline` (accueil) et `p.lead` (carte).
Le FPS bureau est mesuré en headless sur GPU logiciel (plancher, pas une mesure matérielle).

## Audit (audit.mjs)

- Résultat : 0 FAIL, 2 WARN.
- Lignes FAIL : aucune.
- Poids de la page la plus lourde : ~971 Ko (HTML 7, JS 61 gz, CSS 7 gz, polices 88, images 808).
