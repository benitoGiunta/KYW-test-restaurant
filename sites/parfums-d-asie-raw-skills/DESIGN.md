---
version: alpha
name: Parfums d'Asie · La lanterne au médaillon
description: Site vitrine du restaurant chinois et thaïlandais Parfums d'Asie, rue Patenier à Namur-Salzinnes. Le système graphique vient de la lanterne carrée suspendue au-dessus de chaque table.
colors:
  laque: "#221513"
  papier: "#F3ECE2"
  rouge-lanterne: "#B3121F"
  or-ajoure: "#F0C06A"
  encre: "#221513"
  encre-douce: "#5A4A44"
  sur-laque: "#F3ECE2"
typography:
  affiche:
    fontFamily: Gambetta
    fontSize: 7.5rem
    fontWeight: 500
    lineHeight: 0.92
    letterSpacing: -0.02em
  titre:
    fontFamily: Gambetta
    fontSize: 3rem
    fontWeight: 500
    lineHeight: 1.05
  corps:
    fontFamily: Switzer
    fontSize: 1.0625rem
    fontWeight: 400
    lineHeight: 1.55
  etiquette:
    fontFamily: Switzer
    fontSize: 0.9375rem
    fontWeight: 600
    letterSpacing: 0.08em
rounded:
  none: 0px
  medaillon: 9999px
  lanterne: 6px
spacing:
  xs: 8px
  sm: 16px
  md: 32px
  lg: 64px
  xl: 128px
components:
  bouton-principal:
    backgroundColor: "{colors.rouge-lanterne}"
    textColor: "{colors.papier}"
    rounded: "{rounded.none}"
    padding: 16px
  cadre-lanterne:
    backgroundColor: "{colors.rouge-lanterne}"
    rounded: "{rounded.lanterne}"
  medaillon:
    backgroundColor: "{colors.laque}"
    textColor: "{colors.or-ajoure}"
    rounded: "{rounded.medaillon}"
---

# DESIGN.md · Parfums d'Asie (raw-skills)

## Overview
Concept (une phrase, R1) : *au 11 rue Patenier, une lanterne au médaillon pend au-dessus de chaque table ; le site pend de la même façon.* Objet directeur : la lanterne carrée suspendue (`photos/01-table-dressee.jpg`, `photos/00-hero-salle.jpg`).

## Implementation principles
- Typographie : Gambetta (serif à contraste, écho de la serif espacée du site actuel et de la calligraphie du logo) pour l'affiche ; Switzer pour la lecture et les prix. Corps ≥ 17 px, aucun texte de contenu sous 15 px.
- Couleur : trois fonds (laque, papier, rouge-lanterne en bandeau), un accent (rouge-lanterne). L'or ajouré ne sert qu'aux traits du médaillon et au texte sur laque.
- Espacement : sections « suspendues » : un cordon vertical relie le haut de la section au titre ; marges généreuses mais aucun vide > 200 px dans le premier écran.
- Images : toujours dans un cadre de lanterne ou à fond perdu traité ; traitement commun (chaleur +, contraste +, grain léger).
- Hiérarchie : h1 ≥ 88 px à 1440, un seul effet > 100 px par page.

## Colors
Palette tirée de `photos/00-hero-salle.jpg` et `photos/01-table-dressee.jpg` (R9) :
- **laque** `#221513` : banquettes brun très foncé (02, 07), fond sombre principal.
- **papier** `#F3ECE2` : lumière chaude à travers les panneaux de la lanterne, fond clair.
- **rouge-lanterne** `#B3121F` : cadre laqué de la lanterne et logo ; accent unique, bouton principal, bandeaux.
- **or-ajouré** `#F0C06A` : panneaux dorés ajourés ; traits du médaillon, texte sur laque (contraste 10,6:1).
Contrastes : encre sur papier 15,7:1 ; papier sur rouge 6,0:1 ; rouge sur papier 6,0:1 ; papier sur laque 15,7:1.
Matière (R9) : halo chaud (dégradé radial) derrière chaque lanterne + grain SVG léger sur les fonds laque.

