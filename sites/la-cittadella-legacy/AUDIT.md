# Audit Hallmark · La Cittadella Pizzeria · 2026-12-17

Source : https://www.cittadellapizzeria-srl.be (plateforme Oracle GloriaFood), HTML et captures de `data/restaurants/la-cittadella/site-actuel/`. Genre inféré : editorial (pizzeria de quartier, job book : commander, réserver). Relevé : `.hallmark/before.txt` (1777 FAIL, 757 REFLEX, 74 WARN, surtout le bandeau cookies Oracle et le gabarit plateforme ; CSS externe absent, tells lus sur les captures).

**Lecture en quatre lignes**
1. Pour quoi : commander à emporter ou en livraison à Namur, réserver une table ; action unique : « Voir le menu & commander ».
2. Reste : la photo de pizza en hero, le code ECO-10, les zones de livraison, l'histoire du pizzaïolo, les routes.
3. Se lit généré : bleu acier et orange de plateforme, titres serif centrés, carte blanche flottant sur le hero (3, 8), casse de titre et majuscules (54, 67), horaires en image (58), 687 à 781 mots par page.
4. Cassé : horaires en image illisibles et contradictoires avec la page contact, menu seulement dans le widget, aucune photo de plat réelle hors le hero.

**Structure d'origine** : accueil (hero photo plein écran, carte de deux boutons, promo, horaires en image, qui sommes-nous, commande en ligne, livraison, pied) + /menu, /offres-speciales, /contact, /reservations-de-tables, /commandez-en-avance, /livraison-de-nourriture-a-emporter et 10 pages SEO par quartier. Nav : Menu, Livraison repas, Offres spéciales, Contactez-nous + deux boutons. Posture : Marquee Hero (03), poster photo, calme, sans animation. Mobile 375 : pile simple.

**Findings par tier** : Floor 54/67 (titres et nav en capitales), 58 (687 à 781 mots), 63 (points médians du pied) ; Reflex 8, 9, 44c/79 (hero qui finit à 616 px), 59 (écarts de 70 à 100 px), 75 (texte de 10 px), 77 (sections minces) ; jugées : 6b, 23, 44, 69 (horaires répétés).

**Axes d'amélioration** : peu coûteux, hiérarchie, casse, cookies retirés ; moyens, carte en rangées avec prix ; seul full règle la composition et le système.
