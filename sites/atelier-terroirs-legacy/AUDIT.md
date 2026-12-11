# Audit Hallmark · L’Atelier Terroirs · 11/12/2026

Source : site Odoo atelierterroirs.be (HTML sauvegardé + captures `data/restaurants/atelier-terroirs/site-actuel/`). Genre inféré : playful/editorial chaleureux (restaurant de terroir, mascotte dessinée) ; genre de sloplint : editorial pour l'avant, playful pour l'après.

## Lecture en quatre lignes
1. Pour quoi : réserver une table (bouton flottant, bouton hero, nav) ; action unique : réserver.
2. Reste : barre verte en pilule, vert profond + terracotta + crème, mascotte moulin à poivre, 8 routes, carte et prix réels.
3. Se lit généré : gabarit Odoo (hero photo sombre + logo vert illisible, bandeau carte-cadeau en pleine largeur), gates 48, 58, 76, 77.
4. Cassé : snippet dynamique visible (« Votre snippet dynamique s'affichera ici… »), agenda vide, script `watch3rdPartyScripts` en erreur, cookies qui masquent le bas, défilement horizontal mobile (422 px pour 390).

## Structure d'origine
Pages : accueil, La carte, Événements, Salles, Plats à emporter, Partenaires vignerons, Contact, Réservation (+ menu des Fêtes sur sous-domaine). Nav : pilule verte, 6 liens + téléphone + « Réservation ». Hero : photo du bar sombre, logo vert sur photo. Pas d'animation au scroll. Copie : propre, gardée.

## Findings (before.txt, 32 FAIL, 7 REFLEX, 7 WARN)
Floor : 48 (couleurs en ligne), 49a (libellé cookies sur 2 lignes), 58 (162 mots sur un écran), 76 (image absente), render (script en erreur). Reflex : 26b, 39b, 44c (hero déborde 900 px), 49b, 59 (écart de sections 16 px), 77 (section mince). Finish : 28a (première image lazy), F1/F2 (guillemets droits), F21, F26.

## Axes d'amélioration
Peu coûteux : tokens, typographie, espacement, hero d'une seule hauteur, carte en Rows. Réservé à full : composition du hero (compteur), système de surfaces (tuiles), pied.
