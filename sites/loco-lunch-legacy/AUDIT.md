# Audit Hallmark · Loco (Loco Lunch) · 2026-11-30

Source : site Wix https://www.loco-lunch.be (captures et HTML sauvegardés dans `data/restaurants/loco-lunch/site-actuel/`). Genre inféré : **playful** (sandwicherie à emporter, ton humoristique, logo en aplats colorés).

## Lecture en quatre lignes
1. Pour quoi : choisir un sandwich, un wrap ou une salade à midi et réserver par téléphone avant 11 h. Action unique : appeler.
2. Ce qui reste : l'identité L-O-C-O (quatre tuiles), le ton, les 15 recettes en trois niveaux de prix, les photos de cuisine, les horaires lundi-vendredi 11 h à 14 h.
3. Ce qui se lit généré : transitions `all` et couleurs pures `#000`/`#fff` partout (gates 10a, 7a), polices en littéraux (48), pas d'échelle d'espacement (24b), photos à 61 % de la page sous le hero (83).
4. Ce qui est cassé : `before.txt` relève 110 FAIL (dont 34 : défilement horizontal 980 px à 375, 40 : contraste 2,24:1, 48 : 60 polices en littéral), un script qui lève au chargement ; la page Actu est vide ; le hero est une vidéo ; le texte « Loco c'est… » est tronqué.

## Structure d'origine
Pages : Accueil, Loco, La carte, Business lunch & event, Contact, Actu (vide). Nav horizontale sous le logo, icônes Instagram et Facebook. Accueil : bandeau vidéo, texte « L'aventure… » avec trois photos, bloc « suggestions du moment », deux photos pleine largeur, pied centré. Pas d'animation de scroll marquante. Mobile 375 : débordement horizontal.

## Findings par tier (extraits de `.hallmark/before.txt`)
Floor : 7a, 10a, 33, 34, 40, 48, 50, render. Reflex : 7b, 24b, 39b (liens à 21 px), 44c (hero de 269 px), 59, 83. Finish : F1 apostrophes droites, F2 points de suspension, F3 text-wrap. Jugées : 8 (gabarit hero, texte, images), 54 (eyebrows « Loco c'est… », « Actu »), 58, 77 (deux sections seulement), 83.

## Axes d'amélioration
Faible coût : tokens, `minmax(0, 1fr)`, `dvh`, typographie. Moyen : carte en vraies lignes de données au lieu de cartouches sur photo floue. Seul « full » règle : la composition, le thème et l'ordre des sections.
