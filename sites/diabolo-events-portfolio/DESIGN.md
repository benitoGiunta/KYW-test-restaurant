# DESIGN, Diabolo Events / La Piste Mettet, variante portfolio

## Choix du gabarit
Matrice sur 5 (positionnement, ambiance, richesse du contenu, type de carte, réservation, signature), lue sur les FICHE.md.

| Gabarit | Positionnement | Ambiance | Contenu | Carte | Résa | Signature | Total |
|---|---|---|---|---|---|---|---|
| affiche | 5 (brasserie populaire, joyeux, direct) | 5 (aplats rouge/jaune, affiche, course) | 4 (carte et formules riches, 3 photos suffisent) | 5 (carte longue en bento + formules) | 4 | 5 (la pile se raconte : raclette en couches, podium) | 28 |
| guinguette | 4 | 3 (terrasse, dessiné) | 3 (12 tirages) | 4 | 3 | 2 | 19 |
| collage | 3 | 3 (multi-activités) | 3 | 4 | 3 | 3 | 19 |
| journee | 2 (7 jours, matin au soir) | 2 | 3 | 3 | 3 | 1 | 14 |
| cahier | 2 (produits, carte changeante) | 2 | 3 | 2 | 3 | 2 | 14 |

Décision : **affiche** (déjà utilisé une fois, makimono, mais l'écart est net ; les gabarits inutilisés n'ont pas la palette ni l'énergie). La palette rouge/jaune/crème/encre du gabarit est celle du site actuel de La Piste, la typo condensée type affiche aussi.

## Concept
Le site est le programme officiel du Grand Prix de la Raclette : chaque écran est une affiche collée, la table est une écurie, la soirée un classement. Verbe de motion du gabarit conservé (empilement au scroll).

## Sections
- Conservées : hero rouge, bento de carte, horaires jaune, étapes, galerie inclinée, « Venir » avec plan schématique, pied « finale ».
- Remplacées : définition du nom devient « Le règlement » (3 critères du classement) ; « Ça s'empile » devient « Ça se raclette » (pile de 5 couches redessinée : assiette, grenailles, charcuteries, fromage, dernier virage) ; « Comment ça marche » devient « Départ à 18 h » (soirée + Qualifs).
- Retirées : équipe (aucune équipe connue), avis (aucun avis prouvé), à emporter, menu du jour, histoire de chefs.
- Ajoutées : formules écurie (3), arrêt au stand (rabs), option Qualifs Sim-Area, page Entreprises (privatisation 30 à 75), page La Piste (récit, fournisseurs, Qualifs).
- Pages : accueil, carte, La Piste, inscription (`/reservation/`), entreprises, 404.

## Art direction
- Tokens : rouge #e3352b, jaune #f6c33a, crème #f4eedf, encre #15110f ; l'aplat « vert » du gabarit devient un brun asphalte #3b2418 (palette du site actuel) ; un vert `--ok` reste pour la pastille « ouvert ».
- Archivo (gabarit) : proche de la typo affiche de l'enseigne, conservée.
- Pastille d'état : calcul à l'heure du visiteur, borné à la saison (19/11/2026 au 07/02/2027), service « dès 18 h » sans heure de fin (non connue).
- Nom affiché : La Piste Mettet (enseigne publique) ; Diabolo Events cité en colophon et page La Piste.

## Adéquation estimée : 80 %
1. Palette, ton (écuries, podium, virages) et structure de carte repris tels quels du site actuel : le gabarit colle.
2. Carte complète et formules réelles avec prix, Qualifs, entreprises : aucune matière inventée.
3. Signature (pile de raclette) lisible dès l'accueil.
Limites : 3 photos seulement (galerie de 3), aucun avis ni équipe, GPS inconnu (plan schématique illustratif), lieu à Mettet et non à Namur, lien juridique Diabolo Events / La Piste à confirmer.
