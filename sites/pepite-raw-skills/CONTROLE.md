# Contrôle D5 (R1 à R22), phase 3

| R | Verdict | Preuve |
|---|---|---|
| R1 | tenu | Voûte, claveau, casier, lueur (DESIGN.md), visibles sur les 6 pages |
| R2 | tenu | formes propres par page : scène, ardoises, rayon, frise, porte |
| R3 | tenu | captures 1440 : scène d'accueil pleine |
| R4 | tenu | h1 accueil 113 px |
| R5 | tenu après correction | Voute borne l'affichage à largeur source / 1,5 ; 0 image au-delà à 1440, 768, 390 |
| R6 | tenu | héros = cave voûtée (photo 09) |
| R7 | sans objet | photos du lieu disponibles |
| R8 | tenu | Fraunces + Courier Prime, aucun texte sous 15 px, un seul effet > 100 px par page (accueil h1, infos numéro) |
| R9 | tenu | fonds pierre, mortier, cave ; cuivre ; grain |
| R10 | tenu | 99 survols testés, 0 avec moins de 2 propriétés ; transition accueil vers assiettes capturée à 150, 320, 520 ms (texte lisible à 320 ms) |
| R11 | tenu | 9 lignes, une composition |
| R12 | tenu | 50, 58, +12, 45, 5,50 et 12,50 € présents ; 55 et 15,50 € viennent d'un titre de presse, non affichés |
| R13 | tenu | 3 plats et menu à 50 € sur l'accueil |
| R14 | tenu | horaires issus de donnees.json, formule client pour les fêtes |
| R15 | tenu | un seul tableau d'horaires (infos) ; le pied résume |
| R16 | tenu après correction | plan schématique sur /infos ; pied complet (pages, téléphone, réserver) ; numéro en grand une fois |
| R17 | tenu | 390 : marque, image, CTA au premier écran ; navigation entière (0 débordement ; à 320 elle défile avec fondu) |
| R18 | tenu | bas du h1 intérieur à 526 à 632 px, haut à 341 à 354 px |
| R19 | échec partiel | polices 54,8 Ko, OG, 404, JSON-LD bons ; le script signale des originaux .jpg non référencés dans dist (élagage non lancé, voir RAPPORT.md) |
| R20 | tenu | pleines pages 1440 et 390 des 6 pages relues |
| R21 | tenu | 0 glyphe |
| R22 | tenu | scrollWidth = largeur à 1440, 768, 390, 320 |

## Relecture R20
Tableau horaires, ardoises, casier menu, portes, rayon de colis, frise, triptyque, presse, porte d'entrée, boutons, en-tête, pied.
Corrigé : navigation mobile coupée, surtitres peu contrastés sur fond sombre, niches I et II invisibles, troisième photo du triptyque hors écran, arc traversant les dates, « ? » et « » » orphelins, prix coupés en fin de ligne.
