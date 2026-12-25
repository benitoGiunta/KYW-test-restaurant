# Révision 2 · consultants-gestion-d15 (25/12/2026)

Entrée : verdict calculé `JURY-2.md` (A_REVISER, note stricte 6,7, étalon « en dessous »). Build OK.
`controle-gabarit` final (`qa/controle-revision.json`, 15 pages, `--paralleles 2`) : **0 FAIL**, 7 WARN (page-pauvre 6 :
fiches peu documentées, prévu au cahier ; image-surdimensionnee 1 : vignette de /proposition, `sizes` ramené à 7rem après
la mesure). Mesures : `.logs/consultants-gestion-r2-mes.log` ; captures : scratchpad `consultants-gestion-r2/cap/`.

## F1
- **Signature, épinglage (design) : fait.** Le h1 ne s'efface plus : il se range en haut à gauche (échelle 1 → 0,42 sur
  les 40 premiers % de la course) ; l'arche s'ouvre dans la place libérée jusqu'à la ligne du h1 rangé ; h1, liste des
  opérations, haut de l'arche et phrase d'approche partagent une même ligne (1440 : 246 / 245 / 246 px ; 1280 : 232).
  `motion/arche.ts` mesure `--h1h` et la fenêtre de départ `--h0` (sous le h1 entier, 2 rem d'air). Écart h1-arche
  mesuré à 0/25/50/75/100 % : 1440 = 104/138/137/82/28 px ; 1280×720 = 38/82/95/62/28 ; 1024×768 = 119/135/127/83/39 :
  jamais de contact ; titre visible (opacité 1) à tous les états ; le quart haut n'est plus vide.
- **Signature, créativité : fait en partie.** La course livre maintenant les cinq opérations : après l'approche
  (40-60 %), « Ce qui s'est signé » et les cinq cas (nature + client, liens vers leur étude) entrent un à un dans la
  colonne gauche (55-95 %, mesuré 0 → 1/1/0,38/0/0 à 75 % → tous à 100 %). Geste repris au survol des portes : le
  double liseré se resserre (padding 9 → 3 px), comme le liseré du canevas qui se resserre en s'ouvrant. Non fait :
  le geste au passage vers une étude de cas (transition de page) : coût hors de la passe, la signature est de nouveau
  l'objet principal.
- **Fiches à grande arche vide (design) : fait.** L'arche porte une preuve tirée des données : nombre d'opérations au
  registre et clients liés (cession, acquisition, levée de fonds), fiches où elle intervient (évaluation), publication
  du cabinet (montage). Sans preuve au dossier (conseil financier stratégique, reporting) : arche supprimée, la phrase
  devient le chapeau, et les voisines montrent leur résumé (donnée) au lieu de leur seule question (reporting remonté
  de 136 à plus de 150 mots : sinon FAIL page-pauvre). `min-height: 22rem` retiré.

## F2
- Repère reporting : phrase retirée (`data/reperes.ts`). Fait.
- /proposition, bloc Thierry Dehout (deux entrées) : photo 7 rem et nom/rôle sur une ligne (centrés), texte dessous en
  pleine largeur. Mesuré : 390 photo 540-639, nom à y 560 x 128 ; 360 idem ; 768 et 1024 idem. Fait.
- Rangée des opérations coupée : 768-1279 en grille de 3 sans défilement (scrollWidth 700/700 à 768) ; sous 768,
  cartes à 80 % (la suivante dépasse nettement) et repère « 5 opérations · faites défiler → ». Fait.
- /etudes-de-cas : chaque cas lu « Situation / Mission / Issue » ; filtres par forme d'opération (boutons aria-pressed,
  cachés sans script) ; premier cas en cas phare (arche 24 rem, titre en --t-xxl). Fait.
- Ton de communiqué : `sobre()` dans `data/metier.ts` retire « a eu le plaisir », « est ravi », « avec succès » et les
  « ! » des cas et du registre (mêmes faits) ; accueil : titre d'équipe « Les associés du cabinet », invitation
  « Céder, reprendre ou ouvrir le capital : chaque dossier commence par un premier entretien. » (voix.ts). Fait.
- /cabinet 390-360 : portrait 6,5 rem à côté du nom, parcours replié après trois lignes (bouton « Lire tout le
  parcours », aria-expanded ; sans script tout reste lisible). Hauteur 390 : 6599 px. Fait.
- « Ce que nous menons avec vous » : chaque métier sous un fronton en plein cintre à double liseré (le motif),
  noms en Didone avec flèche, descriptions en encre à 18 px. Fait.
- Évaluation : une entrée par fiche dans « Là où elle intervient » (Acquisition fusionnée). Fait.
- Années « 2026 » : retirées des portes (date de collecte, pas de signature : leçon 114) ; registre non daté faute de
  donnée. Fait (retrait).
- /proposition, onze champs : les facultatifs se replient sous « Préciser le projet (n champs facultatifs) » ; les
  obligatoires restent visibles (le contrat de champs du socle n'est pas modifié). Fait.

## F3
- Accueil réduit 1440 / arche coupée au pli : largeur statique bornée par la hauteur moins le h1 ; mesuré arche bas
  860/900, approche bas 864/900 (1024×768 : 725 et 636). Fait.
- Arche finale à 60 % : **non fait** ; bornée par la hauteur (3:4) et désormais sous le h1 rangé : 473 px à 1440 (33 %),
  348 à 1280×720, 397 à 1024. 60 % demanderait ~1150 px de haut ; la correction F1 (titre gardé) a la priorité.
- En-tête 390/360 : « Appeler » sans cadre sous 420 px ; écart logo-Appeler 20 px (390), 13 px (360). Fait.
- Solidfog retiré de la fiche cession (références et registre) ; article MBO retiré de transmission familiale. Fait.
- Listes de cession/acquisition sorties de l'arche : section « Le déroulé » alignée à gauche. Fait.
- /contact : l'arche devient collante à partir de 1024 px à côté du formulaire. Fait.
- Légende « David Franeau, associé » en encre 16 px, « + » de FAQ en prune. Fait. Intros de /cabinet et /proposition
  sur la moitié gauche : non fait (F3, hors coût d'une ligne).
- WARN page-pauvre : prévus au cahier ; aucune matière de plus au dossier.

`client/a-demander-au-client.md` : rien ajouté (aucune donnée null demandée).
