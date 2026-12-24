# QA build : arcis-avocats / portfolio (version avocat-v2, phase avocats)

Build : `dist/arcis-avocats/portfolio/`, 8 pages construites (exit 0). Serveur local 127.0.0.1:4935, arrêté après captures.
Journaux : `.logs/arcis-avocats-portfolio-build-*.log`.

## Captures par page

Le crawl (7 pages trouvées) n'a capturé que 3 pages : accueil, matières (fiche), 404 du site. Les autres pages ne sont pas capturées (voir « Pages non capturées »).

| Page | URL | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | /arcis-avocats/portfolio/ | `.shots-arcis-avocats-portfolio-build/home/` | `.shots-arcis-avocats-portfolio-build/home/planche.png` (19 images) |
| Matières | /arcis-avocats/portfolio/matieres/ | `.shots-arcis-avocats-portfolio-build/arcis-avocats-item/` (nom de dossier trompeur, l'URL est matières) | `.shots-arcis-avocats-portfolio-build/arcis-avocats-item/planche.png` (19 images) |
| 404 du site | /arcis-avocats/portfolio/404.html | `.shots-arcis-avocats-portfolio-build/404-site/` | `.shots-arcis-avocats-portfolio-build/404-site/planche.png` (14 images) |

Hors site, ignoré comme demandé : `.shots-arcis-avocats-portfolio-build/404/` (404 racine de dist/, restaurants) et sa planche `.shots-arcis-avocats-portfolio-build/404/planche.png`.

## Chiffres par page (report.json)

Accueil :
- console : 0 erreur ; requêtes en échec : 0
- axe : 0 violation (0 grave)
- texte masqué : 0 ; mouvement avec réduction : non
- clavier : 12 arrêts, 0 focus invisible, 0 sans focus visible, pas bloqué ; `skipLinkFirst` = false (le premier arrêt est « Aller au contenu »)
- bureau : LCP 88 ms (p), CLS 0, débordement horizontal non, 0 élément hors écran, 0 cible trop petite, 0 élément de scène masqué ; chargement 134 ms ; premier écran stable à 2355 ms ; hover sans changement : 0
- mobile (throttled) : LCP 2600 ms (img), CLS 0, chargement 2887 ms, premier écran stable 4898 ms, débordement non, 0 cible trop petite, 0 élément masqué

Matières :
- console : 0 erreur ; requêtes en échec : 0
- axe : 0 violation
- texte masqué : 0 ; mouvement avec réduction : non
- clavier : 0 focus invisible, 0 sans focus visible, pas bloqué
- bureau : LCP 44 ms, CLS 0, débordement non, 0 élément hors écran, 0 cible trop petite
- mobile : LCP 868 ms, CLS 0, chargement 1960 ms, débordement non, 0 cible trop petite
- hover sans changement de rendu : 4

404 du site (404.html) :
- console : 0 erreur ; requêtes en échec : 0
- axe : 0 violation
- bureau : LCP 88 ms, CLS 0, débordement non
- mobile : LCP 896 ms, CLS 0.001, chargement 1983 ms, débordement non

## Audit (`audit.mjs`, 7 pages crawlées)

- FAIL : 0
- WARN : 5
  - `/avocates/` : phrase répétée 2 fois « Elle accepte d’intervenir dans le cadre de l’aide juridique. »
  - `/publications/` : 6 tirets cadratin/demi-cadratin dans le texte visible
  - `/mentions/` : phrase répétée 3 fois « Rue du Lombard 21, 5000 Namur »
  - site : pas de robots.txt
  - site : pas de sitemap (le build écrit pourtant `sitemap-index.xml` via @astrojs/sitemap ; l'audit ne le reconnaît pas)
- Page la plus lourde : `/avocates/`, environ 374 Ko (images 267 Ko, polices 92 Ko).

## Contrôle métier (`controle-metier.sh arcis-avocats portfolio`)

- Aucune ligne ALERTE, « à juger » ni « montant sur ».
- Lignes de contrôle : liens externes `https://avocats.be/aide-juridique` 200 et `https://avocats.be/deontologie` 200 ; code de déontologie lié sur 8 pages ; polices tierces : 0 ; 404 du site : `dist/arcis-avocats/portfolio/404.html`.
- Quatre extraits « §9 » sans libellé d'alerte (références de publications et formations, extraits de 2014 et d'un master) : ils sont sortis tels quels par le script, sans marqueur.
- Le script annonce 7 pages, le build en compte 8 (la 404 n'est pas comptée par le crawl).

## Pages non capturées (à capturer par l'agent suivant)

- `/avocates/`
- `/contact/`
- `/mentions/`
- `/publications/`
- `/rendez-vous/`

## Anomalies d'outillage relevées (faits)

- `scripts/planche.py` lit `--colonnes` et `--largeur` mais traite leurs valeurs comme des images (« ignoré 4 », « ignoré 480 ») ; la planche est bien produite à 4 colonnes de 480 px.
- `shoot.mjs` annonce « 3 pages shot » pour un crawl de 7 pages : seules les pages nav/racine ont été capturées.
