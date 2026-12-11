**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full, mode `redesign.md` § Depth : contenu et wiring gardés, système et composition neufs
- **Before** · `.hallmark/before.json` (16 liens, 23 champs, 3 pages rendues), `before.txt`
- **Keeps** · routes `/`, `/menu/`, `/contact/` ; Zenchef (rid 379188), `tel:+32 81 30 76 65`, `mailto:info@lebovesse.be`, Facebook, Instagram, PDF carte des boissons, lien « Menu des fêtes » vers l'affiche (copiée en `photos/menu-noel.jpg`) ; formulaire de contact (nom, e-mail, téléphone, message). `dropped` : bandeau Proximus Business Booster (publicité d'un tiers), widget Zenchef en surimpression (remplacé par le bouton vers la page de réservation), logo raster de 379 px dans la nav (remplacé par le nom en Gabarito, logo gardé dans le pied).
- **Files** · `src/styles/{tokens,base,page}.css`, `src/layouts/Base.astro`, `src/components/*`, `src/pages/{index,menu,contact,404}.astro`, `src/data/{site.ts,carte.json}`
- **Shape** · Feature Stack (draw 351afa), macrostructure d'origine : one-page + deux routes (macrostructure 08, empreinte `Heading|Body|Rule|Button|Image|none`)
- **Theme** · Squeeze, dealt 2/3, seed `restaurant-namur-belgian-brasserie-50d2·7ac874bb·2026-12-11·r0` : papier vert forêt, encre blanc chaud, Gabarito 800 et Manrope, pastilles pêche. Écartés : Vellum (gothique, trop médiéval pour une brasserie de quartier), Atelier (papier chaux et gris froid, perd le vert de la marque). Teinte du vert ramenée de 154 à 168 pour rejoindre le sapin du client (`rgb(57, 87, 81)` lu dans le CSS, `--color_4`).
- **Chrome** · nav : masthead, nom en Gabarito, trois pastilles et « Réserver » ; pied : colophon block (logo, contact, réseaux, crédits) puis KywFooter
- **Hero** · Counter : titre, une phrase, la carte blanche (réservation, téléphone, menu de Noël 55 €) à gauche, escalope à droite
- **Signature** · le prix du menu de Noël, 55 €, composé à 14 rem en Gabarito sur la bande verte
- **Sections** · Hero (Counter) · Noël (chiffre et liste) · Terrasse (photo pleine largeur sans titre) · Gibier (lignes à grande échelle sur la bande profonde) · Cuisine (lignes et photo) · Index de la carte · Horaires, adresse, réservation et photo · Pied
- **Material** · real : carte et prix, adresse, horaires, téléphone, Zenchef, menu de Noël · pictures : 8 photos du client · absent : avis, histoire, équipe, presse, modalités du à emporter (slot `.fill`)
- **Draw, swaps** · « prochains horaires en boutons » refusé (aucun créneau réel) : réservation par Zenchef ; hero Counter gardé ; Figures et Grid évités (les prix sont des lignes, une seule figure)
- **Comp** · 2 construits, sans clé, c1 retenu (`comp.md`)
- **Sweep** · phase 1 : sloplint src + 3 URL : 0 FAIL, 0 REFLEX ouvert (5 waived, 2 dismissed) ; phase 3 : revues

## Tokens (depuis `src/styles/tokens.css`)
Papier `oklch(41% 0.100 168)`, bandes `47%` et `34%`, encre `oklch(99% 0.005 90)`, atténué `90%`, filet `55%`, accent pêche `oklch(83% 0.115 56)` (contrôles seulement), carte `oklch(97% 0.012 85)`. Polices : Gabarito 800 (titres, chiffres), Manrope 500 et 700. Rayons 24 / 16 / pastille. Conteneur 1440, gouttière 64.

## Composants
- **Carte** : Rows, nom colonne gauche, prix à droite en Gabarito tabulaire, filets (F6, F24), description sous le nom, deux prix empilés (pâtes normal et maxi, mix grill 2 et 4 personnes) ; visible au 375 ; Rows en grande échelle pour le gibier.
- **Horaires** : Schedule en `<dl>` avec `<time>`, jour fermé sans objet (ouvert 7 jours), fin de page, dits une fois par page (pas répétés au pied).
- **Pied** : colophon block, logo, contact, réseaux, `data-credits`, puis KywFooter.
- **Photo** : `<div data-slot data-alt>` avec `srcset` 800/1600, `width`/`height`, `object-position`, hero `fetchpriority="high"`, légende hors du slot.
- **Nav, bouton, formulaire, reveal** : états de base posés ; finition en phase 2.

## Sur-utilisation
- [x] 1. Floor : tokens seulement, pas de littéral · preuve : sloplint src 0 FAIL
- [x] 2. Hallmark lu, deal et draw journalisés · preuve : `../../.hallmark/log.json`
- [x] 3. Pas de tiret cadratin, apostrophes typographiques · preuve : grep src
- [x] 4. Données réelles, `.fill` pour le à emporter (1 par page) · preuve : `Horaires.astro`
- [x] 5. noindex et pied KYW sur les 4 pages · preuve : grep dist
- [ ] 6. QA navigateur complète et revues : phase 3 (captures puis revue)

