# DESIGN · Heger Association (legacy)

**Hallmark · v2.0.0 · variante legacy KYW**
- Redesign : full (contenu et routes gardés, système et composition changés).
- Before : héros stock, cartes photo, carrousels, bleu-vert et jaune, Playfair.
- Keeps : multipage, six pôles, situations du cabinet, avocats, honoraires complets, contact, liens mémos et outils.
- Files : `src/styles/{tokens,base,page}.css`, `src/data/site.ts`, `src/pages/`.
- Shape : index-first. Theme : Ink (1/3, seed law-firm-namur-lawyers-c089·8427b6db·2026-12-24·r0). Écartés : Almanac (papier à 84 %, contraste plus faible pour un public stressé), Vellum (lettre gothique, cliché juridique).
- Chrome : barre de navigation avec téléphone ; pied « letter close » encre.
- Hero : Index (le Poster tiré est écarté : aucune photo de lieu honnête).
- Signature : le registre des situations en première personne, mots du cabinet.
- Sections : héros, situations, avocats, zone et honoraires, pied.
- Material : portraits du cabinet, photo de bureau (contact), logo.
- Comp : c1 (voir comp.md). Sweep : phase 3.

## Approche
Macrostructure index-first ; empreinte : Heading Epilogue 700 · Body Epilogue 400 · Divider filets (encre puis clairs) · Button rectangle 10 px · Image portrait carré désaturé · Reveal aucun (thème Ink : « no reveal » ; seul l’état bouge).
Posture : calme, statique ; routes `/`, `/matieres/` (+6), `/avocats/`, `/cabinet/`, `/honoraires/`, `/contact/`, `/mentions/`, 404.
Dérogations : carrousels → grille et listes (18) ; stock → aucun (83) ; formulaire → `mailto:`, `data-endpoint=""`, mise en garde (70).
Test miroir : le registre de situations en première personne dépend du contenu propre du cabinet.

## Format (depuis tokens.css)
- Couleurs : paper, paper-2, encre teintée 250, accent = bleu du logo client (#274d72, oklch 41 % 0.075 250), accent-soft.
- Polices : Epilogue (Google Fonts, 400/600/700). Corps 17 px, petit 15 px.
- Rayons 10 px (contrôles), 12 px (images), pastilles. Conteneur 1280 px.

## Composants
- Matières : rangs (nom colonnes 1 à 5, sous-matières à droite) ; accueil : registre.
- Avocats : grille de 5 (accueil), fiches en trois colonnes ; initiales pour Me Colot et Me Pierard ; portrait van Helleputte limité à 172 px.
- Honoraires : texte complet et table des tranches (déontologie § 2.7).
- Horaires : non publiés, section absente.

## Sur-utilisation
- [x] 1. Audit avec `--before` · preuve : `.hallmark/before.txt`, AUDIT.md
- [x] 2. Deal et draw avec `$LOG` · preuve : stamp de `src/styles/page.css` (draw 7b79d2)
- [x] 3. Scaffold Ink · preuve : `src/styles/tokens.css`
- [x] 4. Deux comps et choix · preuve : comp.md
- [ ] 5. sloplint `--render` sur les pages construites : phase 3 (passe source seule faite en phase 1).
- [x] 2 (liste complète). Pas de `transition: all` ni d'animation de géométrie (10a) · preuve : page.css, `transform` seulement (`.btn`, filets `::after`, `menu-entre`)
- [x] 6. `:focus-visible` partout, instantané (26a, 15) · preuve : base.css `:focus-visible`, page.css champs (outline inset)
- [x] 7. Reduced motion, contenu visible sans script (27, 62) · preuve : page.css `@media (prefers-reduced-motion)` ; aucun contenu caché au repos ; `transition-duration` mesurée 0,01 ms
- [x] 17. Hero en `svh` (6a) · preuve : page.css `.hero { min-height: min(calc(100svh - 4.5rem), 56rem) }`
- [x] 19. Un seul sticky (56) · preuve : page.css `.nav`, base.css `scroll-padding-top`
- [x] 20. Radios-onglets (53) · sans objet : le cabinet ne sépare pas ses matières entre particuliers et entreprises
- [x] 21. Vidéo de fond (28a, 28b) · sans objet : aucune vidéo
- [x] 22. Reveal sous `.js` (62) · sans objet : aucun reveal (Ink § Motion)
- [x] 23. États d'input (39a) · preuve : page.css champs, `aria-invalid`, disabled (opacité, curseur, attribut) ; capture phase 2
- [x] 24. Tooltip, auto-rotation (17, 18) · sans objet
- [x] 29. Aucun faux envoi (70) · preuve : contact.astro « Rien n’a été envoyé : ce formulaire n’est pas encore relié » ; `data-endpoint=""`
- [x] 30. SVG décoratifs (33) · sans objet : aucun SVG dans les pages
- [x] 48. Hover un signal, conteneur, `(hover: hover)` (11, 12, 16) · preuve : page.css bloc `@media (hover: hover)`
- [x] 49. `:active`, `:disabled`, contrôles 48 px (26b, 39b) · preuve : page.css `.btn` ; mesure Playwright 320 à 1920, aucune cible sous 44 px
- [x] 56. Un primaire rempli (F4) · preuve : `.btn--plein` seul
- [x] 58. Une recette de conteneur, pilule pour les tags `.autres` seulement, aucun pattern de scroll (F7, F8) · preuve : page.css
- [x] 63. `::selection`, `caret-color`, `scrollbar-color` (F16) · preuve : base.css
- [x] 72. Responsive (68, 60, 40rem ; `(hover)`, `svh`, safe-area) · preuve : page.css ; aucun débordement ni nav > 81 px mesurés à 320, 375, 768, 961, 1089, 1280, 1920
- [x] 5. sloplint `--render` sur les URL servies · preuve : 0 FAIL, 0 REFLEX, 1 WAIVED (59, avant le pied KYW), 2 à 3 WARN

## Phase 2 : composants et hero review
- Nav edge-aligned (les 3 derniers journaux : banner over retracting bar, mast bar, slab) ; sticky ; sous 68rem menu `popover` sans script, « Appeler » et « Menu ».
- Signature : registre des situations ; filet d'accent tiré au survol et au focus (`transform`, 220 ms). Aucun reveal : Ink, « nothing moves but state ».
- Formulaire : libellés visibles, matière en `<select>` (préremplie depuis les pages matière par `?matiere=`), validation au blur puis à l'input, `mailto:` prérempli, rien envoyé par le site.
- Hero review (auto-notation, pas d'outil Agent) : fix · 3 findings (vide sous le premier écran, adresse du pied sur 3 lignes, ombre du menu) · 3 resolved.
- Comp, à 1280x800 face à c1. Masse : oui, texte à gauche, registre à droite. Intervalle : le registre occupe maintenant la hauteur du premier écran (rangs plus hauts que la comp). Entrée : titre puis bouton plein, puis registre. Plus grand écart : la hauteur des rangs, voulue (44c, 79) ; numéro de téléphone ajouté sous les boutons (déontologie § 8).
