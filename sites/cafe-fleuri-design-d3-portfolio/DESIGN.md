---
version: alpha
name: Café Fleuri — Le 38, rue des Fossés Fleuris
description: Signalétique d'adresse pour un café-brunch du centre de Namur. L'adresse est l'image.
colors:
  primary: "#16181D"
  on-primary: "#FFFFFF"
  secondary: "#4B5058"
  tertiary: "#B0174C"
  on-tertiary: "#FFFFFF"
  tertiary-pale: "#F7DCE5"
  neutral: "#FFFFFF"
  pave: "#ECEEEE"
typography:
  display-numero:
    fontFamily: Barlow Condensed
    fontSize: 22rem
    fontWeight: 800
    lineHeight: 0.8
    letterSpacing: -0.03em
  h1:
    fontFamily: Barlow Condensed
    fontSize: 6rem
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: -0.01em
  h2:
    fontFamily: Barlow Condensed
    fontSize: 3.25rem
    fontWeight: 800
    lineHeight: 1
    letterSpacing: 0em
  h3:
    fontFamily: Barlow
    fontSize: 1.375rem
    fontWeight: 600
    lineHeight: 1.25
  body-lg:
    fontFamily: Barlow
    fontSize: 1.3125rem
    fontWeight: 400
    lineHeight: 1.5
  body-md:
    fontFamily: Barlow
    fontSize: 1.125rem
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: Barlow Condensed
    fontSize: 1.0625rem
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: 0.02em
  small:
    fontFamily: Barlow
    fontSize: 0.9375rem
    fontWeight: 400
    lineHeight: 1.5
rounded:
  none: 0px
  sm: 2px
spacing:
  xs: 8px
  sm: 16px
  md: 24px
  lg: 48px
  xl: 96px
  gutter: 24px
  measure: 64ch
motion:
  press:
    duration: 120ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  hover:
    duration: 180ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  entree:
    duration: 700ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
components:
  button-primary:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.on-tertiary}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: 16px
    height: 52px
  button-primary-hover:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
  page:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.primary}"
    typography: "{typography.body-md}"
  text-secondary:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.secondary}"
    typography: "{typography.small}"
  plate-framboise:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.tertiary-pale}"
    typography: "{typography.display-numero}"
    rounded: "{rounded.none}"
  plate-encre:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.tertiary-pale}"
    typography: "{typography.display-numero}"
    rounded: "{rounded.none}"
  plate-pale:
    backgroundColor: "{colors.tertiary-pale}"
    textColor: "{colors.primary}"
    typography: "{typography.display-numero}"
    rounded: "{rounded.none}"
  plate-pave:
    backgroundColor: "{colors.pave}"
    textColor: "{colors.primary}"
    typography: "{typography.display-numero}"
    rounded: "{rounded.none}"
  band-mardi:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.on-tertiary}"
    typography: "{typography.h2}"
  ledger-row:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.primary}"
    typography: "{typography.body-md}"
    padding: 20px
  ledger-label:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.tertiary}"
    typography: "{typography.label}"
  section-pave:
    backgroundColor: "{colors.pave}"
    textColor: "{colors.secondary}"
    typography: "{typography.body-md}"
  nav-link:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.primary}"
    typography: "{typography.label}"
    height: 44px
---

## Overview

**Le 38, rue des Fossés Fleuris.** Café Fleuri n'a fourni aucune photo, aucun logo, aucune enseigne lisible (`photos/` vide, site officiel bloqué). Le seul objet du lieu à la fois réel, attesté et singulier est son **adresse** : n° 38 de la rue des Fossés Fleuris (donnees.json `adresse`), trois portes avant le Bistro Bisou aux 44/46 (dossier.md, Identité), dont le café est né quand ses brunchs étaient trop demandés. Et le nom « Fleuri » se lit tel quel dans « Fossés Fleuris ». Le site se lit comme une **signalétique de rue** : le numéro est l'image, le nom du café est composé comme un nom de rue, l'histoire est un trajet de quelques numéros.

