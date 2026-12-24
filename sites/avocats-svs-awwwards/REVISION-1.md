# SVS Avocats, awwwards : révision 1 (REVUE-1.md)

F0 : aucun. F1 : 5 corrigés. F2 : 7 corrigés. F3 : hors périmètre.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrigé | Voix du cabinet ; section « Vérifier à la source » remplacée par « Prendre rendez-vous » ; lien annuaire discret dans Mentions (index, cabinet, matieres, mentions) | grep `annuaire` en texte sur dist : seul le lien des Mentions |
| F1-2 | corrigé | Les deux phrases « Aucune matière déclarée » supprimées (index, cabinet) | grep dist : 0 |
| F1-3 | corrigé | Champ `titre` Avocat/Avocate (site.ts, cabinet, JSON-LD de Base) | dist : jobTitle 1 Avocat + 2 Avocate par page |
| F1-4 | corrigé | Adresse cliquable dans le hero ; trait réduit sous 60 rem (index, site.css) | adresse : bas à 476 px sur 390×844, 519 sur 360×740, 547 sur 320×700 ; trait 72 px de haut (390) |
| F1-5 | corrigé | `submit` intercepté, mailto encodé (rendez-vous) ; sans JS, l'adresse reste cliquable | CDP : « Nom : Zoé », « Objet : Congé & préavis » intacts |
| F2-1 | corrigé | `public/og.png` recomposée en Switzer, trait à droite | image relue : aucun recouvrement |
| F2-2 | corrigé | Fils #5f6a71 1,5 px (environ 4,8:1) ; survol/focus d'une matière colore le nom de l'avocat (site.css, index) | capture 1440 ; couleur rgb(178,0,66) |
| F2-3 | corrigé | « Trouvez l'avocat selon la matière. », « Page introuvable. » (index, 404) | grep dist : anciennes formules 0 |
| F2-4 | corrigé | Rideau 0,25 + 0,3 s (motion/setup.ts) ; 0 s en motion réduite (engine/transition.ts) | clic Cabinet : 608 ms jusqu'au rideau masqué (mesure avec latence du clic) |
| F2-5 | corrigé | Liens profonds avocats.be/deontologie et /aide-juridique | curl : 200, titres de page concordants |
| F2-6 | corrigé | Formulation exacte BAJ de Namur (rendez-vous) | relu dans la source |
| F2-7 | corrigé | « Avocats » gardé à côté du sigle sous 30 rem (site.css) | captures 390 ; scrollWidth = 320/360/390 aux mêmes largeurs |

Grep déontologie sur dist : seuls « spécialiste » prouvé et des `%` de CSS ou d'URL.
