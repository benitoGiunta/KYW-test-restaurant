# Audit Hallmark · Brasserie Sauvenière (Les Grignoux) · 2026-12-18

**Source** : grignoux.be, portail multi-cinémas (Astro/Next, three, jQuery), modale de choix Namur/Liège, bandeau cookies, menu à 12 entrées ; page `fr/brasserie-sauveniere` sauvegardée (`.hallmark/site-actuel/`) et captures `data/restaurants/les-grignoux/site-actuel/`. Le passage `sloplint --before --render` n'a pas été lancé (HTML dynamique, CSS externe absent) : les tells sont lus sur les captures `desktop-haut.png`, `mobile-haut.png` et le dossier.

**Genre inféré** : editorial (brasserie culturelle adossée à un cinéma d'art et essai, ton de programme et d'affiche).

## Lecture en quatre lignes
1. Pour quoi : savoir ce que l'on mange et boit avant ou après un film ; action unique : venir (pas de réservation, service au comptoir).
2. Ce qui reste : les routes brasserie (Café Le Parc, Brasserie Sauvenière, Caféo, Ciné P'tit Dej), la carte et ses prix, les horaires, le téléphone, Facebook, les engagements.
3. Ce qui se lit généré : portail dense sombre, pastilles de couleur, modale plein écran (gate 4 et 18 : contenu bloqué), « hero » occupé par l'affiche de film.
4. Ce qui est cassé : modale de région et cookies bloquants au premier écran, erreur console masonry, carte seulement en PDF.

## Structure d'origine
Portail sombre : logo, quatre pastilles rondes (une par cinéma), 12 entrées de menu, slider d'affiche, grille de films. La brasserie occupe un onglet « Brasseries » puis une fiche texte. Pas de réservation. Mobile 375 : menu replié, modale identique. Copie : sérieuse, factuelle, claire sur les prix.

## Findings par tier (lus sur captures)
- Floor : contenu masqué par modale au chargement ; cookies en bandeau bas (F: contenu non lisible avant choix).
- Reflex : carrousel d'affiches auto (18) ; pastilles de couleur sans texte porteur ; menu à 12 entrées (nav surchargée).
- Finish : peu de photos de plats, une seule photo de salle correcte par établissement.
- Jugées § 5 : 8 (gabarit portail), 23 (surcharge de nav), 54 et 58 non applicables, 69 (horaires dispersés entre pages).

## Axes d'amélioration
Peu coûteux : sortir la brasserie du portail (site propre), carte en HTML, horaires en tableau. Moyens : photographie de plats (absente). Full seulement : système typographique et chromatique propre à la brasserie plutôt qu'au cinéma.
