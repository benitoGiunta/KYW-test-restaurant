---
name: Le Brunchist
description: Café-brunch de la Place d'Armes à Namur. Direction « Le jaune qui coule », tirée de l'assiette d'eggs benedict.
colors:
  yolk: "#F4B223"
  yolk-deep: "#E09A0B"
  avocado: "#263F1E"
  avocado-soft: "#3A5A2C"
  porcelain: "#F5F6F1"
  ink: "#1C2417"
  ink-soft: "#45503D"
  toast: "#B8732F"
  paprika: "#C8402A"
  primary: "{colors.yolk}"
  on-primary: "{colors.ink}"
  surface: "{colors.porcelain}"
  on-surface: "{colors.ink}"
  inverse-surface: "{colors.avocado}"
  on-inverse-surface: "{colors.porcelain}"
typography:
  display-name:
    fontFamily: Archivo
    fontSize: 260px
    fontWeight: "850"
    lineHeight: 0.86
    letterSpacing: -0.035em
    fontVariation: "'wdth' 125"
  headline-lg:
    fontFamily: Archivo
    fontSize: 64px
    fontWeight: "800"
    lineHeight: 1
    letterSpacing: -0.02em
    fontVariation: "'wdth' 118"
  headline-md:
    fontFamily: Archivo
    fontSize: 40px
    fontWeight: "750"
    lineHeight: 1.05
    letterSpacing: -0.015em
    fontVariation: "'wdth' 112"
  dish:
    fontFamily: Archivo
    fontSize: 56px
    fontWeight: "750"
    lineHeight: 1
    letterSpacing: -0.02em
    fontVariation: "'wdth' 112"
  body:
    fontFamily: Archivo
    fontSize: 18px
    fontWeight: "400"
    lineHeight: 1.55
  label:
    fontFamily: Archivo
    fontSize: 14px
    fontWeight: "650"
    lineHeight: 1.3
    letterSpacing: 0.04em
rounded:
  none: 0px
  pill: 999px
  plate: 9999px
spacing:
  xs: 8px
  sm: 16px
  md: 24px
  lg: 48px
  xl: 96px
  xxl: 144px
components:
  button-primary:
    backgroundColor: "{colors.yolk}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: 16px
    height: 52px
  button-primary-hover:
    backgroundColor: "{colors.yolk-deep}"
    textColor: "{colors.ink}"
  band-accent:
    backgroundColor: "{colors.yolk}"
    textColor: "{colors.ink}"
  band-dark:
    backgroundColor: "{colors.avocado}"
    textColor: "{colors.porcelain}"
  page:
    backgroundColor: "{colors.porcelain}"
    textColor: "{colors.ink}"
  text-secondary:
    textColor: "{colors.ink-soft}"
  hours-closed:
    backgroundColor: "{colors.avocado-soft}"
    textColor: "{colors.porcelain}"
  plate-bread:
    backgroundColor: "{colors.toast}"
    textColor: "{colors.ink}"
  plate-spice:
    backgroundColor: "{colors.paprika}"
    textColor: "{colors.porcelain}"
---

# Le Brunchist · DESIGN.md (D4)

## Overview

**Implementation principles** (issus de `DIRECTION.md`, direction « Le jaune qui coule »).
- Objet directeur : l'assiette d'eggs benedict, premier plat cité par `donnees.json` (specialites[0]). Aucun fichier photo n'existe pour le lieu (`photos/index.json` vide, site actuel bloqué) : le plat est **dessiné**, vu de dessus, en aplats.
- Typographie : une seule famille, Archivo, contrastée par la largeur (étendue 112-125 pour le nom et les titres, normale pour le texte).
- Couleur : jaune d'œuf (accent et bandeaux), vert avocat (unique fond sombre), blanc porcelaine (fond clair), encre vert-noir (texte).
- Espacement : 96 à 144 px entre sections en desktop, 64 à 80 px à 390 px.
- Imagerie : plats SVG vus de dessus, contour encre, aplats francs, aucun flou. Ratios 1:1 (assiettes) et 3:2 (scène boisson). Un héros par page au plus.
- Hiérarchie : le nom domine l'accueil, puis le nom des plats, puis l'horaire. Un seul niveau très gros par écran.

Ton : direct, chaleureux, concret. On parle des plats et des heures, jamais de « l'expérience ».

## Colors

**Palette tirée du lieu (S2).** Le dossier ne contient aucune photo (`data/restaurants/le-brunchist/photos/index.json` : tableau vide ; `site-actuel/desktop-haut.png` : page anti-robot). Les couleurs ne peuvent donc pas être relevées sur une photo du décor. Elles sont relevées sur les **aliments signatures** nommés dans `donnees.json` › specialites : le jaune d'œuf poché et la hollandaise des eggs benedict (jaune `#F4B223`), la chair d'avocat du toast à l'avocat, prise dans sa partie sombre près de la peau (vert `#263F1E`), la porcelaine de l'assiette (`#F5F6F1`). Fichier noté : aucun fichier photo ; source de la couleur = `donnees.json` specialites[0] et [3].

