# Audit Hallmark · Brasserie Le Bovesse · 2026-12-11

Source : lebovesse.be (Duda, jQuery/Bootstrap), HTML sauvegardé (`.hallmark/site-actuel/`), captures du dossier. Genre inféré : editorial (consommateur, réservation), le thème tiré (Squeeze) impose playful. Sloplint `--before` : 362 FAIL, 380 REFLEX, 16 WARN (`.hallmark/before.txt`).

## Lecture en quatre lignes
- Pour quoi : réserver une table ou consulter la carte d'une brasserie de Jambes ; action unique : réserver (Zenchef, téléphone).
- Ce qui reste : le nom, le vert sapin, les photos du client, la carte complète avec prix, l'adresse, les horaires, le widget Zenchef.
- Ce qui se lit généré : hero plein cadre photo, titre centré et sous-titre en capitales espacées (54, 67), trois pictogrammes icône + texte (3), 761 mots sur la carte (58), 27 sections (59), 15 sections minces (77), photos à 67 % de la page (83).
- Ce qui est cassé : widget Zenchef qui masque le haut à droite, TVA « BE0000000000 » (placeholder), coquilles dans la carte, page de 2,5 Mo, logo 379 px.

## Structure d'origine
Trois pages : Accueil (one-page : hero photo d'escalope, À propos, boutons Notre menu / Menu des fêtes, Terrasse et vérandas, Notre cuisine, À emporter, Réservation, Contact et horaires), Menu, Contact (avec formulaire). Nav : Accueil, Menu, Contact, Facebook, Instagram. Pas d'animation au scroll. Mobile 375 : une colonne, widget Zenchef en surimpression.

## Findings par tier
- Floor : 34 (overflow), 48 (couleurs littérales), 26a (focus), 7b (blanc pur, x23), 24b (échelle 4 px, x334).
- Reflex : 37 (8 familles de polices), 39b (champs 40 px), 44c (hero à 391 px de 900), 59 (écart 0 entre sections), 71, 77, 83.
- Finish : F1 (apostrophes droites), F3 (pas de text-wrap balance), F19 (4 graisses), F21 (h3 puis h6).
- Jugées : 8 (hero, trois cartes, appel), 54 (eyebrow en capitales), 58 (copie), 63, 69 (horaires dits deux fois).

## Axes d'amélioration
1. Coût faible : corriger coquilles, apostrophes, hiérarchie de titres, tokens. 2. Moyen : carte en rangées avec prix tabulaires, horaires en liste. 3. Full seulement : nouveau système (thème, type, composition), hero en comptoir avec la réservation.
