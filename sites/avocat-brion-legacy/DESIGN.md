# Design : Yvon Brion, avocat (variante legacy)

## Picks
**Hallmark · v2.0.0 · variante legacy KYW**
- Redesign : full. Before : WordPress à carrousel, cartes marteau, lorem. Keeps : routes principales, photo, devise, textes, coordonnées, posture Poster.
- Files : `src/styles/{tokens,base,page}.css`, `src/pages/*`, `src/components/*`, `src/data/site.ts`.
- Shape : Photographic (08), gardé. Empreinte : petit titre sur plaque | bandes photo puis matière du thème | bord d’image puis filets | bouton plein magenta | photo pleine largeur | aucun mouvement spatial.
- Theme : Almanac, deal 2/3, seed law-firm-namur-lawyer-e039·8427b6db·2026-12-24·r0 (registre, « records »). Écartés : Vellum (gothique et parchemin : cliché de l’avocat ancien, et sa variante oxblood donne bordeaux + or), Dose (pharmacie).
- Chrome : nav de bord gardée, filet 2 px ; pied « index columns » (draw). Hero : Poster gardé. Signature : registre des dix matières en « livre du jour ».
- Sections accueil (révision 1) : hero, devise et repère de parcours (bande encre), registre, rendez-vous (numéro en grand), pied. La conduite du dossier ne figure plus que sur les pages famille et divorce, et chaque texte du cabinet n’apparaît qu’à un endroit (F1-1). Ces deux pages portent leur paragraphe dans la tête de page, en deux colonnes (F2-6). Polices auto-hébergées (`public/fonts`), champs sur `--color-field`.
- Draw 7c0f78, échanges : Catalogue refusé (one hero photo d’origine), Counter refusé (Poster gardé), Switcher et créneaux refusés (ni distinction particuliers/entreprises, ni agenda), slab nav refusée (nav d’origine), footer index columns pris.
- Material : une photo du cabinet (lieu). Comp : c1. Sweep : phase 3.

## Approche
Routes : `/`, `/le-cabinet/`, `/matieres/`, `/droit-de-la-famille/`, `/droit-du-divorce/`, `/deontologie/`, `/plan-dacces/`, `/contact/`, `/mentions/`, 404.
Dérogations : carrousel en photo fixe (18) ; 8 pages vides fusionnées dans le registre ; carte Leaflet (ancienne adresse) en lien d’itinéraire ; formulaire `mailto:` avec mise en garde.
Test miroir : la photo de la Meuse est partagée par d’autres cabinets namurois ; la différence est le registre des matières et le numéro en très grand, plutôt que champ de couleur ou duo de portraits.

## Système (depuis tokens.css)
Papier ardoise froid `--color-paper` oklch(84% .012 245), feuille `--color-sheet` 93,5 %, encre oklch(16% .02 245), magenta `--color-accent` oklch(45% .18 350) réservé à l’action et à la mention « Prédilection ». Hanken Grotesk (titres, interface), Newsreader (texte), corps 18 px. Angles droits, filets 1 et 2 px, sans ombre.

## Composants
Matières en table à filets (pas de tuiles) ; fiche `<dl>` ; trois colonnes à filet pour la conduite du dossier ; pied en colophon à trois colonnes ; pas de portrait (aucun exploitable), pas d’horaires ni d’honoraires (non publiés).

