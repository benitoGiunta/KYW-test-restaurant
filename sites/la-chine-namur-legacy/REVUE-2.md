# Revue legacy · La Chine (Namur) · passe 2
Verdict : PUBLIABLE (réserve : un finding F2 résiduel, non bloquant au regard du critère « 0 violation axe critique »)
Lecture en une ligne de l'idée du site (sans avoir relu DESIGN.md) : une vitrine sobre brun-noir, rouge brique et or, sur la salle aux lanternes, deux menus à prix fixe et une carte de 104 plats numérotés avec recherche et rail de rubriques collant ; le téléphone de réservation reste à portée.

Scores /10
- Design : 8. Les vraies polices s'affichent enfin (Bodoni Moda sur les titres, Outfit sur le corps : 29 + 9 nœuds en Bodoni, 105 en Outfit, `getComputedStyle`) et les marges de section sont passées à 88 px (rev2-lcn-planche-hd, hm) ; reste un vide de 100 à 150 px entre « Une maison de famille » et « Deux menus » à 390 px.
- Usabilité : 8. Premier Tab, burger, recherche et rail inchangés ; 45 liens internes contrôlés par `fetch`, 0 mort, 0 ancre morte ; cibles < 24 px : 0 sur 3 pages x 5 largeurs.
- Créativité : 6. Le canard laqué illustre enfin le bloc carte de l'accueil (445 x 333 px, rev2-lcn-hd-04) ; la composition « titre à gauche, contenu à droite » reste répétée, seul le sceau 中國飯店 signe.
- Contenu : 8. Texte extrait du `dist/` : jardin, famille et ouverture en 2000 sont conformes au dossier et attribués (« Selon le restaurant », « D’après le restaurant… Informations à confirmer ») ; -10 % à emporter, canard en six préparations, grenouilles : présents au dossier (l. 7, 27, 56) ; 104 plats vérifiés en passe 1, carte non modifiée.
- Technique : 8. 0 erreur console, 0 requête échouée, 0 requête externe, `scrollWidth` = fenêtre à 1440, 1024, 768, 390, 320 sur accueil, carte et `404.html` ; LCP mobile CPU x4 + 1,6 Mbit/s en 2 passes : 1004 / 968 ms (accueil), 1720 / 1728 ms (carte) ; CLS 0,0003 (accueil et carte, source `nav__right`) ; poids accueil 610 Ko, aucun fichier > 300 Ko.

## Vérification des corrections annoncées (REVISION-1)
- F1 T-1 jardin : CONFIRMÉ. `Jardin.astro:10` « Terrasse et jardin, par beau temps. » ; plus de « à l'arrière » (dist et capture hd-05).
- F2-1 polices : CONFIRMÉ. `document.fonts` : Bodoni Moda 400-800, Outfit 400/500/600, Noto Serif SC = `loaded` ; 0 requête Google (ext = 0 sur 15 cas) ; `preload` de bodoni-moda.woff2 et outfit-400.ttf ; fichiers de 46 Ko (woff2) et 48 Ko x 3 (ttf). Restes F3 : les deux familles de repli (`Bodoni Fallback`, `Outfit Fallback`) sont en statut `error` sous Linux (src `local()` absente, déjà signalé par la révision) ; Outfit en ttf non compressé (~48 Ko au lieu de ~20 Ko en woff2).
- F2-2 contentinfo : PARTIEL (voir F2-A). Le doublon a disparu (1 seul `footer`, celui de `kyw-footer`, sur 15 cas) mais axe signale désormais `region` (moderate) sur `<div class="mast">`, à toutes les largeurs et sur les 3 pages ; la revue 1 demandait expressément de revérifier ce point et la révision indique « axe non relancé ».
- F2-3 jour courant : CONFIRMÉ. Sous 5 horloges Europe/Brussels (mardi, mercredi, jeudi, dimanche, lundi), la ligne « Aujourd'hui » est à x = 164 / créneaux à 292, comme les 6 autres (capture hd-06).
- F2-4 « à confirmer » : CONFIRMÉ. « Selon le restaurant, la famille Chen gère… » ; « D’après le restaurant, … Informations à confirmer. » visible (hd-02, hm-02).
- F2-5 photo et marges : CONFIRMÉ. `canard.webp` (1200 x 900, alt = sujet de `photos/index.json`) dans le bloc carte, chargé après défilement ; `padding` de section 88 px (maison, menus, carte, infos), jardin 0 (photo pleine largeur).

## Findings

### F2 (mineur)
- **F2-A · `region` (axe, moderate) sur `.mast` : 15 cas sur 15** (`src/components/Pied.astro:5`, `<div class="mast">`, contenu adresse/horaires/liens du pied hors de tout landmark). Preuve : axe-core complet, `runOnly: region` → cible `.mast`. Correction attendue : remplacer le `div` par `<section class="mast" aria-label="Coordonnées et liens">` (un `div role="group"` donnerait aussi `region`), puis relancer axe : 0 `region`, 0 `landmark-no-duplicate-contentinfo`.

### F3 (finition, non traités, hors liste de révision)
- F3-1 : guillemets sans U+00A0 (2 occurrences de « suivi d'une espace ordinaire dans `index.html`, 0 « + U+00A0), « n° » + espace ordinaire (16 occurrences, 0 insécable) : « spécial Sichuan » + » orphelin possible (hm-04 : « spécial / Sichuan » coupé à 390 px).
- F3-3 : « 26,50 € » et « 31 € » toujours non harmonisés (hd-03).
- F3-4 : canonique et `og:url` de `404.html` = `/la-chine-namur/legacy/404/`.
- F3-5 : « Les horaires sont donnés plus haut, section Horaires et adresse. » toujours dans le pied (hm-07).
- F3-2 (`#b-uf`, ancre d'« Bœuf ») toujours présente : les liens fonctionnent.
- F3-7 : `Noto Serif SC` et familles de repli, voir F2-1.
- Corrigé sans avoir été demandé : F3-6 `twitter:card` = `summary_large_image` présent sur accueil et carte.

### Écartés
- Carte à 390 / 320 px : 8 à 10 `li`/`a` « hors fenêtre » = rail de rubriques à défilement horizontal voulu (rev2-lcn-cm-02 : « Cana… » coupé par le défilement, sans débordement de page, `scrollWidth` = 390).
- `color-contrast` « à vérifier » d'axe sur l'accueil (7) : texte sur photo du héros, déjà mesuré en passe 1 (voile sombre, lisible sur hd-01 et hm-01).
- QA : `summary.json` revue 2 en `shootFailed` pour la carte et la 404, pas de `QA-revue2.md` ; captures de l'accueil (02:30) postérieures au `dist/` (02:28), `src/` plus ancien que le `dist/` : réutilisables. Carte, 404 et mesures refaites par mes soins (script maison, port 4929, arrêté).

## Ce qui est bien (à ne pas casser)
1. Typographie enfin réelle et auto-hébergée : 0 requête tierce, CLS 0,0003, LCP accueil ≈ 1 s sous bridage.
2. La carte reste exacte et lisible (104 plats, rail collant, recherche) à 1440 comme à 390 px (cd-02, cm-02), 0 débordement de 320 à 1440.
3. Accueil enrichi sans casser le calme : photo de canard laqué dans le bloc carte, faits « à confirmer » attribués, ligne « Aujourd'hui » alignée, mention KYW + logo unique + `noindex` + `lang="fr"` + un seul h1 sur les 3 pages.
