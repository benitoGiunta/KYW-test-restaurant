# Révision 1 · Le Royal raw-skills

F1 : 4 corrigés · F2 : 7 corrigés · refusés 0 · impossibles 0. F3 non traités (hors périmètre).

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrigé | `.ligne[hidden], .vin[hidden]` masqués (site.css) | « chouffe » : Chouffe et Chouffe Cherry seuls, 1440 et 390 |
| F1-2 | corrigé | ouverture au clic, au hashchange et à l'arrivée ; repère tenu jusqu'au geste suivant (mouvement.js) | salades, desserts, moules-jumbo : ouvert, haut à 96 px, repère juste, clic et chargement, 1440 et 390 |
| F1-3 | corrigé | « Desserts (suggestions vues en photo, à confirmer) », ancre `#desserts` (data.js) | build, ancre testée |
| F1-4 | corrigé | « Sélection de la carte. » (carte.astro) | build |
| F2-1 | corrigé | `œ` → `oe` ; vins du patron filtrés avec leur crénelage (carte.astro) | « boeuf » : 4 résultats ; « verre » : « Le verre » ; vide : 64 lignes |
| F2-2 | corrigé | un titre, « Relevé sur l'ardoise en 2026, à confirmer » (index.astro). Photo non ajoutée : c'est déjà le héros | capture |
| F2-3 | corrigé | section couronne retirée, trois faits en liste, bières sur fond brique (la-place.astro, site.css) | captures 1440 et 390 |
| F2-4 | corrigé | un surtitre au plus par page ; « 13 » dans la couleur du titre | captures |
| F2-5 | corrigé | plan SVG remplacé par la photo de terrasse (infos.astro) | captures |
| F2-6 | corrigé | héros qualité 45, 960 px au plus sur mobile DPR 3 (Photo.astro, index.astro) | LCP 390, CPU x4, 1,6 Mbit/s : 2,65 s puis 1,63 s ; AVIF 245 Ko puis 117 Ko |
| F2-7 | corrigé | « 64 plats et boissons » (carte.astro) | build |

Contrôles : 0 erreur console ; aucun débordement sur 4 pages à 1440, 1024, 390, 360.
Hypothèse : « à confirmer » devient visible, DESIGN.md R14 mis à jour (la revue prime).
