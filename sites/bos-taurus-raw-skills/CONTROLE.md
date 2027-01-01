# Contrôle D5 · bos-taurus · raw-skills (phase 3, 01/01/2027)

Mesures Playwright hors dépôt à 390, 768, 1280 et 1440, plus captures pleine page et captures ciblées après correction.

| Règle | Verdict | Preuve |
|---|---|---|
| R1 | tenu | Mur de cubes, Carreau, Arête, Inscription, Cube-prix (DESIGN.md), présents sur les pages ; le mur photographié est entier sur La maison |
| R2 | tenu | Scène Mur (accueil), côtes en double Cube-prix (carte), Mur-vitrine et nid (maison), Numéro sur le mur (infos) |
| R3 | tenu | Premier écran 1440 : Inscription et Carreau se chevauchent, pas de vide de colonne de plus de 200 px (capture) |
| R4 | tenu | h1 d'accueil 124 px à 1440 (8,6 vw), contenu dans son carton après correction |
| R5 | tenu | Table photo → emplacement dans DESIGN.md ; ratio naturel/affiché 0,99 corrigé (largeur 600) |
| R6 | tenu | Côte tranchée et frites en couleur au premier écran |
| R7 | sans objet | Photos disponibles |
| R8 | tenu | Cormorant / Work Sans ; 0 texte sous 14 px hors pied KYW ; axe 0 violation sur accueil et carte (QA build). 404 : contraste 4,36:1 dans le paquet pied KYW, non modifiable ici |
| R9 | tenu | Anthracite, crème, ardoise, accent cuivre, motif de cubes |
| R10 | tenu | Entrée, révélations (toutes ouvertes après correction), mur signé, transition à élément partagé ; 90 liens et transition mesurés en phase 2, non remesurés |
| R11 | tenu | 24 lignes : grille et index collant (capture 390) ; hauteur mobile 5815 px |
| R12 | tenu | 24 prix sur 24 (un par plat, côtes dans le bloc vedette) |
| R13 | tenu | Accueil : 3 plats avec prix et la côte Himmerland |
| R14 | tenu | Note Google non affichée ; horaires et liens de donnees.json |
| R15 | tenu | Après correction : côtes plus répétées dans la rubrique, prix vedette plus doublé à l'écran |
| R16 | tenu | Numéro en très grand une fois (infos) ; un bouton plein par écran (mesure phase 2) |
| R17 | tenu | 390 × 844 : marque, image, h1, bouton dans le premier écran |
| R18 | tenu | Bas du h1 à 414 / 382 / 365 px (carte, maison, infos) |
| R19 | tenu | verifier-livraison.mjs complet, polices 50,9 Ko |
| R20 | tenu | Voir ci-dessous |
| R21 | tenu | 0 glyphe d'icône dans le texte rendu et contrôle du script sur dist/ |
| R22 | tenu | scrollWidth = largeur à 390, 768, 1280, 1440 et 390 → 800 → 390 |

## Relecture R20 (1440 et 390, cinq pages)
Titres, cartons, tableaux de prix, grille de la carte, nid des provenances, plan, boutons, pied, mention de maquette relus. Défauts trouvés et corrigés en un tour : voir RAPPORT.md.
