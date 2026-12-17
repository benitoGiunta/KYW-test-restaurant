# Audit Hallmark · Le Myconos · 17/12/2026

Source : site actuel http://le-myconos.be/ (WordPress 5.9, thème Twenty Seventeen), HTML sauvegardé et captures dans `data/restaurants/le-myconos/site-actuel/`. Rendu `sloplint --render --before` sur 4 pages : 270 FAIL, 11 REFLEX, 12 WARN (`.hallmark/before.txt`).
Genre inféré : editorial (restaurant familial de quartier, photo et carte), job : book (réservation par téléphone).

## Lecture en quatre lignes
1. Pour quoi : trouver la carte, les heures et le téléphone d'un restaurant grec du piétonnier de Namur ; action unique : appeler le 081 23 19 18.
2. Reste : la façade en bandeau, l'annonce de fermeture, la carte à jour avec prix, les menus de groupes, la page Presse, les 14 allergènes.
3. Se lit généré : thème par défaut sans identité (gates 8, 9), dégradé de fond mauve et bleu (2a), blocs de texte sans composition (58), tirets cadratins (19), coordonnées sous la photo.
4. Cassé : contraste du titre sur la photo (40, 1,9 : 1), aucun focus visible (26a), cartes en PDF seulement, photos 800 px, pas de description (F23), iframe de plan sans titre (33).

## Structure d'origine
Cinq routes : accueil, Menu, Presse, Les Allergènes, Plan. Nav à cinq entrées sous un bandeau photo plein écran. Accueil : annonce de fermeture, bienvenue, coordonnées et horaires en deux colonnes, galerie de 14 vignettes, lien Facebook, liste de liens PDF de la carte, deux menus de groupes en PDF. Pas d'animation de scroll. Mobile : empilé, lisible. Copie : français, « coeur » sans ligature, tirets longs.

## Findings par tier
- Floor : 2a dégradé, 26a focus, 33 svg, 34 overflow, 40/41 contrastes, 44d conteneur à 1920, 48 couleurs hors jetons, 58 mots par écran (109 à 309).
- Reflex : 25 mesure trop large (Presse), 26b états, 39b hauteur des boutons, 49b libellé qui passe sur deux lignes.
- Finish : F19 quatre graisses, F21 h2 puis h4, F23 sans meta description.
- Jugées : 8 et 9 gabarit WordPress, 54 aucune étiquette en capitales hors pied, 63 aucun point médian, 77 une seule section, 80 à 85 rien d'inventé (galerie de vraies photos).

## Axes d'amélioration
Peu cher : meta, focus, contraste, tirets. Moyen : carte en lignes HTML plutôt qu'en PDF, horaires en tableau. Seul le full règle : composition de l'accueil, identité typographique.
