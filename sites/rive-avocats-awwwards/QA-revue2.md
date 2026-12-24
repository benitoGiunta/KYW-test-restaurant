# QA revue 2 — rive-avocats (awwwards)

Source : `dist/rive-avocats/awwwards/` servi en local (port 4502), build `scripts/build-site.mjs` sans erreur.
Captures : `/home/user/KYW-test-restaurant/.shots-rive-avocats-awwwards-revue2/`. Faits uniquement, pas d'analyse de design.

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/rive-avocats/awwwards/` | `/home/user/KYW-test-restaurant/.shots-rive-avocats-awwwards-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-rive-avocats-awwwards-revue2/home/planche.png` |
| Matières `/rive-avocats/awwwards/matieres/` | `/home/user/KYW-test-restaurant/.shots-rive-avocats-awwwards-revue2/rive-avocats-item/` | `/home/user/KYW-test-restaurant/.shots-rive-avocats-awwwards-revue2/rive-avocats-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-rive-avocats-awwwards-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-rive-avocats-awwwards-revue2/404/planche.png` |

Remarque : la commande de planche a reçu `--colonnes 4 --largeur 480` ; `scripts/planche.py` a traité ces valeurs comme des fichiers (« ignoré », journaux `.logs/rive-avocats-awwwards-revue2-planche-*.log`). Les planches ont été produites avec les 19 images (`d-*` et `m-*`), mais sans les options de colonnes et de largeur.

## Chiffres (report.json)

| Mesure | Accueil | Matières | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (0 serious, 5 contrast à vérifier) | 0 (0 serious, 1 contrast à vérifier) | 1 : `color-contrast`, serious, 2 nœuds (`.kyw-footer__note`, `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) |
| LCP desktop | 584 ms (`p.chapo`) | 96 ms (`h2.traversee__nom`) | 44 ms (`p`) |
| LCP mobile (throttled) | 2144 ms (`p.chapo`) | 1888 ms (`p.chapo`) | 248 ms (`p`) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal | non / non | non / non | non / non |
| Éléments hors zone (desktop) | aucun | aucun | aucun |
| Cibles tactiles petites | 0 | 0 | 1 : « la page d'accueil » 128x20 (desktop et mobile) |
| Clavier : focus sans contour visible | 0 | 0 | 0 |
| Clavier : focus invisible | 0 | 0 | 0 |
| Clavier : focus bloqué | non | non | non |
| Survol (hover) | 5 | 5 | 5 |
| Mouvement en réduction (reduced motion) | non | non | non |
| FPS au scroll (desktop) | 60 (pire trame 17 ms) | 60 (17 ms) | 60 (17 ms) |
| Titre h1 | « Rive Avocats » | « Matières » | « Page introuvable » |

Captures : accueil 41 fichiers, Matières 41 fichiers, 404 29 fichiers.

## Audit (`audit.mjs`)

- Résultat : **0 FAIL, 3 WARN**.
- WARN `/rive-avocats/awwwards/matieres/` : phrase répétée 3 fois « Me Juliette Richir et Me Violaine Velle ».
- WARN site : pas de `robots.txt`.
- WARN site : pas de `sitemap`.
- Poids de la page la plus lourde : ~492 Ko (html 4, JS 60 Ko gz, CSS 5 Ko gz, fonts 55, images 368).
- Parcours : 6 pages explorées depuis l'accueil.

## Lignes FAIL

Aucune ligne FAIL dans l'audit. Le seul échec d'axe est la violation `color-contrast` de la page 404 (voir tableau).

## Journaux

- Build : `/home/user/KYW-test-restaurant/.logs/rive-avocats-awwwards-revue2-build.log` (sans erreur).
- Captures : `/home/user/KYW-test-restaurant/.logs/rive-avocats-awwwards-revue2-shoot.log`.
- Audit : `/home/user/KYW-test-restaurant/.logs/rive-avocats-awwwards-revue2-audit.log`.
- Serveur arrêté (PID 22348 lancé ; le PID réellement enregistré dans `.logs/serve-awwwards.pid` a été tué).
