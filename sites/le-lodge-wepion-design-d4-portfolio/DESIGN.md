---
version: alpha
name: Le Lodge Wépion · la demi-lune
description: Brasserie au bord de la Meuse, vue par sa baie cintrée allumée à l'heure bleue.
colors:
  primary: "#0E1E5B"
  nuit: "#0E1E5B"
  nuit-profond: "#081238"
  lampe: "#EE8A3E"
  lampe-clair: "#F6B477"
  ciel: "#EEF0FA"
  blanc: "#FFFFFF"
  encre: "#141A33"
  encre-douce: "#454C66"
  filet: "#C9CEE3"
typography:
  display:
    fontFamily: Archivo
    fontSize: 7rem
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: -0.02em
    fontVariation: "'wdth' 112"
  h2:
    fontFamily: Archivo
    fontSize: 3.25rem
    fontWeight: 750
    lineHeight: 1.02
    letterSpacing: -0.015em
    fontVariation: "'wdth' 112"
  h3:
    fontFamily: Archivo
    fontSize: 1.625rem
    fontWeight: 700
    lineHeight: 1.15
    fontVariation: "'wdth' 108"
  dish:
    fontFamily: Archivo
    fontSize: 1.125rem
    fontWeight: 650
    lineHeight: 1.3
  body:
    fontFamily: Archivo
    fontSize: 1.125rem
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: Archivo
    fontSize: 0.875rem
    fontWeight: 650
    lineHeight: 1.3
    letterSpacing: 0.06em
    fontVariation: "'wdth' 118"
rounded:
  none: 0px
  bouton: 999px
  cintre: 9999px
spacing:
  xs: 8px
  sm: 16px
  md: 24px
  lg: 48px
  xl: 96px
  xxl: 144px
motion:
  survol:
    duration: 200ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  appui:
    duration: 140ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
components:
  bouton-principal:
    backgroundColor: "{colors.lampe}"
    textColor: "{colors.nuit-profond}"
    rounded: "{rounded.bouton}"
  bouton-principal-survol:
    backgroundColor: "{colors.lampe-clair}"
    textColor: "{colors.nuit-profond}"
  bouton-sur-lampe:
    backgroundColor: "{colors.nuit}"
    textColor: "{colors.blanc}"
    rounded: "{rounded.bouton}"
  bande-nuit:
    backgroundColor: "{colors.nuit}"
    textColor: "{colors.blanc}"
  bande-lampe:
    backgroundColor: "{colors.lampe}"
    textColor: "{colors.nuit-profond}"
  fond-ciel:
    backgroundColor: "{colors.ciel}"
    textColor: "{colors.encre}"
  filet-carte:
    backgroundColor: "{colors.blanc}"
    textColor: "{colors.filet}"
  texte-secondaire:
    backgroundColor: "{colors.blanc}"
    textColor: "{colors.encre-douce}"
---

## Overview

**Objet directeur : la baie en demi-lune de la façade** (`photos/08-facade-nuit.jpg`, `photos/01-facade-jour.jpg`, reprise par les fenêtres cintrées de `photos/10-salle-voutee.jpg`). Le soir, la baie s'allume en orange sous un ciel bleu nuit : c'est la vue du Lodge depuis la berge de la Meuse. Le site regarde la brasserie par cette fenêtre : les plats apparaissent dans un cadre en plein cintre, les fonds alternent entre le bleu de l'heure bleue, le ciel pâle du jour et l'orange des lampes. Directions éliminées : la voile de la terrasse (transposable, photo de 1145 px) et la fraise de Wépion (commune à tout le village). Détail dans `DIRECTION.md`.

### Implementation principles
- **Typographie** : une seule famille, Archivo variable (Google Fonts). Titres larges (axe `wdth` 108 à 118), graisse 700 à 800, casse normale. Corps 18 px, largeur 100. Pas de serif, pas d'italique de mise en valeur, capitales réservées aux libellés de moins de 4 mots.
- **Couleur** : bleu nuit et orange lampe tirés de la façade la nuit ; ciel pâle tiré du ciel de la façade de jour. L'orange est l'action et une grande surface par page, jamais un ornement.
- **Espacement** : sections de 96 à 144 px à 1440, 64 à 80 px à 390. Conteneur 1320 px, gouttière 24 px.
- **Imagerie** : assiettes en couleur, cadre en plein cintre ou cadre droit, aucun voile ni flou sur un plat.
- **Hiérarchie** : un seul niveau très gros par écran.

## Colors

