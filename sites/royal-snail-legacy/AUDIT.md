# Audit Hallmark · The Royal Snail · 2026-11-30

**Source** : https://theroyalsnail.com (captures et HTML dans `data/restaurants/royal-snail/site-actuel/`). WordPress, Elementor, thème Ovatheme, Swiper. **Genre inféré** : editorial (hôtel et restaurant, hospitalité, lumière).

## Lecture en quatre lignes
1. Pour quoi : réserver une chambre (Cubilis) ; le restaurant est une page parmi sept, sa réservation est un bouton et un téléphone.
2. Ce qui reste : les sept routes, les huit chambres et leurs prix, la carte complète, les deux menus, les forfaits séminaire, les photos d'hôtel.
3. Ce qui se lit généré : hero en slider plein écran avec titre sur photo (gates 8 et 44), sections à 28 px (78), 807 px de vide sous le hero (79), photos 45 à 62 % de la page (83), fin sur newsletter (85), « All Rights Reserved » (19), quatre graisses (F19).
4. Ce qui est cassé : titre de page vide, accueil en anglais (« Welcome to »), adresse 22 et 23, menu FR et EN empilés, © 2024, description meta absente, texte au bord de l'écran à 375 px (72).

## Structure d'origine
Pages : `/`, `/nos-chambres/`, `/wellness/`, `/seminaire/`, `/la-table-du-royal-snail/`, `/contact/`, `/jobs/` (non sauvegardée). Nav : Home, Nos Chambres, Wellness, Séminaire, La Table, Emploi, Contact, langue ; téléphone et bouton Book Now. Hero : slider plein écran (terrasse et piscine), titre blanc sur photo. Animations : slider auto. Images : photos d'hôtel professionnelles, aucune de plat. Mobile 375 : texte collé au bord. Copie : mélange FR et EN, 1 160 mots sur la page restaurant.

## Findings par tier (extrait de `.hallmark/before.txt`)
- Floor : 531 FAIL sur 6 pages (couleurs et polices hors tokens, `transition: all`, `overflow-x`, focus), détail dans before.txt.
- Reflex : 72 gouttière mobile, 77 section mince, 78 titres 28 px, 79 vide sous hero, 83 photos, 85 fin newsletter.
- Finish : F1 guillemets droits, F3 `text-wrap: balance`, F15 trois largeurs de conteneur, F19 quatre graisses, F20 orpheline, F21 h2 puis h6, F23 meta description.
- Jugées : 6b, 8, 9, 23, 29, 44, 54, 58 (1 160 mots), 63, 66, 69, 77 à 85 : revue en phase 3.

## Axes d'amélioration
Faible coût : titres de pages, langue, adresse unique, description, un seul conteneur. Moyen : carte en rangées, horaires en Schedule, une barre de réservation. Seul le redesign full règle : le système typographique, la composition des pages, le rapport entre photo et texte.
