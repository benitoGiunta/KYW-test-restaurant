**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** : full, contenu et wiring gardés, système et composition neufs.
- **Before** : 110 FAIL, 24 REFLEX, 6 WARN (`.hallmark/before.txt`).
- **Keeps** : 5 routes (/, /loco, /la-carte, /business-lunch-event, /contact), liens Facebook et Instagram, tel, mail, hero photo pleine largeur, ton, 15 recettes et 3 niveaux de prix. `dropped` : /actu (vide), vidéo du hero, bandeau cookies Wix.
- **Files** : `src/styles/{tokens,base,page}.css`, `src/components/*`, `src/pages/*`, `src/data/*`.
- **Shape** : Catalogue (carte sur plusieurs pages). Macrostructure d'origine : multipage Wix, hero photo, carte lisible en trois colonnes de prix.
- **Theme** : Halftone, dealt 1/3, seed `restaurant-namur-sandwich-salad-1e16·6df7516c·2026-11-30·r0`. Écartés : Hum (papier grainé jaune, trop enfantin pour un lunch de bureau), Werkstatt (primaires bleu et jaune en doublon des tuiles du logo, la carte en capitales Jost contredit F9). Choisi : le crème et le vermillon prolongent la page crème et l'orange du O ; l'encre brun-noir remplace les noirs purs.
- **Chrome** : nav masthead (swap du « search-led bar » du draw : rien à chercher sur un site de 5 pages), pied colophon.
- **Hero** : Poster (draw b85aab), swap : le draw demandait « les prochains créneaux en boutons », inventé, remplacé par un appel téléphonique.
- **Signature** : les quatre tuiles L-O-C-O du client en bande pleine largeur sous le hero.
- **Sections (accueil)** : hero, bande de lettres, aventure, carte en Index, suggestions, business (encre + trame), horaires et adresse, colophon.
- **Material** : photographies du client, 12 + 4 tuiles, bibliothèque 0 (aucune photo de plat fini : à fournir).
- **Comp** : 2 comps, c1 choisi (`comp.md`).
- **Sweep** : phase 3.

# Tokens

Source : `src/styles/tokens.css` (Halftone : papier crème `--color-paper`, encre `--color-ink`, vermillon `--color-accent`, trame `--halftone-size` 12 px). Display Ultra, corps Chivo.

# Approche

Macrostructure : multipage, hero photographique, carte comme page. Posture : calme, aucune chorégraphie de scroll. Motion Halftone (« l'écran ne bouge pas ») : un seul reveal, la bande L-O-C-O se pose tuile après tuile (opacité et 12 px, 420 ms, 90 ms d'écart), sur l'accueil ; rien d'autre ne bouge, les états ne font que changer de couleur. Dérogations : carrousel absent ; `vh` en `dvh` ; pas de formulaire ; gabarit hero, texte, cartes : séquence gardée, composition neuve (`waive 8`). Test miroir : un voisin avec ce même site aurait un hero photo et trois cartes ; ici la carte est un Index de prix en Ultra et la signature est le logo en bandeau.

# Composants

- **Carte** : Rows (nom col. 1 à 5, composition col. 6 à 12), trois prix wrap, sandwich, salade en tête de niveau dans un puits (F6 `tabular-nums`). Pas de Switcher midi/soir : le restaurant ne sert que le midi.
- **Horaires** : Schedule en `<dl>`, samedi et dimanche en `--color-muted` non barrés, jour courant par fond `--color-paper-2`, dits en fin d'accueil et au pied.
- **Pied** : colophon à quatre colonnes (adresse, horaires, téléphone et réseaux, liens), crédit photo, sans « tous droits réservés », puis `KywFooter`.
- **Photo** : `<figure data-slot data-alt>`, `width`/`height`, `srcset`, hero `fetchpriority="high"`, autres lazy, légende factuelle.

# Phase 2 : revue du hero et comp

