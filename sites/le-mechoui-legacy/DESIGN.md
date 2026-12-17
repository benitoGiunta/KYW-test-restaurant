**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full : contenu et routes gardés, système et composition neufs
- **Before** · page de commande Takeaway.com au domaine du restaurant (menu, avis, contact, mentions), 176 FAIL, 27 REFLEX (`.hallmark/before.txt`)
- **Keeps** · menu en page d'accueil, routes Menu, Avis, Contact, Mentions légales, lien de commande vers le-mechoui.be, avis Takeaway mot pour mot
- **Files** · `src/layouts/Base.astro`, `src/components/{Nav,Carte,Pied}.astro`, `src/pages/*`, `src/styles/page.css`, `src/data/{site.ts,carte.json}`
- **Shape** · Index-First (macrostructure d'origine gardée), tirage 9458ec : Marquee Hero écarté (aucune photo du restaurant, rien à défiler), Counter, nav edge-aligned et footer mast pris
- **Theme** · Ink, dealt 3/3 (seed restaurant-namur-moroccan-grill-92c7·d9d6b663·2026-12-17·r0) · écartés : Vellum (gothique, contresens pour une cuisine marocaine), Atelier (parfumerie et couture, matière étrangère au grill)
- **Chrome** · nav edge-aligned : nom à gauche, Menu, Avis, Contact, bouton Commander · footer mast : nom en grand, liens, adresse et téléphone, crédit photo
- **Hero** · Counter : titre, une phrase, Commander en ligne et Voir la carte ; à droite le comptoir, les prix « dès » de cinq catégories, calculés depuis la carte
- **Signature** · la liste de prix posée comme un comptoir dans le premier écran
- **Sections** · Hero (comptoir) · La carte (Switcher par catégorie) · Énoncé et photo · Avis (figures + citations) · Venir (adresse, téléphone, horaires à confirmer, commande) · Footer
- **Material** · real : carte de 59 plats, adresse, téléphone, 5/5 sur 752 avis Takeaway · pictures : 1 photo de banque (tajines, Wikimedia) marquée placeholder · absent : horaires, e-mail, histoire, équipe, réseaux
- **Comp** · 2 built, no key · c1 chosen (titre à gauche, comptoir à droite : la lecture commence par le nom du lieu)
- **Sweep** · phase 3

## Tokens (depuis `src/styles/tokens.css`)
Papier `oklch(99.5% 0.003 100)`, bande `--color-paper-2`, encre `oklch(16% 0 0)`, teal `oklch(50% 0.095 188)` (proche du vert foncé du client, lu sur la capture), Epilogue 700 sur 400, rayons 12/10, filets 1px.

## Approche
Mêmes routes que l'original (`/` menu, avis, contact, mentions ; slugs français au lieu de review et colofon, dérogation). Posture calme, aucun pattern de scroll. Dérogations : bandeau cookies Takeaway, panier et onglets sticky supprimés (dropped) ; `waive 8` séquence gardée. Test miroir : un voisin avec ce site (menu Takeaway) ferait des tuiles et un bandeau photo ; ici le prix « dès » devient le hero et la carte est en filets, la combinaison diffère.

## Composants
- **Carte** : Rows (nom col. 1 à 5, description 6 à 10, prix à droite `tabular-nums`) ; Switcher par catégorie, `role=tablist`, tous les panneaux visibles sans script, flèches et Home/End au clavier.
- **Horaires** : inconnus, un slot `.fill` dans un `dl` (adresse, téléphone, horaires), dits une fois à la fin de l'accueil et sur Contact.
- **Pied** : mast, `data-credits`, puis KywFooter.
- **Photo** : `<figure data-slot data-alt data-placeholder>`, `width`/`height`, lazy, légende « Photo d'illustration ».
- **Nav** : edge-aligned, une ligne de 68 px (56 sous 40rem), liens « La carte, Avis, Contact » (libellé « La carte » pour ne pas doubler le bouton « Menu »), « Commander » en contour (un seul primaire rempli par page : le bouton du hero). Sous 60rem : `<button popovertarget>` + `<nav popover>` (Popover API, Escape et clic extérieur natifs, ouverture 220 ms opacité et translation), liens de 52 px. Skip link conservé, sticky seule à `--z-sticky-nav`, `scroll-padding-top` = hauteur de nav + 16 px.
- **Boutons** : primaire ink rempli, secondaire bord, nav contour ; 44 à 52 px ; huit états (hover sous `@media (hover: hover)`, `:active` en `translateY(1px)`, `:focus-visible` 2 px teal décalé de 3 px, `:disabled`/`aria-disabled` en trois canaux) ; transitions listées, jamais `all`.
- **Switcher** : onglet actif en teinte teal avec bord ink ; changement de panneau en fondu 220 ms (`panneau-in`, opacité et 6 px) ; un clic sur un prix du comptoir ouvre sa catégorie et défile vers la carte (`scrollIntoView`, `auto` en mouvement réduit) même si l'adresse ne change pas ; la ligne du comptoir de la catégorie affichée passe en teal (`aria-current="true"`).
- **Motion (Ink : « nothing moves but state »)** : aucun reveal, aucun pattern de scroll, aucune boucle ; seuls les états bougent (survol, appui, onglet, menu). Reduced motion : durées ramenées à 0, panneau sans animation, popover sans translation.
- **Formulaire** : aucun (l'original n'en avait pas ; la commande est le lien Takeaway.com, conservé tel quel).
- **Mobile** : gouttière 16 px, hero en `dvh` (min-height `100dvh - nav` au bureau, libre sous 60rem), boutons du hero pleine largeur sous 40rem, onglets en pilules qui passent à la ligne, lignes de carte nom et prix sur une ligne puis description, cibles 44 px sous `(pointer: coarse)`.
- **Hero review** : `hero-review: self · ship · 0 findings` (pas d'outil Agent en session : auto-notation). sloplint hero : REFLEX 79 (202 puis 213 px de vide sous le contenu) résolu en passant le hero à la hauteur de l'écran et en grandissant le titre (6,25 rem max) et les lignes du comptoir ; REFLEX 22 (neutres sans chroma) résolu (chroma 0,006, teinte 100).
- **Comp** : Masse : titre à gauche, comptoir à droite, hauteur comparable (lu à 1280x800 contre `c1.png`). Intervalle : filets 1 px, lignes de comptoir de 28 px de padding contre 24 dans la comp. Entrée : le titre en haut à gauche, le comptoir aligné sur la ligne de base de sa première ligne, comme la comp. Plus grand écart : la comp ne montrait que 3 lignes et le build en rend 5 ; gardé (les cinq catégories de la carte). `comp: 2 built, no key · c1 chosen · reproduced (checked at 1280x800)`.

## Sur-utilisation
- [x] 1. Le Floor lu en entier · preuve : SKILL.md § The Floor
- [x] 2. Audit avant refonte · preuve : AUDIT.md, `.hallmark/before.txt`
- [x] 3. Deal, draw, scaffold, stamp · preuve : `src/styles/page.css:1-3`
- [x] 4. Deux comps avant build · preuve : `.hallmark/comps/c1.png`, `c2.png`, comp.md
- [x] 5. Aucune couleur ni police hors tokens · preuve : grep `#`/`rgb(` = 0 dans page.css
- [x] 6. Photo du client prioritaire : aucune photo du restaurant, stand-in marqué placeholder · preuve : `src/data/site.ts` photos
- [ ] 7. sloplint --render : la passe statique signale 26a/34 (feuille externe au HTML) ; à relancer avec --url en phase 3
- [x] 2. Pas de `transition: all` ni d'animation de géométrie (10a) · preuve : `grep "transition: all" page.css` = 0 ; animations en opacité/transform seulement
- [x] 6. `:focus-visible` partout, instantané, 3:1 (26a, 15) · preuve : `base.css:11`, `page.css` § Phase 2 (offset 3 px), teal 50 % L sur papier
- [x] 7. Fallback reduced motion et contenu visible sans script (27, 62) · preuve : `page.css` dernière ligne `prefers-reduced-motion`, test sans JS : 7 panneaux visibles, onglets masqués
- [x] 17. Hero en `dvh` (6a) · preuve : `page.css` `.hero` min-height `100dvh - var(--nav-h)`
- [x] 19. Sticky non superposés (56) · preuve : seule `.nav` est sticky, `--z-sticky-nav`
- [x] 20. Radios-onglets gardés (53) : n/a, onglets en boutons `role=tab` sans position absolue ; tous les panneaux visibles sans script
- [x] 21. Vidéo de fond (28a, 28b) : n/a, aucune vidéo
- [x] 22. Reveal sous `.js` seulement (62) : n/a, aucun reveal (Ink : rien ne bouge que l'état)
- [x] 23. États d'input (39a) : n/a, aucun champ ; états des boutons posés
- [x] 24. Tooltip et auto-rotation (17, 18) : n/a, aucun
- [x] 29. Aucun faux envoi (70) : n/a, aucun formulaire ; commande = lien externe
- [x] 30. SVG décoratifs `aria-hidden` (33) · preuve : `Nav.astro` icône du menu
- [x] 48. Hover : un signal, conteneur, pas de rebond, pas de toast (11, 12, 16) · preuve : `page.css` bloc `@media (hover: hover)`
- [x] 49. `:active`, `:disabled`, contrôles 44 à 52 px (26b, 39b) · preuve : `.btn` 48/52, `.btn--nav` 44, onglets 44, marque 44
- [x] 56. Un primaire rempli (F4) · preuve : nav en contour ; WARN F4 sur l'onglet actif écarté par `dismissed F4` (teinte, pas un primaire)
- [x] 58. Une recette de conteneur, pilule limitée aux contrôles (F7) ; aucun pattern de scroll (F8) · preuve : pilules = onglets seulement
- [x] 63. `::selection`, `caret-color`, `scrollbar-color` (F16) · preuve : `base.css:7-9`
- [x] 72. Responsive (breakpoints rem 60 et 40, capacités hover/coarse, dvh) · preuve : scrollWidth 375/375 et 1280/1280, nav 57 px à 375
- [ ] 7 (phase 1). sloplint --render --url : reste FAIL 34 (faux positif connu : base.css importée par page.css, preuve scrollWidth = clientWidth à 375 et 1280, `html, body { overflow-x: clip }` aussi posé dans page.css)
