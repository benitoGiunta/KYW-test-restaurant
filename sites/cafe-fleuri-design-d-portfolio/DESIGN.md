---
version: alpha
name: Café Fleuri — Fleur-œuf
description: Système visuel du Café Fleuri (café-brunch, Namur). Affiche de brunch claire, grotesque variable condensée, framboise pour l'action, fleurs-œufs géométriques à la place des photos.
colors:
  primary: "#C8194E"
  primary-pressed: "#A8103B"
  on-primary: "#FFFFFF"
  secondary: "#2F6B48"
  tertiary: "#FFC531"
  on-tertiary: "#14261D"
  neutral: "#FFF7F8"
  surface: "#FFF7F8"
  surface-sunk: "#F6E4E8"
  petal: "#FFFFFF"
  on-surface: "#14261D"
  on-surface-muted: "#4A5A51"
  line: "#E6CFD5"
typography:
  display-hero:
    fontFamily: Bricolage Grotesque
    fontSize: 224px
    fontWeight: 800
    lineHeight: 0.82
    letterSpacing: -0.03em
    fontVariation: "'wdth' 75, 'opsz' 96"
  headline-lg:
    fontFamily: Bricolage Grotesque
    fontSize: 64px
    fontWeight: 760
    lineHeight: 0.95
    letterSpacing: -0.02em
    fontVariation: "'wdth' 78, 'opsz' 96"
  headline-md:
    fontFamily: Bricolage Grotesque
    fontSize: 40px
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: -0.015em
    fontVariation: "'wdth' 82, 'opsz' 60"
  headline-sm:
    fontFamily: Bricolage Grotesque
    fontSize: 26px
    fontWeight: 650
    lineHeight: 1.15
    letterSpacing: -0.01em
    fontVariation: "'wdth' 90, 'opsz' 32"
  body-lg:
    fontFamily: Bricolage Grotesque
    fontSize: 21px
    fontWeight: 400
    lineHeight: 1.5
    fontVariation: "'wdth' 100, 'opsz' 18"
  body-md:
    fontFamily: Bricolage Grotesque
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.6
    fontVariation: "'wdth' 100, 'opsz' 14"
  label-md:
    fontFamily: Bricolage Grotesque
    fontSize: 15px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0.01em
    fontVariation: "'wdth' 100, 'opsz' 14"
  label-caps:
    fontFamily: Bricolage Grotesque
    fontSize: 13px
    fontWeight: 650
    lineHeight: 1.2
    letterSpacing: 0.12em
    fontVariation: "'wdth' 100, 'opsz' 12"
  price:
    fontFamily: Bricolage Grotesque
    fontSize: 56px
    fontWeight: 760
    lineHeight: 1
    letterSpacing: -0.02em
    fontFeature: "'tnum' 1"
    fontVariation: "'wdth' 75, 'opsz' 96"
  sm:
    display-hero:
      fontFamily: Bricolage Grotesque
      fontSize: 92px
      fontWeight: 800
      lineHeight: 0.84
      letterSpacing: -0.03em
      fontVariation: "'wdth' 75, 'opsz' 96"
    headline-lg:
      fontFamily: Bricolage Grotesque
      fontSize: 44px
      fontWeight: 760
      lineHeight: 0.98
      letterSpacing: -0.02em
      fontVariation: "'wdth' 78, 'opsz' 96"
rounded:
  none: 0px
  sm: 6px
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  2xl: 64px
  3xl: 112px
  measure: 40em
  page-max: 1320px
  sm-gutter: 16px
  lg-gutter: 48px
motion:
  state-change:
    duration: 140ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  press:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  surface-enter:
    duration: 520ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  bloom:
    duration: 720ms
    delay: 120ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  menu-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  page-change:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    padding: 14px
    height: 48px
  button-primary-pressed:
    backgroundColor: "{colors.primary-pressed}"
    textColor: "{colors.on-primary}"
  button-quiet:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.full}"
    padding: 14px
  band-call:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.price}"
  tag-confirm:
    backgroundColor: "{colors.surface-sunk}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.sm}"
    padding: 6px
  page:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
  meta-text:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface-muted}"
  rule:
    backgroundColor: "{colors.line}"
    textColor: "{colors.on-surface}"
  flower-petal:
    backgroundColor: "{colors.petal}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.full}"
  flower-heart:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.on-tertiary}"
    rounded: "{rounded.full}"
  flower-stem:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.secondary}"
---

# Café Fleuri — système « Fleur-œuf »

## Overview

Une **affiche de brunch** plutôt qu'un magazine : fond clair à peine framboisé, une seule famille grotesque variable (Bricolage Grotesque) poussée en condensé très gras pour les titres, une encre vert-noir et un seul accent fort, la framboise, réservé à l'action (appeler) et à un bandeau d'appel par page. Il n'existe aucune photo du lieu : l'image est portée par un motif code-natif assumé, la **fleur-œuf** (pétales blancs en cercles, cœur jaune d'œuf au plat, tige verte), qui joue sur le nom (Café *Fleuri*, rue des Fossés *Fleuris*) et sur l'offre (brunch, œufs Benedict). Ton : joyeux, net, honnête sur ce qui n'est pas confirmé.

Le site doit tenir sans photo, rester lisible d'abord (carte, téléphone, adresse) et ne jamais présenter une donnée incertaine comme sûre.