- `yolk` #F4B223 : accent. Boutons d'action, bandeau des plats, bandes d'appel. Toujours avec texte `ink` (contraste 8,9:1).
- `yolk-deep` #E09A0B : survol des boutons jaunes.
- `avocado` #263F1E : seul fond sombre du site (presse, valeurs, pied). Texte `porcelain` (11:1) ; le jaune y sert de lien (6,4:1).
- `porcelain` #F5F6F1 : fond clair (L ≈ 97 %). Blanc d'assiette à peine teinté de vert (rappel de l'avocat), jamais crème.
- `ink` #1C2417 / `ink-soft` #45503D : texte (ink-soft 8:1 sur porcelaine).
- `toast` #B8732F, `paprika` #C8402A : uniquement dans les dessins (pain, piment, fruits rouges), jamais en interface.

## Typography

Archivo variable (Google Fonts), axes `wght` 100-900 et `wdth` 62-125, `font-display: swap`, préconnexion.
- Nom (h1 accueil) : wdth 125, 850, 260 px à 1440 (clamp 72-272 px), interligne 0,86.
- Titres de page (h1 intérieurs) : wdth 118, 800, clamp(48px, 7vw, 104px).
- Titres de section (h2) : wdth 118, 800, clamp(36px, 4.6vw, 64px).
- Nom des plats : wdth 112, 750, clamp(32px, 4vw, 56px).
- Corps : wdth 100, 400, 18 px, interligne 1,55, mesure ≤ 62 ch.
- Libellés : 14 px, 650, capitales légères réservées aux libellés de moins de 4 mots (au plus 2 par page).
- Chiffres : `font-variant-numeric: tabular-nums` pour les heures ; heures et téléphone en `white-space: nowrap`.

## Layout

Grille de 12 colonnes, marge 24 px à 390, 56 px à 1440, largeur utile jusqu'à 1328 px. Le nom de l'accueil va bord à bord de la largeur utile. Sections : `padding-block: clamp(64px, 9vw, 144px)`. Pas de cartes : bandeaux, registres, listes et grilles. Plan détaillé par page dans `DIRECTION.md` § 3.

## Elevation & Depth

Aucune ombre floue. Une seule profondeur : l'ombre pleine décalée (6 px, `ink` à 100 %) sous les assiettes dessinées et sous le bouton principal au survol.

## Shapes

Une seule forme récurrente : le cercle de l'assiette (dessins, pastilles de jour dans la grille d'horaires). Boutons en pilule. Aucun autre ornement.

## Motion & Micro-interaction

