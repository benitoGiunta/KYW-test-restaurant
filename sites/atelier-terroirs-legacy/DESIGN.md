# DESIGN · L'Atelier Terroirs (variante legacy)

**Hallmark · v2.0.0 · variante legacy KYW**
- Redesign : full. Before : `.hallmark/before.txt` (32 FAIL, 7 REFLEX). Keeps : 8 routes, copie, téléphone, liens externes (fetes, carte-cadeau, réservation en ligne, réseaux), vert profond et terracotta (devenue pêche).
- Files : `src/styles/{tokens,base,page}.css`, `src/layouts/Base.astro`, `src/components/*`, `src/pages/*`.
- Shape : Feature Stack. Theme : Squeeze (dealt 2/3, seed restaurant-namur-belgian-terroir-cd21·2a1fa241·2026-12-11·r0). Écartés : Vellum (parchemin et gothique, trop patrimonial pour une mascotte dessinée), Spore (noir café, perd le vert de la marque).
- Chrome : pilule flottante verte. Hero : Counter. Signature : le téléphone et les prix en figures Gabarito sur le vert.
- Sections : hero, bande photo du bar, formule du moment (figures 24 € et 29 €), suggestions en Rows, bar, vignerons en tuiles, « et aussi » en tuiles, horaires et adresse. Material : photographies du client (aucune de plat). Comp : c1. Sweep : phase 3.
- Draw 5508e9 : repris tel quel (Feature Stack, Counter, floating pill, footer statement).

## Approche
Macrostructure conservée : site multipage Odoo, nav pilule, hero d'accueil, carte, pages d'offres. Posture calme, aucun scroll animé. Dérogations : bandeau carte-cadeau pleine largeur devenu tuile (83) ; bouton flottant remplacé par le compteur et la nav (réservation toujours à portée) ; cookies et snippet cassé supprimés (`dropped`). Test miroir : un voisin vert + crème obtiendrait un site à ardoise ; ici le vert devient tout le fond et le téléphone est la figure, ce qui change la décision de couleur du fond.

## Thème (tokens.css)
Papier `--color-paper` vert oklch(41% .10 154), encre blanc chaud, accent pêche (contrôles seulement), carte blanche chaude une fois par page. Gabarito 800 (titres, prix), Manrope 500/700 (texte). Polices auto-hébergées (`public/fonts`).

## Composants
- Carte : Rows, titre colonnes 1 à 5, prix à droite en `tabular-nums`, filets 1 px, mobile titre + prix sur une ligne. Rubriques en pastilles d'ancre.
- Horaires : Schedule en `<dl>`, `<time>`, dimanche en `--color-muted` non barré, une fois (accueil, fin de page).
- Pied : statement (accroche factuelle, téléphone en figure, adresse), plan, réseaux, crédits, puis KywFooter.
- Photo : `<figure>` `width`/`height`, hero-bande `fetchpriority="high"`, autres lazy, légende = un fait ; images des vins créditées « à confirmer ».
- Nav : pilule, `<details>` en dessous de 70 rem (comportement abouti en phase 2).

