---
version: alpha
name: Les Coulisses — l'ardoise
description: Site vitrine du restaurant Les Coulisses (Floreffe), système tiré de l'ardoise encadrée de bois.
colors:
  ardoise: "#15161D"
  craie: "#F2EFE8"
  lin: "#ECE8E1"
  bois: "#82311C"
  bordeaux: "#970000"
  taupe: "#5E4E40"
typography:
  affiche:
    fontFamily: Playwrite BE WAL
    fontSize: 6.5rem
    fontWeight: 400
    lineHeight: 1.15
  titre:
    fontFamily: Playwrite BE WAL
    fontSize: 2.5rem
    fontWeight: 400
    lineHeight: 1.3
  corps:
    fontFamily: Figtree
    fontSize: 1.0625rem
    fontWeight: 400
    lineHeight: 1.6
  etiquette:
    fontFamily: Figtree
    fontSize: 0.9375rem
    fontWeight: 600
    lineHeight: 1.4
rounded:
  none: 0px
  sm: 3px
spacing:
  xs: 8px
  sm: 16px
  md: 32px
  lg: 64px
  xl: 128px
components:
  bouton-principal:
    backgroundColor: "{colors.bordeaux}"
    textColor: "{colors.craie}"
    rounded: "{rounded.sm}"
    padding: 14px
  cadre-ardoise:
    backgroundColor: "{colors.ardoise}"
    textColor: "{colors.craie}"
    padding: 32px
---

# Les Coulisses — DESIGN.md

## Overview
Concept : *ce qui se joue en salle s'écrit à la craie sur une ardoise encadrée de bois* (objet : `data/restaurants/coulisses-de-namur/photos/lescoulisses-08.jpg`). Deux fonds seulement (ardoise, lin), le bois comme cadre, le bordeaux du logo comme unique accent.

## Implementation principles
1. Tout le contenu est en HTML statique ; aucune information ne dépend du JS.
2. Les composants de l'objet (ci-dessous) sont les seuls ornements ; pas de filet autour d'une photo.
3. Faits : uniquement `donnees.json`, lus par `src/lib/donnees.ts` ; rien de daté qui ne soit sûr (Noël 2025 passé : non affiché).
4. Les photos (ancien local de Namur) ne sont jamais présentées comme la salle de Floreffe.
5. Échelle typographique : 5 niveaux (affiche, titre, sous-titre, corps, étiquette) ; effet > 100 px une fois par page.
6. Chemins internes par `import.meta.env.BASE_URL` ; images par `astro:assets` (AVIF/WebP).

## Colors (R9)
| Jeton | Valeur | Tiré de |
|---|---|---|
| ardoise | #15161D | ardoise, `lescoulisses-08.jpg` |
| bois | #82311C | cadre de l'ardoise, `lescoulisses-08.jpg` |
| craie | #F2EFE8 | écriture à la craie, `lescoulisses-08.jpg` |
| lin | #ECE8E1 | mur clair, `lescoulisses-00-table-verres.jpg` |
| bordeaux (accent) | #970000 | logo, `logo5-01.png` |
| taupe (texte secondaire sur lin) | #5E4E40 | set de table, `lescoulisses-00-table-verres.jpg`, assombri pour AA |
Contrastes : craie/ardoise 16,9:1 ; craie/bordeaux 8,6:1 ; ardoise/lin 15,6:1 ; taupe/lin 7,0:1. Matière : poussière de craie (bruit SVG) sur l'ardoise.

## Typography (R8, web-typography)
- **Voix d'affiche : Playwrite BE WAL** (cursive scolaire de Wallonie) : c'est l'écriture à la craie de l'ardoise du lieu, et elle répond à la plume du logo. Sous-ensemble latin + français (32,9 Ko).
- **Voix de lecture : Figtree** 400–700 (20,2 Ko) : grotesque humaniste nette, lisible en petit sur ardoise ; contraste fort avec la cursive.
- Total 53,1 Ko, woff2 auto-hébergés et préchargés. Corps 17 px, jamais de contenu sous 15 px ; prix en Figtree chiffres tabulaires, jamais plus grands que le nom du plat. Mesure 60–70 caractères.

## Composants de l'objet (R1)
| Composant | Description | Pages |
|---|---|---|
| **Cadre d'ardoise** (`.ardoise`) | panneau ardoise + bordure bois en dégradé (onglets aux coins), poussière de craie | accueil (scène), carte (ouverture, signatures), coulisses (affichettes), infos (plan), 404 |
| **Trait de craie** (`.craie-trait`) | soulignement tracé à la main (SVG irrégulier, bord granuleux) sous les titres et entre sections | toutes |
| **Pied de chevalet** (`.chevalet`) | deux montants obliques en bois sous un cadre : les appels de fin de page « tiennent » dessus | toutes (appel final) |
| **Affichette** (`.affichette`) | petite photo traitée (grain, désaturée chaude) posée de biais sur l'ardoise, coin punaisé | carte, coulisses |
| **Acte** (`.acte`) | numérotation I, II, III en cursive, reprise du « Menu des Artistes en actes » | accueil (formules), coulisses |

## Photo (R5, R6, R7, design-imagery-photography)
Traitement commun des petites photos : légère désaturation chaude + grain, format affichette, jamais au-delà de largeur / 1,5. Ratios : 3:2 (scène), 4:3 (affichettes), 3:4 non utilisé. Un héros par page. Pas de photo de plat : stratégie R7 = **système typographique fort** (plats écrits à la craie) + meilleure photo d'ambiance au héros de l'accueil.

