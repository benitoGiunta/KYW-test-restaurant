# Audit Hallmark · Brasserie François · 30/11/2026

Source : https://www.brasseriefrancois.be (HTML sauvegardé et captures de `data/restaurants/brasserie-francois/site-actuel/`). Genre inféré : editorial (brasserie de tradition, ambiance sombre : atmosphérique une fois Darkroom tiré).

## Lecture en quatre lignes
- Pour quoi : donner envie de la brasserie parisienne de la place Saint-Aubain et conduire à réserver une table (Zenchef ou téléphone), le brunch et la salle de réceptions en seconds usages.
- Ce qui reste : le bandeau photo de la table, le logo BF doré, le noir charbon et l'or, la police condensée, la carte complète, le brunch, la salle classée.
- Ce qui se lit généré : trois pictos ronds (adresse, téléphone, horaires) en bande (gate 8), widget Zenchef ouvert en surimpression, pureté #fff/#000 (7a), centrage systématique, carte éclatée en dix sous-pages.
- Ce qui est cassé : widget qui couvre l'écran, 95 requêtes, 1 erreur console, `lang` absent, pas de meta description, réservation par e-mail refusée le jour même.

## Structure d'origine
Sept routes : Accueil, Salle de réceptions et réunions, Notre carte (10 sous-pages), Nos brunchs, Contactez-nous, Réservez une table, Hébergement (externe bnbcity.be). Bandeau photo plein écran, logo centré, trois pictos, textes d'histoire, terrasse. Menu fixe. Peu de photos sur les pages internes.

## Findings (sloplint before : 255 FAIL, 118 REFLEX, 52 WARN, surtout CSS tiers de partage et Facebook)
- Floor : 7a (#fff/#000 purs), 23 (lang, description absents), 26 (titres à fin orpheline à 375).
- Reflex : 8 (bande de trois pictos), 22 (texte justifié).
- Jugées : 44 (hero écrasé par le widget), 58 (mur de texte d'accueil), 85 (réservation noyée).

## Axes d'amélioration
Peu coûteux : lang, description, noindex, contrastes, widget fermé. Seul le full règle : composition (hero, carte en Switcher, réservation permanente), carte unifiée en une page.
