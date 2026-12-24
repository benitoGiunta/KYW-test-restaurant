---
version: alpha
name: Le Brunchist · L'assiette dépareillée
description: Système visuel D3 du site vitrine de Le Brunchist (Namur). Sans photo, chaque page est servie dans une assiette dessinée différente ; encre vert banne sur porcelaine.
colors:
  primary: "#1C3A2E"
  on-primary: "#F5F3EE"
  neutral: "#F5F3EE"
  surface-nappe: "#EAE6DC"
  ink-soft: "#4C5D54"
  filet-or: "#A9853C"
  filet-rose: "#C4766A"
  filet-bleu: "#3B5A92"
  filet-or-clair: "#D9B86A"
  rule: "#CFCBBF"
typography:
  display-xl:
    fontFamily: Bricolage Grotesque
    fontSize: 4.5rem
    fontWeight: 760
    lineHeight: 0.95
    letterSpacing: -0.03em
    fontVariation: "'wdth' 82, 'opsz' 96"
  display-lg:
    fontFamily: Bricolage Grotesque
    fontSize: 2.75rem
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: -0.02em
    fontVariation: "'wdth' 85, 'opsz' 72"
  headline-md:
    fontFamily: Bricolage Grotesque
    fontSize: 1.625rem
    fontWeight: 650
    lineHeight: 1.15
    letterSpacing: -0.01em
    fontVariation: "'wdth' 90, 'opsz' 36"
  stamp:
    fontFamily: Bricolage Grotesque
    fontSize: 0.8125rem
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0.14em
    fontVariation: "'wdth' 100, 'opsz' 24"
  item-name:
    fontFamily: Bricolage Grotesque
    fontSize: 1.375rem
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.005em
    fontVariation: "'wdth' 92, 'opsz' 32"
  body-lg:
    fontFamily: Source Serif 4
    fontSize: 1.25rem
    fontWeight: 400
    lineHeight: 1.55
  body-md:
    fontFamily: Source Serif 4
    fontSize: 1.0625rem
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: Bricolage Grotesque
    fontSize: 0.9375rem
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0.01em
rounded:
  none: 0px
  sm: 2px
  full: 999px
spacing:
  xs: 0.5rem
  sm: 1rem
  md: 1.5rem
  lg: 2.5rem
  xl: 4rem
  xxl: 7rem
  gutter: 1.25rem
  measure: 38rem
motion:
  press:
    duration: 120ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  hover:
    duration: 180ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  plate-turn:
    duration: 900ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
components:
  button-call:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: 14px 24px
    height: 48px
  button-call-hover:
    backgroundColor: "#122A20"
    textColor: "{colors.on-primary}"
  link-quiet:
    textColor: "{colors.primary}"
    typography: "{typography.label}"
  page:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.primary}"
    typography: "{typography.body-md}"
  page-meta:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.ink-soft}"
  band-nappe:
    backgroundColor: "{colors.surface-nappe}"
    textColor: "{colors.primary}"
  band-nappe-meta:
    backgroundColor: "{colors.surface-nappe}"
    textColor: "{colors.ink-soft}"
  band-banne:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
  band-banne-accent:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.filet-or-clair}"
  plate-filet-or:
    textColor: "{colors.filet-or}"
  plate-filet-rose:
    textColor: "{colors.filet-rose}"
  plate-filet-bleu:
    textColor: "{colors.filet-bleu}"
  ledger-rule:
    backgroundColor: "{colors.rule}"
    height: 1px
---

# Le Brunchist · DESIGN.md (variante D3)

## Overview

**Direction retenue : « L'assiette dépareillée »** (audit et alternatives dans `DIRECTION.md`). Objet directeur : la vaisselle vintage du café, citée par `data/restaurants/le-brunchist/dossier.md` (d'après ELLE.be 2025) ; aucune photo ne l'atteste. Chaque page est servie dans une assiette différente, dessinée en SVG ; le revers de l'assiette porte la marque de fabrique du lieu. Seul emprunt à la direction « banne verte » : le vert profond, la seule couleur que la capture du site actuel répète (banne, table, bouton).