| Rang | Photo | Taille | Emplacement | Affichage max |
|---|---|---|---|---|
| 1 | lescoulisses-00-table-verres.jpg | 2048×1360 | héros accueil (scène ardoise) | 1365 px |
| 2 | b6.jpg | 760×263 | héros coulisses (bandeau) | 506 px |
| 3 | lescoulisses-08.jpg | 400×266 | affichette carte (l'ardoise réelle) | 266 px |
| 4 | b2.jpg | 400×295 | affichette coulisses | 266 px |
| 5 | lescoulisses-06.jpg | 440×299 | affichette coulisses | 293 px |
| 6 | lescoulisses-01.jpg | 400×266 | affichette coulisses | 266 px |
| 7 | 37.jpg | 400×276 | affichette coulisses (terrasse de Namur) | 266 px |
| écartées | 36.jpg (240), lescoulisses-02/03/04 (226–228), lescoulisses-09 (280) | < 300 px | affichage < 200 px impossible (R20) | — |
| écarté | logo5-01.png | — | logo (en-tête bordeaux, pied craie) | — |

## Do's and Don'ts (socle R1–R22)
- R1 Do : cadre d'ardoise, trait de craie, pied de chevalet, affichette, acte sur chaque page. Don't : objet seulement en photo.
- R2 Don't : charpente commune ; une scène pleine page sur l'accueil ; chaque page a une forme exclusive (scène, index ardoise, affichettes, plan).
- R3 Do : premier écran plein, titre en surimpression sur la photo.
- R4 Do : h1 ≥ 88 px à 1440, phrase « Les Coulisses, à Floreffe ».
- R5 Do : table photo ci-dessus ; srcset jusqu'à la largeur native.
- R6 Do : héros = la table dressée (lieu signature) ; Don't : la présenter comme Floreffe.
- R7 Do : stratégie typographique ; Don't : icône SVG primitive agrandie.
- R8 Do : deux voix ; > 100 px une fois par page.
- R9 Do : ardoise / lin alternés, accent bordeaux, poussière de craie.
- R10 (phase 2) : entrée, révélation au trait de craie, interaction « effacer l'ardoise », transition à élément partagé (titre) ; tout coupé en reduced-motion.
- R11 Do : carte > 60 lignes → index collant, familles boissons repliées, sélection en tête, une seule note sur les prix des vins (« Hors vin maison, les prix des vins ne figurent pas sur cette maquette »).
- R12 Do : chaque prix connu sur sa ligne.
- R13 Do : ≥ 3 plats réels avec prix sur l'accueil.
- R14 Don't : statut ouvert/fermé, Noël passé, « depuis 2010 » (non sûr), note Google.
- R15 Do : horaires en phrase (jours identiques), complet sur infos seulement, une ligne au pied.
- R16 Do : Réserver (Resto.be) en bordeaux plein ; numéro en très grand une seule fois (infos) ; logo réel en en-tête sticky ; liens externes signalés.
- R17 Do : héros mobile composé (object-position explicite), CTA dans le premier écran.
- R18 Do : h1 intérieur dans les 500 premiers px.
- R19 Do : og, favicon, canonical, JSON-LD, 404 de marque, polices ≤ 60 Ko ; `verifier-livraison.mjs`.
- R20 (phase 3) : relecture visuelle composant par composant.
- R21 Don't : glyphes Unicode d'icône ; flèches en SVG inline (`Fleche.astro`).
- R22 Do : aspect-ratio + object-position sur chaque image recadrée ; aucun overflow-x masqué sur html/body.

## Outils raw-skills
Retenus (4) :
- **O2 Héros photo** : la seule grande photo (2048 px) est assez large pour la scène de l'accueil (affichée ≤ 1365 px), encastrée dans l'ardoise plutôt qu'à fond perdu.
- **O7 Plats signatures en affiche** : ris de veau, tartare au couteau, gambas, croquettes Saint-Aubain — prix réels, écrits à la craie.
- **O6 Grille des tarifs** : formules réelles (15,90 € à 65 €) en petites ardoises sur l'accueil.
- **O12 Index de carte enrichi** : carte de 240 lignes à familles ; marqueur = trait de craie.
Écartés :
- O1 Nom en affiche bord à bord : le nom est déjà le logo calligraphique ; le h1 en cursive garde une phrase « quoi + où ».
- O3 Photo pleine largeur : aucune autre photo ne dépasse 760 px.
- O4 Bandeau de chiffres : pas 3 chiffres sûrs (année et notes non vérifiées).
- O5 Note en clair : une seule note lue (Resto.be), traitée dans la citation, pas au premier écran.
- O8 Horaires en image : horaires identiques du mardi au samedi → une phrase.
- O9 Contraste d'échelle des titres : la cursive à 80 px partout saturerait ; un seul effet par page.
- O10 Côte à côte : utilisé sous forme légère pour la page coulisses seulement (bandeau b6), non compté.
- O11 Une section par espace : les espaces photographiés sont ceux de l'ancien local.

## Révision 1 (30/12/2026) : écarts décidés
- Cursive réservée aux titres et aux numéros d'acte : noms de plats (accueil, spécialités) et grande citation en Figtree (lisibilité ; remplace « plats écrits à la craie » de O7).
- Formules groupées « Le midi » / « Menu des Artistes », sans « Acte n » (confusion avec les actes du menu).
- « Venir » : ardoise d'adresse sans tracé de rues (aucune géométrie au dossier).
- Sous 760 px, en-tête non collant (166 px de chrome collant sur la carte) ; l'index des rubriques colle en haut.
- Photos du lieu datées de l'ancienne adresse : légende sur l'accueil et la carte.
