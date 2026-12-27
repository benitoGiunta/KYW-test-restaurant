---
name: Épices & Nous · D5
colors:
  totem: "#2E2420"
  taupe: "#5C5548"
  pastille: "#F79C31"
  enduit: "#F4F2EF"
  blanc: "#FFFFFF"
  on-totem: "#F4F2EF"
  on-pastille: "#2E2420"
  on-enduit: "#2E2420"
  texte-doux: "#5C5548"
typography:
  affiche-xl:
    fontFamily: Urbanist
    fontSize: 136px
    fontWeight: "700"
    lineHeight: 0.92
    letterSpacing: -0.035em
  titre:
    fontFamily: Urbanist
    fontSize: 56px
    fontWeight: "700"
    lineHeight: 1.02
    letterSpacing: -0.02em
  sous-titre:
    fontFamily: Urbanist
    fontSize: 26px
    fontWeight: "600"
    lineHeight: 1.2
  lecture:
    fontFamily: Literata
    fontSize: 18px
    fontWeight: "400"
    lineHeight: 1.6
  libelle:
    fontFamily: Urbanist
    fontSize: 15px
    fontWeight: "600"
    lineHeight: 1.3
    letterSpacing: 0.02em
rounded:
  none: 0px
  full: 9999px
spacing:
  base: 8px
  sm: 16px
  md: 32px
  lg: 64px
  xl: 120px
  gouttiere: 24px
  marge: 40px
components:
  bouton-reserver:
    backgroundColor: "{colors.pastille}"
    textColor: "{colors.on-pastille}"
    typography: "{typography.libelle}"
    rounded: "{rounded.full}"
    padding: 18px
  bouton-reserver-survol:
    backgroundColor: "{colors.on-pastille}"
    textColor: "{colors.pastille}"
  fut-totem:
    backgroundColor: "{colors.totem}"
    textColor: "{colors.on-totem}"
    padding: "{spacing.lg}"
  bandeau-pastille:
    backgroundColor: "{colors.pastille}"
    textColor: "{colors.on-pastille}"
    padding: "{spacing.xl}"
  section-enduit:
    backgroundColor: "{colors.enduit}"
    textColor: "{colors.on-enduit}"
    padding: "{spacing.xl}"
  oculus:
    rounded: "{rounded.full}"
  texte-secondaire:
    textColor: "{colors.texte-doux}"
    typography: "{typography.lecture}"
---

# Épices & Nous · D5

## Overview

