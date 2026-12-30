# Révision 1 · Les Terrasses du Prince (raw-skills)

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| R1 F0 | corrigé | Citation attribuée au seul titre de Paris Match ; DH à part avec son vrai titre (`pages/maison.astro`) | capture citation 390 et 1440 |
| R2 F1 | corrigé | Second rang de navigation sous 768 px, `--entete` 6.25rem (`styles/global.css`) | 5 pages à 360 et 390 : 3 liens de 44 px, débordement 0, en-tête 100 px |
| R3 F1 | corrigé | `picture source { display: none }` (`global.css`) | photos côte à côte à 360, 390, 768, 1440 (x mesurés), captures |
| R4 F1 | corrigé | Index, `hashchange` et ancre au chargement ouvrent la rubrique ; `scroll-margin-top` sous l'index mobile (`pages/carte.astro`, `global.css`) | clic « Desserts » : `open` vrai, titre sous l'index ; `#a-boire` ouvert |
| R5 F2 | corrigé | `tabindex="0"` et `aria-label` sur la liste (`pages/index.astro`) | tabIndex 0 mesuré (axe non relancé) |
| R6 F2 | corrigé | « Centre de Gembloux » retiré, route droite, « Schéma sans échelle » (`pages/infos.astro`) | capture plan, grep dist |
| R7 F2 | corrigé | Faits de 2021-2022 au passé, chapeau compris (`pages/maison.astro`) | grep dist |
| R8 F2 | corrigé | « habille la salle », titre sans « d'un bout à l'autre » (`pages/index.astro`) | grep dist |
| R9 F2 | corrigé | Tuile miroir raccordable (`assets/photos/le-papier-peint.jpg`) | captures héros et 404 : plus de coupure nette (symétrie visible à la jointure sur la 404) |

F3 (R10 à R19) hors périmètre de cette passe ; R10 réglé avec R7. Console : 0 erreur sur 5 pages à 4 largeurs. Pas de QA complète ni d'axe : revue suivante.
