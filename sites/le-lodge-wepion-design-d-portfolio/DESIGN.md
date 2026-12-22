---
version: alpha
name: Le Lodge — Menuiserie & Meuse
description: Système visuel du site Le Lodge Wépion (maquette KYW, site D). Traduit la direction Refero « architecture du Lodge » — enduit blanc, menuiseries anthracite, fenêtre en demi-lune — en jetons.
colors:
  primary: "#1C1E1D"
  on-primary: "#FFFFFF"
  secondary: "#575B58"
  tertiary: "#2D4A44"
  on-tertiary: "#FFFFFF"
  neutral: "#F6F6F4"
  surface: "#F6F6F4"
  surface-raised: "#FFFFFF"
  on-surface: "#1C1E1D"
  on-surface-muted: "#575B58"
  line: "#1C1E1D"
  line-soft: "#C9CBC8"
  tertiary-soft: "#E3EAE7"
  focus: "#2D4A44"
typography:
  display:
    fontFamily: Instrument Serif
    fontSize: 88px
    fontWeight: 400
    lineHeight: 0.98
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Instrument Serif
    fontSize: 56px
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: -0.005em
  headline-md:
    fontFamily: Instrument Serif
    fontSize: 36px
    fontWeight: 400
    lineHeight: 1.1
  headline-sm:
    fontFamily: Instrument Serif
    fontSize: 26px
    fontWeight: 400
    lineHeight: 1.15
  body-lg:
    fontFamily: Instrument Sans
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.55
  body-md:
    fontFamily: Instrument Sans
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: Instrument Sans
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
  label-md:
    fontFamily: Instrument Sans
    fontSize: 13px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: 0.12em
  price:
    fontFamily: Instrument Sans
    fontSize: 17px
    fontWeight: 600
    lineHeight: 1.4
    fontFeature: '"tnum" 1, "lnum" 1'
rounded:
  none: 0px
  arch: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 32px
  xl: 64px
  xxl: 120px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 56px
  measure: 66ch
  max-width: 1320px
motion:
  state-change:
    duration: 140ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  surface-enter:
    duration: 260ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  surface-exit:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  hover:
    duration: 160ms
    delay: 0ms
    timingFunction: ease
  reveal:
    duration: 700ms
    delay: 0ms
    timingFunction: cubic-bezier(0.77, 0, 0.175, 1)
components:
  header-band:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    height: 64px
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.none}"
    padding: 16px
    height: 48px
  button-primary-hover:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.on-tertiary}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.none}"
    padding: 16px
    height: 48px
  status-band:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.on-tertiary}"
    padding: 32px
  status-tag:
    backgroundColor: "{colors.tertiary-soft}"
    textColor: "{colors.tertiary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.none}"
    padding: 8px
  menu-row:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    padding: 16px
  menu-price:
    textColor: "{colors.primary}"
    typography: "{typography.price}"
  arch-media:
    rounded: "{rounded.arch}"
    width: 100%
  page:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.on-surface}"
  page-raised:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.on-surface}"
  caption:
    textColor: "{colors.on-surface-muted}"
    typography: "{typography.body-sm}"
  rule:
    backgroundColor: "{colors.line-soft}"
    height: 1px
  rule-strong:
    backgroundColor: "{colors.line}"
    height: 1px
  focus-ring:
    textColor: "{colors.focus}"
    width: 3px
---

# Le Lodge — Menuiserie & Meuse

## Overview

Site vitrine d'une brasserie familiale posée au bord de la Meuse à Wépion, fermée depuis l'incendie du 21 mai 2026 et dont l'équipe est accueillie provisoirement au Wine & More d'Erpent. Le système traduit le bâtiment lui-même : **enduit blanc froid, menuiseries anthracite, bandeau noir qui porte l'enseigne et grande fenêtre en demi-lune**. Le site doit être franc (où manger aujourd'hui, comment réserver), chaleureux par la photo et non par la décoration, et architectural par ses traits fins et ses angles vifs.

Direction Refero verrouillée : référence principale « architecture du Lodge » ; emprunts limités aux petites capitales espacées de l'annonce de la marque et au vert-gris de la Meuse, réservé au statut.

## Colors

Une palette de neutres stricte et un seul accent à rôle unique.

