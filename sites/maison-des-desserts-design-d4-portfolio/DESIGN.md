---
name: La Maison des Desserts · D4 « L'enseigne verte »
colors:
  primary: "#0b4a32"
  on-primary: "#eaf6ee"
  accent: "#5ccf97"
  on-accent: "#06301f"
  paper: "#f2f7f3"
  white: "#ffffff"
  ink: "#10261c"
  ink-muted: "#5c6b62"
  salon: "#262322"
  on-salon: "#eaf6ee"
  glaze: "#a8301f"
  rule: "#c9d9cf"
typography:
  display-affiche:
    fontFamily: Big Shoulders Display
    fontSize: 150px
    fontWeight: "800"
    lineHeight: 0.86
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Big Shoulders Display
    fontSize: 64px
    fontWeight: "800"
    lineHeight: 0.95
  headline-md:
    fontFamily: Big Shoulders Display
    fontSize: 40px
    fontWeight: "700"
    lineHeight: 1
  dish-affiche:
    fontFamily: Big Shoulders Display
    fontSize: 52px
    fontWeight: "700"
    lineHeight: 1
  body-lg:
    fontFamily: Source Sans 3
    fontSize: 20px
    fontWeight: "400"
    lineHeight: 1.5
  body-md:
    fontFamily: Source Sans 3
    fontSize: 17px
    fontWeight: "400"
    lineHeight: 1.55
  dish-name:
    fontFamily: Source Sans 3
    fontSize: 17px
    fontWeight: "600"
    lineHeight: 1.35
  label-md:
    fontFamily: Source Sans 3
    fontSize: 15px
    fontWeight: "600"
    lineHeight: 1.2
    letterSpacing: 0.04em
spacing:
  max-width: 1320px
  gutter: 24px
  margin-desktop: 56px
  margin-mobile: 20px
  xs: 6px
  sm: 12px
  md: 24px
  lg: 48px
  xl: 96px
  section: 128px
rounded:
  none: 0px
  sign: 14px
  photo: 6px
  full: 9999px
motion:
  state-change:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    padding: 16px 26px
  button-primary-hover:
    backgroundColor: "{colors.on-primary}"
    textColor: "{colors.primary}"
  band-enseigne:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
  band-appel:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
  band-salon:
    backgroundColor: "{colors.salon}"
    textColor: "{colors.on-salon}"
  page:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  sheet:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
  meta:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-muted}"
  price:
    backgroundColor: "{colors.white}"
    textColor: "{colors.glaze}"
  filet:
    backgroundColor: "{colors.rule}"
    textColor: "{colors.ink}"
---

# La Maison des Desserts · D4

## Overview

### Direction ancrée dans le lieu (website-art-direction)

**Cadre.** Site vitrine de 4 pages (accueil, carte, maison, infos) pour un salon de thé-pâtisserie-chocolaterie-boulangerie de la rue Haute Marcelle 17, quartier Saint-Loup, Namur. Public : Namurois et visiteurs du vieux Namur qui cherchent un goûter, un déjeuner ou une commande de fêtes. Décision : le parti pris visuel. Pas de réservation de table : l'action principale est l'appel (081 22 74 51), la seconde la boutique en ligne.

