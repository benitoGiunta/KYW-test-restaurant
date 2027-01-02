---
name: Le 54 · raw-skills
colors:
  encre: "#141d28"
  ardoise: "#345374"
  or: "#cc9933"
  or-texte: "#8a6414"
  creme: "#f4efe6"
  blanc-nappe: "#fbf9f5"
typography:
  affiche:
    fontFamily: Jost
    fontWeight: 400
    letterSpacing: 0.04em
  lecture:
    fontFamily: Newsreader
    fontWeight: 400
    fontSize: 1.125rem
    lineHeight: 1.6
rounded:
  none: 0px
spacing:
  gouttiere: clamp(1.25rem, 5vw, 5rem)
  section: clamp(4rem, 10vw, 9rem)
---

# DESIGN.md · Le 54 (raw-skills)

## Implementation principles
- L'objet directeur (logo : losange doré sur touche bleue) est le système : chaque page montre au moins un losange-photo, une touche et un filet losange.
- Le plat en couleur ouvre l'accueil (R6) ; la salle sombre reste secondaire.
- Angles vifs partout (aucun arrondi) : le losange est la seule forme « dessinée ».
- Fonds alternés encre / crème / nappe ; l'or ne sert qu'aux traits, jamais au texte courant sur clair (or-texte #8a6414 pour le petit texte doré sur crème, AA 4,6:1).
- Contenu visible sans JS ; les animations (phase 2) s'ajoutent par classe `.motion` posée seulement hors `prefers-reduced-motion`.

## Palette du lieu (R9)
| Jeton | Valeur | Preuve |
|---|---|---|
| encre | #141d28 | fond noir du logo et murs de salle, `16-logo.png`, `02-salle-sombre.jpg` |
| ardoise (accent des bandeaux) | #345374 | touche de pinceau du logo (pixels mesurés 50–57, 80–91, 109–127), bols `05`, `07` |
| or (traits) | #cc9933 | losange du logo (pixel dominant mesuré 204,153,51) |
| crème | #f4efe6 | nappes et assiettes, `12-tartare.jpg` |
| blanc nappe | #fbf9f5 | fond des assiettes, `13-soupe-homard.jpg` |
Bouton principal : fond or, texte encre (contraste 7,4:1). Trois fonds de section au plus : encre, crème, ardoise. Matière : grain de la touche de pinceau (SVG feTurbulence sur le bandeau ardoise).

## Deux voix typographiques (R8, web-typography)
- **Affiche : Jost** (géométrique, capitales espacées) : reprend le « LE 54 » fin et géométrique du logo. Graisse 400, interlettrage 0,04 em en titre, 0,18 em en capitales d'étiquette.
- **Lecture : Newsreader** (serif de texte, axe optique) : contraste net avec la géométrique ; corps 18 px, interligne 1,6.
- Échelle 5 niveaux : 15 / 18 / 28 / 48 / clamp(88 px, 9vw, 150 px). L'échelle > 100 px n'apparaît qu'une fois par page (h1 de l'accueil, « 48 € » de la carte non : prix ≤ nom du menu).
- Polices auto-hébergées : `jost.woff2` 26 Ko + `newsreader.woff2` 19 Ko = 45 Ko, préchargées.

## Composants de l'objet (R1)
| Composant | Forme | Pages |
|---|---|---|
| **Losange-photo** (`Losange.astro`) | photo masquée par `clip-path: polygon(50% 0,100% 50%,50% 100%,0 50%)` + losange doré au trait décalé de 4 % (le cadre du logo) ; l'assiette ronde reste entière au centre | accueil (scène), carte, maison, infos, 404 |
| **Touche** (`Touche.astro`) | bandeau de pinceau bleu ardoise, bords irréguliers en SVG + grain feTurbulence, qui passe derrière un titre | accueil, carte, maison, infos |
| **Filet losange** (`.filet`) | trait doré horizontal portant un petit losange au centre ; sépare menus, services, horaires | toutes |
| **Bord en pointe** (`.pointe`) | bas de section découpé en pointe de losange (clip-path) : transitions dessinées sans filet | accueil, carte, maison, infos |
| **Repère de service** (`.repere`) | petit losange doré ; toujours vide, sans numéro (ordre des services du menu et chronologie de la formation inconnus) | accueil, carte, maison |

