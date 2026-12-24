# Audit Hallmark · Heger Association · 2026-12-24

Source : https://www.avocatsheger.be (WordPress), `.hallmark/before.txt`, captures `data/avocats/avocats-heger/site-actuel/`. Genre inféré : editorial (cabinet, beaucoup de texte, titres à empattements).

## Lecture en quatre lignes
- Pour quoi : présenter le cabinet ; action unique : le contacter.
- Ce qui reste : six pôles et leurs sous-matières, situations en première personne, avocats, honoraires, coordonnées.
- Ce qui se lit généré : héros de banque d'images, titre animé lettre à lettre, cartes photo identiques (83), carrousels (18), « Excellence » (58, déontologie).
- Ce qui est cassé : bandeau cookies couvrant le mobile, « des ses clients », expérience chiffrée contradictoire, adresse périmée sur la page vie privée.

## Structure d'origine
Multipage : accueil, cabinet, pôles, avocats, honoraires, mémos, outils, contact, vie privée. Héros plein écran photo et titre centré. Ordre d'accueil : héros, six pôles, avocats, valeurs, contact, mémos, coordonnées. Animations : titre, carrousels.

## Findings par tier (before.txt)
- Floor : 48 couleurs et polices hors jetons (326), 7a (66), 33 (17), 40 (14), 26a focus (4), 2a dégradé (3).
- Reflex : 49b (38), 24b (19), 7b (9), 72, 75, 77, 78, 83.
- Finish : apostrophes droites, points de suspension, pas de text-wrap, texte justifié, titres tronqués à 375.
- Jugées : 58 (722 mots sur l'accueil) ; 54 (sous-titres en capitales espacées) ; 46a (30, 80, 90 ans).

## Axes (par coût)
1. Retirer les affirmations interdites et le stock. 2. Jetons, contraste, corps 17 px. 3. Recomposer (seul full le règle) : registre des matières dès le héros, situations en liste.
