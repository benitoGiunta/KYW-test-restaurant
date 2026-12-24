---
version: alpha
name: Épices & Nous · Le totem
description: Système visuel tiré du totem-enseigne brun à pastilles orange de la chaussée de Marche (photos/13-facade.jpg) et du logotype de la maison.
colors:
  totem: "#5c5548"
  totem-deep: "#2b2722"
  brique: "#ecebe7"
  brique-dark: "#d9d6cf"
  pastille: "#f79c31"
  encre: "#2b2722"
  encre-soft: "#5c5548"
  blanc: "#ffffff"
typography:
  display-xl:
    fontFamily: Jost
    fontSize: 88px
    fontWeight: 500
    lineHeight: 0.95
    letterSpacing: -0.03em
  display-lg:
    fontFamily: Jost
    fontSize: 56px
    fontWeight: 500
    lineHeight: 1
    letterSpacing: -0.02em
  display-md:
    fontFamily: Jost
    fontSize: 32px
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: -0.01em
  label:
    fontFamily: Jost
    fontSize: 15px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: 0.01em
  body-lg:
    fontFamily: Source Sans 3
    fontSize: 21px
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: Source Sans 3
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.55
  dish:
    fontFamily: Source Sans 3
    fontSize: 19px
    fontWeight: 600
    lineHeight: 1.3
  price:
    fontFamily: Source Sans 3
    fontSize: 19px
    fontWeight: 600
    lineHeight: 1.3
    fontFeature: '"tnum" 1, "lnum" 1'
rounded:
  none: 0px
  pastille: 999px
spacing:
  xs: 8px
  sm: 16px
  md: 24px
  lg: 48px
  xl: 96px
  xxl: 160px
  totem-width: 300px
  measure: 64ch
motion:
  state-change:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  press:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  pastille-fill:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
components:
  totem-column:
    backgroundColor: "{colors.totem}"
    textColor: "{colors.blanc}"
    width: "{spacing.totem-width}"
  button-reserve:
    backgroundColor: "{colors.pastille}"
    textColor: "{colors.encre}"
    typography: "{typography.label}"
    rounded: "{rounded.pastille}"
    padding: 14px
  button-reserve-hover:
    backgroundColor: "{colors.blanc}"
    textColor: "{colors.encre}"
  page:
    backgroundColor: "{colors.brique}"
    textColor: "{colors.encre}"
  band-totem:
    backgroundColor: "{colors.totem}"
    textColor: "{colors.brique}"
  rule:
    backgroundColor: "{colors.brique-dark}"
    height: 1px
---

## Overview

### Principes d'application (direction retenue : « Le totem de la chaussée de Marche »)

Issus de `DIRECTION.md` (skill `website-art-direction`). Objet directeur : le totem-enseigne brun à colonne de pastilles orange planté devant la maison (`photos/13-facade.jpg`), et les deux pastilles du logo (`photos/25-logo-carre.png`).

