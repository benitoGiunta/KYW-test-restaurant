# QA revue 1 : le-darville, variante raw-skills

Build : `scripts/build-site.mjs sites/le-darville-raw-skills` (exit 0, 5 pages, sitemap-index créé dans `dist/`).
Serveur : `dist` sur le port 4504, arrêté après les captures.
Captures : `--crawl --nav` (3 pages photographiées). Audit : 4 pages explorées.

## Pages

| Page | URL | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | /le-darville/raw-skills/ | `.shots-le-darville-raw-skills-revue1/home/` | `.shots-le-darville-raw-skills-revue1/home/planche.png` |
| Carte (fiche) | /le-darville/raw-skills/carte/ | `.shots-le-darville-raw-skills-revue1/le-darville-item/` | `.shots-le-darville-raw-skills-revue1/le-darville-item/planche.png` |
| 404 | /__shoot-missing-page-… | `.shots-le-darville-raw-skills-revue1/404/` | `.shots-le-darville-raw-skills-revue1/404/planche.png` |

Chaque planche : 19 vignettes (d-*, m-*), 4 colonnes, 480 px de large, 1920 x 5280 px.
Note : `scripts/planche.py` traite les valeurs de `--colonnes` et `--largeur` comme fichiers et affiche « ignoré 4 » et « ignoré 480 » ; les options sont bien appliquées.

## Chiffres (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (serious) | 0 | 0 | 1 : color-contrast, 2 nœuds (`.kyw-footer__note`, `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau (ms) | 88 (img.photo) | 92 (img.photo) | 44 (p) |
| LCP mobile (ms) | 2640 (img.photo) | 844 (h2#titre-vedette) | 244 (p) |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments hors cadre bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles < 24 px bureau / mobile | 0 / 0 | 0 / 0 | 1 / 1 : « la page d'accueil » 128x20 |
| FPS scroll bureau (pire trame) | 61 (17 ms) | 60 (17 ms) | 60 (17 ms) |
| Chargement complet bureau / mobile (ms) | voir report.json | voir report.json | 27 / 419 |
| Clavier : saut au contenu en premier | non | non | non |
| Clavier : focus sans indicateur visible | 0 | 0 | 0 |
| Clavier : focus invisible / bloqué | 0 / non | 0 / non | 0 / non (focus sorti de la page après 3 tabulations) |
| Mouvement en réduction de mouvement | non | non | non |
| Texte caché en réduction de mouvement | 0 | 0 | 0 |
| États de survol relevés | 5 | 5 | non relevé |

Notes fournies par le rapport : les FPS bureau tournent en headless sur GPU logiciel (plancher, pas une mesure matérielle) ; les mesures mobiles sont faites à 4x de ralentissement CPU, en 4G lente.

## Audit (`audit.mjs`)

Sortie : `0 FAIL, 2 WARN`.
- WARN site : no robots.txt
- WARN site : no sitemap (le build signale pourtant `sitemap-index.xml` créé dans `dist/`; à vérifier côté audit)

Journal complet : `.logs/le-darville-raw-skills-revue1-audit.log`.
