# Révision 1 (revue : REVUE-1.md)

F0 : aucun. F1 : 7 corrigés. F2 : 12 corrigés. Refusés : 0. Impossibles : 0. F3 non traités (hors liste), sauf F3-5 (majuscules de l'index), fait en passant.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrigé | liste sous 1100 px, rayon borné par `cqi` (index.astro, motion.css) | scrollWidth = fenêtre à 960, 1024, 1101, 1180, 1440 |
| F1-2 | corrigé | `overflow: clip` sur la vedette, `overflow-x: clip` sur `.section` (carte.astro, global.css) | scrollWidth pendant le défilement = fenêtre à 320, 390, 1440 (l'accueil à 390 débordait aussi : plateau des salles en rotation) |
| F1-3 | corrigé | fond des `span` du h1 retiré et chevauchement supprimé en mobile (index.astro) | capture 390x844 |
| F1-4 | corrigé | prix et « dès 2 personnes » au centre du plateau (index.astro) | captures 1101 et 1440 |
| F1-5 | corrigé | paragraphe réduit à « À partir de 2 personnes », masqué avec le prix quand le centre les porte | captures 1101 et 1440 |
| F1-6 | corrigé | normalisation dans `typo()` et correction n° 39 (site.ts) | grep dist : 0 « au crevette », « basilic thai », « tipan », « St-Jacques » |
| F1-7 | corrigé | `tabindex="0"` et `aria-label` sur le rail (domaine.astro) | axe 390 : 0 violation |
| F2-1 | corrigé | nouilles, riz exclus des fruits de mer (site.ts) | n° 109 : 1 ligne |
| F2-2 | corrigé | pastilles de rubrique retirées, titres et index (carte.astro) | capture carte 390 |
| F2-3 | corrigé | phrase du rail supprimée ; titre « Canard, scampis et casserole » | grep dist : 0 |
| F2-4 | corrigé | « La salle principale » (domaine.astro) | grep dist : 0 « La grande salle » |
| F2-5 | corrigé | légende « Schéma illustratif » (infos.astro) | grep dist : 1 |
| F2-6 | corrigé | jour masqué visuellement, lisible par lecteur d'écran (infos.astro) | axe 390 : 0 |
| F2-7 | corrigé | couronne sous le texte, plateau non coupé à droite, noms dédoublonnés (Anneau.astro, index.astro, site.ts) | capture 1440 ; « Scampis à l'ail » : 1 dans l'anneau |
| F2-8 | corrigé | recadrage, agrandissement, luminosité (carte.astro) | capture de la section signatures |
| F2-9 | corrigé | corps du h1 réduit de 761 à 1200 px, sans chevauchement | capture 1024 : 3 lignes |
| F2-10 | corrigé | surtitre réaffiché en mobile (index.astro) | capture 390 : surtitre, h1, bouton et adresse dans le premier écran |
| F2-11 | corrigé | en-tête mobile compacté ; nom masqué visuellement sous 360 px (global.css) | 76 px à 320, 360, 390 (avant : 110) |
| F2-12 | corrigé | pied du site en `section aria-label` (Base.astro) | axe : 0 sur 4 pages |

Rebuild : `scripts/q.sh revision-build node scripts/build-site.mjs …` réussi, 0 erreur JS. Pas de QA complète.

À noter pour la revue suivante : à 768 px l'en-tête passe sur deux rangs (112 px), non relevé par la revue et non traité.
