---
version: alpha
name: Carré d'herbes — le carré potager
description: Système graphique tiré du bac carré d'aromates du parc (photos/05-parc-potager.jpg). Un carré par assiette.
colors:
  primary: "#824740"
  on-primary: "#FFFFFF"
  surface: "#EFEAE0"
  on-surface: "#1C211A"
  surface-variant: "#DCDFC0"
  on-surface-variant: "#1C211A"
  inverse-surface: "#20331C"
  inverse-on-surface: "#EFEAE0"
  tertiary: "#5E7F35"
  muted: "#4F5648"
typography:
  display-lg:
    fontFamily: Jost
    fontSize: 7rem
    fontWeight: 300
    lineHeight: 0.92
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Jost
    fontSize: 3rem
    fontWeight: 400
    lineHeight: 1
  label-md:
    fontFamily: Jost
    fontSize: 0.9375rem
    fontWeight: 500
    letterSpacing: 0.08em
  body-lg:
    fontFamily: Libre Caslon Text
    fontSize: 1.1875rem
    fontWeight: 400
    lineHeight: 1.55
  body-md:
    fontFamily: Libre Caslon Text
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.55
rounded:
  none: 0px
  sm: 2px
spacing:
  unit: 8px
  gutter: clamp(1.25rem, 4vw, 4rem)
  section: clamp(4.5rem, 10vw, 9rem)
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.none}"
    padding: 16px
---

# Carré d'herbes — DESIGN.md

## Overview
Le restaurant porte le nom de son carré d'aromates (et de sa tour carrée, et de son chef Herbay). Le site se plante en carrés : chaque photo est une parcelle, chaque menu un rang de carrés (un carré par assiette), une tige d'herbe tirée du « h » du logo relie les sections. Crème de brique blanchie, vert du parc, accent brique de la façade.

