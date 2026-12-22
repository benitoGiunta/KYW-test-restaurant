---
version: alpha
name: Le D'Arville — carton de table
description: Site vitrine d'une table gastronomique installée dans une ferme en briques du XIXe siècle à Wierde (Namur). Deux encres sur carton crème.
colors:
  paper: "#F4EEE2"
  paper-deep: "#EAE1D0"
  ink: "#221B16"
  ink-soft: "#5E5045"
  brick: "#8E3420"
  brick-deep: "#6E2716"
  pond: "#26392F"
  on-pond: "#F4EEE2"
  on-brick: "#FBF7EF"
  rule: "#C9B9A0"
  primary: "{colors.brick}"
typography:
  display:
    fontFamily: Old Standard TT
    fontSize: 4.5rem
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: -0.015em
  display-sm:
    fontFamily: Old Standard TT
    fontSize: 2.625rem
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Old Standard TT
    fontSize: 2.75rem
    fontWeight: 400
    lineHeight: 1.12
  headline-sm:
    fontFamily: Old Standard TT
    fontSize: 2rem
    fontWeight: 400
    lineHeight: 1.15
  headline-md:
    fontFamily: Old Standard TT
    fontSize: 1.75rem
    fontWeight: 400
    lineHeight: 1.2
  dish:
    fontFamily: Old Standard TT
    fontSize: 1.25rem
    fontWeight: 400
    lineHeight: 1.3
  body-lg:
    fontFamily: Libre Franklin
    fontSize: 1.1875rem
    fontWeight: 300
    lineHeight: 1.6
  body-md:
    fontFamily: Libre Franklin
    fontSize: 1.0625rem
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: Libre Franklin
    fontSize: 0.9375rem
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: Libre Franklin
    fontSize: 0.8125rem
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0.09em
  price:
    fontFamily: Libre Franklin
    fontSize: 1.0625rem
    fontWeight: 500
    lineHeight: 1.3
    fontFeature: '"tnum" 1, "lnum" 1'
rounded:
  none: 0px
  sm: 2px
spacing:
  hair: 1px
  xs: 0.5rem
  sm: 1rem
  md: 1.5rem
  lg: 2.5rem
  xl: 4rem
  xxl: 7rem
  gutter: 1rem
  measure: 36rem
  page: 78rem
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  page-change:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
components:
  button-primary:
    backgroundColor: "{colors.brick}"
    textColor: "{colors.on-brick}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: 0.9rem
  button-primary-hover:
    backgroundColor: "{colors.brick-deep}"
    textColor: "{colors.on-brick}"
  button-quiet:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
  menu-line:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.dish}"
  menu-line-detail:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-soft}"
    typography: "{typography.body-sm}"
  menu-card:
    backgroundColor: "{colors.paper-deep}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: 2.5rem
  info-band:
    backgroundColor: "{colors.pond}"
    textColor: "{colors.on-pond}"
    typography: "{typography.body-md}"
  divider:
    backgroundColor: "{colors.rule}"
    height: 1px
  link-inline:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.brick-deep}"
---

# Le D'Arville

## Overview

Le carton de table d'une auberge de campagne wallonne vers 1880, composé au plomb et réimprimé sur un carton crème épais en deux encres : un noir brun de registre de ferme et le rouge de la brique de Wierde. Le site se lit comme ce carton : on y cherche une date, un plat, un prix, un numéro de téléphone, et on les trouve tout de suite, alignés sur un filet.

Le public : des Namurois et des visiteurs qui préparent un repas d'occasion (anniversaire, dîner d'affaires, week-end avec la villa Barabas). Ils viennent pour trois choses : savoir ce qu'on mange et combien ça coûte, savoir quand c'est ouvert, réserver. Le site n'a pas à séduire plus que les photos du lieu ne le font déjà ; il les encadre.

Les photographies de la maison sont saturées (voile rouge, ciel bleu, bassin vert, assiettes très colorées). Le cadre typographique est donc calme et chaud : deux encres, aucune couleur supplémentaire, pour que la couleur reste dans les images.

## Colors

Un système deux encres plus un vert sombre réservé à un seul usage.

- **Paper** {colors.paper} : le carton crème. Fond de toutes les pages ; jamais de blanc pur.
- **Paper deep** {colors.paper-deep} : le même carton à l'ombre. Fond des encadrés de menus, rien d'autre.
- **Ink** {colors.ink} : noir brun de registre. Tous les titres, le texte courant, les filets forts.
- **Ink soft** {colors.ink-soft} : l'encre diluée. Descriptions de plats, légendes, métadonnées. Toujours au-dessus de 4,5:1 sur Paper.
- **Brick** {colors.brick} : la brique de la façade. Le seul accent : le bouton « Réserver », les prix des menus, le numéro de page de section. Jamais sur un paragraphe entier.
- **Brick deep** {colors.brick-deep} : brique plus cuite, pour les liens dans le texte et le survol du bouton.
- **Pond** {colors.pond} : l'eau du bassin à l'ombre. Uniquement le bandeau d'infos pratiques (horaires, adresse, téléphone), pour qu'on le retrouve d'un coup d'œil sur chaque page.
- **Primary** {colors.primary} : alias de Brick, pour les outils qui attendent une couleur primaire.
- **Rule** {colors.rule} : filets fins entre les lignes de carte et les sections.

