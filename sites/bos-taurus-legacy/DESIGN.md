**Hallmark · v2.0.0 · variante legacy KYW**
- Redesign : full, one-page conservée (hero, Photos, Carte du moment, Suggestions, Accès) ; Before : `.hallmark/before.txt` (43 FAIL, 12 REFLEX, 10 WARN) ; Keeps : copie d'accueil, carte et prix, horaires, liens (réservation Zenchef, tel, mailto, itinéraire, Instagram, Facebook, bons cadeaux, mentions légales, accessibilité).
- Files : `src/styles/{tokens,base,page}.css`, `src/data/site.ts`, `src/layouts/Base.astro`, `src/components/{Nav,Photo}.astro`, `src/pages/{index,404}.astro`.
- Shape : Catalogue · Theme : Spore, dealt 2/3, seed `restaurant-namur-beef-steakhouse-193a·e02443b7·2026-12-13·r0` (écartés : Vellum, parchemin et gothique, étranger au cuivre et au bois ; Darkroom, noir et blanc, alors que les photos sont chaudes et en couleur) · Chrome : pilule flottante, un CTA rose · Hero : Stage (swap du Poster tiré : sources de 1400 px, interdit plein cadre à 1920) · Signature : le prix au kilo en figure rose sur puits grainé · Sections : énoncé, figure, carte en Rows, étagère à trois colonnes, salle 8+4, horaires, clôture · Material : photographies du client sous lampes, grain sur puits et bandes · Comp : non construit (phases 1 et 2) · hero-review: self · fix · 2 findings · 2 resolved · comp: none built · Sweep : phase 3.
- Draw 25e362 : pris tel quel (Catalogue, pilule, lettre de fin). Refusés : « prochains créneaux en boutons » (aucune disponibilité en donnée) et Switcher midi/soir (service du soir seul).

# Approche
Macrostructure : one-page à sections empilées, empreinte `Heading|Body|Rule|Button|Image|Reveal` conservée (un reveal en phase 2). Posture calme et chaude, une chorégraphie au plus. Dérogations : widget flottant remplacé par pilule Réserver dans la nav ; bandeau cookies plein écran supprimé (aucun traceur dans la variante) ; sélecteur de 12 langues non repris (dropped, à mentionner au RAPPORT). Test miroir : un voisin partirait d'un hero plein cadre ; ici le texte porte le hero et le prix au kilo fait toute la section 3, ce qui change la combinaison.

# Thème
Spore (cellar) : papier brun-noir teinté 60, encre parchemin, un seul rose d'huître `oklch(77% 0.09 30)` pour accent, prix et bouton. Young Serif + Instrument Sans. Tokens lus dans `src/styles/tokens.css`.

# Composants
- **Carte** : Rows, nom en Young Serif colonne 1, prix rose à droite sans tabular-nums (prix à virgule), second nom en italique Instrument Sans, filets de 1 px (F6, F24), nom et prix visibles au téléphone (F25). Pas de tuile ni carte dans carte.
- **Suggestions** : trois colonnes de lignes minces sur bande `paper-2`, autre squelette que la carte.
- **Horaires** : `<dl>` Schedule, jours fermés en `--color-muted`, jour courant lifté d'un cran de surface (script en phase 2, classe `is-today`), dits une fois, à la fin avec adresse et réservation.
- **Pied** : lettre de fin sur bande grainée `paper-3` (titre, deux boutons, liens, crédit photo `data-credits`), puis KywFooter ; aucun « tous droits réservés ».
- **Photo** : `<figure data-slot data-alt>`, `srcset` 800/1400 WebP, `width`/`height`, hero `fetchpriority="high"`, autres `lazy`.

