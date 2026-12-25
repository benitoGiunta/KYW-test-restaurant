# REVISION-2 · entreprise-generale-v2-d03 (24/12/2026)

Verdict : JURY-2.md (A_REVISER, note stricte 5,9). Preuves : `qa/revision-2/` (s1 : accueil 1440 + fiches combles et
bâtiment en pierre ; s2 : accueil et réalisations 390, entreprise 1440 ; ligne 06 ouverte au clic), mesures Playwright
(`.logs/entreprise-generale-v2-revision2-verif.log`, `-geste.log`), contrôle `qa/controle-revision.json`.

| # | Niv. | Correction | État | Preuve |
|---|---|---|---|---|
| 1, 8 | F0 | Code brut sous « Chantier suivant » | fait : reliquat supprimé dans `realisations/[slug].astro` | innerText des 12 pages testées à 1440/390/360 : 0 « }} », 0 « href= », 0 « niveau= » |
| 2 | F0 | Statut « terminé » faux | fait : `statut()` exige que toutes les photos soient finies (voix.ts) ; les 9 chantiers sont « En cours » | `ligne__etat-mot` de l'accueil : 9 × « En cours » ; la question va au client |
| 9 | F1 | Galerie de fiche bancale, vide à droite | fait : vue d'ouverture (col. 1-7) et récit (col. 8-12, collant) côte à côte, puis les autres photos en rangées flex à hauteur égale (`flex: var(--r)`), pleine largeur en 390 | s1 (combles, bâtiment en pierre) ; 0 débordement à 1440/390/360 |
| 10 | F1 | Fiche maigre | fait sans rien inventer : `recitDe()` tire des sujets d'actifs.json « Au départ » / « Première étape photographiée », « Travaux finis, d'après les photos », « En cours au moment des photos », « Encore visible sur le chantier ». Commune : `null` au dossier, non affichée, demandée au client | mots visibles (contrôle) : 112-151 → 166-212 ; reste WARN page-pauvre (seuil 250), pas de remplissage |
| 3, 11 | F2 | Ligne ouverte à moitié vide à 1440, lien flottant | fait : `--s` calculé sur la largeur de la grille et le nombre de colonnes de paires (`--c`), plafonné à 200 px ; grande vue 671 × 489 (contre ~380 × 270), bande 36 → 1319 px ; lien sous la description | verif.log : `bande {gauche 36, droite 1319, bas 812}` (premier écran 900) ; s1 |
| 12 | F2 | Index en listes grises | fait : colonne d'état (pastille pleine = terminé, ouverte = en cours, « N vues finies sur M ») ; ligne 10 « Votre projet » à remplir (filet pointillé olive, emplacement de vignette « + », « À remplir : vos travaux, votre commune, votre délai ») | ouverte06-1440 ; accueil |
| 13 | F2 | Vignettes illisibles, trop lourdes | fait : 144 × 96 (bureau) / 88 × 58 (mobile), vignette choisie et recadrée (`VIGNETTES` : sanitaire-05, renovation-03 et transformation-03 éclaircies) ; une ligne fermée sert la vignette à `144px/88px`, la taille ouverte est rendue au clic (`data-tailles`, Ouvrir.astro) | WARN image-surdimensionnee : 1 → 0 ; au clic, sizes 640px/300px rechargés (geste.log) |
| 14 | F2 | Filtres coupés en 390/360 | fait : passage à la ligne sous 900 px | 0 bouton hors écran à 390 et 360 ; s2 |
| 15 | F2 | Entreprise : pas de portrait, administratif envahissant | partiel : aucun portrait au dossier (demandé au client) ; photo de chantier agrandie (col. 1-7) ; BCE, ONSS et capacités condensées en un bloc « Inscriptions et capacités » sur deux colonnes | s2 |
| 4 | F3 | Cahier à jour des écarts | fait : `directions.json` d03 (ligne 01 ouverte, `ecarts_valides_jury`) ; matrice relancée : 0 FAIL, 1 WARN (déjà présent) | |
| 5 | F3 | Vocabulaire « registre » | fait : ligne 10, réalisations, zone (« en photos »), 404 | innerText : 0 « registre » |
| 6 | F3 | Légende « L'équipe » | fait : « Deux ouvriers sur les fondations du garage et de la piscine. » | |
| 7 | F3 | Images surdimensionnées | fait (voir 13) ; « Chantier suivant » à `120px/72px` | |
| 16 | F3 | Services : photo seule petite, « Également compris » pour un élément | fait : `planche--seule` jusqu'à 760 px ; un poste sans photo resté seul passe dans l'introduction (« Aussi compris : … ») | |
| 17 | F3 | Devis : message avant les champs obligatoires | fait : type de travaux, obligatoires, message, facultatifs | |
| 18 | F3 | Phrases copiées de l'accueil | fait en partie : invites propres à zone, entreprise, réalisations ; services de l'accueil par leurs postes ; fiches : résumé du service ; /realisations/ ouvre la ligne 02 | phrases-copiees-accueil 2 → 1 (devis : méthode demandée au cahier) |
| 19 | F3 | Nom sur deux lignes à 390/360 | fait : nom sur une ligne, boutons resserrés | hauteur du nom = 1 ligne à 390 et 360 |

Mouvement : accueil normal et réduit identiques à 1440 et 390 (diff de pixels nulle) ; ouverture de la ligne 06 au clic
correcte dans les deux modes, 0 erreur JS.

Contrôle final : 21 pages, **0 FAIL**, 21 WARN (page-pauvre 17, cliche-metier 3, phrases-copiees-accueil 1), contre 31 WARN.
apercu.png recopié (haut de l'accueil changé).
