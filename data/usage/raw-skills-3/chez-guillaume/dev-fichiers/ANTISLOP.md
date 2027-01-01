# Anti-slop · chez-guillaume · raw-skills (01/01/2027)
## Mesure Impeccable 4.13.20 (--no-config, dist/)
| | total | slop | quality | défauts distincts |
|---|---|---|---|---|
| avant | 66 | 64 | 2 | 5 |
| après | 66 | 64 | 2 | 5 |
Les 5 signalements restants sont gardés (voir plus bas) ; les changements portent sur des tells que le détecteur ne voit pas.

## Texte (15 réécritures)
- Accueil : « avant la première vanne » → « Trois plats au menu de la cheffe » ; « pas un strapontin » → « Votre table vient avec le ticket » (redite retirée du paragraphe) ; chute « le micro attend » retirée.
- Carte : « Cinq prix, pas une surprise » → « Les formules et leurs prix » ; « Le brunch du dimanche, avant le stand-up » ; « Au bar » ; « Réservez votre spectacle du soir ».
- Maison : chapeau sans formule à deux-points ; « En cuisine » ; « Les prochains spectacles ».
- Infos : « Par téléphone » ; « Horaires » ; « Réserver ». 404 : chapeau factuel (le h1 « Ce sketch n’existe pas » reste, voix du lieu).

## UI et qualité
- Lueur rouille au survol du CTA retirée (DESIGN.md : pas d'ombres portées).
- Numéro géant au survol : rotation et halo remplacés par un changement de teinte (2 propriétés conservées).
- Interligne de « supplément » (accueil) porté de 1 à 1,4.
- Faux contenu : rien trouvé. Flèches déjà en SVG, pas de capitales espacées ni de boucle infinie.

## Gardé
- dark-glow (#ffd79a) : projecteurs allumés de la Rampe, signature déclarée.
- cream-palette : mur `wall`, palette protégée. repeating-stripes : velours du Rideau, signature.
- tight-leading 1,00 : titres manuscrits display (interligne 0,9–1 prévu au DESIGN.md).
- cramped-padding plan__carte : arcs volontairement bord à bord, libellé en position absolue.
- Pastilles du buffet (liste réelle de produits) et middot de la ligne de base : identité plutôt que tell.

## Contrôle
Build OK ; captures 1440 et 390 (accueil, carte, infos) reconnaissables ; aucun débordement horizontal sur les 5 pages. Faits inchangés.
Hors périmètre, restent ouverts dans REVUE-2.md : N1 (condition de réservation du brunch), N2 (titre d'accueil sur la photo), N3, N4, N6 à N8.
