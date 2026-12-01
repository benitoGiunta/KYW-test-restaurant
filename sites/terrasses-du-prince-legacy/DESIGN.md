# DESIGN · Les Terrasses du Prince (variante legacy)

**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full · 6 pages (/, /la-carte/, /menu-fete-a-emporter/, /job/, /contact/, /404)
- **Before** · 186 FAIL, 81 REFLEX (CSS WordPress/Divi) · un hero photo fort qui reste, un blob gris qui part
- **Keeps** · les 23 liens (Tablebooker, tel:, mailto:, réseaux, pages du site d'origine), les routes, la baseline, la copie de l'accueil, la photo du hero
- **Files** · create: tout `sites/terrasses-du-prince-legacy/` · delete: none
- **Shape** · Photographic (kept, empreinte `Heading: statement bas gauche|Body: carte en lignes|Divider: filet encre 2px et bande brune|Button: pilule vermilion + lien souligné|Image: photo plein cadre|Reveal: aucun`). Le tirage proposait Catalogue ; échangé : le site d'origine est une one-page à hero photographique, on garde la posture (Poster) et l'on reprend du tirage la nav slab, le pied mast et la carte en Switcher juste après le hero.
- **Theme** · Solstice, dealt 1/3, seed `restaurant-namur-brasserie-seasonal-48c9·d1b62838·2026-11-30·r0` (papier crème, encre brune, or en filets, un vermilion). Écartés : Vellum (gothique, trop froid pour un décor floral de brasserie), Squeeze (vert forêt, déjà pris par Bayti dans le journal).
- **Chrome** · nav : dalle brune pleine largeur, nom en Yeseva, six liens d'origine, bouton Réserver à droite · pied : mast (le nom très grand, adresse, liens, réseaux, crédits) puis KywFooter
- **Hero** · Poster : la salle plein cadre, titre en bas à gauche sur voile brun, une phrase, deux actions
- **Signature** · la salle fleurie au soir, plein cadre, avec la réservation dans la nav et le hero
- **Sections** · Hero · Carte (Switcher midi, brasserie, desserts) · Showcase photo des plats · À propos (Split) · Bande brune des fêtes (Rows) · Bar (well, Rows en deux colonnes) · Horaires (Schedule) et adresse · Réservation (Band papier + photo) · Pied
- **Material** · real : carte, prix, horaires, adresse, téléphone, e-mail, liens · pictures : 3 photos du client sous le hero (plats, salle, table) + le hero · absent : avis Google, abonnés, couverts, histoire d'origine
- **Comp** · c1 choisie (titre à gauche) · voir comp.md
- **Sweep** · phase 3

## Approche
Macrostructure Photographic (08) gardée : one-page, hero Poster, calme. Dérogations : popup retiré (dropped), blob gris retiré (80), carte PDF doublée d'une carte HTML (le PDF reste en lien), `vh` en `dvh`, formulaire de contact `data-endpoint=""` (70), `waive 8`. Test miroir : un voisin avec un site de brasserie obtiendrait Poster + Switcher + pied mast ; la différence tient à la salle fleurie, à la bande brune des fêtes (spécifique à l'offre) et au Schedule avec samedi midi fermé ; décision changée par rapport au tirage : hero Poster au lieu d'Index.

## Thème
Solstice (light/high-contrast-serif/warm), dealt 1/3. Le crème et le brun portent le décor sombre sans l'imiter ; l'or ne sert qu'aux filets, le vermilion au bouton principal et à l'anneau de focus.

## Tokens
Lus dans `src/styles/tokens.css` : papier `oklch(94% 0.03 80)`, encre `oklch(27% 0.05 50)`, vermilion `oklch(54% 0.20 24)`, or `oklch(74% 0.14 75)`, Yeseva One (titres), Archivo (texte), Archivo Narrow 600 (petits textes, boutons). Une seule autre valeur de couleur : `--color-scrim` (voile du hero) déclaré dans `page.css`.

## Composants
- **Carte** : Rows (nom Yeseva à gauche, description dessous, prix tabulaire à droite, filet 1px), Switcher `role="tablist"` midi/brasserie/desserts, premier panneau visible sans script. Page `/la-carte/` : toutes les catégories du PDF en deux colonnes.
- **Horaires** : Schedule en `<dl>`, un jour par ligne, samedi midi « Fermé » en `--color-muted`, jour courant par fond `--color-paper-2` (script de trois lignes), dits une seule fois.
- **Pied** : mast, 200 à 400 px, adresse, liens, réseaux, `data-credits`, puis KywFooter.
- **Photo** : `<figure data-slot data-alt>`, `width`/`height`, hero `fetchpriority="high"`, les autres `loading="lazy"`, légende = un fait.