**Preuves et limites.** Faits : `donnees.json` seul. Matière visuelle : `photos/` (19 fichiers, dont 3 vignettes de banque d'images exclues : 16, 17, 18), `site-actuel/` (captures), `dossier.md`. Aucune note publique ni avis cité : rien de chiffré sur la réputation. Dates d'histoire incohérentes sur le site actuel : on ne garde que 1946 (chocolaterie, rue de Fer) et 1993 (salon de thé, rue Haute Marcelle), tels que `histoire` les donne.

**Audit (observations).** Le site actuel pose la vitrine de Noël en plein écran, voilée de brun, titre en didone blanc, or et crème : la réponse moyenne « pâtisserie chic ». La façade de jour (02) montre une **enseigne potence en tôle émaillée verte**, lettrage néon blanc « Pâtissier Chocolatier · La Maison des Desserts · Tea-Room », filet blanc en retrait du bord, coins arrondis. Les pâtisseries (07, 08, 09, 10) portent toutes une **étiquette blanche carrée piquée en biais** au logo noir. La salle (04) a un **mur à rayures verticales anthracite et gris**, un tableau dans un cadre doré, des appliques dorées.
**Hypothèses.** L'enseigne verte est le seul objet que l'on voit de la rue et qu'aucune autre pâtisserie namuroise n'a sous cette forme. Le vert est absent du site actuel : il le rendrait reconnaissable. Les photos de pâtisserie sur fond sombre (07, 08) sont les plus fortes et supportent un fond vert profond.

**Trois directions, chacune sur un objet réel.**
1. **L'enseigne verte** (objet : enseigne néon de la façade, `02-facade-jour.jpg`). Le site devient la plaque émaillée : bandeaux vert profond (le panneau), texte vert-blanc (le tube néon), filet clair en retrait de 10 px dans les grands aplats (le filet de l'enseigne), coins arrondis de 14 px. Nom en affiche, lettrage haut et serré façon enseigne de rue (Big Shoulders Display, dessinée d'après la signalétique urbaine). Bouton d'appel vert néon. Lisibilité de la carte : excellente (fond papier vert pâle, encre vert-noir).
2. **Le mur à rayures du salon** (objet : papier peint rayé et cadre doré, `04-salle-tableau-rayures.jpg`). Pages à colonnes rayées anthracite, photos dans des cadres dorés, appliques en accent or. Risque : sombre et or = le goût par défaut « restaurant chic » ; les rayures se transposent à n'importe quel salon. **Éliminée (transposable).**
3. **L'étiquette piquée** (objet : carte blanche au logo plantée dans chaque gâteau, `08-patisserie-entremets-rouge.jpg`). Chaque plat comme une étiquette carrée posée de biais. Risque : gimmick répété 142 fois, rotation qui gêne la lecture de la carte, et le logo serif renvoie au tic crème + serif. **Éliminée (lisibilité de la carte, tic serif).**

**Comparaison.** Singularité : 1 > 3 > 2. Faisabilité avec les photos : 1 (fonds sombres de 07/08 se posent sur le vert, façade 02 assez large pour une bande pleine largeur) ; 3 demande des détourages qu'on n'a pas. Lisibilité de la carte : 1 et 2 bonnes, 3 faible. **Choix : direction 1, l'enseigne verte.** L'étiquette blanche survit comme détail unique : le prix d'appel de la grande liste des signatures.

**Refero (exécution seulement, références embarquées, sans MCP).** Lu : `typography.md`, `color.md`, `anti-ai-slop.md`. Retenu pour l'exécution : une seule face d'affichage aux traits nets plutôt qu'une serif décorative ; pas d'italique coloré ; un détail mémorable (le filet d'enseigne en retrait) ; `text-wrap: balance` sur les titres.

### Implementation principles
- **Typographie** : Big Shoulders Display 700–800 pour le nom, les titres et la liste d'affiche ; Source Sans 3 pour tout le reste (corps 17–20 px). Jamais d'italique décoratif, jamais de mot isolé changé de couleur.
- **Couleur** : vert enseigne (#0b4a32) en grands aplats ; vert néon (#5ccf97) pour l'action ; papier vert pâle (#f2f7f3) et blanc pour lire ; anthracite du salon (#262322) pour une section ; rouge glaçage (#a8301f) pour les prix seulement.
- **Espacement** : sections de 96 à 128 px, grille 12 colonnes à 1320 px max, marges 56 px / 20 px.
- **Imagerie** : nourriture en couleur, sans filtre ni voile ; coins 6 px ; la façade en bande pleine largeur une seule fois.
- **Hiérarchie** : le nom domine l'accueil ; ensuite les plats nommés ; ensuite les horaires et le téléphone.

### Direction photo (design-imagery-photography)
Inventaire (`largeur native / 1,2` = largeur d'affichage max) : 01 vitrine Noël 1600 → 1333 ; 02 façade 2000 → 1667 ; 03/04/05 salles 1500×2000 → 1250 ; 06/07/08 pâtisseries 2000² → 1667 ; 09 dôme 640 → 533 ; 10 entremets doré 1013 → 844 ; 11–14 pains 1500×2000 → 1250 ; 15 mie 2000 → 1667. Exclues : 16, 17, 18 (banque d'images), 19 (logo bitmap, remplacé par le nom en texte).
- **DA photo** : sujet = la pièce seule, cadrée serré ; température chaude ; contraste fort (fonds sombres 07/08, fonds clairs 06/11–14) ; pas de personne. Pas de vignettage ni de désaturation.
- **Ratios** : 4:5 (pièces et pains, portrait), 3:4 (salles), 3:2 (héros de l'accueil, vitrine, mie), 21:9 (bande façade à ≥ 760 px, 3:2 en dessous).
- **Traitement commun** : aucun filtre ; coin 6 px ; fond de réserve = couleur moyenne de la photo (évite le flash).
- **Affectation (un héros par page)** : accueil héros 08 (entremets rouge, 4:5) ; accueil supports 07, 11, 02 (bande 21:9), 03. Carte héros 06 (millefeuille, petit, à côté du h1). Maison héros 04 (salle rayée), supports 05, 15, 10. Infos héros 01 (vitrine), support 14. Aucune photo deux fois sur une page, aucune sur deux héros.
- **Substitut** sans photo : la plaque verte à filet clair (bande d'appel, pied).
- **Point focal** : 08 centre-bas (le gâteau) → `object-position: 50% 60%` ; 02 l'enseigne en haut à droite → `object-position: 70% 30%` à 390.

## Colors
Palette tirée du lieu (S2) : **vert enseigne** relevé sur `02-facade-jour.jpg` (panneau émaillé, ombre #069851 assombrie en #0b4a32 pour le contraste AA) et **vert néon** (lettres et halo du même fichier, #6ebd98 et #44a98b mesurés → #5ccf97). Rouge glaçage mesuré sur `08-patisserie-entremets-rouge.jpg` (#aa3124 → #a8301f). Anthracite des rayures de `04-salle-tableau-rayures.jpg` (#292626 → #262322).
Contrastes : on-primary/primary 9,27 ; on-accent/accent 7,47 ; ink/paper 14,72 ; glaze/paper 6,23 ; on-salon/salon 14,05 ; accent/primary 5,31.

## Typography
Big Shoulders Display (variable, Google Fonts) pour l'affiche ; Source Sans 3 (variable) pour le texte et la carte. Échelle : 17 → 20 → 28 → 40 → 64 → affiche `clamp(88px, 9.4vw, 150px)`. Mesure 45–70 caractères. Chiffres tabulaires pour les prix. Capitales seulement sur les étiquettes courtes (≤ 3 mots), jamais en sur-titre de section.

## Layout
Grille 12 colonnes, max 1320 px. Rythme de fonds de l'accueil : vert enseigne → papier → photo pleine largeur → anthracite salon → blanc → papier → néon (appel) → vert enseigne (pied).

## Elevation & Depth
Aucune ombre portée. La profondeur vient des aplats et du filet en retrait.

## Shapes
Coins 14 px pour les plaques (bandeaux à filet), 6 px pour les photos, pilule pour les boutons. Filet clair de 1,5 px en retrait de 10 px dans la plaque d'appel et le pied (l'enseigne).

## Motion & Micro-interaction
Emil : pas d'animation à l'arrivée sur la carte (outil lu souvent) ; survols courts (180 ms, ease-out fort) ; appui `scale(0.97)` ; soulignés qui se tracent (`::after` en `scaleX`) ; `@view-transition { navigation: auto; }` ; tout est coupé sous `prefers-reduced-motion`.

## Voice & Content Strategy
Phrases courtes, concrètes, au présent. Les titres nomment un objet ou un geste du lieu. Rien d'inventé : ce qui manque est omis. Aucune note de méthode visible.

## Components
Bouton principal (néon, icône téléphone), bouton secondaire (contour), plaque d'appel (néon + filet), ligne de carte (nom + description sur la même ligne + prix), grille horaires jours × services, index de carte.

## Do's and Don'ts

### Socle D4 (obligatoire)
- **S1** Do : h1 de l'accueil = « La Maison des Desserts », plus gros élément du premier écran, ≥ 88 px à 1440, ≥ 80 % de la largeur ou ≤ 3 lignes à 390 ; paragraphe suivant ≤ 2 lignes. Don't : chiffre ou décor plus grand que le h1.
- **S2** Do : vert enseigne et vert néon (fichier `02-facade-jour.jpg`) en accent et en fond d'au moins un bandeau plein. Don't : crème neutre ou noir par défaut.
- **S3** Do : l'accueil change de fond au moins 3 fois ; l'accent couvre une grande surface par page (bande d'appel) ; ≥ 2 sections claires.
- **S4** Do : une pâtisserie pleine, en couleur, dans le premier écran (08). Don't : salle vide, vitrine ou façade en image principale ; vignettage, flou, désaturation.
- **S5** Do : bouton « Appeler » plein en vert néon avec icône téléphone, élément le plus saturé du premier écran.
- **S6** Do : en-tête sticky, nom en texte HTML en capitales ≥ 13 px ; à 390, une ligne ≤ 64 px avec le bouton d'appel hors du menu.
- **S7** Do : à 390 × 844 sans défiler, le h1, le bouton d'appel et la photo bord à bord. Don't : décor avant le h1.
- **S8** Do : chaque prix de donnees.json sur la ligne de son plat. « Prix affichés sur place » seulement sans prix.
- **S9** Do : une seule grille de plats, 2 colonnes à ≥ 1024 px, description sur la ligne du nom (142 références), noms en Source Sans 3, même format pour toutes les rubriques.
- **S10** Do : index des rubriques sticky à 1440 et à 390, rubrique en cours marquée par IntersectionObserver.
- **S11** Do : l'accueil nomme au moins 5 plats réels avec leur prix.
- **S12** Do : horaires en grille de 7 jours sur la page infos et dans le pied, jour courant allumé en JS, jours fermés visibles.
- **S13** Do : chaque page finit par une bande d'appel vert néon avec `tel:` et la boutique en ligne.
- **S14** Do : pied du restaurant sur vert enseigne (adresse + itinéraire, horaires de la semaine, téléphone, bouton, réseaux, pages), puis pied KYW inchangé.
- **S15** Do : sur une page intérieure, le h1 tient dans les 500 premiers pixels à 1440 × 900.
- **S16** Do : chaque lien et bouton change au survol (fond, transform ou `::after`) en 150–300 ms ; `@view-transition` ; neutralisé sous reduced-motion.
- **S17** Do : titres de section = phrases propres au lieu (verbe, objet concret, ou adresse au visiteur). Don't : « La carte », « Nos valeurs », triades, slogans, « pas X, mais Y ».

### Garde-fous de la direction
- Don't : didone, or, crème, mot en italique coloré (le site actuel et le goût par défaut).
- Don't : sur-titres en capitales numérotés « 01 · », compteurs, cartes en rangée de 3, rectangles arrondis partout.
- Don't : statut « ouvert / fermé » calculé (les fermetures de fêtes ne sont pas dans les données).
- Do : le filet d'enseigne seulement sur la plaque d'appel et le pied, pas en motif partout.

## Outils D4
Retenus (6) :
- **O1 Nom en affiche** : le nom est ce qu'on lit sur l'enseigne de la rue ; « La Maison des Desserts » se compose en lettrage haut et serré sur toute la largeur du bandeau vert.
- **O3 Photo pleine largeur à mi-accueil** : la façade de jour 02 (2000 px, affichage ≤ 1667) montre l'enseigne verte qui fonde la direction ; légende d'une ligne avec l'adresse.
- **O7 Plats signatures en affiche** : 142 références, il faut en tirer 6 nommées en grand avec leur prix (avisance de Namur, crêpes Mikado, suprême chocolaté au biétrumé…).
- **O8 Horaires en image** : services décalés réels (petit déjeuner 8h30–10h30, cuisine 12h–15h et 11h30–17h30, desserts 9h–17h30) → grille jours × services. Sans statut ouvert/fermé (pas de fermetures exceptionnelles dans les données).
- **O12 Index de carte enrichi** : 13 rubriques regroupées en 4 familles (Au déjeuner, Les douceurs, À boire, À emporter) ; marqueur = petite plaque verte arrondie de l'enseigne.
- **O13 Variantes de la bande d'appel** : une phrase par page, le numéro 081 22 74 51 en chiffres d'affiche.

Écartés :
- **O2 Héros photo à fond perdu** : la façade est la meilleure photo large, mais S4 impose la nourriture d'abord ; la façade passe en O3.
- **O4 Bandeau de chiffres réels** : pas de note, pas de distinction ; les seules dates (1946, 1993) sont contestées par le site lui-même. Un bandeau serait décoratif.
- **O5 Note et distinctions** : aucune note publique dans les données.
- **O6 Grille complète des tarifs** : pas de buffet ni de prix fixe dominant (deux formules seulement).
- **O9 Contraste d'échelle des titres** : la direction est une enseigne, pas un magazine ; le nom en affiche suffit comme contraste.
- **O10 Pages intérieures côte à côte** : les salles sont en portrait 3:4 et n'apportent rien en pleine hauteur à côté du titre ; le h1 reste en haut.
- **O11 Une section par espace** : les trois photos de salle montrent la même pièce ; pas de terrasse ni de bar distincts.
