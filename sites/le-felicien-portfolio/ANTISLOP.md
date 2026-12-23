# Anti-slop : Le Félicien, portfolio (23/12/2026)

## Mesures Impeccable 4.13.20
| | total | slop | quality | distincts |
|---|---|---|---|---|
| Avant | 21 | 15 | 6 | 13 |
| Après | 6 | 0 | 6 | 4 |

## Changements
- Texte : une vingtaine de passages réécrits (chutes à deux-points, « au cœur de », triades, CTA « En savoir plus » et « Contact : »).
- UI : barre d'état fixe (bandeau défilant supprimé) ; 8 kickers retirés ; libellés en casse de phrase ; flèches « → » retirées.
- Qualité : libellés et navigation à 13 px minimum ; plus de débordement à 320 px ; « Accès », « Horaires », « Adresse » balisés en titres.
- Faux contenu : aucun trouvé.

## Gardés
- `broken-image` (2) : `<img>` de l'aperçu flottant, rempli par JS au survol (faux positif).
- `cramped-padding` (4) : sections à fond pleine largeur, marge portée par `.wrap` (faux positif, vu en capture).
- Capitales des titres, onglets, navigation, boutons et barre basse : identité du gabarit Ardoise.
- Mots géants « Brasserie / Bar / Banquets », titre 404 « Effacé » : concept.

## Faits
Aucune correction (vérifiés par sondage dans donnees.json).
