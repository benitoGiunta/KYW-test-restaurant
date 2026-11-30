# DESIGN.md · The Royal Snail, variante legacy

**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full (contenu et liens gardés, système et composition neufs)
- **Before** · `.hallmark/before.txt`, `before.json` (6 pages rendues du site WordPress/Elementor d'hôtel)
- **Keeps** · les 7 routes (accueil, nos chambres, wellness, séminaire, la table, contact, emploi), les liens externes (Cubilis, PDF wellness, Cavo, Wine&More, réseaux, emploi), `tel:` et `mailto:`
- **Files** · `src/layouts/Base.astro`, `src/components/*`, `src/pages/*`, `src/styles/{tokens,base,page}.css`, `src/data/{site.ts,carte.json}`
- **Shape** · Multipage house site (annuaire d'hôtel : une maison, quatre portes) ; draw 5ac8d0 (Marquee Hero, Index, masthead, colophon block, barre de réservation collante)
- **Theme** · Atelier, dealt 2/3 (seed `restaurant-namur-hotel-restaurant-a3f2·7812cee0·2026-11-30·r0`). Écartés : Vellum (blackletter, l'hôtel n'a ni cave ni registre gothique), Spore (sombre et bougies : le site d'origine est clair et aéré, la moitié des photos sont lumineuses).
- **Motion** · calm : un reveal (fondu et 10 px sur 500 ms, une fois), aucun autre mouvement
- **Chrome** · nav : masthead (nom en Sentient, téléphone, liens, bouton de réservation) · footer : colophon block
- **Hero** · Poster sur `/` (terrasse et piscine en plein cadre, carte de papier en bas à gauche), Banner sur les pages intérieures, Index sur `/la-table-du-royal-snail` (la carte s'ouvre : sommaire numéroté à droite)
- **Signature** · la terrasse en bois et la piscine en plein cadre, avec la carte de papier (stock) posée comme une fiche de maison
- **Sections** · Hero · Statement (la table) · Portes (index ruled) · Menus (deux cartes + rangées) · Horaires, adresse et réservation · Pied
- **Material** · real : adresse, téléphone, horaires, carte (19 plats), deux menus, huit chambres avec m² et prix, forfaits séminaire, wellness (PDF), 12 photos du client · pictures : photos client, aucune photo de plat · absent : avis, métriques, logos
- **Comp** · 2 comps du premier écran (`.hallmark/comps/c1.html` image-led, `c2.html` type-led), c1 retenu
- **Sweep** · phase 3

## Approche

Le site d'origine est un site d'hôtel : le restaurant n'y occupe qu'une page. Macrostructure gardée : annuaire multipage, première porte sur l'accueil immersif. Posture : calme (le slider auto devient une seule photo, dérogation 18), pas de chorégraphie de scroll. Test miroir : un autre hôtel avec le même site n'aurait pas la table en bouton principal, la barre de réservation collante et la carte posée en Index ; ce choix est celui du job (réserver la table).

Dérogations : slider Swiper (3 vues) devenu une photo ; `vh` en `dvh` (6a) ; gabarit hero, portes, CTA : séquence gardée, composition neuve (`waive 8`) ; langues FR/NL/EN réduites au français (traductions à refaire hors maquette).

## Thème

Atelier : papier limé (`--color-paper`), encre brun profond, Sentient 300 pour les titres, Hanken Grotesk pour la lecture, un seul signal ardoise (`--color-accent`). Choisi parce que le site d'origine est clair, avec des titres serif (Cormorant) et un registre d'hôtel ; la matière du thème (carte de papier, filets) donne une maison plutôt qu'une brochure. Tokens : `src/styles/tokens.css`.

## Composants

- **Nav** : masthead, nom à gauche, téléphone à droite, liens et bouton de réservation sous un filet ; liens défilants sur mobile (phase 2 : menu).
- **BookBar** : barre collante basse, la table en premier (Sentient), téléphone, chambre via Cubilis.
- **Hero** : Poster (accueil), Banner (`PageHead`), Index (table). `<h1>` de sept mots ou moins, une phrase, un ou deux liens.
- **Carte** : Rows (nom col. 1 à 5, description, prix à droite `tabular-nums`), sommaire Index à droite du hero ; jamais de tuiles ni de carte dans une carte ; filets sans ombre (F24) ; nom et prix visibles au téléphone (F25).
- **Menus** : deux cartes de papier (`stock`), prix en Sentient.
- **Horaires** : Schedule en `<dl>`, `<time>`, jour fermé en `--color-muted`, jamais barré ; dits une fois par page, en fin ; dimanche marqué `data-placeholder` (à confirmer).
- **Pied** : colophon block (nom, adresse, téléphone, courriel, liens réels, crédit des photos), puis `KywFooter`.
- **Photo** : `<figure data-slot data-alt>`, `width`/`height`, `srcset` 800/1600, hero `fetchpriority="high"`, autres `lazy`.

## Sur-utilisation

- [x] 1. Audit `sloplint --before` du site d'origine · preuve : `.hallmark/before.txt` (531 FAIL, 194 REFLEX), AUDIT.md
- [x] 2. Deal puis draw contre le journal partagé · preuve : `.logs/rs-deal.log`, `.logs/rs-draw.log`, stamp `src/styles/page.css:1`
- [x] 3. Scaffold du thème, stamp en ligne 1 · preuve : `src/styles/page.css:1-3`
- [x] 4. DESIGN.md écrit depuis `tokens.css` · preuve : ce fichier
- [x] 5. Comp avant build, deux variantes sur un axe (image-led / type-led) · preuve : `.hallmark/comps/c1.html`, `c2.html`, comp.md
- [x] 6. Photos du client uniquement, WebP, `width`/`height` · preuve : `public/photos/`, `src/components/Photo.astro`
- [x] 7. Aucune donnée inventée (avis, métriques, histoire) · preuve : `src/data/site.ts` et `carte.json` copiés de `donnees.json`
- [x] 8. Pied KYW, noindex, mention sur chaque page · preuve : grep des 7 pages de `dist/royal-snail/legacy/`
- [x] 9. sloplint `--render --stage hero` sur serveur de dev · preuve : `.logs/rs-sloplint3.log` (0 REFLEX ; FAIL 34 sur Base.astro = faux positif connu, `scrollWidth` = largeur de fenêtre sur 6 pages à 375 et 1280, `.logs/rs-check.log` ; NOTE 58 : 108 mots sur l'écran de y=2550, à traiter en phase 3)
- [x] 10. Hero review : pas de sous-agent disponible, auto-notation `self` · preuve : `.hallmark/shots/rs-p2-planche2.png` ; finding 1 (figure avec marge UA de 40 px, photo non pleine largeur) resolved par `.photo { margin: 0 }` ; finding 2 (carte sous la photo, z-index 1 de l'image) resolved par `z-index: var(--z-raised)` ; finding 3 (carte de 377 px au téléphone, recouverte par la barre) resolved (274 px, photo finissant au-dessus de la barre). `hero-review: self · 3 findings · 3 resolved`
- [x] 2. Pas de `transition: all` ni d'animation de géométrie (10a) · preuve : `grep 'transition: all' src/styles` = 0 ; transitions sur `background-color`, `color`, `opacity`, `transform`
- [x] 6. `:focus-visible` partout, instantané (26a, 15) · preuve : `base.css:15` (outline 2px `--color-focus`, sans transition) ; barre sombre `page.css` `.bookbar a:focus-visible` en `--color-paper` ; ligne de la porte `.doors__row:has(a:focus-visible)`
- [x] 7. Fallback reduced motion, contenu visible sans script (27, 62) · preuve : `page.css` fin (`.js [data-reveal]` sous `prefers-reduced-motion` et `print`) ; mesure à 1280 : sans JS 0 élément non opaque, mouvement réduit 0 (`.logs/rs-rm.log`)
- [x] 17. Hero en `dvh`/`svh` (6a) · preuve : `page.css` `.hero--poster .hero__photo` (dvh au bureau, svh au téléphone) ; plus aucun `vh` nu
- [x] 19. Sticky non superposés (56) · preuve : un seul élément fixe, `.bookbar` (`--z-sticky`) ; la masthead n'est pas collante (dérogation : nav sur deux lignes de 110 px, trop haute pour coller) ; le menu Popover est en couche supérieure
- [x] 20. Radios-onglets gardés (53) · sans objet : aucun switcher de carte (la carte est un sommaire d'ancres, tout visible)
- [x] 21. Vidéo de fond (28a, 28b) · sans objet : aucune vidéo
- [x] 22. Reveal sous `.js` seulement (62) · preuve : `.js [data-reveal]` dans `page.css` ; `<script is:inline>` de `Base.astro` pose `.js`
- [x] 23. États d'input (39a) · sans objet : aucun champ. L'original n'avait qu'un formulaire de newsletter (supprimé en phase 1) ; la réservation de la table est le lien externe du site d'origine et le téléphone, conservés tels quels. Aucun faux envoi
- [x] 24. Tooltip et auto-rotation (17, 18) · sans objet : aucun tooltip, aucune rotation (slider supprimé en phase 1)
- [x] 29. Aucun faux envoi (70) · sans objet : aucun formulaire
- [x] 30. SVG décoratifs `aria-hidden` (33) · sans objet : aucun `<svg>` ni `<canvas>` dans `src/` (favicon en fichier)
- [x] 48. Hover : un signal, conteneur, pas de rebond, pas de toast (11, 12, 16) · preuve : `@media (hover: hover)` sur `.btn`, `.link`, nav, `.index a`, `.doors__row` (ligne entière cliquable par lien étiré, fond et soulignement) ; aucun hover sur les lignes de carte ni de chambres
- [x] 49. `:active`, `:disabled`, contrôles 44 à 52 px (26b, 39b) · preuve : `.btn` 52 px, `:active` à 1 px, `[aria-disabled]` ; barre collante et menu 44 px ; liens isolés 44 px sous `(pointer: coarse)` ; aucun libellé replié à 375 (`.logs/rs-check.log`)
- [x] 56. Un primaire rempli (F4) · preuve : `.btn` ardoise-encre rempli, un par zone (carte du hero, fin de page) ; la nav porte `.btn--quiet`, jamais deux remplis côte à côte
- [x] 58. Une recette de conteneur, un pattern de scroll (F7, F8) · preuve : `.stock` pour les cartes de papier, aucune chorégraphie de scroll ; un seul reveal
- [x] 63. `::selection`, `caret-color`, `scrollbar-color` (F16) · preuve : `base.css:12-14`
- [x] 72. Responsive · preuve : breakpoints 60rem et 40rem, `(hover: hover)`, `(pointer: coarse)`, `env(safe-area-inset-*)` sur la barre et le menu, `viewport-fit=cover`, `overflow-x: clip` sur `html, body` ; menu Popover plein écran sous 60rem (Échap ferme, clic sur un lien ferme)
