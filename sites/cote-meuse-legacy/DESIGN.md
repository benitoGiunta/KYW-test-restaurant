**Hallmark · v2.0.0 · variante legacy KYW**
- Redesign : full ; Before : site Wix cotemeuse.com (AUDIT.md) ; Keeps : 7 routes, tél., mailto, réseaux, menu 48 € ; Files : `src/styles/{tokens,base,page}.css`, `src/components/*`, `src/pages/*`
- Shape : Conversational FAQ (draw 63be0b), les questions du client portent l'accueil
- Theme : Solstice (dealt 3/3, seed restaurant-namur-boat-river-c9a4·1d4bbded·2026-11-30·r0) ; écartés : Spore, Vellum
- Chrome : bandeau nav, pied en lettre de clôture ; Hero : Poster ; Signature : chiffres des ponts en Yeseva, filet doré sous chaque question
- Material : photographies du client ; Comp : c1 implémentée, c2 décrite, aucune comp HTML (comp.md) ; Sweep : phase 3

# DESIGN · Côté Meuse, variante legacy

## Approche
Macrostructure d'origine : site Wix multipage, hero photo plein écran (Poster), carte en image. Gardé : sept routes, posture calme, hero photo. Dérogations : texte translucide sur photo remplacé par scrim brun (gates 8, 44) ; carte en image remplacée par du texte ; boutons Wix remplacés par la pilule vermillon + lien souligné.
Test miroir : un voisin avec le même site ne ferait pas de l'accueil une suite de questions-réponses avec numéro et filet doré collant ; décision changée : la FAQ remplace « hero, trois cartes, CTA ».

## Thème
Solstice : le papier crème et le brun de l'original en sont la matière. Écartés : Spore (sombre, contredit la palette claire d'origine) ; Vellum (blackletter, trop ecclésial pour un bateau). Tokens lus dans `src/styles/tokens.css` : papier oklch(94% .03 80), encre oklch(27% .05 50), vermillon oklch(54% .20 24) (primaire, focus, un prix), or oklch(74% .14 75) (filets seulement). Polices : Yeseva One, Archivo, Archivo Narrow (Google Fonts, display=swap).

## Composants
- Carte : Rows en 3 colonnes (entrées, plats, desserts), prix unique 48 € en `tabular-nums` ; plats sans prix (inconnus).
- Horaires : Schedule `<dl>`, jours fermés en `--color-muted` non barrés, dits une fois dans le pied ; une ligne `.fill` « heures à confirmer ».
- Ponts : liste ordonnée de trois lignes, chiffre en Yeseva.
- Pied : letter close, adresse, horaires, traiteur, réseaux, `data-credits`, puis KywFooter.
- Photo : `<figure data-slot data-alt>`, width/height, srcset 640/1280/1920, hero `fetchpriority=high`.
- Nav (phase 2) : bandeau sticky 72 px (`--z-sticky-nav`), la ligne « Restaurant sur le BelRive » s'efface et un filet doré apparaît sous 24 px de défilement (opacity et transform seulement). Réserver en pilule contour vermillon (le plein est réservé au hero et au pied). Sous 70rem : `<nav popover>` ouvert par un bouton « Menu » (Escape et clic extérieur natifs), liens à 52 px. Seuil 70rem et non 60rem : six libellés et le bouton ne tiennent pas sur une ligne à 976 px (mesuré). Sous 30rem la ligne de situation est masquée (BelRive reste dit dans le hero).
- Bouton : huit états (`:active` 1 px, `:disabled`, `aria-busy`), 48 px, `nowrap`, transitions listées (couleurs, transform).
- Formulaires (`Field.astro`, `src/scripts/site.js`) : `novalidate`, `data-endpoint=""`, label au-dessus, placeholder = format, aide `min-height: 1lh`, validation au blur puis à l'input, `aria-invalid` + `aria-describedby`, bordure constante 1 px, anneau en outline inset ; message « Rien n'a été envoyé : ce formulaire n'est pas encore relié » avec le tél. ou le mailto d'origine ; couverts en `<select>` natif. Sans script, rien n'est caché ; le formulaire n'a plus d'`action` mailto (invention de la phase 1).
- Reveal unique : le filet doré sous chaque question de l'accueil se trace (scaleX, 546 ms, une fois, IntersectionObserver) ; le texte n'est jamais caché ; sans script ou en mouvement réduit le filet est entier. Caractère de motion : calm (thème « Quiet »).

