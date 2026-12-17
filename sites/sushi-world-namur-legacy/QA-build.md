# QA build — sushi-world-namur / legacy (passe build, phase test)

Faits seulement. Source : `dist/sushi-world-namur/legacy/` servi sur http://127.0.0.1:4503/sushi-world-namur/legacy/ (serveur arrêté ensuite).
Build : exit 0 (4 pages, sitemap créé). Journal : `.logs/sushi-world-namur-legacy-build-build.log`.

## Pages captées

Le crawl a trouvé 3 pages (accueil, carte, 404). Les dossiers de captures et planches :

| Page | URL | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | /sushi-world-namur/legacy/ | `/home/user/KYW-test-restaurant/.shots-sushi-world-namur-legacy-build/home/` | `/home/user/KYW-test-restaurant/.shots-sushi-world-namur-legacy-build/home/planche.png` |
| Carte | /sushi-world-namur/legacy/carte/ | `/home/user/KYW-test-restaurant/.shots-sushi-world-namur-legacy-build/sushi-world-namur-item/` | `/home/user/KYW-test-restaurant/.shots-sushi-world-namur-legacy-build/sushi-world-namur-item/planche.png` |
| 404 | URL inexistante (`__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-sushi-world-namur-legacy-build/404/` | `/home/user/KYW-test-restaurant/.shots-sushi-world-namur-legacy-build/404/planche.png` |

Résumé global : `/home/user/KYW-test-restaurant/.shots-sushi-world-namur-legacy-build/summary.json`.
Les planches sont de 1920 × 5280 px, 19 images chacune (les avertissements « ignoré 4 / ignoré 480 » du script viennent des valeurs d'options lues comme fichiers ; sans effet sur la sortie).

## Chiffres par page

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 0 | 0 | 1 (color-contrast, serious, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Axe : à vérifier (contraste) | 0 | 0 | 0 |
| LCP bureau | 396 ms (img) | 368 ms (p.lead) | 40 ms (p) |
| LCP mobile | 1372 ms (img) | 680 ms (p.lead) | 236 ms (p) |
| CLS bureau | 0,004 | 0,008 | 0 |
| CLS mobile | 0,009 | 0,004 | 0 |
| Chargement bureau (load) | 677 ms | 660 ms | 29 ms |
| Chargement mobile (load) | 1919 ms | 1381 ms | 409 ms |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Cibles tactiles petites bureau / mobile | 2 / 1 | 1 / 1 | 1 / 1 |
| Éléments en débordement (offenders) bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège (stuck) | non | non | non |
| Premier arrêt clavier | « Aller au contenu » | « Aller au contenu » | « la page d'accueil » |
| FPS défilement bureau / mobile | 60 / 61 | 61 / 61 | 60 / 61 (pire trame bureau 33 ms) |
| Mouvement réduit : texte masqué / animation active | 0 / non | 0 / non | 0 / non |

Notes : le FPS bureau tourne sur GPU logiciel (plancher, pas une mesure) ; le mobile est en ralentissement CPU x4 et réseau 4G lent.

## Audit (`scripts/audit`, journal `.logs/sushi-world-namur-legacy-build-audit.log`)

- Pages crawlées : 3.
- FAIL : 0.
- WARN : 31. Exemples relevés : og:title, og:description, og:image et twitter:card absents sur l'accueil ; phrase « 11 h 30 à 21 h 30 » répétée 6 fois.
- Poids de la page la plus lourde : environ 949 Ko (HTML 4, JS 1 gz, CSS 5 gz, polices 377, images 563).

## Captures de contrôle

- Chaque dossier contient aussi `report.json` (sections a11y, desktop, mobile, keyboard, hover, reduced).
- Le premier essai de capture a échoué (serveur non démarré, ERR_CONNECTION_REFUSED) ; le résultat retenu est le second, sur serveur actif.
