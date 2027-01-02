# Révision 1 · lunch-garden raw-skills (revue : REVUE-1.md)

Mesures : Playwright sur `dist/` rebâti (`scripts/q.sh revision-build`, exit 0), grep dans les HTML. Pas de QA complète.

| Id | Décision | Changement (fichier) | Preuve |
|---|---|---|---|
| F1-1 | corrigé | libellé « Infos » (Entete.astro), nav répartie sans défilement ni fondu (global.css) | 320/360/390/430, accueil, carte, maison, infos : liens dans 20 à largeur-20, cibles ≥ 50x44, nav sans débordement |
| F1-2 | corrigé | « Soirées Enfant », « Menu Malin », « Menu Kids » (data.js) | grep : 0 « Kids Avonden », 0 « Voordeelmenu » |
| F1-3 | corrigé | marge au-dessus de la table des valeurs (global.css) | 24 px entre titre et pastille à 861, 1024, 1280, 1366, 1440, 1920 |
| F1-4 | corrigé | marge négative retirée, corps borné en `cqi` (global.css) | écart h1/anneau ≥ 64 px et « La brasserie » sur une ligne aux mêmes largeurs |
| F1-5 | corrigé | suggestion datée et tableau des fêtes retirés, phrase « appelez le restaurant » (data.js, infos.astro) | grep : 0 « gibier », « 3 janvier », « 24 décembre » |
| F2-1 | corrigé | pastille mobile supprimée, moment lu en tomate sur l'arc (carte.astro, mouvement.js, global.css) | 0 curseur ; `.courant` = #tea-time au défilement, 0 en haut de page |
| F2-2 | corrigé | « La journée commence… » (data.js) | grep : 0 « Ta journée » |
| F2-3 | corrigé | « hors valeur du Menu Kids », « Non cumulable… » (data.js) | grep présent |
| F2-4 | corrigé | surtitre retiré, « Les classiques de la maison », « …57, Jambes » (index.astro) | grep : 0 des anciennes phrases (les alts « cerclée de vert » décrivent la photo, conservés) |
| F2-5 | corrigé | chapeau « Salades et assiettes froides. », ligne doublon « Salad bar » retirée (data.js) | grep : 0 « à composer » |
| F2-6 | corrigé | carte Mardi Choc retirée de « Menus et deals », grille à 4 colonnes (carte.astro, global.css) | capture #menus : 4 cartes |
| F2-7 | corrigé | alt « Des croquettes servies avec une salade de tomates. » (carte.astro) | grep : 0 « purée. » en fin d'alt |
| F2-8 | corrigé | en-tête compact au défilement sur la carte ≤ 860 px (mouvement.js, global.css) | 118 px puis 60 px (marge 58 px : hauteur de flux inchangée) à 320/390/860 |
| F2-9 | corrigé | 4 images OG recomposées avec Zodiak (public/og) | texte à droite ≤ 537 px, anneau à partir de 640 px ; planche relue |
| F2-10 | corrigé | section plan et GPS supprimés (infos.astro) | grep : 0 « plan__svg », « Coordonnées GPS » |

En plus : débordement de 9 px de la carte à 320 px corrigé (arrêts de la journée en `flex-wrap`), mesuré à 0.

F3 non traités (hors périmètre de cette révision). Hypothèse : le libellé « Infos et accès » reste dans le pied de page.
