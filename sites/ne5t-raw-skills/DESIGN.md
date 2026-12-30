---
name: Intuition · NE5T, pierres numérotées
colors:
  primary: "#e3a450"
  nuit: "#18202c"
  nuit-2: "#222c3b"
  pierre: "#cbbda5"
  pierre-2: "#bcac91"
  pierre-clair: "#d9cdb8"
  creme: "#f3ede3"
  creme-2: "#e9e0d0"
  ambre: "#e3a450"
  terre: "#7a5a32"
  encre-2: "#4a4236"
typography:
  affiche:
    fontFamily: Cinzel
    fontWeight: 600
    fontSize: 7.25rem
  titre-section:
    fontFamily: Cinzel
    fontWeight: 600
    fontSize: 3rem
  texte:
    fontFamily: Instrument Sans
    fontWeight: 400
    fontSize: 1.0625rem
spacing:
  joint: 10px
  gouttiere: 4rem
rounded:
  bouton: 2px
---

# DESIGN · ne5t · raw-skills

## Implementation principles
- Le concept : une ferme reposée pierre par pierre (donnees.json, champ histoire). Tout bloc est une pierre, toute section une assise, tout changement de section un joint.
- Astro statique, CSS vanilla, aucun JS nécessaire à la lecture. Données lues dans `data/restaurants/ne5t/donnees.json` par `src/site.ts`.
- Jetons dans `src/styles/design-tokens.css` (repris des tokens ci-dessus).
- Polices auto-hébergées woff2 (44 Ko au total), préchargées.

## Palette du lieu (R9)
| Jeton | Valeur | Origine |
|---|---|---|
| nuit | #18202c | ciel bleu nuit, 01-facade-nuit-piscine.jpg |
| pierre | #cbbda5 | moellons, 02-facade-jour-bassin.jpg |
| crème | #f3ede3 | joints de mortier, 02 |
| ambre (accent unique) | #e3a450 | fenêtres éclairées, 01 |
| terre | #7a5a32 | ambre assombri pour le texte sur crème (AA 5,9:1) |
Trois fonds de section : crème, pierre, nuit. Matière : grain de pierre (bruit SVG) sur les fonds pierre et nuit.

## Deux voix (R8)
- Affiche : **Cinzel 600**, capitales romaines à empattements, sœur du logo NE5T (00-logo-ne5t.png).
- Lecture : **Instrument Sans 400–600**, grotesque humaniste, contraste net avec les capitales.
- Échelle : affiche (une fois par page, > 100 px seulement sur l'accueil et le numéro de l'infos), titre de page, titre de section, corps, petit (15 px minimum).

## Composants du système de l'objet (R1)
| Composant | Forme | Pages |
|---|---|---|
| **Moellon** | bloc à angles taillés irréguliers (`--taille-1/2/3`), numéroté en haut à droite | accueil (formules, appel), carte (formules, suite), maison (4 pierres), infos (privatisation), 404, pied |
| **Marque de pose** | catégorie de service et 404 (plus d’étiquette au-dessus des titres, passe anti-slop) ; le cartouche « N° » est réservé à ce qui est ordonné (services du menu, 404) | toutes les pages, en tête de chaque section |
| **Appareil** | grille en assises décalées, joint de 6 à 10 px | accueil (scène « le mur », formules), carte (assises du menu), maison (chantier), infos (tableau des services en joints), pied |
| **Joint de pose** | changement de section dessiné en créneaux de pierres décalées | toutes les pages sauf 404 |

## Do's and Don'ts (R1 à R20)
- R1 Do : l'objet (mur de moellons) devient moellon, marque, appareil, joint, sur chaque page. Don't : une texture de pierre décorative sans fonction.
- R2 Do : une ouverture propre par page (accueil photo + h1 en surimpression ; carte linteau sur photo ; maison côte à côte ; infos porte + numéro) ; une scène pleine page « le mur » sur l'accueil. Don't : la charpente commune, deux sections photo/texte de suite.
- R3 Do : premier écran plein, h1 qui déborde sur la photo. Don't : demi-largeur vide.
- R4 Do : h1 « Intuition, la table de NE5T à Namur », ≥ 88 px à 1440 (106 px). Don't : copier le logo.
- R5 Do : table photo ci-dessous, affichage ≤ source / 1,5. Don't : filet autour d'une photo, même héros sur deux pages.
- R6 Do : la façade de nuit, lieu signature, en couleur. Don't : photo floue en grand.
- R7 Sans objet (photos suffisantes). Don't : icône SVG primitive en héros.
- R8 Do : Cinzel + Instrument Sans, 15 px minimum. Don't : prix plus grand que le nom.
- R9 Do : 3 fonds, 1 accent ambre, grain. Don't : filets systématiques entre sections.
- R10 (phase 2) : entrée, révélation des pierres posées une à une, interaction signature, transition avec élément partagé ; reduced motion coupe tout.
  - Fait (phase 2, `src/styles/mouvement.css` + `src/scripts/pose.ts`) : entrée = photo dégagée de bas en haut (clip-path 0,9 s) puis lignes posées en cascade ; révélation = chaque assise (mur, appareils, assises de la carte, chantier, pied) se pose pierre à pierre, dévers ±0,8° redressé, 70 ms d'écart ; signature = bouton « Écarter les pierres » (ex « Démonter le mur ») (joints ×3,2, jeu ≤ 1,5°/4 px) : trois pierres livrent un fait sourcé (ferme, intérieurs, suites et spa), « Reposer les pierres » les reprend ; sans JS les faits restent affichés ; transition = `@view-transition` inter-documents, h1 partagé `ne5t-tete` (550 ms, ancien titre effacé avant l'apparition du nouveau), en-tête figé ; survols à 2 propriétés de forme (clip-path du bouton taille-1→taille-2 + élévation, soulignement décalé/épaissi, nav élevée, logo incliné). États cachés seulement sous `html.motion`, jamais posé en reduced motion.