## Implementation principles
- Typographie : voix d'affiche Jost (géométrique fine, parente du lettrage du logo réel « Carré d'herbes »), voix de lecture Libre Caslon Text (sérif de livre, parente du sérif de l'accroche du site actuel). 5 niveaux d'échelle. Une seule taille > 100 px par page, chaque fois sur un objet différent.
- Couleur : 3 fonds (crème, sauge claire, vert parc) et 1 accent brique, tous tirés des photos. Le bouton principal est plein brique, texte blanc (contraste 7,4:1).
- Espacement : unité 8 px, gouttière `clamp(1.25rem, 4vw, 4rem)`, sections `clamp(4.5rem, 10vw, 9rem)`.
- Image : deux ratios seulement, le carré 1:1 (parcelle) et le 3:2 (paysage). Aucune bordure autour d'une photo. Un héros par page, jamais deux fois le même.
- Hiérarchie : le carré porte toujours l'information principale de l'écran (assiette, photo de tête, plan d'accès).

## Colors (palette du lieu, R9)
| Rôle | Valeur | Source |
|---|---|---|
| Fond crème (surface) | #EFEAE0 | brique blanchie et nappes de la salle, `02-salle-table-voutes.jpg` (#d6cfc0 relevé, éclairci) |
| Fond sauge (surface-variant) | #DCDFC0 | feuillage clair du carré potager, `05-parc-potager.jpg` (#b4ba78 relevé, éclairci) |
| Fond vert parc (inverse) | #20331C | ombre des arbres du parc, `05-parc-potager.jpg` (#20331c relevé) |
| Accent brique (primary) | #824740 | brique rouge de la façade, `06-facade-maison.jpg` (#824740 relevé) |
| Tige (tertiary, décor seulement) | #5E7F35 | herbes de l'assiette `13-plat-dentelle.jpg` et du potager |
| Encre | #1C211A | — |
Matière : grain papier léger (SVG feTurbulence en fond, 4 % d'opacité) rappelant le bois brut des bacs et des tables.

## Typography (R8)
- Affiche : **Jost** variable 300–600 (woff2 26 Ko). Justification : lettrage géométrique fin du logo réel `00-logo.png`.
- Lecture : **Libre Caslon Text** 400 (woff2 25 Ko). Justification : sérif de l'accroche du site actuel ; contraste net avec la géométrique.
- Total polices : 51 Ko (≤ 60 Ko), préchargées, auto-hébergées.
- Échelle : 7rem (affiche, une fois par page) · 3rem (titres) · 1.5rem (intertitres) · 1.1875rem (lecture) · 0.9375rem (étiquettes). Aucun texte de contenu sous 15 px. Prix jamais plus grands que le nom du plat.

## Composants du système de l'objet (R1)
| Composant | Forme | Pages |
|---|---|---|
| **Parcelle** (`.parcelle`) | masque carré 1:1 d'une photo, coin supérieur gauche entaillé d'un petit carré de la couleur du fond (le coin du bac) | accueil, carte, maison, infos, 404 |
| **Rang de semis** (`.rang`) | rangée de carrés vides ou pleins, un carré par assiette d'un menu (2, 3, 4, 5) ; le nombre de carrés est la donnée | accueil, carte |
| **Tige** (`.tige`) | trait vertical fin vert d'herbe terminé par la boucle du « h » du logo, dessiné à la main en SVG (un seul tracé), séparateur entre sections et fil de lecture | toutes les pages |
| **Étiquette de semis** (`.etiquette`) | fond de titre : petite plaque rectangulaire crème à piquet, texte en capitales espacées Jost, numéro de rang | toutes les pages |
| **Plan en carrés** (`.plan`) | plan d'accès stylisé : la Meuse, la chaussée de Dinant, Namur au nord, la maison en carré brique | infos |

## Mouvement (R10)
Le système bouge comme on plante : la parcelle s'ouvre depuis le coin du bac, les rangs germent case par case, la tige se trace. Courbes : ease-out `cubic-bezier(.23,1,.32,1)` pour les entrées, ease-in-out `cubic-bezier(.77,0,.175,1)` pour le morph de page. Durées 200 à 950 ms, aucune boucle. Signature : « planter un rang » (survol d'un menu = ses cases se remplissent une à une). Transition de page : la parcelle de tête (`view-transition-name: tete`) passe d'une page à l'autre en 560 ms. Tout est coupé sous `prefers-reduced-motion` ; sans JS rien n'est caché. Fichier : `src/styles/motion.css`.

## Photos (R5, R6, R7) — table photo → emplacement
Classement par qualité (inventaire par script hors dépôt, largeur native, sujet de `photos/index.json`). Affichage max = largeur source / 1,5.
| Rang | Fichier | Source | Emplacement | Affichage max |
|---|---|---|---|---|
| 1 | 13-plat-dentelle | 2048×1536 | héros accueil, parcelle carrée | 1024 px |
| 2 | 11-plat-assiette-noire | 2048×1536 | héros carte, parcelle | 1024 px |
| 3 | 12-mises-en-bouche | 2048×1534 | carte, signatures (carré) | 640 px |
| 4 | 14-plat-volaille | 1920×1282 | accueil, rang des menus (carré) | 640 px |
| 5 | 01-salle-terrasse-vitree | 1920×1278 | accueil, bande salle 3:2 | 1280 px |
| 6 | 02-salle-table-voutes | 1920×1440 | héros maison | 1280 px |
| 7 | 05-parc-potager | 1920×1080 | maison, l'objet en entier (3:2) | 1280 px |
| 8 | 16-cuisine-poivre | 2400×2007 | maison, le fourneau (carré) | 960 px |
| 9 | 20-entrees-assiettes | 1921×1441 | carte, signatures (carré) | 640 px |
| 10 | 07-terrasse-table | 1080×1920 | héros infos (carré recadré) | 720 px |
| 11 | 17-dressage | 1440×1920 | maison, la passe (carré) | 640 px |
| 12 | 18-dessert-sapin-macarons | 2400×1898 | carte, fêtes (carré) | 640 px |
| 13 | 19-traiteur-emporter | 2400×2400, qualité 3 | carte, emporter (carré, petit) | 400 px |
| 14 | 06-facade-maison | 600×450, qualité 3 | maison, la tour carrée (petit) | 400 px |
| 15 | 15-cuisine-langoustines | 1279×1920 | 404 (carré) | 560 px |
Écartées : 03 (doublon de salle, 01 meilleur), 04 (sombre, doublon de 02), 08 et 09 (768 px, terrasses déjà couvertes par 07), 10 (674 px, qualité 2), 21 à 25 (600 px, plats non identifiés : ne peuvent légender un plat réel). Traitement commun : légère chaleur (filtre `saturate(1.04)`), aucune bordure, carrés recadrés sur le point focal (object-position noté par photo).

## Do's and Don'ts (socle R1 à R20)
- R1 Do : parcelle, rang de semis, tige, étiquette visibles sur chaque page ; l'objet 05 montré en entier sur Maison.
- R2 Don't : pas de charpente héros-moitié/liste à filets/bande numéro géant. Accueil = scène pleine page « le carré » ; chaque page a une forme exclusive (accueil : rangs de semis des menus ; carte : planche de dégustation en carrés numérotés ; maison : le nom en trois carrés ; infos : plan en carrés + semainier).
- R3 Do : premier écran plein à 1440×900, titre en chevauchement sur la parcelle.
- R4 Do : h1 accueil ≥ 88 px, « Carré d'herbes, table de saison à Wépion ».
- R5 Do : table ci-dessus, srcset jusqu'à la largeur native, jamais de filet autour d'une photo.
- R6 Do : héros accueil = le plat en dentelle aux herbes (13), en couleur.
- R7 : sans objet (photos suffisantes) ; aucun picto agrandi.
- R8 Do : deux voix Jost / Libre Caslon ; ≥ 15 px ; un seul effet > 100 px par page.
- R9 Do : 3 fonds + accent brique, alternance (crème → vert → sauge → crème sur l'accueil), grain papier.
- R10 (phase 2) : entrée, révélation des carrés au défilement, interaction signature « planter » (survol d'un rang qui remplit ses carrés), transition de page avec `view-transition-name` sur la parcelle de tête. Tout coupé en reduced motion.
- R11 Do : carte entre 15 et 60 lignes → grille régulière + navigation collante ; 3 niveaux (menu vedette, signatures en photo, reste) ; rubriques insécables.
- R12 Do : tous les prix de donnees.json sur la ligne de leur plat ou menu.
- R13 Do : accueil nomme Foie gras, Biche, Poire, Saint-Jacques, Ris de veau avec les menus et leurs prix.
- R14 Do : fêtes en deux états selon la date de build ; aucune note Gault&Millau ni Google (contradictoires ou non vérifiées) ; aucune mention de méthode.
- R15 Do : horaires complets sur Infos seulement, une ligne au pied ; fr-BE (12 h, 13 h 15, 55 €).
- R16 Do : action principale « Réserver par téléphone » (seul canal réel) ; numéro en très grand une seule fois (Infos) ; logo réel dans l'en-tête sticky ; liens externes signalés ↗.
- R17 Do : héros mobile composé à part (parcelle pleine largeur, h1 sous la parcelle, CTA dans 844 px).
- R18 Do : h1 des pages intérieures dans les 500 premiers px.
- R19 Do : `verifier-livraison.mjs` après build (og 1200×630, favicon, canonical, JSON-LD, 404, polices ≤ 60 Ko, AVIF/WebP).
- R20 (phase 3) : relecture visuelle composant par composant.

## Outils raw-skills
Retenus (5) :
- **O7 Plats signatures en affiche** : les menus ont des plats réels nommés (Foie gras, Biche, Saint-Jacques, Ris de veau) ; ils deviennent les rangs de semis.
- **O6 Grille complète des tarifs** : le lieu vend des menus à prix fixe (38, 55, 68, 85 €) ; grille complète dès l'accueil, prix ≥ 48 px en brique, sous forme de rangs de carrés.
- **O8 Horaires en image** : horaires irréguliers (fermé lun–mer, dimanche midi seul) ; semainier jours × services en carrés, sans statut ouvert/fermé calculé (jours fériés inconnus).
- **O3 Photo pleine largeur à mi-accueil** : salle vitrée sur le parc (01, 1920 px), légendée par le seul avis réel.
- **O10 Pages intérieures en côte à côte** : Maison avec la salle aux arches (02).
Écartés :
- O1 Nom en affiche : nom long à apostrophe, le logo réel le porte déjà ; l'affiche est la parcelle.
- O2 Héros photo à fond perdu : contraire à la parcelle carrée (l'objet est un carré, pas un fond).
- O4 Bandeau de chiffres réels : pas 3 chiffres sûrs (notes à confirmer, année inconnue).
- O5 Note et distinctions : Gault&Millau contradictoire (13,5 ou 14), avis Google non vérifié.
- O9 Contraste d'échelle des titres : ferait doublon avec l'affiche unique par page (R8).
- O11 Une section par espace : terrasses en 768 px seulement.
- O12 Index de carte enrichi : carte de ~30 lignes, une navigation collante suffit.

## Révision 1 (27/12)
- Hero bureau : photo en colonnes 8 à 12 (plus aucun texte sur l'image), sans halo de titre.
- Mobile : seule la rangée pages + Réserver reste collée ; horaires en liste d'un jour par ligne.
- Étiquettes sans numéro de rang ; section « Fêtes à emporter » retirée (offre close).
