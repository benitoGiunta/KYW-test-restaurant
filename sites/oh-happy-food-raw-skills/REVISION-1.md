# Révision 1 · Oh Happy Food · raw-skills

Périmètre : F0, F1, F2 de REVUE-1.md (F3 non traités). Vérification : build, mesure Playwright des 4 pages à 360/390/768/1024/1440 px, planches 390 et 1440.

| Finding | Décision | Changement (fichier) | Preuve |
|---|---|---|---|
| F0-1 plan faux | corrigé | SVG retiré, fiche adresse + itinéraire (infos.astro, global.css, DESIGN.md) | aucun `svg.plan` sur les pages |
| F1-1 positionnement mobile | corrigé | 6 ingrédients sur 2 colonnes (global.css, mouvement.css) | « sans gluten », « index glycémique », « vegan » présents à 360/390 |
| F1-2 nav rognée | corrigé | « Réserver », masque et défilement retirés (data.js, global.css) | nav 320/320 à 360, 350/350 à 390 |
| F1-3 tarifs | corrigé | prix fixe parent-enfant, prix de départ teambuilding (ateliers.astro) | planche |
| F1-4 procédure inventée | corrigé | chapeau et appel réécrits (infos.astro) | planche |
| F2-1 sur demande | corrigé | limité aux ateliers à thème et traiteur, « à voir avec Gwen » (aucun « sur demande » dans le dossier) | planche |
| F2-2 8 personnes | corrigé | ajouté aux ateliers à thème, une fois sur la carte teambuilding (ateliers.astro, data.js) | planche |
| F2-3 prix ambigu | corrigé | « Atelier parent-enfant : 65 € le duo » (data.js) | planche |
| F2-4 petites mains | corrigé | retiré (index.astro) | build |
| F2-5 listes répétées | corrigé | liste teambuilding supprimée, coches au parent-enfant (ateliers.astro, data.js) | planche |
| F2-6 « 6. » | corrigé | retiré (index.astro) | build |
| F2-7 indice de défilement | corrigé | ordre CSS, `tabindex` et `aria-label` sur la liste | indice visible à 360, 390, 768 ; masqué à 1024+ |
| F2-8 flèches | corrigé | `.pied a.lien-externe` en inline-flex | 0 flèche à la ligne |
| F2-9 phrase du client | corrigé | citée sur Gwen (gwen.astro) | présente aux 5 largeurs |
| F2-10 « 5 » orphelin | corrigé | supprimé, fiche centrée (gwen.astro, global.css) | planche |

Bilan : 15 corrigés, 0 refusé, 0 impossible. Pas de débordement horizontal aux 5 largeurs. axe non relancé (revue suivante). Les images de la plaque sont vides sur les captures pleine page faites sans défilement (chargement différé présumé, non vérifié).
