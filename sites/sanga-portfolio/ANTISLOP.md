# Anti-slop : sanga, portfolio (23/12/2026)

## Mesure (Impeccable 4.13.20, dist)
- Avant : 5 signalements (slop 5, quality 0), 1 défaut distinct.
- Après : 5 signalements (slop 5, quality 0), 1 défaut distinct.

## Changements
- Texte : « ambiance chaleureuse » retiré (manifeste, Maison, méta), redite « Autour du bol » supprimée, liste des ramen en phrase,
  « Découvrir la maison » → « Voir le bol et les bouillons », « À table ou chez vous » → « Passer commande »,
  « Ce qu'en disent les clients » → « Avis de clients », note et fin du Rouleau reformulées.
- UI : boutons, lien du hero, heure, légende du sceau, titres d'infos et de pied en casse de phrase ; vapeur limitée à un aller-retour de 5 s.
- Qualité : texte le plus petit porté de 12 à 13 px (`--t-xs`) ; légendes mobiles de la galerie qui étaient rognées.
- Faux contenu : aucun trouvé (avis sourcés Takeaway.com, pas de formulaire).

## Fait corrigé
- « Douze plats de la carte, du bol simple au donburi » : la bande commence par les entrées. Devient « de l'edamame au yakiniku-don »
  (ordre de `rouleau.plats`, `data/restaurants/sanga/donnees.json` pour la carte).

## Gardés
- `cream-palette` ×5 : ivoire #F6F1E6, palette protégée (DESIGN.md).
- « 02 » au-dessus du Rouleau et numéros 01-12 : chapitres numérotés et compteur déclarés au DESIGN.md (doute : « 02 » est seul, sans « 01 »).
- Sceau, titres verticaux, traits de pinceau, « Dérouler » : signatures.
