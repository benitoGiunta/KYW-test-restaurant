---
version: alpha
name: El Greco · le lavis
description: Le coup de pinceau bleu du logo d'El Greco devient le système graphique du site.
colors:
  primary: "#233A61"
  lavis: "#3A5E8E"
  eau: "#DCE5F1"
  chaux: "#F5F1E8"
  encre: "#17233A"
  blanc: "#FFFFFF"
typography:
  affiche:
    fontFamily: Instrument Serif
    fontWeight: 400
    fontSize: 7rem
    lineHeight: 0.9
  titre:
    fontFamily: Instrument Serif
    fontWeight: 400
    fontSize: 3.5rem
    lineHeight: 1
  lecture:
    fontFamily: Figtree
    fontWeight: 400
    fontSize: 1.0625rem
    lineHeight: 1.6
  etiquette:
    fontFamily: Figtree
    fontWeight: 600
    fontSize: 0.9375rem
    lineHeight: 1.3
rounded:
  none: 0px
  pinceau: 12px
spacing:
  xs: 0.5rem
  sm: 1rem
  md: 2rem
  lg: 4rem
  xl: 8rem
components:
  bouton-lavis:
    backgroundColor: "{colors.lavis}"
    textColor: "{colors.blanc}"
    typography: "{typography.etiquette}"
  section-claire:
    backgroundColor: "{colors.chaux}"
    textColor: "{colors.encre}"
  bandeau-eau:
    backgroundColor: "{colors.eau}"
    textColor: "{colors.primary}"
  bouton-lavis-hover:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.blanc}"
---

# El Greco · le lavis

## Overview
Restaurant grec familial de Bouge (rue de Sardanson 22), « depuis 1986 » selon son site. Aucune photo du lieu ni des plats : le site tient par une matière réelle, le **lavis bleu du logo** (`data/restaurants/el-greco/photos/05-logo.png`), et une typographie forte (stratégie R7). Fond chaux, encre marine, un seul bleu d'accent.

### Implementation principles
- Typographie : voix d'affiche Instrument Serif italique (écho de l'italique manuscrite du logo, `site-actuel/desktop-haut.png`) pour les titres et noms de plats vedettes ; voix de lecture Figtree (linéale humaniste) pour la carte et le texte. 5 niveaux : affiche, titre, sous-titre, lecture, étiquette.
- Couleur : chaux (fond clair), marine (fond sombre), eau (fond lavé) ; accent unique bleu lavis pour les boutons et les marques.
- Espacement : sections à 8rem / 4rem, gouttière `clamp(1.25rem, 5vw, 5rem)`.
- Imagerie : aucune photo (R7) ; le lavis du logo est la seule image. Depuis la révision 1 : matière refaite à 2425 px (1400 px sous 60rem) par `outils/lavis.py` à partir de la silhouette et des tons d'origine (`outils/lavis-source.webp`), bords en poils et grain synthétisés ; le petit fichier (`lavis-logo.webp`, 485 px) ne sert qu'aux marques d'en-tête et de pied.
- Hiérarchie : un geste de lavis fort par écran, jamais deux scènes extrêmes sur la même page.

## Colors
Palette relevée par script sur `photos/05-logo.png` (percentiles des pixels opaques) :
- **Marine** `#233A61` (5e percentile, cœur chargé du pinceau) : fond sombre, en-tête au défilement, texte de titre.
- **Lavis** `#3A5E8E` (50e percentile) : accent unique (boutons, touches, prix vedette). Blanc dessus : 6,9:1.
- **Eau** `#DCE5F1` : bord dilué du pinceau (95e percentile, éclairci) : fond de bandeau lavé.
- **Chaux** `#F5F1E8` : fond clair principal. Encre `#17233A` dessus : 14:1.
Fonds de section : chaux, marine, eau (3 au plus). L'accent et le bandeau eau viennent du même fichier.
Matière : la texture d'eau du lavis (image réelle) + un grain de papier très léger (SVG turbulence en fond de la scène d'accueil).

## Typography
- Affiche : Instrument Serif 400 italique, woff2 latin 22 Ko. Échelle extrême (> 100 px) une fois par page, jamais identique d'une page à l'autre (accueil : nom ; carte : « Mezze signature » à 6rem ; infos : numéro de téléphone ; maison : « 1986 »).
- Lecture : Figtree variable 400–700, woff2 latin 20 Ko. Corps 17 px, jamais de texte de contenu sous 15 px.
- Total polices : 42 Ko (≤ 60 Ko, R19), préchargées.
- Un prix n'est jamais plus grand que le nom du plat.

## Composants du système de l'objet (R1)
| Composant | Forme | Pages |
|---|---|---|
| **Badigeon** | le lavis agrandi en scène pleine page (largeur ≥ 110 vw, débord volontaire), nom ou titre en blanc dessus | accueil (scène), 404 |
| **Fond de lavis** | le lavis en fond de h1 / titre de section, calé à gauche comme le pinceau chargé | carte, maison, infos (h1) |
| **Trait** | lavis étiré en ruban fin (mask-image) : séparateur de section et soulignement de la page courante | toutes (nav + séparateurs) |
| **Touche** | petit dépôt de lavis (2,4em) : puce des familles de la carte, marque de prix vedette | accueil (palette), carte (index), infos |
| **Bouton lavis** | bouton plein bleu lavis, bord gauche droit et bord droit effiloché (masque du pinceau) | toutes (CTA) |
| **Marque** | le lavis réel entier + « El Greco » en HTML italique blanc dessus | en-tête et pied de chaque page |

