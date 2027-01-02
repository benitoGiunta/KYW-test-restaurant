# Anti-slop · la-cittadella · raw-skills (02/01/2027)

## Mesure Impeccable 4.13.20 (`--no-config`, dist/)
| | total | slop | quality | distincts |
|---|---|---|---|---|
| avant | 59 | 13 | 46 | 16 |
| après | 18 | 13 | 5 | 14 |

## Texte
- Carte : h2 « La pizza de Namur, et trois autres à connaître » → « La Namuroise et trois autres plats » (les trois autres ne sont pas toutes des pizzas) ; « Toute la carte, rubrique par rubrique » → « Toute la carte » ; question « Votre choix est fait ? » → « À emporter ou en livraison » ; phrase de livraison reformulée ; surtitre « La recette au nom de la ville » retiré.
- La maison : chapô « pizzeria de quartier : on y vient… » (formule, deux-points, qualificatif non sourcé) → phrase directe.
- Infos : h1 triade « Venir, commander, se faire livrer » → « Adresse, horaires et livraison » (og/infos.jpg recomposée) ; h2 « Midi et soir, sauf le mercredi » → « Fermé le mercredi, soir seulement le samedi » (le titre omettait le samedi midi ; source : donnees.json `horaires`).
- Méta-descriptions accueil et carte sans deux-points ; statut du code : « au moment de payer » (procédure non sourcée) → « dans votre commande en ligne ».

## UI et qualité
- `tight-leading` 41 → 0 : boutons et tranche à 1,3, citation à 1,3.
- Contrôle Playwright (mouvement réduit, 5 pages, 1440 et 390, puis 800/390/320) : 0 débordement, 0 erreur console. Aucun glyphe Unicode, aucune boucle infinie en CSS.

## Signalements gardés
- `italic-serif-display` (11) : Bodoni Moda italique déclarée au DESIGN.md.
- `cramped-padding` (5) : tranche de la boîte, texte volontairement à fond perdu (signature).
- `kicker-above-heading` (2, « Erreur 404 », « Livraison ») : composant Onglet (drapeau et capitales espacées comme « PIZZERIA »), signature déclarée. Les capitales espacées des libellés restent pour la même raison.
- Citation du pizzaïolo (« passionné », « véritables », « unique ») : voix du client, entre guillemets, gardée.

## À signaler au client
- Noms de la carte repris tels quels (« Arabiata », « Quattro fromaggi », « Tricoloré »). Les limites de la revue 3 (photos, cadrages F2-1 et F2-2) ne relèvent pas de cette passe.
