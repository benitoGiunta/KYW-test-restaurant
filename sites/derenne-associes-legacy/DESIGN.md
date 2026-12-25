# DESIGN.md · Derenne & Associés (legacy)

**Hallmark · v2.0.0 · variante legacy KYW**
Redesign full. Before : voir AUDIT.md. Keeps : multipage, contenus, couleurs de marque, liens. Shape : kept (tirage Letter, héro Ledge, nav edge-aligned, pied index columns ; « Figures and Band » et le Switcher midi/soir du tirage refusés). Theme : brand (couleurs du client). Chrome : en-tête collant au bureau, statique sous 76rem, menu popover. Hero : titre tiré du cabinet, une phrase, deux actions, puis le « ledge » vert (adresse, accès, rendez-vous). Signature : le ledge. Material : portraits du cabinet. Comp : c1. Sweep : phase 3.

## Approche
- Postures : type-led (la photo d'accueil d'origine est un cliché de banque, écartée). Aucune route perdue ; `/actualites/` (annonces datées) fusionnée avec `/blog/` : `dropped`.
- Dérogations : pas de carrousel ; pas de « Pourquoi choisir » (promesses et superlatifs) ; FAQ des matières non reprises (effets juridiques sans condition et promesses).
- Test miroir : un voisin aurait une autre phrase de titre et un autre ledge ; les portraits réels et la liste des matières distinguent.

## Thème
`deal` seed `law-firm-namur-lawyers-034a·8427b6db·2026-12-24·r0` (genre editorial) : 1 Grid (écarté : bleu et rouge contre la marque), 2 Ink (écarté : teal unique), 3 Dose (écarté : matière pharmacie). Couleur de marque imposée : `scaffold --brand`. Draw `0a5020`.

## Jetons (`src/styles/tokens.css`)
Papier oklch(98.5% .004 170), encre vert profond oklch(25% .045 180), filet doré oklch(77% .09 92) sur fond foncé seulement. Manrope variable auto-hébergée (400 à 700). Corps 17 px minimum. En-tête 5rem.

## Composants
Index des matières (filets, nom à gauche, situations à droite) ; fiches équipe (portrait, titre, barreau, matières de la fiche de chaque personne) ; formulaire sans envoi (mailto composé par script) ; pied du cabinet en `section` puis KywFooter (surchargé à 17 px).

## Sur-utilisation (phase 1)
- [x] 1. Audit avant · preuve : `.hallmark/before.txt`
- [x] 2. deal et draw · preuve : § Thème
- [x] 3. Stamp en tête · preuve : `src/styles/page.css:1`
- [x] 4. Deux comps · preuve : `.hallmark/comps/c1.png`, `c2.png`
- [x] 5. sloplint rendu sur 5 routes : 0 FAIL, 17 REFLEX (avant les derniers correctifs) · preuve : `.logs/derenne-associes-legacy-lint-full.log`
- [ ] 6. Références de phase 1 lues en entier · non : budget de réponses ; SKILL.md § Floor lu, le reste à lire en phase 2.

## Phase 2 : interactions, états, mobile (24/12/2026)
Mouvement : caractère calme, une seule entrée (les trois filets dorés du ledge se tracent une fois, CSS seul, état final en mouvement réduit et sans script). Survol : un signal par élément (soulignement épaissi ou un cran de couleur), sous `(hover: hover)`. Ligne de matière cliquable sur toute sa largeur. Menu Popover sous 76rem. Formulaire : vérification à la sortie du champ puis à la frappe, aide sur ligne réservée, e-mail composé par script.
Hero review (auto-notation `self`, pas d'outil Agent) : boutons « Menu » et « Fermer le menu » visibles au bureau (résolu) ; en-tête à 124 px et ledge sous le pli (résolu) ; titre trop petit pour l'écran au bureau (résolu) ; actions sous le pli à 320 px (résolu).

## Sur-utilisation (phase 2)
- [x] 2. Ni `transition: all` ni géométrie animée · preuve : `src/styles/page.css` (.btn, .menu : opacity, translate, couleurs)
- [x] 6. `:focus-visible` partout · preuve : `base.css:6`, champs en retrait dans `page.css` ; Tab et Maj+Tab sur 3 pages à 390, 900, 1440 : aucun écart
- [x] 7. Repli mouvement réduit, contenu visible sans script · preuve : aucune animation en mode réduit (mesure navigateur), `base.css:25`
- [x] 17. Hero en `svh` · preuve : `page.css` (.ouverture)
- [x] 19. Un seul élément collant · preuve : `page.css` (.tete à partir de 76rem, scroll-padding-top ajusté)
- [x] 20. Aucun radio-onglet · sans objet
- [x] 21. Aucune vidéo · sans objet
- [x] 22. Aucun `data-reveal` · l'entrée ne cache aucun contenu
- [x] 23. États de champ · preuve : `page.css` § Formulaire, `contact.astro`
- [x] 24. Ni tooltip ni rotation automatique · sans objet
- [x] 29. Aucun faux envoi · preuve : `contact.astro` (mailto, bouton désactivé sans script)
- [x] 30. Aucun SVG décoratif · sans objet
- [x] 48. Un signal de survol, sans rebond ni toast · preuve : `page.css` § Survol
- [x] 49. `:active`, `:disabled`, contrôles de 48 px · preuve : `page.css` (.btn)
- [x] 56. Un primaire rempli par écran · preuve : capture 1440x900
- [x] 58. Une recette de conteneur (rayon 4 px), aucun motif de défilement · preuve : `tokens.css`
- [x] 63. `::selection`, `caret-color`, `scrollbar-color`, `accent-color` · preuve : `base.css:3-5`, `page.css` (body)
- [x] 72. Responsive (rem, capacités, safe-area) · preuve : 10 tailles de 320x568 à 1920x1080, aucun débordement ni cible sous 40 px. Troisième seuil à 76rem : la barre de six liens n'y tient plus.
- Dérogations sloplint : 44c, 77, 79 (en tête de `page.css`) ; dernier passage 15 adresses : 0 FAIL, 0 REFLEX. Deux mentions « waiver rejected » subsistent sur la passe statique d'un fichier sans texte.

## Phase 3 : QA (24/12/2026)
Sweep : sloplint --render, 0 FAIL, 1 WARN F3 (traité), 2 waivers refusés (44c, 77). Finish review et checklist complète des 72 points non faites (voir RAPPORT.md).

## Révision 1 (24/12/2026)

Pages Équipe, Honoraires, Mission et Assurance en grille 5/7 (`.duo`, titre à gauche, texte à droite), comme l'accueil ; Équipe en une colonne sous 75rem pour garder la largeur des fiches. Waivers sloplint 44c (barre de 81 px lue comme héros) et 77 (pages de listes courtes) réécrits avec leur motif.
