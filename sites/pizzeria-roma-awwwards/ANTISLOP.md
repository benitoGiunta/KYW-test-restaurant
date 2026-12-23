# Anti-slop : pizzeria-roma awwwards (23/12/2026)

## Impeccable 4.13.20
- Avant : 7 signalements (5 slop, 2 quality), 3 distincts.
- Après : 6 signalements (5 slop, 1 quality), 2 distincts.

## Changements
- Texte : slogans et chutes à deux-points réécrits (accueil, réservation, 404, carte, histoire).
- UI : libellés (h3, colonnes de prix, badge « Nouveau ») en casse de phrase ; « Namur » du pied dans la couleur du titre.
- Qualité : `--t-xs` 12 → 13 px ; titres de colonnes du pied en paragraphes (saut h1 → h3 sur la 404 supprimé).
- Faux contenu : aucun.

## Gardés
- `cream-palette` (5) : fond « blanc de carrosserie » #ECEBE6, palette protégée (DESIGN.md).
- `tight-leading` 0,92 (1) : phrase d'accueil composée en display, interligne du système.
- « Pizzeria » en capitales espacées : fait partie du h1 (DESIGN.md).
- Camionnette en orbite (boucle, sans bouton pause) : signature déclarée, immobile en mouvement réduit.

## Faits corrigés
- Méta-description : « gratuite dès 2 plats dans seize quartiers » → « dès 2 ou 3 plats » (donnees.json, livraison : 12 + 4).
- Carte : « trois pâtes fraîches farcies » → « trois recettes de pâtes fraîches » (le strozzapreti n'est pas farci d'après sa description dans carte.json ;
  donnees.json > specialites le range pourtant parmi les farcies : à vérifier auprès du restaurant).
