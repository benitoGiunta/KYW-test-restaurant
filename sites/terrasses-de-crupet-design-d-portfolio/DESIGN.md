---
version: alpha
name: Terrasses de Crupet — La salle
description: Système visuel tiré de la salle réelle de la brasserie (carrelage sarcelle, miroirs ronds, velours orange, pierre) pour un site vitrine de 5 pages.
colors:
  primary: "#17423F"
  on-primary: "#EDEBE6"
  primary-soft: "#C9D7D3"
  secondary: "#1C2630"
  on-secondary: "#EDEBE6"
  tertiary: "#B5441C"
  tertiary-pressed: "#9C3A17"
  on-tertiary: "#FFFFFF"
  copper: "#9C6139"
  copper-light: "#D9A27C"
  neutral: "#EDEBE6"
  surface: "#EDEBE6"
  surface-raised: "#F7F6F2"
  on-surface: "#1C2630"
  on-surface-muted: "#5B636B"
  rule: "#C9C5BC"
typography:
  display:
    fontFamily: Jost
    fontSize: 88px
    fontWeight: 500
    lineHeight: 0.95
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Jost
    fontSize: 52px
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Jost
    fontSize: 32px
    fontWeight: 500
    lineHeight: 1.15
  headline-sm:
    fontFamily: Jost
    fontSize: 22px
    fontWeight: 500
    lineHeight: 1.25
  label-caps:
    fontFamily: Jost
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: 0.2em
  body-lg:
    fontFamily: Source Sans 3
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.55
  body-md:
    fontFamily: Source Sans 3
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: Source Sans 3
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
  price:
    fontFamily: Source Sans 3
    fontSize: 17px
    fontWeight: 600
    lineHeight: 1.4
    fontFeature: '"tnum" 1, "lnum" 1'
  sm:
    display:
      fontFamily: Jost
      fontSize: 46px
      fontWeight: 500
      lineHeight: 1
      letterSpacing: -0.015em
    headline-lg:
      fontFamily: Jost
      fontSize: 34px
      fontWeight: 500
      lineHeight: 1.1
rounded:
  none: 0px
  sm: 2px
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 32px
  xl: 64px
  xxl: 128px
  gutter: 24px
  margin-sm: 16px
  margin-lg: 56px
  measure: 64ch
  max-width: 1320px
motion:
  state-change:
    duration: 200ms
    delay: 0ms
    timingFunction: ease
  press:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  menu-open:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  hero-enter:
    duration: 640ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  hero-support:
    duration: 560ms
    delay: 90ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  photo-reveal:
    duration: 600ms
    delay: 0ms
    timingFunction: cubic-bezier(0.77, 0, 0.175, 1)
  page-exit:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  page-enter:
    duration: 320ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
components:
  page:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
  text-muted:
    textColor: "{colors.on-surface-muted}"
    typography: "{typography.body-sm}"
  band-tile:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
  band-tile-label:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.copper-light}"
    typography: "{typography.label-caps}"
  band-tile-secondary-text:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-soft}"
  band-night:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.on-secondary}"
  button-reserve:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.on-tertiary}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.full}"
    padding: 16px
    height: 52px
  button-reserve-pressed:
    backgroundColor: "{colors.tertiary-pressed}"
    textColor: "{colors.on-tertiary}"
  button-quiet:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.full}"
    padding: 16px
    height: 52px
  menu-row:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.on-surface}"
    typography: "{typography.price}"
    rounded: "{rounded.none}"
  medallion:
    backgroundColor: "{colors.copper}"
    textColor: "{colors.on-tertiary}"
    rounded: "{rounded.full}"
    size: 56px
  rule-line:
    backgroundColor: "{colors.rule}"
    height: 1px
  mirror-frame:
    rounded: "{rounded.full}"
---

# Les Terrasses de Crupet — La salle

## Overview

