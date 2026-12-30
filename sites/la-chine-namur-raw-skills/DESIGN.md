---
version: alpha
name: La Chine · plateau tournant
description: Site de La Chine (Namur), système graphique tiré du plateau tournant en verre de la table ronde.
colors:
  primary: "#9E1B1F"
  creme: "#EFE4D6"
  papier: "#F7F1E8"
  brun: "#24150F"
  verre: "#B9CFC6"
  encre: "#24150F"
typography:
  affiche:
    fontFamily: Playfair Display
    fontWeight: 900
    fontSize: 7.5rem
    lineHeight: 0.92
  titre:
    fontFamily: Playfair Display
    fontWeight: 900
    fontSize: 3.25rem
    lineHeight: 1
  corps:
    fontFamily: Switzer
    fontWeight: 400
    fontSize: 1.0625rem
    lineHeight: 1.55
  etiquette:
    fontFamily: Switzer
    fontWeight: 600
    fontSize: 0.9375rem
rounded:
  jeton: 999px
  rebord: 96px
spacing:
  section: 7rem
  gouttiere: 1.5rem
components:
  jeton:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.creme}"
    rounded: "{rounded.jeton}"
  bouton-principal:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.creme}"
    rounded: "{rounded.jeton}"
  page:
    backgroundColor: "{colors.papier}"
    textColor: "{colors.encre}"
  rebord-brun:
    backgroundColor: "{colors.brun}"
    textColor: "{colors.creme}"
    rounded: "{rounded.rebord}"
  anneau-verre:
    backgroundColor: "{colors.verre}"
    rounded: "{rounded.jeton}"
---

# La Chine · plateau tournant

## Overview
Concept : *la carte tourne comme le plateau de verre de la table ronde : 104 plats numérotés, servis à partager.* Objet directeur : le plateau tournant en verre de `photos/09-vitrine-salle.jpg`. Le cercle de verre encadre les assiettes rondes, les numéros réels de la carte deviennent des jetons, le rebord de la table dessine les changements de section, la nappe rouge donne le fond fort.

### Implementation principles
1. Le cercle n'est jamais un décor vide : il contient une assiette entière ou porte des numéros réels de la carte.
2. Chaque plat cité porte son numéro de carte dans un jeton ; le numéro est la clé de lecture du site.
3. Une seule photo héros par page, chacune différente ; les assiettes rondes vont dans le Plateau, les vues de salle dans le Rebord.
4. Les changements de fond se font par le Rebord (arc de la table), jamais par un filet.
5. Tout le contenu est lisible sans JS ; le JS (phase 2) ne fait qu'animer la rotation et marquer le jour.
6. Faits uniquement depuis `donnees.json` ; ce qui manque est omis.

