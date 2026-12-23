**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full · 3 routes (/, /avis, /contact) + 404
- **Before** · Floor 4 FAIL (58 mur de texte, 62, 73, 76 logos et images cassés) + 33 Reflex + ~170 FAIL 7a (blanc pur) ; vitrine de commande Takeaway sans identité, hero de banque d’images, bandeau cookies plein écran ; la carte et ses prix sont clairs et restent
- **Keeps** · les 66 plats et leurs prix · adresse, téléphone, horaires · les liens externes (commande, Facebook, mentions légales, cookies, confidentialité, conditions) · le logo du client · les 6 extraits d’avis mot pour mot · les routes menu, avis, contact
- **Files** · create: tout le paquet sites/la-toque-noire-legacy/ · edit: aucun fichier d’un autre restaurant · delete: aucun
- **Shape** · Catalogue (11), ordre de la page Takeaway gardé (carte, vins, desserts, contact) ; le tirage donnait Bento Grid, écarté : 66 lignes de carte demandent des Rows, pas des tuiles
- **Theme** · Solstice, dealt 3/3, seed restaurant-namur-italian-trattoria-5e60·e956ee6e·2026-12-01·r0 (papier crème, encre brune, Yeseva One sur Archivo, un seul vermillon, filets d’or, ombres dures) · écartés : Squeeze (vert forêt, fruits photographiés de près : pas de photo client pour le porter), Atelier (calme et froid, une table généreuse demande de la chaleur)
- **Chrome** · nav : edge-aligned (logo à gauche, quatre destinations, un bouton Réserver) ; le tirage donnait barre de recherche, écartée : 4 destinations, la carte tient en une page · pied : mast (le nom en grand sur les colonnes), puis KywFooter
- **Hero** · Counter (tirage gardé) : le numéro de réservation, en Yeseva, dans un puits ruled à ombre dure, à droite du titre. La réservation se fait par téléphone, c’est donc l’action qui devient le visuel
- **Signature** · le numéro 081 30 87 05 en grand, objet de l’écran d’ouverture
- **Sections** · Hero · Carte (Rows) · Salle (photo pleine largeur, sans titre) · Vins (trois colonnes) · Pour finir (bande paper-2, deux listes) · Citation (bande d’encre) · Horaires et réservation (Schedule + photo de remplacement) · Pied
- **Material** · real : carte, prix, adresse, téléphone, horaires d’annuaires, extraits d’avis · pictures : 2 photos de remplacement de la bibliothèque (bar à la bougie, carafe de vin), créditées · absent : photos du lieu et des plats, histoire, équipe, e-mail, GPS
- **Comp** · 2 comps du premier écran (c1 texte à gauche 7fr/5fr, c2 inversé), c1 choisi (voir comp.md)
- **Sweep** · phase 3

Mirror test : un voisin italien avec le même site obtiendrait-il cette combinaison ? Non : Solstice + Counter téléphone + Catalogue en Rows. Décision changée par rapport au tirage : Bento Grid devient Catalogue, la nav recherche devient edge-aligned.

# Design: La Toque Noire Ristorante (variante legacy)

Le système verrouillé. Chaque page le lit d’abord. Écrit depuis `src/styles/tokens.css`.

## Approche

- Macrostructure d’origine : vitrine de commande Takeaway (Catalogue : un hero bandeau, des onglets de catégories, des lignes plat et prix, un panier). Empreinte : `Heading|Rows|rules|pill|none|none`.
- Posture : calme, pas d’animation au scroll ; une page de carte longue, plus avis et contact.
- Dérogations : bandeau cookies et panier de la plateforme retirés (`dropped`, ce sont des widgets Takeaway) ; swiper de catégories remplacé par des titres en Rows ; `vh` en `dvh` ; pas de faux formulaire.

## System
- Genre: editorial
- Shape of the first page: Catalogue
- Theme: Solstice (long-light)
- Axes: light/high-contrast-serif/warm · posture: restrained

