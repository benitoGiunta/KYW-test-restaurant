---
version: alpha
name: Brasserie 126 · La plaque du 126
description: Maison de maître au 126 de l'avenue, à Jambes. Plaque, porte à imposte, pièces en enfilade.
colors:
  primary: "#8E1631"
  on-primary: "#F6EFE3"
  nuit: "#2A191B"
  on-nuit: "#F6EFE3"
  pierre: "#F3ECDF"
  on-pierre: "#2A191B"
  sable: "#DCCDB2"
  on-sable: "#2A191B"
typography:
  affiche:
    fontFamily: Bodoni Moda
    fontSize: 7.5rem
    fontWeight: 600
    lineHeight: 0.9
  titre:
    fontFamily: Bodoni Moda
    fontSize: 3.25rem
    fontWeight: 600
    lineHeight: 1
  intertitre:
    fontFamily: Bodoni Moda
    fontSize: 2rem
    fontWeight: 600
    lineHeight: 1.1
  corps:
    fontFamily: Poppins
    fontSize: 1.0625rem
    fontWeight: 400
    lineHeight: 1.6
  etiquette:
    fontFamily: Poppins
    fontSize: 0.9375rem
    fontWeight: 600
    lineHeight: 1.3
rounded:
  plaque: 14px
  bouton: 999px
spacing:
  xs: 8px
  sm: 16px
  md: 32px
  lg: 64px
  xl: 128px
components:
  bouton-plein:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.bouton}"
  section-nuit:
    backgroundColor: "{colors.nuit}"
    textColor: "{colors.on-nuit}"
  section-pierre:
    backgroundColor: "{colors.pierre}"
    textColor: "{colors.on-pierre}"
  section-sable:
    backgroundColor: "{colors.sable}"
    textColor: "{colors.on-sable}"
  plaque:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.plaque}"
---

# Brasserie 126 · système « La plaque du 126 »

## Overview
On entre au 126 comme dans une maison : la plaque du numéro, la porte à imposte, puis les pièces en enfilade jusqu'à la terrasse. Chaque page est une pièce : l'accueil est **le seuil**, la maison est **la salle**, la carte est **la cuisine ouverte**, les infos sont **la rue**.

### Implementation principles
- Typographie d'abord : la seule photo (851 px) ne dépasse jamais 567 px affichés (R5) ; la maison se dessine en CSS/SVG.
- Chaque page montre au moins un composant de l'objet dans son premier écran (R1).
- Fonds : pierre (clair), nuit (sombre), sable (clair chaud) ; accent unique : rouge vin (R9).
- Matière : grain de pierre (bruit SVG en `background-image`, opacité 6 %) sur les fonds pierre et sable.
- Changements de section dessinés par la **corniche** (profil à ressauts), jamais par un filet.

