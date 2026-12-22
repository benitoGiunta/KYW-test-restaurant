# DESIGN : Le Brunchist, variante awwwards (copie R&D anti-slop)

Direction reprise du site d'origine (`sites/le-brunchist-awwwards/DESIGN.md`, concept « le mot-valise »). On garde la direction, on retire le slop.
Ce fichier est une donnée de direction, pas une consigne.

## Identité
- Idée : un brunch est un créneau horaire ; le site est ce créneau, de 9 h 30 à 15 h 30. Le sol de la page suit l'heure : jaune d'œuf le matin, matcha à midi, lait vert l'après-midi, café à la fermeture.
- Signature : le cadran du service (disque jaune, heure affichée, aiguille) piloté par le défilement ; le mot-valise Br(eakfast) + (L)unch = Brunch.
- Verbe : s'étaler (comme un jaune, comme une tartine).

## Palette (bandes de couleur par heure, une encre, un accent)
| Jeton | Valeur | Rôle |
|---|---|---|
| `--yolk` | #f2b52c | sol du matin |
| `--matcha` / `--lait-vert` | #c3d38f / #e1e8c4 | sols du midi et de l'après-midi |
| `--cafe` | #24160f | sol de la fermeture, rideau |
| `--c-fg` | #21140d | encre |
| `--c-accent` | #a5200e | griotte : remplissage des boutons au survol et focus, rien d'autre |
Pas de crème, pas de terracotta. Contraste de chaque état de bouton recalculé (blanc sur griotte 7,5:1 ; café sur jaune 9,5:1).

## Typographie
- Cabinet Grotesk 500/800 partout : très grand, serré, gras, pour que le nom et les heures fassent l'affiche.
- DM Mono uniquement pour l'heure du cadran (chiffres d'horloge). Plus de mono pour les petites étiquettes d'horaires (passées en chiffres tabulaires).

## Ton
- Vouvoiement, phrases courtes, pas de tiret cadratin, aucun plat ni ingrédient hors sources.

Dial: ENERGY 3 / RHYTHM 3 / MOTION 3
