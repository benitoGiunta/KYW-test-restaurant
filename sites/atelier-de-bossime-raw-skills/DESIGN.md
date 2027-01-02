---
version: alpha
name: Bossimé, les trois accents
description: Ferme gastronomique de Loyers ; l'objet directeur est le E à trois accents du logo.
colors:
  aubergine: "#281828"
  lin: "#EFE7DA"
  lin-fonce: "#E4D8C5"
  brique: "#B8917F"
  corail: "#A8482A"
  corail-clair: "#E48A66"
  primary: "#A8482A"
typography:
  affiche:
    fontFamily: Young Serif
    fontSize: 92px
    fontWeight: 400
    lineHeight: 1
  h2:
    fontFamily: Young Serif
    fontSize: 52px
    fontWeight: 400
    lineHeight: 1.1
  h3:
    fontFamily: Young Serif
    fontSize: 22px
    fontWeight: 400
    lineHeight: 1.25
  corps:
    fontFamily: Instrument Sans
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.6
  etiquette:
    fontFamily: Instrument Sans
    fontSize: 15px
    fontWeight: 600
    letterSpacing: 0.12em
rounded:
  none: 0px
spacing:
  marge: 80px
  section: 128px
---

# DESIGN · L'Atelier de Bossimé (raw-skills)

## Overview
Concept : « À Bossimé, la durabilité s'écrit sur la lettre : trois accents sur le E. » (fait : donnees.json, histoire).

Implementation principles :
- Une seule forme graphique, le trait oblique des accents, déclinée à toutes les échelles.
- La pente des accents (7 %) règle les cadres photo et les changements de section.
- Les photos gardent leur couleur ; le décor ne s'ajoute jamais par-dessus.
- Le serif du logo parle (titres, noms, prix) ; le sans-serif informe.
- Chaque fait à un seul endroit ; rien d'inventé ; ce qui manque est omis.

## Colors (R9)
| Jeton | Valeur | Tiré de |
|---|---|---|
| aubergine (encre, fond sombre) | #281828 | 26-logo.png (mesuré) |
| lin (fond clair) + grain | #EFE7DA | tabliers 17-plateau-plats.jpg, assiettes crème 08 |
| brique (3e fond) | #B8917F | 14-ferme-batiment.jpg (mesuré #A58175, éclairci pour l'AA) |
| corail (accent unique) | #A8482A | accents du logo 26, pochette de cuir 21-cocktail-sour.jpg (#C37B5D mesuré, assombri : blanc dessus 6,4:1) |
| corail clair | #E48A66 | même accent sur aubergine, traits et prix |

Trois fonds (lin, aubergine, brique), un accent. Matière : grain de lin en fond (SVG feTurbulence).

## Typography (R8, web-typography)
- Voix d'affiche : **Young Serif** 400, serif chaleureux proche du dessin du logo « Bossimé ».
- Voix de lecture : **Instrument Sans** variable (400-700), grotesque ouverte à grand œil, qui rappelle les capitales espacées « FERME GASTRONOMIQUE » du logo.
- Corps 18 px, mesure ≤ 62 ch, interlignage 1,6 ; 5 niveaux (15, 18, 22, 32-52, 44-92 px) ; échelle extrême une fois par page (E géant accueil, numéro sur Venir, E de la 404).
- Auto-hébergées, 55,7 Ko au total (2 fichiers woff2, préchargés).

## Components (R1 : composants de l'objet)
| Composant | Forme | Pages |
|---|---|---|
| Accents (`Accents.astro`) | n traits obliques corail ; repère (3), puce (1), compteur de Moments (2 à 7) | toutes (surtitre, pied, carte, horaires) |
| Fenêtre-accent (`Photo.astro`, forme `fenetre`) | photo en parallélogramme à la pente des accents, sens direct ou inverse | toutes |
| Bord oblique (`.bord-oblique`) | changement de section coupé à la même pente | toutes (pied compris) |
| Titre accentué | trois accents posés sur le E géant (jamais sur un mot du h1 : collision avec la ligne du dessus, REVUE-1 F1-1) | accueil, 404 |
| Compteur de Moments | un accent par temps du repas, devant chaque formule | accueil, carte |

## Photo (design-imagery-photography, R5 à R7)
Classement (qualité) : 09, 01, 12, 02, 14, 15, 16, 13, 17, 08, 10, 05, 03, 07, 06, 11, 04 (2000 px) ; 18, 19, 20, 21 (1460 px) ; 22-25 (1140 px).
Ratios : 5:2 (natif), 5:3 / 4:3, 1:1 et 4:5 pour les petits formats. Un héros par page, traitement commun : couleur naturelle, cadre Fenêtre-accent, aucun filet.

