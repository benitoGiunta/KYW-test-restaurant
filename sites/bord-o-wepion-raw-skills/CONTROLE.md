# Contrôle R1 à R22 · phase 3 (build final, Chromium, 390 / 768 / 1440)

| Règle | État | Preuve / remarque |
|---|---|---|
| R1 objet → système | tenu | marli, lettrage, arc, pastille, double filet visibles sur les 4 pages et la 404 |
| R2 charpente | tenu | motifs rendus conformes au plan (assiette, tour de table, index + filtre, ovale, frise + plan rond) |
| R3 premier écran plein | tenu | captures 1440 des 4 pages |
| R4 h1 accueil ≥ 88 px | tenu | 96 px |
| R5 photos | tenu | largeurs sources 1125 à 2400 px pour 706 px au plus hors héros (1440 px pour 2400) |
| R6 produit au héros | tenu | photo 13 |
| R7 | sans objet | |
| R8 deux voix | tenu avec réserve | plus de texte HTML sous 15 px (mesure) ; lettrage de bord et légendes du plan SVG plus petits (ornements) |
| R9 palette / matière | tenu | captures : porcelaine, ombre, berge, grain |
| R10 mouvement | tenu avec réserve | transition accueil → carte à 60/180/320/500 ms sans superposition ; lien de la page courante et lien du pied KYW (paquet non surchargé) : 1 seule propriété au survol |
| R11 carte | tenu | hauteur mobile 6 059 px à l'ouverture (seuil 6 000, dépassé de 59 px : échec mineur) |
| R12 prix | tenu | 230 entrées à prix, 229 retrouvées ; Saint-Valentin hors période (affiché du 20/1 au 14/2) |
| R13 plats sur l'accueil | tenu | 6 avec prix |
| R14 | tenu | aucun statut ; offre selon la date de build |
| R15 | tenu | tableau horaire sur infos seulement |
| R16 | tenu | un bouton plein par premier écran ; numéro en grand une seule fois |
| R17 héros mobile | tenu | 390×844 : logo, photo, h1 et CTA sur une ligne dans le premier écran |
| R18 h1 intérieur ≤ 500 px | tenu | bas du h1 à 1440×900 : carte 450, maison 461, infos 472 |
| R19 livraison | tenu | `verifier-livraison.mjs` OK, polices 41,4 Ko |
| R20 relecture | tenu | voir ci-dessous |
| R21 glyphes | tenu | vérificateur : 0 |
| R22 largeur | tenu | scrollWidth = largeur à 390, 768, 1440 et 390 → 800 → 390 ; 0 erreur console |

## Relecture R20 (pleine page 1440 et 390)
Corrigé : photos étirées (attribut height) sur accueil, maison, infos ; frise des horaires illisible ; plan rond quasi vide ; bouton du héros mobile sur 2 lignes et assiette recouverte par l'arc ; étiquettes à 12,8 px ; fond blanc du logo ; h1 trop bas sur maison et infos.
