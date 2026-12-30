# Contrôle D5 (R1 à R22), phase 3, 30/12/2026

Preuves : captures 1440×900 et 390×844 de chaque page (mouvement réduit) et mesures Playwright ; « phase 2 » = mesuré en phase 2, non remesuré.

| R | Verdict | Preuve |
|---|---|---|
| R1 | tenu | Plateau, Couronne, Jeton, Rebord, Nappe (DESIGN.md), visibles sur les captures ; maison : Jeton, Rebord, Nappe sans Plateau |
| R2 | tenu | héros en scène ronde, carte en cadran + familles repliables, pas de la séquence interdite |
| R3 | tenu | 1440×900 : scène pleine, pas de vide de colonne supérieur à 200 px (jugé sur capture) |
| R4 | tenu | h1 « La Chine », plus gros élément du premier écran |
| R5 | tenu | aucune image affichée au-delà de sa largeur naturelle (1440 et 390, densité 1) |
| R6 | tenu | canard à l'orange au premier écran |
| R7 | sans objet | photos disponibles |
| R8 | tenu | Playfair Display + Switzer ; plus petit texte 15 px ; axe (QA-build) sans violation sur accueil et carte, maison et infos non passées à axe en phase 3 |
| R9 | tenu avec réserve | brun, crème, laque ; la carte ajoute un papier, nuance du crème |
| R10 | tenu | entrée, rotation au défilement, signature, transition à titre partagé (phase 2 ; images de transition QA-build) ; mouvement réduit sans animation |
| R11 | tenu | familles repliables, filtre, hauteur mobile de la carte sous 6 000 px (5 258 sans JS) |
| R12 | tenu | 111/111 prix (verifier-livraison) |
| R13 | tenu | cinq plats nommés avec prix sur l'accueil, plus les six canards |
| R14 | tenu | jour courant marqué sans statut ouvert/fermé |
| R15 | tenu | tableau complet sur infos seulement, une ligne au pied ; dates en deux jalons, sans frise |
| R16 | tenu | numéro en très grand une seule fois (infos) ; appel de fin sur les pages ; en-tête collant avec logo |
| R17 | tenu | 390×844 : logo, assiette, h1 et « Réserver une table » dans le premier écran |
| R18 | tenu | h1 des pages intérieures dans les 500 premiers pixels |
| R19 | tenu | verifier-livraison.mjs : OK, polices 57 Ko |
| R20 | tenu | relecture faite, trois défauts corrigés (voir RAPPORT.md) |
| R21 | tenu | 0 glyphe flèche/étoile/puce dans le texte rendu des 5 pages |
| R22 | tenu | aucun débordement à 390, 768, 1280 et 390, 800, 390 sur les 5 pages |
