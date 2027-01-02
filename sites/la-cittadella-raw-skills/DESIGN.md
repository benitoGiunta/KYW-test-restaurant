---
version: alpha
name: La Cittadella · Le couvercle
description: Site d'une pizzeria de livraison de Namur, construit comme sa boîte à pizza en carton.
colors:
  primary: "#B3261E"
  on-primary: "#FFFFFF"
  secondary: "#2B1D14"
  on-secondary: "#F7F2EA"
  surface: "#EADFCF"
  on-surface: "#2B1D14"
  surface-light: "#F7F2EA"
  flag-green: "#008C45"
  fold: "#8A6F55"
typography:
  display:
    fontFamily: Bodoni Moda
    fontSize: 112px
    fontWeight: 600
    lineHeight: 0.95
  headline:
    fontFamily: Bodoni Moda
    fontSize: 56px
    fontWeight: 600
    lineHeight: 1.05
  title:
    fontFamily: Bodoni Moda
    fontSize: 28px
    fontWeight: 600
    lineHeight: 1.15
  body:
    fontFamily: Figtree
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: Figtree
    fontSize: 15px
    fontWeight: 600
    letterSpacing: 0.18em
rounded:
  none: 0px
  chamfer: 18px
spacing:
  xs: 8px
  sm: 16px
  md: 24px
  lg: 48px
  xl: 96px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.none}"
    padding: 16px
  couvercle:
    backgroundColor: "{colors.surface-light}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.chamfer}"
  tranche:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.on-secondary}"
  etiquette:
    backgroundColor: "{colors.surface-light}"
    textColor: "{colors.on-surface}"
  onglet:
    backgroundColor: "{colors.flag-green}"
    textColor: "{colors.on-primary}"
  pli:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.fold}"
---

# La Cittadella · Le couvercle

## Overview
Concept : *La Cittadella imprime son nom sur chaque boîte qui part de l'avenue des Combattants ; le site se lit comme cette boîte, du couvercle à la tranche.* Objet directeur : la boîte à pizza au logo manuscrit (photos `07-boite-pizza-large.jpg`, `03-boite-promo-10pct.jpg`).

Implementation principles
- Le carton est la page : fond kraft à fibres (SVG de bruit en CSS), jamais de blanc pur en fond.
- Toute forme majeure a des coins coupés (chanfrein 18 px, `clip-path`) comme une boîte prédécoupée ; aucun arrondi.
- Les lignes de pliage (pointillé 2 px, couleur `fold`) remplacent les filets : elles séparent sans encadrer, jamais autour d'une photo.
- Le drapeau tricolore du logo n'existe qu'en petit (onglet), jamais en bandes de page.
- Italique Bodoni (toutes les tailles d'affiche sont en italique 600 ; le format DESIGN.md n'a pas de propriété fontStyle) pour ce qui s'imprime sur la boîte (titres, noms de pizzas), Figtree pour ce qui se lit (ingrédients, horaires, conditions).
- Une action principale par écran : « Commander en ligne », rouge tomate plein.

## Colors
Palette tirée des photos :
- Kraft `#EADFCF` : couvercle de la boîte, `photos/03-boite-promo-10pct.jpg` (fond de page).
- Bois `#2B1D14` : table sous la boîte, `photos/02-boite-pizza-ouverte.jpg` (encre et bandeau « tranche »).
- Crème `#F7F2EA` : intérieur du carton, `photos/07-boite-pizza-large.jpg` (panneaux clairs).
- Rouge tomate `#B3261E` : sauce et drapeau du logo, `photos/01-pizza-hero.jpg` (accent unique ; blanc dessus 6,4:1).
- Vert `#008C45` et pliage `#8A6F55` : onglet et pointillés seulement, jamais en texte courant.
Fonds de section : kraft, crème, bois (3 au plus). Contrastes : bois sur kraft 13:1, crème sur bois 15:1.

## Typography
Deux voix (R8) justifiées par le logo de la boîte : un manuscrit à fort contraste « La Cittadella » et des capitales espacées « PIZZERIA ».
- Affiche : Bodoni Moda 600 italique (héritière du contraste du manuscrit, lisible en grand pour un h1 de phrase).
- Lecture : Figtree 400 / 600 (sans-serif humaniste ; capitales espacées 0,18 em pour les étiquettes, comme « PIZZERIA »).
Échelle à 5 niveaux : 112 / 56 / 28 / 17 / 15 px (bureau). Texte de contenu jamais sous 15 px. Un seul corps > 100 px par page (h1). Prix en Figtree 600 au corps du nom de plat, jamais plus grand.
Polices auto-hébergées, woff2, 3 fichiers (~38 Ko), préchargées.

