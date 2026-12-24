---
version: alpha
name: Yayami — La barre du A
description: Système de la maquette D3 de Yayami Sushi (Namur). Fond noir pur sans couture, alphabet géométrique large tiré du logo, un seul accent rouge réservé au trait.
colors:
  primary: "#F2EFEA"
  ink: "#000000"
  paper: "#F2EFEA"
  muted: "#A29C94"
  faint: "#8A847C"
  rule: "#2E2B28"
  raised: "#141312"
  bar: "#F1222A"
  on-paper: "#000000"
typography:
  display:
    fontFamily: Lexend Giga
    fontSize: 64px
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: 0.02em
  title:
    fontFamily: Lexend Giga
    fontSize: 32px
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: 0.04em
  label:
    fontFamily: Lexend Giga
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: 0.16em
  lead:
    fontFamily: Lexend
    fontSize: 21px
    fontWeight: 300
    lineHeight: 1.5
  body:
    fontFamily: Lexend
    fontSize: 17px
    fontWeight: 300
    lineHeight: 1.6
  item:
    fontFamily: Lexend
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.35
  num:
    fontFamily: Lexend
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.35
    fontFeature: '"tnum" 1'
rounded:
  none: 0px
  bar: 2px
spacing:
  unit: 8px
  xs: 8px
  sm: 16px
  md: 24px
  lg: 48px
  xl: 96px
  xxl: 160px
  gutter: 24px
  measure: 34rem
  page: 1320px
motion:
  bar:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  press:
    duration: 140ms
    delay: 0ms
    timingFunction: ease-out
  reveal:
    duration: 600ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-paper}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: 18px
  button-secondary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: 18px
  section-mark:
    backgroundColor: "{colors.bar}"
    rounded: "{rounded.bar}"
    width: 40px
    height: 4px
  ledger-row:
    textColor: "{colors.paper}"
    typography: "{typography.item}"
    padding: 16px
  ledger-price:
    textColor: "{colors.paper}"
    typography: "{typography.num}"
  ledger-meta:
    textColor: "{colors.muted}"
    typography: "{typography.num}"
  ledger-rule:
    backgroundColor: "{colors.rule}"
    height: 1px
  caption:
    textColor: "{colors.faint}"
    typography: "{typography.label}"
  nav-sheet:
    backgroundColor: "{colors.raised}"
    textColor: "{colors.paper}"
---

# Yayami Sushi — DESIGN.md (variante D3)

## Overview

**Direction : « La barre du A ».** Le site est écrit avec l'alphabet du logo `photos/logo.png` : capitales géométriques blanches, et à la place des barres des deux A, un court trait rouge. Ce trait est le seul signe propre à Yayami ; il devient l'unique accent du système.

### Implementation principles (website-art-direction, direction 1 retenue)
- **Typography** : titres en capitales géométriques larges et interlettrées (Lexend Giga, écho du lettrage YAYAMI), jamais de script ; texte courant en Lexend (même squelette, largeur normale) ; chiffres tabulaires pour numéros et prix.
- **Color** : noir pur `#000` (raccord sans couture avec les photos studio sur fond noir), blanc cassé pour le texte, gris chaud pour le secondaire ; rouge logo `#F1222A` réservé aux traits (barre du A) et aux états actifs, jamais en texte courant.
- **Spacing** : grand vide noir, colonnes étroites, rythme vertical généreux ; des filets de 1 px remplacent les boîtes.
- **Imagery** : photos studio fond noir en héros, posées sans cadre sur le noir ; plats chauds en vignettes 4:3 sous le traitement commun « fondu au noir » ; pas de sakura, pas d'ardoise, pas de détourés sur blanc.
- **Hierarchy** : un trait rouge = une entrée (section, catégorie, page active) ; numéro du plat > nom > prix aligné ; une action principale « Commander en ligne », une secondaire « Appeler ».

