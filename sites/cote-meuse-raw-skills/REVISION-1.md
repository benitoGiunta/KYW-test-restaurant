# Révision 1 · Côté Meuse · raw-skills (30/12/2026)

Source : `REVUE-1.md`. Aucun F0. F1 et F2 : 10 corrigés, 0 refusé, 0 impossible. F3 hors périmètre (non traités, sauf la phrase du chapeau de la carte, F3 n° 11, remplacée par la correction 2).

Vérification : build OK ; `grep` sur `dist/cote-meuse/raw-skills/` ; mesure Playwright des 5 pages à 1440, 768, 390 et 360 px (mouvement réduit) ; planche accueil, carte et bateau à 1440 et 390.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1.1 | corrige | Menu de fête comme exemple, sans date ni JSON-LD `Event` (`data.js`, `carte.astro`) | `startDate`, « 31 décembre », « Réveillon » : 0 dans `dist/` |
| F1.2 | corrige | « Carte de l'été 2026 (dernier menu publié) » sur l'accueil et la carte (`data.js`, `index.astro`, `carte.astro`) | « dernier menu publié » présent, planche |
| F2.3 | corrige | Mises en bouche hors de la liste, 4 services numérotés (`carte.astro`) | planche : 1 à 4 |
| F2.4 | corrige | « Réservez votre table à bord » | 1 occurrence, ancienne phrase : 0 |
| F2.5 | corrige | `sizes` multiplié par le ratio de la source, largeurs jusqu'à 1600 px (`Hublot.astro`) | agrandissement maximal mesuré : 1,03 (contre 2,1) |
| F2.6 | corrige | Seule la première lettre du repère passe en minuscule (`data.js`, `Pied.astro`, `infos.astro`) | « l’enjambée » : 0, « l’Enjambée » : 7 |
| F2.7 | corrige | « De 100 à 150 personnes en événement, sur tout le bateau » | ancienne phrase : 0 |
| F2.8 | corrige | Cercles limités à 16rem ; sous 760 px, blocs rectangulaires compacts (`site.css`) | 256 px à 1440 ; 148 px de haut à 390 et 360 |
| F2.9 | corrige | Sous 760 px, en-tête non collant et opaque (`site.css`). Il mesure toujours 106 px mais défile avec la page | `position: relative` à 390 et 360 |
| F2.10 | corrige | « Le bateau » : titre et chapeau au-dessus de la photo, en deux colonnes dès 900 px, sans chevauchement (`site.css`) | planche 1440 et 390 |

Débordement horizontal : 0 sur les 20 mesures. `DESIGN.md` mis à jour (R14, R16).

Conséquence à noter : sur mobile, « Réserver » n'est plus visible en permanence (il reste en tête de page, dans les appels et au pied).
