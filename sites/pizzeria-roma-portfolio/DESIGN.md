# DESIGN — Pizzeria Roma (variante portfolio, gabarit « Guinguette »)

## Choix du gabarit
Matrice sur 5 (adéquation positionnement · ambiance · matière disponible · type de carte · réservation · signature), lue sur les FICHE.md ; les gabarits non cités sont hors sujet (gastronomique, éditorial, bar, scène).

| Gabarit | Pos. | Amb. | Matière | Carte | Résa | Signature | Total /30 | Remarque |
|---|---|---|---|---|---|---|---|---|
| forno | 5 | 4 | 3 | 4 | 3 | 4 | 23 | Le plus naturel pour une pizzeria, mais déjà donné à dolce-vita-wepion (UTILISATION.md) |
| guinguette | 4 | 4 | 3 | 4 | 4 | 4 | 23 | « pizzeria de quartier », famille, joyeux ; carte longue en liste ; aucune réservation exigée |
| affiche | 3 | 3 | 3 | 3 | 3 | 3 | 18 | Déjà donné (makimono, incorrect) |
| cahier | 2 | 3 | 2 | 2 | 3 | 2 | 14 | Suppose des fournisseurs et une carte qui change |
| collage | 2 | 3 | 3 | 3 | 2 | 2 | 15 | Suppose plusieurs vies (scène, brunch) |
| journee | 2 | 3 | 2 | 3 | 3 | 3 | 16 | Six moments du jour : trop de matière inventée |
| velours, encre, ardoise, braise, nocturne, maree, quatre-mains, verger, comptoir | 1 à 3 | 1 à 3 | | | | | < 18 | Gastronomie, brasserie, grill ou bar |

**Décision** : guinguette. Forno et guinguette sont à égalité ; règle du prompt (§ 1.2) : retenir celui qui n'a pas encore servi. La signature « La table » (tirages déplaçables) a un sens pour une maison de famille dont les photos sont des plats, un comptoir, une salle et des camionnettes. `gabarits/UTILISATION.md` à mettre à jour par la session mère (gabarits/ protégé) : `guinguette | pizzeria-roma`.

## Concept Card
- **Idée** : le site est la table de Roma. On y pose, on y attrape, on y déplace : objets au trait (part de pizza, Colisée, verre, fourchette, bouteille, feuille de basilic), tirages à cadre blanc, cartes inclinées de la livraison.
- **Métaphore** : la nappe de la pizzeria. **Émotion** : « Buon appetito ! », la pizza qui arrive, sur place, à emporter ou chez vous.
- **Verbe de motion** : rebondit (hero et boutons seulement), comme le gabarit.
- **Signature conservée** : « La table de Roma », 10 tirages réels et 3 objets saisissables ; rail scroll-snap en mobile.
- **Test de généricité** : on attrape une part de pizza et le Colisée du logo ; le mot « Livré » sort du flou pendant que les zones de livraison glissent.

## Système (changements par rapport au gabarit)
- **Palette** : lin `#EFE8DA` ; « corail » devient l'orange Roma `#F26A2E` (le site actuel est noir et orange ; encre dessus 5,6:1), encre de texte `#C2410C` pour les grands corps ; « canard » devient le vert basilic `#2F5D3A` (lin dessus 6:1). Les NOMS de variables restent ceux du gabarit (contrat du moteur). Paille et encre inchangés.
- **Typo** : Zodiak + Satoshi conservées (le logo Roma n'a pas d'écriture propre à reprendre).
- **Objets** : `parasol` → `colisee` (arches du logo), `frites` → `part`, `citron` → `basilic` ; verre, fourchette, bouteille conservés.
- **Favicon** : Colisée au trait orange sur noir. OG image : encore celle du gabarit, à refaire (phase 2).

## Sections
- **Conservées** : hero, la maison, la table (signature), le menu (aperçu), manifeste, horaires, pied de page « Buon appetito ! ».
- **Transformées** : avis → « Livré » (mêmes cartes inclinées, mot géant flou → net) car aucun avis verbatim au dossier : zones et seuils de gratuité du site actuel ; menu → `CarteListe` (deux prix 33 cm / maxi 50 cm, badge nouveauté) ; histoire → la maison (faits du dossier, valeurs en 4 cartes à la place de l'équipe) ; emporter → `/livraison/` (faits réels, plus de page d'exemple) ; réservation → contact (téléphone et formulaire du site actuel, pas de faux formulaire).
- **Retirées** : terrasse et privatisation (aucune donnée), équipe (inconnue), formules (aucune), carte d'exemple, avis d'exemple, formulaire de démonstration.
- **Ajoutées** : composant `CarteListe.astro`, page livraison.
- **Pages** : accueil, carte, la maison, livraison, contact, 404.

## Taux d'adéquation estimé (phase 1) : 72 %
Raisons : (1) toutes les données (94 plats, horaires, zones de livraison) sont réelles ; (2) le ton joyeux et familial colle à une pizzeria de quartier ; (3) la livraison, première activité de la maison, a sa section. Limites : photos peu nombreuses et de qualité moyenne (pas de four, pas de façade), objets dessinés à vérifier, aucun avis, aucune équipe, OG à refaire.
