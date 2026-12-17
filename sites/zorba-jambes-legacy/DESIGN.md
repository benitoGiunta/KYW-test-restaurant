**Hallmark · v2.0.0 · variante legacy KYW**
- **Redesign** · full · 8 routes (/, /carte, /entrees, /plats, /grillades, /desserts, /contact, 404)
- **Before** · 293 FAIL, 74 REFLEX, 40 WARN (rendu sans CSS externe) · gabarit WordPress, carte en images ; la phrase d'accueil, les photos et les horaires restent
- **Keeps** · liens (`tel:`, `mailto:`, Facebook), routes, copie du client, photos du client · rien de supprimé hors lignes `dropped` du stamp
- **Files** · create: tout `sites/zorba-jambes-legacy/` · delete: none
- **Shape** · Photographic (08), kept : bandes photo pleine largeur alternant avec des sections portées par la matière du thème. Le tirage `264dd7` donnait Bento Grid : échangé, la source étant une page à bandes photo et la matière ne se découpe pas en tuiles.
- **Theme** · Vellum, `dealt 1/3, seed restaurant-namur-greek-family-01c5·8560adef·2026-12-17·r0`. Écartés : Hedgerow (fond vert sombre, rien de grec ni de la chaleur crème de la maison), Ink (grotesque blanc et noir, froid pour un restaurant de quartier). Vellum garde le parchemin et l'encre brune de l'original et l'outremer sert de bleu grec (le néon de la façade est bleu). Pas de re-deal.
- **Chrome** · nav edge-aligned collante (marque à gauche, liens, bouton d'appel) sous un filet double ; pied en mast (nom en gothique, trois colonnes, crédits), puis KywFooter.
- **Hero** · Poster, kept : façade de soir en pleine page, plaque papier en bas à gauche (h1 de 6 mots, une phrase, un bouton d'appel et un lien). Le tirage donnait Index ; échangé, la carte n'ouvrait pas l'original.
- **Signature** · la carte en livre de comptes : filet double, numéros outremer, nom et prix sur filets fins.
- **Sections** · salle (photo pleine largeur sans titre) · la maison (énoncé en Grenze sur bande fibre) · carte en quatre portes (Index) · grillades (photo + texte) · emporter et événements (bande fibre) · horaires et adresse (Schedule) · réserver (photo + téléphone) · mast.
- **Material** · 7 photographies du client (2 sur 9 écartées : salade en assiette carrée, salade mixte, doublons de sujet) ; aucune photo de banque.
- **Comp** · 2 comps (`.hallmark/comps/c1.html`, `c2.html`), voir `comp.md`.
- **Sweep** · phase 3.

## Tokens (extrait de `src/styles/tokens.css`)
Parchemin `--color-paper` oklch(94% 0.024 82), encre `--color-ink` oklch(23% 0.025 55), pigment `--color-accent` oklch(43% 0.17 268) ; display Grenze Gotisch 600, outlier Grenze 400, corps Hanken Grotesk 400/500/600 ; rayon 2px, pas d'ombre ; double filet 4px.

## Thème
Vellum (parchment). Colourway par défaut.

## Composants
- **Carte** : Rows (numéro outremer col. 1, nom en Hanken 600 et description, prix `tabular-nums` à droite), sous un filet double ; marqueur « végétarien » en texte ; jamais de tuile ni de carte dans carte. Pages entrées, plats (avec juniors), grillades, desserts (avec thés et cafés) ; la page carte porte les quatre portes et les boissons. Note de service (accompagnements, suppléments) en tête de section.
- **Horaires** : Schedule en tableau (`<th scope>`, `<time>`), mardi fermé en `--color-muted`, sans icône, dit une fois sur l'accueil et le contact.
- **Pied** : mast, 300 px environ, adresse, téléphone, courriel, Facebook, crédits photo ; pas de « Tous droits réservés », pas de newsletter.
- **Photo** : `figure[data-slot][data-alt][data-credits]`, WebP 800 et 1600, `srcset`/`sizes`, `width`/`height`, hero `fetchpriority="high"`, légende = un fait.
- **Nav** (phase 2) : edge-aligned, sticky à `--z-sticky-nav`, 68 px (64 + double filet) ; sous 60rem, liens dans `<nav popover>` ouvert par `<button popovertarget>` (Échap, clic extérieur gratuits, `@starting-style`, 220 ms `--ease-out`) ; sous 40rem le bouton d'appel se réduit à « Réserver » (nom accessible complet) ; bouton d'appel en contour (le primaire plein est celui de la page) ; lien d'évitement au-dessus du sticky (`--z-toast`).
- **Boutons** : une recette (`.btn` plein, `.btn--ghost`), 44 à 48 px, états défaut, `:hover` (sous `@media (hover: hover)`), `:focus-visible`, `:active` (décalage 1 px), `:disabled` (couleur, curseur, `aria-disabled`) ; chargement et sélection sans objet (rien ne part, rien ne bascule).
- **Formulaire** (contact) : `data-endpoint=""`, `novalidate`, label au-dessus, aide `min-height: 1lh`, validation au blur puis à l'input, `aria-invalid` + `aria-describedby`, ring en `outline` inset, bordure constante ; envoi : « Rien n’a été envoyé : ce formulaire n’est pas encore relié. ». La réservation reste le téléphone (lien `tel:` conservé).
- **Mouvement** : Vellum est *still* : aucun reveal, aucun parallax (donc rien de caché au repos, 62 sans objet). Seuls bougent les lavis et soulignements au survol (120 ms) et l'ouverture du menu. Repli reduced motion : règle globale de `base.css` (durées à 0,01 ms).
- **Signature** (carte en livre de comptes) : les rangs ne réagissent plus au survol (non interactifs, 11) ; seuls les liens de l'index le font ; filet double, numéros outremer, prix tabulaires inchangés.

## Sur-utilisation
- [x] 1. Hallmark audit lancé · preuve : `.hallmark/before.txt`, `AUDIT.md`
- [x] 2. deal / draw / scaffold / stamp · preuve : `src/styles/page.css:1-3`, `.logs/deal.log`, `.logs/draw.log`
- [x] 3. comp avant build · preuve : `.hallmark/comps/c1.html`, `c2.html`, `comp.md`
- [x] 4. sloplint src + rendu sur 3 URL · preuve : `.logs/sloplint.log` (le FAIL 34 sur `src` est le faux positif connu : la règle est dans `base.css:2`)
- [x] 5. waive 44c (reste valable) (pages intérieures sans hero) · raison : pages de carte et de contact ouvertes par un titre, sans visuel, la carte doit se lire d'emblée
- [x] 6. waive 77 · bandeau de réservation et en-têtes de page : le livre de comptes n'a pas de bande d'atterrissage · preuve : `page.css:5`
- [x] 2. Pas de `transition: all` ni d'animation de géométrie (10a) · preuve : `grep` vide sur `page.css`, transitions de couleur et de `transform` listées
- [x] 6. `:focus-visible` partout, instantané, 3:1 (26a, 15) · preuve : `base.css:6` (2 px `--color-focus`), Tab sur lien d'évitement et logo : outline solid
- [x] 7. Fallback reduced motion ; contenu visible sans script (27, 62) · preuve : `base.css:25`, aucun contenu masqué par script
- [x] 17. Hero en `svh`/`dvh` (6a) · preuve : `page.css` `.hero` `min(92dvh, 56rem)`, mobile `min(36rem, 88svh)`
- [x] 19. Sticky non superposés (56) · preuve : en-tête seul à `top: 0` ; l'aside de la carte colle à `nav-h + 24 px`
- [x] 20. Radios-onglets gardés (53) · sans objet : aucun onglet, la carte est en pages
- [x] 21. Vidéo de fond (28a, 28b) · sans objet : aucune vidéo
- [x] 22. Reveal sous `.js` seulement (62) · sans objet : thème still, aucun reveal
- [x] 23. États d'input (39a) · preuve : `page.css` § Form (défaut, hover, focus, invalide, désactivé)
- [x] 24. Tooltip et auto-rotation (17, 18) · sans objet : ni l'un ni l'autre
- [x] 29. Aucun faux envoi (70) · preuve : `contact.astro` script, message « Rien n’a été envoyé »
- [x] 30. SVG décoratifs `aria-hidden` (33) · sans objet : aucun SVG dans les pages
- [x] 48. Hover : un signal, conteneur, pas sur non-interactif, pas de rebond, pas de toast (11, 12, 16) · preuve : `.rows li:hover` retiré
- [x] 49. `:active`, `:disabled`, contrôles 44 à 52 px (26b, 39b) · preuve : mesure Playwright 320 à 1440 sur 7 routes, aucune cible < 44 px (hors lien du paquet KYW)
- [x] 56. Un primaire plein par page (F4) · preuve : bouton d'appel de la nav en contour
- [x] 58. Une recette de conteneur ; aucun pattern de scroll (F7, F8) · preuve : pas d'animation de scroll
- [x] 63. `::selection`, `caret-color`, `scrollbar-color` (F16) · preuve : `base.css:4-5`
- [x] 72. Responsive · preuve : breakpoints 60rem et 40rem, `hover`/`pointer: coarse`, horaires sur une ligne par jour à 320, scrollWidth = largeur à 320, 375, 768, 1024, 1440

