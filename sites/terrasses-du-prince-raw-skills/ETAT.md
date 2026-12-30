# ETAT : terrasses-du-prince-raw-skills, fin de phase 2 (30/12/2026)

## Fait
- Direction (`DIRECTION.md`) : 3 directions, retenue « le mur tapissé » (objet : papier peint floral, `11-gembloux-2.jpg` / `09-table-fleurs-jaune.jpg`).
- `DESIGN.md` : principes, palette du lieu avec fichiers, deux voix (Gloock + Manrope, 50 Ko), 5 composants de l'objet (Lé, Raccord, Bordure de titre, Étiquette en lé, Rampe dorée), table photo → emplacement, R1–R22 en Do's/Don'ts, « Outils raw-skills » (O2, O5, O6, O7, O8, O10, O12 retenus ; plus que 6 : O12 réduit à un index simple, à resserrer si la revue l'exige). Lint design.md : 0 erreur, 7 avertissements.
- `PLAN-SECTIONS.md` : sections par page, motifs, fonds.
- Pages statiques : accueil, carte (64 lignes, 9 rubriques repliables, index collant), maison (frise 4 jalons, citation de presse), infos (téléphone géant unique, grille horaire, plan stylisé SVG), 404 de marque.
- Données : `src/data.js` importe `donnees.json` directement (aucune donnée recopiée à la main sauf la frise et la liste des produits locaux, tirées de `histoire` et `valeurs`).
- Dérivés : `outils/preparer.mjs` (lé et frise de papier peint recadrés, og 1200 × 630 × 4, favicon svg/ico, apple-touch-icon).
- Build OK (`scripts/q.sh terrasses-du-prince-raw-skills-build node scripts/build-site.mjs sites/terrasses-du-prince-raw-skills`), `verifier-livraison.mjs` OK (R19 + R21 + mention KYW unique + noindex), dist 11 Mo.

## Fait en phase 2
- R10 mouvement (`src/styles/mouvement.css`, `src/scripts/mouvement.js`, skills Emil Kowalski téléchargées dans ~/.claude/skills : emil-design-eng, choreograph, improve-animations, fix-layout-shift) : entrée de la scène « mur » (lés déroulés en clip-path puis titre), révélation des Lés / Étiquettes / lés de frise au défilement (une fois), signature « le raccord » (motif des lés décalé au défilement, lé tiré au pointeur sur l'accueil), bande de papier peint au survol des étiquettes, transition de page cross-document `@view-transition` avec `titre` et `tete` partagés (560 ms, sortie puis entrée), `:active` des boutons à 0,97, survol des rubriques de la carte. Aucune boucle infinie ; tout sous `prefers-reduced-motion: no-preference` ; sans JS rien n'est caché.
- Survols : ≥ 2 propriétés sur tous les liens (mesuré par getComputedStyle sur accueil, maison, infos ; pied KYW exclu et intact).
- R22 corrigé : débordements à 768 (accueil 845 px, carte 972, maison 950) et à 390 (carte 972 : index collant comme élément de grille sans `minmax(0, 1fr)`) ; bloc tablette 768–1023 (étiquettes en carrousel, coulisses en colonne, frise 2 colonnes, plats sur 1 colonne) ; libellé « Centre de Gembloux » du plan qui sortait du SVG (ancré à droite, 17 px).
- R17 : héros mobile de l'accueil à 43svh (bouton entier à 691 px sur 844), photo d'infos en 16:10 (bouton à 670 px). Carte et maison : le CTA du premier écran est le bouton « Réserver » de l'en-tête collant.
- Contrôle ciblé (script `tdp-rs-controle.mjs` du scratchpad, Playwright) : scrollWidth = largeur à 390, 768, 1280 sur les 5 pages, aucun élément au-delà du bord ; h1 intérieurs < 500 px à 1280 ; révélation 6/6 ; `pagereveal.viewTransition` présent ; en reduced motion ni `html.motion`, ni animation, ni clip-path.
- Build OK, `verifier-livraison.mjs` OK (polices 49,7 Ko).

## Reste (phase 3)
- Captures complètes par l'agent « captures » puis CONTROLE.md (tableau R1–R22) et relecture R20.
- À vérifier sur captures : LCP de l'accueil (la photo de tête se déroule en 0,95 s, clip-path depuis 100 % : si le LCP en souffre, partir d'un inset partiel) ; image par image de la transition de page (à 260 ms, la photo de tête traverse la colonne de texte de la carte : lisible, mais à juger) ; R3 premier écran 1440, R5 ratios, R8 contrastes, R11 hauteur mobile de la carte.
- Points de phase 1 encore ouverts : bordure de titre nuit sur la photo du héros à 1440, h1 140 px sur 2 spans.
- Socle D non téléchargé hormis Emil Kowalski (Refero, web-typography, Modern Web Guidance) : non nécessaire au mouvement.

## Décisions et hypothèses
- Menus des fêtes à emporter écartés (millésime non établi, R14). Fêtes patronales : une phrase « sur réservation ».
- Chef : Pierre Résimont et Jonas Tasseroul cités seulement dans la frise datée février 2022.
- E-mail : `resto@` (champ `email` de donnees.json) ; téléphone 081 877 008 (champ `telephone`).
- Horaires : grille jours × services (seul le samedi midi diffère) ; aucun statut ouvert/fermé (autres fermetures inconnues).
- Lunch développé sur l'accueil uniquement ; la carte y renvoie (R15).
- `10-salle-site.jpg` écartée (doublon basse définition) ; `00-logo-vertical.png` inutilisé.
- Piège réglé : `<Picture>` d'Astro (et toute lecture de `src.width`) copiait les JPEG originaux dans dist ; `Photo.astro` bâtit le `<picture>` par `getImage` et lit les dimensions sur `.clone`.
- Transition de page sans ClientRouter : `@view-transition { navigation: auto }` (MPA statique, aucun JS de routage) ; noms partagés uniques par page.
- IntersectionObserver posé sur le parent des éléments révélés : Chromium tient compte du clip-path de la cible (un lé « roulé » n'intersecte jamais).