## Tokens
`tokens.css` est la source de vérité. Les rôles :
```css
:root {
  --color-paper: oklch(94% 0.03 80);  --color-paper-2: oklch(97% 0.02 85);  --color-paper-3: oklch(89% 0.05 80);
  --color-ink: oklch(27% 0.05 50);  --color-ink-2: oklch(36% 0.05 50);  --color-muted: oklch(48% 0.06 55);  --color-rule: oklch(84% 0.06 78);
  --color-accent: oklch(54% 0.20 24);  --color-accent-ink: oklch(97% 0.02 85);  --color-focus: oklch(54% 0.20 24);
  --color-gold: oklch(74% 0.14 75);
  --font-display: "Yeseva One", ui-serif, Georgia, serif;  --font-body: "Archivo", ui-sans-serif, sans-serif;  --font-outlier: "Archivo Narrow", ui-sans-serif, sans-serif;
  --radius-card: 0;  --radius-pill: 999px;  --rule-hair: 1px;  --rule-bar: 2px;  --shadow-card: 10px 10px 0 var(--color-paper-3);
}
```

## Thème
Solstice, dealt 3/3 (voir Picks). Le vermillon est le rouge de la toque tricolore du logo, l’or ne sert qu’aux filets. Le logo du client (fond blanc) est posé en `mix-blend-mode: multiply` sur le papier crème.

## Composants
- **Carte** : Rows (`.cat` sur 12 colonnes : titre col. 1 à 4, lignes col. 5 à 12, prix à droite en Yeseva `tabular-nums`) ; filets, ni bordure ni ombre ; nom et prix toujours visibles à 375. Les vins passent en trois colonnes (autre composition, `layout.md` § 5), les desserts en deux listes sur une bande paper-2. Pas de tuiles icône, pas de carte dans une carte.
- **Horaires** : Schedule en `<dl>`, jour fermé en `--color-muted` non barré, dits une fois (section Horaires et adresse, page Contact), midi marqué `data-placeholder` dans le code (annuaires) et accompagné d’une invitation à appeler.
- **Pied** : mast (nom en `--text-display-s`, quatre colonnes : adresse et téléphone, réserver, le site, informations légales), `data-credits` des photos de remplacement, jamais « Tous droits réservés », puis KywFooter.
- **Photo** : `<figure data-slot data-alt>`, `width`/`height`, lazy, `object-position`, légende = un fait ; deux seulement, sur six sections sous le hero, jamais voisines (Salle, puis Vins, Pour finir et Citation, puis le close).
- **Boutons** : une paire, remplie vermillon en pilule et lien souligné d’encre ; le « Réserver » de la nav est la variante outlined (`.btn-outline`, filet d’encre 2px, plein encre au survol) pour qu’il n’y ait jamais deux pleins côte à côte au premier écran. États : défaut, hover (`@media (hover: hover)`), `:focus-visible` instantané, `:active` (translateY 1px), `:disabled` ; `transition` listée (`background-color`, `transform`), aucun `all`.
- **Nav** : edge-aligned, 72px ; sous 60rem les liens passent dans un `<nav popover>` (Popover API, light-dismiss et Échap natifs, fondu 220 ms), bouton Menu 44px (`popovertarget`, `aria-expanded` synchronisé, deux traits qui se croisent), fermeture au clic sur un lien ; sans Popover (`@supports not selector(:popover-open)`) les liens reviennent sur deux rangs. Skip link présent, `scroll-padding-top` 96px. Le nom écrit disparaît sous 380px (le logo porte « La Toque Noire », `aria-label` sur le lien).
- **Comptoir (signature)** : le puits téléphone est un seul lien `tel:` ; l’ombre dure est un pseudo-élément fixe et la face se déplace de 5px au survol, 8px à l’appui (transform seul, la pièce « s’enfonce » sur son ombre). Mention « Appeler » en vermillon.
- **Rail de la carte** : liens d’ancre non collants (Entrées, Pâtes, Viandes, Côté mer, Vins, Desserts et cafés) sous l’intro de la carte ; la rubrique ciblée (`:target`) est soulignée d’un filet d’or. Choisi à la place d’onglets : la carte reste lisible sans script et imprimable, rien n’est masqué.
- **Horaires** : au chargement, un script de quelques lignes (fuseau Europe/Brussels) marque la ligne du jour (filet vermillon sous la ligne, « aujourd’hui ») ; sans script la liste reste complète et neutre.
- **Formulaire de réservation** : aucun. La réservation de l’original est le numéro de téléphone (`tel:` conservé) ; un formulaire serait un faux envoi (70).

