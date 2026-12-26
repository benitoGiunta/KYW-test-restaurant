# Révision 1 · entreprise-generale-v3-d06 « Aplats de métier »

## Arbitrages
- R1/R12 (F1) contre la course épinglée (plafond 150 vh) : pas d'aplat de plus. Les onglets de Construire et d'Aménager
  dépassent sous le premier aplat (intercalaires d'un dossier), chacun avec ses deux services liés : six services au
  premier écran, course inchangée (142 vh). La signature est retravaillée, aucun effet ajouté.
- Envoi direct (F1) : aucun envoi externe n'est branché et le formulaire ne simule jamais une réception (charte du socle).
  Appliqué : « Copier ma demande » à côté de « Ouvrir l'e-mail », sans toucher au Formulaire du socle (composant
  `CopierDemande.astro`, écoute de `formulaire:succes`).
- transformation-08 reste la photo du premier aplat (consigne du cahier) : recadrée par le haut plutôt que remplacée.
- R2 : le bouton « Demander un devis » du premier aplat est retiré (doublon de l'en-tête) ; il reste sur les deux aplats suivants.

## Corrections
| # | Niv. | Fait | Preuve |
|---|---|---|---|
| 1, 8 | F0/F1 | Fait : `.aplat-couleur a.bouton--principal { color: var(--c-sur-accent) }` (theme.css). | Après envoi : rgb(244,241,228) sur rgb(31,74,58) sur /contact/ à 1440 et 390 et sur l'accueil à 1440 (environ 9:1). |
| 9, 22, 23 | F1 | Fait : onglets Construire et Aménager en bas du premier écran (scène), index des deux familles sous Rénover hors scène (390, tablette, mouvement réduit). | 6/6 liens de service visibles (elementFromPoint) à 1440×900, 1366×768 et 1280×720 ; bas du texte 595 < haut de l'onglet 665 (1366). 390 : six liens à y ≤ 846 (deux écrans) ; réduit 1440 : ≤ 920. |
| 10 | F1 | Fait : flèche et soulignement permanent sur les noms de service ; « Rénover » devient un intertitre de famille (capitales espacées, filet or sur toute la colonne). | Capture accueil-1366x768-haut. |
| 11 | F1 | Fait : Construire neuf-08, Aménager terrasse-03 (fini) ; services : rénovation transformation-08, neuf neuf-07, extensions annexe-02, intérieur direct-2592 (fini), extérieur terrasse-02 (fini) ; recadrage par le haut (`cadre-45--haut`, 128 %) pour les photos avec terre au pied. Chantier gardé pour l'équipe (« Pendant le chantier »). | Captures. Pas d'autre photo finie de bâtiment au dossier (toutes en_cours) : recadrage seulement. |
| 2, 12 | F1/F2 | Fait : /realisations/ en grille de grandes photos 4:5 (3/2/1 colonnes), titre et métier, liseré de catégorie ; colonne « Au programme » supprimée ; filtre gardé. | realisations-1440. |
| 13 | F1 | Fait en partie (voir Arbitrages) : « Copier ma demande ». | Copie de 5 lignes et message « Copiée. Collez-la dans un e-mail à … » (1440, 390, accueil). |
| 14 | F2 | Fait : photo de tête alignée sur le texte sous 900 px (cadre-45 et aplats). | x titre = x photo = 23 px à 768 (service, fiche, accueil). |
| 3 | F2 | Fait : légendes des fiches réduites à l'état (« Pendant le chantier », « Travaux terminés », « Avant les travaux ») ; le sujet reste en alt (R11). | grep dist. |
| 4, 16 | F2 | Fait : « Accès à la profession reconnu depuis 2010 pour : … » ; titre du déroulé propre à chaque service ; « Qui suit le chantier ? » seulement sur la construction neuve ; toiture-facade à trois questions. | toiture-facade sort de page-pauvre. |
| 6, 15 | F2/F3 | Fait : bloc « Le métier … couvre » supprimé ; conseils de la salle de bain (intérieur) : préparer la demande, fin de chantier. | |
| 17 | F2 | Fait : bloc sapin « Eric Depasse et son équipe, chaque jour sur le chantier » (FAQ du dossier), photo de l'équipe au travail (transformation-02), puis les engagements. Aucun portrait au dossier (`photo: null`). | engagements-1440. |
| 18 | F2 | Fait : le bouton sort de la colonne « Échange », placé sous la séquence et « À la fin ». | service-renovation-1440. |
| 19 | F2 | Fait : la bande haute de l'aplat entrant est occupée par son onglet (famille et services), qui s'efface en fin de pose ; retard du contenu 14 → 5 svh. | pile-1440-0.5 ; textes entiers à chaque pas (1440, 1366, 1280). |
| 24, 25 | F1/F2 | Fait par la structure : onglets à ombre de bord, index en plans de couleur, bloc équipe photo + liste, grille à ombres ; un seul appel au premier écran. | Captures. |
| 5, 20 | F3 | Fait : « rangés en trois familles ». | |
| 21 | F3 | Non fait : la rangée masque déjà ses boutons sans défilement ; les rangées de deux photos dépendent du nombre de chantiers (coût > une ligne). | |
| 7 | F3 | En partie : toiture-facade corrigé ; phrases copiées de /contact/ = Formulaire et Coordonnées du socle (irréductible). | |

## Contrôle
`qa/controle-revision.json` : **0 FAIL**, 11 WARN (page-pauvre 10 : fiches 184 à 225 mots et /realisations/ 129 après
le retrait des légendes descriptives, de la redite « Le métier couvre » et de « Au programme », demandés par le jury ;
phrases-copiees-accueil 1, socle). Aucun débordement (scrollWidth = largeur à 390, 768, 1280, 1366, 1440).
`apercu.png` recopié (haut de l'accueil changé).
