# Audit Hallmark · Christine Paermentier & Aline Comps · 2026-12-24

Source : https://mathieulamiroy.wixsite.com/paermentier-avocate (Wix). Genre inféré : modern-minimal (cabinet sobre, sans-serif, aplats francs).

## Lecture en quatre lignes
- Pour quoi : savoir qui sont les deux avocates, leurs matières, et appeler pour un rendez-vous.
- Ce qui reste : les deux fiches côte à côte, turquoise et prune, l'esperluette entre les deux noms, la page unique, le formulaire à quatre champs.
- Ce qui se lit généré : photo de gratte-ciel générique derrière un titre gris (83), eyebrow « contact » (54), grands vides (59, 44c).
- Ce qui est cassé : contraste (40), débordement à 320 px (34), erreur de script au chargement, faute « colectif », ni mentions ni BCE, formulaire sans mise en garde.

## Structure d'origine
Une page, nav HOME / CONTACT en ancres, titre « AVOCATES » sur photo, deux fiches, bloc contact avec formulaire et carte Google. Pied : aucun. Aucune animation. Mobile : version bureau réduite.

## Findings (before.txt : 174 FAIL, 40 REFLEX, 13 WARN)
- Floor : 7a, 10a, 15, 26a, 33, 34, 40, 48, 54, erreur de rendu (l'essentiel vient du code Wix).
- Reflex : 24b, 39b, 44c, 49b, 59.
- Finish : F1, F3, F21, F23, F26 ; 77 (deux sections).
- Jugées : 83 (photo de stock) ; 58 respecté (peu de texte) ; 54 (eyebrow du contact).

## Axes d'amélioration (du moins cher au plus cher)
1. Contraste, faute, mise en garde, mentions, BCE. 2. Téléphone lisible et cliquable dès le premier écran mobile. 3. Matières en liste lisible, avocate indiquée. 4. Composition (redesign full seulement) : les deux fiches deviennent le premier écran.
