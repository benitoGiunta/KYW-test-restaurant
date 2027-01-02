# Contrôle D5 · le-ponti-2 raw-skills (phase 3, 01/01/2027)

Mesures : scripts Playwright hors dépôt, dist servi en local, 1440x900, 1280x720, 768x1024, 390x844, 360x800.

| R | Verdict | Preuve |
|---|---|---|
| R1 | tenu | Arche, Tablier, Travée, Clé (DESIGN.md), présents sur les 5 pages (planches) |
| R2 | tenu | ouvertures différentes par page ; scène à trois arches sur l'accueil |
| R3 | tenu | accueil 1440x900 : arches latérales à y=252 sous un en-tête de 80 (172 px), photo à y=190 ; h1 bas 894 |
| R4 | tenu | h1 126 px à 1440x900, plus gros élément du premier écran |
| R5 | tenu | fichier servi >= largeur couvrante (écart de 5 px au plus) ; sources 1448 px au moins |
| R6 | tenu | pâtes en couleur dans l'arche centrale |
| R7 | sans objet | photos disponibles |
| R8 | tenu | Cormorant + Figtree ; un seul effet > 100 px par page (h1, ou numéro sur infos) ; contraste : voir RAPPORT (pied KYW sur 404) |
| R9 | tenu | 3 fonds : crème, bordeaux, nuit ; grain ; Tablier en transition |
| R10 | tenu | entrée, révélation, arche qui s'ouvre ; viewTransition = true ; 94 liens survolés, 0 avec moins de 2 propriétés changées (pied KYW exclu) ; reduced motion vérifié en phase 2 |
| R11 | tenu | plus de 60 lignes : replis, filtre, index collant ; 4992 px à 390 |
| R12 | tenu | prix et nom de chaque ligne retrouvés dans la carte (comptage ci-dessous) |
| R13 | tenu | accueil : Tagliatelles 24,00, Maison 23,00, Le Ponti 28,00, menu 40,00 |
| R14 | tenu | horaires et mention de réservation tirés de donnees.json |
| R15 | tenu après correction | adresse répétée sur infos et phrase d'horaires sur l'accueil retirées ; le pied résume |
| R16 | tenu | un bouton plein par écran ; numéro en grand sur infos seulement |
| R17 | tenu | 390x844 : photo, h1 (bas 582), CTA dans le premier écran |
| R18 | tenu | h1 intérieurs sous 500 px (carte 340, maison 478, infos 223, 404 385) |
| R19 | tenu | verifier-livraison.mjs complet, polices 44,7 Ko |
| R20 | tenu | voir relecture ci-dessous |
| R21 | tenu | 0 glyphe d'icône dans les 5 HTML |
| R22 | tenu après correction | 0 débordement de 360 à 1440 et 390-800-390 |

## Relecture R20 (pleine page 1440 et 390, 5 pages)
- Tableau des horaires : plages coupées sur trois lignes à 390, corrigé (une ligne).
- Plan d'accès : libellé « n° 87 » rogné par l'arche, corrigé.
- Titre d'appel de l'accueil : « au avenue », corrigé.
- Maison : espace avant le point après « budget », corrigé.
- Carte à 360 : le champ de filtre élargissait la page, corrigé.
- Grilles, boutons, arches au repos, italique du titre de la carte : rien d'autre à reprendre.

## Écarts par rapport au plan de sections
Aucun motif ajouté ni retiré.
