---
version: alpha
name: Le Lodge Wépion — La demi-lune
description: Système visuel tiré de la baie en demi-lune de la façade du Lodge (photos 01, 08, 10). Chaux, acier, heure bleue.
colors:
  primary: "#0B1A5C"
  on-primary: "#F2F2EE"
  chaux: "#F2F2EE"
  acier: "#1C1D1F"
  ardoise: "#4A4C50"
  filet: "#B8B8B2"
  heure-bleue: "#0B1A5C"
  lumiere: "#EEF0CF"
  blanc-enseigne: "#FFFFFF"
typography:
  display:
    fontFamily: Marcellus
    fontSize: 80px
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: -0.01em
  title:
    fontFamily: Marcellus
    fontSize: 48px
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: -0.005em
  heading:
    fontFamily: Marcellus
    fontSize: 28px
    fontWeight: 400
    lineHeight: 1.15
  lead:
    fontFamily: Instrument Sans
    fontSize: 21px
    fontWeight: 400
    lineHeight: 1.45
  body:
    fontFamily: Instrument Sans
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.6
  dish:
    fontFamily: Instrument Sans
    fontSize: 17px
    fontWeight: 600
    lineHeight: 1.35
  small:
    fontFamily: Instrument Sans
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: Instrument Sans
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0.01em
rounded:
  none: 0px
  arche: 999px
spacing:
  xs: 6px
  sm: 12px
  md: 20px
  lg: 32px
  xl: 56px
  xxl: 96px
  section: 144px
  gouttiere: 24px
  marge: 20px
motion:
  rapide:
    duration: 160ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  revelation:
    duration: 700ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
components:
  page:
    backgroundColor: "{colors.chaux}"
    textColor: "{colors.acier}"
    typography: "{typography.body}"
  texte-secondaire:
    backgroundColor: "{colors.chaux}"
    textColor: "{colors.ardoise}"
    typography: "{typography.small}"
  frise-navigation:
    backgroundColor: "{colors.acier}"
    textColor: "{colors.blanc-enseigne}"
    typography: "{typography.label}"
    height: 64px
  bouton-reserver:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: 14px 22px
  bouton-reserver-survol:
    backgroundColor: "{colors.acier}"
    textColor: "{colors.on-primary}"
  bande-nuit:
    backgroundColor: "{colors.heure-bleue}"
    textColor: "{colors.lumiere}"
    typography: "{typography.title}"
  cadre-arche:
    backgroundColor: "{colors.acier}"
    textColor: "{colors.chaux}"
    rounded: "{rounded.arche}"
  filet-registre:
    backgroundColor: "{colors.filet}"
    textColor: "{colors.acier}"
    height: 1px
---

# DESIGN.md — Le Lodge Wépion, « La demi-lune »

## Overview

### Principes d'implémentation (issus de `direction/01-direction-artistique.md`)

- **Objet directeur** : la baie en demi-lune à deux meneaux de la façade (`photos/01-facade-jour.jpg`, allumée dans `08-facade-nuit.jpg`, vue de l'intérieur dans `10-salle-voutee.jpg`). Tout ce qui n'en découle pas est refusé.
- **Typographie** : Marcellus (glyphique évasé, parent du logotype) pour les titres en casse mixte, jamais en italique, jamais de mot isolé changé de style. Instrument Sans pour tout le reste ; chiffres tabulaires pour les prix. Capitales réservées au logotype.
- **Couleur** : chaux #F2F2EE (fond), acier #1C1D1F (texte, filets, cadres), ardoise #4A4C50 (secondaire), heure bleue #0B1A5C (une bande de nuit par page au plus + bouton Réserver), lumière #EEF0CF uniquement sur l'heure bleue.
- **Espacement** : grandes respirations entre sections, registre serré dans la carte.
- **Imagerie** : un héros par page ; support en arche 2:3 à deux meneaux ou en 3:2 ; la demi-lune dessinée remplace la photo absente.
- **Hiérarchie** : 1) où et comment réserver aujourd'hui ; 2) la carte ; 3) la maison. La situation est posée comme une enseigne, jamais comme une alerte.

### Caractère

Le Lodge est une brasserie familiale au bord de la Meuse, dans un bâtiment blanc reconnaissable à sa baie en demi-lune. Le site regarde le lieu à travers cette baie : le jour, chaux et acier ; la nuit, l'heure bleue et la lumière pâle de la salle. Il ne copie aucun gabarit de « restaurant chic » : pas de crème, pas d'italique décoratif, pas de cartes flottantes.

### Direction photo (issue de `direction/02-direction-photo.md`)

