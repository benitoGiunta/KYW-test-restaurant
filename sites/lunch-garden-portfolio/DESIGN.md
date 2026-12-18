# DESIGN : Lunch Garden Jambes (portfolio, gabarit « Guinguette »)

## Choix du gabarit
Notes sur 5 (FICHE.md lues en diagonale, 8 candidats retenus sur 15 ; les autres écartés d'office : gastronomie, omakase, saison, pizzeria).

| Gabarit | Positionnement | Ambiance | Matière dispo | Type de carte | Signature | Total /25 |
| --- | --- | --- | --- | --- | --- | --- |
| guinguette | 5 (brasserie familiale) | 5 (joyeux, famille, enfants) | 5 (39 photos de tablées) | 4 (carte longue sans prix) | 5 (table de tirages à attraper : la tablée) | 24 |
| journee | 4 (7j/7, du matin au soir) | 4 | 3 (pas de photo par moment) | 4 | 4 (cadran : petit-déj à dîner) | 19 |
| ardoise | 4 | 2 (sobre, photos au survol) | 2 | 3 (suppose des prix) | 2 | 13 |
| affiche | 4 | 3 (criard, deals) | 3 | 3 | 3 | 16 |
| collage | 3 | 3 | 3 | 3 | 3 | 15 |
| cahier | 2 | 3 | 3 | 2 | 2 | 12 |

Décision : **guinguette**, jamais attribué (gabarits/UTILISATION.md : à mettre à jour par la session mère, gabarits/ protégé). « Journée » était le second choix (ouverture 7j/7), écarté car la matière par moment du jour manque et ses moments seraient tous marqués illustratifs.

## Concept
Le site est la grande tablée du restaurant : on attrape et on déplace les tirages de familles, d'amis, d'enfants et de plats posés sur une bande verte. Le verbe reste « rebondit » (hero et boutons seulement).

## Direction artistique
- Palette : lin `#efe8da`, encre, corail (accent chaud, kids et boutons), paille, **vert profond `#0a4a3d`** (jeton `--c-canard`, nom conservé pour le moteur) tiré du vert du site client (~#00362f), éclairci pour rester lisible sur les surfaces.
- Typo inchangée : Zodiak (titres, italiques) et Satoshi (texte) ; pas d'écriture propre au logo (logo non extrait, SVG inline du site client).
- Favicon : monogramme « LG » crème sur vert. OG : photo de la salle animée recadrée 1200×630.
- Objets au trait conservés (parasol, verre, frites, fourchette, bouteille, citron) : frites et verre ont un sens direct pour la brasserie.

## Sections et pages
- Accueil : marquee d'état (7j/7, 8h30-21h30, parking), hero « À table, en famille », la maison, la grande tablée (signature, 12 tirages), la carte (5 catégories sans prix inventés), avis d'exemple (marqués), manifeste « Belge, local et accessible », horaires.
- Carte : catégories + « deals » (prix réels) + photos de plats.
- La maison : histoire (1966, 1993), valeurs (remplacent l'équipe : aucun nom connu), galerie salle et équipe.
- Enfants (remplace Terrasse) : menu 6,99 €, soirées kids, aire de jeux.
- Groupes (remplace À emporter) : dès 15 personnes, 10 %, formulaire du client.
- Nous trouver (remplace Réserver) : pas de réservation en ligne pour les familles ; horaires, jours de fête, téléphone, e-mail, équipements.
- Retirés : terrasse (inconnue), à emporter (aucun détail), équipe, formulaire de réservation de démonstration, carte longue d'exemple.
- Composants créés : aucun ; le gabarit est réutilisé tel quel (`cat__note` pour l'intro de catégorie, `vege` pour les pastilles).

## Adéquation estimée : 82 %
Raisons : (1) ton joyeux et familial exactement celui de la marque ; (2) 39 vraies photos de tablées pour la signature ; (3) carte longue lisible. Limites : aucune photo de la salle de Jambes (photos de la chaîne), carte sans prix, pas de logo, avis réels inconnus, hypothèse d'établissement (Jambes, pas le siège de Zaventem).