## Direction photo (skill design-imagery-photography, R5 à R7)
Ratios : losange sur carré 1:1, paysage 3:2, portrait 2:3. Traitement commun des photos amateurs : aucune photo amateur gardée en grand ; les photos de plats restent naturelles (lumière du jour), la salle N&B reste N&B. Affichage max = largeur source / 1,5.
| Rang | Photo | Qualité | Emplacement | Affichage max |
|---|---|---|---|---|
| 1 | 13-soupe-homard (2400) | 5 | héros accueil, losange scène | 1600 px |
| 2 | 12-tartare (2400) | 5 | héros carte (losange) | 1600 |
| 3 | 01-salle-noir-blanc (2400) | 5 | accueil, photo pleine largeur mi-page (O3) | 1600 |
| 4 | 05-plat-saint-jacques (1280) | 5 | accueil, losange du menu | 850 |
| 5 | 08-geste-dressage (1800) | 4 | héros maison (O10) | 1200 |
| 6 | 02-salle-sombre (1280) | 4 | héros infos (losange) | 850 |
| 7 | 04-plat-betterave (1800) | 4 | carte, bande de saison | 1200 |
| 8 | 03-plat-langoustine (1200) | 4 | carte, bande de saison | 800 |
| 9 | 07-plat-bol-bleu (1280) | 4 | maison, « le bleu dans l'assiette » | 850 |
| 10 | 09-bols-truffe (800) | 4 | maison, petit format | 530 |
| 11 | 06-dressage-sauce (1280 portrait) | 4 | accueil, portrait à côté de la citation | 850 |
| 12 | 10-plat-bol-noir (1280) | 4 | carte, bande de saison | 850 |
| 13 | 14-dessert-amandes (1280) | 4 | carte, fin (plaisir sucré, sans nommer le dessert) | 850 |
| écartée | 11-assiette-blanche | 3 | sujet minuscule au centre d'une grande assiette, illisible en petit | — |
| écartée | 15-boites-caviar | 1 | marque d'un tiers | — |
| écartée | 17-gault-millau-13-5 | 3 | score contradictoire (13 ou 13,5) : le guide est cité sans note | — |
| logo | 16-logo (469) | 3 | en-tête (hauteur 44 px) | — |
Aucune photo n'est nommée comme un plat : les alts suivent le champ `sujet` de `photos/index.json`, sans « à confirmer ».

