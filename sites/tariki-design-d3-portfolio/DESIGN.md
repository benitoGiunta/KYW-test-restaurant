---
version: alpha
name: Tariki — la feuille de carte
description: Site de Tariki (Namur) construit comme la carte imprimée du restaurant prolongée à l'écran. Papier blanc, encre noire, ocre de la flamme réservé aux signes, une seule grotesque, une plaque de braises.
colors:
  primary: "#1A1B1A"
  paper: "#FFFFFF"
  ink-soft: "#55564F"
  ocre: "#D1A973"
  ocre-text: "#8C6224"
  rule: "#1A1B1A"
  hairline: "#DCDAD3"
  ember: "#0E0A08"
  on-ember: "#F4EEE4"
typography:
  display:
    fontFamily: Schibsted Grotesk
    fontSize: 4.5rem
    fontWeight: 600
    lineHeight: 1
    letterSpacing: -0.03em
  headline:
    fontFamily: Schibsted Grotesk
    fontSize: 2.25rem
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: -0.02em
  rubric:
    fontFamily: Schibsted Grotesk
    fontSize: 1.0625rem
    fontWeight: 400
    lineHeight: 1.3
  dish:
    fontFamily: Schibsted Grotesk
    fontSize: 1.0625rem
    fontWeight: 700
    lineHeight: 1.3
  body:
    fontFamily: Schibsted Grotesk
    fontSize: 1.0625rem
    fontWeight: 400
    lineHeight: 1.55
  price:
    fontFamily: Schibsted Grotesk
    fontSize: 1.0625rem
    fontWeight: 700
    lineHeight: 1.3
    fontFeature: '"tnum" 1'
  label:
    fontFamily: Schibsted Grotesk
    fontSize: 0.9375rem
    fontWeight: 500
    lineHeight: 1.2
rounded:
  none: 0px
spacing:
  xs: 0.5rem
  sm: 1rem
  md: 1.5rem
  lg: 2.5rem
  xl: 4rem
  xxl: 7rem
  sheet-margin: 4.5rem
  intro-col: 19rem
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  press:
    duration: 100ms
    delay: 0ms
    timingFunction: ease-out
  page-swap:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
components:
  sheet:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.primary}"
  ledger-row:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.primary}"
    typography: "{typography.dish}"
  ledger-description:
    textColor: "{colors.ink-soft}"
    typography: "{typography.body}"
  service-label:
    textColor: "{colors.ocre-text}"
    typography: "{typography.label}"
  rule:
    backgroundColor: "{colors.rule}"
    height: 1px
  hairline:
    backgroundColor: "{colors.hairline}"
    height: 1px
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: 0.875rem 1.25rem
  ember-plate:
    backgroundColor: "{colors.ember}"
    textColor: "{colors.on-ember}"
  ember-caption:
    backgroundColor: "{colors.ember}"
    textColor: "{colors.ocre}"
  flame:
    backgroundColor: "{colors.ocre}"
    textColor: "{colors.primary}"
---

# Tariki — la feuille de carte

## Implementation principles (direction choisie : « La feuille de carte »)

Objet directeur : l'affiche de la carte du soir, `data/restaurants/tariki/photos/06-carte-soir-la-carte.jpg`, et celle du midi, `07-carte-midi.jpg`. Audit et directions : `direction/01-audit.md`, `direction/02-directions.md`.

- **Typography** : une seule grotesque (Schibsted Grotesk), comme l'affiche n'a qu'une famille. Hiérarchie par taille et graisse, jamais par couleur seule. Plats en gras, descriptions en romain, prix en gras à chiffres tabulaires alignés à droite. Rubriques en romain bas de casse, comme « À partager » sur l'affiche. Pas d'italique, pas de capitales espacées en sur-titre, pas de serif d'affichage : le seul titre à empattements est le logo réel (image).
- **Color** : papier blanc et encre noire portent 95 % de la surface. L'ocre de la flamme (#D1A973) ne sert qu'à la flamme vectorisée et aux légendes sur la plaque de braises ; l'ocre texte (#8C6224, 5,4:1) signale ce que l'affiche signale en ocre : « Soir », « Midi », les « ou » de la formule, la ligne de contact. Le noir braise (#0E0A08) n'existe que derrière une photo de feu.
- **Spacing** : marges de feuille larges (4,5 rem à 1440), une colonne d'intro étroite (19 rem) à gauche du contenu principal, comme le texte d'accueil de l'affiche. Les rangées de carte ont un rythme serré (0,9 rem) ; les sections respirent davantage entre elles (7 rem).
- **Imagery** : une plaque de feu par page au plus, jamais de photo décorative. Là où il n'y a pas de photo, la flamme déchirée vectorisée depuis le logo (`src/assets/flamme.svg`) tient lieu d'image. Pas de banque d'images, pas d'arcades.
- **Hierarchy** : la carte est le contenu héros du site. Le premier écran de l'accueil montre déjà des plats et des prix réels. Filets noirs de 1 px entre rubriques (comme l'affiche), repères de coupe aux coins de la feuille sur grand écran.

