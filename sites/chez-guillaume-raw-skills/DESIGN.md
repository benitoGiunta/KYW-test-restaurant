---
version: alpha
name: Chez Guillaume · le mur aux arcs
description: Système graphique tiré du mur de scène aux arcs de lumière du comedy club Chez Guillaume (Namur).
colors:
  primary: "#c13505"
  on-primary: "#ffffff"
  primary-text: "#a52e05"
  wall: "#f1ede6"
  on-wall: "#1c1512"
  curtain: "#531213"
  on-curtain: "#f1ede6"
  house: "#14100d"
  on-house: "#f1ede6"
  glow: "#fffaf0"
typography:
  display-xl:
    fontFamily: Sue Ellen Francisco
    fontSize: 11rem
    fontWeight: 400
    lineHeight: 0.9
  display-lg:
    fontFamily: Sue Ellen Francisco
    fontSize: 5.5rem
    fontWeight: 400
    lineHeight: 0.95
  headline:
    fontFamily: Sue Ellen Francisco
    fontSize: 3rem
    fontWeight: 400
    lineHeight: 1
  body:
    fontFamily: Space Mono
    fontSize: 1.0625rem
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: Space Mono
    fontSize: 0.9375rem
    fontWeight: 700
    lineHeight: 1.3
rounded:
  none: 0px
  arch: 999px
  button: 999px
spacing:
  xs: 0.5rem
  sm: 1rem
  md: 2rem
  lg: 4rem
  xl: 8rem
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.button}"
    padding: 1rem
  section-curtain:
    backgroundColor: "{colors.curtain}"
    textColor: "{colors.on-curtain}"
  section-house:
    backgroundColor: "{colors.house}"
    textColor: "{colors.on-house}"
---

# Chez Guillaume · le mur aux arcs

## Overview
Concept : « Chez Guillaume, toute la salle regarde un mur blanc où des arcs de lumière encadrent le micro ; le site est ce mur, et chaque page passe sous ses arcs. » Objet directeur : le mur de scène, `data/restaurants/chez-guillaume/photos/05-scene-humoriste.jpg` (et 09, 01).

### Implementation principles
1. Le fond par défaut est le mur (`wall`), clair ; la salle (`house`) et le rideau (`curtain`) n'apparaissent qu'en scène d'ouverture, en bord de section ou en bandeau.
2. Chaque titre principal est posé « sur le mur », sous un jeu d'arcs en tirets (composant Arcs), jamais sur un aplat nu.
3. Toute photo est découpée en arche (composant Niche) ou posée sans cadre ; jamais de filet autour.
4. Les changements de section sont dessinés : bord de rideau (plis verticaux) ou rampe de projecteurs, jamais un simple filet.
5. Contenu visible sans JS ; aucune animation dans la phase 1.
6. Chemins internes par `import.meta.env.BASE_URL` ; toutes les données viennent de `src/donnees.json` (copie de `data/restaurants/chez-guillaume/donnees.json`).

## Colors
Palette relevée sur les photos (R9) :
- `wall` #f1ede6 : plâtre éclairé du mur de scène (`09-salle-rideaux-rouges.jpg`, zone sous les arcs), réchauffé vers la crème du site actuel.
- `curtain` #531213 : velours des rideaux (`05-scene-humoriste.jpg`, bord gauche) : fond de bandeau.
- `house` #14100d : la salle plongée dans le noir pendant le spectacle (`05-scene-humoriste.jpg`, bas) : fond de la scène d'ouverture de l'accueil.
- `primary` #c13505 : rouille du logo réel (`12-logo.svg`) et des rideaux de `04` : accent unique (bouton plein, texte blanc 4,97:1). En texte sur le mur : `primary-text` #a52e05 (≥ 5,5:1).
- `glow` #fffaf0 : le trait lumineux des arcs.
Fonds de section : wall, curtain, house (3 au plus). Matière : le velours (plis en dégradé répété) et le grain léger du plâtre.

