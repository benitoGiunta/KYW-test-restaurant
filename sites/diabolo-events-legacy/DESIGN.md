---
name: La Piste Mettet, variante legacy
colors: {paper: "oklch(98.5% 0.005 260)", ink: "oklch(16% 0.012 260)", accent: "oklch(52% 0.25 265)", accent-deep: "oklch(40% 0.2 266)", focus: "oklch(58% 0.22 28)"}
typography: {display: "Barlow Condensed 800, capitales", body: "Barlow 400 et 500"}
rounded: {all: 0}
---
# DESIGN.md · La Piste Mettet (variante legacy)

**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full : contenu et wiring gardés, système et composition neufs.
- **Before** · `.hallmark/before.txt` : 93 FAIL, 47 REFLEX, 18 WARN sur le site d'origine (AUDIT.md).
- **Keeps** · routes `/` et `/entreprises/`, copie, carte et prix, formules, option Qualifs, liens `tel:`, `mailto:`, Instagram, lien d'inscription externe `https://lapiste-bistro.be/#inscription`.
- **Files** · `src/styles/{tokens,base,page}.css`, `src/components/*.astro`, `src/pages/{index,entreprises,404}.astro`, `src/data/site.ts`.
- **Shape** · Long Document (une page, sections dans l'ordre d'origine) avec têtes collantes en CSS pur (`position: sticky`, sans animation). Le tirage `Feature Stack` est refusé : la matière est un règlement et une carte, pas des captures de produit.
- **Theme** · Piste, dealt 1/3, seed `restaurant-event-raclette-race-dbe7·5e0c286f·2026-12-18·r0`, ground `snow`. Écartés : Squeeze (vert forêt, tuiles arrondies, gourmand mais sans la course) ; Overprint (journal gris, deux passes de couleur, bon pour un bar mais la pile de bandes trahit l'affiche de course).
- **Chrome** · nav : bandeau papier sur filet d'encre, logo à gauche, quatre liens et un bouton, barre qui se rétracte en phase 2 · footer : colonnes d'index sur encre (contact, adresse) puis KywFooter.
- **Hero** · Stage : titre en trois lignes colonnes 1 à 5, photo portrait colonnes 6 à 12, deux actions.
- **Signature** · le tableau de bord (lift board) du jour d'ouverture et la grille des trois formules, prix à la taille d'une figure.
- **Sections** · Bandeau · Hero · Tableau (4 chiffres réels) · Règlement + champ cobalt (le podium) · Formules (grille de départ) · Photo pleine largeur · Carte · Qualifs (champ cobalt) · Inscription · Grand Prix privé · FAQ · Horaires et lieu · Pied.
- **Material** · real : carte, prix, dates, formules, adresse, téléphone, e-mail, Instagram · pictures : 3 photos et logo du client · absent : avis, notes, équipe, plan, photos de salle ou de plats.
- **Comp** · 2 construits, c1 retenu (comp.md).
- **Sweep** · phase 3.

## Approche (conservée)
Macrostructure d'origine : Long Document (02). Empreinte : `Heading` condensée capitales | `Body` court | `Divider` filet d'encre 2px | `Button` plein cobalt et contour | `Image` carrée, portrait au hero | `Reveal` aucun. Posture : calme, une seule pile de scroll (têtes collantes, sans animation). Dérogations : pluie de reveals supprimée (craft.md § 5), `vh` remplacé par `dvh` (6a), formulaire de devis `data-endpoint=""` (70), deux photos sous le hero (un tiers). Test miroir : un voisin « restaurant de raclette en cobalt » n'aurait pas la grille de départ à trois formules en figures, ni la carte numérotée par virages ; échange fait sur le tirage : Feature Stack contre Long Document.

## Thème
Piste, ground neige (papier `oklch(98.5% 0.005 260)`, encre froide, cobalt `oklch(52% 0.25 265)`). Le rouge et le jaune d'origine disparaissent : changement voulu du redesign full ; le logo (gris foncé et rouge) est posé sur papier clair, jamais sur encre.

## Tokens (tokens.css)
```css
:root {
  color-scheme: light;
  --space-3xs: 2px; --space-2xs: 4px; --space-xs: 8px; --space-sm: 12px; --space-md: 16px; --space-lg: 24px; --space-xl: 40px; --space-2xl: 64px; --space-3xl: 96px; --space-4xl: 144px;
  --text-xs: 0.8125rem; --text-sm: 0.875rem; --text-md: 1rem; --text-lg: 1.25rem; --text-xl: 1.5625rem; --text-2xl: 1.953rem; --text-3xl: 2.441rem;
  --text-display-s: clamp(2.25rem, 4vw + 0.5rem, 3.75rem); --text-display: clamp(2.75rem, 5vw + 1rem, 5.25rem);
  --text-section: clamp(2rem, 2.5vw + 1rem, 3.5rem); --text-title: clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem); --text-lead: clamp(1.125rem, 0.35vw + 1rem, 1.375rem);
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1); --ease-in: cubic-bezier(0.7, 0, 0.84, 0); --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);
  --dur-micro: 120ms; --dur-short: 220ms; --dur-long: 420ms;
  --color-error: oklch(52% 0.19 27); --color-success: oklch(50% 0.12 150);
  --container: 1440px; --gutter: 64px; --gap-columns: 32px; --section-gap-s: 120px; --section-gap: 144px; --section-gap-l: 176px;
  --z-base: 1; --z-raised: 10; --z-dropdown: 100; --z-sticky: 200; --z-sticky-nav: 300; --z-modal: 400; --z-toast: 500; --z-tooltip: 600;
  --color-paper: oklch(98.5% 0.005 260); --color-paper-2: oklch(95.5% 0.008 260); --color-paper-3: oklch(91% 0.01 260);
  --color-ink: oklch(16% 0.012 260); --color-ink-2: oklch(30% 0.014 260); --color-muted: oklch(48% 0.016 260);
  --color-rule: oklch(88% 0.01 260);
  --color-accent: oklch(52% 0.25 265); --color-accent-deep: oklch(40% 0.2 266); --color-accent-ink: oklch(98.5% 0.004 260); --color-focus: oklch(58% 0.22 28);
  --color-field: var(--color-accent);
  --font-display: "Barlow Condensed", ui-sans-serif, sans-serif; --font-body: "Barlow", ui-sans-serif, sans-serif; --font-outlier: var(--font-display);
  --radius-card: 0; --radius-pill: 0; --rule-hair: 1px; --rule-bar: 2px;
  --shadow-card: none;
  --tracking-display: -0.005em; --display-weight: 800;
}
```

## Typographie
Barlow Condensed 800 capitales pour titres, chiffres et boutons ; Barlow 400 et 500 pour le corps (17 à 20 px) et les libellés en casse de phrase. Deux familles.

## Composants
- **Carte** : Rows, titre colonne gauche, prix à droite en chiffres tabulaires, filet 1px entre rangées, filet 2px d'encre au-dessus de chaque virage numéroté ; bloc « Arrêt au stand » en trois valeurs (réf. layout.md § 5, F6).
- **Formules** : trois colonnes sous filet d'encre, rang (P3, P2, pole position), prix à la taille d'une figure en cobalt, seuil en gris.
- **Horaires** : Schedule (`<dl>`), jours regroupés (lundi au mercredi fermé en `--color-muted`, jeudi au dimanche dès 18 h), dits une fois, en fin de page avec l'adresse, le téléphone et l'inscription. Jour courant : phase 2.
- **Pied** : colonnes d'index sur encre (logo sur pastille papier, contact, adresse, crédits photo `data-credits`), puis KywFooter.
- **Photo** : `figure` avec `data-slot` et `data-alt`, `width`/`height`, hero `fetchpriority="high"`, autres `loading="lazy"`, `object-position` posé.
- **Boutons** : paire cobalt plein et contour d'encre 2px, carrés, 52px (44px dans le bandeau).

## Sur-utilisation
- [x] 1. Tokens uniquement (F1) · preuve : page.css n'emploie que `var(--…)`.
- [x] 2. Stamp en première ligne, critique, waivers (F15) · preuve : page.css:1-8.
- [x] 3. `overflow-x: clip` html et body (F4) · preuve : base.css:2.
- [x] 4. Aucun tiret cadratin ni demi-cadratin (19) · preuve : sloplint rendu, pas de FAIL 19.
- [x] 5. Hero tient 1280×800 avec titre, une phrase, deux actions (F12) · preuve : sloplint rendu, pas de 44b.
- [x] 6. Noindex et mention KYW sur les trois pages · preuve : grep `dist/diabolo-events/legacy/*.html`.
- [x] 7. 80 mots par écran (F13/58) · FAQ en accordéon exclusif (`details name="faq"`), bandes FAQ et horaires espacées (`--section-gap`) : plus de FAIL ; reste une NOTE 58 (136 mots à y=8150, 1440) = écran de fermeture horaires + pied + KywFooter, intouchable ; `answered`.
- [ ] 8. Six à neuf sections (59) · `waive 59` : une page d'origine à 13 blocs (règlement, formules, carte, Qualifs, inscription, entreprises, FAQ, horaires).
- [x] 2. Pas de `transition: all` ni d'animation de géométrie (10a) · preuve : page.css, `transition` listées (couleur, box-shadow, background-color) ; seule animation : `menu-in` (opacity, 120 ms).
- [x] 6. `:focus-visible` partout, instantané, 3:1 (26a, 15) · preuve : base.css:7 (anneau rouge focus 2px), page.css `.band--field`, `.strip`, `.pied` (anneau papier sur fond sombre), `.devis` (anneau inset).
- [x] 7b. Fallback reduced motion et contenu visible sans script (27, 62) · preuve : page.css dernière ligne + base.css ; contrôle navigateur JS coupé : titres, tableau, formules à `opacity: 1`, bandeau lisible en version statique ; `document.getAnimations()` = 0 sous reduced motion.
- [x] 17. Hero en `dvh` (6a) · preuve : page.css `.hero`, `.page-head` (`100dvh - var(--bar-h) - var(--strip-h)`).
- [x] 19. Sticky non superposés (56) · preuve : bandeau seul à `--z-sticky-nav` ; têtes de section à `--z-sticky` sous la barre (`top: calc(var(--bar-h) + var(--space-xl))`) ; le bandeau d'état part avec le défilement (`top: calc(var(--strip-h) * -1)`, aucun JS).
- [x] 20. Radios-onglets gardés (53) · sans objet : aucun switcher (la carte est en rangées).
- [x] 21. Vidéo de fond (28a, 28b) · sans objet : aucune vidéo.
- [x] 22. Reveal sous `.js` seulement (62) · `answered` : Piste est « still » (thème, § Motion) et l'approche dit « Reveal aucun » ; aucun reveal, donc rien de caché au repos.
- [x] 23. États d'input (39a) · preuve : page.css `.devis` : repos, survol (`hover: hover`), focus (anneau inset rouge), invalide (`aria-invalid`, bordure et fond teintés, message `min-height: 1lh`), désactivé (fond, texte et bordure pointillée, `cursor: not-allowed`), placeholder = format.
- [x] 24. Tooltip et auto-rotation (17, 18) · sans objet : aucun tooltip ni rotation.
- [x] 29. Aucun faux envoi (70) · preuve : `src/scripts/page.js` ; `data-endpoint=""` donne « Rien n’a été envoyé : ce formulaire n’est pas encore relié. » (testé au navigateur) ; validation au blur puis à l'input, focus sur le premier champ invalide.
- [x] 30. SVG décoratifs `aria-hidden` (33) · preuve : Nav.astro (icône du menu, pastille d'état).
- [x] 48. Hover : un signal, sur le conteneur, aucun non-interactif, aucun rebond, aucun toast (11, 12, 16) · preuve : bloc `@media (hover: hover)` unique en fin de page.css ; `ease-out` expo uniquement.
- [x] 49. `:active`, `:disabled`, contrôles 44 à 52 px (26b, 39b) · preuve : page.css bloc `:active`, `.btn[disabled]`, `.menu__btn` 44 px, `.btn` 52 px (44 dans la barre), liens en `pointer: coarse` à 44 px de zone.
- [x] 56. Un primaire rempli (F4) · le primaire sur champ cobalt (Qualifs) est passé en contour papier (thème : « sur le champ, le contour devient papier »), plus de seconde recette remplie.
- [x] 58. Une recette de conteneur, pas de pilule, un pattern de scroll (F7, F8) · preuve : aucun `border-radius` ; seul le sticky CSS des têtes de section.
- [x] 63. `::selection`, `caret-color`, `scrollbar-color` (F16) · preuve : base.css:4-5.
- [x] 72. Responsive · preuve : breakpoints 60rem et 40rem, `@media (hover: hover)` et `(pointer: coarse)`, gouttière 16 px (40rem), débordement horizontal 0 mesuré à 320, 375, 768, 1024 et 1440 sur les deux pages, menu en Popover sous 60rem, bouton d'inscription masqué sous 23rem (déjà dans le menu et le hero).

## Phase 2 : décisions
- **Nav** : forme « masthead » : bandeau d'encre (état du jour et téléphone) au-dessus d'une barre papier collante. Le bandeau se rétracte par `position: sticky; top: -32px` (sans JS, sans animation, aucun saut de mise en page) ; barre 72 px, logo lié à l'accueil, quatre liens non trackés en casse de phrase, « Inscrire mon équipe » à droite ; skip link gardé ; sous 60rem, panneau Popover (Fermer, Échap et clic extérieur natifs, se ferme au choix d'un lien). Repère de section (`aria-current="location"`) par IntersectionObserver sur l'accueil.
- **Signature vivante** : le jour courant (fuseau Europe/Brussels, saison du 19/11/2026 au 07/02/2027) : le bandeau dit « Ouvert ce soir dès 18 h » ou « Fermé aujourd’hui, on rouvre jeudi dès 18 h », la ligne des horaires du jour porte un filet cobalt et « aujourd’hui ». Hors saison ou sans script : texte statique du dossier.
- **Motion** : « still » (thème) : aucune entrée, aucune boucle ; états en pas de 120 ms sur la couleur ; ouverture du menu en fondu 120 ms (neutralisée en reduced motion).
- **FAQ** : accordéon exclusif natif (`name="faq"`), signe + / moins, titre cobalt à l'ouverture.
- **Formulaire de devis** : `novalidate`, `data-endpoint=""`, aide sous chaque champ requis (`min-height: 1lh`), `aria-invalid` + `aria-describedby`, `type`, `inputmode`, `autocomplete`, placeholders = formats, bouton « Demander un devis ». Si un point d'accès est renseigné plus tard, le script poste en `fetch` et gère succès et échec.
- **Hero review** : `self` (pas d'outil Agent) : ship ; 0 finding bloquant (voir ETAT.md).
