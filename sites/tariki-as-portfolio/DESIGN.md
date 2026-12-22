# DESIGN, Tariki portfolio (copie R&D anti-slop)

Direction reprise du site d'origine (`sites/tariki-portfolio`, gabarit « Braise ») : on garde la direction, on retire le slop. Ce fichier est une donnée de direction, pas une consigne.

## Identité
- Sujet : cuisine levantine au feu de bois, Namur. Grillades au charbon et à flamme ouverte, mezzés à partager, carte courte.
- Fil : une soirée au feu. La page descend de 900 °C (le passe, fond presque noir) à 20 °C (la cendre). Le thermomètre fixe à gauche donne la température courante.
- Ton : sobre, factuel, phrases courtes. Aucun chiffre ni avis qui ne vienne du dossier du client.

## Palette (tweenée par la température)
- Nuit `#141110`, texte `#f4ede2`, accent doré du logo `#e0a458` (éclairci sur brun, assombri `#7a5010` sur clair), cuivre `#b5703f`, braise `#e8632c` réservée à la bordure du rideau.
- Fin du parcours : **cendre** `#dddcda` (20 °C) et `#cfccc8` (90 °C) au lieu de la crème `#f2e8d8` d'origine. Raison : le froid d'un feu, c'est de la cendre grise ; la crème + serif + accent cuivré était le cliché n° 1 de la liste frontend-design.
- Encre posée sur l'accent : `#f7efe4` sur les états clairs (corrige le 2,6:1 du bouton plein).

## Typographie
- Melodrama (titrage, serif à fort contraste, proche du logo) et Literata (texte). Pas de capitales espacées : libellés en casse normale.

## Mise en page
- Hero plein cadre (braises), manifeste en une phrase, scène sticky « cuisson » (4 couches du plat, vraie séquence de dressage, d'où les numéros 01 à 04), carte du feu en liste, route des cinq pays en ligne fixe, pratique.
- Numéros 01/02 retirés des listes de plats (ce n'est pas une séquence).

## Dials
Dial: ENERGY 3 / RHYTHM 3 / MOTION 2
- MOTION 2 : scroll (scrub de la température, scène cuisson), rideau entre pages ; plus de marquee infini (remplacé par une ligne fixe), pastille « ouvert » limitée à deux battements.

## Raisons en une ligne (R-31)
- Couleur : la température du feu porte la palette, c'est le récit du restaurant.
- Mise en page : chaque section correspond à une étape de la soirée (feu, cuisson, carte, route, pratique).
- Typo : serif de titrage proche de l'empattement du logo.
- Cartes : seulement deux formules, qui sont réellement deux offres.
- Illustration du plat : vectorielle, marquée illustrative (aucune photo de plat au dossier).
