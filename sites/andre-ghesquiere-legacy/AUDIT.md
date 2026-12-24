# Audit Hallmark · Julie André et Blaise Ghesquiere · 2026-12-24

Source : https://www.andre-ghesquiere.be (Proximus Bizz Online, one-page), copie dans `.hallmark/site-actuel/`, captures `data/avocats/andre-ghesquiere/site-actuel/`. Genre inféré : editorial (cabinet de deux personnes, page sobre, photo de lieu, aucun ton logiciel).

## Lecture en quatre lignes
- Pour quoi : joindre un cabinet de deux avocats à Namur ; action unique : appeler (ou écrire) pour prendre rendez-vous.
- Ce qui reste : la porte en pierre sur la rivière, le portrait réel des deux avocats, les biographies, les GSM directs, les heures d'ouverture.
- Ce qui se lit généré : trois cartes icône/bouton identiques (gate 3), icônes de silhouette à la place des personnes, héros centré texte sur photo (6b).
- Ce qui est cassé : « GHESQUIERE » déborde au téléphone (34), contraste 2,50:1 (40), matières noyées dans les biographies, aucune mention légale.

## Structure d'origine
Une page, nav à trois liens, ouverture photo plein cadre avec nom centré, À propos (portrait + phrase), deux fiches, trois cartes contact, carte Leaflet, pied avec heures. Animation d'apparition. Mobile 375 : nom coupé, téléphone absent du premier écran.

## Findings (`.hallmark/before.txt` : 45 FAIL, 15 REFLEX, 5 WARN)
- Floor : 34 (débordement horizontal, 420 px à 320), 40 (contraste), 48 (couleurs littérales), 49a (nav sur deux lignes à 1024), 58 (157 mots sur un écran), 73 (contrôle Leaflet recouvert), 76 (image sans source).
- Reflex : 26b, 39b (boutons 41 px), 49b, 59, 71, 77, 83 (photos 57 à 96 %).
- Finish : F1 (apostrophes droites), F19 (4 graisses), F21 (h1 puis h4).
- Jugées : 8 (gabarit fiches + 3 cartes) ; 9 (mêmes séparations) ; 29, 54, 63, 80 à 82, 84 : rien ; 44 (héros 100 % centré) ; 85 : fin sur les coordonnées, conforme.

## Axes d'amélioration (du moins cher au plus cher)
1. Corriger le débordement, les contrastes, les apostrophes, le téléphone au premier écran.
2. Ajouter la page Mentions.
3. Sortir les matières des biographies en une liste lisible (seul le mode full).
4. Recomposer ouverture, fiches et contact ; remplacer la carte tierce par un lien d'itinéraire.
