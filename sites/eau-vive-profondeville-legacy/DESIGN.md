**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full · 5 routes (/, /la-carte/, /le-comptoir/, /galerie/, /contact/) + 404
- **Before** · Floor 124 FAIL, Reflex 51 · site de maison d’hôtes, hero vidéo, tout en `px` et en couleurs libres ; la photographie et le rouge de marque restent
- **Keeps** · tel, mailto, liens Facebook, Instagram, bons cadeaux (bonkdo), eau-vive.be pour Medissey et Le Cube · le rouge brique #B32017 · le logo · toutes les photos du client
- **Files** · create: tout le paquet · edit: aucun · delete: aucun · dropped: /dormir, /tarifs, /tourisme, /video, La Table du Tribeca (hébergement et site distinct : un lien sortant)
- **Shape** · Photographic (08), draw 0061f2 donnait Conversational FAQ : échangé, l’original est un site immersif d’images (la macrostructure se garde). Empreinte `Heading small|Body bands+Range|Divider image edge|Button typographic link|Image full-bleed|Reveal none`
- **Theme** · Spore, dealt 1/3, seed `restaurant-namur-fine-dining-220c·41586945·2026-12-18·r0` (cave la nuit, serif romain, grain). Écartés : Atelier (clair, cool : contredit le fond anthracite), Darkroom (condensé en capitales et noir et blanc : le site vit de couleur et de vert)
- **Chrome** · nav : slab (phase 2 : la pilule flottante du draw est dans les 3 derniers logs, règle 42), pilule flottante (draw) avec Réserver ; pied : colophon block (draw donnait statement, échangé : Statement est à laisser de côté cette fois)
- **Hero** · Poster : la photographie aérienne du moulin plein écran, plaque sombre bas gauche, titre de six mots, une phrase, Réserver
- **Signature** · la vue aérienne du moulin, terrasse sous voile et rivière
- **Sections** · Hero · bande photo (salle) · Grid (3 menus, prix en grand) · Split (cuisine) · Rows (carte) · bande photo (cave) · Grid (autour de la table) · Horaires et réservation
- **Material** · real : adresse, téléphone, e-mail, horaires, menus, carte, Comptoir · pictures : 27 photos du client · absent : avis, notes, carte des vins, outil de réservation
- **Mirror test** · un voisin avec le même site aurait un hero Stage et un thème clair ; ici Poster + Spore sombre + rouge de marque : l’échange est le rouge de marque sur le thème (accent rose remplacé).
- **Sweep** · phase 3

