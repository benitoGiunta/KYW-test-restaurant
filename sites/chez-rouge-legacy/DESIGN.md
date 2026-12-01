**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** : full (contenu et wiring gardés, système et composition neufs).
- **Before** : Squarespace, 3 pages (accueil, menu, presse), fond blanc, typo monospace condensée, logo manuscrit rouge, widget Zenchef flottant. Voir AUDIT.md.
- **Keeps** : routes `/`, `/menu`, `/presse` ; carte complète avec prix ; adresse, téléphone, e-mail, Instagram ; lien de réservation Zenchef (chezrouge.be) ; dessin de façade, logo, scan Le Vif ; ton de bistrot.
- **Files** : `src/layouts/Base.astro`, `src/components/{Nav,Close}.astro`, `src/pages/{index,menu,presse,404}.astro`, `src/data/site.ts`, `src/styles/{tokens,base,page}.css`.
- **Shape** : Narrative Workflow, multi-pages, posture calme. Macrostructure d'origine : minimaliste centrée type 08 (une colonne, titres mono, dessin) ; empreinte `Heading|Body|Divider|Button|Image`.
- **Theme** : Ink (dealt 3/3, seed `restaurant-namur-bistro-neighbourhood-e362·d2a95e4e·2026-12-01·r0`). Papier blanc, noir sans teinte, un seul accent. Écartés : Vellum (blackletter et parchemin, trop patrimonial pour un bistrot de 2026) ; Spore (sombre, rose huître, contredit le fond blanc et le rouge du client).
- **Chrome** : masthead (liens à gauche, logo au centre comme l'original, Réserver et Instagram à droite).
- **Hero** : Counter (adresse, téléphone, bouton réserver en rangées) à gauche, dessin de façade à droite.
- **Signature** : rangées mono (IBM Plex Mono) sur filet noir, prix à droite en `tabular-nums`, un seul rouge.
- **Sections** : hero, énoncé (citation Moustique), bande photo plein cadre sans titre, trois plats phares (Rows), presse (index), clôture lettre (horaires, adresse, réservation).
- **Material** : dessins du client (façade, logo), une photographie d'ambiance de remplacement.
- **Comp** : 2 comps, c1 choisi (texte à gauche 7/5, dessin à droite).
- **Sweep** : phase 3.

## Approche conservée
Multi-pages comme l'original, posture calme et centrée remplacée par une grille éditoriale mais sans chorégraphie. Dérogations : widget Zenchef flottant remplacé par bouton + barre sticky mobile (même URL) ; `waive 8` (séquence hero, bloc, rangées, presse, clôture gardée, composition neuve). Test miroir : un voisin avec « bistrot, Ink, blanc » n'aurait pas le compteur mono ni le rouge tiré du logo client ; décision changée par rapport au défaut Ink : teal remplacé par `#D5392C`, lu dans `photos/05-logo.jpg` (jamais de mémoire).
Écarts au tirage `da5d4e` : horaires dans la clôture seulement (gate 69, dits une fois et à la fin) au lieu d'une section après le hero ; carte en Switcher par rubrique (À partager, Entrées, Plats, Desserts, comme l'original) au lieu de midi/soir, avec les prix réels ; photo de salle de remplacement faute de photo cliente.

## Thème (`tokens.css`)
Papier `oklch(99.5% 0.003 100)`, encre `oklch(16% 0 0)`, accent `#D5392C` (4,7:1 sur le papier). Epilogue 700 (titres, tracking -0.04em) et 400 ; IBM Plex Mono pour prix, horaires, étiquettes. Échelle de `tokens.css`. Gouttière 48 px.

## Composants
- **Carte** : Rows (titre, détail, prix à droite), Switcher `role="tablist"` (premier panneau visible sans script, tous visibles sans JS). Ni tuiles ni carte dans carte. Phase 1 : script de bascule minimal.
- **Horaires** : Schedule en `<dl>`, `<time>`, jour fermé en `--color-muted` non barré, dits une fois, en clôture. Heures du bar inconnues : un `.fill` listé.
- **Pied** : letter close (statement, horaires, adresse, crédit photo `data-credits`), puis KywFooter.
- **Photo** : `<figure data-slot data-alt data-placeholder>`, width/height, lazy sous le hero ; hero `fetchpriority="high"`.
- **Nav, bouton, formulaire, reveal** : base en phase 1, finition en phase 2.

