# REVISION-1 · consultants-gestion-d04 « La main passe »

Entrée : JURY-1.md (A_REVISER, note stricte 6,75), jury/p1/PREUVES.md, jury/p1/CRITIQUE.md.
Preuves de révision : scratchpad `consultants-gestion-r1/` (mesure.mjs, pages.mjs, op.mjs, planche1/2.png) ;
contrôle final : `qa/controle-revision.json`.

## F1
| # | Correction | État | Preuve |
|---|---|---|---|
| 9 | Entreprise absente des états épinglés ; « Yves Dauginet / reprise par / Benoît Fabry » | **fait** | Sur-titre du cédant porteur de l'entreprise (« Transmet Omega Group », « À la tête des Entreprises Denis », « A fondé Yvelec en 1994 ») ; étiquette Yvelec = « Yvelec, reprise par » ; entreprise et secteur visibles à chaque état (plus de fondu lié à --t). Capture pin 0,85 : « A fondé Yvelec en 1994 · Yves Dauginet — Yvelec, reprise par — Benoît Fabry, Jan Van der Beke · Yvelec, installations électriques ». |
| 10 | Repreneur gris sur encre | **fait** | color-mix gris retiré (bureau et mobile) ; couleur calculée du nom du repreneur au chargement : rgb(242, 238, 230) à 1440, 1024, 390 et en réduit. Le trait seul porte l'animation. |
| 11 | /etudes-de-cas : le geste ouvre sur « Closing a eu le plaisir… » | **fait** | Colonne nuit : nom du repreneur en grand (`.cas__repreneur`, t-xl serif), puis le résultat (la suite), puis le communiqué en corps courant discret. Phrases « entreprise / verbe / repreneur » dans `contenu.ts → casPhrases` (mots des titres, interventions et résultats de la source). |

## F2 (ordre du critique)
| # | Correction | État | Preuve |
|---|---|---|---|
| 1 | Témoin hors du premier écran à 1440×900 | **fait** | Passation ancrée en haut de la scène (entête + 1,5u), réserve basse 4,5 rem ; titre et jauge passés en bas de la scène. Verbe au chargement : y 775-816 à 1440×900 (avant 863-903), 725-766 à 1024×768. |
| 13 | 5 passations en 145 vh, repère illisible | **fait (3 passations)** | Le cahier borne l'épinglage à 150 vh : 3 passations (Omega, Denis, Yvelec) en 145 vh, ~48 vh chacune (course_vh 145 mesurée). Repère « 1 / 3 » en chiffres + trois traits de 4 px ; captures pin 0,2 / 0,5 / 0,85 → 1, 2, 3. Synaco et Fidusud passent dans « D'autres opérations » (nature « Cession »). |
| 12 | Corps et libellés minuscules à 1440 | **fait** | `--t-texte` clamp(1rem, 0,9rem + 0,4vw, 1,125rem) : 18 px mesurés à 1440, 16 px à 390 ; libellés (`--t-petit`) déjà à 14 px. |
| 14 | 22-27 lignes identiques (registre, fiche cession) | **fait** | Registre : sans les 9 opérations déjà racontées, groupé par année (h3), 8 lignes ouvertes puis `<details>` « Voir les N autres transactions ». Fiches : année dans le détail, 8 lignes puis `<details>`. |
| 15 | « Avec Closing » sans preuve, fiches < 300 mots | **fait en partie** | Bloc « Un cas réel » en partage avant (clair) / témoin / après (nuit) sur 5 fiches dont la source rattache un cas : cession (Entreprises Denis), acquisition (JM Stassart), transmission familiale (Fidusud, entreprise familiale de deux générations), levée de fonds (Brasserie Houppe, R-Medic), conseil financier stratégique (R-Medic, ouverture du capital). Mots : levée de fonds 273 → 381, acquisition 337 → 426, transmission familiale 208 → 363, conseil 255 → 327. **Non fait** pour évaluation, montage financier et reporting : aucune référence ne cite ces missions, en rattacher une serait inventer ; WARN page-pauvre restant (287, 259, 237, au-dessus de la moitié du seuil). |
| 16 | Étiquettes décoratives sans sujet | **fait** | Témoin retiré de /expertises, /cabinet, /contact, /proposition ; gardé là où gauche, verbe et droite font une phrase (accueil, études de cas, cas des fiches, « la main passe » entre Avant et Avec Closing, 404). grep dist : 0 « soutenues par », 0 « en confiance » ; « tiennent le relais » ne reste que dans le titre d'équipe de l'accueil (phrase complète). |
| 17 | Demi-largeur vide (cabinet, proposition, transmission familiale) | **fait** | Cabinet : portraits sur 4 colonnes à 1440 (3 rangées au lieu de 4), mention chèques-entreprises sortie de la grille ; colonne Avant des fiches et consigne de /proposition en `.collant` (sticky ≥ 900 px) ; transmission familiale : le cas en partage pleine largeur remplit le bas. |
| 18 | Portraits en une colonne à 360 | **fait** | minmax(8rem) : 2 colonnes mesurées à 360 (et 4 à 1440). |
| 2 | Cas SI-HBEL lu à l'envers | **fait** | Titre « JM Stassart » (titre de la source « JM Stassart rejoint le Groupe SI-HBEL »), verbe « rejoint », repreneur « le Groupe SI-HBEL ». |
| 3 | « Opérations de même nature » répète les références | **fait** | Le registre de la fiche exclut les transactions de même titre ou citant l'entreprise d'une référence affichée ; cession : Denis, Fidusud, Synaco, Yvelec une seule fois chacun (grep dist). |
| 4 | Levée de fonds 273/350 | **fait** | 381 mots (controle-revision.json). |

