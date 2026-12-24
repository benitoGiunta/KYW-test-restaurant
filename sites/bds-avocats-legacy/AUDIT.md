# Audit Hallmark · BDS – Avocats · 2026-12-24

Source : https://www.bds-avocats.be/ (captures data/avocats/bds-avocats/site-actuel/, page.html). Genre inféré : editorial (cabinet, texte suivi, peintures, équipe).

## Lecture en quatre lignes
- But : présenter l'association et faire contacter le cabinet.
- Ce qui reste : logo à barre noire, rail latéral noir avec bloc « Contactez-nous » sauge, peintures bleu-vert, portraits au bord de l'eau, honoraires détaillés.
- Ce qui se lit généré : titres « Explorez nos services variés et personnalisés », carrousel de cartes colorées (18), « équipe d'experts ».
- Ce qui est cassé : premier écran sans téléphone, adresse ni texte ; pages matière vides ; confidentialité vide ; pas de mentions.

## Structure d'origine
WordPress multi-pages (accueil, priorités, matières, avocats, fiches, honoraires, contact, actualités). Nav : rail gauche et bouton « Menu ». Pied : deux adresses, e-mail, téléphone, BCE. Hero : Poster (peinture plein écran, logo). Sections : présentation, équipe, matières, actualité, contact.

## Findings (sloplint --before : 41 FAIL, 14 REFLEX, 4 WARN, détail .hallmark/before.txt)
- Floor : 34 débordement à 320 px ; 40 contrastes 1 à 2,9:1 ; 48 couleurs littérales ; 49a liens de menu sur 2 à 3 lignes ; 58 98 mots sur un écran.
- Reflex : 7b noir et blanc purs ; 25 mesure de 91 signes ; 26b pas d'états ; 39b boutons de 66 px ; 44c et 79 hero vide ; 75 texte à 10 px ; 77 sections maigres.
- Finish : F1 apostrophes droites ; F23 pas de description.
- Jugées : 8 héro, cartes, CTA (séquence gardée, composition neuve) ; 18 carrousel ; 69 coordonnées répétées.

## Axes d'amélioration
Faible coût : téléphone et adresse au premier écran, mentions, confidentialité. Moyen : matières en rangées avec avocats. Seul le full règle : typographie, contrastes, composition.
