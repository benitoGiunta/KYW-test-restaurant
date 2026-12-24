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
- Sweep : phase 3.

## Approche
Macrostructure multipage à sections, empreinte Serif|Sans|Rule|Square|Plate|None. Posture calme, aucun motion en phase 1.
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
