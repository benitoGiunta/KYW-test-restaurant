**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full · 4 routes (/, /carte/, /restaurant/, 404)
- **Before** · Floor 6 gates en échec (50 FAIL au total dont 29 de tokens), Reflex 5 ; l'identité rose et les photos restent
- **Keeps** · liens Zenchef, carte, franchise, carte cadeau, Instagram, `mailto:`, `tel:` · le rose de la marque lu dans les photos du client (#d8448e environ, hue 354) · la carte de 286 articles et les 4 plateaux
- **Files** · create: tout le paquet · edit: aucun fichier d'un autre restaurant · delete: none
- **Shape** · Photographic (08) gardée, sections en Split Studio (tirage 7592da) · one-page + /carte/ + /restaurant/
- **Theme** · Sticker, dealt 3/3, seed restaurant-namur-sushi-creative-e622·8236a18f·2026-12-17·r0 · écartés : Hum (crème et jaune poire, le rose y est un accent, pas la matière), Halftone (vermillon, trame de points : la marque n'est pas rouge)
- **Chrome** · nav : barre épaisse (slab) en encre avec le logo blanc du client et la pastille Réserver · footer : mast (logo en grand sur encre, adresse, liens, crédits)
- **Hero** · Ledge : champ photo rose plein bord (42 dvh), titre « La folie des sushis » posé à sa base, une phrase, deux actions
- **Signature** · le prix de chaque plateau en Bowlby sur une pastille die-cut, inclinée : 38,90 € à 124,90 €
- **Sections** · Hero (Ledge) · Plateaux (Bento) · Lieu (Split) · Carte (Rows) · Livraison (Split sur bande encre) · Horaires et adresse (Schedule + Band) · Footer
- **Material** · real : adresse, téléphone, horaires, prix, 286 articles, Zenchef, livraison 15 km, 8 restaurants · pictures : 20 photos du client · absent : avis, note, équipe, histoire locale, presse
- **Comp** · c1 (Ledge) choisi contre c2 (Stage), voir `comp.md`
- **Sweep** · phase 3

## Tokens

`src/styles/tokens.css` est la source. Écart assumé avec le thème : l'accent passe de hue 2 à **hue 354** (rose lu dans les photos du client), L 56 % pour garder du blanc dessus à plus de 4,5:1 ; le reste (papier chaud, encre chaude, lime, Bowlby One SC sur Sofia Sans, rayons 18/22/pilule, ombre dure `5px 6px 0`) est celui de Sticker.

## Approche

- Macrostructure : **08 Photographic**, empreinte `Heading petit | Body bandes photo et Range | Divider bord de l'image | Button lien sur plaque | Image plein bord | Reveal aucun`. Gardée : les photos de plats portent la page ; le titre est court et posé à la base du champ.
- Posture : hero Ledge (le champ photo plein écran d'origine, devenu un bandeau de 42 dvh pour tenir le titre, la phrase et l'action à 1280 x 800), calme, aucun pattern de scroll en phase 1.
- Dérogations : carrousel de 7 restaurants de la chaîne (carrousel auto, 18) remplacé par une liste Rows des autres restaurants sur /restaurant/ ; `h1` découpé en lettres (58) devenu un bloc de texte ; panier FoxyCart gardé en lien (`resto.panier`) mais pas affiché en phase 1 ; tirage Split Studio contre Photographic : le tirage ne contredit pas, il ordonne les sections ; la barre de nav « search-led » du tirage est échangée contre une barre épaisse (aucune recherche sur le site, et la barre épaisse est celle du genre playful) ; « le lieu en photo plein écran » du tirage est remplacé par la façade (600 x 800 px, trop petite pour le plein bord) en die-cut.
- Test miroir : un voisin (autre enseigne de sushis rose) obtiendrait Ledge + barre encre + plateaux en bento ? Le bento de prix en pastilles die-cut est le point qui change la décision (le voisin ouvrirait sur trois cartes de plats).

## Composants

- **Carte** : Rows (titre col. 1 à 5, nombre et « dès » à droite, `tabular-nums`, filet pointillé) sur l'accueil ; sur /carte/ un Switcher par catégorie (`role="tablist"`, un panneau par catégorie, tous visibles sans script, un seul avec script), lignes nom, description, prix. Référence : `layout.md` § 5.5 et 5.14.
- **Horaires** : Schedule (`<dl>` + `<time>`), dimanche en `--color-muted`, non barré, « à confirmer » en `data-placeholder`. Jour courant : phase 2. Dits une fois, à la fin de l'accueil.
- **Pied** : mast (logo client blanc, 720 px, sur encre), adresse, six liens, crédits `data-credits`, puis `KywFooter`.
- **Photo** : `<figure data-slot data-alt data-credits>`, `width`/`height`, hero `fetchpriority="high"`, autres `loading="lazy"`, bord blanc 6 px, ombre dure, inclinaison alternée.
- **Nav, bouton, formulaire, reveal** : boutons et puces en phase 1 (états repos, hover, focus, active, disabled) ; menu mobile et reveal en phase 2. Barre de réservation collante du tirage : la barre de nav est collante et porte déjà Réserver ; une barre basse mobile reste à décider en phase 2.

## Sur-utilisation

- [x] 1. Sloplint avant (`--before`) · preuve : `.hallmark/before.txt`, 50 FAIL
- [x] 2. Macrostructure et posture nommées · preuve : § Approche
- [x] 3. Deal, draw, scaffold, stamp · preuve : `src/styles/page.css:1-3`, `.hallmark/log.json`
- [x] 4. Deux comps avant le build · preuve : `comp.md`, `.hallmark/comps/`
- [x] 5. Aucun tiret cadratin ni demi-cadratin · preuve : contrôle Python sur `src/` (le seul cas, « Tulipe Truffe – Parmesan », est reformulé dans `site.ts`)
- [x] 6. Pied KYW, noindex et mention sur chaque route · preuve : grep sur `dist/sushi-world-namur/legacy/{index,carte,restaurant,404}`
- [ ] 7. Sloplint rendu sur le site construit · reste en phase 3 (le FAIL 34 de `sloplint src` est le faux positif connu : `overflow-x: clip` est dans `base.css:2`)
- [ ] 8. Gate F15 (un seul écart de colonnes) · WARN ouvert : 32, 64, 96 px ; à unifier en phase 2
- [x] 2. Pas de `transition: all` ni d'animation de géométrie (10a) · preuve : grep sur `src/` vide ; transitions listées sur `opacity`, `translate`, `rotate`, `box-shadow`, `background-color` (`page.css:13`, `:144`)
- [x] 6. `:focus-visible` partout, instantané, 3:1 (26a, 15) · preuve : `base.css:8` (accent 56 %), `page.css` `.nav :focus-visible` et `.sec--livraison :focus-visible` en lime sur encre
- [x] 7. Fallback reduced motion et contenu visible sans script (27, 62) · preuve : `page.css:146` ; mesuré en navigateur : tuiles à opacité 1 en `reducedMotion: reduce` et avec JavaScript coupé, le menu s'ouvre sans script (popovertarget natif)
- [x] 17. Hero en `dvh` (6a) · preuve : `page.css` `.hero__field { height: clamp(240px, 42dvh, 460px) }`
- [x] 19. Sticky non superposés (56) · preuve : un seul `top: 0` (`.nav`) ; `.rows__head` en `top: calc(var(--nav-h) + var(--space-xl))`, `scroll-padding-top` 96 px
- [x] 20. Radios-onglets gardés (53) · preuve : sans objet, le Switcher est en liens `role="tab"` ; tous les panneaux visibles sans script, `hidden` posé par le script seulement, flèches, Home et End (`carte.astro`)
- [x] 21. Vidéo de fond (28a, 28b) · sans objet : aucune vidéo
- [x] 22. Reveal sous `.js` seulement (62) · preuve : `page.css:144` ; un seul reveal, les quatre tuiles du bento, `translate` 28 px + `opacity` en `--dur-long` `--ease-out`, décalage 70 ms
- [x] 23. États d'input (39a) · sans objet : aucun champ ; la réservation est le lien Zenchef d'origine, conservé tel quel (`resto.zenchef`)
- [x] 24. Tooltip et auto-rotation (17, 18) · sans objet : aucun tooltip, aucune auto-rotation (le carrousel d'origine est déjà retiré)
- [x] 29. Aucun faux envoi (70) · sans objet : aucun formulaire, donc aucun faux « Réservé ! »
- [x] 30. SVG décoratifs `aria-hidden` (33) · sans objet : aucun `<svg>` inline ; le logo est une `<img alt>`
- [x] 48. Hover : un signal, sur le conteneur, pas de rebond, pas de toast (11, 12, 16) · preuve : tout `:hover` sous `@media (hover: hover)` ; rangées : soulignement du h3 ; primaire : lève de 2 px et tourne d'un degré (physique Sticker) ; lignes de la carte et tuiles non interactives : aucun hover
- [x] 49. `:active`, `:disabled`, contrôles 44 à 52 px (26b, 39b) · preuve : `.btn:active`, `.btn--primary:active` (pousse sur son ombre), `.chip:active`, `.row:active`, `.btn:disabled` ; boutons 52 px, nav 44 px, chips 44 px, menu 44 px
- [x] 56. Un primaire rempli par recette (F4) · preuve : une recette `.btn--primary` ; jamais deux remplis côte à côte (le primaire est toujours à côté d'un contour)
- [x] 58. Une recette de conteneur, pilule limitée aux contrôles (F7) ; un seul pattern de scroll (F8) · preuve : sloplint src sans F7 ni F8
- [x] 63. `::selection`, `caret-color`, `scrollbar-color` (F16) · preuve : `base.css:3-6`
- [x] 72. Responsive (breakpoints rem, capacités, tables restackées, `dvh`, safe-area) · preuve : `60rem`, `40rem`, `24rem` ; `hover: hover` et `pointer: coarse` ; mesuré à 1280, 375 et 320 : `scrollWidth` = largeur de fenêtre sur les 3 routes, bouton Réserver dans la fenêtre. Limite : safe-area non ajoutée à `--gutter` (aucun élément fixé aux bords en dehors du popover, qui suit la gouttière)
- [x] 8. Gate F15, un seul écart de colonnes · preuve : tout passe par `--gap-columns` (64 px, 16 px au téléphone) ; sloplint src sans WARN F15

## Phase 2 : mouvement et états

- **Motion character** : brisk (Sticker : un survol lève de 2 px et tourne d'un degré, un appui pousse sur l'ombre, `--dur-micro` en `--ease-out`). Un seul reveal : les tuiles du bento arrivent une fois, dans l'ordre. Aucun rebond, aucune chorégraphie de scroll.
- **Nav** : forme slab (inchangée) ; sous 60rem un bouton « Menu » / « Fermer » ouvre un popover natif (lumière, Échap, ouverture 220 ms, fermeture à 65 % en `--ease-in`). Pas de barre de réservation basse : la nav collante porte déjà « Réserver » au téléphone et deux primaires pleins se contrediraient (F4).
- **Horaires** : le jour courant (fuseau de Bruxelles) prend un fond lime et une étiquette « Aujourd'hui », ajoutés par script seulement.
- **Switcher** : flèches, Home, End, `tabindex` itinérant ; un lien `/carte/#les-plateaux` ouvre le bon panneau et défile jusqu'aux onglets.
- **Corrections trouvées en rendu** : la photo du néon s'effondrait (16 x 13 px, `justify-self: center` sans largeur) ; le survol du contour sur la bande encre rendait du blanc sur blanc ; les valeurs oklch en dur remontées dans `tokens.css`.
- **Hero review (`self`, pas d'outil Agent)** : fix · 2 findings · 2 resolved (vide trop grand sous les actions à 1280 : le titre des plateaux monte dans le premier écran ; slot néon effondré à 375). Les quatre captures `--stage hero` relues (1280, 1440, 1920, 375).
- **Comp** : Masse, la bande photo tient environ la moitié du premier écran dans la comp comme dans le build ; Intervalle, la comp laissait un vide sous les actions, le build y montre le début des plateaux (écart voulu) ; Entrée, l'œil va à la photo puis au titre, dans les deux. Plus grand écart : liens typographiques de la comp devenus pastilles dans le build. Stamp : `comp: 2 built, no key · c1 chosen · reproduced (checked at 1280x800)`.

## Phase 3 · QA

- **Sweep** · `sloplint src --render --kept` sur 3 routes : 0 FAIL, 0 REFLEX, 3 WARN (77 sur /carte/, 2 WARN kept sur la page d'origine non rendue). Avant : 50 FAIL, 10 REFLEX.
- Corrections : F59 (écart hero vers plateaux 104 px passé à 120 px), 49b (lien « Commander en ligne » raccourci sur /restaurant/, ne passe plus à la ligne à 320), 34 (`overflow-x: clip` aussi dans Base.astro, était déjà dans base.css:2).
- WARN 77 /carte/ : page-outil de 4 sections, une liste de 286 articles ; `dismissed`.
- Finish review : auto-notation (`self`, pas d'outil Agent) : 0 finding ouvert.
- [x] 7. Sloplint rendu sur le site construit · preuve : `.logs/sw-sloplint3.log`
- [x] 16. 0 FAIL, 0 REFLEX, render tourné · preuve : `.logs/sw-sloplint3.log`