## Sur-utilisation
- [x] 1. deal, draw, scaffold lancés · preuve : .hallmark/log.json, .logs/deal.log, draw.log, scaffold.log
- [x] 2. Stamp en tête de page.css · preuve : src/styles/page.css:1
- [x] 3. Gate 19, aucun tiret cadratin · preuve : contrôle Python sur src et dist
- [x] 4. Pied KYW, noindex, mention sur 8 pages · preuve : grep dist
- [ ] 5. Références Hallmark lues en entier (SKILL.md, redesign.md, gates.md, layout.md, anatomy.md) : non faites, budget ; seuls themes/solstice.md et les sorties de scripts lus. À faire en phase 2.

- [x] 2. Pas de `transition: all` ni d'animation de géométrie (10a) · preuve : grep page.css 0 occurrence ; transform/opacity/couleurs seulement
- [x] 6. `:focus-visible` partout, instantané (26a, 15) · preuve : base.css:7 (outline 2px vermillon, jamais animé) ; champs : page.css `.field … :focus-visible` (inset)
- [x] 7. Reduced motion et contenu sans script (27, 62) · preuve : bloc final de page.css ; test navigateur : `reducedMotion` filet transform none, sans JS filet entier et menu visible
- [x] 17. Hero en `dvh` (6a) · preuve : page.css `.hero` (calc(min(100dvh, 860px) - 72px)) ; sloplint 44b/44d plus ouverts
- [x] 19. Sticky non superposés (56) · preuve : nav 300, `.qa-q` 200 sous le bandeau, top 96 px, scroll-padding 96 px
- [~] 20. Radios-onglets : sans objet, aucun switcher de carte (carte en trois colonnes visibles)
- [~] 21. Vidéo de fond : sans objet, aucune vidéo
- [x] 22. Reveal sous `.js` seulement (62) · preuve : page.css `.js .qa-q[data-reveal]:not(.is-in) h2::after`
- [x] 23. États d'input (39a) · preuve : page.css `.field` : hover, focus inset, invalid (border-color), disabled (fond, pointillé, curseur, label)
- [~] 24. Tooltip et auto-rotation : sans objet, aucun
- [x] 29. Aucun faux envoi (70) · preuve : test navigateur : envoi valide affiche « Rien n'a été envoyé… », URL inchangée
- [x] 30. SVG décoratifs `aria-hidden` (33) · preuve : Nav.astro (icône du bouton Menu)
- [x] 48. Hover un signal, conteneur, pas de rebond, pas de toast (11, 12, 16) · preuve : page.css, tout sous `@media (hover: hover)` ; lignes de carte non interactives sans hover
- [x] 49. `:active`, `:disabled`, contrôles 44 à 52 px (26b, 39b) · preuve : `.btn` 48 px, `.nav-toggle` 44 px, champs 48 px ; liens en ligne 44 px sous `(pointer: coarse)`
- [x] 56. Un primaire rempli (F4) · preuve : nav en contour (`.btn-nav`), hero et pied seuls remplis ; jamais deux côte à côte
- [x] 58. Une recette de conteneur ; un pattern de scroll (F8) · preuve : un seul reveal (filet), aucune chorégraphie scroll (l'original Wix n'était pas animé au scroll)
- [x] 63. `::selection`, `caret-color`, `scrollbar-color` (F16) · preuve : base.css:3-5
- [x] 72. Responsive · preuve : test navigateur 320 à 1440 sur 5 pages : scrollWidth = largeur, nav 72 px, aucun bouton replié ; breakpoints 70rem (nav), 60rem, 40rem, 30rem (ligne de situation) ; safe-area dans `.container` et le menu
- Hero review (self, pas d'outil Agent) : `fix` · 3 findings · 2 resolved (texte du hero sous la ligne de flottaison parce que la photo était en flux ; surtitre avant le h1), 1 unresolved accepté (la signature, filet et chiffres des ponts, est sous le premier écran : contenu réel, rien à inventer). sloplint hero : 1 FAIL restant (34, faux positif connu, `overflow-x: clip` porté par base.css ET page.css, scrollWidth mesuré).
- Comp : questions de reproduction non traitables (aucune comp HTML construite) ; stamp corrigé en « 1 implemented, 1 described ». À faire en phase 3 si le budget le permet, sinon à dire au rapport.
