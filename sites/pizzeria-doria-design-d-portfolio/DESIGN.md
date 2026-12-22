---
version: alpha
name: Doria — La salle des coffres
description: Système visuel de la maquette Pizzeria Doria (Malonne). Une pizzeria installée dans une ancienne banque — le site emprunte la grammaire du mur de coffres (plaques numérotées, acier brossé, filet tricolore du logo).
colors:
  primary: "#141618"
  steel: "#E6E7E4"
  plate: "#F3F4F1"
  plate-line: "#B7BBBC"
  ink: "#141618"
  ink-muted: "#4A5056"
  vault: "#1A1C1E"
  on-vault: "#ECEDEA"
  on-vault-muted: "#A9AEB2"
  signal: "#B0241B"
  on-signal: "#FFFFFF"
  open: "#1D6B41"
  tricolore-green: "#1E8A4C"
  tricolore-red: "#C8262E"
typography:
  display:
    fontFamily: Archivo
    fontSize: 88px
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: -0.02em
    fontVariation: "'wdth' 72"
  headline:
    fontFamily: Archivo
    fontSize: 44px
    fontWeight: 750
    lineHeight: 1
    letterSpacing: -0.01em
    fontVariation: "'wdth' 75"
  title:
    fontFamily: Archivo
    fontSize: 20px
    fontWeight: 650
    lineHeight: 1.2
  body:
    fontFamily: Archivo
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: Archivo
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
  stamp:
    fontFamily: IBM Plex Mono
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: 0.08em
  price:
    fontFamily: IBM Plex Mono
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.3
    fontFeature: "'tnum' 1"
rounded:
  plate: 2px
  keyhole: 999px
spacing:
  unit: 8px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 32px
  xl: 64px
  xxl: 120px
  gutter: 16px
  measure: 65ch
motion:
  press:
    duration: 120ms
    timingFunction: "cubic-bezier(0.23, 1, 0.32, 1)"
  drawer:
    duration: 280ms
    timingFunction: "cubic-bezier(0.32, 0.72, 0, 1)"
  entrance:
    duration: 560ms
    timingFunction: "cubic-bezier(0.23, 1, 0.32, 1)"
  page:
    duration: 220ms
    timingFunction: "cubic-bezier(0.23, 1, 0.32, 1)"
components:
  page:
    backgroundColor: "{colors.steel}"
    textColor: "{colors.primary}"
  locker-wall:
    backgroundColor: "{colors.plate-line}"
  plaque-caption:
    backgroundColor: "{colors.vault}"
    textColor: "{colors.on-vault-muted}"
  filet-green:
    backgroundColor: "{colors.tricolore-green}"
  filet-red:
    backgroundColor: "{colors.tricolore-red}"
  button-signal:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.on-signal}"
    rounded: "{rounded.plate}"
    typography: "{typography.stamp}"
    padding: 14px
  button-plate:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.ink}"
    rounded: "{rounded.plate}"
    typography: "{typography.stamp}"
    padding: 14px
  locker:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.ink}"
    rounded: "{rounded.plate}"
    padding: 16px
  locker-number:
    textColor: "{colors.ink-muted}"
    typography: "{typography.stamp}"
  plaque:
    backgroundColor: "{colors.vault}"
    textColor: "{colors.on-vault}"
    rounded: "{rounded.plate}"
    padding: 12px
  status-open:
    backgroundColor: "{colors.open}"
    textColor: "{colors.on-signal}"
    rounded: "{rounded.keyhole}"
    typography: "{typography.stamp}"
  price-tag:
    textColor: "{colors.ink}"
    typography: "{typography.price}"
---

# Doria — La salle des coffres

## Overview

**Thèse.** Pizzeria Doria n'est pas « une pizzeria italienne de plus » : depuis mai 2023, on y dîne dans une ancienne banque restaurée de Malonne, entre les casiers de la salle des coffres. Le site ne raconte pas ce lieu, il **en reprend la grammaire** : un mur de plaques d'acier numérotées, des tampons en chasse fixe, une plaque noire laquée pour le logo, et le filet vert-blanc-rouge du logo comme seule couleur décorative.

