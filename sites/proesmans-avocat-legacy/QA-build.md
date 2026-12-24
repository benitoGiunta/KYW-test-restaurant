# QA build : proesmans-avocat-legacy (faits, sans analyse de design)

Build : `scripts/q.sh proesmans-avocat-legacy-build-build` exit 0 (3 pages : index, mentions-legales, 404 ; sitemap-index.xml créé).
Serveur : port 5487, journal « serving », arrêté après les captures.
Dossier des captures : `/home/user/KYW-test-restaurant/.shots-proesmans-avocat-legacy-build/`

## Pages capturées

| Page | Dossier de captures | Planche | Captures |
|---|---|---|---|
| Accueil `/proesmans-avocat/legacy/` | `.shots-proesmans-avocat-legacy-build/home/` | `.shots-proesmans-avocat-legacy-build/home/planche.png` | 13 desktop, 6 mobile |
| Mentions légales `/mentions-legales/` | `.shots-proesmans-avocat-legacy-build/proesmans-avocat-item/` | `.shots-proesmans-avocat-legacy-build/proesmans-avocat-item/planche.png` | 13 desktop, 6 mobile |
| 404 (page introuvable sous le site, capturée par le crawl) | `.shots-proesmans-avocat-legacy-build/404/` | `.shots-proesmans-avocat-legacy-build/404/planche.png` | 13 desktop, 6 mobile |
| 404.html du site | `.shots-proesmans-avocat-legacy-build/404-site/` | `.shots-proesmans-avocat-legacy-build/404-site/planche.png` | 8 desktop, 6 mobile |

Pages du site non capturées par le crawl : aucune (les 3 pages construites sont couvertes ; la 404 racine de dist/ est ignorée comme demandé).

Note planche : `scripts/planche.py` a lu `--colonnes 4 --largeur 480` comme des fichiers (« ignoré 4 », « ignoré 480 ») ; les planches sont produites avec la mise en page par défaut, 1920 px de large.

## Chiffres (report.json)

| Page | Erreurs console | Requêtes en échec | Violations axe | À revoir (contraste) | LCP desktop / mobile (ms) | CLS desktop / mobile | Débordement X (desk / mob) | Éléments cachés (offenders desk / mob) | Cibles tactiles petites (mobile) |
|---|---|---|---|---|---|---|---|---|---|
| Accueil | 0 | 0 | 0 | 2 | 88 / 1332 (img) | 0 / 0 | non / non | 0 / 0 | 0 |
| Mentions légales | 0 | 0 | 0 | 0 | 80 / 828 (h1 / p) | 0 / 0 | non / non | 0 / 0 | 0 |
| 404 (crawl) | 0 | 0 | 1 règle `color-contrast` (serious), 2 nœuds | n/d | 36 / 224 (p) | 0 / 0 | non / non | 0 / 0 | 1 (« la page d'accueil » 128x20) |
| 404.html | 0 | 0 | 0 | n/d | 56 / 812 (p.pied__bloc) | 0 / 0 | non / non | 0 / 0 | 0 |

Clavier (accueil) : arrêts de tabulation listés ; un élément sans indicateur de focus visible (`a "jean.proesmans@proesavo.com"`) ; aucun focus bloqué ; premier arrêt `Aller au contenu` ; champ `skipLinkFirst` à false.
Clavier (mentions légales) : aucun focus invisible, aucun focus bloqué.
Hover : 5 cibles examinées par page.
Réduction de mouvement (accueil) : 0 texte caché, mouvement détecté à false.
Mobile : `throttled` = true (4x CPU, 4G lente, selon les notes du rapport).
FPS : relevés en headless sur GPU logiciel (plancher, non représentatif du matériel réel).

## Audit (`audit.mjs`)

Résultat : 0 FAIL, 7 WARN.
- `/proesmans-avocat/legacy/` : no canonical link ; missing twitter:card
- `/proesmans-avocat/legacy/mentions-legales/` : no canonical link ; missing twitter:card ; phrase répétée 2x (« Proesmans Avocats, cabinet d'avocats, Rue des Cognassiers 1, 5020 Namur… »)
- site : no robots.txt ; no sitemap

Note : le rapport indique « no sitemap » alors que `sitemap-index.xml` est produit par le build ; le contrôle ne le trouve pas à l'emplacement qu'il attend.

## Contrôle métier (`agents/avocat/v2/controle-metier.sh proesmans-avocat legacy`)

Aucune ligne ALERTE, « à juger » ni « montant sur ».
Relevé : 2 pages ; liens 200 : aide-juridique, deontologie, trouver-une-avocate ; code de déontologie lié sur 1 page ; polices tierces : 0 ; 404 du site : `dist/proesmans-avocat/legacy/404.html`.
