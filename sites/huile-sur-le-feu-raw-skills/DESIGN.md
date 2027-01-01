---
name: L'Huile sur le Feu — le flacon étiqueté
colors:
  primary: "#3f1420"
  bordeaux: "#3f1420"
  bordeaux-profond: "#2a0d16"
  papier: "#f6eddb"
  ocre: "#e9cf9b"
  huile: "#e0a93b"
  olive: "#5a5e24"
  encre: "#2a0d16"
typography:
  affiche:
    fontFamily: Marcellus
    fontSize: 7.5rem
    fontWeight: 400
    lineHeight: 0.95
  titre:
    fontFamily: Marcellus
    fontSize: 3rem
    fontWeight: 400
    lineHeight: 1.05
  plat:
    fontFamily: Nunito Sans
    fontSize: 1.25rem
    fontWeight: 700
    lineHeight: 1.3
  corps:
    fontFamily: Nunito Sans
    fontSize: 1.0625rem
    fontWeight: 400
    lineHeight: 1.6
  etiquette:
    fontFamily: Nunito Sans
    fontSize: 0.9375rem
    fontWeight: 700
    lineHeight: 1.2
rounded:
  arche: 999px
  etiquette: 999px
  bouton: 999px
spacing:
  gouttiere: 1.25rem
  section: 7rem
components:
  bouton-huile:
    backgroundColor: "{colors.huile}"
    textColor: "{colors.bordeaux-profond}"
    rounded: "{rounded.bouton}"
  etiquette-nouee:
    backgroundColor: "{colors.papier}"
    textColor: "{colors.encre}"
    rounded: "{rounded.etiquette}"
  bandeau-bordeaux:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.papier}"
  bandeau-ocre:
    backgroundColor: "{colors.ocre}"
    textColor: "{colors.encre}"
  ficelle:
    backgroundColor: "{colors.papier}"
    textColor: "{colors.olive}"
  fond-bordeaux:
    backgroundColor: "{colors.bordeaux}"
    textColor: "{colors.papier}"
---

# DESIGN.md — L'Huile sur le Feu, variante raw-skills

## Overview
Concept : « Un restaurant logé dans une boutique d'huiles : chaque plat a son huile, et le site se lit comme une étagère de flacons étiquetés. » Objet directeur : le flacon Oliviers & Co à étiquette ronde nouée (`data/restaurants/huile-sur-le-feu/photos/15-boutique-flacons-oco.webp`), et l'arche de la vitrine (`02-facade.webp`).

## Implementation principles
1. L'objet porte du contenu réel : une étiquette n'affiche qu'un plat, une huile ou un prix de `donnees.json`.
2. Chaque photo passe par le masque d'arche ou un cadre droit sans filet ; jamais de photo agrandie au-delà de largeur source / 1,5.
3. Fonds en trois teintes seulement (bordeaux, papier, ocre) ; l'or de l'huile est l'unique accent, en aplat, jamais en texte sur papier.
4. La carte se lit d'abord : rubriques insécables posées sur une étagère, prix sur la ligne du plat.
5. Tout est lisible sans JS ; le mouvement (phase 2) ne fait que verser l'huile et balancer les étiquettes.

## Colors (R9)
| Rôle | Valeur | Tirée de |
|---|---|---|
| Fond sombre / en-tête | bordeaux #3f1420, profond #2a0d16 | logo et visuel de partage (`20-og-logo.jpg`), site actuel |
| Fond clair | papier #f6eddb | papier des étiquettes rondes (`15-boutique-flacons-oco.webp`) |
| Fond de bandeau | ocre #e9cf9b | mur ocre de la salle (`03-salle.webp`, `08-detail-presse-huile.webp`) |
| Accent unique | huile #e0a93b | huile dorée des flacons (`06-lustre-huiles.webp`, `15-…`) |
| Détail | olive #5a5e24 | olive du logo (`18-logo-negatif.svg`) |
Contrastes : papier sur bordeaux 13,9:1 ; bordeaux profond sur huile 8,1:1 ; encre sur ocre 11,6:1 ; olive sur papier 6,1:1.
Matière : grain fin (SVG turbulence) sur les fonds bordeaux, ficelle des étiquettes, reflet doré du niveau d'huile.