| Photo | Emplacement | Affichage max (source / 1,5) |
|---|---|---|
| 09 façade nuit | héros accueil (lieu signature, R6) | 880 px (recadrage 5:3) |
| 12 dressage | photo large accueil | 1 333 px |
| 14 ferme | duo accueil | 700 px |
| 02 velouté | appel accueil, og carte | 533 px |
| 15 service sous la charpente | héros la ferme | 880 px |
| 13 cuisine ouverte | la ferme, engagements | 1 333 px |
| 01 salle du soir | la ferme, convives | 1 333 px |
| 16 dessert | fin la ferme | 533 px |
| 08 tartelette | héros carte (R17 : une image au premier écran mobile) | 620 px |
| 17 plateau | carte, lunch | 660 px |
| 20, 24, 23, 25 assiettes | carte, bande | 340 px |
| 21 cocktail sour | carte, boissons | 400 px |
| 07 vitrine | héros venir | 1 333 px |
| 26 logo | en-tête de chaque page (objet directeur entier) | 116 px |

Écartées : 03 (cocktail, doublon de 21), 04 (ruban, direction 3 écartée), 05 et 06 (salle vide, redondantes avec 01), 10 (assiette, la bande en garde quatre), 11, 18, 19 (portraits : personnes non identifiées avec certitude), 22 (recadrage trop serré).
R7 sans objet : photos de plats et du lieu disponibles.

## Do's and Don'ts (socle R1 à R22)
- R1 : Do décliner les accents en 4 composants sur chaque page. Don't une page sans composant de l'objet.
- R2 : Do une scène pleine page à l'accueil et une forme exclusive par page (E géant + compteur, partition, sillon, grille des services). Don't la charpente héros / plats à filets / photo-texte / numéro géant / pied en colonnes.
- R3 : Do titre et photo superposés au premier écran. Don't de vide de plus de 200 px.
- R4 : Do h1 « La ferme gastronomique de Loyers », 92 px à 1440. Don't copier le logo en h1.
- R5 : Do la meilleure photo au plus grand emplacement, srcset jusqu'à la largeur native, affichage ≤ source / 1,5. Don't de filet autour d'une photo, de héros répété.
- R6 : Do la façade allumée en héros. Don't d'objet vide.
- R7 : sans objet (photos présentes).
- R8 : Do deux voix, contenu ≥ 15 px, prix plus petit que le nom. Don't deux sans-serif.
- R9 : Do lin / aubergine / brique, corail seul accent, grain de lin. Don't plus de 3 fonds.
- R10 : Do (phase 2) entrée, révélation liée aux accents, interaction signature, transition avec élément partagé ; survols à 2 propriétés (déjà posés : forme du bouton + couleur). Don't de mouvement sous reduced-motion.
- R11 : Do une seule composition (14 lignes), trois niveaux (partition, lunch avec photo, boissons). Don't sous-navigation ni column-count.
- R12 : Do les 14 prix sur leur ligne. R13 : Do Lunch 2 services 42 €, Menu 3 Moments 68 €, Menu 7 Moments 130 € à l'accueil.
- R14 : Don't d'heure de fin, d'année de fondation, de nombre de producteurs, de soirée NeZ ZeN (passée au 22/10/2026), de statut « ouvert ».
- R15 : Do horaires en tableau sur Venir seulement, une ligne au pied ; fr-BE (12 h, 42 €).
- R16 : Do bouton plein corail « Réserver » (lien réel), numéro en grand une seule fois (Venir), logo réel dans l'en-tête collant, plan stylisé, pied complet. Don't de glyphe Unicode.
- R17 : Do héros mobile composé (photo 16:10, pos 68 %), nav en bande défilante avec indice.
- R18 : Do h1 des pages intérieures dans les 500 premiers px.
- R19 : Do og 1200×630 composées, favicon, apple-touch-icon, canonical, JSON-LD sûr, 404 de marque, polices ≤ 60 Ko.
- R20 : Do relecture par captures (phase 3). R21 : Do flèches et repères en SVG (`Fleche.astro`, une source). R22 : Do aspect-ratio + object-position explicites sur chaque photo ; Don't d'`overflow-x: hidden` sur html/body.

## Outils raw-skills
Retenus (5) :
- O3 Photo pleine largeur à mi-accueil : 12-dressage est spectaculaire et assez large (1 333 px), légendée d'un avis réel.
- O4 Ordres de grandeur réels (la ferme) en texte, sans bandeau de grands nombres (REVUE-1 F2-8).
- O7 Plats signatures en affiche, sous forme de formules : aucun plat nommé, mais les Moments sont l'offre réelle.
- O8 Horaires en image, sans statut : grille jours × services ; pas de statut calculé (fermetures et jours fériés inconnus, R14).
- O10 Page intérieure en côte à côte : la ferme, avec 15-service sous la charpente.
Écartés :
- O1 : le nom (« L'Atelier de Bossimé ») est long, et le h1 dit quoi + où.
- O2 : la façade (09) est sombre et trop étroite pour 1 440 px plein cadre ; traitée en Fenêtre-accent.
- O5 : aucune note publique dans donnees.json.
- O6 : pas de buffet ni de grille tarifaire large ; la partition suffit.
- O9 : le contraste d'échelle est déjà porté par le E géant ; un second effet extrême ferait doublon.
- O11 : un seul espace réellement photographié (la salle sous le fenil).
- O12 : carte courte (14 lignes), pas d'index.

## Révision 1
- Accueil dès 900 px : colonne de titre à la largeur de « gastronomique », photo à droite jusqu’au bord (le h1 garde 92 px à 1440).
- En-tête mobile : une seule rangée.
