# DESIGN · Lunch Garden Jambes (variante legacy)

**Hallmark · v2.0.0 · variante legacy KYW**
- **Redesign** · full · 9 pages + 404 (/, la-carte, deals, kids, carte-client, groupes, jambes, a-propos, contact)
- **Before** · 138 FAIL, 58 REFLEX (voir AUDIT.md) · tout photo, cookies plein écran
- **Keeps** · vert profond de marque, photos client, noms de plats néerlandais, tous les liens externes (jobs, réseaux, formulaire groupes), tel et mailto
- **Files** · création complète de sites/lunch-garden-legacy/
- **Shape** · Marquee Hero (draw 8194fd), multipage conservé
- **Theme** · Squeeze, dealt 1/3 (vert forêt chromatique, Gabarito 800 sur Manrope, tuiles arrondies, contrôles pêche) · écartés : Hum (papier crème, ne porte pas le vert d'origine), Halftone (beige, sérif Ultra) · choix sur la matière vert, vues des vignettes non toutes ouvertes (budget)
- **Chrome** · nav : banner-over-bar, bandeau d'info qui défile puis barre sticky d'une ligne de 72 px (logo, 8 liens, Appeler en contour) ; sous 60rem, menu Popover plein largeur ; barre d'actions collante en bas (Appeler | Itinéraire) sur téléphone · pied : lettre de clôture
- **Hero** · Ledge : champ photo de la salle, tête « Tout le monde à table, chaque jour. » posée au bas
- **Signature** · 9,99 € en statement (Dinsdag Deal), sur bande verte
- **Sections** · Hero · Carte en Switcher par moment · Figure 9,99 € · Photo plein cadre sans titre · Bons plans en Rows · Kids (tuile + photo) · Horaires (Schedule) et équipements
- **Material** · réel : adresse, tél 0490/47.59.25, horaires 8 h 30 à 21 h 30, prix de deals · photos : 39 images du CDN du site · absent : avis, métriques, prix des plats courants
- **Échanges au draw** · « action : barre de réservation » remplacée par une barre d'appel (aucune réservation en ligne ; groupes via formulaire externe)
- **Motion** · state only, caractère « brisk » du thème Squeeze (aucun reveal, parallaxe ni boucle) : pression 1 px à 120 ms, onglet choisi cerclé à 220 ms, onglet qui s'éclaircit au survol ; la signature 9,99 € reste immobile
- **Sweep** · phase 3

## Thème
Tokens dans src/styles/tokens.css (Squeeze, scaffold). Rows pour la carte, filets 1 px entre lignes, une seule carte blanche prévue (non utilisée en phase 1).

## Sur-utilisation
- [x] 1. Hallmark audit lancé · preuve : .hallmark/before.txt
- [x] 2. deal / draw / scaffold / stamp · preuve : src/styles/page.css:1
- [ ] 3. Comps c1/c2 · non construites (budget phases 1 et 2) ; réponses Masse, Intervalle, Entrée par écrit dans comp.md ; raison : comp absente, pas de capture côte à côte
- [x] 4. sloplint --render --stage hero sur le dev server · preuve : 0 FAIL après correction des littéraux oklch (page.css:12-70), captures .hallmark/shots/localhost-4321-lunch-garden-legacy-hero-*.png ; hero-review : self (aucun outil Agent en session d'agent) : ship · 0 finding
- [x] 2. Pas de `transition: all` ni d'animation de géométrie (10a) · preuve : grep page.css, transitions sur translate, background-color, border-color, box-shadow, text-decoration-color seulement
- [x] 6. `:focus-visible` partout, instantané, 3:1 (26a, 15) · preuve : base.css:11 (outline 2 px focus jaune sur le vert, aucune transition d'outline), page.css:14 (skip), page.css:55 (barre du bas, anneau encre sur carte claire)
- [x] 7. Fallback reduced motion et contenu visible sans script (27, 62) · preuve : base.css:25 (durées à 0,01 ms) ; aucun contenu masqué au repos ; sans JS tous les panneaux de la carte sont visibles (mesure Playwright, JS coupé) ; la barre du bas reste visible sans JS
- [x] 17. Hero en `svh` (6a) · preuve : page.css:74 (`calc(100svh - 114px)`), actions du hero dans le pli à 1280x800 (bas à 762 px)
- [x] 19. Sticky non superposés (56) · preuve : seule `.entete` est sticky en haut (z-sticky-nav 300) ; la barre du bas est en bas (z-sticky 200) ; `scroll-padding-top: 96px` (base.css:11)
- [x] 20. Radios-onglets gardés (53) · preuve : Switcher en `role="tablist"` + boutons, premier panneau visible sans script (Carte.astro), flèches, Début et Fin (Base.astro:77)
- [x] 21. Vidéo de fond conforme (28a, 28b) · sans objet : aucune vidéo
- [x] 22. Reveal sous `.js` seulement (62) · sans objet : aucun reveal, le thème Squeeze n'en a pas (waive justifié par squeeze.md § Motion)
- [x] 23. États d'input (39a) · sans objet : aucun champ ; `.btn:disabled` et `[aria-disabled]` définis par trois canaux (opacité, contour tireté, curseur) page.css:67
- [x] 24. Tooltip et auto-rotation (17, 18) · sans objet : ni tooltip ni rotation
- [x] 29. Aucun faux envoi (70) · aucun formulaire de réservation : le site d'origine n'en a pas ; « Réserver pour un groupe » garde le lien externe lunchgarden.be/nl/groepen (groupes.astro:18)
- [x] 30. SVG décoratifs `aria-hidden` (33) · aucun SVG ni canvas dans les pages
- [x] 48. Hover : un signal, conteneur, pas sur non-interactif, pas de rebond, pas de toast (11, 12, 16) · preuve : page.css:34-36 (soulignement), 62 (boutons), 133 (onglets), tous sous `@media (hover: hover)` ; courbes ease-out sans dépassement
- [x] 49. `:active`, `:disabled`, contrôles 44 à 52 px (26b, 39b) · preuve : page.css:64-67 (boutons 48 px), nav 44 px, menu 52 px, barre du bas 56 px ; `type="button"` sur le toggle et les onglets
- [x] 56. Un primaire rempli (F4) · preuve : une recette `.btn--primary` (accent) ; « Appeler » de la barre est en contour, la barre du bas est du texte sur carte claire, jamais deux remplis côte à côte dans le même écran
- [x] 58. Une recette de conteneur ; pilule limitée aux contrôles et tags (F7) ; un pattern de scroll (F8) · liens de nav en texte souligné (plus de pilules), pilules = onglets et puces ; aucune chorégraphie de scroll
- [x] 63. `::selection`, `caret-color`, `scrollbar-color` (F16) · preuve : base.css:9-12 ; `color-scheme: dark` et `accent-color` ajoutés
- [x] 72. Responsive · breakpoints 60rem et 40rem en rem, `(hover: hover)` et `(pointer: coarse)`, `100svh`, `viewport-fit=cover` et `env(safe-area-inset-*)` sur `.container`, le menu et la barre du bas ; aucun scroll horizontal de 320 à 1920 (mesure scrollWidth) ; aucune table