## Typography
Deux voix tirées du logo réel (capitales manuscrites fines + ligne « restaurant & comedy club » en machine à écrire) (R8) :
- Affiche : **Sue Ellen Francisco** (manuscrite haute et fine, proche du tracé du logo), titres seulement, ≥ 88 px pour le h1 de l'accueil.
- Lecture : **Space Mono** 400/700 (machine à écrire de la baseline), corps 17 px, jamais sous 15 px.
Échelle : display-xl, display-lg, headline, body, label (5 niveaux). Un seul effet > 100 px par page, différent d'une page à l'autre. Prix jamais plus gros que le nom du plat. Polices auto-hébergées en woff2, 47 Ko au total, préchargées.
Pistes web-typography : mesure 60–70 caractères pour le mono (max-width 38em en mono ≈ 62 signes), interligne 1,6 pour le corps mono, titres manuscrits serrés (0,9–1), pas de capitales forcées sur la manuscrite (elle est déjà en capitales visuelles).

## Layout
Grille 12 colonnes, gouttière `clamp(1rem, 4vw, 3rem)`, conteneur 80rem. Les photos ne dépassent jamais 660 px de large affichés (sources 1000 px, R5).

## Elevation & Depth
Pas d'ombres portées. La profondeur vient du halo des arcs (trait `glow` avec flou léger) et du velours.

## Shapes
Arche : rectangle à sommet en plein cintre (`border-radius: 999px 999px 0 0`). Boutons en pilule. Aucun coin arrondi ailleurs.

## Components (système de l'objet, R1)
| Composant | Forme | Pages |
|---|---|---|
| **Arcs** (`Arcs.astro`) | Demi-cercles concentriques en tirets lumineux, comme les néons du mur, posés derrière un titre ou une photo. | accueil (scène), carte (en-tête), maison (en-tête), infos (plan), 404 |
| **Niche** (`Niche.astro`) | Photo découpée en arche (le creux de lumière autour du micro), avec `object-position` explicite. | accueil, carte, maison, infos |
| **Rideau** (classe `.rideau`) | Bord de velours bordeaux à plis verticaux, qui ouvre ou ferme une section (bande latérale ou haute). | accueil (scène), carte (bar), maison, infos, pied |
| **Rampe** (`Rampe.astro`) | Barre noire portant des projecteurs ronds : séparateur de section et frise (chaque projecteur = une date ou un jour). | accueil (semaine), carte (services), maison (presse), pied |

