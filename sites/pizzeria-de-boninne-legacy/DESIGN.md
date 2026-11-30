**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full : contenu et wiring gardés, système et composition changés
- **Before** · `.hallmark/before.txt` : 8 FAIL, 10 REFLEX, 3 WARN
- **Keeps** · one-page ; fond sombre noir et or ; routes `#menu` (devient `#carte`), `#about` (`#histoire`), `#contact` ; trois PDF ; `tel:081211113` ; Facebook ; lien d'itinéraire ; formulaire à quatre champs
- **Files** · `src/styles/{tokens,base,page}.css`, `src/components/*`, `src/pages/{index,404}.astro`, `src/data/{site.ts,carte.json}`
- **Shape** · Letter (draw b8f910), macrostructure d'origine : one-page à sections empilées ; empreinte `H|P|rule|Button|Image|-`
- **Theme** · Darkroom, dealt 1/3, seed `restaurant-namur-wood-fired-pizza-bbc1·70c92b5d·2026-11-30·r0`. Écartés : Vellum (clair, papier, contredit le noir de la marque), Midnight (bleu froid, l'or du client devient l'ambre de Darkroom)
- **Chrome** · nav : masthead, logo à gauche (fondu `lighten` sur le fond), trois ancres et le téléphone · pied : lettre de clôture
- **Hero** · Index (draw) : titre de sept mots, une phrase, deux actions, et l'index des neuf rubriques de la carte avec le prix de départ
- **Signature** · l'index de la carte du hero, chaque rubrique une ligne à filet avec son « dès » prix
- **Sections** · Hero (index) · Four (photo pleine largeur, sans titre) · Carte (feuille de collection en Rows + trois PDF) · Histoire (texte, photo, trois valeurs) · Horaires et adresse + formulaire · Pied
- **Material** · real : carte de 86 plats, horaires, adresse, téléphone, « depuis 12 ans », photo du client · pictures : photo du client (illustrative), une photo de bibliothèque créditée · absent : avis, notes, GPS, e-mail, fondateurs
- **Comp** · 2 built, no key · c1 chosen
- **Sweep** · phase 3

## Thème
Darkroom (amber). Ground `--color-paper` oklch(12.5% 0.008 55), ink `--color-ink`, signal ambre `--color-accent` (l'or du client, ramené à l'ambre du thème). Écartés : voir Picks.

## Approche
Macrostructure one-page (Letter). Posture : hero Index (la carte ouvrait la conversation), calme, aucun pattern de scroll. Dérogations : carrousel et fond Pexels abandonnés (83), cartes à icônes remplacées par Rows et trois PDF en bandes (3), bandeau de septembre supprimé (périmé), `waive 8` sur la séquence du client.

