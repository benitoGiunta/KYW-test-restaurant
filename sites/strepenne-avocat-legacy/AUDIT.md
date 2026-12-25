# Audit Hallmark · Laurent Strepenne · 25/12/2026

Source : https://strepenne.be (page sauvegardée et captures). Genre inféré : editorial (cabinet d'une personne, voix à la première personne).

## Lecture
- Pour quoi : appeler ou écrire à un avocat fiscaliste de Namur.
- Ce qui reste : le logo LS, l'orange, le slogan, la phrase du cabinet, les secteurs, les coordonnées.
- Ce qui se lit généré : thème WordPress générique, grand guillemet décoratif, texte en capitales.
- Ce qui est cassé : site « prochainement », téléphones non cliquables, carte vide, zoom mobile bloqué, aucune mention légale.

## Structure d'origine
Une page : titre, citation, message d'attente, logo / slogan / secteurs, contact et carte. Pas de nav ni de pied, aucune animation.

## Findings (statique, .hallmark/before.txt : 16 FAIL, 12 REFLEX, 2 WARN)
- Floor : 2a, 7a, 19, 26a, 33, 34, 48 (en partie dus aux styles génériques WordPress).
- Reflex : 7b, 24b, 26b.
- Finish : F21 (h1 suivi de h3), F23 (pas de description).
- Jugées : 8 non (pas de gabarit héros-cartes), 54 et 67 oui (capitales), 58 non, 63 oui (« & », « | »).

## Axes, du moins coûteux au plus coûteux
Liens d'appel, adresse en clair, contraste, mentions légales ; puis recomposition complète (seul le mode full la règle).