**Concept (une phrase tirée d'un fait du lieu)** : au 561 chaussée de Marche, un totem brun planté devant la maison porte l'enseigne et deux grandes pastilles orange coupées par le bord du fût ; le site est ce totem déplié, chaque image passe par une pastille et chaque repère est un point de l'anneau.

Objet directeur : **le totem-enseigne et ses pastilles** (`photos/13-facade.jpg`, fût brun à droite de la façade ; pastilles répétées dans `photos/25-logo-carre.png`). Il rime avec l'œil-de-bœuf rond de la façade (même photo).

### Art direction (website-art-direction)

**Cadre.** Site vitrine de 4 pages + 404 pour un restaurant de couple à Erpent ; public : convives de la région namuroise qui réservent un repas assis (midi en semaine, soir). Décision : choisir une direction visuelle unique avant le code. Contrainte : faits uniquement depuis `donnees.json`, aucune invention.

**Preuves et limites.** Photos : 23 photos pro (plats, cuisine, deux salles, façade), 1 façade détourée basse définition en hauteur, 4 logos. Site actuel capturé (`site-actuel/`) : lu pour la matière visuelle seulement. Manquent : note d'avis, extraits d'avis, carte des vins, terrasse photographiée, Instagram. Ces trous limitent toute preuve sociale : rien n'est inventé à leur place.

**Audit, observations.**
- Le logo est une linéale géométrique monoline taupe et orange (#5C5548, #F79C31) avec deux pastilles rondes : un cercle à un point et un cercle à anneau de points.
- Le totem de façade reprend ces pastilles en très grand, coupées par les bords du fût brun, avec un onglet orange en coin.
- La façade a un œil-de-bœuf rond au pignon.
- Les photos de plats sont nettes, chaudes, sur fond gris ou ardoise ; la salle est sombre et dressée de nappes blanches.
- Le site actuel pose les photos en cadres blancs et empile des sections centrées.

**Audit, hypothèses.**
- La rondeur (pastilles, œil-de-bœuf, assiettes vues de haut) est le seul motif graphique propre au lieu, et elle est déjà dans l'enseigne : l'adopter ne fabrique pas une identité, elle la prolonge.
- Le brun du totem et l'orange des pastilles suffisent à sortir du réflexe « crème + serif ».

**Trois directions, chacune sur un objet réel.**
1. **Le totem et ses pastilles** (`13-facade.jpg`, `25-logo-carre.png`). Fût brun vertical = colonne de titre ; pastilles = masques ronds des photos ; anneau de points = repères (horaires, menu, frise). Typo : linéale géométrique du logo + serif de lecture. Risque : cercles décoratifs si on les sème partout ; parade : un cercle = une photo ou une donnée.
2. **L'ardoise noire de dressage** (`11-plat-biche-carottes.jpg`, `20-plat-viande-ardoise.jpg`). Site sombre, carte en craie. **Éliminée** : l'ardoise sert dans des centaines de brasseries, la direction serait valable ailleurs en changeant les textes.
3. **La passe inox** (`21-cuisine-pass.jpg`, `10-cuisine-girolles-poele.jpg`). Reflets d'acier, grille de cuisine. **Éliminée** : toute cuisine pro a une passe inox ; rien n'y dit Erpent ni Épices & Nous.

**Comparaison et choix (critères écrits).**
| Critère | Totem | Ardoise | Inox |
|---|---|---|---|
| Singularité (propre au lieu) | forte : enseigne réelle | faible | faible |
| Faisabilité avec les photos | forte : plats chauds en cercle, façade entière | moyenne | moyenne (4 photos) |
| Lisibilité de la carte | forte : fond clair, repères ronds | faible (texte clair sur noir long) | moyenne |
| Devient un système de composants (R1) | oui : masque, anneau, fût, onglet, iris | non (une texture) | non (une texture) |

Choix : **le totem**. Refero (références embarquées, sans MCP) ne sert qu'à l'exécution : affiches suisses à disques coupés (cercle hors cadre), menus de bistrot en grille régulière, signalétique routière verticale.

## Implementation principles

- **Typographie** : voix d'affiche Urbanist (géométrique, o ronds, monoline comme le logo) ; voix de lecture Literata (serif de texte, pour les descriptions de plats et les récits). Jamais d'italique coloré.
- **Couleur** : brun totem (#2E2420) pour les scènes et le pied, enduit clair (#F4F2EF) pour la lecture, orange pastille (#F79C31) en aplat d'un bandeau et dans le bouton principal. L'orange n'est jamais du texte sur fond clair (contraste 2,1:1).
- **Espacement** : grands blocs (120 px) entre scènes, grilles serrées (24 px) dans la carte.
- **Imagerie** : photos de plats dans des cercles (oculus), photos de lieu en rectangle entier. Aucun cadre ni filet autour d'une photo.
- **Hiérarchie** : un seul effet d'échelle extrême par page ; prix toujours plus petits que le nom du plat.

## Colors

Relevés (fichier → couleur) :
- `photos/27-logo-blanc-fond-brun.png` : taupe #5C5548, orange #F79C31 (histogramme).
- `photos/13-facade.jpg` : fût du totem #211917 à #353237 à l'ombre → brun totem #2E2420 (éclairci pour rester chaud).
- `photos/13-facade.jpg` et assiettes blanches : enduit clair #F4F2EF.

Fonds de section : totem, enduit, pastille (3 au plus). Accent : pastille (1). Contrastes : enduit/totem 14,5:1 ; taupe sur enduit 6,9:1 ; totem sur pastille 7,3:1 ; pastille sur totem 7,3:1.

## Typography

Échelle à 5 niveaux : affiche-xl (96–136 px, une fois par page), titre (36–56 px), sous-titre (22–26 px), lecture (18 px), libellé (15 px). Corps jamais sous 15 px. Polices auto-hébergées, sous-ensemble Latin + français + €, woff2 : Urbanist variable 500–700 (25 Ko) + Literata 400 (20 Ko) = 45 Ko, préchargées. web-typography : mesure 60–70 caractères, interlignage 1,6 en lecture, 0,92 en affiche, `text-wrap: balance` sur les titres.

## Layout

Grille 12 colonnes, marge 40 px (20 px en mobile). Le fût du totem occupe 5 colonnes sur les ouvertures des pages intérieures. Les cercles débordent volontairement le bord droit sur la scène d'accueil (comme les pastilles du totem coupées par le fût).

## Elevation & Depth

Aucune ombre portée. La profondeur vient du chevauchement (titre sur cercle) et du grain de l'enduit.

## Shapes

Deux formes seulement : le cercle (photos de plats, points, bouton) et le rectangle droit (fût, photos de lieu). Pas d'arrondi intermédiaire.

## Motion & Micro-interaction

Courbes Emil : `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`, `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`. Entrée : l'iris de l'oculus s'ouvre (clip-path circle 0 → 50 %, 700 ms) puis le titre monte (opacity + translate, 500 ms, décalage 120 ms). Révélation : l'anneau de points se dessine au défilement (scroll-driven, `animation-timeline: view()`, état final visible sans support). Interaction signature : survol d'un plat sur l'accueil → son point de l'anneau s'allume et le cercle tourne d'un cran. Transition de page : `@view-transition` avec élément partagé `oculus` (l'image ronde de tête) et `titre-page`, 520 ms. Survols : 2 propriétés au moins (fond + forme/translate). Tout coupé sous `prefers-reduced-motion`.

## Voice & Content Strategy

Phrases courtes, factuelles, au présent. Titres de section = phrases propres au lieu (Erpent, Denis et Sophie, chaussée de Marche). Aucune mention de méthode, de source ou de doute. Ce qui manque est omis.

## Components

Composants du système de l'objet (R1) :
1. **Oculus** (masque rond, de la pastille et de l'œil-de-bœuf) : photo de plat dans un cercle, bord net. Accueil (scène), carte (légumes, biche), maison (mains en cuisine), infos (salle avant).
2. **Anneau de points** (la pastille à anneau du logo) : sept points sur un cercle. Accueil (trois plats posés sur l'anneau), carte (marqueur des signatures et index), maison (frise : trois points datés), infos (les sept jours de la semaine, horaires).
3. **Fût** (le poteau brun du totem) : colonne verticale brune qui porte le titre de page. Ouverture des pages carte, maison, infos ; pied du restaurant sur chaque page.
4. **Onglet** (le coin orange en tête du totem) : petit carré orange au coin supérieur du fût ; marque la page active dans l'en-tête et coiffe chaque fût.
5. **Iris** : ouverture ronde (clip-path circle) pour l'entrée et la transition de page.

Bouton principal : pastille pleine orange, texte brun, forme ronde (pilule), un seul par écran.

## Imagery (design-imagery-photography)

DA photo : sujet = assiette ou geste, température chaude, contraste moyen-fort, faible profondeur de champ, mains seulement (pas de visages). Traitement commun : légère chaleur et grain 4 % (calque SVG feTurbulence) ; aucune désaturation des plats. Ratios : **1:1 rond** (oculus, plats), **3:2** (lieu, paysage), **2:3** (salles, portrait).

### Classement par qualité (R5) et affectation

| Rang | Photo | Native | Affichage max (÷1,5) | Emplacement | Page |
|---|---|---|---|---|---|
| 1 | 11-plat-biche-carottes | 1840 | 1226 | Héros oculus (plat en couleur, plus grand emplacement du site) | Accueil |
| 2 | 13-facade | 1280 | 853 | Héros façade entière, totem visible | Infos |
| 3 | 08-cuisine-saumon-tranche | 2000 | 1333 | Héros oculus mains | Maison |
| 4 | 12-salle-verriere | 1333 | 888 | Deux salles, verrière (2:3) | Accueil |
| 5 | 05-salle-avant | 1333 | 888 | Deux salles, salle avant (2:3) | Accueil |
| 6 | 16-cuisine-legumes-cocotte | 1840 | 1226 | Héros oculus de la carte (saison) | Carte |
| 7 | 20-plat-viande-ardoise | 1225 | 816 | Signature « Filet de biche du Pays » | Carte |
| 8 | 03-plat-sauce-versee | 1225 | 816 | Geste en cuisine, récit | Maison |
| 9 | 04-table-verres | 1840 | 1226 | Bandeau réservation (table dressée) | Infos |
| — | 19-cuisine-saumon-poele | 1840 | — | Écartée : très belle, mais aucun saumon à la carte relevée, elle contredirait les libellés |
| — | 01, 18 (saumon) | 1225 | — | Écartées : même raison |
| — | 02, 09 (scampis, linguine) | — | — | Écartées : aucun plat de pâtes à la carte |
| — | 06, 07, 14, 15 (girolles) | 1225 | — | Écartées : girolles absentes de la carte relevée |
| — | 10-cuisine-girolles-poele, 21-cuisine-pass | 1840 | — | Écartées : doublon du sujet « cuisine » avec 08 et 03 |
| — | 17, 22, 23 | 1225–1840 | — | Écartées : plats non identifiables sur la carte |
| — | 24-facade-detouree | 2400×884 | — | Écartée : détourage sur blanc, bord dur ; 13 est meilleure |

Aucune photo n'est héros sur deux pages. Une photo au plus une fois sur le site.

### Stratégie sans photo (R7)

Sans objet : le site a des photos de plats et du lieu. La 404 et l'image OG utilisent l'objet directeur (anneau de points et fût), sans icône agrandie.

## Plan de sections (section-layout-systems)

| Page | Section | Forme du contenu | Motif | Fond |
|---|---|---|---|---|
| Accueil | Scène | émotion, produit | fond perdu : oculus débordant + titre en surimpression (scène pleine page) | totem |
| Accueil | Trois assiettes | liste courte de vedettes | **plats posés sur l'anneau** (exclusif) : anneau + liste à grand corps | enduit |
| Accueil | Menu 3 services | offre unique, prix fixe | bandeau typographique, disque coupé | pastille |
| Accueil | Deux salles + appel | lieux photographiés | diptyque décalé (photo/texte n° 1) + appel | enduit |
| Carte | Ouverture | titre de page | fût + oculus chevauchant | enduit |
| Carte | Menu 3 services | séquence en 3 temps | **ligne des trois services** (exclusif), points de l'anneau | totem |
| Carte | Rubriques | catalogue de 18 lignes | grille régulière 2 colonnes + index collant | enduit |
| Carte | Appel | action | appel avec pastille | enduit (même section) |
| Maison | Ouverture | titre de page | oculus + fût (ordre inversé) | pastille |
| Maison | Récit | prose | colonne de lecture + photo 2:3 (photo/texte n° 1) | enduit |
| Maison | Citation | citation unique | grande citation | totem |
| Maison | Trois dates + appel | processus daté | **frise sur le fût** (exclusif) | enduit |
| Infos | Ouverture | adresse + façade | texte + façade entière (photo/texte n° 1) | pastille |
| Infos | Horaires | comparaison de 7 jours | **rosace des sept jours** (exclusif) + tableau | enduit |
| Infos | Accès | lieu | plan stylisé | totem |
| Infos | Contact | action | numéro géant (seule fois du site) + oculus (photo/texte n° 2, non consécutive) | enduit |
| 404 | Page absente | message | anneau au point manquant | enduit |

Aucun motif trois fois de suite ; aucune rangée de cartes ; la charpente « héros 50/50 → liste à filets → photo/texte → numéro géant → pied en colonnes » n'apparaît pas.

## Do's and Don'ts

### Socle D5 (R1–R20)
- R1 Do : l'objet directeur (totem et pastilles) produit l'oculus, l'anneau, le fût, l'onglet et l'iris, visibles comme composants sur chaque page. Don't : un site qui resterait valable pour un autre restaurant.
- R2 Do : une ouverture propre par page et une forme exclusive par page (accueil : plats sur l'anneau ; carte : menu en trois services ; maison : frise sur le fût ; infos : rosace des sept jours) ; une scène pleine page sur l'accueil. Don't : la charpente « héros 50/50 → liste à filets → photo/texte → numéro géant → pied en colonnes ».
- R3 Do : premier écran plein à 1440×900, titre en surimpression sur l'oculus. Don't : un vide de plus de 200 px dans une colonne.
- R4 Do : h1 de l'accueil ≥ 88 px, le plus gros du premier écran, « Épices & Nous » en texte. Don't : copier le logo en h1.
- R5 Do : photos classées (table ci-dessus), meilleure au plus grand emplacement, srcset jusqu'à la largeur native, affichage ≤ native ÷ 1,5. Don't : filet autour d'une photo, même héros sur deux pages.
- R6 Do : le premier écran de l'accueil montre une assiette en couleur (filet de biche, 11). Don't : objet vide ou photo floue en grand.
- R7 Do : stratégie photo assumée ; aucun picto primitif agrandi ; au plus 6 pictos de même gabarit.
- R8 Do : Urbanist (affiche, comme le logo) + Literata (lecture) ; corps ≥ 15 px ; 5 niveaux ; une seule échelle > 100 px par page, jamais identique d'une page à l'autre. Don't : prix plus grand que le nom du plat.
- R9 Do : brun totem, enduit et orange pastille tirés des photos (fichiers cités) ; 3 fonds au plus, 1 accent ; fonds alternés ; grain d'enduit comme matière ; changements de section dessinés (cercle qui chevauche, fût). Don't : filet systématique.
- R10 Do : entrée (iris), révélation (anneau), interaction signature (anneau qui tourne vers le plat survolé), transition avec élément partagé (oculus, titre), survols à 2 propriétés partout. Don't : mouvement sans `prefers-reduced-motion`.
- R11 Do : carte de 18 lignes + menu → grille régulière à 2 colonnes, navigation collante qui suit la lecture, 3 niveaux (menu vedette, signature avec photo, reste), rubriques insécables. Don't : column-count sur la carte entière.
- R12 Do : chaque prix de donnees.json sur la ligne de son plat.
- R13 Do : l'accueil nomme 3 plats et le menu à 52 €, posés sur l'anneau.
- R14 Do : aucune affirmation hors données ; pas de statut ouvert/fermé ; jour courant mis en évidence seulement à partir des horaires réels. Don't : « à confirmer », « source ».
- R15 Do : chaque fait développé à un seul endroit (horaires sur infos, résumés en une ligne au pied) ; formats fr-BE (12 h, 45,75 €). Don't : titres qui reformulent un plat.
- R16 Do : un bouton principal plein orange « Réserver une table » par écran ; numéro en très grand une seule fois (infos) ; logo réel dans l'en-tête sticky ; liens externes signalés (↗) ; plan stylisé sur infos ; Facebook mis en avant ; pied complet au-dessus du pied KYW inchangé.
- R17 Do : héros mobile composé à part (object-position, cercle recentré) ; marque, image et CTA dans 390×844.
- R18 Do : h1 des pages intérieures dans les 500 premiers pixels.
- R19 Do : og:* complet + og:image 1200×630 composée, favicon + apple-touch-icon, canonical, JSON-LD Restaurant, 404 de marque ; polices woff2 auto-hébergées ≤ 60 Ko, préchargées ; AVIF/WebP. Le build échoue si un élément manque (contrôle `verifier-livraison.mjs` sur dist/, code de sortie 1 si un élément manque).
- R20 Do : relecture visuelle composant par composant sur captures 1440 et 390, deux tours au plus.

## Outils D5

Retenus (4) :
- **O7 Plats signatures en affiche** : 3 plats réels à prix réels (biche 45,75 €, Saint-Jacques 25,50 €, ris de veau 45,75 €) posés sur l'anneau, en grand corps.
- **O6 Grille des tarifs** (adapté) : le menu 3 services à 52 € est le seul prix fixe ; il prend le bandeau orange de l'accueil, chiffre d'affiche.
- **O8 Horaires en image** : horaires irréguliers (midi et soir, samedi soir seul, deux jours fermés) → rosace des sept jours, jour courant allumé, sans statut ouvert/fermé.
- **O11 Une section par espace** : deux salles réellement photographiées (salle avant, verrière), traitées ensemble en diptyque décalé.

Écartés :
- O1 Nom en affiche bord à bord : le nom long avec esperluette casserait en mobile ; le nom reste dominant sans aller bord à bord.
- O2 Héros photo à fond perdu : photos 1840 px, trop étroites pour 1440 à ×1,5 ; le héros est l'oculus.
- O3 Photo pleine largeur à mi-accueil : même raison de résolution.
- O4 Bandeau de chiffres : pas 3 chiffres réels hors prix (note d'avis absente).
- O5 Note et distinctions en clair : Michelin et Gault&Millau dits en une phrase sur la page maison, pas de chiffre géant.
- O9 Contraste d'échelle des titres : redondant avec l'affiche unique par page (R8).
- O10 Pages intérieures en côte à côte : remplacé par le fût du totem.
- O12 Index de carte enrichi : carte courte (3 rubriques), une navigation collante simple suffit.
