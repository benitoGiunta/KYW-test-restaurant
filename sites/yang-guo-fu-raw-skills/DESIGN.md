---
name: Yang Guo Fu · l'affiche orange
colors:
  primary: '#b5512a'
  on-primary: '#ffffff'
  primary-strong: '#b9542c'
  on-primary-strong: '#ffffff'
  pavage: '#a94a24'
  surface: '#f6ecdf'
  on-surface: '#1c1a19'
  on-surface-muted: '#5b4f47'
  inverse-surface: '#171617'
  inverse-on-surface: '#f6ecdf'
  inverse-muted: '#c9bcae'
typography:
  affiche:
    fontFamily: Oswald
    fontSize: 112px
    fontWeight: '600'
    lineHeight: '0.92'
    letterSpacing: -0.01em
  titre:
    fontFamily: Oswald
    fontSize: 56px
    fontWeight: '600'
    lineHeight: '1'
  plat:
    fontFamily: Oswald
    fontSize: 26px
    fontWeight: '600'
    lineHeight: '1.1'
  lecture:
    fontFamily: Literata
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  petit:
    fontFamily: Literata
    fontSize: 15px
    fontWeight: '400'
    lineHeight: '1.5'
  cjk:
    fontFamily: Noto Serif SC
    fontSize: 20px
    fontWeight: '700'
    lineHeight: '1'
rounded:
  sceau: 9999px
  bouton: 9999px
  none: 0px
spacing:
  xs: 8px
  sm: 16px
  md: 32px
  lg: 64px
  xl: 128px
components:
  sceau:
    backgroundColor: '{colors.primary-strong}'
    textColor: '{colors.on-primary-strong}'
    rounded: '{rounded.sceau}'
  bouton-principal:
    backgroundColor: '{colors.primary-strong}'
    textColor: '{colors.on-primary-strong}'
    rounded: '{rounded.bouton}'
  bandeau-pavage:
    backgroundColor: '{colors.primary}'
    textColor: '{colors.on-primary}'
  colonne:
    backgroundColor: '{colors.inverse-surface}'
    textColor: '{colors.inverse-on-surface}'
---

# Yang Guo Fu · l'affiche orange

## Brand & Style
Objet directeur : l'affiche orange de l'enseigne (`data/restaurants/yang-guo-fu/photos/04-affiche-orange-logo.jpg`) et la pastille du logo (`09-logo.png`). Concept : on remplit son bol au poids ; le site se compose comme l'affiche : une pastille qui tamponne, un pavage orange qui porte, une colonne verticale qui signe. Ton : comptoir de rue, direct, chaleureux, sans luxe affecté.

### Implementation principles
- Typographie : capitales condensées d'affiche (Oswald 600, comme « YANGGUOFU » du logo) contre une lecture à empattements (Literata) ; les caractères chinois en Noto Serif SC 700, sous-ensemble de 47 glyphes.
- Couleur : l'orange de l'affiche porte les bandeaux, l'ardoise de la photo 01 porte le héros et les bouillons, le crème porte la lecture. Un seul accent (orange fort #b9542c) pour les boutons et sceaux.
- Espacement : grille à 12 colonnes, marges de 5 vw bornées, rythme 8/16/32/64/128.
- Image : bols de studio en couleur, jamais cerclés d'un filet ; en fenêtre ronde pour les bols vus de haut, en 3:2 pour le héros.
- Hiérarchie : un seul effet d'échelle extrême par page, toujours composé avec la colonne verticale ou le sceau.

