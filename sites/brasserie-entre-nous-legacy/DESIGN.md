**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full (contenu et wiring gardés, système et composition changent)
- **Before** · 204 FAIL, 55 REFLEX, 16 WARN (`.hallmark/before.txt`) ; carte en images, cookies plein écran, hero stock
- **Keeps** · une page, ancres (carte, horaires, accès, services, contact), `tel:` +32 81 22 16 31, `mailto:`, Facebook, Instagram, formulaire de contact, adresse et lien Google Maps
- **Files** · `src/pages/index.astro`, `404.astro`, `src/components/*`, `src/data/site.ts`, `carte.json`, `src/styles/{tokens,base,page}.css`
- **Shape** · Narrative Workflow (draw 4a4090), macrostructure one-page conservée ; Statement et Steps laissés de côté comme le draw le demande
- **Theme** · Darkroom, dealt 1/3, seed `restaurant-namur-belgian-brasserie-2a41·4eaaae86·2026-12-01·r0` ; colourway rouge (le rouge des boutons d'origine). Écartés : Vellum (parchemin clair et gothique, contredit la fumée et le noir), Midnight (bleu froid, étranger à la grillade)
- **Chrome** · nav slab (barre pleine largeur `paper-3`, nom, 5 ancres, un bouton Réserver) · footer letter close (mot de fin en condensé, adresse, contacts, crédits)
- **Hero** · Ledge : champ photo haut en noir et blanc, titre et phrase posés au socle ; réservation et carte en actions. Origine : photo plein écran
- **Signature** · le bifteck fumant imprimé noir et blanc profond au-dessus du nom en condensé 200
- **Sections** · Hero · Carte (Switcher en 6 chapitres, Rows) · Coin du boucher (Figures : trois prix) · Salle (Showcase pleine largeur sans titre) · Horaires et accès (Schedule + adresse) · Services et paiement (Split, Rows, photo) · Réservation (Band, téléphone en grand, formulaire) · Pied
- **Material** · réel : carte et prix, horaires, adresse, téléphone, e-mail, services, paiements, réseaux · images : hero banque d'images du site d'origine, deux photos libres Wikimedia, toutes marquées placeholder · absent : avis, histoire, équipe, baseline, presse
- **Comp** · 2 construites, c1 choisie (`comp.md`)
- **Sweep** · phase 3

## Approche
Macrostructure : Narrative Workflow en une page, empreinte `Heading|Body|Divider|Button|Image|Reveal`. Posture : hero Ledge (le plein écran photo d'origine devient champ haut + socle), calme (aucun scroll chorégraphié), routes inchangées (`/` et 404). Dérogations : `100vh` remplacé par `100dvh` (6a) ; carte Google sur clic remplacée par un lien d'itinéraire (aucune donnée envoyée) ; formulaire sans envoi réel, `data-endpoint=""` (70) ; bandeau cookies supprimé (aucun traceur, `dropped` : cookies) ; drapeaux de langue supprimés (`dropped` : site mono-langue en maquette). Test miroir : un voisin avec le même site aurait un hero plein cadre sur la viande ; ici le hero est un champ tenu au-dessus d'un socle et la carte est un Switcher, pas un téléchargement d'images.

## Thème
Darkroom : socle noir chaud, encre blanc fibre, rouge unique pour les contrôles, condensé 200 en capitales, rayon 0, photographies en noir et blanc par filtre (`grayscale(1) contrast(1.18)`).

## Composants
Carte : Switcher en tablist (premier panneau visible sans script, les autres masqués seulement quand le script a démarré), Rows : nom en colonnes 1 à 5, description 6 à 9, prix à droite en tabular (F6), filets 1 px, nom et prix visibles à 375 (F25). Une ligne sans prix lisible (tagliatelles pesto roquette) porte le slot `.fill` « prix à confirmer ». Horaires : Schedule en `<dl>` et `<time>`, dimanche en muted sans rayure, jour courant en étape de surface (phase 2), dits une fois. Pied : letter close, 200 à 400 px, adresse, téléphone, e-mail, réseaux, `data-credits`, puis KywFooter. Photos : `<figure data-slot data-alt data-placeholder>`, width et height, hero `fetchpriority="high"`, les autres lazy.

## Phase 2 : interactions
Nav slab, bouton Menu (Popover, `popovertarget`) sous 60rem : le panneau tombe sous la barre en 220 ms (`--ease-out`), se referme en 140 ms (`--ease-in`), se ferme au clic sur un lien et au passage au bureau ; libellé Menu/Fermer. Jour courant (`Europe/Brussels`) : fond `paper-2`, filet rouge en `box-shadow` inset, mention « (aujourd’hui) ». Caractère de motion : still (Darkroom) ; un seul reveal, la photographie qui se lève de 8 px. Colonnes : deux gouttières seulement (64 et 32 px, F15).

## Sur-utilisation
- [x] 1. Audit sloplint --before et AUDIT.md · preuve : `.hallmark/before.txt`
- [x] 2. Approche conservée, macrostructure et dérogations · preuve : § Approche
- [x] 3. Deal, draw, scaffold, stamp · preuve : `src/styles/page.css:1-7`, `.hallmark/log.json`
- [x] 4. Comp avant build, deux comps · preuve : `comp.md`, `.hallmark/comps/c1.png`
- [x] 5. Pages statiques et build · preuve : `dist/brasserie-entre-nous/legacy/index.html`, `404.html`
- [x] 6. sloplint src --render sans FAIL sauf faux positif 34 sur Base.astro (overflow-x: clip porté par base.css) · preuve : `.logs/legacy-sloplint3.log`
- [x] 2. Pas de `transition: all` ni d'animation de géométrie (10a) : transitions listées sur `background-color`, `color`, `border-color`, `opacity`, `transform` · preuve : `grep "transition: all" src` vide, `page.css:23-35`
- [x] 6. `:focus-visible` partout, instantané, 3:1 (26a, 15) : anneau 2 px `--color-focus` global, en retrait (`outline-offset: -2px`) sur les champs · preuve : `base.css:6`, `page.css:151`, parcours clavier Playwright (12 arrêts, outline solide)
- [x] 7. Mouvement réduit sur chaque animation, contenu visible sans script (27, 62) : règle globale `base.css:25`, reveal à l'état final sous `prefers-reduced-motion`, panneaux de carte tous visibles sans script · preuve : `page.css:176`, mesure `opacity=1` JS coupé et mouvement réduit
- [x] 17. Hero en `dvh` (6a) : `min-height: calc(100dvh - var(--nav-h))` au bureau, `38dvh` pour la photo au téléphone · preuve : `page.css:67-73`
- [x] 19. Sticky non superposés (56) : seule la nav est sticky (`--z-sticky-nav`), `scroll-padding-top` = nav + 24 px · preuve : `page.css:3,41`, ancre `#horaires` à 88 px mesurée à 375
- [x] 20. Radios-onglets gardés (53) : onglets `role="tablist"` (boutons, pas de radios), premier panneau visible sans script, flèches, Début et Fin · preuve : `Carte.astro`, test clavier
- [x] 21. Vidéo de fond : sans objet, aucune vidéo (28a, 28b)
- [x] 22. Reveal sous `.js` seulement (62) : un seul reveal, la photographie de la salle et celle du comptoir se lèvent une fois (8 px, `--dur-long`) · preuve : `page.css:173-176`, `Base.astro` (IntersectionObserver)
- [x] 23. États d'input (39a) : bordure constante 1 px, anneau en retrait, erreur `--color-error` + message + `aria-invalid`, désactivé par opacité, curseur et attribut · preuve : `page.css:146-158`, capture `.hallmark/shots/p2-m-form-erreur.png`
- [x] 24. Tooltip et auto-rotation (17, 18) : aucun tooltip, aucune rotation ; seul chargement : barre `scaleX` du bouton (`aria-busy`) · preuve : `page.css:33-35`
- [x] 29. Aucun faux envoi (70) : `data-endpoint=""`, `novalidate`, message « Rien n'a été envoyé : ce formulaire n'est pas encore relié. Réservez par téléphone au … » ; chemins chargement, succès et échec codés pour le jour où l'endpoint existe · preuve : `Reservation.astro`, test `status2`
- [x] 30. SVG décoratifs : aucun `<svg>` ni `<canvas>` sur la page (33)
- [x] 48. Hover : un signal par contrôle, jamais sur un non-interactif (lignes de carte, horaires inertes), aucun rebond, aucun toast (11, 12, 16) · preuve : `page.css:31-34,46,50,86,152`
- [x] 49. `:active`, `:disabled`, contrôles de 44 à 52 px (26b, 39b) : boutons 48 px, nav 44 px, onglets 48 px, champs 48 px, liens en 44 px au pointeur grossier · preuve : `page.css:27-30,179`, mesure des boutons de nav à 375 (44 px)
- [x] 56. Un primaire rempli (F4) : « Réserver au … » dans le hero, « Envoyer le message » plus bas ; « Réserver » de la nav est un contour (jamais deux remplis côte à côte)
- [x] 58. Une recette de conteneur (filets 1 px, rayon 0), aucun scroll chorégraphié (F8) : mouvement still · preuve : `page.css:1-7`
- [x] 63. `::selection`, `caret-color`, `scrollbar-color` (F16) : `base.css:5,7`, rail des onglets en `scrollbar-color` thémé
- [x] 72. Responsive : deux breakpoints `60rem` et `40rem`, `(hover: hover)`, `(pointer: coarse)`, `dvh`, gouttière 16 px au téléphone avec `env(safe-area-inset-*)` (`base.css` `.container`), rail d'onglets défilant, aucune table · preuve : `scrollWidth` 375, 768 et 1440 = largeur de fenêtre
