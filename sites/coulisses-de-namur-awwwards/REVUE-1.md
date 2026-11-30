# Revue awwwards · Les Coulisses · passe 1
Verdict : A_CORRIGER

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : un restaurant vu comme un théâtre (« À l'appel du mardi au samedi », « Hors scène », pied de page « Rideau » en velours bordeaux, voyants rouges allumés au chargement), sur fond noir, grand display à empattements fins et carte en lignes typographiques.

Scores /10 :
- Design 7,5 : palette noir / bordeaux / rouge tenue sur 5 pages, hiérarchie nette (`d-01-hero`, planche carte) ; la page « La maison » est pauvre sur grand écran (deux vignettes de 226 et 400 px dans un grand vide noir) et les accents du display sont des filets très fins (« scène », « pièce »).
- Usabilité 8 : téléphone et réservation à un clic dans l'en-tête et le héros, skip link en premier arrêt clavier, menu mobile « Menu », 0 débordement sur 5 pages x 3 largeurs ; deux liens à 23 px de haut sur mobile.
- Créativité 7,5 : la métaphore du théâtre est tenue jusque dans la 404 et le pied, sans slop (pas de dégradé violet, pas de trois cartes égales) ; l'identité visuelle repose surtout sur le titre, les photos étant petites et d'origine incertaine.
- Contenu 6,5 : 18 plats et prix sans écart avec donnees.json, horaires et adresse exacts ; mais une affirmation non prouvée (« a quitté Namur ») et quelques phrases éditoriales non fondées sur le dossier (voir F1-1, F2-3).
- Technique 7,5 : 0 erreur console, 0 requête en échec, CLS 0 / 0,001, 60 FPS, LCP mobile 2468 ms (limite), reduced-motion sans texte masqué ; une violation axe « serious » absente du QA et un doublon de `contentinfo` sur toutes les pages.

## Findings (par gravité)

### F0 (bloquant)
Aucun. Build OK (exit 0, 5 pages), 0 console, 0 lien mort, 0 débordement, mention + logo KYW + noindex présents sur les 5 pages.

### F1 (majeurs)
- **F1-1 · T-invente · `src/data/site.ts:84`** (page « La maison », texte visible). « Le restaurant a quitté Namur pour la Rue Emile Lessire, à Floreffe » : le dossier (`dossier.md` ligne « Hypothèse » et `donnees.json` > `manques` : « date exacte du déménagement et lien avec Namur ») ne prouve pas que le restaurant se trouvait à Namur ; seul le pop-up du site actuel dit « a déménagé : Rue Emile Lessire 1 à 5150 Floreffe ». Preuve : `rev1-histoire` (texte extrait du dist), capture mobile de la page. Correction : « Le restaurant est installé Rue Emile Lessire, à Floreffe » (sans origine du déménagement), ou mention « à confirmer ».
- **F1-2 · Accessibilité · axe `aria-prohibited-attr` (serious)** sur l'accueil, aux trois largeurs (1440, 390, 1920) : cible `.g12.wrap > .display[data-split="lines"]`, soit le `<p class="display" data-split="lines">` de la section `velours` (`src/pages/index.astro:67` et suivantes) auquel SplitText pose un `aria-label` (`src/engine/reveal.ts:24`, `SplitText.create` sans option `aria`). Le QA affiche « 0 violation » (axe de `shoot.mjs` ne le voit pas) ; mesuré par axe-core complet après défilement et 2,2 s de repos. Correction : `aria: 'none'` dans `SplitText.create` (le texte reste lisible), ou passer ce `<p>` en `<h2>`/`<blockquote>` ; relancer axe sur l'accueil.

### F2 (mineurs)
- **F2-1 · `landmark-no-duplicate-contentinfo` (moderate) sur les 5 pages et aux 3 largeurs** : deux `<footer>` de premier niveau, `src/components/Footer.astro:7` (`<footer class="pied">`) et `kyw-footer` (`aria-label="Réalisation"`). Correction : passer `.pied` en `<section class="pied" aria-label="Coordonnées">` (garder le bandeau `kyw-footer` tel quel, règle du dépôt).
- **F2-2 · Photos : origine et définition.** Le dossier les dit « probablement le local de Namur antérieur au déménagement (à confirmer) » et « moins de 4 photos exploitables en grand format » ; le site les présente comme « La salle… » de Floreffe avec le seul crédit « photos : Les Coulisses » (`creditPhotos`, `src/lib/photos`). Sources de 226 à 400 px : `comptoir-mauve` (351 px natifs) rendu en 353 px CSS, soit x2 sur écran dense (héros mobile, flou), `ardoise-nom` x2,04 et `table-fenetre` x1,93 sur « La maison » à 390 px (mesure `naturalWidth` / largeur rendue, DPR 2). Correction : légende « photos : site actuel des Coulisses, local à confirmer » ; ne pas rendre une image au-delà de sa largeur native x1,5 (réduire les cadres mobiles ou garder le cadre actuel et l'assumer).
- **F2-3 · Phrases éditoriales ou procédures absentes du dossier** : (a) `site.ts:83` « Le nom dit déjà le lieu : ici, on regarde le service depuis l'envers du décor… » (interprétation du nom présentée comme fait) ; (b) `src/pages/carte.astro:9` « Les prix sont en euros, service compris » (0 occurrence dans `dossier.md`, `donnees.json`, `site-actuel/infos.json`) ; (c) `src/pages/reservation.astro:8` « Le plus simple : téléphoner » (recommandation et hiérarchie des canaux non fournies) ; (d) l'e-mail `lescoulissesdenamur@gmail.com` est affiché en « Écrire / Ouvrir mon e-mail » alors que `donnees.json` le dit « non affiché sur le site, à confirmer » ; (e) « Les Coulisses ouvrent en 2010 » alors que la donnée est « depuis 2010 (visuel Noël, à confirmer) ». Correction : retirer (a), (b), (c) ; (d) et (e) : « depuis 2010 » et marquer l'e-mail « (à confirmer) » ou le retirer.

### F3 (finitions)
- **F3-1 · Ponctuation** : espace simple (sécable) avant « : » dans le texte visible, 17 occurrences (accueil 5, carte 4, histoire 5, réservation 3, relevé sur le HTML du dist) ; mettre U+00A0 (ex. « saison : ris »).
- **F3-2 · Cibles tactiles** : à 390 px, « Ouvrir le plan » 98 x 23 px et « Facebook » 71 x 23 px sur la page Venir (`reservation.astro:30,32`) ; padding vertical +1 px minimum (cible 24 px).
- **F3-3 · Coupure « e-/mail »** : « Ouvrir mon e-mail » passe sur deux lignes à 1440 px dans la tuile de droite (`rev1-pl-d`, page Venir) ; `white-space: nowrap` ou U+2011.
- **F3-4 · Titre de la page réservation** : `<h1>` « Venir » alors que `<title>` dit « Réserver et venir » et que l'action principale est réserver ; titre « Réserver, venir » ou « Réservation ».
- **F3-5 · LCP mobile 2468 ms (accueil), 2300 ms (carte)** sous throttle du QA, élément LCP = paragraphe (donc dépend de la police) : à 32 ms de la limite 2,5 s ; précharger la police du héros ou confirmer par 2 passes CDP après toute modification.
- **F3-6 · Page « La maison » à 1440 px** : texte en colonne étroite à gauche, deux vignettes flottantes (226 et 400 px) et grand vide noir avant le bloc « Réserver » (`rev1-pl-d`, premier panneau) ; resserrer ou élargir la colonne, agrandir le bloc « Sur place ».
- **F3-7 · Display** : accents graves en filet très fin (« scène » sur la 404, « pièce » sur la carte) qui se détachent des lettres à 1440 px ; vérifier le rendu de la police sur les capitales accentuées ou remonter le graissage.

### Faux positifs écartés (ne pas corriger)
- QA : violation `color-contrast` de la 404 (4,36:1 sur `.kyw-footer__note`) : absente après 2,2 s de repos (fondu en cours, couleur du paquet #55646a, cf. ETAT.md) ; `skipLinkFirst: false` (le premier arrêt est bien « Aller au contenu ») ; WARN sitemap/robots ; « 404 » de la planche = réponse brute de `serve.mjs` (la vraie `404.html` a lang, title, h1 : relue et capturée).
- QA : « 5 survols sans changement visuel » : `report.json` indique `react: pixels` pour ces 5 cibles et `noHoverChange: []`.
- QA : « éléments cachés 1 » en reduced-motion : 0 texte masqué mesuré sur 4 pages après défilement (`prefers-reduced-motion: reduce`).
- Éléments `figure` à `right` > fenêtre (rail de photos, 1878 px à 1440) : rail à défilement horizontal volontaire, `scrollWidth` de page = fenêtre sur toutes les pages, pas de `scrollable-region-focusable`.
- `<meta robots noindex, nofollow>` : conforme au prompt de production (§ 3.3).

## Ce qui est bien (à ne pas casser à la révision)
1. La métaphore du théâtre tenue de bout en bout (« À l'appel du mardi au samedi », « Hors scène », « Rideau », voyant rouge qui s'allume) dans une palette noir / bordeaux / rouge sans aucun motif d'IA générique.
2. L'exactitude des faits : 18 plats et 18 prix identiques à `donnees.json` (0 écart), horaires, adresse, téléphone, lien Resto.be, Facebook, JSON-LD `Restaurant` avec adresse, coordonnées et horaires ; aucun avis, chef ni récompense inventés.
3. La solidité technique : 0 console et 0 requête en échec sur 5 pages, CLS 0 (0,001 mobile), 60 FPS, un seul `h1` par page, `lang="fr"`, skip link en premier arrêt clavier, `noindex`, mention « Maquette KYW, certaines données sont illustratives » et logo KYW sur chaque page, alt des photos conformes au champ `sujet`.

## Preuves et méthode
Réutilisés : `QA-revue1.md` et ses planches (`.shots-coulisses-de-namur-awwwards-revue1/`, captures 21:25 postérieures au dist 21:23, `find -newer` sur src et public vide). Mesures propres (serveur sur le port 4627, arrêté) : axe-core complet de `node_modules` sur 5 pages (accueil, carte, histoire, réservation, `404.html`) à 1440, 390 et 1920 px après défilement, débordement, cibles, rapport image native / rendue, console, requêtes ; reduced-motion sur 4 pages ; captures de `histoire`, `reservation` et `404.html` à 1440 et 390 px (absentes du QA). Texte extrait du dist et confronté à `dossier.md` et `donnees.json` ; prix confrontés par script. Non mesuré : LCP et CLS (repris du QA, une seule passe), clavier et survol (repris du QA), liens externes (non testés hors ligne).
