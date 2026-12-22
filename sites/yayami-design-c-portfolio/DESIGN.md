---
version: alpha
name: Yayami Sushi — Ardoise et vermillon
description: Système visuel de la vitrine Yayami Sushi (Namur) — surface d'ardoise laquée, papier de riz, un seul rouge vermillon façon sceau.
colors:
  primary: "#E8432D"
  on-primary: "#120F0D"
  primary-strong: "#F05A43"
  secondary: "#B9AFA3"
  tertiary: "#D9B26B"
  neutral: "#0F0D0C"
  surface: "#0F0D0C"
  surface-raised: "#191614"
  surface-sunken: "#0A0908"
  on-surface: "#F3EDE3"
  on-surface-muted: "#B9AFA3"
  outline: "#3A332E"
  paper: "#F3EDE3"
  on-paper: "#1B1714"
  on-paper-muted: "#5E554D"
  focus: "#F3C66B"
typography:
  display:
    fontFamily: Shippori Mincho
    fontSize: 88px
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Shippori Mincho
    fontSize: 56px
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: -0.015em
  headline-md:
    fontFamily: Shippori Mincho
    fontSize: 36px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Shippori Mincho
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.25
  body-lg:
    fontFamily: IBM Plex Sans
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.6
  body-md:
    fontFamily: IBM Plex Sans
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: IBM Plex Sans
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
  price:
    fontFamily: IBM Plex Sans
    fontSize: 17px
    fontWeight: 500
    lineHeight: 1.4
    fontFeature: '"tnum" 1, "lnum" 1'
  label-md:
    fontFamily: IBM Plex Sans
    fontSize: 13px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0.14em
rounded:
  none: 0px
  sm: 2px
  md: 4px
  full: 999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 32px
  xl: 64px
  xxl: 128px
  gutter-mobile: 16px
  gutter-desktop: 48px
  container-max: 1320px
  measure: 64ch
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 320ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
  page-transition:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.sm}"
    padding: 16px
  button-primary-hover:
    backgroundColor: "{colors.primary-strong}"
    textColor: "{colors.on-primary}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-md}"
    rounded: "{rounded.sm}"
    padding: 16px
  menu-row:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
  menu-price:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.tertiary}"
    typography: "{typography.price}"
  menu-note:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface-muted}"
    typography: "{typography.body-sm}"
  card-raised:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: 32px
  paper-band:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.on-paper}"
    padding: 64px
  paper-note:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.on-paper-muted}"
    typography: "{typography.body-sm}"
  nav-link-current:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    typography: "{typography.label-md}"
  page:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
  footer-band:
    backgroundColor: "{colors.surface-sunken}"
    textColor: "{colors.on-surface-muted}"
    typography: "{typography.body-sm}"
  focus-ring:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.focus}"
    size: 3px
  seal:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.sm}"
    size: 56px
---

# Yayami Sushi — Ardoise et vermillon

## Overview

Yayami Sushi est un comptoir japonais du 15 rue de Bruxelles, à Namur, qui se présente lui-même comme « Japanese Sushi & take away » : on commande, on vient chercher, on se fait livrer. La vitrine doit donc être **une carte avant tout** : lisible d'un coup d'œil sur un téléphone, avec les vrais prix et le numéro à un pouce.

Parti pris : **l'ardoise laquée**. Les meilleures photos de la maison sont prises sur fond noir (nigiri saumon, maki, gyoza, wakame) ; la page reprend ce noir chaud comme surface, de sorte que les plats flottent sans cadre, comme posés sur un plateau. Le texte est couleur papier de riz, et un seul rouge vermillon — celui du logo, et des sceaux *hanko* — signe les actions. Une bande « papier » claire interrompt ponctuellement le noir pour les informations pratiques, comme un ticket de commande glissé sous le plateau.

Ton : calme, précis, artisanal. Pas d'exotisme de décor (ni lanternes, ni pinceaux, ni fleurs de cerisier en fond), pas de faux idéogrammes décoratifs.

## Colors

