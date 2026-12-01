# DESIGN : Brasserie Entre Nous (variante portfolio, gabarit « Guinguette »)

## Choix du gabarit
Matrice (sur 5) des gabarits plausibles pour une brasserie belge traditionnelle à carte longue, sans histoire ni photo propre.

| Gabarit | Positionnement | Ambiance | Contenu dispo | Carte longue | Réservation | Signature | Déjà utilisé | Total |
|---|---|---|---|---|---|---|---|---|
| guinguette | 5 (brasserie familiale, terrasse) | 5 | 3 (photos libres en tirages) | 5 | 4 (téléphone) | 4 (objets et tirages à attraper) | non | 26 |
| braise | 4 (viandes) | 3 (nuit, feu) | 2 (exige plats et mains) | 3 | 3 | 3 | oui | 18 |
| ardoise | 4 (brasserie, carte unique) | 3 | 3 | 4 | 3 | 3 | oui (3 fois) | 20 |
| cahier | 2 (produits locaux) | 2 | 1 (exige origines) | 2 | 3 | 2 | non | 10 |
| journee | 3 (plusieurs moments) | 3 | 2 | 3 | 3 | 3 | non | 17 |

Décision : **guinguette**, jamais attribué et le plus proche (brasserie familiale avec terrasse, carte longue, convivialité). `gabarits/UTILISATION.md` n'est pas modifié (gabarits/ protégé) : ajouter « brasserie-entre-nous » à la ligne guinguette.

## Direction artistique
- Palette du gabarit conservée, deux ajustements vers l'identité noir / rouge du site actuel : bleu canard devenu vert bouteille `#24493b` (brasserie), corail-texte `#b8321f`. Corail `#ef5e47` pour les surfaces.
- Typographie du gabarit (Zodiak, Satoshi). Pas de script manuscrit repris du site actuel (non fourni).
- Favicon refait aux couleurs du site ; OG à refaire en phase 2 (celui du gabarit reste en place).

## Sections
- Conservées : hero poster à objets au trait, la maison, la table (12 tirages), carte blanche, avis, manifeste, horaires, pied de page finale.
- Retirées : équipe (aucune donnée), formules et menu du jour (inconnus), carte d'exemple, formulaire de démonstration.
- Adaptées : carte réelle de 6 catégories (46 lignes) ; page « La maison » = faits connus, services, paiements ; « Terrasse » et « À emporter » deviennent réelles (services du site actuel), sans effectif ni tarif inventé ; réservation par téléphone et e-mail réels.
- Avis : la note Google 4,4 / 5 (301 avis, Rankeat) est le seul fait ; 3 cartes « Exemple d'avis » marquées.

## Placeholders
Slogan du hero, 12 photos (1 d'illustration du site actuel recadrée en 2, 10 libres Picsum/Unsplash, crédits dans `public/photos/credits.json`), 3 avis d'exemple. Horaires du site actuel, contradictoires avec d'autres sources (signalé à l'écran). Entrecôte irlandaise 23,00 € à confirmer.

## Adéquation estimée : 70 %
1. Brasserie familiale à terrasse et carte longue : le gabarit les met en scène.
2. Carte, adresse, horaires, services et paiements réels.
3. Ton convivial et sans chichi cohérent avec la clientèle.
Limites : aucune photo propre (les tirages sont des illustrations), pas d'histoire ni d'équipe, objets au trait génériques (frites, verre, parasol).

## Phase 2
Objet `chope` ajouté au jeu d'objets au trait (brasserie belge) ; table de tirages en deux rangées autour du titre ; OG refaite ; crédits photos en colophon ; accessibilité tactile (44 px).
