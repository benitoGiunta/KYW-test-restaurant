**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full, contenu et wiring gardés, système et composition neufs
- **Before** · `.hallmark/before.txt` (sloplint du site d'origine : 25 FAIL, 9 REFLEX, 6 WARN, dont contrastes < 3:1, h1 hors pli, 351 mots sur un écran)
- **Keeps** · one-page (accueil) plus la carte, tel:, mailto:, Facebook, itinéraire, horaires, prix, paiements
- **Files** · `src/layouts/Base.astro`, `src/components/{Nav,Rows,Horaires,Pied}.astro`, `src/pages/{index,carte,404}.astro`, `src/data/site.ts`, `src/styles/{tokens,base,page}.css`
- **Shape** · Catalogue (draw a75421), une page d'accueil et la carte en route propre
- **Theme** · Halftone, dealt 1/3 (seed restaurant-namur-fast-food-c3c7·79635076·2026-12-01·r0), crème, encre brun-noir, un vermillon ; écartés : Squeeze (vert forêt et pastel, trop « fruit frais »), Paste-up (kraft et jaune fluo, trop marché de nuit)
- **Chrome** · nav : barre collante, nom à gauche, quatre liens, bouton « Appeler le comptoir » (draw : barre de recherche, écartée : pas de recherche sur deux routes) · footer : énoncé
- **Hero** · Ledge : texte à gauche, photographie carrée sur champ vermillon à droite, trame de points sur le bord gauche du champ
- **Signature** · « 600 g » en affiche vermillon à côté des quatre étapes numérotées
- **Sections** · Hero · Le plat (affiche + étapes) · Classiques (catalogue de sept bols) · Bande (énoncé, encre) · À la maison (photo + texte) · Trois colonnes (groupes, livraison, événements) · Horaires · Pied
- **Material** · real : carte, prix, horaires, paiements, services · pictures : 26 photographies du client (probablement retouchées ou générées, à confirmer) · absent : avis, logo, photos du lieu, note Google, portrait des frères (écarté)
- **Comp** · 2 built, no key, c1 chosen (`comp.md`)
- **Sweep** · phase 3

## Approche

Macrostructure du site d'origine : one-page à bandeau photo (empreinte Heading|Body|Rule|Button|Image|none) plus huit pages de menu chargées en JavaScript. Posture gardée : accueil unique et calme, aucune chorégraphie de scroll. Dérogations : les huit pages de menu fusionnent en `/carte/` ; bandeau photo sombre devient Ledge ; cookies et crédit MimP retirés (lignes `dropped` en tête de `page.css`) ; gabarit « hero, étapes, cartes, CTA » : séquence gardée, composition neuve (`waive 8`).
Test miroir : un voisin avec le même site obtiendrait un fond sombre doré et une liste ; ici crème, vermillon, Ultra et trame de points, et l'affiche « 600 g » : la combinaison n'est pas celle d'un voisin (autres restaurants du journal : Vellum, Solstice, Atelier, Garden, Hedgerow).

## Thème et jetons

Source : `src/styles/tokens.css` (scaffold Halftone). Papier `--color-paper` crème, encre `--color-ink`, accent vermillon `--color-accent`, accent pressé `--color-accent-deep`, filet `--color-rule`. Display : Ultra 400 (hébergé, `public/fonts/`), corps : Chivo 400/500/700. Rayons : 3 px sur boutons, 0 ailleurs. Filets : 3 px encre (`--rule-bar`), 1 px (`--rule-hair`). Pas d'ombre. Trame : point 3 px sur cellule 12 px.

## Composants

- **Carte** : Rows (`Rows.astro`) : filet de 3 px, nom en Chivo 700 à gauche, prix en Ultra `tabular-nums` à droite, filets fins entre les lignes, note sous le nom ; jamais de tuiles icône ni de carte dans une carte. Sur `/carte/`, une section par catégorie, titre collant à gauche sur 4 colonnes, lignes sur 8. Switcher midi/soir refusé : la carte n'a pas ce découpage.
- **Classiques** : catalogue de tuiles photographie carrée, nom et prix sous un filet ; la première sur 2 × 2, les deux dernières en bandeau 2 : 1 (layout.md § 5).
- **Horaires** : Schedule en `<dl>`, `<time>`, samedi et dimanche « Fermé » en `--color-muted`, jamais barré, pas d'icône ; dits une fois, dans la dernière section (le pied donne adresse, contacts, commande de groupe). Jour courant : phase 2.
- **Pied** : statement (phrase en Ultra, trois colonnes adresse / commande de groupe / contacts, `data-credits`), puis `KywFooter`.
- **Photo** : `<figure data-slot data-alt>`, `width`/`height`, hero `fetchpriority="high"`, les autres `loading="lazy"`, légende seulement quand elle dit un fait.
- **Nav** : forme « masthead » (barre collante 75 px, marque Ultra à gauche, quatre liens, « Appeler le comptoir » en contour ; absente des trois derniers logs : edge-aligned, slab, banner over retracting bar). Sous 60rem : bouton « Menu » (contour 2 px, 48 px) qui ouvre un Popover plein largeur (`popovertarget`, fermeture par Escape ou clic dehors ; le script ferme aussi au clic sur un lien). Sous 40rem : barre d'appel fixe en bas (tel, numéro en Ultra, sans remplissage), `body` compensé, safe-area. Skip link et `scroll-padding-top: 96px`.
- **Bouton** : un seul primaire rempli par vue (« Voir la carte », vermillon) ; l'appel est un contour (nav) ou un lien typographique (hero). 44 à 52 px, `:hover` sous `(hover: hover)`, `:active` (1 px), `:disabled`, focus-visible 2 px 3:1, `transition` listée (couleur, transform).
- **Tuiles des classiques** : chaque tuile est un lien vers `/carte/#classiques` ; un seul signal au survol, le filet du libellé passe au vermillon pressé et le nom se souligne.
- **Horaires** : jour courant (fuseau Europe/Brussels) marqué par `aria-current="date"`, fond papier 3, barre vermillon pressé et mention « Aujourd'hui », ajoutés par script ; sans script, rien n'est marqué.
- **Formulaire** : aucun. L'original n'en avait pas (commande par téléphone, SMS, WhatsApp, `tel:`) ; rien d'inventé, `tel:` est la réservation.
- **Motion** : Halftone « état seulement, l'écran ne bouge jamais » (caractère still) : pas de reveal, pas de chorégraphie, pas de boucle ni de vidéo. Seuls mouvements : couleurs de contrôles (120 ms), ouverture du menu (220 ms, opacité et 6 px). Mouvement réduit : `base.css` ramène tout à 0,01 ms.

## Sur-utilisation

- [x] 1. Hallmark SKILL.md, § The Floor lu · preuve : stamp en tête de `src/styles/page.css`
- [x] 2. Audit sloplint du site d'origine · preuve : `.hallmark/before.txt`, `AUDIT.md`
- [x] 3. deal / draw / scaffold / stamp avec `--log` · preuve : `.hallmark/log.json` du dépôt (deal r0 ; draw a75421)
- [x] 4. Comp avant build, deux comps capturées · preuve : `.hallmark/comps/c1.png`, `c2.png`, `comp.md`
- [x] 5. Floor 0 FAIL au sloplint (sans rendu) · preuve : `sloplint src --genre playful` : 0 FAIL, 0 WARN, 1 WAIVED (23)
- [ ] 6. sloplint `--render` sur le build : phase 3
- [x] 7. Aucun tiret cadratin, apostrophes typographiques, « Maquette KYW » et noindex sur les trois pages · preuve : grep sur `dist/six-boulettes/legacy/`
- [x] 2. Pas de `transition: all` ni d'animation de géométrie (10a) · preuve : `grep -n "transition" src/styles/page.css`, couleurs, bordures et transform seulement
- [x] 6. `:focus-visible` partout, instantané, 3:1 (26a, 15) · preuve : `src/styles/base.css:6`, jamais animé
- [x] 7. Fallback reduced motion et contenu visible sans script (27, 62) · preuve : `base.css` (reduced-motion), rien de caché au repos ; capture `javaScriptEnabled: false` : titre à opacité 1
- [x] 17. Hero en `dvh` (6a) · preuve : `page.css` `.hero`, `min-height: min(calc(100dvh - 75px), 760px)`
- [x] 19. Sticky non superposés (56) · preuve : nav `top: 0` z 300, barre d'appel `bottom: 0` z 200, titres de carte sous la nav (`top: calc(75px + 24px)`), `scroll-padding-top: 96px` (ancre mesurée à 96 px à 375)
- [x] 20. Radios-onglets gardés (53) · preuve : sans objet, aucun switcher
- [x] 21. Vidéo de fond (28a, 28b) · preuve : sans objet, aucune vidéo
- [x] 22. Reveal sous `.js` seulement (62) · preuve : sans objet, aucun reveal (motion still)
- [x] 23. États d'input (39a) · preuve : sans objet, aucun champ
- [x] 24. Tooltip et auto-rotation (17, 18) · preuve : sans objet
- [x] 29. Aucun faux envoi (70) · preuve : aucun formulaire
- [x] 30. SVG décoratifs `aria-hidden` (33) · preuve : aucun SVG dans les pages (favicon seulement)
- [x] 48. Hover : un signal, conteneur, pas sur non-interactif, pas de rebond, pas de toast (11, 12, 16) · preuve : `page.css` blocs `@media (hover: hover)`, tuiles devenues liens
- [x] 49. `:active`, `:disabled`, contrôles 44 à 52 px (26b, 39b) · preuve : `.btn`, `.nav__burger` 48 px, `.menu a` 56 px, `(pointer: coarse)` 48 px
- [x] 56. Un primaire rempli (F4) · preuve : « Voir la carte » seul ; capture hero 1280 et 375, appel en contour
- [x] 58. Une recette de conteneur, un pattern de scroll (F7, F8) · preuve : filets et aplats, aucune pilule, aucun scroll animé
- [x] 63. `::selection`, `caret-color`, `scrollbar-color` (F16) · preuve : `base.css` lignes 3 à 5
- [x] 72. Responsive (breakpoints rem, capacités, tables restackées, `dvh`, safe-area) · preuve : 60rem et 40rem (24rem seulement pour l'affiche « 600 g » à 320), `viewport-fit=cover`, débordement 0 à 320, 375, 900, 1280
- [x] Hero review (gates.md § 6) · preuve : sloplint `--render --stage hero` : 0 FAIL, 0 REFLEX, 0 WARN, 1 NOTE (58, 114 mots à 1440 sur la bande « trio », phase 3) ; revue en auto-notation (`self`, pas d'outil Agent) : 2 findings (deux pleins côte à côte : appel passé en contour, resolved ; REFLEX 49b libellé « Toute la carte… » sur deux lignes à 375 : « Voir toute la carte », resolved)
