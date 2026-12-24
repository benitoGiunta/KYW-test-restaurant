# QA revue 2 : avocat-lothe, variante legacy (avocat-v1)

Faits uniquement : captures, mesures et audit. Aucune analyse de design. Serveur local `dist/` sur 127.0.0.1:4503 (arrêté après usage).

## Pages capturées

| Page | URL testée | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | `/avocat-lothe/legacy/` | `/home/user/KYW-test-restaurant/.shots-avocat-lothe-legacy-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-avocat-lothe-legacy-revue2/home/planche.png` |
| À propos | `/avocat-lothe/legacy/a-propos/` | `/home/user/KYW-test-restaurant/.shots-avocat-lothe-legacy-revue2/avocat-lothe-item/` | `/home/user/KYW-test-restaurant/.shots-avocat-lothe-legacy-revue2/avocat-lothe-item/planche.png` |
| 404 (page absente) | `/__shoot-missing-page-…` | `/home/user/KYW-test-restaurant/.shots-avocat-lothe-legacy-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-avocat-lothe-legacy-revue2/404/planche.png` |

Le crawl a trouvé 3 pages (accueil, à propos, 404). Le build a produit 14 pages ; les autres pages (matières, honoraires, contact, mentions, etc.) ne sont pas dans ce rapport de capture.

Remarque : `planche.py` a traité `--colonnes 4 --largeur 480` comme des fichiers (« ignoré 4 », « ignoré 480 ») et a produit des planches de 1920 px de large avec 19 images chacune. Les planches existent mais ne respectent pas les options demandées.

## Build

- `build-site.mjs sites/avocat-lothe-legacy` : exit 0, 14 pages, sitemap créé.

## Mesures par page

| Indicateur | Accueil | À propos | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| axe : violations | 0 | 0 | 1 (`color-contrast`, sérieux, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| axe : à vérifier (contraste) | 5 | 0 | 0 |
| LCP desktop | 64 ms (h1) | 64 ms | 32 ms |
| LCP mobile (throttle) | 708 ms (p.hero-contact) | 744 ms | 212 ms |
| CLS desktop | 0 | 0,007 | 0 |
| CLS mobile | 0 | 0,009 | 0 |
| Débordement horizontal desktop | non | non | non |
| Débordement horizontal mobile | non | non | non |
| Cibles tactiles petites desktop | 0 | 0 | 1 (« la page d'accueil » 128×20) |
| Cibles tactiles petites mobile | 0 | 0 | 1 |
| Éléments cachés (WebGL) | 0 | 0 | 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus invisible / bloqué | aucun | aucun | « focus left the page » après « Réalisé par » |
| Mouvement en mode réduit (texte caché / animé) | 0 / non | 0 / non | 0 / non |

Les pages « À propos » et « Accueil » ont FPS de défilement 60 et pire trame 17 ms (rapport desktop) ; la page 404 n'a pas de mesure de défilement exploitable à ce stade.

## Audit (`audit.mjs`)

- Résultat : **0 FAIL, 4 WARN**.
- WARN 1 : `/avocat-lothe/legacy/a-propos/` : phrase répétée 2 fois, « Conseiller de l’Ordre des avocats du barreau de Namur ».
- WARN 2 : `/avocat-lothe/legacy/matieres/droit-civil-et-droit-des-biens/` : phrase répétée 2 fois, « Droit civil et droit des biens ».
- WARN 3 : site : pas de `robots.txt`.
- WARN 4 : site : pas de sitemap (le build indique pourtant `sitemap-index.xml` créé dans `dist/`; à vérifier côté audit).

## Journaux

- Build : `/home/user/KYW-test-restaurant/.logs/avocat-lothe-legacy-revue2-build.log`
- Captures : `/home/user/KYW-test-restaurant/.logs/avocat-lothe-legacy-revue2-shoot.log`
- Audit : `/home/user/KYW-test-restaurant/.logs/avocat-lothe-legacy-revue2-audit.log`
