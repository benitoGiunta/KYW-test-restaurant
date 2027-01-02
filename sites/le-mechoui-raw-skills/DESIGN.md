---
name: Le Méchoui · la broche de l'enseigne
colors:
  chaux: "#f4eee4"
  charbon: "#1d1915"
  semoule: "#ead9b3"
  braise: "#b43822"
  braise-vive: "#e0765c"
  encre-douce: "#4a4038"
typography:
  affiche:
    fontFamily: Libre Caslon Text
    fontWeight: 400
  lecture:
    fontFamily: Switzer
    fontWeight: 400
rounded:
  piece: 42% 58% 46% 54% / 56% 44% 58% 42%
  bouton: 999px
---

# DESIGN · Le Méchoui (raw-skills)

Concept : le filet qui sépare « RESTAURANT » de « Le Mechoui » sur l'enseigne (`photos/02-logo.png`) devient la broche où s'enfilent les pièces de la carte.

## Implementation principles
- Typographie : le serif du logo porte les titres (Libre Caslon Text, une graisse) ; Switzer (400, 600) porte la lecture, les prix et les étiquettes en capitales espacées comme « RESTAURANT ».
- Couleur : charbon et chaux en base, semoule en troisième fond, braise en accent unique (boutons, pièces, jauges).
- Espacement : bords `clamp(1.25rem, 4.5vw, 4.5rem)`, sections de 4 à 7 rem, aucune carte à ombre.
- Imagerie : stratégie R7 « système typographique fort » ; la seule image (banque de plateforme) reste en bandeau sous la broche de l'accueil, étalonnée.
- Hiérarchie : Enseigne (étiquette, filet-broche, titre) ouvre chaque page ; une seule action pleine (Commander) par écran.

## Palette du lieu (R9)
| Jeton | Valeur | Origine |
|---|---|---|
| charbon | #1d1915 | encre du logo `02-logo.png` et plaque du grill `01-hero-grillades-generique.jpg` |
| chaux | #f4eee4 | fond blanc du logo, planche blanchie de la photo 01 |
| semoule | #ead9b3 | bois doré et semoule, photo 01 |
| braise | #b43822 | tomates et poivrons grillés, photo 01 (blanc dessus : 6,3:1) |
| braise-vive | #e0765c | braise lisible sur charbon (≥ 4,5:1) |
Fonds : chaux, charbon (Braise), semoule. Matière : grain de braise (feTurbulence) et lueur radiale sur les sections Braise.

## Deux voix (R8)
- Affiche : Libre Caslon Text 400, justifiée par le serif du logo.
- Lecture : Switzer 400/600, grotesque neutre qui contraste avec le serif.
- Échelle à 5 niveaux (`--t1` à `--t5`), corps 17 px, aucun texte sous 15 px. Effet > 100 px : h1 de l'accueil et numéro de la page infos, une fois chacun.
- Polices : 3 woff2, 59,9 Ko, préchargées.

## Composants du système de l'objet (R1)
| Composant | Forme | Pages |
|---|---|---|
| Enseigne | étiquette en capitales espacées + filet terminé par une pique + titre serif (la structure du logo) | toutes (h1 de chaque page, pied) |
| Broche | tige horizontale (anneau, pique), pièces enfilées aux contours irréguliers ; une tige par rangée au passage à la ligne | accueil (scène), carte (vedette, signatures), 404 ; déclinée en plan d'accès (infos) et en jauge de notes (avis) |
| Pique | icône SVG unique (anneau + tige + pointe) des liens et boutons | toutes |
| Braise | fond charbon, grain, lueur de braise | accueil, carte, avis, infos, pied |
| Tige de ligne | filet à pique entre le nom du plat et son prix | carte |

## Table photo → emplacement (R5, R6, R7)
| Photo | Qualité | Emplacement | Affichage max |
|---|---|---|---|
| 02-logo.png (465 × 320) | 3 | en-tête de chaque page, 110 px (84 px mobile) | 310 px |
| 01-hero-grillades-generique.jpg (1600 × 360) | 2, banque de plateforme | bandeau de la scène d'accueil, sous la broche, 1066 px max, étalonné (saturation −15 %, sépia léger) | 1066 px |
Aucune autre photo : stratégie R7 = système typographique fort (Enseigne + Broche). Aucune illustration de formes primitives.
Ratios : 1600/360 (bureau), 2,3/1 (mobile, object-position 20 % 50 %).

