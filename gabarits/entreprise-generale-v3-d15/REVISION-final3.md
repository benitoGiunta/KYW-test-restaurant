# Révision finale 3 · entreprise-generale-v3-d15 (26/12/2026)

Entrée : verdict calculé (`JURY-final3.md`, A_REVISER, note stricte 6,7, 3 F0/F1, 6 F2 design/usabilité),
`jury/final2/PREUVES.md`, `jury/final2/CRITIQUE.md`. Sortie : **0 FAIL, 2 WARN** au contrôle
(`qa/controle-revision.json` ; WARN restants : epinglage-trop-long 180 vh, signalé deux fois pour les deux objets collants
du panneau, contenu qui change tous les 30 vh).

## Arbitrages
- **F2 14 (héros) contre le cahier** : le cahier ouvre sur garage-piscine-07 (mur en blocs, concept « Ce qui ne se voit
  plus ») ; gardé. La seconde photo suit le critique : la piscine du même chantier est remplacée par un ouvrage fini d'un
  autre type, l'annexe bardée sur sa terrasse (annexe-05, extension, `phase: fini`), absente du reste de l'accueil.
  Deux photos gardées (F3 8) : R2 en permet 3, le cahier en prévoit une paire avant/fini.
- **F2 15 (séquence fouilles → fini sur l'accueil à la place du déroulé) contre R3 et R5** : la signature majeure est le
  panneau collant (cahier `signature_majeure`) ; une seconde scène collante majeure sur l'accueil enfreindrait R3, et
  le déroulé avec l'appel sur l'étape d'échange est demandé par R5. De plus, les photos de la séquence (garage-piscine
  05/06/07) sont déjà dans le panneau et le héros (photo d'accueil jamais répétée). Non appliqué ; le panneau garde son
  ouverture sur fouilles + dalle.
- **F2 16 (bloc de confiance)** : visage du fondateur, ancienneté, assurances et avis sont `null` au dossier (déjà listés
  dans `client/a-demander-au-client.md`, points 2, 3 et 16). Rien n'est inventé, même marqué illustratif (rôle 08 §2).
- **F2 19, F3 10 (envoi direct)** : maquette sans serveur ; un accusé « demande reçue » serait faux. Formulaire en
  messagerie gardé (défaut commun 4).

## Corrections
| # | Niv. | Fait | Ce qui a été fait / pourquoi | Preuve |
| --- | --- | --- | --- | --- |
| 12 | F1 | fait | Panneau : liste et photos ont le même haut (en-tête + 1,5 rem) et la même hauteur (`--scene-h`), donc la même fin de course : elles se libèrent ensemble, le dernier service entier. | Mesure au défilement par pas de 40 px, 1440×900, 1366×768, 1280×720, 1024×768, 1024×1366 : écart haut liste / haut photos 0 px ; 0 pas où une photo passe sous l'en-tête pendant que la liste reste collée ; 6 états vus |
| 22 | F1 | fait | R8 relief : plan de fond et filet clair en tête des sections sombres, ombre intérieure douce des sections crème ; photos sur brun cadrées (liseré crème, ombre portée) ; formulaire posé sur un plan clair ; marque composée (voir 21) ; photos des combles éclaircies ; cartes et grilles adaptées au nombre (voir 5, 17). | captures 1366 (accueil), 1440 (panneau, fiche combles, page extensions) |
| 1 | F0 | fait | /realisations/ : « chaque fiche dit ce qui a été fait et montre le chantier en photos ». | grep « du gros œuvre aux finitions » dans dist : 0 |
| 13, 7 | F2, F3 | fait | Photos à la hauteur du cadre (`--scene-h` − 6 rem) ; paire en hauteur côte à côte, paire en paysage l'une sous l'autre (pas de paysage rogné en portrait) ; course de 40 à 30 svh par service (240 → 180 vh). | remplissage du cadre 0,84 à 1,01 (avant ~0,67 à 0,75) ; controle : 180 vh |
| 14 | F2 | fait | Héros : garage-piscine-07 + annexe-05 (voir Arbitrages) ; au mobile, deux bandes superposées au lieu de deux colonnes (un paysage n'est plus rogné à 25 %). | capture 1366, 390 ; apercu.png recopié |
| 4 | F2 | fait | `sizes` justes pour les cadres en cover : ratio lu dans le fichier (`src/lib/ratio.ts` ; les données chargées n'ont pas la hauteur source, d'où les x2,07) ; héros, panneau, pages service, cartes (selon le nombre), séquences (cadre collant) ; photo d'étape en mouvement réduit bornée à 45 rem. | images agrandies > 1,05 au-delà du créneau servi : héros 1440 1,52 → 1,0, 768 x1,6 → 0, séquence garage 1,58 → 0, extensions et toiture → 0 ; reste annexe-04 1,07 (galerie) |
| 2 | F2 | fait | Annexe bois : phrase « sous-face et angle fermés » retirée ; « Grange en rénovation : parement en pierre et pignon vitré » (sujet d'actifs.json) ; « La grange reprend ainsi une vie de maison » retiré aussi (même défaut). | grep dans dist : 0 |
| 3 | F2 | fait | Annexe bois : galerie de deux photos du même chantier tirées d'actifs.json (direct-2593 nette, annexe-01 floue bornée à 480 px) ; « Les détails qui comptent » réécrit en conseil (toit plat, calepinage, seuil), sans redire « Le projet ». | galerie : 2 photos (1 avant) |
| 5, 17 | F2 | fait | Tête de fiche 4/8 au lieu de 5/7 ; carte seule en largeur (photo 7/12, nom et texte à côté) ; deux cartes sur deux colonnes ; photo seule de galerie en bloc centré avec son intertitre ; combles éclaircis (filtre d'affichage). | combles : carte 1/1 en largeur ; extensions : 2 cartes / 2 colonnes |
| 18 | F2 | fait | Extensions : « Annexes », « Garages » détaillés par les travaux des chantiers du service (TRAVAUX) ; « Votre projet, à la suite » supprimé ; « Où nous travaillons » fondu avec les conseils et le service voisin en une rangée sous le déroulé (six pages service). | capture 1440 extensions |
| 9 | F3 | fait | Chantiers liés d'une page service : service principal d'abord, puis photo citant le service seulement si même catégorie ; les combles ne sont plus sous Rénovation. | /services/renovation/ : « Transformation d'un bâtiment en pierre » seul |
| 11 | F3 | fait | Mots : zone sur /realisations/, une phrase de conseil sur l'annexe bois et les terrasses. | WARN page-pauvre : 3 → 0 |
| 20 | F3 | fait | Filtres du registre en rangée défilante sous 900 px. | 390 : filtres 48 px de haut, document 390 px de large, première photo à y = 592 |
| 21, 8 | F3 | fait (21), partiel (8) | Logotype : signe carré terre à filet bleu + nom ; « Depasse » seul sous 480 px, une ligne. Ouverture en deux photos gardée (Arbitrages). | hauteur du nom à 390 : 30 px (une ligne) |
| 6 | F3 | fait | Voir 5, 17. | — |
| 15 | F2 | non fait | R3, R5 et photo répétée (Arbitrages). | — |
| 16 | F2 | non fait | Données `null` (Arbitrages). | a-demander-au-client.md |
| 19, 10 | F2, F3 | non fait | Maquette sans serveur (Arbitrages). | — |

## Contrôle final
`scripts/build-site.mjs gabarits/entreprise-generale-v3-d15`, `elaguer-dist.sh`, `controle-gabarit.mjs` :
**0 FAIL, 2 WARN** (epinglage-trop-long 180 vh sur les deux objets collants du même panneau).
