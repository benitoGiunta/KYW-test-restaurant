# Design : Thaï Café Forest (variante legacy)

**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full (contenu et wiring gardés, système et composition neufs)
- **Before** · 8 FAIL, 6 REFLEX, 4 WARN (`.hallmark/before.txt`) ; AUDIT.md
- **Keeps** · liens thai.cafe, tenshi.cafe, kiobox.eu, De Croock (Facebook) ; one-page (+ route /carte ajoutée, aucune supprimée) ; farm-to-table et KioBox ; fond nuit. Dropped : section « Green Energy » (titre seul), « Nouvel Index », « Se connecter »
- **Files** · `src/styles/{tokens,base,page}.css`, `src/data/{site.ts,carte.json}`, `src/components/`, `src/pages/{index,carte,404}.astro`
- **Shape** · Letter (draw b26c66), genre atmospheric, job : réserver une table, l'action dans la nav, le hero et la clôture
- **Theme** · Darkroom, dealt 1/3, seed restaurant-namur-thai-food-5635·9ee1ade4·2026-12-18·r0, colourway red (le rouge du logo Thaï Café). Écartés : Solstice (papier crème, contredit la nuit d'origine), Ribbon (instrument de sommeil, faders)
- **Chrome** · nav masthead : le nom au centre, la carte et les horaires à gauche, le groupe et Réserver à droite · pied « letter close » : « À table. », adresse, contacts, crédits
- **Hero** · Stage : le lunch à 20 € en titre, le Pad Thai à droite
- **Signature** · le prix du lunch posé à l'échelle d'une affiche face au Pad Thai
- **Sections** · Hero · Split (trois signatures de la carte) · Switcher (entrées, plats, desserts) · Rail (plats en photos) · Statement + Rows (De Croock, le groupe) · Schedule (horaires) · Close (réservation) · Pied
- **Material** · real : carte de 100 plats et prix, horaires 12 h 00 à 22 h 30, lunch 20 €, adresse, liens du groupe · pictures : 18 photos client (dix utilisées) · absent : avis, note, photos de salle et de façade, GPS, boissons détaillées
- **Comp** · 2 built, c1 chosen (comp.md)
- **Sweep** · phase 3

## Approche

Macrostructure du site d'origine : one-page de groupe, proche de 03 Marquee hero (marques en cartes). Gardé : une page qui ouvre sur l'offre, routes d'origine, sobriété. Dérogations : hero « Stage » photo à droite au lieu de trois cartes de marques (waive 8, séquence gardée, composition neuve) ; route `/carte` ajoutée pour 100 plats ; photos en couleur (voir Thème). Test miroir : un voisin avec la même chaîne thaï obtiendrait Poster plein écran ; ici le prix de l'offre est le visuel typographique, changement de décision assumé.

## Thème

Darkroom : noir chaud, encre blanc cassé, Sofia Sans Extra Condensed 200 en capitales sur Barlow, rayon 0, un signal. Colourway red : accent `oklch(62% 0.19 32)`, deep `oklch(44% 0.16 32)`. Les tokens sont ceux de `src/styles/tokens.css`. Dérogation : les photos du client (plats en studio sur ardoise noire) restent en couleur, le filtre gris du thème est levé dans `page.css` ; aucune teinte ajoutée.

## Composants

- **Carte** : Rows, nom en capitales 400 (col. 1 à 5), description (col. 6 à 10), prix à droite en chiffres tabulaires ; filets, pas de bordure ni d'ombre ; au téléphone nom et prix sur une ligne, description dessous. Accueil : Switcher entrées / plats / desserts (`role="tablist"`), premier panneau visible sans script, tous visibles sans script ; page `/carte` : index sticky par rubrique.
- **Horaires** : Schedule en bande de sept jours (`<dl>`, `<time>`), dit une fois ; jour courant : phase 2.
- **Pied** : letter close, 200 à 400 px, adresse, téléphone, e-mail, réseaux, crédits `data-credits`, puis `<KywFooter />`.
- **Photo** : `<figure data-slot data-alt>`, `width`/`height`, `object-position`, hero `fetchpriority="high"`, autres `lazy`, légende = un fait (nom du plat).
- **Nav** (phase 2) : masthead sticky à `--z-sticky-nav`, 72 px (64 px sous 60 rem), « Réserver » dans la nav ; sous 60 rem le nom reste à gauche, un bouton « Menu » ouvre un Popover (`#menu`, `popovertarget`) : ouverture `--dur-short` `--ease-out`, fermeture à 65 % `--ease-in`, `aria-expanded` synchronisé, fermé au clic sur un lien ; repli sans Popover : liens visibles sous la nav. Skip link, `scroll-padding-top` 96 px.
- **Bouton** : un primaire rempli (rouge), secondaire contour ; hover sous `(hover: hover)`, `:active`, `:focus-visible` instantané, `:disabled` par trois canaux (fond, tirets, couleur), 44 px dans la nav et 48 px ailleurs, `transition` listée (couleurs seulement).
- **Formulaire** : aucun. L'original renvoie vers thai.cafe/fr/reserver : ce lien EST la réservation, conservé tel quel (nav, hero, clôture) ; « Appeler » en secondaire dans la clôture (`tel:`).
- **Reveal** : un seul, la deuxième photo (`[data-reveal]`) monte une fois sous `.js` (12 px, `--dur-long`) ; visible sans script et sous reduced motion. Hero, rail et carte ne bougent pas (thème still).
- **Horaires** : le jour courant (fuseau Europe/Brussels) reçoit `aria-current="date"`, un filet rouge et « Aujourd’hui » ; sans script la bande reste neutre.
- **Groupe** : le trio Thaï Café / Tenshi / KioBox en trois colonnes, ligne entière cliquable (lien étiré), flèche ↗ `aria-hidden`.

## Sur-utilisation

- [x] 1. Floor : couleurs et polices par tokens · preuve : `src/styles/page.css` (aucun littéral hors tokens ; sloplint 0 FAIL)
- [x] 2. overflow-x: clip, minmax(0, 1fr) · preuve : `base.css:2`, `page.css` grilles
- [x] 3. Stamp, critique et waivers dans les 40 premières lignes · preuve : `page.css:1-9`
- [x] 4. sloplint `--render` sur l'URL servie · preuve : 0 FAIL, 3 REFLEX (44c, 77, 79) listés dans ETAT.md
- [x] 5. Aucun tiret cadratin ni demi-cadratin · preuve : grep sur `src/`
- [x] 6. 44c/79 et 77 corrigés : hero 100 svh, texte ancré au bas de la photo carrée, groupe en trio, clôture sur deux colonnes · preuve : sloplint `--render` sans stage, 0 FAIL, 0 REFLEX, 0 WARN (1 WAIVED 38iii, 1 ANSWERED F6)
- [x] 2. Pas de `transition: all` ni d'animation de géométrie (10a) · preuve : grep `transition: all` vide ; `page.css:25-37` (couleurs), `:202-203` (opacity, transform)
- [x] 6b. `:focus-visible` partout, instantané, 3:1 (26a, 15) · preuve : `page.css:31`, `base.css:8` ; mesuré : anneau 2 px `oklch(70% 0.17 32)` sur « Horaires et adresse » à la tabulation
- [x] 7. Fallback reduced motion sur chaque animation ; contenu visible sans script (27, 62) · preuve : `page.css:215`, `base.css:25` ; mesuré : opacité 1 du reveal sous reduced motion et JS coupé, 3 panneaux visibles sans JS
- [x] 17. Hero en `svh` (6a) · preuve : `page.css:55` (`min-height: calc(100svh - 73px)`)
- [x] 19. Sticky non superposés (56) · preuve : seul `.nav` est sticky à `top: 0` ; l'index de la carte à 96 px (72 + 24), mesuré
- [x] 20. Radios-onglets gardés (53) · preuve : onglets en `<button role="tab">`, panneaux visibles sans script (`page.css:93-99`)
- [x] 21. Vidéo de fond (28a, 28b) · n/a : aucune vidéo
- [x] 22. Reveal sous `.js` seulement (62) · preuve : `page.css:213-214`
- [x] 23. États d'input (39a) · n/a : aucun champ ; boutons en huit états (défaut, hover, focus, active, disabled ; pas de loading ni d'erreur sans formulaire)
- [x] 24. Tooltip et auto-rotation (17, 18) · n/a : ni l'un ni l'autre (le rail est manuel)
- [x] 29. Aucun faux envoi (70) · n/a : le lien de réservation sort vers thai.cafe
- [x] 30. SVG décoratifs `aria-hidden` (33) · preuve : aucun `<svg>` inline ; la flèche ↗ est `aria-hidden`
- [x] 48. Hover : un signal, sur le conteneur, pas de rebond, pas de toast (11, 12, 16) · preuve : `page.css:92` (ligne du groupe), aucun hover sur un non-interactif, `--ease-out` seul
- [x] 49. `:active`, `:disabled`, contrôles 44 à 52 px (26b, 39b) · preuve : `page.css:26-32` ; mesuré : Menu et Réserver 44 px, logo 44 px
- [x] 56. Un primaire rempli (F4) · preuve : sloplint 0 WARN F4 (le bouton Menu ouvert passe en contour rouge)
- [x] 58. Une recette de conteneur ; un seul pattern de scroll (F7, F8) · preuve : filets, pas de carte ; aucune chorégraphie de scroll (l'original n'en avait pas)
- [x] 63. `::selection`, `caret-color`, `scrollbar-color` (F16) · preuve : `base.css:5-8`
- [x] 72. Responsive · preuve : breakpoints 60 rem et 40 rem (+ 21 rem pour le nom à 320), `(hover: hover)` et `(pointer: coarse)`, tables restackées (horaires, plats), `svh`, `viewport-fit=cover` et `env(safe-area-inset-*)` dans `.container`, gouttière 16 px au téléphone ; mesuré : `scrollWidth` = largeur à 320, 375, 1024 et 1440 sur `/`, `/carte/` et `/404.html`
- [x] Hero review : `hero-review: self` (pas d'outil Agent en session d'agent) · sloplint `--stage hero` : 0 FAIL, 0 REFLEX ; waiver 38iii (le prix, signature du thème, une fois, même encre) ; `ship`