- R11 Do : carte de 10 lignes = une seule composition (assises), sans sous-navigation ; 3 niveaux : formules (vedette), assises avec photo (signatures), reste. Don't : column-count.
- R12 Do : tous les prix (60, 75, 50 €, vins 40/50/15 €, fromage 14 € ou +9 €, caviar 40 € les 10 g, truffe 15 €, suite +15 %).
- R13 Do : accueil nomme formules et 4 plats.
- R14 Do : aucune heure (inconnues) ; seuls les jours et services ; menu traiteur masqué après le 19/12/2026 (date de build) ; menu éphémère passé omis. Don't : statut ouvert/fermé.
- R15 Do : horaires détaillés sur infos seulement, une ligne au pied ; repas en suite sur la carte seulement, privatisation sur infos seulement.
- R16 Do : « Réserver » plein ambre (téléphone, seul canal du restaurant) ; numéro géant une seule fois (infos) ; en-tête sticky au logo réel ; liens externes signalés ↗ ; photo et lien OpenStreetMap sur infos (schéma retiré en révision 1, orientation non vérifiée) ; pied complet au-dessus du pied KYW.
- R17 Do : héros mobile composé à part (photo 44 svh, h1 remonté dessus). Don't : titre coupé au pli.
- R18 Do : h1 des pages intérieures dans les 500 premiers px.
- R19 Do : `verifier-livraison.mjs` sur dist (og 1200×630, favicons, canonical, JSON-LD Restaurant, 404 de marque, polices ≤ 60 Ko, AVIF/WebP).
- R20 (phase 3) : relecture visuelle composant par composant.

## Direction photo (R5, R6)
Ratios : 3:2 (photos de lieu), 4:5 (plats en assise), 16:7 (bandeau carte). Traitement commun : coupe en moellon (clip-path), aucun cadre.
| Rang | Photo | Source | Emplacement | Affichage max |
|---|---|---|---|---|
| 1 | 01-facade-nuit-piscine | 1900 | héros accueil (62 vw) | ≤ 893 px à 1440 |
| 2 | 03-ailes-batiment | 1900 | héros maison (58 vw) | ≤ 835 px |
| 3 | 06-plat-poisson | 1920 | héros carte (80 %, 16:7) + mur | ≤ 1152 px |
| 4 | 05-table-toast | 1920 | mur accueil, grande pierre | ≤ 640 px |
| 5 | 07-bouchees-aperitif | 1920 | mur accueil, assise 01 carte | ≤ 380 px |
| 6 | 14-spa-piscine-voutes | 1800 | maison, à côté de la citation | ≤ 533 px |
| 7 | 17-duplex-salon-cheminee | 2400 | carte, repas en suite | ≤ 893 px |
| 8 | 02-facade-jour-bassin | 1200 | maison, valeurs | ≤ 533 px |
| 9 | 13-resto-porte-entree | 983 | héros infos | ≤ 440 px |
| 10 | 09, 10 (800 px) | 800 | accueil duo, mur, assise dessert | ≤ 480 px |
Écartées : 04 (couple non identifié), 08 et 26/27 (440 px), 11, 12 (doublons de service), 15, 16, 18 à 24 (hôtel et spa, hors sujet table), 25 (bandeau assombri), logo (sert à l'en-tête).

## Outils raw-skills
Retenus
- O2 Héros photo : façade de nuit 1900 px sur 62 % avec panneau nuit de la couleur du ciel.
- O6 Grille des tarifs : les trois formules dès l'accueil, en moellons.
- O9 Contraste d'échelle : titres en capitales romaines, h1 à 106 px.
- O10 Côte à côte : ouverture de la maison (h1 à gauche, ailes jusqu'au bord droit).
- O8 Services en image : grille jours × services, sans heure ni statut (R14).
Écartés
- O1 Nom en affiche : « Intuition » est doux, le logo est déjà un nom ; on préfère « quoi + où ».
- O3 Photo pleine largeur : aucune photo assez large pour 1440 (1920 / 1,5 = 1280).
- O4 Bandeau de chiffres : pas 3 chiffres réels (aucune année, aucune note).
- O5 Note et distinctions : aucune note publique, pas de distinction.
- O7 Plats en affiche : plats sans prix à l'unité, déjà nommés sous les formules.
- O11 Une section par espace : seule la salle compte, en 440 px.
- O12 Index de carte : carte de 10 lignes (R11).

## Révision 1 (30/12/2026)
- Numérotation unique : plus de chiffres gravés (17/04/22) ni d'étiquettes N° sur le mur, plus de N° au-dessus des titres ; les numéros restent sur les services du menu et les quatre pierres ordonnées de La maison.
- En-tête mobile sur une seule rangée (63 px).
