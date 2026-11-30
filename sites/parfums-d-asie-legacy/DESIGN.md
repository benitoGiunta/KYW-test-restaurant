**Hallmark · v2.0.0 · variante legacy KYW**
- **Redesign** : full (contenu et wiring gardés, système et composition changés).
- **Before** : `.hallmark/before.txt` (20 FAIL, 9 REFLEX) ; AUDIT.md.
- **Keeps** : one-page ; carte 116 plats numérotés avec prix ; menus A, B, D, thaïlandais ; lunch 9 € / 8 € ; horaires ; tel:, mailto:, Facebook, commander en ligne (https://parfumsdasie.be) ; formulaire de réservation.
- **Files** : src/pages/index.astro, 404.astro ; components/ ; styles/ ; data/.
- **Shape** : Marquee Hero, une page (macrostructure d'origine gardée, draw d02f55).
- **Theme** : Darkroom, dealt 2/3 (seed restaurant-namur-chinese-thai-0aeb·9f22d5ef·2026-11-30·r0), colourway red (signal oklch 62 % 0,19 32, proche du rouge du logo et des lanternes). Écartés : Vellum (blackletter, étranger à la cuisine), Midnight (bleu, effacerait le rouge de marque).
- **Chrome** : nav barre collante nom, trois liens, bouton Réserver (retrait au scroll : phase 2) ; footer statement.
- **Hero** : Stage, titre en 200 sur six colonnes, photo de salle en couleur colonnes 7 à 12, offre (lunch 9 €) dans la phrase, appeler et commander en actions.
- **Signature** : le lunch à 9 € en chiffre géant et la salle aux lanternes rouges, sur le premier écran et au premier panneau du Switcher.
- **Sections** : Hero · Midi et menus (Switcher) · Plats à retenir (Rows) · Carte (rubriques repliables) · Salle (4 planches, mono) · Horaires et adresse (Schedule) · Réservation et dernière photo · Pied.
- **Material** : real : adresse, téléphone, horaires, prix, plats ; pictures : 5 photos client ; absent : avis, presse, photos de plats, histoire.
- **Comp** : c1 retenu (comp.md). **Sweep** : phase 3.

## Approche
Macrostructure 08 one-page, empreinte Heading|Body|Divider|Button|Image|Reveal. Posture : Counter (réservation en nav et hero), calme, aucun pattern de scroll. Dérogations : carrousel d'avis vide supprimé (dropped) ; `vh` remplacés par `dvh` ; formulaire `data-endpoint=""` (70) ; iframe Google remplacée par un lien (dropped) ; Switcher Midi/Menus au lieu de midi/soir (aucun horaire de menu connu). Test miroir : un voisin Darkroom aurait un bar à vin ; ici la combinaison lunch géant + planches monochromes + signal rouge de marque ne se retrouve pas.

## Thème
Tokens dans `src/styles/tokens.css` (Darkroom, colourway red). Polices Sofia Sans Extra Condensed 200/400 et Barlow 300/400, locales. Hero en couleur (réponse : le rouge des lanternes est le signal) ; autres photos en monochrome par le thème.

## Composants
- **Carte** : rubriques `<details>` (Index) ; Rows n° (col. 1), nom, prix tabulaire à droite ; deux colonnes en bureau ; aucune tuile ni bordure+ombre.
- **Menus** : Switcher `role=tablist`, les deux panneaux visibles sans script.
- **Horaires** : Schedule `<dl>` + `<time>`, midi du mardi en `--color-muted` (non barré), jour courant par étape de surface (`is-now`, script phase 2).
- **Pied** : statement (nom 200 géant, adresse, horaires, téléphone, Facebook, crédits) puis `<KywFooter>`.
- **Photo** : `<figure><div data-slot data-alt><img width height></div><figcaption>`, hero `fetchpriority="high"`, autres lazy.

## Sur-utilisation
- [x] 1. Hallmark SKILL.md et references lus · preuve : stamp page.css:1-6
- [x] 2. deal/draw/scaffold via journal partagé · preuve : .logs/legacy-deal.log, legacy-draw.log
- [x] 3. sloplint --render sur le build · preuve : 0 FAIL, 0 REFLEX (.logs/legacy-sloplint.log)
- [x] 4. comps c1/c2 capturées avant build · preuve : .hallmark/comps/c1.png, c2.png
- [ ] 5. revue finish : phase 3 (hero-review traitée en phase 2, voir ci-dessous)
- [x] hero-review (self, pas d'outil Agent) : fix · 4 findings · 4 resolved (menu en capitales, accent en display, sloplint F6 chiffres tabulaires, 9 € sous la ligne de flottaison à 800) · preuve : .logs/pda2-sloplint2.log (0 FAIL)
- [x] comp : 2 built, no key · c1 chosen · reproduced (checked at 1280x800). Masse : titre plus petit que la comp (max-width 8ch retenu), photo colonne 7 à 12 identique ; Intervalle : gouttière 32 px identique ; Entrée : photo en reveal, titre statique. Plus grand écart : titre (434 px de large contre ~560 en comp), gardé pour ne pas replier « Parfums » à 320.
- [x] 2. Pas de `transition: all`, transitions listées transform/opacity/couleurs · preuve : src/styles/page.css (.btn, .site-header, [data-reveal])
- [x] 6. `:focus-visible` partout (global base.css:6 + .btn, .tab, summary, champs en outline inset) · preuve : page.css .btn:focus-visible, .champ :focus-visible
- [x] 7. Fallback reduced motion sur chaque animation ; contenu visible sans script (27, 62) · preuve : page.css bloc « Phase 2 » ; test sans JS : reveal opacité 1, deux panneaux visibles, bouton Menu masqué
- [x] 17. Hero en `dvh` (6a) · preuve : page.css .hero__in, .hero__photo [data-slot] (54dvh)
- [x] 19. Un seul sticky (barre, z-sticky-nav), scroll-padding-top 96 px (56) · preuve : base.css:3, page.css .site-header
- [x] 20. Radios-onglets : non applicable, Switcher en boutons `role=tab` + flèches, deux panneaux visibles sans script (53)
- [x] 21. Vidéo de fond : aucune (28a, 28b non applicable)
- [x] 22. Reveal sous `.js` seulement, une recette (hero, planches, photo de table) · preuve : page.css `.js [data-reveal]`, Interactions.astro
- [x] 23. États d'input : repos, hover, focus (outline inset 3 px), invalide (aria-invalid + « Erreur : » + outline), disabled (opacité, pointillé, curseur) · preuve : page.css .champ
- [x] 24. Tooltip et auto-rotation : aucun (17, 18 non applicable)
- [x] 29. Aucun faux envoi : « Rien n’a été envoyé : ce formulaire n’est pas encore relié » (70) · preuve : Interactions.astro, test navigateur
- [x] 30. Aucun SVG ni canvas décoratif (33)
- [x] 48. Hover un signal, sous `(hover: hover)`, pas de rebond, pas de toast · preuve : page.css
- [x] 49. `:active` et `:disabled` ; contrôles 48 px (26b, 39b) · preuve : page.css .btn:active, .champ input
- [x] 56. Un primaire rempli par recette (hero, formulaire) ; « Réserver » de la nav en contour pour ne pas doubler le primaire du hero (F4) · preuve : Nav.astro
- [x] 58. Une recette de conteneur, aucun pattern de scroll (F8)
- [x] 63. `::selection`, `caret-color`, `scrollbar-color` · preuve : base.css:3-5
- [x] 72. Responsive : 60rem et 40rem, `(hover: hover)`, `(pointer: coarse)`, horaires restackés, `overflow-x: clip` html et body, 0 débordement à 320, 375, 1280 · preuve : test Playwright .logs/pda2-s.log
- Nav : barre rétractable (descend : se retire, remonte ou focus clavier : revient), forme « banner over a retracting bar » ; sous 60rem, Réserver + Menu (`<dialog>` modal, Échap, focus rendu au bouton).