## Do's and Don'ts (R1 à R22)
- R1 Do : Enseigne, Broche, Pique, Braise sur chaque page. Don't : broche décorative sans pièce réelle.
- R2 Do : scène pleine page à l'accueil, forme exclusive par page (étal, index + vedette, registre à jauges, plan-broche). Don't : séquence héros/moitié photo/filets/bande numéro.
- R3 Do : scène composée titre + bandeau calé à gauche + broche à cheval sur son bord bas (légende à droite de la photo dès 1340 px). Don't : moitié d'écran vide.
- R4 Do : h1 accueil 106 px à 1440, « quoi + où ». Don't : h1 copie du logo.
- R5 Do : photo ≤ largeur / 1,5, srcset 640/1066/1600. Don't : filet autour d'une photo, photo en héros sur deux pages.
- R6/R7 Do : produit montré par la carte typographique (pas de photo du lieu). Don't : icône agrandie en héros.
- R8 Do : deux voix, 5 niveaux, prix jamais plus grand que le plat. Don't : deux sans-serif.
- R9 Do : 3 fonds, 1 accent, grain, coupe oblique de la section semoule. Don't : filets systématiques entre sections.
- R10 Do : entrée CSS (étiquette, filet qui s'allonge avec sa pique, titre, pièces enfilées de la gauche, action ; < 1,1 s) ; révélation au défilement des filets, broches, jauges, plan et étal (`public/mouvement.js`, classe posée sous le pli seulement) ; signature « enfiler » sur l'étal (la braise court le long du filet jusqu'au prix, la rubrique devient une pièce) ; transition de page (`@view-transition`, titre et filet partagés, 560 ms, sortie 160 ms / entrée après 260 ms). Survols sur 2 propriétés au moins (90 liens mesurés). Don't : boucle infinie, `ease-in`, mouvement sous reduced motion.
- R11 Do : 59 lignes = grille régulière de rubriques + index collant, 3 niveaux (vedette, signatures, reste). Don't : column-count.
- R12 Do : les 59 prix sur leur ligne (vérifié : 0 absent).
- R13 Do : 5 plats nommés avec prix sur l'accueil (étal) + mixed grill sur la broche.
- R14 Do : horaires annoncés « indicatifs » (page infos, pied, JSON-LD), sans mention de méthode. Don't : statut ouvert/fermé calculé.
- R15 Do : tableau horaire sur infos seulement, une ligne dans le pied ; une grande citation sur avis.
- R16 Do : Commander (plein, braise) ; numéro en très grand une seule fois (infos) ; barre collante mobile ; logo réel dans l'en-tête ; liens externes signalés.
- R17 Do : héros mobile recomposé (bandeau 2,3/1, broche en rangées).
- R18 Do : h1 intérieurs dans les 500 premiers px.
- R19 Do : verifier-livraison.mjs (OK au build de phase 1).
- R20 Do (phase 3) : relecture visuelle composant par composant.
- R21 Do : aucune flèche Unicode, icône Pique en SVG.
- R22 Do : pas de largeur JS, débordements traités sur conteneur (index de carte).

## Mouvement (Emil Kowalski : emil-design-eng, choreograph)
- Courbes : `--ease-out` cubic-bezier(0.23, 1, 0.32, 1) pour les entrées, `--ease-in-out` cubic-bezier(0.77, 0, 0.175, 1) pour le déplacement partagé ; survols en `ease` 200-300 ms.
- Chorégraphie : une entrée par conteneur, décalage non uniforme (distance des pièces croissante avec leur rang), photo immobile (LCP).
- Allongements par `@property --trace` (pourcentage) : la pique suit la pointe du filet et de la jauge, sans `scale` déformant.

## Outils raw-skills
Retenus (4) :
- O7 Plats signatures en affiche : l'« étal » de l'accueil, 5 plats réels en grand corps avec prix.
- O8 Horaires en image : les services diffèrent selon les jours (mardi fermé, mercredi soir seul) ; grille jours × services sans statut calculé.
- O5 Note et distinctions en clair : trois notes publiques réelles (Takeaway 5/752, Google 4,0/162, Tripadvisor 3,8/46) en registre à jauges-broches sur la page avis.
- O12 Index de carte enrichi : index collant des 7 rubriques avec leur nombre de plats.
Écartés :
- O1 Nom en affiche : le h1 dit « quoi + où » ; le nom est déjà porté par le logo.
- O2 Héros photo à fond perdu : aucune photo du lieu, la seule image est de banque et fait 360 px de haut.
- O3 Photo pleine largeur : même raison.
- O4 Bandeau de chiffres : les chiffres réels (notes) sont développés sur la page avis (R15).
- O6 Grille des tarifs : pas de formule ni de prix fixe.
- O9 Contraste d'échelle des titres : réservé au h1 de l'accueil (un seul effet > 100 px par page).
- O10 Côte à côte intérieur : aucune photo.
- O11 Une section par espace : aucun espace photographié.
