# Audit Hallmark · Brasserie Entre Nous · 2026-12-01

Source : https://brasserieentrenous.metro.rest (Dish/Metro.rest, Next.js), HTML sauvegardé et captures `data/restaurants/brasserie-entre-nous/site-actuel/`. Genre inféré : atmospheric (viande grillée, fumée, fond noir).

## Lecture en quatre lignes
1. Pour quoi : manger une brasserie belge classique à Namur ; action unique : réserver par téléphone.
2. Ce qui reste : one-page, carte complète avec prix, horaires, services, paiement, formulaire de contact, réseaux, rouge sur noir.
3. Ce qui se lit généré : gate 6a (hero en 100vh), 7a (blanc et noir purs du datepicker), 39b (champs 41 px), 44c (hero plus haut que l'écran), 58 (619 mots), 59 (10 sections, écarts de 40 px), 77 (sections minces), F3, F23 (aucune description meta).
4. Ce qui est cassé : bandeau cookies plein écran au-dessus du hero, carte uniquement en six images téléchargeables (non lisible, non indexable), photo de banque d'images, titre et description meta vides, carte Google chargée sur clic.

## Structure d'origine
Une page : hero (viande fumée, nom en police manuscrite, bouton Réservation), Menu (6 boutons de téléchargement d'images), Accès (carte Google sur clic), Réservation (téléphone), Horaires, Paiement (7 icônes), Services (6 icônes), Informations pratiques, formulaire de contact (8 champs), pied. Nav : 6 ancres, réservation, Facebook, Instagram, drapeaux de langue. Pas d'animation de scroll. Mobile 375 : empilé, vérifié sur `mobile-haut.png`.

## Findings (sloplint --before : 204 FAIL, 55 REFLEX, 16 WARN, détail dans `.hallmark/before.txt`)
Floor : 6a, 7a, 34 (débordements), 44b/c. Reflex : 39b, 44c, 49b, 59, 77. Finish : F1 (apostrophes droites x15), F3, F21 (h2 suivi de h4), F23. Jugées : 58 (copie trop longue), 63 aucun, 80-85 aucune illustration ni stock détecté hors hero (le hero est de la banque d'images shutterstock).

## Axes d'amélioration
Coût faible : titre et description meta, apostrophes, noindex. Moyen : carte en texte lisible par catégories, horaires en liste, hiérarchie des titres. Seul full règle : système typographique et chromatique, composition de chaque section, photographie imprimée noir et blanc.
