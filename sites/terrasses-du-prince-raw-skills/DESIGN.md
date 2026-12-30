---
name: Les Terrasses du Prince · le mur tapissé
colors:
  nuit: "#1a1613"
  creme: "#f3e7d3"
  vert: "#1f3a31"
  or: "#c9974a"
  cognac: "#9c4d1d"
  cognac-clair: "#e2a46b"
  encre-douce: "#4a3d33"
typography:
  affiche:
    fontFamily: Gloock
    fontSize: 140px
    fontWeight: 400
    lineHeight: 0.98
  section:
    fontFamily: Gloock
    fontSize: 72px
    fontWeight: 400
    lineHeight: 1.02
  sous:
    fontFamily: Manrope
    fontSize: 30px
    fontWeight: 400
    lineHeight: 1.4
  corps:
    fontFamily: Manrope
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.6
  meta:
    fontFamily: Manrope
    fontSize: 15px
    fontWeight: 700
    lineHeight: 1.5
rounded:
  bouton: 999px
spacing:
  gouttiere: 64px
components:
  bouton:
    backgroundColor: "{colors.cognac}"
    textColor: "#fff8ee"
    rounded: "{rounded.bouton}"
---

# DESIGN.md : Les Terrasses du Prince, variante raw-skills

## Implementation principles
- Le site est posé comme le papier peint de la salle : bandes verticales (lés), raccords décalés, matière florale en marge, jamais sous le texte courant.
- Typographie : Gloock (affiche, sérif gravée à fort contraste, écho des planches botaniques du papier peint) contre Manrope (lecture, géométrique, écho des capitales « LES TERRASSES » du logo réel).
- Couleur : fonds nuit / crème / vert feuillage, un accent cognac (velours), l'or seulement en filets.
- Espacement : sections de 4 à 8 rem verticaux, gouttière 4 vw (1,25 à 4 rem).
- Images : photos portrait en lés, une seule photo héros par page, traitement commun sans filtre (photos pro homogènes), `object-position` explicite partout.
- Hiérarchie : une affiche par page (h1), titres de section en phrases propres au lieu, prix en gras cognac, jamais plus grands que le nom.

## Palette du lieu (R9)
| Jeton | Valeur | Fichier photo | Rôle |
|---|---|---|---|
| nuit | #1a1613 | 09-table-fleurs-jaune.jpg, 11-gembloux-2.jpg (fond du papier peint) | fond sombre, bordure de titre |
| creme | #f3e7d3 | 01-salle-longue.jpg (plafond éclairé) | fond clair, en-tête |
| vert | #1f3a31 | 09-table-fleurs-jaune.jpg (feuillage) | fond du bandeau lunch |
| or | #c9974a | 01-salle-longue.jpg (luminaires) | filets (Rampe), jamais du texte |
| cognac | #9c4d1d | 02-salle-banquettes.jpg, 03-salle-fenetre.jpg (velours) | accent unique : bouton plein, prix |
| cognac-clair | #e2a46b | idem, éclairci | accent lisible sur nuit et vert |
Matière : le lé de papier peint (`le-papier-peint.jpg`, recadré de 11) et la frise (`frise-papier-peint.jpg`, recadrée de 09).
Contrastes : texte crème sur nuit 15:1 ; #fff8ee sur cognac ≈ 6,9:1 ; cognac sur crème ≈ 5,9:1 ; cognac-clair sur nuit ≈ 8:1 (calculs à vérifier en phase 3).
Lint `npx @google/design.md lint DESIGN.md` : 0 erreur, 7 avertissements (30/12/2026) ; export en variables CSS reporté à la main dans `src/styles/tokens.css`.

## Deux voix (R8)
- Affiche : Gloock 400 (woff2 26 Ko). Lecture : Manrope variable 200–800 (woff2 24 Ko). Total 50 Ko ≤ 60 Ko, préchargées.
- Échelle à 5 niveaux : meta 15 px, corps 17 px, sous-titre 22–30 px, section 36–72 px, affiche 54–140 px. Rien sous 15 px.
- Effet > 100 px : le h1 de chaque page seulement (140 px à 1440). Le numéro de téléphone (infos, unique numéral géant du site, R16) plafonne à 96 px pour rester sous ce seuil.

