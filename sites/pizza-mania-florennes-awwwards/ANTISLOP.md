# Anti-slop (23/12/2026) : Pizza Mania Florennes, awwwards

DA protégée : kraft `#e3c99b`, encre `#1c130d`, tomate ; Big Shoulders Display et Schibsted Grotesk ; l'index des 40,
le ticket de comptoir, le tampon « 40 », « Un coup de fil, et ça part. ».

## Mesures (Impeccable 4.13.20)
- Avant : 16 signalements (1 slop, 15 quality), 8 distincts.
- Après : 6 signalements (0 slop, 6 quality), 3 distincts.

## Changements
- Texte : accroche d'accueil, bloc « La Mania », page « La maison », titre de « Commander », 404, « lignes » → « pizzas » / « choix » à la carte.
- UI : surtitre « La pizza la Mania » et flèches des familles retirés ; libellés (pied, ticket, rail) en casse de phrase.
- Mouvement : la dérive de repos du tampon s'arrête après 4,5 s (le pointeur reste suivi).
- Qualité : interlignage 1,3 ; tomate des petits textes `#a82414` → `#9e2112` (AA sur kraft).

## Gardés
- `low-contrast` encre sur `#9e2112` : remplissage `::before` masqué au repos (faux positif).
- `low-contrast` tomate sur kraft et kraft sur tomate (3,4:1) : grand corps (≥ 24 px), seuil 3:1 ; DA.
  Contrôle au navigateur (accueil, carte, maison, commander ; 1440 et 390) : aucun texte sous le seuil AA au repos, aucun débordement.
- Capitales des boutons et du menu, phrase « Dix euros la Margherita. Quinze la Mania. » : voix et identité.

## Fait corrigé
- « base sauce tomate et mozzarella, comme toutes les autres » : faux, la Chicago a une base curry (`data/restaurants/pizza-mania-florennes/donnees.json`, carte).
