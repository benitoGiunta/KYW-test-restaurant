# Themisambre · variante legacy

## Picks
**Hallmark · v2.0.0 · variante legacy KYW**
- Redesign : full ; contenu et routes gardés, système et composition changés.
- Before : thème WordPress, slider, grilles d'icônes, promesses chiffrées.
- Keeps : routes, question d'ouverture, matières et mots du cabinet, liens tel:, mailto:, réseaux, plan.
- Files : src/{layouts,components,pages,data,styles}.
- Shape : kept (accueil à sections + pages du cabinet). Le draw proposait Narrative Workflow : refusé, ce n'est pas la forme d'origine.
- Theme : Specimen (deal 2/3, seed law-firm-namur-lawyers-2053·8427b6db·2026-12-24·r0), accent remplacé par le rouge du logo (#9D191F, lu dans `02-logo-carre.png`). Écartés : Vellum (gothique et parchemin, cliché), Editorial (déjà pris par un cabinet frère, vert étranger au logo).
- Chrome : bandeau de contacts + barre (nav kept, pas la pilule du draw) ; pied index columns (draw), puis KywFooter.
- Hero : Counter (question du cabinet et coordonnées), pas l'Index du draw : l'original ouvrait sur question + contact.
- Signature : question en Bodoni au-dessus d'un guichet à filet double.
- Sections : ouverture, domaines (registre), litiges + salle d'audience, médiation, équipe, honoraires et aide juridique.
- Material : draw adb13a (job book ; « heures » et « créneaux » sans objet : horaires non publiés, pas d'agenda).
- Comp : 2 construits, c1.
- Sweep : 0 FAIL, 0 REFLEX ouvert (46 levés par 4 waivers), 2 WARN, 18 NOTE ; 12 URL.

## Approche
Macrostructure multipage à sections, empreinte Serif|Sans|Rule|Square|Plate|None. Posture calme ; un seul mouvement (phase 2).
Dérogations : slider retiré (18) ; faux envoi remplacé par mailto et `data-endpoint=""` (70) ; logo dessiné (Thémis) remplacé par le nom composé (déontologie § 8, à confirmer avec le porteur).
Test miroir : la question du cabinet, le rouge du logo et le registre des matières avec l'avocat cité lui sont propres.

## Système (tokens.css)
Papier avoine `--color-paper`, encre `--color-ink`, accent rouge `oklch(45% 0.165 26)` (actions, page courante). Bodoni Moda (titres), Geist 17 px (texte, numéros). Filets 1 px, double 3 px pour le guichet et le pied ; aucun arrondi, aucune ombre.

## Composants
- Matières : registre en Rows (nom à gauche, texte et avocat à droite), jamais de tuiles. Huit litiges en liste à deux colonnes (titres seuls, les pages d'origine étaient vides).
- Avocats : fiche portrait + `<dl>` ; portraits du client en niveaux de gris.
- Horaires : absents (non publiés).
- Pied : index columns, BCE, barreau, mentions.
- Photo : une planche (salle d'audience), alt neutre, sans légende d'attribution.

## Dropped
- Pages /practice/* (8, vides) : titres repris dans la liste des litiges.
- Formulaire « demandez qu'on vous appelle » : fondu en une case du formulaire contact.
- Recherche du site, façade, billets, voiture, porte-mine, arguments chiffrés, « évaluation gratuite ».
- IBAN retiré des conditions générales (maquette).

## Reworded
Droit des sociétés (mandat de curateur et « fort de son expérience » retirés) ; présentation (« garantir les meilleures chances de succès » retiré) ; typos de l'article de 2018.

## Sur-utilisation
- [x] 1. Audit `--before` · preuve : .hallmark/before.txt, AUDIT.md
- [x] 2. deal et draw journalisés · preuve : Picks (Theme, Material)
- [x] 3. scaffold et stamp · preuve : src/styles/page.css:1
- [x] 4. comp avant build · preuve : comp.md
- [x] 5. sloplint src : 0 FAIL · preuve : .logs/legacy-slop.log (NOTE 58 : h1 = mots du client, gardé)
- [ ] 6. entrée dans .hallmark/log.json · raison : à faire en fin de construction (phase 3)

## Phase 2 : interactions
- Signature animée : le filet double (guichet à l'accueil, sous le titre ailleurs) se tire une fois (`scaleX`, 900 ms) ; rien n'est caché au repos.
- Rail des sept matières sous le premier écran, ancré au registre (libellés courts, intitulés complets dessous).
- Nav : bandeau sur barre (conservée) ; sous 60rem, panneau Popover avec « Fermer » et « Appeler », utilisable sans script (`microinteractions.md` § Menu).
- Formulaire : champs étiquetés avec aide et erreur, matière en `<select>` (préremplie par `?matiere=`), téléphone requis si rappel demandé, « Rien n'a été envoyé » ; sans script, validation native et `mailto:`.
- Un seul primaire rempli par page ; le lien médiation de l'accueil est au trait.
- Fin d'accueil : médiation et honoraires réunis en deux colonnes (deux sections minces supprimées).
- Favicon (initiale T et filet), og.png composé, JSON-LD `LegalService` (accueil, données sourcées).

Comp : masse, intervalle et entrée reproduits (1280x800 contre c1.png). Écarts voulus : bandeau de contacts, chapeau entier, rail des matières.
comp: 2 built, no key · c1 chosen · reproduced (checked at 1280x800)
hero-review: self · ship (pas d'outil Agent ; 1280x800, 1440x900, 375 relus) · 0 findings

Reworded (phase 2) : médiation, « vous coûtera moins » devient « demande moins d'énergie et moins d'argent qu'une procédure » (pas de promesse) ; « En savoir plus » devient « Lire la page … » ; phrase de remplissage du registre (droit des étrangers) retirée.

- [x] 2. ni `transition: all` ni géométrie animée · preuve : src/styles/page.css (bloc « Mouvement »)
- [x] 6. `:focus-visible` instantané · preuve : src/styles/base.css:6
- [x] 7. mouvement réduit et sans script : contenu visible · preuve : .logs/themis-l2-qa.log
- [x] 17. aucune hauteur en `vh` (`svh`) · preuve : page.css `.ouverture`
- [x] 22. aucun reveal sous script · preuve : page.css `@keyframes filet`
- [x] 23. états d'input · preuve : page.css « Contrôles et états »
- [x] 29. aucun faux envoi · preuve : src/pages/contact.astro, .logs/themis-l2-qa.log
- [x] 48/49. survol à un signal, `:active`, `:disabled`, cibles 44 px · preuve : page.css ; QA 6 largeurs x 14 pages, 0 problème
- [x] 56. un primaire rempli par page · preuve : src/pages/index.astro
- [x] 63. `::selection`, `caret-color`, `scrollbar-color` · preuve : src/styles/base.css
- [x] 72. breakpoints rem, `(hover: hover)`, safe-area · preuve : page.css
- Points 19, 20, 21, 24, 30 sans objet (un seul sticky absent, pas d'onglets, de vidéo, de tooltip ni de SVG décoratif).
- sloplint src + render (accueil) : 0 FAIL, 0 REFLEX, 3 NOTE 58 (mots du client gardés).


## Phase 3
- Contrôles faits : sloplint --render (.logs/sloplint-3.log) 0 FAIL, 0 REFLEX ouvert ; page.css sans couleur en dur (grep hex/rgb : 0) ; dist sans tiret long ni « Tous droits » ; noindex et mention KYW sur les 14 pages.
- Checklist des 72 points : incomplète. Les points de phase-3.md § 4 non cochés ci-dessus n'ont pas été vérifiés un par un.
- finish-review: self (pas d'outil de sous-agent), relecture partielle des captures.
