# QA revue 1 : pizzeria-treviglio, variante legacy

Faits seulement (mesures des captures et de l'audit). Aucun fichier source modifié.

Build : `dist/pizzeria-treviglio/legacy/` (5 pages générées, exit 0).
Serveur de test : `dist/` sur http://127.0.0.1:4503 (arrêté après les captures).

## Captures et planches

| Page | URL testée | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | /pizzeria-treviglio/legacy/ | `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-legacy-revue1/home/` (13 d-*, 6 m-*, hover/focus, report.json) | `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-legacy-revue1/home/planche.png` |
| Carte (menu) | /pizzeria-treviglio/legacy/menu/ (via crawl, audit) | `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-legacy-revue1/pizzeria-treviglio-item/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-legacy-revue1/pizzeria-treviglio-item/planche.png` |
| 404 | /__shoot-missing-page-* | `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-legacy-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-legacy-revue1/404/planche.png` |

Résumé global des captures : `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-legacy-revue1/summary.json`.
Le shoot indique « 3 pages shot » ; l'audit crawle 4 pages (accueil, carte, à propos, contact).
Les planches ont été générées (19 images chacune, 1920 px de large) ; `planche.py` affiche « ignoré 4 / 480 » dans son journal pour les valeurs de `--colonnes` et `--largeur`, sans effet visible sur le résultat.

## Chiffres par page (report.json)

### Accueil (`home`)
- Erreurs console : 0 ; requêtes en échec : 0
- axe : 0 violation
- CLS : bureau 0,002 ; mobile 0,007
- LCP : bureau 348 ms (élément h1#titre) ; mobile 752 ms (h1#titre)
- Débordement horizontal : aucun (bureau et mobile)
- Éléments cachés (texte masqué en mode réduit) : 0 ; mouvement en mode réduit : non
- Clavier : 0 focus invisible, 0 focus sans indicateur visible, pas de piège, lien d'évitement absent en premier (skipLinkFirst false)
- Cibles tactiles petites (bureau) : 8 (téléphone 081 57 07 90 93 : 93x21 ; 0493 76 29 27 : 102x21 ; info@ : 175x21 ; Accueil 52x21 ; Notre carte 82x21 ; À propos 65x21 ; Contact 57x21 ; Facebook 70x21). Mobile : 0.
- Survol sans changement visuel : 1 (« Pizzeria Treviglio »)
- Couleur seule : 6 cas signalés (colorOnly)
- Mouvement au repos : non

### Carte (`pizzeria-treviglio-item`, URL /menu/)
- Erreurs console : 0 ; requêtes en échec : 0
- axe : 0 violation
- CLS : bureau 0,003 ; mobile 0,002
- LCP : bureau 392 ms (élément img) ; mobile 1540 ms (img)
- Débordement horizontal : aucun
- Éléments cachés : 0 ; mouvement en mode réduit : non
- Clavier : 0 focus invisible, pas de piège, lien d'évitement absent en premier
- Cibles tactiles petites : bureau 8 (mêmes éléments que l'accueil) ; mobile 0
- Survol sans changement visuel : 2 (« Pizzas cuites au four à bois », « Pizzeria Treviglio »)
- Couleur seule : 4 cas signalés
- Mouvement au repos : non

### 404 (`404`, page introuvable)
- Erreurs console : 0 ; requêtes en échec : 0
- axe : 1 violation sérieuse, `color-contrast` sur 2 nœuds (`.kyw-footer__note` et un `span`) : #6b787d sur #fbfaf8, ratio 4,36:1, seuil 4,5:1
- CLS : bureau 0 ; LCP bureau 36 ms, mobile 216 ms (élément p)
- Débordement horizontal : aucun
- Clavier : 0 focus invisible, pas de piège
- Cibles tactiles petites : 1 (bureau, « la page d'accueil » 128x20)
- Survol sans changement visuel : 2
- Mouvement au repos : non

## Audit (`audit.mjs`, 4 pages crawlées)

- FAIL : 0
- WARN : 48 (ligne de synthèse « 0 FAIL, 48 WARN »)
  - 15 WARN « ttf/otf font shipped » (polices en .ttf, pas en woff2) : accueil 1, carte 5, à propos 5, contact 5 ; sur les pages du crawl, les mêmes fichiers de police sont répétés
  - WARN SEO et partage : « no canonical link », « missing og:title », « missing og:description », « missing og:image », « missing twitter:card » sur accueil, carte, à propos (et contact)
  - WARN contenu répété : « 12:00 à 15:00 17:30 à 22:00 » répété 4x (à propos), « Pizzas cuites au four à bois » répété 2x (carte), un avis « auteur et plateforme non indiqués » répété 2x (accueil)
- Poids de la page la plus lourde : /contact/ environ 509 Ko ; fontes 298 Ko, images 200 Ko

## Fichiers de référence

- Journal build : `/home/user/KYW-test-restaurant/.logs/pizzeria-treviglio-legacy-revue1-build.log`
- Journal capture : `/home/user/KYW-test-restaurant/.logs/pizzeria-treviglio-legacy-revue1-shoot.log`
- Journal audit : `/home/user/KYW-test-restaurant/.logs/pizzeria-treviglio-legacy-revue1-audit.log`
- Journal serveur : `/home/user/KYW-test-restaurant/.logs/serve-legacy.log`
