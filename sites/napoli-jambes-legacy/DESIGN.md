**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full · 4 routes (/, /review, /contact, /colofon) + 404
- **Before** · page de commande Takeaway.com : 192 FAIL, 35 REFLEX au linter (hex purs, CSS de plateforme), bannière de cookies sur le bas de page, panier, héro générique ; la carte complète et ses prix, les horaires, les avis restent (AUDIT.md)
- **Keeps** · les 4 routes, le lien de commande en ligne (pizzeria-napoli-jambes.be), les 144 articles de la carte et leurs prix, les horaires du site client, les 7 avis mot pour mot avec prénom et date, la note 4,5 sur 952 avis Takeaway.com, TVA BE0627844772
- **Files** · create : tout le paquet `sites/napoli-jambes-legacy/` ; edit : rien hors de ce dossier ; delete : aucun
- **Shape** · Index (la carte ouvre, index collant des catégories à gauche, lignes en Rows à droite), macrostructure du site d'origine conservée : catalogue de commande. Tirage draw 88717d : Conversational FAQ, hero Counter, nav slab, footer colophon block. Échange nommé : Conversational FAQ remplacé par Index (aucune question-réponse dans la matière, 144 articles à parcourir) ; Counter, slab et colophon repris tels quels
- **Theme** · Solstice, dealt 3/3, seed restaurant-namur-neapolitan-pizza-ca1f·e11a27d9·2026-11-30·r0 (crème, encre brun chaud, un vermillon qui est la tomate ; la photo générique d'origine est déjà rouge, orange et crème). Écartés : Squeeze (vert forêt, trop frais pour la pizza et déjà utilisé par Bayti), Vellum (gothique, contraire à un comptoir de quartier)
- **Chrome** · nav : dalle encre, nom en Yeseva, liens, bouton Commander ; sous 60rem Popover plus barre d'action collée en bas (Commander, Appeler) · footer : colophon block (nom en très grand, adresse, téléphone, liens, crédits), puis KywFooter
- **Hero** · Counter : titre et deux actions (commander, appeler) à gauche, image générique en 4/5 à droite ; bande « comptoir » de trois colonnes dessous
- **Signature** · toute la carte en lignes réglées, prix en chiffres tabulaires collés au bord droit, comme un ticket de comptoir
- **Sections** · Hero · Comptoir (bande) · Carte (Index + Rows) · Avis (bande encre, photo du four, une citation) · Horaires (Schedule) plus lieu · Colophon
- **Material** · réel : carte, prix, horaires, adresse, avis, TVA · images : 1 image générique de la plateforme (placeholder) et 1 photographie de bibliothèque (placeholder, créditée) · absent : photos du restaurant, histoire, équipe, réseaux, e-mail, presse
- **Comp** · 2 construits, sans clé : c1 (texte à gauche, image 4/5 à droite) retenu contre c2 (image à gauche 60 %), axe poids gauche/droite ; c1 garde le titre et les actions dans la première lecture et laisse à l'image un cadre de 5 colonnes sans en faire le décor
- **Sweep** · phase 3

## Système (depuis tokens.css)
Papier crème `--color-paper` oklch(94% .03 80), puits `--color-paper-2`, bande de rappel `--color-paper-3`, encre brun chaud `--color-ink` (aussi la bande sombre, une par page), accent vermillon `--color-accent` oklch(54% .20 24) sur le bouton principal, l'anneau de focus et rien d'autre, or `--color-gold` seulement en filet. Titres Yeseva One 400 (`--font-display`), lecture Archivo 400 et 500 (`--font-body`), petits textes Archivo Narrow 600 (`--font-outlier`). Carré partout sauf boutons en pilule ; ombre dure `--shadow-card` sur le puits d'adresse.

## Tokens
- Éléments : `--color-*`, `--font-*`, `--space-*`, `--text-*`, `--radius-*`, `--rule-*` de `src/styles/tokens.css` (jamais de littéral dans `page.css`).
- Lumière : `long-light` (par défaut), pas de mode sombre (l'original n'en avait pas).

## Controls
- Primary : pilule vermillon, Archivo Narrow 600, 48 px de haut · Secondary : texte encre sur filet encre de 2 px, sans boîte.

## Motion
- Caractère : still. Un seul reveal (phase 2) : le filet doré sous chaque titre de catégorie de la carte se trace une fois (`transform: scaleX`, 420 ms, `--ease-out`, IntersectionObserver, sous `.js` seulement, le titre et les lignes ne bougent jamais). Panneau du menu mobile : opacité et translation de 8 px en 220 ms. Aucun rebond, aucune boucle, aucun auto-défilement, aucune chorégraphie de scroll (l'original n'en avait pas).
- États posés par script, vides sans script : état d'ouverture (heure de Bruxelles, calculé sur les lignes du Schedule), jour courant, catégorie courante de l'index de la carte.

## Composants
- **Carte** : Index collant (9 catégories et leur nombre) puis Rows en deux colonnes : nom col. 1, prix à droite en `tabular-nums`, description en dessous en muted ; tout est dans le HTML, aucun script ; sous 60rem l'index devient une rangée défilante. Pas de tuile, pas de carte dans carte, filets et pas de bordure plus ombre.
- **Horaires** : Schedule en `<dl>`, `<time>`, ouvert 7 jours sur 7 donc aucun jour fermé, jour courant sur `--color-paper-3` (petit script inline, rien sans script), dits une fois sur l'accueil puis sur /contact, absents du pied.
- **Pied** : colophon block (nom Yeseva en très grand, adresse, téléphone, liens, `data-credits`), puis KywFooter.
- **Photo** : `<figure>` + `data-slot` + `data-alt`, `width`/`height`, hero eager + `fetchpriority="high"`, l'autre lazy ; légende = un fait ; les deux portent `data-placeholder="true"`.
- **Avis** : une citation en bande encre sur l'accueil ; page /review en liste réglée, prénom et date à gauche, texte à droite, les sept avis intégraux dont le négatif.

## Sur-utilisation
- [x] 1. Audit lu avec captures · preuve : AUDIT.md, .hallmark/before.txt
- [x] 2. deal / draw / scaffold par theme.mjs avec journal partagé · preuve : stamp de src/styles/page.css:1, entrée de `.hallmark/log.json`
- [x] 3. SKILL.md et redesign.md lus, Floor appliqué · preuve : page.css (tokens seulement, overflow-x clip dans base.css), sloplint page.css 0 FAIL
- [x] 4. Photos : celles du client d'abord, sinon bibliothèque créditée · preuve : site.ts `photos`, Footer.astro `data-credits` ; la bibliothèque n'a qu'une pizza au four
- [x] 5. Comp avant build : deux comps, un choisi · preuve : comp.md, .hallmark/comps/c1.html, c2.html
- [x] 6. Wiring conservé : routes, lien de commande, tel: · preuve : pages/*.astro, site.ts `resto.commander`, `telHref`
- [x] 7. Pied KYW, noindex et mention sur les 5 pages · preuve : grep de dist/napoli-jambes/legacy/*.html (1 / 1 / 1 par page)
- [x] 8. Typographie française : pas de tiret cadratin, apostrophes ’, insécables avant « € » et dans les mesures · preuve : grep src/ sans — ni –, Prix.astro, carte.json
- [ ] 9. Sloplint --render sur les routes, jugées gates.md § 5, hero review · phase 3 (waive 8 et 77 déjà déclarés au stamp)

## Phase 2 (construction-2, 2026-11-30)
- **Hero review** : `sloplint --render --stage hero` : REFLEX 44c (hero à 910 px sur 1440x900) résolu (padding du haut 64 vers 40 px) ; NOTE 58 (trois blocs avant les actions) résolue en plaçant le statut après les actions ; WARN 25 citation résolue (45ch). Pas de sous-agent frais possible (pas d'outil Agent) : relecture des quatre captures par moi-même, marquée `self`. Stamp : `hero-review: self · 3 findings · 3 resolved`.
- **Comp** : Masse : titre en Yeseva sur 3 lignes à gauche, image 4/5 à droite, même rapport 7/5 que le comp. Intervalle : lead puis actions à 40 px, statut 16 px dessous ; le comp mettait les actions plus près du lead. Entrée : titre à y=110 au comp, y=118 construit (nav de 72 px plus haute que celle du comp). Plus grand écart : graisse du titre (le comp était en serif courant) et ligne de statut ajoutée ; gardés. Stamp : `comp: 2 built, no key · c1 chosen · reproduced (checked at 1280x800)`.
- **Boutons** : une recette de primaire (pilule vermillon, 48 px, 44 px dans la nav) ; secondaire typographique 44 px ; huit états (défaut, hover sous `(hover: hover)`, focus-visible, active, disabled par fond + texte barré + curseur, aria-disabled) ; `transition` listée (transform, background-color), jamais `all`. Libellés verbes.
- **Nav slab** : une ligne 72 px, `--z-sticky-nav` 300 au-dessus de l'index collant (200) et de la barre mobile (200), aucun sticky `top: 0` superposé (index à 72 px), `scroll-padding-top` 96 px, `scroll-margin-top` des catégories ajusté à 116 px au téléphone. « Réserver » sans objet : l'action de réservation de l'original est « Commander en ligne » (lien externe conservé). Sous 60rem Popover (`aria-expanded`, libellé Menu/Fermer, Échap, fermeture au passage en grand écran).
- **Formulaire** : sans objet, l'original n'en a pas (commande externe, `tel:`) ; aucun faux envoi.
- **Switcher de carte** : l'index à ancres reste un jeu de liens (aucune carte à onglets : 9 catégories dans une même page) ; catégorie courante marquée `aria-current="true"` ; sous 60rem l'index est une rangée défilante collante, `scroll-snap`, cibles 44 px.
- **Signature** : filet pointillé (Rows en trois pistes nom, filet, prix) entre le nom et le prix de chaque ligne, comme un ticket de comptoir ; prix tabulaires alignés à droite.
- **Responsive** : breakpoints 60rem et 40rem, safe-area dans la barre d'action et le corps, `(hover: hover)` et `(pointer: coarse)`, bouton principal pleine largeur au téléphone, Schedule restacké. Aucun `vh` ni `100vw`.
- **Finitions** : `::selection` thémée (aussi sur la bande encre), `caret-color`, `scrollbar-color`, `::backdrop` du menu transparent.

- [x] 2. Pas de `transition: all` ni d'animation de géométrie (10a) · preuve : grep page.css 0 ; seuls transform, opacity, background-color, color
- [x] 6. `:focus-visible` partout, 3:1 (26a, 15) · preuve : base.css:7, page.css `.btn:focus-visible`, `.nav :focus-visible`, test clavier (anneau or sur la nav)
- [x] 7. Fallback reduced motion et contenu visible sans script (27, 62) · preuve : page.css fin (`prefers-reduced-motion`), `.js .cat[data-reveal]:not(.is-in)` ne masque que le filet, test sans script et mouvement réduit : transform none
- [x] 17. Hero sans `vh` (6a) · preuve : grep `[0-9]vh` src : 0 ; menu en `100dvh`
- [x] 19. Sticky non superposés (56) · preuve : nav top 0 z 300, index top 72 z 200, barre fixe en bas
- [x] 20. Radios-onglets gardés (53) · n/a : aucun onglet CSS
- [x] 21. Vidéo de fond (28a, 28b) · n/a : aucune vidéo
- [x] 22. Reveal sous `.js` seulement (62) · preuve : page.css `.js .cat[data-reveal]:not(.is-in) h3::after`
- [x] 23. États d'input (39a) · n/a : aucun champ
- [x] 24. Tooltip et auto-rotation (17, 18) · n/a : aucun tooltip, aucune rotation
- [x] 29. Aucun faux envoi (70) · n/a : aucun formulaire
- [x] 30. SVG décoratifs `aria-hidden` (33) · preuve : aucun SVG de page ; point de statut en `aria-hidden`
- [x] 48. Hover : un signal, conteneur, pas de rebond, pas de toast (11, 12, 16) · preuve : page.css bloc `(hover: hover)` ; aucun hover sur les lignes de la carte ; accent retiré des survols
- [x] 49. `:active`, `:disabled`, cibles 44 à 52 px (26b, 39b) · preuve : page.css `.btn:active`, `.btn:disabled`, test 375 : seules les cibles en ligne dans un texte restent sous 44 px
- [x] 56. Un primaire rempli (F4) · preuve : même recette partout (nav 44 px, hero, lieu) ; jamais deux remplis côte à côte
- [x] 58. Une recette de conteneur ; un seul pattern de scroll (F7, F8) · preuve : aucune chorégraphie de scroll, un reveal
- [x] 63. `::selection`, `caret-color`, `scrollbar-color` (F16) · preuve : base.css:3 à 6, page.css fin
- [x] 72. Responsive · preuve : captures 375 et 1280 (`.hallmark/shots`), `scrollWidth - innerWidth` = 0 aux deux
- [ ] 9. Sloplint --render sur les routes · phase 3 (hero stage fait : 0 FAIL, 0 REFLEX sur la page ; le FAIL 34 de `src/layouts/Base.astro` est un faux positif : `html, body { overflow-x: clip }` est dans base.css, importé)
