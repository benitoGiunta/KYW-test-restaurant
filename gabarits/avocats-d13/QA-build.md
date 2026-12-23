# QA build : gabarits/avocats-d13

Build : `scripts/build-site.mjs gabarits/avocats-d13` exit 0. 17 pages construites, dossier `gabarits/avocats-d13/dist/` (sitemap-index.xml créé). Serveur statique `dist/` sur 127.0.0.1:4524, arrêté après contrôle.

Journaux : `.logs/avocats-d13-build-build.log`, `.logs/avocats-d13-build-shoot.log`, `.logs/avocats-d13-build-audit.log`, `.logs/planche-avocats-d13.log`.

Crawl : 16 pages (`shoot.mjs --crawl --nav`), audit sur le même crawl.

## Pages

### Accueil `/gabarits/avocats-d13/`

- Captures : `.shots-avocats-d13-build/home/` (d-00 à d-07, d-90 a/b/c, d-91, d-92, k-01 à k-04, h-01 rest/hover). Pas de captures mobile (m-*) ni réduites (r-*).
- Planche : `.shots-avocats-d13-build/home/planche.png` (13 images, 1920 x 2090).
- report.json : absent. Échec de `shoot.mjs` : `locator('[data-qa-hover="1"]') resolved to 25 elements` (strict mode violation). Aucun chiffre desktop/mobile/axe/CLS/LCP pour cette page.

### Fiche item `/gabarits/avocats-d13/avocats/`

- Captures : `.shots-avocats-d13-build/gabarits-item/` (d-00 à d-07, d-90 a/b/c, d-91, d-92, k-01 à k-04, h-01 à h-07 rest/hover, m-01 à m-06, r-01, r-02).
- Planche : `.shots-avocats-d13-build/gabarits-item/planche.png` (19 images, 1920 x 8526).
- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 0 violation sérieuse, 6 contrastes à vérifier manuellement (`contrastNeedsReview`).
- CLS : desktop 0 ; mobile 0,002.
- LCP : desktop 160 ms (`p.affiche__marque`) ; mobile 976 ms (même élément).
- Chargement (load) : desktop 222 ms ; mobile 2218 ms. Premier écran stable : desktop 2466 ms ; mobile 4563 ms.
- FPS : desktop 60 ; mobile 59 (pire trame 67 ms).
- Débordement horizontal : non. Éléments qui débordent : aucun.
- Cibles tactiles petites : 8 sur desktop (libellés des liens de matières, 60 à 148 px de large, hauteur 21 px) ; 8 sur mobile (hauteur 18 px).
- Texte caché par prefers-reduced-motion : 0. Mouvement persistant en reduced motion : non.
- Clavier : 12 arrêts de focus ; lien d'évitement en premier : non ; focus invisible : 0 ; blocage : non.
- Survol : 7 cibles ; 2 sans changement visible (`h-02` « Construction », `h-03` « HEGER ») ; 0 changement de couleur seule ; curseur suiveur : oui.

### Page 404 `/__shoot-missing-page-*`

- Captures : `.shots-avocats-d13-build/404/` (d-00 à d-07, d-90 a/b/c, d-91, d-92, k-01, k-02, h-01 et h-02 rest/hover, m-01 à m-06, r-01, r-02).
- Planche : `.shots-avocats-d13-build/404/planche.png` (19 images, 1920 x 8526).
- Titre : « Page introuvable · KYW ». Erreurs console : 0. Requêtes en échec : 0.
- Axe : 1 violation sérieuse, `color-contrast` x2 : `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8`, 4,36:1 (seuil 4,5:1).
- CLS : desktop 0 ; mobile 0.
- LCP : desktop 60 ms ; mobile 300 ms (élément `p`).
- Chargement : desktop 39 ms ; mobile 432 ms.
- FPS : desktop 60 ; mobile 61.
- Débordement horizontal : non.
- Cibles tactiles petites : 1 sur desktop (« la page d'accueil », 128 x 20 px) ; 1 sur mobile (même lien).
- Clavier : 2 arrêts de focus ; focus invisible : 0 ; lien d'évitement en premier : non.
- Survol : 2 cibles, sans changement visible.

## Audit (`audit.mjs`)

- Résultat : 0 FAIL, 85 WARN.
- WARN par page : accueil 14 ; fiche item `avocats` 1 ; matières `assurances` 7, `bail-voisinage` 9, `circulation` 8, `construction` 9, `dommage-corporel` 5, `entreprises` 5, `famille` 7, `penal` 8, `responsabilite-medicale` 6 ; `memos` 4 ; site 2.
- Nature des WARN : 82 « sentence repeated 2x/3x » ; 1 titre trop long (`matieres/entreprises/`, 85 caractères, seuil 70) ; 2 au niveau du site : pas de `robots.txt`, pas de `sitemap`.
- Note : le journal affiche 85 WARN dans un ordre par page ; la liste complète est dans `.logs/avocats-d13-build-audit.log`.

## Anomalies relevées

1. Accueil : capture report.json manquante (échec `shoot.mjs`, sélecteur `[data-qa-hover="1"]` multiple).
2. Contraste sous 4,5:1 sur la 404 (`.kyw-footer__note` et un `span`, 4,36:1).
3. Cibles tactiles sous 24 px de hauteur (liens de matières sur la fiche item, lien d'accueil sur la 404).
4. Sur la fiche item, 2 cibles de survol sans changement visible.
5. Pas de `robots.txt` dans `dist/` ; `sitemap-index.xml` créé par le build (aucun `sitemap` détecté par l'audit).

Aucune source modifiée.