## Composants du système de l'objet (R1)
| Composant | Description | Pages |
|---|---|---|
| **Lé** (`Le.astro`, `.le`) | bande verticale du papier peint réel, motif décalé par `--raccord` | accueil (scène), carte (vedette), maison (citation), infos (accès), 404, pied (toutes) |
| **Raccord** (`.section-* + .section-*`) | bord supérieur en escalier : chaque section se pose sur la précédente comme un lé décalé | toutes les pages |
| **Bordure de titre** (`.mur__titre span`) | fond nuit sous les lignes de titre posé sur photo, comme le fond sombre du papier peint | accueil, 404 (à étendre en phase 2) |
| **Étiquette en lé** (`.etiquette`, `.frise__le`) | colonnes étroites décalées en hauteur, posées lé après lé | accueil (plats), maison (frise) |
| **Rampe dorée** (`.rampe`, index de carte, en-tête) | filets dorés coupés comme les luminaires du plafond | toutes (en-tête), carte (index), accueil (lunch) |

## Direction photo (R5, R6, R7) : table photo → emplacement
Classement qualité (toutes pro, déc. 2025) : 01 > 09 > 05 > 11 > 12 > 02 > 06 > 07 > 03 > 08 > 04 > 10.
| Photo | Source | Affichage max (÷ 1,5) | Emplacement |
|---|---|---|---|
| 01-salle-longue | 1350 × 2400 | 900 px | héros accueil, lé central (46 vw ≈ 660 px à 1440) |
| 05-plat-pates-vin | 1350 × 2400 | 900 px | héros accueil, lé produit (24 vw) |
| 09-table-fleurs-jaune | 1000 × 625 | 666 px | accueil, « table au mur » (640 px) + frise de matière |
| 12-fetes-39 | 2000 × 1849 | 1333 px | héros carte (50 vw ≈ 720 px) |
| 11-gembloux-2 | 2400 × 1559 | 1600 px | héros maison (60 vw ≈ 864 px) + lé de matière |
| 02-salle-banquettes | 1350 × 2400 | 900 px | héros infos (42 vw ≈ 600 px) |
| 06-cuisine-dressage | 1350 × 2400 | 900 px | maison, coulisses (380 px) |
| 07-service-salle | 1350 × 2400 | 900 px | maison, coulisses (300 px) |
| 03-salle-fenetre | 1350 × 2400 | 900 px | infos, nouvelles (300 px) |
| 04-cave-vins, 08-cocktail-nachos | 1350 × 2400 | 900 px | carte, rubrique À boire (260 px) |
| 10-salle-site | 853 × 569 | — | **écartée** : doublon basse définition de 01 |
| 00-logo | 500 × 136 | — | en-tête (logo réel, R16) |
Ratios : 9:16 / 9:14 (lés portrait), 16:10 (table au mur), 1:1 (héros carte). Un héros par page, aucun réemploi de héros. R7 sans objet (photos de plat et de lieu présentes). Aucun plat nommé sur une photo (pas de preuve du plat photographié).