## Controls
- Primary: vermillon plein · pilule · 48px
- Secondary: texte d’encre sous un filet de 2px · 44px

## Motion
- Character: still ; aucun reveal, rien de caché au repos, aucune boucle ni animation d’entrée. Les seuls mouvements sont des réponses à un geste : appui du comptoir (transform), menu mobile (fondu), croix du bouton Menu. Reduced motion : durées ramenées à ~0 (`base.css`) et `transition: none` sur ces trois.

## Sur-utilisation
- [x] 1. Couleurs et polices par tokens · preuve : sloplint src, 0 FAIL
- [x] 2. Stamp en première ligne, critique, waive 8 · preuve : src/styles/page.css:1-8
- [x] 3. noindex et mention KYW (KywFooter) · preuve : Base.astro, grep kyw-signature dans index, avis, contact, 404
- [x] 4. Pas de tiret cadratin, apostrophes typographiques, insécables avant « € » · preuve : grep src, carte.json
- [x] 5. Aucune donnée inventée ; midi marqué à confirmer ; avis mot pour mot · preuve : site.ts
- [x] 6. Rendu navigateur et sloplint --render (stage hero) · preuve : 0 FAIL, 0 REFLEX, 1 WAIVED 44c (page.css:5), hero-review autonome (self) ; sloplint src clean
- [x] 2. Pas de `transition: all` ni d’animation de géométrie (10a) · preuve : grep transition page.css, 0 `all`, uniquement transform, opacity, background-color
- [x] 6b. `:focus-visible` partout, instantané, 3:1 (26a, 15) · preuve : base.css:14, page.css (.comptoir-face, .citation :focus-visible en or sur encre), Tab vérifié en navigateur
- [x] 7. Fallback reduced motion sur chaque animation ; contenu visible sans script (27, 62) · preuve : base.css:26 + page.css fin de fichier ; aucun reveal, la liste d’horaires et la carte sont du HTML statique
- [x] 17. Hero en `dvh`/`svh` (6a) · preuve : hero sans hauteur viewport (min-height 0) ; `.salle` 60dvh
- [x] 19. Sticky non superposés (56) · preuve : un seul sticky (.nav, z 300), rail non collant, scroll-padding-top 96px
- [x] 20. Radios-onglets gardés (53) · preuve : n/a, pas d’onglets (rail d’ancres)
- [x] 21. Vidéo de fond (28a, 28b) · preuve : n/a, aucune vidéo
- [x] 22. Reveal sous `.js` seulement (62) · preuve : n/a, aucun reveal (motion still)
- [x] 23. États d’input (39a) · preuve : n/a, aucun champ
- [x] 24. Tooltip et auto-rotation (17, 18) · preuve : n/a, aucun
- [x] 29. Aucun faux envoi (70) · preuve : aucun formulaire ; réservation = `tel:` d’origine
- [x] 30. SVG décoratifs `aria-hidden` (33) · preuve : Nav.astro (icône du bouton Menu), `.comptoir-appel` aria-hidden
- [x] 48. Hover : un signal, conteneur, pas sur non-interactif, pas de rebond, pas de toast (11, 12, 16) · preuve : page.css bloc `@media (hover: hover)` ; lignes de carte sans hover
- [x] 49. `:active`, `:disabled`, contrôles 44 à 52px (26b, 39b) · preuve : page.css .btn (48px), .nav-toggle 44px, pied et liens en `pointer: coarse` 44px
- [x] 56. Un primaire rempli (F4) · preuve : nav en outlined, hero rempli
- [x] 58. Une recette de conteneur ; un pattern de scroll (F8) · preuve : puits `.well` seul ; aucun scroll-pattern
- [x] 63. `::selection`, `caret-color`, `scrollbar-color` (F16) · preuve : base.css:6,10,11
- [x] 72. Responsive (breakpoints rem, capacités, tables restackées, `dvh`, safe-area) · preuve : 60rem et 40rem, `hover: hover`, `pointer: coarse`, scrollWidth = clientWidth à 320, 375, 820, 1280 sur les 3 routes ; safe-area : viewport-fit=cover, gouttière 16px au téléphone

## Exports
`tokens.css` dans ce projet.