## Sur-utilisation
- [x] 1. Audit Hallmark lu et consigné · preuve : AUDIT.md
- [x] 2. Deal, draw, scaffold, stamp · preuve : src/styles/page.css:1-4, .hallmark/log.json
- [x] 3. Deux comps, un choisi · preuve : comp.md
- [x] 4. Couleur de marque lue dans les fichiers du client · preuve : photos/05-logo.jpg (213, 57, 44), tokens.css
- [x] 5. Photos : celles du client d'abord, une seule photo libre créditée · preuve : src/components/Close.astro (data-credits)
- [x] 6. Typographie française, aucun tiret cadratin · preuve : contrôle python sur src/
- [x] 7. sloplint rendu sur le site servi (`--render --stage hero --url`) · preuve : .logs/cr-leg-hero.log, 1 FAIL 34 faux positif (overflow-x: clip porté par base.css via @import, mesuré : scrollWidth <= clientWidth à 320, 375, 768, 1024, 1440 sur les 4 routes), 0 REFLEX

## Phase 2 (interactions, états, responsive)
- [x] 2. Pas de `transition: all` ni d'animation de géométrie (10a) · preuve : page.css, `.btn`, `.mast__nav a::after`, `[data-reveal]` (transform et opacity seulement)
- [x] 6. `:focus-visible` partout, instantané, 3:1 (26a, 15) · preuve : page.css `a:not(.btn):focus-visible`, `.btn:focus-visible` (encre, pas rouge sur rouge)
- [x] 7. Fallback reduced motion sur chaque animation, contenu visible sans script (27, 62) · preuve : base.css `prefers-reduced-motion`, page.css `.js [data-reveal]` ; mesuré : opacité 1 en reduce et sans JS, 4 panneaux de carte visibles sans JS
- [x] 17. Hero en `svh` (6a) · preuve : page.css `.hero { min-height: calc(100svh - 72px) }`
- [x] 19. Sticky non superposés (56) · preuve : masthead `top: 0` à `--z-sticky-nav` (300), barre de réservation `bottom: 0` à `--z-sticky` (200), `scroll-padding-top` 72 / 64 px
- [ ] 20. Radios-onglets (53) · sans objet : onglets `role="tablist"` en JS, panneaux tous visibles sans script
- [ ] 21. Vidéo de fond (28) · sans objet : aucune vidéo
- [x] 22. Reveal sous `.js` seulement (62) · preuve : page.css `.js [data-reveal]`, classe posée par le script du head
- [ ] 23. États d'input (39a) · sans objet : pas de formulaire, la réservation est le lien Zenchef (chezrouge.be) conservé ; `.btn:disabled` / `[aria-disabled]` défini par trois canaux (fond, bordure pointillée, curseur)
- [ ] 24. Tooltip, auto-rotation (17, 18) · sans objet : aucun tooltip ni boucle
- [ ] 29. Aucun faux envoi (70) · sans objet : aucun formulaire
- [x] 30. SVG décoratifs `aria-hidden` (33) · preuve : aucun svg inline (logo en `<img alt="">`)
- [x] 48. Hover : un signal, conteneur, pas de rebond, pas de toast (11, 12, 16) · preuve : voile encre qui monte (`.btn::before`), trait rouge qui se trace (`.mast__nav a::after`), le tout sous `@media (hover: hover)` ; aucun hover sur les rangées de carte (non interactives)
- [x] 49. `:active`, `:disabled`, contrôles 44 à 52 px (26b, 39b) · preuve : `.btn` 48, `.btn--s` 44, liens du menu 56, onglets 44, `(pointer: coarse)` ; mesuré à 375 : seul le lien « Réalisé par » du paquet footer est à 24 px (non modifiable)
- [x] 56. Un primaire rempli (F4) · preuve : Réserver du header en contour (`.btn--s`), « Réserver une table » rempli au bureau ; au téléphone la barre sticky est le seul rempli, hero et clôture passent en contour
- [x] 58. Une recette de conteneur, un pattern de scroll (F7, F8) · preuve : un seul reveal (fondu + 14 px), pas de chorégraphie scroll (original statique)
- [x] 63. `::selection`, `caret-color`, `scrollbar-color` (F16) · preuve : base.css:4-6
- [x] 72. Responsive (breakpoints 60rem et 40rem, capacités, tables restackées, safe-area) · preuve : page.css fin, base.css `.container` (env(safe-area-inset-*)), aucun débordement mesuré aux 5 largeurs
- [x] 67. Étiquettes en casse de phrase, non trackées · preuve : sloplint 0 FAIL 67 (nav, étiquettes, boutons passés de majuscules mono à la casse de phrase)
- Nav : stamp `nav: masthead, popover sous 60rem (Menu / Fermer, Échap ferme, liens 56 px)`. Hero review : `hero-review: self · pas d'outil Agent en session · sloplint --stage hero 0 REFLEX, 4 captures lues (1440, 375) · 3 findings (nav popover visible au bureau, trois boutons remplis au téléphone, hero dépasse le pli) · 3 resolved`.