## Layout
Grille de 12 colonnes, gouttière 24 px, marge `clamp(20px, 5vw, 80px)`. Sections séparées par une tranche (bandeau bois) ou un pli (pointillé + changement de fond), jamais un filet systématique.

## Shapes
Chanfrein 18 px (36 px pour les grands couvercles). Aucun `border-radius`.

## Components (système de l'objet, R1)
| Composant | Forme | Pages |
|---|---|---|
| **Couvercle** (`Couvercle.astro`) | Panneau crème ou kraft aux 4 coins coupés, ligne de pliage en pointillé à 24 px du bord haut (la charnière de la boîte), qui porte une photo ou un bloc clé. | accueil (scène), carte (sélection), maison (citation), infos (plan stylisé) |
| **Onglet** (`Onglet.astro`) | Petit drapeau vert-blanc-rouge (3 × 8 px × 22 px) suivi d'une étiquette en capitales espacées, comme « PIZZERIA » sous le logo. | toutes les pages, devant chaque titre de section |
| **Tranche** (`Tranche.astro`) | Bandeau bois de 56 px, texte crème répété « La Cittadella · Pizzeria · Namur », comme le côté imprimé de la boîte. Séparateur entre deux mondes de section. | toutes les pages |
| **Étiquette** (`Etiquette.astro`) | Ticket crème au coin coupé, bord perforé en pointillé à gauche, nom en Bodoni italique, prix en Figtree 600. | accueil (3 plats), carte (vedettes), infos (zones de livraison) |

## Imagery (design-imagery-photography, R5 à R7)
Inventaire (script PIL hors dépôt) et classement :
| Rang | Fichier | Dimensions | Sujet | Qualité | Emplacement | Affichage max (÷ 1,5) |
|---|---|---|---|---|---|---|
| 1 | 01-pizza-hero.jpg | 1600 × 700 | pizza viande et poivron sur assiette, fond blanc | 4 | héros accueil, posée sur le couvercle (multiply) | 1066 px |
| 2 | 02-boite-pizza-ouverte.jpg | 1160 × 880 | pizza dans sa boîte ouverte, table bois | 3 | héros maison, recadrée à gauche (logo de tranche visible, faux bouton hors cadre) | 773 px |
| 3 | 07-boite-pizza-large.jpg | 810 × 475 | pizza dans la boîte au logo | 3 | héros carte | 540 px |
| — | 03-boite-promo-10pct.jpg | 1160 × 880 | couvercle fermé, -10 %, faux bouton et curseur | 3 | écartée : faux bouton d'interface dans l'image, à côté de vrais boutons ; reste la référence du logo | — |
| — | 04-boite-ouverte-promo.jpg | 1160 × 880 | boîte entrouverte, faux bouton | 3 | écartée : même raison, doublon de 02 | — |
| — | 05-visuel-livraison-gratuite.jpg | 1160 × 880 | graphique camionnette | 2 | écartée : graphique, pas une photo | — |
| — | 06-visuel-horaires.jpg | 1160 × 880 | graphique d'horaires | 2 | écartée : horaires contraires à donnees.json | — |
Ratios : 16:7 (accueil), 4:3 (maison), 16:9 (carte). Un héros par page, aucune photo en héros sur deux pages. Infos : pas de photo, le héros est le plan stylisé dans un couvercle (stratégie R7 « système typographique fort » pour cette page). Traitement commun : légère chaleur (`filter: saturate(1.05) sepia(.06)`), jamais de filet autour.