## Thème
Spore `cellar`, tokens dans `src/styles/tokens.css` (jamais depuis le thème). Accent : rouge brique de la marque (`--color-accent` oklch(51% 0.18 29) ≈ #B32017, lu dans le CSS du client) ; `--color-accent-2` (oklch 76% 0.12 29) pour les prix, texte lisible sur fond sombre.

## Composants
- **Carte** : Rows (titre col. 1 à 5, prix à droite, `tabular-nums`, Young Serif) ; filets, pas de bordure + ombre ; nom et prix visibles à 375. Menus : trois cartes de prix, prix en grand (`waive 23`). Réf. `layout.md` § 5.5, 5.3.
- **Horaires** : Schedule en `<dl>`, `<time>`, jour fermé en `--color-muted`, jour courant en phase 2 (`data-jour`), dits une fois sur la page, à la fin.
- **Pied** : colophon block (adresse, téléphone, e-mail, réseaux, `data-credits`), puis `KywFooter`.
- **Photo** : `<div data-slot data-alt>` avec `width`/`height`, `srcset` 800/1600, hero `fetchpriority="high"`, autres `lazy`, légende hors du slot (un fait).
- Nav, boutons, formulaire (`data-endpoint=""`), reveal : états et motion en phase 2.

## Sur-utilisation
- [x] 1. Stamp et critique en tête de `page.css` · preuve : src/styles/page.css:1-8
- [x] 2. Jetons seulement, aucune couleur libre · preuve : sloplint src, 0 FAIL 48
- [x] 3. noindex dans Base · preuve : src/layouts/Base.astro (meta robots)
- [x] 4. Pied KYW sur chaque route · preuve : grep dist, 6 pages
- [x] 5. Aucun tiret cadratin, apostrophes typographiques · preuve : grep src
- [x] 6. Hallmark audit, deal, draw, scaffold, comp tracés · preuve : AUDIT.md, comp.md, `.hallmark/`
- [x] 7. `overflow-x: clip` html et body : base.css:2 ; sloplint src FAIL 34 sur Base.astro = faux positif (`@import` non suivi) · preuve : scrollWidth = innerWidth sur les 5 routes à 1440 et 375 (script leg2-check)
- [x] 2. Pas de `transition: all` ni de géométrie animée (10a) · preuve : page.css, transitions listées (couleur, opacity, transform)
- [x] 6. `:focus-visible` partout, instantané (`transition: none` sur .btn), anneau 3:1 `--color-focus` · preuve : base.css:7, page.css .btn:focus-visible, .form input:focus-visible
- [x] 7. Reduced motion sur chaque animation ; contenu visible sans script · preuve : page.css fin de fichier + base.css ; capture sans JS, h1 opacité 1, 0 `[data-reveal]`
- [x] 17. Hero en dvh/svh moins `--nav-h` (6a) · preuve : page.css .hero
- [x] 19. Un seul sticky `top: 0` (nav slab, `--z-sticky-nav`), `.carte-ex__head` sticky sous la nav, `scroll-padding-top` ajusté (56) · preuve : page.css, base.css
- [x] 20 à 22. Pas de radios-onglets, pas de vidéo, pas de reveal : Spore déclare « State only » (Motion) ; le seul mouvement est l’ouverture du menu popover (220 ms, opacity/transform) · waive reveal : thème
- [x] 23. États d’input : bordure constante, anneau en outline inset, erreur par bordure + texte + `aria-invalid`, disabled par opacité + trame + curseur (39a) · preuve : page.css bloc formulaire
- [x] 24. Aucune auto-rotation ni tooltip · N/A
- [x] 29. Aucun faux envoi : « Rien n’a été envoyé : ce formulaire n’est pas encore relié. » (70) · preuve : contact.astro (script), test navigateur
- [x] 30. Aucun SVG ; logo en `<img alt="">` dans un lien `aria-label` (33)
- [x] 48. Hover un signal, sur le conteneur interactif, derrière `@media (hover: hover)`, aucun rebond ni toast (11, 12, 16)
- [x] 49. `:active` (translateY 1px, fond), `:disabled`, boutons 44 à 52 px (26b, 39b)
- [x] 56. Un primaire rempli par page : Réserver de la nav est outlined (F4)
- [x] 58. Une recette de conteneur ; un seul pattern de scroll : aucun (F7, F8)
- [x] 63. `::selection`, `caret-color`, `scrollbar-color` · preuve : base.css:4-6
- [x] 72. Responsive : 60rem et 40rem, `(hover: hover)`, `(pointer: coarse)`, `dvh`, `dl` horaires restackés, nav en popover sous 60rem

## Phase 3 : points restants (sweep du 2026-12-18)
- [x] 1,3,18. Tokens, pas d'italique de titre, pas de #000/#fff · preuve : grep couleurs libres page.css = 0 ; sloplint src 0 FAIL
- [x] 4,5,14,15,16. overflow-x clip, minmax(0,1fr), conteneur plafonné, en-tête CSS, sloplint propre · preuve : base.css:2 + Base.astro ; page.css:1-8 ; sloplint 0 FAIL 0 REFLEX, render tourné (25 captures)
- [x] 8,10,11,26,28. Rien d'inventé, pas de tell (flèche, dégradé, emoji), images ok, tells français · preuve : relecture des titres (aucun « exceptionnel/unique/incontournable/Découvrir »), grep tirets cadratins = 0, QA-build : 0 requête en échec
- [x] 9,12,13,27. Pas d'eyebrow, hero titre/phrase/action, ~80 mots, nav qui ne replie rien · preuve : sloplint NOTE 58 (82-88 mots) ; nav popover testée en phase 2
- [x] 25. Contraste · preuve : axe : 0 violation sur accueil et carte ; 4,36:1 du pied KYW (paquet partagé, non modifié) noté au rapport
- [x] 31,32,33,34,35,36,37,38,39,40,41. Reflex : display Young Serif, prose, hero, empreinte, coutures, accent, glow, mots accentués, mono · preuve : sloplint 0 REFLEX ; waive 8, 23, 59 écrits en tête de page.css
- [x] 42,43,44,45,46,47,50,51,52,53,54. Têtes aérées, pas d'illustration/compteur, clôture horaires+adresse+réservation, un fait dit une fois · preuve : sloplint 77 corrigé (Fromages fusionnés avec Desserts), waive 83 (galerie) ; captures
- [x] 55,57,59,60,61,62,64,65,66,67. Finish : guillemets, tabulaires, pas d'avatar, invariants, sliver, orphelins, lang/title/description, 375 · preuve : base.css:11,18 ; QA-build : 0 débordement à 375, CLS ≤ 0,015
- [x] 68,69,70,71. Craft : type, OKLCH, ombre/radius, imagery (client d'abord, hero fetchpriority) · preuve : tokens.css ; Photo.astro ; 27 photos du client
- [ ] Gate 32 (empreinte vs 3 derniers logs) : jugée avec le deal de phase 1, non recomparée ; `finish-review: self` faute d'outil Agent.