## Overview

Le site est la carte de Tariki dépliée : chaque page est une feuille blanche à repères de coupe, avec la grille de l'affiche (nom, description, prix), le mot vertical ocre du service, et une seule fenêtre ouverte sur le feu. La personnalité vient de l'objet, pas d'effets : tout ce qui n'est pas sur l'affiche ou sur le logo est exclu.

## Colors

- **Encre** (`primary`, #1A1B1A) : texte, filets, bouton principal.
- **Papier** (`paper`, #FFFFFF) : fond unique des pages.
- **Encre douce** (`ink-soft`, #55564F, 7,4:1) : descriptions de plats et textes secondaires.
- **Ocre flamme** (`ocre`, #D1A973) : flamme vectorisée ; légendes sur fond braise (9:1). Jamais en texte sur blanc.
- **Ocre texte** (`ocre-text`, #8C6224, 5,4:1) : mots de service (Soir, Midi), « ou », ligne de contact.
- **Filet clair** (`hairline`, #DCDAD3) : séparation entre rangées d'un même tableau (horaires).
- **Braise** (`ember`, #0E0A08) et **sur braise** (`on-ember`, #F4EEE4) : uniquement la plaque photo et son voile.

## Typography

Schibsted Grotesk variable (400 à 800), auto-hébergée en WOFF2 (latin + latin-ext pour « turşu »), `font-display: swap`, préchargée. Échelle de rapport 1,25 environ, fluide entre 390 et 1440 px :

| Rôle | 390 px | 1440 px | Graisse | Interligne |
|---|---|---|---|---|
| display (titre de page) | 2,6 rem | 4,5 rem | 600 | 1,0 |
| headline (titre de section) | 1,6 rem | 2,25 rem | 600 | 1,08 |
| statement (phrase de chemin) | 1,6 rem | 2,9 rem | 500 | 1,15 |
| dish / price | 1,0625 rem | 1,0625 rem | 700 | 1,3 |
| body | 1,0625 rem | 1,0625 rem | 400 | 1,55 |
| label (service, nav) | 0,9375 rem | 0,9375 rem | 500 | 1,2 |

Mesure : 34 à 62 caractères pour la prose ; `text-wrap: balance` sur les titres, `pretty` sur les paragraphes. Prix : `font-variant-numeric: tabular-nums`, sans symbole € répété dans la grille (l'unité est dite une fois, en tête de carte), comme sur l'affiche.

## Layout

- Feuille : conteneur de 84 rem maximum, marges 4,5 rem à 1440 px, 1,25 rem à 390 px. Repères de coupe (4 équerres de 18 px, filet 1 px) aux coins de la feuille à partir de 1024 px.
- Grille de feuille : colonne d'intro 19 rem + colonne principale ; sous 900 px, une seule colonne.
- Grille de carte (rangée) : nom 14 rem / description 1fr / prix 3 rem à droite ; sous 640 px, nom et prix sur une ligne, description en dessous.
- Mot de service vertical (Soir, Midi) dans une gouttière de 2 rem à droite de la grille de carte, collant en haut de la section sur grand écran.

## Elevation & Depth

Aucune ombre, aucune superposition de cartes. La profondeur vient d'une seule chose : la plaque de braises, sombre, posée dans la feuille.

## Shapes

Angles droits partout (`rounded.none`). Les seules formes non rectangulaires sont la flamme déchirée vectorisée et la photo de feu.

## Direction photo (skill design-imagery-photography)

Inventaire (script hors dépôt `inventaire.py`, point focal = barycentre des 5 % de pixels les plus saillants, largeur max = native / 1,2) :

| Fichier | Dimensions | Sujet | Point focal | Largeur max affichée | Statut |
|---|---|---|---|---|---|
| 01-braises.jpg | 1920×1080 | braises, bûche incandescente, flamme floue en haut, noir à gauche | 0,49 / 0,43 | 1600 px | héros accueil ; bande de soutien sur Chemin |
| 02-feu-de-camp.jpg | 1024×1024 | feu de bois dans un brasero, fond noir | 0,47 / 0,55 | 853 px (affichée ≤ 560 px) | héros Chemin |
| 04-logo-fond-noir.png (recadré 411×381) | — | logo, fond transparent | — | 342 px (affiché ≤ 260 px) | en-tête de feuille |
| 03-arcades.jpg | 1856×1472 | rendu de synthèse, pas le lieu | — | — | écartée |
| 05, 06, 07 (affiches) | ~1000×1450 | cartes imprimées | — | — | objet directeur, transcrites en HTML, pas affichées |

- **DA photo** : sujet = le feu seul (braise, flamme), jamais de plat simulé ; température chaude (2000 à 2500 K, rouge-orangé) ; contraste fort, noirs bouchés conservés ; profondeur faible (flou de flamme) ; aucune présence humaine.
- **Ratios** (3) : 16:9 pour la plaque de braises sur grand écran, 4:5 pour la même photo recadrée sur mobile (recadrage 864×1080 centré sur la bûche, x = 566 à 1430), 1:1 pour le feu de camp.
- **Héros** : accueil = braises ; carte = flamme vectorisée (substitut) ; chemin = feu de camp ; infos = flamme vectorisée (substitut, autre cadrage). Aucune photo sur deux héros.
- **Traitement commun** : `filter: contrast(1.06) saturate(.9)` pour accorder les deux feux ; grain 4 % (bruit SVG en `mix-blend-mode: overlay`) ; voile `linear-gradient(to top, rgba(14,10,8,.82), transparent 62%)` sous tout texte posé sur photo. Fond de plaque = braise #0E0A08 (pas de bord blanc autour du noir photo).
- **Affectation** : une photo au plus une fois par page ; braises : accueil (héros) et chemin (bande de soutien) ; feu de camp : chemin (héros) seulement.
- **Substitut** : la flamme déchirée du logo, vectorisée (`src/assets/flamme.svg`, 269×373, contours tracés depuis le PNG), en ocre flamme, grande, coupée par le bord de la feuille.
- **Livraison** : `astro:assets`, AVIF + WebP, largeurs ≤ largeur max ; héros `fetchpriority="high"`, `loading="eager"` ; autres `lazy` ; `width`/`height` et `aspect-ratio` réservés.

## Motion & Micro-interaction

Le papier ne bouge pas. Seuls répondent : liens (soulignement qui s'épaissit, 120 ms), bouton (pression `scale(.97)`, 100 ms), changement de page (fondu enchaîné natif de 180 ms via `@view-transition`). Aucune animation d'entrée au défilement, aucun compteur. `prefers-reduced-motion: reduce` supprime transitions et fondu.

## Voice & Content Strategy

Phrases courtes, au présent, à la première personne du pluriel comme l'affiche (« nous »). Faits tirés de `donnees.json` seulement ; ce qui manque est omis ou dit en formule client. Aucune note de méthode. Prix en euros entiers, sans « € » dans la grille.

## Components

- **sheet** : feuille blanche avec repères de coupe.
- **ledger-row** : rangée de carte nom / description / prix.
- **service-label** : mot vertical ocre (Soir, Midi).
- **rule / hairline** : filet noir entre rubriques, filet clair entre jours.
- **button-primary** : rectangle noir, texte blanc, sans arrondi.
- **ember-plate / ember-caption** : plaque photo de feu et sa légende ocre.
- **flame** : flamme déchirée ocre.

## Do's and Don'ts

- Do : montrer des plats et des prix réels dès le premier écran.
- Do : réserver l'ocre texte aux mots que l'affiche met en ocre.
- Don't : crème, serif d'affichage, mot en italique coloré.
- Don't : rangées de cartes, numéros de section, sur-titres en capitales, pastilles.
- Don't : photo d'arcades, image de banque, photo agrandie au-delà de native / 1,2.
- Don't : logo sur fond sombre (il n'existe qu'en noir).
