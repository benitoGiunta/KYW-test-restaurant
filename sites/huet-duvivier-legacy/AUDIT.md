# Audit Hallmark · Avocats Huet-Duvivier · 2026-12-25

Source : https://avocatshd.be (copie `.hallmark/site-actuel/`, captures `data/avocats/huet-duvivier/site-actuel/`). Genre inféré : editorial (cabinet familial, texte, peu d'images).

## Lecture en quatre lignes
- Pour quoi : être appelé ou écrit pour un rendez-vous au cabinet de Namur.
- Ce qui reste : coordonnées et permanences au premier écran, page unique à ancres, violet du logo, portraits en robe, histoire de transmission.
- Ce qui se lit généré : eyebrows (54), capitales espacées (67), cartes de matières identiques, chiffres en tuiles, trop de mots par écran (58).
- Ce qui est cassé : avis Google avec étoiles (interdit), pas de mentions légales ni de lien déontologie, titre sur six lignes (44c).

## Structure d'origine
Pages : accueil (ancres domaines, histoire, honoraires, contact, avis, confidentialité) et rgpd.html. Nav collante : logo, six liens, « Appeler le cabinet ». Hero : photo du palais de justice sous voile, titre long, carte consultations à droite. Pas d'animation notable, pas de formulaire. Mobile : libellé d'appel sur 2 à 3 lignes (49a). Copie : 914 mots.

## Findings (`.hallmark/before.txt`)
- Floor : 48 (couleurs hors tokens), 49a, 54, 58, 67, 76 (images de la copie locale non chargées, artefact).
- Reflex : 25, 26b, 44c, 49b, 71, 77, 78.
- Finish / WARN : 29 (verre dépoli), 58, F1, F3, F26.
- Jugées : 8 (gabarit hero puis cartes), 9 (cartes toutes égales), 83 (photo de décor en hero).

## Axes d'amélioration
1. Retirer avis, citation sans auteur vérifiable, chiffres, comptes bancaires (contenu).
2. Mentions légales et lien déontologie (contenu).
3. Matières en index à filets, histoire en lignée de serments, fiches avec portraits réels (composition, mode full).
