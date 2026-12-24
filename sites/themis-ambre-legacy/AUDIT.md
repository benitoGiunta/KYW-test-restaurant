# Audit Hallmark · Themisambre · 24/12/2026

Source : https://www.themisambre.be/ (page sauvegardée, rendu `--before`, captures `data/avocats/themis-ambre/site-actuel/`). Genre inféré : editorial (cabinet, texte long, honoraires publiés).

## Lecture
- Pour quoi : joindre le cabinet (action unique : appeler ou écrire).
- Reste : la question « Un litige en cours, un conflit né ou à naître ? », la liste des matières et des litiges, portraits, honoraires détaillés, informations légales.
- Se lit généré (gates) : slider et devise (18), grilles d'icônes (3), capitales et tons de thème WordPress (48 x102, 40 x15), deux boutons pleins (F4).
- Cassé : pages de matières vides, page famille « en cours de rédaction », arguments interdits (experts, garantie de chances, 35 ans, pourcentages), aucune politique RGPD, pas de meta description (F23).

## Structure d'origine
Pages : accueil, cabinet (présentation, équipe, domaines, honoraires, conditions, informations légales, déontologie), droit (famille, civil et entreprises), médiation, contact, actualités. Nav : bandeau de contacts puis menu. Pied : logo, liens, coordonnées. Hero : slider photo puis bandeau question + bouton. Animations : slider et reveals. Images : photos d'ambiance et portraits. Copie : longue, redondante.

## Findings (before.txt : 146 FAIL, 53 REFLEX, 12 WARN ; feuilles de style non chargées en local, lecture complétée sur captures)
- Floor : 48 (x102), 40 (x15), 7a (x5), 34, 38i, 44b, 44d, 49a, 58.
- Reflex : 25, 26b, 39b, 44c, 49b, 59, 71, 72.
- Finish : 58 (904 mots sur l'accueil), 77 (sections), F21 (h2 puis h4), F26.

## Améliorations par coût
1. Retirer les arguments interdits et les clichés. 2. Une composition en registre pour les matières. 3. Contacts au premier écran. 4. Honoraires en entier, lisibles. 5. Seul `full` règle la typographie et la couleur.