# Sur-utilisation
- [x] 1. Stamp en tête de `page.css` · preuve : `src/styles/page.css:1`
- [x] 2. Gate 19 aucun tiret · preuve : contrôle Python sur `dist/bos-taurus/legacy/index.html`, 0
- [x] 3. noindex et mention KYW · preuve : `Base.astro`, grep de `dist/bos-taurus/legacy/{index,404}.html`
- [x] 4. sloplint `src --genre atmospheric` · preuve : 0 FAIL, 1 WARN 23 (le chiffre du kilo est un prix, seul chiffre rose selon Spore)
- [x] 5. Données non inventées · preuve : `src/data/site.ts` (en-tête) ; note Google 4,7 / 160 omise (sources contradictoires 4,65 / 213)
- [ ] 6. Comp c1/c2 · raison : aucun comp construit (phases 1 et 2, budget) ; stamp `comp: none built`, la reproduction 1280x800 n'a pas d'objet
- [x] 7. Rendu navigateur, mobile 320/360/390 · preuve : `scrollWidth` = `clientWidth` à 320, 360, 390, 768, 1024, 1440 (script Playwright maison) ; sloplint `--render --stage hero` 0 FAIL
- [x] 2. Pas de `transition: all`, pas d'animation de géométrie (10a) · preuve : `page.css` boutons et reveal (`transform`, `opacity`, `background-color`, `color` seulement), grep `transition: all` dans `dist/` : 0
- [x] 6. `:focus-visible` partout, instantané, 3:1 (26a, 15) · preuve : `base.css:11` anneau 2 px `--color-focus` (oklch 86 %) sans transition, décalé de 2 px
- [x] 7. Reduced motion sur chaque animation, contenu visible sans script (27, 62) · preuve : `page.css` § Reveal (`.js [data-reveal]`, bloc `prefers-reduced-motion`), script Playwright : opacité 1 sans JS et sous mouvement réduit
- [x] 17. Hero en `dvh` (6a) · preuve : `page.css` `.hero { min-height: max(34rem, 100dvh) }`
- [x] 19. Sticky non superposés (56) · preuve : pilule `fixed` à `--z-sticky-nav` (300), seul autre sticky `.carte__tete` (`top: 96px`, sans fond) ; `scroll-padding-top` 96 px
- [~] 20. Radios-onglets (53) · sans objet : aucun switcher (une seule carte)
- [~] 21. Vidéo de fond (28a, 28b) · sans objet : aucune vidéo
- [x] 22. Reveal sous `.js` seulement (62) · preuve : `Base.astro` (classe posée dans le head), `page.css` § Reveal
- [~] 23. États d'input (39a) · sans objet : aucun champ ; la réservation reste le lien Zenchef de l'original (`resto.reserver`), conservé tel quel
- [~] 24. Tooltip et auto-rotation (17, 18) · sans objet : aucun tooltip, aucune boucle
- [~] 29. Aucun faux envoi (70) · sans objet : aucun formulaire
- [x] 30. SVG décoratifs `aria-hidden` (33) · preuve : seul le filet est un `span aria-hidden` ; le grain est un fond CSS
- [x] 48. Hover : un signal, conteneur, sans rebond, sans toast (11, 12, 16) · preuve : `page.css` boutons et liens sous `@media (hover: hover)`, easings `--ease-out` seulement ; aucun hover sur ligne de carte ni photo
- [x] 49. `:active`, `:disabled`, contrôles 44 à 52 px (26b, 39b) · preuve : `.btn` min-height 48, nav 44, menu 44, liens du popover 48, `.lien` 44 sous `pointer: coarse`
- [x] 56. Un primaire rempli (F4) · preuve : une seule recette `.btn--primary` (nav, hero, clôture) ; secondaires en contour
- [x] 58. Une recette de conteneur, pilule limitée aux contrôles ; un seul pattern de scroll (F8) · preuve : pilules = nav et boutons ; reveal `IntersectionObserver`, aucune `animation-timeline`
- [x] 63. `::selection`, `caret-color`, `scrollbar-color` (F16) · preuve : `base.css` lignes 6 à 8, plus `accent-color`
- [x] 72. Responsive · preuve : breakpoints 60rem et 40rem, `hover: hover` et `pointer: coarse`, safe-area dans `--gutter` (`base.css`, `page.css` hero et nav), aucune table
- [x] Nav : forme « pilule flottante » (60 px), menu `popover` sous 60rem, ferme au clic sur un lien, `Réserver` dans la nav, skip link premier arrêt de tabulation · preuve : script Playwright (`menu open: true`, fermé après clic, `first tab: skip`)
- [x] Signature : le filet rose se tire sous le prix au kilo (une fois, `transform: scaleX`, 900 ms) · preuve : `page.css` `.kilo__filet`
- [x] Horaires : jour courant (`is-today`, `aria-current="date"`) et ligne d'état dérivée des horaires (fuseau Europe/Bruxelles), sans script la liste reste complète · preuve : `Base.astro` script
- [x] hero-review: `self` (pas d'outil Agent en session d'agent) · fix · 2 findings (FAIL 34 débordement du puits à 375 ; REFLEX 44c texte du hero ancré en bas) · 2 resolved ; WARN 23 conservé (le prix en rose est la signature de Spore)
