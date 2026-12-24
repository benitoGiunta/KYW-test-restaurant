# Audit Hallmark · Yvon Brion · 2026-12-24

Source : `data/avocats/avocat-brion/site-actuel/` (page.html, captures). Genre inféré : editorial (cabinet individuel, texte, serif d’origine).

## Lecture en quatre lignes
- Pour quoi : joindre un avocat à Namur ; action unique : appeler ou écrire.
- Ce qui reste : photo de la Meuse, devise, matières, parcours, déontologie, coordonnées, routes principales.
- Généré : quatre colonnes à icône marteau (3), « Spécialités » non prouvées, lorem ipsum (19).
- Cassé : widget Paris et horaires fictifs, adresse périmée, pages « en construction », script jQuery en erreur.

## Structure d’origine
Pages : Accueil, Votre avocat, Compétences (10), Déontologie, Plan d’accès, Contact. Nav à gauche marque, liens à droite. Hero en carrousel photo (posture Poster), devise, 4 cartes, bloc avocat. Pied sombre vide.

## Findings (`.hallmark/before.txt`, `--before` rendu)
- Floor : 48 (couleurs hors tokens), 7a (#fff), 2a (dégradé), 19 (lorem), 34 (overflow), 58 (275 mots par écran), erreur de script au chargement.
- Reflex : 3 (tuiles à icône), 25 (lignes de 94 signes), 26b, 39b, 44c, 59, 75 (10 px), 77, 78, 79.
- Finish : F1 à F3, F21, F23 (pas de meta description).
- Jugées : 8 (hero, devise, 4 cartes : composition refaite), 54 (aucun eyebrow), 63, 66 et 69 (coordonnées répétées), 80-85 (clichés marteau, menottes, Thémis : écartés).

## Axes (par coût)
Faux contenu retiré ; matières en registre ; formulaire avec mise en garde ; mentions légales. Seul le mode full règle le système (tokens) et le rythme.
