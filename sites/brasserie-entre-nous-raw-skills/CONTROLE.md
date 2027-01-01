# Contrôle D5 (phase 3, 01/01/2027) : brasserie-entre-nous raw-skills

Mesures : script Playwright hors dépôt (390, 768, 1280, 1440), captures pleine page relues, report.json de l'agent « captures ».

| R | État | Preuve |
|---|---|---|
| R1 | tenu | vignette de carte (bandeau, points de suite, trait de feutre) visible sur les 5 pages |
| R2 | tenu | ouvertures propres : scène photo, index collant, « 6 façons », horaires, « au choix » |
| R3 | réserve | à 1440, infos : moitié droite de l'ouverture peu occupée (titre + vignette horaires + note) |
| R4 | tenu | h1 accueil 135 px à 1440, autre texte du premier écran 25,6 px au plus |
| R5 | échec | photo source 2000 px affichée à 1440 : rapport 1,39 (seuil 1,5), en DPR 2 agrandie ; pas de source plus large |
| R6 | tenu | viande grillée en scène d'accueil, marquée « Photo d'illustration » |
| R7 | tenu | stratégie typographique + une photo d'illustration (DESIGN.md) |
| R8 | tenu | aucun texte sous 15 px ; contraste du numéro dans le bouton corrigé (blanc plein sur rouge) |
| R9 | tenu | fonds papier, charbon, gris bandeau, alternés ; grain |
| R10 | tenu | phase 2 (survols, reduced motion 0 animation) ; cercle et trait de feutre tracés par découpe (phase 3) ; transition à 120 et 320 ms sans double texte |
| R11 | tenu | 46 lignes, index collant, 5779 px à 390 |
| R12 | tenu | 45 prix de donnees.json retrouvés, aucun manquant ; un plat « Prix sur place » |
| R13 | tenu | 4 plats avec prix sur l'accueil |
| R14 | tenu | « de quartier » et « spécialités de la maison » retirés (non prouvés) |
| R15 | tenu | tableau horaire sur infos seulement, résumé en une ligne au pied |
| R16 | tenu | une action principale par écran ; numéro en grand une fois (infos) |
| R17 | tenu | 390×844 : marque, image, h1 et action dans le premier écran |
| R18 | tenu | h1 intérieurs terminés avant 425 px à 1440 |
| R19 | tenu | verifier-livraison.mjs OK, polices 58,4 Ko |
| R20 | tenu | relecture des 5 pages à 1440 et 390, corrections listées dans RAPPORT.md |
| R21 | tenu | verifier-livraison.mjs : aucun glyphe d'icône |
| R22 | tenu | scrollWidth = largeur à 390, 768, 1280, 1440 et 390 → 800 → 390 |
