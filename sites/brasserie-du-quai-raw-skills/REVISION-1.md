# Révision raw-skills · La Brasserie du Quai · passe 1 (ciblée F0/F1/F2, 2027-01-01)

F0 : aucun. F1 : 4 corrigés. F2 : 8 corrigés. F3 non traités (hors périmètre).

| id | décision | ce qui a été changé (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrige | titre de la famille indexé avec chaque plat, apostrophes normalisées (`src/scripts/carte.js`) | huîtres 3, huitre 3, écailler 16, plateau 6 |
| F1-2 | corrige | rail sur une rangée à toutes les largeurs ; casier ouvert sur les deux colonnes (`carte.astro`) | 1440 et 390 : titre à 186 px, rail à 136 px, `elementFromPoint` touche le titre |
| F1-3 | corrige | deux `OpeningHoursSpecification` communs aux saisons (`data.ts`, `Base.astro`) | dist : 12:00-14:30 et 18:00-21:30 |
| F1-4 | corrige | pied et clôture citent les deux saisons ; « En ce moment » posé côté client (`data.ts`, `infos.astro`) | au 1er janvier : « De novembre à avril » ; rien sans JS |
| F2-1 | corrige | fondu sur la seule liste, fond du rail opaque (`carte.astro`) | capture 390 et 1440 |
| F2-2 | corrige | espaces insécables dans les guillemets (`data.ts`) | 0 espace sécable dans le HTML |
| F2-3 | corrige | « plats » / « variétés » (`carte.astro`) | grep dist |
| F2-4 | corrige | plateaux ouverts par défaut, rail d'une rangée limité à la zone de la carte (`.carte-zone`) | rail 64 px de haut, quitte l'écran au bloc allergie |
| F2-5 | corrige | lien « Bon cadeau » (pied et Infos) vers la page du site actuel | grep dist |
| F2-6 | corrige | « Relevé du 1er janvier 2027 », casse de phrase (noms propres gardés) (`data.ts`) | grep dist |
| F2-7 | corrige | `tabindex="0"` et nom accessible sur `.selection` | axe 390 et 320 : plus de `scrollable-region-focusable` (reste F3-2) |
| F2-8 | corrige | nom en texte sur deux lignes sous 860 px, masqué visuellement sous 22 rem (`global.css`) | 360 et 390 : 120x31 px, débordement 0 |
