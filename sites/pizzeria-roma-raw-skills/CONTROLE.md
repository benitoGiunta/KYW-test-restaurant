# Contrôle R1 à R22 : pizzeria-roma / raw-skills (30/12/2026, phase 3)

Mesures : scripts Playwright hors dépôt, 1440×900 et 390×844, serveur local arrêté ensuite.

| R | État | Preuve |
|---|---|---|
| R1 | tenu | Arcade, gradins, portes, anneaux en arche sur toutes les pages (captures) |
| R2 | tenu | ouvertures distinctes et forme exclusive par page (PLAN-SECTIONS, captures) |
| R3 | tenu (visuel) | ouverture de la carte complétée par trois étages d'arcades ; pas de mesure DOM des vides |
| R4 | tenu | h1 accueil 106,6 px à 1440 |
| R5 | tenu | arche accueil 480 px pour 768 natifs ; comptoir limité à 587 px pour 882 |
| R6 | tenu | pizza en couleur au premier écran ; voile à droite de l'arche, titre lisible |
| R7 | sans objet | photos de plats disponibles ; détecteur Impeccable non lancé |
| R8 | tenu à 1440, réserve | aucun texte < 15 px (5 pages, 1440 ; 390 non remesuré après correction) ; « granit » assombri (#5c5856), axe non relancé ; note du pied KYW à 4,36:1 (paquet, non surchargé) |
| R9 | tenu | fonds noir, clair, pierre ; accent ocre ; grain |
| R10 | tenu, réserve | transition en 4 images sans titres superposés ; survols à 2 propriétés partout sauf « Réalisé par » (pied KYW) ; 0 animation en reduced-motion (carte) |
| R11 | tenu | carte mobile 3 066 px à l'ouverture (8 819 avant), familles fermées, filtre, index collant |
| R12 | tenu | 142 montants sur la carte = 89 (pizzas) + 49 (autres) + 4 (nouveautés) |
| R13 | tenu | au moins 5 pizzas nommées avec prix sur l'accueil |
| R14 | tenu | rien d'illustratif affirmé ; aucune mention de méthode (verifier-livraison) |
| R15 | tenu | tableau des horaires sur infos seulement, résumé au pied |
| R16 | tenu | CTA d'en-tête discret quand un bouton principal de page est visible ; numéro géant sur infos seulement |
| R17 | tenu | captures 390×844 des 5 pages : marque, contenu et appel dans le premier écran |
| R18 | tenu | bas des h1 intérieurs à 1440 : 238, 499, 489 px |
| R19 | tenu | verifier-livraison.mjs : OK, polices 43,7 Ko |
| R20 | tenu | liste ci-dessous |
| R21 | tenu (script) | 0 glyphe dans dist/ ; pas de capture iPhone |
| R22 | tenu | 390, 768, 1280, 800, 390 : aucun débordement sur les 5 pages |

## Relecture R20 (composant par composant)
En-tête, menu, héros, anneau 33/50, liste à l'affiche, arches photo, index, rubriques (en-têtes 33 cm / maxi 50 cm), tableau des horaires, anneaux de livraison, plan d'accès, trois portes, promesses, 404, pied : relus à 1440 et 390. Le menu ouvert n'a pas été recapturé.

## Motifs de section (QA section-layout-systems et photo)
Les motifs rendus suivent PLAN-SECTIONS ; ratios 3:4, 16:9, 1:1, points focaux vérifiés sur captures.