## Sur-utilisation
- [x] 1. Hallmark SKILL.md, redesign.md, layout.md, anatomy.md (book), thème Solstice lus · preuve : ce fichier, Picks
- [x] 2. Audit `sloplint --before` · preuve : `.hallmark/before.txt`, AUDIT.md
- [x] 3. deal / draw / scaffold / stamp · preuve : `src/styles/page.css:1-3`, journal `.hallmark/log.json`
- [x] 4. Comp avant build · preuve : comp.md (capture de c1 non conservée, voir ETAT)
- [x] 5. Build statique · preuve : `scripts/q.sh build` OK, 6 pages
- [x] 6. `sloplint --render --stage hero` sur le serveur de dev (`--url`) · preuve : 1 FAIL 34 faux positif (`base.css:2`, `scrollWidth` = 375 / 768 / 1280 mesuré sur les 5 pages), 0 REFLEX, 1 NOTE (page des fêtes, hors accueil). `:focus-visible` partout, 2 px, instantané (`base.css:6`, `page.css` `.btn:focus-visible`), anneau vermilion, or sur fond brun ; tab : lien d'évitement, marque, six liens, Réserver (outline solid 2px mesuré).
- [x] 2. Pas de `transition: all` ni d'animation de géométrie (10a) · preuve : grep page.css, transitions listées sur `color`, `background-color`, `border-color`, `transform`, `opacity` ; le hero ne bouge qu'en `transform` (`page.css:61`).
- [x] 7. Fallback reduced motion sur chaque animation ; contenu visible sans script (27, 62) · preuve : `page.css:203` + l'animation `settle` sous `no-preference` seulement (`page.css:60`), `getComputedStyle` = `none` en `reducedMotion: reduce` ; script désactivé : nav en rangée, trois panneaux de carte visibles, aucun contenu caché (aucun reveal).
- [x] 17. Hero en `dvh` (6a) · preuve : `.hero { min-height: calc(100dvh - var(--nav-h)) }`, 88dvh sous 60rem ; aucun `vh` ni `100vw` (grep).
- [x] 19. Sticky non superposés (56) · preuve : un seul sticky (`.nav`, `--z-sticky-nav`), `scroll-padding-top` 96 px > 74 px de nav.
- [x] 20. Radios-onglets gardés (53) · preuve : sans objet, le Switcher est un `role="tablist"` JS dont les trois panneaux sont visibles sans script (`index.astro`, `data-js-hide` posé par le script) ; flèches, Home, End, panneaux `tabindex="0"`.
- [x] 21. Vidéo de fond (28a, 28b) · preuve : sans objet, aucune vidéo.
- [x] 22. Reveal sous `.js` seulement (62) · preuve : aucun reveal (Solstice : motion calme, « No reveal, no counter, no loop ») ; seul mouvement de chargement : le hero se pose (échelle 1,04 à 1, 1,4 s).
- [x] 23. États d'input (39a) · preuve : `page.css:150-166` : bordure 1 px constante, ring en `outline` inset (-3 px), `aria-invalid` (bordure, fond, message écrit), `:disabled` par trois canaux (fond, texte, bordure en tirets, curseur), aide `min-height: 1lh`.
- [x] 24. Tooltip et auto-rotation (17, 18) · preuve : sans objet, aucun tooltip, aucune rotation ni boucle.
- [x] 29. Aucun faux envoi (70) · preuve : `contact.astro` : `data-endpoint=""`, `novalidate`, message « Rien n’a été envoyé : ce formulaire n’est pas encore relié. » mesuré en navigateur après un envoi valide ; validation au blur puis à l'input, focus sur le premier champ en erreur.
- [x] 30. SVG décoratifs `aria-hidden` (33) · preuve : `Nav.astro` (icône du menu, bouton `aria-label="Menu"`), `Footer.astro` (mast `aria-hidden`).
- [x] 48. Hover : un signal, conteneur, pas sur non-interactif, pas de rebond, pas de toast (11, 12, 16) · preuve : hover sous `@media (hover: hover)` sur boutons, liens de nav, onglets, bouton du menu ; aucun hover sur les lignes de carte (le texte du thème « a row lights on hover » n'est pas suivi : lignes non interactives, règle 11 prioritaire) ; aucun rebond (`--ease-out`).
- [x] 49. `:active`, `:disabled`, contrôles 44 à 52 px (26b, 39b) · preuve : `page.css:20-22` ; mesure en contexte tactile (`pointer: coarse`) à 375 : tous les contrôles du site >= 44 px, sauf le lien « Réalisé par » du paquet KYW (24 px, composant intouchable).
- [x] 56. Un primaire rempli (F4) · preuve : « Réserver » de la nav et « Réserver une table » du hero sont le même verbe vers la même cible, secondaires en lien souligné ; waive : deux remplis dans le premier écran (nav + hero) = la même action, réservation.
- [x] 58. Une recette de conteneur, pilule limitée aux contrôles (F7) ; un pattern de scroll (F8) · preuve : pilule sur `.btn` et le bouton du menu seulement ; aucune chorégraphie de scroll (waive 8 réécrit, `page.css:5`).
- [x] 63. `::selection`, `caret-color`, `scrollbar-color` (F16) · preuve : `base.css:3-5`.
- [x] 72. Responsive (breakpoints rem, capacités, tables restackées, `dvh`, safe-area) · preuve : 60rem et 40rem (`page.css:182`, `base.css`), `hover: hover` et `pointer: coarse` (`page.css:176`), horaires restackés, `scrollWidth` = largeur de l'écran à 375, 768 et 1280 sur 5 pages, menu en popover sous 60rem (nav sur une ligne de 74 px, Réserver et Menu visibles à 375).

## Phase 2 : décisions
- Nav : forme `slab` gardée ; sous 60rem le `<nav>` est un popover (`popovertarget`, Échap, clic sur un lien ou hors du panneau), bouton icône 44 px `aria-label="Menu"`, marque sur une ligne en 16 px pour tenir avec Réserver à 375. Sans script, le bouton fonctionne encore (HTML pur).
- Hero review : sous-agent indisponible (pas d'outil Agent en session d'agent), auto-revue marquée `self` : premier mot `ship`. Findings du lint de rendu : 4 (débordement de la photo large à 375, marque sur deux lignes, waive 8 rejeté, 10 px hors échelle), 4 resolved. Stamp : `hero-review: self ship · 4 findings · 4 resolved`.
- Mouvement : calme, un seul mouvement de chargement (le hero se pose), l'onglet de carte change de panneau sans animation.
