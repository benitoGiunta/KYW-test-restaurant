# DESIGN · Boplaw Avocats · variante legacy

## Picks
**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full : contenu et liens gardés, système et composition neufs
- **Before** · Drupal bleu et blanc, hero en montage carrousel, cartes, pied noir
- **Keeps** · routes d'origine, logo, bleu #004175, photo de groupe et portraits, une page par matière, tarifs
- **Files** · `sites/boplaw-legacy/` (24 pages avec la 404)
- **Shape** · Photographic (08), gardé, multi-pages · draw a9d101 · job : book
- **Theme** · marque (`scaffold --brand`) ; écartés : Dose (vert pharmacie), Dusk (sombre, paysage), Coral (gris chaud, corail) : aucun ne porte le bleu du cabinet
- **Chrome** · nav : barre alignée aux bords, menu popover sous 72rem (échange avec « search-led » du tirage : pas de recherche) · pied : mast
- **En-tête téléphone** (révision 1) · sous 40rem, deux rangées compactes de 97px : logo à gauche sur les deux, téléphone, puis rendez-vous et menu (le numéro reste au premier écran)
- **Accueil, bloc cabinet** (révision 1) · présentation courte et lien ; les quatre engagements ne sont que sur la page cabinet. Pages matière sans chapô (il recopiait la liste)
- **Hero** · Stage : titre sur aplat bleu, photo du groupe en dessous
- **Signature** · la coupe du logo : moitié haute bleue, moitié basse blanche où se tiennent les quatre associés ; la bande bleue ouvre chaque page intérieure
- **Sections** · Hero · Rows (compétences) · Colonnes (cabinet) · Portraits · Bandeau bureau · Énoncé (honoraires) · Rendez-vous et adresse · Pied
- **Material** · réel : textes du site, annuaire, BCE, photos du cabinet · absent : horaires, accès, avis, chiffres
- **Comp** · c1 (voir `comp.md`)
- **Sweep** · phase 3 : sloplint avec rendu, 23 routes : 0 FAIL, 0 REFLEX ouvert, 15 WARN écartés (RAPPORT.md § 3)
- **finish-review: self** (pas d’outil Agent) · 3 findings · 3 resolved 0 unresolved · gap : photo du hero plus petite que la comp entre 1280 et 1440 px