## Photo → emplacement (R5, R6, R7)
| Fichier | Qualité | Emplacement | Raison |
|---|---|---|---|
| 05-logo.png (lavis) | 3 | marque, Badigeon, Fond de lavis, Trait, Touche | objet directeur, matière réelle |
| 03-stock-eglise-coupole-bleue.jpg | 3 | écartée | stock, pas le lieu (R6) |
| 02-stock-santorin-terrasses.jpg | 2 | écartée | stock, déjà le héros du site actuel, pas le lieu |
| 01-stock-clocher-cyclades.jpg | 2 | écartée | stock, pas le lieu |
Ratios : aucun ratio photo ; lavis 485:159 natif. Héros : aucune photo en héros (R7, stratégie typographique).

## Layout
Voir `PLAN-SECTIONS.md`. Pas de charpente commune : chaque page ouvre autrement (scène, vedette, chiffre, numéro).

## Do's and Don'ts
- R1 : le lavis est un système (6 composants ci-dessus), visible sur chaque page ; le site ne pourrait servir à un autre restaurant (le geste vient du logo d'El Greco).
- R2 : pas de séquence « héros 50/50 → liste à filets → photo/texte → numéro géant → pied » ; scène pleine page sur l'accueil ; une forme exclusive par page (palette, carte filtrable, trois produits, plan stylisé).
- R3 : à 1440×900 le premier écran est rempli par le Badigeon ; titre posé SUR le lavis, pas à côté.
- R4 : h1 de l'accueil « El Greco », ≥ 88 px (cible 15vw ≈ 216 px à 1440).
- R5 : photos classées (table ci-dessus), meilleure au plus grand ; aucune photo de stock ; jamais de filet autour d'une image.
- R6 : faute de photo du lieu ou des plats, le premier écran montre le nom, le lieu (Bouge) et des plats nommés ; aucune photo floue ou vide.
- R7 : stratégie « système typographique fort » + matière réelle ; aucun picto agrandi.
- R8 : deux voix (italique d'affiche / linéale de lecture) ; ≥ 15 px ; 5 niveaux ; un seul effet > 100 px par page ; prix ≤ nom.
- R9 : 3 fonds (chaux, marine, eau), 1 accent (lavis) ; au moins 2 changements de fond sur l'accueil ; changements dessinés par le Trait, pas de filet.
- R10 (phase 2) : entrée = le Badigeon se peint de gauche à droite ; révélation = Traits qui se tracent ; signature = la Touche suit la famille lue sur la carte ; transition de page avec `view-transition-name` sur le h1 ; survols à 2 propriétés ; reduced-motion coupe tout.
- R11 : 63 lignes (> 60) : familles repliables (`details`), filtre sans JS (cuisine / boissons), sélection en tête (vedette + signatures), index collant aussi en mobile, < 6 000 px mobile à l'ouverture (familles boissons fermées).
- R12 : tous les prix de donnees.json sur la ligne de leur plat, format 21,90 €.
- R13 : l'accueil nomme 5 plats avec prix (palette de touches).
- R14 : horaires contradictoires : aucun tableau, aucune pastille ; phrase client « service du soir à partir de 18 h, jours au téléphone ». Aucun « à confirmer » visible.
- R15 : chaque fait à un seul endroit (avis sur l'accueil, histoire sur la maison, accès et numéro géant sur infos) ; pied en une ligne.
- R16 : action principale « Réserver » (tél. 081 20 07 47, outil réel du lieu) ; numéro géant une seule fois (infos) ; en-tête sticky avec la marque ; liens externes signalés ↗ ; plan stylisé sur infos ; Facebook et Instagram mis en avant.
- R17 : héros mobile composé à part (lavis recadré, nom sur 2 lignes, CTA dans le premier écran à 390×844).
- R18 : h1 des pages intérieures dans les 500 premiers px.
- R19 : og 1200×630 composée, favicon + apple-touch, canonical, JSON-LD Restaurant (champs sûrs seulement), 404 de marque, polices ≤ 60 Ko ; contrôle `verifier-livraison.mjs`.
- R20 (phase 3) : relecture composant par composant à 1440 et 390.

## Outils raw-skills
Retenus (4) :
- **O1 Nom en affiche** : « El Greco » est court et la marque est typographique ; seul levier fort sans photo.
- **O7 Plats signatures en affiche** : 7 spécialités nommées dans donnees.json ; forme : palette de touches sur l'accueil, vedette en 6rem sur la carte.
- **O5 Note en clair** : Tripadvisor 4,0 (121 avis) et Trustindex 4,2 (700 avis) avec sources, accompagnés d'avis réels (accueil).
- **O12 Index de carte enrichi** : carte à 13 familles ; index collant avec la Touche comme marqueur.
Écartés :
- O2, O3, O10, O11 : aucune photo du lieu, de la salle ni des plats.
- O4 bandeau de chiffres : seuls 2 chiffres sûrs (1986, note) ; pas assez pour un bandeau sans remplissage.
- O6 grille des tarifs : pas de formule ni prix fixe (menus vides).
- O8 horaires en image : horaires contradictoires (R14).
- O9 contraste d'échelle des titres : ferait concurrence au Fond de lavis, déjà porteur des titres.

## Révision 1 (décisions)
- Accueil : plus de touche de lavis au-dessus des cinq plats (lue comme une image manquante) ; grille 2 + 3 à filets marine, sans décalage.
- Venir : plus de plan dessiné (rue et direction non attestées) ; adresse en affiche et lien OpenStreetMap.
- Carte : R11 ouvre aussi Grillades et Poissons (environ 6 000 px à 390 px, seuil dépassé de peu) ; accompagnements sous quatre familles.
- Mobile : la rangée des pages défile avec la page, seule la barre marque + Réserver reste collée (54 px).