## Typography

Appariement d'époque (méthode « same era » de web-typography) : **Old Standard TT**, romain « moderne » des livres de la fin du XIXe siècle, pour la voix du carton (titres, noms de plats) ; **Libre Franklin**, reprise de la Franklin Gothic de 1902, pour tout ce qui se lit longtemps ou se scanne (texte, prix, étiquettes). Contraste de structure (empattements filiformes contre linéale robuste), même siècle, donc pas de conflit.

- Old Standard n'est utilisé qu'à partir de 1,25 rem : ses déliés disparaissent plus petit. Romain 400 et italique ; le gras n'est pas utilisé.
- Corps de lecture : Libre Franklin {typography.body-md} (17 px), interligne 1,6, mesure plafonnée à {spacing.measure} (≈ 65 caractères). Les chapeaux en {typography.body-lg} graisse 300.
- Échelle : quarte (≈ 1,333) entre dish, headline-md, headline-lg ; le display est un saut volontaire (≈ 4× le corps) réservé au seul titre de l'accueil.
- Tailles fluides : chaque titre va de sa variante mobile (`display-sm`, `headline-sm`) à sa taille desktop par `clamp()`, avec un maximum inférieur à 2,5× le minimum pour laisser le zoom à 200 % fonctionner.
- Étiquettes en capitales espacées {typography.label} : uniquement pour les surtitres de section et les boutons, jamais pour insister dans une phrase.
- Prix en chiffres tabulaires alignés à droite, séparés du nom par un filet pointillé (points de conduite du carton de menu).
- Polices auto-hébergées en WOFF2, sous-ensemble latin, `font-display: swap`, ~120 Ko au total ; la romaine Old Standard et Libre Franklin sont préchargées.

## Layout

Grille de page de {spacing.page} maximum, marges latérales de {spacing.gutter} sur mobile. Mise en page de livre : texte aligné à gauche, colonnes asymétriques (un tiers texte, deux tiers image sur l'accueil), filets horizontaux pour séparer, beaucoup de blanc vertical ({spacing.xxl} entre sections sur desktop, {spacing.xl} sur mobile). Les cartes de menus sont des colonnes de lignes, pas des grilles de cartes.

## Elevation & Depth

Aucune ombre, aucun flou, aucun verre. La profondeur vient du papier : Paper deep pour un encadré, un filet {colors.rule} pour une séparation.

## Shapes

Angles droits partout. Seul le bouton principal prend {rounded.sm}, l'arrondi d'un carton découpé au massicot. Les photos sont rectangulaires, sans coins arrondis, sans masques.

## Motion & Micro-interaction

Le carton ne bouge pas. Survols et focus en {motion.state-change} (couleur, soulignement). Entre deux pages, un fondu enchaîné natif de {motion.page-change} (transitions de vue entre documents), désactivé avec `prefers-reduced-motion`. Pas d'apparition au défilement, pas de parallaxe, pas de carrousel automatique.

## Voice & Content Strategy

- **Ton :** précis, chaleureux, sobre. Des faits (plats, prix, jours) plutôt que des superlatifs. Pas de point d'exclamation.
- **Casse :** capitale initiale seulement, pour titres, boutons et menus.
- **Vocabulaire :** « la carte », « les menus », « la maison », « la villa Barabas ». Les menus gardent leur nom exact entre guillemets français : « Tendance de saison », « Balade ».
- **Boutons :** un verbe qui dit le résultat : « Réserver une table », « Appeler le 081 46 23 65 », « Voir la carte ».
- **Données manquantes :** écrites en clair « à confirmer », jamais inventées.
- **Nombres :** prix « 73 € » (espace insécable avant €), heures « 12 h », dates « 26 avril ».

## Components

- **button-primary** : fond Brick, texte On brick, étiquette en capitales, {rounded.sm}. Un seul par écran : « Réserver une table ».
- **button-quiet** : lien souligné en capitales espacées, sans fond, pour l'action secondaire.
- **menu-line** : nom du plat en Old Standard {typography.dish}, points de conduite, prix en Franklin tabulaire ; description dessous en Ink soft.
- **menu-card** : encadré Paper deep sans bord pour un menu à prix fixe.
- **info-band** : bandeau Pond, texte On pond, en bas de chaque page avant le pied de page : jours d'ouverture, adresse, téléphone.
- **link-inline** : Brick deep, souligné fin décalé de 0,2 em.

## Do's and Don'ts

- **Do** laisser la couleur aux photos : deux encres sur le carton, rien de plus.
- **Do** écrire chaque prix connu tel qu'il figure sur la carte, et « prix à confirmer » sinon.
- **Do** garder les infos pratiques (jours, adresse, téléphone) à un clic de partout.
- **Don't** utiliser Old Standard sous 1,25 rem ni en gras.
- **Don't** ajouter de dégradé, d'ombre portée, de coin arrondi ou d'ornement de « vieux papier » (taches, textures, typographie western) : la référence est un carton propre, pas un décor.
- **Don't** centrer les paragraphes ; seul le titre d'un menu à prix fixe peut l'être.
- **Don't** placer de texte par-dessus une photo.
