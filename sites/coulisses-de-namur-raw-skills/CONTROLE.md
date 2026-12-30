# Contrôle D5 (phase 3, 30/12/2026) — coulisses-de-namur / raw-skills

Mesures Playwright sur dist/ servi (390, 768, 1280, 1440), après corrections.

| Règle | État | Preuve |
|---|---|---|
| R1 | tenu | cadre d'ardoise, trait de craie, chevalet ou ardoise sur chaque page (captures) |
| R2 | tenu | formes distinctes : scène, index et familles repliables, album d'affichettes, plan stylisé |
| R3 | tenu | accueil 1440x900 : ouverture pleine, titre chevauchant la photo, CTA visible |
| R4 | tenu | h1 89,3 px à 1440 |
| R5 | tenu | héros : source 2048 px pour environ 1295 px rendus (1,58) ; petites photos affichées à 266 px (source 400 à 440), bar à 506 px (source 760) |
| R6 | tenu | table dressée du restaurant en héros |
| R7 | sans objet | des photos existent |
| R8 | tenu | Playwrite BE WAL + Figtree ; aucun texte sous 15 px ; prix jamais plus grand que le nom (corrigé sur les formules) |
| R9 | tenu | lin, ardoise et bois ; alternance clair et sombre sur l'accueil |
| R10 | tenu | 51 liens survolés, 0 à moins de 2 propriétés ; transition capturée à 80/240/400/600 ms sans superposition ; reduced motion coupé en CSS |
| R11 | tenu | carte mobile 5 991 px (< 6 000), familles repliées, index collant (marge de 9 px seulement) |
| R12 | tenu | comptage phase 1 (98 prix rendus pour 95 connus), rubriques de la carte inchangées |
| R13 | tenu | 4 plats et 5 formules avec prix sur l'accueil |
| R14 | tenu | aucune mention de méthode (verifier-livraison) |
| R15 | tenu | mention du midi écrite une fois (était répétée 3 fois) |
| R16 | tenu | numéro en grand une seule fois (infos) |
| R17 | tenu | 390x844 : CTA de l'accueil bas à 727 px (était hors écran) |
| R18 | tenu | h1 intérieurs bas à 449 / 465 / 495 px (étaient jusqu'à 765) |
| R19 | tenu | verifier-livraison.mjs OK, polices 51,9 Ko |
| R20 | tenu | liste ci-dessous |
| R21 | tenu | verifier-livraison.mjs, 0 glyphe |
| R22 | tenu | scrollWidth = largeur à 390, 768, 1280, 800, 390 sur les 5 pages ; prix de la carte à 390 n'étaient plus lisibles (rognés), corrigé |

## R20 : relu composant par composant (pleine page 1440 et 390)
Titres cursifs, héros, listes de plats, formules, citation, familles de boissons, index de carte, affichettes, plan, téléphone, chevalets, pied.
Deux tours de correction. Les vérifications finales après le deuxième tour portent sur les premiers écrans et les mesures, pas sur de nouvelles pleines pages.
