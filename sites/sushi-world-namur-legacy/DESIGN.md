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
