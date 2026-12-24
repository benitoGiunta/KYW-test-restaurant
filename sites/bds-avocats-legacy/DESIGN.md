# DESIGN · BDS – Avocats · legacy

**Hallmark · v2.0.0 · variante legacy KYW**
- Redesign : full (contenu et liens gardés, système et composition neufs).
- Before : WordPress, rail noir, peinture plein écran sans texte, carrousel de matières.
- Keeps : rail gauche noir et bloc de contact sauge, peintures, portraits, ordre des sections, routes.
- Files : src/{layouts,components,pages,styles,data}, public/photos.
- Shape : multi-pages conservé, accueil en sections. Theme : brand (noir du logo, sauge du bouton d'origine, bleu-vert des peintures). Pas de deal : couleur de marque imposée.
- Chrome : rail 15rem au bureau, barre collante avec menu `details` au téléphone ; pied statement puis KywFooter.
- Hero : Poster (kept). Signature : le rail noir prolongeant la barre du logo.
- Sections : affiche, présentation et photo de groupe, trombinoscope, matières en rangées, actualité, contact.
- Material : photos du cabinet seules (aucune photo de bibliothèque). Comp : c1. Sweep : phase 3.

## Approche
Macrostructure 08 Photographic gardée, posture Poster, calme. Draw 34f065 (Catalogue, Counter, slab, statement) : seul le pied statement est pris ; le reste contredit l'original. Dérogations : carrousel (18) vers rangées ; gabarit hero, cartes, CTA (waive 8 : séquence du cabinet gardée).
Test miroir : un voisin n'obtient pas le rail noir issu du logo ni la peinture du cabinet.

## Tokens (src/styles/tokens.css)
Papier oklch(98.6% .003 200) ; encre oklch(17% .006 200) ; accent bleu-vert oklch(43% .075 210) ; sauge oklch(79% .028 150). Alegreya Sans 400/500/800 (proche de l'humaniste d'origine). Corps 18 px. Rayon 4 px, filets, aucune ombre.

## Composants
- Matières : rangées (accueil) et index nom, détail, avocats (layout.md § 5) ; pas de tuiles.
- Avocats : portrait du cabinet, nom, titre ; fiche avec barreau prouvé, inscription, matières, parcours.
- Honoraires : texte publié repris en entier, frais en tableau. Horaires : non publiés, aucune section.
- Formulaire : `mailto:`, mise en garde au-dessus du bouton.

## Sur-utilisation
- [x] 1. Audit sloplint --before · preuve : .hallmark/before.txt, AUDIT.md
- [x] 2. Draw consigné · preuve : DESIGN.md § Approche, stamp page.css
- [x] 3. Deux comps capturées · preuve : .hallmark/comps/c1.png, c2.png
- [x] 4. Stamp, critique, dropped, reworded · preuve : src/styles/page.css:1-10
- [x] 5. Scaffold brand · preuve : src/styles/tokens.css, base.css
- [ ] 6. Sweep sloplint --render : phase 3.
