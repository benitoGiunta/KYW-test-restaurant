# Contrôle D5 · dumont-bouge-raw-skills (phase 3, 30/12/2026)

| R | Verdict | Preuve |
|---|---|---|
| R1 | tenu | Trait, masque pinceau, Étiquette, Index pinceau visibles sur accueil, carte, maison, infos ; 404 : trait sur « 404 » |
| R2 | tenu | Motifs rendus conformes à PLAN-SECTIONS.md (scène, étiquettes, frise, index + accordéons, 1958, numéro, plan) |
| R3 | tenu | Captures 1440×900 : scène pleine page, pas de colonne vide > 200 px |
| R4 | tenu | h1 accueil 106,6 px à 1440 |
| R5 | partiel | Héros accueil et façade : 2048 px natifs pour 1440 affichés (1,42 au lieu de 1,5) ; autres photos ≥ 2 ; `sizes` mobile des héros corrigé (recadrage portrait sous-échantillonné) |
| R6 | tenu | Vitrine de tartes en héros |
| R7 | sans objet | Photos disponibles |
| R8 | tenu | Young Serif / Switzer ; aucun texte < 15 px ; prix des formules ramené à la taille du nom |
| R9 | tenu | Rose mesuré sur la photo 07 ; comptoir, crème, rose ; matière pinceau |
| R10 | tenu | Entrée, traits peints, index suiveur, view-transition (planches de capture sans double texte) ; survols : trait + padding sur les liens ; pied KYW inchangé (paquet) |
| R11 | tenu | 390 : 5 983 px à l'ouverture (8 610 avant), filtre, index collant, sélection, rubriques repliables |
| R12 | tenu | 270 montants « x,xx € » dans la carte (264 prix connus, 0 manquant en phase 1) |
| R13 | tenu | 3 pâtisseries + 2 formules avec prix |
| R14 | tenu | Aucun statut ouvert/fermé, aucune mention de méthode |
| R15 | tenu | Horaires complets sur infos seulement, une ligne au pied |
| R16 | tenu | Un appel plein par écran ; numéro géant une fois (infos) |
| R17 | tenu | 390×844 : marque, image, CTA au premier écran ; aucun titre coupé |
| R18 | tenu | Bas du h1 à 1440 : maison 360, infos 489, 404 455, carte 251 |
| R19 | tenu | `verifier-livraison.mjs` : complet, polices 42,4 Ko |
| R20 | tenu | Voir ci-dessous |
| R21 | tenu | 0 glyphe d'icône dans dist (HTML et CSS) ; flèches en SVG |
| R22 | tenu | 390, 768, 1280, 390→800→390 : scrollWidth = largeur sur les 5 pages ; bandeau carte en 21/9 (3/2 mobile) |

## R20 : relecture composant par composant (1440 et 390, pleine page)
En-tête, héros, étiquettes (carrousel mobile), frise, tarifs, tableau Dagobert, accordéons, horaires Namur, plan, réseaux, appels de fin, pied : relus. Corrigés : bord des photos (bande verticale lue comme une couture), trait du menu actif (recouvrait le texte), bandeau tarte trop serré.

## Autres contrôles
- `@google/design.md lint` : 0 erreur, 1 avertissement, 2 infos (section « spacing » absente).
- Axe (agent captures) : contraste 4,36:1 sur la note du pied KYW de la 404, dans le paquet `@kyw/footer` (non surchargé).
