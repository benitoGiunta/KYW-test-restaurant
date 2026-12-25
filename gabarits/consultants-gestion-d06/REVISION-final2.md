# REVISION final 2 · consultants-gestion-d06 (25/12/2026)

Entrée : `JURY-final2.md` (A_REVISER, note stricte 6,7, étalon « en dessous », signature partielle). Mesures : script
Playwright maison (`launch` de browser.mjs) sur dist/ reconstruit, port 5490 ; captures ciblées 1440, 1280, 1024, 390.
Fin : `controle-gabarit` **0 FAIL**, 4 WARN (3 page-pauvre des fiches peu documentées, 1 phrases-copiees-accueil sur
/etudes-de-cas/ : les issues entières de l'accueil sont, à dessein, celles des titres de l'index), `qa/controle-revision.json`.

| # | Niv. | Correction | État | Preuve |
|---|---|---|---|---|
| 1 | F1 | Portraits agrandis de 900 à 1023 px | fait : `.mo` bornée à 50rem (4 × 200) de 640 à 1023 px, 37,5rem sous 640, alignée à gauche | plus grande case portrait : 200 px à 960 et 1023 (227 et 242 avant), 180 à 768, 119 à 390 |
| 2 | F2 | Signature : aucune case ne grandit, 50 % = 100 % | fait : état B (≈ 38-55 %) : le chiffre 28 passe au laiton et grandit × 1,5 par transform (la case garde sa taille), les quatre autres chiffres s'effacent (0,3) ; C : rassemblement sur la dernière rangée, la case 28 au laiton, chiffre × 1,15 | 1440 : à 50 % 28 en place (x 392, y 261), chiffre 87 px de large, fond sombre, autres à 0,3 ; à 100 % y 522, fond laiton, autres à 1. Mouvement réduit : rien ne bouge |
| 3 | F2 | Mosaïque réduite centrée, décalée du h1 (1280×720, 1366×768) | fait : marge gauche de la scène = marge du h1 | gauche mosaïque = gauche h1 : 40/40 (1280), 83/83 (1366), 120/120 (1440), 28/28 (1024), à 0, 50 et 100 % |
| 4 | F3 | Libellé du 28 | fait : « opérations récentes, dont 15 cessions et 5 acquisitions » (comptées au build) ; version longue cite rapprochements et rachat par la direction | grep dist |
| 5 | F3 | Extraits coupés « … » de l'accueil | fait avec 7 | 0 « … » dans les cartes |
| 6 | F3 | 390 : case « 8 expertises » vide, chiffres intercalés | fait : sous 1024 px, les onze portraits puis une case « Les onze parcours → » (lien réel vers /cabinet/#equipe, ferme la grille 11 + 1), puis les cinq chiffres en liste, puis la case d'action | ordre mesuré à 390, 768, 960 : 11 portraits, équipe, 5 chiffres, action |
| 7 | F1 | Cartes « Ils nous ont confié » coupées | fait : issue entière (`issue()` de metier.ts, la même que les titres de /etudes-de-cas/), repli sur le titre pour R-Medic | capture accueil |
| 8 | F1 | Épinglage sans sens | fait (sens donné, pas supprimé) : A les onze visages et les chiffres, B le métier du cabinet (28 opérations) mis en avant seul, C les cinq chiffres rassemblés en bilan sous les visages. Aucun lien consultant → opération dans le dossier (`consultants[].expertises` vide) : la piste « les visages rejoignent les opérations qu'ils portent » demandée au client | captures 1440 0/50/100, 1024×1000 à 50 % |
| 9 | F1 | Études de cas sans hiérarchie | fait en partie : Fidusud à la une (pleine largeur, filet laiton, secteur en titre court `--t-xl`, issue en second niveau `--t-l`, colonnes 5/7 dès 900 px), les huit autres en grille régulière 4 × 2 (2 colonnes de 768 à 1199). **Pas de portrait de l'intervenant** : aucun intervenant par dossier dans les données (règle 2), demandé au client | largeurs 1200 puis 299 × 4 à 1440 |
| 10 | F2 | Cases 15/5/4 et « Cas lié » vides | fait : chiffre et légende groupés en haut, chiffre `clamp(3rem…5.5rem)`, légende 15 px ; sous 640 px, case chiffre en hauteur libre (9rem min) | capture cession 390 |
| 11 | F2 | Bloc doré d'entretien avant le contenu | fait : fiches < 640 px, case d'action du bandeau masquée, bouton « Demander un entretien » après la question et la réponse (première case) ; accueil < 1024 px, action en fin de mosaïque | cession 390 : bouton à y 754 sous le bandeau (229) ; accueil : ordre ci-dessus |
| 12 | F2 | Petit gris illisible | fait : `--t-petit` 0,9375rem (15 px), `.case__libelle` 15 px (14 px dans la mosaïque d'accueil, cases de 150-200 px), `--c-discret` #A5A29C → #C2BFB8 | font-size mesuré 15 px sur cession et études de cas ; 0 FAIL contraste |
| 13 | F2 | Fiches reporting, transmission familiale, conseil financier faites du gabarit commun | **non fait pour l'essentiel** : `livrables` et `faq` vides, aucun cas ni opération de reporting (règle 2, demandé au client). Ajouts réels : article du cabinet en « À lire » sur transmission familiale (MBO) et conseil financier (financement) ; phrase de la famille « en support des transactions » suivie des liens vers les quatre transactions | mots : conseil 285, transmission 226, reporting 164 (WARN, plus de FAIL) |
| 14 | F2 | Méthode et phrase « Nous intervenons… » répétées | fait en partie : section « La méthode du cabinet » et phrase « Nous intervenons à vos côtés… » retirées de toutes les fiches ; les quatre fiches sans déroulé gardent une ligne « Les étapes » (titres des cinq temps), sinon reporting tombe à 134 mots (FAIL page-pauvre mesuré) | contrôle intermédiaire 1 FAIL → 0 |
| 15 | F2 | Biographies empilées | fait : une ligne par personne (vignette 64 × 80, nom en lien vers /cabinet/#id, rôle, extrait du parcours sur 2 lignes) | capture cession |
| 16 | F2 | Libellé du bouton des champs facultatifs | fait : « Ajouter des précisions (facultatif) », détail des champs en texte dessous | grep du script, capture |
| 17 | F2 | Bandeau vide sous la mosaïque épinglée (1024) | fait : scène à la hauteur de son contenu, centrée verticalement pendant l'épinglage (`--scene-top`, jamais sous sa place de départ), déclencheur recalé | 1024×1000 : 216 px au-dessus, 139 au-dessous (≈ 280 dessous avant) ; 1440×900 : 20 px |
| 18 | F3 | Cartes de dossiers inégales | fait : neuf cartes `--n:4` (3 × 3) | capture |
| 19 | F3 | « Reconnue pour » en 3 + 2 | fait : liste en lignes filetées, serif `--t-m` | capture cabinet |
| 20 | F3 | 404 : cases inégales | fait : toutes à 6,5rem, case manquante comprise | 768 : 104 px × 6 |
| 21 | F3 | Cartouches en escalier (montage, 390) | fait : `:global()` + hauteur commune 5,25em | hauteurs des cartouches égales par rangée |

Débordement horizontal : scrollWidth = largeur à 390, 768, 960, 1023, 1440 sur les pages mesurées. Aucune erreur console.
`apercu.png` recopié (libellé du 28 dans le premier écran).