Échanges avec le tirage : pas de section horaires (non publiés), pas de créneaux (pas d'agenda), « room » = bandeau photo du bureau.

## Approche
Empreinte : Heading grotesque 600 | Body sans | Divider filet 2px bleu et hairline | Button rectangle 4px | Image photo réelle non traitée | Reveal aucun (calme ; phase 2 au plus un). Posture : mêmes routes, hero photo gardé, calme.
Dérogations : carrousel du hero remplacé par une image fixe (18) ; « défense de qualité », « spécialisés », « experts » retirés (déontologie § 2 et 3) ; montage à texte incrusté déplacé sur la page cabinet.
Test miroir : un voisin n'aurait ni la coupe de logo ni le groupe debout sur blanc.

## Thème et tokens (`src/styles/tokens.css`)
paper oklch(100% 0 0) (égal au fond de la photo), paper-2 96 %, ink 23 %, accent oklch(37% 0.11 252), filets 84 %. Display Familjen Grotesk, texte Source Sans 3 (woff2 auto-hébergés). Corps 18 px, secondaire 17 px. Espacements : échelle du scaffold. Rayon 4px. Aucune ombre.

## Composants
- Matières : Rows (nom, résumé, avocats), filets ; tout visible au téléphone.
- Avocats : portrait, nom, barreau ; fiche en 5/7.
- Honoraires : montants seulement dans le bloc « Les tarifs », avec leurs conditions.
- Contact : formulaire qui prépare un e-mail (bouton désactivé sans script, noscript), mise en garde au-dessus du bouton.
- Pied : `section` nommée (mast), puis KywFooter.

## Sur-utilisation
- [x] 1. Audit `sloplint --before` · preuve : `.hallmark/before.txt`, AUDIT.md
- [x] 2. Deal avec journal partagé · preuve : seed law-firm-namur-four-abc1·8427b6db·2026-12-24·r0
- [x] 3. Draw · preuve : a9d101
- [x] 4. Scaffold --brand et stamp · preuve : `src/styles/page.css:1`
- [x] 5. Deux comps · preuve : comp.md
- [x] 6. sloplint statique sur src · preuve : `.logs/boplaw-legacy-sloplint.log`
- [x] 7. Rendu par route (8 routes à 0 FAIL, 0 REFLEX ; 3 à revérifier en phase 3) · preuve : `.logs/boplaw-legacy-sl-*.log`
- [x] 2bis. Pas de `transition: all` ni d'animation de géométrie (10a) · preuve : `src/styles/page.css` (.btn, .tete__nav, @keyframes monte)
- [x] 6bis. `:focus-visible` partout (26a, 15) · preuve : `src/styles/page.css` (:focus-visible, .form :focus-visible)
- [x] 7bis. Mouvement réduit et contenu visible sans script (27, 62) · preuve : mesure « reduced anim none », sans JS bouton désactivé et téléphone visible
- [x] 17. Hero en `svh` (6a) · preuve : `.hero__photo img`
- [x] 19. Aucun sticky (56) · preuve : `src/styles/page.css`
- [x] 20 à 21. Sans objet : ni radios-onglets ni vidéo
- [x] 22. Aucun reveal au défilement ; une entrée CSS au chargement (62) · preuve : `.hero__photo img`
- [x] 23. États des champs (39a) · preuve : `.form input`
- [x] 24. Ni tooltip ni auto-rotation (17, 18)
- [x] 29. Aucun faux envoi (70) · preuve : `src/pages/contact.astro`
- [x] 30. Aucun SVG décoratif dans les pages (33)
- [x] 48. Un signal de survol, pas sur le non-interactif, ni rebond ni toast (11, 12, 16) · preuve : bloc `(hover: hover)`
- [x] 49. `:active`, `:disabled`, contrôles 48px (26b, 39b) · preuve : `.btn`
- [x] 56. Un primaire rempli par écran : en-tête en contour (F4) · preuve : `src/components/Nav.astro`
- [x] 58. Un rayon 4px, aucun pattern de scroll (F7, F8)
- [x] 63. `::selection`, `caret-color`, `scrollbar-color` (F16) · preuve : `src/styles/base.css`
- [x] 72. Responsive 60rem et 40rem, safe-area, `svh` · preuve : débordement mesuré à 320, 390, 961, 1440
- [x] 8. Rien d'inventé (46a) · preuve : grep déontologie § 9 sur dist sans occurrence
- [x] 9 à 11. Ni eyebrow ni capitales trackées, ni puces « A · B », ni dégradé, emoji ou faux navigateur · preuve : `page.css` sans `uppercase` ni `gradient`, captures
- [x] 12 à 14. Titre, phrase, action au premier écran ; conteneur plafonné · preuve : captures 320, 360, 1024x700, 1280x800 ; `.wrap`
- [x] 15, 16, 18. Stamp et waivers en tête ; 0 FAIL, 0 REFLEX, rendu tourné ; pas de noir ni blanc purs hors papier déclaré · preuve : `page.css:1`, `.logs/boplaw-legacy-sl-toutes.log`
- [x] 25 à 28. Contrastes, images, liens sans repli, aucun tiret · preuve : axe 0 violation (accueil, cabinet, 404), comptage des tirets 0
- [x] 31 à 37. Polices de marque, mesure 65ch, hero à une rupture, espaces en tokens · preuve : `tokens.css`, `page.css`, sloplint
- [x] 38 à 47. Accent réservé à la tête (waiver 23), titres, sections avec masse, clôture sur les coordonnées · preuve : sloplint (77 corrigé sur les fiches), captures
- [x] 50 à 55. Ni icône ni texte de décoration, ni faux produit ni gradient · preuve : captures, sloplint
- [x] 57, 59 à 62. Sans chiffres tabulaires à aligner hors tableau des tarifs ; ni avatar factice ni surligneur · preuve : sloplint 0 FAIL
- [x] 64 à 67. `lang`, titres, descriptions, rien de masqué à 320-390 px · preuve : audit 0 FAIL, mesure de débordement nulle
- [x] 68 à 71. Deux familles, OKLCH, une ombre au plus, photos du cabinet seules · preuve : `tokens.css`, `photos/index.json`

Motion (calm) : une seule entrée (les associés montent dans la coupe, 420 ms) et le menu (220 ms).
