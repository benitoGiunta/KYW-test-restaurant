**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full, one-page conservée (+ /privacy et 404)
- **Before** · .hallmark/before.txt (39 FAIL, 8 REFLEX, 5 WARN)
- **Keeps** · nom, baseline, texte d'accueil (reformulé en questions), horaires, adresse, tel:, mailto:, lien Maps, Facebook, /privacy
- **Files** · src/pages (index, privacy, 404), src/components, src/data/site.ts, src/styles
- **Shape** · Conversational FAQ (draw 560cbd), chaque section répond à une question du visiteur ; job: book
- **Theme** · Midnight, dealt 1/3 (matière : le fond bleu nuit de l'original). Écartés : Darkroom (noir chaud et ambre, perd le bleu d'origine), Overprint (papier journal clair, contredit le site nocturne). Accent : le rose #FF3366 lu dans page.html, en oklch, à la place de l'azur.
- **Chrome** · nav : marque, quatre ancres, un appel (swap : la barre de recherche n'a rien à chercher sur une page) · pied : colophon block puis KywFooter
- **Hero** · Ledge : bandeau photo plein écran en haut, titre posé en bas
- **Signature** · « 14 h 30 à 18 h 00 » en coupe d'affichage 300 : la cuisine non-stop
- **Sections** · Hero · Cuisine (Rows) · Non-stop (énoncé chiffré) · Terrasse (texte + slot) · Soirées (trois de front) · Horaires et réservation (Schedule) · Colophon
- **Material** · real : horaires, adresse, spécialités, soirées · pictures : 1 photo client (851 px) + 1 slot terrasse · absent : carte, prix, avis, GPS
- **Comp** · c1 choisi (voir comp.md)
- **Nav (phase 2)** · slab : bande pleine paper-2 sticky de 64 px, Popover sous 60rem (écart des 3 derniers logs : edge-aligned, masthead, floating pill)
- **Motion** · calm (Midnight) : un seul settle, texte du hero de 0,6 à 1 sur --dur-long, une fois, sans rebond
- **Hero review** · self (pas d'outil Agent en session) : ship, 0 finding ; sloplint --stage hero 0 FAIL
- **Sweep** · phase 3

# Approche
Macrostructure one-page kept ; posture calme, aucune chorégraphie de scroll. Dérogations : bandeau de consentement supprimé (dropped : pas d'outil de mesure) ; crédit « Créé avec Resto1Click » supprimé (dropped : plateforme d'origine) ; chiffre « 01 » décoratif supprimé (82). Test miroir : une brasserie voisine n'aurait pas une FAQ dont la pièce maîtresse est l'horaire non-stop en titre.

# Tokens (src/styles/tokens.css)
Ground paper oklch(14% .048 264), paper-2/3 par paliers, ink oklch(95% .016 250), accent oklch(68% .22 14), rule/rule-2, Mona Sans 300 étendu (125 %) pour h1/h2, 400/500 largeur normale pour le reste, rayon 0.

# Composants
- Carte : pas de carte ni de prix fournis ; Rows de spécialités sans prix + slot texte .fill « Carte et prix : à fournir » (F6 respecté dès que les prix existent).
- Horaires : Schedule en dl, jour fermé en --color-muted, dits une fois, en fin de page ; jour courant en phase 2.
- Pied : colophon block (nom, baseline, adresse, Facebook, crédit photo `data-credits`), puis KywFooter.
- Photo : figure data-slot data-alt, width/height, hero eager et fetchpriority high, terrasse placeholder.

# Sur-utilisation
- [x] 1. Hallmark audit lancé (sloplint --before) · preuve : .hallmark/before.txt
- [x] 2. deal/draw/scaffold avec journal partagé · preuve : .logs/deal.log, draw.log, scaffold.log
- [x] 3. Stamp en première ligne de page.css · preuve : src/styles/page.css:1
- [x] 4. Deux comps, choix écrit · preuve : comp.md, .hallmark/comps/c1.png c2.png
- [x] 5. sloplint --render sur le rendu local · preuve : 0 FAIL (voir ETAT.md)
- [x] 2. Pas de `transition: all` ni d'animation de géométrie (10a) · preuve : grep `transition: all` = 0 dans src/styles ; transitions listées page.css:21, 43, 52
- [x] 6. `:focus-visible` partout, instantané, 3:1 (26a, 15) · preuve : base.css `:focus-visible` (outline 2px --color-focus), page.css `.btn:focus-visible { transition: none }` ; Tab testé, outline solid
- [x] 7. Fallback reduced motion sur chaque animation ; contenu visible sans script (27, 62) · preuve : base.css `prefers-reduced-motion` (mesuré 1e-05s), reveal `.js [data-reveal]` départ opacity 0,6 ; JS coupé : opacity 1, aucun contenu caché
- [x] 17. Hero en `dvh` (6a) · preuve : page.css `.hero__in` min-height `max(30rem, calc(100dvh - 8.5rem))`
- [x] 19. Sticky non superposés (56) · preuve : un seul sticky (`.nav`, z-sticky-nav), scroll-padding-top 5.5rem (base.css)
- [x] 20. Radios-onglets gardés (53) · preuve : sans objet, aucun switcher (aucune carte fournie)
- [x] 21. Vidéo de fond (28a, 28b) · preuve : sans objet, aucune vidéo
- [x] 22. Reveal sous `.js` seulement (62) · preuve : page.css `.js [data-reveal]` (settle) ; Base.astro ajoute `.js` dans le head
- [x] 23. États d'input (39a) · preuve : sans objet, aucun champ ; l'original réservait par `tel:`, conservé tel quel (le lien EST la réservation)
- [x] 24. Tooltip et auto-rotation (17, 18) · preuve : sans objet, ni tooltip ni boucle
- [x] 29. Aucun faux envoi (70) · preuve : aucun formulaire ; réservation = `tel:` (Hero, Nav, Horaires)
- [x] 30. SVG décoratifs `aria-hidden` (33) · preuve : aucun svg inline ; point décoratif `.nonstop__dot` aria-hidden
- [x] 48. Hover : un signal, conteneur, pas sur non-interactif, pas de rebond, pas de toast (11, 12, 16) · preuve : page.css bloc `@media (hover: hover)` ; ligne du jour d'horaires non survolable
- [x] 49. `:active`, `:disabled`, contrôles 44 à 52 px (26b, 39b) · preuve : `.btn--solid:active`, `.btn--ghost:active`, `.btn:disabled`, `.btn[aria-disabled]` ; boutons nav 2.75rem, `.link` 2.75rem en pointer: coarse ; mesuré : aucun .btn < 44
- [x] 56. Un primaire rempli (F4) · preuve : Hero et Horaires portent le rempli (jamais côte à côte) ; Nav et menu en contour
- [x] 58. Une recette de conteneur, un seul pattern de scroll (F7, F8) · preuve : rayon 0 partout, aucune chorégraphie de scroll (posture calme)
- [x] 63. `::selection`, `caret-color`, `scrollbar-color` (F16) · preuve : base.css:5-6
- [x] 72. Responsive · preuve : breakpoints 60rem et 40rem, `(hover: hover)`, `(pointer: coarse)`, `env(safe-area-inset-*)` dans `.container` ; scrollWidth = largeur à 320, 375, 768, 1024, 1440, 1920
