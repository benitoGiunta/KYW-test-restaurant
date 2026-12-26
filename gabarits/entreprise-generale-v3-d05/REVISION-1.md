# Révision 1 · entreprise-generale-v3-d05 (jury p1, A_REVISER, note stricte 5.8)

## Arbitrages
- **Photo de héros (F1 contenu #12) contre cahier (`photo_ouverture` exterieur-04)** : F1 l'emporte. Héros =
  `recadrages/annexe-05` (annexe bardée, `fini`). `directions.json` (d05 : photo_ouverture, chantier_ouverture
  `annexe-bois-terrasse`, imagerie, composition) mis à jour ; `matrice-diversite.py` : 0 FAIL, 0 WARN (annexe-bois ouvre
  2 directions, plafond 2). La maison en brique ne pouvait pas ouvrir : son chantier ouvre déjà 2 directions.
- **Rangée de l'accueil** : pour ne pas répéter l'annexe du héros, elle passe à maison en brique, bâtiment en pierre,
  salle de bain, annexe en brique foncée, abords, garage et piscine (5 services, teintes brique / pierre / bois alternées).
- **Photos à `largeur_max` 500 (F1 design #13) contre le cahier** : le cadre est rempli par la mise en page (en-tête de
  service en deux colonnes dès 640 px, photo de la signature en pleine largeur sous 900 px) ; seules les vues à 500 px
  (transformation-01/03) restent à 500 px, centrées (`plafond()` ajoute `margin-inline: auto`), sans agrandissement.
- **H2 plus grand que les noms (F2 #15) contre R1** : R1 demande que le nom soit le plus grand texte *de son bloc* (l'item) ;
  le H2 de section passe à 44 px (noms 30 px, h1 49 px à 1440), sous le h1.
- **Pages service (F2 #19)** : le cahier dit « réalisations teintées » ; on garde la teinte en écho (filet de teinte des
  cartes de la grille) et on remplace la pile + nuancier par des cartes côte à côte (aucun titre répété).

## Corrections
| # | Niv. | Statut | Ce qui a été fait | Preuve |
|---|---|---|---|---|
| 1, 11, 3 | F0/F0/F1 | fait | `RangeeRealisations` ne gère plus `hidden`/`disabled` en pile (`r.closest('.est-pile')`) ; `ChampTeinte.entrerPile` remet `hidden = false`. Six vignettes (photo, filet de teinte, `aria-pressed`, nom en `aria-label`) sous la vue, au bureau : les six chantiers visibles et choisis d'un clic. | 10 chargements par largeur : boutons visibles 10/10 à 1440, 1366, 1280, 1024, 1920 (avant 0 à 4/8) ; 5 × Suivant : brique → pierre → bois → brique → pierre → brique ; vignette 3 → « Salle de bain sous toiture » |
| 14 | F1 | fait | Étiquette crème à pleine hauteur de la photo, H2 « Réalisations » posé dessus sans boîte, nom, service, travaux (`r.texte`), « Voir ce chantier », boutons en bas. `--h-vue` ≤ 39rem (photo ≤ 500 px). | 1440 : étiquette 557×624 = hauteur photo 499×624 ; r-1440.png ; section 814 px tient sous l'en-tête à 900 |
| 12 | F1 | fait | Héros = annexe bardée ; rangée ouverte sur la maison neuve (voir arbitrages). | h-1440.png, apercu.png |
| 13 | F1 | fait (forme permise) | Photo de la signature sous 900 px : `height: min(colonne × 1,25, 70svh)`, largeur 100 % (avant : largeur bridée par `max-height` + 4:5) ; en-tête de service en 2 colonnes dès 640 ; « En chantier » remplacé par une grille. | 768 accueil : photos 721 = colonne (500 pour la vue à 500 px) ; services 768 : 313 / 346 en colonnes ; 390 : 357 = colonne, scrollWidth 390 |
| 2 | F0 | fait | Étape 3 « Le parement en pierre » : « Parement posé et pignon vitré ; les abords restent à faire. » (sujet d'actifs). | grep dist : 0 « Le bâtiment rénové » |
| 4 | F2 | fait | « posée sur la façade de l'ancienne grange », « La façade reçoit un parement en pierre ; les abords sont encore en terre. », contexte « elle reçoit ». | grep dist : 0 « retrouvée », 0 « comme avant les travaux » |
| 5 | F2 | fait | Couverture du bâtiment = transformation-03 (pierre visible) ; photo du service rénovation → transformation-04 (pas de doublon sur la page). | |
| 16 | F2 | fait | Noms de service soulignés + flèche (`::after`, texte alternatif vide), flèche qui avance au survol/focus. | |
| 15 | F2 | fait | H2 « Services » 44 px, « Réalisations » sans boîte. | mesure h2 44 px / noms 30 px |
| 17 | F2 | fait | Bandeau « La qualité du travail » remplacé par « Sur le chantier » : « Chaque jour, Eric Depasse est sur le chantier et valide chaque étape. » (méthode, étape Chantier, reformulée pour ne pas copier le déroulé) ; corps ramené à 48 px max (< h1). | phrases-copiees-accueil : 1 WARN (résumé de service, déjà là) |
| 19, 20 | F2 | fait | Pages service : grille de cartes côte à côte (`RangeeRealisations grille`), titre « Nos réalisations en extensions et annexes » etc. | services/extensions 390 : 3 photos ; 0 « En chantier » |
| 18 | F2 | non fait | Déroulé et « Pour quels projets » : la méthode est celle du client (3 étapes communes, `donnees.json`) et les inclus sont des libellés ; écrire des étapes ou permis propres à chaque service serait inventer. Le repère par service reste. | — |
| 22 | F2 | non fait | Formulaire : maquette statique sans service d'envoi ; le socle passe par la messagerie (garantie du socle). | — |
| 21 | F2 | non fait | Séquence de fiche : vues à 500 px au plus (transformation-01/03) ; l'élargir à 55-60 % les agrandirait au-delà de `largeur_max`. | — |
| 28-31 | F1/F2 (R8, R2, R4, R10) | fait en partie | R4 : vignettes + boutons, interaction qui montre un chantier neuf ; R10 : héros extension, rangée ouverte sur le neuf, 5 services ; R2 : étiquette rangée (H2, nom, service, deux lignes, lien) ; R8 : étiquette alignée, vignettes, plus de vide. | r-1440.png |
| 6-10, 23-27 | F3 | non fait | Pas une ligne chacune (poutre : vue présente dans les sujets d'actifs ; alt venu d'actifs ; voisines ; carte orpheline ; H1 66/34 du cahier ; miroir ; chantier toiture absent des données). page-pauvre : WARN. | — |

## Contrôle final
`qa/controle-revision.json` : **0 FAIL**, 7 WARN (page-pauvre 6 : fiches annexe bois 235, combles 229, salle de bain 234 ;
services extensions 242, extérieur 244, toiture 246, la pile retirée portait des mots répétés ; phrases-copiees-accueil 1).
