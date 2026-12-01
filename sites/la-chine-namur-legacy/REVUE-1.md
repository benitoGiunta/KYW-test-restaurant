# Revue legacy · La Chine (Namur) · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : une vitrine sobre brun-noir, rouge brique et or, centrée sur la salle aux lanternes, deux menus à prix fixe et une page carte de 104 plats numérotés (recherche, rail de rubriques collant), avec le téléphone de réservation toujours à portée.

Scores /10
- Design : 7. Palette fidèle à l'identité du client (captures d-01, d-03, d-07), hiérarchie claire, titres en serif ; mais grands vides verticaux (230 à 300 px) autour des titres sur l'accueil (d-02, d-04) et colonne centrale vide dans « Horaires » (d-06).
- Usabilité : 8. Téléphone, carte, itinéraire et PDF accessibles partout ; recherche de la carte vérifiée (« canard » : 9 résultats ; « grenouille » : 3 ; « zzzz » : message « Aucun plat ne correspond »), burger mobile fonctionnel (4 liens), premier Tab = lien d'évitement avec anneau 2 px.
- Créativité : 5. Mise en page de gabarit « titre à gauche, contenu à droite » répétée sur tout l'accueil ; aucun photo de plat sur l'accueil alors que le canard laqué et les grenouilles sont les spécialités annoncées ; seule signature : le sceau vertical 中國飯店.
- Contenu : 7. 104 plats, noms et prix confrontés à `donnees.json` par script : 104 lues, 0 écart ; descriptions des deux menus identiques au PDF ; horaires, adresse, téléphone, e-mail exacts ; une invention de détail (F1) et des faits « à confirmer » énoncés sans réserve (F2).
- Technique : 8. 0 erreur console, 0 requête en échec, `scrollWidth` = largeur à 320, 390, 768, 1024, 1440 sur accueil, carte et `404.html` réelle ; 0 violation axe grave ou critique, 0 cible < 24 px, 0 contraste < 4,5 (script canvas sur tous les nœuds texte, accueil à 1440 et 390 : 0) ; LCP mobile 808 ms, CLS 0 / 0,014 (QA).

## Findings

### F1 (majeur)
- **T-1 · Détail inventé sur le jardin** : « Terrasse et jardin à l’arrière du restaurant, par beau temps. » (`src/components/Jardin.astro:10`, visible sous le titre de la bande jardin, capture d-06). Le dossier dit seulement « terrasse et jardin zen par beau temps » ; la position « à l’arrière » n'est dans ni `donnees.json`, ni `dossier.md`, ni `site-actuel/`. Correction : « Terrasse et jardin, par beau temps. » (ou ajouter « illustratif »).

### F2 (mineur)
- **F2-1 · Polices Google Fonts non auto-hébergées, repli Times/Georgia sur toutes les captures** : `src/layouts/Base.astro:33-35` charge Bodoni Moda et Outfit depuis fonts.googleapis.com ; dans mon navigateur `document.fonts` donne Bodoni Moda et Outfit « unloaded », seul le CSS répond 200 et aucun fichier de police n'est demandé. Toutes les captures (d-01 à d-07, m-01) montrent donc le repli : le rendu réel de la typographie n'a pas pu être jugé. Risque réel : dépendance à un tiers (RGPD pour un public belge), pas de `preload`, et un repli sans `size-adjust` (CLS 0,014 sur la carte). Correction : auto-héberger deux woff2 (Bodoni Moda 500, Outfit 400/600) avec `font-display: swap`, `preload` du titre et `size-adjust` du repli ; retester le rendu.
- **F2-2 · `landmark-no-duplicate-contentinfo` (axe, moderate) sur les 3 pages à toutes les largeurs** : `<footer class="mast">` (`src/components/Pied.astro:5`) + `<footer>` de `kyw-footer`, cible `.mast`. Correction : remplacer le `<footer class="mast">` par `<div class="mast">` (le `contentinfo` reste celui du paquet KYW) et revérifier qu'axe n'ajoute pas `region`.
- **F2-3 · Ligne « Aujourd'hui » décalée de 12 px** : dans les horaires, `.is-today` ajoute `padding-inline` (`src/styles/page.css:215`) : le jour commence à x = 176 au lieu de 164 et les créneaux à 304 au lieu de 292 (mesure `getBoundingClientRect`, capture d-06 : « 12:00 à 14:30 » du mardi n'est pas aligné avec les autres jours). Correction : compenser par une marge négative de même valeur, ou mettre l'indication en `outline`/`box-shadow` sans padding.
- **F2-4 · Faits « à confirmer » énoncés comme certains** : « La famille Chen gère La Chine depuis plusieurs générations » et « a ouvert en 2000, après La Chine Jemappes, fondé dans les années 80 » (`src/components/Maison.astro:12-13`, capture d-02). Le dossier les classe « auto-déclaré, à confirmer ». Le second paragraphe porte `data-verify="true"` mais rien n'est visible. Correction : attribuer (« Selon le restaurant, … ») ou ajouter la mention « illustratif ».
- **F2-5 · Accueil sans photo de plat** : le canard laqué et les cuisses de grenouilles sont les deux spécialités mises en avant (d-04) mais seuls la salle, la façade et le jardin illustrent l'accueil ; `public/photos/canard.webp` (69 Ko) est publié et inutilisé (`dist/la-chine-namur/legacy/photos/canard.webp`). Combiné aux vides verticaux de d-02 et d-04, l'accueil manque de nourriture. Correction : placer `canard.webp` (alt = sujet de `photos/index.json` : « Canard laqué, crêpes et sauce, assiette bleue et blanche ») dans le bloc spécialités, et réduire les marges de section à ≤ 160 px au bureau.