## F3 (une ligne chacune)
| # | Correction | État |
|---|---|---|
| 5 | Fidusud « cession à » | fait : accueil sans Fidusud ; études de cas « Fidusud (famille Legrain) — cédée à — Thomas Decamps », suivi de « prend la direction opérationnelle » (résultat). |
| 6 | « À gauche… À droite… » à 390 | fait : « L'entreprise au moment de l'opération, puis qui la reprend ou la rejoint, et la suite. » |
| 7 | Acquisition 337/350 | fait : 426. |
| 8 | « Fondé en 2009, SRL » | fait : sur-titre « Société à responsabilité limitée (SRL) », titre « Fondé en 2009 ». |
| 19 | Titre cabinet sous l'en-tête (1024, épinglé) | non fait : état de capture du début de course, pas une ligne. |
| 20 | Biographie Dehout dans la grille | fait : sortie sous la grille (pleine largeur de la colonne), texte de la source intact. |
| 21 | Deux « Demander un entretien » | fait : bouton du héros remplacé par « Lire les études de cas » (1 entretien dans le premier écran). |
| 22 | h1 de référencement | fait : h1 = « Transmission d'entreprise à Namur » (surtitre dans le h1) + « De main en main ». |

## Contrôle
- Premier contrôle après révision : 1 FAIL chevauchement-texte (/, 1440 : sur-titres des passations éteintes, désormais toutes à la même hauteur). Correction : une passation éteinte sort de la scène (translate 110vh, coupée par overflow: clip) après son fondu ; ses liens restent focalisables. Mesure : éteintes à y 1506, active à 516.
- Contrôle final (`qa/controle-revision.json`, 25/12 11:42) : 15 pages, **0 FAIL**, 3 WARN (page-pauvre : évaluation 287, montage financier 259, reporting 237). Le WARN image-surdimensionnee apparu avec les portraits à 4 colonnes est tombé grâce au `sizes` resserré de Portrait.astro (170 px ≥ 900 px, 46vw en mobile).

apercu.png recopié (haut de l'accueil changé).
