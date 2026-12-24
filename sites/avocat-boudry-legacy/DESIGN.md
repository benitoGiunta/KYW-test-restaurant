# DESIGN.md · Jean BOUDRY Avocats (legacy)

## Picks
**Hallmark · v2.0.0 · variante legacy KYW**
- Redesign : full. Before : `.hallmark/before.txt`, `AUDIT.md`. Keeps : routes, menu à cinq entrées, bandeau sombre, logo, copie factuelle. Files : `src/`, `public/photos/logo.png`.
- Shape : kept (multipage). Theme : Ink, dealt 3/3, seed law-firm-namur-lawyer-4a00·057277df·2026-12-23·r0.
  - Écarté Grid : aplats bleu et rouge d'affiche, trop démonstratifs pour un cabinet.
  - Écarté Almanac : magenta de graphique et chiffres en mono, sans donnée à montrer.
- Chrome : bandeau sombre (logo, téléphone) et barre de liens ; pied « mast ». Hero : Counter (titre, rendez-vous, registre). Signature : registre des matières sous filet d'encre.
- Sections : hero, manière de travailler, première consultation, tribunaux, rendez-vous, pied. Material : typographie et filets. Comp : 2, c1 (`comp.md`). Sweep : fait (voir fin).

## Approche
Macrostructure Index-First (registre) sur site multipage. Empreinte : Heading Epilogue 700 | Body Epilogue 400 | Divider filet | Button encre 10 px | Image aucune | Reveal aucun (phase 2 : un au plus).
Draw 7f1391 (Marquee Hero, Counter, bannière, mast) : gardé Counter et mast ; échanges : pas de barre rétractable (menu d'origine conservé, 5 liens), pas de Switcher midi/soir ni de créneaux (sans objet, rien d'inventé), pas d'horaires (non publiés), prix hors du hero (déontologie § 2.7).
Dérogations : carrousel retiré (18) ; images de banque et clichés retirés (83) ; envoi `data-endpoint=""` (70) ; carte devenue lien.
Test miroir : un voisin aurait la même grille ; la différence tient au registre des quatre matières du cabinet et à l'étiquette « Toute la Belgique » liée au droit des étrangers.
Révision 1 : le nom de chaque matière est souligné en permanence (accent, 2 px) pour se lire comme un lien au toucher ; survol et focus passent à 4 px. Le titre de la consultation reprend le corps des autres h2.

## Thème et jetons (depuis tokens.css)
- `--color-error` : oklch(52% 0.19 27)
- `--color-success` : oklch(50% 0.12 150)
- `--color-paper` : oklch(99.5% 0.003 100)
- `--color-paper-2` : oklch(97% 0.004 100)
- `--color-paper-3` : oklch(94% 0.006 100)
- `--color-ink` : oklch(16% 0 0)
- `--color-ink-2` : oklch(28% 0 0)
- `--color-muted` : oklch(44% 0 0)
- `--color-rule` : oklch(89% 0.004 100)
- `--color-rule-2` : oklch(93.5% 0.003 100)
- `--color-accent` : oklch(50% 0.095 188)
- `--color-accent-ink` : oklch(99.5% 0.003 100)
- `--color-accent-soft` : oklch(93% 0.05 190)
- `--color-accent-soft-ink` : oklch(27% 0.045 190)
- `--color-focus` : oklch(50% 0.095 188)
- `--font-display` : "Epilogue", ui-sans-serif, system-ui, sans-serif
- `--font-body` : var(--font-display)
- `--font-outlier` : "IBM Plex Mono", ui-monospace, monospace
- Espacements : --space-3xs 2px à --space-4xl 144px. Rayons : contrôles 10 px, étiquettes pilule.

## Composants
- Matières : Rows (`Registre.astro`, layout.md § 5), jamais tuiles. Pages matière : titre à gauche, liste à droite.
- Avocat : initiales JB, liste définitionnelle (pas de portrait libre de droits).
- Pied : mast, adresse, téléphone, GSM, e-mail, barreau, BCE, Mentions, puis KywFooter.
- Tableaux d'honoraires : filets, montants alignés à droite, sur deux colonnes visibles au téléphone.

