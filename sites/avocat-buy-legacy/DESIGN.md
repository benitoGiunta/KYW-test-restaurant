# DESIGN · Me Julien Buy, variante legacy

**Hallmark · v2.0.0 · variante legacy KYW**
- Redesign : full. Before : .hallmark/before.txt. Keeps : routes, contenu, posture Poster, mât centré, photos du client. Files : sites/avocat-buy-legacy/.
- Shape : kept. Theme : Editorial (deal 1/3, seed law-firm-namur-tax-e8f1·8427b6db·2026-12-24·r0). Écartés : Almanac (ardoise froide, magenta de graphique), Coral (tons feutrés, contrôles en relief).
- Chrome : mât centré et rangée de liens ; pied en colonnes. Hero : photo plein cadre, cartouche de papier. Signature : le cartouche qui mord la photo.
- Sections (accueil) : coordonnées, présentation, matières en rangs, honoraires et photo, écrire et enseigner, rendez-vous et photo.
- Material : 4 photos du client. Comp : c1 (comp.md). Sweep : phase 3.

## Approche
Multi-pages, mêmes routes (9 et 404), statique et calme. Macrostructure : affiche puis sommaire ; empreinte condensée 800 | Source Serif 4 | filets 4 px et 1 px | carré encre | photo plein cadre | aucune révélation.
Draw 72df14 : on garde hero Poster et footer index columns ; refusés nav slab (le mât d'origine reste), split studio, switcher (le cabinet ne distingue pas particuliers et entreprises), barre collante (phase 2 à juger).
Test miroir : le cartouche et les rangs à titre condensé distinguent de la grille habituelle des cabinets.

## Thème et jetons
src/styles/tokens.css : papier chaud 97 %, encre froide, vert d'imprimeur réservé au focus et au survol. L'or et le rouge d'origine sont abandonnés (or lié au logo à balance).

## Composants
Matières en rangs (nom à gauche, phrase et points à droite). Coordonnées en bandeau réglé sans icônes. Honoraires en liste de définitions. Formulaire en puits paper-2, mise en garde au-dessus du bouton, mailto. Photos carrées, filet intérieur.

## Sur-utilisation
- [x] 1. Audit sloplint --before · preuve : .hallmark/before.txt
- [x] 2. Deal avec journal partagé · preuve : DESIGN.md § Picks
- [x] 3. Draw · preuve : 72df14
- [x] 4. Scaffold et stamp · preuve : src/styles/page.css:1
- [x] 5. Deux comps · preuve : .hallmark/comps/comps.png

## Dérogations
Consigne du thème « jamais un visage face à l'objectif » : écartée, les photos du client priment. Eyebrow : aucun.
