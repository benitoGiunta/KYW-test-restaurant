# ETAT · oh-la-vache-raw-skills · fin de phase 2 (30/12/2026)

## Fait (phase 1)
- Direction « le totem de la chaussée de Marche » (DIRECTION.md), DESIGN.md (lint 0 erreur, tokens exportés), PLAN-SECTIONS.md.
- Contenu : src/donnees.json + src/data.ts ; pages accueil, carte (226 lignes, 228 prix), maison, infos, 404 de marque. Composants Plaque, Tache, Fleche, poteau, panneau, lisière.

## Fait (phase 2)
- **R10 mouvement** (skills Emil Kowalski : emil-design-eng, choreograph, improve-animations ; courbes `--ease-out` / `--ease-in-out` dans site.css) :
  - entrée de l'accueil : plaques du h1 qui se posent (110 ms d'écart), tache de l'entrecôte qui s'ouvre (mask-size, sans opacité : LCP intact), texte et actions à 420/520 ms ;
  - révélation au défilement : taches qui s'ouvrent, plaques des h2 qui se posent (IntersectionObserver dans Base.astro, classe `.vu`, une fois ; sans JS rien n'est masqué, `.js` requis) ;
  - interaction signature : plaques du totem qui se balancent vers le pointeur (`--vent`, propriété `rotate` séparée de l'entrée, souris seulement, amplitude réduite pour ne pas couvrir la base) ;
  - poteau qui défile avec la page (`animation-timeline: scroll(root)`, sous `@supports`) ;
  - transition de page : `@view-transition { navigation: auto }`, `view-transition-name: titre` sur chaque h1 en plaques, `entete` sur l'en-tête ; groupe 540 ms, ancien titre effacé en 180 ms, nouveau à partir de 220 ms (pas de superposition lisible), fond noir sous la transition ;
  - survols : 0 lien sous 2 propriétés (mesure Playwright, 16 à 25 liens par page, pied compris) ; `:active` scale(.97) sur les boutons ; survol des liens du pied en fuchsia clair (contraste sur noir).
  - reduced-motion : règle globale existante (animation et transition none) + révélation et balancement non armés en JS.
- **R8** corrigé : prix des formules (1,5–1,9 rem) désormais plus petit que leur nom (1,6–2 rem).
- **R11** : formules en carrousel à 390 (fondu indice), densité des lignes en mobile ; hauteur mobile de la carte 6 814 → 5 833 px.
- **R16/R17** : index mobile collant calé sous l'en-tête (97/98 px, mesuré) ; à 390×844 accueil : logo 6–51, photo 98–446, h1 390–593 (entier), CTA 711–759. Restaurant sans commande : pas de CTA collant.
- **R18** : h1 intérieurs à 114–239 px (1440). **R4** : h1 accueil 123,8 px.
- **R22** : écart scrollWidth = 0 à 390, 768, 1280, 800 → 390 sur les 5 pages.
- **R19** : `verifier-livraison.mjs` complété (dimensions og.png 1200×630 lues dans l'en-tête PNG, glyphes d'icône Unicode R21 dans HTML/CSS = 0) ; passe.
- Build : `scripts/q.sh … node scripts/build-site.mjs sites/oh-la-vache-raw-skills` OK.

## Reste (phase 3)
- Captures complètes (agent captures) puis CONTROLE.md (R1–R22 avec preuves) et relecture R20 composant par composant.
- Vérifier sur capture le carrousel des formules à 390 et la transition de page image par image (mes images ciblées : ancien titre effacé avant le nouveau, aucune superposition).
- Refero non utilisé.

## Décisions
- Réservation : téléphone uniquement ; numéro géant seulement sur infos.
- Horaires tels que donnees.json, sans statut « ouvert ».
- `<Image format="webp">` et non `<Picture>` (Astro émettait les JPEG originaux).
- Photos écartées : 01, 05, 07, 09 (voir DESIGN.md).
- La tache du héros (`tache--prio`) n'est jamais masquée par la révélation : seule l'entrée CSS l'ouvre.
