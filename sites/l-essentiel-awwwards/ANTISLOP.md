# Anti-slop : L’Essentiel, variante awwwards (23/12/2026)

## Mesure Impeccable 4.13.20 (dist/l-essentiel/awwwards/)
| | total | slop | quality | distincts |
|---|---|---|---|---|
| avant | 14 | 2 | 12 | 3 |
| après | 0 | 0 | 0 | 0 |

## Changements
- Texte : « Maison de caractère… chacune avec son ambiance » retiré ; « Découvrir la maison » → « Voir les salles et les chambres » ;
  « Une table vous attend. » → « Midi et soir, du mercredi au samedi. » ; titre histoire « Une tannerie, une table. » → « La maison » ;
  méta-description 404 réécrite ; « Construit avec Astro, GSAP et Lenis » retiré du pied.
- UI : libellés en capitales espacées (titres de marge, lieu du hero, réservation, 404, pied) passés en casse de phrase.
- Qualité : interlignage des noms de plats 1,2 → 1,32 ; bande « Retirés » : arrêt avant 5 s, relancée au défilement (WCAG 2.2.2).
- Faux contenu : aucun trouvé.

## Gardés (signatures DESIGN.md)
- Mots biffés (phrase épinglée, bande, 404), « Reste : la table. », « Il reste l’essentiel : ».
- Titres en marge sous filet, baseline « Dépouiller pour garder l’essentiel. » (placeholder), lieu au-dessus du nom.
- Dégradé `mask-image` sur la bande : fondu des bords, pas un dégradé de couleur.

## Faits
Aucune correction : horaires, menus et prix concordent avec data/restaurants/l-essentiel/donnees.json.

Contrôles : build OK ; captures 1440 et 390 (accueil, carte, maison, 404) sans débordement ni erreur JS.