Palette relevée sur les photos (S2), quantification médiane des pixels :
- **Nuit (#0E1E5B)** : ciel de l'heure bleue de `08-facade-nuit.jpg` (relevé #03217B à #041A65, assombri et désaturé pour que l'orange reste l'élément le plus saturé). Fonds pleins (bandeau d'avis, pied, frise), titres sur clair.
- **Nuit profond (#081238)** : texte sur orange.
- **Lampe (#EE8A3E)** : intérieur allumé de la baie de `08-facade-nuit.jpg` (relevé #E97453 à #A27E34). Bouton principal, bande d'appel, jour courant.
- **Ciel (#EEF0FA)** : ciel de `01-facade-jour.jpg` (relevé #EEEEFD). Fonds clairs (L ≈ 95 %), à la place d'un crème neutre.
- **Encre (#141A33)** et **encre douce (#454C66)** : texte courant et secondaire sur clair (contraste 16:1 et 8,6:1 sur blanc).
- Contrastes : nuit profond sur lampe 7,1:1 ; blanc sur nuit 15:1 ; lampe-clair sur nuit 8,5:1.

## Typography

Archivo variable, axes `wdth` 62–125 et `wght` 100–900, une seule requête Google Fonts avec `display=swap` et `preconnect`. Échelle : corps 18 px → h3 26 px (×1,44) → h2 52 px (×2,9) → h1 d'accueil 112 px à 1440 (S1 ≥ 88 px). À 390 : h1 52 px, h2 34 px, corps 17 px. Prix et heures en `tabular-nums`, `white-space: nowrap`. Mesure du texte 60 ch au plus.

## Layout

Conteneur 1320 px. Sections pleine largeur avec fond propre ; le contenu se cale sur une grille de 12 colonnes. Accueil : héros asymétrique (7/5), bandes pleine largeur, ledger, fond perdu 21:9, spread éditorial, bande d'appel. Carte : une seule grille de plats en 2 colonnes à ≥ 1024 px, navigation de rubriques collante sous l'en-tête. Pages intérieures : h1 dans les 500 premiers pixels.

## Elevation & Depth

Aucune ombre portée. La profondeur vient des aplats de couleur et des photos.

## Shapes

Le plein cintre (rayon = demi-largeur en haut, angles droits en bas) est la seule forme signée : cadre du héros photo de l'accueil, demi-lune de la bande d'appel. Deux usages au plus par page. Boutons en pilule. Tout le reste à angles droits.

## Motion & Micro-interaction

Emil Kowalski : survols 200 ms `cubic-bezier(0.23, 1, 0.32, 1)` (fond des boutons, soulignement des liens qui se déploie par `background-size`), appui `scale(0.97)` 140 ms, `@view-transition { navigation: auto; }` en fondu court. Aucune animation d'entrée au défilement, aucun contenu masqué en attente de JS. Tout est neutralisé sous `prefers-reduced-motion: reduce`.

## Voice & Content Strategy

Tutoiement exclu, vouvoiement simple. Titres qui parlent du lieu (la Meuse, la baie, la cuisine maison), sans triade ni slogan. Rien d'inventé : ce qui manque est omis. La fermeture après l'incendie et l'accueil provisoire au Wine & More sont dits clairement, sans pathos.

## Components

- En-tête collant bleu nuit : nom en capitales HTML, liens, bouton Réserver (orange). À 390 : une ligne de 60 px, Réserver visible, menu replié dans un `<details>`.
- Bande d'appel orange : phrase propre à chaque page, numéro de téléphone en chiffres d'affiche (≥ 64 px), bouton Réserver en ligne bleu nuit.
- Pied du restaurant bleu nuit : logo réel, adresses, horaires 7 jours avec jour courant, téléphone, Réserver, réseaux, pages. Puis pied KYW inchangé.

## Do's and Don'ts

### Socle D4 (obligatoire)
- **S1 Titre du héros dominant.** h1 d'accueil = élément le plus gros du premier écran, « Le Lodge, au bord de la Meuse », 112 px à 1440 (≥ 88), ≥ 80 % de la largeur ou ≤ 3 lignes à 390. Paragraphe suivant ≤ 2 lignes. Aucune boîte décorative plus haute que lui au-dessus de la ligne de flottaison.
- **S2 Palette tirée du lieu.** Nuit et lampe relevées sur `08-facade-nuit.jpg`, ciel sur `01-facade-jour.jpg`. Bandeau plein nuit et bande pleine lampe présents.
- **S3 Fonds qui alternent.** Accueil : ciel → nuit → blanc → photo → ciel → lampe → nuit. L'orange couvre au moins une grande surface par page (bande d'appel). Au moins 2 sections claires par page.
- **S4 La nourriture d'abord.** Le premier écran de l'accueil montre une assiette pleine en couleur (09) dans le cintre. Pas de salle ni de verre vide en image principale, pas de flou ni de désaturation sur les plats.
- **S5 Bouton principal plein.** « Réserver » rempli d'orange lampe, élément le plus saturé du premier écran ; icône téléphone sur les boutons d'appel.
- **S6 En-tête.** Collant ; nom « LE LODGE WÉPION » en texte HTML capital ≥ 13 px ; à 390 une ligne ≤ 64 px avec Réserver hors du menu.
- **S7 Premier écran mobile.** À 390 × 844 : h1, bouton Réserver et la photo du plat bord à bord, rien de décoratif avant le h1.
- **S8 Tous les prix connus.** Chaque prix de `donnees.json` est affiché sur la ligne de son plat.
- **S9 Carte dense et régulière.** Une seule grille de plats, 2 colonnes à ≥ 1024 px, description sur la ligne du nom (plus de 60 références), noms en Archivo proportionnelle, même format pour toutes les rubriques.
- **S10 Navigation de carte.** Barre de rubriques collante à 1440 et à 390, rubrique en cours marquée par IntersectionObserver.
- **S11 Plats nommés sur l'accueil.** 5 plats réels avec prix (boulettes, vol-au-vent, croquettes de crevettes grises, tartare l'Italien, réginette aux scampis) + 4 douceurs du tea-room.
- **S12 Horaires lisibles.** Grille de 7 jours sur la page infos et dans le pied, jour courant marqué en JS (contenu lisible sans JS).
- **S13 Fin de page d'appel.** Chaque page finit par la bande orange avec `tel:+32496925513` et le lien Barestho.
- **S14 Pied complet.** Adresses et itinéraire, horaires de la semaine, téléphone, Réserver, Facebook, Instagram, pages, sur fond nuit, au-dessus du pied KYW inchangé.
- **S15 Pages intérieures sans détour.** h1 dans les 500 premiers pixels à 1440 × 900.
- **S16 Survols mesurables.** Fond, `background-size` ou transform qui change en 150 à 300 ms sur chaque lien et bouton ; `@view-transition { navigation: auto; }` ; tout neutralisé en reduced-motion.
- **S17 Titres qui parlent.** h2 en phrases courtes propres au lieu ; pas d'étiquette seule, pas de triade, pas de slogan, pas de « pas X, mais Y ».

### Don'ts propres à la direction
- Pas de cintre décoratif sans photo ou sans rôle (deux par page au plus).
- Pas de crème, pas de serif d'affichage, pas d'italique coloré.
- Pas de numérotation 01/02, de compteurs, de filets décoratifs, d'ombres de carte.
- Pas de « à confirmer », « source », « non vérifié » dans le contenu.

## Outils D4

| Outil | Décision | Raison tirée du lieu |
|---|---|---|
| O1 Nom en affiche | écarté | « Le Lodge Wépion » existe déjà en logo géométrique ; un nom bord à bord ferait doublon avec le logo et écraserait l'assiette exigée par S4. |
| O2 Héros photo à fond perdu | écarté | La seule façade assez large (08) est de nuit et sans assiette ; S4 demande un plat au premier écran, et la façade de jour fait 1280 px (< 1,2 × 1440). |
| O3 Photo pleine largeur à mi-accueil | **retenu** | `05-salle-vue-meuse.jpg` (2400 px) montre la Meuse par la fenêtre ; légendée par l'avis réel de Louise T. sur le bord de l'eau. |
| O4 Bandeau de chiffres réels | écarté | Aucun chiffre réel affichable : pas de note publique, couverts et année d'ouverture non confirmés. |
| O5 Note et distinctions | écarté | Aucune note ni distinction dans `donnees.json`. |
| O6 Grille complète des tarifs | écarté | Pas de formule ni de buffet (`menus` vide). |
| O7 Plats signatures en affiche | **retenu** | `specialites` cite boulettes, vol-au-vent, croquettes de crevettes grises, tartares, pâtes Mil'pat : bande « à la carte » avec nom en grand et prix réel. |
| O8 Horaires en image | écarté | Horaires identiques 7 jours sur 7 et maison fermée : une frise n'apprend rien ; pas de statut ouvert/fermé. |
| O9 Contraste d'échelle des titres | écarté | Direction de façade et de couleur, pas éditoriale. |
| O10 Pages intérieures côte à côte | **retenu** | `08-facade-nuit.jpg` (2400 px) en titre de « La maison » : h1 à gauche, baie allumée jusqu'au bord droit. |
| O11 Une section par espace | **retenu** | Terrasse sous voile (03) et salle aux fenêtres cintrées (10) photographiées ; deux espaces, gauche puis droite. |
| O12 Index de carte enrichi | écarté | La barre collante S10 suffit ; pas de picto par rubrique sans objet réel. Les 4 familles servent d'intertitres. |
| O13 Variantes de la bande d'appel | **retenu** | Le numéro de l'accueil provisoire (0496 92 55 13) est l'action la plus utile depuis l'incendie : phrase propre à chaque page, numéro en chiffres d'affiche. |
