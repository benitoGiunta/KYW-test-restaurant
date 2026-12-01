**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full · 2 pages (/, /contact)
- **Before** · Floor 7 gates FAIL, Reflex 3 (mesure sans CSS) · un template Colorlib générique, hero sombre et prix qui restent, icônes en tuiles et emoji qui partent
- **Keeps** · liens (commande en ligne, tel, EN, carte Google), routes `/` et `/contact`, copie du client (deux lignes reformulées pour la gate 19), logo, orange de marque
- **Files** · create: tout `sites/yang-guo-fu-legacy/` · edit: aucun autre site · delete: none
- **Shape** · Photographic (08), one-page en rangées, kept ; draw 6bdcff (Letter, Counter, banner over retracting bar, index columns), swap : Letter remplacé par la macrostructure d'origine, Counter et pied en colonnes gardés
- **Theme** · Solstice, dealt 2/3, seed restaurant-namur-chinese-street-da11·55dd4b68·2026-12-01·r0, lumière dusk (brun prune, encre crème, or en filets, accent orange du logo). Écartés : Squeeze (vert forêt sans rapport avec la marque orange et ardoise), Ink (blanc sans chaleur, la matière d'origine est sombre)
- **Chrome** · nav : bandeau puis barre (statique en phase 1), logo, deux liens, EN, un bouton · pied : index columns, trois colonnes réelles
- **Hero** · Counter : titre, une phrase, deux actions ; la photo 01 à 7 colonnes, le ticket de prix posé dessus
- **Signature** · 3,49 € / 100 g en ticket de pesée sur le bol (le prix est l'offre)
- **Sections** · Hero · Malatang (trois glyphes en rangées) · Composer (rows, bande) · Bouillons (grille 4) · Sauces (table, bande) · Showcase photo · Horaires et adresse · Pied
- **Comp** · 2 built, no key, c1 chosen (`comp.md`)
- **Material** · real : tout le dossier · pictures : photos de l'enseigne · absent : photos de salle, avis, réseaux, prix des ingrédients, horaire du dimanche (`fill`)
- **Sweep** · phase 3
- **Hero review** · self (pas d'outil Agent en session d'agent, lecture des 4 captures `--stage hero`) : ship · 1 finding (ticket masqué par la photo) · 1 resolved
- **Motion** · calm sobre : un seul reveal (rangées, glyphes, bouillons ; 8 px, 420 ms, `--ease-out`, décalage 40 ms, IntersectionObserver, une fois), feuille de menu en fondu, aucun rebond ; la pesée ne s'anime pas (la valeur suit le doigt)

## Thème et tokens (lus dans `src/styles/tokens.css`)

Paper `oklch(24% 0.035 40)`, paper-2 `oklch(29% 0.04 40)`, paper-3 `oklch(19% 0.03 40)`, encre `oklch(94% 0.03 80)`, ink-2 `oklch(86% 0.03 80)`, muted `oklch(73% 0.04 70)`, rule `oklch(42% 0.05 50)`, accent `oklch(64% 0.175 42)` (orange du logo, rgb 224 92 40 lu dans `09-logo.png`), accent-ink `oklch(20% 0.03 40)`, or `oklch(78% 0.14 80)` en filets et focus. Polices : Yeseva One (titres, prix), Archivo (texte), Archivo Narrow (petits textes), Noto Serif SC (caractères chinois, sous-ensemble par `text=`). Carré partout, boutons en pilule, ombre dure sans flou. Filtre sépia du scaffold retiré : les visuels de marque sont orange et ardoise.

## Approche conservée

Macrostructure 08 Photographic, empreinte `Yeseva One|Archivo|Rule|Pill|Photo|None`. Posture : one-page calme, hero Counter, routes `/` et `/contact` conservées. Dérogations : AOS/WOW retirés (reveals à venir en phase 2, un seul) ; quatre icônes en tuiles remplacées par une liste numérotée (3) ; piments en emoji remplacés par trois barres et le texte (30a) ; `vh` jamais utilisé, `dvh` seulement (6a). Test miroir : un autre restaurant asiatique de la série aurait le hero d'enseigne en carte ; ici le ticket de prix au poids et la grille de glyphes sont propres au malatang.

## Composants

- **Carte** : Rows pour les gestes (numéro en titre, F6), grille de quatre bouillons avec trait de piment à trois barres et texte, table pour les six sauces (nom, caractères, composition) ; pas de prix d'ingrédient (inconnus, rien d'inventé).
- **Horaires** : `<dl>` en rangées, `<time>`, dimanche en `fill` (muted, non barré), dits une fois par page ; pas d'icône horloge ; jour courant : phase 2.
- **Pied** : index columns, adresse, téléphone, liens réels, `data-credits`, puis KywFooter ; sans « Tous droits réservés » ni newsletter.
- **Photo** : `<div data-slot data-alt>` avec `img` `width`/`height`, `srcset` pour hero et bande, hero `fetchpriority="high"`, autres `lazy`, légende hors du slot.

## Sur-utilisation

- [x] 1. Hallmark audit lancé avec trace · preuve : `.hallmark/before.txt`, `AUDIT.md`
- [x] 2. Deal et draw au journal partagé, scaffold, stamp · preuve : `src/styles/page.css:1`, `.logs/ygf-deal.log`, `.logs/ygf-draw.log`
- [x] 3. Couleur de marque lue dans le fichier client · preuve : tokens.css commentaire (logo 09)
- [x] 4. Deux comps avant build · preuve : `comp.md`, `.hallmark/comps/c1.png`, `c2.png`
- [x] 5. Noindex et KywFooter sur chaque page · preuve : grep de `dist/yang-guo-fu/legacy/{index,contact/index}.html`
- [x] 6a. sloplint `--render --stage hero --url` lancé, revue du hero en auto-notation · preuve : `.logs/ygf-l2-sloplint.log`, `.hallmark/shots/localhost-4361-*-hero-*.png` ; FAIL 34 = faux positif (`overflow-x: clip` dans base.css:2, scrollWidth 375 à 375 px, 320 à 320 px), 28a faux positif (Bande et Bouillons ne sont pas le LCP, le hero porte `fetchpriority="high"`)
- [x] 2. Pas de `transition: all` ni d'animation de géométrie (10a) · preuve : grep `transition: all` vide ; bandeau retiré par `position: sticky; top: -44px`, pesée par `transform: scaleX`
- [x] 6. `:focus-visible` partout, instantané, 3:1 (26a, 15) · preuve : base.css:6 (outline or 2 px, sans transition), `.pesee__range:focus-visible` page.css
- [x] 7. Fallback reduced motion sur chaque animation, contenu visible sans script (27, 62) · preuve : page.css bloc reveal + base.css dernière règle ; mesure Playwright JS coupé : opacité 1 sur `.row` et `.bouillon`, `.pesee` masqué ; reducedMotion : opacité 1, transform none
- [x] 17. Hero en `dvh` (6a) · preuve : page.css `.hero` `calc(100dvh - var(--bar-h) - var(--banner-h))`, menu `100dvh`
- [x] 19. Sticky non superposés (56) · preuve : un seul sticky (`.site-header`), `scroll-padding-top` base.css
- [x] 20. Radios-onglets gardés (53) · sans objet : aucun switcher (grille de quatre bouillons)
- [x] 21. Vidéo de fond (28a, 28b) · sans objet : aucune vidéo
- [x] 22. Reveal sous `.js` seulement (62) · preuve : page.css `.js [data-reveal]`, Base.astro script
- [x] 23. États d'input (39a) · preuve : `.pesee__range` (hover, focus-visible, active, disabled), seul champ de la page ; pas de formulaire
- [x] 24. Tooltip et auto-rotation (17, 18) · sans objet : ni tooltip ni boucle
- [x] 29. Aucun faux envoi (70) · sans objet : aucun formulaire, la commande est le lien externe conservé
- [x] 30. SVG décoratifs `aria-hidden` (33) · preuve : aucun svg ; icônes du menu en CSS dans des `span aria-hidden`
- [x] 48. Hover : un signal, conteneur, pas sur non-interactif, pas de rebond, pas de toast (11, 12, 16) · preuve : page.css hovers sous `@media (hover: hover)`, seulement liens, boutons, curseur ; rangées et cartes sans hover
- [x] 49. `:active`, `:disabled`, contrôles 44 à 52 px (26b, 39b) · preuve : `.btn:active`, `.btn:disabled`, `.menu-btn`, `.pesee__range` 44 px ; bouton de barre masqué sous 22,5 rem pour ne jamais replier (49a), mesuré 375 et 320
- [x] 56. Un primaire rempli (F4) · preuve : une recette `.btn` orange, jamais deux côte à côte (menu : un seul)
- [x] 58. Une recette de conteneur, pilule limitée aux contrôles (F7) ; un pattern de scroll (F8) · preuve : ticket et pesée partagent la recette bordure or + ombre dure ; reveal unique
- [x] 63. `::selection`, `caret-color`, `scrollbar-color` (F16) · preuve : base.css:3-6
- [x] 72. Responsive (breakpoints rem, capacités, tables restackées, `dvh`, safe-area) · preuve : 60rem et 40rem (plus 22,5 rem pour la barre), `(hover: hover)` et `(pointer: coarse)`, table restackée à 40rem, `env(safe-area-inset-*)` dans la feuille de menu
- [ ] 6b. Gates Floor et Finish judgées, `--kept`, RAPPORT.md : phase 3
