---
name: La Bergerie de Lives · la verrière
colors:
  anthracite: "#24261f"
  creme: "#f6f2e9"
  pierre: "#ddd0b8"
  tuile: "#8b4a32"
  tuile-claire: "#d9a27f"
typography:
  affiche: { fontFamily: Cormorant, fontWeight: 600 }
  lecture: { fontFamily: Figtree, fontWeight: 400 }
---

# DESIGN · La Bergerie de Lives (raw-skills)

## Implementation principles
- Concept : « À la Bergerie, on reçoit sous la verrière : chaque page se regarde à travers ses meneaux. »
- Les photos sont vues à travers des travées de verrière (meneaux anthracite, traverse, pignon), jamais encadrées d'un filet.
- Les sections s'ouvrent par un faîtage (pignon) dessiné, pas par un filet.
- Texte sur crème ou pierre, anthracite pour les scènes ; un seul accent (tuile).
- Sans JS : tout est statique et lisible. Pas d'animation en phase 1.

## Palette du lieu (R9)
| Jeton | Valeur | Source |
|---|---|---|
| anthracite | #24261f | meneaux et poteaux, `05-veranda-salon.jpg` |
| crème | #f6f2e9 | nappes et murs, `03-veranda-tables-mariage.jpg` |
| pierre | #ddd0b8 | moellons, `01-facade-domaine.jpg` |
| tuile (accent) | #8b4a32 | tuiles du toit, `01-facade-domaine.jpg` ; texte blanc sur tuile ≈ 6,9:1, tuile sur crème ≈ 6,3:1 |
| tuile claire | #d9a27f | accent sur anthracite (texte, séparateurs) ≈ 7,6:1 |
Fonds de section : crème, pierre, anthracite (3). Matière : la grille de meneaux elle-même (lumière découpée).

