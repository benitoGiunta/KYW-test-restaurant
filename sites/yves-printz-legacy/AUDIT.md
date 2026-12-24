# Audit Hallmark · Cabinet d'avocat Yves Printz · 2026-12-24

Source : https://www.yvesprintzavocat.be (Webflow), captures et HTML de data/avocats/yves-printz/site-actuel/. Genre inféré : editorial (cabinet individuel, ton calme, texte avant tout).

## Lecture
1. Pour quoi : un particulier ou une société de la région de Namur veut savoir qui est l'avocat et le joindre (appeler, écrire).
2. Ce qui reste : photo réelle du bureau, portrait, bleu nuit et bronze, Lato et serif du nom, honoraires publiés en détail.
3. Ce qui se lit généré : images de banque clichées, blocs répétés, « Nos publications » remplie d'articles d'exemple en anglais.
4. Ce qui est cassé : contenus masqués jusqu'au défilement, débordement horizontal à 320 à 768 px, pas de mentions légales.

## Structure d'origine
Pages : accueil, valeurs, activités, avocat, honoraires, consultation en ligne, publications, contact. Nav en haut, logo à gauche. Hero : photo du bureau en bandeau puis nom. Animations : apparition au défilement. Pied : adresse, téléphone, TVA, e-mail, LinkedIn.

## Findings (before.txt : 15 FAIL, 7 REFLEX, 7 WARN)
- Floor : 26a focus absent ; 34 débordement horizontal ; 40 contrastes (4,27:1 et moins).
- Reflex : 26b pas d'état actif ; 39b contrôles de 40 px ; 72 texte au bord au téléphone ; 81 images vides.
- Finish : F1 guillemets droits ; F23 `lang` absent.
- Jugées : à reprendre à la phase 3.

## Axes (par coût)
Focus, débordement, contrastes, lang ; contenus visibles sans script ; retrait des banques d'images et de la page d'exemple ; composition neuve (seul « full » la règle).

## Plan de routes
| Route d'origine | Sort |
| --- | --- |
| / , /nos-valeurs, /nos-activites, /nos-avocats, /nos-honoraires, /contact | conservées |
| /consultation-en-ligne | conservée, sans service d'avis en ligne (déontologie § 4), hors nav |
| /le-cabinet-en-mouvement | retirée : articles d'exemple du modèle, aucune publication réelle |
| /mentions-legales, /404 | ajoutées (déontologie § 7) |
