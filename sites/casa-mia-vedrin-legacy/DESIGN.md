**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full (contenu et wiring gardés, système et composition changés)
- **Before** · `.hallmark/before.txt`, `before.json`, captures dans `.hallmark/site-actuel/.hallmark/before/` : 6 FAIL, 1 REFLEX, 2 WARN (page vide, débordement, focus)
- **Keeps** · une seule page ; photo de salle en ouverture ; « Casa Mia à Vedrin », « Pizzeria » ; liens FR/NL vers la-carte.be (pied de page) ; fond sombre et accent orange ; calme, aucune animation
- **Files** · `src/styles/{tokens,base,page}.css`, `src/layouts/Base.astro`, `src/components/*`, `src/pages/{index,404}.astro`, `src/data/{site.ts,carte.json}`
- **Shape** · Photographic (macrostructure 08), swap du tirage « Narrative Workflow » (draw 85e8ca) : il n'y a aucun process à raconter, l'original est une photo seule
- **Theme** · Darkroom (dealt 1/3, seed restaurant-namur-italian-pizzeria-7456·fd754684·2026-12-17·r0). Écartés : Bloom (papier clair, ne garde pas le fond sombre de l'original), Midnight (bleu froid, contredit la brique et l'orange)
- **Chrome** · nav : bandeau d'une ligne (wordmark, trois ancres, « Réserver »), retrait au défilement en phase 2 · pied : statement
- **Hero** · Poster (swap de Ledge : la photo cliente porte l'écran), titre au bas à gauche, phrase et deux actions à droite
- **Signature** · la salle en plein cadre sous un titre en 200 capitales, et le prix d'entrée (pizzas dès 9 €) dans la phrase du hero
- **Sections** · Hero · La carte (Switcher Rows) · La salle (deux photos 7/5) · La maison (Rows sur well) · À table (Rail) · Horaires et adresse (Schedule + lieu) · Pied
- **Material** · real : nom, adresse, téléphone, horaires, 150 lignes de carte (10/10/2023), fournisseur de viande, tiramisu du week-end, 14 photos clientes · pictures : photos clientes seules, aucune photo de bibliothèque · absent : avis, note, équipe, histoire, e-mail affiché, réservation en ligne
- **Comp** · 2 comps, c1 (image-led) choisie, voir `comp.md`
- **Motion** · still (Darkroom) : un reveal (les deux photographies de la salle montent une fois, `--dur-long`), la nav se retire à la descente (transform seul) ; rien d'autre ne bouge
- **Sweep** · phase 3

## Approche
Macrostructure **08 Photographic**, empreinte `Heading light capitals | Body Barlow | Divider hairline | Button outline+amber | Image full-bleed | Reveal none`. Posture : une page, calme, hero Poster. Dérogations : `vh` en `dvh` (6a) ; carte en liste d'un seul tenant (une page de 150 lignes plutôt qu'un renvoi vers l'annuaire) ; photos en couleur (waive 47b : les plats et le mur brique sont la matière). Test miroir : une pizzeria voisine tirerait rarement Darkroom, capitales hairline et carte à filets ; changement assumé : thème de photographe pour une pizzeria, accent orange de l'original gardé comme seul signal.

## Thème
Darkroom, colourway amber : l'original est anthracite et orange. `dealt 1/3, seed …r0`. Tokens dans `src/styles/tokens.css`.

## Composants
- **Carte** : Switcher (`role="tablist"`) Pizzas, Pâtes, Viandes, Entrées, Salades, Desserts, Boissons ; tous les panneaux visibles en liste sans script ; lignes en Rows (nom colonnes 1 à 5, description 6 à 10, prix à droite en chiffres tabulaires), filets, nom et prix visibles à 375. Référence : `layout.md` § 5.5 et 5.14.
- **Horaires** : Schedule en `<dl>`, `<time>`, jours fermés en `--color-muted` sans barré, dits une fois, en fin de page. Jour courant : phase 2.
- **Pied** : statement (une phrase en 200 capitales), liens (Facebook, fiche Google, la-carte.be FR et NL), crédits photo `data-credits`, puis `<KywFooter />`.
- **Photo** : `<div data-slot data-alt data-credits>` avec `width`/`height`, hero `fetchpriority="high"`, autres lazy, légende = un fait.

## Sur-utilisation
- [x] 1. Hallmark audit et sloplint avant · preuve : `.hallmark/before.txt`
- [x] 2. deal / draw / scaffold / stamp · preuve : `src/styles/page.css:1-3`, `.hallmark/log.json`
- [x] 3. Comp avant build · preuve : `comp.md`, `.hallmark/comps/c1.png`
- [x] 4. Floor 1 à 16 sur le source · preuve : sloplint src (1 FAIL 34 faux positif, `overflow-x: clip` porté par `base.css:2`)
- [x] 5. Revue hero : `self` (pas d'outil Agent en session d'agent) · preuve : `.hallmark/shots/localhost-4321-casa-mia-vedrin-legacy-hero-*.png`, `c2-comp-vs-build.png`. Stamp : `hero-review: self ship · 2 findings · 1 resolved · 1 partial` (résolu : photo trop sombre face à la comp, filtre et dégradé du hero revus ; partiel : photo de 800 px étirée en plein cadre, adoucie par le dégradé, à remplacer par le fichier du client)
- [ ] 6b. Capture QA complète : agent « captures »

### Phase 2 (construction-2)
- [x] 2. Pas de `transition: all` ni d'animation de géométrie (10a) · preuve : grep `transition: all` = 0 ; transitions `background-color, color, border-color` (`page.css:.btn`), `transform` (`.nav`), `opacity, transform` (`[data-reveal]`)
- [x] 6. `:focus-visible` partout, instantané, 3:1 (26a, 15) · preuve : `base.css:6` (outline 2 px accent, aucune transition), `.tab:focus-visible` offset interne (pas de rognage dans le défileur), `.rail:focus-visible`
- [x] 7. Reduced motion et contenu sans script (27, 62) · preuve : `page.css` bloc reveal + `base.css` (durées 0,01 ms) ; mesure : sans JS opacité des `[data-reveal]` = 1, 7 panneaux visibles, onglets masqués ; reduced : opacité 1, transform none
- [x] 17. Hero en `dvh` (6a) · preuve : `page.css:.hero` (`min-height: max(560px, calc(100dvh - 73px))`) ; CTA à y = 724 sur 800, 688 sur 740
- [x] 19. Sticky non superposés (56) · preuve : une seule sticky, `.nav` à `--z-sticky-nav`, `scroll-padding-top: 88px` (`base.css:3`)
- [x] 20. Radios-onglets gardés (53) · preuve : onglets `role="tablist"` en JS, tous les panneaux en liste sans script, aucun `position: absolute; top: 0`
- [x] 21. Vidéo de fond (28a, 28b) · sans objet : aucune vidéo
- [x] 22. Reveal sous `.js` seulement (62) · preuve : `page.css` `.js [data-reveal]`, `Base.astro` (IntersectionObserver, repli si absent)
- [ ] 23. États d'input (39a) · sans objet : aucun champ (waive 26b, `tel:` conservé)
- [x] 24. Tooltip et auto-rotation (17, 18) · sans objet : aucun tooltip, aucune boucle
- [ ] 29. Aucun faux envoi (70) · sans objet : aucun formulaire, la réservation est le lien `tel:`
- [x] 30. SVG décoratifs `aria-hidden` (33) · aucun SVG décoratif dans les pages (grain en `background` CSS)
- [x] 48. Hover : un signal, sur le conteneur, pas de rebond, pas de toast (11, 12, 16) · preuve : bloc `@media (hover: hover)` de `page.css`, aucun hover sur les photos, lignes de carte ni rail
- [x] 49. `:active`, `:disabled`, contrôles 44 à 52 px (26b, 39b) · preuve : `.btn:active`, `.tab:active`, `.btn:disabled` défini (tiret, couleur, curseur) ; mesure : aucun `.btn`/`.tab` hors 44 à 52 px
- [x] 56. Un primaire rempli (F4) · une seule recette (ambre plein, texte sombre) ; secondaire en contour ; jamais deux côte à côte (hero : plein puis contour)
- [x] 58. Une recette de conteneur ; un pattern de scroll (F7, F8) · filets et aplats, aucune pilule ; aucun pattern de scroll (still)
- [x] 63. `::selection`, `caret-color`, `scrollbar-color` (F16) · preuve : `base.css:3-5`, `.rail` `scrollbar-color`
- [x] 72. Responsive · preuve : points de rupture 60rem et 40rem, `(hover: hover)` et `(pointer: coarse)`, lignes de carte restackées (nom et prix visibles à 375 : 269 | 285), safe-area dans `.container` et la nav ; scrollWidth = largeur à 320, 375, 768, 1280, 1920
- Nav : forme « banner over a retracting bar » (différente des trois derniers logs : edge-aligned, masthead, floating pill), une ligne de 73 px, « Réserver » dans la nav, menu sous 60rem en `popover` (`#menu-mobile`, se ferme au clic), logo `aria-label`, skip link visible au focus (mesuré : top 16 px).
- Jour courant des horaires : `aria-current="date"` et mention « Aujourd’hui » posés par script (fuseau Europe/Brussels), aucune « ouverture en cours » affirmée.
