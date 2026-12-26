---
name: Les Terrasses de Crupet · Le comptoir vert
colors:
  primary: "#B2421C"
  on-primary: "#FFFFFF"
  primary-hover: "#8C3110"
  comptoir: "#285052"
  on-comptoir: "#EFF3F0"
  joint: "#1B2B2D"
  on-joint: "#EFF3F0"
  cuivre-clair: "#F5B994"
  celadon: "#EFF3F0"
  blanc: "#FFFFFF"
  encre: "#1B2B2D"
  encre-douce: "#3A4F4C"
typography:
  display:
    fontFamily: Jost
    fontSize: 112px
    fontWeight: "500"
    lineHeight: 0.95
    letterSpacing: -0.035em
  headline-lg:
    fontFamily: Jost
    fontSize: 56px
    fontWeight: "500"
    lineHeight: 1.05
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Jost
    fontSize: 30px
    fontWeight: "500"
    lineHeight: 1.15
  dish-xl:
    fontFamily: Jost
    fontSize: 52px
    fontWeight: "400"
    lineHeight: 1.05
    letterSpacing: -0.015em
  body-lg:
    fontFamily: Public Sans
    fontSize: 19px
    fontWeight: "400"
    lineHeight: 1.6
  body-md:
    fontFamily: Public Sans
    fontSize: 17px
    fontWeight: "400"
    lineHeight: 1.55
  label-md:
    fontFamily: Public Sans
    fontSize: 15px
    fontWeight: "600"
    lineHeight: 1.3
    letterSpacing: 0.08em
  brand-header:
    fontFamily: Jost
    fontSize: 15px
    fontWeight: "600"
    lineHeight: 1
    letterSpacing: 0.12em
rounded:
  none: 0px
  sm: 2px
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 48px
  xl: 96px
  xxl: 144px
  gutter: 24px
  margin: 6vw
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.sm}"
    padding: 16px
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.on-primary}"
  band-comptoir:
    backgroundColor: "{colors.comptoir}"
    textColor: "{colors.on-comptoir}"
  band-joint:
    backgroundColor: "{colors.joint}"
    textColor: "{colors.on-joint}"
  band-joint-price:
    backgroundColor: "{colors.joint}"
    textColor: "{colors.cuivre-clair}"
  band-appel:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
  section-lecture:
    backgroundColor: "{colors.celadon}"
    textColor: "{colors.encre}"
  section-lecture-douce:
    backgroundColor: "{colors.celadon}"
    textColor: "{colors.encre-douce}"
  section-blanche:
    backgroundColor: "{colors.blanc}"
    textColor: "{colors.encre}"
---

# DESIGN.md · Les Terrasses de Crupet (D4, « Le comptoir vert »)

## Overview

Implementation principles (website-art-direction, direction 1 retenue, voir DIRECTION.md) :
- **Objet directeur** : le comptoir du bar en carreaux hexagonaux émaillés vert canard (`photos/10-bar-carrelage-vert.jpg`), avec le velours cuivre des fauteuils (`photos/09-tables-fauteuils-orange.jpg`).
- **Typographie** : Jost pour le nom et les titres (parente des capitales géométriques du logo `00-logo.png`), Public Sans pour lire. Le nom est en affiche sur l'accueil.
- **Couleur** : aplats vert comptoir et vert joint ; cuivre fauteuil pour l'action seulement ; céladon clair pour lire.
- **Espacement** : sections de 96 à 144 px à 1440, de 64 à 88 px à 390. Marge latérale 6 vw.
- **Imagerie** : les plats d'abord, saturés, à angles droits, jamais sous un texte.
- **Hiérarchie** : un seul élément très gros par écran ; prix toujours sur la ligne du plat.

Références d'exécution (Refero, références embarquées, MCP absent) : affiches typographiques de cafés et brasseries européens (nom composé bord à bord, une seule graisse), cartes de brasserie en grille nom-prix à filets fins, bandes d'appel en aplat avec numéro en grand. Rien n'est copié : seul le principe « nom en affiche + aplat de couleur du lieu » est retenu.

## Colors

Palette relevée sur les photos (histogramme ImageMagick, 6 couleurs) :
- **comptoir #285052** : émail des carreaux hexagonaux, `photos/10-bar-carrelage-vert.jpg` (zone du comptoir). Fond des bandeaux pleins (héros, pied, intro carte).
- **joint #1B2B2D** : ombre des joints et du meuble du bar, même photo. Une seule couleur sombre de fond.
- **primary #B2421C** (cuivre fauteuil) : velours des fauteuils, `photos/09-tables-fauteuils-orange.jpg`. Boutons d'action et bande d'appel, rien d'autre. Survol #8C3110.
- **cuivre-clair #F5B994** : prix sur fond joint (contraste ≥ 7:1).
- **celadon #EFF3F0** : reflets clairs de l'émail ; fond de lecture (L ≈ 95 %). Pas de crème.
- **encre #1B2B2D**, **encre-douce #3A4F4C** : texte sur clair (AA vérifié).