## Do's and Don'ts (socle R1 à R22)
- R1 Do : Couvercle, Onglet, Tranche et Étiquette sur chaque page. Don't : un décor qui resterait valable pour une autre pizzeria.
- R2 Do : ouverture propre par page, scène pleine page « couvercle » sur l'accueil, une forme exclusive par page (voir PLAN-SECTIONS.md). Don't : la charpente « héros nom géant + moitié/moitié → liste à filets → bloc photo/texte → numéro géant → pied en colonnes » ; plus de 2 sections photo/texte par page.
- R3 Do : premier écran plein à 1440 × 900, titre et image en chevauchement. Don't : vide de plus de 200 px.
- R4 Do : h1 de phrase « quoi + où », ≥ 88 px à 1440. Don't : copier le logo en h1.
- R5 Do : meilleure photo au plus grand emplacement, affichage ≤ source ÷ 1,5, srcset. Don't : filet autour d'une photo.
- R6 Do : la pizza en couleur dans le premier écran de l'accueil.
- R7 Do : infos sans photo, plan stylisé. Don't : icône SVG primitive agrandie en héros.
- R8 Do : Bodoni italique + Figtree ; 5 niveaux ; un seul corps > 100 px par page. Don't : prix plus grand que le nom.
- R9 Do : kraft, crème, bois ; accent rouge tomate ; matière fibres de carton. Don't : plus de 3 fonds, filet systématique.
- R10 Do : entrée « ouverture du couvercle » (charnière tracée 0,5 s, photo soulevée par clip-path 0,8 s, titre monté 0,7 s), étiquettes qui se collent au défilement (IO, une fois), interaction signature « Décoller le code » (ticket ECO-10 copié, états survol / pression / copié / échec), tranche qui glisse au défilement (`animation-timeline: view()`), transition de page native (`@view-transition`) avec le h1 partagé (`view-transition-name: titre`, 560 ms, ancien titre sorti avant l'entrée du nouveau), survols à 2 propriétés et plus sur tous les liens ; easings `--sortie` cubic-bezier(.23,1,.32,1) et `--bascule` cubic-bezier(.77,0,.175,1) (principes Emil Kowalski). Don't : boucle infinie, animation sous reduced-motion, opacité 0 sur le h1 ou l'image LCP.
- R11 Do : carte de 87 lignes → familles repliables, filtre, sélection illustrée en tête, index collant, < 6 000 px mobile à l'ouverture. Don't : column-count sur toute la carte.
- R12 Do : chaque prix de donnees.json sur la ligne de son plat.
- R13 Do : 3 plats réels avec prix sur l'accueil, en étiquettes.
- R14 Do : rien d'affirmé sans valeur ; pas de statut ouvert/fermé. Don't : « à confirmer », « source ».
- R15 Do : horaires complets seulement sur infos (tableau, les jours diffèrent) ; une ligne dans le pied ; fr-BE (10 h 30, 12,00 €).
- R16 Do : « Commander en ligne » rouge plein ; téléphone en très grand une seule fois (infos) ; en-tête sticky ; CTA collant mobile ; liens externes signalés ; plan stylisé ; Facebook mis en avant ; pied complet au-dessus du pied KYW.
- R17 Do : héros mobile composé, object-position explicite, marque + image + CTA dans 390 × 844.
- R18 Do : h1 des pages intérieures dans les 500 premiers px.
- R19 Do : og complet 1200 × 630, favicon, apple-touch-icon, canonical, JSON-LD Restaurant, 404 de marque, polices ≤ 60 Ko ; contrôle `verifier-livraison.mjs`.
- R20 Do (phase 3) : relecture visuelle composant par composant.
- R21 Do : flèches en SVG inline (`Fleche.astro`). Don't : glyphes ↗ → ✓ ☎.
- R22 Do : `aspect-ratio` + `object-position` sur chaque image recadrée. Don't : `overflow-x: hidden` sur html/body, largeurs en vw qui cassent.

## Outils raw-skills
Retenus (4)
- O2 Héros photo à fond perdu : adapté, la pizza 01 posée sur le couvercle à ≥ 55 % de la largeur (1066 px max, source 1600).
- O7 Plats signatures en affiche : Namuroise, Lasagne maison et Crée ta pizza existent avec leur prix ; forme « étiquette ».
- O8 Horaires en image : horaires irréguliers (mercredi fermé, samedi soir seulement) ; grille jours × services, sans statut calculé (les fermetures exceptionnelles ne sont pas connues).
- O12 Index de carte enrichi : carte longue à 10 familles ; index collant, marqueur = onglet tricolore.
Écartés
- O1 Nom en affiche : le h1 est une phrase, le nom reste manuscrit comme sur la boîte.
- O3 Photo pleine largeur : aucune photo assez large (1600 px max, rendu banque d'images).
- O4 Bandeau de chiffres : pas 3 faits chiffrés solides distincts (le reste est conditions de livraison, traitées en étiquettes).
- O5 Note et distinctions : aucune note ni distinction dans donnees.json.
- O6 Grille complète des tarifs : pas de formules ni buffet.
- O9 Contraste d'échelle des titres : concurrencerait le h1 unique > 100 px (R8).
- O10 Pages intérieures côte à côte : une seule photo utile pour maison, traitée en couvercle.
- O11 Une section par espace : aucun espace photographié.

## Révision 1 (revue du site)
- Le plan stylisé aux rues inventées est remplacé par un bloc adresse typographique.
- Accueil : les trois plats sont des tickets kraft à bord franc, sans inclinaison (l'inclinaison ne se lisait pas sur fond crème).
- Photos : les visuels promo (-10 %, faux bouton) ne servent plus que recadrés sur la garniture.
- Surtitres réduits de moitié environ ; la tranche porte horaires et téléphone ; barre mobile Commander + Appeler.

## Révision 2
- Carte : recadrage de `02-boite-pizza-ouverte.jpg` (850 × 485, boîte « La Cittadella », sans la remise). Maison : recadrage 1440 × 660 de `01-pizza-hero.jpg`, cadre 24/11 pour rester à 2× à 688 px. Infos : h1 d’action, adresse dans la seule carte.
