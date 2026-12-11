# Audit Hallmark · Pizza Mania Florennes · 11/12/2026

Source : https://www.pizzamania-florennes.be (gabarit Takeaway.com), HTML sauvegardé et captures dans `data/restaurants/pizza-mania-florennes/site-actuel/`. Genre inféré : playful (pizzeria de quartier, vente à emporter, carte à prix doux). Sloplint `--render --before` sur `page.html` : 177 FAIL, 29 REFLEX, 7 WARN (`.hallmark/before.txt`), presque tous issus du CSS du gabarit Takeaway.

## Lecture en quatre lignes
1. Pour quoi : lire la carte et ses prix, puis commander sur Takeaway.com (action unique) ; téléphone et e-mail absents.
2. Ce qui reste : la carte complète (10 rubriques, 75 lignes, prix, compositions), les horaires 17:30 à 22:00, la note Takeaway et ses avis, la commande en ligne.
3. Ce qui se lit généré : couleurs en dur et `#fff` pur (7a, 33 FAIL), 127 couleurs hors jetons (48), rubriques en capitales espacées dans la nav (54), bandeau de stock sans rapport avec le restaurant, cartes dans des cartes (4), bandeau de cookies bloquant.
4. Ce qui est cassé : aucun lien mort ; `overflow-x` non géré (34), pas de `js` en tête (62), contraste 3,05:1 sur les puces, 718 px de vide sous le haut de page à 1440 (79).

## Structure d'origine
Pages : `/` (carte en 10 ancres + panier latéral), `/review`, `/contact`, `/colofon`. Nav : Menu, Avis, Contact, Mentions légales (capitales). Hero : photo de stock Takeaway, logo toque en tuile blanche, nom en capitales. Animations : aucune (swiper pour les ancres). Images : une seule, le stock. Mobile 375 : lent (3,8 s, audit KYN). Copie : descriptions courtes, coquilles (« préstigieuses », « amende », « viande haché »).

## Findings par tier (before.txt)
- Floor : 48 (127), 7a (33), 34 (5), 40 (2), 62, 76 (paquet footer), 73, 58, 54, 44d.
- Reflex : 24b (20 espacements), 49b, 79, 77, 44c, 39b, 37, 26b, 25.
- Finish : F1 (10 apostrophes droites), F26 (titre qui finit sur un mot seul à 375).
- Jugées (gates.md § 5) : 8 gabarit « bandeau, liste, panier » ; 9 pas de hiérarchie de tailles ; 23, 29 : pas de gabarit répété ; 77 deux sections seulement ; 83 un seul visuel, du stock.

## Axes d'amélioration
Peu coûteux : jetons, apostrophes, mention KYW, noindex. Moyens : composition de la carte, horaires dits une fois, téléphone au premier écran. Seul `full` règle : le système (type, papier, encre) et la composition (la carte comme visuel d'ouverture), puisque le site n'a ni photo ni identité.