## Typography (R8)
- Voix d'affiche : **Marcellus** (capitales romaines gravées, comme l'enseigne « OLIVIERS & CO » de la façade et le site actuel).
- Voix de lecture : **Nunito Sans** variable (texte courant, plats, prix), police du site actuel.
- Échelle à 5 niveaux : affiche (88–150 px, une fois par page), titre 48 px, plat 20 px, corps 17 px, étiquette 15 px. Aucun texte de contenu sous 15 px. Prix jamais plus grand que le nom du plat.
- Auto-hébergées en woff2 (Marcellus 14 Ko + Nunito Sans 31 Ko = 45 Ko), préchargées.

## Composants du système de l'objet (R1)
| Composant | Forme | Pages |
|---|---|---|
| **Arche de vitrine** (`Arche.astro`) | Masque d'image à sommet en plein cintre, comme la vitrine de pierre et l'épaule du flacon | accueil (héros, salle), carte (héros), maison (héros, boutique), infos (façade), 404 |
| **Étiquette nouée** (`Etiquette.astro`) | Disque papier, double cercle intérieur, ficelle qui la rattache ; porte huile + plat + prix | accueil (chaîne des huiles), carte (menus, signatures), maison (huiles), infos (horaires du jour), 404 |
| **Niveau d'huile** (`Niveau.astro`) | Bord de section en ménisque doré (SVG), le fond suivant « remplit » le flacon | toutes les pages, aux changements de fond |
| **Étagère** (`.etagere`) | Planche épaisse couleur bois sous chaque rubrique ; les plats y « sont rangés » | carte (rubriques), maison (boutique), infos (bloc contact) |

## Imagery (R5, R6, R7) — skill `design-imagery-photography`
Ratios : arche 4:5, paysage 3:2, carré 1:1 (signatures). Un héros par page. Traitement commun : léger réchauffement (`saturate(1.05) sepia(.08)`) + grain, pour fondre les photos au rendu lisse.

| Rang | Photo (largeur) | Qualité | Emplacement | Affichage max |
|---|---|---|---|---|
| 1 | 04-flambage-poele (1600) | 5 | héros accueil (arche) | 1 060 px |
| 2 | 02-facade recadrée (836) | 4 | héros infos (arche) | 550 px |
| 3 | 16-oliveraie (1600) | 4 | héros maison | 1 060 px |
| 4 | 09-salade-legumes-grilles (1448) | 4 | héros carte | 960 px |
| 5 | 15-boutique-flacons-oco (1448) | 4 | maison, boutique | 960 px |
| 6 | 14-boutique-etageres (1600) | 4 | maison, étagère | 1 060 px |
| 7 | 03-salle (1539) | 4 | accueil, la salle | 1 020 px |
| 8 | 01-plat-croquette-scampi (1200) | 4 | carte, signature « Croquettes de scampi au curry » | 420 px |
| 9 | 11-carpaccio (1254) | 4 | carte, signature « Carpaccio de bœuf » | 420 px |
| 10 | 10-bruschette-assiette (1344) | 4 | carte, signature « Bruschetta » | 420 px |
| 11 | 06-lustre-huiles (1538) | 4 | accueil, menu Gourmet | 1 020 px |
| 12 | 07-cocktail-pain (1122) | 3 | carte, boissons (petit) | 380 px |
| 13 | 08-detail-presse-huile (1538) | 3 | maison, texture (petit) | 480 px |
| 14 | 17-branche-olivier (1067) | 3 | 404 (petit) | 360 px |
| — | 05-portrait-homme | 3 | écartée : personne non identifiée, ne peut être nommée | — |
| — | 12-plat-sauce-orange | 3 | écartée : plat non identifiable sur la carte | — |
| — | 13-boutique-allee | 4 | écartée : doublon de 14 (boutique), photo portrait étroite | — |
R7 : sans objet (photos de plats et du lieu disponibles).

