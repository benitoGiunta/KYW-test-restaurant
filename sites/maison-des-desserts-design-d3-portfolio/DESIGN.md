---
version: alpha
name: Maison des Desserts, l'étiquette piquée
description: Système visuel tiré de l'étiquette blanche piquée dans chaque pâtisserie de la maison (logotype noir en escalier), posée sur le noir mat des photos de plateau.
colors:
  primary: "#16181A"
  plateau: "#1D2022"
  plateau-2: "#272B2E"
  etiquette: "#F5F5F2"
  blanc: "#FFFFFF"
  encre: "#16181A"
  encre-douce: "#5A5F63"
  craie: "#A7ACAF"
  filet: "#D5D6D2"
  filet-nuit: "#3A3F42"
  enseigne: "#1C7049"
  enseigne-nuit: "#3FB27F"
typography:
  display:
    fontFamily: Jost
    fontSize: 88px
    fontWeight: 500
    lineHeight: 0.95
    letterSpacing: -0.025em
  h1:
    fontFamily: Jost
    fontSize: 64px
    fontWeight: 500
    lineHeight: 1
    letterSpacing: -0.02em
  h2:
    fontFamily: Jost
    fontSize: 44px
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: -0.015em
  h3:
    fontFamily: Jost
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.005em
  body-lg:
    fontFamily: Source Serif 4
    fontSize: 21px
    fontWeight: 400
    lineHeight: 1.5
  body-md:
    fontFamily: Source Serif 4
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.6
  plat:
    fontFamily: Jost
    fontSize: 18px
    fontWeight: 500
    lineHeight: 1.3
  plat-detail:
    fontFamily: Source Serif 4
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.45
  prix:
    fontFamily: Jost
    fontSize: 17px
    fontWeight: 500
    lineHeight: 1.3
    fontFeature: '"tnum" 1'
  label-md:
    fontFamily: Jost
    fontSize: 15px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: 0.01em
rounded:
  none: 0px
  etiquette: 2px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  2xl: 64px
  3xl: 104px
  4xl: 160px
  marge: 24px
  marge-lg: 56px
  colonne-texte: 34em
motion:
  etiquette-pose:
    duration: 700ms
    delay: 120ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  etat:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  page:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
components:
  etiquette:
    backgroundColor: "{colors.etiquette}"
    textColor: "{colors.encre}"
    rounded: "{rounded.etiquette}"
    padding: 32px
  ardoise:
    backgroundColor: "{colors.plateau}"
    textColor: "{colors.etiquette}"
    rounded: "{rounded.none}"
    padding: 64px
  ligne-carte:
    textColor: "{colors.encre}"
    typography: "{typography.plat}"
    padding: 12px
  bouton:
    backgroundColor: "{colors.encre}"
    textColor: "{colors.etiquette}"
    rounded: "{rounded.none}"
    padding: 14px
  bouton-hover:
    backgroundColor: "{colors.enseigne}"
    textColor: "{colors.blanc}"
  lien:
    textColor: "{colors.enseigne}"
  lien-nuit:
    textColor: "{colors.enseigne-nuit}"
  detail-plat:
    textColor: "{colors.encre-douce}"
  detail-ardoise:
    textColor: "{colors.craie}"
  filet-carte:
    backgroundColor: "{colors.filet}"
  filet-ardoise:
    backgroundColor: "{colors.filet-nuit}"
  reserve-image:
    backgroundColor: "{colors.plateau-2}"
---

# La Maison des Desserts : système D3

## Overview

### Principes d'implémentation (direction choisie : « L'étiquette piquée »)
Objet directeur : l'étiquette blanche piquée dans chaque pâtisserie, avec le logotype noir en escalier (`07-patisserie-entremets-chocolat.jpg`, aussi 08, 09 et 10 ; marque : `19-logo.png`). Audit, directions et choix : `@DIRECTION.md`.

