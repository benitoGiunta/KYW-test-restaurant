# Audit Hallmark · Englebert · 2026-12-24

**Source.** `data/avocats/englebert-law/site-actuel/` (page.html, captures) et https://www.englebert.info. **Genre inféré** : editorial (doctrine, opinions, colloques : le site publie des textes).

**Lecture.** Pour quoi : un avocat engagé et ses trois matières ; action : appeler ou écrire. Ce qui reste : orange #FB4F14, sans-serif, photos d'Alexis Haulot, trois matières, doctrine, opinions, actualité. Ce qui se lit généré : carrousel d'ouverture (18), trois colonnes de texte, titres bicolores. Ce qui est cassé : bandeau cookies plein écran, menu caché sur bureau, textes gris clair, matières éclipsées par les dossiers nommés.

**Structure d'origine.** Pages : accueil, cabinet, 3 matières, causes, doctrine, opinions, colloques, contact, mentions, vie privée, crédit. Nav : icône menu plein écran + « Contactez-moi » vertical. Hero : slider photo plein écran, nom et boutons de matières centrés (posture Index sur photo). Animations : Swiper, OGL. Copie : première personne, « les droit », « en en droit d'auteur ».

**Findings** (sloplint `--render --before`, détail `.hallmark/before.txt`) : 37 FAIL, 26 REFLEX, 13 WARN.
- Floor : contrastes (40), cibles et libellés sur plusieurs lignes (49, 49b), texte à 10 px (75).
- Reflex : 39b, 44c (hero vide), 77 (sections minces), 78 (titres à 24 px), 79.
- Finish : 58 (610 mots), F1 (apostrophes droites), F19 (5 graisses), F21 (saut de niveau).
- Jugées : 8 (trois colonnes), 18 (carrousel), 23, 29 : réglées par la refonte.

**Axes** (coût croissant) : typographie et contraste ; matières en tête ; suppression des dossiers nommés (déontologie § 2.2) ; carrousel remplacé par une image fixe ; menu visible. Seul `full` règle la hiérarchie.
