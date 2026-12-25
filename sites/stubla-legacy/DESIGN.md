# DESIGN · STUBLA, variante legacy

**Hallmark · v2.0.0 · variante legacy KYW**

## Picks
- Redesign : full. Before : `.hallmark/before.txt`. Keeps : routes, posture Poster, palette, polices, photos client, textes factuels.
- Files : `src/` (pages, composants, `data/site.ts`, `styles/`).
- Shape : multipage conservé, accueil en index des expertises.
- Theme : brand (couleurs lues dans le CSS du site : #003142, #0383A3, #B8860B, #876E23). Deal 0/3, seed law-firm-namur-tax-f7ed·8427b6db·2026-12-25·r0. Écartés : Grid (bleu outremer et rouge étrangers à la marque), Editorial (mêmes polices qu'une variante legacy déjà livrée), Vellum (parchemin et blackletter, cliché patrimoine).
- Chrome : bandeau pétrole collant de 4,5 rem (logo blanc), menu Popover sous 72 rem ; pied « colophon ».
- Hero : Poster (conservé), photo du bureau, plaque à double filet.
- Signature : cadre mouluré (double filet ocre), tiré des boiseries du bureau.
- Sections : hero, présentation et publics, index des expertises, équipe, contact.
- Material : photo. Comp : `comp.md`, c1.
- Sweep : phase 3.

## Approche
- Macrostructure : Index (multipage). Empreinte : Heading Prata sobre | Body Open Sans | Divider filets | Button rectangle | Image bureau et portraits ronds | Reveal : un seul, la moulure de la plaque se trace (900 ms, clip-path, sans script, rien de caché).
- Posture : calme. Routes gardées ; `contact-2025` devient `contact`, `conditions-genarales` devient `conditions-generales`.
- Dérogations : vidéo de fond retirée (reliures) ; cartes et « Pourquoi nous choisir » retirés (promesses) ; `waive 8` non posé, la composition est neuve.
- Draw 50d63a : hero Poster et pied colophon gardés ; Bento, Switcher de menu, horaires et barre rétractable refusés (matériau de restaurant, horaires non publiés).
- Test miroir : un voisin aurait aussi un fond clair et un serif ; la décision changée est la plaque mouluré, propre à ce bureau.

## Tokens (`src/styles/tokens.css`)
Papier oklch(97.5% .005 90), encre pétrole oklch(29% .055 225), accent ocre oklch(52% .09 88), filets oklch(84% .014 90). Prata 400 (titres), Open Sans (texte 17 px). Échelle d'espacement 4 px, rayon 4 px, sans ombre.

## Composants
- Expertises : rangées (nom à gauche, phrase et avocats à droite), avocats seulement quand les deux fiches ou la page prouvent le rattachement (restructuration, transmission, civil et commercial).
- Avocats : portraits du client, titre, barreau (libellé annuaire), matières de la fiche ; « préférentielles » pour Me Stubla seul (annuaire) ; aide juridique pour Me Urbain seule.
- Honoraires : bloc unique sur Contact (base, complément de résultat, frais, débours, protection juridique), sans montant.
- Formulaire : `mailto` composé par script, bouton désactivé sans JS, mise en garde.
- Photos : bureau (07, 08), portraits, logo. Écartées : 04, 05, 06, 09, 10, 11.

## Sur-utilisation Hallmark
- [x] 1. Audit avant · preuve : `.hallmark/before.txt`, AUDIT.md
- [x] 2. Deal et draw journalisés · preuve : seeds ci-dessus, `.logs/stubla-legacy-deal.log`
- [x] 3. Scaffold et stamp en tête · preuve : `src/styles/page.css:1`
- [x] 4. Deux comps · preuve : comp.md
- [x] 5. sloplint sur le rendu · preuve : `.logs/stubla-legacy-slop-<route>.log`, 10 routes à 0 FAIL et 0 REFLEX ; `answered` par waive 49b, 71, 77 (`src/styles/page.css`)
- [x] 2 bis (phase 2). Pas de `transition: all` ni d'animation de géométrie (10a) · preuve : `page.css` (seuls `transform`, `opacity`, `clip-path`)
- [x] 6. `:focus-visible` instantané (26a, 15) · preuve : `.logs/stubla-legacy-p2mes.log`, aucun arrêt Tab ou Maj+Tab sans anneau ni sous l'en-tête à 390 et 1440
- [x] 7. Mouvement réduit et contenu visible sans script (27, 62) · preuve : p2mes « motion reduce none » ; « sans JS : url contact/ »
- [x] 17. Hero en `svh` (6a) · preuve : `page.css` `.hero`
- [x] 19. Sticky non superposés (56) · preuve : un seul `position: sticky` (`.head`)
- [x] 20. Radios-onglets (53) · sans objet : aucun switcher
- [x] 21. Vidéo de fond (28a, 28b) · sans objet : vidéo retirée
- [x] 22. Reveal sous `.js` (62) · sans objet : animation CSS qui ne cache aucun contenu
- [x] 23. États d'input (39a) · preuve : `page.css` `.champ`, `shots/p2-form.png`
- [x] 24. Tooltip et auto-rotation (17, 18) · sans objet
- [x] 29. Aucun faux envoi (70) · preuve : `contact.astro` (`mailto` composé, `data-endpoint=""`)
- [x] 30. SVG décoratifs (33) · sans objet : aucun SVG décoratif
- [x] 48. Hover : un signal, conteneur, sans rebond ni toast (11, 12, 16) · preuve : `page.css` `@media (hover: hover)`
- [x] 49. `:active`, `:disabled`, 44 à 52 px (26b, 39b) · preuve : `page.css` `.btn` (48 px)
- [x] 56. Un primaire rempli (F4) · preuve : une recette `.btn--plein`, jamais deux côte à côte
- [x] 58. Une recette de conteneur (F7), pas de chorégraphie de défilement (F8) · preuve : `.cadre`, rayon 4 px
- [x] 63. `::selection`, `caret-color`, `scrollbar-color` (F16) · preuve : `base.css:3-5`
- [x] 72. Responsive (rem, capacités, `svh`, safe-area) · preuve : p2mes, 11 largeurs (320 à 1920, 844x390) sur 11 pages sans écart

### Phase 3
- [x] 8. Rien d’inventé (46a) · preuve : grep § 9 jugé, `controle-metier.sh`
- [x] 9. Ni eyebrow ni capitales trackées (54, 67) · preuve : sloplint rendu, 10 routes, 0 FAIL, 0 REFLEX (`.logs/stubla-legacy-slop-<route>.log`)
- [x] 10. Pas de « A · B · C » ni flèche collée (63) · preuve : sloplint rendu, 10 routes, 0 FAIL, 0 REFLEX (`.logs/stubla-legacy-slop-<route>.log`)
- [x] 11. Pas de dégradé violet, carte dans carte, faux navigateur · preuve : sloplint rendu, 10 routes, 0 FAIL, 0 REFLEX (`.logs/stubla-legacy-slop-<route>.log`)
- [x] 12. Titre, phrase, action du hero à 1280x800 (44b) · preuve : sloplint rendu, 10 routes, 0 FAIL, 0 REFLEX (`.logs/stubla-legacy-slop-<route>.log`)
- [x] 13. Un écran, une idée (58) · preuve : captures QA phase 3, jugement self ; texte long limité aux pages légales
- [x] 14. Conteneur et gouttière (44d) · preuve : sloplint rendu, 10 routes, 0 FAIL, 0 REFLEX (`.logs/stubla-legacy-slop-<route>.log`)
- [x] 15. Stamp, critique, waivers en tête de CSS · preuve : `src/styles/page.css:1-6`
- [x] 16. sloplint --render · preuve : sloplint rendu, 10 routes, 0 FAIL, 0 REFLEX (`.logs/stubla-legacy-slop-<route>.log`)
- [x] 18. Neutres teintés, pas de #000/#fff (7a, 22) · preuve : sloplint rendu, 10 routes, 0 FAIL, 0 REFLEX (`.logs/stubla-legacy-slop-<route>.log`)
- [x] 25. Contraste (40, 41) · preuve : sloplint rendu, 10 routes, 0 FAIL, 0 REFLEX (`.logs/stubla-legacy-slop-<route>.log`) ; axe 0 violation (QA-build.md)
- [x] 26. Aucune image cassée, pas de stock · preuve : capture QA, `img.naturalWidth` sur 8 pages
- [x] 27. Aucun bouton ni lien de nav replié (49a) · preuve : sloplint rendu, 10 routes, 0 FAIL, 0 REFLEX (`.logs/stubla-legacy-slop-<route>.log`)
- [x] 28. Liste 19, aucun tiret cadratin · preuve : sloplint rendu, 10 routes, 0 FAIL, 0 REFLEX (`.logs/stubla-legacy-slop-<route>.log`)
- [x] 31. Display du thème (Prata) · preuve : `page.css:2`
- [x] 32. Mesure de prose, 2 familles · preuve : sloplint rendu, 10 routes, 0 FAIL, 0 REFLEX (`.logs/stubla-legacy-slop-<route>.log`)
- [x] 33. Pas de carte-tell (3) · preuve : captures QA phase 3, jugement self
- [x] 34. Posture du hero stampée · preuve : sloplint rendu, 10 routes, 0 FAIL, 0 REFLEX (`.logs/stubla-legacy-slop-<route>.log`)
- [x] 35. Ni gabarit IA ni forme des 3 derniers logs · preuve : forme d’origine conservée (`.hallmark/log.json`)
- [x] 36. Coutures et écarts variés (9, 59) · preuve : sloplint rendu, 10 routes, 0 FAIL, 0 REFLEX (`.logs/stubla-legacy-slop-<route>.log`)
- [x] 37. Espacements par jetons (24a, 24b) · preuve : sloplint rendu, 10 routes, 0 FAIL, 0 REFLEX (`.logs/stubla-legacy-slop-<route>.log`)
- [x] 38. Accent sous 5 % · preuve : captures QA phase 3, jugement self
- [x] 39. Ni glow ni crème + serif + terracotta · preuve : captures QA phase 3, jugement self ; ocre et pétrole de la marque
- [x] 40. Pas de mot accentué en titre · preuve : captures QA phase 3, jugement self
- [x] 41. Pas de mono, texte ≥ 12 px · preuve : mesure QA : aucun texte sous 17 px sur 8 pages
- [x] 42. Titres ≥ 40 px à 1440, pas de bande morte · preuve : sloplint rendu, 10 routes, 0 FAIL, 0 REFLEX (`.logs/stubla-legacy-slop-<route>.log`)
- [x] 43. Têtes et boîtes aérées · preuve : captures QA phase 3, jugement self
- [x] 44. Ni illustration, compteur, ni mur d’images · preuve : captures QA phase 3, jugement self
- [x] 45. Pas de faux produit (84) · preuve : captures QA phase 3, jugement self
- [x] 46. Clôture : coordonnées et contact · preuve : captures QA phase 3, jugement self
- [x] 47. Chrome nommé (42) · preuve : sloplint rendu, 10 routes, 0 FAIL, 0 REFLEX (`.logs/stubla-legacy-slop-<route>.log`)
- [x] 50. Icônes : aucune bibliothèque, sans objet · preuve : captures QA phase 3, jugement self
- [x] 51. Pas de texte de décoration (66) · preuve : captures QA phase 3, jugement self
- [x] 52. Aucun slot vide (68, 69) · preuve : captures QA phase 3, jugement self
- [x] 53. Aucun faux appareil (47b, 47c) · preuve : captures QA phase 3, jugement self
- [x] 54. Ni gradient text ni swatch Tailwind · preuve : sloplint rendu, 10 routes, 0 FAIL, 0 REFLEX (`.logs/stubla-legacy-slop-<route>.log`)
- [x] 55. Guillemets, ellipse, balance · preuve : sloplint rendu, 10 routes, 0 FAIL, 0 REFLEX (`.logs/stubla-legacy-slop-<route>.log`)
- [x] 57. Tabulaires : sans objet (ni prix ni horaires) · preuve : `donnees.json` > `manques`
- [x] 59. Ni avatar factice ni Lottie · preuve : portraits réels, captures QA phase 3, jugement self
- [x] 60. Soulignement ≤ 2 px (F11, F12) · preuve : sloplint rendu, 10 routes, 0 FAIL, 0 REFLEX (`.logs/stubla-legacy-slop-<route>.log`)
- [x] 61. Outlier : sans objet · preuve : 2 familles
- [x] 62. Invariants de page (F15) · preuve : captures QA phase 3, jugement self
- [x] 64. Pas de sliver (F17, F18) · preuve : sloplint rendu, 10 routes, 0 FAIL, 0 REFLEX (`.logs/stubla-legacy-slop-<route>.log`)
- [x] 65. Ni orphelin de grille ni niveau sauté · preuve : sloplint rendu, 10 routes, 0 FAIL, 0 REFLEX (`.logs/stubla-legacy-slop-<route>.log`)
- [x] 66. `lang`, title, description · preuve : audit 0 FAIL (QA-build.md)
- [x] 67. Rien de caché à 375 (F25) · preuve : captures QA phase 3, jugement self à 390
- [x] 68. Typographie · preuve : corps ≥ 17 px, polices locales (`controle-metier.sh`)
- [x] 69. OKLCH, posture restrained · preuve : `src/styles/tokens.css`
- [x] 70. Axe, ombre, z, radius · preuve : sloplint rendu, 10 routes, 0 FAIL, 0 REFLEX (`.logs/stubla-legacy-slop-<route>.log`)
- [x] 71. Images du client d’abord · preuve : photos et portraits du cabinet
