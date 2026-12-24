# Audit Hallmark · Goisse-Lamal & Associés · 2026-12-24
Source : https://www.goisse-lamal.be (rendu par `--url`) et copie `.hallmark/site-actuel/index.html`. Genre inféré : editorial (cabinet, texte et portraits). Détail : `.hallmark/before.txt` (52 FAIL, 14 REFLEX, 20 WARN ; 47 liens relevés).

## Lecture en quatre lignes
1. Pour quoi : un agriculteur, un propriétaire ou une famille qui cherche un avocat à Namur ; action : appeler ou écrire.
2. Ce qui reste : le positionnement rural, les listes par matière, les quatre portraits, le bleu et le logo, les honoraires publiés.
3. Ce qui se lit généré : carrousel de citations latines avec balance, grille de tuiles photo de banque (83), h1 de bienvenue (58), « spécialisé » répété.
4. Ce qui est cassé : script en erreur au chargement, héros plus haut que l'écran (44c), contrastes (40), mobile illisible, mentions à l'ancien nom.

## Structure d'origine
Multi-pages (accueil, qui sommes-nous, avocats + 4 fiches, 7 matières, honoraires, actualités, contact, vie privée) ; barre logo + 7 liens avec deux menus déroulants ; héros : carrousel photo + citation ; puis présentation + contacts, équipe, matières ; pied avec coordonnées.

## Findings
- Floor : 48 (couleurs littérales), 58 (mots par écran), 40 (contraste), 44b, 44d, 34, 33, 7a, erreur de rendu.
- Reflex : 24b, 26b, 39b, 44c, 49b, 71, 78, 83.
- Finish : F1 (guillemets droits), F19 (5 graisses).
- Jugées : 8 (héros, tuiles, pied), 9 (titres centrés), 66 (carrousel), 80 à 85 (photos de banque 83).

## Axes d'amélioration (par coût)
1. Retirer carrousel, photos de banque, citations. 2. Une phrase et deux actions au premier écran. 3. Listes en filets au lieu des tuiles. 4. Composition neuve : les matières en plan parcellaire (seul le full le permet).
