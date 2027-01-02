# Révision 1 · raw-skills · INCORЯECT

Périmètre : F0, F1, F2 de REVUE-1.md. Build : `pnpm build:site` OK. Mesures ciblées (Playwright, 360 à 1920) : 0 débordement constaté sur accueil, carte, maison, infos ; 0 erreur console.

| id | décision | changement (fichier) | vérification |
|---|---|---|---|
| R1 | corrigé | Dwight Schrute remplacé par Coucou petite perruche (`index.astro`) | capture : 4 pizzas |
| R2 | corrigé | « Diplômé. » (`data.js`) | grep dist : 0 « comme beaucoup » |
| R3 | corrigé | « Suivez INCORЯECT sur Instagram et Facebook. » (`infos.astro`) | grep : 0 « soirées » |
| R4 | corrigé | mardi 18-21, mercredi à samedi 12-14 et 18-21, « à confirmer » ; phrase du midi retirée (`data.js`, `infos.astro`) | capture Venir et pied ; grep : 0 « Pour un midi » |
| R5 | corrigé | « en ce moment » retiré, « Prix à confirmer » sur la carte | grep : 0 |
| R6 | corrigé | « Photo : Anthony Florio » sous les photos 11 à 14 | grep : 1 mention sur chacune des 4 pages |
| R7 | corrigé | faux plan supprimé ; « Ouvrir le plan » avec les horaires (pas de fond OSM : aucune image vérifiée au dossier) | capture Venir |
| R8 | corrigé | « farine belge des moulins Bodson » | capture |
| R9 | corrigé | baseline dans le hero ; « Pizzas aussi à emporter » (source : Le Fooding, dossier.md) | captures |
| R10 | corrigé | traduction sous la citation | capture |
| R11 | corrigé | voile latéral à partir de 768 px (`global.css`) | contraste minimal du h1 : 5,05 (1024), 4,90 (1440), 4,03 (1920) |
| R12 | corrigé | viewBox du logo recadré sur le mot (`Logo.astro`) | capture agrandie du tracé |
| R13 | corrigé | sous 768 px, la navigation passe en première rangée et sort au défilement ; l'index colle sous l'en-tête | visible : 56 px (au lieu de 113), avec index 104 px (au lieu de 161), à 390 |
| R14 | corrigé | ouverture et communiqué retirés, Gault&Millau ajouté, liens en boîte (`maison.astro`) | liens de 32 à 80 px de haut |
| R15 | corrigé | parcours sans numéros ; 3 valeurs en liste, polaroïd à côté | captures 390 et 1440 |
| R16 | corrigé | salle en briques : La maison seulement ; levain, farine, fermentation : accueil seulement | captures |
| R17 | corrigé | `openingHoursSpecification` avec « À confirmer » (`Base.astro`) | présent dans dist |

Hors liste : écart de 18 px entre l'en-tête et l'index de la carte à 768 px fermé (mesuré : 73 / 73).
F3 (R18 à R21) : non traités, hors périmètre.
Reste à confirmer auprès du restaurant : horaires, prix.