## Do's and Don'ts (R1 à R22)
- R1 Do : losange-photo, touche, filet, bord en pointe et repère sur chaque page. Don't : un losange seulement décoratif ou un site valable pour une autre table.
- R2 Don't : la charpente héros nom + moitié photo → liste à filets → photo/texte → bande numéro → pied. Do : une ouverture propre par page, une forme exclusive par page (voir PLAN-SECTIONS.md), scène pleine page sur l'accueil.
- R3 Do : premier écran plein à 1440×900, titre posé sur le losange (chevauchement). Don't : vide > 200 px.
- R4 Do : h1 ≥ 88 px à 1440, « Le 54, table de saison à Dave ».
- R5 Do : table ci-dessus, srcset jusqu'à la largeur native. Don't : filet autour d'une photo (le losange doré est décalé, il ne borde pas), même héros sur deux pages.
- R6 Do : velouté en couleur au premier écran.
- R7 : sans objet (photos suffisantes) ; aucun picto primitif agrandi.
- R8 Do : Jost + Newsreader, aucun texte < 15 px, prix jamais plus grand que le nom.
- R9 Do : encre / crème / ardoise, accent or, grain de la touche, changements de section en pointe.
- R10 (phase 2) : entrée, révélation du losange au défilement, interaction signature, transition avec élément partagé, survols à 2 propriétés, coupés sous reduced-motion.
- R11 Do : carte < 15 lignes → une seule composition (ardoise), trois niveaux (menus vedette, services du menu, suppléments), « Prix sur place » jamais répété. Don't : sous-navigation, column-count.
- R12 Do : 48 €, 65 €, supplément 40 €, + 25 €, + 35 € sur leur ligne.
- R13 Do : accueil nomme veau tonnato, wagyu A5 (supplément 40 €), cochon de lait ou zarzuela et les deux menus.
- R14 Don't : horaires du lundi, heures de fin de service, menu 2 services, note Gault&Millau chiffrée, statut « ouvert ». Do : « Lundi : appelez-nous ».
- R15 Do : horaires complets sur infos seulement, une ligne dans le pied ; fr-BE (13 h, 48 €).
- R16 Do : un bouton principal or « Réserver : 081 58 04 40 » ; numéro en très grand une seule fois (page infos) ; logo réel dans l'en-tête sticky ; liens externes signalés ; bloc d’accès en losange sur infos (sans géographie dessinée : seul le GPS est connu).
- R17 Do : héros mobile composé à part (losange au-dessus du titre, CTA dans le premier écran).
- R18 Do : h1 intérieur dans les 500 premiers px.
- R19 Do : og 1200×630 composées, favicon, apple-touch-icon, canonical, JSON-LD Restaurant, 404 de marque, polices ≤ 60 Ko ; contrôlé par `verifier-livraison.mjs`.
- R20 (phase 3) : relecture visuelle composant par composant.
- R21 Don't : glyphes ↗ → ✓ ☎ ; Do : `Fleche.astro` SVG unique, « (nouvel onglet) » masqué.
- R22 Do : aspect-ratio + object-position explicites, aucun `overflow-x: hidden` sur html/body, pas de largeur en JS.

## Outils raw-skills
| Outil | Décision | Raison tirée du lieu |
|---|---|---|
| O2 Héros photo | **retenu, transformé** | velouté 2400 px qualité 5 : le héros photo devient le losange-scène (pas de façade disponible) |
| O3 Photo pleine largeur | **retenu** | salle N&B 2400 px, la seule vue large du lieu |
| O5 Note en clair | **retenu** | resto.be 9,2/10 sur 251 avis, chiffre sûr ; Gault&Millau cité sans note (contradiction) |
| O6 Grille des tarifs | **retenu** | deux menus à prix fixe (48 €, 65 €) : la carte est un menu |
| O8 Horaires en image | **retenu** | horaires irréguliers (mardi, mercredi fermés, samedi soir seul) ; aucun statut calculé (lundi incertain) |
| O10 Intérieur côte à côte | **retenu** | page maison : geste de dressage 1800 px |
| O1 Nom en affiche | écarté | le logo est fin et géométrique, pas une grotesque grasse bord à bord |
| O4 Bandeau de chiffres | écarté | 2010, 34 couverts, 9,2 : trois chiffres épars, motif signalé par l'anti-slop |
| O7 Plats en affiche | écarté | aucun prix par plat, menu unique |
| O9 Titres géants | écarté | l'échelle extrême est réservée au h1 de l'accueil |
| O11 Une section par espace | écarté | une seule salle photographiée deux fois |
| O12 Index de carte | écarté | carte courte (< 15 lignes, R11) |

## Mouvement (R10, phase 2, skills Emil Kowalski)
- Entrée : touche balayée, losange-photo ouvert depuis un petit losange, cadre doré posé à son décalage de logo, texte en vague (0-440 ms). Révélation : losanges, filets, repères carrés qui pivotent en losange. Signature : le cadre doré suit le pointeur et se cale d'aplomb au centre. Transition : `losange-tete` partagé entre pages (550 ms). Courbes `--ease-out` / `--ease-in-out` (motion.css). Tout sous `html.motion`, absent en reduced-motion ; aucune boucle.
