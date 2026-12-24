# ANTISLOP · goisse-lamal portfolio (24/12/2026)

## Mesures Impeccable 4.13.20 (dist)
| | total | slop | qualité | défauts distincts |
|---|---|---|---|---|
| avant | 13 | 0 | 13 | 1 (`tight-leading` 1,25) |
| après | 0 | 0 | 0 | 0 |

## Changements
- Texte : répétition de « Le cabinet est axé sur la ruralité » sur la page Droit rural ; « association en 2005 » entre parenthèses intégré à la phrase (avocats) ; 404 « Cette pièce manque à la pile » / « Revenir à la pile » (vocabulaire interne) devenus « Cette page est introuvable » / « Revenir à l'accueil ».
- UI : surtitre « Matière 01 » retiré au-dessus du h1 des 7 pages matière.
- Qualité : interlignage 1,3 (liens voisins, bandes d'avocats, vignettes) ; étiquettes de matières à 44 px ; champs du formulaire à 17 px.
- Faux contenu : aucun trouvé.

## Mouvement de repos
Aucune boucle (`repeat: -1`, `wrap`, `setInterval`). `gsap.ticker` sert à Lenis (défilement) et au loader du moteur. Sanglier joué une fois, fini vers 4,4 s.

## Gardé
- Compteur « 01 / 07 » de la pile et numéros de l'index : repères de la signature « Panneaux empilés ».
- Ombres des panneaux et bords empilés : concept. Palette, polices, mise en page inchangées.
- Phrases du cabinet (« La part du conseil… », « Le procès pénal peut aboutir… », « Le cabinet est axé sur la ruralité : … ») : voix du client.

## Contrôles
Build OK ; contrôle métier sans ALERTE (les 3 lignes § 9 sont « experts / expertise » de la procédure) ; captures 1440 et 390 (accueil, matière, avocats, 404) sans débordement ni erreur.