- **Typographie** : titres en minuscules géométriques (Jost 500), comme le logotype « épices & nous » et le « Restaurant » du totem. Aucun italique, aucune serif, aucun mot coloré dans un titre. Corps et carte en Source Sans 3 (humaniste, chiffres tabulaires pour les prix).
- **Couleur** : le brun du totem (`#5c5548`, relevé sur le logo) en aplat franc : la colonne verticale et les bandes pleines. Fond clair : le gris de la brique de façade (`#ecebe7`), pas de crème. L'orange `#f79c31` ne sert qu'aux pastilles et au bouton « Réserver » (présent sur le site actuel), jamais en texte sur fond clair (1,8:1).
- **Espacement** : une colonne brune de 300 px à gauche (desktop), pleine hauteur, qui porte le logo, la navigation et la réservation ; le contenu s'aligne à côté, sur une grille de 12 colonnes. À 390 px, la colonne devient une barre haute brune (le haut du totem). Rythme vertical variable : sections denses (carte) serrées, sections d'image aérées.
- **Imagerie** : photo chaude, contrastée, sujet unique (l'assiette ou le geste), jamais de personnes en visage. Un héros par page. Pas de cadre, pas d'inclinaison, pas de polaroïd. Là où il n'y a pas de photo, la pastille (cercle brun + points orange) tient lieu d'image, toujours porteuse d'une information.
- **Hiérarchie** : nom et prix d'abord. Le brun pour la structure, le gris pour la lecture, l'orange pour un seul geste par écran (réserver ou un service ouvert).

### Direction photo (skill `design-imagery-photography`)

Inventaire (script hors dépôt, largeur d'affichage maximale = largeur native / 1,2) :

| Fichier | Natif | Max affiché | Sujet, point focal |
|---|---|---|---|
| 11-plat-biche-carottes | 1840×1225 | 1533 px | viande tranchée sur ardoise, centre (48 % 55 %) |
| 20-plat-viande-ardoise | 1225×1840 | 1020 px | viande et purées, centre bas (50 % 60 %) |
| 08-cuisine-saumon-tranche | 2000×1989 | 1666 px | mains et saumon, centre gauche ; cadrage 40 % 88 % pour garder la zone du titre hors du saumon |
| 13-facade | 1280×1751 | 1066 px | maison et totem, totem à droite (70 % 40 %) |
| 12-salle-verriere | 1333×1934 | 1110 px | table sous la verrière (55 % 60 %) |
| 05-salle-avant | 1333×2000 | 1110 px | tables et bar (50 % 60 %) |
| 04-table-verres | 1840×1225 | 1533 px | verres, droite (62 % 45 %) |
| 03-plat-sauce-versee | 1225×1840 | 1020 px | sauce versée, haut (50 % 35 %) |
| 15-plat-volaille-girolles | 1225×1840 | 1020 px | volaille, centre (50 % 55 %) |
| 23-amuse-bouche-veloutes | 1225×1840 | 1020 px | veloutés, centre (50 % 50 %) |
| 16-cuisine-legumes-cocotte | 1840×1225 | 1533 px | légumes dans la cocotte, centre (50 % 50 %) |
| 10-cuisine-girolles-poele | 1840×1225 | 1533 px | girolles dans la poêle inox (52 % 55 %) |

Écartées : 06, 07 (fond bleuté froid, hors température), 24 (façade détourée, qualité 3), logos sauf 27 (utilisé tel quel comme logo).

- **DA** : sujet = assiette ou geste de cuisine ; température chaude ; contraste moyen-fort, noirs profonds ; faible profondeur de champ ; aucune présence humaine sauf des mains.
- **Ratios** (3) : 16:9 pour le héros paysage desktop, 4:5 pour les portraits (héros mobile, colonnes, diptyque, bande d'images), 3:2 pour les photos de support paysage.
- **Traitement commun** : `filter: contrast(1.05) saturate(0.9) sepia(0.06)` sur toutes les photos (ramène la façade, plus froide, vers la température des plats). Sous tout texte posé sur photo : voile en dégradé du brun profond `#2b2722` (78 % → 0) depuis le bord du texte. Aucun cadre, aucune ombre, angles droits.
- **Héros** (un par page, jamais deux fois) : accueil 04 (les verres à droite laissent la moitié gauche sombre pour le titre ; la biche, centrée, entrait en concurrence avec le texte) ; carte 20 ; la maison 08 ; venir et réserver 13.
- **Affectation** : accueil : 04 (héros), 11 (récit), 03, 15, 23 (bande d'images) ; carte : 20 (héros), 10 (spécialités) ; la maison : 08 (héros), 05 et 12 (diptyque des salles), 16 (saisons) ; venir : 13 (héros). Aucune photo deux fois sur une page.
- **Substitut graphique** : la pastille du logo, dessinée en SVG/CSS (cercle brun, point orange). Menu à 52 € (une pastille par service), horaires (un cercle par service, plein s'il y a service), bande de réservation.
- **Livraison** : `astro:assets`, AVIF et WebP, `width`/`height` déclarés, héros `loading="eager"` et `fetchpriority="high"`, les autres en `lazy`. Aucune image affichée au-delà de sa largeur maximale.

### Références d'exécution (Refero, références embarquées)

Sans accès MCP, recherche faite dans les références embarquées de la skill (`anti-ai-slop.md`, `typography.md`, `craft-details.md`) et appliquée à l'exécution de la direction choisie, pas à son choix : pas de cartes (sections, filets, bandes), mode clair, pas d'indigo, pas d'en-tête « hero → features → CTA » générique, un détail mémorable (la colonne-totem et les horaires en pastilles), `text-wrap: balance` sur les titres.

## Colors

- **totem `#5c5548`** : colonne verticale, bandes pleines. Texte blanc dessus (7,4:1) ou gris brique (6,2:1).
- **totem-deep `#2b2722`** : texte principal (12,4:1 sur brique), voiles sous texte.
- **brique `#ecebe7`** : fond de page. **brique-dark `#d9d6cf`** : filets.
- **pastille `#f79c31`** : points des pastilles, bouton réserver (texte encre dessus 6,9:1). Jamais en texte sur clair. Sur brun, seulement en taille ≥ 24 px (3,4:1).

## Typography

Jost (géométrique, proche du logotype) pour les titres et libellés, toujours en minuscules sauf noms propres. Source Sans 3 pour le corps et la carte : contraste d'époque (géométrique + humaniste). Échelle 18 → 21 → 32 → 56 → 88 px (rapport ≈ 1,6 au-dessus du corps), en `clamp()` entre 390 et 1440 px. Mesure du corps : 64 caractères au plus. Prix en chiffres tabulaires alignés à droite. Pas de capitales espacées en sur-titre.

## Layout

Desktop : colonne-totem fixe de 300 px à gauche ; contenu sur 12 colonnes à droite, gouttière 24 px, marges 48 px. Mobile : barre-totem en haut (logo + menu + réserver), contenu sur une colonne, marges 20 px. Le plan des formes de section est dans `PLAN-SECTIONS.md`.

## Elevation & Depth

Aucune ombre. La profondeur vient des aplats (brun contre gris) et des photos.

## Shapes

Angles droits partout. Seules formes rondes : les pastilles et le bouton réserver (pilule, comme sur le site actuel).

## Motion & Micro-interaction

Sobre : changement d'état des liens et boutons (160 ms, ease-out fort), pression du bouton (`scale(0.97)`), remplissage des pastilles au survol des horaires. Rien d'animé à l'arrivée ; tout le contenu est visible sans JS. `prefers-reduced-motion` coupe toutes les transitions.

## Voice & Content Strategy

Français, phrases courtes et factuelles, tirées de `donnees.json`. Titres en minuscules. Pas de superlatifs, pas de note de méthode. Ce qui manque est omis.

## Components

- **totem-column** : colonne brune, logo blanc et orange, navigation en Jost 500, bouton réserver en bas.
- **button-reserve** : pilule orange, texte encre.
- **ledger** : rangées libellé / valeur séparées par des filets brique-dark.
- **pastille** : cercle de 18 à 28 px, bord brun 2 px, point orange.

## Do's and Don'ts

- Faire : aplats bruns francs, pastilles porteuses d'information, prix alignés, photos sans cadre.
- Ne pas faire : crème, serif, italique, sur-titres en capitales, numéros décoratifs, rangées de cartes, polaroïds, orange en texte sur clair, photo agrandie au-delà de sa largeur native / 1,2.
