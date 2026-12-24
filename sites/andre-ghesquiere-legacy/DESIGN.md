# Design : Julie André et Blaise Ghesquiere, avocats

**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full · 1 page d'origine, gardée en une page ; plus `/mentions-legales/` (obligatoire) et 404
- **Before** · 45 FAIL, 15 REFLEX · héros centré, trois cartes contact ; la porte et le portrait sont clairs et restent
- **Keeps** · `tel:` (cabinet et GSM), `mailto:`, itinéraire, heures, biographies, BCE
- **Files** · créés : `src/` ; rien de supprimé hors `dropped` (carte Leaflet, mandats non datés)
- **Shape** · une page : ouverture, Le cabinet, Matières, Avocats, Aide juridique, Prendre rendez-vous, pied (draw 265da2 : Feature Stack) · genre editorial · job book (téléphone et e-mail)
- **Theme** · Editorial, deal 2/3, seed `law-firm-namur-two-1e90·8427b6db·2026-12-24·r0`. Écartés : Vellum (lettres gothiques, pathos « justice d'autrefois »), Ink (teal et pastilles d'état, langage d'un service en ligne)
- **Chrome** · nav : pilule flottante à angles droits (draw) · pied : bloc colophon, nom en grand
- **Hero** · Poster (kept) : la porte plein cadre, plaque en bas à gauche sur le mur (le draw proposait Counter : refusé, posture d'origine)
- **Signature** · la porte de pierre ouverte sur la rivière, le nom posé sur le mur
- **Sections** · Hero (Poster) · Split (portrait et vocation) · Rows (matières) · deux colonnes (avocats) · colonnes (aide juridique) · bande encre (contact + Schedule)
- **Material** · real : 2 photos du site, biographies, matières, heures, coordonnées · absent : textes par matière, honoraires, premier rendez-vous, logo
- **Comp** · 2 built, no key · c1 (`comp.md`)
- **Sweep** · phase 3 : 0 FAIL, 0 REFLEX, 0 WARN sur `/` et `/mentions-legales/`

## Approche
- Macrostructure gardée : page unique, ouverture photographique. Empreinte : Heading condensé | Body serif | Divider filet lourd puis filets fins | Button bloc encre | Image plein cadre puis 7/12 | Reveal aucun (thème « still »).
- Animation d'origine (apparition) : non reprise en phase 1 ; le thème interdit les reveals, à trancher par `waive` ou transition d'état en phase 2.
- Échanges avec le draw : Switcher midi/soir, pièce plein cadre et « créneaux libres » refusés (blocs de restaurant) ; « les personnes au travail » remplacé par le lieu, le portrait suit.
- Dérogations : carte Leaflet (tuiles tierces) remplacée par un lien ; trois cartes contact remplacées par une bande (gate 3).
- Test miroir : un voisin avec deux photos aurait un Poster ; la liste des matières avec le nom de l'avocat en regard et la plaque sur le mur à côté d'une porte ouverte sont propres à ce cabinet.

## System
- Genre : editorial · Theme : Editorial · Axes : light / display-condensed / chromatic-green · posture : restrained

## Tokens
`src/styles/tokens.css` fait foi.
```css
--color-paper: oklch(97% 0.007 86); --color-paper-2: oklch(94% 0.010 86); --color-ink: oklch(16% 0.012 280);
--color-ink-2: oklch(29% 0.011 280); --color-muted: oklch(48% 0.010 75); --color-accent: oklch(49% 0.130 152);
--font-display: "Bricolage Grotesque"; --font-body: "Source Serif 4"; --radius-card: 0; --rule-hair: 1px; --rule-heavy: 4px;
```
Polices auto-hébergées (`public/fonts/`). Corps 18 px, contrôles 17 px.

## Controls
- Primary : bloc encre · angle droit · 48 px, un seul par écran (hero). Secondary : filet encre · même gabarit (téléphone et « Menu » de la nav compris).
- États : repos, survol (`hover: hover`), focus visible instantané, actif (1 px), désactivé défini (aucun contrôle désactivable). Chargement, erreur, succès : sans objet (pas de formulaire).

## Motion
- Thème Editorial : mouvement d’état seul, aucun reveal ni effet au scroll (`themes/editorial.md` § Motion). L’apparition d’origine est abandonnée (`src/styles/page.css`, ligne `dropped`).
- Trois gestes : filet vert qui se déploie sous un lien de nav (`transform`, `--dur-short`) et reste sous la rubrique lue ; bloc qui fonce d’un cran ; panneau de menu en fondu. Reduced motion : tout finit aussitôt (`base.css`).

## Composants
- Matières : Rows (nom col. 1 à 6, avocats à droite), `layout.md` § 5.5 ; aucune tuile.
- Avocats : deux fiches sans carte, `dl` à filets ; portrait commun dans « Le cabinet ».
- Horaires : `dl` groupé, jour fermé en texte, dit une fois (gate 69).
- Pied : `<section aria-label>` (pas de second contentinfo), puis KywFooter.
- Nav (`microinteractions.md` § Menu) : liste en ligne au-dessus de 60rem ; en dessous, bouton « Menu » et `popover` natif (marche sans script, Échap rend le focus). Sous 40rem le numéro devient « Appeler » ; en-tête d’une ligne, collant.
- Lien actif (`aria-current="location"`, IntersectionObserver) et jour courant des heures (« aujourd’hui », Europe/Brussels) : sans script, rien ne manque. Les jours fériés ne sont pas connus : la mention désigne la ligne, pas une ouverture.

## Sur-utilisation
- [x] 1. Audit `--before` · preuve : `.hallmark/before.txt`, `AUDIT.md`
- [x] 2. Deal et lecture des trois images · preuve : `.logs/andre-ghesquiere-legacy-deal.log`
- [x] 3. Draw et scaffold · preuve : `.logs/andre-ghesquiere-legacy-draw.log`, `src/styles/tokens.css`
- [x] 4. Stamp, critique, waivers en tête · preuve : `src/styles/page.css:1`
- [x] 5. Deux comps avant build · preuve : `comp.md`
- [x] 6. sloplint `--render --url` sur les deux routes · preuve : `.logs/andre-ghesquiere-legacy-sloplint.log`
- [x] 2b. Pas de `transition: all` ni d’animation de géométrie (10a) · preuve : `src/styles/page.css` (background-color, transform, opacity)
- [x] 6b. `:focus-visible` partout, instantané, 3:1 (26a, 15) · preuve : `src/styles/base.css:6`
- [x] 7. Reduced motion couvert, contenu visible sans script (27, 62) · preuve : `src/styles/base.css:25` ; menu ouvert sans JS (mesure)
- [x] 7b. Finish review · auto-notation `self` (pas d’outil Agent) : ship, 1 finding (404 : boutons collés au filet du pied), résolu. Hero review : auto-notation `self` (pas d’outil Agent), 1 finding (liseré de 8 px au-dessus de la photo), résolu
- [x] 8. `--kept` · preuve : liens 12/12, handlers 1/1, titres 7/7, figures 13/13 ; before 45 FAIL, 15 REFLEX, après 0 et 0
- [x] 17. Hero en `svh` (6a) · preuve : `src/styles/page.css` `.affiche`
- [x] 19. Un seul sticky (56), `scroll-padding-top` · preuve : `.tete`, `base.css:3`
- [x] 23. États d’input (39a) : sans objet, aucun champ
- [x] 29. Aucun faux envoi (70) : `tel:` et `mailto:` seuls
- [x] 33. SVG décoratifs : aucun `<svg>` dans le site (30)
- [x] 48. Un signal de survol, sur interactifs seuls, sans rebond ni toast (11, 12, 16) · preuve : bloc `@media (hover: hover)`
- [x] 49. `:active`, `:disabled`, contrôles 44 à 52 px (26b, 39b) · preuve : mesure à 12 largeurs, aucune cible sous 44 px
- [x] 56. Un primaire rempli par écran (F4) · preuve : `Nav.astro` en contour, `index.astro` hero
- [x] 58. Une recette de conteneur, aucun scroll choreography (F7, F8) · preuve : `page.css`
- [x] 63. `::selection`, `caret-color`, `scrollbar-color` (F16) · preuve : `src/styles/base.css:3-5`
- [x] 72. Responsive (breakpoints rem, capacités, `svh`, gouttière 16 px) · preuve : mesure 320 à 1920, aucun débordement

### Points de la phase 3
- [x] 1b. Couleurs et polices par tokens `:root` · grep hex et rgb dans `page.css` = 0
- [x] 3. Aucune italique · grep `page.css`, `base.css`
- [x] 4. `overflow-x: clip` sur html et body · `base.css:2`
- [x] 5. `minmax(0, 1fr)` partout · `page.css`
- [x] 8b. Rien d’inventé · relecture contre `donnees.json`
- [x] 9. Aucun eyebrow ni capitales espacées · captures `.shots-andre-ghesquiere-legacy-build/`
- [x] 10. Ni « A · B · C » ni flèche ni point de statut · sloplint 0 FAIL, 0 REFLEX (`.logs/andre-ghesquiere-legacy-sloplint.log`)
- [x] 11. Ni dégradé violet, carte dans carte, emoji ni faux navigateur · captures `.shots-andre-ghesquiere-legacy-build/`
- [x] 12. Titre, phrase, actions à 1280x800 · capture 1280x800
- [x] 13. Hero titre, phrase, actions, adresse ; 154 mots sur l’écran contact et pied (NOTE 58, coordonnées) · `.logs/andre-ghesquiere-legacy-sloplint.log`
- [x] 14. Conteneur plafonné · `base.css`, sloplint 0 FAIL, 0 REFLEX (`.logs/andre-ghesquiere-legacy-sloplint.log`)
- [x] 15. Stamp, critique, waivers en tête · `page.css:1`
- [x] 16. `sloplint --render` tourné · `.logs/andre-ghesquiere-legacy-sloplint.log`
- [x] 18. Pas de `#000` ni `#fff` · sloplint 0 FAIL, 0 REFLEX (`.logs/andre-ghesquiere-legacy-sloplint.log`)
- [x] 25. Contrastes · axe 0 violation (`QA-build.md`)
- [x] 26. Images présentes, aucun texte recouvert · requêtes en échec 0
- [x] 27. Aucun bouton ni lien de nav replié · sloplint 0 FAIL, 0 REFLEX (`.logs/andre-ghesquiere-legacy-sloplint.log`)
- [x] 28. Ni liste 19, ni tiret, ni « Tous droits réservés » · comptage des tirets dans `dist/` = 0
- [x] 31. Display Bricolage Grotesque, corps Source Serif 4 · `tokens.css`
- [x] 32. Deux familles, mesure de lecture bornée · `page.css`
- [x] 33b. Aucune carte-tell · captures `.shots-andre-ghesquiere-legacy-build/`
- [x] 34. Hero en plaque à gauche, posture stampée · capture 1440
- [x] 35. Forme propre (draw 265da2) · `.hallmark/log.json`
- [x] 36. Coutures variées (aplat paper-2, bande encre, filets) · capture pleine page
- [x] 37. Espacements `--space-*` · `page.css`
- [x] 38. Accent réservé au filet de nav et au survol · `page.css`
- [x] 39. Ni halo, ni crème et terracotta · captures `.shots-andre-ghesquiere-legacy-build/`
- [x] 40. Aucun mot accentué dans un titre · `index.astro`
- [x] 41. Pas de mono, texte ≥ 17 px · `page.css`
- [x] 42. Titres ≥ 40 px, sections minces couvertes par waive 77 · `page.css:9`
- [x] 43. Têtes aérées · sloplint 0 FAIL, 0 REFLEX (`.logs/andre-ghesquiere-legacy-sloplint.log`)
- [x] 44. Ni illustration, ni image vide, ni compteur · captures `.shots-andre-ghesquiere-legacy-build/`
- [x] 45. Aucun faux produit · captures `.shots-andre-ghesquiere-legacy-build/`
- [x] 46. Clôture : coordonnées, adresse, rendez-vous · `index.astro` section contact
- [x] 47. Chrome nommé (pilule, colophon) · § Chrome
- [x] 50. Aucune icône · pas de `<svg>`
- [x] 51. Aucun texte de décoration · captures `.shots-andre-ghesquiere-legacy-build/`
- [x] 52. Aucun slot vide ; coordonnées redites au pied et aux Mentions à dessein · captures `.shots-andre-ghesquiere-legacy-build/`
- [x] 53. Aucun cadre d’appareil · captures `.shots-andre-ghesquiere-legacy-build/`
- [x] 54. Ni texte en dégradé ni swatch Tailwind · sloplint 0 FAIL, 0 REFLEX (`.logs/andre-ghesquiere-legacy-sloplint.log`)
- [x] 55. Apostrophes typographiques, `balance` sur les titres · `page.css`
- [x] 57. Heures en chiffres tabulaires · `page.css` `.horaires dd`
- [x] 59. Ni avatar factice ni Lottie · `src/`
- [x] 60. Soulignements ≤ 2 px · `page.css`
- [x] 61. Outlier : grand numéro de téléphone · `.contact__tel`
- [x] 62. Invariants de page (nav, pied, KywFooter) sur les trois pages · `Base.astro`
- [x] 64. Aucun sliver ni slot · captures `.shots-andre-ghesquiere-legacy-build/`
- [x] 65. Ni orphelin ni niveau de titre sauté · axe 0
- [x] 66. `lang="fr"`, titre et description par page · `Base.astro`
- [x] 67. Rien de caché à 375 sauf le menu et le numéro (bouton « Appeler ») · captures mobiles
- [x] 68. Deux familles auto-hébergées, `swap` · `Base.astro`
- [x] 69. Couleurs OKLCH, posture restrained · `tokens.css`
- [x] 70. Un axe, aucune ombre, rayons nuls · `page.css`
- [x] 71. Photos du client, hero en `fetchpriority="high"`, légende factuelle · `index.astro`

## Comp (reproduction, 1280x800 contre c1)
- Masse : oui, porte entière à droite, plaque en bas à gauche. Intervalle : oui, même retrait à gauche. Entrée : oui, le nom sur le mur.
- Plus grand écart : l’ouverture occupe tout l’écran (`100svh`) et la plaque porte deux actions et l’adresse (parcours appeler, venir) ; gardé.
