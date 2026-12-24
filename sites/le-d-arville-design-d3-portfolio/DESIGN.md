---
version: alpha
name: Le D'Arville — La vague
description: Site vitrine du D'Arville (Wierde), direction « La vague », tirée du lambris ondulé bleu nuit de la salle (photo 10-salle-bleue.jpg).
colors:
  bois: "#f4d9a8"
  bois-ombre: "#e9c78c"
  lambris: "#0f2a47"
  lambris-profond: "#091c31"
  lisiere: "#e8a54b"
  encre: "#0f2a47"
  encre-douce: "#5a4630"
  creme: "#f8ead2"
  brume: "#a8b8c8"
typography:
  display:
    fontFamily: Alegreya
    fontSize: 4.5rem
    fontWeight: 700
    lineHeight: 1
    letterSpacing: -0.015em
  h1:
    fontFamily: Alegreya
    fontSize: 3.25rem
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: -0.01em
  h2:
    fontFamily: Alegreya
    fontSize: 2.25rem
    fontWeight: 600
    lineHeight: 1.12
  h3:
    fontFamily: Alegreya
    fontSize: 1.375rem
    fontWeight: 600
    lineHeight: 1.25
  body:
    fontFamily: Alegreya Sans
    fontSize: 1.125rem
    fontWeight: 400
    lineHeight: 1.6
  lead:
    fontFamily: Alegreya Sans
    fontSize: 1.375rem
    fontWeight: 400
    lineHeight: 1.5
  plat:
    fontFamily: Alegreya Sans
    fontSize: 1.1875rem
    fontWeight: 700
    lineHeight: 1.3
  prix:
    fontFamily: Alegreya Sans
    fontSize: 1.1875rem
    fontWeight: 500
    lineHeight: 1.3
    fontFeature: '"tnum" 1, "lnum" 1'
  label:
    fontFamily: Alegreya Sans
    fontSize: 0.9375rem
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: 0.01em
rounded:
  none: 0px
  sm: 3px
  pill: 999px
spacing:
  xs: 0.5rem
  sm: 1rem
  md: 1.5rem
  lg: 2.5rem
  xl: 4rem
  xxl: 7rem
  gutter: 1.25rem
  measure: 66ch
motion:
  vague:
    duration: 600ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  survol:
    duration: 160ms
    timingFunction: ease-out
  appui:
    duration: 120ms
    timingFunction: ease-out
components:
  bouton-principal:
    backgroundColor: "{colors.lambris}"
    textColor: "{colors.creme}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: 14px 24px
  bouton-principal-sur-lambris:
    backgroundColor: "{colors.lisiere}"
    textColor: "{colors.lambris}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: 14px 24px
  surface-bois:
    backgroundColor: "{colors.bois}"
    textColor: "{colors.encre}"
  surface-lambris:
    backgroundColor: "{colors.lambris}"
    textColor: "{colors.creme}"
  ligne-de-carte:
    textColor: "{colors.encre}"
    typography: "{typography.plat}"
  description-de-plat:
    textColor: "{colors.encre-douce}"
    typography: "{typography.body}"
  filet-de-carte:
    backgroundColor: "{colors.bois-ombre}"
    height: 1px
  texte-secondaire-sur-lambris:
    textColor: "{colors.brume}"
    typography: "{typography.body}"
  pied-de-page:
    backgroundColor: "{colors.lambris-profond}"
    textColor: "{colors.brume}"
---

## Overview

**La vague.** Le site est bâti comme la salle bleue du D'Arville : en haut, le bois blond éclairé par une lisière de lumière ; en bas, le lambris bleu nuit découpé en ondulation. La frontière entre les deux fonds est toujours la même vague, tracée d'après la crête du lambris (`da/01-direction-artistique.md`, photo `10-salle-bleue.jpg`). Le bois accueille (récit, lieu), le bleu sert (carte, menus, réserver).

### Principes d'implémentation (issus de `website-art-direction`, vérifiés contre la direction choisie)
- **Typographie** : Alegreya (serif calligraphique, contraste moyen, rythme de plume proche du tracé de la vague) pour le nom et les titres ; Alegreya Sans pour la carte, l'interface et le texte courant. Pas de mot isolé en italique ou en couleur, pas de sur-titres en capitales, pas de numérotation « 01 · ». Prix en chiffres tabulaires.
- **Couleur** : deux fonds seulement, « bois » `#f4d9a8` et « lambris » `#0f2a47` ; « lisière » `#e8a54b` réservée à la crête de la vague, au bouton principal sur fond bleu, au soulignement de la page active. Pas de dégradé décoratif.
- **Espacement** : rythme ample sur le bois (`xxl` entre sections), plus serré sur le lambris (`xl`), là où l'on agit. Colonne de lecture ≤ 66ch.
- **Imagerie** : traitement commun « voile du lambris » (ci-dessous) ; une photo héros par page ; la vague sert de substitut graphique là où il n'y a pas de photo.
- **Hiérarchie** : nom → vague → action (réserver / appeler). La carte se lit comme une ardoise : plat, description, prix alignés à droite.

