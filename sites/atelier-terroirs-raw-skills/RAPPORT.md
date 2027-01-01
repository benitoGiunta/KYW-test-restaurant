# Rapport · L'Atelier Terroirs · raw-skills

## Livré
Accueil, carte, L'Atelier, infos et page 404, dans `dist/atelier-terroirs/raw-skills/`. Concept : le moulin à poivre (mascotte et moulins en bois des tables).

## QA
Build et `verifier-livraison.mjs` passent. axe-core : 0 violation (5 pages, 1440 et 390). Aucune erreur console, aucun débordement. Détail R1 à R22 : `CONTROLE.md`.

Corrections de la phase 3 : composition titre/photo de l'accueil, photo de tête agrandie à l'affichage, h1 de L'Atelier trop bas, échelle typographique ramenée à 5 niveaux, barre de la carte mobile, arches, plan, pied, métadonnée `twitter:card`.

Avertissements d'audit laissés : tirets dans les plages d'horaires (typographie voulue) ; `robots.txt` et sitemap (maquette en `noindex`).

## Éléments manquants (formules visibles par le client)
- Spécialité artisanale à la trancheuse : « Prix affiché sur place ».
- Menu de L'Atelier (7 au 20 décembre 2026) et plats à emporter (semaine du 11 décembre 2026) : présentés comme « Exemple ».
- Menu des Fêtes (46 € par personne) : retiré, période supposée terminée au 31/12/2026 (aucune date dans les données).

## À valider par le restaurant
- Plan d'accès stylisé, illustratif (le lien Google Maps fait foi).
- Colonnes midi et soir déduites des heures d'ouverture.
- Noms des vignerons, capacité et prix des salles : absents des données, non publiés.
