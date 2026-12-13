# Audit Hallmark · Gecko Thai Kitchen · 2026-12-13

Source : http://www.geckothai.be (Weebly, jQuery, Bootstrap), captures et HTML dans `data/restaurants/gecko-thai/site-actuel/`. Genre inféré : playful (traiteur à emporter, deux adresses, cuisine populaire), rendu editorial écarté faute de table à vivre.

**Lecture en quatre lignes**
- Pour quoi : choisir entre Namur et Grez-Doiceau, voir la carte, appeler ou commander en ligne (Grez-Doiceau seulement).
- Ce qui reste : deux restaurants, six routes (accueil, Namur, Grez-Doiceau, Galerie, Contact, Traiteur), cartes par établissement, wiring tel/mailto/commande en ligne/TripAdvisor/Google Maps, texte du client.
- Ce qui se lit généré : fond bois illustré sous un texte blanc, pas de h1 (gates 44, 58), étiquettes « Horaire d'ouverture » en capitales espacées (54), logos carrés comme seul contenu de l'accueil.
- Ce qui est cassé : 41 FAIL sloplint (voir `.hallmark/before.txt`), dont pas de focus visible (26a), débordement à 320 px (34), images absentes (76), script qui jette `_W is not defined`.

**Structure d'origine** : accueil = choix de restaurant (deux logos orange sur fond bois), pages Namur et Grez-Doiceau (hero, horaires, qui sommes-nous), galerie, contact (formulaire nom, e-mail, message), traiteur ; carte fragmentée en une page par catégorie. Mobile 375 : colonnes empilées, texte peu lisible sur l'illustration. Pas d'animation de scroll. Lien « Se connecter » (boutique Weebly) : abandonné (dropped).

**Findings (before.txt)** : Floor 7a, 26a, 34, 48, 49a, 63, 76 ; Reflex 24b, 26b, 39b, 75 ; Finish F3 ; jugées : 54 (capitales espacées), 58 (hero sans phrase), 69 (horaires dits trois fois), 77 (0 section).

**Axes d'amélioration** : peu coûteux, un h1, des horaires lisibles, une carte unique par lieu ; coûteux, rendre la carte filtrable et la commande en ligne de Grez-Doiceau visible dès l'accueil ; seul « full » règle la composition (fond illustré remplacé par des cellules primaires).
