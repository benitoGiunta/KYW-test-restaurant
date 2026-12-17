# DESIGN : Le Zorba (Jambes), variante portfolio

## Choix du gabarit
Matrice (sur 5) : adéquation positionnement / ambiance / contenu disponible / carte / réservation / signature.

| Gabarit | Pos. | Amb. | Contenu | Carte | Résa | Signature | Total | Remarque |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| guinguette | 5 | 4 | 3 | 5 | 4 | 4 | 25 | brasserie familiale, grill convivial ; table de photos à déplacer ; carte longue réelle ; inutilisé |
| braise | 4 | 3 | 4 | 4 | 4 | 3 | 22 | feu de bois, mais ton sombre de bistronomie ; déjà donné à grill-des-amis |
| maree | 2 | 3 | 3 | 3 | 3 | 2 | 16 | poisson ; déjà utilisé deux fois |
| ardoise | 3 | 3 | 3 | 4 | 3 | 3 | 19 | brasserie à carte unique ; déjà utilisé trois fois |
| velours, comptoir, nocturne, encre, affiche | 1 à 2 | 1 à 2 | | | | | <= 14 | gastronomique, omakase, asiatique ou pizzeria : hors sujet |
| journee, collage, cahier, verger, forno, quatre-mains | 2 à 3 | 2 à 3 | | | | | <= 17 | jours multiples, scène, produits locaux, pizza, quatre mains : signature sans objet |

Décision : **guinguette**. Maison familiale (famille Sopa Ekrem et fils depuis 1982), salle conviviale, grillades au feu de bois, carte
longue (73 lignes), terrasse à parasols sur la façade. La « table » où l'on attrape les photos convient à des assiettes généreuses.
Pas de réservation en ligne : téléphone seulement (le gabarit s'y adapte en retirant le formulaire).

## Sections
- Conservées : marquee d'état, hero poster à objets saisissables, la maison, la table (signature), le menu, avis, manifeste, horaires, finale, pages carte, maison, terrasse, emporter, réservation, 404.
- Retirées : formulaire de réservation de démonstration (aucun outil en ligne), carte longue d'exemple, équipe de chefs, menu dégustation unique.
- Ajoutées : fiche « Avant d'appeler » (règles du flyer 2023 marquées à confirmer), bloc « Fêter un samedi soir » (menu événement, dix personnes), page à emporter réelle (« tous nos plats sont à emporter »).
- Composants créés : objet au trait `brochette` (SVG, même trait 2,4 px) ajouté à `Objet.astro`, utilisé au hero, au loader et à la page à emporter.

## Direction artistique
- Palette Zorba : rouge des nappes (`--c-corail` #e8483a, texte `#bf3022`), bleu grec (`--c-canard` #1d4e89) à la place du canard, lin et paille conservés. Zodiak et Satoshi conservées.
- Hero « À table, à la grecque », slogan italique réel (« brochettes et grillades au feu de bois, depuis 1972 »), finale « Kali orexi ! ».
- Photos : 9 originaux du site client (WebP 1800 px max) + 3 détails recadrés pour compléter les 12 tirages de la table. OG : grillades. Favicon : Z blanc sur bleu grec (pas de logo vectoriel au dossier).
- Contenu : carte réelle intégrale (`src/data/carte.json`, tirée de donnees.json), horaires du site officiel, notes tierces avec source (Restaurant Guru, La Carte), 3 cartes d'avis d'exemple marquées.

## Adéquation estimée : 76 %
1. Ton familial, chaleureux et joyeux du gabarit proche de la maison (nappes rouges, convivialité) ; palette rouge et bleu naturelle pour une table grecque.
2. Carte longue réelle et lisible (lignes pointillées, prix cerclés) ; table de photos adaptée à des assiettes colorées.
3. Pages pratiques claires (téléphone en avant, emporter, événement).
Limites : photos presque toutes en gros plan de plat (peu d'ambiance : 2 vues), 3 tirages en détails recadrés ; pas de logo ni d'équipe en photo ; avis non citables ; terrasse, horaires (flyer 2023 : 11h30-15h / 18h-23h) et règles de table à confirmer ; objets au trait génériques (frites, citron) faute de dessin propre à la cuisine grecque.