- **Anthracite menuiserie (#1C1E1D) — `primary` :** texte, traits structurants, bandeau d'en-tête, boutons pleins. C'est la couleur des châssis et de l'enseigne.
- **Gris pierre (#575B58) — `secondary` :** descriptions de plats, légendes, métadonnées. Contraste 6,9:1 sur la toile.
- **Vert Meuse (#2D4A44) — `tertiary` :** rôle **statut uniquement** : le bloc « L'équipe est à Erpent », l'étiquette « à confirmer », l'anneau de focus et le survol du bouton principal. Jamais en aplat décoratif.
- **Enduit (#F6F6F4) — `neutral`/`surface` :** toile de toutes les pages, blanc froid (pas crème).
- **Blanc (#FFFFFF) — `surface-raised` :** bandes alternées (carte, infos) pour séparer sans ombre.

## Typography

Deux familles d'une même fonderie (Instrument), justifiées par l'enseigne en capitales romaines.

- **Titres — Instrument Serif 400 :** grandes tailles, interlignage serré (0,98 à 1,15), `text-wrap: balance`. Jamais d'italique ni de mot isolé changé de style ou de couleur.
- **Texte — Instrument Sans 400 :** 17 px minimum sur mobile, mesure plafonnée à 66 caractères, interlignage 1,6.
- **Labels — Instrument Sans 600, capitales, interlettrage 0,12em :** adresses, catégories, navigation, boutons ; repris du code typographique de l'annonce du Lodge.
- **Prix — chiffres tabulaires** (`tnum`), alignés à droite, format « 18 € ».

Polices auto-hébergées en WOFF2 (sous-ensemble latin), `font-display: swap`, préchargement des deux fichiers critiques, repli métrique (Georgia / Arial ajustés) pour limiter le décalage.

## Layout

Grille fluide sur mobile (marges 16 px), largeur maximale 1320 px et marges 56 px sur bureau. Rythme sur base 8 px ; sections espacées de 64 à 120 px. Les blocs de texte ne dépassent pas 66ch. Composition asymétrique : photo dominante d'un côté, texte réglé de l'autre ; la carte est une liste réglée sur toute la largeur utile, en deux colonnes à partir de 960 px.

## Elevation & Depth

Aucune ombre. La profondeur vient des **traits de 1 px** (anthracite pour la structure, gris clair pour les séparations de lignes) et de l'alternance enduit / blanc. Le seul « relief » est photographique.

## Shapes

Angles vifs partout (`rounded.none`), comme des châssis métalliques. Une seule exception, chargée de sens : l'**arche** (`rounded.arch`, demi-cercle en haut seulement) réservée au média principal de chaque page, en écho à la fenêtre cintrée de la façade et de la salle.

## Motion & Micro-interaction

Mouvement discret et utile. Retour d'état en 140 ms (ease-out fort), changements de couleur au survol en `ease` 160 ms (réservés aux pointeurs fins), ouverture du menu mobile en 260 ms, fermeture plus rapide (160 ms), toujours en ease-out fort — jamais d'ease-in. Une seule entrée « signature », sur l'accueil : la photo de l'arche se dévoile vers le haut (clip-path, 700 ms, ease-in-out) pendant que le titre, le chapeau et les boutons montent de 8 px avec un décalage non uniforme (0, 60, 110 ms) ; l'image reste partiellement visible dès la première image pour ne pas retarder le LCP. Rien ne boucle. `prefers-reduced-motion` : toutes les transitions de déplacement sont supprimées, seules les variations d'opacité courtes restent.

## Voice & Content Strategy

- **Ton :** franc, chaleureux, précis. Pas de superlatifs (« inoubliable », « de renom »), pas de points d'exclamation.
- **Casse :** majuscule initiale seulement pour titres et boutons ; capitales réservées aux labels (via CSS).
- **Terminologie :** « Le Lodge » (jamais « le restaurant Lodge »), « la carte », « le tea-room », « Wine & More, Erpent » pour le lieu provisoire.
- **Actions :** verbes qui disent le résultat : « Réserver en ligne », « Appeler le 0496 92 55 13 », « Voir la carte ».
- **Incertitudes :** toute donnée non confirmée porte l'étiquette « à confirmer » (composant `status-tag`) ; on n'invente rien.
- **Nombres :** prix « 18 € » (espace insécable), heures « 11:30–22:30 », dates « 21 mai 2026 ».

## Components

- **header-band :** bandeau anthracite de 64 px, logo blanc à gauche, navigation en labels capitales, bouton « Réserver » en contour blanc ; menu mobile en panneau plein écran.
- **button-primary / button-secondary :** 48 px de haut, angles vifs, labels capitales ; le survol du principal passe au vert Meuse.
- **status-band :** bloc vert Meuse plein largeur, le seul aplat coloré du site, qui donne l'adresse provisoire et les deux moyens de réserver.
- **status-tag :** étiquette « à confirmer ».
- **menu-row / menu-price :** ligne réglée nom + description à gauche, prix tabulaire à droite.
- **arch-media :** image du hero en demi-lune.

## Do's and Don'ts

- Do garder le vert Meuse pour le statut, le focus et le survol du bouton principal, et nulle part ailleurs.
- Do montrer l'adresse provisoire d'Erpent avant tout autre contenu sous le hero.
- Do garder des angles vifs ; l'arche est l'unique courbe, un seul usage par page.
- Don't utiliser de cartes à ombre, de fonds crème, d'italique décoratif ou d'émojis.
- Don't présenter les horaires de Wépion comme en vigueur.
- Do respecter le contraste AA (4,5:1) pour tout texte, y compris sur photo (voile anthracite si besoin).
