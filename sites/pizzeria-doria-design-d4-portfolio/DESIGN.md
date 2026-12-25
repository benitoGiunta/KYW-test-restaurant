---
version: alpha
name: Pizzeria Doria · la salle des coffres
description: Système du site D4 de la Pizzeria Doria, tiré de la salle des coffres de l'ancienne banque de Malonne.
colors:
  acier: "#EDEAE5"
  acier-blanc: "#F8F7F4"
  joint: "#B6ACA0"
  paroi: "#1E1D1B"
  paroi-texte: "#4A4643"
  mur: "#D87652"
  mur-ombre: "#A55439"
  mur-encre: "#8A3F25"
  logo-noir: "#000000"
  sur-mur: "#1E1D1B"
  sur-paroi: "#F8F7F4"
typography:
  affiche:
    fontFamily: Archivo
    fontSize: 220px
    fontWeight: 800
    lineHeight: 0.86
    letterSpacing: -0.01em
    fontVariation: "'wdth' 62"
  h1:
    fontFamily: Archivo
    fontSize: 96px
    fontWeight: 800
    lineHeight: 0.92
    fontVariation: "'wdth' 68"
  h2:
    fontFamily: Archivo
    fontSize: 52px
    fontWeight: 750
    lineHeight: 1
    fontVariation: "'wdth' 75"
  h3:
    fontFamily: Archivo
    fontSize: 24px
    fontWeight: 700
    lineHeight: 1.15
  plat-affiche:
    fontFamily: Archivo
    fontSize: 48px
    fontWeight: 700
    lineHeight: 1
    fontVariation: "'wdth' 80"
  corps:
    fontFamily: Archivo
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.55
  carte:
    fontFamily: Archivo
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.4
    fontFeature: "'tnum' 1"
  etiquette:
    fontFamily: Archivo
    fontSize: 15px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: 0.06em
rounded:
  none: 0px
  bouton: 2px
spacing:
  joint: 1px
  xs: 8px
  sm: 16px
  md: 24px
  lg: 48px
  xl: 96px
  xxl: 144px
motion:
  survol:
    duration: 180ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  entree:
    duration: 260ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
components:
  button-primary:
    backgroundColor: "{colors.mur}"
    textColor: "{colors.sur-mur}"
    rounded: "{rounded.bouton}"
    padding: 16px
  button-primary-hover:
    backgroundColor: "{colors.mur-ombre}"
    textColor: "{colors.sur-paroi}"
  bandeau-mur:
    backgroundColor: "{colors.mur}"
    textColor: "{colors.sur-mur}"
  section-paroi:
    backgroundColor: "{colors.paroi}"
    textColor: "{colors.sur-paroi}"
  pied-restaurant:
    backgroundColor: "{colors.logo-noir}"
    textColor: "{colors.sur-paroi}"
  lien-texte:
    backgroundColor: "{colors.acier}"
    textColor: "{colors.mur-encre}"
---

# Pizzeria Doria · DESIGN.md (D4)

## Overview

**Implementation principles** (tirés de `DIRECTION.md`, direction « la salle des coffres », objet directeur : le mur de coffres en acier brossé, `photos/01-salle-des-coffres.jpg`).

- Typographie : Archivo à chasse variable. Nom et titres en capitales étroites, comme les plaques gravées des coffres ; texte et carte en chasse normale et casse normale ; chiffres tabulaires.
- Couleur : acier clair (fond), anthracite des parois, orangé du mur de la salle pour l'action et les bandeaux, noir du logo pour le pied du restaurant.
- Espacement : la grille de coffres. Modules rectangulaires à joints de 1 px couleur acier ; sections de 96 à 144 px.
- Imagerie : les deux assiettes réelles en couleur, cadre franc ; la salle en portrait à taille native ; aucune banque d'images.
- Hiérarchie : un seul niveau qui crie par écran.

Le site se range comme le mur de la salle des coffres : une grille régulière, des joints fins, des étiquettes. Rien n'est arrondi, rien ne flotte.

## Colors

