# Bayti · raw-skills · contrôle D5 (phase 3, 30/12/2026)

Mesures : script Playwright hors dépôt, 5 pages (404 comprise) à 390, 768, 1280 et 1440 px, plus les planches de l'agent captures.

| R | Verdict | Preuve |
|---|---|---|
| R1 | tenu | carreau, calepinage, photo posée, émail et mur sur les captures de chaque page |
| R2 | tenu | motifs : mur, adresses, frise, plats posés, photo encadrée + avis, carte en familles, tableau horaire, plan de rue |
| R3 | tenu | captures du premier écran à 1440×900 : pas de colonne vide de plus de 200 px ; la carte ne montre plus de joint vide |
| R4 | tenu | h1 accueil : 135 px à 1440 |
| R5 | tenu (après correction) | aucune photo sous 1,5× ; la photo large de l'accueil (1,42×) est plafonnée à 1360 px. Seule image sous le seuil : la signature KYW du paquet |
| R6 | tenu | héros : mezzés en couleur |
| R7 | sans objet | photos disponibles |
| R8 | **échec partiel** | contraste et 15 px minimum tenus ; prix ramenés à la taille du nom ou presque (24 px sous des titres de 24 à 26 px) ; mais plus de 5 tailles calculées (15 à 135 px, 12 valeurs sur l'accueil) |
| R9 | tenu, avec réserve | crème, vert, kraft ; le fond profond (photo large, pied) est un second vert |
| R10 | tenu, avec réserve | 97 liens survolés : seul le lien d'évitement n'est pas survolable ; au ralenti, la transition montre un bref fondu pâle entre les deux pages, sans deux titres lisibles |
| R11 | tenu | carte en familles, grille à 2 colonnes, index collant aussi en mobile ; dernière ligne impaire sur toute la largeur |
| R12 | tenu | tous les noms à la carte retrouvés avec leur prix ; les 8 services sont compris dans les 45 € |
| R13 | tenu | accueil : kebbeh, salade de betteraves, maghmour, avec prix |
| R14 | tenu | aucune mention de méthode dans le texte rendu ; pas de statut ouvert/fermé |
| R15 | tenu | tableau horaire sur la seule page infos, une ligne dans le pied |
| R16 | tenu | en-tête collant avec « Réserver » ; numéro en très grand sur la page infos seulement |
| R17 | tenu | 390×844 : h1 accueil de 414 à 644 px, CTA et image visibles |
| R18 | tenu | h1 intérieurs finissant entre 403 et 437 px à 1440 |
| R19 | tenu | `verifier-livraison.mjs` : OK, polices 51,6 Ko |
| R20 | fait | voir ci-dessous |
| R21 | tenu | 0 glyphe d'icône dans les HTML, CSS et JS de `dist/` |
| R22 | tenu | 390, 768, 1280, puis 390 → 800 → 390 : `scrollWidth` = largeur, aucun élément hors bord |

## Relecture R20

Pleine page à 1440 et 390 des 5 pages : tableau horaire, calepinages, frise, plan de rue, boutons et pied relus.
Corrigés : case vide en fin de familles de la carte, joint vide au premier écran de la carte, hauteur des cases « traiteur » en mobile, taille des prix, photo large agrandie.