### Implementation principles (issus de `website-art-direction`)

- **Typography** : Bricolage Grotesque (grotesque d'imprimerie, axe de largeur) pour titres, noms de plats et « tampons » en capitales espacées ; Source Serif 4 pour le texte courant et les descriptions. Jamais de mot isolé changé de police, d'italique ou de couleur dans un titre.
- **Color** : porcelaine en fond, encre vert banne pour le texte, les liens et l'action « Appeler ». Or, rose et bleu de faïence sont des **filets décoratifs** : une couleur par assiette, jamais pour un texte ni une action.
- **Spacing** : air généreux autour des assiettes, densité de registre dans la carte et les horaires ; rythme par filets fins de 1 px, jamais par boîtes.
- **Imagery** : aucune photo ; un héros dessiné par page, tous différents (tableau ci-dessous). Le cercle est réservé aux héros et au sceau ; le reste de la page est orthogonal.
- **Hierarchy** : au premier écran, nom, nature du lieu, horaires, adresse et « Appeler ». La carte se lit comme un registre.

### Direction d'image (issue de `design-imagery-photography`)

Inventaire de `photos/` (script hors dépôt, `rd/d3/inventaire-photos.mjs`) : 0 image, `index.json` vide. Aucune banque d'images, aucune image générée.

**DA d'image fixée quand même** (ce que devraient respecter de futures photos du client, et ce que les dessins imitent dès maintenant) :
- Sujet : la vaisselle et ce qu'elle porte, vue **à plomb (90°)** ; pas de visages nécessaires, mains admises.
- Température : lumière du jour, neutre-chaude ; contraste bas à moyen ; profondeur de champ grande (tout net, vue de dessus).
- Composition : une seule assiette par cadre, centre de l'assiette sur un point des tiers, espace négatif du côté du texte ; le texte n'est **jamais posé sur l'image** (adjacent), donc aucun voile nécessaire.
- Traitement : aucun filtre ; grain ≤ 4 % toléré sur un aplat, jamais sur du texte.
- Ratios (trois, pas plus) : **1:1** (assiette vue de dessus : héros accueil, histoire, infos), **21:9** (bande de la pile d'assiettes : héros carte), **3:2** (réservé à une future photo de salle ou de façade, non utilisé faute de photo).

**Substituts graphiques tirés de l'objet directeur** (un par emplacement où une photo serait attendue) :

| Emplacement | Photo attendue | Substitut dessiné | Ratio | Point focal | Filet |
|---|---|---|---|---|---|
| Héros accueil | assiette de brunch vue de dessus | « L'assiette du matin » : bord festonné, double filet, marli large ; vide, posée à droite, débordant du cadre | 1:1 | centre de l'assiette au tiers droit | or |
| Héros carte | plats dressés | « La pile dépareillée » : 9 assiettes vues de profil, empilées, chacune un profil et un filet différents | 21:9 | la pile sur le tiers gauche | or, rose, bleu, vert |
| Héros histoire | portrait des fondateurs | « La marque au revers » : le dessous de l'assiette, pied annulaire et tampon circulaire « Le Brunchist · Place d'Armes · Namur · 2022 » | 1:1 | le tampon, centré dans l'assiette au tiers gauche | bleu |
| Héros infos | façade, terrasse | « L'assiette-cadran » : marli gradué comme un cadran de 12 heures, l'arc 9:30 → 15:30 tracé en vert | 1:1 | l'arc, en haut de l'assiette | rose |
| Bande « esprit » (accueil) | photo d'ambiance | petit sceau (revers) en ligne avec le texte | 1:1 (petit) | — | bleu |

Règles : SVG inline, `viewBox` carré ou 21:9 fixé, dimensions réservées par `aspect-ratio` (aucun décalage de mise en page) ; jamais agrandi au-delà de sa taille de dessin utile sans que les traits restent à 1-2 px (non-scaling-stroke) ; `aria-hidden="true"` (décoratif) car toute information portée (horaires, année, adresse) existe aussi en texte HTML.

## Colors

- **Primary / vert banne (#1C3A2E)** : encre du texte, liens, bouton « Appeler », bande pleine « banne ». 11,2:1 sur porcelaine.
- **Neutral / porcelaine (#F5F3EE)** : fond de page, blanc cassé d'assiette ; volontairement plus froid qu'un crème.
- **Surface-nappe (#EAE6DC)** : bandes secondaires (registre de presse, horaires).
- **Ink-soft (#4C5D54)** : métadonnées, dates, notes. 6,3:1.
- **Filet-or (#A9853C), filet-rose (#C4766A), filet-bleu (#3B5A92)** : décor des assiettes seulement. Filet-or-clair (#D9B86A) : le seul filet admis sur la bande verte (6,5:1), pour l'arc et les numéros.
- **Rule (#CFCBBF)** : filets de 1 px des registres.

## Typography

Échelle à ratio ~1,333 (quarte), fluide par `clamp()` entre 390 et 1440 px. Corps 17 px mini (18-20 px pour les textes d'introduction). Mesure 38rem (~65 caractères). Titres `text-wrap: balance`, prose `text-wrap: pretty`. Capitales des tampons : +0,14em. Chiffres des horaires : `font-variant-numeric: tabular-nums`. Deux fichiers woff2 auto-hébergés, sous-ensemble latin, instanciés (185 Ko au total), `font-display: swap`, préchargement de Bricolage.

## Layout

Grille 12 colonnes, gouttière 1,25 rem, marges latérales `clamp(1.25rem, 5vw, 5rem)`. Sections séparées par des filets ou des changements de surface, jamais par des cartes. Mobile : une colonne, l'assiette héros recadrée (débordante) au-dessus du titre.

## Elevation & Depth

Aucune ombre portée d'interface. Seule profondeur : les assiettes elles-mêmes (marli plus clair, ombre douce dessinée sous l'assiette, en SVG).

## Shapes

Interface orthogonale (rayon 0 à 2 px). Seuls ronds : les assiettes, le sceau, et le bouton « Appeler » en pilule (rappel du bord d'assiette, rôle action uniquement).

## Motion & Micro-interaction

Peu de mouvement, au service du sens : (1) à l'arrivée, l'assiette héros pivote de quelques degrés (`plate-turn`), une seule fois, comme posée sur la table ; (2) retour d'appui des boutons (`press`, scale 0,97) ; (3) survol des liens (soulignement). Tout le contenu est visible sans JS et sans animation ; `prefers-reduced-motion: reduce` supprime la rotation.

## Voice & Content Strategy

Français, phrases courtes, tutoiement exclu. Faits uniquement issus de `donnees.json`. Aucune note, aucun avis, aucun prix ; « Prix et carte du jour affichés sur place » une seule fois (page carte). Descriptions de plats évocatrices et non vérifiables, ou absentes. Pas de mention sur la réservation.

## Components

- **Bouton Appeler** (`button-call`) : pilule verte, numéro lisible, `tel:+32474069227`.
- **Lien discret** (`link-quiet`) : souligné 1 px, décalage 0,2em.
- **Registre** (`ledger-rule`) : lignes nom / note séparées par des filets.
- **Bande banne** (`band-banne`) : bande pleine largeur verte, une par page au plus.
- **Assiettes** (`plate-filet-*`) : SVG inline, couleur de filet par `currentColor`.

## Do's and Don'ts

- Faire : une assiette différente par héros ; filets plutôt que boîtes ; « Appeler » visible au premier écran.
- Ne pas faire : utiliser or/rose/bleu pour du texte ; poser du texte sur une assiette ; ajouter une photo, une icône générique ou une note d'avis ; répéter un même motif de section trois fois de suite.
