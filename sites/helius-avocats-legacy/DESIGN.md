# DESIGN.md · Helius Avocats · variante legacy

## Picks
**Hallmark · v2.0.0 · variante legacy KYW**
- **Redesign** · full : contenu et routes gardés, système et composition changés.
- **Before** · WordPress/Elementor, hero sombre sur rendu 3D, menu caché (`AUDIT.md`).
- **Keeps** · logo, bleu ardoise, devise, portraits, salle de réunion, textes, sept routes.
- **Files** · `src/{layouts,pages,components,data,styles}`.
- **Shape** · multi-pages conservé ; accueil en split puis index ; draw 859ea4 (Split Studio). Échange : hero « Ledge » refusé (photo en portrait), split texte et porte.
- **Theme** · brand (couleurs et logo du client). Deal editorial `law-firm-namur-lawyers-2d13·8427b6db·2026-12-24·r0` : Grid (matière d'affiche, aplats rouges étrangers à la marque), Ink (teal hors marque), Editorial (serif condensé et vert hors marque) écartés.
- **Chrome** · nav : bannière logo, liens visibles (menu popover natif sous 60rem), téléphone et adresse (échange : pas de barre rétractable) ; pied : mât, nom puis quatre colonnes.
- **Hero** · titre 7 colonnes, photo 5 colonnes.
- **Signature** · la porte entrouverte sur la salle de réunion : à l'ouverture de l'accueil, deux battants (la même photo, rognée) passent de fermés à leur place réelle, une fois, 1,1 s, CSS seul. Seul mouvement d'entrée du site.
- **Sections** · accueil : hero, activité, index des matières, modes d'intervention, avocats, contact, pied. Aucune section horaires (non publiés) ; pas de créneaux (pas d'agenda).
- **Material** · réel : textes et photos du cabinet. Absent : horaires, tarifs chiffrés, publications, avis.
- **Comp** · deux, c1 (`comp.md`).
- **Sweep** · phase 3.
- **Hero review** · auto-notation (`self`, pas d'outil Agent) : `fix`, un finding (mot « Droit » seul sur la première ligne) résolu : titre sur deux lignes au bureau.
- **Comp (reproduction, 1280x800)** · Masse : titre à gauche, porte à droite, comme c1. Intervalle : plus d'air sous le titre pour les deux actions. Entrée : la porte qui s'ouvre. Plus grand écart : l'en-tête, absent de la comp ; assumé.

## Approche
Macrostructure d'origine conservée (site institutionnel multi-pages, sections empilées), sans animation de défilement. Une seule entrée animée (la porte), coupée en mouvement réduit et à l'impression. Dérogations : images de banque retirées (83) ; bandeau cookies retiré (aucun cookie) ; liens morts retirés. Test miroir : un cabinet voisin n'aurait pas cette porte ni l'index matière par personne avec les mots de chaque fiche.

## Couleurs (`src/styles/tokens.css`)
paper oklch(98.5% 0.003 240) · paper-2 95.5% · paper-3 92% · ink oklch(28% 0 0) (#292929) · accent oklch(49% 0.058 245) (#456782) · muted 46% · rule 84%.

## Typographie
Questrial 400 (titres), Figtree 400 à 700 (texte), auto-hébergées. Corps 17 px, aucun texte sous 17 px (pied KYW surchargé).

## Composants
Matières : Index (nom à gauche, avocats et leurs mots à droite) ; page Matières en deux colonnes avec liste de situations. Dans le document, le texte et les situations précèdent « Avocats concernés » (lecture mobile et lecteur d’écran, revue 1) ; au bureau la grille remet les avocats à gauche sous le titre. En-tête : copie du logo recadrée sur l’encre (`photos/logo-tete.svg`), 130 px au bureau, 96 px sous 40rem. Avocats : portrait, titre, barreau, matières, coordonnées. Contact : coordonnées, photo, formulaire `method="dialog"` qui prépare un e-mail (bouton désactivé sans script). En-tête collant à partir de 72rem seulement, `scroll-padding-top: 120px`.

## Sur-utilisation
- [x] 1. Audit avec rendu avant refonte · preuve : `.logs/helius-avocats-legacy-sloplint.log`, `AUDIT.md`
- [x] 2. Deal et draw contre le journal partagé · preuve : Picks, `draw: 859ea4`
- [x] 3. Scaffold `--brand` · preuve : `src/styles/tokens.css`, `base.css`
- [x] 4. Stamp et critique en tête · preuve : `src/styles/page.css:1`
- [x] 5. Deux comps capturées · preuve : `.hallmark/comps/c1.png`, `c2.png`
- [x] 2. Ni `transition: all` ni animation de géométrie (10a) · preuve : `page.css:78`, `page.css:56` (opacity, translate, display)
- [x] 6. `:focus-visible` instantané, 3:1 (26a, 15) · preuve : `base.css:6`, `page.css:149`, `page.css:156`
- [x] 7. Mouvement réduit et contenu sans script (27, 62) · preuve : `page.css:110`, mesure (battants `display: none` ; sans JS : menu ouvrable, bouton d'envoi désactivé)
- [x] 17. Hero en `dvh` (6a) · preuve : `page.css:98`, `page.css:101`
- [x] 19. Un seul sticky, `scroll-padding-top` (56) · preuve : `page.css:46` ; Maj+Tab à 390 et 1440 sans focus sous l'en-tête ; ancre à 120 px
- [x] 20. Radios-onglets (53) · sans objet : le cabinet ne sépare pas particuliers et entreprises
- [x] 21. Vidéo de fond (28a, 28b) · sans objet : aucune vidéo
- [x] 22. Aucun contenu caché au repos (62) · preuve : les battants sont décoratifs (`Photo.astro:11`, `aria-hidden`), la photo entière reste peinte dessous ; aucun reveal au défilement
- [x] 23. États d'input (39a) · preuve : `page.css:147` à `page.css:152`, capture formulaire en erreur
- [x] 24. Tooltip et auto-rotation (17, 18) · sans objet : aucun
- [x] 29. Aucun faux envoi (70) · preuve : `contact.astro:43`, `contact.astro:66` ; envoi mesuré : `mailto:` encodé, « Zoé & fils » conservé
- [x] 30. SVG décoratifs (33) · sans objet : aucun SVG en ligne
- [x] 48. Un signal de survol, sous `(hover: hover)` (11, 12, 16) · preuve : `page.css:166`
- [x] 49. `:active`, `:disabled`, contrôles de 44 à 52 px (26b, 39b) · preuve : `page.css:80`, `page.css:81` ; mesure : aucune cible sous 44 px (9 pages, 8 largeurs)
- [x] 56. Un primaire rempli par écran (F4) · preuve : `index.astro` (`.btn` puis `.btn--contour`)
- [x] 58. Une recette de conteneur, aucune pilule, aucun pattern de scroll (F7, F8) · preuve : `--radius-card`
- [x] 63. `::selection`, `caret-color`, `scrollbar-color` (F16) · preuve : `base.css:3` à `base.css:5`
- [x] 72. Responsive : seuils en rem, `(hover: hover)`, `dvh`, safe-area (`page.css:165`) · preuve : mesure 320 à 1440 sans débordement. Seuils ajoutés 72rem (en-tête collant) et 24rem (contact sous le logo)
- sloplint `--render` par route (8 routes) : 0 FAIL, 0 REFLEX ; trois waivers (44c, 77, 78), en tête de `page.css`.

## Checklist, points de la phase 3
- [x] 8. Rien d’inventé (46a) · preuve : contrôle métier et lecture des 9 pages
- [x] 9. Aucun eyebrow ni capitales trackées (54, 67) · preuve : captures 390 et 1440 des 9 pages (QA phase 3)
- [x] 10. Ni « A · B · C », ni flèche, ni point de statut (63) · preuve : captures 390 et 1440 des 9 pages (QA phase 3)
- [x] 11. Aucun dégradé violet, carte imbriquée, emoji, faux navigateur · preuve : captures 390 et 1440 des 9 pages (QA phase 3)
- [x] 12. Titre, phrase, action du hero à 1280x800 (44b) · preuve : `.hallmark/shots/*1280x800.png`, sloplint `--render`, 8 routes : 0 FAIL, 0 REFLEX (`.logs/helius-avocats-legacy-sloplint.log`)
- [x] 13. Hero = titre, phrase, actions (58) ; mots par écran : NOTE 58 jusqu’à 255 sur les pages de texte, texte du cabinet gardé · preuve : `answered` : sloplint `--render`, 8 routes : 0 FAIL, 0 REFLEX (`.logs/helius-avocats-legacy-sloplint.log`)
- [x] 14. Conteneur plafonné, gouttière (44d) · preuve : `tokens.css`, `page.css:165`
- [x] 15. Stamp, critique, waivers en tête de CSS (20) · preuve : `page.css:1-8`
- [x] 16. Sloplint sans FAIL ni REFLEX · preuve : sloplint `--render`, 8 routes : 0 FAIL, 0 REFLEX (`.logs/helius-avocats-legacy-sloplint.log`)
- [x] 18. Ni `#000` ni `#fff` hors tokens (7a, 22) · preuve : grep hex/rgb sur `page.css` = 0
- [x] 25. Contraste (40, 41) · preuve : axe 0 violation (`QA-build.md`)
- [x] 26. Aucune image cassée, pas de stock (76, 73) · preuve : 0 requête en échec, photos du cabinet
- [x] 27. Aucun bouton ni lien de nav replié (49a) · preuve : captures 390 et 1440 des 9 pages (QA phase 3)
- [x] 28. Ni tells français ni tiret cadratin · preuve : sloplint `--render`, 8 routes : 0 FAIL, 0 REFLEX (`.logs/helius-avocats-legacy-sloplint.log`)
- [x] 31. Display du thème (Questrial), texte Figtree · preuve : `tokens.css`
- [x] 32. Prose 45 à 75ch, 2 familles · preuve : `page.css` `.prose p`, `tokens.css`
- [x] 33. Pas de carte-tell (3) · preuve : sloplint `--render`, 8 routes : 0 FAIL, 0 REFLEX (`.logs/helius-avocats-legacy-sloplint.log`)
- [x] 34. Hero : une rupture, posture stampée · preuve : sloplint `--render`, 8 routes : 0 FAIL, 0 REFLEX (`.logs/helius-avocats-legacy-sloplint.log`), waiver 44c
- [x] 35. Ni gabarit IA ni forme des derniers logs (8, 32) · preuve : forme gardée du multipage d’origine
- [x] 36. Coutures et écarts variés (9, 59) ; WARN 59 (10 sections sur Nos compétences) écarté : une par matière · preuve : captures
- [x] 37. Échelle `--space-*` (24a, 24b) · preuve : sloplint `--render`, 8 routes : 0 FAIL, 0 REFLEX (`.logs/helius-avocats-legacy-sloplint.log`)
- [x] 38. Accent rare, restrained (23) · preuve : captures 390 et 1440 des 9 pages (QA phase 3)
- [x] 39. Ni glow ni crème et terracotta (29, 65) · preuve : captures 390 et 1440 des 9 pages (QA phase 3)
- [x] 40. Aucun mot accentué en titre (38iii) · preuve : captures 390 et 1440 des 9 pages (QA phase 3)
- [x] 41. Pas de mono, texte ≥ 17 px · preuve : mesure phase 3 : aucun texte sous 16,9 px sur 6 pages
- [x] 42. Titres ≥ 40 px à 1440 ; 77, 78 levés · preuve : waivers `page.css`
- [x] 43. Têtes et boîtes aérées (71, 72) ; marge ajoutée sous les modes d’intervention · preuve : capture ciblée
- [x] 44. Ni illustration, ni image vide, ni compteur (80-83) · preuve : captures 390 et 1440 des 9 pages (QA phase 3)
- [x] 45. Aucun faux produit (84) · preuve : captures 390 et 1440 des 9 pages (QA phase 3)
- [x] 46. Clôture = coordonnées (85) · preuve : `Base.astro` section `.pied`
- [x] 47. Chrome nommé (42) · preuve : sloplint `--render`, 8 routes : 0 FAIL, 0 REFLEX (`.logs/helius-avocats-legacy-sloplint.log`)
- [x] 50. Aucune icône (30b) · preuve : sans objet
- [x] 51. Pas de texte de décoration (66) · preuve : captures 390 et 1440 des 9 pages (QA phase 3)
- [x] 52. Un fait dit une fois (69) hors coordonnées de pied ; 0 slot vide · preuve : captures 390 et 1440 des 9 pages (QA phase 3)
- [x] 53. Aucun cadre d’appareil ni imitation (47b, 47c) · preuve : captures 390 et 1440 des 9 pages (QA phase 3)
- [x] 54. Ni gradient text ni swatch Tailwind (2b, 74) · preuve : sloplint `--render`, 8 routes : 0 FAIL, 0 REFLEX (`.logs/helius-avocats-legacy-sloplint.log`)
- [x] 55. Guillemets, `balance` sur h1/h2, `pretty` (F1-F3, F26) · preuve : `page.css:17`, `base.css:11`
- [x] 57. Tabulaires prix et horaires (F6) · preuve : sans objet : ni prix ni horaire
- [x] 59. Ni avatar factice ni Lottie · preuve : sans objet
- [x] 60. Soulignement ≤ 2 px (F11, F12) · preuve : `page.css:31`
- [x] 61. Outlier à un rôle, aide `1lh` (F13, F14) · preuve : `page.css` `.champ__erreur`
- [x] 62. Invariants de page (F15) · preuve : nom, téléphone, adresse sur chaque route
- [x] 64. Ni sliver ni slot < 40 px (F17, F18) · preuve : sloplint `--render`, 8 routes : 0 FAIL, 0 REFLEX (`.logs/helius-avocats-legacy-sloplint.log`)
- [x] 65. Ni niveau sauté ni justifié (F21, F22) ; orphelins (F20) non mesurés · preuve : axe 0 violation
- [x] 66. `lang`, titre, description (F23), og:image ajouté · preuve : `Base.astro`
- [x] 67. Rien de caché à 375 (F25) hors menu · preuve : captures 390
- [x] 68. Type : 2 familles, `font-synthesis: none`, corps ≥ 17 px · preuve : `base.css:8`
- [x] 69. OKLCH, posture restrained · preuve : `tokens.css`
- [x] 70. Un axe, z-index en jetons · preuve : `page.css`
- [x] 71. Imagery : photos du cabinet, hero `fetchpriority`, sans filtre · preuve : `index.astro`, `Photo.astro`

Sweep : 14 FAIL et 19 REFLEX avant, 0 et 0 après. finish-review: self (pas d’outil Agent) · 3 findings · 3 resolved 0 unresolved · gap: aucune photo pour les pages de texte.