## Do's and Don'ts (socle R1 à R22)
- R1 Do : Lé, Raccord, Bordure, Étiquette en lé, Rampe sur chaque page. Don't : un décor floral qui irait à un autre restaurant (le motif vient d'une photo du lieu).
- R2 Don't : la charpente commune. Do : scène « mur » pleine page à l'accueil, une forme exclusive par page (étiquettes décalées, grille de familles repliables, frise en lés, grille jours × services + plan).
- R3 Do : premier écran plein, titre en surimpression des lés. R4 Do : h1 ≥ 88 px à 1440 (140 px).
- R5 Do : table ci-dessus, srcset jusqu'à la largeur native, jamais de filet autour d'une photo. R6 Do : héros accueil = la salle (01). R7 : sans objet.
- R8 Do : Gloock + Manrope, ≥ 15 px, 5 niveaux. Don't : prix plus grand que le nom.
- R9 Do : 3 fonds (nuit, crème, vert), 1 accent (cognac), matière papier peint, transitions en escalier.
- R10 Do (phase 2, `src/styles/mouvement.css` + `src/scripts/mouvement.js`, courbes d'Emil Kowalski `--ease-out` / `--ease-in-out`) : entrée = les trois lés de la scène se déroulent de haut en bas (clip-path, 0,95 s, décalés de 80 ms) puis surtitre, h1, adresse et bouton montent (0,6 s, 60 ms) ; révélation = chaque Lé, Étiquette et lé de frise se déroule à l'entrée dans l'écran, une seule fois (IntersectionObserver sur le parent) ; signature « le raccord » = chaque lé fait glisser son motif à sa vitesse au défilement (`--defile`), les lés voisins se décalent puis se raccordent, et sur la scène d'accueil le pointeur tire le lé ; Étiquette au survol : une bande du papier peint descend sur le plat ; transition de page cross-document (`@view-transition`) avec éléments partagés `titre` (h1) et `tete` (photo de tête), 560 ms, sortie 180 ms puis entrée à 200 ms (jamais deux textes lisibles superposés). Survols : ≥ 2 propriétés mesurées sur tous les liens (pied KYW exclu, intact). Don't : boucle infinie, `transition: all`, `scale(0)`. Tout est sous `prefers-reduced-motion: no-preference` ; sans JS rien n'est caché.
- R11 Do : 64 lignes → familles repliables (`details`), index collant (latéral en bureau, bandeau à défilement en mobile), vedette et signatures en tête, 3 rubriques ouvertes. R12 Do : tous les prix sur la ligne du plat. R13 Do : 5 plats nommés avec prix sur l'accueil.
- R14 Don't : menus des fêtes (millésime non établi), chef actuel (2022 seulement, dit au passé daté), statut ouvert/fermé. R15 Do : horaires détaillés sur infos seulement, pied en une ligne ; lunch développé sur l'accueil seulement ; frise de 4 jalons datés.
- R16 Do : bouton cognac « Réserver » (Tablebooker réel), téléphone géant une seule fois (infos), logo réel dans l'en-tête collant, appel de fin propre à chaque page, liens externes signalés, plan stylisé sur infos, pied complet. R17 Do : héros mobile composé à part (lé 4,5 rem + salle + plat en raccord), CTA dans l'en-tête. R18 Do : h1 intérieur dans les 500 premiers px.
- R19 Do : `verifier-livraison.mjs` (OK). R20 (phase 3) : relecture visuelle. R21 Do : une seule icône SVG (`Fleche.astro`), aucun glyphe Unicode. R22 Do : `object-position` explicite, débordements traités sur conteneur (scène `overflow: clip`, carrousel d'étiquettes).

## Outils raw-skills
| Outil | Décision | Raison tirée du lieu |
|---|---|---|
| O1 Nom en affiche | écarté | le nom est long (« Les Terrasses du Prince ») ; il passe en surimpression des lés, pas bord à bord |
| O2 Héros photo à fond perdu | retenu (adapté) | 01-salle-longue, la meilleure photo, mais posée en lé central et non pleine largeur |
| O3 Photo pleine largeur à mi-accueil | écarté | photos portrait 1350 px : une largeur 100 vw les afficherait au-delà de source / 1,5 |
| O4 Bandeau de chiffres | écarté | pas 3 faits chiffrés réels utiles (seuls lunch et note) |
| O5 Note en clair | retenu | resto.be 9,1/10 sur 1410 avis + 2 avis réels |
| O6 Grille complète des tarifs | retenu | lunch de semaine 22 / 29 / 34 € |
| O7 Plats signatures en affiche | retenu | spécialités nommées dans donnees.json (tartare du Prince, bouchée à la reine…) |
| O8 Horaires en image | retenu (sans statut) | samedi midi fermé : grille jours × services ; aucun statut ouvert/fermé (autres fermetures inconnues) |
| O9 Contraste d'échelle des titres | écarté | l'échelle reste à 5 niveaux ; l'affiche est réservée au h1 |
| O10 Pages intérieures côte à côte | retenu | maison : 11-gembloux-2 au bord droit |
| O11 Une section par espace | écarté | pas de photo de terrasse ; salle seule |
| O12 Index de carte enrichi | retenu (index simple) | 9 rubriques : index latéral à filet doré |

## Révision 1 (30/12/2026)

- Sous 768 px, l'en-tête tient sur deux rangs (logo et Réserver, puis La carte, La maison, Venir ; cibles 44 px) : 100 px, `--entete: 6.25rem`.
- Le lé `le-papier-peint.jpg` est une tuile raccordable (original suivi de son miroir vertical, 620 × 3118).
- Plan de la page Venir : schéma sans échelle ni orientation.
