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
- Material : photos du client. Comp : c1 (comp.md). Draw 0847dd : Bento, Counter, banner et barre rétractable refusés (l'accueil long et le hero photo d'origine priment) ; pied mast gardé. Sweep : phase 3.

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
- [ ] 6. sloplint sur le rendu neuf · reporté à la phase 2