## Sur-utilisation
- [x] 1. Audit avant tout · preuve : AUDIT.md, .hallmark/before.txt
- [x] 2. Thème tiré au sort · preuve : src/styles/page.css:1
- [x] 3. Draw et scaffold · preuve : src/styles/tokens.css, stamp `draw: 7f1391`
- [x] 4. Deux comps · preuve : comp.md, .hallmark/comps/planche.png
- [x] 5. Lint statique sur src · preuve : sloplint src --genre editorial (1 FAIL restant : gate 34 sur Base.astro, faux positif, voir ETAT.md)
- [x] 2. Ni `transition: all` ni géométrie animée (10a) · preuve : src/styles/page.css (transitions listées : couleur, fond, translate, opacité), sloplint 0 FAIL
- [x] 6. `:focus-visible` partout, 3 px, sans transition ; anneau papier sur les fonds noirs (26a, 15) · preuve : src/styles/page.css § :focus-visible
- [x] 7. Reduced motion et contenu sans script (27, 62) · preuve : base.css et page.css § prefers-reduced-motion ; rien n'est masqué au repos, le champ de recherche n'apparaît que sous `.js`
- [x] 17. Hero en `svh`, jamais `vh` (6a) · preuve : page.css `.hero`
- [x] 19 à 22, 24. Aucun sticky, onglet, vidéo, reveal, tooltip ni auto-rotation (sans objet ; Ink : « no reveal ») · preuve : src/
- [x] 23. États des champs : bordure constante, anneau inset, invalide, disabled par trois canaux (39a) · preuve : page.css `.formulaire`
- [x] 29. Aucun faux envoi (70) · preuve : contactez-nous.astro (`method="dialog"`, `data-endpoint=""`, « Rien n'a été envoyé »)
- [x] 30. Aucun SVG ni canvas décoratif (33) · preuve : src/
- [x] 48. Un signal de survol par élément, sous `(hover: hover)`, aucun toast (11, 12, 16) · preuve : page.css § hover
- [x] 49. `:active`, `:disabled`, contrôles de 44 à 52 px (26b, 39b) · preuve : contrôle Playwright à 320, 375, 961 et 1440
- [x] 56. Un primaire rempli par zone (F4) · preuve : index.astro, RendezVous.astro
- [x] 58. Contrôles à 10 px, pilule réservée à l'étiquette ; aucun pattern de scroll (F7, F8) · preuve : page.css
- [x] 63. `::selection`, `caret-color`, `scrollbar-color` (F16) · preuve : base.css
- [x] 72. Ruptures à 60rem et 40rem (et 23rem pour le bandeau), safe-area, aucun débordement sur 9 routes à 320, 375, 961 et 1440 · preuve : contrôle Playwright, capture 375

## Composants (phase 2)
- Nav : bandeau sombre et barre de liens (forme conservée) ; sous 60rem, panneau Popover avec « Fermer » (`microinteractions.md` § Menu), 220 ms à l'ouverture, 143 ms à la fermeture.
- Signature : registre des matières ; au survol et au focus, le nom se souligne en teal (`themes/ink.md` § Motion). Sur la page Matières, champ « Chercher un sujet » qui filtre les lignes à la saisie sur les seules listes du cabinet (`themes/ink.md` § Range), masqué sans script.
- Formulaire : `patterns.md` § A form that posts nowhere yet ; select natif des matières ; mise en garde au-dessus du bouton.
- Barème de l'honoraire complémentaire : taux par tranche repris de l'article 2.

## Comp : reproduction (1280x800)
- Masse : titre à gauche, registre à droite, colonnes égales, comme c1.
- Intervalle : mêmes écarts entre titre, phrase, actions et adresse ; le hero est centré dans le premier écran.
- Entrée : aucune animation, comme la comp.
- Plus grand écart : titre sur trois lignes au lieu de quatre. Gardé (colonnes à 1:1, voulu en phase 1).
- Hero review : auto-notation `self` (pas d'outil de sous-agent) : ship, 0 finding.

## Checklist phase 3
- [x] 1. Couleurs et polices via tokens (48) · preuve : grep hex/rgb dans page.css = 0
- [x] 3. Pas d'italique dans un titre (38i) · preuve : sweep phase 3 : sloplint --render, 9 routes, 0 FAIL, 0 REFLEX
- [x] 4. overflow-x: clip (34) · preuve : base.css, sweep phase 3 : sloplint --render, 9 routes, 0 FAIL, 0 REFLEX
- [x] 5. minmax(0, 1fr) et overflow-wrap (50) · preuve : page.css, base.css
- [x] 8. Rien d'inventé (46a) · preuve : grep déontologie, RAPPORT.md § 5
- [x] 9. Ni eyebrow ni capitales trackées (54, 67) · preuve : sweep phase 3 : sloplint --render, 9 routes, 0 FAIL, 0 REFLEX
- [x] 10. Ni points médians ni flèches collées (63) · preuve : planches .hallmark/shots
- [x] 11. Aucun tell IA (2a, 4, 30a, 47a) · preuve : sweep phase 3 : sloplint --render, 9 routes, 0 FAIL, 0 REFLEX
- [x] 12. Titre, phrase, action à 1280x800 (44b) · preuve : shots 1280x800
- [x] 13. Hero = titre, phrase, actions (58) · preuve : NOTE 58 seules (adresse sous les actions, paragraphes de 13 à 17 mots), Floor non levé
- [x] 14. Conteneur 1440 / gouttière 64 (44d) · preuve : tokens.css
- [x] 15. Stamp, critique, waivers en tête (20) · preuve : page.css:1
- [x] 16. 0 FAIL, 0 REFLEX, render tourné · preuve : sweep phase 3 : sloplint --render, 9 routes, 0 FAIL, 0 REFLEX
- [x] 18. Pas de noir ni blanc purs hors tokens (7a, 22) · preuve : waive 22 (Ink)
- [x] 25. Contraste AA (40, 41) · preuve : sweep phase 3 : sloplint --render, 9 routes, 0 FAIL, 0 REFLEX ; axe 0 violation sur accueil et fiche (QA-build.md)
- [x] 26. Aucune image cassée (73, 76) · preuve : logo seul, QA-build.md : 0 requête en échec
- [x] 27. Aucun bouton replié (49a) · preuve : sweep phase 3 : sloplint --render, 9 routes, 0 FAIL, 0 REFLEX
- [x] 28. Ni tells français ni tiret cadratin (19) · preuve : contrôle Python sur dist = 0
- [x] 31. Display du thème, Epilogue auto-hébergée (1) · preuve : public/fonts/
- [x] 32. Mesure, familles, graisses (25, 37) · preuve : sweep phase 3 : sloplint --render, 9 routes, 0 FAIL, 0 REFLEX
- [x] 33. Pas de carte-tell (3) · preuve : planches
- [x] 34. Hero à deux colonnes, posture stampée (6b, 44a) · preuve : page.css:1
- [x] 35. Forme gardée, pas de gabarit IA (8, 32) · preuve : redesign : macrostructure conservée
- [x] 36. Coutures variées (9, 59) · preuve : planches ; waive 59 (pied KYW)
- [x] 37. Échelle --space-* (24a) · preuve : tokens.css
- [x] 38. Accent rare (23) · preuve : planches
- [x] 39. Ni glow ni crème-serif (29, 65) · preuve : planches
- [x] 40. Aucun mot accentué en titre (38iii) · preuve : planches
- [x] 41. Pas de mono costume (64, 75) · preuve : sweep phase 3 : sloplint --render, 9 routes, 0 FAIL, 0 REFLEX
- [x] 42. Titres de section à --text-section (78) · preuve : page.css ; waives 44c, 78, 79
- [x] 43. Têtes et boîtes aérées (71, 72) · preuve : planches
- [x] 44. Ni illustration ni compteur (80-83) · preuve : src/
- [x] 45. Aucun faux produit (84) · preuve : src/
- [x] 46. Clôture coordonnées et rendez-vous (85) · preuve : RendezVous.astro, Footer.astro
- [x] 47. Chrome nommé (42) · preuve : DESIGN.md Picks
- [x] 50. Aucune icône (30b) · preuve : src/
- [x] 51. Aucun texte de décoration (66) · preuve : planches
- [x] 52. Aucun slot vide (68, 69) · preuve : src/
- [x] 53. Aucun cadre d'appareil (47b, 47c) · preuve : src/
- [x] 54. Ni gradient text ni swatch (2b, 74) · preuve : tokens.css
- [x] 55. Guillemets, balance (F1-F3) · preuve : base.css, dist
- [x] 57. Montants tabulaires (F6) · preuve : colonnes alignées à droite, shot tarifs
- [x] 59. Ni avatar ni Lottie (F9, F10) · preuve : src/
- [x] 60. Soulignement fin (F11, F12) · preuve : base.css
- [x] 61. Outlier non utilisé (F13) · preuve : tokens.css
- [x] 62. Invariants de page (F15) · preuve : Base.astro
- [x] 64. Ni sliver ni slot (F17, F18) · preuve : planches 375
- [x] 65. Titres sans saut ni orphelin (F20-F22) · preuve : sweep phase 3 : sloplint --render, 9 routes, 0 FAIL, 0 REFLEX
- [x] 66. lang, title, description (F23) · preuve : Base.astro
- [x] 67. Rien de caché à 375 (F25) · preuve : planche 375
- [x] 68. Type : une famille, swap, interligne · preuve : base.css
- [x] 69. OKLCH quatre couches · preuve : tokens.css
- [x] 70. Un axe, une ombre, huit niveaux z · preuve : tokens.css
- [x] 71. Imagery : logo client seul, aucune photo · preuve : public/photos/

Sweep : sloplint avant 421 FAIL, 231 REFLEX ; après 0 FAIL, 0 REFLEX, 6 WARN écartés, waivers 22, 44c, 59, 78, 79.
