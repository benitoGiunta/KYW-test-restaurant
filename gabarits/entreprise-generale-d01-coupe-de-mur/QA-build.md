# QA build — entreprise-generale-d01-coupe-de-mur

Build : OK (`scripts/build-site.mjs`, 13 pages, journal `/home/user/KYW-test-restaurant/.logs/entreprise-generale-d01-coupe-de-mur-build-build.log`).
Serveur local : `dist` sur le port 4500, arrêté après les mesures.

Dossier de captures : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d01-coupe-de-mur-build/`

## Page d'accueil `/gabarits/entreprise-generale-d01-coupe-de-mur/`

- Captures : `.shots-entreprise-generale-d01-coupe-de-mur-build/home/` (d-00 à d-07, d-90 a/b/c, d-91, d-92, k-01 à k-04, h-01 à h-08 rest/hover, m-01 à m-06, r-01, r-02)
- Planche : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d01-coupe-de-mur-build/home/planche.png`
- report.json : `.shots-entreprise-generale-d01-coupe-de-mur-build/home/report.json`
- Erreurs console : 0. Requêtes en échec : 0.
- Bureau : LCP 152 ms (h1), CLS 0, débordement horizontal non, hauteur 12534 px, FPS défilement 45 (logiciel, plancher).
- Mobile (throttled) : LCP 1084 ms (p.lead), CLS 0, débordement horizontal non, FPS défilement 57, hauteur 12118 px.
- Cibles tactiles petites (bureau) : 7 signalées (ex. « Construction neuve et gr » 268x21), mobile : 7 signalées (252x20 et 195x20).
- Éléments cachés (glHidden) : aucun. Texte masqué en mouvement réduit : 0. Mouvement réduit : non.
- Clavier : 12 arrêts, sans focus invisible ni absent, pas de blocage, lien d'évitement non premier.
- Survol : 8 cibles, aucune sans réaction ; 3 réactions couleur seule (h-02, h-06, h-07).
- Axe : 0 violation, 0 grave, 10 contrastes à vérifier.

## Page services `/gabarits/entreprise-generale-d01-coupe-de-mur/services/`

- Captures : `.shots-entreprise-generale-d01-coupe-de-mur-build/gabarits-item/` (mêmes familles que ci-dessus)
- Planche : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d01-coupe-de-mur-build/gabarits-item/planche.png`
- report.json : `.shots-entreprise-generale-d01-coupe-de-mur-build/gabarits-item/report.json`
- Erreurs console : 0. Requêtes en échec : 0.
- Bureau : LCP 120 ms (h2), CLS 0, débordement horizontal non, hauteur 7406 px, FPS défilement 53.
- Mobile (throttled) : LCP 1040 ms (h2), CLS 0, débordement horizontal non, FPS défilement 60, hauteur 7803 px.
- Cibles tactiles petites : 1 (bureau, « Source officielle (SPF F » 247x21), 1 (mobile, 232x20).
- Éléments cachés (glHidden) : aucun. Texte masqué en mouvement réduit : 0. Mouvement réduit : non.
- Clavier : `stuck: true` (le parcours s'arrête sur « Demander un devis pour ce métier », répété 3 fois). Pas de focus invisible ni absent.
- Survol : 7 cibles ; 2 sans réaction (« Entreprise Depasse », « Services ») ; 2 réactions couleur seule.
- Axe : 0 violation, 0 grave, 3 contrastes à vérifier.

## Audit (`audit.mjs`)

- Journal : `/home/user/KYW-test-restaurant/.logs/entreprise-generale-d01-coupe-de-mur-build-audit.log`
- Résultat : 0 FAIL, 4 WARN. 12 pages explorées.
- WARN : `/realisations/` heading level skips h1 -> h3 ; `/realisations/abords-pierre-bleue/` meta description de 26 caractères (cible 50-160) ; site sans robots.txt ; site sans sitemap.
- Page la plus lourde : `/` (~1309 Ko ; 61 Ko JS gz, 5 Ko CSS gz, 71 Ko polices, 1165 Ko images).

## Notes de mesure

- Captures bureau de FPS faites en headless sur GPU logiciel : plancher, pas une mesure matérielle.
- Planche : les options `--colonnes 4 --largeur 480` ont été lues comme des fichiers par `scripts/planche.py` (journal : « ignoré 4 », « ignoré 480 »). Les planches ont été produites en 1920 x 5280 px avec 19 images chacune.
