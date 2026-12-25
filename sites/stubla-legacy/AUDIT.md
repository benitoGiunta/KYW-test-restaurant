# Audit Hallmark · Cabinet d’avocats STUBLA · 25/12/2026

Source : copies de https://stubla.law (site-actuel/). Genre inféré : editorial (cabinet, texte d'abord, photos réelles du bureau). Rapport complet : `.hallmark/before.txt` (1225 FAIL, 505 REFLEX, 101 WARN, 7 pages ; polices et CSS distants non chargés au rendu).

## Lecture en quatre lignes
- Pour quoi : faire contacter un cabinet d'avocats fiscalistes à Namur (action unique : appeler ou écrire).
- Ce qui reste : routes, portraits, bureau, logo, pétrole et ocre, Prata et Open Sans, textes factuels, conditions générales, vie privée.
- Ce qui se lit généré : cartes à icônes et « Pourquoi nous choisir » (8, 54), dégradé (2a), blanc pur (7a), `transition: all` (10a).
- Ce qui est cassé : contenu masqué par les animations (62), h1 sous le pli (44b), contraste (40), focus (26a), pas de reduced motion (27).

## Structure d'origine
Multipage : accueil (vidéo plein écran et logo, posture Poster), expertises, équipe, actualités, carrière, contact (formulaire, carte), conditions générales, vie privée, cookies. Nav haute, pied à trois liens, révélations au défilement Divi.

## Findings par tier
- Floor : 26a, 27, 34, 40, 44b, 62, 19 (tirets dans les titres).
- Reflex : 24b (espacements hors échelle), 26b, 37, 39b.
- Finish : 58 (148 mots par écran), F22 (justifié sans césure), F26.
- Jugées (gates § 5) : 8 gabarit héros/cartes/CTA, présent ; 54 slogans, présents ; 63 et 69 répétitions à l'accueil ; 66 images de banque sur Expertises.

## Axes (du moins au plus coûteux)
1. Retirer vocabulaire « expert », « spécialistes », « garantie » et images de banque. 2. Contenu visible sans script. 3. Index des expertises avec ancres. 4. Honoraires lisibles depuis Contact. 5. Système (tokens, type, contraste) : seul le mode full le règle.