## Sur-utilisation
- [x] 1. Floor, sloplint src · preuve : `.logs/legacy-slop2.log` (reste le faux positif 34, base.css porte overflow-x: clip)
- [x] 2. Deal, draw, scaffold, stamp · preuve : `src/styles/page.css:1-5`
- [x] 3. Comp avant build · preuve : `comp.md`
- [x] 4. Gate 19 : aucun tiret cadratin ou demi-cadratin · preuve : contrôle Python sur `src` et `dist`
- [x] 5. Gate 54 : eyebrows supprimés avant `h2` · preuve : sloplint
- [x] 6. :focus-visible partout, instantané, 3:1 (26a, 15) · preuve : `base.css:21` (focus oklch 88 % : 5,8:1 sur le vert), `page.css` `.field :focus-visible`, `.tile:has(> a.link:focus-visible)` ; contraste mesuré (script scratchpad) : muted sur paper-2 4,86, bordure de champ 3,3 à 4,4
- [x] 2. Pas de `transition: all` ni d'animation de géométrie (10a) · preuve : `page.css` (`translate`, `opacity`, `background-color`, `border-color`, `text-decoration-color` seulement) ; grep `transition: all` : 0
- [x] 7. Fallback reduced motion et contenu visible sans script (27, 62) · preuve : `base.css:25` (durées 0,01 ms), `page.css` `.nav__menu` (fondu seul), test JS coupé : h1, burger et menu natif (popover) visibles
- [x] 17. Hero en `svh` (6a) · preuve : `page.css` `.hero { min-height: calc(100svh - 6.5rem) }`, aucun `vh` nu
- [x] 19. Sticky non superposés (56) · preuve : seule la nav est `fixed` (`--z-sticky-nav`), `scroll-padding-top` 96 px, `.cat scroll-margin-top` 6 rem
- [x] 20. Radios-onglets gardés (53) : n/a, aucun switcher (carte = rubriques en ancres, une seule page)
- [x] 21. Vidéo de fond (28a, 28b) : n/a, aucune vidéo ; photo du hero `eager` + `fetchpriority="high"`
- [x] 22. Reveal sous `.js` (62) : aucun reveal posé. Raison : Motion de Squeeze « state only, no reveal, no parallax, no loop » (`themes/squeeze.md` § Motion) ; le mouvement est limité aux états (pression, anneau, tuile qui s'éclaircit, menu en fondu)
- [x] 23. États d'input (39a) · preuve : `page.css` `.field` (bordure 2 px constante, anneau en outline inset, `aria-invalid`, disabled par opacité + curseur + pointillé)
- [x] 24. Tooltip et auto-rotation (17, 18) : n/a, aucun tooltip ni boucle
- [x] 29. Aucun faux envoi (70) · preuve : `src/scripts/site.js` (message « Rien n’a été envoyé : ce formulaire n’est pas encore relié. », `data-endpoint=""`, `novalidate`)
- [x] 30. SVG décoratifs `aria-hidden` (33) · preuve : `Nav.astro` burger
- [x] 48. Hover : un signal, conteneur, pas sur non-interactif, pas de rebond, pas de toast (11, 12, 16) · preuve : `page.css` tuiles (`:has(> a.link)`, lien étiré), tout sous `@media (hover: hover)`
- [x] 49. `:active`, `:disabled`, contrôles 44 à 52 px (26b, 39b) · preuve : `.btn` 48 px, burger 44, chips 44, `.link` 44 sous `(pointer: coarse)` ; contrôle Playwright à 375 : 0 cible sous 44 px
- [x] 56. Un primaire rempli (F4) : une seule recette (pêche) ; hero et nav, jamais deux côte à côte (compteur et « Voir la carte » en contour, envoi du formulaire de réservation en contour) · preuve : `index.astro`, `reservation.astro`
- [x] 58. Une recette de conteneur, pilule limitée aux contrôles (F7) ; un seul pattern de scroll : aucun
- [x] 63. `::selection`, `caret-color`, `scrollbar-color` (F16) · preuve : `base.css:20-22`
- [x] 72. Responsive · preuve : breakpoints rem 60/40 (+ 70 rem pour la nav pilule, + 80 rem pour les tuiles 4 colonnes), `--pad-x` avec safe-area, horaires en `dl` restackée, aucun débordement à 320/375/768/1280/1920 sur 9 pages (contrôle Playwright)

## Phase 2 : décisions
- Nav : menu `popover` natif (Échap, clic extérieur, `aria-expanded` synchronisé), forme « floating pill » inchangée.
- Hero : la photo du bar entre dans le hero (bande qui remplit le reste du premier écran, plafonnée au conteneur car la source fait 1200 px). Revue hero : `self` (pas d'outil Agent), ship, 1 finding (bande trop fine à 800 px de haut) résolu par `min-height: 11rem`.
- Jour courant dans les horaires (`aria-current="date"`), sans état ouvert/fermé : les coupures entre midi et soir ne sont pas connues.
- Tuiles « Et aussi » cliquables en entier (lien étiré), rubrique de la carte choisie par `aria-current`.
