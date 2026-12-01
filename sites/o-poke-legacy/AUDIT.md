# Audit Hallmark · O-Poké · 2026-12-01

**Source** : https://www.o-poke.be (capture 01/12/2026, `data/restaurants/o-poke/site-actuel/`). Pages : / (menu), /review, /contact, /colofon. C'est un site de commande Takeaway.com en marque blanche (jQuery, swiper, Next), pas un site de restaurant. `sloplint --before` sur les quatre HTML sauvegardés : 149 FAIL, 27 REFLEX, 17 WARN (`.hallmark/before.txt`). Rendu partiel : le CSS et les polices d'origine ne se chargent pas hors ligne, les captures PNG du dossier font foi pour le visuel.

**Genre inféré** : playful (poké bowls, cuisine rapide et colorée, à emporter). Pas de réservation de table : l'action unique est « Commander en ligne » (Takeaway.com).

## Lecture en quatre lignes
1. Pour quoi : commander un repas ; l'action est le bouton bleu « Commandez en ligne » à droite de la carte.
2. Ce qui reste : le bandeau de bowls, le logo rond, les huit catégories de la carte avec prix, les quatre pages et leurs liens, les horaires (/contact), la TVA (/colofon), 2 avis et « 5 étoiles sur 276 avis ».
3. Ce qui se lit généré : fond de marque blanche sans présentation, prix orange et bouton bleu sans lien avec la photo (7a, 8), bannière cookies pleine largeur de 5 lignes (58, 77), quatre familles de polices (37), eyebrows « Contact » (54).
4. Ce qui est cassé : logo qui ne charge pas hors ligne (76), un script qui lève une erreur (google_tag_manager), aucune photo propre, aucune composition des bowls.

## Structure d'origine
Page menu à onglets (8 catégories, carrousel horizontal), colonne droite avec le bouton de commande, bandeau photo en tête avec logo carré blanc et nom, nav à quatre liens (Menu, Avis, Contact, Mentions légales) en capitales, pied minimal de liens légaux. Aucune animation. Mobile 375 : même structure empilée. Copie : titres de plats, prix, « Consigne de (€ 0,00) » (bruit de plateforme, abandonné).

## Findings par tier
- Floor : 7a (blanc pur), 34, 54 (eyebrows), 58 (171 mots sur un écran), 62 (état caché sans classe js), 76 (image qui ne charge pas).
- Reflex : 24b (paddings hors échelle), 25 (mesure trop large), 26b, 37 (quatre familles), 39b, 49b, 77, 79.
- Finish : contraste 3,05:1 sur les puces sélectionnées (40), guillemets droits (F1), h1 puis h3 (F21).
- Jugées (gates.md § 5) : 8 (gabarit de marketplace), 9, 44, 54, 58, 63, 66, 69 (horaires dits une fois), 77 à 85 : la page n'a ni présentation ni fin (pas de bloc horaires, adresse et commande sur la page menu).

## Axes d'amélioration, par coût
1. Peu coûteux : tokens couleur et police, fin des états cachés, retrait de la bannière cookies de plateforme (Floor, 7a, 37, 62).
2. Moyen : hero avec titre et index de la carte à la place du bandeau ; prix en chiffres, lignes de carte lisibles au téléphone ; horaires et adresse en fin de page.
3. Seul « full » règle : l'identité (aucune), la hiérarchie de la carte, la fin de page, le pied de page.