Palette relevée sur deux photos du lieu (S2) :
- **Mur (#D87652)** et **mur à l'ombre (#A55439)** : enduit orange de la salle, relevé sur `photos/04-decor-bouchons.jpg` (zone éclairée en bas à droite, zone d'ombre à gauche). Bouton principal, bandeau des horaires, bande d'appel.
- **Joint (#B6ACA0)** et **acier (#EDEAE5)** : acier brossé des coffres, relevé sur `photos/01-salle-des-coffres.jpg` (paroi gauche), éclairci pour le fond (L ≈ 93 %).
- **Paroi (#1E1D1B)** : anthracite des montants et des chaises de la salle. Texte et section sombre.
- **Logo noir (#000000)** : fond du logo réel `photos/05-logo-doria.png`, réservé au pied du restaurant.
- **Mur encre (#8A3F25)** : liens de texte sur fond acier (contraste AA).

Texte sur mur : paroi (contraste 5,5:1). Texte sur paroi : acier blanc.

## Typography

Une seule famille, Archivo (Google Fonts, axes wdth 62–125 et wght 100–900). Échelle : corps 18 px (16 px sur la carte), h3 24 px (×1,33), h2 52 px (×2,9), h1 96 px, affiche du nom 220 px à 1440 (bord à bord). Mesure du texte 60 à 70 caractères. `text-wrap: balance` sur les titres, `pretty` sur les paragraphes. Capitales seulement pour le nom, les titres et les étiquettes de moins de 4 mots.

## Layout

Conteneur de 1320 px, gouttière 24 px. Carte en une seule grille de 2 colonnes dès 1024 px, avec index collant à gauche. Sections de 96 à 144 px. Mobile : une colonne, index de carte en barre horizontale collante sous l'en-tête.

## Elevation & Depth

Aucune ombre. La profondeur vient des aplats (acier, paroi, mur) et des joints de 1 px.

## Shapes

Angles droits partout (coffres). Seul le bouton prend 2 px d'arrondi.

## Motion & Micro-interaction

Survols de 180 ms en ease-out fort (`cubic-bezier(0.23, 1, 0.32, 1)`) : fond du bouton qui fonce, soulignement qui se trace sous les liens (`::after` en `scaleX`), étiquette d'index qui prend l'acier. `@view-transition { navigation: auto; }` pour les changements de page. Rien n'est masqué au départ. Tout est coupé sous `prefers-reduced-motion`.

## Voice & Content Strategy

Phrases courtes, au présent, adressées au visiteur. Faits de `donnees.json` uniquement. Ce qui manque est omis. Pas de note de méthode, pas de « à confirmer ».

## Components

- En-tête collant : nom en texte, liens, bouton Appeler (icône téléphone).
- Affiche du nom (O1).
- Liste de spécialités en grand corps (O7).
- Grille des horaires jours × services, jour courant allumé (O8).
- Index de carte en porte-étiquettes de coffres, par familles (O12).
- Bande d'appel, phrase propre à chaque page, numéro en grand (O13).
- Pied du restaurant sur le noir du logo, puis pied KYW inchangé.

## Do's and Don'ts

Socle D4 (17 règles, obligatoires) :
- S1 Do : le h1 de l'accueil (« Pizzeria Doria ») est le plus gros élément du premier écran, ≥ 88 px à 1440, ≥ 80 % de la largeur à 390 ; paragraphe suivant de 2 lignes au plus. Don't : chiffre ou objet décoratif plus haut que le h1, copie du logo.
- S2 Do : accent et fond de bandeau = orangé du mur (`04-decor-bouchons.jpg`) ; fond = acier des coffres (`01-salle-des-coffres.jpg`). Don't : noir, blanc ou crème par défaut.
- S3 Do : l'accueil change de fond au moins 3 fois ; l'orangé couvre une grande surface par page ; au moins 2 sections claires (L ≥ 90 %).
- S4 Do : l'assiette réelle (friture) en couleur dans le premier écran, cadre franc. Don't : salle vide en image principale, vignettage, désaturation.
- S5 Do : bouton Appeler plein orangé avec icône téléphone, élément le plus saturé du premier écran.
- S6 Do : en-tête collant, « PIZZERIA DORIA » en texte HTML capitales ≥ 13 px ; à 390, une ligne de 64 px au plus, bouton d'appel hors du menu replié.
- S7 Do : à 390 × 844, h1, bouton d'appel et photo bord à bord visibles sans défiler ; rien de décoratif avant le h1.
- S8 Do : chaque prix de `donnees.json` affiché sur la ligne de son plat (carte, cornets, paninis).
- S9 Do : une seule grille de plats sur toute la carte, 2 colonnes ≥ 1024 px, description sur la ligne du nom, police proportionnelle.
- S10 Do : index de rubriques collant à 1440 et 390, rubrique en cours marquée par IntersectionObserver.
- S11 Do : l'accueil nomme au moins 5 plats réels avec leur prix.
- S12 Do : horaires en grille 7 jours sur la page infos et dans le pied, jour courant allumé en JS, lisible sans JS, jours fermés visibles.
- S13 Do : chaque page finit, avant le pied, par une bande orangée avec le téléphone en `tel:` et le lien de commande à emporter.
- S14 Do : pied du restaurant complet (adresse + itinéraire, horaires, téléphone, Appeler et Commander, Facebook et Tripadvisor, pages) sur le noir du logo, au-dessus du pied KYW inchangé.
- S15 Do : à 1440 × 900, le h1 des pages intérieures dans les 500 premiers pixels. Don't : photo pleine largeur au-dessus du titre.
- S16 Do : chaque lien et bouton change au survol de façon mesurable (fond, transform ou `::after`) en 150–300 ms ; `@view-transition { navigation: auto; }` ; neutralisé sous `prefers-reduced-motion`.
- S17 Do : titres de section en phrases courtes propres au lieu. Don't : étiquette seule, triade, slogan creux, tournure « pas X, mais Y », rien d'inventé.

Propres à la direction :
- Do : un seul ornement, le joint de coffre (filet acier) et le porte-étiquette (rubrique active). Don't : numéros de coffre décoratifs, boutons ronds dessinés, filets tricolores, script imitant le logo.
- Don't : photos de banque d'images (07 à 10), même illustratives.

## Outils D4

Retenus (5) :
- O1 Nom en affiche : « Doria » est court et le lieu se lit en lettres gravées de plaques bancaires ; le nom tient bord à bord en capitales étroites.
- O7 Plats signatures en affiche : `specialites` de donnees.json nomme la Maradona, l'osso buco, les pâtes Eggusto, la margherita au San Marzano ; tous ont un prix réel sur la carte.
- O8 Horaires en image : horaires irréguliers (fermé mardi et mercredi, dimanche soir seulement, deux services) ; grille jours × services. Pas de statut ouvert/fermé : les dates des jours fériés ne sont pas dans les données.
- O12 Index de carte enrichi : 181 lignes en 13 rubriques ; index par familles en porte-étiquettes de coffres (marqueur tiré de l'objet directeur). Sans pictos : ils seraient génériques.
- O13 Variantes de la bande d'appel : une phrase par page, numéro en grand ; la réservation se fait par téléphone.

Écartés :
- O2 Héros photo à fond perdu : aucune photo assez large (friture 1440 px, affichable à 1200 px au plus) et pas de façade.
- O3 Photo pleine largeur à mi-accueil : seule la photo des bouchons est assez large, et c'est un détail de décor, pas une vue spectaculaire.
- O4 Bandeau de chiffres réels : les faits datés (2017, 2023) se disent mieux en phrase ; pas de note vérifiée.
- O5 Note et distinctions : aucune note publique vérifiée ni distinction dans donnees.json.
- O6 Grille complète des tarifs : pas de buffet ni de formule à prix fixe hors cornets du midi, traités en liste courte.
- O9 Contraste d'échelle des titres : l'affiche du nom (O1) est déjà le niveau qui crie ; un second niveau géant ferait deux cris.
- O10 Pages intérieures côte à côte : la photo de la salle (640 px) ne peut pas aller jusqu'au bord droit sans être agrandie.
- O11 Une section par espace : un seul espace photographié (la salle des coffres).
