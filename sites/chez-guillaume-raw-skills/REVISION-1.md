# Révision raw-skills · Chez Guillaume · passe 1

Preuves communes : build `pnpm build:site` OK ; script Playwright (reduced-motion) sur accueil, carte, maison, infos à 360, 390, 768 et 1440 px : axe 0 violation, aucun débordement, aucun lien tel/mail sous 24 px, listes semaine et presse sans défilement horizontal ; planches de captures relues à 390 et 1440 px.

| id | décision | ce qui a été changé (fichier) | preuve |
|---|---|---|---|
| R1 | corrige | Mardi allumé ; lundi et mardi « certains … » sans repas complet ; titre « La semaine sous les projecteurs » ; rampe du pied à 7 lampes ; formule du lundi (index, Pied, carte) | captures accueil 390/1440 |
| R2 | corrige | Sous 60rem : semaine et presse en liste verticale, une lampe par ligne (global.css) | débordement des listes 0 ; capture 390 |
| R3 | corrige | Blocs Privatiser et Bon cadeau (infos#offres), renvoi depuis l'accueil, repère « place Saint-Aubain » (infos, index, maison) | grep dist : privatis 2, bon cadeau 2, Saint-Aubain 3 fichiers |
| R4 | corrige | Buffet de janvier, séparateur « ; » (src/donnees.json, data.js) | grep : 0 pancakes, 0 viennoiseries |
| R5 | corrige | « de 11 h 30 à 14 h » (data.js, carte) | grep « 11 h 30 – 14 » : 0 |
| R6 | corrige | Rues et épingle retirées ; panneau adresse + repère, lien « Ouvrir le plan » conservé (infos) | capture infos 390 |
| R7 | corrige | GuiHome.be retiré de la liste de presse (maison) | grep : 0 |
| R8 | corrige | Opacité supprimée (global.css) | axe 0 |
| R9 | corrige | `openingHoursSpecification` depuis les horaires affichés (Base) | grep : 5 pages |
| R10 | corrige | Valeurs en double retirées (accueil, bar), récit d'ouverture supprimé, « Le soir, la salle ouvre à 18 h » | captures |
| R11 | corrige | En-tête compact (112 → 82 px), image du héros 36svh | bas du bouton : 601/640 à 360, 610/664 à 390 |
| R12 | corrige | Fondu de l'image court, moins de recouvrement du titre, arcs fondus sur les côtés | captures accueil |
| R13 | corrige | Deux vignettes retirées (accueil, maison) | captures |
| R14 | corrige | `padding-block` sur tel/mail, numéro insécable, survol des e-mails | 0 lien sous 24 px ; survol non mesuré |
| R15 | corrige | Apostrophes U+2019 (pages, composants, donnees.json) | grep : 0 apostrophe droite dans le HTML |

Écart à signaler dans la donnée source : `data/restaurants/chez-guillaume/donnees.json` (menus[2]) garde le buffet d'octobre ; seule la copie du site est à jour.
À confirmer avec le client : jours réels des spectacles sans repas ; horaires (ceux de la FAQ).
