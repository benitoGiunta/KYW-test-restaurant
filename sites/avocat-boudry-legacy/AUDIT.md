# Audit Hallmark · Jean BOUDRY Avocats · 2026-12-23

Source : HTML et captures sauvegardés de avocat-boudry.be (`.hallmark/before.txt`, `before.json` : 11 pages, 61 liens, 16 champs). Genre : editorial (cabinet individuel, texte avant image, posture calme).

## Lecture en quatre lignes
- Pour quoi : joindre un avocat à Namur ; action unique : appeler ou écrire pour un rendez-vous.
- Ce qui reste : les routes, le menu à cinq entrées, le bandeau sombre et le logo, les matières détaillées, les tarifs publiés.
- Ce qui se lit généré : gabarit d'agence, bannière tournante de palais (18, cliché), vignettes génériques (83), « All rights reserved » (19, 85).
- Ce qui est cassé : aucune adaptation au mobile (72), mesure de 231 caractères (25), pas de `lang` (F23), contraste (40), téléphone dans une image.

## Structure d'origine
Accueil, cabinet, domaines + 4 matières, conditions et tarifs, contact, vie privée. Nav : barre horizontale sous bannière. Footer sombre. Hero : texte sous bannière. Animation : bannière tournante. Copie dense, français.

## Findings par tier (before.txt : 421 FAIL, 231 REFLEX, 106 WARN sur 11 fichiers)
- Floor : dépassements au téléphone, contrastes (40), titres en saut (F21), pas de `lang` (F23), tableau hors écran (F25).
- Reflex : 25 (mesure), 26b (états), 39b (hauteur des contrôles), 44c (hero hors pli), 49b (liens sur deux lignes), 59, 72, 77.
- Finish : 58 (539 mots), F1 (guillemets droits), F22, F26.
- Jugées : 6b sans objet ; 8 non ; 9 pied générique ; 23 non ; 29 bannière ; 44 non ; 54 « meilleur », « expert » ; 58 copie longue ; 63 répétition du menu des services ; 66 non ; 69 matières répétées à chaque page ; 77-79 sections minces ; 80-85 images génériques.

## Axes d'amélioration (coût croissant)
1. Lang, titres, contrastes, états. 2. Téléphone et adresse au premier écran. 3. Mise en page mobile. 4. Full seulement : système typographique, registre des matières, retrait des images clichés.