## Phase 2 : interactions, états, hero review
- **Stamps** · `hero-review: self · fix · 3 findings · 1 resolved, 1 partial, 1 unresolved` (pas d'outil Agent en session d'agent : auto-notation sur les quatre `--stage hero`, `review-hero.md` lu) ; `comp: 2 built, no key · c1 chosen · reproduced (checked at 1280x800)` ; nav : masthead sticky 72 px (60 px au téléphone), « Réserver » en contour (un seul primaire rempli par écran) ; sloplint src + hero : 0 FAIL, 0 REFLEX ouvert, 3 waived (44c, 49b), 1 dismissed.
- **Motion** · caractère Squeeze, state only : pression 1 px à `--dur-micro`, pastille et ligne d'index un cran de vert plus clair au survol, menu mobile en Popover (ouverture `--dur-short` `--ease-out`, fermeture `--ease-in`). **Aucun reveal, parallax ni boucle** : la fiche du thème l'interdit et le site d'origine est statique ; rien n'est donc masqué au repos et aucun script n'est requis pour lire la page.
- **Hero review (auto)** · (1) téléphone 375 : la photo est sous le pli, la réservation passe d'abord : `unresolved`, choix assumé (le job est « réserver ») ; (2) 1440 : 240 px de vide sous le hero : `resolved` (padding bas 64 px, photo jusqu'à `100svh - header - 6rem`) ; (3) 1920 : contenu plafonné à 1440, texte petit dans l'écran : `partial` (conteneur de la phase 1 gardé).
- **Fait** · Nav (menu `popover` sous 60rem, Échap et clic dehors natifs, fermeture au clic d'un lien, skip link, `main tabindex=-1`) ; huit états du bouton (défaut, survol sous `(hover: hover)`, `:focus-visible`, `:active`, `:disabled`) ; formulaire de contact (`data-endpoint=""`, `novalidate`, blur puis input, aide `min-height: 1lh`, `aria-invalid`, `aria-describedby`, message « Rien n’a été envoyé : ce formulaire n’est pas encore relié », jamais « envoyé ») ; jour courant des horaires (fuseau de Bruxelles, pastille « Aujourd’hui » ajoutée par script) ; `:target` souligne le titre de la rubrique atteinte ; `color-scheme: dark` ; safe-area dans `--pad`.
- [x] 2. Pas de `transition: all` ni de géométrie animée (10a) · preuve : grep `transition: all` vide ; transitions sur `background-color`, `border-color`, `transform`, `opacity`
- [x] 6. `:focus-visible` partout, instantané, 3:1 (26a, 15) · preuve : `base.css:8`, `page.css` `.card :focus-visible`, anneau inset des champs
- [x] 7. Reduced motion sur chaque transition ; contenu visible sans script (27, 62) · preuve : `base.css:27` ; aucun `data-reveal`
- [x] 17. Hero en `svh`, jamais `vh` · preuve : `page.css` `.hero__media { max-height: min(720px, calc(100svh - …)) }`
- [x] 19. Sticky non superposés (56) · preuve : header `z-sticky-nav` 300, tête de rubrique `top: calc(var(--header-h) + var(--space-lg))` à 200 ; `scroll-padding-top` = header + 16 px
- [x] 20. Radios-onglets gardés (53) · preuve : n/a, aucun switcher (une carte unique à rubriques ancrées, chips = liens)
- [x] 21. Vidéo de fond (28a, 28b) · preuve : n/a, aucune vidéo
- [x] 22. Reveal sous `.js` seulement (62) · preuve : n/a, aucun reveal (thème Squeeze)
- [x] 23. États d'input (39a) · preuve : `page.css` `.field input` (bordure constante 2 px, anneau inset, invalide, désactivé par bordure pointillée, opacité, curseur)
- [x] 24. Tooltip et auto-rotation (17, 18) · preuve : n/a, ni l'un ni l'autre
- [x] 29. Aucun faux envoi (70) · preuve : `contact.astro` script, message « Rien n’a été envoyé » ; test Playwright : soumission valide affiche ce message
- [x] 30. SVG décoratifs `aria-hidden` (33) · preuve : aucun SVG hors `kyw-footer` ; `.figure-xl` est `aria-hidden`
- [x] 48. Hover : un signal, sur le conteneur, rien sur le non-interactif, pas de rebond, pas de toast (11, 12, 16) · preuve : `page.css` blocs `@media (hover: hover)`
- [x] 49. `:active`, `:disabled`, cibles de 44 à 52 px (26b, 39b) · preuve : mesure Playwright 320 à 1920 sur 3 pages : aucun contrôle sous 43 px
- [x] 56. Un primaire rempli par écran (F4) · preuve : nav en contour, un `.btn` plein par section
- [x] 58. Une recette de conteneur ; un pattern de scroll (F8) · preuve : aucune chorégraphie scroll ; pastilles limitées aux contrôles
- [x] 63. `::selection`, `caret-color`, `scrollbar-color` (F16) · preuve : `base.css:3,7`
- [x] 72. Responsive · preuve : mesure Playwright à 320, 375, 768, 1280, 1440, 1920 sur `/`, `/menu/`, `/contact/` : `scrollWidth` = `clientWidth`, aucun prix coupé ; breakpoints 60rem et 40rem, `(hover: hover)`, `(pointer: coarse)`, gouttière 16 px au téléphone
