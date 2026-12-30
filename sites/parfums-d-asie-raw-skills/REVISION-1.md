# Révision 1 · Parfums d'Asie · raw-skills

Bilan : F0 1/1, F1 10/10, F2 5/5 corrigés ; 0 refusé, 0 impossible. F3 non traités (hors liste).

| id | décision | changement (fichier) | preuve |
|----|----------|----------------------|--------|
| F0-1 | corrigé | « Prix pour plats à emporter » en tête de carte, vedette, chaque famille, accueil ; phrase « au téléphone ou à table » retirée (carte.astro, index.astro) | grep dist : 14 occurrences ; 0 « au téléphone ou à table » |
| F1-1 | corrigé | « Midi et soir, sauf le mardi midi », titre et description (infos.astro) | grep : 0 « 7 jours sur 7 », 0 « Sept jours » |
| F1-2 | corrigé | « Sous les lanternes, côté vitrine » (salle.astro) | grep : 0 « au-dessus de chaque table » |
| F1-3 | corrigé | nbPlats = 116 numérotés, nbBoissons = 6 (data.js, carte.astro) | grep : 0 « 122 » |
| F1-4 | corrigé | clic, hashchange et chargement avec ancre ouvrent le volet et défilent sous les barres (lanterne.js) | Volailles, Boissons, #viandes ouverts, 8 px sous la barre, aux 4 largeurs |
| F1-5 | corrigé | œ et æ normalisés (lanterne.js) | « boeuf » : 16 plats |
| F1-6 | corrigé | menus en grille 2 colonnes, frise en retour à la ligne (global.css) | axe : 0 serious/critical, 4 pages à 1440, 768, 390, 360 |
| F1-7 | corrigé | titre sous le cadre, photo à 50svh (46svh mobile) (global.css) | bas du cadre / haut du h1 : 566/590 (1440), 508/524 (390) |
| F1-8 | corrigé | flou local de l'enseigne voisine (salle-lanternes.jpg, og/accueil.jpg) : un recadrage perdait les lanternes ou la définition | crop relu, enseigne illisible |
| F1-9 | corrigé | section des notes retirée (infos.astro) | grep : 0 « Tripadvisor » |
| F1-10 | corrigé | « Quelques numéros de la carte », plats 26 et 15 nommés (index.astro, data.js) | grep : 0 « met en avant » ; capture 390 |
| F2-1 | corrigé | barre des familles sur deux lignes au-dessus de 860 px | « Menus » finit à 311 px à 1440 |
| F2-2 | corrigé | faux plan et coordonnées retirés (infos.astro, global.css) | capture 390 |
| F2-3 | corrigé | note allergènes du site actuel sous la carte | grep : 1 occurrence |
| F2-4 | corrigé | numéro affiché dans le bouton au-dessus de 860 px (Reserver.astro) | captures 1440 ; masqué à 390 |
| F2-5 | corrigé (voie texte) | texte de présentation du site actuel sur l'accueil ; aucune photo de plat ajoutée (aucune au dossier) | capture 390 |

Contrôles : build OK, 0 débordement et 0 erreur console aux largeurs mesurées. Non mesurés : LCP, mouvement réduit, audit complet (revue suivante).