## Sur-utilisation
- [x] 1. Audit `--before` · preuve : `.hallmark/before.txt`
- [x] 2. Deal et draw avec `$LOG` · preuve : en-tête de `src/styles/page.css`
- [x] 3. Scaffold et stamp · preuve : `src/styles/page.css:1`
- [x] 4. Deux comps · preuve : `comp.md`
- [x] 5. Build statique · preuve : `.logs/brion-build.log`, 10 pages
- [x] 2 (10a). Pas de `transition: all` ni d'animation de géométrie · preuve : `src/styles/page.css:60` ; sloplint 0 FAIL
- [x] 6. `:focus-visible` partout, instantané (26a, 15) · preuve : `src/styles/base.css` (`:focus-visible`), `src/styles/page.css:145`
- [x] 7. Reduced motion et contenu visible sans script (27, 62) · preuve : `src/styles/base.css` (bloc `prefers-reduced-motion`) ; rien n'est caché au repos, menu en Popover natif
- [x] 17. Hero en `dvh` (6a) · preuve : `src/styles/page.css:69`
- [x] 19. Aucun sticky (56) · preuve : grep `sticky` vide dans `src/styles/page.css`
- [x] 20, 21, 24. Sans objet : ni radios-onglets, ni vidéo, ni tooltip ou auto-rotation
- [x] 22. Aucun reveal (Almanac : « No reveal ») · preuve : stamp de `page.css`
- [x] 23. États d'input (39a) · preuve : `src/styles/page.css:147`
- [x] 29. Aucun faux envoi (70) · preuve : `src/pages/contact.astro` (`data-endpoint=""`, « Rien n'a été envoyé ») ; contrôle Playwright envoi vide puis valide
- [x] 30. Aucun SVG décoratif · preuve : chevron du select en CSS
- [x] 48, 49. Hover en `@media (hover: hover)`, `:active`, `:disabled`, contrôles 48 px · preuve : `src/styles/page.css:66`
- [x] 56. Un primaire rempli par page (F4) · preuve : `src/components/Joindre.astro` (prop `secondaire`)
- [x] 58. Angles 0 ou 2 px, aucun motif de défilement · preuve : `src/styles/tokens.css`
- [x] 63. `::selection`, `caret-color`, `scrollbar-color` (F16) · preuve : `src/styles/base.css`
- [x] 72. Breakpoints en rem, registre restacké, safe-area, menu sous 72rem · preuve : mesures 320 à 1920 sans débordement, `src/styles/page.css:34`

- [x] 8. Rien d’inventé (46a) · preuve : grep déontologie § 9 sur `dist/` : aucune occurrence réelle (RAPPORT.md § 5)
- [x] 9, 10, 11. Aucun eyebrow, « A · B · C », dégradé, emoji · preuve : sloplint et captures 1440 et 375 des 9 routes (`.hallmark/shots/`)
- [x] 12. Titre, phrase, action à 1280x800 · preuve : capture accueil 1280x800, c1
- [x] 14. Conteneur 1440 / gouttière 64 · preuve : `src/styles/tokens.css:10`
- [x] 15, 16. Stamp en tête de CSS ; sloplint rendu · preuve : `src/styles/page.css:1`, .logs/brion-leg-sloplint2.log (0 FAIL, 0 REFLEX)
- [x] 18, 25. Couleurs en tokens, contrastes AA · preuve : grep hex hors tokens = 0 ; axe 0 violation (QA-build.md)
- [x] 26, 27, 28. Images, liens sans repli, aucun tiret cadratin · preuve : QA-build.md, captures 1440 et 375 des 9 routes (`.hallmark/shots/`), grep tirets = 0
- [x] 31, 32, 33, 34, 35, 36, 37, 38, 39, 40. Gates Reflex de type, hero, forme, rythme, accent · preuve : .logs/brion-leg-sloplint2.log (0 FAIL, 0 REFLEX)
- [x] 41, 43, 44, 45, 46, 47, 50, 51, 52, 53, 54. Gates Reflex de détail · preuve : .logs/brion-leg-sloplint2.log (0 FAIL, 0 REFLEX) ; captures 1440 et 375 des 9 routes (`.hallmark/shots/`)
- [x] 55, 57, 59, 60, 61, 62, 64, 65, 66, 67. Gates Finish · preuve : .logs/brion-leg-sloplint2.log (0 FAIL, 0 REFLEX) ; `.fiche` empilée à 375 (F20, F25)
- [x] 68, 69, 70, 71. Craft : type, OKLCH, un axe, photo client en LCP · preuve : `tokens.css:17`, `base.css:8`, `index.astro:9`
- [ ] 13. ~80 mots par écran : NOTE 58 sur 6 écrans (82 à 164 mots), textes du cabinet et mentions gardés entiers.
- [ ] 42. Sections non minces : gate 77 levée (waive en tête de `page.css`) ; gate 78 corrigée sur la déontologie.

## Signature et mouvement (phase 2)
Le registre est tenu comme un livre du jour : tête datée (« Barreau de Namur, depuis 1971 »), filets en deux graisses, lignes liées qui se teintent au survol et au focus avec soulignement épaissi ; sous 40rem, chaque matière devient une entrée empilée. Numéro de rendez-vous en IBM Plex Mono. Mouvement : états seuls et ouverture du menu (220 ms, fermeture à 65 %).

## Hero review (auto-notation, `self`)
`fix` · 1 finding : la phrase de la plaque se coupait à 1920 (resolved, plaque à 40rem).