**Recherche (Refero, mode hors-ligne : MCP indisponible, références embarquées + matière réelle).**
- Source primaire (verrouillée) : la photo client `01-salle-des-coffres.jpg` — mur de casiers gris acier, poignées doubles, numérotation, tables bois et chaises métal noires. C'est le seul actif photographique de qualité et le plus singulier du dossier.
- Source secondaire 1 : le logo (`05-logo-doria.png`) — blanc sur noir, filet tricolore entre les capitales de PIZZERIA. On en garde la plaque noire et le filet, pas la calligraphie (réservée à l'image du logo).
- Source secondaire 2 : signalétique industrielle / plaques gravées (craft refs `typography.md` § tabular numbers, ALL CAPS tracking) — chiffres en chasse fixe, capitales espacées.
- Garde-fous : `anti-ai-slop.md` (#3 pas de sombre par défaut, #4 pas d'éditorial crème + serif + italique, #2 pas de cartes décoratives, #7 pas de moyenne des références).

**Reference lock.**
- Primaire : mur de coffres (grille de plaques numérotées, acier clair, lignes fines).
- Préserver : canevas acier clair froid ; grille de casiers à filets 1px ; numéros tamponnés en mono ; plaque noire du logo ; rayon quasi nul (2px).
- Emprunter seulement : filet tricolore (logo) comme signature fine ; capitales espacées mono (signalétique).
- Rôles : `signal` (rouge) = actions d'appel/réservation uniquement ; `open` (vert) = statut « ouvert » uniquement ; `tricolore-*` = filet décoratif uniquement, jamais en fond ni en texte.
- Médias : photos réelles (coffres, bouchons, assiettes) ; 2 photos Unsplash du site actuel marquées « Photo d'illustration » en légende.
- Rejeter : crème/terracotta, serif éditorial, script calligraphique en titre, cartes à ombre, hero plein écran flou (la photo fait 640 px de large), dark mode.

**Decision ledger.**

| Décision | Source | Règle de rôle | Pourquoi |
|---|---|---|---|
| Canevas acier clair `steel` + plaques `plate` | photo coffres | fond / surface de casier | le lieu est clair et métallique, pas sombre |
| Grille de casiers numérotés (accueil, carte) | photo coffres | structure de mise en page | signature mémorable, transforme la carte en « coffres » |
| Archivo variable (largeur 72–75) en titres | craft typography.md + signalétique | titres uniquement | grotesque industrielle étroite = lettrage de plaque |
| IBM Plex Mono pour numéros, prix, horaires | craft typography.md § tabular | données chiffrées uniquement | chiffres tabulaires alignés, tampon |
| Plaque noire `vault` pour le logo | logo client | logo + bandeau pratique | le logo n'existe qu'en blanc sur noir |
| Rouge `signal` | brief (réservation réelle) | CTA téléphone/réserver seulement | une seule couleur d'action |
| Vert `open` | horaires réels | pastille « ouvert » seulement | statut calculé en heure de Bruxelles |
| Filet tricolore 3 px | logo | décoratif, une fois par page | rappel d'identité sans folklore |
| Tiroirs `<details>` pour boissons/vins | photo coffres (tiroirs) + MWG accordion | divulgation secondaire | la carte reste lisible, les boissons se rangent |

## Colors

- **Steel** `#E6E7E4` : canevas. **Plate** `#F3F4F1` : face d'un casier. **Plate-line** `#B7BBBC` : filets de 1px entre casiers (jamais pour du texte).
- **Ink** `#141618` (token `primary`) texte principal ; **Ink-muted** `#4A5056` texte secondaire (≥ 7:1 sur steel).
- **Vault** `#1A1C1E` plaque du logo et bandeau pratique, texte `on-vault`.
- **Signal** `#B0241B` : uniquement les actions « Appeler / Réserver / Commander ». **Open** `#1D6B41` : uniquement le statut ouvert.
- **Tricolore** : filet décoratif hérité du logo.

## Typography

Archivo (variable, axes `wght` et `wdth`) en une seule famille : titres serrés (`wdth` 72–75, graisse 750–800, interlignage 0.92–1), texte courant à largeur normale 17 px / 1.6, mesure 65ch. IBM Plex Mono pour tout ce qui est numéroté : numéros de casier, prix (`tnum`), horaires, étiquettes en capitales espacées 0.08em. Échelle fluide par `clamp()` (display 48 → 88 px). Deux familles maximum, contraste de structure (grotesque / mono), conformément à web-typography.

## Layout

Grille de 12 colonnes, gouttière 16 px (mobile) à 32 px, marge latérale 16 px à 390 px. Le motif « mur de casiers » : grille CSS à filets de 1 px (`gap: 1px` sur fond `plate-line`), chaque cellule porte un numéro mono en haut à gauche et deux « poignées » (points) en bas. Rythme vertical par multiples de 8 px ; sections espacées de 64 à 120 px.

## Elevation & Depth

Aucune ombre portée. La profondeur vient de la plaque noire et d'un liseré clair interne de 1 px (`inset`) qui imite le chant d'une plaque emboutie.

## Shapes

Rayon 2 px partout (plaques métalliques). Seule exception : la pastille de statut et le « trou de serrure » (999 px).

## Motion & Micro-interaction

Peu de mouvement, uniquement utile : entrée du hero une fois par visite (titre puis support, 560 ms ease-out, décalages 0/90/160 ms, décor en fondu seul), tiroirs de la carte 280 ms (courbe tiroir), pression des boutons `scale(0.97)` 120 ms, transition entre pages en fondu 220 ms. Tout est désactivé sous `prefers-reduced-motion` (états finaux conservés). Pas de mouvement au survol fréquent, pas d'animation au clavier.

## Voice & Content Strategy

Français sobre, phrases courtes, faits vérifiés uniquement (dossier du 19/11/2026). Les numéros de casier sont un jeu de mise en page, pas une information. Tout manque est omis ou marqué « à confirmer ». Prix au format belge `9,50 €`.

## Components

- **button-signal** : action réelle (tel:, pizzy.be). **button-plate** : navigation secondaire.
- **locker** : cellule de la grille (plat, info). **locker-number** : tampon mono.
- **plaque** : logo noir. **status-open** : pastille de statut. **price-tag** : prix mono tabulaire.

## Do's and Don'ts

- Faire : garder la grille de casiers visible, aligner les prix, légender les photos d'illustration.
- Ne pas faire : utiliser le rouge en fond décoratif, la calligraphie en titre, des cartes à ombre, inventer des avis ou un outil de réservation en ligne.
