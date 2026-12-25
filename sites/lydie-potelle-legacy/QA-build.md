# QA build : lydie-potelle-legacy (avocat-v3, passe build)

Build : `scripts/build-site.mjs sites/lydie-potelle-legacy` exit 0, 11 pages, sortie `dist/lydie-potelle/legacy/`.
Serveur : `serve.mjs dist --port 6007`, journal « serving » OK, arrêté après capture.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/`) | `.shots-lydie-potelle-legacy-build/home/` | `.shots-lydie-potelle-legacy-build/home/planche.png` |
| À propos (`/a-propos/`) | `.shots-lydie-potelle-legacy-build/lydie-potelle-item/` | `.shots-lydie-potelle-legacy-build/lydie-potelle-item/planche.png` |
| 404 du site (`/404.html`) | `.shots-lydie-potelle-legacy-build/404-site/` | `.shots-lydie-potelle-legacy-build/404-site/planche.png` |

La 404 racine (`.shots-lydie-potelle-legacy-build/404/`, restaurants) est ignorée.
Planches relues : accueil et à propos, sans page d'erreur navigateur. Le script `planche.py` a traité `--colonnes` et `--largeur` comme des fichiers (« ignoré 4 », « ignoré 480 »), mais les planches sont produites (1920 px de large, 19 et 14 vignettes).

## Chiffres (report.json)

| Page | Erreurs console | Requêtes en échec | Axe (violations / sérieuses) | CLS desktop / mobile | LCP desktop / mobile (ms) | Débordement X | Cibles tactiles petites | Clavier (focus) |
|---|---|---|---|---|---|---|---|---|
| Accueil | 0 | 0 | 0 / 0 | 0 / 0 | 60 / 1236 | non | 0 | 0 non visible, 0 invisible |
| À propos | 0 | 0 | 0 / 0 | 0 / 0 | 56 / 940 | non | 0 | 0 non visible, 0 invisible |
| 404 du site | 0 | 0 | 0 / 0 | 0 / 0 | 48 / 648 | non | 0 | non relevé dans le résumé (0) |

FPS (desktop headless, plancher seulement) : accueil 61, à propos 61, 404 61. Mobile : accueil 60, à propos 61.
Notes du rapport : FPS desktop sur GPU logiciel ; mobile en ralentissement CPU 4x, 4G lente.

Résumé `summary.json` : le « 404 » y est la 404 racine, à ignorer. Pour la page 404 du site, le résumé ne donne que `smallTargets: 1`, `noHoverChange: 2` dans l'entrée racine : ces chiffres ne concernent pas le site.

## Audit (`audit.mjs`)

0 FAIL, 3 WARN, 10 pages crawlées.
- WARN `/lydie-potelle/legacy/` : phrase répétée 2 fois, « Rue Galliot 15, boîte 5, 5000 Namur ».
- WARN site : pas de `robots.txt`.
- WARN site : pas de `sitemap`.

Note : l'audit indique « no sitemap » alors que le build écrit `sitemap-index.xml` dans `dist/`. À vérifier.

## Contrôle métier (`agents/avocat/v3/controle-metier.sh lydie-potelle legacy`)

- ALERTE : aucune.
- À juger : §9 « la demande d'expertises : choix des experts, coordination des évaluations et utili… » (texte tronqué à la sortie).
- À juger : §9 « …ster en droit à finalité spécialisée en gestion, ULiège (2020) ».
- À juger : §9 « …te"> Master en gestion à finalité spécialisée en droit, ULiège (2019) Ma… » (fragment avec balise dans le texte).
- À juger : Mentions « protection des données présente ».
- À juger : pied KYW, surcharge de taille ≥ 17 px (`font-size: 1.0625rem`).
- Montant sur : aucune ligne « montant sur ».
- Liens déontologie : `avocats.be/aide-juridique` et `avocats.be/deontologie`, HTTP 200. Code de déontologie lié sur 11 pages. Polices tierces : 0. 404 du site présente : `dist/lydie-potelle/legacy/404.html`.

## Pages non capturées par le crawl (à capturer par l'agent suivant)

- `/contact/`
- `/domaines-dexpertise/`
- `/expertise/droit-assurances/`
- `/expertise/droit-circulation-routiere/`
- `/expertise/droit-responsabilite/`
- `/expertise/reparation-du-dommage/`
- `/faqs/`
- `/mentions-legales/`

Le crawl a donné 10 pages sur 11 construites ; la 404 du site a été capturée à part.
