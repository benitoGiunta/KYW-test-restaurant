# Anti-slop : tariki legacy (23/12/2026)

## Mesure (Impeccable 4.13.20, dist/tariki/legacy)
- Avant : 3 signalements, 0 slop, 3 distincts.
- Après : 1 signalement, 0 slop, 1 distinct.

## Changements
- Récit : « pas seulement… Nous avons emporté » réécrit en une phrase.
- Chapitre : « Plus qu’un restaurant » retiré, phrase à deux-points réécrite, « simplement » retiré.
- Carte : « volontairement » retiré. Horaires : lien « Accéder au menu » devenu « Voir la carte ».
- UI, DA, faux contenu : rien à changer.

## Fait corrigé
- Horaires : « Du lundi au samedi, midi et soir » était faux (lundi et mardi le soir seulement).
  Source : data/restaurants/tariki/donnees.json, champ `horaires`.

## Gardés
- `cramped-padding` sur `.stop` : faux positif (au navigateur, 24 px de retrait à côté du filet ; sans filet, aucun retrait).
- Numéros 1 à 4 de la route : ordre réel du trajet, Steps déclaré dans DESIGN.md.
- Titres en capitales, `.chapitre__fin` en display 200 (interligne 1,02) : typographie de titre.
- « Cette route ne mène nulle part » (404) : concept de la route.
