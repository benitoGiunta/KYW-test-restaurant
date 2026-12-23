# Anti-slop : o-poke, legacy (23/12/2026)

Impeccable 4.13.20 sur dist/o-poke/legacy : avant 11 signalements (6 slop, 2 défauts distincts), après 5 (0 slop, 1 distinct).

## DA protégée (inchangée)
Vert forêt, blanc chaud, pêche ; Gabarito 800 et Manrope ; hero Index, prix en grands chiffres, pied « statement ».

## Changements
- Texte : titre de l'index, description et lien de la page Avis, mentions « site d'origine », crédit photo.
- UI : liseré gauche de 4 px retiré sur le jour courant (fond et pastille « Aujourd'hui » conservés).
- Fait : la date « 8 juin 2026 » devient « 2026 » (source site-actuel/pg-review.html : « 8 jui 2026 », juin ou juillet).

## Gardés
- `tight-leading` (5, un défaut) : phrase de pied `.close__statement`, titre display (interligne 1,05).
- « Kyw footer » en 12 px : `packages/kyw-footer`, hors périmètre.

## À vérifier avec le restaurant
- Téléphone +32 493 99 85 99 : tiré de restaurants.json, absent du site d'origine.
- « Arizona original » 50 cl à 3,90 € et à 3,80 € : les deux prix figurent dans donnees.json.
- « Aïoli (nouveau) » dans la source : le site n'affiche pas « nouveau ».
- « Nems végétarien au filet de riz » : libellé de la source, gardé.
- Jours fériés : la pastille « Aujourd'hui » suit les horaires hebdomadaires (25/12 et 01/01 compris).
