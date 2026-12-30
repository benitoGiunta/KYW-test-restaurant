# Contrôle D5 · napoli-jambes · raw-skills (phase 3, 30/12/2026)

Mesures : scripts Playwright hors dépôt sur `dist/` (390×844, 768, 1280, 1440×900, reduced motion), captures pleine page des 5 pages.

| R | Résultat | Preuve |
|---|---|---|
| R1 objet en système | tenu | nœud / ailes / bord-aile / pli visibles sur accueil, carte, maison, infos, 404 |
| R2 pas de charpente commune | tenu avec réserve | accueil : scène nœud ; carte : index + ailes ; maison : grande citation + « quatre plis » ; infos : grille horaire et plan ; réserve : les ouvertures carte / maison / infos sont toutes typographiques centrées |
| R3 premier écran plein | tenu | accueil 1440×900 : photo puis h1 (565–823), pas de vide > 200 px |
| R4 titre dominant | tenu | h1 accueil 123,84 px ; intérieures 100 px (CSS `clamp` 6,25rem) |
| R5 photos | tenu | source 2130×1420, affichée 952 px à 1440 (ratio 2,24), 350 px à 390 |
| R6 héros produit | tenu | pizzas dans le premier écran, 390 et 1440 |
| R7 sans photo du lieu | tenu | une image générique légendée « Photo d'illustration » + système typographique |
| R8 deux voix, échelle | tenu après correction | aucun texte de contenu < 15 px ; un seul élément > 100 px par page (note ramenée à 96 px, h1 intérieurs à 100 px) |
| R9 palette, fonds, matière | tenu | crème / encre / vert, rouge en accent, grain ; alternance sur accueil |
| R10 mouvement | tenu après correction | 88 liens survolés, 0 à moins de 2 propriétés ; reduced motion : 0 animation ; transition image par image : titre sur nouveau texte à 260 ms corrigé, nouvelle page à partir de 360 ms |
| R11 carte | tenu | 144 lignes, familles repliables, index collant, 5 870 px à 390 |
| R12 prix | tenu | 144 / 144 |
| R13 plats sur l'accueil | tenu | 4 spéciales avec prix 30 et 50 cm |
| R14 rien d'incertain | tenu | ni statut ouvert/fermé ni « à confirmer » / « source » |
| R15 un fait, un endroit | tenu après correction | adresse répétée sur infos retirée (chapeau, bloc accès) |
| R16 action et navigation | tenu | numéro géant une fois (infos), CTA collant mobile, en-tête à logo réel |
| R17 mobile composé | tenu après correction | 404 : bouton « Retour à l'accueil » restauré ; marque, image, CTA au premier écran |
| R18 h1 intérieurs | tenu | bas du h1 : 369 (carte, infos), 472 px (maison) avant passage à 100 px |
| R19 livraison | tenu | `verifier-livraison.mjs` OK, polices 45 Ko |
| R20 relecture visuelle | tenu après correction | voir ci-dessous |
| R21 glyphes | tenu | 0 glyphe sur les 5 pages (pas de capture iPhone 13 dédiée) |
| R22 largeurs | tenu | `scrollWidth` = largeur à 390, 768, 1280, 1440 et 390 → 800 → 390 |

## R20, composant par composant
- Plan d'accès 390 : « 55 » et « Jambes » passaient sous la bande de l'avenue : corrigé.
- 404 390 : bouton principal masqué : corrigé.
- Tableau horaire : créneaux coupés sur deux lignes à 390 ; libellé « minuit » débordant à 1440 : corrigés.
- Carte 390 : « 5 références » sur deux lignes, index où une seule famille était visible : corrigés.
- Données : « carpaccio de bœufs », virgules manquantes (Tartiflette, Maria), desserts sans majuscule : corrigés.
- En-tête, boutons, liste des spéciales, ruban des familles, pied : rien à corriger.

## QA section-layout-systems
Motifs rendus conformes au plan, sauf la maison (plan mis à jour) : la rangée de trois avis est remplacée par « ce que fait la maison, en quatre plis ».
