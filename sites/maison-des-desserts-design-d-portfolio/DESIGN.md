---
version: alpha
name: Le salon rayé
description: Système visuel du site de La Maison des Desserts (Namur) — papier blanc froid, mur à bandes anthracite, photos accrochées dans un fin cadre laiton, didone de la marque et carte typographiée comme une ardoise de prix.
colors:
  primary: "#1E1F22"
  on-primary: "#F7F7F5"
  surface: "#F7F7F5"
  on-surface: "#1E1F22"
  on-surface-muted: "#5A5C61"
  surface-panel: "#ECECE8"
  rule: "#C9C9C4"
  wall: "#2A2C30"
  wall-band: "#35373C"
  on-wall: "#F2F2EE"
  on-wall-muted: "#B9BAB6"
  brass: "#C2A066"
  sign-green: "#2E6B45"
  closed: "#8A3B2E"
typography:
  display:
    fontFamily: Bodoni Moda
    fontSize: 96px
    fontWeight: 500
    lineHeight: 0.95
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Bodoni Moda
    fontSize: 56px
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Bodoni Moda
    fontSize: 36px
    fontWeight: 500
    lineHeight: 1.1
  headline-sm:
    fontFamily: Bodoni Moda
    fontSize: 26px
    fontWeight: 600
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
  price:
    fontFamily: Instrument Sans
    fontSize: 17px
    fontWeight: 600
    lineHeight: 1.4
    fontFeature: '"tnum" 1, "lnum" 1'
  label-caps:
    fontFamily: Instrument Sans
    fontSize: 13px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: 0.12em
  sm:
    display:
      fontFamily: Bodoni Moda
      fontSize: 52px
      fontWeight: 500
      lineHeight: 0.98
      letterSpacing: -0.015em
    headline-lg:
      fontFamily: Bodoni Moda
      fontSize: 38px
      fontWeight: 500
      lineHeight: 1.08
    headline-md:
      fontFamily: Bodoni Moda
      fontSize: 28px
      fontWeight: 500
      lineHeight: 1.12
rounded:
  none: 0px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  2xl: 64px
  3xl: 104px
  gutter-sm: 16px
  gutter-lg: 40px
  measure: 66ch
  max-width: 1320px
  band-sm: 28px
  band-lg: 64px
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease
  press:
    duration: 120ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  hero-enter:
    duration: 600ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  photo-reveal:
    duration: 600ms
    delay: 0ms
    timingFunction: cubic-bezier(0.77, 0, 0.175, 1)
  menu-enter:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.none}"
    padding: 16px
    height: 48px
  button-primary-hover:
    backgroundColor: "{colors.wall-band}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.none}"
    padding: 16px
    height: 48px
  button-on-wall:
    backgroundColor: "{colors.on-wall}"
    textColor: "{colors.primary}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.none}"
    height: 48px
  price-row:
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    padding: 12px
  price-description:
    textColor: "{colors.on-surface-muted}"
    typography: "{typography.body-sm}"
  divider:
    backgroundColor: "{colors.rule}"
    height: 1px
  info-panel:
    backgroundColor: "{colors.surface-panel}"
    textColor: "{colors.on-surface}"
    padding: 24px
  price-value:
    textColor: "{colors.on-surface}"
    typography: "{typography.price}"
  frame-brass:
    backgroundColor: "{colors.wall}"
    textColor: "{colors.brass}"
    padding: 10px
    rounded: "{rounded.none}"
  status-open:
    textColor: "{colors.sign-green}"
    typography: "{typography.label-caps}"
  status-closed:
    textColor: "{colors.closed}"
    typography: "{typography.label-caps}"
  nav-link:
    textColor: "{colors.on-surface}"
    typography: "{typography.label-caps}"
  wall-caption:
    backgroundColor: "{colors.wall}"
    textColor: "{colors.on-wall-muted}"
    typography: "{typography.body-sm}"
---

# La Maison des Desserts — « Le salon rayé »

## Overview

Le site met en page le salon de thé lui-même. Sa référence primaire est la salle de la rue Haute Marcelle : un soubassement blanc mouluré, un mur à larges bandes verticales anthracite, un tableau doré accroché entre deux appliques en laiton. Le système est quasi achromatique, net, sans arrondis ; il est théâtral par la photographie (pâtisseries sur noir, vitrine de Noël) et par le motif rayé, jamais par des effets.