- **Ardoise (#0F0D0C, `neutral` / `surface`)** : noir chaud, légèrement brun, qui épouse le fond des photos studio. Surface de toutes les pages.
- **Ardoise relevée (#191614, `surface-raised`)** : panneaux de menus et box, sans ombre.
- **Papier de riz (#F3EDE3, `on-surface` / `paper`)** : texte courant sur ardoise, et fond des bandes claires.
- **Cendre (#B9AFA3, `secondary`)** : métadonnées (« 2 pièces », numéros de plats, légendes). Contraste AA sur ardoise.
- **Vermillon (#E8432D, `primary`)** : l'unique couleur d'action — bouton d'appel, lien courant, sceau de section. Le texte posé dessus est l'ardoise (`on-primary`), jamais le blanc (contraste insuffisant).
- **Sésame doré (#D9B26B, `tertiary`)** : les prix, et seulement eux, pour que l'œil les trouve en colonne.
- **Ambre (#F3C66B, `focus`)** : anneau de focus clavier, visible sur ardoise comme sur papier.

## Typography

Deux familles, contraste de structure (serif / sans) et d'époque :

- **Shippori Mincho** (titres, « type for a moment ») : un mincho japonais dont les capitales et bas de casse latins gardent l'attaque pointue du pinceau. Graisse 600 uniquement. Interlignage serré (1,02 à 1,25), approche légèrement resserrée aux grandes tailles, `text-wrap: balance`.
- **IBM Plex Sans** (texte, carte, interface, « type to live with ») : humaniste, grand œil, chiffres tabulaires et alignés pour les colonnes de prix (`price` : `tnum`, `lnum`). Corps 17 px minimum (`body-md`), 20 px pour les chapôs, interlignage 1,6, mesure ≤ 64ch.
- **Étiquettes** (`label-md`) : Plex Sans 600, capitales espacées de 0,14em, réservées aux sur-titres courts et boutons — jamais pour du texte courant.
- Échelle : ratio ≈ 1,5 entre niveaux (24 → 36 → 56 → 88), fluide via `clamp()` avec un maximum ≤ 2,5 × le minimum pour que le zoom 200 % reste effectif.
- Chargement : Google Fonts, `display=swap`, sous-ensemble latin, `font-size-adjust: from-font` pour stabiliser les replis (Georgia, système).

## Layout

Grille fluide sur mobile (gouttière 16 px), largeur maximale 1320 px sur desktop (gouttière 48 px). Échelle d'espacement en base 8 (4 → 128). Les sections respirent par grands blancs verticaux (`xl`, `xxl`) plutôt que par des filets. La carte se lit en colonnes : nom à gauche, pointillés de conduite, prix à droite en chiffres tabulaires. Texte courant plafonné à `measure` (64ch).

## Elevation & Depth

Aucune ombre portée. La profondeur vient des **tons d'ardoise** (`surface-sunken` < `surface` < `surface-raised`) et des photos détourées sur noir qui semblent posées sur la page. Les filets (`outline`, 1 px) séparent les lignes de carte.

## Shapes

Formes architecturales : angles nets (0 à 2 px) pour les boutons et le sceau, 4 px pour les panneaux. Seuls les éléments ronds sont les pastilles de numéros de plats.

## Motion & Micro-interaction

Mouvement rare et feutré. Les retours d'état (survol, focus) en 120 ms. Les photos entrent dans la vue par un léger fondu-montée lié au défilement (scroll-driven, CSS uniquement), et la navigation entre pages par un fondu croisé (`@view-transition`). Tout le mouvement est activé uniquement sous `prefers-reduced-motion: no-preference` ; rien ne boucle, rien ne clignote.

## Voice & Content Strategy

- **Ton** : sobre, concret, chaleureux sans superlatifs. Pas de « meilleur sushi de Namur », pas de points d'exclamation.
- **Casse** : phrase (sentence case) partout ; les noms de plats gardent la graphie de la carte du restaurant.
- **Terminologie** : « commander » (en ligne ou par téléphone), « à emporter », « livraison ». Pas de réservation de table : la maison n'en propose pas.
- **Boutons** : verbe + objet (« Appeler le 081 34 37 89 », « Commander en ligne », « Voir la carte »).
- **Données** : prix au format belge `4,50 €` ; heures `12 h – 14 h`. Ce qui n'est pas connu est omis ou marqué « à confirmer », jamais inventé.

## Components

- **button-primary** : vermillon, texte ardoise, étiquette en capitales ; un seul par écran (l'appel ou la commande).
- **button-secondary** : contour papier sur ardoise.
- **menu-row / menu-price / menu-note** : ligne de carte — nom, pointillés, prix doré tabulaire, précision en cendre.
- **card-raised** : panneau de menu ou box, ardoise relevée.
- **paper-band / paper-note** : bande claire pour horaires, adresse et livraison.
- **seal** : carré vermillon de 56 px portant le numéro de section, comme un tampon.
- **nav-link-current** : lien de la page courante en vermillon, souligné (jamais la couleur seule).

## Do's and Don'ts

- Do : afficher les vrais prix de la carte, en chiffres tabulaires, alignés à droite.
- Do : garder le téléphone cliquable (`tel:`) visible sur chaque page.
- Do : maintenir un contraste AA (4,5:1) pour tout texte, y compris les métadonnées en cendre.
- Don't : poser du texte blanc sur le vermillon.
- Don't : utiliser le doré pour autre chose que les prix.
- Don't : inventer histoire, avis, chef ou date d'ouverture ; pas de bandeau « fermé ».
- Don't : décor « japonisant » de pacotille (lanternes, fleurs de cerisier, faux kanji).
