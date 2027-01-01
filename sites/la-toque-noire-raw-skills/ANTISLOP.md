# ANTISLOP · la-toque-noire · raw-skills (01/01/2027)

## Mesure Impeccable 4.13.20
| | Total | Slop | Défauts distincts |
|---|---|---|---|
| Avant | 23 | 22 | 15 |
| Après | 22 | 22 | 14 |

## Texte (src/pages)
- Titres-formules remplacés par des titres factuels : « de l'antipasto à la grappa », « Cinq midis, six soirs… », « Par téléphone pour la table, en ligne pour l'emporter », « Une table à Temploux, ou la tagliata chez vous », « À la minute, fait maison, du sud », « Six messages laissés après le repas ».
- Liserés imagés : « Ce qu'en disent les tables » devient « Notes et messages », « Le carnet des tables » devient « Avis de clients » ; deux liserés ajustés pour ne pas répéter leur titre.
- « Une envie, un ingrédient » devient « Filtrer par ingrédient » (casse de phrase).
- Méta de La maison : retrait de « née de l'amour » (la citation du client reste dans la page, entre guillemets).

## UI et qualité
- Casse de phrase : en-têtes du tableau d'horaires, libellés du plan, titre du filtre.
- Interligne 1,3 : citation d'avis, boutons, liserés sur deux lignes.
- Cibles 44 px : navigation d'en-tête et de pied.
- Libellés du plan agrandis au téléphone (8 px et 12 px rendus auparavant).
- Survol du numéro de téléphone : plus de changement d'interlettrage.
- Contrôle 390, 768, 1280, 1440 px sur les 5 pages : aucun débordement, texte < 13 px, cible < 44 px ou interligne serré (hors titres) relevé par le script.

## Signalements gardés
- `kicker-above-heading` et capitales espacées des liserés : signature déclarée (DESIGN.md, « Liseré », tirée du mot RISTORANTE du logo).
- `cream-palette` : palette protégée (#F6F2EA).
- `repeating-stripes-gradient` : « Plissé », matière de la toque, déclarée.
- Halo crème du h1 d'accueil : sépare le titre de la toque, gardé. Animations d'entrée de la toque : une seule fois, coupées en mouvement réduit.
- « Cette assiette n'est pas à la carte » (404) : gardé, voix du site.

## Faits et faux contenu
- Aucun fait ajouté ni retiré ; aucune fausse section trouvée (notes et avis non revérifiés dans cette passe au-delà de leur origine `donnees.json`).