Public : Namurois et visiteurs du vieux Namur qui veulent savoir quoi manger, à quel prix, quand c'est ouvert et comment appeler. La page doit répondre à ces quatre questions avant de raconter quoi que ce soit.

Rejeté : héros photo plein écran avec titre centré (le site actuel), fond crème et accents terre cuite, boutons dorés arrondis, cartes à ombre, mot isolé en italique dans un titre.

## Colors

Palette tirée des photos de la salle (03, 04, 05), du logo et de l'enseigne.

- **Encre (#1E1F22, `primary`) :** texte, titres, aplat des boutons principaux. Contraste 15,6:1 sur le papier.
- **Papier (#F7F7F5, `surface`) :** fond de toutes les pages, blanc cassé froid comme les murs et les nappes. Pas de crème.
- **Panneau (#ECECE8, `surface-panel`) :** soubassement ; fond des encadrés d'information pratique.
- **Gris d'annotation (#5A5C61, `on-surface-muted`) :** descriptions de plats, légendes. 6,4:1 sur le papier (AA).
- **Filet (#C9C9C4, `rule`) :** séparateurs de 1 px, jamais porteur d'information seul.
- **Mur (#2A2C30 / #35373C, `wall` / `wall-band`) :** les deux tons des bandes verticales. Fond des zones « mur » (héros, vitrine, pied de section). Texte dessus en `on-wall` (#F2F2EE).
- **Laiton (#C2A066, `brass`) :** cadres des photos accrochées et petits ornements, **uniquement sur le mur**. Jamais pour du texte courant, jamais en fond de bouton, jamais sur le papier.
- **Vert enseigne (#2E6B45, `sign-green`) :** statut « Ouvert maintenant » et rien d'autre. Son pendant `closed` (#8A3B2E) sert au statut « Fermé ».

## Typography

Deux familles, rôles stricts (web-typography : « type for a moment » contre « type to live with »).

- **Bodoni Moda** (didone variable, axes `wght` 400-900 et `opsz` 6-96) pour les titres seulement. La marque emploie déjà une didone (logo « La Maison des Desserts », site actuel) : c'est une continuité d'identité, pas un choix d'ambiance. Didone = fort contraste de graisse : **jamais sous 26 px** à l'écran. L'axe `opsz` est laissé en automatique (`font-optical-sizing: auto`) pour que les déliés s'épaississent dans les petits titres.
- **Instrument Sans** (grotesque contemporaine, hauteur d'x 0,51 em, chiffres tabulaires `tnum`) pour le texte, la navigation, les étiquettes et les prix. Contraste de structure net avec la didone ; une seule personnalité (la didone), l'autre est neutre.
- Corps 17 px minimum (18-20 px pour le chapeau), interlignage 1,6, mesure ≤ 66 caractères.
- Prix : Instrument Sans 600 en chiffres tabulaires alignés à droite, reliés au nom par des points de conduite.
- Capitales (`label-caps`) : 13 px, graisse 600, interlettrage 0,12 em, pour la navigation et les rubriques.
- Échelle fluide : chaque niveau va de sa valeur `sm` (390 px) à sa valeur de base (1440 px) par `clamp()`. Titres en `text-wrap: balance`, paragraphes en `text-wrap: pretty`.
- Polices auto-hébergées en WOFF2 latin (~76 Ko au total), `font-display: swap`, didone préchargée (elle porte le titre du héros), repli normalisé par `font-size-adjust: from-font` (Modern Web Guidance) sur Didot/Georgia et Helvetica/Arial.

## Layout

Grille à 12 colonnes, largeur maximale 1320 px, gouttières de 16 px (390) à 40 px (1440). Rythme vertical sur une échelle 4-8-16-24-40-64-104 px.

Composition en deux matières qui alternent comme dans la salle : le **papier** (soubassement) pour lire, le **mur rayé** pour montrer. Une page commence par le papier (titre et informations utiles), puis le mur reçoit les photos accrochées. Les bandes font 64 px de large au bureau, 28 px au mobile.

Asymétrie voulue : les photos accrochées sont décalées sur la grille (jamais centrées pile), les textes suivent un fer à gauche. La carte est une liste à deux colonnes au bureau, une au mobile, sans cartes ni ombres.

## Elevation & Depth

Aucune ombre portée. La profondeur vient du contraste papier / mur et du cadre laiton : une photo accrochée = photo + passe-partout anthracite de 10 px + filet laiton de 1 px. Les filets (`rule`) séparent les lignes de prix et les sections.

## Shapes

Angles vifs partout (`rounded.none` = 0 px) : boutons, photos, cadres, encadrés. Seule exception : la pastille de statut (cercle de 8 px), qui est un signal et non une surface.

## Motion & Micro-interaction

Peu de mouvement, toujours utile (skills d'Emil Kowalski : animate, choreograph).

- **Pression** (`press`) : boutons à `scale(0.97)` en 120 ms, courbe ease-out forte. Survols limités à `(hover: hover) and (pointer: fine)`.
- **Entrée du héros** (`hero-enter`, accueil seulement) : le titre mène (montée de 14 px), le chapeau suit à 100 ms, statut et horaires à 180 ms, boutons à 230 ms (écarts décroissants, pas de cadence uniforme). Le surtitre ne fait que fondre ; la photo LCP et le mur ne bougent pas.
- **Dévoilement des photos accrochées** (`photo-reveal`) : la photo se découvre de haut en bas dans son cadre (`clip-path`), le cadre laiton reste fixe ; une fois par section, délais 0 / 90 / 160 / 210 ms.
- **Menu mobile** (`menu-enter`) : fondu + 6 px en 160 ms, sortie par le même chemin.
- **Rien ne boucle.** `prefers-reduced-motion: reduce` supprime montées, dévoilements et transitions de page ; les photos apparaissent par simple fondu. Seuls `transform`/`translate`, `opacity` et `clip-path` sont animés.

## Voice & Content Strategy

- **Ton :** précis, chaleureux sans emphase, factuel. Pas de superlatifs (« d'exception », « incontournable »), pas de point d'exclamation hors citation de la carte (« Wake up ! »).
- **Casse :** phrase (majuscule initiale seulement) pour titres, boutons et menus ; les capitales sont un style CSS, jamais saisies.
- **Terminologie :** « la Maison » ou « la Maison des Desserts » ; « salon de thé » ; « carte » (jamais « menu » pour la carte entière) ; « commander » pour les bûches et cougnous, « réserver » seulement par téléphone.
- **Boutons :** verbe + objet (« Appeler le 081 22 74 51 », « Voir la carte », « Écrire un e-mail »).
- **Données manquantes :** « à confirmer » en toutes lettres, jamais de prix inventé ; dates de l'histoire données avec leur source et leur contradiction.
- **Nombres et dates :** prix « 12,80 € » (virgule, espace insécable avant €), heures « 8 h – 18 h » dans le texte, « 08:00 » jamais ; dates « 22 décembre 2026 ».

## Components

- **Bouton principal** (`button-primary`) : aplat encre, texte papier en capitales, 48 px de haut, angles vifs. Survol : ton `wall-band`. Pression : échelle 0,97.
- **Bouton secondaire** (`button-secondary`) : filet encre 1 px, fond papier.
- **Bouton sur le mur** (`button-on-wall`) : aplat `on-wall`, texte encre.
- **Ligne de prix** (`price-row`, `price-value`) : nom (600) + description (gris d'annotation) à gauche, points de conduite, prix tabulaire à droite ; filet `rule` en dessous.
- **Photo accrochée** (`frame-brass`) : sur fond mur rayé, passe-partout anthracite 10 px, filet laiton 1 px, cartel (légende) en `body-sm` `on-wall-muted` à côté.
- **Statut** (`status-open` / `status-closed`) : pastille + « Ouvert maintenant · jusqu'à 18 h » ou « Fermé · rouvre mardi à 8 h », calculé côté client sur l'heure de Bruxelles ; sans JS, les horaires restent affichés en clair.
- **Lien de navigation** (`nav-link`) : capitales, page active soulignée d'un filet de 2 px.

## Do's and Don'ts

- Do garder le laiton sur le mur et le vert pour le statut : un rôle par couleur.
- Do donner les prix exacts de la carte ; « à confirmer » quand la source est illisible.
- Do laisser la photo porter l'émotion ; le texte informe.
- Don't utiliser de fond crème, de terre cuite, d'arrondis ni d'ombres.
- Don't composer la didone sous 26 px ni en texte courant.
- Don't mettre un mot isolé en italique ou en couleur dans un titre.
- Don't afficher de faux avis, de notes ni de formulaire de réservation.
- Do respecter AA (4,5:1 pour le texte, 3:1 pour les grands titres et contours).