Direction retenue parmi trois (audit et comparaison complets dans le scratchpad du run, `direction.md`) : A « Le 38 » retenue ; B « Limonade framboise » éliminée (transposable à tout café-brunch) ; C « Salé / sucré / mixte » écartée (singularité moyenne, diptyque 50/50 systématique). Emprunts bornés : à B la couleur framboise comme **seul accent** ; à C l'ossature salé / sucré / mixte de la carte.

### Implementation principles

- **Typography** : une seule famille de signalétique, Barlow (dessinée d'après la signalisation routière publique), en deux largeurs. Barlow Condensed 800 pour les noms propres (Café Fleuri, rue des Fossés Fleuris, noms de plats) et les numéros ; Barlow 400/600 pour lire. Capitales réservées aux noms de rue et au nom du café, comme sur une plaque ; pas de sur-titre en capitales, pas d'italique décoratif, pas de mot changé de police.
- **Color** : encre `#16181D` sur blanc `#FFFFFF`. Un seul accent, framboise `#B0174C` (la limonade maison citée par les avis) : appels à l'action, aplat du héros d'accueil, bande du mardi, étiquettes du registre. Sa version pâle `#F7DCE5` ne sert que d'aplat de visuel. Gris pavé `#ECEEEE` pour une section de repos par page au plus. Ni crème, ni terre cuite, ni olive.
- **Spacing** : bandes pleine largeur alignées au cordeau sur une grille de 12 colonnes (gouttière 24 px) ; le rythme vient des changements de forme (plaque, registre, bande), pas d'un padding uniforme. Mesure de lecture ≤ 64ch.
- **Imagery** : aucune photo. Toute l'imagerie est faite de **typogrammes tirés de l'adresse et de la carte** (numéros, noms, coordonnées) posés sur aplat, au cadre droit, rognés par le bord. Un héros par page, jamais le même deux fois.
- **Hierarchy** : l'adresse et le numéro passent avant le slogan ; puis le téléphone (seul canal de réservation) ; puis la carte. Chaque page répond d'abord à « où » et « quoi », jamais par un chiffre de note géant.

### Direction photo (design-imagery-photography)

**Inventaire** (script hors dépôt `inventaire.mjs`, scratchpad du run) : `photos/` contient `index.json` = `[]`, **0 image**. Aucune photo du lieu, aucune banque d'images, aucune image générée. La DA imagerie s'applique donc entièrement à des **substituts graphiques tirés de l'objet directeur**.

Attributs fixés avant l'usage :
- **Sujet** : un numéro, un nom de rue, une coordonnée, une famille de plats. Jamais de pictogramme, de verre, de fleur dessinée ni de faux logo.
- **Température** : chaude par l'accent framboise, neutre partout ailleurs (encre, blanc, pavé).
- **Contraste** : fort, aplat plein contre lettre pleine. Pas de dégradé.
- **Profondeur** : aucune (tirage à plat) ; seul relief, un grain de 4 % qui donne une matière d'impression.
- **Composition** : point focal sur le tiers droit (desktop) ou le bas du cadre (mobile) ; la zone de texte reste un aplat vide de lettres.
- **Présence humaine** : aucune (on ne connaît ni équipe ni salle).

**Ratios** (3, pas un de plus) : héros `21:9` en desktop (≥ 900 px), héros `1:1` en mobile, visuel de support `3:2`.

**Traitement commun** : aplat d'une couleur du système + typogramme d'une seule couleur, Barlow Condensed 800, glyphes rognés par le bord du cadre, coins droits (`rounded.none`), grain 4 % (bruit SVG en `mix-blend-mode: multiply`). Le texte HTML (h1, CTA) ne recouvre jamais les glyphes : il est posé sur la zone d'aplat vide en desktop, sous le visuel en mobile. Voile = l'aplat lui-même (contraste ≥ 5,3:1 vérifié). Les typogrammes sont `aria-hidden` (le même texte existe en HTML lisible) ; aucun texte utile n'est enfermé dans une image. Vectoriel/HTML : jamais d'agrandissement de bitmap.

**Affectation visuel → emplacement** (un visuel au plus une fois par page, jamais le même sur deux héros) :

| Visuel | Contenu | Traitement | Ratio | Emplacement |
|---|---|---|---|---|
| V1 « 38 » | le numéro 38 géant + « Rue des Fossés Fleuris » | plate-framboise | 21:9 / 1:1 | héros Accueil |
| V2 « 44/46 → 38 » | les deux numéros de la même rue, libellés Bistro Bisou et Café Fleuri au-dessus, 38 rogné par le bas | plate-encre | 21:9 / 1:1 | héros Histoire |
| V3 « Salé sucré mixte » | les trois brunchs empilés au contact, en capitales | plate-pale | 21:9 / 1:1 | héros Carte |
| V4 « 50.46254 / 4.86458 » | les coordonnées du 38 | plate-pave | 21:9 / 1:1 | héros Infos |
| V5 « Fossés Fleuris » | le nom de la rue, « Fleuri » en framboise, le « s » et « Fossés » en encre | plate-pale | 3:2 | support Accueil (section « Le café ») |

La couleur de mot de V5 n'est pas un effet de style : elle montre un fait (le nom du café dans celui de la rue). C'est le seul mot coloré du site.

## Colors

- **Primary — encre (#16181D)** : texte, titres, aplat du héros Histoire.
- **Secondary — gris ardoise (#4B5058)** : légendes, métadonnées.
- **Tertiary — framboise (#B0174C)** : l'unique accent. Bouton d'appel, aplat du héros d'accueil, bande du mardi, étiquettes du registre. Jamais en fond de section courante, jamais en bordure décorative.
- **Tertiary-pale — limonade (#F7DCE5)** : aplat des visuels V3 et V5, lettre des plaques encre et framboise.
- **Neutral — blanc (#FFFFFF)** : fond.
- **Pavé (#ECEEEE)** : aplat du visuel V4 et une section de repos par page au plus.

## Typography

Barlow (Jeremy Tribby, OFL), auto-hébergée en WOFF2, sous-ensemble latin (≈ 114 Ko pour 5 fichiers). `font-display: swap`, préchargement de Barlow Condensed 800 (titres, héros) et Barlow 400 (texte), `font-size-adjust: from-font` pour stabiliser le repli.

Échelle (ratio ≈ 1,4, fluide par `clamp()`) : h1 3,25 → 6 rem ; h2 2,25 → 3,25 rem ; h3 1,375 rem ; texte 1,125 rem / 1,6 ; texte d'appel 1,3125 rem ; petit 0,9375 rem. Typogrammes : jusqu'à 22 rem, interlignage 0,8, approche -0,03em. Titres `text-wrap: balance`, prose `text-wrap: pretty`. Liens soulignés (épaisseur 1px, décalage 0,2em), soulignement épaissi au survol.

## Layout

Conteneur 1360 px max, marges 24 px (mobile) à 56 px. Grille 12 colonnes en desktop, 1 colonne en mobile.

### Plan de sections (section-layout-systems)

Arbre de décision appliqué à la forme de chaque contenu. Motifs : plaque (artifact plate), planche éditoriale (editorial spread), comparatif (comparison matrix), bande pleine (full-width band), preuve côte à côte (side-by-side proof), registre (ledger), récit daté (numbered narrative / timeline), double registre (split ledger).

**Accueil**

| Section | Forme du contenu | Motif |
|---|---|---|
| Héros | une adresse + un nom + un appel | plaque (V1 « 38 ») |
| Le café | court texte d'atmosphère (cocooning, terrasse, fait maison, brunch quotidien) : émotionnel | planche éditoriale asymétrique (V5 + prose) |
| Trois brunchs | trois options comparables (salé / sucré / mixte) | comparatif en colonnes à filets, sans cartes |
| Le mardi | un seul fait promotionnel | bande pleine framboise |
| On en parle | une citation, une note en phrase, un titre de presse : preuve | preuve côte à côte |
| Venir | adresse + téléphone : appel final | registre court (2 lignes) |

**Carte**

| Section | Forme du contenu | Motif |
|---|---|---|
| Héros | titre de page | plaque (V3 « Salé sucré mixte ») |
| Les brunchs | 3 plats nommés + composition détaillée (liste de spécifications) | registre (nom / composition) |
| Autres plats | 2 plats nommés | registre (suite, même règle de lecture) |
| Formules et boissons maison | deux petites listes parallèles | double registre côte à côte |
| Prix, mardi, réservation | note pratique | bande pleine pavé |

**Histoire**

| Section | Forme du contenu | Motif |
|---|---|---|
| Héros | titre de page | plaque (V2 « 44/46 → 38 ») |
| D'un bistro à l'autre | processus en 4 temps (2020, Covid, réaménagement, réouverture) | récit daté vertical |
| L'esprit | atmosphère (cocooning, terrasse, fait maison, produits frais) : émotionnel | planche éditoriale (prose large + liste de mots du lieu) |
| Ils en ont parlé | 2 articles de presse | registre de liens |

**Infos**

| Section | Forme du contenu | Motif |
|---|---|---|
| Héros | titre de page | plaque (V4 coordonnées) |
| Où et comment | paires libellé / valeur (adresse, téléphone, horaires et réservations, plan, voisinage) | registre |
| Réserver | un seul appel (téléphone) | bande pleine framboise |

Contrôles : aucun motif trois fois de suite (Carte : registre ×2 puis double registre, assumé : même contenu « liste de plats ») ; aucune rangée de cartes (les trois brunchs sont un comparatif à filets ; les éléments répétés n'appellent pas de conteneur cliquable).

## Elevation & Depth

Aucune ombre. Profondeur nulle : aplats et filets de 1 px encre (opacité 100 %) seulement. Le grain 4 % des plaques est la seule matière.

## Shapes

Coins droits partout (`rounded.none`). `rounded.sm` (2 px) réservé à l'anneau de focus.

## Motion & Micro-interaction

Mouvement rare et utile (Emil Kowalski) : pression des boutons `scale(0.97)` en 120 ms ; survol des liens (épaisseur du soulignement) en 180 ms, uniquement sous `(hover: hover)` ; une entrée unique du typogramme de héros (translation de 4 % + opacité de 0,001 à 1, 700 ms, `ease-out` fort) sous `prefers-reduced-motion: no-preference`, état final garanti sans animation. Aucun texte n'est animé ; tout le contenu est visible sans JS.

## Voice & Content Strategy

Français simple et factuel. On dit ce qu'on sait : adresse, téléphone, carte, histoire 2020, mardi étudiants, presse. Horaires : « Horaires et réservations par téléphone ». Prix : « Prix affichés sur place ». Note Google dans une phrase. Seule citation : « Wonderful place! ». Aucune note de méthode visible.

## Components

- **Bouton d'appel** (`button-primary`) : framboise, texte blanc Barlow Condensed 600, 52 px de haut, coins droits ; survol encre.
- **Plaque** (`plate-*`) : visuel typographique en ratio fixe, `aria-hidden`.
- **Registre** (`ledger-row`, `ledger-label`) : lignes à filet supérieur, libellé framboise en colonne gauche, valeur à droite ; en mobile, libellé au-dessus.
- **Bande** (`band-mardi`, `section-pave`) : pleine largeur, un seul message.
- **Navigation** (`nav-link`) : 4 liens + téléphone, cible 44 px, page courante soulignée (`aria-current="page"`).

## Do's and Don'ts

- Do : partir de l'adresse ; laisser les numéros être l'image ; garder la carte en registre lisible.
- Do : un seul accent framboise, réservé à ses rôles.
- Don't : imiter une plaque de rue émaillée (aspect non attesté), dessiner un logo, des fleurs, des verres ou des icônes.
- Don't : cartes à coins arrondis, sur-titres en capitales, numérotation « 01 · », chiffre de note géant, tirets à la place des prix.
- Don't : réutiliser un visuel deux fois sur une page ou sur deux héros.