- **Typographie** : les titres reprennent la composition en escalier de l'étiquette (un mot court, puis un mot long décalé). Jost (géométrique, parente de la ligne « E. de HUCORNE ») pour les titres, les noms de plats et les prix ; Source Serif 4 pour le texte et les descriptions. **Aucun italique, aucun sur-titre en capitales.** Le nom de la maison n'est jamais recomposé en police : c'est toujours le logo réel, imprimé en noir.
- **Couleur** : deux sols seulement, le noir de plateau (prélevé dans 07) et le blanc d'étiquette (blanc froid, jamais crème). Encre noire. Un seul accent, le vert de l'enseigne de la rue (02), réservé aux liens, au focus.
- **Espacement** : contraste entre le cartel serré (lignes de carte à 12 px) et l'aplat généreux autour des photos (104 à 160 px). Pas de padding uniforme de section : chaque section a l'espacement de sa forme.
- **Imagerie** : produits de la maison sur plateau noir (la photo se fond dans la page), la maison en bandes larges. Un héros par page. Aucune photo de banque d'images ; là où la photo manque, le substitut est l'étiquette typographique sur noir de plateau.
- **Hiérarchie** : l'étiquette porte toujours l'information principale de l'écran (nom de la page, ou heure et adresse). Une seule étiquette inclinée par écran. Le texte ne se pose jamais directement sur une photo : il est sur l'étiquette, qui est opaque, ou à côté de la photo.

Ton : maison de quartier tenue par la même famille depuis trois générations, précise et sans emphase.

## Colors
- `primary` #16181A : alias de `encre`, couleur primaire du système (texte, boutons).
- `plateau` #1D2022 : sol des sections d'apparat (héros d'accueil, ardoise de la carte, cartels du comptoir). Prélevé dans le fond de 07, pour que la photo s'y fonde.
- `etiquette` #F5F5F2 : sol principal et carton des étiquettes. Blanc froid, pas crème (garde-fou anti « restaurant chic »).
- `encre` #16181A sur étiquette : 16,3:1. `encre-douce` #5A5F63 : 5,9:1 (descriptions, mentions).
- `craie` #A7ACAF sur plateau : 7,2:1 (descriptions sur l'ardoise).
- `enseigne` #1C7049 sur étiquette : 5,6:1 (liens, focus). `enseigne-nuit` #3FB27F sur plateau : 6,2:1.
- Interdits : or, crème, dégradés, rouge (le rouge du glaçage de 08 reste dans la photo).

## Typography
Échelle à rapport 1,333 à partir d'un texte de 18 px (21 px pour le chapeau). Les tailles de titre sont fluides en CSS (`clamp`), les valeurs ci-dessus sont celles de 1440 px. À 390 px : `display` 52 px, `h1` 44 px, `h2` 32 px.
- Mesure du texte : 34em maximum (environ 65 caractères).
- Prix en chiffres tabulaires, alignés à droite, reliés au nom par un filet pointillé fin (registre de carte imprimée).
- `text-wrap: balance` sur les titres, `pretty` sur les paragraphes.
- Polices auto-hébergées (WOFF2 latin, variables, 149 Ko au total), `font-display: swap`, Jost préchargée.

## Layout
- Grille de 12 colonnes, marge latérale `marge` (24 px) en mobile et `marge-lg` (56 px) en bureau. Contenu maximal de 1328 px, mais les bandes photo et les ardoises vont à fond perdu.
- Pas de conteneur unique : chaque motif de section (voir `@PLAN-SECTIONS.md`) a sa propre géométrie (registre à deux colonnes, colonnes de journal, diptyque, frise).
- Points de rupture : 760 px (passage à deux colonnes) et 1100 px (grilles complètes).

## Elevation & Depth
Aucune ombre portée de carte. La seule profondeur vient de l'étiquette : une ombre courte et nette (`0 1px 0 rgba(0,0,0,.25), 0 12px 24px -12px rgba(0,0,0,.45)`) qui la décolle du plateau, comme le carton piqué au-dessus du gâteau.

