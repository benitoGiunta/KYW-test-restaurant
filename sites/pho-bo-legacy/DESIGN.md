**Hallmark · v2.0.0 · variante legacy KYW**
- **Redesign** : full (contenu et routes gardés, système et composition changés).
- **Before** : `.hallmark/before.txt`, `before.json` (24 liens, 8 champs, 6 handlers), AUDIT.md.
- **Keeps** : routes accueil et carte (les huit catégories deviennent des ancres de /carte/), lien de commande `https://www.phobo.be/shop/`, `tel:`, rouge cerise de la marque, logo script, les 40 articles et leurs prix, horaires, paiements.
- **Files** : `src/styles/{tokens,base,page}.css`, `src/data/{site.ts,carte.json}`, `src/components/`, `src/pages/`.
- **Shape** : Split Studio (draw b6a70a), macrostructure d'origine : boutique à comptoir, one-page + carte.
- **Theme** : Halftone, dealt 1/3, seed `restaurant-namur-vietnamese-street-6bd7·f30a43d1·2026-12-01·r0`. Écartés : Squeeze (vert forêt, hors de la matière crème et rouge de la marque), Hum (papier à bords déchirés, jaune pâle, tire vers la garderie).
- **Chrome** : nav en barre de mât (logo à gauche, carte, horaires, téléphone, bouton Commander). Swap du tirage « search-led bar » : 40 articles, aucune recherche utile en phase 1. Pied en colonnes d'index.
- **Hero** : Stage en split, titre Alfa Slab One, une phrase, deux actions ; bol de phở détouré sur un puits à trame.
- **Signature** : le bol de phở détouré sur un puits crème fondu en points vermillon.
- **Sections** : hero, rayons (index), panneau phở spécial (étiquette), bande de commande vermillon, horaires et adresse, pied. Tirage « Figures et Statement » évité.
- **Material** : photos réelles du client (détourés 600 à 1536 px, une photo d'emporter) ; aucune photo de salle, de façade ni de personne : le tirage « les gens au travail » est refusé par la matière.
- **Comp** : `comp.md`, c1 choisie.
- **Sweep** : phase 3.
- **Swaps du draw** : nav search-led remplacée par une barre de mât ; « la salle en pleine page » remplacée par la photo réelle d'emporter dans la bande ; « prochains créneaux » sans objet (pas de réservation, commande en ligne).

## Approche
Macrostructure : boutique à catalogue (empreinte `Slab|Sans|Rule|Button|Cutout|none`). Posture : Counter (la commande ouvrait), calme, aucun pattern de scroll. Dérogations : flocons et bandeau supprimés (gate 62, 44c) ; `vh` sans objet ; waive 8 et 83 au CSS. Test miroir : un voisin en street food obtiendrait une vignette-grille et un CTA centré ; ici la carte est une liste à prix et le bol est une affiche : changé, dit.

## Tokens (depuis `src/styles/tokens.css`)
Papier `--color-paper` crème, encre `--color-ink` brun-noir, spot `--color-accent` vermillon, `--color-accent-deep` pour la bande et les états pressés. Display Alfa Slab One 400, corps Chivo 400/500/700. Rayons 0 / 3 px / pilule, filets 1 px et 3 px, pas d'ombre. Conteneur 1440 px, gouttière 64 px, colonnes 32 px.

## Composants
- **Carte** : Rows (code col. 1, nom et description col. 2, prix Alfa Slab One à droite, `tabular-nums`), tag « Végétarien » en pilule de texte (jamais l'émoji d'origine), un puits photo par rayon dans la colonne latérale (réf. layout.md § 5, F6, F24, F25).
- **Horaires** : Schedule en `<dl>`, `<time>`, dimanche en `--color-muted` sans barré, dits une fois et placés en fin de page (69). Jour courant : `is-today` posé par script (fuseau Europe/Brussels), pastille « Aujourd’hui » et ligne d’état « Ouvert maintenant, jusqu’à … » ou « Fermé en ce moment. Ouverture … » calculée depuis les horaires habituels.
- **Pied** : colonnes d'index (carte, venir, payer), `data-credits`, KywFooter ensuite ; ni « Tous droits réservés » ni newsletter.
- **Photo** : `<figure>` / `data-slot`, `width`/`height`, hero `fetchpriority="high"`, le reste lazy, légende = un fait.

## Sur-utilisation
- [x] 1. Hallmark lu avant chaque étape (SKILL.md, themes/halftone.md, texture.md § 2, gates via sloplint) · preuve : `.hallmark/log.json`, stamp `page.css:1-8`
- [x] 2. Deal puis draw tirés au journal partagé · preuve : `.logs/legacy-deal.log`, `legacy-draw.log`, entrée du journal
- [x] 3. Scaffold du thème, jamais de couleur à la main · preuve : `src/styles/tokens.css`
- [x] 4. Audit avec `sloplint --before` · preuve : `.hallmark/before.txt`
- [x] 5. Comp deux variantes avant le build · preuve : `comp.md`, `.hallmark/comps/`
- [x] 6. sloplint rendu sur URL locale · preuve : `.logs/legacy-sloplint3.log` (1 FAIL 34, faux positif : `overflow-x: clip` est dans `base.css:2`)
- [x] 7. Revue visuelle du hero (auto-notation `self` : pas d'outil sous-agent) : ship, 1 finding résolu (Commander de la nav passé en contour pour garder un seul primaire rempli au premier écran) · preuve : `.hallmark/shots/localhost-4321-pho-bo-legacy-hero-*.png`, `.logs/legacy2-sloplint3.log` (0 FAIL)
- [x] 2. Pas de `transition: all` ni d'animation de géométrie (10a) · preuve : `page.css` (transitions listées : couleur, opacity, transform)
- [x] 6. `:focus-visible` partout, instantané, 3:1 (26a, 15) · preuve : `base.css:6`, `page.css` (« contrastes des focus sur fonds sombres » : bande et pied), mesure clavier `legacy2-test2`
- [x] 7b. Fallback reduced motion sur chaque animation, contenu visible sans script (27, 62) · preuve : `page.css` bloc `prefers-reduced-motion`, mesure : opacité des `[data-reveal]` = 1 sans JS et en mouvement réduit (`legacy2-test`)
- [x] 17. Hero sans `vh` (6a) · preuve : `grep "vh" page.css` vide ; hero en flux, hauteur par le contenu
- [x] 19. Sticky non superposés (56) · preuve : nav `sticky top 0` à `--z-sticky-nav` 300, `.cat__side` à `top: nav-h + 24` (mesure 115 px sous la nav de 91 px), `scroll-padding-top` 96 px (> nav) : ancre `#extras` à 96 px
- [x] 20. Radios-onglets (53) : sans objet, aucun switcher (liste unique, ancres)
- [x] 21. Vidéo de fond (28a, 28b) : sans objet, aucune vidéo
- [x] 22. Reveal sous `.js` seulement, un seul recette (`data-reveal`, IntersectionObserver) · preuve : `page.css` « mouvement », `Base.astro` script
- [x] 23. États d'input (39a) : sans objet, aucun champ (commande en ligne externe, pas de formulaire de réservation : le lien d’origine `phobo.be/shop/` EST la commande)
- [x] 24. Tooltip et auto-rotation (17, 18) : sans objet
- [x] 29. Aucun faux envoi (70) : sans objet, aucun formulaire
- [x] 30. SVG décoratifs : aucun SVG ni canvas
- [x] 48. Hover : `@media (hover: hover)`, un signal par conteneur (fond de la ligne d'index, contour/fond des boutons), aucun rebond, aucun toast
- [x] 49. `:active` sur boutons, liens, index, jump, menu ; `:disabled` du bouton défini ; contrôles 44 à 52 px (menu 52, boutons 48, liens 44, `pointer: coarse` pour le pied)
- [x] 56. Un seul primaire rempli par recette (`.btn`), nav en contour (`.btn--outline`), bande en `.btn--paper`
- [x] 58. Un pattern de scroll : aucun (posture Counter) ; pilules limitées aux tags et au bouton jump
- [x] 63. `::selection`, `caret-color`, `scrollbar-color` · preuve : `base.css:3-5`
- [x] 72. Responsive : breakpoints 60rem et 40rem, `hover`/`pointer`, `overflow-x: clip` html et body, mesure `scrollWidth` = largeur à 375, 768 et 1440 (`legacy2-test`)

## Phase 2 : interactions, mouvement, états
- **Nav** : barre de mât sticky 91/75 px ; sous 60rem les liens passent dans un menu `popover` natif (bouton « Menu », fond voilé, fermeture au clic sur un lien) ; `Commander` en contour dans la barre. Skip link et `main tabindex="-1"`.
- **Mouvement (calme)** : à l'arrivée la trame de points fond (900 ms) puis le bol se pose (échelle 0,96 vers 1, 700 ms) ; un seul reveal (`data-reveal` : index, panneau phở, horaires) ; reduced-motion : tout statique.
- **Signature** : la trame vermillon du puits ; le bol sort de la trame.

## Phase 3 : sweep, QA, rapport
- **Sweep** : `sloplint --render --kept` 0 FAIL, 0 REFLEX, 1 WAIVED (44c carte), WARN 28a et `kept` levés (voir RAPPORT.md § 3).
- **QA** : index mobile (titre contre prix) corrigé ; bande de la carte étoffée d'une photo (gate 77) ; écarts de la carte à `--space-3xl` (gate 59) · preuve : mesures 375/390, capture 1440 de la bande.
- **Finish review** : auto-notation `self` (pas d'outil sous-agent) : ship ; écart stamp/page : aucun.
- [x] 1 à 72 : cases cochées en phases 1 et 2 (ci-dessus) ; points Floor/Reflex/Finish restants vérifiés par sloplint (0 FAIL, 0 REFLEX) et mesures navigateur ; images sans casse, noindex et pied KYW sur les 3 routes · preuve : RAPPORT.md § 3 et § 4

Révision 1 (01/12/2026) : display passé d'Ultra à Alfa Slab One (même genre slab ultra-gras, mais avec le sous-ensemble vietnamien : le « ở » tient le poids). Pied du site en `<section aria-label>` ; JSON-LD Restaurant, canonique et OG ajoutés dans `Base.astro`.