## Typographie (R8)
- Voix d'affiche : **Cormorant 600** (serif à fort contraste, gravure de pierre, registre de domaine et de faire-part) ; pas de logo exploitable, l'enseigne est composée en texte.
- Voix de lecture : **Figtree 400–700** (sans-serif géométrique, nette sur crème).
- Échelle à 5 niveaux : 17 px, 21 px, 28–36 px, 40–64 px, h1 54–120 px. Effet > 100 px une fois par page (h1, ou « 2017 » sur L'esprit où le h1 reste en dessous de 100 px… à vérifier en phase 3).
- Polices auto-hébergées : 2 fichiers, 42,5 Ko.

## Composants de l'objet (R1)
| Composant | Forme | Pages |
|---|---|---|
| **Travée** (`Travee.astro`) | photo vue à travers N vitres : meneaux verticaux, traverse, bord anthracite ; option pignon (faîtage découpé) | toutes (accueil, séjourner, recevoir, esprit, infos) |
| **Faîtage** (`.faitage`) | haut de section en pignon, de la couleur de la section, qui mord sur la précédente | toutes (offres, bains, matin, appel, pied du site) |
| **Meneau** (`.meneau`, bordures de `.colonne__vitres`, `.bains__liste`, soulignement du téléphone) | barre anthracite à nœuds | séjourner, accueil, esprit, infos |
| **Carreaux** (`.carreaux`) | grille dont la gouttière est un meneau (fond anthracite visible entre les cases) | accueil (offres), recevoir (le jour) |
| **Pignon** (favicon, logo d'en-tête, boutons au survol, plan d'accès, 404) | silhouette de la verrière | toutes |

## Direction photo (R5, R6, R7)
Traitement commun : aucun filtre en phase 1 ; les meneaux unifient. Ratios : 21:9 (grandes vues), 3:2 (paysages), 3:4 (portraits). Un héros par page.
| Photo | Largeur | Qualité | Emplacement | Affichage max (÷1,5) |
|---|---|---|---|---|
| 01-facade-domaine | 2000 | 5 | héros accueil (scène) | 1333 |
| 03-veranda-tables-mariage | 2400 | 5 | héros recevoir | 1600 |
| 08-ceremonie-assemblee | 2400 | 4 | accueil, vue large 21:9 | 1600 |
| 14-couple-serre-nb | 2400 | 4 | héros esprit | 1600 |
| 10-jardin-bancs | 2400 | 4 | esprit, vue large | 1600 |
| 15-bassin-jardin | 1333 | 4 | héros séjourner (portrait) | 888 |
| 07-ceremonie-laique-jardin | 2400 | 4 | recevoir, carreaux | 1600 |
| 04-veranda-table-dressee | 2400 | 4 | recevoir, carreaux | 1600 |
| 05-veranda-salon | 1024 | 4 | recevoir, séminaires | 682 |
| 16-tonnelle-automne | 960 | 4 | séjourner, petit format | 640 |
| 17-chambre-boisee | 960 | 3 | séjourner, le matin | 640 |
| 13-chaises-mr-mrs | 2400 | 3 | recevoir, carreaux (petit) | 1600 |
| 02-cour-domaine | 886 | 4 | infos, petit format | 590 |
| 18-table-fleurs, 20-plan-de-table-roues | — | 3 | copiées, non utilisées (réserve phase 2) | — |
| 06, 09, 11, 19, 22 | — | 3 | écartées : doublons de sujet ou personnes en gros plan | — |
| 21, 23, 24, 25 | — | 2 | écartées : qualité 2 | — |
| 12-piscine-sous-eau | — | 4 | écartée : lieu non établi | — |

## Do's and Don'ts (R1 à R20)
- R1 Do : la verrière produit Travée, Faîtage, Meneau, Carreaux, présents sur chaque page.
- R2 Don't : charpente commune. Ouvertures : scène (accueil), côte à côte (séjourner), verrière en tête (recevoir), photo à droite + 2017 (esprit, presse retirée en révision 1), plan + téléphone (infos). Formes exclusives : bains entre meneaux (accueil), colonne vitrée (séjourner), carreaux photo (recevoir), coupures suspendues (esprit), plan stylisé + numéro géant (infos).
- R3 Do : premier écran plein (scène anthracite, photo à droite, titre en surimpression).
- R4 Do : h1 « quoi + où » ≥ 88 px à 1440 (t5 = 120 px max).
- R5 Do : table ci-dessus, widths ≤ source.
- R6 Do : héros = le lieu (façade).
- R7 : sans objet (photos du lieu présentes).
- R8 Do : Cormorant / Figtree, corps 17 px, prix : aucun.
- R9 Do : 3 fonds, 1 accent, faîtages dessinés.
- R10 : phase 2 (entrée, révélation des meneaux, interaction, transition partagée). Survols déjà à 2 propriétés.
- R11, R12 : sans objet (pas de carte).
- R13 Do : trois offres nommées sur l'accueil (chambres d'hôtes, mariages, séminaires) ; aucun prix connu.
- R14 Don't : aucune donnée « à confirmer » visible ; horaires null → phrase client.
- R15 Do : horaires en une phrase ; pas de frise (2 dates de presse seulement) ; adresse complète sur infos.
- R16 Do : bouton plein tuile ; numéro géant une seule fois (infos) ; nom en texte dans l'en-tête sticky ; liens externes signalés ↗.
- R17 : héros mobile composé (photo puis titre en chevauchement) ; à mesurer en phase 3.
- R18 Do : h1 des pages intérieures en haut de page.
- R19 Do : `verifier-livraison.mjs` passe.
- R20 : phase 3.

## Outils raw-skills
Retenus (4) :
- O2 Héros photo : la façade (2000 px) est la meilleure photo et montre le lieu.
- O10 Pages intérieures côte à côte : séjourner et esprit ont une bonne photo verticale ou sépia.
- O11 Une section par espace : jardin, verrière, chambre, salon sont photographiés.
- O3 Photo large à mi-accueil : la cérémonie 08 en 21:9 dans une travée.
Écartés :
- O1 Nom en affiche : nom long (« La Bergerie de Lives »), h1 « quoi + où » plus utile.
- O4 Bandeau de chiffres : aucun chiffre sûr (capacités et chambres contradictoires).
- O5 Note : avis null.
- O6 Grille des tarifs, O7 plats signatures, O12 index de carte : pas de carte ni de tarifs.
- O8 Horaires en image : horaires null.
- O9 Contraste d'échelle des titres : déjà porté par le h1 et « 2017 » ; éviter la répétition (R8).

## Révision 1 (30/12/2026)
- Presse retirée (article de 2013 sur l'ancien restaurant ; prénom non confirmé dans l'autre) : plus de coupures sur « L'esprit ».
- Équipements : une seule source (`equipements`, `services` dans `data.ts`), avec saison et accès ; la liste numérotée 01-02-03 disparaît.
- En-tête : une rangée dès 768 px ; au téléphone, deux rangées en haut de page, seule la première reste collée après 120 px.
- « Recevoir » : le CTA d'en-tête devient « Demander une visite » (ancre `#visite`) ; le widget est réservé aux chambres.
- Voile du héros limité au coin du texte (dégradé radial bas gauche).
- Plan : domaine au sud de la Meuse, sans tracé de trajet.
