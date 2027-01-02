---
version: alpha
name: Casa Mia · la coupole carrelée
description: Pizzeria familiale de Vedrin ; la coupole tricolore du four à bois devient le système graphique.
colors:
  primary: "#8e3415"
  anthracite: "#1f1c18"
  brique: "#8e3415"
  creme: "#f4eee2"
  encre: "#1f1c18"
  papier: "#fbf8f1"
  carreau-vert: "#1a8a30"
  carreau-rouge: "#c0321e"
  carreau-blanc: "#f4eee2"
  braise: "#e0782e"
typography:
  affiche:
    fontFamily: DM Serif Display
    fontSize: 7.5rem
    fontWeight: 400
    lineHeight: 0.92
  titre:
    fontFamily: DM Serif Display
    fontSize: 3.25rem
    fontWeight: 400
    lineHeight: 1
  intertitre:
    fontFamily: DM Serif Display
    fontSize: 1.75rem
    fontWeight: 400
    lineHeight: 1.1
  corps:
    fontFamily: Instrument Sans
    fontSize: 1.0625rem
    fontWeight: 400
    lineHeight: 1.55
  etiquette:
    fontFamily: Instrument Sans
    fontSize: 0.9375rem
    fontWeight: 600
    lineHeight: 1.3
rounded:
  coupole: 999px
  bouton: 999px
spacing:
  gouttiere: clamp(1.25rem, 5vw, 5rem)
  section: clamp(4.5rem, 10vw, 9rem)
components:
  bouton-principal:
    backgroundColor: "{colors.brique}"
    textColor: "{colors.papier}"
    rounded: "{rounded.bouton}"
  section-sombre:
    backgroundColor: "{colors.anthracite}"
    textColor: "{colors.creme}"
  section-claire:
    backgroundColor: "{colors.creme}"
    textColor: "{colors.encre}"
  carreaux:
    backgroundColor: "{colors.carreau-blanc}"
    textColor: "{colors.carreau-vert}"
  carreaux-rouge:
    backgroundColor: "{colors.carreau-rouge}"
    textColor: "{colors.papier}"
  bouche:
    backgroundColor: "{colors.anthracite}"
    textColor: "{colors.braise}"
    rounded: "{rounded.coupole}"
---

# Casa Mia · la coupole carrelée

## Overview
Concept (R1), tiré d'un fait du lieu : **« À Vedrin, le four à bois est dans la salle, et sa coupole de carreaux vert, blanc et rouge donne sa forme à tout le site. »** Objet directeur : la coupole du four (`photos/11-salle-nappes-vichy.jpg`), sa bouche en arc (`photos/05-four-a-bois.jpg`).

## Implementation principles
- Chaque image est vue à travers une coupole (arc plein cintre) ou une bouche de four ; aucune photo rectangulaire nue, aucun filet autour d'une photo.
- Les carreaux tricolores ne vivent que dans le composant « bande de carreaux » : jamais d'aplat vert ni de drapeau.
- Les sections se séparent par un arc (bord de coupole) ou par la bande de carreaux, jamais par un filet systématique.
- Une seule action principale par écran : appeler pour réserver (aucune réservation en ligne dans les données).
- Tout le contenu est lisible sans JS ; le JS (phase 2) n'ajoute que le filtre de carte, le jour courant et le mouvement.

## Colors (R9)
| Rôle | Valeur | Source |
|---|---|---|
| Fond sombre | anthracite #1f1c18 | tables et murs sombres, `01-salle.jpg` (#362f25 mesuré, assombri) |
| Fond clair | crème #f4eee2 | carreau blanc de la coupole, `11-salle-nappes-vichy.jpg` (#cec7a5 mesuré, éclairci) |
| Accent unique + fond de bandeau | brique #8e3415 | mur rouge, `01-salle.jpg` (#8e3415 mesuré) |
| Décor seulement (carreaux) | vert #1a8a30, rouge #c0321e, braise #e0782e | coupole `11`, flammes `05` |
Fonds de section : 3 au plus (anthracite, crème, brique). Contrastes : crème sur anthracite 15,6:1 ; papier sur brique 8,1:1 ; encre sur crème 15,1:1. Matière : grain léger (bruit SVG en `background-image`) sur les fonds sombres, comme la sole du four ; lueur de braise dans la bouche.