## Typography
Deux voix (R8) : **Gambetta 500** (affiche, titres) et **Switzer 400/600** (lecture, prix, étiquettes). Échelle à 5 niveaux : affiche (clamp 3.5–7.5 rem), titre (clamp 2–3 rem), sous-titre 1.5 rem, corps 1.0625 rem, étiquette 0.9375 rem. Polices woff2 auto-hébergées, 56 Ko au total, préchargées (révision 2 : Switzer en `font-display: optional`, pour que l'en-tête et la barre des familles ne se recomposent pas).

## Composants du système de l'objet (R1)
| Composant | Forme | Pages |
|---|---|---|
| **Cadre-lanterne** (`.lanterne`) | Masque d'image rectangulaire avec bandeau laqué rouge en haut et en bas (les deux cadres de la lanterne), coins à 6 px, halo chaud derrière | accueil (scène, menus), carte (sélection), salle (frise), infos (accès) |
| **Médaillon** (`.medaillon`) | Disque laque avec anneau or ajouré et croisillon fin ; porte le numéro du plat ou de section | carte (chaque plat), accueil (menus), salle (espaces numérotés), infos (jours) |
| **Cordon** (`.cordon`) | Trait vertical rouge de 2 px qui « suspend » une section ou un bloc au bord haut ; longueurs variables | toutes les pages (ouverture de section) |
| **Halo** (`.halo`) | Lumière chaude radiale (papier → transparent) derrière les lanternes, matière du lieu | accueil, salle, 404 |

## Do's and Don'ts (socle R1 à R22)
- R1 Do : cadre-lanterne, médaillon, cordon visibles sur chaque page. Don't : la lanterne seulement en photo.
- R2 Do : ouverture propre à chaque page ; scène pleine page sur l'accueil ; ≤ 2 sections photo/texte, jamais de suite. Don't : charpente héros/plats à filets/photo-texte/numéro géant/pied.
- R3 Do : premier écran plein, titre entièrement sous le cadre-lanterne (révision 1 : le chevauchement se lisait comme un défaut). Révision 2 : au-delà de 860 px, titre à gauche et cadre-lanterne carré à droite (le bandeau large coupait vases et tables) ; en mobile, titre sous le cadre. Don't : vide > 200 px.
- R4 Do : h1 ≥ 88 px, nom ou « quoi + où ».
- R5 Do : meilleure photo (00) au plus grand emplacement, affichage ≤ largeur / 1,5, srcset. Don't : filet autour d'une photo, même héros sur deux pages.
- R6 Do : le lieu signature en couleur dans le premier écran (aucune photo de plat n'existe).
- R7 Do : pas de photo de plat : la carte est portée par le système typographique et les médaillons. Don't : icône SVG primitive agrandie.
- R8 Do : deux voix, ≥ 15 px, 5 niveaux, prix jamais plus grand que le nom.
- R9 Do : 3 fonds, 1 accent, alternance, halo et grain. Don't : filets de séparation systématiques.
- R10 Do (phase 2) : entrée, révélation liée à la lanterne (balancement du cordon), interaction signature, transition avec élément partagé ; tout coupé sous reduced-motion.
- R11 Do : carte de 116 plats numérotés et 6 boissons : familles repliables, filtre, sélection en tête, index collant mobile, < 6 000 px mobile à l'ouverture.
- R12 Do : tous les prix sur la ligne de leur plat.
- R13 Do : l'accueil nomme menus et spécialités avec prix.
- R14 Don't : livraison, commande en ligne, horaires Google : non affichés. Aucun « à confirmer ».
- R15 Do : chaque fait développé une fois ; tableau horaire sur infos seulement, une ligne au pied ; fr-BE (11 h 30, 14,80 €).
- R16 Do : un bouton principal rouge par écran (Réserver), numéro en très grand une seule fois (infos), en-tête collant avec logo réel, liens externes signalés, adresse et lien Maps sur infos (plan stylisé retiré en révision 1 : géographie non vérifiée).
- R17 Do : héros mobile composé à part (object-position explicite), marque + image + CTA dans 390 × 844.
- R18 Do : h1 des pages intérieures dans les 500 premiers px.
- R19 Do : og 1200 × 630, favicon, canonical, JSON-LD, 404 de marque, polices ≤ 60 Ko ; `verifier-livraison.mjs`.
- R20 Do : relecture visuelle composant par composant (phase 3).
- R21 Don't : aucun glyphe Unicode d'icône ; flèches en SVG (`Fleche.astro`).
- R22 Do : `aspect-ratio` + `object-position` sur chaque image recadrée ; pas d'`overflow-x` sur html/body.

## Direction photo (design-imagery-photography, R5 à R7)
Classement : 00 (5/5, 1920 px) > 01, 05, 06 (4/5) > 02, 03, 04, 07 (3/5) > 08 (2/5, visages) > cachet (inexploitable).
Ratios : 3:2 (scène), 3:4 (cadre-lanterne portrait), 1:1 (petites lanternes de la frise). Traitement commun : `filter: saturate(1.05) contrast(1.05)` + grain, recadrage serré pour les 750 px.

| Photo | Largeur | Emplacement | Affichage max |
|---|---|---|---|
| 00-hero-salle | 1920 | Héros accueil, cadre-lanterne 1:1 sur bureau, 4:5 en mobile | 1240 px (≤ 1280) |
| 01-table-dressee | 720 | Ouverture « La salle » (O10), 3:4 | 480 px |
| 05-tables-vitrine | 750 | Accueil, spécialités, 3:4 | 480 px |
| 02-salle-banquettes | 750 | Carte, sélection en tête, 3:4 | 440 px |
| 06-bar | 750 | Salle, espace « comptoir », 1:1 | 480 px |
| 07-salle-banquette | 750 | Salle, espace « banquette », 1:1 | 480 px |
| 03-salle-comptoir | 750 | Infos, ouverture (4:3, 420 px) et Salle, frise | 420 px |
| 04-salle-mur | 750 | Infos, accès, 4:3 | 480 px |
| 08-groupe-convives | — | Écartée : visages reconnaissables | — |
| 10-cachet | — | Écarté : 100 px | — |
| 09-logo | 404 | En-tête (recoloré rouge-lanterne), 150 px | 150 px |

Un héros par page : accueil 00, carte (aucune photo en tête : la sélection typographique ouvre), salle 01, infos 03.

## Outils raw-skills
Retenus (5) :
- **O6 Grille complète des tarifs** : 6 menus à prix fixe réels (8 € à 40 €) ; rangée de lanternes sur l'accueil, prix ≥ 48 px en rouge.
- **O7 Plats signatures en affiche** : 4 spécialités nommées dans donnees.json (canard laqué pékinois 15 €, bœuf teppan 14 €…).
- **O8 Horaires en image** : les horaires diffèrent le mardi midi ; grille jours × services sur infos, sans statut ouvert/fermé (jours fériés non datés, R14).
- **O12 Index de carte enrichi** : 9 familles, 116 plats et 6 boissons ; index collant avec médaillon comme marqueur.
- **O11 Diptyque des espaces** : banquette et comptoir bleu photographiés, une seule section.
Écartés :
- O1 nom en affiche bord à bord : le nom est long (14 signes) et le logo pinceau existe ; l'affiche serif est posée sous la lanterne à la place.
- O2 héros à fond perdu : la photo de 1920 px ne tient pas 1440 px pleine largeur en DPR 2 ; elle va dans un cadre-lanterne ≤ 1240 px.
- O3 photo pleine largeur à mi-accueil : aucune autre photo assez large (750 px).
- O4 bandeau de chiffres : pas 3 chiffres réels qui servent le client sans redite.
- O5 note en clair : Google 3,8 et Tripadvisor 4,3 sont réels mais sans avis cités ; retirés en révision 1 (notes non vérifiées).
- O9 contraste d'échelle des titres : redondant avec l'affiche serif.
- O10 côte à côte : retenu de fait pour l'ouverture de « La salle » seulement (pas compté).

## Mouvement signé (R10, phase 2) · emil-design-eng, choreograph, improve-animations, fix-layout-shift
Feuille `src/styles/mouvement.css`, script `src/scripts/lanterne.js`. Courbes : `--ease-out` (0.23, 1, 0.32, 1) et `--ease-in-out` (0.77, 0, 0.175, 1) de la table emil-design-eng ; aucune boucle infinie ; tout est coupé sous `prefers-reduced-motion` (classe `.anime` posée seulement sans préférence, règle globale, `@view-transition` dans la media query).
- **Entrée (accueil)** : le cordon descend (520 ms), la lanterne « s'allume » (luminosité 0,35 → 1, 900 ms, l'image reste peinte : pas de retard LCP), le halo monte, puis nom, ligne et actions à 100 ms d'écart.
- **Révélation au défilement** : chaque lanterne (`[data-balance]` : menus-lanternes, cadres-lanternes hors scène) se balance une fois sur son cordon (5° → 0, oscillation amortie, 1,4 s, décalage 90 ms) ; les cordons de titre descendent. Rien n'est masqué avant : contenu visible sans JS et sur toute capture pleine page.
- **Interaction signature** : la lanterne de la scène suit le passage du pointeur (ressort amorti, ±1,6°, le halo se décale en sens inverse ; rAF arrêté au repos ; pointeur fin seulement). Au survol d'un plat, d'un menu ou d'une spécialité, le médaillon s'allume (rouge, anneau or, lueur) et tourne de 12°.
- **Transition de page** : navigation entre documents (`@view-transition`), éléments partagés `titre` (h1) et `tete` (cadre-lanterne de tête), groupe 560 ms ; sortie 200 ms puis entrée 300 ms à 240 ms, sans superposition de textes. En-tête nommé `entete` (fixe pendant la transition).
- **Survols** : ≥ 2 propriétés dont une de forme sur chaque lien (bouton : soulèvement + ombre + flèche ; lien : décalage du soulignement + écart de la flèche ; navigation : couleur + soulignement + soulèvement ; logo : bascule de lanterne ; index : pastille + puce agrandie ; pied : couleur or + soulignement). Pied KYW non touché.
- **Filtre de la carte (R11)** : champ révélé par JS (nom ou numéro), ouvre les familles qui ont un résultat, état annoncé (`aria-live`).


## Révision 1
- Enseigne du commerce voisin floutée dans la photo de tête (00) et dans og/accueil.
- Sous 900 px, les rails (menus, frise) deviennent des grilles. Barre des familles : retour à la ligne sur bureau, le lien ouvre le volet visé.
