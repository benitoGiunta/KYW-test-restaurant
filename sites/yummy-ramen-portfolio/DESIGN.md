# DESIGN : Yummy Ramen, variante portfolio (phase 1 sur 3)

## Choix du gabarit
Matrice (sur 5) : adéquation positionnement / ambiance / contenu disponible / type de carte / réservation / signature.
- **encre** : 5 / 4 / 4 / 4 / 3 / 4 = 24. Fiche : « ramen et izakaya » cités ; rouleau de 12 plats + page Carte pour la carte longue ; palette ivoire, encre, vermillon proche du cercle rouge du logo.
- ardoise : 4 / 3 / 5 / 5 / 3 / 2 = 22. Excellent pour 89 lignes, mais déjà donné trois fois, et ses photos n'arrivent qu'au survol (une seule vraie photo ici).
- affiche : 3 / 3 / 3 / 2 / 3 / 3 = 17. Couleurs criardes, carte courte exigée ; le jaune du site actuel n'est pas une raison suffisante.
- nocturne, comptoir, collage, cahier : écartés (bar du soir, gastronomique, multi-activités, produits locaux).
**Décision : encre** (déjà donné à 2 restaurants, répartition acceptable). `gabarits/UTILISATION.md` non modifié (consigne : ne pas toucher à gabarits/) : à ajouter par la session mère.

## Sections
Conservées : hero, concept (01), Rouleau (02, 12 vrais ramen, sans pastille « exemple »), En images, Venir, page Carte, page Réserver.
Retirées : histoire des chefs, équipe, citation Michelin, formulaire de démonstration, bons cadeaux, privatisation, repères locaux du plan (aucun connu).
Ajoutées : « Cinq menus à 15,80 € » (accueil), page `/maison/` (restaurant, végétarien et vegan, avis Takeaway, promesses), page `/emporter/` réelle (commande en ligne, Uber Eats, Too Good To Go, tous « à confirmer »), composant `Venir.astro` (plan, adresse, horaires, paiement).

## Art direction
Tokens du gabarit conservés (ivoire #f6f1e6, encre #19171a, vermillon #c6341f). Sceau = initiales « YR ». Favicon YR. Hero : photo réelle du ramen (seule photo de qualité). Plan : schéma d'une seule rue, sans repère inventé.

## Données
Carte complète (89 lignes) importée depuis donnees.json dans `src/data/carte.json`. Adresse retenue : Rue de Bruxelles 26, 5000 Namur (celle de restaurants.json, Dinant, est fausse). Aucun avis Google cité en extrait ; avis Takeaway réels avec prénom et date. E-mail : `null` (non affiché).

## Adéquation estimée : 78 %
1. Gabarit explicitement prévu pour ramen/izakaya, carte longue sur une page dédiée.
2. Contenu 100 % issu du dossier, aucune invention.
3. Limite : une seule vraie photo, trois photos de stock marquées « illustratives », pas d'histoire ni d'équipe.

## Phase 2 (motion, états, finitions)
- Motion : conservée du gabarit (loader, rideau horizontal, hero peint, titres verticaux qui s'allument, Rouleau épinglé, tracés du plan, sceaux), repli statique en reduced motion.
- En-tête : couleur par contexte (ivoire sur photo avec dégradé, encre sur ivoire) au lieu du blend `difference`.
- Nouvel état : « Ouvert / Fermé, ouvre à… » calculé côté client depuis `site.horaires` (en-tête desktop, bloc Venir).
- Lignes de carte : survol (décalage du nom, accent vermillon). Menus de l'accueil en lignes alignées à gauche.