## Typography (R8)
- Voix d'affiche : **DM Serif Display** — serif à fort contraste, proche des enseignes peintes des pizzerias de village ; aucun logo réel n'existe (site actuel : titre texte), la voix d'affiche le remplace.
- Voix de lecture : **Instrument Sans** (variable 400–700) — sans-serif nette pour 150 lignes de carte.
- Échelle à 5 niveaux : affiche (88–128 px, une fois par page), titre (52 px), intertitre (28 px), corps (17 px), étiquette (15 px). Aucun texte sous 15 px. Prix en corps, graisse 600, jamais plus grand que le nom du plat.
- Polices auto-hébergées en woff2 (53 Ko au total), préchargées.

## Components (système de l'objet, R1)
| Composant | Forme | Pages |
|---|---|---|
| `Coupole` (masque d'image) | arc plein cintre (`border-radius: 999px 999px 0 0`) ; la photo est vue à travers la voûte | accueil, carte, maison, infos |
| `Carreaux` (séparateur) | bande de carreaux 3 couleurs en quinconce, qui suit parfois un arc | toutes les pages, dont 404 |
| `Bouche` (fond de titre) | arc sombre avec lueur de braise derrière le h1 des pages intérieures | carte, maison, infos, 404 |
| `Voute` (changement de section) | bord supérieur de section en arc (clip-path ellipse) | accueil, maison, infos |
| `Repere` (marqueur d'index) | petit carreau coloré devant chaque famille de la carte et chaque jour d'ouverture | carte, infos |

## Images (R5, R6, R7) — table photo → emplacement
Affichage maximal = largeur source / 1,5. Ratios fixés : 4:5 (coupole) et 3:2 (bouche). Traitement commun : `saturate(1.06) contrast(1.05)`, grain du fond par-dessus les bords.
| Rang | Photo | Source | Max affiché | Emplacement |
|---|---|---|---|---|
| 1 | 02-plateaux-antipasti | 940 | 626 px | maison, grande coupole « à emporter en plateaux » (alt neutre : plateaux de charcuteries et antipasti) |
| 2 | 01-salle | 800 | 533 px | **héros accueil** (coupole, le lieu) |
| 3 | 12-salle-etageres-vins | 620 | 413 px | **héros infos** (coupole) |
| 4 | 08-carpaccio | 600 | 400 px | **héros carte** (sélection illustrée, Carpaccio de Bœuf) |
| 5 | 11-salle-nappes-vichy | 580 | 386 px | **héros maison** (la coupole elle-même, objet visible en entier) |
| 6 | 04-pizza-sortie-four | 450 | 300 px | accueil, petite bouche chevauchant le héros (produit en couleur, R6) |
| 7 | 09-tagliatelles-scampis | 450 | 300 px | carte, sélection (Tagliatelle Scampis) |
| 8 | 06-planche-charcuterie | 450 | 300 px | accueil, bande du four / antipasti |
| 9 | 05-four-a-bois | 350 | 233 px | accueil, bouche du four (section four) |
| écartée | 14-salade-burrata | 450 | — | qualité 2, non utilisée (retirée de Photo.astro en phase 2) |
| écartée | 03-pizza-jambon-artichauts | 287 | 191 px | sous 200 px affichés (R20) |
| écartée | 07-melone-di-parma | 287 | 191 px | sous 200 px affichés (R20) |
| écartée | 10-tagliatelles-sauce-rose | 450 | — | qualité 2, assiette floue |
| écartée | 13-dessert-piadina-chocolat | 450 | — | qualité 2, bougies d'anniversaire (scène privée) |
R7 : les photos existent mais sont petites ; stratégie assumée = **système typographique fort + photos en petits masques de coupole**. Aucun picto agrandi.

## Do's and Don'ts (socle R1 à R22)
- R1 Do : coupole, carreaux, bouche, voûte, repère sur chaque page. Don't : un décor qui servirait à une autre pizzeria.
- R2 Don't : héros nom géant + moitié photo, liste à filets, bande numéro géant, pied en colonnes en séquence. Do : scène pleine page « coupole » sur l'accueil ; une forme exclusive par page (voir PLAN-SECTIONS.md).
- R3 Do : premier écran plein à 1440×900, titre et image chevauchés. Don't : colonne vide > 200 px.
- R4 Do : h1 dominant ≥ 88 px, « quoi + où ».
- R5 Do : table photo ci-dessus, srcset jusqu'à la largeur native. Don't : filet autour d'une photo ; même héros sur deux pages.
- R6 Do : la salle et une pizza en couleur au premier écran.
- R7 Don't : icône SVG primitive agrandie ; plus de 6 pictos.
- R8 Do : deux voix, 5 niveaux, ≥ 15 px, un seul effet > 100 px par page.
- R9 Do : brique, anthracite, crème ; grain ; changements dessinés.
- R10 (phase 2, fait) Do : entrée (voûte carrelée du bas vers le haut en `steps(11)`, salle puis pizza qui sortent du four, action en dernier ; titre LCP immobile) ; révélation (carreaux posés un à un en `steps(14)`, photo qui monte dans sa coupole, voûte qui s'arrondit) ; signature « attiser la braise » (le pointeur ou le doigt déplace la lueur dans la bouche du four, `[data-braise]`, `@property --bx/--ba`) ; transition de page native `@view-transition` avec `titre` et `coupole` partagés (560 ms, sortie avant entrée du texte) ; survols à 2 propriétés ; tout sous `prefers-reduced-motion: no-preference` + `html.motion`. Courbes Emil : `cubic-bezier(0.23,1,0.32,1)` et `(0.77,0,0.175,1)`.
- R11 Do : carte de 150 lignes → familles repliables, filtre, sélection illustrée, index collant, < 6 000 px mobile à l'ouverture ; rubriques insécables.
- R12 Do : chaque prix de donnees.json sur sa ligne.
- R13 Do : au moins 3 plats nommés avec prix sur l'accueil.
- R14 Don't : notes d'avis et citation « à confirmer », e-mail de société, statut ouvert sans calcul réel.
- R15 Do : horaires en tableau sur infos seulement, une ligne au pied ; formats fr-BE (18 h, 16,50 €).
- R16 Do : bouton plein brique « Appeler pour réserver » ; numéro en très grand une seule fois (infos) ; en-tête sticky avec le nom en texte HTML ; liens externes signalés ; plan stylisé sur infos ; Facebook mis en avant ; pied du restaurant complet au-dessus du pied KYW.
- R17 Do : héros mobile composé à part (object-position explicite), CTA dans le premier écran 390×844.
- R18 Do : h1 intérieur dans les 500 premiers px.
- R19 Do : og 1200×630, favicon, apple-touch-icon, canonical, JSON-LD Restaurant, 404 de marque, polices ≤ 60 Ko ; `verifier-livraison.mjs`.
- R20 Do : relecture visuelle composant par composant (phase 3).
- R21 Don't : glyphes ↗ → ✓ ☎ ★ ; flèche SVG inline unique (`Fleche.astro`).
- R22 Do : aspect-ratio + object-position sur chaque image recadrée ; aucun `overflow-x` sur html/body ; pas de largeur calculée en JS.

## Outils raw-skills
Retenus (5) :
- O7 Plats signatures en affiche : la carte nomme des recettes maison réelles (Pizza Casa Mia, Escalope « La trouvaille de Loli », Tiramisu maison) — liste typographique de grand corps sur l'accueil, chaque ligne commence par un carreau.
- O8 Horaires en image : horaires irréguliers (fermé lundi et mardi, midi le vendredi seulement) → grille jours × services, repère de carreau ; pas de statut calculé en phase 1.
- O9 Contraste d'échelle des titres : direction typographique (photos petites) ; titres de section ≥ 80 px en DM Serif Display.
- O12 Index de carte enrichi : 12 familles, 150 lignes → index collant avec repère de carreau.
- O11 Une section par espace : deux salles photographiées (salle sombre `01`, salle aux nappes `11`) + étagères `12` → page maison.
Écartés :
- O1 Nom en affiche bord à bord : « Casa Mia » est court, mais le h1 dit « quoi + où » et loge dans la coupole, pas bord à bord.
- O2 Héros photo à fond perdu : aucune photo ≥ 1,2 × la largeur affichée (max 940 px).
- O3 Photo pleine largeur : même raison.
- O4 Bandeau de chiffres : les seuls chiffres (notes d'avis) sont « à confirmer ».
- O5 Note et distinctions : idem, aucune distinction.
- O6 Grille complète des tarifs : pas de formule ni de prix fixe.
- O10 Pages intérieures côte à côte : remplacé par la bouche de four en fond de titre.

## Révision 1 (revue passe 1)
- En-tête mobile réduit à une ligne au défilement ; barre de carte : seules les puces restent collées.
- Voûte de fond du héros masquée sous 48rem.
- Plan stylisé d’Infos remplacé par une arche typographique (aucune rue dessinée sans source).
- La maison : section des trois arches remplacée par une phrase.
