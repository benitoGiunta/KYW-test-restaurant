---
name: La Table du Royal Snail — L'Oculus
colors:
  mur: "#f5f2ec"
  embrasure: "#1b1a19"
  vegetal: "#2f4a2b"
  snail: "#b23a2e"
  bois: "#8a5530"
  pierre: "#5d5a55"
  lueur: "#e0b48a"
  feuille: "#c9d3b8"
  primary: "#b23a2e"
  on-primary: "#ffffff"
  background: "#f5f2ec"
  on-background: "#1b1a19"
typography:
  affiche-xl:
    fontFamily: Cormorant Garamond
    fontSize: 136px
    fontWeight: "500"
    lineHeight: 0.9
    letterSpacing: -0.02em
  affiche-l:
    fontFamily: Cormorant Garamond
    fontSize: 64px
    fontWeight: "500"
    lineHeight: 1
  affiche-m:
    fontFamily: Cormorant Garamond
    fontSize: 32px
    fontWeight: "600"
    lineHeight: 1.1
  lecture:
    fontFamily: Instrument Sans
    fontSize: 17px
    fontWeight: "400"
    lineHeight: 1.6
  etiquette:
    fontFamily: Instrument Sans
    fontSize: 15px
    fontWeight: "600"
    lineHeight: 1.3
    letterSpacing: 0.08em
rounded:
  none: 0px
  oculus: 9999px
spacing:
  xs: 8px
  sm: 16px
  md: 32px
  lg: 64px
  xl: 128px
components:
  bouton-principal:
    backgroundColor: "{colors.snail}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.oculus}"
    padding: 16px
  lunette:
    backgroundColor: "{colors.embrasure}"
    textColor: "{colors.lueur}"
    rounded: "{rounded.oculus}"
  bandeau-vegetal:
    backgroundColor: "{colors.vegetal}"
    textColor: "{colors.mur}"
---

# La Table du Royal Snail — système « L'Oculus »

## Overview
Le site est un mur blanc percé d'une ouverture ronde, comme celle par laquelle les photos 03 et 05 montrent la salle et la cuisine. Implementation principles :
- Une seule fenêtre par écran : un grand oculus par page, jamais deux de même taille côte à côte.
- Le blanc est un mur, pas un vide : il porte le texte ; les zones sombres sont l'embrasure.
- L'appétit vient des mots et des prix (aucune photo de plat : stratégie R7 « système typographique fort »).
- Tout le contenu est visible sans JS ; aucun mouvement en phase 1.

## Colors
Palette relevée sur les photos (R9) :
- `mur` #f5f2ec — mur blanc autour de l'ouverture (03-table-salle.jpg). Fond principal.
- `embrasure` #1b1a19 — anneau noir flou de l'ouverture (03, 05). Texte et fond sombre. 15,6:1 sur mur.
- `vegetal` #2f4a2b — murs végétaux de la salle (03, 12). Fond de bandeau, texte mur dessus 8,8:1.
- `snail` #b23a2e — lettre rouge du « SNAIL » du logo (00-logo.png). **Seul accent** : boutons principaux, prix des menus. 5,3:1 sur mur ; blanc dessus 5,9:1.
- `bois` #8a5530 — table en bois (03). Petits textes d'étiquette, 5,5:1 sur mur.
- `pierre` #5d5a55 — gris de lecture secondaire, 6,1:1. `lueur` #e0b48a — reflet des bougies (04), texte sur embrasure, 9,2:1. `feuille` #c9d3b8 — texte secondaire sur vegetal, 6,3:1.
Fonds de section : mur, embrasure, vegetal (3 au plus).
Matière : le **flou de l'embrasure** (bord intérieur de l'anneau en dégradé radial doux, comme le premier plan flou de la photo 03).

## Typography
Deux voix (R8) :
- Affiche : **Cormorant Garamond** (variable 300–700, sous-ensemble latin, 25 Ko). Écho du « Royal » serif du logo. Titres, noms de plats des signatures, grande citation.
- Lecture : **Instrument Sans** (variable, sous-ensemble latin, 26 Ko). Corps, carte, étiquettes. Contraste serif / grotesque net.
Échelle à 5 niveaux : 136 / 64 / 32 / 17 / 15 px (fluides par clamp). Texte de contenu ≥ 15 px. Un seul effet > 100 px par page (le h1). Prix jamais plus grand que le nom du plat. Total polices 51,9 Ko, préchargées.

## Layout
Grille 12 colonnes, marge latérale clamp(20px, 5vw, 80px), largeur de lecture 62 ch. Ratios photo : 1:1 (oculus), 3:4 (façade, infos), 8:3 (bar, embrasure en bandeau).