## Do's and Don'ts (socle R1 à R22)
- R1 Do : arche, étiquette, niveau d'huile, étagère sur chaque page. Don't : une page sans composant de l'objet.
- R2 Don't : la charpente héros géant / liste à filets / photo-texte / numéro géant / pied. Do : une scène pleine page à l'accueil (arche + poêle + étiquette), une forme exclusive par page (chaîne des huiles, étagère de carte, frise des huiles de la boutique, plan d'accès).
- R3 Do : premier écran plein, titre en surimpression sur l'arche.
- R4 Do : h1 Marcellus ≥ 88 px à 1440, plus gros élément du premier écran.
- R5 Do : table ci-dessus, srcset jusqu'à la largeur native. Don't : filet autour d'une photo, même photo en héros sur deux pages.
- R6 Do : poêle flambée en couleur en héros d'accueil.
- R7 Don't : icône SVG primitive agrandie.
- R8 Do : Marcellus + Nunito Sans, 5 niveaux, un seul effet > 100 px par page.
- R9 Do : 3 fonds, 1 accent, grain, transitions en ménisque.
- R10 Do (phase 2) : entrée, révélation (niveau qui monte), interaction signature (étiquette qui se balance), view-transition sur le titre ; tout coupé sous reduced-motion.
- R11 Do : carte de ~60 lignes → grille régulière de rubriques + navigation collante ; vedette (menus), signatures avec photo, reste. « Prix affichés sur place » une seule fois.
- R12 Do : chaque prix de `donnees.json` sur la ligne de son plat.
- R13 Do : accueil nomme au moins 3 plats avec prix (chaîne des étiquettes).
- R14 Don't : statut ouvert/fermé calculé ; aucune mention de méthode.
- R15 Do : horaires en tableau sur infos seulement, une ligne dans le pied ; format fr-BE (12 h – 14 h 30, 21,00 €).
- R16 Do : bouton plein huile « Réserver une table » (Barestho), numéro en très grand une seule fois (infos), en-tête sticky avec le logo réel, liens externes signalés.
- R17 Do : héros mobile composé à part (object-position explicite).
- R18 Do : h1 des pages intérieures dans les 500 premiers px.
- R19 Do : og 1200×630 composé, favicon, apple-touch-icon, canonical, JSON-LD Restaurant, 404 de marque, polices ≤ 60 Ko ; contrôle `verifier-livraison.mjs`.
- R20 Do (phase 3) : relecture visuelle composant par composant.
- R21 Don't : flèche ou symbole Unicode ; Do : `Fleche.astro` SVG unique.
- R22 Do : `aspect-ratio` + `object-position` explicites, aucun débordement, pas d'overflow-x sur html/body.

## Outils raw-skills
| Outil | Décision | Raison |
|---|---|---|
| O1 Nom en affiche | écarté | le nom a déjà un logo script fort ; une affiche du nom en capitales le doublonnerait |
| O2 Héros photo | **retenu** (variante arche) | 04 est la meilleure photo mais 1 600 px : dans une arche ≤ 1 060 px, pas à fond perdu |
| O3 Photo pleine largeur | écarté | aucune photo ≥ 2 160 px pour 1 440 px de large |
| O4 Bandeau de chiffres | écarté | pas 3 chiffres sûrs (notes d'avis non vérifiées) |
| O5 Note et distinctions | écarté | note Google nulle dans `donnees.json` |
| O6 Grille de tarifs | **retenu** | deux menus à prix fixes (Gourmet 49,90 €, Enfants 25 €) en étiquettes vedettes |
| O7 Plats signatures | **retenu** | chaîne des étiquettes : plat + huile + prix, tirés des huiles aromatisées de la carte |
| O8 Horaires en image | **retenu** (sans statut) | deux jours fermés, services identiques : grille jours × services, aucune pastille calculée (R14) |
| O9 Contraste d'échelle | écarté | la direction est d'objet, pas éditoriale |
| O10 Pages intérieures côte à côte | **retenu** | maison : h1 à gauche, oliveraie en arche à droite |
| O11 Une section par espace | écarté | salle et boutique seulement, déjà traitées |
| O12 Index de carte enrichi | **retenu** (léger) | navigation collante par rubrique en forme d'étiquettes |