## Shapes
Angles vifs partout (`none`). L'étiquette seule a 2 px d'arrondi, comme un carton découpé. Inclinaison de l'étiquette : −4° en bureau, −2° en mobile ; une seule étiquette inclinée par écran.

## Motion & Micro-interaction
- `etiquette-pose` : à l'arrivée, l'étiquette se pose (rotation de −9° à −4° et translation de 10 px, sans opacité). Uniquement sous `prefers-reduced-motion: no-preference` ; sinon elle est déjà posée.
- `etat` : survol et focus des liens (soulignement qui s'épaissit, couleur), boutons (fond encre vers vert enseigne), `:active` à `scale(.98)`.
- `page` : transition de vue entre pages (`@view-transition`), l'étiquette garde son nom de transition et se déplace d'une page à l'autre ; désactivée en mouvement réduit.
- Aucun contenu en opacité nulle au départ, aucun compteur animé, aucun défilement piloté.

## Voice & Content Strategy
- Faits tirés uniquement de `donnees.json`. Ce qui manque est omis ou dit au client (« Prix affichés sur place »).
- Phrases courtes, au présent, vouvoiement. Pas de superlatifs, pas de méthode visible.
- Réservation : téléphone 081 22 74 51, info@mddnam.be, boutique en ligne ; aucun outil de réservation inventé.

## Components
- **Étiquette** (`etiquette`) : carton blanc, logo noir ou titre de page en escalier, ombre courte, inclinée. Sert de titre de page et de substitut graphique là où la photo manque.
- **Ardoise** (`ardoise`) : bande pleine largeur sur noir de plateau, texte craie ; réservée aux suggestions du moment.
- **Ligne de carte** (`ligne-carte`) : nom (Jost 500) · filet pointillé · prix (tabulaire), description en serif dessous.
- **Cartel** : étiquette non inclinée pour un produit du comptoir (nom, format, prix).
- **Bouton** (`bouton`) : rectangle encre, texte blanc d'étiquette, sans arrondi ; au survol, vert enseigne.

## Do's and Don'ts
- Faire : laisser la photo 07 se fondre dans le noir de plateau, sans cadre.
- Faire : imprimer le logo réel en noir (filtre) sur l'étiquette, comme sur le produit.
- Ne pas faire : recomposer le nom en police d'affichage, utiliser l'italique, mettre des sur-titres en capitales, numéroter les sections.
- Ne pas faire : poser du texte sur une photo sans l'étiquette opaque, agrandir une photo au-delà de sa largeur native divisée par 1,2.
- Ne pas faire : aligner trois cartes identiques, sauf pour des produits réellement répétés (cartels du comptoir, pains).

## Imagery
Direction photo (skill `design-imagery-photography`), inventaire : `@PHOTOS.md`.
- **Sujet** : les produits de la maison, isolés sur plateau ; la maison (façades, salons) en bandes. Aucune présence humaine (le fonds n'en contient pas).
- **Température** : neutre à chaude, normalisée par le traitement commun ; pas de virage.
- **Contraste** : moyen-fort ; les noirs des plateaux restent profonds.
- **Ratios** (trois) : `1:1` pour les assiettes et produits, et les héros de bande en mobile ; `3:4` pour les portraits (salons, pains, dôme) ; `21:9` pour les bandes (héros de la carte, du comptoir, de la maison, des infos) en bureau.
- **Traitement commun** : `filter: saturate(.92) contrast(1.04)` sur toutes les photos, fond de réserve `plateau-2` pendant le chargement, aucun grain ni duotone. Voile sous texte : aucun, car le texte ne touche jamais la photo (il est sur l'étiquette opaque).
- **Héros** : un par page, `loading="eager"` et `fetchpriority="high"`, jamais la même photo sur deux héros.
- **Substitut** : étiquette typographique sur noir de plateau (chocolaterie, commandes), jamais de faux dessin.