Directions rejetées : « Barquette » (compartiments = cartes partout, carte fragmentée, photos de barquettes au néon) ; « Ardoise et sakura » (pourrait servir à n'importe quel restaurant japonais). Le mode sombre n'est pas un défaut d'outil : il vient des photos studio livrées sur noir pur et du thème sombre du site actuel, son seul acquis visuel.

### Direction photo (design-imagery-photography)
- **Sujet** : un plat ou un objet seul, cadré en entier, sans personne ; **température** neutre chaude (le saumon est la note chaude) ; **contraste** élevé, noirs profonds ; profondeur de champ courte, composition centrée.
- **Ratios** (trois, pas plus) : `plaque` 11:8 (ratio natif des photos studio, héros), `vignette` 4:3 (photos d'appoint), `carré` 1:1 (objet composé : maki 01).
- **Un héros par page** : accueil `23-nigiri-saumon-noir`, carte `19-maki-assortiment-noir`, maison `18-california-roll-noir`, infos : **substitut graphique** (pas de photo du lieu) = le numéro « 15 » et la barre rouge en très grand.
- **Traitement commun « fondu au noir »** : toute photo est posée sur `#000` sans cadre ; les photos qui ne sont pas sur fond noir reçoivent un masque radial qui fond leurs bords dans le noir, plus `contrast(1.04) saturate(.94)` ; aucun arrondi, aucune ombre. Les photos studio n'ont besoin que du fond.
- **Taille** : jamais au-delà de la largeur native / 1,2 (studio ≤ 1066 px, 1440 px natifs ≤ 1200 px, 01 ≤ 900 px).
- **Texte sur image** : évité ; si un titre déborde sur une photo (mobile), voile dégradé noir sous le texte.
- **Substitut graphique** là où il n'y a pas de photo (temaki, adresse, horaires) : la barre rouge et les capitales du logo, jamais une image de banque.
- **Écartées** : 04–07 (détourés fond blanc), 16 (800 px, flou), 24 (fond sakura décoratif), 12, 13 (doublons de nouilles).

## Colors

Noir pur et blanc cassé, contraste 18,3:1. `muted` (7,7:1 sur noir) pour descriptions, pièces et métadonnées ; `faint` (5,7:1) seulement pour légendes et numéros. `rule` sert aux filets. `bar` est le rouge du logo : traits, marque de page active, soulignement au survol ; utilisé en texte il atteint 5:1 mais reste réservé aux traits.

## Typography

Deux largeurs d'une même famille (Lexend Giga pour les capitales de moment, Lexend pour le texte à vivre) : contraste de largeur, squelette commun. Corps 17 px (18 px mobile pour la carte), interligne 1,6, mesure 34rem. Tailles fluides `clamp()` ; capitales toujours interlettrées. Prix et numéros en chiffres tabulaires. Polices auto-hébergées WOFF2 (≈ 85 ko), `font-display: swap`.

## Layout

Grille de 12 colonnes, page max 1320 px, gouttière 24 px. Pas de cartes : registres (ledgers), filets, bandes pleine largeur, plaques photo sans cadre, panneaux collants. Les sections commencent par un trait rouge et un intitulé en capitales.

### Plan de sections (section-layout-systems)

| Page | Section | Forme du contenu | Motif |
|---|---|---|---|
| Accueil | Héros | identité + 2 actions + photo | Plaque sans couture (23) |
| Accueil | La carte en bref | catalogue résumé (familles, prix d'entrée) | Registre (ledger) |
| Accueil | Deux assiettes | produits signature (Chirashi, Matsu) | Planche éditoriale asymétrique (02) |
| Accueil | Plats chauds | galerie de plats | Bande média défilante (10, 21, 11, 14) |
| Accueil | Commander | offre pratique + actions | Bande pleine largeur claire |
| Carte | Héros + index | titre + sommaire des familles | Plaque avec index (19) |
| Carte | Menus et box | compositions comparables | Matrice (tableau) (03) |
| Carte | Nigiri | 7 noms, prix unique | Liste courante à prix unique |
| Carte | Maki | 9 lignes, prix variés | Registre + panneau collant (01) |
| Carte | Temaki | 5 noms, prix unique | Liste courante à prix unique (substitut barre) |
| Carte | Plats chauds | 14 lignes, prix variés | Registre + panneau collant (21) |
| Carte | Salades | 5 lignes | Registre simple |
| Carte | Bières et boissons | deux listes parallèles | Double registre côte à côte (22, 20) |
| Maison | Héros | phrase + photo | Plaque centrée (18) |
| Maison | Le trait du logo | objet de marque | Plaque d'objet annotée (logo) |
| Maison | Trois façons de rouler | séquence nigiri/maki/temaki | Récit numéroté (23, 19, substitut) |
| Maison | Emporter, livrer | offre pratique | Planche éditoriale (09) |
| Maison | Suite | liens | Bande pleine largeur claire |
| Infos | Héros | adresse | Substitut typographique « 15 » |
| Infos | Horaires | 7 jours × 2 services | Diagramme de créneaux (barres) |
| Infos | Livraison / emporter | deux options comparées | Registre partagé (split ledger) |
| Infos | Paiement | liste courte | Liste courante |

Aucun motif trois fois de suite ; aucune rangée de cartes.

## Elevation & Depth

Aucune ombre. La profondeur vient du noir et des photos studio à reflet. Seule surface surélevée : `raised` pour le menu mobile.

## Shapes

Angles vifs partout ; seul le trait rouge a 2 px d'arrondi, comme le trait du logo.

## Motion & Micro-interaction

Le trait rouge est le seul objet animé : il s'étire sous le lien survolé (`bar`, 220 ms, ease-out fort), se pose sous la page active. Boutons : `scale(0.97)` à l'appui. Apparition des photos au défilement par `animation-timeline: view()` derrière `@supports` et `prefers-reduced-motion: no-preference` ; sans cela tout est visible.

## Voice & Content Strategy

Français direct, phrases courtes, aucun superlatif, aucune histoire inventée. On nomme les plats, les pièces et les prix tels que la carte les donne. Actions réelles : « Commander en ligne » (boutique du restaurant) et « Appeler le 081 34 37 89 ».

## Components

`button-primary` (fond papier, texte noir, capitales), `button-secondary` (filet papier), `section-mark` (trait rouge 40 × 4 px), registre (`ledger-row`, `ledger-price`, `ledger-meta`) avec filets de 1 px et prix alignés à droite.

## Do's and Don'ts

- Do : un seul accent rouge, en trait. Don't : texte rouge, fond rouge plein, dégradés.
- Do : photos sur noir sans cadre. Don't : coins arrondis, ombres, cartes.
- Do : prix et numéros tels que la carte. Don't : descriptions inventées, avis, dates.
- Don't : sakura, ardoise, script manuscrit, emoji.
