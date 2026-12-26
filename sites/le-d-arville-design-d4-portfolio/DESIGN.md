---
version: alpha
name: Le D'Arville · la voile vermillon
description: Système du site D4 du D'Arville (Wierde). Vermillon de la voile de la terrasse, bleu de la banquette de la salle, fond clair de la toile.
colors:
  voile: "#D4240A"
  voile-vif: "#F21B02"
  banquette: "#2A3D5C"
  encre: "#1F2F4B"
  toile: "#F3F5F7"
  ciel: "#DCE8F3"
  blanc: "#FFFFFF"
  encre-douce: "#44526B"
typography:
  affiche:
    fontFamily: Archivo
    fontSize: 224px
    fontWeight: 800
    lineHeight: 0.86
    letterSpacing: -0.01em
    fontVariation: "'wdth' 62"
  titre:
    fontFamily: Archivo
    fontSize: 52px
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: -0.015em
    fontVariation: "'wdth' 75"
  sous-titre:
    fontFamily: Archivo
    fontSize: 26px
    fontWeight: 600
    lineHeight: 1.2
  plat-affiche:
    fontFamily: Archivo
    fontSize: 52px
    fontWeight: 700
    lineHeight: 1.05
    fontVariation: "'wdth' 70"
  prix-affiche:
    fontFamily: Archivo
    fontSize: 64px
    fontWeight: 800
    lineHeight: 1
    fontFeature: "'tnum' 1"
    fontVariation: "'wdth' 70"
  corps:
    fontFamily: Archivo
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.55
  plat:
    fontFamily: Archivo
    fontSize: 19px
    fontWeight: 600
    lineHeight: 1.3
  libelle:
    fontFamily: Archivo
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0.06em
rounded:
  none: 0px
  bouton: 2px
spacing:
  xs: 8px
  sm: 16px
  md: 24px
  lg: 48px
  xl: 96px
  xxl: 144px
  gouttiere: 24px
  marge: 48px
motion:
  survol:
    duration: 180ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  pression:
    duration: 160ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  voile:
    duration: 700ms
    delay: 80ms
    timingFunction: cubic-bezier(0.77, 0, 0.175, 1)
components:
  bouton-action:
    backgroundColor: "{colors.voile}"
    textColor: "{colors.blanc}"
    rounded: "{rounded.bouton}"
    padding: 16px
  bouton-entete:
    backgroundColor: "{colors.toile}"
    textColor: "{colors.voile}"
    rounded: "{rounded.bouton}"
    padding: 10px
  bande-appel:
    backgroundColor: "{colors.voile}"
    textColor: "{colors.blanc}"
  bande-plats:
    backgroundColor: "{colors.banquette}"
    textColor: "{colors.blanc}"
  pied:
    backgroundColor: "{colors.banquette}"
    textColor: "{colors.blanc}"
  grille-horaires:
    backgroundColor: "{colors.ciel}"
    textColor: "{colors.encre}"
---

# Le D'Arville · la voile vermillon

## Overview

Direction tirée d'un objet réel du lieu : **la voile d'ombrage triangulaire vermillon tendue au-dessus de la terrasse** (`photos/08-terrasse-table.jpg`, `photos/05-terrasse-voile-rouge.jpg`). Le site est un aplat vermillon tendu sur un fond clair et froid, coupé par une seule diagonale franche, avec le bleu profond de la banquette de la salle (`photos/10-salle-bleue.jpg`) pour les bandes sombres. Le nom du restaurant est composé en affiche, en grotesque condensée très grasse, bord à bord. Audit, directions rejetées, direction photo et plan de sections : `DIRECTION.md`.

### Implementation principles
- **Typographie** : Archivo seule (axe de largeur 62 à 125). Affiche : capitales, largeur 62, graisse 800. Titres : casse normale, largeur 75, graisse 700. Texte : largeur 100, graisse 400. Aucune serif, aucun italique de mise en valeur.
- **Couleur** : vermillon = action et une grande surface par page ; bleu banquette = bande des plats et pied ; toile = fond ; ciel = grille des horaires et menus ; encre bleu-noir pour le texte.
- **Espacement** : sections de 96 à 144 px à 1440 (64 à 96 px à 390) ; colonne de texte de 62 caractères au plus ; gouttière de 24 px.
- **Imagerie** : plats en couleur, cadres francs, aucun filtre ; un héros par page ; la diagonale de la voile coupe le coin du héros de l'accueil et le bord haut des bandes d'appel, nulle part ailleurs.
- **Hiérarchie** : le nom crie une seule fois ; une phrase par titre de section ; prix en chiffres tabulaires.