### Traitement photo commun (issu de `design-imagery-photography`)
- Toutes les photos : `filter: saturate(.82) contrast(1.04)` pour calmer le HDR de 2018.
- Texte sur photo : uniquement avec un voile bleu nuit `#0f2a47` (82 % → 0 %) partant du bord du texte.
- Ratios autorisés : 21:9 (héros desktop), 3:2 (support), 2:3 (support portrait, héros mobile). Toujours `aspect-ratio` + `object-fit: cover`, `object-position` = point focal de l'inventaire.
- Fond de chargement et d'erreur des cadres : lambris.
- Affectation et inventaire : `da/02-direction-photo.md`.

## Colors

- **Bois (#f4d9a8)** : fond principal, le mur de bois blond éclairé. Ni crème ni ivoire : un ambre clair, mesuré sur la photo.
- **Bois-ombre (#e9c78c)** : filets et fonds secondaires sur le bois (lignes de la carte).
- **Lambris (#0f2a47)** : le bleu nuit du lambris ; second fond, texte principal sur le bois, bouton principal.
- **Lambris-profond (#091c31)** : pied de page uniquement.
- **Lisière (#e8a54b)** : la lumière qui court sur la crête ; accent rare (crête, bouton sur bleu, page active). Jamais en fond de section, jamais en texte sur le bois.
- **Encre (#0f2a47)** et **encre-douce (#5a4630, 6:1 sur bois)** : texte sur bois.
- **Crème (#f8ead2, 12:1 sur lambris)** et **brume (#a8b8c8, 7:1 sur lambris)** : texte sur lambris.

## Typography

Échelle de rapport 1,25 à 1,4 selon le niveau, fluide par `clamp()` entre 390 et 1440 px. Corps à 18 px (1,125rem), interligne 1,6. Titres en Alegreya 600/700, interligne serré (1 à 1,25), `text-wrap: balance`. Prose en `text-wrap: pretty`. Polices auto-hébergées en WOFF2 (sous-ensemble latin, ≈ 115 Ko), `font-display: swap`, préchargement de la seule Alegreya.

## Layout

Grille fluide à marges `clamp(1.25rem, 5vw, 5rem)` ; largeur maximale 84rem pour les compositions, 66ch pour la prose. Pas de conteneur unique centré : chaque section choisit sa forme d'après son contenu (plans dans `da/04-plans-de-sections.md`). Points de rupture : 900 px (héros 21:9 ↔ 2:3) et 640 px.

## Elevation & Depth

Aucune ombre portée. La profondeur vient du changement de fond (bois → lambris) et de la vague.

## Shapes

Angles droits pour les photos et les blocs ; boutons en pilule (seule forme arrondie, pour être reconnus comme actions). La vague : un tracé SVG de 4 ondulations sur la largeur, amplitude 24 à 48 px, crête soulignée d'un filet lisière de 2 px.

## Motion & Micro-interaction

Mouvement discret, jamais nécessaire à la lecture. Survol des liens et boutons : 160 ms ease-out ; appui : `scale(.97)` 120 ms. La crête de la vague s'allume (le filet lisière se dessine) une fois au chargement de l'accueil, 600 ms, désactivé sous `prefers-reduced-motion`. Aucun contenu à opacité nulle au départ.

## Voice & Content Strategy

Français, phrases courtes, faits tirés des données. Pas de mention de méthode ni de doute visible. Ce qui manque est dit en formule client (« Heures précises au téléphone », « Prix des desserts sur place »).

## Components

- `bouton-principal` (sur bois) et `bouton-principal-sur-lambris` (sur bleu).
- `ligne-de-carte` : nom du plat en Alegreya Sans 700, description en encre-douce, prix aligné à droite en chiffres tabulaires, filet bois-ombre pointillé entre nom et prix.
- `surface-bois`, `surface-lambris` : les deux fonds ; la transition entre eux est toujours la vague.

## Do's and Don'ts

- Do : une vague par changement de fond, jamais une vague décorative isolée.
- Do : une seule photo héros par page, voile sous texte.
- Don't : cartes à coins arrondis, rangées de 3 cartes, compteurs, icônes de puce, numéros de section.
- Don't : redessiner l'enseigne ou l'anneau orange (pas de logo improvisé) ; le nom est composé en Alegreya.
- Don't : agrandir une photo au-delà de sa largeur native / 1,2.
