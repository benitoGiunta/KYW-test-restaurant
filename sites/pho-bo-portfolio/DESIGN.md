# DESIGN Phở Bo (portfolio) : gabarit « Affiche »

## Choix du gabarit (matrice /5, lue sur les FICHE.md ; apercu.png non regardés, sobriété)
| Gabarit | Positionnement | Ambiance | Contenu dispo | Carte | Réservation | Signature | Total |
| --- | --- | --- | --- | --- | --- | --- | --- |
| affiche | 5 (street food) | 5 | 4 (plats détourés, pas de salle) | 4 (carte longue en bento) | 3 (commande en ligne) | 5 (empile 5 plats) | 26 |
| forno | 3 | 3 | 3 | 4 | 3 | 3 | 19 |
| comptoir | 2 (sobre, menu court) | 2 | 3 | 2 | 2 | 3 | 14 |
| guinguette | 3 (familial, terrasse) | 2 | 2 | 3 | 2 | 3 | 15 |
| encre | 3 | 3 | 2 | 3 | 2 | 3 | 16 |
Décision : **affiche** (street food, aplats francs, plats détourés posés sur aplat, carte longue en bento, horaires en titre).
Déjà utilisé une fois (makimono) ; pas de conflit de contenu. `gabarits/UTILISATION.md` non modifié (gabarits/ protégé) : à ajouter par la session mère (affiche : pho-bo).

## Direction artistique
- Rouge cerise `#c8102e` (logo et titres du site actuel) à la place du rouge gabarit ; jaune, vert, crème, encre inchangés. Archivo extra-large conservée.
- Photos : 20 plats et visuels de catégorie détourés (transparence) en WebP 1200 px max, posés sur aplats ou ombre dure encre.
- Logo (png, blanc) copié dans `public/` ; OG image : logo blanc sur rouge ; favicon « P ».

## Sections
Conservées : hero rouge (nom contour + plein), définition (phở, factuelle), « Ça s'empile » (vert), carte bento, horaires (jaune), à emporter en trois gestes, galerie inclinée, visite (plan schématique), pied de page.
Retirées : équipe, avis, coulisses, formules et menu du jour, formulaire de réservation, étapes « sur place » (aucune donnée, restaurant 100 % à emporter).
Ajoutées : « On paie comment ? » (paiements réels), pastilles de paiement, photo dans les cartes bento.
Pages : `/`, `/carte/`, `/a-emporter/`, `/commander/` (ex-réservation), `/la-maison/` (ex-« Deux potes »), `/404`.

## Composants modifiés
- `Plat.astro` : 5 `<img data-couche>` détourées (phở, bobun, loc-lac, curry rouge, rice paper rolls) à la place du SVG dessiné ; le driver « empile » est inchangé.
- `Bento.astro` : photo optionnelle (`photo` dans le plat).
- Données : `src/data/site.ts` + `src/data/carte.json` (40 articles tirés de donnees.json par script, codes S1…, végé/épicé en badges).

## Adéquation estimée : 80 %
1. Street food joyeuse, prix lisibles, carte longue : le bento et les horaires en titre collent au site actuel.
2. Plats détourés : exactement le matériau du gabarit (plats sur aplats).
3. Rouge cerise du logo conservé.
Limites : aucune photo de salle ni d'équipe ; photos de 600 px (flou en grand) ; histoire absente (texte illustratif) ; plan de visite schématique.