## Typography

- Jost 400–700 (variable, auto-hébergée, latin) : display 112 px à 1440 (clamp 7.5 vw), titres de section 56 px, plats signatures 52 px.
- Public Sans 400–700 : corps 17–19 px, interligne 1,55–1,6, mesure ≤ 68 ch. Chiffres tabulaires pour prix et horaires, `white-space: nowrap`.
- Capitales espacées : en-tête (nom du restaurant) et au plus deux étiquettes par page.
- `text-wrap: balance` sur les titres, `pretty` sur les paragraphes.

## Layout

Grille 12 colonnes, marge 6 vw, gouttière 24 px. Conteneur plein, pas de boîte centrée de 1 200 px : les aplats vont bord à bord. Carte : index collant 240 px + grille de plats 2 colonnes à ≥ 1024 px, 1 colonne en dessous, index en bande défilante collante à 390.

## Elevation & Depth

Aucune ombre de carte. La profondeur vient des aplats de couleur. L'en-tête prend un filet bas quand il colle.

## Shapes

Angles droits partout (photos, panneaux). Rayon 2 px sur les boutons seulement. Seule forme ornementale : l'hexagone du carreau (repère de rubrique sur la carte et sur l'index).

## Motion & Micro-interaction

Emil Kowalski : `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`. Survols 180–240 ms (fond du bouton, soulignement `::after` en scaleX des liens de navigation, épaisseur de soulignement des liens de texte). `:active` scale(0.97) sur les boutons. Transition de page `@view-transition { navigation: auto; }`. Aucune apparition au défilement : tout le contenu est visible sans JS. Tout est neutralisé sous `prefers-reduced-motion`.

## Voice & Content Strategy