## Do's and Don'ts
- R1 Le mur aux arcs devient un système : Arcs, Niche, Rideau, Rampe sur chaque page ; l'objet est visible en entier dans la niche de l'accueil.
- R2 Pas de charpente commune : ouverture propre par page, une forme exclusive par page (accueil : semainier sous la rampe ; carte : ardoise lumineuse ; maison : frise de presse sur rampe ; infos : plan en arcs + numéro géant). Accueil : scène pleine page.
- R3 Premier écran plein à 1440×900 : scène de l'accueil en 100svh, titre et niche superposés.
- R4 h1 de l'accueil « Chez Guillaume » ≥ 88 px, élément le plus gros du premier écran.
- R5 Photos classées (table ci-dessous), affichage ≤ largeur source / 1,5, pas de filet.
- R6 Le héros de l'accueil montre le lieu signature : la scène et son mur (05).
- R7 Sans objet (photos suffisantes).
- R8 Deux voix (manuscrite / machine à écrire), corps ≥ 15 px, 5 niveaux.
- R9 Fonds wall / curtain / house, un accent rouille, matière velours et plâtre.
- R10 Mouvement signé : phase 2 (entrée, arcs qui s'allument au défilement, survols, transition de page).
- R11 Carte courte (8 lignes) : une seule composition, l'ardoise, sans sous-navigation.
- R12 Tous les prix de donnees.json sur la ligne de leur plat ou formule.
- R13 L'accueil nomme au moins 3 formules ou plats réels avec prix (semainier).
- R14 Rien d'incertain affirmé : pas de nom de cheffe, pas d'avis, pas de note ; menu « de janvier » seulement si la date de build est en janvier.
- R15 Chaque fait à un seul endroit ; horaires en tableau sur infos, une ligne dans le pied ; fr-BE (18 h, 34 €).
- R16 Un CTA plein par écran : « Réserver sa place » vers la billetterie ; numéro de téléphone en très grand une seule fois (infos) ; en-tête sticky avec le logo réel ; liens externes signalés.
- R17 Héros mobile composé à part (niche recadrée, CTA dans le premier écran).
- R18 h1 des pages intérieures dans les 500 premiers pixels.
- R19 Liste de livraison : og 1200×630 composées, favicon, apple-touch-icon, canonical, JSON-LD Restaurant, 404 de marque, polices ≤ 60 Ko.
- R20 Relecture visuelle composant par composant : phase 3.
- R21 Aucun glyphe Unicode d'icône : flèches en SVG (`Fleche.astro`).
- R22 `aspect-ratio` + `object-position` sur chaque image recadrée, pas d'overflow masqué sur html/body.

## Photos (R5, R6)
Traitement commun : aucun filtre sur les photos professionnelles (toutes du même reportage, lumière chaude) ; 01 (546 px, amateur) reçoit un léger étalonnage chaud et reste petite. Ratios : arche 4:5, portrait 4:5, vignette 1:1.
| Rang | Photo | Qualité | Emplacement | Affichage max |
|---|---|---|---|---|
| 1 | 05-scene-humoriste (1000) | 5 | héros accueil, niche | 660 px |
| 2 | 04-salle-scene-projecteurs (1000) | 5 | héros infos, niche | 560 px |
| 3 | 10-banquette-table-dressee (964) | 5 | accueil, section table | 600 px |
| 4 | 03-plat-boudin-puree (1000) | 5 | héros carte (photo d'ambiance, plat non nommé) | 560 px |
| 5 | 06-cocktails-shaker (1000) | 5 | carte, bar | 480 px |
| 6 | 09-salle-rideaux-rouges (864) | 4 | héros maison, niche | 560 px |
| 7 | 02-brunch-dessert (1024) | 4 | carte, brunch | 480 px |
| 8 | 07-cuisine-cheffe (1000) | 4 | maison, cuisine | 480 px |
| 9 | 08-cafe-expresso (1024) | 4 | accueil, dimanche (vignette) | 360 px |
| 10 | 01-humoristes-apres-spectacle (546) | 3 | maison, petite vignette | 360 px |
| – | 11-logo-signature (180) | 2 | écartée (le SVG 12-logo sert de logo) | – |

## Outils raw-skills
Retenus (4) :
- O6 Grille complète des tarifs : le lieu vend à prix fixes (menus 34 € et 44 €, brunch 35 €, croque 12 €, ticket 20 €) ; grille sur la carte, rappel sur l'accueil.
- O7 Plats signatures en affiche : le menu du mois nomme 8 plats ; l'accueil en affiche 3 en grand corps.
- O9 Contraste d'échelle des titres : la manuscrite en grand corps porte le ton du lieu.
- O10 Pages intérieures en côte à côte : maison et infos ont une bonne photo de salle (09, 04) en niche.
Écartés :
- O1 Nom en affiche grotesque : le logo est manuscrit, une grotesque trahirait l'enseigne.
- O2 / O3 Photo à fond perdu ou pleine largeur : sources de 1000 px, affichage limité à 667 px.
- O4 Bandeau de chiffres : pas 3 faits chiffrés réels qui ne soient pas des prix déjà montrés.
- O5 Note et distinctions : aucune note publique dans donnees.json.
- O8 Horaires en image : deux plages seulement (lun.–sam. / dim.), une phrase suffit.
- O11 Une section par espace : une seule salle, photographiée sous deux angles.
- O12 Index de carte : carte de 8 lignes.

## Révision passe 1 (01/01/2027)

- Sous 60rem, semaine et presse : listes verticales avec une lampe par ligne (la rampe ne disparaît plus sans équivalent).
- Les sept lampes sont allumées : lundi et mardi ne sont pas des jours fermés.
- Plan stylisé remplacé par un panneau adresse et repère (pas de géométrie de rues inventée).
- Vignettes café et humoristes retirées ; fondu du héros raccourci.
