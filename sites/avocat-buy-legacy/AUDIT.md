# Audit Hallmark · Me Julien Buy · 2026-12-24
Source : site-actuel/page.html (WordPress Divi), captures. Genre : editorial (cabinet d'un avocat qui publie et enseigne).

## Lecture en quatre lignes
- Pour quoi : prendre rendez-vous avec un avocat fiscaliste.
- Reste : photos réelles, titre « Avocat fiscaliste à Namur », routes, matières, honoraires, publications.
- Se lit généré : icônes au-dessus de chaque coordonnée (3), carrousel (18), texte sur photo (40), dégradés (2a).
- Cassé : contrastes 1,95:1 à 3,95:1, aucun focus visible, bandeau cookies en anglais, coordonnées divergentes.

## Structure d'origine
Mât centré (logo, rangée de 8 liens) ; hero Poster (photo plein cadre, titre, rendez-vous) ; bloc de 4 coordonnées ; présentation et liste de liens ; carrousel ; pied d'une ligne. Statique, sans animation notable.

## Findings (.hallmark/before.txt : 80 FAIL, 17 REFLEX, 8 WARN, surtout du CSS Divi)
- Floor : 2a, 7a, 10a, 26a, 34, 40, 48.
- Reflex : 79 (vide sous le hero), 83 (photos 67 % sous le hero).
- Finish : F3, F15, F19, F21 ; 77 (une seule section).
- Jugées : 8 (hero, 4 blocs, texte : séquence gardée, composition neuve) ; 54 et 58 sans écart.

## Axes (du moins au plus coûteux)
Contraste et focus ; coordonnées unifiées ; liste des matières lisible ; système typographique (seul le full le règle).
