# Révision awwwards · CITALEX · passe 1 (révision ciblée de REVUE-1.md)

Bilan : 11 findings F1/F2 corrigés, 0 refusé, 0 impossible. Aucun F0. F3 (12 à 15) hors périmètre, non traités.

| id | décision | ce qui a été changé (fichier) | preuve |
|---|---|---|---|
| 1 | corrigé | titre « Les matières du cabinet » (`pages/index.astro`) | grep `dist/` : « Votre question » absent |
| 2 | corrigé | `.cours__liste li { max-width: none }` (`styles/site.css`) | 1440 : bord droit du li à 1407 px |
| 3 | corrigé | fil vertical lié au défilement le long des matières, un repère par ligne ; un fil horizontal de part et d'autre de « À qui parlerez-vous ? » (`Fil.astro`, `motion/fil.ts`, `index.astro`, `site.css`). Sans `non-scaling-stroke` sur le vertical (tracé décalé du point sinon) | captures 390 et 1440 : point sur la tête du trait, `is-trace` en fin de course |
| 4 | corrigé | bloc « Écrire au cabinet », lien vers l'ancien site et champ `formulaire` supprimés ; « Par téléphone, au numéro du cabinet. » (`rendez-vous.astro`, `data/site.ts`) | grep `dist/` : « formulaire du cabinet », « contactez-nous » absents |
| 5 | corrigé | `aria: 'none'` pour les découpes en lignes et mots (`engine/reveal.ts`) | axe : 0 violation, 7 pages à 360, 390, 768, 1440 |
| 6 | corrigé | retrait d'une ligne sur deux supprimé (`site.css`) | captures : noms alignés |
| 7 | corrigé | `.note`, sous-titre d'en-tête, Menu et numéro à 17 px au moins (`site.css`) | 0 texte sous 17 px hors pied KYW |
| 8 | corrigé | noms des avocates, numéro géant et numéro du pied à 44 px de haut (`site.css`) | mesure : 44 px à 390, 60 px à 1440 pour le numéro du pied |
| 9 | corrigé | phrase de 2005 sous le titre (`index.astro`, `site.css`) | capture duo 1440 |
| 10 | corrigé | photo d'équipe sur 7 colonnes, membres à droite ; toge en colonnes 7 à 12, rapprochée du titre. La toge reste à 400 px : largeur de la source, pas d'agrandissement | capture pleine page `/cabinet/` 1440 |
| 11 | corrigé | « Telles que le cabinet les présente. » supprimée (`matieres.astro`) | grep `dist/` : absente |

Contrôles : build OK ; `scrollWidth` sans débordement sur les 7 pages aux 4 largeurs ; aucune erreur console ; grep déontologie § 9 : seules les occurrences du cabinet déjà admises par la revue.