- **Revue du hero** : pas d'outil Agent en session d'agent, donc auto-notation marquée `self`. Stamp : `hero-review: self · ship, 1 finding · 1 resolved` (titre du puits trop petit face à la comp, passé de 60 px à 72 px à 1280, 3 lignes). sloplint `--stage hero` : 0 FAIL, 0 REFLEX, 5 WARN (49 : étiquettes longues, `white-space: nowrap` posé sur `.btn` en CSS, mesuré sans repli de 320 à 1280), 1 NOTE (84 mots à y = 1500).
- **Comp** (stamp : `comp: 2 built, no key · c1 chosen · reproduced (checked at 1280x800)`) : Masse, le puits d'encre porte le titre et occupe un tiers gauche du hero, comme c1. Intervalle, 40 px entre le puits et le bas de la photo, comme c1. Entrée, titre en capitales basses d'Ultra puis phrase puis deux actions, identique. Plus grand écart : la nav de 72 px et la légende de photo, absentes de c1 (qui n'est qu'un premier écran) ; le titre de c1 faisait 4 lignes à 84 px, le site 3 lignes à 72 px, gardé pour que le puits ne mange pas la photo. Captures : `.hallmark/shots/p2-comp-c1-1280.png` et `p2-live-1280.png`.
- **Nav** : forme masthead sticky, 72 px (64 sous 60rem), liens non trackés, « Réserver au 081/24.10.21 » à droite ; sous 60rem le panneau Popover (fond ombré, libellé Menu/Fermer, `aria-expanded`, fermeture à l'Échap, au clic sur un lien et au passage en bureau) reprend le bouton Réserver en pied de liste ; sans Popover les liens restent en ligne.
- **Rail de la carte** : trois liens soulignés (Wrap à 5,50 €, 6,50 €, 7 €) vers les niveaux, 44 px de haut.
- **Jour courant** : fond papier-2, filet vermillon à gauche, `aria-current="date"`.

# Sur-utilisation

- [x] 1. Aucun dash cadratin ni point médian en prose · preuve : script Python sur `src/`
- [x] 2. Pied KYW sur toutes les routes · preuve : grep `kyw-signature` sur 6 pages
- [x] 3. Noindex et mention sur toutes les routes · preuve : grep des 6 `index.html`
- [x] 4. Tokens seuls, pas de littéral couleur ou police · preuve : sloplint src, 0 FAIL 48
- [x] 5. REFLEX 59 (bandes abouties) et 26b : `waive` reformulés au format à trois champs, acceptés · preuve : `page.css:8,10`, sloplint hero 0 FAIL, 0 REFLEX
- [x] 6. Hero au-dessus du pli à 1280 x 800 : titre, phrase et deux boutons visibles, bande de lettres dès y = 715 · preuve : `.hallmark/shots/p2-live-1280.png`
- [x] 2. Pas de `transition: all`, aucune animation de géométrie · preuve : grep `transition: all` = 0 ; `page.css:20-21,212-214` (couleur, transform, opacity seulement)
- [x] 6. `:focus-visible` partout, instantané, 3:1 · preuve : `base.css:6` (2 px accent-deep sur papier, papier sur la bande encre `page.css:204`), `page.css:22`
- [x] 7. Reduced motion sur chaque animation, contenu visible sans script · preuve : `base.css:28` + `page.css:212` (reveal seulement en `no-preference`) ; mesuré : opacité 1 en reduce et JS coupé
- [x] 17. Hero en `dvh` · preuve : `page.css:95` (`max-height: 80dvh`), aucune unité `vh`
- [x] 19. Sticky non superposés : une seule nav sticky, `--z-sticky-nav` · preuve : `page.css:44` ; ancre `#niveau-1` mesurée à 80 px sous une nav de 67 px
- [x] 20. Radios-onglets : sans objet, aucun switcher (le restaurant ne sert que le midi) · preuve : DESIGN.md § Composants
- [x] 21. Vidéo de fond : sans objet, la vidéo Wix est `dropped` · preuve : DESIGN.md § Keeps
- [x] 22. Reveal sous `.js` seulement · preuve : `page.css:213-214`, `Base.astro` (IntersectionObserver, repli si absent ou en erreur)
- [x] 23. États d'input : sans objet, aucun champ ; la réservation est un appel (`tel:`) conservé du site d'origine · preuve : `Nav.astro`, `index.astro:17`
- [x] 24. Tooltip et auto-rotation : aucun · preuve : grep `title=`, `setInterval` = 0
- [x] 29. Aucun faux envoi : pas de formulaire · preuve : grep `<form` = 0
- [x] 30. SVG décoratifs : aucun `<svg>` en ligne ; tuiles `aria-hidden` · preuve : `Tuiles.astro`
- [x] 48. Hover : un signal par élément, conteneur interactif seulement, aucun bond, aucun toast · preuve : `page.css:29-40,52` sous `(hover: hover)`
- [x] 49. `:active`, `:disabled`, contrôles 44 à 52 px · preuve : `page.css:21-27,209` ; mesuré à 375 et 320 : aucun bouton replié, hauteur 48
- [x] 56. Un primaire rempli : la seule recette vermillon, jamais deux côte à côte (primaire + contour) · preuve : `index.astro:17-18`
- [x] 58. Une recette de conteneur (puits cerclé d'encre, bandes pleines), pilule absente ; un seul pattern de mouvement (la pose des quatre lettres) · preuve : `page.css:212-214`
- [x] 63. `::selection`, `caret-color`, `scrollbar-color` · preuve : `base.css:3-5`
- [x] 72. Responsive : breakpoints 60rem et 40rem, `(hover: hover)` et `(pointer: coarse)`, `--nav-h` 72 puis 64, menu Popover sous 60rem · preuve : `base.css:26-27`, `page.css:201`, mesure : `scrollWidth` = largeur à 375, 320 et 1280 sur 5 routes
