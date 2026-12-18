# DESIGN : Sabai Sabai (variante portfolio, gabarit Ardoise)

## Choix du gabarit
Matrice (sur 5) : adéquation positionnement / ambiance / richesse contenu / type de carte / réservation / signature.

| Gabarit | Pos. | Amb. | Contenu | Carte | Résa | Signature | Total |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ardoise | 4 | 4 | 5 | 5 | 4 | 4 | 26 |
| encre | 5 | 3 | 2 (12 plats max) | 1 | 3 | 3 | 17 |
| nocturne | 2 | 3 | 3 | 2 | 3 | 3 | 16 |
| braise | 3 | 3 | 3 | 3 | 3 | 3 | 18 |
| affiche | 3 | 3 | 3 | 3 | 3 | 3 | 18 |
| maree, velours, journee, guinguette, collage, cahier, forno, comptoir, verger, quatre-mains | 1 à 3 | 1 à 3 | 2 à 3 | 1 à 3 | | | < 18 |

Décision : **Ardoise**. La carte est la matière (≈ 100 lignes, 15 catégories, prix réels) et c'est la première chose qu'on veut lire ;
le fond ardoise sombre prolonge le site du groupe (ardoise bleu nuit) et les 18 photos de studio sur ardoise noire. Encre (plus asiatique)
est écarté : son rouleau plafonne à 12 plats. Ardoise a déjà servi 3 fois (le-royal, partage, le-felicien) ; aucun gabarit non utilisé ne
convient à une carte de 100 lignes. Base de code : `sites/le-felicien-portfolio` (ardoise déjà corrigée), pas le gabarit brut.

## Sections
- Conservées : accueil-ardoise (nom en deux lignes, widget jour, onglets sticky, lignes plat / prix avec aperçu 4:5 au survol),
  formules, horaires et accès, la maison, page carte, page réservation, 404, barre d'état marquee, barre basse fixe.
- Adaptées : onglets MIDI/SOIR/BAR devenus ENTRÉES / PLATS / DESSERTS (par défaut Plats) ; widget « suggestion du jour » devenu lunch
  du jour (même ligne réelle les 7 jours) ; page « salle » devenue « Les plats » (galerie de 17 photos de l'enseigne) ; tableau d'horaires
  à une colonne (12h00 à 22h30 en continu) ; formules = Lunch 20 €, Curry Découverte, menu enfant ; « événements » devenu « Sur place, à emporter, livré ».
- Retirées : premier étage / banquets, suggestions de la semaine, bar (carte des boissons non reprise au dossier), équipe de direction,
  avis (aucun au dossier), carte d'automne.
- Ajoutées : `src/data/carte.json` (tiré de donnees.json par script, 15 catégories, 16 aperçus 4:5 recadrés par sharp).

## Direction artistique
Tokens : fond #16202b (ardoise bleu nuit du site du groupe), craie #f4f1ea, accent orange piment #f0a43a (survol, onglet actif, trait),
clair #f3eee4 pour réservation et plats. Typographie du gabarit conservée (Cabinet Grotesk 800, Schibsted Grotesk). Pas de logo
téléchargé : marque en texte, favicon « SS » orange sur ardoise. OG image : Pad Thai recadré 1200×630.

## Adéquation estimée : 80 %
1. La carte complète et réelle, lisible d'un coup d'œil, au centre de l'accueil.
2. L'ambiance ardoise rejoint les photos de l'enseigne et le site du groupe.
3. Lunch, Curry Découverte et dim sum du chef Wong mis en avant sur de vrais faits.
Limites : aucune photo de salle ou de façade de Forest, pas d'avis ni de GPS, téléphone = numéro central de la chaîne, boissons absentes, pas de logo vectoriel.

## Hypothèses
Le restaurant maquetté est Thaï Café Forest (adresse BCE de Sabai Sabai SA), nom affiché « Sabai Sabai » comme dans restaurants.json.
