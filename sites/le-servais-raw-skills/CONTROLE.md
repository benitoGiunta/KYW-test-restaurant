# Contrôle D5 (phase 3) · le-servais raw-skills

| R | Résultat | Preuve |
|---|---|---|
| R1 | tenu | assiette à double filet et lettrage en arc visibles sur les 5 pages |
| R2 | tenu | motifs conformes à PLAN-SECTIONS ; Venir : ouverture et cadran fusionnés |
| R3 | tenu après correction | Venir avait une moitié vide à 1440 : cadran remonté dans l'ouverture |
| R4 | tenu après correction | h1 à 1440 : accueil 106,6 px, pages intérieures 88 px (80 avant) ; 404 plus petit (titre dans l'assiette) |
| R5 | tenu, réserve | photos rondes 113 à 429 px pour 540 à 772 px de source ; héros : boîte 960 px pour 1600, mais le recadrage cover rend 1246 px (1,28x en DPR 2) |
| R6 | tenu | comptoir au premier écran |
| R7 | tenu | Venir : cadran et plan en assiette |
| R8 | tenu | aucun texte de contenu sous 15 px (mesure DOM, 5 pages, 4 largeurs) ; axe 0 violation hors 404 de sonde |
| R9 | tenu | crème, granito, nuit |
| R10 | tenu après correction | survols : 115 liens, seul le lien du pied KYW (inchangé) change 1 propriété ; transitions image par image lieu vers Venir et accueil vers carte sans superposition de textes |
| R11 | tenu, réserve | rubriques repliables ; hauteur mobile 6 639 px, au-dessus du seuil de 6 000 px |
| R12 | tenu | 222 prix de donnees.json recherchés dans la carte, aucun prix numérique absent |
| R13 | tenu | 4 plats nommés avec prix sur l'accueil |
| R14 | tenu après correction | bolo à 12 € précisée « au menu enfants » (accueil, carte) |
| R15 | tenu, réserve | la phrase d'horaires figure dans l'appel et le pied (accueil), dans le cadran et le pied (Venir) |
| R16 | tenu après correction | Venir : « Réserver en ligne » au contour ; numéro en grand une fois |
| R17 | tenu | 390x844 : marque, photo, « Réserver une table » sur l'accueil ; pages intérieures : « Réserver » de l'en-tête |
| R18 | tenu | h1 entre 303 et 465 px à 1440 |
| R19 | tenu | verifier-livraison.mjs OK ; polices 53,6 Ko |
| R20 | tenu après correction | voir relecture ci-dessous |
| R21 | tenu | verifier-livraison.mjs (glyphes) |
| R22 | tenu | scrollWidth = largeur à 390, 768, 1280, 1440 ; aller-retour 390/800/390 non rejoué |

## Relecture R20 (défauts trouvés et corrigés)
- Venir : flèche de « Ouvrir le plan » géante (règle CSS `.acces__plan svg` appliquée à l'icône).
- Photos en assiette décentrées (retrait appliqué deux fois, sur picture et img).
- Lieu 390 : deux colonnes écrasées, photo à 113 px.
- 404 : assiette ovale, bouton sur le filet.
- Cadran : heures sur les arcs. Plan : libellés croisés par le tracé.
- Chapeaux collés aux titres.