Tutoiement exclu, vouvoiement simple. Phrases courtes, concrètes, tirées de `donnees.json` : noms de plats, prix, horaires, lieux (salle, bar, terrasse, chalet d'hiver). Rien d'inventé : pas d'histoire, pas de chef, pas d'avis, pas de note. Aucune note de méthode visible. Mention unique « Maquette KYW, certaines données sont illustratives » dans le pied KYW.

## Components

Bouton plein cuivre (Réserver une table, Zenchef ; Appeler avec icône téléphone), en-tête collant (médaillon du logo + nom en capitales HTML + Réserver), bande d'appel cuivre (phrase propre à chaque page + numéro en affiche), tableau des horaires 7 jours (jour courant marqué en JS), pied du restaurant sur vert comptoir puis pied KYW inchangé.

## Do's and Don'ts

Socle D4 (17 règles, à tenir sur chaque page) :
- S1 Do : le h1 de l'accueil (« Les Terrasses de Crupet ») est l'élément typographique le plus gros du premier écran, ≥ 88 px à 1440, ≥ 80 % de la largeur à 390 ou 3 lignes au plus ; le paragraphe qui suit tient en 2 lignes. Don't : aucune image ou chiffre décoratif plus haut que lui, jamais une copie du logo.
- S2 Do : accent cuivre et fond vert comptoir tirés de `10-bar-carrelage-vert.jpg` et `09-tables-fauteuils-orange.jpg`, au moins un bandeau plein vert. Don't : noir, blanc ou crème neutre par défaut.
- S3 Do : l'accueil change de fond au moins 3 fois (vert, céladon, joint, céladon, cuivre, vert) ; une grande surface d'accent par page (bande d'appel cuivre) ; au moins 2 sections claires L ≥ 90 %.
- S4 Do : le premier écran de l'accueil montre un plat plein en couleur (tartare, `13-plat-tartare.jpg`). Don't : pas de salle, verre ou assiette vide en image principale, pas de flou ni de désaturation sur les plats.
- S5 Do : bouton principal « Réserver une table » plein cuivre, l'élément le plus saturé du premier écran ; « Appeler » porte l'icône téléphone.
- S6 Do : en-tête sticky, nom en capitales HTML ≥ 13 px ; à 390 une ligne ≤ 64 px avec Réserver hors du menu replié.
- S7 Do : à 390 × 844 sans défiler, h1 + bouton Réserver + photo bord à bord. Don't : aucun décor avant le h1.
- S8 Do : chaque prix de `donnees.json` affiché sur la ligne de son plat (48 plats + 3 menus + supplément du café gourmand).
- S9 Do : une seule grille de plats sur toute la carte, 2 colonnes à ≥ 1024 px, description sous le nom quand elle existe, noms en Public Sans. Don't : aucun changement de format entre rubriques.
- S10 Do : 10 rubriques → index de rubriques collant à 1440 et 390, rubrique en cours marquée par IntersectionObserver.
- S11 Do : l'accueil nomme 5 plats réels avec prix (spécialités de `donnees.json`).
- S12 Do : horaires en tableau 7 jours sur la page infos et dans le pied, jour courant marqué en JS, lisible sans JS.
- S13 Do : chaque page finit, avant le pied, par une bande cuivre avec le téléphone en `tel:` et le lien Zenchef.
- S14 Do : pied du restaurant sur vert comptoir : adresse + itinéraire, horaires de la semaine, téléphone, Réserver, Facebook et Instagram, liens des pages ; puis pied KYW inchangé.
- S15 Do : sur les pages intérieures, h1 dans les 500 premiers px à 1440 × 900. Don't : pas de photo pleine largeur avant le titre.
- S16 Do : chaque lien et bouton change au survol (fond, transform ou `::after`) en 150–300 ms ; `@view-transition { navigation: auto; }` ; tout neutralisé sous reduced-motion.
- S17 Do : titres de section en phrases courtes propres au lieu (verbe, image concrète ou adresse au visiteur). Don't : pas d'étiquette seule, pas de triade, pas de slogan creux, pas de « pas X, mais Y », rien d'inventé.

Garde-fous de direction :
- Don't : serif d'affichage, italique coloré, sur-titres numérotés « 01 · », rangées de 3 cartes, chiffres décoratifs, ombres de carte, filets partout.
- Don't : texte posé sur une photo ; photo affichée au-delà de largeur native / 1,2.
- Do : ratios 16:9 (héros de l'accueil), 4:3 et 3:4 seulement ; une photo au plus une fois par page.

## Outils D4

Retenus (5) :
- **O1 Nom en affiche** : « Les Terrasses de Crupet » est un nom propre fort, déjà composé en capitales géométriques sur l'enseigne et le logo ; en Jost 500 bord à bord (≥ 85 % de la largeur à 1440, ≥ 90 % à 390) il porte la direction typographique sans image décorative.
- **O7 Plats signatures en affiche** : `donnees.json` liste des spécialités réelles avec prix (carbonnade 24 €, vol-au-vent de Mamy 24 €, os à moelle et tartare 15 €, fondus d'abbaye 15 €, pavé de bœuf flambé 29 €) : liste typographique ≥ 48 px, une ligne par plat avec son prix (tient aussi S11).
- **O11 Une section par espace** : le lieu a quatre espaces photographiés et nommés dans les données (salle, bar, terrasse, chalet d'hiver où l'on peut aussi réserver) : page « La maison ».
- **O12 Index de carte enrichi** : 10 rubriques en deux familles (cuisine, bar) plus les menus à emporter ; index latéral regroupé, repère hexagonal tiré du carrelage (objet directeur).
- **O13 Variantes de la bande d'appel** : une phrase d'appel propre à chaque page, numéro 083 655 111 en chiffres d'affiche ≥ 64 px.

Écartés :
- O2 Héros photo à fond perdu : aucune photo assez large (1200 px natifs max, il en faudrait 1728 pour 1440).
- O3 Photo pleine largeur à mi-accueil : même raison de résolution.
- O4 Bandeau de chiffres réels : pas 3 faits chiffrés réels (aucune note, aucune année, aucune distinction dans les données).
- O5 Note et distinctions : aucune note ni distinction dans `donnees.json`.
- O6 Grille complète des tarifs : pas de buffet ni de formule fixe à l'année (les menus de fêtes sont saisonniers, ils vont sur la carte).
- O8 Horaires en image : horaires réguliers (12–14 h et 18–22 h tous les jours) ; le tableau de S12 suffit, pas de statut calculé faute de jours fériés dans les données.
- O9 Contraste d'échelle des titres : le nom en affiche (O1) et les plats en grand corps (O7) portent déjà l'échelle ; un troisième niveau géant ferait crier la page deux fois.
- O10 Pages intérieures côte à côte : utile, mais les photos portrait (675–800 px) ne peuvent aller jusqu'au bord droit à 1440 sans agrandissement ; les intros gardent une photo encadrée.
