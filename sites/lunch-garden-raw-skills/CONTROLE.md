# Contrôle D5 · lunch-garden-raw-skills (phase 3, 02/01/2027)

Mesures : scripts Playwright hors dépôt (390×844, 1440×900, puis 768, 1000, 1280, 390 → 800 → 390) sur le build final ; captures pleine page des 5 pages.

| R | Verdict | Preuve |
|---|---|---|
| R1 | tenu | Marli, Liseré, Étiquette, Cadran (DESIGN.md) ; un anneau visible sur chaque page, 404 comprise |
| R2 | tenu | ouvertures différentes (assiette, arc de la journée, panneau sur photo, titre et portrait) ; 1 bloc photo/texte au plus par page hors ouverture |
| R3 | tenu après correction | maison : vide blanc à droite du panneau supprimé (panneau pleine hauteur sur la photo) |
| R4 | tenu | h1 112 px (accueil) et 96 px (intérieurs) à 1440 |
| R5 | tenu après correction | photo salle : 1800/1200 = 1,5 (avant 1,25) ; toutes les autres entre 1,64 et 5,45 |
| R6 | tenu | premier écran : grande table garnie, en couleur |
| R7 | sans objet | photos disponibles ; aucun picto en héros |
| R8 | tenu après correction | échelle 15/17/24/48 et 96 ou 112 par page ; aucun texte < 15 px ; 0 contraste sous AA ; prix des rendez-vous ramené de 48 à 24 px (taille du nom) |
| R9 | tenu | faïence, sauge, bois (et bandeau marli d'appel et de pied) ; accent tomate ; changements de section en arc |
| R10 | tenu | entrée, tracés au défilement, table tournante et pastille de l'arc, view transition titre ; survols : seul le logo sort du script, qui ne lit pas opacity (CSS : transform + opacity) ; reduced motion : 0 animation |
| R11 | tenu | grille régulière, index collant ; après retour en haut, plus de rubrique marquée (corrigé) ; mobile 7 539 px (seuil de 6 000 px réservé aux cartes de plus de 60 lignes) |
| R12 | tenu | 9,99 / 6,99 / 3,50 / +3 / +6 € retrouvés sur la carte |
| R13 | tenu | boulettes, scampi, moules, et 4 formules avec prix |
| R14 | tenu | vol-au-vent de gibier daté (retiré par le premier build postérieur au 03/01/2027) ; aucune mention de méthode |
| R15 | tenu après correction | doublons retirés : adresse du héros d'accueil, prix du Mardi Choc en légende, équipements d'accueil et de la section plan, conditions groupes répétées sur la carte ; espaces insécables (h, €, guillemets, deux-points) et apostrophes courbes |
| R16 | tenu | numéro en très grand sur infos seulement ; un bouton tomate par écran ; en-tête collant avec logo |
| R17 | tenu | 390×844 : accueil, CTA à 752 px ; « Appeler » dans l'en-tête partout |
| R18 | tenu | bas des h1 intérieurs : 354 à 492 px à 1440×900 |
| R19 | tenu | verifier-livraison.mjs : OK, polices 56,7 Ko |
| R20 | tenu après corrections | voir ci-dessous |
| R21 | tenu | contrôle des glyphes dans dist : 0 |
| R22 | tenu après correction | débordements à 768, 800 et 1000 px (rail, arc, table des valeurs) : 0 après correction |

## Relecture R20 (composant par composant)
- En-tête, pied, boutons, pastilles : lisibles à 390 et 1440.
- Rendez-vous : le rail passait sur les pastilles et restait orphelin en grille repliée (corrigé).
- Menus et deals : carte orpheline en 4 + 1 (corrigée, 5 colonnes dès 1100 px).
- Carte : arc, index, vedette, rubriques, médaillons (220 px) : rien à reprendre.
- Maison : ouverture recomposée ; titre sur 3 lignes à 1440.
- Infos : plan, cadran, jours de fête, numéro, contacts : rien d'autre.
- 404 : rien à reprendre (la violation axe de QA-build.md vise la réponse brute du serveur local, pas 404.html).