## Elevation & Depth
Aucune ombre portée. La profondeur vient de l'embrasure : un anneau sombre (bordure épaisse + dégradé radial intérieur) autour de l'image.

## Shapes
Le cercle (oculus) et l'arc (bord de section découpé en demi-cercle). Pas de coins arrondis ailleurs ; boutons en pilule (le cercle étiré).

## Motion & Micro-interaction
Phase 2 (`src/styles/motion.css`, script en fin de `Base.astro`), courbes emil-design-eng (`--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`, `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`) :
- **Entrée** : l'oculus de tête s'ouvre en iris (`clip-path: circle(18%→50%)`, 1 s), la photo recule (`scale 1.26→1.1`), puis surtitre, h1, chapeau, actions montent (14 px, décalage 70 ms). Arche des infos : ouverture par le bas. 404 : le trou s'ouvre.
- **Révélation au défilement liée à l'objet** : `[data-iris]` (terrasse, bar, mur percé de la citation, plan d'accès) s'ouvre en iris ; l'Arc d'embrasure s'élargit (`scale .4→1`) ; `[data-monte]` (menus, signatures, vedettes, accords) monte et les lunettes s'allument. Une fois (IntersectionObserver).
- **Signature** : « regarder par l'ouverture » — la photo glisse dans chaque oculus selon le pointeur (±3,5 %) et le défilement (±3 %), lissage 0,12 par image, comme quand on bouge la tête devant un hublot.
- **Transition de page** cross-document (`@view-transition { navigation: auto }`, sans JS) : l'ouverture de tête (`view-transition-name: oculus`) passe d'une page à l'autre en 600 ms ease-in-out (cercle → arche sur Infos) ; l'ancienne page sort en 220 ms, la nouvelle entre dès 200 ms (pas de texte superposé) ; en-tête fixe (`entete`).
- **Survols** : 2 propriétés au moins dont une de forme (rayon du bouton + flèche, soulignement qui se trace + décalage, emblème qui tourne, lunette d'index qui grossit, numéro qui penche).
- Sans JS rien n'est caché (états masqués sous `html.motion`) ; sous `prefers-reduced-motion: reduce`, aucune animation ni transition de page.

## Voice & Content Strategy
Français de Belgique, phrases courtes, aucune formule de méthode. Formats fr-BE : 19 h, 62 €, 7,50 €. Titres de section propres au lieu (« Par l'ouverture ronde », « Ce qui passe à table »).

## Components
Composants du système de l'objet (R1) :
| Composant | Forme | Pages |
|---|---|---|
| **Oculus** | Image masquée en cercle, entourée d'une embrasure noire au bord intérieur flou | accueil (héros 03), carte (04), la table (05), infos (06 en oculus haut), 404 (vide, mur seul) |
| **Arc d'embrasure** | Changement de section découpé en demi-cercle concave (`radial-gradient` / `clip-path`) | accueil, carte, la table, infos |
| **Lunette** | Petit cercle noir qui porte un chiffre (prix de menu, numéro de rubrique, jour) en serif couleur lueur | accueil (menus), carte (index des rubriques), infos (horaires) |
| **Mur percé** | Bloc texte sur fond mur avec une ouverture ronde décentrée qui laisse voir le fond vegetal | la table, pied du restaurant |

## Table photo → emplacement (R5, design-imagery-photography)
| Rang | Photo | Qualité | Emplacement | Affichage max (source/1,5) |
|---|---|---|---|---|
| 1 | 03-table-salle.jpg | pro, nette, l'objet en entier | héros accueil, oculus Ø ≤ 860 px | 1333 px |
| 2 | 05-cuisine-equipe.jpg | pro | héros la table, oculus | 1333 px |
| 3 | 06-facade-piscine.jpg | pro, portrait | héros infos, 3:4 | 1067 px |
| 4 | 01-terrasse-piscine.jpg | pro | accueil mi-page, embrasure large | 1333 px |
| 5 | 02-bar.jpg | pro, panoramique | la table, bandeau 8:3 | 1067 px |
| 6 | 04-verres-table.jpg | correcte, petite | héros carte, petit oculus Ø ≤ 520 px | 533 px |
| — | 12-mur-vegetal.jpg | doublon de 03 | écartée | — |
| — | 07, 08 chambres ; 09, 10 wellness ; 11 séminaire | hôtel, hors restaurant | écartées | — |
| — | 00-logo.png | 222 px, trop petit | écarté en grand ; en-tête en texte HTML + emblème 13 | — |
| — | 13-logo-table-blanc.png | net | emblème d'en-tête (petit), favicon, og | — |
Traitement commun : aucun filtre (photos pro) ; seule l'embrasure les unifie. `object-position` explicite par photo.

## Do's and Don'ts
- R1 Do : l'oculus, l'arc, la lunette et le mur percé sur chaque page. Don't : un décor qui resterait valable ailleurs.
- R2 Don't : la charpente « héros moitié-moitié → liste à filets → photo/texte → numéro géant → pied colonnes ». Do : une scène pleine page (mur percé, oculus 03) sur l'accueil ; une forme exclusive par page.
- R3 Do : premier écran plein à 1440×900, titre qui mord sur l'oculus.
- R4 Do : h1 ≥ 88 px à 1440, « quoi + où ».
- R5 Do : table ci-dessus, srcset jusqu'à la largeur native. Don't : filet autour d'une photo, même héros sur deux pages.
- R6 Do : le lieu signature (la salle par l'oculus) en héros.
- R7 Do : pas de photo de plat → système typographique fort. Don't : icône SVG agrandie.
- R8 Do : Cormorant / Instrument, ≥ 15 px, AA. Don't : prix plus grand que le plat.
- R9 Do : 3 fonds au plus, 1 accent, fonds alternés, matière = flou de l'embrasure.
- R10 Do (phases 2–3) : entrée, révélation, interaction, transition à élément partagé, survols à 2 propriétés.
- R11 Do : 19 lignes → grille régulière + index collant ; 3 niveaux (menus vedettes, signatures, reste) ; rubriques insécables.
- R12 Do : chaque prix sur la ligne de son plat.
- R13 Do : au moins 3 plats nommés avec prix sur l'accueil.
- R14 Don't : rien d'incertain affirmé ; aucune note, avis ou distinction non sûrs.
- R15 Do : chaque fait développé une fois ; tableau horaire sur infos, une ligne au pied.
- R16 Do : bouton principal plein rouge « Réserver une table » ; numéro géant une seule fois (infos) ; liens externes signalés.
- R17 Do : héros mobile composé à part (oculus réduit, CTA visible).
- R18 Do : h1 des pages intérieures dans les 500 premiers px.
- R19 Do : og, favicon, canonical, JSON-LD, 404 de marque, polices ≤ 60 Ko ; contrôle `verifier-livraison.mjs`.
- R20 Do : relecture visuelle en phase de contrôle.
- R21 Don't : glyphes ↗ → ✓ ☎ ; Do : SVG inline (composant Fleche).
- R22 Do : aspect-ratio + object-position sur chaque image recadrée ; pas d'overflow masqué sur html/body.

## Outils raw-skills
Retenus :
- O2 Héros photo — sous forme d'oculus et non à fond perdu : 03 ne supporte que 1333 px.
- O7 Plats signatures en affiche — les 5 spécialités de donnees.json, en grand corps serif avec prix.
- O6 Grille des tarifs — les deux menus (62 € et 30 €) en lunettes, prix d'affiche rouge.
- O8 Horaires en image — jours × services, déjeuner seulement mer.–ven. ; sans statut « ouvert » (horaires non garantis par toutes les sources, R14).
- O12 Index de carte enrichi — index collant des 4 rubriques, marqueur lunette.
Écartés :
- O1 Nom en affiche bord à bord — nom long (« La Table du Royal Snail »), l'oculus est la scène.
- O3 Photo 100 vw — aucune photo ≥ 2160 px.
- O4 Bandeau de chiffres — pas 3 chiffres réels sûrs (notes à confirmer).
- O5 Note en clair — seules des notes non vérifiées ; la mention Michelin passe en citation.
- O9 Contraste d'échelle des titres — garde l'unique effet > 100 px au h1.
- O10 Côte à côte — remplacé par l'oculus sur la page la table.
- O11 Une section par espace — un seul espace du restaurant photographié (la salle) ; la terrasse a une seule apparition.

## Révision 1 (30/12) — décisions qui remplacent le texte ci-dessus
- Héros dès 900 px : deux colonnes étanches, h1 réglé sur sa colonne (≈ 93 px à 1440, 56 px à 900) ; R4 (≥ 88 px) tenu à 1440 seulement.
- Héros : photo 03 recadrée à l'intérieur de son hublot (`03-table-salle-interieur.jpg`), le cercle du site fait seul l'ouverture.
- Plus de « signature de la maison » ni de pastilles rouges (aucune source) : « Cinq plats de la carte ».
- Plan d'accès dessiné retiré (géographie inventée) ; section « Accès » avec lien Google Maps.
- Textes : le motif de l'ouverture reste dans l'image, les titres parlent des plats, du chef et de l'hôtel.
