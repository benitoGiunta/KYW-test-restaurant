# Anti-slop : grill-des-amis, raw-skills (01/01/2027)
Impeccable 4.13.20 sur dist/ : **avant** 10 signalements (8 slop, 2 quality, 9 distincts) ; **après** 0.

## Texte (9 réécritures)
- Carte : h1 « Du couteau à la braise » → « Viandes maturées et grillades » ; méta « propositions » → « lignes ».
- Accueil : « Les grosses pièces arrivent brutes, elles repartent taillées » → « Découpe et maturation sur place » ; appel → « Réserver pour midi ou pour le soir ».
- Maison : chapô sans deux-points ; « Elle signe la maison » précisé ; « Venez goûter le travail du couteau » → « Réserver chez Elise et Gaëtan ».
- Infos : « La porte au numéro 10 » → « Itinéraire » ; « Voir l’itinéraire » → « Ouvrir dans Google Maps » ; « Votre table à Namur » → « Réserver rue Saint-Joseph ».

## UI et qualité
- 8 surtitres (kickers) retirés ; le losange filaire du « cartouche » reste seul au-dessus des titres (composant du DESIGN.md conservé).
- Capitales espacées retirées des libellés (horaires/adresse, champ de recherche, « par personne », légende de salle).
- Frise : « 01 » → « 1. » (vraie séquence). Échiquier : interligne 1,25 → 1,35.
- Champ de recherche : contour de focus net à la place du halo. Cibles 44 px : logo, navigation, bouton d’en-tête, liens de pied, index de la carte.
- Double espace corrigé dans « ± 250 g » (site.ts).
- Faux contenu : rien à retirer. Aucun fait modifié.

## Gardé
- Capitales Oswald des titres, boutons et navigation : voix « Affiche » du DESIGN.md.
- « G · S » du héros, « et feu de bois » en or, losanges, pointes, mouvement : signatures déclarées.
- « De la pièce brute à l’assiette » (parcours réel en 4 étapes) ; 404 « Cette pièce n’est pas à la carte » (voix du lieu).

## Contrôles
Rebuild OK ; 5 pages : 390→800→390, 768, 1280 sans débordement, aucun texte < 13 px, aucune erreur JS ; captures 1440 et 390.
DESIGN.md décrit encore le cartouche comme « fond de titre » avec surtitre : le texte du surtitre n’existe plus.
