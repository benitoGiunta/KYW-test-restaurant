# Anti-slop : sushi-world-namur legacy (23/12/2026)

Impeccable 4.13.20 : avant 17 signalements (4 slop, 2 distincts), après 17 (4 slop, 2 distincts). Tous gardés.

## Changements
- Tuiles des plateaux : « Plateau de la carte, catégorie Les plateaux » (×4) remplacé par le nombre de pièces (26, 44, 80, 96), lu dans `src/data/carte.json`.
- Accueil : phrase sur les accompagnements resserrée (« Gyozas et riz vinaigré figurent parmi les accompagnements »).
- « Sushi World compte plusieurs restaurants en Belgique » → « Adresses et horaires sur le site de l'enseigne » ; texte de la 404 précisé.
- Cibles : navigation desktop et logo à 44 px ; téléphone sous les horaires à 44 px en tactile.

## Fait corrigé
- « Les ingrédients et les allergènes de chaque plat sont indiqués sur la carte » était faux : 7 descriptions sur 286 citent les allergènes, 57 sont vides
  (`src/data/carte.json`, repris de `data/restaurants/sushi-world-namur/donnees.json`). Remplacé par « Allergènes : demandez-les au restaurant avant de commander ».

## Gardés
- `hard-offset-shadow` (13, ombre `5px 6px 0`) : signature du thème Sticker déclarée dans DESIGN.md (die-cut, bouton qui s'enfonce dans son ombre).
- `cream-palette` (4) : papier chaud de la palette protégée.
- « La folie des sushis », « Croquez la vie à plein sushi ! » : voix du client. Descriptions de la carte : texte du client, fautes comprises.
- Pastille « Aujourd'hui » : état réel. Liens du pied à 33-39 px à la souris (44 px en tactile).
