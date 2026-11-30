# Audit Hallmark · Pizzeria Napoli Jambes · 2026-11-30

**Source** : https://www.pizzeria-napoli-jambes.be (HTML sauvegardé : `page.html`, `contact.html`, `review.html`, `colofon.html`), captures `data/restaurants/napoli-jambes/site-actuel/*.png`. Genre inféré : editorial (consommation, famille, local ; ni sombre ni ludique).

## Lecture en quatre lignes
1. Pour quoi : commander pizzas et pâtes en ligne, à emporter ou en livraison (module Takeaway.com) ; l'action unique est « ajouter au panier ».
2. Ce qui reste : la carte de 144 articles et ses prix, les horaires détaillés, la note et les avis clients.
3. Ce qui se lit généré : hex purs de plateforme (7a, 192 FAIL), héro générique plein bandeau, aucune photo propre, faux sections (77, 79), contrastes 3,05:1 et 4,33:1 (40).
4. Ce qui est cassé : bannière de cookies pleine largeur qui masque le bas, pas de titre propre (`title` absent selon la recherche), aucun téléphone affiché, onglets de catégories qui passent à la ligne à 320 et 375 (49b).

## Structure d'origine
Quatre pages : `/` (carte), `/review`, `/contact`, `/colofon`. Nav en onglets de catégories (carrousel Swiper) et panier à droite ; pied de page de plateforme. Héro : bandeau d'image générique, carré blanc avec logo, titre « PIZZERIA NAPOLI JAMBES ». Pas d'animation propre. Mobile 375 : onglets en défilement, panier replié. Copie : noms et descriptions des plats en minuscules ou majuscules mêlées (« pains », espaces avant virgule, « oeufs »).

## Findings par tier (before.txt)
- Floor : 7a (hex purs), 20 (pas de stamp), 26a (focus), 34 (overflow-x) : héritage de la plateforme ; réglés par la refonte.
- Reflex : 44c (le héro finit à 182 px sur 900), 49b (onglets sur deux lignes), 77 (sections sans masse), 79 (718 px de vide sur contact et colofon).
- Finish : F1 (apostrophes droites), F21 (h1 puis h3), F26 (titre orphelin à 375).
- Jugées § 5 : 6b non (pas de `vh` en cause), 8 composition à refaire, 9 oui (carte répétitive), 23 et 29 n/a, 44 hero court, 54 et 63 propres, 58 mots en excès sur la carte (attendu), 66 n/a, 69 horaires dits une fois, 77-79 à traiter, 80-85 image de stock en héro (83) : à marquer illustrative.

## Axes d'amélioration (par coût)
1. Gratuit : tokens, apostrophes, insécables, titres, contrastes, focus.
2. Faible : héro Counter avec appel et commande, horaires en Schedule, bande d'avis.
3. Moyen : carte en Index + Rows lisible à 375.
4. Seul `full` : composition de chaque section, nouvelle identité de chrome, colophon.
5. Hors portée : photos du restaurant, histoire, e-mail, réseaux (voir ETAT.md).
