# DESIGN : Oh Happy Food, variante portfolio (phase 1)

## Choix du gabarit
Oh Happy Food n'est pas un restaurant : animatrice culinaire (ateliers, teambuilding, stages enfants, traiteur), sans salle, carte, horaires ni avis (dossier.md). Notes /5 sur les gabarits pertinents :

| Gabarit | Positionnement | Ambiance | Contenu dispo | Carte | Réservation | Signature | Total |
|---|---|---|---|---|---|---|---|
| cahier | 5 (traiteur, recettes, produits locaux) | 5 (artisanal, chaleureux, enfants) | 4 (pas de producteurs nommés, 23 photos de plats) | 4 (sommaire de formules) | 4 (contact) | 4 (« au programme » tracé à la main) | 26 |
| guinguette | 2 (terrasse, famille) | 4 | 2 | 2 | 2 | 3 | 15 |
| journee | 1 (lieu ouvert 7 jours) | 3 | 1 | 2 | 2 | 1 | 10 |
| verger | 3 | 4 | 3 | 3 | 3 | 3 | 19 |
| comptoir | 2 | 2 | 2 | 2 | 2 | 2 | 12 |

Décision : **cahier** (le site est le cahier de recettes de Gwen). Non utilisé en portfolio par un autre restaurant (UTILISATION.md : à mettre à jour par la session mère, gabarits/ est protégé).

## Adaptation
- Sections conservées : couverture kraft, « au programme » tracé + tampon, sommaire, mur de timbres, carte postale, pratique, formules.
- Retirées : avis, équipe de plusieurs fiches (une seule : Gwen), plan au trait (géolocalisation inconnue), horaires (inconnus), producteurs nommés.
- Pages : accueil, ateliers (ex-carte), partenaires (ex-producteurs), Gwen (ex-histoire), contact (ex-réservation), traiteur (ex-commander), 404.
- Composants modifiés : MenuDuJour (agenda réel), Header, Footer (logo, « sur réservation »), Sommaire (« à demander »), Base (schema FoodEstablishment sans geo ni horaires).
- Direction artistique : encre « bille » passée du bleu au vert pomme foncé (#2f6b2c, logo) ; marqueur jaune-vert ; favicon pomme ; OG composée ; logo en pied.
- Photos : 23 WebP ≤ 1600 px de `data/restaurants/oh-happy-food/photos/`. Écartées : logos tiers (17-19), portrait non confirmé (20), enfant identifiable (21).

## Adéquation estimée : 80 %
Raisons : (1) le cahier de recettes colle à une activité de cuisine pédagogique et familiale ; (2) matière réelle (agenda, formules, philosophie) sans invention ; (3) aucune section sans matière. Limites : pas de photo de Gwen ni de lieu, tarifs inconnus hors teambuilding, pas de réseaux ni d'avis.
