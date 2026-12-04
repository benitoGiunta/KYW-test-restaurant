**Hallmark · v2.0.0 · variante legacy KYW**
- **Redesign** : full (contenu et wiring gardés, système et composition neufs).
- **Before** : `.hallmark/before.txt` (31 FAIL, 8 REFLEX, 5 WARN, thème WordPress), `AUDIT.md`.
- **Keeps** : one-page et ses ancres (#apropos, #menu, #suggestions, #photos, #contact), carte et prix, téléphone, e-mail, liens resto.be, Facebook, Michelin, Gault&Millau, hero poster avec réservation.
- **Files** : `src/pages/index.astro`, `404.astro`, `src/components/`, `src/data/site.ts`, `src/styles/{tokens,base,page}.css`, `public/photos/*.webp`.
- **Shape** : one-page, galerie en Bento Grid (draw : Bento Grid ; on l'applique à la galerie, la page garde sa séquence).
- **Theme** : Atelier, dealt 1/3, seed `restaurant-namur-french-contemporary-acb2·d62cf403·2026-12-04·r0`. Écartés : Vellum (gothique, trop médiéval pour un restaurant de chef contemporain), Carnival (jeux, affiches).
- **Chrome** : nav « edge-aligned bar, retracting » (phase 2 : nom à gauche, ancres et Réserver à droite, se retire en descendant), différente des trois derniers logs (banner over bar) ; barre de réservation basse au téléphone seulement.
- **Hero** : Poster (swap du draw « Counter » : l'original ouvrait sur une photo plein écran).
- **Signature** : le Menu Dégustation en table réglée, chaque plat une paire « ou » à côté d'une carte de prix sur papier de coton.
- **Sections** : à propos (statement + texte, lettrine ardoise), bande salle sans titre, Menu Dégustation, suggestions (switcher entrées/plats), galerie bento, horaires et adresse + réservation, colophon.
- **Material** : photo (client), papier chaux, encre brune, un seul accent ardoise (< 4 % de l'écran).
- **Comp** : 2 built, no key · c1 chosen (`comp.md`).
- **Sweep** : phase 3.
- **Draw** : a14d44 ; pris : hero du draw remplacé, « la salle en pleine largeur sans titre » juste après l'à-propos, horaires et adresse en section propre, colophon block ; laissé de côté : Steps and Figures (respecté), sticky booking bar (phase 2, avec la nav).

## Approche
Macrostructure d'origine : one-page à défilement, hero poster, blocs plein-largeur alternés (empreinte `Heading|Body|Divider|Button|Image|Reveal`). Posture : calme, une seule chorégraphie envisagée (reveal) en phase 2. Dérogations : carrousel inexistant ; `vh` remplacé par `dvh` (6a) ; bandeaux parallaxe supprimés (un reveal) ; stock : photos 100 % du client ; faux formulaire : aucun. Test miroir : un voisin avec le même site n'aurait pas la table de choix en paires « ou » ni la lettrine ardoise sur papier de chaux ; décision changée : la salle en bande sans titre avant la carte.

## Thème (tokens.css)
Papier `oklch(94.5% 0.010 76)`, encre `oklch(19% 0.024 52)`, accent ardoise `oklch(41% 0.075 248)`, Sentient 300/400 (titres), Hanken Grotesk 400 (texte). Voile du hero lifté en tokens `--scrim-*`.

## Composants
- **Carte** : suggestions en Rows (titre col. 1 à 5, description, prix à droite `tabular-nums`), switcher `role="tablist"` entrées/plats, premier panneau visible sans script (les deux sans JS). Menu Dégustation : table de prix sur carte + liste réglée de choix.
- **Horaires** : Schedule en `<dl>` sous filet encre, `<time>`, jour fermé en `--color-muted` jamais barré, dits une fois, en fin de page ; jour courant en phase 2.
- **Pied** : colophon block (nom, adresse, téléphone, e-mail, liens, crédit `data-credits`) puis KywFooter.
- **Photo** : `<figure>`, `width`/`height`, `sizes`, hero `fetchpriority="high"`, autres lazy ; WebP 1600 px.

## Sur-utilisation
- [x] 1. Audit lancé : `sloplint --before` · preuve : `.hallmark/before.txt`
- [x] 2. Deal et draw journalisés · preuve : `.hallmark/log.json` (racine), seed a14d44
- [x] 3. Scaffold et stamp · preuve : `src/styles/page.css:1-5`
- [x] 4. Comp avant build · preuve : `comp.md`, `.hallmark/comps/`
- [x] 5. sloplint src · preuve : 5 FAIL de première passe corrigés (48 x3 scrim, 54 eyebrow), F6 et 24b corrigés ; relance en phase 2 avec `--url`
- [x] 6a. Rendu sloplint (`--render --stage hero --url`) · preuve : `.logs/dvn-slop.log`, 4 captures `.hallmark/shots/localhost-4331-*-hero-*.png` ; reste 1 FAIL 34, faux positif (la règle est dans `base.css:2`, mesuré `scrollWidth` = 1440/1440 et 375/375)

## Phase 2 : interactions, états, mouvement
- **Motion** : calme (Atelier). Un seul reveal (`data-reveal`, opacité + 10 px, 420 ms `--ease-out`, décalage 70 ms par plat du Menu Dégustation = « les bandes se déroulent une fois »), posé sous `.js.reveal-on` : tout est lisible sans script. Pas de WebGL : le héros est une photo, l'air d'Atelier est remplacé par son image fixe (grain feTurbulence sur les sections teintées, fibre sur le carton).
- **Signature** : la liste réglée du Menu Dégustation entre plat après plat à côté de la carte de prix ; rien d'autre ne bouge dans la page.
- **Nav** : `src/components/Nav.astro`, sticky `--z-sticky-nav`, se retire par `transform` (65 % à la sortie, `--ease-in`), reste visible au focus (`:focus-within`) et au menu ouvert ; ancre courante `aria-current` (IntersectionObserver). Sous 60 rem : bouton Menu (44 px) + `<div popover>` natif (Échap, clic dehors, fermeture sur lien), Réserver masqué sous 40 rem (présent dans le menu et la barre basse).
- **Barre de réservation** (`.bookbar`, `--z-sticky`, en bas, sous 60 rem, `inert` quand cachée) : visible après le héros, cachée à partir des horaires. Jamais deux sticky `top: 0`.
- **Boutons** : une recette (contour encre, survol = remplissage, `:active` = ink-2 + 1 px, `:disabled`/`aria-disabled` = pointillé + crayon + curseur, focus-visible 2 px) ; transitions listées, aucune `all`.
- **Switcher** : `role="tablist"`, flèches, Début, Fin ; fondu 220 ms au changement ; sans script les deux panneaux sont lus à la suite.
- **Horaires** : jour courant (fuseau Bruxelles) par `aria-current="date"`, filet ardoise et « (aujourd’hui) ».
- **Formulaire** : aucun. L'original n'en avait pas (téléphone et e-mail seulement) ; rien n'est inventé, aucun faux envoi.
- [x] 2. Pas de `transition: all` ni d'animation de géométrie · preuve : `page.css` (grep `transition: all` = 0)
- [x] 6. `:focus-visible` partout, instantané, 3:1 · preuve : `base.css:13`, `page.css` (`.hero :focus-visible`, `.colophon :focus-visible` en papier), 9 Tab mesurés `solid 2px`
- [x] 7. Reduced motion et sans script · preuve : `page.css` fin de fichier ; Playwright `reducedMotion` : 0 élément `data-reveal` sous 1 d'opacité ; `javaScriptEnabled: false` : 0 masqué, 2 panneaux lus
- [x] 17. Hero en `svh`/`dvh` · preuve : `page.css` `.hero`, `.band`
- [x] 19. Sticky non superposés · preuve : nav `top: 0` seule ; barre basse `bottom: 0`
- [x] 20. Radios-onglets : sans objet (vrais boutons `role="tab"`)
- [x] 21. Vidéo de fond : sans objet (aucune vidéo)
- [x] 22. Reveal sous `.js` seulement · preuve : `page.css` `.js.reveal-on [data-reveal]`
- [x] 23. États d'input : sans objet (aucun champ)
- [x] 24. Tooltip et auto-rotation : sans objet (aucun)
- [x] 29. Aucun faux envoi · preuve : aucun formulaire
- [x] 30. SVG décoratifs `aria-hidden` · preuve : `Nav.astro` (icône Menu)
- [x] 48. Un signal de survol, sur le conteneur, aucun rebond, aucun toast · preuve : `@media (hover: hover)` dans `page.css`
- [x] 49. `:active`, `:disabled`, contrôles 44 à 52 px · preuve : `.btn` 52 px, `.nav__cta`/`.nav__menu`/`.tab` 44 px
- [x] 56. Un seul geste de bouton (contour encre, aucun plein) · preuve : `page.css` `.btn`
- [x] 58. Une recette de conteneur (carte de coton), un pattern de scroll (reveal) · preuve : `.stock`
- [x] 63. `::selection`, `caret-color`, `scrollbar-color` · preuve : `base.css:5-9`
- [x] 72. Responsive : 60 rem et 40 rem, `hover: hover`, `pointer: coarse`, `svh`, safe-area de la barre basse, prix en `nowrap` · preuve : captures 375 (`.hallmark/shots/dvn2-m-*.png`), `scrollWidth` 375/375
- hero-review: self (pas d'outil Agent) · 3 findings · 3 resolved : hauteur du héros pilotée par l'image (position absolue), filtre sépia du `.ph img` qui écrasait celui du héros (spécificité), scrim trop lourd (dégradé resserré).