## Colors

Encre vert-noir sur fond rosé très clair ; framboise pour agir ; jaune d'œuf et vert tige uniquement dans les fleurs.

- **Primary — Framboise (#C8194E)** : bouton « Appeler », liens actifs, bandeau d'appel. Jamais en décor. Clin d'œil à la limonade framboise maison citée dans les avis. Pressé : #A8103B.
- **Secondary — Vert tige (#2F6B48)** : tiges et feuilles des fleurs-œufs, rien d'autre.
- **Tertiary — Jaune d'œuf (#FFC531)** : cœur des fleurs-œufs uniquement (décoratif, jamais pour du texte d'information).
- **Neutral / Surface (#FFF7F8)** : fond de toutes les pages (rosé froid, pas crème).
- **Surface-sunk (#F6E4E8)** : étiquettes « à confirmer » et zones en retrait.
- **On-surface (#14261D)** : texte principal (contraste 15:1). **On-surface-muted (#4A5A51)** : métadonnées et sources (6,9:1).
- **Line (#E6CFD5)** : filets de séparation (pas de cartes).

## Typography

Une seule famille, **Bricolage Grotesque** (variable : graisse 200–800, chasse 75–100, taille optique 12–96), auto-hébergée en WOFF2 latin (131 Ko, un seul fichier). Les titres jouent la chasse condensée 75–82 et la graisse 700–800 ; le texte courant reste en chasse normale, 18 px, interligne 1,6, mesure 40em (≈ 62 caractères ; en em et non en ch pour que la police de secours ne change pas la largeur). Les prix et le téléphone en chiffres tabulaires. Petites capitales espacées (0,12em) pour les étiquettes. Pas de mot isolé en italique ou en couleur dans les titres.

## Layout

Grille fluide jusqu'à 1320 px, gouttière 16 px mobile / 48 px desktop. Rythme d'espacement 4/8 (4, 8, 16, 24, 40, 64, 112). Composition d'affiche asymétrique : un titre géant qui déborde la grille, des listes numérotées séparées par des filets, jamais de grille de cartes. Mobile d'abord (390 px), le bouton d'appel reste accessible dans l'en-tête.

## Elevation & Depth

À plat. Aucune ombre portée : la hiérarchie vient de l'échelle typographique, des filets (#E6CFD5) et du bandeau framboise plein. Seul l'en-tête collant reçoit un fond opaque et un filet bas.

## Shapes

Deux formes seulement : le **cercle** (pétales, cœur, boutons en pilule) et le **rectangle franc** (bandeaux, sections). Rayon 6 px pour les étiquettes, pilule pour les boutons, 0 pour le reste.

## Motion & Micro-interaction

Peu et utile. Les fleurs du premier écran poussent une seule fois au chargement de l'accueil (montée de 8 % et échelle 0,94 → 1 depuis la base, tête qui pivote de -14°, 720 ms ease-out fort, décalage de 70 ms, la grande en dernier). Les boutons répondent à la pression (échelle 0,97, 160 ms). Le menu mobile s'ouvre depuis son bouton (200 ms, sortie 150 ms). Changement de page : fondu de 220 ms, en-tête immobile. Aucune révélation au défilement : le contenu lu ne bouge pas. Les survols de liens changent la couleur en 140 ms, seulement sur pointeur fin. Pas de boucle, pas de défilement scénarisé. `prefers-reduced-motion` : fondu d'opacité seul pour les fleurs, aucun déplacement, pas de transition de page.

## Voice & Content Strategy

- **Ton** : chaleureux, direct, factuel. Pas de superlatifs inventés, pas de « meilleur brunch de Namur ».
- **Casse** : phrase (majuscule initiale seulement) pour titres, boutons et menus.
- **Termes** : « brunch salé / sucré / mixte », « fait maison », « appeler » (la réservation se fait par téléphone).
- **Actions** : verbe + objet (« Appeler le café », « Voir la carte »).
- **Incertitude** : toute donnée non confirmée porte l'étiquette « à confirmer » et sa source (Petit Futé, info-lux, Restaurant Guru…). Les horaires ne sont jamais affirmés.
- **Nombres** : prix en euros avec virgule et espace insécable (21,95 €), téléphone au format belge +32 81 65 89 15.

## Components

- **button-primary** : pilule framboise, texte blanc, 48 px de haut minimum, icône téléphone SVG à gauche.
- **button-quiet** : pilule transparente à filet encre, pour « Voir la carte ».
- **band-call** : bandeau framboise plein, numéro géant en chiffres tabulaires, un seul par page.
- **tag-confirm** : étiquette rosée, capitales espacées, « à confirmer » + source.
- **flower** : SVG inline, pétales `petal`, cœur `tertiary`, tige `secondary`; décoratif (`aria-hidden`).

## Do's and Don'ts

- Do réserver la framboise à l'action et au bandeau d'appel.
- Do afficher la source et « à confirmer » à côté de chaque prix et de chaque horaire.
- Do utiliser filets et numéros plutôt que des cartes.
- Don't inventer de prix de plat, d'horaire, d'avis, de photo.
- Don't utiliser le jaune d'œuf pour du texte ou un fond de section.
- Don't ajouter d'ombre, de dégradé ou de flou décoratif.
