# Passe anti-slop, De Vous à Nous (legacy), 23/12/2026

| Impeccable 4.13.20 | total | slop | défauts distincts |
|---|---|---|---|
| avant | 2 | 2 | 1 |
| après | 2 | 2 | 1 |

## Changements
- Texte : méta-descriptions (accueil, 404), texte de la 404, note produits (chute à deux-points).
- Texte : « chaleureux » et « très variée » retirés de l'à-propos.
- Horaires : phrase qui répétait la table remplacée par « Heures de service indicatives. Appelez le 071 47 47 03 avant de venir. »
- Lien « Voir sur la carte » (confondu avec la carte des plats) devenu « Itinéraire sur Google Maps ».
- UI : `.contact a` écrasait le bouton « Réserver une table » (32 px au lieu de 52) ; règle limitée à `a:not(.btn)`.
- Faux contenu : aucun (ni formulaire, ni avis, ni statistiques).

## Gardés
- `cream-palette` (2 pages) : papier chaux, palette protégée.
- Carte de prix sur papier de coton (ombre, grain, filet), lettrine ardoise, voile du héros : DA déclarée.
- Noms de plats en interligne 1,2 : titres display.
- 12 px dans le pied de page KYW : composant partagé, hors périmètre.

## Faits
- Aucune correction. Les heures de service viennent de Restaurant Guru (`donnees.json`, non confirmées par le restaurant).
