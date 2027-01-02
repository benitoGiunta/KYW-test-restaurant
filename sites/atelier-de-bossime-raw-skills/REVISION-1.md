# Révision 1 · L'Atelier de Bossimé, raw-skills

0 F0 · 5 F1 corrigés · 9 F2 corrigés (F2-4 partiel à DPR 3, limite des sources) · 0 refusé · F3 non traités.

| id | décision | changement | preuve |
|---|---|---|---|
| F1-1 | corrigé | `.e-accent` retiré du h1 (index.astro, global.css, mouvement.css ; DESIGN.md mis à jour) | capture 1440, 1024, 390 |
| F1-2 | corrigé | dès 900 px : colonne de titre à la largeur du mot le plus long, photo à droite jusqu'au bord | écart texte/photo 24 px au moins à 900, 1024, 1280, 1440, 1600, 1920, 2560 ; h1 92 px à 1440 |
| F1-3 | corrigé | `.appel p { margin-inline: auto }` | décalage des centres h2/p : 0 px |
| F1-4 | corrigé | « Composez votre menu sur le livret remis à table… » | source |
| F1-5 | corrigé | bande d'assiettes `tabindex="0"` et `aria-label` | axe 390 : aucune violation serious |
| F2-1 | corrigé | h2 « Midi et soir en semaine, le samedi soir » | source |
| F2-2 | corrigé | plan : ferme à l'est, légèrement au sud | capture |
| F2-3 | corrigé | texte d'appel : menus midi en semaine, soir du lundi au samedi | source |
| F2-4 | partiel | `Photo.astro` : `sizes` multiplié selon le recadrage ; façade 1100 px | 1440 DPR 1 (hors façade) : aucun > x1,1 ; façade x0,80 ; carte à 390 DPR 3 : x1,35 à x1,75 (sources de 600 à 800 px de haut) |
| F2-5 | corrigé | JSON-LD `openingHoursSpecification`, ouvertures seules (fermeture inconnue selon `manques`) | build |
| F2-6 | corrigé | bloc « Bon à savoir » (escalier, groupes, chiens) | capture |
| F2-7 | corrigé | distinction attribuée à Ludovic Vanackere | source |
| F2-8 | corrigé | bandeau remplacé par un paragraphe, « 8 tables » retiré | build |
| F2-9 | corrigé | en-tête mobile sur une rangée | hauteur 57 px (95 avant) ; 360 et 390 sans débordement |

En plus : en-tête rendu opaque (axe signalait 4,38:1 sur le lien actif après défilement).

Restes, non traités : à 320 px, débordement de l'accueil (347 px) et du tableau des horaires de Venir (352 px). À 64 px de large, la sous-ligne du logo mobile est peu lisible.
