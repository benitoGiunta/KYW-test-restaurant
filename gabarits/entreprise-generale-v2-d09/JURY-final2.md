# Jury final 2 · entreprise-generale-v2-d09 (verdict calculé par le workflow)

- Verdict : **A_REVISER**
- Motifs : note stricte 6.65 < 7.2 ; 8 F0/F1 ; 7 F2 design/usabilité > 2
- Note stricte : 6.65 · design 6.5 · usabilité 7 · créativité 6.5 · contenu 6.5
- Étalon : en dessous (gabarit design 6.5 / créativité 6.5 ; étalon design 8 / créativité 6.5)
- Signature sur image fixe : partielle

## Corrections

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F0 | contenu | Horaires inventés : « samedi et dimanche fermé » (pied de toutes les pages, /devis/, /zone/) et « Fermé, ouvre lundi à 8 h » (/devis/, /zone/, aussi affiché le vendredi 25/12, donc jours fériés supposés fermés). donnees.json ne donne que lundi-vendredi 8 h-19 h. Signalé en p3, non corrigé. |
| 2 | F1 | contenu | Consigne de légendage non tenue hors triptyque d'ouverture : « Fin de chantier », « Ouvrage terminé » ou « Chantier en cours » sans sujet ni titre de réalisation (accueil construction neuve et toiture, pages de service, fiches), souvent au centre entre deux réalisations nommées. |
| 3 | F1 | design | Consigne non tenue : annexe-05 s'affiche à 384 px sur l'accueil à 1440 (vignette des réalisations), pour 320 px au plus demandés. |
| 4 | F2 | design | Index /realisations/ en grille de cartes sans triptyques (pages_interieures.index non tenu). |
| 5 | F2 | design | Signature partielle sur image fixe : ouverture de 120° à 180° sur 48 px de course ; à 0, 50 et 100 % les trois vues se ressemblent et aucun dos de volet n'est visible. Le cahier demandait 60° avec dos lisibles. |
| 6 | F2 | contenu | Accueil : « Les chantiers se répartissent autour du village, dans... » affirme une répartition des chantiers ; les données ne donnent qu'une zone d'intervention. |
| 7 | F2 | contenu | Comptes de photos encore affichés (« 3 photos », « 4 ouvrages en photos », « 1 photo », « Voir les 3 photos »). Fiche bâtiment en pierre : « en cours d'isolation ; grange rénovée » se contredit et la ligne « Étapes » commente les photos. |
| 8 | F3 | contenu | Casse perdue dans les services liés des fiches : « couverture epdm », « eternit » (EPDM, Eternit). |
| 9 | F3 | design | Pied à 1024 : horaires coupés en « 8 h – / 19 h ». |
| 10 | F3 | contenu | L'étape « fin de chantier » (d09.ts) est jugée sur photo et n'existe pas dans les phases de actifs.json. |
| 11 | F1 | creativite | signature-1440.jpg, signature-390.jpg : l'ouverture des volets est finie à 48 px de défilement et part d'un angle de quelques degrés ; on lit des photos légèrement déformées, pas des volets. Partir de volets nettement repliés et étaler l'ouverture sur 30 à 40 % de la hauteur de fenêtre. |
| 12 | F1 | contenu | planche-services-construction-neuve-normal.jpg, planche-realisations-garage-et-piscine-normal-pleine.jpg : légendes « Chantier en cours » répétées, « Fin de chantier », « Ouvrage terminé » ; on ne sait ni quel ouvrage ni ce qu'on voit. Une légende par photo qui nomme l'ouvrage, le matériau et l'étape. |
| 13 | F1 | contenu | planche-realisations-batiment-en-pierre-normal.jpg, planche-services-renovation-normal-pleine.jpg : avant/après dans le désordre (avant, fin, en cours à 1440 ; fin, avant, en cours à 390). Ordonner avant, pendant, après, avec des repères visibles. |
| 14 | F1 | design | signature-1440.jpg, planche-accueil-normal-pleine.jpg : à 1440, le H1 et le premier triptyque commencent à 36 px alors que le logo et les sections suivantes sont à 120 px. Ramener le hero sur la grille du site. |
| 15 | F1 | design | signature-390.jpg : à 390, les volets latéraux sont des lamelles d'environ 60 px (demi-porte, bout de jardin) et la photo centrale reste petite. Photo centrale pleine largeur et plus haute, volets au contenu lisible ou repliés. |
| 16 | F2 | usabilite | signature-390.jpg, signature-1440.jpg : bouton « Voir les 3 photos » alors que les trois sont déjà à l'écran, puis « Refermer les volets » ; libellé « Aménagements extérieurs » flottant à côté. Supprimer le bouton ou le réserver à un état réellement fermé. |
| 17 | F2 | design | planche-accueil-normal-pleine.jpg : deux cadres de menu, six triptyques puis neuf vignettes reprenant les mêmes chantiers ; le rythme s'épuise et les cadres font gabarit. Un seul index des services, un triptyque dominant pour varier l'échelle, grille raccourcie. |
| 18 | F2 | contenu | planche-realisations-abords-pierre-bleue-normal-pleine.jpg : « Ouvrages » est une énumération à points-virgules, « fin de chantier, puis terminé » sans majuscule, « wc » en bas de casse dans le texte de service (planche-realisations-salle-de-bain-sous-toiture-normal-pleine.jpg). Remplacer par deux ou trois phrases : demande, travaux, résultat. |
| 19 | F2 | design | planche-realisations-salle-de-bain-sous-toiture-normal-pleine.jpg : le titre « Autres vues du chantier » coiffe le tableau technique, suivi d'une seule vignette et d'un grand vide. Titrer le tableau « La fiche », placer le titre sur les photos, agrandir une vue unique. |
| 20 | F2 | creativite | planche-realisations-maison-brique-baie-cintree-normal-pleine.jpg, planche-services-exterieur-normal-pleine.jpg : à 390 les fiches et les ouvrages deviennent une pile de photos ordinaire, l'idée disparaît. Garder une forme mobile du volet (un par ouvrage). |
| 21 | F2 | design | planche-services-exterieur-normal-pleine.jpg : les ouvrages à une seule photo sortent en petit bloc calé à gauche, moitié droite vide, entre des triptyques larges. Composer ce cas (photo large avec texte à côté). |
| 22 | F2 | usabilite | planche-accueil-normal.jpg : pas de téléphone dans l'en-tête ni au premier écran, et le bouton principal mène aux services. Ajouter « Appeler » (icône à 390) et le devis au hero. |
| 23 | F2 | contenu | planche-entreprise-normal-pleine.jpg : « Eric Depasse » est illustré par une maison et les engagements sont génériques. Portrait ou équipe sur chantier si disponible, sinon titrer sur les faits ; appuyer chaque engagement sur un chantier. |
| 24 | F2 | contenu | planche-zone-normal-pleine.jpg : page zone sans carte ni chantiers situés, seulement des listes et des cadres. Ajouter un schéma simple de Malonne et des provinces desservies. |
| 25 | F3 | technique | planche-entreprise-normal-pleine.jpg (colonne 1024) : dans le pied de page, « 8 h – 19 h » se casse sur trois lignes. white-space: nowrap ou colonne élargie. |
| 26 | F3 | design | planche-devis-normal-pleine.jpg : à 1440, formulaire étroit à gauche et large vide à droite. Recentrer l'ensemble ou y placer une photo de chantier. |
| 27 | F3 | design | planche-realisations-normal-pleine.jpg : vignettes « Salle de bain » (carrelage noir et blanc brûlé) et « Combles » (très sombre) faibles. Choisir la vue vasque ou baignoire, éclaircir les combles. |