## Colors
Palette relevée sur les photos (PIL, quantification 5 couleurs) :
- Orange affiche `#b5512a` : fond de `04-affiche-orange-logo.jpg` (208, 104, 61), assombri pour porter du texte blanc (≥ 4,5:1 ; #d0683d ne donnait que 3,67:1). Orange clair `#e58a5f` pour le texte sur ardoise.
- Orange fort `#b9542c` : accent des boutons et sceaux, blanc à 4,9:1.
- Pavage `#c45c33` : ton sur ton du motif de l'affiche (dessin seulement, jamais sous du texte courant).
- Ardoise `#171617` : fond de `01-hero-bol-bouillon-roche.jpg` (11-28, 11-28, 12-30). Crème `#f6ecdf` dessus à 16:1.
- Crème `#f6ecdf` : papier, tiré du bol clair de l'affiche (215, 179, 130) éclairci. Encre `#1c1a19` à 15:1, encre douce `#5b4f47` à 7:1.
Trois fonds de section seulement : ardoise, orange pavé, crème.

## Typography
- Voix d'affiche : Oswald 600, capitales condensées, justifiée par les capitales condensées « YANGGUOFU » du logo et du titre du site actuel.
- Voix de lecture : Literata 400/600 (opsz 14), empattements doux qui contrastent avec la condensée.
- CJK : Noto Serif SC 700, uniquement pour 楊國福, 麻辣燙, les numéros 一 二 三 四 et les noms chinois de la carte.
- Échelle (5 niveaux) : affiche 88-180 px (une fois par page), titre 40-64 px, plat 22-28 px, lecture 18 px, petit 15 px. Aucun texte de contenu sous 15 px.
- Polices auto-hébergées, woff2 sous-ensemble : 54 Ko au total ; Oswald et Literata 400 préchargées.

## Layout & Spacing
Grille à 12 colonnes, gouttière 24 px, marges `clamp(20px, 5vw, 72px)`. Pas de conteneur centré étroit partout : les ouvertures débordent, les listes s'alignent sur la grille.

## Elevation & Depth
Aucune ombre portée décorative. La profondeur vient des chevauchements (sceau sur photo, colonne sur bandeau) et des bords découpés du pavage.

## Shapes
Deux formes seulement : le disque (sceau, fenêtre ronde) et le rectangle d'affiche à angle vif. Boutons en gélule (disque étiré).

## Components
Composants du système de l'objet (R1) :
1. **Sceau** (`Sceau.astro`) : pastille orange fort, comme le rond du logo, qui tamponne un prix, une étape (一 二 三 四) ou un numéro. Pages : accueil (3,49 € les 100 g, gestes), carte (pesée), le malatang (quatre gestes), infos (plan), 404.
2. **Pavage** (`.pavage`, motif SVG en CSS) : le motif géométrique ton sur ton de l'affiche, en fond des bandeaux orange. Pages : accueil (héros et menus), carte (en-tête de rubrique vedette), le malatang (ouverture), infos (bandeau horaire), 404.
3. **Colonne** (`Colonne.astro`) : bande verticale bilingue (`writing-mode: vertical-rl`) « 楊國福 · <titre de page> », comme la colonne de l'affiche. Pages : ouverture de chaque page.
4. **Fenêtre ronde** (`.fenetre`) : photo de bol en masque circulaire, décalée hors de la grille comme le bol qui sort de l'affiche. Pages : accueil, carte (bouillons), le malatang.
Autres : `Fleche.astro` (seule source d'icônes, SVG), `LienExterne.astro`, `Entete.astro`, `Pied.astro`.

## Photos (R5, R6, R7)
Ratios : 3:2 (héros), 1:1 (fenêtres rondes). Traitement commun : aucun (visuels de studio de qualité égale) ; pas de filet.
| Rang | Fichier | Source | Affichage max (÷1,5) | Emplacement |
|---|---|---|---|---|
| 1 | 01-hero-bol-bouillon-roche.jpg | 1920×1280 | 1280 px | Héros accueil (R6 : le produit en couleur) |
| 2 | 03-bol-fond-clair.jpg | 1920×1036 | 1280 px | Ouverture de la carte, bandeau large |
| 3 | 02-bol-crevettes-mais.jpg | 1000×1058 | 666 px | Fenêtre ronde, accueil (gestes) |
| 4 | 04-affiche-orange-logo.jpg | 992×996 | 661 px | Objet directeur en entier, ouverture « Le malatang » |
| 5-8 | 05, 06, 07, 08 (bouillons) | 645×645 | 430 px | Fenêtres rondes des 4 bouillons, carte |
| 9 | 09-logo.png | 200×75 | 133 px | Logo réel de l'en-tête (120 px) |
| 10 | 10-sauce-classique.png | 200×200 | 133 px | Vignette de la sauce classique, carte (120 px) |
Aucune photo écartée. Aucune photo de salle ni de façade : l'infos s'ouvre sur un système typographique (adresse en affiche + sceau-plan), stratégie R7 « système typographique fort ».

## Outils raw-skills
Retenus (4) :
- O2 Héros photo à fond perdu : `01` fait 1920 px, le bol en couleur sur ardoise est la meilleure image du dossier.
- O7 Plats signatures en affiche : 5 menus réels avec prix (16,90 € à 25,90 €) en lignes d'affiche sur l'accueil.
- O8 Horaires en image : frise de 24 h (deux services identiques du lundi au samedi), sans statut ouvert/fermé (dimanche inconnu, R14).
- O12 Index de carte enrichi : 7 rubriques, index collant marqué par le sceau.
Écartés :
- O1 Nom en affiche : le h1 dit « quoi + où » ; le nom est porté par le logo réel.
- O3 Photo pleine largeur : aucune source ≥ 2160 px (affichage max 1280 px).
- O4 Bandeau de chiffres : un seul chiffre réel (3,49 € / 100 g, minimum 400 g), pas trois.
- O5 Note et distinctions : aucune note ni distinction connue.
- O6 Grille des tarifs : le tarif est unique (au poids) ; il va dans le sceau.
- O9 Contraste d'échelle des titres : réservé au seul h1 par page (R8).
- O10 Côte à côte : utilisé une fois (le malatang), sous la forme « affiche entière + texte », pas comme outil générique.
- O11 Une section par espace : aucune photo d'espace.

## Do's and Don'ts
- R1 Do : sceau, pavage, colonne et fenêtre ronde sur chaque page ; l'affiche visible en entier sur « Le malatang ». Don't : un site qui tiendrait pour un autre comptoir en changeant les textes.
- R2 Don't : la charpente héros/moitié-moitié/liste/bande-numéro/pied. Do : une ouverture propre et une forme exclusive par page (accueil : scène-affiche ; carte : ticket de pesée ; malatang : colonne des quatre gestes ; infos : frise de 24 h + sceau-plan) ; au plus 2 sections photo/texte par page, jamais de suite.
- R3 Do : premier écran plein à 1440×900, titre en surimpression de la photo. Don't : colonne vide de plus de 200 px.
- R4 Do : h1 « quoi + où », le plus gros du premier écran, ≥ 88 px à 1440.
- R5 Do : photos classées (table ci-dessus), affichage ≤ source/1,5, srcset jusqu'à la largeur native. Don't : filet autour d'une photo, même photo en héros sur deux pages.
- R6 Do : le bol en couleur au premier écran de l'accueil.
- R7 Do : infos en système typographique. Don't : icône SVG primitive agrandie.
- R8 Do : Oswald contre Literata, 5 niveaux, contenu ≥ 15 px, un seul effet > 100 px par page. Don't : prix plus grand que le nom du plat.
- R9 Do : 3 fonds (ardoise, orange pavé, crème), 1 accent, alternance, matière = pavage. Don't : filets systématiques entre sections.
- R10 (phases 2-3) Do : entrée, révélation liée au sceau, interaction signature (tampon du sceau), transition de page avec élément partagé ; survols à 2 propriétés ; tout coupé en reduced motion.
- R11 Do : 43 lignes, donc grille régulière + index collant ; 3 niveaux (vedette au poids, 4 bouillons avec photo, reste) ; rubriques insécables ; « prix sur place » une seule fois. Don't : column-count sur la carte entière.
- R12 Do : chaque prix de donnees.json sur la ligne de son plat (32 prix).
- R13 Do : les 5 menus nommés avec prix sur l'accueil.
- R14 Don't : horaire du dimanche, statut ouvert, livraison, réservation, franchise ou succursale : rien de tout cela n'est sûr.
- R15 Do : horaires en une phrase (jours identiques) + frise sur infos, une ligne dans le pied ; gestes développés sur « Le malatang » seulement ; fr-BE (12 h, 21,90 €).
- R16 Do : « Commander en ligne » plein orange, un seul CTA principal par écran, numéro en très grand une seule fois (infos), logo réel dans l'en-tête sticky, liens externes signalés, pied complet au-dessus du pied KYW.
- R17 Do : héros mobile composé à part (object-position explicite), marque, image et CTA dans 390×844.
- R18 Do : h1 des pages intérieures dans les 500 premiers pixels.
- R19 Do : og:* 1200×630 composé, favicon, apple-touch-icon, canonical, JSON-LD sûr, 404 de marque, polices woff2 ≤ 60 Ko, images AVIF/WebP ; contrôle par `verifier-livraison.mjs`.
- R20 (phase 3) Do : relecture visuelle composant par composant, deux tours au plus.
- R21 Don't : glyphe Unicode d'icône. Do : `Fleche.astro` seul.
- R22 Do : aspect-ratio + object-position sur chaque recadrage, aucun débordement, pas d'overflow-x masqué sur html/body.
