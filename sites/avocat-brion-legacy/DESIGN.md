# Design : Yvon Brion, avocat (variante legacy)

## Picks
**Hallmark · v2.0.0 · variante legacy KYW**
- Redesign : full. Before : WordPress à carrousel, cartes marteau, lorem. Keeps : routes principales, photo, devise, textes, coordonnées, posture Poster.
- Files : `src/styles/{tokens,base,page}.css`, `src/pages/*`, `src/components/*`, `src/data/site.ts`.
- Shape : Photographic (08), gardé. Empreinte : petit titre sur plaque | bandes photo puis matière du thème | bord d’image puis filets | bouton plein magenta | photo pleine largeur | aucun mouvement spatial.
- Theme : Almanac, deal 2/3, seed law-firm-namur-lawyer-e039·8427b6db·2026-12-24·r0 (registre, « records »). Écartés : Vellum (gothique et parchemin : cliché de l’avocat ancien, et sa variante oxblood donne bordeaux + or), Dose (pharmacie).
- Chrome : nav de bord gardée, filet 2 px ; pied « index columns » (draw). Hero : Poster gardé. Signature : registre des dix matières en « livre du jour ».
- Sections accueil : hero, devise, registre, parcours, conduite du dossier (bande encre), rendez-vous (numéro en grand), pied.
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

## Signature et mouvement (phase 2)
Le registre est tenu comme un livre du jour : tête datée (« Barreau de Namur, depuis 1971 »), filets en deux graisses, lignes liées qui se teintent au survol et au focus avec soulignement épaissi ; sous 40rem, chaque matière devient une entrée empilée. Numéro de rendez-vous en IBM Plex Mono. Mouvement : états seuls et ouverture du menu (220 ms, fermeture à 65 %).

## Hero review (auto-notation, `self`)
`fix` · 1 finding : la phrase de la plaque se coupait à 1920 (resolved, plaque à 40rem).

