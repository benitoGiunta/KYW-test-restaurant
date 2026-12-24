# Rive Avocats · variante legacy

## Picks
**Hallmark · v2.0.0 · variante legacy KYW**
- Redesign : full, contenu et routes gardés, système et composition neufs.
- Before : Wix, 157 FAIL (AUDIT.md). Keeps : logo, couleurs, photos, textes, accueil long et pages personnelles.
- Files : `src/styles/{tokens,base,page}.css`, `src/data/site.ts`, `src/pages/`, `src/components/{Contact,Profil}.astro`.
- Shape : kept. Genre : modern-minimal. Thème : brand (couleurs lues dans `photos/01-logo-symbole.png` : #0b3259, #14b199).
  Deal `law-firm-namur-women-c47b·8427b6db·2026-12-24·r0` écarté : Dose (vert pharmacie, pas la marque), Console (sombre, mesure), Coral (corail hors marque).
- Chrome : barre simple avec logo et cinq liens ; pied « mast ». Hero : Poster (kept). Signature : la diagonale turquoise du symbole sous le hero.
- Sections : hero, matières (lignes), philosophie (split), avocates, étapes, contact.
- Material : photos du client. Comp : c1 (comp.md). Draw 0847dd : Bento, Counter, banner et barre rétractable refusés (l'accueil long et le hero photo d'origine priment) ; pied mast gardé. Sweep : phase 3, sloplint 0 FAIL, 0 REFLEX (render 45 captures), 4 gates levées en tête de page.css.
- finish-review: self (pas d’outil sous-agent) · 3 findings · 3 resolved 0 unresolved · gap: pages filles courtes, contenu publié limité.

## Approche
Macrostructure : page longue narrative à pages filles. Empreinte : Raleway | Noto Sans | filets 1 à 3 px | bouton plein 4 px | photo en panneau | un reveal au plus (phase 2).
Test miroir : la diagonale tirée du symbole et les matières reliées aux avocates sont propres à ce cabinet.
Dérogations : « spécialités » devient « matières » (déontologie § 3) ; pages cookies et conditions (vides) retirées ; « hélène-gribomont » devient `helene-gribomont` ; mentions et confidentialité réécrites avec les seuls faits prouvés.

## Format (depuis tokens.css)
- Couleurs : paper oklch(98.5% .004 235), ink oklch(24% .045 255), deep oklch(31% .08 255), accent oklch(46% .085 178) pour liens et boutons, brand oklch(68% .12 178) en aplats et filets seulement.
- Type : Raleway (titres), Noto Sans (corps 17 px). Échelle et espacements 4 px de tokens.css.

## Composants
Matières en Rows (layout § 5) ; avocates en grille avec portrait ou initiales ; étapes numérotées (vraie séquence) ; contact en lignes sur fond marine ; pas de formulaire (aucun à l'origine).

## Sur-utilisation
- [x] 1. Audit avant · preuve : .hallmark/before.txt
- [x] 2. Deal et draw journalisés · preuve : Picks
- [x] 3. Scaffold brand · preuve : src/styles/tokens.css
- [x] 4. Stamp en tête · preuve : src/styles/page.css:1
- [x] 5. Deux comps · preuve : .hallmark/comps/c1.png, c2.png

## Phase 2 (interactions, états, hero)
Signature : la diagonale se trace une fois (transform scaleX, 720 ms) quand elle entre à l'écran ; sans script ou en mouvement réduit, elle est déjà là. Elle mord le bas du hero (elle reste dans le premier écran) et revient, fine, sous l'en-tête des pages filles.
Nav : edge-aligned, une ligne de 69 px, collante ; sous 60rem, menu Popover natif. Pas de formulaire ni de switcher (aucun à l'origine).
Hero review (auto-notation, pas d'outil Agent) : fix, 2 findings (titre sur 3 lignes à 1920 ; hero qui s'arrêtait à 741 px sur 900), 2 resolved.
Comp c1 (1280x800) : Masse oui (panneau marine à gauche, photo à droite) ; Intervalle partiel (bloc centré, comp calé en haut : gardé centré, le hero remplit l'écran) ; Entrée oui (titre lu d'abord). Plus grand écart : la diagonale est passée sur le bas du hero.

## Sur-utilisation, phase 2
- [x] 6. sloplint src + rendu : 0 FAIL, 0 REFLEX · preuve : .logs/rive-p2-sloplint.log (WARN 49 : .btn est en nowrap)
- [x] 7. Mouvement réduit et contenu sans script · preuve : src/styles/base.css:25, src/styles/page.css:57, src/layouts/Base.astro (classe posée par le script seul)
- [x] 17. Hero en dvh · preuve : src/styles/page.css:48
- [x] 19. Un seul sticky · preuve : src/styles/page.css:35
- [x] 20, 21, 23, 24, 29. Sans objet : ni onglets, ni vidéo, ni champ, ni tooltip, ni rotation, ni formulaire
- [x] 22. Reveal posé par script seulement · preuve : src/styles/page.css:57
- [x] 30. Décor aria-hidden · preuve : src/pages/index.astro (.cut)
- [x] 48. Un signal au survol, sur les interactifs seuls · preuve : src/styles/page.css:127
- [x] 49. :active, :disabled, contrôles de 44 à 52 px · preuve : src/styles/page.css:134, src/styles/page.css:135
- [x] 56, 58. Un seul primaire rempli par écran, rayon unique de 4 px, un seul mouvement · preuve : src/styles/page.css:30
- [x] 63. ::selection, caret, scrollbar · preuve : src/styles/base.css:5
- [x] 2 (10a). Aucune transition: all, aucune géométrie animée · preuve : src/styles/page.css:131
- [x] 72. Seuils en rem, hover: none, safe-area, aucun débordement à 320, 390, 768, 961, 1440, 1600, 1920 · preuve : .logs/rive-p2-check2.log
- [x] Focus visible partout, clair sur fond marine · preuve : src/styles/page.css:28

## Sur-utilisation, phase 3
Numérotation de la liste de phase 3. P = src/styles/page.css ; S = .logs/rive-sloplint2.log ; C = captures .hallmark/shots/.
- [x] 1, 18, 69. Couleurs en tokens, neutres teintés, aucun hex hors tokens · preuve : grep sur page.css et base.css
- [x] 3, 40, 41. Aucun italique de titre, mot accentué ni mono · preuve : S, grep italic
- [x] 4, 5. overflow-x clip, pas de 100vw, minmax(0, 1fr) · preuve : grep styles, P `.row`, `.links`
- [x] 8, 46. Rien d'inventé ; clôture = coordonnées, adresse, rendez-vous · preuve : grep déontologie (seul « 3% » d'une URL), src/components/Contact.astro
- [x] 9, 10, 11, 39, 54. Ni eyebrow, ni « A · B · C », ni dégradé, carte imbriquée, glow ou texte dégradé · preuve : S 0 REFLEX, C
- [x] 12, 34, 35. Titre, phrase et action au premier écran ; hero en deux colonnes, posture stampée · preuve : C 1280x800, P en-tête
- [ ] 13. ~80 mots par écran : 151 sur un écran de l'accueil (liste des matières, mots du cabinet gardés) · preuve : S NOTE 58
- [x] 14, 15, 47, 66. Conteneur 76rem, stamp et waivers en tête de CSS, chrome nommé, lang, titre, description · preuve : P, src/layouts/Base.astro
- [x] 16. 0 FAIL, 0 REFLEX ouvert, rendu exécuté · preuve : S
- [x] 25. Contraste : axe 0 violation sur les pages du site · preuve : QA-build.md, S
- [x] 26, 44, 45, 71. Photos du client et vue de Namur, hero en fetchpriority, aucune image cassée, illustration ou faux produit · preuve : C, src/pages/index.astro
- [x] 27, 28, 31, 32. Liens de nav sur une ligne, aucun tiret cadratin, Raleway et Noto Sans, 3 graisses par famille au plus · preuve : S, src/layouts/Base.astro
- [x] 33, 36, 37, 38. Pas de carte-tell, coutures variées, jetons d'espace, accent rare · preuve : C, src/styles/tokens.css
- [x] 42, 43 (sections minces des fiches courtes levées, gate 77) · preuve : waivers en tête de P
- [x] 50, 51, 52, 53, 59, 60, 61, 62. Aucune icône, décor, slot vide, appareil, avatar factice ni outlier · preuve : C (initiales pour deux avocates sans portrait)
- [x] 55, 57, 65, 67, 68. Apostrophes typographiques, balance, pas de justifié, rien de caché à 375, corps 17px à 1,6 ; aucun prix · preuve : P:11-12, C 375
- [x] 64, 70. Ni sliver ni ombre empilée, z-index par jetons · preuve : P, C

## Révision 1
Avocates : grille 3 colonnes (2 sous 60rem, 1 sous 40rem), portrait 12×15rem au-dessus du nom ; page Gribomont retirée (contenu insuffisant).
