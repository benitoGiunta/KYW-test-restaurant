# Révision 1 · Gecko Thai raw-skills (revue passe 1)

F1 : 6 corrigés. F2 : 9 corrigés. Refusés : 0. Impossibles : 0. F3 hors périmètre.
Preuves : script Playwright à 360, 390, 412, 768, 1024, 1280, 1440 px sur les 5 pages (recouvrement blason/texte, débordement, index, barre), axe à 390 px (0 violation), grep dans `dist/`.

| id | décision | changement (fichier) | vérification |
|---|---|---|---|
| 1 | corrigé | place réservée au blason sur les carrés (`global.css`) | 0 recouvrement mesuré aux 7 largeurs |
| 2 | corrigé | barre à deux actions, « Commander à Grez », Namur seule devant sa carte (`Base.astro`, `Entete.astro`, `mouvement.js`) | barre = « Appeler Namur » volet ouvert (360/390/412) |
| 3 | corrigé | choix Grez/Namur à l'ouverture, lien dans l'index, ancre `#carte-namur` (`carte.astro`) | clic : volet ouvert |
| 4 | corrigé | index sur deux rangs | 0 famille coupée, 89 px de haut |
| 5 | corrigé | fériés dans tableaux, cartes d'adresse et pied (`data.js`, `infos.astro`) | grep `dist/` |
| 6 | corrigé | section traiteur avec photo 13, sans prix ; liens accueil et pied | capture |
| 7 | corrigé | signature sans ville ; les 4 images OG recomposées (même défaut) | planche des OG |
| 8 | corrigé | coupure insécable, blason au coin, marge avant la photo | capture 1440 |
| 9 | corrigé | « propres à la rue de la Halle » | grep |
| 10 | corrigé | bloc rédigé, « Deux adresses », « En bref », formule retirée du hero | grep |
| 11 | corrigé | procédure déduite retirée ; « à Grez-Doiceau » précisé | grep |
| 12 | corrigé | prix Namur analysés, tableau Garniture / Cornet / Boîte (`data.js`, `carte.astro`) | capture |
| 13 | corrigé | « fermé » centré sur deux colonnes, créneaux insécables, tableau réduit sous 400 px | 0 débordement à 360 |
| 14 | corrigé | faux plan supprimé, itinéraire dans chaque carte d'adresse | build |
| 15 | corrigé | en-tête non collant sur la carte mobile, barre abaissée | fixe : 89 + 69 = 158 px (contre environ 220) |

Reste : à 360-412 px, le tableau de prix de Grez défile horizontalement dans son cadre (comportement antérieur, voulu).