Le site reprend la salle telle qu'elle est photographiée : un carrelage hexagonal sarcelle derrière le bar, des miroirs ronds rétroéclairés au-dessus des banquettes, des fauteuils de velours orange brûlé, des murs de pierre et des tables de chêne. Ce n'est ni un restaurant gastronomique ni un bistrot « éditorial » : c'est une brasserie familiale de village, généreuse et nette. Le ton visuel est franc (aplats, filets, photos qui occupent la place) et la lecture de la carte prime : prix réels, alignés, lisibles d'un coup d'œil.

Public : familles, groupes d'amis, promeneurs du Condroz. Émotion visée : « on a envie d'y être à midi ». Densité : aérée pour les pages d'ambiance, serrée et utilitaire pour la carte et les infos pratiques.

Le geste mémorable est le **miroir rond** : une seule photo par écran est cadrée en cercle, comme les miroirs de la salle, et sert de point focal.

## Colors

Palette prise sur les photos de la salle et sur l'identité existante (vert profond, bleu nuit, cuivre).

- **Sarcelle carrelage (#17423F) — primary :** grandes bandes sombres (bar, chalet d'hiver, pied de section). Jamais pour du texte courant sur fond clair.
- **Bleu nuit (#1C2630) — secondary :** encre de tout le texte sur fond clair ; aussi la bande des infos pratiques.
- **Orange velours (#B5441C) — tertiary :** exclusivement l'action « Réserver » (bouton, lien de réservation). Aucun fond décoratif, aucun titre.
- **Cuivre (#9C6139) et cuivre clair (#D9A27C) :** médaillon, filets fins, petites capitales sur fond sarcelle. Le cuivre ne porte jamais de texte de lecture sur fond clair (4,2:1, sous le seuil AA du texte courant).
- **Pierre claire (#EDEBE6) — neutral/surface :** fond des pages, gris pierre froid (pas ivoire). Surface relevée #F7F6F2 pour la carte.
- **Gris ardoise (#5B636B) :** méta-informations, notes, mentions (5,1:1 sur pierre).

Contrastes vérifiés : encre/pierre 12,9:1 ; blanc/orange 5,5:1 ; pierre/sarcelle 9,3:1 ; cuivre clair/sarcelle 5,0:1.

## Typography

Deux familles, chacune avec un rôle (contraste d'époque : géométrique pour l'enseigne, humaniste pour lire).

- **Jost** (géométrique, lignée Futura) : la voix de l'enseigne « LES TERRASSES ». Titres en casse normale poids 500, labels en capitales espacées de 0,2 em. Pas d'italique, pas de mot isolé changé de police ou de couleur.
- **Source Sans 3** (humaniste, grande hauteur d'x, chiffres tabulaires) : texte courant 17 px minimum (20 px en chapeau), mesure 64 ch, interlignage 1,55–1,6. Les prix utilisent `tnum` pour s'aligner en colonne.
- Échelle : 15 / 17 / 20 / 22 / 32 / 52 / 88 px (rapport ~1,5 entre titres). Sur mobile, display 46 px et headline-lg 34 px via `clamp()`.
- Titres en `text-wrap: balance`, prose en `text-wrap: pretty`.
- Chargement : fichiers Google Fonts auto-hébergés (variables, sous-ensemble latin, ~55 Ko au total), préchargés, `font-display: swap`, avec des polices de repli aux métriques calculées (size-adjust, ascent/descent-override sur Arial) pour supprimer le décalage au chargement.

## Layout

Grille de 12 colonnes, largeur max 1320 px, marges 16 px (mobile) à 56 px (desktop), gouttière 24 px. Échelle d'espacement de 8 px.

- Sections en alternance pierre / sarcelle, séparées par la couleur et non par des cartes.
- Les photos portrait (675 × 1200) occupent des colonnes hautes (4 à 5 colonnes) ; les paysages 1200 px ne dépassent jamais ~62 % de la largeur à 1440 px pour rester nets.
- Asymétrie volontaire : texte sur 5 colonnes, image sur 7, décalée verticalement.
- La carte se lit en lignes « nom ······ prix » (filet pointillé emprunté à la carte papier), deux colonnes de catégories à partir de 960 px.

## Elevation & Depth

Aucune ombre portée. La profondeur vient des aplats (pierre → sarcelle → bleu nuit) et des filets de 1 px. Le seul effet de relief est la photo cadrée en cercle qui chevauche une limite de section, comme un miroir accroché au mur.

## Shapes

Deux formes seulement : l'angle droit (blocs, photos, lignes de carte, rayon 0) et le cercle (miroir photo, médaillon, boutons en pilule). Pas de rayon intermédiaire, pas de blob.

## Motion & Micro-interaction

Le mouvement est rare et sert l'arrivée des contenus.

- Boutons : retour immédiat à l'appui (`scale(0.97)`, 160 ms, ease-out fort), changement de couleur au survol uniquement sur pointeur fin (`hover: hover` et `pointer: fine`).
- Menu replié : popover natif qui s'ouvre depuis son déclencheur (origine en haut à droite, `scale(0.96)` + opacité, 200 ms). Jamais `scale(0)`.
- Entrée du héros (vue une fois par visite) : le titre mène (640 ms, montée de 16 px), le chapeau suit à 90 ms (10 px), les boutons à 160 ms (6 px) : décalages décroissants, pas de métronome. Le miroir rond s'ouvre par `clip-path: circle()`. La photo principale (LCP) ne bouge pas.
- Photos des pages d'ambiance : dévoilement `clip-path: inset()` de haut en bas, 600 ms, une seule fois. Jamais sur la carte ni sur les infos pratiques (contenus utilitaires).
- Transitions de page : View Transitions natives, fondu (sortie 160 ms, entrée 320 ms), en-tête exclu.
- Aucune courbe ease-in : tout ce qui entre ou sort décélère.
- `prefers-reduced-motion: reduce` : aucune translation, aucun clip, uniquement l'état final.
- Seuls `transform`, `opacity` et `clip-path` sont animés.

## Voice & Content Strategy

- **Ton :** chaleureux, concret, sans superlatifs. On décrit des plats, des lieux, des horaires ; pas de « expérience inoubliable ».
- **Casse :** phrase pour titres et boutons ; capitales espacées réservées aux labels courts.
- **Terminologie :** « la carte » (jamais « menu » pour la carte permanente), « le chalet d'hiver », « réserver une table ».
- **Actions :** verbe + objet : « Réserver une table », « Appeler le 083 655 111 », « Voir la carte ».
- **Chiffres :** prix « 24 € » (espace insécable), heures « 12 h – 14 h », téléphone « 083 655 111 ».
- **Faits :** rien d'inventé. Ce qui n'est pas sourcé est marqué « à confirmer » ; la carte est datée du 15 octobre et le site le dit.

## Components

- **button-reserve :** pilule orange, capitales espacées, 52 px de haut, présent dans l'en-tête et en fin de chaque page.
- **button-quiet :** pilule bordée bleu nuit pour les actions secondaires (appeler, voir la carte).
- **menu-row :** nom à gauche, filet pointillé, prix tabulaire à droite ; description en gris ardoise dessous.
- **mirror-frame :** photo carrée recadrée en cercle, une par écran.
- **medallion :** pastille cuivre « T » reprise du logo, utilisée comme marque dans l'en-tête.
- **band-tile :** bande sarcelle plein cadre avec label cuivre clair.

## Do's and Don'ts

- Do réserver l'orange à l'action de réservation, une fois par écran au plus en dehors de l'en-tête.
- Do utiliser les vraies photos, à leur taille utile.
- Do garder un seul cercle-miroir par écran.
- Don't utiliser de cartes ombrées, de liserés latéraux ni de blobs.
- Don't écrire d'avis, de date de fondation, de nom de chef ou de chiffre non sourcé.
- Don't étirer une photo de 675 px de large en plein écran.
- Do respecter un contraste AA (4,5:1) pour tout texte de lecture.