- Survols : 180-220 ms, `cubic-bezier(0.23, 1, 0.32, 1)` (ease-out d'Emil Kowalski ; `ease` pour les couleurs). Boutons : fond jaune → jaune profond + translation -2 px + ombre pleine. Liens de navigation et de texte : soulignement `::after` qui passe de `scaleX(0)` à `scaleX(1)` (et couleur). Lignes de plats : l'assiette tourne de 12° au survol.
- Pages : `@view-transition { navigation: auto; }`, fondu croisé court (200 ms).
- Héros : l'assiette entre par une rotation de 20° → 0° et une mise à l'échelle 0,96 → 1 en 600 ms, une seule fois. Contenu visible sans JS ni animation (aucune opacité 0 initiale dépendant de JS).
- `prefers-reduced-motion: reduce` : toutes les transitions et animations à 0, view transitions désactivées.

## Voice & Content Strategy

Faits tirés de `donnees.json` uniquement. Pas de prix connus : « Prix affichés sur place », une fois par page carte. Pas de réservation en ligne connue : l'action principale est l'appel (`tel:+32474069227`). Aucune mention de méthode, de source interne ni de doute visible. Mention « Maquette KYW, certaines données sont illustratives » une seule fois par page, dans le pied KYW.

## Components

- `button-primary` : pilule jaune, texte encre, icône téléphone, 52 px de haut.
- `band-accent` : bandeau plein jaune (liste des plats, bandes d'appel).
- `band-dark` : bandeau plein vert avocat (presse, valeurs, pied).
- `plate` : dessin SVG d'assiette 1:1, contour encre 3 px, ombre pleine décalée.
- `hours-grid` : 7 jours en pastilles d'assiette ; jour courant en jaune (classe posée en JS, contenu lisible sans JS), jours fermés en vert sombre barré.

## Do's and Don'ts

### Socle D4 (17 règles, obligatoires)
- **S1 Titre du héros dominant.** Le h1 de l'accueil (« Le Brunchist ») est l'élément typographique le plus gros du premier écran, ≥ 88 px à 1440 (260 px visé), ≥ 80 % de la largeur à 390, paragraphe suivant ≤ 2 lignes. Aucune boîte décorative plus haute que le h1 au-dessus de la ligne de flottaison.
- **S2 Palette tirée du lieu.** Jaune d'œuf et vert avocat (aliments signatures, faute de photo) en accent et en fond de bandeaux pleins.
- **S3 Fonds qui alternent.** Accueil : porcelaine → jaune → porcelaine → vert → jaune → vert (pied). Une grande surface jaune par page en plus des boutons.
- **S4 La nourriture d'abord.** Le premier écran de l'accueil montre l'assiette d'eggs benedict dessinée, pleine, en couleur, à 1440 et à 390. Jamais d'assiette, de verre ni de salle vides en image principale. Aucun flou ni désaturation.
- **S5 Bouton principal plein.** « Appeler » rempli de jaune, icône téléphone, élément le plus saturé du premier écran.
- **S6 En-tête.** Sticky ; nom « LE BRUNCHIST » en texte HTML, capitales ≥ 13 px ; à 390 px une ligne ≤ 64 px, bouton Appeler hors du menu replié.
- **S7 Premier écran mobile.** À 390 × 844 sans défiler : h1, assiette et bouton Appeler ; rien de décoratif avant le h1.
- **S8 Tous les prix connus.** `donnees.json` ne contient aucun prix : « Prix affichés sur place » sur la carte. Aucun prix inventé.
- **S9 Carte dense et régulière.** Une seule grille de plats, 2 colonnes à ≥ 1024 px, noms en police proportionnelle, même format pour chaque rubrique.
- **S10 Navigation de carte.** Non exigée : 3 rubriques sur moins de 3 écrans.
- **S11 Plats nommés sur l'accueil.** Au moins 3 plats réels nommés (eggs benedict en héros + 4 dans la liste d'affiche).
- **S12 Horaires lisibles et jour courant.** Grille de 7 jours sur la page infos et dans le pied ; jour courant marqué en JS ; lundi et mardi fermés visibles.
- **S13 Fin de page d'appel.** Chaque page se termine, avant le pied, par une bande jaune avec le téléphone en lien `tel:`.
- **S14 Pied du restaurant complet.** Adresse + itinéraire, horaires de la semaine, téléphone, bouton Appeler, Facebook et Instagram, liens des pages ; fond vert avocat ; pied KYW dessous, inchangé.
- **S15 Pages intérieures sans détour.** h1 dans les 500 premiers px à 1440 × 900, aucune photo pleine largeur avant.
- **S16 Survols mesurables et transitions.** Chaque lien et bouton change au survol (fond, transform ou `::after`) en 150-300 ms ; `@view-transition { navigation: auto; }` ; neutralisé en reduced-motion.
- **S17 Titres qui parlent.** Titres de section en phrases courtes propres au lieu (verbe ou image concrète), sans triade, sans slogan creux, sans tournure « pas X, mais Y ». Rien d'inventé.

### Do
- Dessiner uniquement des plats nommés dans `donnees.json`.
- Garder le texte encre sur le jaune, porcelaine sur le vert.
- Écrire l'horaire en chiffres tabulaires, sans coupure.

### Don't
- Pas de crème + serif + mot en italique coloré.
- Pas de cartes à coins arrondis, pas de rangée de 3 blocs, pas de chiffres décoratifs, pas de numérotation 01/02.
- Pas de statut « ouvert maintenant » : les fermetures exceptionnelles et jours fériés ne sont pas connus.
- Pas d'ornement qui ne vienne pas de l'assiette.

## Outils D4

Retenus (5) :
- **O1 Nom en affiche** : « Le Brunchist » est court et sonne fort ; sans logo ni photo, le nom est la meilleure image disponible. h1 étendu gras, bord à bord sur la largeur utile.
- **O5 Note et distinctions en clair** : pas de note publique dans `donnees.json`, mais deux articles de presse réels ; le titre Namur.top « Le Brunchist, le meilleur brunch de Namur » (2023) est cité dans le premier écran, 15 px, 600, source en étiquette.
- **O7 Plats signatures en affiche** : 6 spécialités réelles ; liste typographique de grand corps sur l'accueil, une ligne par plat avec son assiette dessinée (prix absents des données : mention sur place).
- **O8 Horaires en image** : horaires réguliers sur 5 jours, 2 jours fermés ; grille de 7 pastilles, fermé en vert sombre, aujourd'hui allumé en jaune. Sans statut ouvert/fermé (fériés inconnus).
- **O13 Variantes de la bande d'appel** : une phrase différente par page, numéro en chiffres d'affiche (≥ 64 px).

Écartés :
- O2 Héros photo à fond perdu : aucune photo du lieu ni de façade.
- O3 Photo pleine largeur à mi-accueil : aucune photo.
- O4 Bandeau de chiffres réels : pas 3 faits chiffrés solides (ni note, ni prix, ni distinction chiffrée).
- O6 Grille complète des tarifs : aucun prix ni formule dans les données.
- O9 Contraste d'échelle des titres de section : le nom en affiche porte déjà le contraste ; doubler l'effet sur chaque section referait un gabarit.
- O10 Pages intérieures côte à côte : pas de photo ; seule la page maison garde une petite scène dessinée à côté du titre, sans aller au bord.
- O11 Une section par espace : aucun espace photographié (la terrasse n'est connue que par le dossier).
- O12 Index de carte enrichi : carte courte (7 éléments, 3 rubriques).
