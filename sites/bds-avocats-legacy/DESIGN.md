# DESIGN · BDS - Avocats · legacy

**Hallmark · v2.0.0 · variante legacy KYW**
- Redesign : full (contenu et liens gardés, système et composition neufs).
- Before : WordPress, rail noir, peinture plein écran sans texte, carrousel de matières.
- Keeps : rail gauche noir et bloc de contact sauge, peintures, portraits, ordre des sections, routes.
- Files : src/{layouts,components,pages,styles,data}, public/photos.
- Shape : multi-pages conservé, accueil en sections. Theme : brand (noir du logo, sauge du bouton d'origine, bleu-vert des peintures). Pas de deal : couleur de marque imposée.
- Chrome : rail 15rem au bureau, barre collante avec menu `details` au téléphone ; pied statement puis KywFooter.
- Hero : Poster (kept). Signature : le rail noir prolongeant la barre du logo, et son filet en tête de section.
- Sections : affiche, présentation et photo de groupe, trombinoscope, matières en rangées, actualité, contact.
- Material : photos du cabinet seules (aucune photo de bibliothèque). Comp : c1. Sweep : 0 FAIL, 0 REFLEX.

## Approche
Macrostructure 08 Photographic gardée, posture Poster, calme. Draw 34f065 (Catalogue, Counter, slab, statement) : seul le pied statement est pris ; le reste contredit l'original. Dérogations : carrousel (18) vers rangées ; gabarit hero, cartes, CTA (waive 8 : séquence du cabinet gardée).
Test miroir : un voisin n'obtient pas le rail noir issu du logo ni la peinture du cabinet.

## Tokens (src/styles/tokens.css)
Papier oklch(98.6% .003 200) ; encre oklch(17% .006 200) ; accent bleu-vert oklch(43% .075 210) ; sauge oklch(79% .028 150). Alegreya Sans 400/500/800 (proche de l'humaniste d'origine). Corps 18 px. Rayon 4 px, filets, aucune ombre.

## Composants
- Matières : rangées (accueil) et index nom, détail, avocats (layout.md § 5) ; pas de tuiles.
- Avocats : portrait du cabinet, nom, titre ; fiche avec barreau prouvé, inscription, matières, parcours.
- Honoraires : texte publié repris en entier, frais en tableau. Horaires : non publiés, aucune section.
- Formulaire : `data-endpoint=""`, validation au blur puis à la saisie, matière en `select`, « Rien n'a été envoyé » avec lien vers la messagerie ; sans script, `mailto:`. Mise en garde au-dessus du bouton.
- Nav : rail au bureau ; sous 60rem un seul `<nav popover>` (Menu / Fermer, Échap, fermeture au clic).
- Motion : calme. Signature : filet noir parti du rail (tête de plaque au chargement, tête de section à l'entrée, une fois) ; entier sans script et en mouvement réduit.

## Sur-utilisation
- [x] 1. Audit sloplint --before · preuve : .hallmark/before.txt, AUDIT.md
- [x] 2. Draw consigné · preuve : DESIGN.md § Approche, stamp page.css
- [x] 3. Deux comps capturées · preuve : .hallmark/comps/c1.png, c2.png
- [x] 4. Stamp, critique, dropped, reworded · preuve : src/styles/page.css:1-10
- [x] 5. Scaffold brand · preuve : src/styles/tokens.css, base.css
- [x] 6. Sweep sloplint --render · preuve : 0 FAIL, 0 REFLEX sur 9 routes, 17 WAIVED (RAPPORT.md § sloplint).

- [x] 2b. Pas de `transition: all` ni d'animation de géométrie (10a) · preuve : src/styles/page.css (transitions listées, scaleX et translate seuls)
- [x] 6b. `:focus-visible` instantané (26a, 15) · preuve : src/styles/base.css (:focus-visible), page.css (.rail, .champ)
- [x] 7. Mouvement réduit et contenu visible sans script (27, 62) · preuve : page.css § Signature ; QA : 0 `data-reveal` en reduce
- [x] 17. Hero en dvh/svh (6a) · preuve : page.css (.affiche, .affiche-fond)
- [x] 19. Un seul sticky en haut (56) · preuve : page.css (.rail sous 60rem)
- [x] 20. Radios-onglets (53) : sans objet, aucun onglet
- [x] 21. Vidéo de fond (28a, 28b) : sans objet, aucune vidéo
- [x] 22. Reveal posé par script, sous `.js` (62) · preuve : src/layouts/Base.astro (script), page.css (.js main > .bloc[data-reveal])
- [x] 23. États d'input (39a) · preuve : page.css (.champ)
- [x] 24. Tooltip et auto-rotation (17, 18) : sans objet
- [x] 29. Aucun faux envoi (70) · preuve : src/pages/contact.astro ; QA envoi
- [x] 30. SVG décoratifs (33) : aucun SVG en ligne
- [x] 48. Un signal de survol, sous `@media (hover: hover)` (11, 12, 16) · preuve : page.css § Survol
- [x] 49. `:active`, `:disabled`, contrôles 44 à 52px (26b, 39b) · preuve : page.css (.bouton, .lien, .rail-bouton) ; QA cibles 375
- [x] 56. Un seul primaire rempli par écran (F4) · preuve : .hallmark/shots (hero)
- [x] 58. Une recette de conteneur, rayon 4px, un seul pattern de scroll (F7, F8) · preuve : tokens.css, Base.astro
- [x] 63. `::selection`, `caret-color`, `scrollbar-color` (F16) · preuve : src/styles/base.css
- [x] 72. Breakpoints rem, hover et pointer, dvh/svh, safe-area · preuve : page.css, base.css ; QA 320 à 1920 sans débordement
- [x] Hero review (auto-notation) et sloplint --render : 0 FAIL, 5 WARN, 3 NOTE (passe complète) · preuve : .logs/bds-p2-sloplint-full.log

## Révision 1 (REVUE-1)
- Pied : les coordonnées ne sont plus répétées (bloc « Nous contacter », rail, mentions) ; navigation en ligne sur toute la largeur.
- Contact : le bloc de coordonnées porte le h1 ; son bouton descend au formulaire.
- Matière sans avocat : appel et écriture directs, sans bloc contact redondant.
- Alegreya Sans auto-hébergée (`src/assets/fonts`, `src/styles/fonts.css`) ; OG, canonique et JSON-LD `LegalService` dans `Base.astro`.
