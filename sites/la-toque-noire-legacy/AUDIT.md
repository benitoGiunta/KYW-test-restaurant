# Audit Hallmark · La Toque Noire Ristorante · 2026-12-01

**Source** : https://www.latoquenoireristorantenamur.be (page Takeaway.com sauvegardée dans `data/restaurants/la-toque-noire/site-actuel/`, rendue en headless : `.hallmark/before.txt`, `before.json`, `before/`). **Genre inféré** : editorial (restaurant, carte, un lieu à habiter ; rien d’atmosphérique ni de playful).

## Lecture en quatre lignes
1. Pour quoi : commander un repas italien à Namur, en livraison ou à emporter, l’action unique étant « Commander ».
2. Reste : la carte (66 lignes, prix, descriptions), les catégories dans leur ordre, le logo à toque noire et liseré tricolore, la phrase « créés à la minute ».
3. Se lit généré : mur de texte sous le hero (58), blanc pur partout (7a, ~170 occurrences), cinq familles de polices (37), hero qui s’arrête à 182 px (44c), 718 px de vide (79), sections minces (77).
4. Cassé : logo et images qui ne chargent pas hors plateforme (76), texte peint sous un autre élément (73), état caché sans `.js` (62), onglets qui passent à la ligne à 320 px (49b), bandeau cookies plein écran.

## Structure d’origine
- Pages : `/` (menu), `/review`, `/contact`, `/colofon`, `/cookiestatement`, `/privacystatement`, `/terms` (les quatre dernières sont des pages de la plateforme).
- Nav : MENU, AVIS, CONTACT, MENTIONS LÉGALES en capitales sur photo. Pied : liens légaux de la plateforme.
- Sections : bandeau hero (photo générique de pâtes, logo, nom en capitales) · onglets de catégories (swiper, ancres #cat1 à #cat10) · lignes plat, prix, bouton « + » · panier « Votre commande ».
- Animations : swiper des onglets seulement. Images : un hero de banque d’images (1600x360) et le logo 465x320. Mobile 375 : onglets en défilement, panier replié. Copie : celle du restaurant, quelques fautes (« Tout nos plats », « buratta », chiffres collés aux mots).

## Findings par tier (before.txt : 176 FAIL, 33 Reflex, 7 WARN)
- Floor : 58 (346 mots sur un écran), 62, 73, 76, 7a (blanc pur).
- Reflex : 24b (espacements hors échelle), 25 (mesure du bandeau cookies trop large), 26b (aucun :disabled), 37 (5 familles), 39b (hauteurs de contrôle), 44c, 49b, 77, 79.
- Finish : F1 (apostrophes droites ×15), F26 (titre qui finit sur une demi-ligne).
- Jugées : 6b, 8 (gabarit Takeaway : hero, onglets, liste), 9, 23, 29, 44, 54 (capitales en nav), 58, 63, 66, 69, 77-79, 80-85 : le hero est une photo de banque d’images (83 tiers stock), pas de preuve inventée à signaler.

## Axes d’amélioration, par coût
1. Peu cher : tokens de couleur et de police, apostrophes, insécables, fautes d’accord.
2. Moyen : Rows pour la carte, Schedule pour les horaires, un pied qui porte adresse et téléphone (absents du site actuel).
3. Seul full règle : l’identité (le site n’en a aucune), le hero, la composition des sections. Hors de portée : photos du lieu, histoire, équipe, e-mail, GPS, absents des sources.
