# Révision 1 · De Vous à Nous · raw-skills

F0 : aucun. F1 : 6 corrigés. F2 : 8 corrigés. Refusés : 0. Impossibles : 0. F3 non traités (hors périmètre).

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrigé | étiquettes des ouvertures à l'horizontale sous le cartouche ; celle de la carte retirée (site.css, carte.astro) | 8 largeurs : l'étiquette maison ne touche ni la photo ni le chapeau |
| F1-2 | corrigé | `fil="Vedette"` retiré (carte.astro) | grep dist : 0 |
| F1-3 | corrigé | nom de rue recentré, voie adjacente sans source retirée, mention « plan schématique » (infos.astro) | texte à 30 px ou plus du bord droit ; capture du plan |
| F1-4 | corrigé | cartouche borné à la colonne texte + 80 px à partir de 900 px ; titre en trois lignes insécables, corps en cqi (index.astro, site.css) | recouvrement 6 % à 1440, 8 % à 1024 (bureau) ; 0 débordement de ligne de 320 à 1920 |
| F1-5 | corrigé | `.assiettes` : tabindex, role, aria-label | axe sérieux/critique : 0 sur 4 pages à 390 et 1440 |
| F1-6 | corrigé | « Dans l'assiette » | grep : 0 |
| F2-1 | corrigé | « Au 42 de la rue de Grand Bry » | grep « côté jardin » : 0 |
| F2-2 | corrigé | « Prix relevés à l'ardoise, à confirmer » | grep dist carte : 1 |
| F2-3 | corrigé | deux prix (45/52), suppléments vins « + 22 € / + 27 € » en second rang, « Vins non compris » ; même « + » sur la carte | capture du bloc |
| F2-4 | corrigé | Menu Dégustation en quatre colonnes par service (carte.astro) | capture |
| F2-5 | corrigé | badge « Signature » supprimé | grep : 0 |
| F2-6 | corrigé | réserve du site client reprise (accueil, maison) | grep « garde sa forme » : 0 |
| F2-7 | corrigé | nowrap nav et CTA, en-tête mobile jusqu'à 899 px, réglages à 360 px et moins | scrollWidth sans excès de 320 à 1920 ; aucune entrée de nav à la ligne |
| F2-8 | corrigé | numéros retirés hors index carte ; étiquettes redondantes retirées (carte, infos, dates) ; accueil : « Restaurant » seul | captures ; DESIGN.md mis à jour |

À signaler au client (F3-2, F3-5) : URL RestoBookings inconnue ; « Une maison de chef depuis 2005 » date en réalité l'installation du chef.
