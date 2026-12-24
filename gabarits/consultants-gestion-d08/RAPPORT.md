# RAPPORT · consultants-gestion d08

Concept : la lettre de mission commence par une phrase ; le visiteur la complète et le besoin choisi fait apparaître la
réponse du cabinet.

## Contrôle (phase 3, `qa/controle-build.json`)
0 FAIL, 2 WARN sur 15 pages ; captures sans erreur.
- `contraste` /expertises/ 1440 : faux positif, la boîte du texte passe sous l'en-tête collant outremer pendant la
  mesure ; le texte #121E78 est en réalité sur bande claire.
- `phrases-copiees-accueil` /etudes-de-cas/ (3) : titres d'opérations, donnée factuelle listée aux deux endroits.

## Corrections de la phase 3
- 1280×800 : le bouton d'envoi était sous l'écran à l'arrivée (bas à 842 px) ; phrase resserrée sur les écrans de
  1200 px et plus et 860 px de haut au plus (bas à 714 px). 1440×900 : 806 px ; 1024×768 : 597 px ; 360×740 : 728 px.
- 404 à 360 : virgule rejetée en début de ligne ; lien et ponctuation soudés.

## Leçons structurelles
Un héros-formulaire se mesure à 1280×800 : ni les captures (1440×900) ni `controle-gabarit` ne voient le bouton sous
l'écran.