### F3 (finition)
- **F3-1 · Guillemet fermant orphelin** : « spécial Sichuan » + « » » seul sur la ligne suivante à 1440 px (capture d-04, `src/data/site.ts:43`). Correction : U+00A0 avant « » » et après « « ». Vérifier aussi « n° 1 » (espace insécable après « n° »).
- **F3-2 · Ancre `#b-uf`** : `slugify` (`src/data/site.ts:5`) supprime « œ » ; les liens fonctionnent (0 ancre sans cible) mais l'adresse est laide. Correction : remplacer `œ` par `oe` avant la normalisation.
- **F3-3 · Prix de menu incohérents** : « 26,50 € » et « 31 € » (capture d-03 ; la carte PDF affiche 31,00). Correction : afficher « 31,00 € ».
- **F3-4 · Canonique et `og:url` de la 404** : pointent vers `/la-chine-namur/legacy/404/` (`src/layouts/Base.astro:25`) ; sans effet (noindex), à neutraliser pour la 404.
- **F3-5 · Phrase de pied méta** : « Les horaires sont donnés plus haut, section Horaires et adresse. » (`Pied.astro:14`) décrit la structure de la page ; supprimer, garder « Photographies et logo : La Chine. ».
- **F3-6 · `twitter:card` absent** (WARN audit) sur accueil et carte. Correction : ajouter `summary_large_image`.

### Écartés (faux positifs ou conformes, ne pas corriger)
- QA : « 404 : color-contrast 4,36 » et « cible 128 x 20 » concernent la réponse brute de `serve.mjs` ; la vraie `404.html` (h1, lang, title, noindex, logo, mention) est propre : 0 violation de contraste, 0 cible < 24 px.
- QA : « pas de robots.txt / sitemap » : `sitemap-index.xml` et `sitemap-0.xml` existent dans `dist/` ; la page est `noindex`, robots.txt non requis ici. `skipLinkFirst: false` : faux positif (premier Tab = « Aller au contenu »). Les 7 « contrastes à vérifier » d'axe sont tous résolus à ≥ 4,5 par mesure canvas (texte du héros sur photo hors mesure numérique : voile sombre, lisible sur d-01 et m-01).
- Phrases répétées de l'audit (horaires) : inhérentes à un tableau d'horaires.

## Contrôles passés
Build : `dist/` (02:03) postérieur à `src/` ; QA-revue1 (02:13) postérieur au dist, réutilisés. Texte : mention « Maquette KYW, certaines données sont illustratives » + logo KYW unique (`.kyw-footer__logo` = 1) + `noindex` + `lang="fr"` + un seul h1 sur les 3 pages ; JSON-LD `Restaurant` avec adresse et 6 jours d'horaires (mercredi absent, correct) ; alt des 4 photos conformes à `photos/index.json` ; liens `tel:`, `mailto:`, itinéraire, Facebook et PDF conformes au dossier ; pas de tutoiement, pas de tiret cadratin, pas de filler repéré. Non vérifié : recherche par numéro (« 71 ») dans la carte (mon sélecteur n'a pas isolé les lignes), rendu des vraies polices.

## Ce qui est bien (à ne pas casser)
1. Les 104 plats et les deux menus sont exacts au centime et au libellé (0 écart sur 104 lignes) ; la carte est lisible à 390 px (m-02) avec rail de rubriques collant et recherche utile.
2. Palette et ton fidèles à l'identité du client (brun-noir, rouge brique, or ; sceau 中國飯店), héros plein cadre avec la salle aux lanternes (d-01, m-01) et deux CTA clairs.
3. Robustesse technique : 0 débordement de 320 à 1440 px, 0 erreur console, anneau de focus 2 px, burger accessible, reduced-motion sans texte caché (QA), LCP mobile 808 ms.
