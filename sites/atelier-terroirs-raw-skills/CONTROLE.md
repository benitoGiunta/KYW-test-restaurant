# Contrôle D5 · atelier-terroirs · raw-skills (phase 3, 01/01/2027)

Mesures : Playwright hors dépôt (1440, 1280, 1024, 768, 390, reduced motion), axe-core, `verifier-livraison.mjs`.

| R | Résultat | Preuve |
|---|---|---|
| R1 | tenu | fût, bagues, mouture, crans ; un composant du moulin sur chacune des 5 pages |
| R2 | tenu | formes exclusives : scène du fût, crans de la carte, étagère, plan dans un fût ; une seule section photo/texte sur l'accueil |
| R3 | tenu (corrigé) | à 1440 le h1 d'accueil passe sur le fût (819 px contre 772) sur étiquettes crème, moulin visible |
| R4 | tenu | h1 d'accueil 170 px à 1440 |
| R5 | tenu (corrigé) | héros : source 1920 = 1,53 fois la largeur rendue au maximum ; `sizes` adapté au recadrage ; hauteur plafonnée à 44 rem |
| R6 | tenu | terrasse, table dressée et moulin en bois au premier écran |
| R7 | sans objet | photos disponibles |
| R8 | tenu (corrigé) | Young Serif et Switzer ; 5 niveaux `--n1` à `--n5`, plus le h1 d'accueil et le numéro (effet unique par page) ; rien sous 15 px ; axe 0 |
| R9 | tenu | crème, bois clair, vert (plus le pied) ; accent unique ; mouture comme matière et changement de section |
| R10 | tenu, réserve | entrée, révélation, crans, transition partagée (images d-90 du shoot) ; 105 liens, sous 2 propriétés : seulement le lien d'évitement et la signature du pied KYW (paquet non surchargeable) |
| R11 | tenu (corrigé) | grille et crans collants ; la barre mobile revient au premier cran en haut de page ; 6 566 px à 390 (plafond de 6 000 réservé aux cartes de plus de 60 lignes) |
| R12 | tenu | 32 prix sur 33 retrouvés ; le 33e (Menu des Fêtes, 46 €) est masqué après le 31/12 (R14) |
| R13 | tenu | 4 plats avec prix sur l'accueil |
| R14 | tenu | menu et plats à emporter passés annoncés « Exemple » ; menu de fête masqué ; aucun statut ouvert/fermé |
| R15 | tenu, réserve | tableau horaire sur infos seul, résumé au pied ; « Trois façons » rappelle les heures du soir et du comptoir |
| R16 | tenu | une action « Réserver » ; numéro en très grand une seule fois (infos) ; plan stylisé ; liens externes signalés |
| R17 | tenu | 390×844 : logo, h1, CTA et photo au premier écran |
| R18 | tenu (corrigé) | bas des h1 intérieurs à 1440 : carte 367, atelier 494, infos 422, 404 478 |
| R19 | tenu | `verifier-livraison.mjs` OK ; polices 42,7 Ko |
| R20 | tenu, réserve | relecture ci-dessous ; les mascottes mobiles font moins de 200 px (illustrations d'accompagnement) |
| R21 | tenu | 0 glyphe dans les HTML, CSS et JS de dist |
| R22 | tenu | 390 → 800 → 390, 768, 1280 : aucun débordement sur les 5 pages |

## Relecture R20 (pleine page 1440 et 390, 5 pages)
- Tableau horaire, grille de la carte, étagère, pied, boutons : lisibles et alignés.
- Corrigé : texte des arches « midi / soir » hors de la courbe ; « Rue des Hayettes » coupé sur le plan ; interligne des produits ; « 23 h » coupé en fin de ligne ; doublon de pied (axe).
- axe-core : 0 violation sur les 5 pages à 1440 et à 390.
- `section-layout-systems` : motifs rendus conformes à `PLAN-SECTIONS.md`. Photos : cadrages et points focaux vérifiés à 390 et 1440, aucun texte sur photo sans fond plein.
