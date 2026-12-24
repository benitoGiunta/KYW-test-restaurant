# QA build : andre-ghesquiere / legacy

Build : `scripts/q.sh andre-ghesquiere-legacy-build-build node scripts/build-site.mjs sites/andre-ghesquiere-legacy` : exit 0, sortie dans `dist/andre-ghesquiere/legacy/` (3 pages : index, mentions-legales, 404).
Serveur de capture : `dist` sur 127.0.0.1:5437 (arrêté après les captures).

## Pages capturées

| Page | URL | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | /andre-ghesquiere/legacy/ | `.shots-andre-ghesquiere-legacy-build/home/` | `.shots-andre-ghesquiere-legacy-build/home/planche.png` (19 images) |
| Mentions légales | /andre-ghesquiere/legacy/mentions-legales/ | `.shots-andre-ghesquiere-legacy-build/andre-ghesquiere-item/` | `.shots-andre-ghesquiere-legacy-build/andre-ghesquiere-item/planche.png` (19 images) |
| 404 du site | /andre-ghesquiere/legacy/404.html | `.shots-andre-ghesquiere-legacy-build/404-site/` | `.shots-andre-ghesquiere-legacy-build/404-site/planche.png` (8 images, bureau seulement) |

La 404 racine de `dist/` (restaurants) n'est pas comptée. Le crawl a couvert les 2 pages du site ; la 404 du site a été capturée à part. Aucune page du site n'est restée non capturée.

Mesures : `.shots-andre-ghesquiere-legacy-build/summary.json` et `report.json` de chaque page. Le dossier 404-site n'a pas de `report.json` (capture d'écran seule, `--hovers 0`) : pas de chiffres pour cette page.

## Chiffres par page

**Accueil**
- Erreurs console : 0 ; requêtes en échec : 0
- axe : 0 violation (sérieuses : 0 ; contraste à vérifier : 0)
- CLS : bureau 0 ; mobile 0,001
- LCP : bureau 192 ms (h1#titre) ; mobile 2176 ms (img, throttled)
- Débordement horizontal : non (bureau et mobile)
- Éléments cachés (glHidden) : 0 ; petites cibles : 0
- Clavier : aucun focus invisible, aucun focus sans indicateur visible (0 / 0)
- Survol sans changement : 0
- Indicateurs couleur seule (colorOnly) : 5
- FPS défilement : bureau 60 ; mobile 61
- Mouvement réduit (movingReduced) : false ; mouvement au repos (idleMotion) : false
- skipLinkFirst : false (le premier arrêt clavier est « Aller au contenu »)

**Mentions légales**
- Erreurs console : 0 ; requêtes en échec : 0
- axe : 0 violation
- CLS : bureau 0 ; mobile 0,001
- LCP : bureau 64 ms (p) ; mobile 720 ms (p, throttled)
- Débordement horizontal : non (bureau et mobile)
- Éléments cachés : 0 ; petites cibles : 0
- Clavier : 0 focus invisible, 0 focus sans indicateur
- Survol sans changement : 0
- Indicateurs couleur seule : 3
- FPS défilement : bureau 61 ; mobile 60
- movingReduced : false ; idleMotion : false

**404 du site** (capture d'écran seule)
- Captures : `d-00-firstpaint` à `d-07-scroll`, sans mobile ni survol
- Aucun chiffre mesuré (pas de report.json)

## Audit (`audit.mjs`, URL de l'accueil)

- Lignes FAIL : aucune (0 FAIL)
- WARN : 4
- Page la plus lourde : /andre-ghesquiere/legacy/, environ 770 Ko ; HTML 4 ; JS 1 (gzip) ; CSS 4 (gzip) ; polices 248 ; images 514

## Contrôle métier (`agents/avocat/v2/controle-metier.sh andre-ghesquiere legacy`)

Aucune ligne ALERTE, « à juger » ou « montant sur ». Sortie complète (6 lignes) :
- == andre-ghesquiere/legacy : 2 pages
- lien 200 https://avocats.be/aide-juridique
- lien 200 https://avocats.be/deontologie
- code de déontologie lié sur 1 page(s)
- polices tierces : 0
- 404 du site : dist/andre-ghesquiere/legacy/404.html

## Points à noter

- `scripts/planche.py` n'a pas reconnu `--colonnes 4 --largeur 480` : ces deux valeurs ont été prises pour des fichiers (« ignoré 4 », « ignoré 480 »). Les planches sont sorties à la largeur par défaut (1920 px). Les planches restent lisibles, mais le paramétrage n'a pas été appliqué.
