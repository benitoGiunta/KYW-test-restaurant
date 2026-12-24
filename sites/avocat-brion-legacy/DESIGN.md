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
