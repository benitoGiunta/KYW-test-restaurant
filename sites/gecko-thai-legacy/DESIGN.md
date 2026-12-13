**Hallmark · v2.0.0 · variante legacy KYW**
- Redesign : full, mode kept (routes et wiring conservés)
- Before : `.hallmark/before.txt`, 41 FAIL, 8 REFLEX ; captures `.hallmark/site-actuel/.hallmark/before/`
- Keeps : six routes, cartes par établissement, tel/mailto/commande en ligne/TripAdvisor/Maps, copie du client (Qui sommes-nous, Traiteur, Contact), formulaire de contact
- Files : `src/layouts/Base.astro`, `src/components/*`, `src/pages/*`, `src/data/*`, `src/styles/{tokens,base,page}.css`
- Shape : Index first (13), kept (l'accueil choisit entre deux adresses) ; draw c27b75 proposait Conversational FAQ, hero Stage, nav search-led : échangés contre Index, barre simple, pour garder la macrostructure
- Theme : Werkstatt, dealt 1/3 (seed restaurant-namur-thai-kitchen-20d7·8754fa88·2026-12-13·r0). Écartés : Piste (blanc froid et cobalt, trop clinique pour un traiteur), Hum (papier grainé jaune, trop enfantin)
- Chrome : nav slab (sticky, filet 2 px, cellule « Commander » pleine à droite, menu popover sous 60rem), wordmark Jost, six routes d'origine, action « Commander » ; pied en lettre de clôture
- Hero : Index (cellules Namur et Grez-Doiceau sous la photo)
- Signature : chaque adresse est une cellule primaire (orange Namur, bleu Grez-Doiceau, jaune traiteur)
- Sections : hero, deux adresses, promesse, carte, formats, traiteur, horaires et adresses, pied
- Material : photos du client en couleur (le noir et blanc du thème cacherait le plat) ; cellules plates ; filets carrés
- Comp : c1 (voir comp.md)
- Sweep : phase 3

# Approche
Macrostructure 13 Index first, empreinte `Heading|Body|Divider|Button|Image|Reveal` (Reveal absent en phase 1). Posture : calme, statique, aucune chorégraphie de scroll. Routes gardées : accueil, namur, grez-doiceau, galerie, contact, traiteur, carte-namur, carte-grez-doiceau. Dérogations : fond illustré remplacé par cellules primaires ; « Se connecter » abandonné (boutique Weebly) ; formulaire sans envoi (`data-endpoint=""`, gate 70). Test miroir : un voisin avec le même site aurait un hero Poster plein écran ; ici le hero est un index de deux adresses en couleurs codées, changé pour cela.

# Thème
Werkstatt, putty. Seul écart aux tokens : `--color-accent-2` passe du vermillon au orange lu dans les logos du client (`15-logo-namur.jpg`, pixel 239, 92, 12), texte encre dessus. Orange = Namur, bleu = Grez-Doiceau, jaune = traiteur ; jamais en texte, jamais en teinte. Photos en couleur (écart déclaré au « photo: mono »).

# Composants
- Carte : Rows, numéro col. 1, nom et description, prix à droite en `tabular-nums` ; deux prix étiquetés sur l'accueil ; détail des garnitures sous le plat ; piquant écrit en toutes lettres ; filets 1 px, pas de bordure + ombre.
- Horaires : Schedule en `<dl>` avec `<time>`, jour fermé en `--color-muted`, jamais barré ; jour courant par étape de surface en phase 2.
- Pied : lettre de clôture (« Bon appétit ! », adresses avec logos, e-mail, liens, `data-credits`), puis KywFooter.
- Photo : `<figure>` + `<div data-slot data-alt>`, `width`/`height`, hero `fetchpriority="high"`, autres lazy, légende = ce que montre la photo.
- Formats : trois cellules à chiffres encadrés (aucune couleur : un ensemble de même nature).

# Sur-utilisation
- [x] 1. Hallmark Floor lu et appliqué · preuve : sloplint src --render, 0 FAIL (FAIL 34 d'abord faux positif, règle ajoutée dans Base.astro et page.css)
- [x] 2. Deal/draw/scaffold/stamp · preuve : `src/styles/page.css:1-3`, `.logs/legacy-deal.log`, `legacy-draw.log`
- [x] 3. Audit avant (`--before`) · preuve : `.hallmark/before.txt`
- [x] 4. Comp avant build, deux comps · preuve : `.hallmark/comps/planche.png`
- [x] 5. Render sloplint avec `--url` · preuve : `.logs/legacy-sloplint5.log` (0 FAIL, 2 REFLEX 44c/79 jugés faux : la capture 1440 x 900 montre le hero au bord du pli)
- [x] 6. Revue hero · preuve : `.hallmark/shots/*-hero-*.png`, sloplint `--stage hero` 0 FAIL 0 REFLEX ; auto-notation `self` (pas d'outil Agent) : hero-review: fix · 3 findings · 3 resolved (titre coupé « THAÏLANDAIS/E », 222 px vides sous le hero REFLEX 44c/79, menu en capitales FAIL 67)
- [x] 2. Pas de `transition: all` ni d'animation de géométrie · preuve : `src/styles/page.css` (`.btn`, `.menu-btn`, `.cell-link::after`, `[data-reveal]` : transform et opacity seulement)
- [x] 6. `:focus-visible` partout, instantané, 3:1 · preuve : `base.css` (outline 2 px focus), `.btn:focus-visible`, `.sheet input:focus-visible` (inset), cellules colorées (`page.css` `.cell--* :focus-visible`)
- [x] 7. Reduced motion sur chaque animation, contenu visible sans script · preuve : `base.css:25`, fin de `page.css` (reveal neutralisé, `menu-in` coupé) ; test navigateur : reduced = 0 attribut `data-reveal`, sans JS = nav visible et 0 élément à opacité 0
- [x] 17. Hero en `dvh` · preuve : `page.css` `.hero:has(.frame) { min-height: calc(100dvh - 4rem) }`
- [x] 19. Sticky non superposés · preuve : un seul sticky (`.bar`, `--z-sticky-nav`), `html { scroll-padding-top: 5rem }`
- [x] 20. Radios-onglets gardés · sans objet (aucun switcher de carte : deux pages de carte séparées)
- [x] 21. Vidéo de fond · sans objet (aucune vidéo)
- [x] 22. Reveal sous `.js` seulement · preuve : `Base.astro` (attribut posé par script sur les blocs sous le pli, un seul reveal), `.js [data-reveal]` ; 11 blocs masqués au chargement puis 0 après défilement
- [x] 23. États d'input · preuve : `.sheet input` (bordure constante, ring inset, `aria-invalid` fond `paper-2` + message « Erreur : », `:disabled` opacité + pointillé + curseur), aide `min-height: 1lh`
- [x] 24. Tooltip et auto-rotation · sans objet (aucun)
- [x] 29. Aucun faux envoi · preuve : `contact.astro` (`data-endpoint=""`, `novalidate`, « Rien n’a été envoyé : ce formulaire n’est pas encore relié »), test : formulaire valide, statut conforme
- [x] 30. SVG décoratifs `aria-hidden` · sans objet (aucun SVG en ligne ; flèche en `::after` CSS)
- [x] 48. Hover : un signal, conteneur, pas de rebond, pas de toast · preuve : flèche des cellules (translateX 6 px), soulignement des boutons, tout sous `@media (hover: hover)`
- [x] 49. `:active`, `:disabled`, contrôles 44 à 52 px · preuve : `.btn` (48 px, `translateY(2px)`), `.menu-btn` 48 px, `.site-nav a` 44 px, `.tel` et liens 44 px (`pointer: coarse`)
- [x] 56. Un primaire rempli (F4) · preuve : recette unique `.btn--primary` (encre pleine, inversée sur fond encre)
- [x] 58. Une recette de conteneur, un pattern de scroll · preuve : cellules et filets carrés, pas de pilule ; reveal seul, aucune chorégraphie
- [x] 63. `::selection`, `caret-color`, `scrollbar-color` · preuve : `base.css:3-7`
- [x] 72. Responsive · preuve : breakpoints 60rem et 40rem, `(hover: hover)`, `(pointer: coarse)`, `dl` des horaires en une colonne, aucun débordement horizontal sur 6 pages x 375, 768, 1024, 1440 (scrollWidth = clientWidth)
