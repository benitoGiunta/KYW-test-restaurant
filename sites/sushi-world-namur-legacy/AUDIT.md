# Audit Hallmark · Sushi World Namur · 17/12/2026

Source : `data/restaurants/sushi-world-namur/site-actuel/` (page.html Webflow de 70 ko, sans CSS externe, captures desktop et mobile). Sloplint rendu : 50 FAIL, 10 REFLEX, 8 WARN (`.hallmark/before.txt`). Genre inféré : playful (enseigne de sushis créatifs, rose saturé, ton léger ; l'éditorial aurait étouffé le rose).

## Lecture en quatre lignes
1. Pour quoi : présenter l'enseigne et faire réserver (Zenchef) ou commander (FoxyCart) ; action unique : réserver une table.
2. Reste : l'identité rose fuchsia, les photos de plats sur fond rose, les liens Zenchef, carte, franchise, carte cadeau, Instagram, l'e-mail.
3. Se lit généré : H1 découpé lettre par lettre (58), pas de `:focus-visible` (26a), couleurs en dur (48), pas de `overflow-x: clip` (34), hero collé au bord à 1920 (44d), photos à 42 % de la page (83).
4. Cassé : pas de `<title>`, texte peint sous un bouton (73), contraste 3,45 à 3,76:1 (40), image de tête chargée en lazy, fautes (« Reservations », « Rendez nous visite »).

## Structure d'origine
One-page Webflow : hero plein écran fond rose (nav blanche transparente, panier), accroche, bloc franchise, carrousel de 7 restaurants (adresse, carte Maps), commande en ligne, Instagram, pied. Pages liées : /menu et 9 catégories, /franchisenos-restaurants, /cartes-cadeaux, /franchise. Animations : Lottie, OGL (WebGL), Swiper. Mobile : hero portrait plein écran, burger et panier. Copie : peu de texte propre à Namur.

## Findings par tier
- Floor : 26a, 34, 40, 44d, 48 (29 occurrences), 73.
- Reflex : 24b, 26b, 39b, 49b, 83.
- Finish : F19 (4 graisses), F20 (orpheline), F21 (h1 puis h5), 28a.
- Jugées (lues sur les captures) : 6b non (pas de vh figé lisible), 8 oui (hero, carrousel, CTA), 9 oui (centré), 23 sans objet, 29 non, 44 hero sans marge à 1920, 54 non, 58 oui (h1 à 16 mots), 63 non, 66 non, 69 non, 77 oui (0 section lisible), 78 non, 79 à vérifier, 80-82 non, 83 oui, 84 non, 85 non.

## Axes d'amélioration
Par coût : title et description (nul) ; focus, contraste, tokens, overflow (faible) ; h1 en un seul bloc de texte (faible) ; photos à un tiers (moyen). Seul le full règle : la composition du carrousel de chaîne, qui n'a pas de sens pour un restaurant namurois, et la hiérarchie des plateaux, absente de la page d'accueil d'origine.
