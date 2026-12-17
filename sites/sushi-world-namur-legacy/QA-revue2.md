# QA revue 2 : sushi-world-namur, variante legacy

Faits extraits des captures et de l'audit (build, shoot --crawl --nav, audit). Aucune analyse de design.

## Pages et captures

| Page | URL testée | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | /sushi-world-namur/legacy/ | /home/user/KYW-test-restaurant/.shots-sushi-world-namur-legacy-revue2/home/ | /home/user/KYW-test-restaurant/.shots-sushi-world-namur-legacy-revue2/home/planche.png |
| Carte | /sushi-world-namur/legacy/carte/ | /home/user/KYW-test-restaurant/.shots-sushi-world-namur-legacy-revue2/sushi-world-namur-item/ | /home/user/KYW-test-restaurant/.shots-sushi-world-namur-legacy-revue2/sushi-world-namur-item/planche.png |
| 404 (page absente) | /__shoot-missing-page-… | /home/user/KYW-test-restaurant/.shots-sushi-world-namur-legacy-revue2/404/ | /home/user/KYW-test-restaurant/.shots-sushi-world-namur-legacy-revue2/404/planche.png |

Rapport par page : `report.json` dans chaque dossier. Le crawl a trouvé 3 pages. Poids de la page la plus lourde : environ 950 KB (accueil).

## Chiffres par page

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (serious) | 0 | 0 | 1 (color-contrast, 2 nœuds) |
| LCP bureau / mobile (ms) | 412 / 1528 | 388 / 688 | 48 / 216 |
| CLS bureau / mobile | 0,004 / 0,003 | 0,008 / 0,004 | 0 / 0 |
| Chargement bureau / mobile (ms) | 704 / 1922 | 707 / 1393 | 33 / 403 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments cachés signalés (offenders) bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites bureau / mobile | 0 / 1 | 0 / 1 | 1 / 1 |
| Contraste à vérifier (axe) | 0 | 0 | 0 |
| Clavier : échec de focus, piège | aucun | aucun | aucun |

Détails :
- Accueil, mobile, cible trop petite : « Sushi World, accueil » 116x20.
- 404, bureau et mobile, cible trop petite : « la page d'accueil » 128x20.
- 404, axe color-contrast (serious) : 2 nœuds.
- 404, clavier : le focus sort de la page après « Réalisé par » (`body: focus left the page`), sans piège.
- Clavier accueil et carte : lien d'évitement « Aller au contenu » présent en premier ; aucun focus non visible ni invisible.
- Survol : 7 cibles testées sur l'accueil (h-01 à h-07), réaction de couleur ou de position sur chacune.

## Audit (`audit.mjs`, page d'accueil)

- FAIL : 0
- WARN : 19 (ligne de résumé « 0 FAIL, 19 WARN »)
- Journal : /home/user/KYW-test-restaurant/.logs/sushi-world-namur-legacy-revue2-audit.log

## Notes d'exécution

- Le serveur (port 4503) a été arrêté après les captures.
- `scripts/planche.py` a affiché « ignoré 4 » et « ignoré 480 » : les valeurs de `--colonnes` et `--largeur` sont lues comme des fichiers image. Les planches ont été produites en 4 colonnes de 480 px (1920 x 5280), 19 images chacune. Le script traite mal ses options (il ne filtre pas les valeurs qui suivent les options).
- Aucun fichier source modifié, aucun commit.
