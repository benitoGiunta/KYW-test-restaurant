# QA revue 1 : oh-happy-food, variante legacy (captures et audit, faits)

Build : `scripts/q.sh oh-happy-food-legacy-revue1-build` exit 0 (10 pages Astro, `dist/oh-happy-food/legacy/`).
Serveur : `dist/` sur http://127.0.0.1:4503/oh-happy-food/legacy/ (arrêté après les captures).
Audit : `.logs/oh-happy-food-legacy-revue1-audit.log`, 9 pages crawlées, **0 FAIL, 3 WARN**.

## Pages capturées (dossier de captures et planche)

| Page | Dossier de captures | Planche |
|---|---|---|
| home (`/oh-happy-food/legacy/`) | `/home/user/KYW-test-restaurant/.shots-oh-happy-food-legacy-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-oh-happy-food-legacy-revue1/home/planche.png` |
| about-us (`/about-us/`) | `/home/user/KYW-test-restaurant/.shots-oh-happy-food-legacy-revue1/oh-happy-food-item/` | `/home/user/KYW-test-restaurant/.shots-oh-happy-food-legacy-revue1/oh-happy-food-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-oh-happy-food-legacy-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-oh-happy-food-legacy-revue1/404/planche.png` |

Rapport global : `/home/user/KYW-test-restaurant/.shots-oh-happy-food-legacy-revue1/summary.json`.
Les planches sont générées avec les valeurs par défaut de `planche.py` (3 colonnes, 640 px) : `--colonnes` et `--largeur` sont lus comme des fichiers par le script, d'où un échec silencieux « ignoré 4 / ignoré 480 » dans le premier passage.
Le crawl de `shoot.mjs` a retenu 3 pages, l'audit en a crawlé 9 : les 6 autres pages ne sont pas capturées.

## Chiffres par page (report.json)

| Indicateur | home | about-us | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe, violations serious | 0 | 0 | 1 (`color-contrast`, `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5 requis) |
| Axe, contrast à vérifier | 74 | 41 | 0 |
| CLS desktop / mobile | 0,001 / 0 | 0,001 / 0 | 0 / 0 |
| LCP desktop (ms) | 544 (img) | 500 (img) | 40 (p) |
| LCP mobile (ms) | 2420 (img) | 784 (p) | 228 (p) |
| Débordement horizontal | non | non | non |
| Cibles tactiles < 24 px (desktop) | 8 (liens de nav, hauteur 21 px) | 8 (idem) | 1 (`la page d'accueil` 128x20) |
| Cibles tactiles < 24 px (mobile) | 0 | 0 | 1 |
| Éléments de texte cachés (réduit) | 0 | 0 | 0 |
| Focus clavier sans indicateur visible | 0 | 0 | 0 |
| Focus invisible | 0 | 0 | 0 |
| Lien d'évitement en premier | non | non | non |
| Survol sans changement | 2 (h-04, h-05) | 3 (h-01, h-02, h-06) | 2 |
| Survol couleur seule | 1 (h-06 « À propos ») | 0 | 0 |
| FPS défilement desktop / mobile | 61 / 60 | 61 / 60 | 61 / 60 |

Remarques du rapport : FPS desktop mesuré sur rendu logiciel headless (plancher, pas une mesure matérielle) ; mobile à ralentissement CPU 4x et 4G lente.

## Lignes FAIL de l'audit

Aucune (0 FAIL).

## Lignes WARN de l'audit (3)

1. `/oh-happy-food/legacy/our-services/` : phrase répétée 2 fois, « Enfants de 6 à 12 ans ».
2. site : pas de `robots.txt`.
3. site : pas de `sitemap`.