## Colors

Palette relevée sur les photos (médiane des pixels saturés, script hors dépôt) :
- **Voile** `#D4240A` : la voile de `photos/08-terrasse-table.jpg` relève #F21B02 et celle de `photos/05-terrasse-voile-rouge.jpg` #EE2903. Assombrie à #D4240A pour porter du blanc (5,18:1) et se lire sur la toile (4,74:1). Rôle : bouton d'action principal, bande d'appel, prix d'affiche des menus. Jamais décoratif ailleurs. `voile-vif` (#F21B02, la couleur relevée telle quelle) reste en référence : l'aplat triangulaire du héros prend le vermillon d'action, pour que le bouton reste l'élément le plus saturé du premier écran (S5).
- **Banquette** `#2A3D5C` : la banquette ondulée de `photos/10-salle-bleue.jpg` relève #314666, assombrie pour le blanc (10,9:1). Rôle : bande des plats signatures, cuisine, pied du restaurant. Seule couleur sombre du site, jamais deux sections sombres de suite.
- **Encre** `#1F2F4B` : texte courant, bleu-noir tiré de la banquette (12,3:1 sur la toile).
- **Toile** `#F3F5F7` : fond principal, blanc froid de la toile tendue (`photos/11-terrasse-toile-blanche.jpg`), L ≈ 96 %.
- **Ciel** `#DCE8F3` : bleu pâle du ciel au-dessus de la voile (`photos/08-terrasse-table.jpg`, relevé #81AED7, éclairci), L ≈ 91 %. Grille des horaires et menus.
- **Encre douce** `#44526B` : texte secondaire (7,5:1 sur la toile).

## Typography

Archivo (Google Fonts, variable `wdth` 62–125, `wght` 100–900), chargée par le CDN Google Fonts avec `display=swap` et `preconnect`. Choix (web-typography) : grotesque à hauteur d'x généreuse, lisible en texte courant à 18 px, et dont l'axe de largeur donne l'affiche condensée sans seconde famille. La largeur 62 tend les lettres comme la toile : c'est la seule « expression » typographique.

Échelle : corps 18 px (17 px à 390), plat 19 px, sous-titre 26 px (rapport 1,44), titre 52 px à 1440 et 36 px à 390 (rapport ≥ 2), affiche 224 px à 1440 (`clamp`) et ≈ 92 px à 390 sur deux lignes. Interligne du corps 1,55 ; mesure 62 caractères. Prix et horaires : `font-variant-numeric: tabular-nums`, `white-space: nowrap`.

## Layout

Grille de 12 colonnes, marges de 48 px à 1440 et 20 px à 390, contenu jusqu'à 1344 px. Le héros et les bandes vont bord à bord. Un seul conteneur de lecture (62 caractères) pour la prose.

## Elevation & Depth

Aucune ombre. La profondeur vient des aplats (toile, ciel, vermillon, bleu) et de la photo.

## Shapes

Angles vifs partout (photos, bandes, grilles). Rayon de 2 px sur les boutons seulement. Une seule forme signée : le triangle de la voile (coin coupé du héros, bord haut des bandes d'appel).

## Motion & Micro-interaction

Emil Kowalski : animer peu, vite, et seulement ce qui sert. Survols en 180 ms (`cubic-bezier(0.23, 1, 0.32, 1)`) : fond ou soulignement qui se tend depuis la gauche. Pression des boutons : `scale(0.97)` en 160 ms. Une seule animation d'entrée : la voile vermillon qui se tend sur le coin de la photo du héros (`clip-path`, 700 ms), état final rendu sans JS. `@view-transition { navigation: auto; }` entre les pages. Tout est neutralisé sous `prefers-reduced-motion: reduce`.

## Voice & Content Strategy

Phrases courtes, concrètes, au présent, tirées de `donnees.json`. Les titres de section sont des phrases avec un verbe ou une image du lieu. Ce qui manque est omis ou dit en formule client (« Prix affichés sur place », « heures de service à la réservation »). Aucune note de méthode visible.

## Components

- **Bouton d'action** : plein vermillon, texte blanc, icône téléphone quand l'action est un appel.
- **Bouton d'en-tête** « Réserver » : texte vermillon, filet vermillon, fond toile (le seul bouton plein du premier écran reste celui du héros).
- **Bande d'appel** : aplat vermillon pleine largeur, bord haut en diagonale de voile, téléphone en lien `tel:` et lien de réservation.
- **Grille des horaires** : 7 lignes × 2 services, fermé en bleu banquette, jour courant cerclé de vermillon (classe posée en JS).
- **Pied du restaurant** : fond banquette, adresse + itinéraire, horaires de la semaine, téléphone, bouton Réserver, Facebook, pages.

## Do's and Don'ts

### Socle D4 (17 règles, obligatoires)
- **S1 Titre du héros dominant** : le h1 de l'accueil (« Le D'Arville », composé en Archivo, jamais l'enseigne) est l'élément typographique le plus gros du premier écran, ≥ 88 px à 1440, ≥ 80 % de la largeur ou 3 lignes au plus à 390 ; le paragraphe qui suit fait 2 lignes au plus ; aucune boîte décorative plus haute que lui au-dessus de la ligne de flottaison.
- **S2 Palette tirée du lieu** : vermillon de la voile (`08-terrasse-table.jpg`) et bleu de la banquette (`10-salle-bleue.jpg`) sont l'accent et le fond d'au moins un bandeau plein. Pas de noir, blanc ou crème neutre par défaut.
- **S3 Fonds qui alternent** : l'accueil change de fond au moins 3 fois ; le vermillon couvre au moins une grande surface par page en plus des boutons ; au moins 2 sections claires (L ≥ 90 %) et une sombre.
- **S4 La nourriture d'abord** : le premier écran de l'accueil montre une assiette pleine en couleur (`02-plat-assiette-noire.jpg`) ; jamais d'assiette, verre ou salle vide en image principale ; aucun vignettage, flou ni désaturation sur les plats.
- **S5 Bouton d'action principal plein** : « Réserver une table » plein vermillon, l'élément le plus saturé du premier écran ; icône téléphone sur les boutons d'appel.
- **S6 En-tête** : sticky ; nom « LE D'ARVILLE » en texte HTML, capitales ≥ 13 px ; à 390, une ligne de 64 px au plus, bouton Réserver hors du menu replié.
- **S7 Premier écran mobile** : à 390 × 844, h1, bouton d'action et photo bord à bord visibles sans défiler ; rien de décoratif avant le h1.
- **S8 Tous les prix connus** : chaque prix de `donnees.json` est affiché sur la ligne de son plat ; « Prix affichés sur place » pour les desserts seulement.
- **S9 Carte dense, régulière et lisible** : une seule grille de plats, 2 colonnes à ≥ 1024 px, chaque plat avec sa description, noms en police proportionnelle, même format pour toutes les rubriques.
- **S10 Navigation de carte** : 5 rubriques → barre de rubriques sticky, visible à 1440 et 390 après défilement, rubrique en cours marquée (IntersectionObserver).
- **S11 Plats nommés sur l'accueil** : au moins 3 plats réels avec leur prix (homard, sole, lièvre, chariot de fromages).
- **S12 Horaires lisibles et jour courant** : grille de 7 jours sur la page infos et dans le pied ; jour courant mis en évidence par une classe posée en JS ; jours fermés visibles ; tout lisible sans JS.
- **S13 Fin de page d'appel** : chaque page finit, avant le pied, par une bande vermillon avec le téléphone en `tel:` et le lien de réservation.
- **S14 Pied du restaurant complet** : adresse + itinéraire, horaires de la semaine, téléphone, bouton Réserver, Facebook, liens des pages, sur fond banquette, au-dessus du pied KYW inchangé.
- **S15 Pages intérieures sans détour** : à 1440 × 900, le h1 de chaque page intérieure tient dans les 500 premiers pixels.
- **S16 Survols mesurables et transitions** : chaque lien et bouton change au survol (fond, transform ou `::after`) en 150 à 300 ms ; `@view-transition { navigation: auto; }` ; tout neutralisé sous `prefers-reduced-motion`.
- **S17 Titres qui parlent** : titres de section en phrases courtes propres au lieu, avec un verbe ou une image concrète ; pas d'étiquette seule, pas de triade, pas de slogan creux, pas de « pas X, mais Y » ; rien d'inventé.

### Do
- Garder le vermillon pour l'action et la bande d'appel.
- Recadrer chaque photo sur son sujet par `object-position`.
- Dire en formule client ce qui manque (heures, prix des desserts).

### Don't
- Pas de cartes à ombre, pas de numérotation 01/02, pas de sur-titres en capitales espacées en série.
- Pas de note en chiffre géant, pas de statut ouvert/fermé (heures inconnues).
- Pas de diagonale ailleurs qu'au héros de l'accueil et aux bandes d'appel.
- Ne pas styler le pied KYW dans la feuille du site.

## Outils D4

Retenus (6) :
- **O1 Nom en affiche** : nom court (« Le D'Arville », 12 signes) et direction typographique (la toile tendue = capitales condensées) ; h1 bord à bord à ≥ 85 % de la largeur à 1440.
- **O5 Note et distinctions en clair** : `donnees.json` donne Gault&Millau 15/20 et Tripadvisor 4,5/5 sur 545 avis ; une ligne en 15 px graisse 600 dans le premier écran, chaque chiffre avec son étiquette.
- **O6 Grille complète des tarifs** : deux menus à prix fixe (73 € et 90 €, accords 40 € et 50 €) et un menu enfant (28 €) ; tableau comparatif sur l'accueil, prix en chiffres d'affiche vermillon.
- **O7 Plats signatures en affiche** : `specialites` nomme le homard du vivier, la sole meunière, le lièvre en deux préparations et le chariot de fromages, tous avec un prix ; liste typographique en grand corps sur la bande bleue.
- **O8 Horaires en image** : service irrégulier (jeudi soir, vendredi et samedi midi et soir, dimanche midi) ; grille jours × services, fermé en bleu, aujourd'hui cerclé. Pas de statut ouvert/fermé : les heures ne sont pas connues.
- **O11 Une section par espace** : le domaine a trois espaces bien photographiés (salle bleue `10`, terrasse sous la voile `05`, terrasse sous la toile blanche face à la campagne `11`) ; une section par espace sur la page maison.

Écartés :
- **O2 Héros photo à fond perdu** : le socle impose un plat dans le premier écran et l'affiche du nom occupe la largeur ; aucune photo de façade du restaurant assez large (l'entrée `16` fait 1024 px).
- **O3 Photo pleine largeur à mi-accueil** : la voile `08` porte la section du domaine en spread asymétrique (7 colonnes sur 12), pas en bande de 100 vw ; une bande de plus juste après la bande bleue des plats alourdirait l'accueil.
- **O4 Bandeau de chiffres réels** : les chiffres disponibles (15/20, 4,5/5, 5 hectares) sont déjà dits par O5 et l'histoire ; un bandeau ferait la rangée de chiffres que l'anti-slop signale.
- **O9 Contraste d'échelle des titres** : l'affiche du nom porte déjà le contraste d'échelle ; des titres à 80 px lui feraient concurrence.
- **O10 Pages intérieures en côte à côte** : utile seulement pour l'infos (entrée `16`) ; la maison ouvre sur la bande large de l'étang, plus juste pour un domaine de 5 hectares.
- **O12 Index de carte enrichi** : 5 rubriques et 15 plats ; une barre de rubriques suffit, un index latéral serait de la décoration.
- **O13 Variantes de la bande d'appel** : chaque page a sa phrase d'appel, mais le numéro reste en taille de bouton ; en chiffres d'affiche à 64 px il doublerait les prix d'affiche des menus.
