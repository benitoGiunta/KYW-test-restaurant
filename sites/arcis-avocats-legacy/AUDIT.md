# Audit Hallmark · Arcis Avocats · 2026-12-24

Source : https://arcis-avocats.be/ (rendu par --url ; HTML copié dans `.hallmark/site-actuel/`). Genre inféré : editorial (cabinet à deux, texte et portraits).

## Lecture
1. Pour quoi : trouver l'avocate de sa matière et la joindre (téléphone, e-mail, WhatsApp).
2. Ce qui reste : photos professionnelles, biographies, bibliographie, contacts directs, bleu-vert du logo, ordre des sections.
3. Ce qui se lit généré : compteurs « 10+ » et « 100+ » (46a), témoignages (46a), grille de tuiles à icône (3), listes à coches, promesses génériques.
4. Ce qui est cassé : pages matières vides, hero au-delà de l'écran (44c), texte au bord à 375 (72), police de repli dans les captures.

## Structure d'origine
Une page (introduction, chiffres, avocates, matières à filtres, valeurs, témoignages, contact, « Arcis ? »), deux fiches, douze pages matière sans texte, mentions, confidentialité (texte WordPress par défaut). Nav d'ancres, pied à colonnes. Hero : texte à gauche, photo du duo à droite. Posture calme.

## Findings par tier (`.hallmark/before.txt` : 65 FAIL, 25 REFLEX, 15 WARN ; beaucoup viennent du CSS WordPress)
- Floor : 46a (chiffres, témoignages), couleurs hors tokens, contraste 3,35:1 sur le dégradé des chiffres.
- Reflex : 24b, 25, 26b, 44c, 59, 71, 72, 75.
- Finish : 40, 41, 49, 58 (2031 mots), 77, F1, F3, F19, F26.
- Jugées : 8 (hero, cartes, contact), 54 (surtitres), 69 (valeurs répétées), 80-85 sans objet.

## Axes d'amélioration (coût croissant)
Retirer chiffres et témoignages ; corriger mentions et confidentialité ; remplacer les tuiles de matières par un registre matière / avocate ; recomposer le système (seul le mode full le règle).