- Trois ratios : fond perdu (16:9 à 1440 px, 4:5 à 390 px) pour le héros ; **arche 2:3** pour le support ; **3:2** pour le support paysage.
- Traitement commun : `filter: saturate(.92) contrast(1.04)` sur toutes les photos ; cadre menuiserie (filet acier 2 px + deux meneaux) sur les arches ; voile acier dégradé (0,78 → 0) uniquement sous le texte du héros d'accueil.
- Un héros par page : accueil 08, carte 05, la maison 10, infos 01 (cadré à 1060 px max, natif 1280).
- Jamais d'agrandissement : largeur d'affichage ≤ largeur native / 1,2.

## Colors

- **chaux** `#F2F2EE` : fond de toutes les pages. L'enduit de la façade, froid, jamais crème.
- **acier** `#1C1D1F` : texte courant, filets, cadres d'arche, frise de navigation (le bandeau de la véranda). Contraste sur chaux : 15,6:1.
- **ardoise** `#4A4C50` : descriptions de plats, légendes. Contraste sur chaux : 7,9:1.
- **filet** `#B8B8B2` : filets de registre (décoratifs, jamais porteurs d'information).
- **heure bleue** `#0B1A5C` (= primary) : bande de nuit et bouton Réserver. Le ciel de `08-facade-nuit.jpg`.
- **lumière** `#EEF0CF` : texte et demi-lune dessinée sur l'heure bleue uniquement. Contraste : 14,8:1.

## Typography

- **Marcellus** (Google Fonts, auto-hébergée, 400, sous-ensemble latin) : titres de page, titres de section, catégories de la carte. Casse mixte. Choisie parce que ses fûts évasés sont de la même famille que le logotype « LE LODGE ».
- **Instrument Sans** (variable 400–700, auto-hébergée) : texte, navigation, plats, prix (`font-variant-numeric: tabular-nums`), boutons.
- Échelle (desktop → mobile, `clamp()`) : display 80 → 44 px ; title 48 → 32 px ; heading 28 → 24 px ; lead 21 → 19 px ; body 17 px ; small 15 px ; label 14 px.
- Mesure : 62 à 68 caractères pour la prose ; `text-wrap: balance` sur les titres, `pretty` sur la prose.
- Chargement : `font-display: swap`, préchargement des deux fichiers woff2 (≈ 45 Ko au total), repli métrique `Georgia` / `system-ui` avec `size-adjust`.

## Layout

- Conteneur : 1320 px max, marges 20 px (mobile) → 48 px (desktop), grille de 12 colonnes à 24 px de gouttière.
- Sections : 96 px (mobile) → 144 px (desktop) entre sections ; registre de carte : 12 px entre plats.
- Les sections ne sont jamais enfermées dans des boîtes. Séparations par filets, bandes pleine largeur et changements de fond.

## Elevation & Depth

Aucune ombre portée. La profondeur vient de la photo et de la bande de nuit.

## Shapes

- Angles droits partout (boutons compris), comme les menuiseries.
- Seule courbe autorisée : le **plein cintre** de l'arche (photos de support, demi-lune dessinée).

## Motion & Micro-interaction

- Mouvement rare et utile (Emil Kowalski) : survol des liens (soulignement qui glisse, 160 ms), bouton Réserver (fond, 160 ms, `:active` scale .98).
- Une seule entrée chorégraphiée : la demi-lune dessinée de la bande de nuit s'allume (opacité des vitrages, 700 ms) quand elle entre dans le viewport, via `animation-timeline: view()` si supporté.
- `prefers-reduced-motion: reduce` : aucune animation, tout est visible d'emblée. Sans JS : tout est visible.

## Voice & Content Strategy

- Français, phrases courtes, vouvoiement. Faits uniquement depuis `donnees.json`.
- La situation est dite en clair : la maison de Wépion est fermée depuis l'incendie du 21 mai 2026 ; l'équipe vous accueille au Wine & More, Chaussée de Marche 496 à Erpent, 6 jours sur 7 ; réservations au 0496 92 55 13 ou en ligne.
- Ce qui manque est dit en formule client (« Horaires communiqués à la réservation »), jamais en note de méthode.

## Components

- **frise-navigation** : bandeau acier, logotype blanc à gauche, liens en casse mixte, bouton Réserver en heure bleue.
- **cadre-arche** : `<figure>` 2:3, `border-radius: 999px 999px 0 0`, filet acier 2 px, deux meneaux sur le tiers haut.
- **registre** (carte) : nom + prix sur une ligne, description dessous, filet 1 px entre catégories.
- **bande-nuit** : aplat heure bleue, demi-lune dessinée en filet lumière, titre + téléphone + lien de réservation.
- **bouton-reserver** : rectangle heure bleue, texte chaux, pas d'arrondi.

## Do's and Don'ts

- Faire : un héros par page ; une bande de nuit au plus par page ; prix réels avec virgule (« 22,00 € ») ; liens tel: et réservation réels.
- Ne pas faire : crème, terre cuite, italique décoratif, capitales espacées en série, numéros de section, compteurs, cartes arrondies, icônes de puce, photo répétée sur une page, photo agrandie au-delà de sa largeur native / 1,2, mention « à confirmer » ou « source ».