## Colors
Palette relevée sur `data/restaurants/brasserie-126/photos/01-plat-charcuterie-verre-vin.jpg` (R9) :
- **Rouge vin** `#8E1631` (accent, boutons, plaque) : pull rouge et vin du verre, zone haute droite, moyenne mesurée rgb(156, 25, 52), assombrie pour le contraste AA avec la pierre (7,9 : 1).
- **Nuit** `#2A191B` : nappe et table sombres, couleur dominante rgb(58, 35, 35).
- **Sable** `#DCCDB2` : planche de bois et lumière du fond, rgb(190, 176, 146) éclairci (fond d'un bandeau).
- **Pierre** `#F3ECDF` : fond clair, pierre de façade (hypothèse de type, maison de maître).

## Typography
Deux voix (R8), justifiées par l'enseigne :
- **Affiche : Bodoni Moda 600** (didone, pleins et déliés des numéros gravés de plaque et des frontons de maison de maître). Sert les titres et le 126.
- **Lecture : Poppins 400/600**, la grotesque géométrique de l'enseigne actuelle « BRASSERIE 126 » (`site-actuel/desktop-haut.png`) : elle garde la voix connue du lieu.
- Échelle à 5 niveaux : affiche (clamp 4,5–9 rem, une seule fois par page), titre 3,25 rem, intertitre 2 rem, corps 17 px, étiquette 15 px. Aucun texte de contenu sous 15 px.
- Polices auto-hébergées, woff2 latin, 30,5 Ko au total.

## Composants du système de l'objet (R1)
| Composant | Forme | Pages |
|---|---|---|
| **Plaque** | Plaque émaillée rouge vin, double filet intérieur crème, numéro en Bodoni. Logo de l'en-tête, pastille des numéros de pièce, marqueur du plan d'accès. | toutes (en-tête) ; infos (plan) ; 404 |
| **Imposte** | Porte à demi-lune : masque `border-radius` en arc + rayons SVG de l'imposte en surimpression. Masque la photo (accueil), cadre l'ardoise (carte), les fenêtres (maison), le tableau horaire (infos). | toutes |
| **Enfilade** | Coupe en plan des pièces de la maison : rue → salle → cuisine ouverte → terrasse. Sert de plan sur l'accueil et de « pièce suivante » en bas de chaque page (page courante allumée). | toutes |
| **Corniche** | Profil de moulure à trois ressauts (SVG en bord de section) qui dessine chaque changement de fond. | toutes |

## Layout
- Conteneur 1280 px, gouttière `clamp(20px, 5vw, 72px)`.
- Ratios photo : imposte 3 : 4 (accueil), médaillon 16 : 9 (og).
- Un héros par page ; la photo n'est héros que sur l'accueil.

## Direction photo (design-imagery-photography, R5 à R7)
Inventaire (script hors dépôt, PIL) :
| Fichier | Dimensions | Sujet | Point focal | Qualité | Emplacement |
|---|---|---|---|---|---|
| 01-plat-charcuterie-verre-vin.jpg | 851 × 315 | planche de charcuterie, roquette, verre de rouge, convive | planche, centre-droit (62 % 55 %) | 2/5, douce | imposte de l'accueil, 420 px affichés max (≤ 567), recadrée serrée sur la planche et le verre ; image og |

- Stratégie R7 assumée : **système typographique fort** (la maison dessinée) + la meilleure photo d'ambiance en petit, traitement commun : légère saturation chaude, grain, recadrage serré, jamais de filet.
- Aucune icône SVG en formes primitives agrandie ; les seuls pictos sont les flèches de lien (R21).

## Do's and Don'ts (socle raw-skills R1 à R22)
- R1 Do : plaque, imposte, enfilade, corniche visibles dans un écran de chaque page. Don't : un décor qui vaudrait pour un autre restaurant.
- R2 Don't : la charpente héros scindé → liste à filets → photo/texte → numéro géant → pied en colonnes. Do : une scène pleine page sur l'accueil (la façade), une forme exclusive par page (voir PLAN-SECTIONS.md).
- R3 Do : premier écran plein à 1440 × 900, titre et imposte en chevauchement.
- R4 Do : h1 de l'accueil ≥ 88 px, le plus gros du premier écran.
- R5 Do : photo ≤ largeur source / 1,5 (567 px), srcset jusqu'à 851. Don't : filet autour d'une photo.
- R6 Do : l'accueil montre la planche et le verre en couleur.
- R7 Do : stratégie typographique écrite ci-dessus. Don't : icône primitive agrandie.
- R8 Do : Bodoni / Poppins, 5 niveaux, prix jamais plus grand qu'un plat (aucun prix connu).
- R9 Do : 3 fonds (pierre, nuit, sable), 1 accent (rouge vin), grain de pierre, corniche dessinée.
- R10 Do (phase 2) : entrée, révélation liée à l'imposte, interaction signature (l'enfilade s'allume pièce par pièce), view-transition sur la plaque ; survols à 2 propriétés ; tout coupé en reduced motion.
- R11 Do : carte < 15 lignes → une seule composition (l'ardoise dans l'imposte), sans sous-navigation, « Prix affichés sur place » une fois.
- R12 : aucun prix dans donnees.json, rien à compter ; aucun prix inventé.
- R13 Do : l'accueil nomme viandes grillées, poisson du vendredi, tapas, cocktails, suggestions de la semaine.
- R14 Don't : statut ouvert/fermé, chalet, non-stop, noms complets, « à confirmer ».
- R15 Do : horaires en tableau sur infos seulement (les jours diffèrent), une ligne dans le pied ; fr-BE (12 h, 14 h 30).
- R16 Do : un bouton plein rouge vin « Réserver par téléphone » par écran ; numéro en très grand une seule fois (infos) ; en-tête sticky avec la plaque ; liens externes signalés ; plan stylisé sur infos ; Facebook mis en avant.
- R17 Do : héros mobile composé à part (imposte réduite, CTA dans le premier écran 390 × 844).
- R18 Do : h1 des pages intérieures dans les 500 premiers pixels.
- R19 Do : og 1200 × 630, favicon, apple-touch-icon, canonical, JSON-LD Restaurant, 404 de marque, polices préchargées ≤ 60 Ko ; `verifier-livraison.mjs`.
- R20 Do (phase 3) : relecture visuelle composant par composant.
- R21 Don't : aucun glyphe ↗ → ✓ ☎ ; flèches en SVG inline (composant `Fleche.astro`).
- R22 Do : `aspect-ratio` + `object-position` explicites, pas de `overflow-x` masqué sur html/body, pas de largeur en JS.

## Outils raw-skills
Retenus (4) :
- **O1 Nom en affiche** : « 126 » est un nom court, numéral, fort ; il prend la forme de la plaque.
- **O7 Plats signatures en affiche** : 5 lignes réelles (viandes grillées, poisson du vendredi, suggestions, tapas, cocktails) en grand corps sur l'accueil.
- **O8 Horaires en image** : services irréguliers (lundi fermé, dimanche midi seul) → grille jours × services sur infos, sans statut calculé (R14 : activité non établie).
- **O9 Contraste d'échelle des titres** : direction typographique, titres de pièce à ≥ 3 × le corps.
Écartés :
- O2 Héros photo à fond perdu : photo 851 px, trop petite. O3 Photo pleine largeur : idem.
- O4 Bandeau de chiffres : aucun chiffre réel hors horaires (pas de note, d'année sûre, de prix).
- O5 Note et distinctions : notes absentes de donnees.json.
- O6 Grille des tarifs : aucun prix.
- O10 Côte à côte : pas de photo pour la page maison.
- O11 Une section par espace : espaces sans photo ; ils vivent dans l'enfilade dessinée.
- O12 Index de carte : carte de 5 lignes.

## Révision 1
- Les fenêtres (maison, infos) portent des photos libres marquées « Photo illustrative » : l'imposte vide se lisait comme une image manquante.
- La porte de l'accueil a deux vantaux dessinés à la place de l'aplat.
- Le bandeau de pages reprend les noms du menu, sans numéros ; seule la coupe de l'accueil numérote.
