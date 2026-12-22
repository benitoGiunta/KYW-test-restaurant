# QA jury 2 : entreprise-generale-d04-registre-des-chantiers

Build : `scripts/q.sh ... node scripts/build-site.mjs gabarits/entreprise-generale-d04-registre-des-chantiers` : OK (12 pages, 3.39 s). Journal : `.logs/entreprise-generale-d04-registre-des-chantiers-jury2-build.log`.

Serveur local : `dist` sur le port 4506, réponse 200 sur `/gabarits/entreprise-generale-d04-registre-des-chantiers/`. Processus arrêté.

Dossier des captures : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d04-registre-des-chantiers-jury2/`

Les planches ont été produites ; les captures n'ont pas été relues une à une (le script est appelé sans les options `--colonnes` et `--largeur`, qui sont traitées comme des fichiers ; la planche sort en 1920 px de large, 4 colonnes, 19 images par dossier).

## Pages (3 dossiers de capture)

### 1. Accueil (`/gabarits/entreprise-generale-d04-registre-des-chantiers/`)
- Captures : `.../home/` (d-00 à d-07, d-90 a/b/c, d-91, d-92, h-01 à h-07 rest/hover, k-01 à k-04, m-01 à m-06, r-01, r-02) ; rapport : `.../home/report.json`
- Planche : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d04-registre-des-chantiers-jury2/home/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Desktop : LCP 124 ms (img), CLS 0, load 184 ms, première image stable 2625 ms, FPS scroll 51 (pire trame 50 ms), débordement horizontal non, hauteur 3408
- Mobile (throttled) : LCP 1104 ms (img), CLS 0, load 3460 ms, stable 5839 ms, FPS scroll 60 (pire trame 17 ms), débordement horizontal non, hauteur 5777
- Axe : 0 violation, 0 serious, 11 contrastes « à vérifier »
- Clavier : 12 arrêts ; pas de focus invisible ; pas de lien d'évitement en premier arrêt (skipLinkFirst false) ; pas bloqué
- Survol : 7 cibles ; 1 sans changement (h-03, « 01 Extension Annexe bardée… ») ; 2 à changement de couleur seule (h-02 « Préparer l’e-mail », h-07 « Devis ») ; 0 couvert
- Éléments cachés (mouvement réduit) : 0 texte masqué ; mouvement réduit : non
- Éléments débordants : aucun ; petites cibles : aucune
- Mouvement d'inactivité : non

### 2. Services (`/gabarits/entreprise-generale-d04-registre-des-chantiers/services/`)
- Captures : `.../gabarits-item/` (d-00 à d-07, d-90 a/b/c, d-91, d-92, h-01 à h-07 rest/hover, k-01 à k-04, m-01 à m-06, r-01, r-02) ; rapport : `.../gabarits-item/report.json`
- Planche : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d04-registre-des-chantiers-jury2/gabarits-item/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Desktop : LCP 108 ms (h1), CLS 0, load 109 ms, stable 2379 ms, FPS scroll 60 (pire trame 33 ms), débordement non, hauteur 3081
- Mobile (throttled) : LCP 1176 ms (li), CLS 0, load 1833 ms, stable 4077 ms, FPS scroll 59 (pire trame 33 ms), débordement non, hauteur 4643
- Axe : 0 violation, 0 serious, 22 contrastes « à vérifier »
- Clavier : 12 arrêts ; pas de focus invisible ; pas de lien d'évitement en premier arrêt ; pas bloqué
- Survol : 7 cibles ; 0 sans changement ; 2 à changement de couleur seule (h-02 « Devis : construction neuve et gros œuvre », h-05 « Devis ») ; curseur suiveur : oui
- Éléments cachés : 0 texte masqué ; mouvement réduit : non
- Petites cibles : aucune

### 3. Page 404 (`/__shoot-missing-page-…`)
- Captures : `.../404/` (d-00 à d-07, d-90 a/b/c, d-91, d-92, h-01/h-02 rest/hover, k-01/k-02, m-01 à m-06, r-01, r-02) ; rapport : `.../404/report.json`
- Planche : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d04-registre-des-chantiers-jury2/404/planche.png`
- H1 : « Page introuvable » ; titre : « Page introuvable · KYW »
- Erreurs console : 0 ; requêtes en échec : 0
- Desktop : LCP 92 ms (p), CLS 0, load 53 ms, stable 2368 ms, FPS scroll 61 ; débordement non
- Mobile (throttled) : LCP 220 ms (p), CLS 0, load 408 ms, stable 2540 ms, FPS scroll 60 ; débordement non
- Axe : 1 serious, violation `color-contrast` x2 : `.kyw-footer__note` et `span` (#6b787d sur #fbfaf8, 4,36:1, 4,5:1 requis)
- Petites cibles : « la page d'accueil » 128x20 (desktop et mobile)
- Clavier : 2 arrêts (« la page d'accueil », « Réalisé par ») ; pas de focus invisible ; pas bloqué
- Survol : 2 cibles, 2 sans changement (h-01, h-02)
- Navigation : lien « la page d'accueil » vers `/` (titre « KYW · Refontes de sites de restaurants namurois »)

## Audit (`audit.mjs`)

- Pages explorées : 11 (dont 3 dossiers de capture)
- Résultat : 0 FAIL, 3 WARN
- WARN `/services/` : phrase répétée 3 fois : « Annexe bardée de bois et terrasse* »
- WARN site : pas de `robots.txt`
- WARN site : pas de `sitemap`
- Page la plus lourde : `/realisations/maison-brique-baie-cintree/`, environ 939 Ko (html 3, JS 5 gz, CSS 5 gz, polices 55, images 871)

## Journaux

- Capture : `.logs/entreprise-generale-d04-registre-des-chantiers-jury2-shoot.log`
- Audit : `.logs/entreprise-generale-d04-registre-des-chantiers-jury2-audit.log`
- Planches : `.logs/planche-entreprise-generale-d04-registre-des-chantiers.log`
