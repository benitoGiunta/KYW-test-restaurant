# Audit Hallmark · De Vous à Nous · 04/12/2026

Source : https://restaurantdevousanous.be (capture `data/restaurants/de-vous-a-nous/site-actuel/`, HTML sauvegardé, rendu non exécuté : `--before` sans `--render`, CSS WordPress inline). Genre inféré : **editorial** (restaurant de chef, carte écrite, photos de plats et de salle ; ni sombre ni ludique).

## Lecture en quatre lignes
1. Pour quoi : réserver une table chez un chef-patron (téléphone), lire le Menu Dégustation et les suggestions.
2. Ce qui reste : les photos de 2024, la carte complète avec prix, l'identité (façade, terrasse), l'adresse et le téléphone.
3. Ce qui se lit généré : dégradés violet-bleu et blanc pur du thème WordPress (2a, 7a), littéraux de couleur hors tokens (48), 587 mots visibles (58), tirets dans la copie (19), titres h2 puis h4 (F21).
4. Ce qui est cassé : aucun title ni meta description (F23), `/contact` renvoie une 404, apostrophes remplacées par « ? », 19,5 Mo et 12,7 s sur mobile, horaires absents hors « fermé le ».

## Structure d'origine
One-page : hero photo plein écran (verres sur table) avec « Bienvenue au restaurant » et bouton de réservation, À propos, Menu Dégustation (bandeau photo, table de prix, choix « Ou »), suggestions à la carte (entrées, plats), galerie masonry, Info et Contact (adresse, téléphone, fermetures, logos Michelin et Gault&Millau, resto.be, Facebook). Nav : ancres. Animations : parallaxe de bandeaux, lottie. Mobile 375 : colonne unique, galerie très longue. Liens recensés : 86 (`before.json`), dont resto.be, Facebook, ancres.

## Findings par tier (before.txt, 31 FAIL, 8 REFLEX, 5 WARN)
- Floor : 2a, 7a, 19, 34, 48 (x26 : littéraux WordPress), F1 (guillemets droits), F21, F23.
- Reflex : 7b (noir et blanc purs), 24b (padding hors échelle), 26b (pas de :active).
- Finish / jugées : 58 (copie), 41 (surface sombre #313131 sans texte clair garanti), 8 (séquence hero, à propos, 3 blocs, contact : gardée, composition neuve), 54 (pas d'eyebrow), 69 (horaires dits une fois), 85 (pas de newsletter).

## Axes d'amélioration
Faible coût : title, description, apostrophes, `noindex`, horaires en fin de page, poids des images (WebP 1600 px). Coût moyen : table du menu lisible (choix « ou » en paires), carte en Rows, galerie en bento. Seul full règle : système typographique et de surface (Atelier), hiérarchie des titres, composition.
