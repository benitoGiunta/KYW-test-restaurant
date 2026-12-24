# Anti-slop, parfums-d-asie legacy (23/12/2026)

## Mesures (Impeccable 4.13.20)
Avant : 0 signalement (0 slop, 0 distinct). Après : 0 signalement. Passe faite à la main.

## Texte
- « Les plats à retenir » devient « Les spécialités », avec la mention « Prix des plats à emporter ».
- Formulaire sans envoi annoncé avant saisie (« en préparant un e-mail ») ; bouton « Préparer l'e-mail ».
- Corps de l'e-mail : « à confirmer par le restaurant » remplacé par « Merci de me répondre pour valider la réservation. »

## Faits corrigés (source : data/restaurants/parfums-d-asie/donnees.json)
- Lunch (accueil et onglet midi) : annoncé du lundi au vendredi alors que le mardi midi est fermé sauf férié,
  et que le lunch n'est pas servi les fériés (horaires.mardi, menus « Lunch ») : lundi, mercredi, jeudi, vendredi, hors fériés.
- Pied : « mardi midi fermé » complété par « sauf jour férié » (horaires.mardi).
- Spécialités : prix de la carte sans la mention « à emporter » (site_actuel_analyse.points_faibles).

## Signalements gardés
- Titres et navigation en capitales (Sofia Sans Extra Condensed) : typographie de la DA.
- Lunch « 9 € » en chiffre géant et salle aux lanternes : signature de DESIGN.md.
- Lien « Commander en ligne » (parfumsdasie.be) : identique au site d'origine ; donnees.json cite un autre domaine « à confirmer ».
- Menus A, B, D et thaïlandais : aucune mention sur place ou à emporter ajoutée (la source ne le dit pas pour eux).