## Composants
- **Carte** : Rows, titre de rubrique col. 1 à 4, plats col. 5 à 12, prix tabulaires à droite, filets (F6, F24). « Nouveau » en texte ambre, sans pastille.
- **Horaires** : Schedule en `<dl>`, jour fermé en `--color-muted`, jours fériés en note ; dits une fois, à la fin.
- **Pied** : lettre de clôture (mot d'adieu, adresse, téléphone, Facebook, crédits photo) puis KywFooter.
- **Photo** : `<figure data-slot data-alt>`, `width`/`height`, WebP, noir et blanc par `base.css`, légende = un fait et le crédit.
- **Barre de réservation** : fixe en bas, téléphone et lien vers le formulaire.

## Sur-utilisation
- [x] 1. Hallmark audit lancé (sloplint --before) · preuve : `.hallmark/before.txt`
- [x] 2. Deal, draw, scaffold, stamp · preuve : `src/styles/page.css:1-4`, journal `$LOG`
- [x] 3. Comp avant build (2 comps, choix écrit) · preuve : `comp.md`
- [x] 4. Photos de bibliothèque par `theme.mjs photos --seed b8f910` · preuve : `src/components/Four.astro`
- [ ] 5. sloplint --render complet (toutes pages et largeurs) : phase 3 ; hero stage fait en phase 2 : 0 FAIL, 0 REFLEX, 2 WARN 28a (images sous le pli, `note`), 1 NOTE 58 (texte du client) · preuve : `.logs/sloplint.log`

### Phase 2 (30/11/2026)
- **Comp, trois questions** · Masse : le titre en capitales extra-condensées à gauche (comp : 5 lignes serrées qui remplissent la hauteur ; réalisé : 3 lignes à 11 vw, plafonné à 10,5 rem pour garder les actions dans les 800 px). Intervalle : titre, phrase, actions puis index, même ordre que la comp ; l'index tient neuf rubriques au lieu de trois. Entrée : aucune (Darkroom est « still »). Plus grand écart : la masse du titre (comp plus lourde, police non condensée) ; gardé plus léger pour que neuf rubriques et deux boutons tiennent au premier écran. Capture : `.hallmark/shots/p2-comp-c1.png` / `p2-live-1280.png`.
- **Hero review** : auto-notation `self` (pas d'outil sous-agent) : 44a contenu bas, résolu (centré, `justify-content: center`) ; 34 figure du four à 427 px sur 375, résolu (`width: 100%`, `min-height: 0` en mobile) ; masse du titre, résolu.
- **Nav** : masthead collant 72 px à `--z-sticky-nav`, logo 64 px, « Réserver au 081 21 11 13 » en secondaire (le primaire rempli reste dans le hero, la barre et le formulaire, jamais visibles ensemble : la barre n'apparaît qu'après les actions du hero et se retire devant le formulaire), lien actif `aria-current`, sous 60rem `<nav popover>` (Échap et clic extérieur natifs, fermeture au clic sur un lien). Switcher de carte refusé : 86 plats restent en une feuille indexée par le hero (recherche de page et impression).
- **Motion** : still. Un seul reveal : les deux photographies montent de 8 px sur `--dur-long`, visibles sans script et sous reduced motion. Hover : le prix de la ligne d'index passe à l'ambre, rien d'autre ne bouge.
- **Formulaire** : `data-endpoint=""`, `novalidate`, label visible, placeholder = format, validation au blur puis à l'input, aide `min-height: 1lh`, message « Rien n’a été envoyé : ce formulaire n’est pas encore relié ».
- [x] 2. Pas de `transition: all` ni de géométrie animée (10a) · preuve : `grep "transition" page.css` (couleurs, opacité, transform)
- [x] 6. `:focus-visible` partout, instantané · preuve : `base.css:5`, `page.css` (champs : ring inset)
- [x] 7. Reduced motion et contenu visible sans script · preuve : test Playwright : opacité 1 en reduced motion et sans JS (`.logs/pdb-test.log`)
- [x] 17. Hero en `svh` · preuve : `page.css` `.hero { min-height: calc(100svh - var(--nav-h)) }`
- [x] 19. Sticky non superposés · preuve : nav `top: 0` à 300, barre en bas à 200
- [x] 20, 21, 24. Sans objet : pas de radios-onglets, de vidéo, de tooltip ni d'auto-rotation
- [x] 22. Reveal sous `.js` seulement · preuve : `page.css` `.js [data-reveal]`
- [x] 23. États d'input (hover, focus, invalid, disabled à trois canaux) · preuve : `page.css` bloc `.form`
- [x] 29. Aucun faux envoi · preuve : test de soumission, message « Rien n’a été envoyé »
- [x] 30. Aucun SVG décoratif ajouté
- [x] 48, 49. Un signal de hover, `:active` et `:disabled`, 44 à 52 px (48 à 52 en `pointer: coarse`) · preuve : `page.css` § Boutons
- [x] 56, 58. Un primaire rempli à la fois ; pas de pilule ; aucun pattern de scroll · preuve : captures p2
- [x] 63. `::selection`, `caret-color`, `scrollbar-color` · preuve : `base.css:4-6`
- [x] 72. Breakpoints 60rem et 40rem, `hover: hover`, `pointer: coarse`, safe-area, aucun débordement à 320, 375, 768, 1024, 1440 · preuve : test Playwright (scrollWidth = largeur)
