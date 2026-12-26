# Révision finale d11 · revue de collection (26/12/2026)

Source : section « d11 » de `data/portfolio-entreprise-generale-v3/REVUE-COLLECTION.md` (et défauts communs 3 et 4).
Preuves : `<scratchpad>/entreprise-generale-v3-d11/mesure.mjs` (Playwright, port 6380), captures avant/après
(`avant-*.png`, `apres-*.png`), journaux `.logs/entreprise-generale-v3-d11-mesure*.log`.

## Arbitrages
- **Héros** : la revue demande « annexe-07 et son panneau kraft encadré ». Le cahier exclut le papier kraft
  (« ni tampons, ni papier kraft »). Seule la photo revient au cahier (`photo_ouverture: photos/annexe-07.webp`,
  `chantier_ouverture: annexe-brique-foncee`). Le panneau crème et la typo mono T6 restent : ce sont des codes du cahier.
  Aucun champ de la matrice ne change, donc pas de nouvelle passe de `matrice-diversite.py`. Le chantier
  `annexe-brique-foncee` n'ouvre que d09 et d11, ce qui tient dans la règle des deux accueils.
- **Photos bornées (R8, « recadrer par largeur »)** : la consigne `largeur_max` du cahier passe avant la demande
  d'élargir la photo. Les bandes vides disparaissent par la composition : texte et photo côte à côte, cases dont
  la taille dépend du format de la photo. On n'agrandit aucune photo.
- **Formulaire** : c'est un défaut du socle (défaut commun 4). La décision revient à la session mère. Ce gabarit
  ne fait pas sa propre version du socle.

## Corrections
| # | Niveau | Correction | État | Preuve |
| --- | --- | --- | --- | --- |
| 1 | F0 | « Par service » sans filtre à 390 / 360 (`/realisations/`) | fait | Le `details` replié et son script sont retirés. Deux rangs toujours affichés, « Travaux » et « Service ». Sous 600 px, chaque rang tient sur une ligne qui défile latéralement : bouton coupé au bord droit, fondu, marge de focus de 6 px. Résultat : 9 boutons sur 9 rendus à 1440, 1366, 768, 390 et 360. Plus aucun intertitre orphelin. Haut de la 1re carte : 561 → 457 px à 390, 557 → 453 à 360, 509 → 457 à 1366 (cela règle aussi le F2 n° 11 du jury p3, « filtres à deux niveaux »). scrollWidth = largeur à 390 et 360. |
| 2 | F1 | « Transformation d'un bâtiment » sort de la carte à 768 (rénovation, toiture-façade) | fait | `GrillePanneaux` : deux cartes ne passent en largeur qu'à partir de 1100 px. En dessous, image et titre sont empilés, sur deux colonnes dès 600 px. 0 titre hors carte à 1440, 1280, 1024, 768 et 390 sur /services/renovation/, /services/toiture-facade/, /services/construction-neuve/ et 3 fiches (avant : 2 à 768). Occupation de la grille : 100 % partout (à 1024, 66 % avant cette passe). |
| 3 | F1 | Formulaire « il reste à l'envoyer » | non fait | Défaut commun 4 du socle (`Formulaire.astro`), à trancher par la session mère : envoi réel ou limite de maquette. Le dossier ne contient aucun point d'envoi, la demande est déjà notée dans `client/a-demander-au-client.md` (révision 2). Restent en place : brouillon mailto, « Copier le texte », adresse affichée et téléphone. |
| 4 | F1 | Héros sur annexe-05 en mono, jumeau de d08 | fait | `data/photos.ts` : `OUVERTURE = annexe-07` (nette, 1920×1200, `largeur_max` 1500), seconde vue `exterieur-05` gardée (autre type de travaux). Mesure à 1440 : `annexe-07…webp` 493×255, bien chargée (currentSrc). À 390 : 203×192. `apercu.png` recopié depuis la capture 1440×900. |
| 5 | F1 | R8 : photos verticales à bandes vides | fait | Fiche réalisation, photo de tête bornée (`largeur_max` < 860 : bâtiment en pierre 500 en portrait, combles 600) : entre 600 et 899 px, texte et photo côte à côte (`tete--bornee`, colonne min(lmax, 46 %)), photo qui remplit sa case. Avant à 768 : combles 600 px dans une case de 714 (deux bandes crème), grange 500 px. Après : combles 324×288, peinte 513 ≤ 600 ; grange 324×490, peinte 324 ≤ 500. 1024 et 1440 inchangés (500×630, colonne déjà ajustée). |
| 5b | F1 | R8 : cartes seules dans des bandes à moitié vides | fait | (a) « Dans le même service » ou « Sur nos chantiers » avec une seule carte : elle prend toute la rangée dès 600 px, photo à gauche bornée à sa `largeur_max` (corrigée du format 4:3 en cover, lue dans `actifs.json` brut), texte réel de la réalisation (`r.texte`) dans la case du nom. Occupation : 61 → 100 % à 1440 (annexe-bois-terrasse, combles). Photo peinte ≤ `largeur_max` (sanitaire-05 : 807 ≤ 1200 ; annexe-03 : 824 ≤ 1500). (b) Galerie d'une seule photo (combles, « En images » sur fond nuit à moitié vide) : la vue rejoint la colonne « Le projet ». Case 449×337, peinte 600 ≤ 600. (c) Fiche service : « Questions fréquentes » (1 ou 2 questions, deux tiers de bande vides) et l'appel final sont regroupés dans une même bande, 7/5 dès 900 px (toiture à 1440 : questions 670×151, appel 479×332). |

## Contrôle
- Build par `scripts/build-site.mjs gabarits/entreprise-generale-v3-d11`, `elaguer-dist.sh` (16 → 8 Mo).
- `controle-gabarit` : **0 FAIL, 15 WARN** (page-pauvre 14, phrases-copiees-accueil 1, comme à la révision 2),
  `qa/controle-revision.json`.
- Mots : le texte des réalisations liées ajoute une phrase réelle aux fiches qui n'en ont qu'une ou deux. Aucun bloc
  n'est retiré : la vue seule et les questions changent de place, pas de contenu.
- Mouvement réduit : rien à vérifier en plus. Le gabarit est M1 (aucune animation) et les corrections ne touchent
  que des grilles.

## Reste (hors de cette liste)
- `tientCase` de la fiche réalisation lit `site.actifs[p].hauteur_source`, que le chargeur ne transmet pas : le format
  pris par défaut vaut 1,5. Ce choix n'est pas modifié, il ne fait pas partie de la liste de la revue et changerait les galeries.
- F2 du jury p3 non demandés ici : cadre de la séquence garage, étiquettes « Pendant : », visages de l'équipe.
