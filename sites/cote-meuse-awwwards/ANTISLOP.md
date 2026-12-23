# Anti-slop : Côté Meuse, awwwards (23/12/2026)

Impeccable 4.13.20 : avant 17 signalements (9 slop, 16 distincts) ; après 6 (0 slop, 6 distincts).

## Changements
- Texte : 12 passages réécrits (chutes à deux-points, triades, formules creuses, méta-descriptions, 404).
- UI : libellés en casse de phrase (plus de capitales espacées), nom de la jauge à 13 px, étiquettes « 31 décembre » et « Embarquement » (au-dessus d'un titre) retirées, citation à 1,3 d'interligne.
- Mouvement : la flottaison ne boucle plus sans fin (5 s à l'arrivée, puis seulement quand le pointeur bouge). Remplace le « repos » décrit dans DESIGN.md.
- Qualité : 404 sans fond de cale (en-tête et bouton principal invisibles), corrigé.

## Faits corrigés
- Heures « 18 h à 22 h » et « 12 h à 15 h » (illustratives) retirées de l'affichage et du JSON-LD ; donnees.json : « heures inconnues ». Restent les jours, « le soir » / « le midi » et « Heures précises communiquées par le restaurant ».

## Gardés
- 6 `low-contrast` (404, carte) : faux positifs, l'en-tête transparent est posé sur un pont sombre (vérifié à la capture) ; le détecteur le compare au fond clair du body.
- Étiquettes de pont (« Pont supérieur »…), « Erreur 404 · Cale », « Embarquez. », jauge : concept des trois ponts.
- Palette, polices, mise en page, citation du chef et « touche de modernité » (voix du client).
