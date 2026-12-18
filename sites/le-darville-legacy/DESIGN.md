# DESIGN · Le D'Arville · variante legacy

Phase 1 (commit 9ae38074) n'avait pas laissé de DESIGN.md : ce fichier le reconstitue depuis l'en-tête de `src/styles/page.css` et y ajoute la phase 2.

## Picks
- Thème Hedgerow (deal 2/3, seed `restaurant-namur-gastronomic-modern-c039·5363ce21·2026-12-18·r0`), genre editorial, mode redesign full.
- Forme : Catalogue (draw 039bb9) ; hero Stage (texte colonnes 1-5, façade en colonnes 6-12) ; nav : banner bar (marque à gauche, sept liens, pilule « Réserver » collante).
- Posture : drenched ; Material : vert forêt profond, crème, chartreuse ; Prata + Manrope ; photos du client, ton bas (sat -10, contraste +8, expo -8).
- Signature : la façade en vigne vierge à côté du titre.
- Caractère de motion (Hedgerow § Motion) : **still**. États seulement, `--dur-short` sur `--ease-out` : le primaire s'éclaircit, le soulignement s'épaissit. Ni croissance, ni dérive, ni reveal au scroll : **le reveal de la phase 2 est donc écarté (`waive`, raison : le thème l'interdit, aucun contenu masqué au repos).**

## Approche, composants (phase 2)
- Bouton : un seul primaire rempli (chartreuse, 44 à 52 px), secondaire cerclé ; hover sous `(hover: hover)`, `:focus-visible` instantané (outline 2 px chartreuse), `:active` (-1 px), `[disabled]` par fond, bordure pointillée et curseur ; labels = verbes (« Réserver une table », « Voir la carte »).
- Nav : une ligne 73 px, sticky `--z-sticky-nav`, `aria-current`, soulignement `box-shadow` (1 px puis 2 px au survol, sans géométrie). Sous 60rem : `<nav popover>` plein écran (bouton Menu, Fermer, Échap, lien « Réserver une table »), sept liens à 56 px. Skip link conservé.
- Réservation : l'original renvoie vers Zenchef (`resto.reservationUrl`) et le téléphone : ces liens SONT la réservation, conservés ; aucun formulaire, donc aucun faux envoi.
- Switcher des menus : `role="tablist"`, flèches, Home, End, tabindex itinérant, panneaux focusables. Sans script : onglets masqués, les trois panneaux s'empilent.
- Mobile : hero en `svh`, gouttière 16 px, nom et prix visibles à 375, cibles 44 px en `(pointer: coarse)`, `overflow-x: clip` sur html et body.
- Surfaces : `::selection`, `caret-color`, `scrollbar-color` posés dans base.css ; aucun SVG ni canvas.

## Comp : reproduction (c1, 1280x800)
- Masse : texte à gauche (5/12), photo 4/3 à droite (7/12), tenu : h1 sur trois lignes et photo ~750 x 560 à 1440.
- Intervalle : 64 px de marge haute, 32 px entre colonnes, hero = un écran (100svh moins la barre) : tenu.
- Entrée : aucune (thème still), la comp n'en avait pas.
- Plus grand écart : la comp ne portait pas de barre ; la barre de 73 px est comptée dans le hero. Stamp : `comp: 2 built, no key · c1 chosen · reproduced (checked at 1440x900)`.

## Hero review (self, pas d'outil Agent en session)
`sloplint --render --stage hero` : 1 FAIL 44d (1920) et 1 REFLEX 44c (1440) au premier passage (barre de 117 px à cause d'un `display` écrasé sur `.menu-book`, puis 1 px de dépassement) ; après correction 0 FAIL, 0 REFLEX, 1 NOTE (58, 85 mots sur l'écran à y=4550, hors hero). Lecture contre `themes/hedgerow.jpg` : même registre (serif crème sur vert, une pilule chartreuse, filets). Verdict `self` : ship · 2 findings · 2 resolved.

## Sur-utilisation (phase 2)
- [x] 2. Pas de `transition: all`, aucune animation de géométrie (10a) · preuve : grep `transition: all` vide ; page.css transitions sur couleur, box-shadow, transform.
- [x] 6. `:focus-visible` partout, instantané, 3:1 (26a, 15) · preuve : base.css:6, page.css `.btn:focus-visible`.
- [x] 7. Reduced motion et contenu visible sans script (27, 62) · preuve : base.css `prefers-reduced-motion` ; mesure sans JS : 3 panneaux visibles, nav visible.
- [x] 17. Hero en `svh` (6a) · preuve : page.css `.hero` `calc(100svh - 4.7rem)`.
- [x] 19. Sticky non superposés (56) · preuve : seule `.bar` est sticky.
- [x] 20. Radios-onglets gardés (53) · preuve : onglets `<button>` + script, pas de radios.
- [x] 21. Vidéo de fond (28a, 28b) · sans objet : aucune vidéo.
- [x] 22. Reveal sous `.js` (62) · sans objet : aucun reveal (thème still, `waive`).
- [x] 23. États d'input (39a) · sans objet : aucun champ ; états des boutons faits.
- [x] 24. Tooltip et auto-rotation (17, 18) · sans objet : aucun tooltip, aucune rotation (le slider d'origine est supprimé, ligne `dropped` en phase 1).
- [x] 29. Aucun faux envoi (70) · aucun formulaire, réservation = lien Zenchef.
- [x] 30. SVG décoratifs `aria-hidden` (33) · aucun SVG ; monogramme en `aria-hidden` (Nav.astro).
- [x] 48. Hover : un signal, conteneur, pas sur non-interactif, pas de rebond (11, 12, 16) · preuve : page.css `@media (hover: hover)`, aucune ligne de carte survolée.
- [x] 49. `:active`, `:disabled`, contrôles 44 à 52 px (26b, 39b) · preuve : mesure Playwright, `min-height: 2.75rem`, 0 écart à 1440 et 1024.
- [x] 56. Un primaire rempli (F4) · un `.btn--primary` par écran (bande crème : version inversée).
- [x] 58. Une recette de conteneur ; pilule limitée aux contrôles (F7) ; un pattern de scroll (F8) : aucun.
- [x] 63. `::selection`, `caret-color`, `scrollbar-color` (F16) · base.css:3-4.
- [x] 72. Responsive (60rem, 40rem, capacités, tables restackées, safe-area) · mesure : `scrollWidth = clientWidth` sur 9 pages à 1440, 1024, 768, 375, 320. Safe-area : `.container` en `max(var(--gutter), env(safe-area-inset-*))` + `viewport-fit=cover`.

## Phase 3 (QA)
- Sweep sloplint rendu sur 8 routes : 0 FAIL, 0 REFLEX ouvert, 8 WAIVED (44c sur 5 pages de lecture, 83 sur Photos), 4 WARN 77 (pages courtes, assumé), notes 58 (80 à 130 mots, listes de carte).
- Corrigé : lien « Mentions légales et vie privée » coupé à 1024 (grille du pied rééquilibrée entre 60 et 80rem, nowrap) ; écarts entre sections portés à 120 px (`.sec--tight` 60 px) ; `.pagehead` 96/64 px.
- Waivers en tête de `page.css` : 44c (pages de lecture, la tête s'arrête à 376-464 px) et 83 (la galerie est l'objet de la page).
- [x] 16. sloplint --render : 0 FAIL, 0 REFLEX ouvert · preuve : .logs/ld3-sloplint4.log (le seul FAIL est une URL `404.html` inexistante sous le serveur de dev, hors sujet).
- [x] 4. Pas de débordement horizontal · preuve : mesure Playwright 1024, 768, 375 sur accueil, carte et 404 : 0 px.
- [x] 8. Rien d'inventé · preuve : quatre slots `.fill` (`data-placeholder`), listés au RAPPORT.
- Gates jugées sur les planches de l'agent captures (accueil, carte) : 6b, 9, 29, 54, 63, 66 conformes ; 23 (accent chartreuse < 5 %) conforme ; 8 et 32 non comparées au journal partagé, voir RAPPORT.
