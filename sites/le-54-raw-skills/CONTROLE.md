# Contrôle D5 · le-54 · raw-skills (phase 3, 2027-01-01)

Mesures : scripts Playwright hors dépôt (390, 768, 1280, 1440), captures pleine page 1440 et 390 des 5 pages, `verifier-livraison.mjs`, audit de l'agent « captures ».

| R | Verdict | Preuve |
|---|---|---|
| R1 | tenu | losange (masque, cadre, filet, repères) et touche bleue visibles sur les 5 pages |
| R2 | tenu | motifs rendus = PLAN-SECTIONS.md ; une ouverture par page |
| R3 | tenu | accueil : h1 (x 72-785) et losange (x 666-1368) se chevauchent en boîte, touche derrière ; les glyphes ne mordent plus sur la photo (choix de lisibilité) |
| R4 | tenu | h1 d'accueil 121 px à 1440 |
| R5 | tenu | aucun `srcset` inférieur à 1,5 x la largeur affichée à 1440 ; `sizes` corrigés (accueil 06, maison 09) |
| R6 | tenu | velouté en couleur au premier écran |
| R7 | sans objet | photos disponibles |
| R8 | tenu | Jost + Newsreader, minimum 15 px ; axe sans violation (accueil, carte) ; un seul titre > 100 px |
| R9 | tenu (corrigé) | infos avait 4 fonds (ardoise en plus) : `.acces` passé en encre ; encre, crème, nappe |
| R10 | tenu | phase 2 : entrée, révélation, « le cadre se recale », view transition ; 78/78 liens à 2 propriétés ; capture de transition lisible (agent captures) |
| R11 | tenu | une composition ; carte 4 300 px à 390 |
| R12 | tenu | 48, 65, 40, 25, 35 € retrouvés sur /carte/ |
| R13 | tenu | accueil : 2 menus, 4 services, prix |
| R14 | tenu | « Lundi : appelez-nous » ; menu 2 services, fin de service et note Gault&Millau absents |
| R15 | tenu | horaires complets sur infos, une ligne au pied |
| R16 | tenu | bouton « Réserver » ; numéro en très grand sur infos seulement ; en-tête sticky avec logo |
| R17 | tenu (404 corrigée) | 390x844 : marque, image, CTA au premier écran ; 404 avec losange-photo |
| R18 | tenu | h1 intérieurs entre 165 et 267 px de haut (début) |
| R19 | tenu | `OK R19`, 2 polices, 44,9 Ko |
| R20 | tenu après corrections | liste ci-dessous |
| R21 | tenu | `verifier-livraison.mjs` (glyphes) |
| R22 | tenu | aucun débordement à 390, 768, 1280 et 390-800-390 |

## Relecture R20
Relus : en-tête, héros, frise de services, ardoise et suppléments, tableau des jours, numéro, plan, losanges, citation, appels, pieds.
Corrigé : h1 d'accueil sur la photo ; « » » seul à la ligne ; flèche de « Ouvrir le plan » détachée (`.plan svg` agrandissait l'icône) ; titres à mot orphelin (`text-wrap: balance`) ; losange décoratif de la maison coupé à 390 ; 404 sans image.
