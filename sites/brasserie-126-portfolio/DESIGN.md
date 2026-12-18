# DESIGN — Brasserie 126 · variante portfolio (gabarit Guinguette)

## Choix du gabarit
Matrice (sur 5) : positionnement / ambiance / matière disponible / type de carte / réservation / signature.

| Gabarit | Posit. | Ambiance | Matière | Carte | Résa | Signature | Total |
|---|---|---|---|---|---|---|---|
| guinguette | 5 | 5 | 3 | 4 | 4 | 4 | 25 |
| braise (grillades) | 4 | 2 (salle sombre, feu) | 2 | 3 | 3 | 3 | 17 |
| collage (lieu à plusieurs vies : scène, bar) | 3 | 4 | 2 | 3 | 3 | 4 | 19 |
| comptoir / nocturne | 3 | 3 | 2 | 3 | 3 | 3 | 17 |
| journee | 3 | 3 | 1 (un seul « moment » prouvé) | 3 | 3 | 3 | 16 |

Décision : **guinguette**. Brasserie familiale, grande terrasse privative, grillades, chalet convivial (STUDIO126,
KARAOKE126) : c'est la cible exacte de la fiche. Il n'a encore servi à aucun restaurant (`gabarits/UTILISATION.md`
est protégé en phase test : à mettre à jour par la session mère, ligne « guinguette | brasserie-126 »). Contre-poids :
une seule photo client (851 x 315), donc la « table » à tirages est nourrie de photos libres marquées.

## Sections
- Conservées : marquee d'état (ouvert / fermé calculé), hero poster à objets saisissables, la maison, la table
  (signature, 10 tirages au lieu de 12), menu en carte blanche, avis (cartes d'exemple), manifeste corail, horaires,
  pied de page finale. Pages : accueil, carte, la maison, terrasse, réservation, 404.
- Retirées : page « À emporter » (service inconnu), formulaire de réservation de démonstration (réservation par
  téléphone seulement), privatisation du samedi (propre au restaurant de référence), formules/menu unique (inconnus),
  avis réel (aucun extrait daté et sourcé), équipe de 4 (réduite à Del et Geo, sans portrait).
- Ajoutées : page « Terrasse et chalet » (faits du site actuel : terrasse privative, chalet, STUDIO126 le vendredi et
  le samedi, KARAOKE126 une à deux fois par mois), crédits des photos libres (page la maison, `#credits`).
- Composants créés : aucun ; contenu 100 % dans `src/data/site.ts`.

## Art direction
- Palette et typo du gabarit conservées : lin, corail (proche du rose du site actuel), bleu canard, paille ; Zodiak
  (titres) et Satoshi (texte). Pas de logo connu : favicon « 126 » monogramme corail, image OG générée.
- Hero : « Chez Del / et Geo » (formule du site actuel), baseline réelle « brasserie française et méditerranéenne ».
- Les 6 objets au trait (parasol, verre, frites, fourchette, bouteille, citron) conviennent à une brasserie de terrasse.
- Copy : vouvoiement, français, pas de tiret cadratin ; tout chiffre ou détail non prouvé est marqué (« exemple »,
  « illustratif », « photo libre », astérisque).

## Adéquation estimée (phase 1) : 70 %
1. Le ton convivial, la terrasse et le chalet correspondent aux signes réels du restaurant.
2. Les faits disponibles (horaires, adresse, téléphone, spécialité grillades, cuisine ouverte) sont tous repris.
3. La structure honnête (carte d'exemple marquée, pas de réservation en ligne inventée) évite les inventions.
Limites : une seule photo exploitable (flou à l'agrandissement), carte et prix inconnus, aucun avis cité, GPS inconnu
(lien itinéraire par adresse), activité à confirmer (faillite de la SRL ouverte le 06/03/2026, cf. dossier.md).
