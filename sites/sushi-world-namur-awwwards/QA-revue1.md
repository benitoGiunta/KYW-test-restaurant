# QA revue 1 : sushi-world-namur, variante awwwards

Source : build `dist/sushi-world-namur/awwwards/` (5 pages construites), serveur local `127.0.0.1:4502`, captures `shoot.mjs --crawl --nav`, audit `audit.mjs`. Faits seulement, sans analyse de design.

## Pages et captures

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/sushi-world-namur/awwwards/` | `/home/user/KYW-test-restaurant/.shots-sushi-world-namur-awwwards-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-sushi-world-namur-awwwards-revue1/home/planche.png` |
| Carte `/sushi-world-namur/awwwards/carte/` | `/home/user/KYW-test-restaurant/.shots-sushi-world-namur-awwwards-revue1/sushi-world-namur-item/` | `/home/user/KYW-test-restaurant/.shots-sushi-world-namur-awwwards-revue1/sushi-world-namur-item/planche.png` |
| 404 (URL absente) | `/home/user/KYW-test-restaurant/.shots-sushi-world-namur-awwwards-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-sushi-world-namur-awwwards-revue1/404/planche.png` |

Chaque dossier contient `report.json` (chemin complet : `<dossier>/report.json`). Résumé global : `/home/user/KYW-test-restaurant/.shots-sushi-world-namur-awwwards-revue1/summary.json`.

## Chiffres par page

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (0 sérieuse) ; 23 contrastes à vérifier | 0 (0 sérieuse) ; 5 contrastes à vérifier | 1 sérieuse : `color-contrast`, 2 nœuds (`.kyw-footer__note`, `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) |
| CLS bureau / mobile | 0 / 0,009 | 0,015 / 0,003 | 0 / 0 |
| LCP bureau / mobile | 76 ms (`span.tranche`) / 2 024 ms (`span.tranche`) | 52 ms (`h2#t-nouveaute.display`) / 960 ms (`p.page-tete__sous`) | 32 ms / 220 ms (`p`) |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments cachés (contenu masqué en mouvement réduit) | 0 | 0 | 0 |
| Cibles tactiles petites bureau / mobile | 0 / 1 (« Sushi World Namur, accue », 176x15) | 0 / 1 | 1 / 1 |
| FPS défilement bureau / mobile | 60 / 60 | 60 / 60 | 60 / 60 |
| Clavier : arrêts de focus | 12 | 12 | 3 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus bloqué | non | non | non |
| Clavier : focus invisible | 0 | 0 | 0 |
| Survol : cibles sans changement hors couleur seule | 1 : « Tout voir » (h-03) | 0 | 0 |
| Survol : sans changement visible | 0 | 1 : « La carte » (h-04) | 2 : « la page d'accueil », « Réalisé par » |
| Survol : cibles recouvertes | 0 | 0 | 0 |
| Mouvement réduit : texte caché / animation | 0 / non | 0 / non | 0 / non |

Note : sur la page 404, la liste d'arrêts clavier contient aussi « (body: focus left the page) ».

## Audit (`audit.mjs`, journal `/home/user/KYW-test-restaurant/.logs/sushi-world-namur-awwwards-revue1-audit.log`)

- 4 pages explorées depuis l'accueil.
- Résultat : **0 FAIL, 3 WARN**.
- WARN 1 : `/sushi-world-namur/awwwards/` : phrase répétée 2 fois, « Croquez la vie à plein sushi ! ».
- WARN 2 : site : pas de `robots.txt`.
- WARN 3 : site : pas de `sitemap`. Le build signale pourtant la création de `sitemap-index.xml` dans `sites/sushi-world-namur-awwwards/dist`.
- Page la plus lourde : `/sushi-world-namur/awwwards/`, environ 521 Ko (HTML 5, JS 61 gz, CSS 6 gz, polices 79, images 371).

## Lignes FAIL

- Aucune ligne FAIL dans l'audit.
- Échec axe sur la page 404 (`color-contrast`, sérieux) : voir tableau ci-dessus.

## Remarques d'exécution

- Premier passage des captures : serveur non démarré (ERR_CONNECTION_REFUSED). Serveur relancé en détaché, captures refaites dans un dossier vidé ; les résultats ci-dessus viennent du second passage.
- `planche.py` a traité `--colonnes 4` et `--largeur 480` comme des fichiers (« ignoré ») : les planches sont produites quand même, 1920 px de large, 19 images chacune.
- Serveur 4502 arrêté. Aucun fichier source modifié, aucun commit.
