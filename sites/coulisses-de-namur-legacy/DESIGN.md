**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full, contenu et routes gardés ; système et composition changent.
- **Before** · site WordPress/Enfold sombre bordeaux, hero Revolution Slider, pop-up de déménagement (AUDIT.md).
- **Keeps** · 7 routes (accueil, carte, boissons-vins, menus, photos, take-away-noel, contact), lien Resto.be, `tel:`, Facebook, copie de la carte, horaires.
- **Files** · `src/styles/{tokens,base,page}.css`, `src/data/{site.ts,carte.json}`, `src/components/`, `src/pages/`.
- **Shape** · Feature Stack (draw 424bdc), job book.
- **Theme** · Spore, dealt 1/3, seed `restaurant-namur-french-cuisine-847b·c6dfb890·2026-11-30·r0`, colourway cellar. Écartés : Vellum (clair, blackletter, contre la salle sombre), Darkroom (capitales condensées, froid pour un bistrot).
- **Chrome** · nav masthead (marque Young Serif, liens et pill Réserver) ; footer statement (adresse en grand, infos à droite).
- **Hero** · Counter : titre, une phrase, deux actions, et les deux services du jour posés dans un puits. Dérogation au Poster d'origine : aucune photo du client n'a de définition pour un plein écran.
- **Signature** · le comptoir des deux services (midi, soir) en Young Serif rose.
- **Sections** · Hero · Annonce du déménagement · Rows (5 plats) · Photo salle · Schedule · Réservation · Footer.
- **Material** · real : carte, prix, horaires, adresse, téléphone, Resto.be · pictures : 11 photos du client, tailles natives, une par section · absent : avis, note, équipe, carte des boissons, prix des formules, photos du nouveau local.
- **Comp** · skipped (no key) · reproduced on paper (checked at 1280x800, voir comp.md)
- **Nav** · masthead sticky 73 px : trois liens, la marque, trois liens, Réserver ; sous 78rem, menu en `popover` (bouton Menu, Échap, focus rendu au bouton).
- **Hero review** · self (pas d'outil Agent en session) : fix · 3 findings · 3 resolved (REFLEX 44c hero court, 44a contenu bas, 79 vide sous le contenu : titre agrandi, comptoir agrandi, paddings 3xl / 2xl) ; sloplint hero : clean.
- **Motion** · calm : le comptoir se dresse au chargement (filet rose tiré en `scaleX`, heures posées, 80 ms d'écart), un seul reveal (`.js [data-reveal]`, opacity + translateY 14 px) sur lignes de carte, jours, photos ; pastille « Ouvert aujourd'hui » qui veille (3,2 s) ; tout désactivé sous reduced-motion.
- **Sweep** · phase 3 faite : sloplint render 0 FAIL, 0 REFLEX ouvert, 16 waived (voir RAPPORT.md).

## Approche conservée
Macrostructure : multipage éditorial (empreinte non lue en phase 1). Posture calme, aucune chorégraphie. Dérogations : slider supprimé (gate 18), pop-up remplacé par un bandeau, `vh` absent (6a), faux envoi absent (70). Test miroir : un voisin avec le même site aurait un hero photo plein écran ; ici le hero est un comptoir d'heures, la décision changée.

## Thème
Spore (cellar) : sol brun-noir `oklch(15% 0.012 60)`, encre parchemin, accent rose `oklch(77% 0.09 30)` proche du bordeaux d'origine, Young Serif sur Instrument Sans. Tokens dans `src/styles/tokens.css` (source de vérité).

## Composants
- **Carte** : Rows (nom en Young Serif colonne 1, prix à droite en rose, `tabular-nums`), filets 1px ; index de pills en tête de page, pas de tuiles.
- **Horaires** : Schedule en `<dl>` avec `<time>`, jours fermés en `--color-muted`, jamais barrés ; dits sur l'accueil et le contact ; jour courant en phase 2.
- **Pied** : statement (adresse en 40 à 56 px), infos pratiques, paiement ; pas de « Tous droits réservés » ; puis KywFooter.
- **Photo** : `<figure data-slot data-alt>`, `width`/`height`, `aspect-ratio`, largeur maximale = taille native (jamais agrandie), hero sans photo, `fetchpriority` sur la première photo de la page galerie.
- **Boutons** : paire pill rose pleine / pill cerclée ; états hover, active, focus-visible.

## Sur-utilisation
- [x] 1. Stamp en première ligne de page.css · preuve : src/styles/page.css:1
- [x] 2. Couleurs et polices par tokens · preuve : sloplint src/styles/*.css, 0 FAIL
- [x] 3. noindex et KywFooter sur les 8 routes · preuve : grep dist/ (noindex=1, kyw=1 partout)
- [x] 4. Aucun tiret cadratin ou demi-cadratin · preuve : grep src/ vide
- [x] 5. Contraste calculé (OKLCH vers WCAG) : encre/fond 16,0 ; encre 2 12,0 ; discret/fond 6,6 ; discret/fond 3 5,5 ; accent/fond 2 8,6 ; texte du bouton sur accent 9,2 · fold mesuré · preuve : sloplint --render --stage hero clean (0 FAIL, 0 REFLEX) à 1280, 1440, 1920, 375 ; h1 sous 611 px à 1280x800
- [ ] 6. Comps c1/c2 · skipped (no key) : `imagegen.mjs` interdit sans TOGETHER_API_KEY ; réponse écrite dans comp.md
- [x] 2. Pas de `transition: all` ni d'animation de géométrie (10a) · preuve : page.css:21 et :179 (transform, opacity, couleurs seulement) ; filet en scaleX :167
- [x] 6. `:focus-visible` partout, instantané, 3:1 (26a, 15) · preuve : base.css `:focus-visible`, `.btn:focus-visible` page.css ; Tab clavier 9 arrêts avec anneau (script cdn-inter)
- [x] 7. Fallback reduced motion et contenu sans script (27, 62) · preuve : page.css `@media (prefers-reduced-motion: reduce)` ; opacité min 1 sans JS et en reduced (script cdn-inter)
- [x] 17. Hero sans `vh` (6a) · preuve : hero en flux, aucun `vh` ni `100vw` dans page.css (grep)
- [x] 19. Sticky non superposés (56) · preuve : nav top 0 z 300, index de carte top var(--nav-h) z 200 (≥ 60rem seulement), nav.bottom 73 / index.top 72
- [x] 20. Radios-onglets : sans objet, index d'ancres avec rubrique en cours (aria-current) · preuve : Base.astro script, page.css `.index a[aria-current]`
- [x] 21. Vidéo de fond : sans objet (aucune vidéo)
- [x] 22. Reveal sous `.js` seulement (62) · preuve : page.css:179 ; Base.astro `<script is:inline>` pose `.js`
- [x] 23. États d'input : sans objet, aucun champ ; la réservation est le lien Resto.be gardé (wiring) · preuve : Reservation.astro
- [x] 24. Tooltip et auto-rotation : sans objet (aucun tooltip ni boucle ; la pastille qui veille dure 3,2 s en opacité, coupée sous reduced-motion)
- [x] 29. Aucun faux envoi (70) · preuve : aucun formulaire
- [x] 30. SVG décoratifs `aria-hidden` (33) · preuve : Nav.astro (icône Menu)
- [x] 48. Hover : un signal, sous `(hover: hover)`, aucun hover sur non-interactif, pas de rebond, pas de toast (11, 12, 16) · preuve : page.css `.btn`, `.link`, `.index a`
- [x] 49. `:active`, `:disabled`, contrôles 44 à 52 px (26b, 39b) · preuve : page.css:21 ; mesure Playwright : btns 44 à 48 px, aucun lien isolé sous 44 px (hors « Réalisé par » du pied KYW, 24 px, non modifié)
- [x] 56. Un primaire rempli par écran (F4) · preuve : Réserver de la nav est le seul primaire visible avec « Réserver une table » du hero (même recette, même verbe, même destination) ; note : deux pills roses côte à côte au hero 1280, à trancher en revue
- [x] 58. Une recette de conteneur, pilule limitée aux contrôles (F7) ; un pattern de scroll (F8, aucun : posture calme)
- [x] 63. `::selection`, `caret-color`, `scrollbar-color` (F16) · preuve : base.css:3-5
- [x] 72. Responsive · preuve : breakpoints 78rem (nav), 60rem, 40rem, 26rem ; `(hover: hover)`, `(pointer: coarse)` ; scrollWidth = largeur à 320, 375, 820, 1280 sur 8 pages ; gouttière 16 px au téléphone