## Colors
Palette tirée des photos (échantillons moyens relevés par script, puis ajustés pour le contraste AA) :
- **Laque** `#9E1B1F` (accent unique, bouton principal, fond Nappe) : nappes et plateau rouge de `09-vitrine-salle.jpg` (#96322b) et `08-salle-jour.jpg`.
- **Crème** `#EFE4D6` / **papier** `#F7F1E8` (fonds clairs) : fond des assiettes photographiées, `05-plat-canard-crepes.jpg` (#d3bba3) éclairci.
- **Brun** `#24150F` (fond sombre, encre) : bois des chaises de `02-salle-soir.jpg` (#684525) assombri.
- **Verre** `#B9CFC6` (trait du Plateau seulement, jamais en texte) : bord vert d'eau du disque de verre de `09-vitrine-salle.jpg`.
Contrastes : crème sur laque 6,3:1 ; laque sur crème 6,3:1 ; brun sur crème 14:1. Fonds de section : papier, brun, laque (3 au plus).
Matière : grain léger (bruit SVG en fond, 4 % d'opacité) rappelant le marbre gris du sol, sur les fonds brun et laque.

## Typography
Deux voix (R8), justifiées par le logo réel (`07-logo-fond-clair.png`) :
- **Affiche** : Playfair Display 900, serif très grasse à fort contraste, proche du « La Chine » du logo.
- **Lecture** : Switzer 400 et 600, sans-serif neutre, proche du « RESTAURANT » en capitales espacées du logo (libellés en casse de phrase depuis la passe anti-slop, sans surtitre au-dessus des titres).
Échelle à 5 niveaux : affiche (88–160 px, une fois par page), titre (40–64 px), sous-titre (24–28 px), corps (17 px), étiquette (15 px). Aucun texte de contenu sous 15 px. Polices auto-hébergées woff2 : 22 + 17 + 19 = 58 Ko.

## Layout
Conteneur 84rem, gouttière 1,5 rem (mobile) à 3 rem. Grille 12 colonnes au bureau, une colonne à 390 px. L'accueil ouvre sur une scène pleine page (le Plateau et sa Couronne). Les pages intérieures ont leur h1 dans les 500 premiers pixels.

## Components (système de l'objet, R1)
| Composant | Forme | Pages |
|---|---|---|
| **Plateau** | Masque circulaire d'une assiette ronde entière, cerclé d'un anneau de verre (trait `verre` + anneau translucide) et posé sur un disque laque plus grand (la table). | accueil (héros, canard), carte (sélection), maison (la table ronde), infos (cadran des horaires), 404 |
| **Couronne** | Numéros réels de plats placés sur le pourtour d'un cercle (positions calculées au build) ; à 390 px elle se déplie en rangée défilante. | accueil (héros : 5 plats signatures), carte (index des 12 familles en cadran au bureau, rangée collante en mobile), infos (7 jours autour du cadran) |
| **Jeton** | Disque laque portant un numéro (« 74 ») en Switzer 600 ; un par plat cité, un par menu, un par jour. | toutes |
| **Rebord** | Bord de section en arc (portion de la table ronde vue de dessus), `border-radius` elliptique sur le haut du fond suivant, et masque d'image à un côté convexe pour les vues de salle. | toutes |
| **Nappe** | Fond laque à grain, réservé à une section forte par page (menus, appel final). | accueil, carte, maison, infos |

## Elevation & Depth
Pas d'ombres portées décoratives. La profondeur vient de l'empilement table (disque laque) → verre (anneau translucide) → assiette (photo).

## Shapes
Cercle (Plateau, Jeton, Couronne), arc (Rebord). Aucun angle vif décoratif ; boutons en pilule.

## Do's and Don'ts
- R1 Do : 3 composants au moins (Plateau, Couronne, Jeton, Rebord, Nappe), présents sur chaque page. Don't : un cercle vide ou un dragon décoratif.
- R2 Don't : la charpente « héros moitié/moitié → liste à filets → photo/texte → numéro géant → pied en colonnes ». Do : une forme exclusive par page (accueil : Couronne de signatures ; carte : cadran des familles ; maison : la table ronde ; infos : cadran des horaires).
- R3 Do : premier écran plein à 1440×900, titre en surimpression sur le Plateau.
- R4 Do : h1 de l'accueil ≥ 88 px, le plus gros du premier écran.
- R5 Do : photos classées (table ci-dessous), affichage ≤ largeur source / 1,5, srcset jusqu'à la largeur native ; jamais de filet autour d'une photo.
- R6 Do : le héros de l'accueil montre un plat en couleur (canard laqué à l'orange, n° 74).
- R7 : sans objet (photos de plats et du lieu disponibles) ; 3 pictos SVG au plus.
- R8 Do : Playfair 900 / Switzer ; effet > 100 px une fois par page ; prix jamais plus grand que le nom.
- R9 Do : 3 fonds (papier, brun, laque), 1 accent (laque), grain, transitions par Rebord.
- R10 : phase 2 (entrée, rotation du Plateau au défilement, survols, transition de page partagée) ; coupé sous reduced motion.
- R11 Do : carte de 104 lignes = familles repliables, index collant aussi en mobile, sélection illustrée en tête, 3 niveaux, rubriques insécables.
- R12 Do : chaque prix sur la ligne de son plat (104 plats + 7 menus).
- R13 Do : l'accueil nomme au moins 3 plats avec prix (Couronne + six canards).
- R14 Don't : statut ouvert/fermé (jours fériés non connus) ; « mercredi fermé, sauf jour férié » dit tel quel.
- R15 Do : horaires complets sur la page infos seulement, une ligne au pied ; histoire développée sur maison seulement ; menus développés sur la carte seulement.
- R16 Do : bouton principal laque « Réserver une table » ; numéro en très grand une seule fois (page infos) ; en-tête sticky avec le logo réel ; liens externes signalés ; pied du restaurant complet au-dessus du pied KYW.
- R17 Do : héros mobile composé à part (Plateau au-dessus, titre, CTA dans 844 px).
- R18 Do : h1 des pages intérieures dans les 500 premiers pixels.
- R19 Do : `verifier-livraison.mjs` (og, favicon, canonical, JSON-LD, 404, polices ≤ 60 Ko, AVIF/WebP).
- R20 : relecture visuelle composant par composant en phase 3.
- R21 Don't : aucun glyphe Unicode d'icône ; flèches en SVG inline (`Icone.astro`).
- R22 Do : `aspect-ratio` + `object-position` explicites, aucune largeur calculée en JS, pas d'`overflow-x` sur html/body.

## Photos (direction, R5 à R7)
Classement (qualité de `photos/index.json`, puis netteté et largeur) et emplacements. Traitement commun : aucun filtre sur les plats (fond crème déjà homogène) ; légère montée de contraste sur les vues de salle.
| Rang | Fichier | Largeur | Emplacement | Affichage max |
|---|---|---|---|---|
| 1 | 10-plat-canard-orange | 1440 | héros accueil, Plateau (carré 1080) | 720 px |
| 2 | 02-salle-soir | 1448 | héros maison, Rebord | 965 px |
| 3 | 08-salle-jour | 1672 | maison, espace « la salle de jour » | 1115 px |
| 4 | 03-jardin | 1448 | maison, espace « le jardin » | 965 px |
| 5 | 11-plat-scampis-ananas | 1200 | carte, sélection (n° 86) | 600 px |
| 6 | 01-facade | 1536 | héros infos | 1024 px |
| 7 | 09-vitrine-salle | 1448 | accueil, « la table ronde » (objet directeur) | 965 px |
| 8 | 05-plat-canard-crepes | 1200 | accueil, six canards (n° 75) ; carte, sélection | 600 px |
| 9 | 12-plat-nid-croquant | 1200 | carte, sélection (n° 105) | 600 px |
| 10 | 13-plat-plaque-chauffante | 1080 | 404, Plateau (sans nom de plat) | 540 px |
| — | 04, 14, 15 (assiettes compartimentées) | 1080–1200 | écartées : plats non identifiables (« ne pas nommer un plat »), redondantes avec la sélection | — |
| — | 06, 07 (logos, 376 px) | 376 | en-tête (14, dragon seul recadré de 07, 48 px, révision 1 : le nom n’est plus écrit deux fois) et favicon | 56 px |
Ratios : 1:1 (Plateau), 4:3 (Rebord des salles), 3:2 (façade). Un héros par page, jamais le même.

## Outils raw-skills
Retenus (5) :
- **O7 Plats signatures en affiche** : le canard laqué a 6 préparations réelles (n° 71 à 76) ; liste en grand corps avec prix sur l'accueil.
- **O6 Grille complète des tarifs** : 7 menus à prix fixes (17,50 à 38,00 €) ; grille complète sur la carte.
- **O12 Index de carte enrichi** : 12 familles, 104 lignes ; index en cadran (Couronne) avec jetons.
- **O8 Horaires en image** : horaires irréguliers (mercredi fermé, vendredi et samedi plus tard) ; cadran des 7 jours, sans statut ouvert/fermé (jours fériés inconnus, R14).
- **O10 Pages intérieures en côte à côte** : page maison, h1 à gauche, salle du soir jusqu'au bord droit.
Écartés :
- O1 Nom en affiche bord à bord : « La Chine » est porté par le Plateau ; un nom bord à bord masquerait l'assiette.
- O2 Héros photo à fond perdu : aucune photo assez large pour 1440 px (≤ 1672 px source, affichage max 1115 px).
- O3 Photo pleine largeur : même raison (largeur source / 1,5).
- O4 Bandeau de chiffres : 104 plats et 7 menus sont réels, mais déjà portés par la carte ; un bandeau ferait doublon (R15).
- O5 Note et distinctions : aucune note ni distinction dans donnees.json.
- O9 Contraste d'échelle des titres : l'échelle extrême est réservée au h1 (une fois par page).
- O11 Une section par espace : partiellement repris sur la page maison (salle de jour, jardin), sans en faire le motif de tout le site.
